const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');

async function check(browser,base,lang){
 const context=await browser.newContext({viewport:{width:lang==='zh'?390:1280,height:lang==='zh'?844:800}});
 const page=await context.newPage();
 page.setDefaultTimeout(10000);
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.goto(base+'?lang='+lang+'#practice/item/WFP-5');
  await page.locator('#ptDraft').fill('Momentum is conserved: ');
  assert.equal(await page.locator('[data-edit=equation] .pt-fx-icon').textContent(),'f(x)');
  await page.locator('[data-edit=equation]').click();
  const dialog=page.locator('.pt-equation-dialog');
  const field=dialog.locator('math-field');
  assert.equal(await dialog.locator('textarea').count(),0);
  assert.equal(await dialog.locator('[data-symbol="1"]').count(),0);
  assert.equal(await dialog.locator('[aria-label="Insert Because"]').textContent(),'∵');
  assert.equal(await dialog.locator('[aria-label="Insert Therefore"]').textContent(),'∴');
  await dialog.locator('[aria-label="Insert Because"]').click();
  await dialog.locator('[aria-label="Insert Therefore"]').click();
  assert.match(await field.evaluate(el=>el.value),/\\because\\therefore/);
  await field.evaluate(el=>el.setValue(''));
  const vectorKey=await dialog.locator('[aria-label="Insert Vector"]').evaluate(key=>({
   letterBottom:key.querySelector('.katex-accent .mathnormal').getBoundingClientRect().bottom,
   arrowBottom:key.querySelector('.katex-accent svg').getBoundingClientRect().bottom
  }));
  assert(vectorKey.arrowBottom<vectorKey.letterBottom-3,'Vector key must show the arrow above the letter');
  await dialog.locator('[aria-label="Insert Vector"]').click();
  await page.keyboard.type('v');
  assert.match(await field.evaluate(el=>el.value),/\\vec\{v\}/);
  await field.evaluate(el=>el.setValue(''));
  const bounds=await dialog.boundingBox();
  assert(bounds.x>=0&&bounds.y>=0&&bounds.x+bounds.width<= (lang==='zh'?390:1280)+1&&bounds.y+bounds.height<=(lang==='zh'?844:800)+1);
  if(lang==='zh'){
   await dialog.locator('[data-keyboard]').click();
   assert.equal(await page.evaluate(()=>mathVirtualKeyboard.visible),true);
   await dialog.locator('[data-keyboard]').click();
   assert.equal(await page.evaluate(()=>mathVirtualKeyboard.visible),false)
  }
  await dialog.locator('[data-structure]').first().click();
  assert.equal(await dialog.locator('[data-insert]').isDisabled(),true);
  await page.keyboard.type('1');
  await page.keyboard.press('Tab');
  await page.keyboard.type('2');
  await dialog.locator('[data-insert]').waitFor({state:'visible'});
  await page.waitForFunction(()=>!document.querySelector('.pt-equation-dialog [data-insert]').disabled);
  const first=await field.evaluate(el=>el.value);
  assert.match(first,/\\frac/);
  await dialog.locator('[data-insert]').click();
  const equation=page.locator('#ptDraft .pt-equation');
  assert.equal(await equation.getAttribute('data-latex'),first);
  assert.match(await equation.locator('annotation').textContent(),/\\frac/);
  await page.reload();
  await equation.waitFor();
  assert.equal(await equation.getAttribute('data-latex'),first);
  await equation.dblclick();
  await dialog.locator('[data-eq-tab=formulas]').click();
  assert.equal(await dialog.locator('[data-formula]').count(),65);
  assert.equal(await dialog.locator('.katex-error').count(),0);
  const fractionCard=await dialog.locator('[data-formula]').first().evaluate(card=>({
   cardHeight:card.getBoundingClientRect().height,
   formulaHeight:card.querySelector('.pt-formula-math').getBoundingClientRect().height
  }));
  assert(fractionCard.formulaHeight>=45,'Fraction preview needs full vertical space');
  assert(fractionCard.cardHeight>=fractionCard.formulaHeight+35,'Fraction preview must fit inside its card');
  await dialog.locator('[aria-label="Search formulas"]').fill('Newton');
  const vectorFormula=await dialog.locator('[data-formula]').first().evaluate(card=>({
   letterBottom:card.querySelector('.katex-accent .mathnormal').getBoundingClientRect().bottom,
   arrowBottom:card.querySelector('.katex-accent svg').getBoundingClientRect().bottom
  }));
  assert(vectorFormula.arrowBottom<vectorFormula.letterBottom-3,'Formula bank must show vector arrows above letters');
  await dialog.locator('[aria-label="Search formulas"]').fill('Translational kinetic energy');
  await dialog.locator('[data-formula]').click();
  assert.equal(await dialog.locator('[data-insert]').isEnabled(),true);
  const selected=await field.evaluate(el=>el.value);
  assert.match(selected,/K=.*mv\^2/);
  await dialog.locator('[data-insert]').click();
  assert.equal(await equation.getAttribute('data-latex'),selected);
  const saved=await page.evaluate(()=>localStorage.getItem('wlsa-ap1-practice-v1-single-WFP-5'));
  assert.match(saved,/"math","K=/);
  await page.locator('[data-act=forward]').click();
  await page.locator('[data-act=requestSubmit]').click();
  await page.locator('[data-act=submit]').click();
  await page.locator('.pt-results-actions [data-goto]').click();
  const submitted=page.locator('.pt-past-draft .pt-equation');
  await submitted.waitFor();
  assert.equal(await submitted.getAttribute('data-latex'),selected);
  await page.locator('[data-ai-grade]').click();
  await page.locator('#ai-answer').waitFor();
  assert((await page.locator('#ai-answer').inputValue()).includes('$'+selected+'$'));
  await page.goto(base+'?lang='+lang+'#practice/item/WFK-1');
  await page.locator('#ptDraft').fill('Steps: ');
  await page.locator('[data-edit=equation]').click();
  await field.focus();
  await page.keyboard.type('x=1');
  await page.keyboard.press('Enter');
  assert.match(await field.evaluate(el=>el.value),/\\displaylines\{x=1\\\\/);
  await dialog.locator('[data-eq-tab=formulas]').click();
  await dialog.locator('[aria-label="Search formulas"]').fill('Weight near Earth');
  await dialog.locator('[data-formula]').click();
  const twoLines=await field.evaluate(el=>el.value);
  assert.match(twoLines,/x=1/);
  assert.match(twoLines,/F_\{g\}=mg/);
  await dialog.locator('[data-new-line]').click();
  await page.waitForFunction(()=>document.activeElement?.tagName==='MATH-FIELD');
  await page.keyboard.type('z=3');
  const threeLines=await field.evaluate(el=>el.value);
  assert.match(threeLines,/z=3/);
  assert.equal((threeLines.match(/\\\\/g)||[]).length,2);
  const mobileBounds=await dialog.boundingBox();
  assert(mobileBounds.y>=0&&mobileBounds.y+mobileBounds.height<=(lang==='zh'?844:800)+1);
  await dialog.locator('[data-insert]').click();
  const work=page.locator('#ptDraft .pt-equation-multiline');
  const source=await work.getAttribute('data-latex');
  assert.match(source,/^\\begin\{array\}\{l\}/);
  assert.match(source,/x=1[\s\S]*F_\{g\}=mg[\s\S]*z=3/);
  assert.equal(await work.locator('.katex-error').count(),0);
  await page.reload();
  await work.waitFor();
  assert.equal(await work.getAttribute('data-latex'),source);
  await work.dblclick();
  assert.match(await field.evaluate(el=>el.value),/\\displaylines\{x=1[\s\S]*z=3\}/);
  await field.focus();
  await field.evaluate(el=>el.executeCommand('moveToMathfieldEnd'));
  await page.keyboard.press('Enter');
  await page.keyboard.type('q=4');
  await dialog.locator('[data-insert]').click();
  const edited=await work.getAttribute('data-latex');
  assert.match(edited,/z=3[\s\S]*q=4/);
  await page.locator('[data-act=forward]').click();
  await page.locator('[data-act=requestSubmit]').click();
  await page.locator('[data-act=submit]').click();
  await page.locator('.pt-results-actions [data-goto]').click();
  assert.equal(await page.locator('.pt-past-draft .pt-equation-multiline').getAttribute('data-latex'),edited);
  await page.locator('[data-ai-grade]').click();
  await page.locator('#ai-answer').waitFor();
  assert((await page.locator('#ai-answer').inputValue()).includes('$'+edited+'$'));
  assert.deepEqual(errors,[]);
  console.log(lang,base.startsWith('file:')?'offline':'online','visual equation builder, formula bank, reload, editing, submission and AI handoff passed');
 }finally{await context.close()}
}

(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const lang of ['en','zh'])await check(browser,process.env.PRACTICE_URL||'http://127.0.0.1:8701/',lang);
  if(process.env.PRACTICE_OFFLINE)await check(browser,pathToFileURL(process.env.PRACTICE_OFFLINE).href,'en');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
