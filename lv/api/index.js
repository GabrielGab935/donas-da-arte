const express = require('express'), crypto = require('crypto');
const { put, del } = require('@vercel/blob');
const { q, iniciar } = require('../lib/db');

const SENHA = process.env.ADMIN_PASSWORD, SECRET = process.env.SESSION_SECRET;
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(async (req, res, next) => {
  if (!SENHA || !SECRET) return res.status(500).json({ erro: 'Defina ADMIN_PASSWORD e SESSION_SECRET nas variáveis de ambiente.' });
  try { await iniciar(); next(); } catch (e) { console.error(e); res.status(500).json({ erro: 'Falha ao conectar ao banco de dados.' }); }
});

// ---------- helpers ----------
const txt = v => (v ?? '').toString().trim();
const url = v => (v ? String(v) : '');
const slugify = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
async function slugUnico(tabela, nome, idAtual = 0) {
  const base = slugify(nome); let s = base, i = 2;
  while ((await q(`SELECT id FROM ${tabela} WHERE slug=$1 AND id<>$2`, [s, idAtual])).length) s = `${base}-${i++}`;
  return s;
}
const blobOk = u => { try { const x = new URL(u); return x.protocol === 'https:' && x.hostname.endsWith('.public.blob.vercel-storage.com'); } catch { return false; } };
const apagar = async urls => { urls = [].concat(urls).filter(Boolean); if (urls.length) try { await del(urls); } catch (e) { console.error('blob del', e.message); } };
const wrap = fn => (req, res) => fn(req, res).catch(e => { console.error(e); res.status(500).json({ erro: 'Erro inesperado.' }); });

// ---------- API pública ----------
app.get('/api/catalogo', wrap(async (_, res) => {
  const categorias = (await q('SELECT * FROM categorias ORDER BY ordem, nome'))
    .map(c => ({ id: c.slug, nome: c.nome, desc: c.descricao, img: url(c.imagem) }));
  const imgs = await q('SELECT produto_id, url FROM imagens ORDER BY ordem, id');
  const produtos = (await q('SELECT p.*, c.slug cat FROM produtos p LEFT JOIN categorias c ON c.id=p.categoria_id ORDER BY p.id DESC'))
    .map(p => ({
      id: p.slug, nome: p.nome, categoria: p.cat || '', destaque: !!p.destaque,
      data: new Date(p.criado_em).toISOString().slice(0, 10),
      descricao: p.descricao, resumo: p.descricao, modelos: p.modelos, cores: p.cores, tecido: p.tecido,
      personalizacao: p.personalizacao, caracteristicas: p.caracteristicas.split('\n').map(s => s.trim()).filter(Boolean),
      imagens: imgs.filter(i => i.produto_id === p.id).map(i => i.url)
    }));
  res.set('Cache-Control', 'public, s-maxage=15, stale-while-revalidate=60').json({ categorias, produtos });
}));

// ---------- autenticação ----------
const tentativas = new Map();
const assinar = v => crypto.createHmac('sha256', SECRET || '').update(v).digest('hex');
const igual = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const hash = s => crypto.createHash('sha256').update(s).digest('hex');
const cookie = req => Object.fromEntries((req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(c => c[0]));
function logado(req) {
  const [exp, sig] = (cookie(req).adm || '').split('.');
  return !!(exp && sig && igual(sig, assinar(exp)) && Date.now() < +exp);
}
app.post('/api/admin/login', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.ip, t = tentativas.get(ip) || { n: 0, ate: 0 };
  if (t.n >= 5 && Date.now() < t.ate) return res.status(429).json({ erro: 'Muitas tentativas. Aguarde alguns minutos.' });
  if (!igual(hash(txt(req.body?.senha)), hash(SENHA))) {
    tentativas.set(ip, { n: t.n + 1, ate: Date.now() + 15 * 60e3 });
    return res.status(401).json({ erro: 'Senha incorreta.' });
  }
  tentativas.delete(ip);
  const exp = String(Date.now() + 8 * 3600e3);
  res.set('Set-Cookie', `adm=${exp}.${assinar(exp)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${process.env.VERCEL ? '; Secure' : ''}`);
  res.json({ ok: true });
});
app.post('/api/admin/logout', (_, res) => { res.set('Set-Cookie', 'adm=; HttpOnly; Path=/; Max-Age=0'); res.json({ ok: true }); });
app.get('/api/admin/sessao', (req, res) => res.json({ logado: logado(req) }));
const admin = (req, res, next) => logado(req) ? next() : res.status(401).json({ erro: 'Não autorizado.' });

