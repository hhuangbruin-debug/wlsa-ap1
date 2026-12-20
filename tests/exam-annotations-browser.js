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
 const toolbar='.bb-selection-tools,.et-palette,#ai-selection';
 // Drag across a word like a student so pointer, selection and mouseup listeners all run.
 async function select(line){
  await line.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  const {x,y,width:wordWidth}=await line.evaluate(node=>{
   const iterator=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
   let text;
   while((text=iterator.nextNode())){
    if(text.parentElement.closest('math,.math-root'))continue;
    const word=/[A-Za-z]{4,}/.exec(text.data);
    if(!word)continue;
    const range=new Range();
    range.setStart(text,word.index);range.setEnd(text,word.index+word[0].length);
    const {left,top,width,height}=range.getBoundingClientRect();
    return {x:left,y:top+height/2,width};
   }
   throw Error('No selectable word in '+node.innerText.slice(0,90));
  });
  await page.mouse.move(x+1,y);await page.mouse.down();
  await page.mouse.move(x+wordWidth-1,y,{steps:6});await page.mouse.up();
  await l(toolbar).first().waitFor();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const bars=await l(toolbar).evaluateAll(nodes=>nodes.map(n=>n.className));
  assert.deepEqual(bars,['bb-selection-tools']);
  assert.equal(await l('.bb-selection-row [data-highlight]').count(),3);
  for(const name of ['underline','remove','note'])assert.equal(await l('.bb-'+name+'-command').count(),1);
  const bounds=await l('.bb-selection-tools').boundingBox();
  assert(bounds.x>=0&&bounds.x+bounds.width<=width);
 }
 const words=scope=>l(scope+' .pt-line').filter({hasText:/[A-Za-z]{5,}/}).first();
 async function dismiss(){
  await page.keyboard.press('Escape');
  assert.equal(await l(toolbar).count(),0);
 }
 async function practice(id,frq){
  await page.goto(url+'practice/item/'+id);
  await l('[data-question="'+id+'"]').waitFor();
  if(frq)await l('#ptDraft').fill('My response.');
  await select(words('.pt-controls [data-reading=stem]'));
  await click('[data-highlight=pink]');
  await click('.bb-note-command');
  await l('.ap-annotation-note-input').first().fill('Practice '+id);
  await click('.ap-annotation-toggle');
  await page.reload();
  await l('mark[data-ink][data-color=pink]').first().waitFor();
  await click('[data-tool=notes]');
  assert.equal(await l('.ap-annotation-note-input').first().inputValue(),'Practice '+id);
  await click('.ap-annotation-toggle');
  if(frq)assert.equal(await l('#ptDraft').innerText(),'My response.');
  else assert.equal(await l('[data-option][aria-checked=true]').count(),0);
 }
 await practice('WG-23',false);
 await practice('WFK-1',true);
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
 for(let i=21;i<=24;i++){
  await click('.pt-navigator');await click('[data-index="'+(i-1)+'"]');
  await l('[data-question=FINAL-'+i+'] #ptDraft').waitFor();
  if(i!==23){
   await select(words('.pt-doc [data-reading=context]'));await dismiss();
  }
  await select(words('.fe-prompts [data-reading=stem]'));
  await click('[data-highlight=yellow]');await click('.bb-note-command');
  const note=l('.et-card textarea');
  assert.equal(await note.inputValue(),'');
  await note.fill('Final '+i);await page.keyboard.press('Escape');
  assert.equal(await l('.fe-prompts mark.et-ink').first().getAttribute('title'),'Final '+i);
  assert.equal(await l('#ptDraft').innerText().then(s=>s.trim()),'');
 }
 await click('.pt-navigator');await click('[data-index="20"]');
 await l('[data-question=FINAL-21] .fe-prompts mark.et-ink[title="Final 21"]').waitFor();
 assert.equal(await draft(),before);
 await page.goto(url+'mock');await click('[data-mx=mode][data-value=frq]');
 await click('[data-mx=start]');await click('[data-mx=closepop]');
 for(let i=0;i<4;i++){
  if(i)await click('[data-mx=next]');
  await select(words('.mx-work .pt-prompt'));await dismiss();
 }
 await page.goto(url+'mock');await click('[data-mx=discard]');await click('[data-mx=confirm-discard]');
 await click('[data-mx=mode][data-value=mcq]');await click('[data-mx=start]');await click('[data-mx=closepop]');
 await select(l('.mx-work .pt-grid .pt-line').filter({hasText:/[A-Za-z]{10}|[A-Za-z ]{12}/}).first());
 await dismiss();
 assert.equal(await draft(),before);
 assert.deepEqual(errors,[]);
 await context.close();console.log(lang,width,'one toolbar in practice MCQ/FRQ, final MCQ and all four FRQs, regular mock MCQ and four FRQs, saved notes and draft isolation passed');
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{await check(browser,'en',1440);await check(browser,'zh',390)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
