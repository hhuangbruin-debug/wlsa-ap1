// Use an isolated browser clock to cover 90 minutes without altering the computer clock.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
const key='wlsa-physics.final.units1-5.v1',duration=5400000;
const {isolateScores,enterName}=require('./final-profile');
async function check(browser,lang,width){
 const page=await browser.newPage({viewport:{width,height:791},reducedMotion:'no-preference'});
 const l=s=>page.locator(s),data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const click=a=>l('[data-fe="'+a+'"]').click();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(60000);
 const url=site+'?lang='+lang+'#mock/final';
 const shot=async tag=>{if(process.env.CAPTURE)await page.screenshot({path:'/tmp/final-'+tag+'-'+lang+'.png'})};
 const start=Date.now();
 await page.clock.setFixedTime(start);
 await isolateScores(page.context());
 await page.goto(url);
 await click('start');await enterName(page);await click('begin');await l('.fe-clock').waitFor();
 assert.equal(await l('.fe-clock').textContent(),'90:00');
 const s=await data();
 assert.equal(s.deadline-s.started,duration);
 await page.clock.setFixedTime(start+1000);
 await page.waitForFunction(()=>document.querySelector('.fe-clock').textContent==='89:59');
 await l('[data-option=C]').click();await l('[data-option=C][aria-checked=true]').waitFor();
 assert.equal(await l('.fe-verdict').count(),0);
 await l('.pt-navigator').click();await l('[data-index="11"]').click();
 await l('[data-option=A]').click();await l('[data-option=A][aria-checked=true]').waitFor();
 await page.clock.setFixedTime(s.deadline-301000);
 await page.reload();
 assert.equal(await l('.fe-clock').textContent(),'05:01');
 assert.equal(await l('.fe-clock.urgent').count(),0);
 const warning=l('.fe-time-warning');
 assert.equal(await warning.count(),0);
 await click('hide');assert.equal(await l('.fe-clock').textContent(),'--:--');
 await page.clock.setFixedTime(s.deadline-300000);
 await l('.fe-clock.urgent').waitFor();
 assert.equal(await l('.fe-clock').textContent(),'05:00');
 assert.equal(await l('.fe-clock').evaluate(n=>getComputedStyle(n).color),'rgb(189, 16, 36)');
 await warning.waitFor();
 assert.equal(await warning.locator('h2').textContent(),'5 Minutes Left in the Exam');
 assert.equal(await warning.locator('[role=alert]').count(),1);
 const rect=await warning.boundingBox(),clock=await l('.fe-clock').boundingBox();
 assert(rect.y>=clock.y+clock.height&&rect.x>=0&&rect.x+rect.width<=width);
 await shot('warning');
 await page.clock.setFixedTime(s.deadline-299000);
 await page.waitForFunction(()=>document.querySelector('.fe-clock').textContent==='04:59');
 assert.equal(await warning.count(),1);
 await l('.pt-navigator').click();await click('check');
 await warning.waitFor();
 if(lang==='en'){
  await click('dismiss-warning');
  assert(await l('.fe-clock').evaluate(n=>n===document.activeElement));
  await page.reload();await l('.fe-clock').waitFor();
  assert.equal(await warning.count(),0);
 }
 await l('[data-index="23"]').click();
 await l('#ptDraft').waitFor();
 assert.equal(await warning.count(),lang==='en'?0:1);
 await l('#ptDraft').fill('Last response');
 await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).answers[23].draft==='Last response',key);
 assert(await l('.fe-clock').evaluate(n=>n.getBoundingClientRect().top>=0&&n.getBoundingClientRect().top<120));
 await shot('timer');
 await page.clock.setFixedTime(s.deadline-1000);
 await page.waitForFunction(()=>document.querySelector('.fe-clock').textContent==='00:01');
 await l('[data-edit=equation]').click();
 await l('.pt-equation-dialog[open]').waitFor();
 await page.clock.setFixedTime(s.deadline);
 await l('.fe-over').waitFor();
 assert.equal(await l('dialog[open],.fe-time-warning').count(),0);
 const saved=await data();
 assert.equal(saved.submitted,s.deadline);
 assert(saved.timedOut);
 assert.equal(saved.answers[23].draft,'Last response');
 assert.equal(saved.answers[0],'C');
 await page.waitForTimeout(360);await shot('transition');
 await l('.fe-finished').waitFor();
 assert.equal(await l('.fe-confetti i').count(),135);
 const bit=l('.fe-confetti i').first();
 const y=()=>bit.evaluate(n=>n.getBoundingClientRect().y);
 const y0=await y();
 await page.waitForTimeout(1850);
 assert(await l('.fe-confetti i').evaluateAll(nodes=>nodes.filter(n=>n.getBoundingClientRect().top>0).length>10));
 await shot('celebration');
 await page.waitForTimeout(1350);
 assert(await y()>y0);
 await l('.fe-home').click();await page.waitForURL('**#home');await l('.fe-finished').waitFor({state:'detached'});
 await page.goto(url);await l('.fe-results').waitFor();
 assert.match(await l('.fe-results').innerText(),/2\/40/);
 assert.equal(await l('#ptDraft,.fe-clock,[data-fe=start]').count(),0);
 for(const [index,outcome,message] of [
  [0,'right','Correct'],
  [11,'wrong','Incorrect'],
  [19,'wrong','Unanswered']
 ]){
  if(index){await l('.pt-navigator').click();await l('[data-index="'+index+'"]').click()}
  const verdict=l('.fe-verdict.is-'+outcome);
  assert.equal(await verdict.innerText(),message);
  assert(await l('.pt-strip').evaluate(n=>n.offsetHeight===33&&getComputedStyle(n,'::after').backgroundImage.includes('repeating-linear-gradient')));
  assert.equal(await verdict.locator('svg').count(),1);
  assert(await verdict.evaluate(n=>n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth));
  assert.equal(await l('[data-option][aria-checked=true]').count(),index===19?0:1);
  if(process.env.CAPTURE){
   await page.waitForFunction(()=>[...document.querySelectorAll('.pt-grid img')].every(img=>img.naturalWidth));
   await l('.pt-strip').scrollIntoViewIfNeeded();
   await shot('verdict-'+(index===19?'skipped':outcome));
  }
 }
 await l('.pt-navigator').click();
 assert.equal(await l('.bb-nav-heading strong').innerText(),'Answer review questions');
 assert.deepEqual(await l('.bb-nav-section-title').allTextContents(),['Section I - MCQ','Section II - FRQ']);
 assert.deepEqual(await l('.bb-nav-popover .bb-legend span').allTextContents(),['Current','Correct','Incorrect','Grading pending']);
 assert.deepEqual(await l('.bb-nav-section').evaluateAll(nodes=>nodes.map(n=>n.querySelectorAll('.bb-square').length)),[20,4]);
 const misses=l('.bb-nav-popover .is-incorrect .bb-square-number');
 assert.equal(await misses.count(),19);
 assert(await misses.evaluateAll(ns=>ns.every(n=>getComputedStyle(n).color==='rgb(255, 255, 255)')));
 assert.equal(await l('.bb-square.is-incorrect.is-unanswered').count(),0);
 assert.equal(await l('.bb-square[aria-current=step]').innerText(),'20');
 await shot('diagnosis');
 assert.deepEqual(errors,[]);
 await page.close();
 console.log(lang,width,'red threshold, five-minute popup, sticky timer, expiry, saved answers, transition, falling confetti and return passed');
}
async function recovery(browser){
 const page=await browser.newPage();
 const url=site+'?lang=en#mock/final';
 await isolateScores(page.context());
 await page.goto(url);
 await page.locator('[data-fe=start]').click();
 await enterName(page);await page.locator('[data-fe=begin]').click();
 await page.locator('.fe-clock').waitFor();
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));
  s.started-=86400000;delete s.deadline;delete s.student;s.answers[1]='B';s.at=20;s.answers[20]={0:'Initial work',1:'Second part'};
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();await page.locator('#fe-nickname').waitFor();
 const deadline=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).deadline,key);
 await enterName(page);await page.locator('[data-fe=begin]').click();await page.locator('.fe-clock').waitFor();
 assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).deadline,key),deadline);
 assert.match(await page.locator('#ptDraft').innerText(),/Initial work[\s\S]*Second part/);
 assert(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).deadline>Date.now()+5390000,key));
 await page.evaluate(k=>{
  const s=JSON.parse(localStorage.getItem(k));s.deadline=Date.now()-1000;
  localStorage.setItem(k,JSON.stringify(s));
 },key);
 await page.reload();
 await page.locator('.fe-over').waitFor();
 assert(await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));return s.timedOut&&s.answers[1]==='B'},key));
 await page.close();
 console.log('untimed draft migration and expired reload passed');
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{await check(browser,'en',1470);await check(browser,'zh',390);await recovery(browser)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
