'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const launch={headless:true,args:['--no-sandbox']};
if(process.env.CHROMIUM_PATH)launch.executablePath=process.env.CHROMIUM_PATH;
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://local.test'), id=decodeURIComponent(u.pathname.replace(/^\/game\//,'')||'index.html'), file=path.resolve(root,id);
 if(!u.pathname.startsWith('/game/')||!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404);return res.end();}
 res.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/game/';
 const browser=await chromium.launch(launch);
 try{
  const context=await browser.newContext({serviceWorkers:'block'});
  const page=await context.newPage();
  page.on('pageerror',e=>{console.error(e);process.exitCode=1;});
  for(const [width,height] of [[1440,810],[1366,768],[1024,768],[1366,610],[390,844]]){
   await page.setViewportSize({width,height});await page.goto(url);
   const result=await page.evaluate(async()=>{
    const W=innerWidth,H=innerHeight,mobile=!compact.matches;
    const by=(id)=>document.getElementById(id);
    const errors=[], fullDeck=Object.entries(decks), assetPaths=new Set(fullDeck.flatMap(([,cards])=>cards.map(card=>card.image)));
    const fits=(label)=>{
     const image=by('art'), box=by('picture-frame');
     if(!image.naturalWidth||!image.naturalHeight){errors.push(label+' no decoded image');return;}
     const b=box.getBoundingClientRect(), a=image.getBoundingClientRect(), cs=getComputedStyle(image);
     const aWidth=a.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight), aHeight=a.height-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
     const zoom=Math.min(aWidth/image.naturalWidth,aHeight/image.naturalHeight);
     if(cs.objectFit!=='contain'||!Number.isFinite(zoom)||zoom<=0||a.left<b.left-1||a.right>b.right+1||a.top<b.top-1||a.bottom>b.bottom+1||b.left<0||b.right>W+1||(!mobile&&(b.top<0||b.bottom>H+1)))errors.push(label+' frame clipped '+JSON.stringify({a:[a.x,a.y,a.width,a.height],b:[b.x,b.y,b.width,b.height],W,H}));
    };
    function useDeck(name){
     mode.value=name==='Country'?'country':name.startsWith('Guess')?'guess':'match';
     if(mode.value==='guess')guessLevel.value=name.slice(6)||'Basic';
     if(mode.value==='match')level.value=name;
    }
    let checks=0, count=0;
    for(const [name,cards] of fullDeck){
     useDeck(name);
     for(let j=0;j<cards.length;j++){
      count++;index=j;shown=false;ruledOut.clear();render();
      const label=name+' '+cards[j].image;
      if(isGuess()){if(!art.hidden||cover.hidden||art.getAttribute('src'))errors.push(label+' image leaked');shown=true;render();}
      try{await art.decode();}catch{errors.push(label+' load failed');continue;}
      fits(label);checks++;
      if(!isGuess()){
       const before=by('picture-frame').getBoundingClientRect();
       shown=true;render();fits(label+' reveal');checks++;
       const after=by('picture-frame').getBoundingClientRect();
       if(['x','y','width','height'].some(k=>Math.abs(before[k]-after[k])>1)&&!mobile)errors.push(label+' picture moved on reveal');
       if(choices.querySelectorAll('button:not([hidden])').length!==1||by('clue').hidden)errors.push(label+' incorrect reveal');
      }
      if(!mobile&&Math.round(by('advance').getBoundingClientRect().bottom)>H)errors.push(label+' actions off-screen');
      if(errors.length>12)break;
     }
     if(errors.length>12)break;
    }
    return {count,checks,assets:assetPaths.size,errors,viewport:[W,H]};
   });
   assert.deepEqual(result.errors,[],JSON.stringify(result));console.log(JSON.stringify(result));
  }
  await page.setViewportSize({width:1366,height:768});await page.goto(url);
  await page.evaluate(()=>{mode.value='match';level.value='Basic';index=decks.Basic.findIndex(c=>c.image==='art/800162439.jpg');resetGuess();});
  await page.locator('#art').evaluate(i=>i.decode());
  await page.keyboard.press('a');assert.equal(await page.locator('#choices button').first().getAttribute('data-wrong'),'true');
  await page.keyboard.press('b');assert.match(await page.locator('#prompt').innerText(),/B is correct/);assert.match(await page.locator('#clue').innerText(),/stripes/);
  await page.locator('#teacher-tools summary').click();await page.locator('#view-detail').click();
  assert.equal(await page.locator('#picture-dialog').getAttribute('data-tiger-detail'),'true');
  await page.keyboard.press('Escape');assert.equal(await page.locator('#picture-dialog').isVisible(),false);
  await page.locator('#teacher-tools summary').click();await page.locator('#hide').click();assert.equal(await page.locator('#choices button:not([hidden])').count(),3);
  await page.locator('#advance').click();await page.keyboard.press('ArrowRight');assert.match(await page.locator('#advance').innerText(),/Reveal answer/);
  console.log('Tiger: keyboard elimination and reveal, reviewed zoom, reset, and next passed.');
  await context.close();
  if(process.env.TEST_OFFLINE==='1'){
   const offline=await browser.newContext();const p=await offline.newPage();await p.goto(url);
   await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:60000});
   await offline.setOffline(true);await p.reload();await p.locator('#art').evaluate(i=>i.decode());
   assert.equal(await p.locator('#advance').innerText(),'Reveal answer');console.log('Cold install then offline reload passed.');
   await offline.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
