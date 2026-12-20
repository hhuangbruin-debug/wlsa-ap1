// Exercise submitted answers in disposable profiles only. Never deliver a synthetic score.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {isolateScores,enterName}=require('./final-profile');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
async function check(browser,lang,width){
 const ctx=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce'});
 await isolateScores(ctx);
 const page=await ctx.newPage(),errors=[];
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(120000);
 page.on('pageerror',e=>errors.push(e.message));
 const l=s=>page.locator(s),click=s=>l(s).first().click(),url=site+'?lang='+lang+'#';
 const {select,toolbar}=require('./annotation-controls')(page);
 const go=async i=>{await click('.pt-navigator');await click('[data-index="'+i+'"]')};
 const stored=key=>page.evaluate(k=>localStorage.getItem(k),key);
 const snapshot=async name=>{if(process.env.CAPTURE)await page.screenshot({path:'/tmp/diagnosis-'+name+'-'+lang+'.png'})};
 async function checkBar(selector){
  const line=l(selector).filter({hasText:/[A-Za-z]{4,}/}).first();
  await select(line);
  await page.keyboard.press('Escape');assert.equal(await l(toolbar).count(),0);
 }
 async function note(selector,msg){
  await select(l(selector).first());
  await snapshot(msg);
  await click('[data-highlight=blue]');await click('.bb-underline-command');
  await click('.bb-underline-menu [data-line=dotted]');await click('.bb-note-command');
  await l('.et-card textarea:focus').fill(msg);
  await page.keyboard.press('Escape');
  await l('mark.et-ink[data-color=blue][data-line=dotted][title="'+msg+'"]').first().waitFor();
  assert.equal(await l(toolbar).count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
 async function remove(msg){
  await click('[data-review-notes]');
  assert((await l('.et-card textarea').evaluateAll(nodes=>nodes.map(el=>el.value))).includes(msg));
  await click('.et-notes [data-et=close]');
  await click('mark.et-ink[title="'+msg+'"]');await click('.bb-remove-command');
  assert.equal(await l('mark.et-ink[title="'+msg+'"]').count(),0);
 }
 async function rubric(msg){
  const criterion='.sg-criteria label>span';
  const checked=()=>l('[data-annotation-review] [data-criterion]:checked').count();
  assert.equal(await checked(),0);
  await checkBar('.pt-past-draft');await checkBar('.sg-example .pt-line');
  await note(criterion,msg);
  assert.equal(await checked(),0);
  await click('.pt-self-check-question summary');
  await checkBar('.pt-self-check-question .pt-reading .pt-line');
  assert.equal(await l('.pt-past-draft').first().innerText(),'Momentum stays constant.');
  await remove(msg);
  await click('.sg-criteria input');assert.equal(await checked(),1);
  await checkBar(criterion);assert.equal(await checked(),1);
 }
 try{
  for(const id of ['WG-23','WFP-5']){
   await page.goto(url+'practice/item/'+id);
   const mc=id==='WG-23';
   if(mc){
    await select(l('.pt-prompt .pt-line').first());
    await click('[data-highlight=pink]');await page.keyboard.press('Escape');
    await click('[data-option=A]');
   }else await l('#ptDraft').fill('Momentum stays constant.');
   for(const act of ['forward','requestSubmit','submit'])await click('[data-act='+act+']');
   await click('.pt-result-question[data-goto]');
   await l('[data-annotation-review]').waitFor();
   const attempts=async()=>JSON.parse(await stored('wlsa-ap1-sources-log-v1')).attempts;
   const original=await attempts();
   if(mc){
    await l('.pt-prompt mark.et-ink[data-color=pink]').first().waitFor();
    await note('.pt-prompt .pt-line','practice-mcq');
    await page.reload();await click('.pt-result-question[data-goto]');
    await remove('practice-mcq');
    assert.equal(await l('[data-option=A]:disabled[aria-checked=true]').count(),1);
    assert.deepEqual(await attempts(),original);
   }else await rubric('practice-frq');
   console.log(lang,id,'practice review passed');
  }
  const finalKey='wlsa-physics.final.units1-5.v1';
  await page.goto(url+'mock/final');await click('[data-fe=start]');await enterName(page);await click('[data-fe=begin]');
  await select(l('.pt-prompt .pt-line').first());
  await click('[data-highlight=pink]');await page.keyboard.press('Escape');
  await click('[data-option=A]');await go(20);await l('#ptDraft').fill('Momentum stays constant.');
  await click('.pt-navigator');await click('[data-fe=check]');await click('[data-fe=confirm]');await click('[data-fe=submit]');
  await click('[data-fe=results]');await l('[data-annotation-review]').waitFor();
  const saved=await stored(finalKey);
  await l('.pt-prompt mark.et-ink[data-color=pink]').first().waitFor();
  await checkBar('.pt-prompt .pt-line');
  await checkBar('.pt-choice-copy .pt-line');
  await note('.pt-response>p:last-child','final-mcq');
  await page.reload();await remove('final-mcq');
  assert.equal(await stored(finalKey),saved);
  await go(20);await rubric('final-frq');
  assert.deepEqual(JSON.parse(await stored(finalKey)).answers,JSON.parse(saved).answers);
  console.log(lang,'final review passed');
  await page.goto(url+'mock');await click('[data-mx=start]');await click('[data-mx=closepop]');
  // Expire a disposable sitting in section II so both review sections are reachable.
  await page.evaluate(()=>{
   const k='wlsa-physics.mock.active.v1',s=JSON.parse(localStorage.getItem(k));
   s.section=1;s.until=Date.now()-1;localStorage.setItem(k,JSON.stringify(s));
  });
  await page.reload();
  const historyKey='wlsa-physics.mock.results.v1';
  await click('.mx-tiles.mcq a');
  const record=await stored(historyKey);
  await checkBar('.mx-reading .pt-line');await click('.mx-crumb a');
  await click('.mx-tiles.frq a');
  await checkBar('.mx-reading .pt-line');
  assert.equal(await stored(historyKey),record);
  await l('#mx-marks').selectOption('2');
  assert.equal(JSON.parse(await stored(historyKey))[0].frq[0].points,2);
  assert.deepEqual(errors,[]);console.log(lang,'regular mock review passed');
 }catch(e){await page.screenshot({path:'/tmp/diagnosis-error-'+lang+'.png'});throw e}
 finally{await ctx.close()}
}
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{await Promise.all([check(b,'en',1440),check(b,'zh',390)])}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
