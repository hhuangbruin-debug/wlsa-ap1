// Run with PRACTICE_URL (HTTP) or PRACTICE_OFFLINE (path to the extracted HTML).
const {chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const base=process.env.PRACTICE_OFFLINE?pathToFileURL(process.env.PRACTICE_OFFLINE).href:process.env.PRACTICE_URL||'http://127.0.0.1:8724/';
const remote=base.startsWith('https:');
const proxy=process.env.MOCK_PROXY?{server:process.env.MOCK_PROXY}:undefined;
const near=(actual,expected,label,tolerance=3)=>assert(Math.abs(actual-expected)<=tolerance,label+' '+actual+' / '+expected);
async function run(browser,width,lang){
 const mobile=width<600;
 const p=await browser.newPage({viewport:{width,height:830},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
 try{
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(remote?120000:5500);
  const l=s=>p.locator(s);
  const settle=()=>p.evaluate(async()=>{
   await document.fonts.ready;
   let y=-1,n=0;
   for(let i=0;i<80&&n<5;i++){
    await new Promise(r=>requestAnimationFrame(r));
    n=scrollY===y?n+1:0;y=scrollY
   }
  });
  const y=()=>p.evaluate(()=>scrollY);
  const top=node=>node.evaluate(n=>n.getBoundingClientRect().top);
  const center=async node=>{await node.evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));await settle()};
  const card=i=>l('.rev-task').nth(i);
  const head=i=>card(i).locator('.rev-task-head');
  const paper=l('.rev-paper');
  const select=l('#revisionChapter');
  const waitSection=async hash=>{await p.waitForFunction(hash=>document.querySelector('.rev-paper')?.dataset.section===hash,hash);await settle()};
  const review='#revision/5/Review';
  await p.goto(base+'?lang='+lang+review,{waitUntil:'domcontentloaded'});
  await waitSection(review);
  const minY=await p.evaluate(()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')));
  const third=head(2);
  await center(third);
  const at=await top(third),initial=await y();
  assert(initial>700);
  await third.click();await settle();
  near(await top(third),at,'fold');
  await third.click();await settle();
  near(await top(third),at,'unfold');
  near(await y(),initial,'open in place');
  const choice=card(2).locator('.mcq label').nth(1);
  await center(choice);
  const start=await y();
  await choice.click();await settle();
  near(await y(),start,'answer in place');
  const check=card(2).locator('.check');
  await check.click();await settle();
  assert(await card(2).locator('.reason').isVisible());
  assert(await y()>=start-3);
  const next=card(2).locator('[data-step="1"]');
  await next.click();await settle();
  assert(await head(3).evaluate(t=>t===document.activeElement));
  assert(await top(head(3))>=minY-1&&await top(head(3))<340,'next question below header');
  await card(3).locator('[data-step="-1"]').click();await settle();
  assert(await third.evaluate(t=>t===document.activeElement));
  assert(await top(third)>=minY-1&&await top(third)<340,'previous question below header');
  await center(head(1));await head(1).click();await settle();
  await center(third);
  if(!mobile){
   const here=await y();
   await l('.rev-contents [aria-current]').click();await settle();
   near(await y(),here,'current section');
   await third.evaluate(el=>el.closest('.rev-task').scrollIntoView({block:'start',behavior:'instant'}));
   await settle();
   const fold=l('.rev-contents-panel summary'),before=await top(third);
   await fold.click();await settle();
   near(await top(third),before,'fold directory');
   await fold.click();await settle();
   near(await top(third),before,'expand directory');
  }
  if(!remote){
   const here=await top(third);
   await l('[data-do=language]:visible').first().click();
   await p.waitForURL(url=>url.searchParams.get('lang')!==lang);
   await waitSection(review);
   near(await top(third),here,'language switch',10);
   assert(await choice.locator('input').isChecked());
   await l('[data-do=language]:visible').first().click();
   await p.waitForURL(url=>url.searchParams.get('lang')===lang);
   await waitSection(review);
  }
  const prior=await y();
  await p.evaluate(()=>{location.hash='#revision/5/5.2'});
  await waitSection('#revision/5/5.2');
  assert(await top(paper)>=minY-1&&await top(paper)<minY+60,'start at paper');
  const placed=await y();
  assert(placed>0);
  await p.goBack();await waitSection(review);
  near(await y(),prior,'back restores reading position');
  assert.equal(await head(1).getAttribute('aria-expanded'),'false');
  assert(await choice.locator('input').isChecked());
  assert(await card(2).locator('.reason').isVisible());
  await p.goForward();await waitSection('#revision/5/5.2');
  near(await y(),placed,'forward restores section');
  await p.goBack();await waitSection(review);
  if(!remote){
   await p.reload();await waitSection(review);
   near(await y(),prior,'reload',8);
   assert(await choice.locator('input').isChecked());
  }
  await l('.rev-contents a[href="#revision/5/5.3"]').click();await waitSection('#revision/5/5.3');
  assert(await y()>0&&await top(paper)>=minY-1&&await top(paper)<350,'contents link');
  await l('.rev-bottom a').last().click();await waitSection('#revision/5/5.4');
  assert(await y()>0&&await top(paper)<minY+65,'next section');
  await p.evaluate(()=>{location.hash='#revision/5/Review'});await waitSection(review);
  assert(await choice.locator('input').isChecked(),'choice kept on revisit');
  await select.selectOption('6');await waitSection('#revision/6/Review');
  assert(await top(paper)>=minY-1&&await top(paper)<360,'chapter selection');
  const search=l('#revisionSearch');
  await search.fill('momentum');
  const hit=l('#revisionSearchResults a').nth(3);
  await hit.waitFor();
  const dest=await hit.getAttribute('href');
  await hit.click();
  await p.waitForFunction(d=>location.hash===d&&document.querySelector('.rev-paper')?.dataset.source===d.split('/').pop(),dest);
  await settle();
  const src=l('#rev-source-'+dest.split('/').pop());
  assert(await top(src)>=minY-1&&await top(src)<minY+80,'search target');
  await p.goBack();await waitSection('#revision/6/Review');
  assert.equal(await search.inputValue(),'momentum');
  assert(await hit.isVisible());
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for(const route of ['concepts','models']){
   await p.evaluate(route=>{location.hash=route},route);
   await p.waitForFunction(r=>document.body.dataset.screen===r,route);
   const filter=l('#bookSearch');
   await filter.waitFor();
   await filter.fill('5.');
   const row=l('.book-row > a').last();
   await p.evaluate(()=>Promise.all(document.querySelector('main').getAnimations().map(a=>a.finished)));
   await center(row);
   const from=await y();
   await row.click();
   await l('.book-lesson').waitFor();
   await p.goBack();
   await filter.waitFor();await settle();
   assert.equal(await filter.inputValue(),'5.');
   near(await y(),from,route+' history',8);
   const choose=async unit=>{
    if(mobile)await l('#bookUnit').selectOption(unit);
    else await l('[data-chapter="'+unit+'"]').click();
    await p.waitForFunction(u=>document.querySelector('[data-chapter][aria-current]')?.dataset.chapter===u,unit);
    await settle();
   };
   await choose('u5');
   await filter.fill('5.');
   await choose('u5');
   assert.equal(await filter.inputValue(),'');
   await choose('u3');
   assert(await top(l('#bookResults'))>=minY-2);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',lang,width,'fold, choice, next/previous, chapter, contents, history, search, retained progress, concept and model filters');
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,proxy,args:proxy?['--disable-http2']:[]});
 try{for(const [w,lang] of [[1440,'en'],[390,'zh']])await run(b,w,lang)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
