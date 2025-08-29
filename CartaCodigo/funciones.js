// 🔐 Cambia aquí tu contraseña
const PASSWORD = "Amanecidos"; // ← cámbiala

// Guarda el estado de desbloqueo
const KEY = "loveLetterUnlocked";

const pwInput = document.getElementById('pw');
const openBtn = document.getElementById('open');
const error = document.getElementById('error');
const gate = document.getElementById('gate');
const letter = document.getElementById('letter');
const card = document.getElementById('card');
const hintText = document.getElementById('hintText');

// Carga pista desde data-hint
hintText.textContent = gate.dataset.hint || 'Esa canción que nos queda a la perfección, es de Odisseo';

// Restaurar estado
if(localStorage.getItem(KEY) === 'true'){
  showLetter(true);
}

openBtn.addEventListener('click', tryOpen);
pwInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ tryOpen(); }});

document.getElementById('reset').addEventListener('click', ()=>{
  localStorage.removeItem(KEY);
  letter.style.display = 'none';
  gate.style.display = 'grid';
  card.classList.remove('glow');
  pwInput.value = '';
  error.textContent='';
  pwInput.focus();
});

document.getElementById('setHint').addEventListener('click', ()=>{
  const show = document.getElementById('hint');
  show.style.display = (show.style.display === 'none') ? 'block' : 'none';
});

function tryOpen(){
  const value = pwInput.value.trim();
  if(!value){
    error.textContent = 'Escribe la contraseña 😉';
    return;
  }
  if(normalize(value) === normalize(PASSWORD)){
    showLetter();
  } else {
    error.textContent = 'Mmm... no es esa. Intenta con la pista ✨';
    shake(card);
  }
}

function showLetter(silent){
  gate.style.display = 'none';
  letter.style.display = 'block';
  letter.setAttribute('aria-hidden','false');
  card.classList.add('glow');
  localStorage.setItem(KEY, 'true');
  if(!silent) confetti();
}

function normalize(s){
  return s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
}

function shake(el){
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(0)' }
  ], { duration: 250 });
}

// 🎉 Confeti simple
function confetti(){
  const c = document.getElementById('fx');
  const ctx = c.getContext('2d');
  const w = c.width = innerWidth;
  const h = c.height = innerHeight;
  const N = 160;
  const P = [];
  for(let i=0;i<N;i++){
    P.push({
      x: Math.random()*w,
      y: -20 - Math.random()*h*0.4,
      r: 4 + Math.random()*4,
      vx: -1 + Math.random()*2,
      vy: 2 + Math.random()*3,
      rot: Math.random()*Math.PI,
      vr: -0.1 + Math.random()*0.2
    });
  }
  let t = 0; const T = 2200;
  const start = performance.now();
  (function loop(now){
    t = now - start; ctx.clearRect(0,0,w,h);
    P.forEach(p=>{
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const g = ctx.createLinearGradient(-p.r,-p.r,p.r,p.r);
      g.addColorStop(0,'#ff4d6d');
      g.addColorStop(1, Math.random()>.5 ? '#6df2ff' : '#ffd166');
      ctx.fillStyle = g;
      ctx.fillRect(-p.r, -p.r, p.r*2, p.r*2*0.6);
      ctx.restore();
    });
    if(t < T) requestAnimationFrame(loop); else ctx.clearRect(0,0,w,h);
  })(start);
}
