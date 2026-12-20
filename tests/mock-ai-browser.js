// Use only isolated contexts. Do not spend a student's attempt.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
const key='wlsa-physics.final.units1-5.v1';
const {isolateScores,enterName}=require('./final-profile');
async function check(browser,lang,width){
 const ctx=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce'});
 await isolateScores(ctx);
 const page=await ctx.newPage(),assistant=await ctx.newPage(),errors=[];
 for(const p of [page,assistant]){
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(15000);p.setDefaultNavigationTimeout(90000);
 }
 const url=site+'?lang='+lang+'#';
 const l=q=>page.locator(q),click=q=>l(q).click();
 const shot=async name=>{if(process.env.CAPTURE)await page.screenshot({path:'/tmp/fe-lab-'+name+'-'+lang+'.png'})};
 async function select(selector,expected){
  await l(selector).first().evaluate(n=>{
   const range=document.createRange();range.selectNodeContents(n);
   window.getSelection().removeAllRanges();window.getSelection().addRange(range);
   n.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));
  });
  assert.equal(await l('#ai-selection').count(),expected);
 }
 await Promise.all([page.goto(url+'mock/final'),assistant.goto(url+'ai')]);
 await assistant.locator('#ai-question').fill('Existing study draft');
 await select('.fe-sheet h1',1);
 await click('[data-fe=start]');await enterName(page);await click('[data-fe=begin]');
 await l('.fe-reader').waitFor();
 await assistant.locator('#ai-locked').waitFor();
 assert.equal(await assistant.locator('#ai-question').isVisible(),false);
 await select('.pt-prompt',0);
 await click('.pt-navigator');
 assert.equal(await l('.bb-nav-popover .bb-square').count(),24);
 await click('[data-index="22"]');
 await l('[data-question=FINAL-23]').waitFor();
 assert.match(await l('.fe-prompts').innerText(),/plastic ball/);
 assert.equal(await l('.fe-source').count(),0);
 await select('.fe-prompts .pt-line',0);
 await page.evaluate(()=>window.getSelection().removeAllRanges());
 await page.waitForFunction(()=>[...document.querySelectorAll('.pt-grid figure img')].every(i=>i.naturalWidth));
 await shot('question');
 const divider=l('.pt-controls hr.fe-experiment');
 assert.equal(await divider.count(),1);
 assert(await divider.evaluate(n=>n.nextElementSibling.textContent.includes('The following day')&&n.previousElementSibling.tagName==='OL'&&parseFloat(getComputedStyle(n).borderTopWidth)>=1));
 assert.deepEqual(await l('.fe-prompts h2').allTextContents(),['Part A','Part B','Part C','Part D']);
 assert.match(await l('.fe-prompts').innerText(),/The students correctly determine that the relationship/);
 await divider.evaluate(n=>n.scrollIntoView({block:'center'}));await shot('divider');
 await l('.pt-data-table').evaluate(n=>n.scrollIntoView({block:'start'}));await shot('data');
 await l('.fe-prompts figure').last().scrollIntoViewIfNeeded();await shot('grid');
 await click('.pt-navigator');await click('[data-fe=check]');
 await select('.bb-review-intro h1',0);
 await page.goto(url+'ai');await l('#ai-locked').waitFor();
 await page.goto(url+'mock/final');
 await click('[data-fe=confirm]');await click('[data-fe=submit]');
 await assistant.locator('#ai-question').waitFor();
 assert.equal(await assistant.locator('#ai-question').inputValue(),'Existing study draft');
 await click('[data-fe=results]');await click('.pt-navigator');await click('[data-index="22"]');
 await l('.fe-source').waitFor({state:'attached'});
 assert.match(await l('.fe-source a').first().getAttribute('href'),/9702_w19_qp_52/);
 await l('.fe-guide .sg-part').nth(2).evaluate(n=>n.scrollIntoView({block:'start'}));await shot('rubric');
 await l('.fe-guide .sg-example img').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.fe-guide .sg-example img')?.naturalWidth>0);
 await shot('solution');
 await click('.pt-self-check-question summary');await select('.fe-prompts .pt-line',0);
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));s.paperVersion=2;
  s.answers[22]={draft:'My second lab'};s.grades={'22-0':4,'22-1':3,'22-2':5,'22-3':3};
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();await click('.pt-navigator');await click('[data-index="22"]');
 await click('.pt-self-check-question summary');
 assert.match(await l('.fe-answer').innerText(),/My second lab/);
 assert.match(await l('.fe-prompts').innerText(),/carbon paper/);
 assert.match(await l('.fe-score').first().innerText(),/15\/15/);
 // An older answer must retain its own apparatus, table and recorded partial score.
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));delete s.paperVersion;
  s.answers[22]={draft:'My original lab'};s.grades={'22-0':4,'22-1':4,'22-2':3,'22-3':1};
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();await click('.pt-navigator');await click('[data-index="22"]');
 await click('.pt-self-check-question summary');
 assert.match(await l('.fe-answer').innerText(),/My original lab/);
 assert.match(await l('.pt-data-table').innerText(),/1300/);
 assert.match(await l('.fe-score').first().innerText(),/13.85\/15/);
 await page.goto(url+'mock');await click('[data-mx=start]');
 await assistant.locator('#ai-locked').waitFor();
 await click('[data-mx=closepop]');
 await select('.mx-work .pt-grid .pt-line',0);
 await page.goto(url+'mock');await click('[data-mx=discard]');await click('[data-mx=confirm-discard]');
 await assistant.locator('#ai-question').waitFor();
 assert.deepEqual(errors,[]);
 await ctx.close();
 console.log(lang,'mock AI lock, cross-tab restoration, graph and historical lab passed');
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{await check(browser,'en',1360);await check(browser,'zh',390)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
