export function fireworks(c){
  const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  let p=[],raf,t=0;
  const boom=(a=Math.random()*c.width,b=Math.random()*c.height*.55)=>{
    const color=['#e63e6d','#ff7aa2','#ff9eb5','#ffb347','#d94fd0'][Math.random()*5|0];
    for(let i=0;i<50;i++){const g=Math.random()*7,s=1+Math.random()*4;p.push({a,b,u:Math.cos(g)*s,v:Math.sin(g)*s,l:70,color});}
  };
  const loop=()=>{
    x.clearRect(0,0,c.width,c.height);
    if(t++%35===0)boom();
    p=p.filter(q=>q.l-->0);
    for(const q of p){q.a+=q.u;q.b+=q.v;q.v+=.04;q.u*=.98;x.globalAlpha=q.l/70;x.fillStyle=q.color;x.beginPath();x.arc(q.a,q.b,3,0,7);x.fill();}
    raf=requestAnimationFrame(loop);
  };
  const tap=e=>boom(e.clientX,e.clientY);
  addEventListener('pointerdown',tap);loop();
  return ()=>{cancelAnimationFrame(raf);removeEventListener('pointerdown',tap);};
}
