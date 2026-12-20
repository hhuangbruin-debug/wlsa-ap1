// Use a disposable profile with an unfinished practice round, as on a student's device.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {isolateScores,enterName}=require('./final-profile');
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
async function check(browser,lang,width){
 const context=await browser.newContext({viewport:{width,height:850}});
 await isolateScores(context);
 const page=await context.newPage(),errors=[];
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(120000);
 page.on('pageerror',e=>errors.push(e.message));
 const url=site+'?lang='+lang+'#',l=s=>page.locator(s),click=s=>l(s).click();
 const draft=()=>page.evaluate(()=>localStorage.getItem('wlsa-ap1-practice-v1-round'));
 async function select(line){
  await line.scrollIntoViewIfNeeded();
  await line.evaluate(node=>{
   const iterator=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
   let text;
   while((text=iterator.nextNode())&&(text.parentElement.closest('math,.math-root')||text.length<10)){}
   const r=new Range();r.setStart(text,0);r.setEnd(text,Math.min(26,text.length));
   window.getSelection().removeAllRanges();window.getSelection().addRange(r);
  });
  await l('.bb-selection-tools,.et-palette').first().waitFor();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const bars=await l('.bb-selection-tools,.et-palette').evaluateAll(nodes=>nodes.map(n=>n.className));
  assert.deepEqual(bars,['bb-selection-tools']);
  const bounds=await l('.bb-selection-tools').boundingBox();
  assert(bounds.x>=0&&bounds.x+bounds.width<=width);
 }
 await page.goto(url+'practice/auto');await l('.pt-navigator').waitFor();
 await page.goto(url+'mock/final');await click('[data-fe=start]');await enterName(page);await click('[data-fe=begin]');
 await click('.pt-navigator');await click('[data-index="13"]');
 await l('[data-question=FINAL-14]').waitFor();
 const before=await draft();assert(before);
 await select(l('.pt-grid .pt-reading .pt-line').filter({hasText:/plank/i}).first());
 if(process.env.CAPTURE)await page.screenshot({path:'/tmp/plank-'+lang+'.png'});
 await page.keyboard.press('Control+h');
 await page.keyboard.press('ArrowRight');
 await page.keyboard.press('Enter');
 assert(await l('[data-highlight=blue]').evaluate(el=>el===document.activeElement));
 await click('.bb-underline-command');await page.keyboard.press('Escape');
 assert.equal(await l('.bb-underline-menu').count(),0);
 await click('.bb-underline-command');await click('.bb-underline-menu [data-line=dashed]');
 await click('.bb-note-command');
 await l('.et-card textarea').fill('Check the support.');
 await page.reload();
 const mark='mark.et-ink[data-color=blue][data-line=dashed]';
 await l(mark).first().waitFor();
 await click('[data-exam-tool=notes]');
 assert.equal(await l('.et-card textarea').inputValue(),'Check the support.');
 await page.keyboard.press('Escape');
 await l(mark).first().click();await click('.bb-remove-command');
 assert.equal(await l('.et-ink,.bb-selection-tools,.et-palette').count(),0);
 assert.equal(await l('[data-option][aria-checked=true]').count(),0);
 assert.equal(await draft(),before);
 await page.goto(url+'mock');await click('[data-mx=start]');await click('[data-mx=closepop]');
 await select(l('.mx-work .pt-grid .pt-line').filter({hasText:/[A-Za-z]{10}|[A-Za-z ]{12}/}).first());
 await page.keyboard.press('Escape');
 assert.equal(await l('.bb-selection-tools,.et-palette').count(),0);
 assert.equal(await draft(),before);
 assert.deepEqual(errors,[]);
 await context.close();console.log(lang,width,'one toolbar, exam notes, reload, deletion and practice isolation passed');
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{await check(browser,'en',1440);await check(browser,'zh',390)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
