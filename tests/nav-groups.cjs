const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('edition/materials/v3/original-parity.js','utf8');
const app=fs.readFileSync('edition/src/app.js','utf8');
for(const handler of ['models:list','formulas:list','guide,','dashboard:study.dashboard','saved,','ai:aiStudy.view',"page==='classic'"])
 assert.ok(app.includes(handler),handler);
assert.ok(app.includes('campus.shortcuts()'));
const stub=()=>'';
for(const en of [false,true]){
 const ctx={courses:{brand:stub,separate:()=>false,picker:stub},tr:(a,b)=>en?a:b,
  logo:'',symbols:{},ic:stub,img:stub,lang:stub,T:[1,2],done:x=>x===1,mockExam:{},route:[]};
 const {navigation,shortcuts}=vm.runInNewContext(code.slice(code.indexOf(' function shortcuts()'),code.indexOf(' function menu(){',code.indexOf(' function navigation(active)')))+'\n({navigation,shortcuts})',ctx);
 for(const [page,parent] of Object.entries({models:'concepts',formulas:'concepts',guide:'mock',saved:'dashboard',practice:'practice'})){
  const nav=navigation(page).match(/<nav .*?>([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual([...nav.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]),['home','concepts','practice','mock','dashboard']);
  assert.deepEqual([...nav.matchAll(/<span>(.*?)<\/span>/g)].slice(1).map(m=>m[1]),en?['Learn','Practice','Exam','Mine']:['学','练','考','我的']);
  assert.ok(nav.includes('href="#'+parent+'" aria-current="page"'));
  ctx.page=parent;
  if(page!==parent)assert.ok(shortcuts().includes('href="#'+page+'"'));
 }
}
