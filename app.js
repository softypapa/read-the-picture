'use strict';
const $=x=>document.getElementById(x);
const stage=document.querySelector('.stage'), level=$('level'), art=$('art'), answerArea=$('answers');
const reveal=$('advance'), hide=$('hide'), credits=$('credits'), full=$('full'), dialog=$('credit-dialog');
const letters=['A','B','C'];
const position={Basic:0,Intermediate:0,Advanced:0,Poetry:0};
let index=0, shown=false, current=null;
const ruledOut=new Set();
function render(){
  const name=level.value, deck=window.CARDS[name];
  current=deck[index];stage.dataset.level=name;$('round').textContent=(index+1)+' of '+deck.length;
  const good=letters[current.correct];
  const prompt=$('prompt'), heading=shown?good+' is correct. '+current.clue:(name==='Poetry'?'Which poem matches?':name==='Basic'?'Which sentence matches?':'Which description matches?');
  if(prompt.textContent!==heading)prompt.textContent=heading;
  if(art.getAttribute('src')!==current.image)art.setAttribute('src',current.image);
  art.alt=shown?current.alt:'Artwork for this round. The visual clues are described after the answer is revealed.';
  const needsChoices=answerArea.dataset.round!==name+':'+index;
  if(needsChoices){
    answerArea.dataset.round=name+':'+index;
    answerArea.replaceChildren(...current.options.map((option,i)=>{
      const b=document.createElement('button');b.type='button';b.className='answer';
      const marker=document.createElement('span');marker.className='letter';marker.textContent=letters[i];
      const mark=document.createElement('span');mark.className='mark';mark.setAttribute('aria-hidden','true');
      const badge=document.createElement('span');badge.className='badge';badge.append(marker,mark);
      const words=document.createElement('span');words.className='words';words.textContent=option;
      b.append(badge,words);b.addEventListener('click',()=>guess(i));return b;
    }));
  }
  [...answerArea.children].forEach((b,i)=>{
    const wrong=ruledOut.has(i), right=shown&&i===current.correct;
    b.dataset.wrong=String(wrong);
    b.dataset.correct=String(right);
    b.querySelector('.mark').textContent=wrong?'×':right?'✓':'';
    b.setAttribute('aria-label',letters[i]+'. '+current.options[i]+(wrong?' Ruled out.':right?' Correct.':''));
    b.setAttribute('aria-disabled',String(shown||wrong));
  });
  hide.hidden=!shown;credits.hidden=!shown;
  reveal.textContent=shown?(index===deck.length-1?'Play again':'Next picture'):'Reveal answer';
  const preload=new Image();preload.src=deck[(index+1)%deck.length].image;
}
function guess(i){
  if(shown||ruledOut.has(i))return;
  if(i===current.correct){show();return;}
  ruledOut.add(i);render();
  const left=letters.length-ruledOut.size;
  $('guess-status').textContent=letters[i]+' ruled out. '+left+(left===1?' choice left.':' choices left.');
}
function show(){shown=true;$('guess-status').textContent='';render()}
function resetGuess(){shown=false;ruledOut.clear();$('guess-status').textContent='';render()}
function next(){index=(index+1)%window.CARDS[level.value].length;position[level.value]=index;resetGuess()}
reveal.addEventListener('click',()=>shown?next():show());
hide.addEventListener('click',()=>{resetGuess();reveal.focus()});
level.addEventListener('change',()=>{index=position[level.value];resetGuess()});
full.addEventListener('click',async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
  else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
 }catch{/* On unsupported browsers the game remains usable. */}
});
if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)full.hidden=true;
document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Exit full screen':'Full screen'});
credits.addEventListener('click',()=>{
 $('credit-text').textContent=current.credit+' · Public domain';
 $('credit-link').href=current.source;dialog.showModal();
});
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName))return;
 const i=letters.indexOf(e.key.toUpperCase());
 if(i>=0&&!shown){e.preventDefault();guess(i);return}
 if(e.key==='ArrowRight'&&shown){e.preventDefault();next()}
});
render();
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
