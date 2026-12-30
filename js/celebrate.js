export function celebrate(){
  const box=document.createElement('div'),c=document.createElement('canvas'),t=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none;display:grid;place-items:center';
  c.style.cssText='position:absolute;inset:0';c.width=innerWidth;c.height=innerHeight;
  t.innerHTML='<img src="assets/stickers/congrats.png" alt="Congrats" style="width:min(80vw,320px)"><h1>Amazing!</h1>';
  t.style.cssText='position:relative;z-index:1;text-align:center;font-size:2rem;text-shadow:0 0 12px #fff,0 0 30px #fff';
  box.append(c,t);
  ['party','yay','balloons','amazing','scat1','sted1'].forEach((n,i)=>{
    const s=new Image();s.src=`assets/stickers/${n}.png`;
    s.style.cssText=`position:absolute;width:80px;${i%2?'right':'left'}:${4+i*2}%;top:${[5,9,72,77,19,64][i]}%`;
    box.append(s);s.animate([{scale:0},{scale:1.2},{scale:1}],{duration:700,delay:i*120,fill:'backwards'});
  });document.body.append(box);
  navigator.vibrate?.([100,60,200]);
  window.gsap?.from(t,{scale:0,rotate:-30,duration:1,ease:'elastic.out(1,.4)'});
  window.gsap?.fromTo('#puzzle',{scale:1},{scale:1.08,duration:.25,yoyo:true,repeat:3});
  const x=c.getContext('2d'),W=c.width,H=c.height,colors=['#e63e6d','#ff7aa2','#ffd166','#c77dff','#70d6ff'];
  const bits=[[0,H,6,-17],[W,H,-6,-17],[W/2,H/2,0,-6]].flatMap(([a,b,u,v])=>[...Array(70)].map(()=>({a,b,u:u+(Math.random()-.5)*10,v:v+(Math.random()-.5)*10,r:Math.random()*7,c:colors[Math.random()*5|0]})));
  let f=0;
  (function loop(){
    x.clearRect(0,0,W,H);
    for(const p of bits){
      p.a+=p.u;p.b+=p.v;p.v+=.3;p.u*=.98;p.v*=.98;p.r+=.2;
      x.save();x.translate(p.a,p.b);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-5,-3,10,7);x.restore();
    }
    if(++f<200)requestAnimationFrame(loop);else box.remove();
  })();
}

