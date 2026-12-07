'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const {history,cardId}=require(path.join(root,'shuffle-history.js'));
const memory=()=>{const map=new Map();return {getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};};
function rng(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);}
const context=vm.createContext({window:{}});
for(const f of ['cards.js','country-cards.js','guess-cards.js','guess-challenges.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context);
const data=context.window, decks={...data.CARDS,Country:data.COUNTRY_CARDS,Guess:data.GUESS_CARDS,'Guess Intermediate':data.GUESS_CHALLENGES.Intermediate,'Guess Advanced':data.GUESS_CHALLENGES.Advanced};
let count=0;
for(const [name,cards] of Object.entries(decks)){
 assert(cards.length>1,name);
 assert.equal(new Set(cards.map(cardId)).size,cards.length,'distinct art in '+name);
 const disk=memory(), actual=[],random=rng(101);
 for(let i=0;i<cards.length;i++){
  // Every single display is a new session, re-reading only saved storage.
  const h=history(disk,random), {deck,index,cycle}=h.prepare(name,cards);
  assert.equal(index,i,name+' progress');
  actual.push(cardId(deck[index]));h.show(name,deck[index],cycle);h.show(name,deck[index],cycle);
 }
 assert.equal(new Set(actual).size,cards.length,name+' no repeats');
 const h=history(disk,random), fresh=h.prepare(name,cards);
 assert.equal(fresh.index,0);assert.equal(fresh.cycle,1);
 assert(!actual.slice(-Math.min(12,cards.length-1)).includes(cardId(fresh.deck[0])));
 h.show(name,fresh.deck[0],fresh.cycle);
 assert.equal(history(disk,random).prepare(name,cards).index,1);
 count+=cards.length;
}
const disk=memory(), r=rng(44), set=decks.Basic;
let h=history(disk,r), p=h.prepare('basic',set);
const first=cardId(p.deck[p.index]);h.show('basic',p.deck[p.index],p.cycle);
p=history(disk,r).prepare('another deck',set);
assert.notEqual(cardId(p.deck[p.index]),first,'cross-deck recent avoidance');
p=history(disk,r).prepare('unrevealed Guess',set);
assert.equal(p.index,0);
assert.equal(history(disk,r).prepare('unrevealed Guess',set).index,0,'a hidden card does not consume progress');
const blocked={getItem(){return undefined},setItem(){throw Error('unavailable')}};
h=history(blocked,r);p=h.prepare('basic',set);h.show('basic',p.deck[p.index],p.cycle);
assert.equal(h.prepare('basic',set).index,1,'persistent storage failure keeps progress in this tab');
const starts=Array.from({length:30},(_,i)=>cardId(history(memory(),rng(i*41379+4)).prepare('basic',set).deck[0]));
assert(new Set(starts).size>10,'different RNG inputs produce different opening pictures');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8'), html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert(sw.includes('./shuffle-history.js?v=1')&&html.includes('./shuffle-history.js?v=1')&&sw.includes('./app.js?v=11')&&html.includes('./app.js?v=11'));
console.log('PASS: '+count+' real rounds through full saved cycles across reopenings; randomness, recent avoidance, Guess, in-tab fallback, and offline manifest.');
