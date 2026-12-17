// Reusable MC quiz: <div class="quiz" data-correct="2" data-why="..."><p>Frage</p><button>..</button>...</div>
document.querySelectorAll('.quiz').forEach(q=>{
  const btns=[...q.querySelectorAll('button')];const correct=+q.dataset.correct;
  const fb=document.createElement('div');fb.className='fb';q.appendChild(fb);
  btns.forEach((b,i)=>b.addEventListener('click',()=>{
    btns.forEach(x=>x.classList.remove('ok','bad'));
    if(i===correct){b.classList.add('ok');fb.innerHTML='✓ Richtig. '+(q.dataset.why||'');}
    else{b.classList.add('bad');fb.innerHTML='✗ Noch nicht. Zähl die Hemmungen in deiner Skizze nochmal.';}
  }));
});
// Optional stopwatch: <div class="timer" data-timer></div>
document.querySelectorAll('[data-timer]').forEach(t=>{const s=Date.now();setInterval(()=>{const d=Math.floor((Date.now()-s)/1000);t.textContent='⏱ '+Math.floor(d/60)+':'+String(d%60).padStart(2,'0')+'  (Ziel: 2:30)';},1000);});
