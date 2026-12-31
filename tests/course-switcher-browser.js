// Run against a built website with Playwright Core. Use fresh, isolated browser storage.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const base=process.env.PRACTICE_OFFLINE?pathToFileURL(process.env.PRACTICE_OFFLINE).href:process.env.PRACTICE_URL||'http://127.0.0.1:8818/';
const subjects={ap2:[9,1,0,2,1,2,0,1],mechanics:[1,1,0,2,1,0,2,1],em:[8,2,0,1,2,0,1]};
async function firstVisit(browser){
 const p=await browser.newPage({locale:'en-US',viewport:{width:1230,height:680}});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(7000);
 const loc=s=>p.locator(s),click=s=>loc(s).click();
 const trigger='.course-rail .course-picker',panel='.course-picker-list';
 const waitForQuestion=id=>loc('.prep-question[data-question-id="'+id+'"] .prep-diagram').waitFor();
 try{
  await p.goto(base+'?lang=en#home');
  if(!process.env.PRACTICE_OFFLINE)await loc('.pin-guide.pg-intro[open]').waitFor();
  await click(trigger);
  await loc(panel+'[open]').waitFor();
  assert.equal(await loc('.pin-guide[open]').count(),0);
  await click(panel+' a[href="#g10"]');
  await loc('.subject-hero[data-course="g10"]').waitFor();
  await click('.course-nav a[href="#g10/quiz"]');
  await waitForQuestion('E1');
  assert.equal(await loc('.prep-steps button').count(),8);
  await click('.prep-steps button[data-prep="1"]');
  await waitForQuestion('E2');
  await click('.prep-controls button[data-prep="0"]');
  await waitForQuestion('E1');
  await click('.prep-steps button[data-prep="7"]');
  await waitForQuestion('W2');
  await click('[data-prep="a0"]');
  await waitForQuestion('E1');
  const ids=['E1','E2','K1','K2','F1','F2','W1'];
  for(const [i,choice] of [1,3,2,1,0,2,1].entries()){
   await waitForQuestion(ids[i]);
   assert.equal(await loc('.prep-steps .answered').count(),i+1);
   await click('[data-prep="a'+choice+'"]');
  }
  await loc('.prep-review[data-result=missed] details[open]').waitFor();
  assert.equal(await loc('.prep-review').count(),8);
  assert.equal(await loc('.prep-review[data-result=right] details:not([open])').count(),7);
  await click('.prep-review a[href="#g10/review/2"]');
  await waitForQuestion('E2');
  assert.equal(await loc('.prep-options [aria-pressed=true]').count(),0);
  await click('[data-prep="a0"]');
  await loc('.prep-review[data-result=right]').first().waitFor();
  assert.equal(await loc('.prep-review[data-result=right]').count(),8);
  assert.equal(await loc('.prep-review[data-reviewed] details[open] summary:focus').count(),1);
  await p.reload();
  await loc('.prep-review').first().waitFor();
  assert.equal(await loc('.prep-review[data-result=right]').count(),8);
  await click('.course-nav a[href="#g10/overview"]');
  await loc('.topic-rows').waitFor();
  assert.equal(await loc('.prep-module[data-count="2"]').count(),4);
  await click(trigger);
  await click(panel+' a[href="#home"]');
  await click('.course-nav a[href="#mock"]');
  await click('.group-links a[href="#guide"]');
  await loc('.course-nav [aria-current][href="#mock"]').waitFor();
  assert(await loc('.course-nav').evaluate(nav=>{
   const box=nav.getBoundingClientRect(),item=nav.querySelector('[aria-current]').getBoundingClientRect();
   return item.y>=box.y-1&&item.bottom<=box.bottom+1;
  }));
  if(!process.env.PRACTICE_OFFLINE){
   for(const key of ['Meta+k','Control+k']){
    await p.evaluate(()=>localStorage.removeItem('wlsa-ap1-pin-guide-v2'));
    await p.goto(base+'?lang=en&shortcut='+key+'#home');
    await loc('.pin-guide.pg-intro[open]').waitFor();
    if(key==='Meta+k')assert.equal(await loc('.pg-intro :focus').count(),1);
    else await loc('.pg-intro .pg-later').focus();
    await p.keyboard.press(key);
    await loc('#term:focus').waitFor();
    assert.equal(await loc('.pin-guide[open]').count(),0);
    await p.keyboard.press('Escape');
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS first visit, short screen, 8 diagrams, skipped questions, retry and reload');
 }finally{await p.close()}
}
async function storageRecovery(browser){
 const p=await browser.newPage({locale:'en-US'});
 p.setDefaultTimeout(7000);
 const record='wlsa-g10-prep-v1';
 try{
  await p.addInitScript(k=>{
   localStorage.setItem(k,'{"step":1,"answers":{"F2":9}}');
   localStorage.setItem('wlsa-course-check-v1-ap2-9','9');
  },record);
  await p.goto(base+'?lang=en#g10/overview');
  await p.locator('main [role=status]').filter({hasText:'paused'}).waitFor();
  await p.locator('[data-prep="resume"]').click();
  await p.locator('[data-prep="a1"]').click();
  const before=await p.evaluate(k=>localStorage.getItem(k),record);
  assert.equal(before,'{"step":1,"answers":{"F2":9}}');
  p.once('dialog',d=>d.dismiss());
  await p.locator('[data-prep="save"]').click();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),record),before);
  p.once('dialog',d=>d.accept());
  await p.locator('[data-prep="save"]').click();
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).answers,record),{E1:1});
  await p.locator('.course-rail .course-picker').click();
  await p.locator('.course-picker-list a[href="#ap2"]').click();
  await p.locator('main [role=status]').filter({hasText:'could not be read'}).waitFor();
  await p.locator('.subject-action a').click();
  await p.locator('[data-course-answer="1"]').click();
  await p.locator('.check-feedback').waitFor();
  assert.equal(await p.locator('main [role=status]').filter({hasText:'could not be read'}).count(),0);
  console.log('PASS unreadable placement records, confirm before overwrite, invalid unit choice');
 }finally{await p.close()}
}
async function check(browser,lang,width){
 const mobile=width<600;
 const p=await browser.newPage({locale:lang==='en'?'en-US':'zh-CN',viewport:{width,height:mobile?780:850},isMobile:mobile,hasTouch:mobile});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(6500);
 const loc=s=>p.locator(s),click=s=>loc(s).click();
 const bar=mobile?'.mobile-head ':'.course-rail ';
 const trigger=bar+'.course-picker',panel='.course-picker-list';
 const noOverflow=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url());
 async function select(id){
  await click(trigger);
  await loc(panel+'[open]').waitFor();
  const box=await loc(panel).boundingBox();
  assert(box.x>=0&&box.x+box.width<=width+1);
  await p.waitForFunction(()=>Array.from(document.querySelectorAll('.picker-inner img')).every(i=>i.complete&&i.naturalWidth>0));
  await click(panel+' a[href="#'+id+'"]');
  await loc(panel+' [aria-current][href="#'+id+'"]').waitFor({state:'attached'});
  await loc(panel+'[open]').waitFor({state:'detached'});
  await noOverflow();
 }
 try{
  await p.addInitScript(()=>{
   localStorage.setItem('wlsa-ap1-pin-guide-v2','pinned');
   if(!localStorage.getItem('hh-physics-27-v2'))localStorage.setItem('hh-physics-27-v2',JSON.stringify({done:['t1'],saved:['t2']}));
  });
  await p.goto(base+'?lang='+lang+'#g10/overview');
  await loc('.subject-hero[data-course=g10]').waitFor();
  const action=loc(trigger+' strong');
  assert.equal((await action.textContent()).trim(),lang==='en'?'Switch course':'切换课程');
  assert(await action.isVisible());
  assert(await action.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().top>=0));
  await click(trigger);
  await click('[data-dismiss-picker]');
  await loc(panel+'[open]').waitFor({state:'detached'});
  assert.equal(await loc('main h1').textContent(),lang==='en'?'Placement prep':'分班考准备');
  assert.equal(await loc('.prep-module').count(),6);
  assert.equal(await loc('.course-nav [href="#practice"]').count(),0);
  const initial=await p.evaluate(()=>localStorage.getItem('hh-physics-27-v2'));
  await click(trigger);
  assert.deepEqual(await loc(panel+' a').evaluateAll(nodes=>nodes.map(a=>a.hash)),['#home','#ap2','#mechanics','#em','#g10']);
  await p.keyboard.press('ArrowDown');
  assert.equal(await loc(panel+' a:focus').getAttribute('href'),'#home');
  await p.keyboard.press('Escape');
  await loc(panel+'[open]').waitFor({state:'detached'});
  await click(trigger);
  await p.mouse.click(width-5,650);
  await loc(panel+'[open]').waitFor({state:'detached'});
  await click('[data-prep="resume"]');
  await click('[data-prep="a1"]');
  assert.equal(await loc('.prep-question').getAttribute('data-question-id'),'E2');
  const progress=await p.evaluate(()=>localStorage.getItem('wlsa-g10-prep-v1'));
  for(const [course,[first,...key]] of Object.entries(subjects)){
   await select(course);
   await p.waitForFunction(()=>document.querySelector('.subject-instrument img')?.naturalWidth>0);
   assert.equal(await loc('.course-rows a').count(),key.length);
   assert.equal(await loc('.course-nav .course-unit-link').count(),key.length);
   assert.equal(await loc('.course-nav a[href="#practice"]').count(),0);
   if(course==='ap2'){
    await click(bar+'[data-do="search"]');
    await loc('#term').fill(lang==='en'?'thermo':'热力学');
    assert.equal(await loc('#results a').count(),1);
    await click('#results a');
   }else await loc('.course-rows a').first().click();
   for(const [i,choice] of key.entries()){
    await loc('.check-options button:enabled').first().waitFor();
    assert.equal(new URL(p.url()).hash,'#'+course+'/'+(first+i));
    assert((await loc('.check-hint p').textContent()).length>10);
    if(!i){
     await click('.check-hint summary');
     await loc('.check-hint .course-formula').waitFor();
     await click('[data-course-answer="'+((choice+1)%3)+'"]');
     await loc('.check-options .wrong').waitFor();
     await click('[data-course-answer="retry"]');
    }
    await click('[data-course-answer="'+choice+'"]');
    await loc('.check-feedback').waitFor();
    assert.equal(await loc('.check-options .wrong').count(),0);
    assert.equal(await loc('.check-options .right').getAttribute('data-course-answer'),String(choice));
    await noOverflow();
    await click('.check-actions a');
   }
   await loc('.course-rows').waitFor();
   assert.equal(await loc('.course-ok').count(),key.length);
   await noOverflow();
  }
  const log=await p.evaluate(()=>JSON.parse(localStorage.getItem('wlsa-ap1-sources-log-v1')||'{}'));
  assert.deepEqual(log.events||[],[]);
  assert.deepEqual(log.seconds||{},{});
  await select('home');
  await loc('.course-nav a[href="#dashboard"]').waitFor({state:'attached'});
  assert.equal(await p.evaluate(()=>localStorage.getItem('hh-physics-27-v2')),initial);
  assert.equal(await p.evaluate(()=>localStorage.getItem('wlsa-g10-prep-v1')),progress);
  await select('g10');
  assert.equal(await loc('.prep-question').getAttribute('data-question-id'),'E2');
  await click('.course-back');
  await click('[data-prep="F"]');
  await click('.check-hint summary');
  await noOverflow();
  await click('[data-prep="startF"]');
  for(const [i,answer] of [0,2,2,1].entries()){
   await loc('.prep-question[data-question-id="F'+(i+1)+'"]').waitFor();
   await click('[data-prep="a'+answer+'"]');
   await loc('.prep-feedback').waitFor();
   await noOverflow();
   await click('[data-prep="next"]');
  }
  await loc('[data-module="F"][data-count="4"] .course-ok').waitFor();
  assert.equal(await loc('.prep-history button').count(),5);
  await noOverflow();
  await click('[data-prep="F2"]');
  await loc('.prep-question[data-question-id="F2"] .prep-feedback').waitFor();
  if(mobile){
   await click('.course-menu');
   await click('.course-rail.open .course-picker');
   await p.waitForFunction(()=>Array.from(document.querySelectorAll('.picker-inner img')).every(i=>i.complete&&i.naturalWidth>0));
  await click(panel+' a[href="#em"]');
  }else await select('em');
  await loc('.course-rows').waitFor();
  assert.equal(await loc('.course-ok').count(),6);
  await click(bar+'[data-do="language"]');
  await p.waitForFunction(l=>document.documentElement.lang.startsWith(l)&&!!document.querySelector('.course-ok'),lang==='en'?'zh':'en');
  assert.equal(await loc('.course-ok').count(),6);
  await select('g10');
  assert.equal(await loc('.prep-question').getAttribute('data-question-id'),'F2');
  // Disabling progress storage keeps the live question while changing language.
  await click('.prep-privacy summary');
  p.once('dialog',dialog=>dialog.accept());
  await click('[data-prep="save"]');
  await click(bar+'[data-do="language"]');
  assert.equal(await loc(trigger+' span').textContent(),lang==='en'?'Grade 10':'新十年级');
  assert.equal(await loc('.prep-question').getAttribute('data-question-id'),'F2');
  assert.equal(await p.evaluate(()=>localStorage.getItem('wlsa-g10-prep-v1')),null);
  await click(bar+'[data-do="search"]');
  assert.equal(await loc('#term').getAttribute('placeholder'),lang==='en'?'Search study topics':'搜索复习专题');
  assert.equal(await loc('#results a').count(),6);
  await p.keyboard.press('Escape');
  await noOverflow();
  assert.deepEqual(errors,[]);
  console.log('Course switching, placement prep and 20 unit checks passed',lang,width);
 }catch(e){console.error(p.url(),errors);throw e}
 finally{await p.close()}
}
(async()=>{
 const browser=process.env.WEBKIT_PATH?await webkit.launch({executablePath:process.env.WEBKIT_PATH}):await chromium.launch({channel:'chrome'});
 try{
  await firstVisit(browser);
  await storageRecovery(browser);
  for(const [lang,width] of [['en',1440],['zh',320]])await check(browser,lang,width);
 }
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
