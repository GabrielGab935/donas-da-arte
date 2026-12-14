# Site de uniformes – versão para Vercel (Neon Postgres + Vercel Blob)

## Passo a passo
1. Suba esta pasta inteira para um repositório no GitHub (o `.gitignore` já exclui node_modules e .env).
2. Na Vercel: Add New > Project > escolha o repositório. Framework: "Other". Clique em Deploy.
3. No projeto, aba **Storage**:
   - Crie um banco **Neon (Postgres)** e conecte ao projeto.
   - Crie um **Blob** store e conecte ao projeto.
   (As variáveis DATABASE_URL e BLOB_READ_WRITE_TOKEN são criadas sozinhas.)
4. Em **Settings > Environment Variables**, adicione:
   - `ADMIN_PASSWORD` – a senha do painel
   - `SESSION_SECRET` – um texto longo e aleatório
5. Em **Deployments**, clique em Redeploy.
6. Acesse `seu-site.vercel.app/admin`. As tabelas são criadas sozinhas no primeiro acesso.

## Onde editar
- Textos, WhatsApp e banners do carrossel: `public/js/data.js`
- Cores: `public/css/style.css`
- Logo e fotos fixas: pasta `public/img/`
- Produtos e categorias: pelo painel `/admin`
