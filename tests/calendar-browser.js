// Isolated practice log. Run against the built site with Playwright Core.
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const base=process.env.PRACTICE_URL||'http://127.0.0.1:8818/';
async function check(browser,mobile){
 const p=await browser.newPage({timezoneId:'America/New_York',viewport:{width:mobile?375:1440,height:850},hasTouch:mobile,isMobile:mobile});
 try{
  await p.clock.setFixedTime(new Date('2026-03-09T16:00:00Z'));
  await p.addInitScript(()=>{
   const events=[];
   [0,1,2,5,10].forEach((n,i)=>{
    for(let j=1;j<=n;j++)events.push({key:'WK-'+(j===10?11:j),ok:true,at:+new Date(2026,2,9-i,23)});
   });
   events.push({...events[0],ok:false});
   localStorage.setItem('wlsa-ap1-sources-log-v1',JSON.stringify({events,seconds:{'2026-03-09':125}}));
  });
  await p.goto(base+'?lang='+(mobile?'zh':'en')+'#dashboard');
  const cells=p.locator('.studyCal button'),detail=p.locator('#daily');
  await cells.last().waitFor();
  assert.equal(await cells.count(),106);
  assert.equal(await cells.first().getAttribute('data-day'),'2025-11-24');
  assert.equal(await cells.last().getAttribute('data-day'),'2026-03-09');
  for(let i=0;i<5;i++)assert.equal(await cells.nth(105-i).getAttribute('data-level'),String(i));
  assert.match(await detail.textContent(),mobile?/0 道题 · 2 分 5 秒/:/0 questions · 2 min 5 s/);
  const yesterday=cells.nth(104);
  if(mobile)await yesterday.tap();
  else{
   await yesterday.hover();
   assert(await yesterday.locator('span').isVisible());
   assert.equal(await yesterday.locator('span').innerText(),'Mar 8 · 1 question');
   await yesterday.click();
  }
  assert.match(await detail.textContent(),mobile?/1 道题/:/1 question ·/);
  await yesterday.press('ArrowLeft');
  assert.match(await detail.textContent(),/^2026-03-01/);
  assert(await p.locator('.studyCal').evaluate(g=>g.scrollWidth<=g.clientWidth+1));
  console.log('PASS calendar',mobile?'mobile zh':'desktop en');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{for(const mobile of [false,true])await check(browser,mobile)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
