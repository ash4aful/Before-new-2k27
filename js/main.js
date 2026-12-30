import C from '../config.js';
import {celebrate} from './celebrate.js';
import {floaters,type} from './animations.js';
import {initNav} from './navigation.js';
import {initPuzzle} from './puzzle.js';
import {initAlbum} from './scrapbook.js';
import {initEnvelope} from './envelope.js';
import {fireworks} from './fireworks.js';
import {initMusic} from './music.js';
initMusic();
const fill=s=>s.replaceAll('{name}',C.name), $=s=>document.querySelector(s);
let solved=false, stop;
floaters(); initMusic(C.music);
initEnvelope(fill(C.letter)+'\n\nYour Stranger,\n'+C.from);
const nav=initNav({
  canNext:i=>i!==1||solved,
  onShow:(i,sec)=>{
    stop?.(); stop=null;
    if(i===0) type(sec,[[$('#wish'),fill(C.wish)],...C.shayari.map(t=>[null,fill(t)])]);
    if(i===2) initAlbum(C.memories);
    if(i===4){$('#finale').textContent=C.finale; stop=fireworks($('#sky'));}
  }
});
initPuzzle(C.puzzlePhoto,()=>{solved=true;nav.refresh();celebrate();});
setTimeout(()=>{$('#loader').remove();nav.go(0);},2200);
