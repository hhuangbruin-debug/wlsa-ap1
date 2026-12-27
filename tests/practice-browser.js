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
// Measure painted ink at 2x. MathML bounds alone do not report a collision
// between the overbar and the top of the numeral.
async function checkRadicals(browser,width,height,lang,url){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:2});
 page.setDefaultTimeout(8000);
 try{
  await page.goto(url+'?lang='+lang+'#practice/item/WG-23');
  await page.locator('[data-option=D] .sqrt').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  for(const option of ['B','D']){
   const root=page.locator('[data-option='+option+'] .sqrt');
   assert.equal(await root.locator('svg path').count(),1,'Radical needs a single continuous SVG');
   assert.equal(await page.locator('[data-option='+option+'] msqrt').textContent(),'2');
   assert.equal(await root.locator(".svg-align .mord").last().textContent(),'2');
   const png=await root.screenshot();
   const gap=await page.evaluate(async data=>{
    const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();
    const canvas=document.createElement('canvas');
    const w=canvas.width=img.width,h=canvas.height=img.height;
    const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
    const pixels=ctx.getImageData(0,0,w,h).data;
    // Scan the rightmost 30% to exclude the rising stroke of the radical.
    let bar=-1;
    for(let y=0;y<h;y++){
     let ink=0;
     for(let x=Math.ceil(w*.70);x<w;x++)if(pixels[(y*w+x)*4]<160)ink++;
     if(y<h/3&&ink>=w*.16)bar=y;
     else if(ink&&bar>=0)return y-bar-1
    }
    return -1
   },png.toString('base64'));
   assert(gap>=2,'WG-23 '+option+' needs clear space above the 2, got '+gap+' pixels at 2x')
  }
 }finally{await page.close()}
}

