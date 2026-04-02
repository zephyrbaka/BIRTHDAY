function toggleLetter(el){
  const letter=el.querySelector('.letter');
  letter.classList.toggle('open');
  createHearts(5);
}

function flip(el){
  el.classList.toggle('flipped');
  createHearts(3);
}

function releaseWish(el,wish){
  if(el.classList.contains('flipped')) return;
  el.classList.add('flipped');
  el.querySelector('.flip-back').textContent=wish+' ✨';
  createHearts(4);
}

function createHearts(count){
  const emojis=['💖','🌸','✨','🎀','💕'];
  for(let i=0;i<count;i++){
    setTimeout(()=>{
      const h=document.createElement('div');
      h.className='floating';
      h.textContent=emojis[Math.floor(Math.random()*emojis.length)];
      h.style.left=Math.random()*100+'vw';
      h.style.top='100vh';
      h.style.fontSize=(Math.random()*20+20)+'px';
      document.body.appendChild(h);
      setTimeout(()=>h.remove(),4000);
    },i*100);
  }
}

function launchConfetti(){
  const colors=['#ff4d6d','#ff8fa3','#ffc2d1','#ffd700','#87ceeb','#ffb6c1'];
  for(let i=0;i<80;i++){
    setTimeout(()=>{
      const c=document.createElement('div');
      c.className='floating';
      c.style.left=Math.random()*100+'vw';
      c.style.width=c.style.height=Math.random()*10+5+'px';
      c.style.background=colors[Math.floor(Math.random()*colors.length)];
      c.style.borderRadius=Math.random()>0.5?'50%':'2px';
      document.body.appendChild(c);
      setTimeout(()=>c.remove(),4000);
    },i*30);
  }
}

window.onload=()=>setTimeout(launchConfetti,800);

let musicPlaying=false;
function toggleMusic(){
  document.querySelector('.music-btn').textContent=musicPlaying?'🎵':'🔇';
}