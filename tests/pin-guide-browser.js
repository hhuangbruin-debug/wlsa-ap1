// Run with Playwright Core and Chrome against a fresh build. No browser tabs are actually pinned.
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright-core');
const base=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
const safari=devices['Desktop Safari'].userAgent;
const phone=devices['iPhone 14'].userAgent;
async function check(browser,lang,width,kind,gesture,userAgent,reduce=false){
 const p=await browser.newPage({userAgent,viewport:{width,height:width===320?568:810},
  hasTouch:width<600,isMobile:width<600,reducedMotion:reduce?'reduce':'no-preference'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const l=selector=>p.locator(selector);
 const dialog=l('.pin-guide[open]'),select=l('.pg-tools select'),scene=l('.pg-scene');
 const home=base+'?lang='+lang;
 try{
  await p.goto(home+'#home');
  await dialog.waitFor();
  assert.equal(await select.inputValue(),kind);
  assert.equal(await scene.getAttribute('data-gesture'),gesture);
  assert.equal(await l('#pg-steps li').count(),2);
  assert.equal(await l('.pg-done').innerText(),lang==='zh'?'知道了':'Got it');
  assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth&&d.contains(document.activeElement)));
  assert.equal(await l('.pg-replay').isVisible(),!reduce);
  if(reduce)assert.equal(await scene.evaluate(s=>s.getAnimations({subtree:true}).length),0);
  else{
   const frame=ms=>scene.evaluate((el,ms)=>{
    const animations=el.getAnimations({subtree:true});
    for(const a of animations){a.pause();a.currentTime=ms}
    const icon=el.querySelector('.pg-current img').getBoundingClientRect();
    const menu=el.querySelector('.pg-menu');
    const badge=el.querySelector('.pg-badge');
    return {x:icon.x,menu:menu&&getComputedStyle(menu).opacity,badge:badge&&getComputedStyle(badge).opacity};
   },ms);
   const start=await frame(0),middle=await frame(2400),end=await frame(4800);
   if(gesture!=='drag')assert.equal(middle.menu,'1');
   if(gesture==='hold')assert.equal(end.badge,'1');
   else assert(end.x<start.x-40);
   await l('.pg-replay').click();
   assert(await scene.evaluate(s=>s.getAnimations({subtree:true}).some(a=>a.playState==='running')));
  }
  await select.selectOption(kind==='safari'?'chrome':'safari');
  assert.equal(await scene.getAttribute('data-gesture'),kind==='safari'?'click':'drag');
  await l('.pg-done').click();
  await p.reload();
  assert.equal(await dialog.count(),0);
  await l('.pin-launch').click();
  await dialog.waitFor();
  await p.keyboard.press('Escape');
  await dialog.waitFor({state:'detached'});
  await p.goto(home+'&pin=1#home');
  await dialog.waitFor();
  assert(!new URL(p.url()).searchParams.has('pin'));
  await p.evaluate(()=>location.hash='practice');
  await dialog.waitFor({state:'detached'});
  assert.equal(await l('.pin-launch').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS',lang,width,kind,gesture,reduce?'static':'motion');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
  await check(browser,'zh',1440,'chrome','click');
  await check(browser,'en',1280,'safari','drag',safari);
  await check(browser,'zh',390,'safariTouch','hold',phone);
  await check(browser,'en',375,'chromeTouch','hold',devices['Pixel 7'].userAgent);
  await check(browser,'en',320,'chromeTouch','hold',phone.replace(/Version\/[\d.]+/,'CriOS/130.0'),true);
  const p=await browser.newPage();
  await p.goto(base+'?lang=en#mock');
  assert.equal(await p.locator('.pin-guide').count(),0);
  await p.evaluate(()=>localStorage.setItem('wlsa-physics.mock.active.v1',JSON.stringify({until:Date.now()+60000})));
  await p.goto(base+'?lang=zh#home');
  assert.equal(await p.locator('.pin-guide').count(),0);
  await p.locator('.pin-launch').waitFor();
  console.log('PASS direct mock route and active sitting suppression');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
