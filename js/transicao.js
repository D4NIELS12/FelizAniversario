document.addEventListener("DOMContentLoaded", function () {

const entrarBtn = document.getElementById("entrarBtn");
const portal = document.getElementById("portal");
const mensagem = document.getElementById("mensagem");
const estrelasSecao = document.getElementById("estrelas");
const memoriasSecao = document.getElementById("memorias");
const admiracaoSecao = document.getElementById("admiracao");
const fotos = document.querySelectorAll(".foto");
const finalSecao = document.getElementById("final");

/* SETAS */
const setaCima = document.getElementById("setaCima");
const setaBaixo = document.getElementById("setaBaixo");

/* posição atual */
let secaoAtual = 0;

const secoes = [mensagem, estrelasSecao, memoriasSecao, admiracaoSecao, finalSecao];


/* BLOQUEAR SCROLL DO MOUSE */
window.addEventListener("wheel", function(e){
  e.preventDefault();
}, { passive:false });


/* ESCONDER SETAS NO INÍCIO */
setaCima.style.display = "none";
setaBaixo.style.display = "none";


/* BOTÃO ENTRAR */
entrarBtn.addEventListener("click", () => {

  portal.style.opacity = "0";

  setTimeout(() => {

    portal.style.display = "none";
    mensagem.classList.add("ativa");

    /* mostrar seta de baixo */
    setaBaixo.style.display = "block";

  }, 1000);

});


/* ===== SETA PARA BAIXO ===== */

setaBaixo.addEventListener("click", () => {

  if(secaoAtual < secoes.length - 1){

    secaoAtual++;

    secoes[secaoAtual].scrollIntoView({
      behavior:"smooth"
    });

  }

  atualizarSetas();

});


/* ===== SETA PARA CIMA ===== */

setaCima.addEventListener("click", () => {

  if(secaoAtual > 0){

    secaoAtual--;

    secoes[secaoAtual].scrollIntoView({
      behavior:"smooth"
    });

  }

  atualizarSetas();

});


/* ===== CONTROLE DAS SETAS ===== */

function atualizarSetas(){

  if(secaoAtual === 0){
    setaCima.style.display = "none";
  } else {
    setaCima.style.display = "block";
  }

  if(secaoAtual === secoes.length - 1){
    setaBaixo.style.display = "none";
  } else {
    setaBaixo.style.display = "block";
  }

}


/* ===== FOTOS SURGINDO ===== */

setTimeout(() => {

  fotos.forEach((foto, index) => {

    setTimeout(() => {
      foto.classList.add("aparecer");
    }, index * 700);

  });

}, 1200);



/* ===== CONSTELAÇÃO ===== */

const canvas = document.getElementById("constelacao");

if(canvas){

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const estrelas = [];

/* estrela cadente */
let estrelaCadente = null;

for (let i = 0; i < 35; i++) {

  estrelas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    brilho: Math.random(),
    velocidade: Math.random() * 0.02
  });

}


/* criar estrela cadente */

function criarEstrelaCadente(){

  estrelaCadente = {
    x: Math.random() * canvas.width,
    y: -50,
    velocidadeX: 7,
    velocidadeY: 7
  };

}


function desenhar() {

  ctx.clearRect(0,0,canvas.width,canvas.height);

  estrelas.forEach(e => {

    e.brilho += e.velocidade;

    if(e.brilho > 1 || e.brilho < 0.2){
      e.velocidade *= -1;
    }

    ctx.beginPath();
    ctx.arc(e.x,e.y,1.5,0,Math.PI*2);
    ctx.fillStyle = "rgba(255,255,255,"+e.brilho+")";
    ctx.fill();

  });

  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.lineWidth = 1;

  for(let i=0;i<estrelas.length;i++){

    for(let j=i+1;j<estrelas.length;j++){

      let dx = estrelas[i].x - estrelas[j].x;
      let dy = estrelas[i].y - estrelas[j].y;

      let dist = Math.sqrt(dx*dx + dy*dy);

      if(dist < 120){

        ctx.beginPath();
        ctx.moveTo(estrelas[i].x,estrelas[i].y);
        ctx.lineTo(estrelas[j].x,estrelas[j].y);
        ctx.stroke();

      }

    }

  }


/* ESTRELA CADENTE */

if(!estrelaCadente && Math.random() < 0.010){
  criarEstrelaCadente();
}

if(estrelaCadente){

  ctx.beginPath();
  ctx.moveTo(estrelaCadente.x, estrelaCadente.y);
  ctx.lineTo(
    estrelaCadente.x - 60,
    estrelaCadente.y - 60
  );

  ctx.strokeStyle = "white";
  ctx.lineWidth = 2;
  ctx.stroke();

  estrelaCadente.x += estrelaCadente.velocidadeX;
  estrelaCadente.y += estrelaCadente.velocidadeY;

  if(estrelaCadente.y > canvas.height){
    estrelaCadente = null;
  }

}

  requestAnimationFrame(desenhar);

}

desenhar();

}

});


/* ===== PARALLAX DA NEBULOSA ===== */

