export function scratchCard(canvas){
  const w=canvas.width=canvas.offsetWidth,h=canvas.height=canvas.offsetHeight,x=canvas.getContext('2d');
  const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffb3c9');g.addColorStop(1,'#e63e6d');
  x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='600 24px Caveat';x.textAlign='center';x.fillText('Scratch me ★',w/2,h/2);
  x.globalCompositeOperation='destination-out';
  let moves=0;
  const rub=e=>{
    if(!e.buttons&&e.type==='pointermove')return;
    const r=canvas.getBoundingClientRect();
    x.beginPath();x.arc((e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height,22,0,7);x.fill();
    if(++moves>45)canvas.style.cssText='opacity:0;transition:opacity .8s;pointer-events:none';
  };
  canvas.onpointerdown=canvas.onpointermove=rub;
}