// ---------- upload de uma imagem (o painel já envia reduzida, em JPEG) ----------
app.post('/api/admin/upload', admin, wrap(async (req, res) => {
  const partes = []; let total = 0;
  for await (const p of req) { total += p.length; if (total > 4 * 1024 * 1024) return res.status(413).json({ erro: 'Imagem muito grande.' }); partes.push(p); }
  const buf = Buffer.concat(partes);
  if (buf.length < 4 || buf[0] !== 0xFF || buf[1] !== 0xD8 || buf[2] !== 0xFF) return res.status(400).json({ erro: 'Envie uma imagem JPEG.' });
  const r = await put('loja/' + crypto.randomBytes(6).toString('hex') + '.jpg', buf, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
  res.json({ url: r.url });
}));

// ---------- categorias (admin) ----------
app.get('/api/admin/categorias', admin, wrap(async (_, res) => res.json(
  await q('SELECT c.*, (SELECT COUNT(*)::int FROM produtos WHERE categoria_id=c.id) total FROM categorias c ORDER BY ordem, nome'))));

async function salvarCategoria(req, res, id) {
  const b = req.body || {}, nome = txt(b.nome);
  if (!nome) return res.status(400).json({ erro: 'Informe o nome.' });
  if (b.imagem && !blobOk(b.imagem)) return res.status(400).json({ erro: 'Imagem inválida.' });
  const ordem = parseInt(b.ordem) || 0, desc = txt(b.descricao);
  if (!id) {
    const r = await q('INSERT INTO categorias(slug,nome,descricao,imagem,ordem) VALUES($1,$2,$3,$4,$5) RETURNING id', [await slugUnico('categorias', nome), nome, desc, b.imagem || '', ordem]);
    return res.json({ id: r[0].id });
  }
  const atual = (await q('SELECT * FROM categorias WHERE id=$1', [id]))[0];
  if (!atual) return res.status(404).json({ erro: 'Categoria não encontrada.' });
  let imagem = atual.imagem;
  if (b.imagem) { await apagar(imagem); imagem = b.imagem; }
  else if (b.remover_imagem) { await apagar(imagem); imagem = ''; }
  await q('UPDATE categorias SET nome=$1,descricao=$2,imagem=$3,ordem=$4 WHERE id=$5', [nome, desc, imagem, ordem, id]);
  res.json({ ok: true });
}
app.post('/api/admin/categorias', admin, wrap((req, res) => salvarCategoria(req, res, 0)));
app.put('/api/admin/categorias/:id', admin, wrap((req, res) => salvarCategoria(req, res, +req.params.id)));
app.delete('/api/admin/categorias/:id', admin, wrap(async (req, res) => {
  const id = +req.params.id;
  if ((await q('SELECT COUNT(*)::int n FROM produtos WHERE categoria_id=$1', [id]))[0].n)
    return res.status(409).json({ erro: 'Esta categoria possui produtos. Mova ou exclua os produtos antes.' });
  const c = (await q('SELECT imagem FROM categorias WHERE id=$1', [id]))[0];
  if (c) await apagar(c.imagem);
  await q('DELETE FROM categorias WHERE id=$1', [id]);
  res.json({ ok: true });
}));

// ---------- produtos (admin) ----------
app.get('/api/admin/produtos', admin, wrap(async (_, res) => {
  const imgs = await q('SELECT * FROM imagens ORDER BY ordem, id');
  res.json((await q('SELECT * FROM produtos ORDER BY id DESC'))
    .map(p => ({ ...p, imagens: imgs.filter(i => i.produto_id === p.id).map(i => ({ id: i.id, url: i.url })) })));
}));

async function salvarProduto(req, res, id) {
  const b = req.body || {}, nome = txt(b.nome), cat = parseInt(b.categoria_id);
  const novas = Array.isArray(b.imagens_novas) ? b.imagens_novas : [];
  if (!nome || !(await q('SELECT id FROM categorias WHERE id=$1', [cat])).length) return res.status(400).json({ erro: 'Informe o nome e escolha uma categoria.' });
  if (novas.some(u => !blobOk(u))) return res.status(400).json({ erro: 'Imagem inválida.' });
  if (id && !(await q('SELECT id FROM produtos WHERE id=$1', [id])).length) return res.status(404).json({ erro: 'Produto não encontrado.' });
  const c = [nome, cat, txt(b.descricao), txt(b.modelos), txt(b.cores), txt(b.tecido), txt(b.personalizacao), txt(b.caracteristicas), b.destaque ? 1 : 0];
  if (!id) id = (await q('INSERT INTO produtos(slug,nome,categoria_id,descricao,modelos,cores,tecido,personalizacao,caracteristicas,destaque) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING id', [await slugUnico('produtos', nome), ...c]))[0].id;
  else await q('UPDATE produtos SET nome=$1,categoria_id=$2,descricao=$3,modelos=$4,cores=$5,tecido=$6,personalizacao=$7,caracteristicas=$8,destaque=$9 WHERE id=$10', [...c, id]);
  const rem = (Array.isArray(b.remover_imagens) ? b.remover_imagens : []).map(Number).filter(Boolean);
  if (rem.length) {
    const del_ = await q('DELETE FROM imagens WHERE produto_id=$1 AND id = ANY($2::int[]) RETURNING url', [id, rem]);
    await apagar(del_.map(i => i.url));
  }
  let ordem = (await q('SELECT COALESCE(MAX(ordem),0)::int m FROM imagens WHERE produto_id=$1', [id]))[0].m;
  for (const u of novas) await q('INSERT INTO imagens(produto_id,url,ordem) VALUES($1,$2,$3)', [id, u, ++ordem]);
  res.json({ id });
}
app.post('/api/admin/produtos', admin, wrap((req, res) => salvarProduto(req, res, 0)));
app.put('/api/admin/produtos/:id', admin, wrap((req, res) => salvarProduto(req, res, +req.params.id)));
app.put('/api/admin/imagens/:id/principal', admin, wrap(async (req, res) => {
  const i = (await q('SELECT produto_id FROM imagens WHERE id=$1', [+req.params.id]))[0];
  if (!i) return res.status(404).json({ erro: 'Imagem não encontrada.' });
  await q('UPDATE imagens SET ordem=(SELECT COALESCE(MIN(ordem),0)-1 FROM imagens WHERE produto_id=$1) WHERE id=$2', [i.produto_id, +req.params.id]);
  res.json({ ok: true });
}));
app.delete('/api/admin/produtos/:id', admin, wrap(async (req, res) => {
  const imgs = await q('DELETE FROM imagens WHERE produto_id=$1 RETURNING url', [+req.params.id]);
  await apagar(imgs.map(i => i.url));
  await q('DELETE FROM produtos WHERE id=$1', [+req.params.id]);
  res.json({ ok: true });
}));

app.use((err, _, res, __) => res.status(400).json({ erro: err.message || 'Erro inesperado.' }));
module.exports = app;
