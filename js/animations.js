import LAYOUT from './layout.js';
export function pic(src,fallback,cls=''){
  const i=new Image();i.alt='';i.className=cls;
  i.onerror=()=>{if(fallback){i.onerror=null;i.src=fallback;}else i.remove();};
  i.src=src;return i;
}
export function floaters(){
  const box=document.querySelector('#floaters');
  for(let i=0;i<8;i++){
    const e=document.createElement('i');e.textContent=i%2?'•':'✦';
    e.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*16}px;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*10}s`;
    box.append(e);
  }
}
export function stickers(sec){
  sec.querySelectorAll('.stk').forEach(e=>e.remove());
  const key=['wish','puzzle','album','letter','finale'][[...document.querySelectorAll('section')].indexOf(sec)];
  requestAnimationFrame(()=>{
    const view=sec.clientHeight,full=sec.scrollHeight;
    LAYOUT[key].forEach(([name,x,y,size],k)=>{
      const img=pic(`assets/stickers/${name.includes('.')?name:name+'.png'}`,null,'stk');
      // neeche wale sticker content ke end se gine jaate hain, taaki letter ke upar na aayein
      const top=y<50?view*y/100:full-view*(100-y)/100;
      img.style.cssText=`left:${x}%;top:${top}px;width:${size}px;height:${size}px;animation-delay:${k*.12}s,-${k*.6}s`;
      sec.append(img);
    });
  });
}
let done=false;
export async function type(sec,lines){
  if(done)return;done=true;
  stickers(sec); // typing ke saath hi stickers
  const out=sec.querySelector('#shayari');
  for(const [el,text] of lines){
    const p=el||out.appendChild(document.createElement('p'));
    p.classList.add('typing');
    for(const ch of text){p.textContent+=ch;await new Promise(r=>setTimeout(r,75));}
    p.classList.remove('typing');
  }
  if(sec.scrollHeight>sec.clientHeight)stickers(sec); // content lamba ho to neeche wale dobara set
}