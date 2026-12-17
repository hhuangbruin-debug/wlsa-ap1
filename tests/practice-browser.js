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
 try{
  await page.goto(url+'?lang='+lang+'#practice/item/WK-12');
  await choice.waitFor();
  await page.evaluate(()=>document.fonts.ready);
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
  await shot('equations');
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
  assert.equal(await by('[data-act=submit]').isEnabled(),true);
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
  assert.match(await by('.pt-navigator').innerText(),/Question 2 of/);
  assert.deepEqual(errors,[]);
  console.log(width,lang,'reference layout, hover, grading and response checks passed');
 }catch(error){
  console.error('JavaScript errors',errors);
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
