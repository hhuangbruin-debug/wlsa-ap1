// Run against the built guide in an isolated Chrome profile. No account required.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const captures=process.env.PRACTICE_CAPTURES;
const offline=process.env.PRACTICE_OFFLINE;
const site=process.env.PRACTICE_URL||'http://127.0.0.1:8701/';
const styles=button=>button.evaluate(async node=>{
  await Promise.all(node.getAnimations().map(a=>a.finished));
  const css=getComputedStyle(node);
  return [css.backgroundColor,css.borderColor,css.boxShadow,css.outline,css.color,css.transform]
});
// Static APStudy render for five anonymous questions. The fourth is answered and the second is flagged.
const referenceUI={
 "nav": "<section class=\"bb-nav-popover\" role=\"dialog\" aria-label=\"Question navigation\"><div class=\"bb-nav-heading\"><strong>Section I Questions</strong><button type=\"button\" aria-label=\"Close question navigation\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg></button></div><div class=\"bb-legend\"><span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>Current</span><span><i class=\"bb-legend-unanswered\" aria-hidden=\"true\"></i>Unanswered</span><span><i class=\"bb-legend-flag\" aria-hidden=\"true\"></i>For Review</span></div><div class=\"bb-question-grid\"><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 1, unanswered\"><span class=\"bb-square-number\">1</span></button><button type=\"button\" class=\"bb-square is-marked is-unanswered\" aria-label=\"Question 2, unanswered, marked for review\"><span class=\"bb-square-number\">2</span><span class=\"bb-corner-flag\" aria-hidden=\"true\"></span></button><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 3, unanswered\"><span class=\"bb-square-number\">3</span></button><button type=\"button\" class=\"bb-square is-current is-answered\" aria-current=\"step\" aria-label=\"Question 4, answered\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-map-pin bb-current-pin\" aria-hidden=\"true\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg><span class=\"bb-square-number\">4</span></button><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 5, unanswered\"><span class=\"bb-square-number\">5</span></button></div><button class=\"bb-go-review\" type=\"button\">Go to Review Page</button></section>",
 "toggle": "<button type=\"button\" class=\"navigator-toggle bb-nav-toggle\" aria-expanded=\"true\" aria-haspopup=\"dialog\" aria-label=\"Question 4 of 5\"><svg class=\"bb-nav-toggle-arrow is-open\" viewBox=\"5 5 14 14\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M11.29 8.70998L6.7 13.3C6.31 13.69 6.31 14.32 6.7 14.71C7.09 15.1 7.72 15.1 8.11 14.71L12 10.83L15.88 14.71C16.27 15.1 16.9 15.1 17.29 14.71C17.68 14.32 17.68 13.69 17.29 13.3L12.7 8.70998C12.32 8.31998 11.68 8.31998 11.29 8.70998Z\"></path></svg><span class=\"bb-nav-toggle-label\"><span class=\"bb-nav-toggle-content\"><span>Question</span><span>4 of 5</span></span></span></button>",
 "review": "<main class=\"bb-section-review\" aria-labelledby=\"_R_0_\"><header class=\"bb-review-intro\"><h1 id=\"_R_0_\" tabindex=\"-1\">Check Your Work</h1><p>Select a question number to review your work.</p></header><section class=\"bb-review-card\" aria-labelledby=\"_R_0_-questions\"><div class=\"bb-review-card-header\"><h2 id=\"_R_0_-questions\">Section I Questions</h2><div class=\"bb-legend\"><span><i class=\"bb-legend-unanswered\" aria-hidden=\"true\"></i>Unanswered</span><span><i class=\"bb-legend-flag\" aria-hidden=\"true\"></i>For Review</span></div></div><div class=\"bb-review-grid\"><div class=\"bb-question-grid\"><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 1, unanswered\"><span class=\"bb-square-number\">1</span></button><button type=\"button\" class=\"bb-square is-marked is-unanswered\" aria-label=\"Question 2, unanswered, marked for review\"><span class=\"bb-square-number\">2</span><span class=\"bb-corner-flag\" aria-hidden=\"true\"></span></button><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 3, unanswered\"><span class=\"bb-square-number\">3</span></button><button type=\"button\" class=\"bb-square is-answered\" aria-label=\"Question 4, answered\"><span class=\"bb-square-number\">4</span></button><button type=\"button\" class=\"bb-square is-unanswered\" aria-label=\"Question 5, unanswered\"><span class=\"bb-square-number\">5</span></button></div></div></section></main>"
};
async function captureSpacing(browser,width,height){
 const spec=JSON.parse(require('node:zlib').gunzipSync(Buffer.from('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','base64')));
 const original=await browser.newPage({viewport:{width,height}}),live=await browser.newPage({viewport:{width,height}});
 try{
  await original.goto(site);await original.setContent('<!doctype html><html><head><base href="'+site+'"><style>'+spec.css+'</style></head><body>'+spec.html+'</body></html>');
  await live.goto(site+'?lang=en#practice/topic/t4');
  await live.locator('.pt-navigator').click({timeout:4500});await live.locator('.bb-go-review').click();
  const logShot=(label,buffer)=>{for(const part of buffer.toString('base64').match(/.{1,3600}/g))console.log('ReviewImage@'+width+'-'+label+' '+part)};
  for(const [key,p] of [['APStudy',original],['WLSA',live]]){
   await p.mouse.move(0,0);
   await p.evaluate(async()=>{await document.fonts.ready});
   const geom=await p.evaluate(()=>{
    const one=s=>{const e=document.querySelector(s);if(!e)return null;
     const {x,y,width,height}=e.getBoundingClientRect(),style=getComputedStyle(e);
     return [x,y,width,height,style.fontSize,style.lineHeight]};
    return ['.bb-section-review','.bb-review-intro h1','.bb-review-intro p','.bb-review-card','.bb-review-card-header','.bb-square','.pt-check-footer,.review-footer','.footer-actions,.pt-actions','.footer-actions .primary,[data-act=requestSubmit]','.footer-actions .outline,[data-act=back]','.mechanics-section-heading strong,.pt-section-info h1'].map(one)
   });
   console.log('ReviewMeasured',width,key,JSON.stringify(geom));
   logShot(key,await p.locator('.bb-section-review').screenshot({animations:'disabled'}))
  }
 }finally{await original.close();await live.close()}
}
async function check(browser,width,height,lang,url){
 const page=await browser.newPage({viewport:{width,height}});
 page.setDefaultTimeout(8000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const by=selector=>page.locator(selector);
 const shot=async name=>{
  if(!captures)return;
  await page.mouse.move(0,0);
  await page.screenshot({path:path.join(captures,width+'-'+name+'.png'),animations:'disabled'})
 };
 const tool=by('[data-tool=reference]'),sheet=by('.pt-reference'),choice=by('[data-option=D]');
 const box=selector=>by(selector).boundingBox();
 const scroll=by('.pt-ref-scroll');

 // Compare anonymous APStudy component markup against the rendered controls.
 // Keep the browser, fonts, theme and content identical in each pair.
 async function compare(component,selector,markup){
  const target=by(selector);
  const take=()=>target.screenshot({animations:'disabled'});
  const candidate=await take();
  const original=await target.elementHandle();
  await original.evaluate((node,html)=>{
   const tmp=document.createElement('template');tmp.innerHTML=html;
   node.replaceWith(tmp.content.firstElementChild)
  },markup);
  const reference=await take();
  await target.evaluate((node,old)=>node.replaceWith(old),original);
  const diff=await page.evaluate(async pair=>{
   const images=await Promise.all(pair.map(async data=>{
    const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();return img
   }));
   const canvas=document.createElement('canvas');
   const w=canvas.width=Math.max(...images.map(i=>i.width)),h=canvas.height=Math.max(...images.map(i=>i.height));
   const ctx=canvas.getContext('2d');
   const pixels=images.map(img=>{ctx.clearRect(0,0,w,h);ctx.drawImage(img,0,0);return ctx.getImageData(0,0,w,h).data});
   let count=0;
   for(let i=0;i<w*h*4;i+=4)if([0,1,2,3].some(j=>pixels[0][i+j]!==pixels[1][i+j]))count++;
   return {width:w,height:h,changed:count}
  },[reference,candidate].map(b=>b.toString('base64')));
  console.log(width,component,JSON.stringify(diff));
  if(captures){
   fs.writeFileSync(path.join(captures,width+'-'+component+'-apstudy.png'),reference);
   fs.writeFileSync(path.join(captures,width+'-'+component+'-wlsa.png'),candidate)
  }
  // Only the curved corners of the trigger can differ at half-pixel positions.
  assert(diff.changed <= (component==='toggle'?24:0),component+' differs from the reference by '+diff.changed+' pixels')
 }
 async function selectText(){
  const line=by('.pt-grid .pt-reading .pt-line').filter({hasText:/[A-Za-z]{3}/}).first();
  await line.scrollIntoViewIfNeeded();
  await line.evaluate(el=>{
   const it=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   let text;while((text=it.nextNode())&&(text.parentElement.closest('math')||!text.data.trim())){}
   if(!text)throw Error('No selectable words');
   const r=document.createRange();r.setStart(text,0);r.setEnd(text,Math.min(text.length,20));
   const s=window.getSelection();s.removeAllRanges();s.addRange(r)
  });
  await by('.bb-selection-row').waitFor()
 }
 async function notes(){
  await selectText();
  const toolbar=await box('.bb-selection-tools');
  assert(toolbar.x>=0&&toolbar.x+toolbar.width<=width);
  await shot('selection');
  await page.keyboard.press('Control+h');
  assert.equal(await by('[data-highlight=yellow]').evaluate(n=>n===document.activeElement),true);
  await by('[data-highlight=blue]').click();
  await by('.bb-underline-command').click();
  await shot('underline');
  await by('[data-line=dashed]').click();
  await by('.bb-note-command').click();
  const note=by('.ap-annotation-note-input').first();
  await note.fill('Check the axis.');
  await shot('note');
  await by('.ap-annotation-toggle').click();
  await page.reload();
  await by('mark[data-color=blue][data-underline=dashed]').first().waitFor();
  await by('[data-tool=notes]').click();
  assert.equal(await note.inputValue(),'Check the axis.');
  await by('[data-delete]').click();
  await by('[data-no]').click();
  await note.fill('Keep this highlight.');
  await by('[data-delete]').click();await by('[data-yes]').click();
  assert.equal(await by('mark[data-has-note]').count(),0);
  const mark=by('.pt-grid mark[data-ink]').first();await mark.click();
  await by('.bb-remove-command').click();
  assert.equal(await by('mark[data-ink]').count(),0)
 }
 async function utilities(){
  await by('[data-tool=directions]').click();
  await shot('directions');await by('.csa-directions-actions button').click();
  const more=by('[data-tool=more]');
  await more.click();
  assert.equal(await by('.bb-more-menu button').count(),6);
  await shot('more');await page.keyboard.press('End');
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.utility),'exit');
  await page.keyboard.press('Escape');
  for(const action of ['reader','shortcuts','accessibility','pause','exit','help']){
   await more.click();await by('[data-utility='+action+']').click();
   if(action==='reader'){
    const y=(await box('.bb-csa-line-reader')).y;
    await page.keyboard.press('ArrowUp');
    assert.equal((await box('.bb-csa-line-reader')).y,y-12);
    await shot('reader');await page.keyboard.press('Escape')
   }else{
    await by('dialog.bb-csa-utility-dialog').waitFor();
    await shot(action);await by('dialog [data-do=close]').click()
   }
  }
  // Exercise the local fallback without contacting a third party in CI.
  await page.context().setOffline(true);
  await by('[data-tool=calc]').click();
  await by('[data-tab=scientific]').click();
  await by('.pt-calc input').fill('2^3');
  await by('.pt-calc input').press('Enter');
  assert.equal(await by('.pt-calc input').inputValue(),'8');
  await by('[data-tab=graph]').click();await by('.pt-graph input').fill('x^2');
  const before=await box('.calculator-panel');
  await by('.calculator-move').press('ArrowDown');
  assert((await box('.calculator-panel')).y>=before.y);
  await shot('calculator');await by('[data-close-calc]').click();
  await page.context().setOffline(false)
 }

 async function reviewSpacing(){
  await page.evaluate(()=>document.fonts.ready);
  const review=await box('.bb-section-review'), heading=await box('.bb-review-intro h1');
  const intro=await box('.bb-review-intro p'), card=await box('.bb-review-card');
  const footer=await box('.pt-check-footer'), header=await box('.pt-top');
  const small=width<=600;
  const gap=(a,b)=>b.y-a.y-a.height;
  assert.equal(gap(header,review),0);
  assert.equal(heading.y-review.y,small?24:36);
  assert.equal(heading.height,40);
  assert.equal(gap(heading,intro),small?16:28);
  assert.equal(gap(intro,card),24);
  assert.equal(card.width,Math.min(766,width-(small?28:48)));
  assert.equal(card.x+card.width/2,width/2);
  assert.equal(gap(review,footer),0);
  assert.equal(footer.height,64);
  assert.equal(footer.y+footer.height,height);
  assert.equal(await by('.bb-review-message').isVisible(),false);
  assert.equal(await by('.bb-review-message').innerText(),'');
  const tiles=await by('.bb-review-card .bb-square').evaluateAll(ns=>ns.map(n=>{
    const {x,y,width,height}=n.getBoundingClientRect();return {x,y,width,height}
  }));
  assert(tiles.every(t=>t.width===40&&t.height===40));
  if(tiles.length>1&&tiles[0].y===tiles[1].y)assert.equal(tiles[1].x-tiles[0].x,50);
  console.log(width,'review spacing',tiles.length,'tiles',heading.y-review.y,gap(heading,intro),gap(intro,card),footer.height)
 }
 async function incompleteSubmission(){
  await by('[data-act=requestSubmit]').click();
  assert.equal(await by('.bb-review-message [role=alert]').innerText(),'Answer all questions before submitting.');
  assert.equal(await by('dialog[open],.pt-response,#ptSolution').count(),0);
  await by('[data-act=requestSubmit]').click();
  assert.equal(await by('.bb-review-message [role=alert]').count(),1)
 }
 async function threeQuestions(){
  // Topic 1.4 has three MCQs. Reproduce the short, entirely unanswered review.
  page.once('dialog',dialog=>dialog.accept());
  await page.goto(url+'?lang='+lang+'#practice/topic/t4');
  await by('.pt-navigator').click();
  await by('.bb-go-review').click();
  await by('.bb-review-card').waitFor();
  assert.equal(await by('.bb-review-grid .is-unanswered').count(),3);
  await reviewSpacing();
  await shot('review-three');
  await incompleteSubmission();
  await by('[data-act=back]').click();
  await by('.pt-navigator').click();await by('.bb-go-review').click();
  assert.equal(await by('.bb-review-message [role=alert]').count(),0)
 }
 async function checkNavigator(){
  await by('[data-act=closeRef]').click();
  const nav=by('.pt-navigator'),popover=by('.bb-nav-popover');
  await by('.pt-strip .pt-star').click();
  await nav.click();await by('.bb-corner-flag').waitFor();
  assert.equal(await by('.bb-nav-popover .bb-square').count(),5);
  await page.keyboard.press('Escape');assert.equal(await popover.count(),0);
  assert.equal(await nav.evaluate(n=>n===document.activeElement),true);
  await nav.click();await by('.pt-section-info h1').click();
  assert.equal(await popover.count(),0);
  await nav.click();await by('.bb-square[data-goto="3"]').click();
  await by('[data-option=A]').click();
  if(await by('[data-option=B][role=checkbox]').count())await by('[data-option=B]').click();
  await nav.click();await page.mouse.move(0,0);
  const rect=await box('.bb-nav-popover'),footer=await box('.pt-bottom');
  assert(rect.x>0&&rect.x+rect.width<=width&&rect.y>=0&&rect.y+rect.height< footer.y+5);
  assert.equal(rect.width,Math.min(495,width-24));
  assert.equal(await by('dialog[open]').count(),0);
  assert.equal(await by('.bb-nav-popover [aria-current=step]').getAttribute('data-goto'),'3');
  assert.equal(await by('.bb-nav-popover .bb-square.is-answered').count(),1);
  assert.equal(await by('.bb-nav-popover .bb-corner-flag').count(),1);
  await shot('navigator');
  if(!await by('.bb-nav-sections').count()){
   await compare('navigator','.bb-nav-popover',referenceUI.nav);
   await compare('toggle','.bb-nav-toggle',referenceUI.toggle.replace('navigator-toggle','pt-navigator'))
  }
  await by('.bb-go-review').click();await shot('review');
  await reviewSpacing();
  assert.equal(await by('.bb-review-grid .bb-current-pin').count(),0);
  assert.equal(await by('.bb-review-grid .is-answered').evaluate(b=>getComputedStyle(b).backgroundColor),'rgb(51, 75, 200)');
  if(!await by('.bb-review-group').count())await compare('review','.bb-section-review',referenceUI.review.replace('<main ','<section ').replace('</main>','</section>'));
  await incompleteSubmission();
  await by('.bb-square[data-goto="1"]').click();
  await nav.click();await by('[aria-label="Close question navigation"]').click();
  assert.equal(await popover.count(),0)
 }
 try{
  await page.goto(url+'?lang='+lang+'#practice/item/WK-12');
  await choice.waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await notes();await utilities();
  await by('.pt-eliminate').click();
  await page.mouse.move(0,0);
  const normal=await styles(choice);
  await choice.hover();
  assert.deepEqual(await styles(choice),normal,'Hover changed the choice');
  await choice.click();
  assert.equal(await choice.getAttribute('aria-checked'),'true');
  assert.notDeepEqual(await styles(choice),normal,'Chosen answer needs a visible state');
  assert.equal(await by('#ptSolution').count(),0);
  await shot('answer');
  await tool.click();
  await sheet.waitFor();
  assert.equal(await by('.pt-reference summary').count(),8);
  const dock=await sheet.boundingBox(),top=await box('.pt-top'),bottom=await box('.pt-bottom');
  assert(Math.abs(dock.x+dock.width-width)<1);
  assert(Math.abs(dock.y-(top.y+top.height))<1);
  assert(Math.abs(dock.y+dock.height-bottom.y)<1);
  assert.equal((await box('.pt-ref-head')).height,44);
  assert(Math.abs(dock.width-(width>960?width*.33:width))<1);
  assert.doesNotMatch(await sheet.innerText(),/\p{Script=Han}/u);
  await shot('reference');
  await by('[data-act=expandAll]').click();
  assert.equal(await by('.pt-reference details[open]').count(),8);
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await scroll.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  assert.equal(await by('.pt-reference merror').count(),0);
  const vectors=await by('.pt-reference mover').evaluateAll(nodes=>nodes.map(node=>{
   const [base,arrow]=[node.firstElementChild,node.querySelector("mo.pt-vector")].map(e=>e.getBoundingClientRect());
   return [Math.abs(base.x+base.width/2-arrow.x-arrow.width/2),arrow.width,base.y+base.height/2-arrow.y-arrow.height/2]
  }));
  console.log(width,'vectors',vectors.length,'max offset',Math.max(...vectors.map(r=>r[0])));
  const sample=by('.pt-ref-eq').filter({has:by('mover')}).first();
  await sample.scrollIntoViewIfNeeded();
  await shot('equations');
  assert.equal(vectors.length,22);
  assert(vectors.every(([d,w,h])=>d<=0.1&&w>0&&h>0));
  if(width>960){
   await choice.click();
   await by('[data-act=expandRef]').click();
   assert.equal((await sheet.boundingBox()).width,width);
   assert.equal(await by('.pt-grid').isVisible(),false);
   await shot('full-width');
   await by('[data-act=expandRef]').click()
  }
  await by('[data-act=collapseAll]').click();
  assert.equal(await by('.pt-reference details[open]').count(),0);
  await by('.pt-reference summary').filter({hasText:'Geometry'}).click();
  await by('.pt-ref-shapes').evaluate(e=>{
   const scroller=e.closest('.pt-ref-scroll');
   scroller.scrollTop+=e.getBoundingClientRect().top-scroller.getBoundingClientRect().top-144;
  });
  await shot('geometry');
  const y=await scroll.evaluate(e=>e.scrollTop);
  assert(y>0);
  await by('[data-act=closeRef]').click();
  await tool.click();
  assert(Math.abs(await scroll.evaluate(e=>e.scrollTop)-y)<2);
  await page.keyboard.press('Escape');
  assert.equal(await sheet.count(),0);
  assert.equal(await choice.getAttribute('aria-checked'),'true');
  await by('[data-act=forward]').click();
  await reviewSpacing();
  assert.equal(await by('[data-act=requestSubmit]').isEnabled(),true);
  await by('[data-act=requestSubmit]').click();
  await shot('confirmation');await by('.csa-dialog-cancel').click();
  await by('[data-act=requestSubmit]').click();
  await by('[data-act=submit]').click();
  await by('[data-act=responses]').click();
  await by('.pt-response').waitFor();
  assert.match(await by('.pt-response').innerText(),/Correct answer/);
  await page.goto(url+'?lang='+lang+'#practice/item/WFK-1');
  await by('#ptDraft').fill('A written response');
  await tool.click();
  if(width>960)await by('#ptDraft').press('End');
  await by('[data-act=closeRef]').click();
  assert.match(await by('#ptDraft').innerText(),/A written response/);
  await page.goto(url+'?lang='+lang+'#practice/auto');
  await tool.click();
  await by('.pt-reference summary').first().click();
  await by('[data-act=forward]').click();
  await by('.pt-reference details[open]').waitFor();
  assert.match(await by('.pt-navigator').getAttribute('aria-label'),/Question 2 of/);
  await checkNavigator();

  // A mixed practice round must reach both sections, including on small screens.
  page.once('dialog',dialog=>dialog.accept());
  await page.goto(url+'?lang='+lang+'#practice/topic/t13');
  await by('.pt-navigator').click();
  const sections=by('.bb-nav-section');
  await sections.nth(1).waitFor();
  assert.deepEqual(await by('.bb-nav-section-title').allTextContents(),['Section I: Multiple Choice','Section II: Free Response']);
  const panel=await box('.bb-nav-popover');
  assert(panel.y>=0&&panel.y+panel.height<=height);
  await shot('mixed');
  await sections.nth(1).locator('.bb-square').first().click();
  await by('#ptDraft').waitFor();
  assert.equal(await by('#ptSolution,.pt-response').count(),0);
  await by('.pt-navigator').click();
  await by('.bb-go-review').click();
  assert.equal(await by('.bb-review-group').count(),2);
  await incompleteSubmission();
  assert.doesNotMatch(await by('.pt-work').innerText(),/\p{Script=Han}/u);
  await threeQuestions();
  assert.deepEqual(errors,[]);
  console.log(width,lang,'reference layout, hover, grading and response checks passed');
 }catch(error){
  console.error('JavaScript errors',errors);
  console.error('Failure state',await page.evaluate(()=>[location.hash,document.activeElement?.outerHTML.slice(0,100),document.querySelector('.pt-work')?.innerText.slice(0,320)]));
  await shot('failure');throw error
 }finally{await page.close()}
}
(async()=>{
 if(captures)fs.mkdirSync(captures,{recursive:true});
 const browser=await chromium.launch({channel:'chrome'});
 try{
  await captureSpacing(browser,1470,790);await captureSpacing(browser,390,844);
  await check(browser,1470,790,'en',site);
  await check(browser,390,844,'zh',site);
  if(offline)await check(browser,1280,800,'zh',pathToFileURL(offline).href)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
