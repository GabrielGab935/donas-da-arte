/* ====== EDITE AQUI: dados da empresa ====== */
const CONFIG = {
  nome: "Donas da Arte",
  slogan: "Confecções",
  whatsapp: "554195103090",          // DDI + DDD + número, só dígitos
  telefone: "(41) 99510-3090",
  email: "donasdaarteconfeccoes@gmail.com",
  endereco: "Rua Sophia Soutta Toczek, 512 – Quissisana - São José dos Pinhais/PR",
  horario: "Segunda a sexta, 7:30h às 17h",
  instagram: "https://www.instagram.com/donasdaarteconfeccoes/", facebook: "https://www.facebook.com/donasdaarteconfeccoes/?locale=uk_UA",
  mapaEmbed: "<iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.826088825252!2d-49.1675198!3d-25.544169300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dcf7d80256f56f%3A0x2bd7289366222789!2sDonas%20da%20Arte%20Confec%C3%A7%C3%B5es!5e0!3m2!1spt-BR!2sbr!4v1797423056420!5m2!1spt-BR!2sbr\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\"></iframe>" // cole aqui a URL do "incorporar mapa" do Google Maps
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
  
  {imagem:"",imagemMobile:"",alt:"Novos modelos",
   etiqueta:"Novidades",
   titulo:"Conheça os nossos modelos.",
   texto:"Camisetas, coletes, calças e muito mais, com a identidade da sua empresa.",
   botoes:[{texto:"Ver catálogo",link:"produtos.html",tipo:"az"}]}
];