window.addEventListener("mousemove", (e)=>{

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  const nebula = document.querySelector(".nebula");

  if(nebula){
    nebula.style.transform =
    `translate(${x*30}px, ${y*30}px)`;
  }

});

const fotosMemorias = document.querySelectorAll(".grid-memorias img, .grid-memorias video");

fotosMemorias.forEach((foto, index)=>{

setTimeout(()=>{

foto.classList.add("aparecer");

}, index * 300);

});

const envelopes = document.querySelectorAll(".envelope").forEach(card => {

card.addEventListener("click", () => {

card.classList.toggle("open")

})

})

/* GERA POSIÇÃO FORA DA ÁREA PROTEGIDA */
function gerarPosicaoForaDaArea() {

  const areaEl = document.getElementById("areaProtegida");
  const area = areaEl ? areaEl.getBoundingClientRect() : null;

  let x, y;
  let dentroDaArea;

  do {
    x = Math.random() * window.innerWidth;
    y = Math.random() * window.innerHeight;

    dentroDaArea = area && (
      x > area.left &&
      x < area.right &&
      y > area.top &&
      y < area.bottom
    );

  } while (area && dentroDaArea);

  return { x, y };

}

const button = document.getElementById("btnSurpresa");

const mensagens = [
  "SEUS OLHOS💖",
  "SEU SORRISO😍",
  "SUA ALEGRIA😄",
  "SEU CARINHO🥰",
  "EU TE AMO ❤️",
  "SUA RISADA",
  "SUA HONESTIDADE",
];

button.addEventListener("click", () => {

  /* 💬 MENSAGENS */
  for(let i = 0; i < 20; i++){
    setTimeout(() => {

      const span = document.createElement("span");
      span.className = "mensagem-float";
      span.innerText = mensagens[Math.floor(Math.random()*mensagens.length)];

      const pos = gerarPosicaoForaDaArea();
      span.style.left = pos.x + "px";
      span.style.top = pos.y + "px";

      document.body.appendChild(span);

      setTimeout(() => span.remove(), 3000);

    }, i * 120);
  }

  /* 💓 CORAÇÕES CAINDO */
  for(let i = 0; i < 25; i++){
    setTimeout(() => {

      const heart = document.createElement("div");
      heart.className = "coracao";
      heart.innerText = "💓";

      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.fontSize = (15 + Math.random()*20) + "px";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 4000);

    }, i * 100);
  }

  /* 🎆 PARTÍCULAS */
  for(let i = 0; i < 40; i++){
    const p = document.createElement("div");
    p.className = "particula";

    p.style.left = Math.random() * window.innerWidth + "px";
    p.style.top = Math.random() * window.innerHeight + "px";

    document.body.appendChild(p);

    setTimeout(() => p.remove(), 2000);
  }

});

const btnFinal = document.getElementById("btnFinal");

btnFinal.addEventListener("click", () => {

  /* ESCURECER TUDO */
  document.body.style.transition = "1s";
  document.body.style.background = "black";

  /* CRIAR MENSAGEM FINAL */
  const msg = document.createElement("div");

  msg.innerHTML = `
    Eu gosto muito de você 💖<br>
    <span style="font-size:20px; opacity:0.7;">
      Obrigado por fazer parte da minha vida
    </span>
  `;

  msg.style.position = "fixed";
  msg.style.top = "50%";
  msg.style.left = "50%";
  msg.style.transform = "translate(-50%, -50%) scale(0)";
  msg.style.textAlign = "center";
  msg.style.color = "white";
  msg.style.zIndex = "999";
  msg.style.fontSize = "42px";

  document.body.appendChild(msg);

  setTimeout(()=>{
    msg.style.transition = "1s ease";
    msg.style.transform = "translate(-50%, -50%) scale(1)";
  },200);

  /* CORAÇÕES SUBINDO */
  for(let i=0; i<25; i++){

    setTimeout(()=>{

      const heart = document.createElement("div");
      heart.innerHTML = "💓";

      heart.style.position = "fixed";
      heart.style.left = Math.random()*100 + "vw";
      heart.style.bottom = "-20px";
      heart.style.fontSize = (20 + Math.random()*20) + "px";
      heart.style.opacity = 0.8;
      heart.style.zIndex = 998;

      heart.style.transition = "4s linear";

      document.body.appendChild(heart);

      setTimeout(()=>{
        heart.style.transform = `translateY(-110vh)`;
        heart.style.opacity = 0;
      },100);

    }, i*150);

  }

  /* PARTÍCULAS BRILHANDO */
  for(let i=0; i<40; i++){

    const p = document.createElement("div");

    p.style.position = "fixed";
    p.style.width = "3px";
    p.style.height = "3px";
    p.style.background = "white";
    p.style.borderRadius = "50%";
    p.style.top = Math.random()*100 + "vh";
    p.style.left = Math.random()*100 + "vw";
    p.style.opacity = Math.random();

    p.style.animation = "piscar 2s infinite alternate";

    document.body.appendChild(p);
  }

});