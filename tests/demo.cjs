const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8'),src=read('edition/materials/demo.js');
const storage=new Map(),noop=()=>{};
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const runNow=f=>f();
const api=vm.runInNewContext(src.replace('return {links:css','return {api,links:css')+'\ndemo.api',{
 isEnglish:false,localStorage,document:{addEventListener:noop},setTimeout:runNow
});
const call=(method,path,b)=>api.request(method,'/api/v1'+path,b);
const learn=()=>call('GET','/learn?course=ap1');
const summary=()=>call('GET','/sections/AP1-A/summary');
const attempt={assignment_id:'K2',question_version:1,answer:'5',request_id:'a'};
const post=()=>call('POST','/attempts',attempt);
const answers={initial:'5',where:'distance',physics:'direction',check:'sign'};
const put=(base_version,mode='submit')=>call('PUT','/reflections/R07',{base_version,answers,mode});
const review=(decision,reason)=>call('POST','/reviews',{reflection_id:'R07',decision,reason});
function fails(res,code){
 assert.equal(res.error.code,code);
 assert.ok(res.error.message&&res.error.next);
 return res.error;
}
async function rehearsal(){
 api.switchUser('guest');
 fails(await learn(),401);
 api.switchUser('T01');
 assert.equal((await summary()).answered,20);
 api.switchUser('S07');
 fails(await review('confirm'),403);
 assert.equal((await post()).correct,false);
 assert.deepEqual(await post(),await post());
 assert.equal((await learn()).reflection.status,'pending');
 assert.equal((await put(0,'draft')).version,1);
 assert.equal(fails(await put(0),409).version,1);
 assert.equal((await put(1)).status,'submitted');
 api.switchUser('T02');
 fails(await summary(),404);
 fails(await review('confirm'),404);
 api.switchUser('T01');
 const s=await summary();
 assert.equal(s.answered,21);assert.equal(s.total,24);
 assert.deepEqual([...s.tags[0]].slice(-1),['S07']);
 assert.equal(s.queue.length,1);
 fails(await review('return',''),400);
 assert.equal((await review('return','方向')).status,'returned');
 api.switchUser('S07');
 assert.equal((await learn()).reflection.history[1].reason,'方向');
 answers.initial='1';
 const revised=await put(3);
 assert.equal(revised.status,'submitted');
 assert.equal(revised.history[0].answers.initial,'5');
 api.switchUser('T01');
 assert.equal((await review('confirm')).status,'confirmed');
 assert.equal((await summary()).queue.length,0);
 api.switchUser('S07');
 assert.ok((await learn()).retest);
 for(let i=0;i<4;i++)await call('POST','/checkins');
 const before=(await learn()).goal.count;
 assert.equal(fails(await call('POST','/checkins'),429).retry_after,5);
 assert.equal((await learn()).goal.count,before);
 api.switchUser('S07',true);
 assert.equal((await learn()).attempt,null);
 assert.deepEqual([...storage.keys()],['wlsa-demo-v1']);
}
async function built(file,on){
 const js=read(file);
 assert.equal(js.includes('wlsa-demo-v1'),on);
 assert.equal(js.includes('const demo=null;'),!on);
 const code=new vm.Script(read('dist/icons.js')+'\n'+read('dist/data.js')+'\n'+js);
 for(const lang of ['zh','en'])for(const hash of ['#learn','#teach','#reflect/R07']){
  const root={focus:noop},el={setAttribute:noop},body={},handlers=[],events={},location={href:'https://example.org/?lang='+lang+hash,hash,replace:noop};
  if(on)api.switchUser('S07',true);
  code.runInNewContext({
   document:{documentElement:{},querySelector:s=>s==='main'?root:s==='#demo-body'?body:s==='#lab'?null:el,querySelectorAll:()=>[],addEventListener:(k,f)=>handlers.push([k,f])},
   window:{addEventListener:(k,f)=>events[k]=f,scrollTo:noop,localStorage,sessionStorage:localStorage},history:{replaceState:noop},
   URL,location,console,localStorage,sessionStorage:localStorage,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:(fn,ms)=>{if(ms>=150&&ms<=450&&fn.name==='')queueMicrotask(fn)}
  });
  await new Promise(setImmediate);
  assert.ok(root.innerHTML);
  assert.equal(root.innerHTML.includes('demo-panel'),on);
  if(on)assert.match(body.innerHTML,hash==='#learn'?(lang==='zh'?/本周任务/:/This week/):hash==='#teach'?/403/:/404/);
  if(on&&hash==='#learn'){
   const tick=()=>new Promise(setImmediate);
   const click=async demo=>{
    assert.ok(body.innerHTML.includes('data-demo="'+demo+'"'),demo);
    const handler=handlers.find(([k,f])=>k==='click'&&String(f).includes('demo?.handle'))[1];
    handler({target:{closest:()=>({tagName:'BUTTON',dataset:{demo}})}});
    await tick();
   };
   const go=async hash=>{location.hash=hash;events.hashchange();await tick()};
   await click('answer:5');
   assert.match(body.innerHTML,/#reflect\/R07/);
   await go('#reflect/R07');
   el.value='direction';
   handlers.find(([k,f])=>k==='input'&&String(f).includes('dataset?.reflect'))[1]({target:{dataset:{reflect:'initial'}}});
   await tick();
   assert.match(el.textContent,/Saved|已保存/);
   await click('submit');
   await go('#teach');
   await click('user:T01');
   assert.match(body.innerHTML,/21\/24/);
   await click('return');
   await click('user:S07');
   await go('#reflect/R07');
   assert.match(body.innerHTML,/direction/);
   el.value='revised';
   await click('submit');
   await go('#teach');
   await click('user:T01');
   await click('confirm');
   assert.match(body.innerHTML,/All caught up|已处理完/);
   await click('user:T02');
   await go('#teach/AP1-A');
   assert.match(body.innerHTML,/404/);
   await click('user:guest');
   assert.match(body.innerHTML,/401/);
   await click('reset');
  }
 }
}
(async()=>{
 await rehearsal();
 if(process.env.DEMO_OFF_RUNTIME)await built(process.env.DEMO_OFF_RUNTIME,false);
 await built('dist/runtime.js',process.env.AP1_DEMO!==undefined?process.env.AP1_DEMO==='1':read('dist/runtime.js').includes('wlsa-demo-v1'));
 console.log('demo OK');
})().catch(e=>{console.error(e);process.exitCode=1});
