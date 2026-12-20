const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
// Optional prior-release artifacts exercise an upgrade on the same browser origin.
const prior=process.env.REVISION_PRIOR_DIST;
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8723/';
const offline=process.env.PRACTICE_OFFLINE;
async function checkConceptReview(p,lang){
 await p.evaluate(()=>{location.hash='#revision/1/Review/63'});
 const questions=p.locator('.rev-body fieldset.mcq');
 await questions.first().waitFor();
 assert.equal(await questions.count(),8);
 const first=questions.first(),check=first.locator('button.check');
 assert.equal(await check.innerText(),lang==='en'?'Check answer':'检查答案');
 await check.click();
 assert.match(await first.locator('.feedback').innerText(),/Choose an answer|先选择/);
 assert(await first.locator('.reason').isHidden());
 const reveal=first.locator('.rev-reveal');
 await reveal.click();
 assert(await first.locator('.reason').isVisible());
 assert.equal(await first.locator('input:checked').count(),0);
 await reveal.click();
 assert(await first.locator('.reason').isHidden());
 const keys='CADBDCBA';
 for(const [i,key] of [...keys].entries()){
  const q=questions.nth(i),options=q.locator('label'),feedback=q.locator('.feedback');
  const correct='ABCD'.indexOf(key),wrong=(correct+1)%4;
  assert.equal(await options.count(),4);
  assert(await options.evaluateAll(rows=>rows.every((row,j)=>!j||row.getBoundingClientRect().top>=rows[j-1].getBoundingClientRect().bottom)));
  await options.nth(wrong).click();
  await q.locator('button.check').click();
  assert.match(await feedback.innerText(),/Incorrect|回答错误/);
  assert.equal(await q.locator('.rev-right b').innerText(),key);
  assert.equal(await q.locator('.rev-wrong b').innerText(),'ABCD'[wrong]);
  assert(await q.locator('.reason').isVisible());
  assert((await q.locator('.reason').innerText()).length>30);
  await options.nth(wrong).locator('input').press('ArrowUp');
  assert(await q.locator('.reason').isHidden());
  assert(await feedback.isHidden());
  assert(await options.nth(correct).locator('input').isChecked());
  await q.locator('button.check').press('Enter');
  assert.match(await feedback.innerText(),/Correct\.|回答正确/);
  assert((await feedback.innerText()).includes(key));
  assert.equal(await q.locator('.rev-wrong').count(),0);
 }
 assert.equal(await questions.locator('input:checked').count(),8);
 assert.equal(await questions.locator('.reason:visible').count(),8);
 assert.equal(await questions.locator('.reason .katex-html').count(),1);
 assert.equal(await p.locator('.rev-body .frq-photo-entry,.rev-body input:not([type=radio])').count(),0);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 console.log(lang,'all eight review questions, reveal, grading, explanations and keyboard retry passed');
}
async function checkFormulaLayout(p){
 await p.evaluate(()=>{location.hash='#revision/1/1.1'});
 const vectors=p.locator('#rev-source-5 .katex .accent-body svg path');
 await vectors.first().waitFor();
 await p.evaluate(()=>document.fonts.ready);
 const positions=await vectors.evaluateAll(paths=>paths.flatMap(path=>{
  const letter=path.closest('.vlist').querySelector('.mathnormal');
  if(!letter||!['A','B'].includes(letter.textContent))return [];
  const arrow=path.getBoundingClientRect(),box=letter.getBoundingClientRect();
  return [{letter:letter.textContent,above:arrow.bottom<box.top+box.height*.2,
   centered:Math.abs(arrow.left+arrow.width/2-box.left-box.width/2)<box.width*.4}];
 }));
 assert(positions.length>=7 && positions.every(v=>v.above&&v.centered),'Arrows must clear the A and B glyphs in text and display math');
 const component=p.locator('#rev-source-4 .katex-display').first();
 assert.equal(await component.locator('annotation').textContent(),'v_x=v_{x0}+a_xt');
 const visibleMath=el=>el.locator('.katex-html').evaluate(node=>node.textContent.replace(/[\s\u200b]/g,''));
 assert.equal(await visibleMath(component),'vx=vx0+axt');
 await p.evaluate(()=>{location.hash='#revision/1/1.5/56'});
 const jet=p.locator('#rev-source-56 .katex-display').filter({hasText:'239'}).filter({hasText:'258'}).first();
 await jet.waitFor();
 assert.match(await visibleMath(jet),/^v=.*239.*96.*258/);
 await p.evaluate(()=>{location.hash='#revision/P/P.7'});
 const formula=p.locator('.rev-body .katex-display').filter({hasText:'4(2)(-2)'}).first();
 await formula.waitFor();
 await p.evaluate(()=>document.fonts.ready);
 const layout=await formula.evaluate(el=>{
  const root=el.querySelector('.sqrt'),power=root.querySelector('.msupsub .mord');
  const bar=root.querySelector('svg').getBoundingClientRect();
  const style=getComputedStyle(power),ctx=document.createElement('canvas').getContext('2d');
  ctx.font=style.fontSize+' '+style.fontFamily;
  const baseline=power.closest('.vlist').querySelector('.pstrut').getBoundingClientRect().bottom;
  const top=baseline-ctx.measureText(power.textContent).actualBoundingBoxAscent;
  el.scrollLeft=el.scrollWidth;
  const end=el.querySelector('.katex-html').getBoundingClientRect().right;
  el.scrollLeft=0;
  return {power:power.textContent,clearance:top-bar.top,accessible:end<=el.getBoundingClientRect().right+1};
 });
 assert.equal(layout.power,'2');
 assert(layout.clearance>1,'Exponent must clear the square-root bar');
 assert(layout.accessible,'The full quadratic formula must be reachable on narrow screens');
}
(async()=>{
const browser=await chromium.launch({channel:'chrome'});
try {
for(const [lang,width] of [['en',1440],['zh',390]]){
 const context=await browser.newContext({viewport:{width,height:1000}}),p=await context.newPage();
 p.setDefaultTimeout(15000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 let old=Boolean(prior);
 if(prior)await context.route(site+'**',async route=>{
  if(!old)return route.continue();
  const f=path.join(prior,decodeURIComponent(new URL(route.request().url()).pathname).replace(/^\/$/,'/index.html'));
  if(fs.existsSync(f)&&fs.statSync(f).isFile())await route.fulfill({path:f});else await route.continue();
 });
 const l=s=>p.locator(s),act=async s=>l('[data-act="'+s+'"]').first().click();
 await p.goto(site+'?lang='+lang+'#practice/item/WFP-5');
 await l('#ptDraft').fill('Prior-build momentum response preserved.');
 for(const s of ['forward','requestSubmit','submit'])await act(s);
 await l('.pt-results-actions [data-goto]').click();
 await l('[data-guide-part=a] [data-criterion="0"]').check();
 await act('finishRubric');await act('record');
 await p.waitForFunction(()=>Boolean(localStorage.getItem('wlsa-ap1-sources-log-v1')));
 const recordURL=p.url();
 await p.goto(site+'?lang='+lang+'#practice/item/WFK-1');
 await l('#ptDraft').fill('Unfinished response from the previous release.');
 await p.evaluate(()=>{location.hash='#home'});await l('nav a[href="#concepts"]').waitFor({state:'attached'});
 const before=await p.evaluate(async()=>{
  localStorage.setItem('student-future-record','preserve unknown data');
  const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('wlsa-ap1-frq-images',1);r.onupgradeneeded=()=>r.result.createObjectStore('images');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
  await new Promise((resolve,reject)=>{const t=db.transaction('images','readwrite');t.objectStore('images').put('data:image/png;base64,cHJlc2VydmVk','existing-photo');t.oncomplete=resolve;t.onerror=()=>reject(t.error)});db.close();
  return {...localStorage};
 });
 old=false;
 await p.goto(site+'?lang='+lang+'#revision');await p.reload();
 await l('.rev-paper').waitFor();
 const after=await p.evaluate(()=>({...localStorage}));
 const sourceKey='wlsa-ap1-sources-log-v1';
 const sourceBefore=JSON.parse(before[sourceKey]),sourceAfter=JSON.parse(after[sourceKey]);
 assert.deepEqual(sourceAfter.attempts,sourceBefore.attempts,'Reading notes must preserve saved attempts');
 assert.deepEqual(sourceAfter.events,sourceBefore.events,'Reading notes must preserve saved review events');
 // Leaving practice may finish a daily study-time bucket after this snapshot.
 delete before[sourceKey];delete after[sourceKey];
 assert.deepEqual(after,before,'Reading notes must not modify old saved data');
 assert.equal(await p.evaluate(async()=>{const db=await new Promise(r=>{const q=indexedDB.open('wlsa-ap1-frq-images',1);q.onsuccess=()=>r(q.result)});return new Promise(r=>{const q=db.transaction('images').objectStore('images').get('existing-photo');q.onsuccess=()=>{db.close();r(q.result)}})}),'data:image/png;base64,cHJlc2VydmVk');
 assert.equal(await l('#revisionChapter option').count(),10);
 await checkConceptReview(p,lang);await checkFormulaLayout(p);
 const next=l('.rev-tools a').last();const previous=p.url();await next.click();assert.notEqual(p.url(),previous);await l('.rev-paper').waitFor();
 await l('.rev-contents-panel summary').click();await l('.rev-layout.is-folded').waitFor();
 await l('#revisionSearch').fill('momentum');await l('#revisionSearchResults a').first().waitFor();
 await l('#revisionSearchResults a').first().click();await l('.rev-paper').waitFor();
 await l('.rev-layout.is-folded').waitFor();
 // Read a section with a raster diagram and exercise the retained zoom control.
 const imageRoute=await p.evaluate(()=>{for(const c of window.REVISION_CHAPTERS){const item=c.pages.find(p=>/<figure[\s>][\s\S]*?<img/.test(p.html));if(item)return '#revision/'+c.id+'/'+encodeURIComponent(item.section)}});
 await p.evaluate(hash=>{location.hash=hash},imageRoute);
 await l('.rev-body figure img').first().waitFor();await l('.rev-body figure img').first().click();
 await l('.rev-zoom').waitFor();await l('.rev-zoom button').click();await l('.rev-zoom').waitFor({state:'detached'});
 const chapter=await l('#revisionChapter option').last().getAttribute('value');await l('#revisionChapter').selectOption(chapter);await l('.rev-paper').waitFor();
 await p.evaluate(()=>document.fonts.ready);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Reader must fit viewport');
 assert.equal(await l('nav a[href="#practice"]').count(),1);
 await p.goto(site+'?lang='+lang+'#practice/item/WFK-1');
 assert.match(await l('#ptDraft').innerText(),/Unfinished response from the previous release/);
 await p.goto(recordURL);await act('responses');await l('.pt-self-check').waitFor();
 assert.match(await l('[aria-label="Submitted response"]').innerText(),/Prior-build momentum response preserved/);
 assert.equal(await l('[data-guide-part=a] [data-criterion="0"]').isChecked(),true);
 assert.match(await l('.pt-frq-score').innerText(),/1\s*\/ 8 points/);
 assert.equal(await l('#ptSolution [data-guide-part=a] .sg-highlight').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(227, 255, 222)');
 await p.reload();await act('responses');assert.equal(await l('[data-guide-part=a] [data-criterion="0"]').isChecked(),true);
 assert.deepEqual(errors,[]);await context.close();console.log(lang,'prior-release attempts, draft, photo, green scoring, notes navigation/search and reload preserved');
}
for(const lang of offline?['en','zh']:[]){
 const p=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(require('node:url').pathToFileURL(offline).href+'?lang='+lang+'#revision');
 await p.locator('.rev-paper').waitFor();await p.locator('#revisionSearch').fill('force');await p.locator('#revisionSearchResults a').first().waitFor();
 assert.equal(await p.locator('#revisionChapter option').count(),10);await checkConceptReview(p,lang);await checkFormulaLayout(p);assert.deepEqual(errors,[]);await p.close();console.log(lang,'offline revision reader/search passed');
}
} finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
