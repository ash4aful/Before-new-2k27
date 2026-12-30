export function initMusic(src='assets/song.mp3'){
 const btn=document.querySelector('#music');
 const audio=Object.assign(new Audio(src),{loop:true});
 const events=['click','keydown'];
 const show=()=>btn.textContent=audio.paused?'♪':'❚❚';
 const stopWaiting=()=>events.forEach(t=>document.removeEventListener(t,first));
 const play=()=>audio.play().then(stopWaiting).catch(()=>{}); // blocked: wait for a tap
 const first=e=>{if(!btn.contains(e.target))play();};
 events.forEach(t=>document.addEventListener(t,first));
 btn.onclick=()=>{stopWaiting();audio.paused?play():audio.pause();};
 audio.onplay=audio.onpause=show;
 show();
 play(); // try to start as soon as the page opens
}