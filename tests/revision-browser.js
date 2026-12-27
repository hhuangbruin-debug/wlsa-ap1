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
  if(i)await questions.nth(i-1).locator('xpath=..').locator('[data-step="1"]').click();
  assert.equal(await p.locator('.rev-body fieldset.mcq:visible').count(),8);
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
 await p.locator('.rev-task-head').first().click();
 assert(await first.isHidden());
 assert.equal(await p.locator('.rev-body fieldset.mcq:visible').count(),7);
 await p.locator('.rev-task-head').first().click();
 assert(await first.locator('.reason').isVisible());
 assert.match(await first.locator('.feedback').innerText(),/Correct\.|回答正确/);
 assert.equal(await p.locator('.rev-task-state[data-result=right]').count(),8);
 assert.equal(await questions.locator('.reason .katex-html').count(),1);
 assert.equal(await p.locator('.rev-body .frq-photo-entry,.rev-body input:not([type=radio])').count(),0);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 console.log(lang,'all eight review questions, reveal, grading, explanations and keyboard retry passed');
}
async function checkChapters(p){
 for(const chapter of 'P123456789'){
  await p.evaluate(c=>{location.hash='#revision/'+c+'/Review'},chapter);
  await p.waitForFunction(c=>document.querySelector('#revisionChapter')?.value===c&&document.querySelector('.rev-counts'),chapter);
  const stats=await p.evaluate(c=>{
   const source=window.REVISION_CHAPTERS.find(x=>x.id===c).pages.filter(page=>page.section==='Review');
   const root=document.querySelector('.rev-body');
   const cards=[...root.querySelectorAll('.rev-task')];
   const keys=[];
   if(cards.some(card=>!card.classList.contains('is-current')||card.querySelector('.rev-task-body').hidden||card.querySelector('.rev-task-head').getAttribute('aria-expanded')!=='true'))throw Error('Review question not open by default');
   if(cards.length>1){
    cards[0].querySelector('.rev-task-head').click();
    if(!cards[0].querySelector('.rev-task-body').hidden||cards[1].querySelector('.rev-task-body').hidden)throw Error('Review questions do not close independently');
    cards[0].querySelector('.rev-task-head').click();
   }
   for(const card of cards){
    const quiz=card.querySelector('.mcq'),solution=card.querySelector('details.solution');
    if(quiz){
     const options=[...quiz.querySelectorAll('label')];
     if(options.length!==4||options.some(o=>!o.querySelector('span').textContent.trim()))throw Error('Missing choice');
     options[Number(quiz.dataset.answer)].click();
     quiz.querySelector('button.check').click();
     if(quiz.querySelector('.reason').hidden||!quiz.querySelector('.reason').textContent.trim())throw Error('Missing reason');
     keys.push(quiz.querySelector('.rev-right b').textContent);
    }else if(solution){
     solution.querySelector('summary').click();
     if(!solution.open||solution.textContent.length<35)throw Error('Missing solution');
    }else if(card.querySelectorAll('a[href]').length<2)throw Error('Missing released links');
    if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow '+c+' '+card.querySelector('h3').textContent);
   }
   const original=document.createElement('template');
   original.innerHTML=source.map(s=>s.html).join('');
   // Compare the textbook and the added lab solution independently.
   const math=(node,extra=false)=>[...node.querySelectorAll('annotation')]
    .filter(n=>Boolean(n.closest('.rev-working'))===extra).map(n=>n.textContent).sort();
   const added=source.flatMap(s=>Object.values(s.working||{}).flat()).flatMap(part=>
    part.rows.flatMap(line=>typeof line==='string'?[]:line.map((tex,i)=>
     '\\displaystyle '+tex+(i<line.length-1?',':'')))).sort();
   if(JSON.stringify(math(root,true))!==JSON.stringify(added))throw Error('Changed supplemental formulas in '+c);
   return {count:cards.length,keys:keys.join(''),written:root.querySelectorAll('[data-kind=FRQ]').length,
    mathPreserved:JSON.stringify(math(original.content))===JSON.stringify(math(root))};
  },chapter);
  assert.equal(stats.count,chapter==='P'||chapter==='1'?10:chapter==='9'?3:6);
  assert.equal(stats.keys,chapter==='1'?'CADBDCBA':'P9'.includes(chapter)?'':'ABCD');
  assert.equal(stats.written,chapter==='P'?0:chapter==='9'?3:2);
  assert(stats.mathPreserved,'Changed formula in chapter '+chapter);
 }
 await p.evaluate(()=>{location.hash='#revision/1/Review/65'});
 await p.locator('#rev-source-65 .rev-task.is-current').waitFor();
 assert.equal(await p.locator('#rev-source-65 .rev-subparts>li').count(),4);
 await p.locator('#rev-source-65 [data-step="-1"]').click();
 assert.equal(await p.locator('.rev-task-head:focus .rev-task-id').innerText(),'MCQ 8');
 console.log('All ten chapter reviews, choices, solutions, links, formulas and navigation passed');
}
async function openFormula(formula){
 await formula.waitFor({state:'attached'});
 await formula.evaluate(node=>{
  const card=node.closest('.rev-task');
  if(card&&!card.classList.contains('is-current'))card.querySelector('button').click();
  if(node.closest('details'))node.closest('details').open=true;
 });
 await formula.waitFor();
}
async function checkReadingTips(p){
 for(const [section,title] of [['P.1','Sign Check'],['P.2','Two Different Squares'],['P.3','Read Before Rearranging'],['P.6','Before Dividing']]){
  await p.evaluate(section=>{location.hash='#revision/P/'+section},section);
  const tip=p.locator('.rev-body aside.tip').filter({hasText:title});
  await tip.waitFor();
  assert.equal(await tip.evaluate(el=>getComputedStyle(el).position),'static',title+' should scroll with the text');
  await tip.scrollIntoViewIfNeeded();
  const before=await tip.evaluate(el=>el.getBoundingClientRect().top);
  await p.evaluate(()=>window.scrollBy(0,120));
  const after=await tip.evaluate(el=>el.getBoundingClientRect().top);
  assert(before-after>50,title+' should move when the page scrolls');
 }
}

