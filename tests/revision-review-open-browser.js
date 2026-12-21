const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const site=process.env.PRACTICE_OFFLINE?require('node:url').pathToFileURL(process.env.PRACTICE_OFFLINE).href:(process.env.PRACTICE_URL||'http://127.0.0.1:8723/');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{for(const [lang,width] of [['en',1440],['zh',390]]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(site+'?lang='+lang+'#revision');
  await page.locator('.rev-paper').waitFor();
  for(const chapter of 'P123456789'){
   await page.evaluate(c=>{location.hash='#revision/'+c+'/Review'},chapter);
   await page.waitForFunction(c=>document.querySelector('#revisionChapter')?.value===c&&document.querySelector('.rev-counts'),chapter);
   const cards=page.locator('.rev-task');
   assert.equal(await cards.count(),chapter==='P'||chapter==='1'?10:chapter==='9'?3:6);
   assert.equal(await page.locator('.rev-task-body:not([hidden])').count(),await cards.count());
   assert(await cards.locator('.rev-task-head').evaluateAll(a=>a.every(e=>e.getAttribute('aria-expanded')==='true')));
   await cards.nth(0).locator('.rev-task-head').click();
   assert(await cards.nth(0).locator('.rev-task-body').isHidden());
   assert(await cards.nth(1).locator('.rev-task-body').isVisible());
   await cards.nth(0).locator('.rev-task-head').click();
   assert(await cards.nth(0).locator('.rev-task-body').isVisible());
   const quiz=cards.locator('.mcq').first();
   if(await quiz.count()){
    await quiz.locator('input').first().check();await quiz.locator('.check').click();
    assert(await quiz.locator('.reason').isVisible());
   }
  }
  assert.deepEqual(errors,[]);await page.close();console.log(lang,'all ten chapter reviews open independently and retain answer checks');
 }}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
