// Run with node tests/physics.cjs after the local import.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const bank = JSON.parse(fs.readFileSync('dist/local-practice/bank.json','utf8'));
const data = vm.runInNewContext(fs.readFileSync('dist/data.js','utf8')+'\n;({PRACTICE,LOCAL_EXPLANATIONS})',{
 URL,document:{addEventListener(){}},location:{href:'http://127.0.0.1/'}
});
assert.equal(JSON.stringify(data.PRACTICE),JSON.stringify(bank));
const pick = vm.runInNewContext(fs.readFileSync('materials/selection.js','utf8')+'\npracticePlan');
const ids = new Set(bank.map(q=>q.id));
assert.equal(ids.size,bank.length);
const release = require('../dist/release.json');
assert.equal(release.mcq,bank.filter(q=>q.kind==='MCQ').length);
assert.equal(release.frq,bank.filter(q=>q.kind==='FRQ').length);
const refs = fs.readFileSync('materials/topics.txt','utf8').trim().split('\n').map(line=>line.split('|')[0]);
assert.equal(refs.length,43);
const slices=new Set();
let anchors=0,linked=0;
for(const q of bank){
 assert.match(q.id,/^(M\d{2}|F\d[AB]?|P[1-8]MCQ|WF?[A-Z])-\d+$/);
 assert(refs.includes(q.ref));
 assert([1,2,3].includes(q.level));
 assert(['cb','wb','pc'].includes(q.src));
 assert(q.q.length&&q.page>0&&q.answerPage>0);
 if(!q.a.length){
  const note=data.LOCAL_EXPLANATIONS[q.id];
  assert(note&&note.key===q.key&&note.en.length>20&&note.zh.length>10,q.id);
 }
 if(q.src==='wb')assert(q.page<311&&(q.page<222||q.page>269));
 if(q.kind==='MCQ'){
  const original={'WK-5':'ABCE','WK-26':'BCDE','WD-8':'ABDE'}[q.id];
  if(original)assert.equal(q.choices,original);
  else assert.match(q.choices,/^ABCDE?$/);
  assert.match(q.key,/^[ABCDE]{1,2}$/);
  for(const letter of q.key)assert(q.choices.includes(letter));
  assert.equal(q.key,[...new Set(q.key)].sort().join(''));
 } else{
  assert(q.kind==='FRQ'&&!q.key&&!q.choices&&q.a.length);
  assert(['TBR','QQT','MR','ED'].includes(q.focus),q.id);
  const positions=Object.entries(q.positions||{});
  assert(positions.length||q.id==='WFE-2',q.id);
  anchors+=positions.length;
  for(const [ref,letters] of Object.entries(q.parts||{})){
   assert(refs.includes(ref)&&ref!==q.ref);
   for(const letter of letters.toLowerCase().split(/[,–]/))assert(q.positions[letter],q.id);
   linked++;
  }
  for(const [idx,side] of ['q','a'].entries()){
   let previous=-1;
   for(const [letter,pair] of positions){
    const [slice,fraction]=pair[idx];
    assert(Number.isInteger(slice)&&q[side][slice]&&fraction>0&&fraction<1,q.id+' part '+letter);
    assert(slice+fraction>=previous,q.id+' out of order');
    previous=slice+fraction;
   }
  }
 }
 for(const [hash,w,h] of [...q.q,...q.a]){
  assert(w>0&&h>0);
  if(!slices.has(hash))assert(fs.statSync('dist/local-practice/slices/'+hash+'.webp').size>0);
  slices.add(hash)
 }
}
assert.equal(bank.find(q=>q.id==='M41-80').kind,'FRQ');
assert(bank.some(q=>q.key.length===2)&&bank.some(q=>q.choices==='ABCDE'));
const start=pick(bank,[],[]);
for(const ref of refs){
 const found=start.next({mode:'topic',filters:{ref}});
 const q=bank.find(q=>q.id===found.id);
 assert.equal(q.ref,ref);
 assert.equal(q.kind,'MCQ');
 const mcqs=bank.filter(q=>q.kind==='MCQ'&&q.ref===ref);
 assert(mcqs.length>=3&&mcqs.filter(q=>q.level>=2).length>=2,'unreachable target '+ref);
 for(const kind of ['MCQ','FRQ'])for(const level of [1,2,3])for(const src of ['cb','wb']){
  const filters={ref,kind,level,src};
  const eligible=bank.filter(q=>(q.ref===ref||q.parts?.[ref])&&q.kind===kind&&q.level===level&&(q.src==='wb'?'wb':'cb')===src);
  const next=start.next({mode:'topic',filters});
  assert(eligible.length?eligible.some(q=>q.id===next?.id):next===null);
  if(next)assert.equal(next.ref,ref);
 }
 assert(start.possible({ref,kind:'FRQ'}).length>0,ref);
 for(const focus of ['TBR','QQT','MR','ED']){
  const filters={ref,kind:'FRQ',focus};
  const candidates=bank.filter(q=>q.focus===focus&&(q.ref===ref||q.parts?.[ref]));
  const selected=start.next({mode:'topic',filters});
  assert(candidates.length?candidates.some(q=>q.id===selected?.id):selected===null);
 }
}
const cross=bank.find(q=>q.id==='F8-6');
assert.equal(cross.parts['8.2'],'C');
const item={key:cross.id,ref:'8.2',ok:false,at:99,stage:0,due:0};
const focus=pick(bank,[item],[item],100,[cross.ref]);
assert.equal(focus.next().ref,'8.2');
assert.equal(focus.next().id,cross.id);
assert.equal(focus.status('8.2').due.length,1);
assert.equal(focus.status(cross.ref).due.length,0);
assert(!focus.possible({ref:cross.ref}).includes(cross));
assert(focus.possible({ref:'8.2'}).includes(cross));
const pairs=bank.filter(q=>['M43-52','M43-53'].includes(q.id));
assert.equal(pairs[0].group,pairs[1].group);
const newTask={...pairs[1],id:'different',group:''};
const sibling=pick([...pairs,newTask],[],[]);
const variant=sibling.next({mode:'topic',filters:{ref:pairs[1].ref},steps:[{id:pairs[0].id,ok:true}]});
assert.equal(variant.id,'different');
assert(!pick(bank,[item],[]).possible({ref:cross.ref}).some(q=>q.id===cross.id));
const x=bank.filter(q=>q.ref==='1.3'&&q.kind==='MCQ'&&q.level===2).slice(0,4);
const log=x.slice(0,3).map((q,i)=>({key:q.id,ok:true,at:i+10}));
const solved=pick(bank,log,[]);
assert(solved.status('1.3').ready);
assert.notEqual(bank.find(q=>q.id===solved.next().id).ref,'1.3');
assert.equal(solved.next({mode:'topic',filters:{ref:'1.3'},steps:[{id:x[2].id,ok:true}]}),null);
assert(!pick(bank,[log[0],log[0],log[0]],[]).status('1.3').ready);
const frq=bank.filter(q=>q.kind==='FRQ'&&q.ref==='1.3').map(q=>({key:q.id,ok:true,at:1}));
assert(!pick(bank,frq,[]).status('1.3').ready);
const miss={key:x[0].id,ok:false,at:22,stage:0,due:0};
const pending=pick(bank,[...log,miss],[miss],2000,['1.3']);
assert(!pending.status('1.3').ready);
assert.equal(pending.next().id,x[0].id);
const follow=pending.next({steps:[{id:x[0].id,ok:false}]});
const similar=bank.find(q=>q.id===follow.id);
assert.equal(similar.ref,'1.3');
assert.equal(similar.level,1);
assert(!log.some(e=>e.key===similar.id));
assert.equal(pick(bank,log,[],Date.now(),refs).next(),null);
assert.equal(pick(bank,log,[{...miss,stage:1,due:3000}],2000).next({mode:'review'}),null);
assert.equal(pick(bank,log,[{...miss,stage:1,due:3000}],3000).next({mode:'review'}).id,miss.key);
for(let seed=0;seed<50;seed++){
 const steps=[],seen=new Set(),units=new Set();
 for(let i=0;i<5;i++){
  const next=start.next({steps,seed}),q=bank.find(q=>q.id===next.id);
  assert(!seen.has(q.ref));
  seen.add(q.ref);units.add(q.ref[0]);steps.push({id:q.id,ok:true})
 }
 assert.equal(units.size,5);
}
// Follow a student who gets every diagnostic right, carrying first-attempt
// history across rounds. The next round should never recycle a completed topic.
const history=[];
let round=[];
for(let i=0;i<3*refs.length;i++){
 if(i%5===0)round=[];
 const plan=pick(bank,history,[],i+1);
 const next=plan.next({steps:round,seed:2026+Math.floor(i/5)});
 assert(next,'automatic selection ended before covering every topic');
 const q=bank.find(item=>item.id===next.id);
 assert.equal(q.kind,'MCQ');
 assert(!plan.status(q.ref).ready);
 assert(!history.some(e=>e.key===q.id));
 history.push({key:q.id,ok:true,ref:q.ref,at:i+1});
 round.push({id:q.id,ref:q.ref,ok:true});
}
const allReady=pick(bank,history,[]);
assert(refs.every(ref=>allReady.status(ref).ready));
assert.equal(allReady.next(),null);
const site=fs.readFileSync('dist/data.js','utf8')+fs.readFileSync('dist/runtime.js','utf8');
assert(!/Hard Extension|#levels\/|#drill\/|practice\/new|[分]层练习|function variation\(|function ladder\(|"id":"[qf]\d+"/.test(site));
console.log(bank.length,'Physics 1 questions,',slices.size,'regions,',refs.length,'topics,',anchors,'matched subparts,',linked,'additional topic links. Filters and scheduler passed.');
