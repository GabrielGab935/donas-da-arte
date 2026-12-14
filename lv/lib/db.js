const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://x:x@localhost/x',
  ssl: { rejectUnauthorized: false },
  max: 1,
  idleTimeoutMillis: 10000,
});
const q = async (texto, params = []) => (await pool.query(texto, params)).rows;


let pronto;
// Cria as tabelas na primeira requisição (e insere dados de exemplo se estiver vazio)
function iniciar() {
  return pronto || (pronto = (async () => {
    await q(`CREATE TABLE IF NOT EXISTS categorias(
      id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, nome TEXT NOT NULL,
      descricao TEXT DEFAULT '', imagem TEXT DEFAULT '', ordem INTEGER DEFAULT 0)`);
    await q(`CREATE TABLE IF NOT EXISTS produtos(
      id SERIAL PRIMARY KEY, slug TEXT UNIQUE NOT NULL, nome TEXT NOT NULL,
      categoria_id INTEGER REFERENCES categorias(id) ON DELETE RESTRICT,
      descricao TEXT DEFAULT '', modelos TEXT DEFAULT '', cores TEXT DEFAULT '',
      tecido TEXT DEFAULT '', personalizacao TEXT DEFAULT '', caracteristicas TEXT DEFAULT '',
      destaque INTEGER DEFAULT 0, criado_em TIMESTAMPTZ DEFAULT now())`);
    await q(`CREATE TABLE IF NOT EXISTS imagens(
      id SERIAL PRIMARY KEY, produto_id INTEGER NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
      url TEXT NOT NULL, ordem INTEGER DEFAULT 0)`);
    if (!(await q('SELECT COUNT(*)::int n FROM categorias'))[0].n) {
      const a = (await q(`INSERT INTO categorias(slug,nome,descricao,ordem) VALUES('camisetas','Camisetas','Camisetas profissionais e personalizadas',1) RETURNING id`))[0].id;
      const b = (await q(`INSERT INTO categorias(slug,nome,descricao,ordem) VALUES('coletes','Coletes','Coletes operacionais e de segurança',2) RETURNING id`))[0].id;
      const ins = `INSERT INTO produtos(slug,nome,categoria_id,descricao,modelos,cores,tecido,personalizacao,caracteristicas,destaque) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,1)`;
      await q(ins, ['polo-profissional','Polo profissional',a,'Uma proposta versátil para equipes que buscam uma apresentação alinhada no dia a dia. Gola polo, mangas curtas e espaço para a identidade da sua empresa.','Modelagem e tamanhos sob consulta','Conforme a identidade da sua empresa','Composição a confirmar no orçamento','Bordado ou estampa sob consulta','Gola polo com fechamento por botões\nModelo de manga curta\nPersonalização sob consulta']);
      await q(ins, ['colete-operacional','Colete operacional',b,'Modelo com bolsos frontais e faixas refletivas para compor a uniformização operacional.','Sob consulta','Conforme a identidade da sua empresa','Composição a confirmar no orçamento','Bordado ou estampa sob consulta','Bolsos frontais\nFaixas refletivas\nFechamento por zíper']);
    }
  })().catch(e => { pronto = null; throw e; }));
}
module.exports = { q, iniciar };
