(async function(){
try{const r=await(await fetch("/api/catalogo")).json();CATEGORIAS=r.categorias;PRODUTOS=r.produtos}catch(e){console.error("Falha ao carregar catálogo",e)}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page||"";
const norm=t=>(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const wa=m=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`;
const MSG="Olá! Gostaria de solicitar um orçamento de uniformes.";
const I={
 wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/></svg>',
 arr:'<svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 burger:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
 cut:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 8l12 11M8 16L20 5"/></svg>',
 fab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21V9l6 4V9l6 4V5h6v16z"/></svg>',
 head:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>'
};
const logo=`<a class="logo" href="index.html" aria-label="${CONFIG.nome}"><img src="img/logo.jpeg" alt="" height="44" onerror="this.remove()"><span><b>${CONFIG.nome}<span style="color:var(--azul)">.</span></b><small>${CONFIG.slogan}</small></span></a>`;
const NAV=[["index.html","Início","home"],["produtos.html","Produtos","produtos"],["sobre.html","Sobre nós","sobre"],["diferenciais.html","Diferenciais","diferenciais"],["contato.html","Contato","contato"]];
const on=p=>p===page||(p==="produtos"&&page==="produto")?"on":"";
// layout
$("#site-header").innerHTML=`<div class="topbar"><div class="wrap"><span>Uniformes que vestem a identidade da sua empresa.</span><span>Atendimento personalizado</span></div></div>
<header class="site"><div class="wrap">${logo}<div class="hbtns"><a class="btn btn-wa" data-wa href="#" target="_blank" rel="noopener">${I.wa}Solicitar orçamento</a><button class="burger" aria-label="Abrir menu" id="open">${I.burger}</button></div></div></header>
<div class="overlay" id="ov"></div><aside class="drawer" aria-label="Menu"><div class="top">${logo}<button class="burger" id="close" aria-label="Fechar menu">${I.x}</button></div><nav>${NAV.map(n=>`<a class="${on(n[2])}" href="${n[0]}">${n[1]}</a>`).join("")}</nav><a class="btn btn-wa" data-wa href="#" target="_blank" rel="noopener">${I.wa}Solicitar orçamento</a></aside>`;
$("#site-footer").innerHTML=`<footer class="site"><div class="wrap"><div class="fgrid"><div>${logo}<p style="margin-top:18px;max-width:280px">Uniformes profissionais que conectam a sua equipe à identidade da sua empresa.</p></div>
<div><h4>Navegue</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}</ul></div>
<div><h4>Nossos produtos</h4><ul>${CATEGORIAS.map(c=>`<li><a href="produtos.html?cat=${c.id}">${c.nome}</a></li>`).join("")}</ul></div>
<div><h4>Vamos conversar?</h4><ul><li>${CONFIG.telefone}</li><li>${CONFIG.email}</li><li>${CONFIG.endereco}</li><li><a href="${CONFIG.instagram}">Instagram</a> · <a href="${CONFIG.facebook}">Facebook</a></li></ul><a class="link" href="contato.html">Entre em contato ${I.arr}</a></div></div>
<div class="fbot"><span>© ${new Date().getFullYear()} ${CONFIG.nome}. Todos os direitos reservados.</span><span>Catálogo ilustrativo · Modelos e especificações sob consulta</span></div></div></footer>
<a class="fab" data-wa href="#" target="_blank" rel="noopener" aria-label="Falar pelo WhatsApp">${I.wa}</a>`;
$$("[data-wa]").forEach(a=>a.href=wa(a.dataset.msg||MSG));
const mo=o=>document.body.classList.toggle("menu-open",o);
$("#open").onclick=()=>mo(true);$("#close").onclick=()=>mo(false);$("#ov").onclick=()=>mo(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){mo(false);$(".lb")&&$(".lb").classList.remove("on")}});
$$("[data-nome]").forEach(e=>e.textContent=CONFIG.nome);
$$("[data-fab]").forEach(e=>e.innerHTML=I[e.dataset.fab]);
// componentes
const catNome=id=>(CATEGORIAS.find(c=>c.id===id)||{}).nome||"";
const ph=t=>`<div class="ph">${t||"Imagem"}</div>`;
const imgOr=(src,alt)=>src?`<img src="${src}" alt="${alt}" loading="lazy">`:ph("Adicionar imagem");
const card=p=>`<article class="card"><a href="produto.html?id=${p.id}">${imgOr(p.imagens[0],p.nome)}</a><div class="body"><small>${catNome(p.categoria)}</small><h3>${p.nome}</h3><p>${p.descricao}</p><a class="link" href="produto.html?id=${p.id}">Ver detalhes ${I.arr}</a></div></article>`;
const crumbs=(arr)=>{const e=$("#crumbs");if(e)e.innerHTML=arr.map((a,i)=>i<arr.length-1?`<a href="${a[1]}">${a[0]}</a><span>›</span>`:`<span>${a[0]}</span>`).join("")};
// páginas
if(page==="home"){

 // carrossel
 const car=$("#carousel");
 if(car&&typeof SLIDES!=="undefined"&&SLIDES.length){
  const btn=b=>b.tipo==="wa"?`<a class="btn btn-wa" href="${wa(b.msg||MSG)}" target="_blank" rel="noopener">${I.wa}${b.texto}</a>`:`<a class="btn ${b.tipo==="ln"?"btn-ln":"btn-az"}" href="${b.link||"#"}">${b.texto}</a>`;
  const media=(s,i)=>{const im=s.imagem?`<img src="${s.imagem}" alt="${s.alt||""}"${i?' loading="lazy"':""}>`:"";
   if(!s.imagem)return `<div class="ph">Adicionar imagem do banner (1920×700 px)</div>`;
   return s.imagemMobile?`<picture><source media="(max-width:860px)" srcset="${s.imagemMobile}">${im}</picture>`:im};
  car.innerHTML=`<div class="slides">${SLIDES.map((s,i)=>{
   const b=(s.botoes||[])[0],tag=i?"h2":"h1";
   const inner=s.titulo?`${media(s,i)}<div class="shade"></div><div class="wrap">${s.etiqueta?`<span class="eyebrow">${s.etiqueta}</span>`:""}<${tag} class="tt">${s.titulo}</${tag}>${s.texto?`<p>${s.texto}</p>`:""}<div class="btns">${(s.botoes||[]).map(btn).join("")}</div></div>`
    :(b&&b.link?`<a href="${b.link}" aria-label="${s.alt||"Ver mais"}">${media(s,i)}</a>`:media(s,i));
   return `<div class="slide${i?"":" on"}" role="group" aria-roledescription="slide" aria-label="${i+1} de ${SLIDES.length}">${inner}</div>`}).join("")}</div>`
   +(SLIDES.length>1?`<button class="car-arrow car-prev" aria-label="Slide anterior">‹</button><button class="car-arrow car-next" aria-label="Próximo slide">›</button><div class="dots">${SLIDES.map((_,i)=>`<button aria-label="Ir para o slide ${i+1}" class="${i?"":"on"}"></button>`).join("")}</div>`:"");
  const sl=$$(".slide",car),dots=$$(".dots button",car);let at=0,t;
  const go=n=>{at=(n+sl.length)%sl.length;sl.forEach((x,i)=>x.classList.toggle("on",i===at));dots.forEach((x,i)=>x.classList.toggle("on",i===at))};
  if(sl.length>1){
   const play=()=>{stop();if(!matchMedia("(prefers-reduced-motion:reduce)").matches)t=setInterval(()=>go(at+1),6000)};
   const stop=()=>clearInterval(t);
   $(".car-prev",car).onclick=()=>{go(at-1);play()};$(".car-next",car).onclick=()=>{go(at+1);play()};
   dots.forEach((d,i)=>d.onclick=()=>{go(i);play()});
   car.onmouseenter=stop;car.onmouseleave=play;car.onfocusin=stop;car.onfocusout=play;
   let x0=0;car.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;stop()},{passive:true});
   car.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)go(at+(dx<0?1:-1));play()});
   car.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")go(at-1);if(e.key==="ArrowRight")go(at+1)});
   play();
  }
 }
 $("#cats").innerHTML=CATEGORIAS.map(c=>`<a class="card cat" href="produtos.html?cat=${c.id}">${imgOr(c.img,c.nome)}<div class="body"><h3>${c.nome}</h3><p>${c.desc}</p><span class="link">Ver produtos ${I.arr}</span></div></a>`).join("");
 $("#destaques").innerHTML=PRODUTOS.filter(p=>p.destaque).slice(0,3).map(card).join("");
}
if(page==="produtos"){
 crumbs([["Início","index.html"],["Nossos produtos",""]]);
 let cat=new URLSearchParams(location.search).get("cat")||"todas",q="",ord="destaque";
 const chips=$("#chips");
 const draw=()=>{
  chips.innerHTML=[{id:"todas",nome:"Todas as categorias"},...CATEGORIAS].map(c=>`<button class="chip ${c.id===cat?"on":""}" data-c="${c.id}">${c.nome}</button>`).join("");
  if(cat==="todas"&&!norm(q)){
   $("#ord").hidden=true;
   $("#count").textContent=`${CATEGORIAS.length} categoria${CATEGORIAS.length===1?"":"s"}`;
   $("#lista").innerHTML=CATEGORIAS.map(c=>`<a class="card cat" href="produtos.html?cat=${c.id}">${imgOr(c.img,c.nome)}<div class="body"><h3>${c.nome}</h3><p>${c.desc}</p><span class="link">Ver produtos ${I.arr}</span></div></a>`).join("");
   $("#vazio").hidden=!!CATEGORIAS.length;return;
  }
  $("#ord").hidden=false;
  let l=PRODUTOS.filter(p=>(cat==="todas"||p.categoria===cat)&&norm([p.nome,catNome(p.categoria),p.descricao,p.caracteristicas.join(" ")].join(" ")).includes(norm(q)));
  l.sort((a,b)=>ord==="recentes"?b.data.localeCompare(a.data):ord==="az"?a.nome.localeCompare(b.nome):(b.destaque-a.destaque));
  $("#count").textContent=`${l.length} produto${l.length===1?"":"s"} encontrado${l.length===1?"":"s"}`;
  $("#lista").innerHTML=l.length?l.map(card).join(""):"";
  $("#vazio").hidden=!!l.length;
 };
 chips.onclick=e=>{const b=e.target.closest("[data-c]");if(b){cat=b.dataset.c;draw()}};
 $("#q").oninput=e=>{q=e.target.value;draw()};$("#ord").onchange=e=>{ord=e.target.value;draw()};draw();
}
if(page==="produto"){
 const p=PRODUTOS.find(x=>x.id===new URLSearchParams(location.search).get("id"));
 if(!p){location.replace("404.html")}else{
  document.title=`${p.nome} | ${CONFIG.nome}`;
  crumbs([["Início","index.html"],["Produtos","produtos.html"],[catNome(p.categoria),"produtos.html?cat="+p.categoria],[p.nome,""]]);
  const imgs=p.imagens.length?p.imagens:[null,null];
  const sh=i=>imgs[i]?`<img src="${imgs[i]}" alt="${p.nome}">`:ph("Adicionar imagem");
  const msg=`Olá! Gostaria de solicitar um orçamento e obter mais informações sobre o produto ${p.nome}.`;
  $("#detalhe").innerHTML=`<div class="gal"><div class="main" id="main">${sh(0)}<button class="zoom" id="zoom" aria-label="Ampliar imagem">⤢</button></div><div class="thumbs">${imgs.map((_,i)=>`<button class="${i?"":"on"}" data-i="${i}" aria-label="Foto ${i+1}">${sh(i)}</button>`).join("")}</div><p class="note">Imagem ilustrativa · Modelo sujeito à confirmação</p></div>
  <div class="info"><span class="kicker">${catNome(p.categoria)}</span><h1>${p.nome}</h1><p>${p.descricao}</p><hr><h3>Detalhes da peça</h3><ul>${p.caracteristicas.map(c=>`<li>${c}</li>`).join("")}</ul><hr>
  <dl class="dl"><dt>Modelos</dt><dd>${p.modelos}</dd><dt>Cores</dt><dd>${p.cores}</dd><dt>Tecido</dt><dd>${p.tecido}</dd><dt>Personalização</dt><dd>${p.personalizacao}</dd></dl><br>
  <a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${I.wa}Solicitar orçamento desta peça</a></div>`;
  const lb=document.createElement("div");lb.className="lb";lb.innerHTML=`<button aria-label="Fechar">×</button><div></div>`;document.body.appendChild(lb);
  let cur=0;const open=()=>{lb.lastChild.innerHTML=sh(cur);lb.classList.add("on")};
  $("#zoom").onclick=open;lb.onclick=()=>lb.classList.remove("on");
  $$(".thumbs button").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;$("#main").firstChild.outerHTML=sh(cur);$$(".thumbs button").forEach(x=>x.classList.toggle("on",x===b))});
  const rel=PRODUTOS.filter(x=>x.id!==p.id).sort((a,b)=>(b.categoria===p.categoria)-(a.categoria===p.categoria)).slice(0,3);
  $("#relacionados").innerHTML=rel.map(card).join("");
 }
}
if(["sobre","diferenciais","contato"].includes(page))crumbs([["Início","index.html"],[document.body.dataset.titulo,""]]);
if(page==="contato"){
 $("#cinfo").innerHTML=`<li><b>WhatsApp</b><a class="link" data-wa href="#" target="_blank" rel="noopener">Iniciar conversa</a></li><li><b>Telefone</b>${CONFIG.telefone}</li><li><b>E-mail</b>${CONFIG.email}</li><li><b>Endereço</b>${CONFIG.endereco}</li><li><b>Horário de atendimento</b>${CONFIG.horario}</li><li><b>Redes sociais</b><a href="${CONFIG.instagram}">Instagram</a> · <a href="${CONFIG.facebook}">Facebook</a></li>`;
 $$("#cinfo [data-wa]").forEach(a=>a.href=wa(MSG));
 if(CONFIG.mapaEmbed)$("#mapa").innerHTML=`<iframe src="${CONFIG.mapaEmbed}" loading="lazy" title="Mapa"></iframe>`;else $("#mapa").innerHTML=ph("Mapa de localização (defina mapaEmbed em js/data.js)");
 // Formulário preparado: ao enviar, abre o WhatsApp com os dados (não simula envio por e-mail).
 $("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
  window.open(wa(`Olá! Meu nome é ${f.get("nome")} (${f.get("empresa")||"—"}).\nE-mail: ${f.get("email")}\nTelefone: ${f.get("telefone")||"—"}\nAssunto: ${f.get("assunto")||"—"}\n\n${f.get("mensagem")}`),"_blank")};
}
})();
