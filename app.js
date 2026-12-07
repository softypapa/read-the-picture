'use strict';
const $=x=>document.getElementById(x);
const stage=document.querySelector('.stage'), level=$('level'), art=$('art'), answerArea=$('answers'), choices=$('choices');
const reveal=$('advance'), hide=$('hide'), credits=$('credits'), full=$('full'), dialog=$('credit-dialog');
const pictureDialog=$('picture-dialog'), largeArt=$('large-art'), tools=$('teacher-tools');
const wide=$('wide'), viewArt=$('view-art'), viewDetail=$('view-detail');
const reviewedDetails=new Set(['art/800162439.jpg']);
const letters=['A','B','C'];
const wideKey='read-the-picture:wider-answers:v1';
try{stage.dataset.wide=String(localStorage.getItem(wideKey)==='true')}catch{}
const compact=matchMedia('(min-width:760px) and (min-aspect-ratio:6/5)');
let pendingFit=0;
function fitChoices(){
 cancelAnimationFrame(pendingFit);
 pendingFit=requestAnimationFrame(()=>{
  delete stage.dataset.autowide;delete stage.dataset.dense;delete stage.dataset.long;
  if(!compact.matches||stage.dataset.mode==='guess')return;
  const overflows=()=>Array.from(choices.children).some(card=>{
   if(card.hidden)return false;
   const body=card.querySelector('.words'), style=getComputedStyle(card);
   return body.scrollHeight > card.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)+2;
  });
  if(overflows()&&stage.dataset.wide!=='true')stage.dataset.autowide='true';
  if(overflows())stage.dataset.dense='true';
  if(overflows())stage.dataset.long='true';
 });
}
window.addEventListener('resize',fitChoices);
wide.addEventListener('click',()=>{
 const next=stage.dataset.wide!=='true';
 stage.dataset.wide=String(next);wide.setAttribute('aria-pressed',String(next));
 try{localStorage.setItem(wideKey,String(next))}catch{}
 tools.open=false;tools.querySelector('summary').focus();fitChoices();
});
wide.setAttribute('aria-pressed',String(stage.dataset.wide==='true'));
function openPicture(detail){
 if(!current||art.hidden)return;
 const heading=$('picture-heading');
 heading.textContent=detail?'Checked detail':'Whole picture';
 pictureDialog.dataset.tigerDetail=String(detail);
 largeArt.src=current.image;largeArt.alt=art.alt;
 tools.open=false;pictureDialog.showModal();
}
viewArt.addEventListener('click',()=>openPicture(false));
viewDetail.addEventListener('click',()=>openPicture(true));
pictureDialog.addEventListener('close',()=>{largeArt.removeAttribute('src');tools.querySelector('summary').focus()});
document.addEventListener('click',e=>{if(tools.open&&!tools.contains(e.target))tools.open=false;});
const mode=$('mode'), cover=$('picture-cover'), description=$('description'), guessLevel=$('guess-level'), guessLevelLabel=$('guess-level-label');
const guessPrompts={
 'art/11140.jpg':'Children are holding hands in a field. A little red schoolhouse is nearby.',
 'art/436524.jpg':'Yellow sunflowers lie flat on a blue surface.',
 'art/459112.jpg':'One girl sits at a piano. Another girl stands beside her.',
 'art/436947.jpg':'Two people sit in a wooden boat on blue water.',
 'art/800125946.jpg':'A woman in a yellow skirt sits on a swing hanging from a tree.',
 'art/800095257.jpg':'A woman holds a sleeping child against her shoulder.',
 'art/800173173.jpg':'A boy in a hat holds a fishing rod beside a stream.',
 'art/800162524.jpg':'A man in purple and red rides a light-colored horse.',
 'art/800140161.jpg':'Laundry hangs on a line between two brick buildings.',
 'art/800099443.jpg':'A boy in a brown coat stands beside a dog. The dog looks up at him.',
 'art/800150027.jpg':'Two people play cards at a small table. A lamp lights the table.',
 'art/800157501.jpg':'A boy drinks from a glass. He holds a bottle in his other hand.',
 'art/800128072.jpg':'A woman with a book sits on the grass in a green meadow.',
 'art/800079587.jpg':'A man rides a donkey and carries an umbrella.',
 'art/800159503.jpg':'A woman stands beside sheep on the grass near some trees.',
 'art/800163350.jpg':'A young man in a white shirt holds a brush beside a small painting.',
 'art/800155822.jpg':'A man in a dark coat wears round glasses with green lenses.',
 'art/800152450.jpg':'A woman sits on the back of a pale elephant.',
 'art/800121261.jpg':'A woman in a pink dress holds a violin across her lap.',
 'art/800166508.jpg':'A woman in a long white dress lies on the grass beside a tree.',
};
const countryCards=window.COUNTRY_CARDS||[];
const sourceDecks={...window.CARDS,Guess:[...window.CARDS.Basic.filter(c=>Object.hasOwn(guessPrompts,c.image)),...(window.GUESS_CARDS||[])]};
const challengeDecks=window.GUESS_CHALLENGES||{};
for(const name of ['Intermediate','Advanced'])if(challengeDecks[name]?.length)sourceDecks['Guess '+name]=challengeDecks[name];
if(countryCards.length)sourceDecks.Country=countryCards;
const isGuess=()=>mode.value==='guess';
const isCountry=()=>mode.value==='country'&&countryCards.length>0;
const deckName=()=>isGuess()?(guessLevel.value!=='Basic'&&sourceDecks['Guess '+guessLevel.value]?'Guess '+guessLevel.value:'Guess'):isCountry()?'Country':level.value;

