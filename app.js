const gift = window.GIFT;
const card = document.getElementById('card');
const progress = document.getElementById('progress');
const music = document.getElementById('music');
const sound = document.getElementById('sound');
let stage = 0;
let lit = new Set();
music.src = gift.audio;
function syncSound() {
  sound.setAttribute('aria-pressed', String(!music.paused));
  sound.setAttribute('aria-label', music.paused ? 'تشغيل الصوت' : 'إيقاف الصوت');
  sound.querySelector('span').textContent = music.paused ? 'تشغيل الصوت' : 'إيقاف الصوت';
}
async function playMusic() {
  try { await music.play(); } catch (_) { /* Browser may require a gesture or a local audio file. */ }
  syncSound();
}
sound.addEventListener('click', () => { if (music.paused) playMusic(); else music.pause(); });
music.addEventListener('play', syncSound);
music.addEventListener('pause', syncSound);
music.addEventListener('error', () => {
  sound.title = 'أضيفي ملف song.mp3 بجوار index.html لتشغيل الأغنية';
  syncSound();
});
playMusic();
document.addEventListener('click', e => {
  if (e.target.closest('#sound')) return;
  if (music.paused && !music.error) playMusic();
});

const lantern = `<svg viewBox="0 0 60 100" aria-hidden="true">
<g stroke="#d7a956" stroke-width="2" stroke-linejoin="round">
<path d="M30 2v13 M22 22l8-8 8 8 M15 34l7-12h16l7 12z" fill="#8b6835"/>
<path d="M15 34l-4 32 10 13h18l10-13-4-32z" fill="#72552e"/>
<path class="flame" d="M30 39c-4 9-10 15-7 23 3 8 14 8 16-1 1-7-6-14-9-22z"/>
<path d="M20 35l-3 30 8 12 M40 35l3 30-8 12 M11 66h38 M21 79l9 10 9-10 M30 89v8" fill="none"/>
</g></svg>`;
const scene = `<svg class="scene" viewBox="0 0 480 245" role="img" aria-label="هلال ومسجد في سماء رمضانية">
<defs>
 <radialGradient id="halo"><stop stop-color="#f8d58b" stop-opacity=".42"/><stop offset="1" stop-color="#f8d58b" stop-opacity="0"/></radialGradient>
 <linearGradient id="dome" x2="0" y2="1"><stop stop-color="#eac47b"/><stop offset="1" stop-color="#9a6636"/></linearGradient>
 <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#526f79"/><stop offset="1" stop-color="#20364b"/></linearGradient>
</defs>
<circle cx="240" cy="73" r="73" fill="url(#halo)"/>
<path d="M257 23a38 38 0 1 0 30 59 33 33 0 0 1-30-59z" fill="#f8d58b"/>
<g fill="#f8d58b"><path d="M120 34l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><path d="M355 30l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>
<circle cx="76" cy="82" r="2"/><circle cx="158" cy="22" r="2"/><circle cx="397" cy="68" r="2"/><circle cx="320" cy="17" r="2"/></g>
<g fill="url(#wall)" stroke="#ba985a" stroke-width="1.2">
<path d="M65 205v-91h18v91 M61 114l13-22 13 22z M74 92V80"/>
<path d="M397 205v-91h18v91 M393 114l13-22 13 22z M406 92V80"/>
<path d="M95 205v-49h290v49z"/>
<path d="M151 205v-49h178v49z"/>
<path d="M164 156c0-31 43-40 76-67 33 27 76 36 76 67z" fill="url(#dome)"/>
<path d="M240 90V76 M233 78q7 7 14 0" fill="none"/>
<path d="M126 156q0-17 23-30 23 13 23 30 M308 156q0-17 23-30 23 13 23 30" fill="url(#dome)"/>
</g>
<g fill="#efc57d" opacity=".9"><path d="M224 205v-25q0-10 16-19 16 9 16 19v25z"/>
<path d="M180 195v-16q0-6 7-11 7 5 7 11v16z M286 195v-16q0-6 7-11 7 5 7 11v16z"/>
<path d="M105 188v-12q0-5 6-9 6 4 6 9v12z M363 188v-12q0-5 6-9 6 4 6 9v12z"/></g>
<path d="M30 205q90-12 150 2t130 0 140-2" fill="none" stroke="#d3a762" stroke-width="2"/>
<path d="M48 216h384 M89 224h302" stroke="#b79053" opacity=".45"/>
</svg>`;
function addText(parent, tag, cls, value) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  el.textContent = value;
  parent.appendChild(el);
  return el;
}
function button(parent, label, cls, action) {
  const el = document.createElement('button');
  el.type = 'button'; el.className = cls; el.textContent = label;
  el.addEventListener('click', action); parent.appendChild(el); return el;
}
function go(n) { stage = n; lit = new Set(); render(); }
function render() {
  progress.replaceChildren();
  for (let i=0;i<4;i++) {
    const dot = document.createElement('span');
    dot.className = 'step' + (i===stage?' active':i<stage?' done':'');
    dot.setAttribute('aria-label', 'المرحلة '+(i+1)); progress.appendChild(dot);
  }
  card.replaceChildren();
  card.style.animation='none'; void card.offsetWidth; card.style.animation='';
  addText(card,'div','eyebrow','✦  هدية رمضانية  |  '+(stage+1)+' من 4  ✦');
  if (stage===0) {
    card.insertAdjacentHTML('beforeend',scene);
    addText(card,'h1','', 'أهلًا بليالي رمضان');
    addText(card,'p','', gift.name + '، في انتظاركِ مفاجأة صغيرة بين النجوم والفوانيس.');
    button(card,'ابدئي الرحلة','primary',()=>go(1));
  } else if (stage===1 || stage===2) {
    const isLantern = stage===1;
    addText(card,'h2','',isLantern?'نوّري الفوانيس':'اجمعي النجوم');
    addText(card,'p','',isLantern?'المسي كل فانوس عشان تنوّريه.':'المسي النجوم الأربع عشان تكمّلي كوكبتكِ.');
    const group = document.createElement('div');
    group.className = isLantern?'lanterns':'stars'; card.appendChild(group);
    const total = isLantern?3:4;
    const note = addText(card,'div','note','0 من '+total);
    const next = button(card,'المرحلة التالية','primary',()=>go(stage+1));
    next.disabled=true;
    for(let i=0;i<total;i++) {
      const b = document.createElement('button'); b.type='button';
      b.className=isLantern?'lantern':'star';
      b.setAttribute('aria-label',(isLantern?'فانوس ':'نجمة ')+(i+1));
      b.setAttribute('aria-pressed','false');
      if(isLantern) b.innerHTML=lantern; else b.textContent='✧';
      b.addEventListener('click',()=>{
        if(lit.has(i)) return;
        lit.add(i); b.classList.add('lit'); b.setAttribute('aria-pressed','true');
        if(!isLantern) b.textContent='★';
        note.textContent=lit.size+' من '+total;
        next.disabled=lit.size!==total;
        if(!next.disabled) { note.textContent='اكتملت الإضاءة ✦'; burst(); }
      });
      group.appendChild(b);
    }
    button(card,'رجوع','back',()=>go(stage-1));
  } else {
    card.insertAdjacentHTML('beforeend',scene);
    addText(card,'h2','','رسالتكِ وصلت');
    const letter=document.createElement('div'); letter.className='letter'; card.appendChild(letter);
    addText(letter,'p','',gift.message);
    addText(letter,'div','signature',gift.signature);
    const actions=document.createElement('div'); actions.className='actions'; card.appendChild(actions);
    button(actions,'احتفلي ✦','primary',burst);
    button(actions,'إعادة الرحلة','back',()=>go(0));
    burst();
  }
}
const canvas=document.getElementById('sky'), ctx=canvas.getContext('2d');
let w=0,h=0, particles=[], stars=[];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize() {
  w=innerWidth; h=innerHeight;
  const d=Math.min(devicePixelRatio||1,2);
  canvas.width=w*d; canvas.height=h*d; ctx.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:Math.min(110,Math.floor(w*h/9000))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.6+.4,p:Math.random()*6.28}));
}
function burst() {
  if(reduced) return;
  for(let i=0;i<85;i++) particles.push({x:w/2,y:h*.38,vx:(Math.random()-.5)*10,vy:-Math.random()*9-2,life:80+Math.random()*35});
}
function draw(t) {
  ctx.clearRect(0,0,w,h);
  for(const s of stars) {
    ctx.globalAlpha=reduced?.7:.45+.3*Math.sin(t/850+s.p);
    ctx.fillStyle='#f7d99e'; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
  }
  for(const p of particles) {
    ctx.globalAlpha=Math.min(1,p.life/30); ctx.fillStyle='#f5ce83';
    ctx.fillRect(p.x,p.y,4,4); p.x+=p.vx; p.y+=p.vy; p.vy+=.13; p.life--;
  }
  particles=particles.filter(p=>p.life>0); ctx.globalAlpha=1;
  if(!reduced) requestAnimationFrame(draw);
}
addEventListener('resize',()=>{resize(); if(reduced) draw(0);});
resize(); requestAnimationFrame(draw); render(); syncSound();
