// Exercise the project subpath and score handoff without creating real score records.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {enterName}=require('./final-profile');
const root='https://hhuangbruin-debug.github.io/wlsa-ap1/';
const service='https://wlsa-ap1-olive.vercel.app/api/final-score';
async function check(browser,lang,width){
 const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 page.setDefaultNavigationTimeout(90000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 if(!process.env.PAGES_LIVE){
  await page.route(root+'**',async route=>{
   const response=await route.fetch({url:'http://127.0.0.1:8817/'+route.request().url().slice(root.length)});
   await route.fulfill({response});
  });
 }
 const scores=[];
 await page.route('**/api/final-score',async route=>{
  const request=route.request();
  scores.push([request.url(),request.method(),request.postDataJSON()]);
  await route.fulfill({status:204,headers:{'Access-Control-Allow-Origin':new URL(root).origin}});
 });
 const click=action=>page.locator('[data-fe="'+action+'"]').click();
 await page.goto(root+'?lang='+lang+'#mock');
 await page.locator('.fe-banner a').click();
 assert.equal(page.url(),root+'?lang='+lang+'#mock/final');
 await click('start');
 await enterName(page);
 await click('begin');
 await page.locator('[data-option=C]').click();
 await page.locator('.pt-navigator').click();
 await click('check');
 await click('confirm');
 await click('submit');
 await page.waitForFunction(()=>localStorage.getItem('wlsa-physics.final.units1-5.v1.receipt'));
 assert.equal(scores.length,1);
 const [url,method,body]=scores[0];
 assert.equal(url,service);
 assert.equal(method,'POST');
 assert.deepEqual(Object.keys(body).sort(),['correct','frq','id','nickname','revision','surname','timedOut']);
 assert.equal(body.nickname,'Alex');
 assert.equal(body.surname,'Chen');
 assert.equal(body.correct,1);
 assert.deepEqual(body.frq,[null,null,null,null]);
 assert.deepEqual(errors,[]);
 await page.close();
 console.log(lang,'Pages exam, submission and score-only payload passed');
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{await check(browser,'en',1440);await check(browser,'zh',390)}
 finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
