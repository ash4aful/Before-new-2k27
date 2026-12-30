import {stickers} from './animations.js';
export function initNav({canNext,onShow}){
  const all=[...document.querySelectorAll('section')],back=document.querySelector('#back'),next=document.querySelector('#next');
  let i=0;
  const refresh=()=>{back.hidden=i===0;next.hidden=i===all.length-1;next.disabled=!canNext(i);};
  function go(n){
    const dir=n<i?-1:1;i=n;
    all.forEach((s,k)=>s.classList.toggle('active',k===i));
    window.gsap?.fromTo(all[i],{opacity:0,x:60*dir,filter:'blur(8px)'},{opacity:1,x:0,filter:'blur(0px)',duration:.7,clearProps:'transform,filter'});
    refresh();if(i)stickers(all[i]);onShow(i,all[i]);
  }
  next.onclick=()=>canNext(i)&&go(i+1);
  back.onclick=()=>go(i-1);
  document.querySelector('#replay').onclick=()=>go(0);
  return {go,refresh};
}
