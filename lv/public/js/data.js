/* ====== EDITE AQUI: dados da empresa ====== */
const CONFIG = {
  nome: "Empresa",
  slogan: "Uniformes",
  whatsapp: "5541900000000",          // DDI + DDD + número, só dígitos
  telefone: "(41) 0000-0000",
  email: "contato@suaempresa.com.br",
  endereco: "Rua Exemplo, 123 – São José dos Pinhais/PR",
  horario: "Segunda a sexta, 8h às 18h",
  instagram: "#", facebook: "#",
  mapaEmbed: "" // cole aqui a URL do "incorporar mapa" do Google Maps
};
/* CATEGORIAS e PRODUTOS agora vêm do banco de dados (API /api/catalogo) */
let CATEGORIAS = [];
let PRODUTOS = [];

/* ====== CARROSSEL DA PÁGINA INICIAL ======
   imagem:       caminho da imagem (ex.: "img/banner1.jpg") – recomendado 1920x700 px
   imagemMobile: (opcional) versão para celular – recomendado 800x900 px
   Se "titulo" estiver vazio, o banner mostra só a imagem (ideal para artes prontas de promoção)
   e o clique leva ao "link" do primeiro botão.
   botoes: tipo "az" (cor de destaque), "wa" (WhatsApp, usa "msg") ou "ln" (branco). */
const SLIDES = [
  {imagem:"",imagemMobile:"",alt:"Uniformes profissionais",
   etiqueta:"Sua equipe. Sua identidade.",
   titulo:"Uniformes feitos para representar sua empresa.",
   texto:"Qualidade, conforto e personalidade em cada peça. Uniformes profissionais para quem faz a diferença todos os dias.",
   botoes:[{texto:"Conheça nossos produtos",link:"produtos.html",tipo:"az"},{texto:"Solicite um orçamento",tipo:"wa",msg:"Olá! Gostaria de solicitar um orçamento de uniformes."}]},
  {imagem:"",imagemMobile:"",alt:"Promoção",
   etiqueta:"Promoção",
   titulo:"Condições especiais para o uniforme da sua equipe.",
   texto:"Fale com a nossa equipe e consulte as condições da campanha.",
   botoes:[{texto:"Quero aproveitar",tipo:"wa",msg:"Olá! Vi a promoção no site e gostaria de mais informações."}]},
  {imagem:"",imagemMobile:"",alt:"Novos modelos",
   etiqueta:"Novidades",
   titulo:"Conheça os nossos modelos.",
   texto:"Camisetas, coletes, calças e muito mais, com a identidade da sua empresa.",
   botoes:[{texto:"Ver catálogo",link:"produtos.html",tipo:"az"}]}
];
