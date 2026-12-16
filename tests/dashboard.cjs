// Run with node tests/dashboard.cjs after python3 build.py
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=['icons','data','runtime'].map(x=>fs.readFileSync('dist/classic/'+x+'.js','utf8')).join('\n');
const checks=`
assert.equal(study.stats().length,43);
assert.equal(study.stats()[0].a.length,1);
assert(study.mistakes().some(e=>e.key===first.id));
assert(study.dashboard().includes('studyHeat'));
for(let i=0;i<43;i++)for(let n=2;n<=12;n++){
 route=['drill',T[i].id,String(n)];
 const [question,answer,unitText]=variation(i,n);
 assert(Number.isFinite(answer)&&answer!==0&&unitText);
 assert(study.drill().includes(question));
}
study.record(0,'v-0-3',2,false,1);
assert(study.mistakes().some(x=>x.key==='v-0-3'&&!x.due));
study.record(0,'v-0-3',2,true,6);
assert(study.mistakes().some(x=>x.key==='v-0-3'&&x.stage===1));
study.record(0,'self-0-3',3,true);
assert.equal(study.stats()[0].a.length,3);
assert(!study.dashboard().includes('undefined'));
console.log('Dashboard tests passed',isEnglish?'EN':'ZH');
`;
for(const lang of ['en','zh']){
 let ran=false;
 const test=source.replaceAll('const study = (()=>{',()=>`const first=Q.find(q=>q.ref===T[0].ref);state.answers[first.id]=first.key==='A'?'B':'A';const study = (()=>{`).replace(/^render\(\);$/gm,()=>checks+'\npass();');
 const noop=()=>{};
 vm.runInNewContext(test,{document:{documentElement:{},querySelector(){return{setAttribute:noop}},addEventListener:noop},window:{addEventListener:noop},localStorage:{getItem(){return null},setItem:noop},assert,console,URL,location:{href:'https://example.org/?lang='+lang},pass(){ran=true}});
 assert(ran);
}

