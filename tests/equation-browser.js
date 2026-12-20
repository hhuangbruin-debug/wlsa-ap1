const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');

async function check(browser,base,lang){
 const context=await browser.newContext();
 const page=await context.newPage();
 page.setDefaultTimeout(10000);
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.goto(base+'?lang='+lang+'#practice/item/WFP-5');
  await page.locator('#ptDraft').fill('Momentum is conserved: ');
  await page.locator('[data-edit=equation]').click();
  const dialog=page.locator('.pt-equation-dialog');
  await dialog.locator('textarea').fill('\\frac{');
  assert.equal(await dialog.locator('[data-insert]').isDisabled(),true);
  await dialog.locator('textarea').fill('p=mv');
  assert.equal(await dialog.locator('[data-insert]').isEnabled(),true);
  assert.equal(await dialog.locator('.katex-mathml annotation').textContent(),'p=mv');
  await dialog.locator('[data-insert]').click();
  const equation=page.locator('#ptDraft .pt-equation');
  assert.equal(await equation.getAttribute('data-latex'),'p=mv');
  assert.equal(await equation.locator('annotation').textContent(),'p=mv');
  await page.reload();
  await equation.waitFor();
  assert.equal(await equation.getAttribute('data-latex'),'p=mv');
  await equation.dblclick();
  await dialog.locator('textarea').fill('p=\\frac{mv^2}{v}');
  assert.equal(await dialog.locator('[data-insert]').isEnabled(),true);
  await dialog.locator('[data-insert]').click();
  assert.equal(await equation.getAttribute('data-latex'),'p=\\frac{mv^2}{v}');
  const saved=await page.evaluate(()=>localStorage.getItem('wlsa-ap1-practice-v1-single-WFP-5'));
  assert.match(saved,/"math","p=\\\\frac\{mv\^2\}\{v\}"/);
  await page.locator('[data-act=forward]').click();
  await page.locator('[data-act=requestSubmit]').click();
  await page.locator('[data-act=submit]').click();
  await page.locator('.pt-results-actions [data-goto]').click();
  const submitted=page.locator('.pt-past-draft .pt-equation');
  await submitted.waitFor();
  assert.equal(await submitted.getAttribute('data-latex'),'p=\\frac{mv^2}{v}');
  await page.locator('[data-ai-grade]').click();
  await page.locator('#ai-answer').waitFor();
  assert.match(await page.locator('#ai-answer').inputValue(),/\$p=\\frac\{mv\^2\}\{v\}\$/);
  assert.deepEqual(errors,[]);
  console.log(lang,base.startsWith('file:')?'offline':'online','equation insert, reload, edit, submission and AI handoff passed');
 }finally{await context.close()}
}

(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  for(const lang of ['en','zh'])await check(browser,process.env.PRACTICE_URL||'http://127.0.0.1:8701/',lang);
  if(process.env.PRACTICE_OFFLINE)await check(browser,pathToFileURL(process.env.PRACTICE_OFFLINE).href,'en');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
