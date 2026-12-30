const S=150,M=S/4,COLS=4,ROWS=5,W=S*COLS,H=S*ROWS;

export function initPuzzle(src,onSolve){
  const board=document.querySelector('#puzzle'),status=document.querySelector('#status');
  const tray=document.createElement('div');tray.id='tray';board.after(tray);
  status.textContent='Drug Pices from the bottom';
  const img=new Image();
  img.onload=()=>build(img);
  img.onerror=()=>build(poster());
  if(src)img.src=src;else build(poster());
  

  function build(pic){
    const full=document.createElement('canvas');full.width=W;full.height=H;
    const iw=pic.naturalWidth||pic.width,ih=pic.naturalHeight||pic.height,k=Math.max(W/iw,H/ih);
    full.getContext('2d').drawImage(pic,(W-iw*k)/2,(H-ih*k)/2,iw*k,ih*k);
    const ghost=document.createElement('canvas');ghost.width=W;ghost.height=H;ghost.className='ghostpic';
    ghost.getContext('2d').drawImage(full,0,0);board.append(ghost);

    const sign=()=>Math.random()<.5?1:-1;
    const hz=[...Array(ROWS)].map(()=>[...Array(COLS)].map(sign));
    const vt=[...Array(ROWS)].map(()=>[...Array(COLS)].map(sign));
    const pieces=[];

    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const el=document.createElement('canvas');el.width=el.height=S+2*M;el.className='piece';
      const x=el.getContext('2d');x.translate(M,M);x.beginPath();x.moveTo(0,0);
      const edge=(ax,ay,bx,by,d)=>{
        const dx=bx-ax,dy=by-ay,p=(t,n)=>[ax+dx*t+dy*n*d,ay+dy*t-dx*n*d];
        if(d){
          x.lineTo(...p(.35,0));
          x.bezierCurveTo(...p(.45,0),...p(.3,.22),...p(.5,.22));
          x.bezierCurveTo(...p(.7,.22),...p(.55,0),...p(.65,0));
        }
        x.lineTo(bx,by);
      };
      edge(0,0,S,0,r?-hz[r-1][c]:0);
      edge(S,0,S,S,c<COLS-1?vt[r][c]:0);
      edge(S,S,0,S,r<ROWS-1?hz[r][c]:0);
      edge(0,S,0,0,c?-vt[r][c-1]:0);
      x.save();x.clip();x.drawImage(full,-c*S,-r*S);x.restore();
      x.strokeStyle=x.createPattern(full,'no-repeat');x.translate(-c*S,-r*S);x.lineWidth=2;x.stroke();   // seam bharne ke liye
      x.translate(c*S,r*S);x.strokeStyle='#ffffffaa';x.lineWidth=.6;x.stroke();   // patli line (~0.3px)
      el.dataset.r=r;el.dataset.c=c;pieces.push(el);
    }
    pieces.sort(()=>Math.random()-.5);

    let placed=0;
    const fill=()=>{while(tray.children.length<4&&pieces.length)tray.append(pieces.pop());};
    fill();

    tray.onpointerdown=e=>{
      const el=e.target;
      if(!el.classList.contains('piece'))return;
      const size=board.clientWidth*.375,next=el.nextSibling;
      const move=ev=>{el.style.left=`${ev.clientX-size/2}px`;el.style.top=`${ev.clientY-size/2-40}px`;};
      document.body.append(el);el.classList.add('drag');el.style.width=`${size}px`;
      el.setPointerCapture(e.pointerId);move(e);
      el.onpointermove=move;
      const drop=ev=>{
        el.onpointermove=el.onpointerup=el.onpointercancel=null;
        const b=board.getBoundingClientRect(),p=el.getBoundingClientRect(),slot=b.width/COLS;
        const c=+el.dataset.c,r=+el.dataset.r;
        const off=Math.hypot(p.left+p.width/2-b.left-(c+.5)*slot,p.top+p.height/2-b.top-(r+.5)*slot);
        el.classList.remove('drag');el.removeAttribute('style');
        if(ev.type==='pointerup'&&off<slot*.5){
          el.classList.add('set');
          el.style.left=`${(c*S-M)/W*100}%`;el.style.top=`${(r*S-M)/H*100}%`;
          board.append(el);placed++;fill();
          status.textContent=`${placed*5}% complete`;
          if(placed===COLS*ROWS){tray.remove();board.classList.add('done');status.textContent='Congratulations! You complete Puzzle';onSolve();}
        }else tray.insertBefore(el,next);
      };
      el.onpointerup=el.onpointercancel=drop;
    };
  }
}