async function check(browser,width,height,lang,url){
 await checkRadicals(browser,width,height,lang,url);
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
 async function checkSpeedGraph(){
  const graph=by('.pt-figure img[alt^="Speed versus time for cars X and Y"]');
  await graph.evaluate(img=>img.decode());
  const png=await graph.screenshot({animations:'disabled'});
  // Inspect the actual rendered label, including the space before the axis at x=38.
  const bounds=await page.evaluate(async data=>{
   const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();
   const canvas=document.createElement('canvas');
   canvas.width=394;canvas.height=300;
   const ctx=canvas.getContext('2d');
   ctx.drawImage(img,0,0,394,300);
   const pixels=ctx.getImageData(0,145,35,28).data;
   let left=35,right=-1,subscript=false;
   for(let i=0;i<pixels.length;i+=4){
    if(pixels[i]>=160)continue;
    const x=i/4%35,y=145+Math.floor(i/4/35);
    left=Math.min(left,x);right=Math.max(right,x);
    if(x>=22&&y>=163)subscript=true
   }
   return {left,right,subscript}
  },png.toString('base64'));
  assert(bounds.left>=8&&bounds.left<=14&&bounds.right<=31&&bounds.subscript,
   'Expected a visible v₀ with space on both sides, got '+JSON.stringify(bounds));
  if(captures)fs.writeFileSync(path.join(captures,width+'-speed-graph.png'),png)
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
  assert.equal(await by('.pt-section-info h1').evaluate(n=>getComputedStyle(n).fontSize),width<=650?'12px':'15px');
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
  await checkSpeedGraph();
  await notes();await utilities();
  assert.equal(await by('.pt-eliminate').getAttribute('aria-pressed'),'true');
  assert.equal(await by('[data-strike]').count(),await by('[data-option]').count());
  await by('[data-strike=A]').click();
  assert.equal(await by('[data-strike=A]').getAttribute('aria-pressed'),'true');
  await by('[data-strike=A]').click();
  await by('.pt-eliminate').click();
  assert.equal(await by('[data-strike]').count(),0);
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
  // The submitted wrong answer is red, never the pre-submission blue.
  await by('.pt-navigator').click();
  await page.mouse.move(0,0);
  assert.equal(await by('.bb-nav-popover .bb-square.is-incorrect').evaluate(b=>getComputedStyle(b).backgroundColor),'rgb(182, 37, 63)');
  // A new, correct attempt is blue until it has actually been graded.
  await page.goto(url+'?lang='+lang+'#practice/item/WK-12');
  await by('[data-option=B]').click();
  await by('.pt-strip .pt-star').click();
  await by('.pt-navigator').click();
  assert.equal(await by('.bb-nav-popover .bb-square.is-correct').count(),0);
  assert.equal(await by('.bb-nav-popover .bb-square.is-answered').count(),1);
  await page.keyboard.press('Escape');
  for(const act of ['forward','requestSubmit','submit'])await by('[data-act='+act+']').click();
  await by('[data-act=responses]').click();
  await by('.pt-response').waitFor();
  await by('.pt-navigator').click();
  await page.mouse.move(0,0);
  const correctTile=by('.bb-nav-popover .bb-square.is-correct');
  assert.equal(await correctTile.evaluate(b=>getComputedStyle(b).backgroundColor),'rgb(33, 99, 64)');
  assert.equal(await by('.bb-legend-result.is-correct').evaluate(b=>getComputedStyle(b).backgroundColor),'rgb(33, 99, 64)');
  assert.equal(await correctTile.locator('.bb-corner-flag').count(),1);
  assert.equal(await correctTile.getAttribute('aria-current'),'step');
  await page.goto(url+'?lang='+lang+'#practice/item/WFK-1');
  await by('#ptDraft').fill('A written response');
  await tool.click();
  if(width>960)await by('#ptDraft').press('End');
  await by('[data-act=closeRef]').click();
  assert.match(await by('#ptDraft').innerText(),/A written response/);
// Earned FRQ marks come from criterion boxes, independently of MCQ accuracy.
  await page.goto(url+'?lang='+lang+'#practice/item/WFP-5');
  await by('[data-question="WFP-5"] #ptDraft').fill('Momentum is conserved.');
  assert.equal(await by('.sg-guide').count(),0);
  for(const act of ['forward','requestSubmit','submit'])await by('[data-act='+act+']').click();
  assert.match(await by('[data-result-kind=MCQ]').innerText(),/No MCQs/);
  assert.match(await by('[data-result-kind=FRQ]').innerText(),/0 of 1 FRQs self-checked/);
  assert.match(await by('[data-result-kind=FRQ] .pt-result-total').innerText(),/—\s*\/ 8/);
  await shot('frq-results-pending');
  await by('.pt-results-actions [data-goto]').click();
  await by('.pt-self-check').waitFor();
  const responsePane=by('.pt-self-check [aria-label="Submitted response"]');
  const guidePane=by('.pt-self-check [aria-label="Scoring guide"]');
  assert.match(await responsePane.innerText(),/Momentum is conserved/);
  assert.equal(await by('.pt-self-check-question').getAttribute('open'),null);
  assert.equal(await responsePane.evaluate(el=>el.scrollTop),0);
  assert.equal(await guidePane.evaluate(el=>el.scrollTop),0);
  const responseBox=await responsePane.boundingBox(),guideBox=await guidePane.boundingBox();
  if(width>720){
   assert(responseBox.x+responseBox.width<=guideBox.x);
   assert(Math.abs(responseBox.y-guideBox.y)<2);
  }else{
   assert(responseBox.y+responseBox.height<=guideBox.y+2);
   assert(guideBox.y<height-100,'Both panes must be on screen');
  }
  const guide=by('#ptSolution .sg-guide'),first=guide.locator('[data-guide-part=a]');
  const actions=by('.pt-response-actions .btn');
  const checkActions=async()=>{
   const boxes=await actions.evaluateAll(buttons=>buttons.map(b=>b.getBoundingClientRect().toJSON()));
   assert.equal(boxes.length,2);
   boxes.forEach((box,i)=>{
    assert(box.height>=44);
    if(i)assert(box.top-boxes[i-1].bottom>=16,'Review buttons must be separated');
   })
  };
  await checkActions();
  assert.match(await guide.locator('output').first().innerText(),/0 \/ 8 points · Not self-checked/);
  assert.equal(await guide.locator('[data-guide-part]').count(),4);
  assert.equal(await guide.locator('table tbody tr').count(),2);
  const highlighted=first.locator('.sg-highlight');
  assert.equal(await guide.locator(':checked').count(),0);
  assert.deepEqual(await guide.locator('.sg-highlight').allTextContents(),['3','2','2','1']);
  assert.equal(await first.locator('.sg-description strong').innerText(),'all');
  assert.equal(await guide.locator('[data-guide-part=b] .sg-description strong').innerText(),'both');
  assert.equal(await first.locator('.sg-condition').count(),2);
  await page.evaluate(()=>{window.print=()=>{}});
  await guide.locator('[data-act=printGuide]').click();
  assert.equal(await by('.pt-print.sg-only').count(),1);
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await guide.locator('[data-act=printWithQuestion]').click();
  assert.equal(await by('.pt-print:not(.sg-only) .sg-question .pt-paper').count(),1);
  assert(await highlighted.evaluate(el=>{
   const css=getComputedStyle(el),check=getComputedStyle(el,'::before');
   const ratio=el.clientWidth/el.previousElementSibling.clientWidth;
   return css.backgroundColor==='rgb(227, 255, 222)'&&css.borderColor==='rgb(58, 145, 63)'&&
    check.content!=='none'&&parseFloat(check.bottom)>el.clientHeight&&
    Math.abs(parseFloat(check.left)-el.clientWidth/2)<1&&ratio>1.28&&ratio<1.35
  }));
  await first.locator('[data-view-score="3"]').click();
  assert.equal(await first.locator(':checked').count(),0,'A score preview cannot award credit');
  assert.match(await by('.pt-frq-score').innerText(),/0\s*\/ 8 points/);
  await first.locator('[data-criterion="0"]').check();
  await first.locator('[data-criterion="2"]').check();
  assert.match(await responsePane.innerText(),/Momentum is conserved/);
  assert.equal(await by('.pt-self-check').count(),1);
  assert.equal(await highlighted.innerText(),'2');
  assert.equal(await first.locator('.sg-description strong').innerText(),'two');
  assert.match(await by('.pt-frq-score').innerText(),/2\s*\/ 8 points/);
  await by('.pt-response-actions [data-act=finishRubric]').click();
  assert.match(await by('.pt-frq-score').innerText(),/Self-checked/);
  await by('[data-act=record]').first().click();
  assert.match(await by('[data-result-kind=FRQ] .pt-result-total').innerText(),/2\s*\/ 8/);
  assert.match(await by('[data-result-kind=FRQ]').innerText(),/1 of 1 FRQs self-checked/);
  await page.reload();
  await by('[data-act=responses]').first().click();
  assert.equal(await by('.pt-self-check').count(),1);
  assert.equal(await first.locator(':checked').count(),2);
  assert.equal(await first.locator('[data-criterion="1"]').isChecked(),false);
  assert.equal(await guide.locator('[data-guide-part=d] .sg-highlight').innerText(),'0');
  assert.deepEqual(await by('.pt-print .sg-highlight').allTextContents(),['3','2','2','1']);
  for(const selector of ['[data-guide-part=b] [data-criterion="0"]','[data-guide-part=b] [data-criterion="1"]',
   '[data-guide-part=c] [data-criterion="0"]','[data-guide-part=d] [data-criterion="0"]'])await guide.locator(selector).check();
  assert.match(await by('.pt-frq-score').innerText(),/6\s*\/ 8 points/);
  await guide.locator('[data-part=d]').click();
  assert(await guide.locator('[data-guide-part=d] h3').evaluate(el=>document.activeElement===el));
  await shot('frq-guide');
  await by('.sg-original summary').click();
  await by('.sg-original img').evaluate(img=>img.decode());
  await checkActions();
  await by('[data-act=record]').first().click();
  assert.match(await by('[data-result-kind=FRQ] .pt-result-total').innerText(),/6\s*\/ 8/);
  assert.match(await by('.pt-result-question').innerText(),/Self-checked/);
  await shot('frq-results-scored');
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
  // Each graph choice is a single answer target. Zoom stays on the stimulus.
  for(const id of ['GR-01','GR-06','GR-07']){
   await page.goto(url+'?lang='+lang+'#practice/item/'+id);
   const graph=by('[data-option=C] img');
   await graph.waitFor();
   assert.equal(await by('[data-option] img').count(),4);
   assert.equal(await by('.pt-choice [data-enlarge],.pt-choice .pt-figure-tools').count(),0);
   assert.equal(await by('.pt-choice button').count(),8);
   assert.equal(await by('.pt-work [data-act=zoom]').count(),1);
   const fits=await by('.pt-work [data-option] img').evaluateAll(async imgs=>{
    await Promise.all(imgs.map(i=>i.decode()));
    return imgs.every(i=>i.naturalWidth>0&&i.width>100&&i.closest('button').scrollWidth<=i.closest('button').clientWidth+1)
   });
   assert(fits,id+' graph choices should fit');
   await graph.click();
   assert.equal(await by('[data-option=C]').getAttribute('aria-checked'),'true');
   assert.equal(await by('dialog[open],#ptSolution').count(),0);
   await by('[data-strike=C]').click();
   assert.equal(await by('[data-option=C]').getAttribute('aria-checked'),'false');
   await by('[data-strike=C]').click();
   await shot(id+'-choices')
  }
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
  await check(browser,1470,790,'en',site);
  await check(browser,390,844,'zh',site);
  if(offline)await check(browser,1280,800,'zh',pathToFileURL(offline).href)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
