'use strict';
(function(root){
 const KEY='read-the-picture:shown:v2', LIMIT=12;
 function cardId(card){
  const src=card.image;
  if(!src.startsWith('data:'))return src.split(/[?#]/,1)[0];
  // Inline art should not fill localStorage. Two independent 32-bit digests plus length.
  let a=2166136261,b=5381;
  for(let i=0;i<src.length;i++){const n=src.charCodeAt(i);a=Math.imul(a^n,16777619);b=Math.imul(b,33)^n;}
  return 'inline:'+src.length+':'+(a>>>0).toString(36)+':'+(b>>>0).toString(36);
 }
 function history(storage,random=Math.random){
  let local={decks:Object.create(null),recent:[]}, persistent=storage;
  const ids=new WeakMap();
  const identify=card=>{if(!ids.has(card))ids.set(card,cardId(card));return ids.get(card);};
  function read(){
   try{
    const saved=JSON.parse(persistent?.getItem(KEY));
    if(saved?.decks&&Array.isArray(saved.recent))local=saved;
   }catch{}
   return local;
  }
  function write(state){local=state;try{persistent?.setItem(KEY,JSON.stringify(state));}catch{persistent=null;}}
  function entry(state,name){
   const obj=Object.hasOwn(state.decks,name)?state.decks[name]:null;
   return {seen:Array.isArray(obj?.seen)?obj.seen:[],cycle:Number.isSafeInteger(obj?.cycle)?obj.cycle:0};
  }
  function randomize(a){
   for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
   return a;
  }
  function prepare(name,source){
   const state=read(), prior=entry(state,name), used=new Set(prior.seen);
   const catalog=[...new Map(source.map(c=>[identify(c),c])).values()];
   let left=catalog.filter(c=>!used.has(identify(c)));
   const fresh=left.length===0;
   if(fresh)left=catalog.slice();
   const tail=state.recent.slice(-LIMIT), recent=new Set(tail);
   const safe=randomize(left.filter(c=>!recent.has(identify(c))));
   // If a picture occurred in another level, delay it while the deck has alternatives.
   const lastUsed=left.filter(c=>recent.has(identify(c))).sort((a,b)=>tail.indexOf(identify(a))-tail.indexOf(identify(b)));
   const prefix=fresh?[]:catalog.filter(c=>used.has(identify(c)));
   return {deck:[...prefix,...safe,...lastUsed],index:prefix.length,cycle:prior.cycle+(fresh?1:0)};
  }
  function show(name,card,cycle){
   const state=read(), prior=entry(state,name), id=identify(card);
   // Ignore a round left open in an older tab after this deck has started another cycle.
   if(prior.cycle>cycle)return;
   const seen=prior.cycle===cycle?prior.seen:[];
   if(seen.includes(id))return;
   write({decks:{...state.decks,[name]:{cycle,seen:[...seen,id]}},recent:[...state.recent.filter(x=>x!==id),id].slice(-LIMIT)});
  }
  return {prepare,show};
 }
 const api={history,cardId};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.PictureShuffle=api;
})(globalThis);
