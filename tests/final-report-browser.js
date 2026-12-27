// Isolated synthetic attempts; no student data or real score uploads.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8746/';
const key='wlsa-physics.final.units1-5.v1';
async function test(browser,lang,width,legacy){
 const context=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce',isMobile:width<600,hasTouch:width<600});
 try{
  await context.addInitScript(()=>{
   window.reportLines=[];window.reportRects=[];
   const rect=CanvasRenderingContext2D.prototype.fillRect;
   CanvasRenderingContext2D.prototype.fillRect=function(x,y,w,h){
    if(this.canvas.width===1836&&this.canvas.height===2376&&x>=350&&w===28&&h===7)window.reportRects.push({x,y,color:this.fillStyle});
    return rect.call(this,x,y,w,h);
   };
   const fill=CanvasRenderingContext2D.prototype.fillText;
   CanvasRenderingContext2D.prototype.fillText=function(text,...args){
    if(this.canvas.width===1836&&this.canvas.height===2376)window.reportLines.push(String(text));
    return fill.call(this,text,...args);
   };
   const fetchOriginal=window.fetch.bind(window);
   window.fetch=(url,...args)=>String(url).includes('/api/final-score')?Promise.resolve(new Response(null,{status:204})):fetchOriginal(url,...args);
  });
  const page=await context.newPage(),l=s=>page.locator(s),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(site+'?lang='+lang+'#mock/final',{waitUntil:'domcontentloaded'});
  await l('[data-fe=start]').click();
  await l('#fe-nickname').fill('Alex');await l('#fe-surname').fill('Chen');await l('[data-fe=begin]').click();
  await l('.fe-clock').waitFor();
  await page.evaluate(({key,legacy})=>{
   const s=JSON.parse(localStorage.getItem(key));
   s.paperVersion=legacy?4:6;
   if(legacy){s.previousLab=true;s.previousRotation=true}
   const qs=legacy?window.WLSA_FINAL.previousMCQ:window.WLSA_FINAL.mcq;
   for(let i=0;i<11;i++)s.answers[i]=qs[i].key;
   s.submitted=Date.now();s.at=0;localStorage.setItem(key,JSON.stringify(s));
  },{key,legacy});
  await page.reload();await l('[data-final-report]').first().waitFor();
  assert(await l('[data-final-report]').first().isDisabled());
  assert.match(await l('.fe-report-hint').first().innerText(),lang==='zh'?/自评/:/self-check/);
  // Dispatching a synthetic click cannot bypass the download guard.
  await page.evaluate(()=>document.querySelector('[data-final-report]').dispatchEvent(new MouseEvent('click',{bubbles:true})));
  assert.deepEqual(await page.evaluate(()=>window.reportLines),[]);
  if(await l('[data-fe=results]').count())await l('[data-fe=results]').click();await l('.fe-results').waitFor();
  for(let i=20;i<24;i++){
   await l('.pt-navigator').click();await l(`[data-fe=go][data-index="${i}"]`).click();
   await l('[data-guide-part]').first().waitFor();
   assert(await l('[data-final-report]').first().isDisabled());
   await l('[data-guide-part]').first().locator('[data-criterion]').first().check();
   await page.waitForFunction(([k,i])=>JSON.parse(localStorage.getItem(k)).grades[i+'-0']===1,[key,i]);
   await l('[data-fe=finish-check]').first().click();
   await l('[data-fe=finish-check]:disabled').first().waitFor();
  }
  await l('[data-final-report]:not(:disabled)').first().waitFor();
  const ready=page.waitForEvent('download');await l('[data-final-report]').first().click();const dl=await ready;
  assert.equal(dl.suggestedFilename(),'AP1-Mock-Final-Alex-Chen.pdf');
  const pdf=await fs.readFile(await dl.path());assert.equal(pdf.subarray(0,8).toString(),'%PDF-1.4');assert(pdf.includes(Buffer.from('/Count 1')));
  const lines=await page.evaluate(()=>window.reportLines);
  for(const value of ['Alex Chen','22 / 40','4 / 60','26 / 100','1 / 15'])assert(lines.includes(value),value);
  for(let i=1;i<=4;i++)assert(lines.includes('FRQ '+i));
  for(const title of ['Designing a two-drum lift','A differential hoist'])assert(!lines.includes(title),title);
  const bars=await page.evaluate(()=>window.reportRects);
  assert.equal(bars.filter(r=>r.y===511&&r.color==='#171717').length,0);
  assert.equal(bars.filter(r=>r.y===611&&r.color==='#171717').length,1);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  if(process.env.CAPTURE_DIR){await fs.copyFile(await dl.path(),process.env.CAPTURE_DIR+'/report-'+lang+'.pdf');await page.screenshot({path:process.env.CAPTURE_DIR+'/review-'+lang+'.png'});}
  await page.evaluate(()=>{location.hash='mock'});await l('.fe-banner [data-final-report]:not(:disabled)').waitFor();
  assert.deepEqual(errors,[]);console.log('PASS',lang,width,legacy?'legacy':'current','self-check gate and report');
 }finally{await context.close()}
}
(async()=>{const browser=await chromium.launch({channel:'chrome'});try{await test(browser,'en',1432,false);await test(browser,'zh',390,true)}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