const shuffleKey='read-the-picture:last-openings:v1';
function shuffle(cards,avoid){
  const deck=cards.slice();
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  // If possible, rule out starting with the same picture two sessions in a row.
  if(deck.length>1&&deck[0]===avoid){
    const j=1+Math.floor(Math.random()*(deck.length-1));
    [deck[0],deck[j]]=[deck[j],deck[0]];
  }
  return deck;
}
function openDecks(){
  let previous={};
  try{previous=JSON.parse(window.localStorage.getItem(shuffleKey))||{}}catch{}
  const openings={},decks={};
  for(const [name,cards] of Object.entries(sourceDecks)){
    decks[name]=shuffle(cards,cards[previous[name]]);
    openings[name]=cards.indexOf(decks[name][0]);
  }
  try{window.localStorage.setItem(shuffleKey,JSON.stringify(openings))}catch{}
  return decks;
}
const decks=openDecks();
const position=Object.fromEntries(Object.keys(decks).map(name=>[name,0]));
let index=0, shown=false, current=null;
const ruledOut=new Set();
function render(){
  const name=deckName(), deck=decks[name];
  current=deck[index];stage.dataset.level=name;$('round').textContent=(index+1)+' of '+deck.length;
  const guessing=isGuess(), country=isCountry();
  stage.dataset.mode=guessing?'guess':country?'country':'match';stage.dataset.revealed=String(shown);
  level.hidden=guessing||country;
  guessLevel.hidden=guessLevelLabel.hidden=!guessing;
  const coverPicture=guessing&&!shown;
  art.hidden=coverPicture;cover.hidden=!coverPicture;
  answerArea.hidden=guessing;description.hidden=!guessing;
  $('clue').hidden=guessing||!shown;
  viewArt.hidden=coverPicture;viewDetail.hidden=!shown||!reviewedDetails.has(current.image);
  wide.hidden=guessing;
  // A fresh picture always starts blacked out, with no caption or alt-text leak.
  if(coverPicture){
    art.alt='';art.removeAttribute('src');
  }else if(art.getAttribute('src')!==current.image)art.setAttribute('src',current.image);
  if(guessing){
    $('prompt').textContent=shown?'How close were you?':'What do you picture?';
    description.textContent=current.description||guessPrompts[current.image];
    art.alt=shown?current.alt:'';
    hide.hidden=!shown;hide.textContent='Hide picture';credits.hidden=!shown;credits.textContent='Art credit';
    reveal.textContent=shown?(index===deck.length-1?'Play again':'Next picture'):'Reveal picture';
    if(!shown){const preload=new Image();preload.src=current.image}
    fitChoices();return;
  }
  hide.textContent='Hide answer';
  credits.textContent=country?'Photo credit':'Art credit';
  const good=letters[current.correct];
  const prompt=$('prompt'), heading=country?(shown?'Country revealed':'Which country is this?'):shown?good+' is correct.':(name==='Poetry'?'Which poem matches?':name==='Basic'?'Which sentence matches?':'Which description matches?');
  if(prompt.textContent!==heading)prompt.textContent=heading;
  $('clue-text').textContent=shown?current.clue:'';
  if(art.getAttribute('src')!==current.image)art.setAttribute('src',current.image);
  art.alt=shown?current.alt:country?current.neutralAlt:'Artwork for this round. The visual clues are described after the answer is revealed.';
  const needsChoices=choices.dataset.round!==name+':'+index;
  if(needsChoices){
    choices.dataset.round=name+':'+index;
    choices.replaceChildren(...current.options.map((option,i)=>{
      const b=document.createElement('button');b.type='button';b.className='answer';
      const marker=document.createElement('span');marker.className='letter';marker.textContent=letters[i];
      const mark=document.createElement('span');mark.className='mark';mark.setAttribute('aria-hidden','true');
      const badge=document.createElement('span');badge.className='badge';badge.append(marker,mark);
      const words=document.createElement('span');words.className='words';words.textContent=option;
      b.append(badge,words);b.addEventListener('click',()=>guess(i));return b;
    }));
  }
  [...choices.children].forEach((b,i)=>{
    const wrong=ruledOut.has(i), right=shown&&i===current.correct;
    b.dataset.wrong=String(wrong);
    b.dataset.correct=String(right);
    b.hidden=shown&&!right;
    b.querySelector('.mark').textContent=wrong?'×':right?'✓':'';
    b.setAttribute('aria-label',letters[i]+'. '+current.options[i]+(wrong?' Ruled out.':right?' Correct.':''));
    b.setAttribute('aria-disabled',String(shown||wrong));
  });
  hide.hidden=!shown;credits.hidden=!shown;
  reveal.textContent=shown?(index===deck.length-1?'Play again':'Next picture'):'Reveal answer';
  if(index+1<deck.length){const preload=new Image();preload.src=deck[index+1].image}
  fitChoices();
}
function guess(i){
  if(shown||ruledOut.has(i))return;
  if(i===current.correct){show();return;}
  ruledOut.add(i);render();
  const left=letters.length-ruledOut.size;
  $('guess-status').textContent=letters[i]+' ruled out. '+left+(left===1?' choice left.':' choices left.');
}
function show(){const moveFocus=choices.contains(document.activeElement);shown=true;$('guess-status').textContent='';render();if(moveFocus)reveal.focus()}
function resetGuess(){shown=false;ruledOut.clear();$('guess-status').textContent='';render()}
function next(){
  const name=deckName();
  if(index+1===decks[name].length){
    decks[name]=shuffle(sourceDecks[name],current);
    index=0;
  }else index++;
  position[name]=index;resetGuess();
}
reveal.addEventListener('click',()=>shown?next():show());
$('skip').addEventListener('click',()=>{tools.open=false;next();reveal.focus()});
hide.addEventListener('click',()=>{tools.open=false;resetGuess();reveal.focus()});
function switchDeck(){tools.open=false;index=position[deckName()];resetGuess()}
mode.addEventListener('change',switchDeck);
level.addEventListener('change',switchDeck);
guessLevel.addEventListener('change',switchDeck);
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
 $('credit-heading').textContent=isCountry()?'Photo credit':'Art credit';
 $('credit-link').textContent=isCountry()?'View source and license':'View museum record';
 $('credit-text').textContent=current.credit+' · '+(current.license||'Public domain');
 const sourceLink=$('credit-link');
 sourceLink.hidden=!current.source;
 if(current.source)sourceLink.href=current.source;
 else sourceLink.removeAttribute('href');
 const licenseLink=$('credit-license');licenseLink.hidden=!current.licenseUrl;
 if(current.licenseUrl)licenseLink.href=current.licenseUrl;
 else licenseLink.removeAttribute('href');
 tools.open=false;dialog.showModal();
});
document.addEventListener('keydown',e=>{
 if(dialog.open||pictureDialog.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName))return;
 const i=letters.indexOf(e.key.toUpperCase());
 if(i>=0&&!isGuess()&&!shown){e.preventDefault();guess(i);return}
 if(e.key==='ArrowRight'&&shown){e.preventDefault();next()}
});
render();
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
