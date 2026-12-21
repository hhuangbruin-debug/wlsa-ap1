const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const {enterName}=require('./final-profile');
const root=process.env.TEACHER_TEST_ROOT||'https://hhuangbruin-debug.github.io/wlsa-ap1/',api='https://teacher-api.invalid';
async function check(browser,lang,share){
 const page=await browser.newPage({viewport:{width:lang==='en'?1440:390,height:900},reducedMotion:'reduce'}),sent=[],errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route(root+'**',async r=>r.fulfill({response:await r.fetch({url:'http://127.0.0.1:19723/'+r.request().url().slice(root.length)})}));
 await page.route('**/api/final-score',async r=>r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':new URL(root).origin}}));
 await page.route(api+'/**',async r=>{const q=r.request(),headers={'Access-Control-Allow-Origin':new URL(root).origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type, X-Share-Code'};if(q.method()==='POST')sent.push({path:new URL(q.url()).pathname,body:q.postDataJSON()});await r.fulfill({status:204,headers})});
 const click=a=>page.locator('[data-fe="'+a+'"]').click();
 await page.goto(root+'?lang='+lang+'#mock/final');await click('start');await enterName(page);assert(await page.locator('#fe-teacher-share').isVisible());if(share){await page.locator('#fe-teacher-share').check();await page.locator('#fe-share-code').fill('test-class-code')}await click('begin');
 await page.locator('[data-option=C]').click();await page.locator('.pt-navigator').click();await page.locator('[data-fe=go][data-index="20"]').click();
 await page.locator('#ptDraft').fill('Synthetic written response');
 const file=page.locator('.fe-reader input[type=file]');
 await file.setInputFiles({name:'work.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFUlEQVR4nGP8//8/AzbAhFV00EoAAFbUAw037MyjAAAAAElFTkSuQmCC','base64')});
 await page.waitForFunction(()=>document.querySelector('#ptDraft img[data-photo]'));
 assert.equal(sent.length,0,'No answers sent before submission');
 await page.locator('.pt-navigator').click();await click('check');await click('confirm');await click('submit');
 if(share){
  await page.waitForFunction(()=>localStorage.getItem('wlsa-physics.final.units1-5.v1.teacher-receipt'),null,{timeout:20000});const data=sent.find(x=>x.path==='/api/submit');assert(data);assert.equal(data.body.answers[20].includes('Synthetic written response'),true);assert.equal(data.body.answers[0],'C');assert.equal(data.body.photos.length,1);assert.equal(sent.filter(x=>x.path==='/api/photo').length,1);assert.equal(data.body.photos[0].question,1);
  await page.locator('[data-fe=results]').click();await page.locator('.pt-navigator').click();await page.locator('[data-fe=go][data-index="20"]').click();
  await page.locator('.fe-guide [data-criterion]').first().check();await page.locator('[data-fe=finish-check]').first().click();
  for(let i=0;i<100&&!sent.some(x=>x.path==='/api/submit'&&x.body.frq[0]!==null);i++)await page.waitForTimeout(100);
  assert(sent.some(x=>x.path==='/api/submit'&&x.body.frq[0]===1),'Self-check updates teacher result');
 }
 else {
  await page.waitForTimeout(500);assert.equal(sent.length,0,'Opted-out work remains local');
  await page.locator('[data-fe=results]').click();await page.locator('[data-fe=share-teacher]').waitFor();
  page.on('dialog',d=>d.accept(d.type()==='prompt'?'test-class-code':undefined));await page.locator('[data-fe=share-teacher]').click();
  await page.waitForFunction(()=>localStorage.getItem('wlsa-physics.final.units1-5.v1.teacher-receipt'),null,{timeout:20000});
  assert(sent.some(x=>x.path==='/api/submit'),'Existing work is shared only after confirmation');
 }
 assert.deepEqual(errors,[]);await page.close();console.log(lang,share?'shared after submission with photo':'opt-out stays local until explicitly shared');
}
(async()=>{const b=await chromium.launch({channel:'chrome'});try{await check(b,'en',true);await check(b,'zh',false)}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
