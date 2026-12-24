// Run after building with playwright-core, Chrome and preview.py.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const base=process.env.COURT_BASE||'http://localhost:8000/';
(async()=>{
 const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',headless:true,
  ...(process.env.MOCK_PROXY?{proxy:{server:process.env.MOCK_PROXY},args:['--disable-http2']}:{} )});
 const errors=[];
 async function run(width,mobile,lang){
  const p=await browser.newPage({viewport:{width,height:mobile?835:910},hasTouch:mobile,deviceScaleFactor:mobile?2:1,reducedMotion:mobile?'reduce':'no-preference'});
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4800);
  const el=s=>p.locator(s);
  const ready=()=>el('[data-phase="ready"]').waitFor();
  const command=k=>el('[data-court="'+k+'"]').click();
  const at=async()=>{
   const box=await el('.hoop-grab').boundingBox();
   return {x:box.x+box.width/2,y:box.y+box.height/2}
  };
  const metrics=()=>el('.hoop output').evaluateAll(list=>list.map(o=>Number(o.textContent)));
  const balanced=async()=>p.waitForFunction(()=>{
   const v=Array.from(document.querySelectorAll('.hoop output'),e=>Number(e.textContent));
   return v[0]===0&&v[1]===0&&v[2]===0&&v[8]===6.08
  });
  // Check both former guide lines, including any drawn before the first input.
  await p.addInitScript(()=>{
   window.shotGuides=0;
   const original=CanvasRenderingContext2D.prototype.setLineDash;
   CanvasRenderingContext2D.prototype.setLineDash=function(segments){
    if(segments[1]===6&&(segments[0]===2||segments[0]===4))window.shotGuides++;
    return original.call(this,segments)
   }
  });
  await p.goto(base+'?lang='+lang+'#home',{timeout:120000,waitUntil:'domcontentloaded'});
  await ready();
  if(await el('dialog.pin-guide[open]').count())await p.keyboard.press('Escape');
  assert.deepEqual((await metrics()).slice(0,3),[0,0,0]);
  const dev=await p.context().newCDPSession(p);
  const touch=(type,pt)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:pt?[pt]:[]});
  const homeBall=await at();
  if(process.env.CAPTURE_DIR)await el('.resume-card').screenshot({path:process.env.CAPTURE_DIR+'/court-'+width+'.png'});
  assert.ok((await el('.hoop-grab').boundingBox()).width>=64);
  // Pick up off-center, fling, and lift after the last movement event.
  // A pause and a slight backward movement must not cancel the throw.
  const grabAt={x:homeBall.x-20,y:homeBall.y+1};
  if(mobile)await touch('touchStart',grabAt);
  else{await p.mouse.move(grabAt.x,grabAt.y);await p.mouse.down()}
  for(let i=1;i<=7;i++){
   const pt={x:grabAt.x+6*i,y:grabAt.y-2*i};
   if(mobile){await touch('touchMove',pt);await p.waitForTimeout(12)}
   else await p.mouse.move(pt.x,pt.y)
  }
  await p.waitForTimeout(45);
  const recoil={x:grabAt.x+32,y:grabAt.y-10};
  if(mobile)await touch('touchMove',recoil);else await p.mouse.move(recoil.x,recoil.y);
  await p.waitForTimeout(35);
  assert.equal(await p.evaluate(()=>window.shotGuides),0);
  const lifted=await at();
  if(mobile)await touch('touchEnd');else await p.mouse.up();
  await p.waitForFunction(x=>{
   const rect=document.querySelector('.hoop-grab').getBoundingClientRect();
   return rect.x+rect.width/2>x+10
  },lifted.x,{timeout:800});
  await command('reset');await ready();
  await command('expand');
  assert.equal((await metrics())[3],6.08);
  const c=await at();
  const dest={x:c.x+(mobile?45:128),y:c.y-60};
  if(mobile){
   await touch('touchStart',c);await touch('touchMove',dest)
  }else{
   await p.mouse.move(c.x,c.y);await p.mouse.down();
   await p.mouse.move(dest.x,dest.y,{steps:6})
  }
  await el('[data-phase="held"]').waitFor();
  await p.waitForTimeout(500);await balanced();
  assert.equal(await el('.hoop-status').textContent(),lang==='zh'?'松手下落':'Release to drop');
  const held=await at();
  assert.ok(Math.hypot(held.x-dest.x,held.y-dest.y)<3,JSON.stringify({held,dest}));
  if(mobile)await touch('touchEnd');else await p.mouse.up();
  // A stationary release after carrying the ball must have no sideways
  // velocity at any point, including the first frame after release.
  const dropped=await p.evaluate(async held=>{
   let drift=0,dy=0;
   const start=performance.now(),grab=document.querySelector('.hoop-grab');
   do{
    await new Promise(requestAnimationFrame);
    const b=grab.getBoundingClientRect();
    drift=Math.max(drift,Math.abs(b.x+b.width/2-held.x));
    dy=b.y+b.height/2-held.y
   }while(performance.now()-start<300);
   return {drift,dy}
  },held);
  assert.ok(dropped.drift<.1&&dropped.dy>7,JSON.stringify(dropped));
  console.log(width,'carried drop',dropped);

  // A new press without any movement must still drop vertically.
  await command('reset');await ready();
  const still=await at();
  if(mobile)await touch('touchStart',still);
  else{await p.mouse.move(still.x,still.y);await p.mouse.down()}
  await balanced();
  if(mobile)await touch('touchEnd');else await p.mouse.up();
  await p.waitForFunction(y=>{
   const b=document.querySelector('.hoop-grab').getBoundingClientRect();
   return b.y+b.height/2>y+6
  },still.y);
  assert.ok(Math.abs((await at()).x-still.x)<2);
  const [,a,f]=await metrics();
  assert.ok(a>7&&a<9.81&&Math.abs(a*.62-f)<.012,[a,f]);
  await command('play');const paused=await at();await p.waitForTimeout(110);
  assert.deepEqual(await at(),paused);
  await command('step');assert.ok((await at()).y>paused.y);
  await command('reset');await ready();
  if(!mobile){
   // Reverse direction intentionally after a long pause.
   const origin=await at();
   await p.mouse.move(origin.x,origin.y);await p.mouse.down();await p.mouse.move(origin.x-100,origin.y+80,{steps:7});
   await balanced();
   // Browser capture may be interrupted before the physical button is up.
   await el('.hoop-grab').evaluate(button=>button.releasePointerCapture(1));
   await p.mouse.move(origin.x,origin.y+50,{steps:9});
   assert.equal(await el('.hoop').getAttribute('data-phase'),'held');
   await p.mouse.up();
   const start=await at();await p.waitForTimeout(120);assert.ok((await at()).x>start.x+12);
   await command('reset')
  }
  await command('speed');assert.equal(await el('[data-court=speed]').textContent(),'0.5×');
  await command('speed');await command('speed');
  // No auto-shot on play. Gravity alone starts a drop from rest.
  const drop=await at();
  await command('play');
  await p.waitForFunction(y=>{
   const r=document.querySelector('.hoop-grab').getBoundingClientRect();
   return r.y+r.height/2>y+6
  },drop.y);
  assert.ok(Math.abs((await at()).x-drop.x)<1);
  await command('reset');await ready();

  // Carry the ball above the hoop and release at rest. The drop should
  // pass through the center of the rim and load the net.
  const court=await el('.hoop-court').boundingBox();
  const floorPad=Math.max(18,Math.min(30,court.height*.08));
  const scale=Math.min((court.width-32)/11,(court.height-16-floorPad)/4.25);
  const start=await at(),above={x:start.x+6.75*scale,y:start.y-(3.65-2.05)*scale};
  assert(Math.abs(start.x-(court.x+court.width/2-3.60*scale))<2,'reset at three-point line');
  if(mobile)await touch('touchStart',start);
  else{await p.mouse.move(start.x,start.y);await p.mouse.down()}
  for(let i=1;i<=12;i++){
   const x=start.x+(above.x-start.x)*Math.max(0,(i-5)/7);
   const y=start.y+(above.y-start.y)*Math.min(1,i/5);
   if(mobile)await touch('touchMove',{x,y});else await p.mouse.move(x,y)
  }
  await p.waitForTimeout(500);await balanced();
  assert.equal(await p.evaluate(()=>window.shotGuides),0);
  if(mobile)await touch('touchEnd');else await p.mouse.up();
  await p.waitForFunction(()=>!!document.querySelector('.hoop-makes')&&Number(document.querySelectorAll('.hoop output')[7].textContent)>0);
  await command('expand');await el('.hoop-slot .hoop').waitFor();
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await el('.resume-actions a').first().click();
  await el('.hoop').waitFor({state:'detached'});
  await p.goBack();await ready();
  assert.equal(await el('.hoop').count(),1);
  console.log('PASS',width,lang,'stationary start, no guide, grip, release, vectors, pause, step, drop, score, net, resize and routing');
  await p.close()
 }
 try{
  await run(1440,false,'zh');await run(390,true,'en');assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
