// Run against an ordinary build with playwright-core and Chrome. Only disposable profiles.
const {chromium}=require('playwright-core'), assert=require('node:assert/strict');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8816/';
const key='wlsa-physics.final.units1-5.v1', answers='CADABCCBADCBBADCADDB';
const {isolateScores,enterName}=require('./final-profile');
async function test(browser,lang,width){
 const context=await browser.newContext({viewport:{width,height:870},reducedMotion:'reduce'});
 context.setDefaultNavigationTimeout(150000);
 await isolateScores(context);
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(150000);
 const l=s=>page.locator(s),click=a=>l('[data-fe="'+a+'"]').click();
 const data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'viewport overflow');
 const snap=async n=>{if(process.env.CAPTURE)await page.screenshot({path:'/tmp/final-'+lang+n+'.png',fullPage:true})};
 const url=site+'?lang='+lang+'#mock';
 await page.goto(url);
 await l('.fe-banner').waitFor();
 const hints=/\bunits?\b|单元|FRQ [1-4]|rotational dynamics|mathematical routines|experimental design|表征转换|转动动力学|实验设计/i;
 assert.doesNotMatch(await l('.fe-banner').innerText(),hints);
 await snap('panel');
 assert.equal(await l('#exam-form option').count(),process.env.AP1_STUDENT_FINAL==='1'?0:9);
 await fit();
 await l('.fe-banner a').click();await l('.fe-list').waitFor();await fit();
 assert.deepEqual(await l('.fe-list tbody td').allTextContents(),['20','2','40','4','15','60']);
 assert.deepEqual(await l('.fe-list tfoot td').allTextContents(),['24','—','100']);
 const intro=await l('.fe-sheet').innerText();
 assert.match(intro,/90.*00:00/);
 assert.doesNotMatch(intro,hints);
 assert.equal(await l('.fe-instructions li').count(),4);
 assert.match(intro,lang==='en'?/without AI tools/:/人工智能/);
 await snap('instructions');
 await click('start');await click('cancel');assert.equal(await data(),null);
 await click('start');await click('begin');assert.equal(await data(),null);
 await l('#fe-nickname').fill('Alex');await click('begin');assert.equal(await data(),null);
 await l('#fe-surname').fill('123');await click('begin');assert.equal(await data(),null);
 await enterName(page);await fit();await snap('entry');await click('begin');await l('.pt-picks').waitFor();
 assert.equal(await l('.pt-bottom .pt-exit').innerText(),'Alex Chen');
 await click('directions');await click('dismiss');
 await click('more');await l('.mx-more').waitFor();await page.keyboard.press('Escape');
 await l('.pt-star').click();await l('.pt-star[aria-pressed=true]').waitFor();
 await l('[data-strike=A]').click();
 await l('.pt-removed [data-strike=A]').waitFor();
 await l('[data-strike=A]').click();
 await l('.pt-removed').waitFor({state:'detached'});
 await l('.pt-grid [data-scale="25"]').click();
 await l('.pt-grid [data-zoom="125"]').waitFor();
 await l('.pt-grid [data-scale="0"]').click();
 await l('[data-exam-tool=calculator]').click();
 await l('[data-exam-tool=calculator][aria-expanded=true]').waitFor();
 await l('.et-calculator button[aria-label^=Close]').click();
 const started=(await data()).started;
 assert.equal((await data()).paperVersion,6);
 const counts=await page.evaluate(()=>{
  const mc=window.WLSA_FINAL.mcq;
  return [mc.filter(q=>q.figure).length,mc.filter(q=>q.visualChoices).length,mc.filter(q=>q.reading.context.some(item=>typeof item==='string'&&item.includes('<table>'))).length];
 });
 assert.deepEqual(counts,[13,2,2]);
 for(let i=0;i<20;i++){
  assert.equal(await l('[data-option]').count(),4);
  assert.equal(await l('.pt-response').count(),0);
  await fit();
  if(await l('.pt-grid figure').count()){
   await page.waitForFunction(()=>document.querySelector('.pt-grid figure img')?.naturalWidth>0);
   await l('.pt-grid [data-act=zoom]').click();
   await l('.pt-viewer[open] [data-do=close]').click();
  }
  if([0,2,11,17].includes(i))await snap(i);
  if(i===9||i===12){
   await page.waitForFunction(()=>document.querySelectorAll('.pt-choice img').length===4&&[...document.querySelectorAll('.pt-choice img')].every(img=>img.naturalWidth&&img.alt));
   if(width>=1200)assert(await l('.pt-controls').evaluate(n=>n.scrollHeight<=n.clientHeight+1));
  }
  const btn=l('[data-option]').nth('ABCD'.indexOf(answers[i]));
  await btn.click();await l('[data-option][aria-checked=true]').waitFor();
  if(i===0){await page.reload();assert.equal(await l('[data-option][aria-checked=true] .pt-letter').innerText(),'C');assert((await data()).flags[0]);}
  await click('next');
  await page.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).at===n,[key,i+1]);
 }
 for(let i=20;i<24;i++){
  assert.equal(await l('.pt-bottom .pt-exit').innerText(),'Alex Chen');
  assert(await l('.pt-bottom .pt-exit').isVisible());
  await page.waitForFunction(()=>[...document.querySelectorAll('.pt-grid figure img')].every(img=>img.naturalWidth>0));
  await fit();await snap(i);
  assert.equal(await l('.pt-controls .fe-prompts').count(),1);
  if(i!==22)assert.equal(await l('.pt-doc .pt-part,.pt-controls .pt-captioned').count(),0);
  assert(!/On exam day/i.test(await l('.pt-grid').innerText()));
  if(i===21){
   assert(!/bumper/.test(await l('.pt-doc').innerText()));
   assert.match(await l('[data-question-part=d]+.pt-line').innerText(),/new bumper/);
   await l('.pt-navigator').click();
   const nav=l('.bb-nav-popover');
   assert.equal(await nav.locator('strong').innerText(),'All questions');
   assert.equal(await nav.locator('.bb-square').count(),24);
   assert(await nav.locator('.bb-nav-sections').evaluate(n=>n.scrollHeight<=n.clientHeight+1));
   assert.deepEqual(await nav.locator('.bb-nav-section').evaluateAll(nodes=>nodes.map(n=>n.querySelectorAll('.bb-square').length)),[20,4]);
   assert.equal(await nav.locator('.bb-legend span').count(),3);
   assert.equal(await nav.locator('[aria-current=step]').innerText(),'2');
   assert(await nav.locator('.bb-square').evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).borderStyle==='solid')));
   assert(await l('.pt-strip').evaluate(n=>getComputedStyle(n,'::after').backgroundImage==='none'));
   await snap('navigator');
   await page.keyboard.press('Escape');
   await nav.waitFor({state:'detached'});
  }
  if(i===23){
   assert.equal(await l('.fe-source').count(),0);
   assert.deepEqual(await l('.pt-controls .pt-part').allTextContents(),['Part A','Part B','Part C','Part D']);
   assert.match(await l('.fe-prompts').innerText(),/upward speed of the load/);
   assert(!(await l('.fe-prompts').innerText()).includes('**'));
   assert(await l('.pt-doc .pt-viewport').evaluate(n=>n.scrollWidth<=n.clientWidth+1));
   await l('.fe-prompts').evaluate(n=>n.scrollIntoView({block:'nearest'}));await snap('hoist');
  }
  await l('#ptDraft').first().fill('Work <b> & '+i);
  assert.equal(await l('.fe-note,[data-fe-paper]').count(),0);
  if(i===22){
   assert.equal(await l('.pt-doc,.pt-separator').count(),0);
   assert.equal(await l('.pt-single .fe-prompts figure').count(),3);
   assert.equal(await l('[data-question-part=c]+ol li:nth-child(2) figure').count(),1);
   if(width>900)assert.equal(await l('.pt-pane').evaluate(n=>n.offsetWidth),664);
   assert.deepEqual(await l('.pt-controls .pt-part').allTextContents(),['Part A','Part B','Part C','Part D']);
   assert.equal(await l('.pt-controls .pt-data-table').count(),1);
   assert.equal(await l('.pt-subparts li').count(),7);
   await page.waitForFunction(()=>[...document.querySelectorAll('.pt-grid figure img')].every(img=>img.naturalWidth>0));
  }
  await page.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).answers[n].draft==='Work <b> & '+n,[key,i]);
  if(i===21){
   assert.equal(await l('.pt-controls .fe-prompts strong').filter({hasText:'justify'}).count(),2);
   await page.reload();assert.equal(await l('#ptDraft').first().innerText(),'Work <b> & 21');
  }
  if(i!==23){await click('next');await page.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).at===n,[key,i+1]);}
 }
 const other=await context.newPage();
 await other.goto(url+'/final');await other.locator('#ptDraft').first().waitFor();
 await l('.pt-navigator').click();await click('check');await l('[data-fe=confirm]').waitFor();await fit();await snap('check');
 assert(await l('.bb-review-card .bb-square').first().isVisible());
 const cells=await l('.bb-review-card .bb-square').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().toJSON()));
 assert.equal(cells.length,24);
 assert(cells.every(r=>r.width===40&&r.height===40&&r.left>=0&&r.right<=width));
 const columns=cells.filter(r=>r.top===cells[0].top).length;
 assert.equal(columns,width>=812?10:5);
 const gap=cells[1].left-cells[0].right;
 if(width>=812)assert.equal(gap,32);
 else assert(gap>0&&gap<=32);
 for(const [i,r] of cells.entries()){
  const col=(i%20)%columns;
  assert(Math.abs(r.left-cells[0].left-col*(40+gap))<0.1,'Review grid columns must align across sections');
 }
 await l('.bb-review-card .bb-square').first().click();
 await l('[data-option][aria-checked=true]').waitFor();
 await l('.pt-navigator').click();await click('check');
 await click('confirm');await click('cancel');assert(!(await data()).submitted);
 await click('confirm');await click('submit');await l('.fe-over').waitFor();
 await l('.fe-finished').waitFor();await fit();
 assert.equal(await l('.fe-confetti').isVisible(),false);
 await other.locator('.fe-finished').waitFor({timeout:5500});
 await click('results');await l('.fe-results').waitFor();
 assert.equal(await other.locator('#ptDraft,[data-fe=begin]').count(),0);
 await other.close();
 assert.match(await l('.fe-results').innerText(),/40\/40/);
 assert.equal(await l('[data-option]:disabled').count(),4);
 for(let i=20;i<24;i++){
  await l('.pt-navigator').click();await l('[data-fe=go][data-index="'+i+'"]').click();
  assert.equal(await l('.fe-answer').first().innerText(),'Work <b> & '+i);
  const scores=l('[data-guide-part]');
  assert.equal(await l('.pt-self-check-heading span').innerText(),'FRQ '+(i-19));
  assert.equal(await l('.fe-guide .sg-title h2').innerText(),'FRQ '+(i-19));
  assert.equal(await l('.fe-source').count(),0);
  assert(!(await l('.fe-delivery').isVisible()));
  assert.equal(await l('.pt-doc .fe-guide [data-criterion]').count(),15);
  assert.equal(await l('.pt-controls .fe-answer').count(),1);
  assert(await l('.pt-doc').evaluate(n=>n.scrollWidth<=n.clientWidth+1));
  if(i===20){
   await snap('rubric');
   await scores.first().locator('[data-view-score="1"]').click();
   assert.equal((await data()).grades['20-0'],undefined);
   await l('[data-fe=finish-check]').first().click();
   await l('[data-fe=finish-check]:disabled').first().waitFor();
   assert.equal((await data()).grades['20-0'],0);
  }
  if(i===22)await l('.fe-guide .sg-example figure img').waitFor({state:'attached'});
  if(i===23){
   assert.equal(await scores.count(),4);
   assert.match(await l('.fe-guide').innerText(),/power argument/);
  }
  let maximum=0;
  for(let j=0;j<await scores.count();j++){
   const n=await scores.nth(j).locator('[data-view-score]').count()-1;
   maximum+=n;
   for(const box of await scores.nth(j).locator('[data-criterion]').all())await box.check();
   await page.waitForFunction(([k,id,n])=>JSON.parse(localStorage.getItem(k)).grades[id]===n,[key,i+'-'+j,n]);
  }
  assert.equal(maximum,15);
  assert.match(await l('.fe-score').first().innerText(),/15\/15/);
  await fit();if(i===23)await snap('guide');
 }
 assert.match(await l('.fe-results').innerText(),/100\/100/);
 await page.goto(site+'?lang='+(lang==='en'?'zh':'en')+'#mock/final');
 await l('.fe-results').waitFor();
 assert.equal(await l('[data-fe=start]').count(),0);
 assert.equal((await data()).started,started);
 assert.match(await l('.fe-results').innerText(),/100\/100/);
 // One missing criterion always deducts exactly one point.
 await l('.pt-navigator').click();await l('[data-index="21"]').click();
 await l('[data-guide-part="21-0"] [data-criterion="2"]').uncheck();
 await page.waitForFunction(()=>document.querySelector('.fe-results').innerText.includes('99/100'));
 await l('.pt-navigator').click();await l('[data-index="22"]').click();
 await l('[data-guide-part="22-0"] [data-criterion="3"]').uncheck();
 await page.waitForFunction(()=>document.querySelector('.fe-results').innerText.includes('98/100'));
 await l('.pt-navigator').click();await l('[data-index="23"]').click();
 await l('[data-guide-part="23-3"] [data-criterion="3"]').uncheck();
 await page.waitForFunction(()=>document.querySelector('.fe-results').innerText.includes('97/100'));
 // Earlier numeric scores remain valid until their own criteria are edited.
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));delete s.criteria;
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();await l('.pt-navigator').click();await l('[data-index="21"]').click();
 const partial=l('[data-guide-part="21-0"]');
 assert.equal(await partial.locator('.sg-highlight').innerText(),'2');
 assert.equal(await partial.locator('[data-criterion]:checked').count(),0);
 assert.match(await l('.fe-results').innerText(),/97\/100/);
 await partial.locator('[data-criterion]').first().check();
 await page.waitForFunction(()=>document.querySelector('.fe-results').innerText.includes('96/100'));
 await partial.locator('[data-criterion]').nth(1).check();
 await page.waitForFunction(()=>document.querySelector('.fe-results').innerText.includes('97/100'));
 // A version 5 attempt retains its original two-part question and saved 8+7 scoring guide.
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));s.paperVersion=5;
  delete s.previousRotation;delete s.criteria;
  for(const id of Object.keys(s.grades))if(id.startsWith('23-'))delete s.grades[id];
  Object.assign(s.grades,{'23-0':8,'23-1':6});
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();await l('.pt-navigator').click();await l('[data-index="23"]').click();
 assert.equal(await l('[data-guide-part]').count(),2);
 await l('.pt-self-check-question summary').click();
 assert.match(await l('.pt-controls').innerText(),/Determine the velocity of the load/);
 assert.match(await l('.fe-score').first().innerText(),/14\/15/);
 // An existing five-part submission must keep all five marks and the original prompt.
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));s.paperVersion=3;
  s.answers.splice(0,20,...'CDBADABBBADDDACCCBAC');
  Object.assign(s.grades,{'23-0':3,'23-1':4,'23-2':3,'23-3':3,'23-4':2});
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();
 assert.match(await l('.pt-prompt').innerText(),/kinetic energy at/);
 await l('.pt-navigator').click();await l('[data-index="23"]').click();
 assert.equal(await l('[data-guide-part]').count(),5);
 await l('.pt-self-check-question summary').click();
 assert.match(await l('.pt-controls').innerText(),/optimal design/);
 assert.match(await l('.fe-score').first().innerText(),/15\/15/);
 assert.match(await l('.fe-results').innerText(),/98\/100/);
 assert.deepEqual(errors,[]);
 await context.close();
 console.log(lang,width,'full sitting, reload, two tabs, locked results, 100 points OK');
}
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{await test(b,'en',1280);await test(b,'zh',390)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