async function checkWorkedChoiceLayout(p){
 // Formula-only, mixed prose/formula and imported colored formula choices.
 const ids=['example-1-2','example-4-17','example-5-8','example-6-1',
  'example-6-4','example-6-6','example-6-10','example-7-1'];
 for(const id of ids){
  const target=await p.evaluate(id=>{
   for(const chapter of window.REVISION_CHAPTERS){
    const page=chapter.pages.find(page=>page.html.includes('id="'+id+'"'));
    if(page)return '#revision/'+chapter.id+'/'+page.section;
   }
  },id);
  assert(target,id);
  await p.evaluate(hash=>{location.hash=hash},target);
  const quiz=p.locator('#'+id+' .rev-example-quiz');
  await quiz.waitFor();
  assert.equal(await quiz.locator('label').count(),4,id);
  assert(!await quiz.evaluate(q=>q.classList.contains('rev-letter-options')),id+' should use full choice rows');
  assert.deepEqual(await quiz.locator('label > b').allTextContents(),['A','B','C','D']);
  assert(await quiz.locator('label').evaluateAll(rows=>rows.every((row,i)=>
   row.querySelector('span').textContent.trim()&&(!i||row.getBoundingClientRect().top>=rows[i-1].getBoundingClientRect().bottom))),id);
  const annotations=await quiz.locator('label annotation').allTextContents();
  assert(annotations.length>=3,id);
  assert(annotations.some(tex=>tex.startsWith('\\displaystyle '))&&annotations.every(tex=>! /^(?:\\displaystyle\s+)?\\(?:mathbf|mathrm|text)\{[A-D]\.\}/.test(tex)),id);
  if(id==='example-1-2'){
   const key=Number(await quiz.getAttribute('data-answer'));
   assert.equal(key,3);
   await quiz.locator('label').nth(key).click();
   await quiz.locator('button.check').click();
   assert(await quiz.locator('label').nth(key).evaluate(row=>row.classList.contains('rev-right')));
  }
 }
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
 await openFormula(jet);
 assert.match(await visibleMath(jet),/^v=.*239.*96.*258/);
 const working=p.locator('#example-1-7 details.solution > .rev-working:last-child');
 assert.equal(await working.locator(':scope > h4:first-child').textContent(),'5-step working:');
 assert.equal(await working.locator(':scope > div').count(),5);
 assert.match(await working.locator(':scope > p:last-child').textContent(),/258\s+m\/s at 22° above the horizontal/);
 assert.match(await working.evaluate(e=>e.previousElementSibling.textContent),/horizontal/);
 await p.evaluate(()=>document.fonts.ready);
 assert(await working.evaluate(e=>[...e.querySelectorAll(':scope > div')].every(row=>{
  const bounds=e.getBoundingClientRect();
  return [...row.children].every((cell,i)=>{
   const r=cell.querySelector('.katex-html').getBoundingClientRect();
   const comma=cell.querySelector('annotation').textContent.endsWith(',');
   return comma===Boolean(cell.nextElementSibling)&&r.right<=bounds.right+1&&
    (i===0?Math.abs(r.left-bounds.left)<1:r.left>=bounds.left-1);
  });
 })),'Rows start at the left edge, with commas between equations and no overflow');
 const tex=await working.locator('annotation').allTextContents();
 assert.match(tex[0],/\\Delta\\vec v/);
 assert.match(tex[5],/64\+25\(7\)=239/);
 assert.match(tex[6],/19\+11\(7\)=96/);
 assert.match(tex[7],/\\boxed\{258/);
 assert.match(tex[8],/\\boxed\{22\^\\circ/);
 await p.evaluate(()=>{location.hash='#revision/4/4.3/10'});
 const dart=p.locator('#example-4-13');
 await dart.waitFor({state:'attached'});
 assert.equal(await p.locator('#rev-source-10 .rev-examiner-tip').first().evaluate(el=>getComputedStyle(el).position),'static','Examiner advice must scroll above the dart diagram');
 await p.evaluate(()=>{location.hash='#revision/P/P.7'});
 const formula=p.locator('.rev-body .katex-display').filter({hasText:'4(2)(-2)'}).first();
 await openFormula(formula);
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
 await checkConceptReview(p,lang);await checkChapters(p);await checkReadingTips(p);await checkFormulaLayout(p);await checkWorkedChoiceLayout(p);
 const next=l('.rev-tools a').last();const previous=p.url();await next.click();assert.notEqual(p.url(),previous);await l('.rev-paper').waitFor();
 await l('.rev-contents-panel summary').click();await l('.rev-layout.is-folded').waitFor();
 await l('#revisionSearch').fill('momentum');await l('#revisionSearchResults a').first().waitFor();
 await l('#revisionSearchResults a').first().click();await l('.rev-paper').waitFor();
 await l('.rev-layout.is-folded').waitFor();
 // Read a section with a raster diagram and check that clicking no longer opens a zoom dialog.
 const imageRoute=await p.evaluate(()=>{for(const c of window.REVISION_CHAPTERS){const item=c.pages.find(p=>/<figure[\s>][\s\S]*?<img/.test(p.html));if(item)return '#revision/'+c.id+'/'+encodeURIComponent(item.section)}});
 await p.evaluate(hash=>{location.hash=hash},imageRoute);
 await l('.rev-body figure img').first().waitFor();await l('.rev-body figure img').first().click();
 assert.equal(await l('.rev-zoom').count(),0);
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
 assert.equal(await p.locator('#revisionChapter option').count(),10);await checkConceptReview(p,lang);await checkChapters(p);await checkReadingTips(p);await checkFormulaLayout(p);await checkWorkedChoiceLayout(p);assert.deepEqual(errors,[]);await p.close();console.log(lang,'offline revision reader/search passed');
}
} finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
