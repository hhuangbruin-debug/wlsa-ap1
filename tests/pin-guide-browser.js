// Run with Playwright Core and Chrome against a fresh build. No browser tabs are actually pinned.
const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright-core');
const {isolateScores,enterName}=require('./final-profile');
const base=process.env.PRACTICE_URL||'http://127.0.0.1:8817/';
const safari=devices['Desktop Safari'].userAgent;
const phone=devices['iPhone 14'].userAgent;
async function check(browser,lang,width,kind,gesture,userAgent,reduce=false){
 const p=await browser.newPage({userAgent,colorScheme:'dark',locale:lang==='zh'?'zh-CN':'en-US',viewport:{width,height:width===320?568:810},
  hasTouch:width<600,isMobile:width<600,reducedMotion:reduce?'reduce':'no-preference'});
 if(base.startsWith('https:'))p.setDefaultNavigationTimeout(150000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const l=selector=>p.locator(selector);
 const dialog=l('.pin-guide[open]'),scene=l('.pg-scene');
 const home=base+'?lang='+lang;
 try{
  await p.goto(home+'#home');
  await dialog.waitFor();
  assert.equal(await scene.getAttribute('data-browser'),kind);
  assert.equal(await scene.getAttribute('data-gesture'),gesture);
  assert.equal(await dialog.evaluate(d=>getComputedStyle(d).backgroundColor),'rgb(36, 36, 38)');
  if(kind==='safari'){
   const rows=await l('.pg-browser').evaluate(e=>Array.from(e.children,c=>c.className));
   assert.deepEqual(rows.slice(0,3),['pg-bar','pg-favorites','pg-strip']);
  }
  if(kind==='edge'||kind==='firefox'){
   assert.equal(await l('.pg-target').count(),1);
   assert.equal(await l('.pg-target').innerText(),lang==='zh'?'固定标签页':'Pin Tab');
  }
  assert.equal(await l('#pg-title').innerText(),lang==='zh'?'置顶你的网站':'Pin your website');
  assert.equal(await l('#pg-title').evaluate(el=>getComputedStyle(el).textAlign),'center');
  assert.equal(await l('#pg-steps span').count(),2);
  assert(await l('#pg-steps').isVisible());
  assert.equal(await l('.pin-guide select,.pg-benefit').count(),0);
  assert.equal(await l('.pg-done').innerText(),lang==='zh'?'我已置顶':'I’ve pinned it');
  assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth&&d.contains(document.activeElement)));
  assert.equal(await l('.pg-replay,.pg-pause').count(),0);
  if(reduce)assert.equal(await scene.evaluate(s=>s.getAnimations({subtree:true}).length),0);
  else{
   assert(await scene.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.effect.getTiming().iterations===Infinity)));
   assert(await scene.evaluate(el=>el.getAnimations({subtree:true}).every(a=>a.playState==='running')));
   // Measure only after the dialog's entrance scale has settled.
   await dialog.evaluate(d=>Promise.all(d.getAnimations().map(a=>a.finished)));
   const caption=ms=>l('#pg-steps').evaluate((el,ms)=>{
    for(const a of el.getAnimations({subtree:true})){a.pause();a.currentTime=ms}
    return Array.from(el.children,e=>getComputedStyle(e).opacity);
   },ms);
   assert.deepEqual(await caption(0),['1','0']);
   assert.deepEqual(await caption(3800),gesture==='drag'?['1','0']:['0','1']);
   assert.deepEqual(await caption(6100),['0','1']);
   assert.deepEqual(await caption(7600),['1','0']);
   const frame=ms=>scene.evaluate((el,ms)=>{
    const animations=el.getAnimations({subtree:true});
    for(const a of animations){a.pause();a.currentTime=ms}
    const icon=el.querySelector('.pg-current img').getBoundingClientRect();
    const menu=el.querySelector('.pg-menu');
    const badge=el.querySelector('.pg-badge');
    return {x:icon.x,menu:menu&&getComputedStyle(menu).opacity,badge:badge&&getComputedStyle(badge).opacity};
   },ms);
   const start=await frame(0),middle=await frame(4000),end=await frame(7000);
   if(gesture!=='drag')assert.equal(middle.menu,'1');
   if(gesture==='hold')assert.equal(end.badge,'1');
   else if(['chrome','edge','firefox'].includes(kind)){
    // A single Chrome tab shrinks in place next to the tab search button.
    assert(end.x<start.x-(kind==='chrome'?0:40));
    await frame(4300);
    const target=await l('.pg-target').boundingBox(),pointer=await l('.pg-pointer').boundingBox();
    assert(pointer.x>target.x&&pointer.x<target.x+target.width);
    assert(pointer.y>target.y&&pointer.y<target.y+target.height);
   }else assert(end.x<start.x-40);
   assert.deepEqual(await frame(7600),start);
  }
  await l('.pg-later').click();
  await p.reload();
  await l('.pin-launch').waitFor();
  assert.equal(await dialog.count(),0);
  await p.evaluate(()=>localStorage.setItem('wlsa-ap1-pin-guide-v2','1'));
  await p.reload();
  await dialog.waitFor();
  await l('.pg-done').click();
  assert.equal(await p.evaluate(()=>localStorage.getItem('wlsa-ap1-pin-guide-v2')),'pinned');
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
  for(const locale of ['en-US','zh-CN']){
   const en=locale==='en-US';
   const p=await browser.newPage({locale,colorScheme:en?'dark':'light'});
   try{
    await p.goto(base+'?pin=1');
    await p.locator('.pin-guide[open]').waitFor();
    assert.equal(await p.locator('#pg-title').innerText(),en?'Pin your website':'置顶你的网站');
    const rows=await p.locator('.pg-chrome-menu span').allTextContents();
    assert.equal(rows.length,14);
    assert.deepEqual(rows.slice(5,8),en?['Duplicate','Pin','Mute Site']:['复制','固定','将此网站静音']);
    assert.equal(await p.locator('.pg-chrome-menu i').count(),4);
    if(en)assert.equal(await p.locator('.pg-current').evaluate(e=>getComputedStyle(e,'::before').backgroundColor),'rgb(60, 60, 60)');
    await p.evaluate(lang=>localStorage.setItem('wlsa-ap1-language',lang),en?'zh':'en');
    await p.goto(base+'?pin=1');
    await p.locator('.pin-guide[open]').waitFor();
    assert.equal(await p.locator('#pg-title').innerText(),en?'置顶你的网站':'Pin your website');
    assert.equal(await p.locator('.pg-target').innerText(),en?'Pin':'固定');
    console.log('PASS browser language, menu ordering and site override',locale);
   }finally{await p.close()}
  }
  await check(browser,'zh',1440,'chrome','click');
  await check(browser,'en',1280,'safari','drag',safari);
  await check(browser,'zh',1200,'edge','click','Mozilla/5.0 Chrome/132.0 Edg/132.0');
  await check(browser,'en',1200,'firefox','click','Mozilla/5.0 Firefox/132.0');
  await check(browser,'zh',390,'safariTouch','hold',phone);
  await check(browser,'en',375,'chromeTouch','hold',devices['Pixel 7'].userAgent);
  await check(browser,'en',320,'chromeTouch','hold',phone.replace(/Version\/[\d.]+/,'CriOS/130.0'),true);
  // Pages only loads the final. Start an actual disposable sitting of that exam.
  const p=await browser.newPage();
  if(base.startsWith('https:'))p.setDefaultNavigationTimeout(150000);
  await isolateScores(p);
  await p.goto(base+'?lang=en#mock/final');
  assert.equal(await p.locator('.pin-guide').count(),0);
  await p.locator('[data-fe=start]').click();
  await enterName(p);
  await p.locator('[data-fe=begin]').click();
  await p.locator('.fe-reader').waitFor();
  await p.goto(base+'?lang=zh#home');
  await p.locator('.pin-launch').waitFor();
  assert.equal(await p.locator('.pin-guide').count(),0);
  assert.equal(await p.evaluate(()=>localStorage.getItem('wlsa-ap1-pin-guide-v2')),null);
  console.log('PASS direct exam route and active final suppression');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
