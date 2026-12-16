// Exercise both shipped runtimes and a simulated local clock without writing real student data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=['icons','data','runtime'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8')).join('\n');
const checks=`
assert.equal(study.stats().length,43);
assert.equal(study.events().length,0);
const first=PRACTICE.find(q=>q.ref===T[0].ref&&q.kind==='MCQ');
const open=PRACTICE.find(q=>q.kind==='FRQ');
let now=1700000000000;
Date.now=()=>now;
study.record(0,first.id,0,false,'D');
assert.equal(study.stats()[0].a.length,1);
assert.equal(study.mistakes()[0].key,first.id);
assert.equal(study.mistakes()[0].stage,0);
assert(study.dashboard().includes('studyHeat'));
assert(study.dashboard().includes('#practice/item/'+first.id));
for (const [index,days] of [1,3,7].entries()){
 study.record(0,first.id,0,true,first.key);
 assert.equal(study.mistakes()[0].stage,index+1);
 const next=now+days*86400000;
 assert.equal(study.mistakes()[0].due,next);
 now+=1000;
 study.record(0,first.id,0,true,first.key);
 assert.equal(study.mistakes()[0].due,next);
 now=next;
}
study.record(0,first.id,0,true,first.key);
assert.equal(study.mistakes().length,0);
assert.equal(study.stats()[0].recent,0,'retries should not inflate first-try accuracy');
const i=study.topicIndex(open),before=study.stats()[i].a.length;
study.record(i,open.id,1,false);
assert.equal(study.stats()[i].a.length,before);
assert.equal(study.mistakes()[0].key,open.id);
const multi=PRACTICE.find(q=>q.id==='F8-6');
const focusIndex=T.findIndex(x=>x.ref==='8.2');
study.record(focusIndex,multi.id,1,false);
study.record(study.topicIndex(multi),multi.id,1,true);
assert.equal(study.mistakes().find(e=>e.key===multi.id).stage,0);
study.record(focusIndex,multi.id,1,true);
assert.equal(study.mistakes().find(e=>e.key===multi.id).stage,1);
const otherIndex=T.findIndex(x=>x.ref==='2.5');
study.record(otherIndex,multi.id,1,false);
const byRef=ref=>study.mistakes().find(e=>e.key===multi.id&&e.ref===ref);
assert.equal(byRef('8.2').stage,1);
assert.equal(byRef('2.5').stage,0);
now+=86400000;
const plan=practicePlan(PRACTICE,study.events(),study.mistakes(),now);
for(const ref of ['8.2','2.5']){
 assert.equal(plan.next({mode:'review',filters:{ref}}).ref,ref);
 assert(plan.available(multi,'review',ref));
}
assert.equal(plan.possible({},'review').filter(q=>q.id===multi.id).length,1);
study.record(otherIndex,multi.id,1,true);
assert.equal(byRef('8.2').stage,1);
assert.equal(byRef('2.5').stage,1);
assert(!study.dashboard().includes('undefined'));
assert(!study.dashboard().includes('Hard Extension'));
assert(!study.dashboard().includes('Medium'));
console.log('Dashboard passed',isEnglish?'EN':'ZH');
`;
for(const lang of ['en','zh']){
 let ran=false;
 const test=source.replace(/^render\(\);$/gm,()=>checks+'\npass();');
 const noop=()=>{},storage={getItem(k){return k==='hh-physics-27-v2'?'{"answers":{"q1":"C"},"fr":["f1"]}':null},setItem:noop};
 vm.runInNewContext(test,{document:{documentElement:{},querySelector(){return{setAttribute:noop}},addEventListener:noop},
  window:{localStorage:storage,addEventListener:noop},localStorage:storage,assert,console,URL,location:{href:'http://127.0.0.1:8127/?lang='+lang},pass(){ran=true}});
 assert(ran);
}
