// Check the generated paper and real question/score routing in both language modes.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const source=read('edition/materials/v3/final-exam.js');
const end='return {panel,view,mount,unmount,blocksAI,only};';
assert(source.includes(end));
const window={addEventListener(){}};
vm.runInNewContext(read('dist/final-paper.js'),{window});
const bank=window.WLSA_FINAL;
const plain=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(plain(bank.frq[3].parts.map(p=>p.points.length)),[3,4,4,4]);
assert.deepEqual(plain(bank.previousHoist.parts.map(p=>p.points.length)),[8,7]);
assert.equal(bank.previousHoist.id,'FINAL-24');
assert.equal(bank.frq[3].id,'FINAL-24');
assert.equal(bank.frq[3].figure,'hoist');
assert.equal(bank.previousHoist.figure,'hoist');
assert.equal(bank.frq[3].reading.context[0].file,bank.previousHoist.reading.context[0].file);
assert(bank.frq[3].reading.context.length>1);
const stem=JSON.stringify(bank.frq[3].reading.stem);
assert(!stem.includes('**'),'FRQ 4 must not render literal Markdown emphasis');
for(const phrase of ['external forces','Predict','derive','consistent'])assert(stem.toLowerCase().includes(phrase.toLowerCase()),phrase);
assert(bank.previousHoist.prompt.includes('Determine the velocity'));
for(const isEnglish of [true,false]){
 let api;
 const sandbox={window,document:{addEventListener(){}},location:{origin:'http://localhost'},
  trLevel:(en,zh)=>isEnglish?en:zh,isEnglish,practiceUI:{exam:{}},expose:x=>api=x};
 vm.runInNewContext(source.replace(end,'expose({question,earned,graded,mcqFor});'+end),sandbox);
 const v6={paperVersion:6,grades:{'23-0':3,'23-1':4,'23-2':4,'23-3':4}};
 assert.equal(api.question(v6,23),bank.frq[3]);
 assert.equal(api.earned(v6,23),15);assert(api.graded(v6,23));
 delete v6.grades['23-3'];assert.equal(api.earned(v6,23),11);assert(!api.graded(v6,23));
 for(const paperVersion of [4,5]){
  const old={paperVersion,grades:{'23-0':8,'23-1':6}};
  assert.equal(api.question(old,23),bank.previousHoist);
  assert.equal(api.earned(old,23),14);assert(api.graded(old,23));
  assert.equal(api.mcqFor(old),paperVersion===4?bank.previousMCQ:bank.mcq);
 }
 const rotation={paperVersion:4,previousRotation:true,grades:{'23-0':3,'23-1':4,'23-2':3,'23-3':3,'23-4':2}};
 assert.equal(api.question(rotation,23),bank.previousRotation);
 assert.equal(api.earned(rotation,23),15);assert(api.graded(rotation,23));
 console.log(isEnglish?'EN':'ZH','FRQ4 QQT and historical score compatibility passed');
}
