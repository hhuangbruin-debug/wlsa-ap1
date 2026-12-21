// Use isolated Chrome contexts. Only synthetic student data, never send test scores.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8746/';
const proxy=process.env.MOCK_PROXY?{server:process.env.MOCK_PROXY}:undefined;
const key='wlsa-physics.final.units1-5.v1';
async function test(browser,lang,width,timedOut){
 const context=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce',isMobile:width<600,hasTouch:width<600});
 try{
  const errors=[],uploads=[];
  await context.addInitScript(()=>{
   window.reportLines=[];window.scorePosts=[];
   const fill=CanvasRenderingContext2D.prototype.fillText;
   CanvasRenderingContext2D.prototype.fillText=function(text,...args){
    if(this.canvas.width===1800&&this.canvas.height===1200)window.reportLines.push(text);
    return fill.call(this,text,...args)
   };
   const original=window.fetch.bind(window);
   window.fetch=(url,...args)=>{
    if(!String(url).includes('/api/final-score'))return original(url,...args);
    window.scorePosts.push(String(url));
    return Promise.resolve(new Response(null,{status:204}))
   }
  });
  const page=await context.newPage(),l=s=>page.locator(s);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(req.url().includes('/api/final-score'))uploads.push(req.url())});
  page.setDefaultTimeout(site.startsWith('https')?100000:10000);
  await page.goto(site+'?lang='+lang+'#mock',{waitUntil:'domcontentloaded'});
  await l('.fe-banner').waitFor();
  assert.equal(await l('[data-final-report],[data-final-restart]').count(),0);
  const all=process.env.CHECK_FULL_MOCK==='1';
  if(!all){
   assert.equal(await l('#exam-form,[data-mx=start]').count(),0);
   assert(await page.evaluate(()=>!window.AP1_UNIT_BANK));
   assert.equal(await page.locator('.fe-banner').count(),1);
   assert.equal(await page.locator('main [data-mx]').count(),0);
   for(const hash of ['mock/exam','mock/preview','mock/results','mock/review/previous/0/3']){
    await page.evaluate(hash=>{location.hash=hash},hash);
    await l('main .mock-closed').waitFor();
    assert.equal(await l('.fe-reader,.fe-banner,[data-fe],#exam-form').count(),0);
    await page.evaluate(()=>{location.hash='mock'});
    await l('.fe-banner').waitFor();
   }
   await page.evaluate(()=>{location.hash='home'});
   const entry=l('main a[href="#mock"]');
   await entry.waitFor();await entry.click();
   await l('.fe-banner').waitFor();
  }
  await l('.fe-banner a').click();
  await l('[data-fe=start]').click();
  if(!all)assert.match(await l('.fe-entry aside').innerText(),/this browser|当前浏览器/);
  await l('#fe-nickname').fill('Alex');await l('#fe-surname').fill('Chen');
  await l('[data-fe=begin]').click();
  await l('.fe-clock').waitFor();
  await page.evaluate(({key,timedOut})=>{
   const s=JSON.parse(localStorage.getItem(key));
   const n=timedOut?6:11;
   s.paperVersion=timedOut?4:5;
   const questions=timedOut?window.WLSA_FINAL.previousMCQ:window.WLSA_FINAL.mcq;
   for(let i=0;i<n;i++)s.answers[i]=questions[i].key;
   s.started=Date.now()-(timedOut?5405000:784000);
   s.deadline=s.started+5400000;
   if(!timedOut)s.submitted=s.started+784000;
   localStorage.setItem(key,JSON.stringify(s));
   localStorage.setItem('test-keep','preserve')
  },{key,timedOut});
  await page.reload({waitUntil:'domcontentloaded'});
  await l('[data-final-report]').first().waitFor();
  await page.evaluate(()=>{location.hash='mock'});
  await l('.fe-banner [data-final-report]').waitFor();
  assert.match(await l('.fe-banner').innerText(),/Alex Chen/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const ready=page.waitForEvent('download');
  await l('.fe-banner [data-final-report]').click();
  const download=await ready;
  assert.equal(download.suggestedFilename(),'AP1-Mock-Final-Alex-Chen.pdf');
  const pdf=await fs.readFile(await download.path());
  assert.equal(pdf.subarray(0,8).toString(),'%PDF-1.4');
  assert(pdf.includes(Buffer.from('/Count 1'))&&pdf.includes(Buffer.from('%%EOF')));
  const lines=await page.evaluate(()=>window.reportLines);
  for(const text of ['Alex Chen',timedOut?'12 / 40':'22 / 40',timedOut?'01:30:00':'00:13:04',timedOut?'AUTO-SUBMITTED':'SUBMITTED'])assert(lines.includes(text),text);
  if(process.env.CAPTURE_DIR)await page.screenshot({path:process.env.CAPTURE_DIR+'/final-'+lang+'.png'});
  await l('.fe-banner a').click();
  await l('.fe-results').waitFor();
  assert.match(await l('.fe-results').innerText(),timedOut?/12\/40/:/22\/40/);
  await l('.fe-reader a[href="#mock"]').first().click();
  await l('[data-final-restart]').waitFor();
  for(const confirm of [false,true]){
   page.once('dialog',dialog=>confirm?dialog.accept():dialog.dismiss());
   await l('[data-final-restart]').click();
   if(!confirm)assert(await page.evaluate(key=>!!localStorage.getItem(key),key));
   else await l('[data-fe=start]').waitFor()
  }
  assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),null);
  assert.equal(await page.evaluate(()=>localStorage.getItem('test-keep')),'preserve');
  if(!all)assert.deepEqual(await page.evaluate(()=>window.scorePosts),[]);
  assert.deepEqual(errors,[]);assert.deepEqual(uploads,[]);
  console.log('PASS',lang,width,timedOut?'timed submission':'manual submission',pdf.length,'PDF bytes, name, MCQ, duration, retake cancel and confirm')
 }finally{await context.close()}
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome',proxy,args:proxy?['--disable-http2']:[]});
 try{await test(browser,'en',1432,false);await test(browser,'zh',390,true)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
