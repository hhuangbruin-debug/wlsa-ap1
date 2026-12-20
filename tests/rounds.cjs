// Run with node tests/rounds.cjs after building. Exercise the shipped runtime
// in both locales using disposable browser storage, including a full reload.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=['icons','data','runtime'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n');
const noop=()=>{};
for(const lang of ['zh','en']){
 const saved=new Map();
 const store={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)};
 const location={href:'https://example.org/?lang='+lang,hash:'#practice',replace:noop};
 function launch(){
  const root={focus:noop},dialog={open:false,setAttribute:noop,close(){this.open=false}},listeners={};
  let test;
  const document={documentElement:{},querySelector:s=>s==='main'?root:s==='dialog'?dialog:s==='#lab'||s[0]==='.'||s[0]==='['?null:{setAttribute:noop},
   querySelectorAll:()=>[],addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),hasFocus:()=>true};
  const runtime=source.replaceAll('return {view,inReader,',()=>`expose({current,render,study,frqGuides,saveDraft,choose,strike,start,answered,referencePanel,calcValue,submitRound,markFRQ,navigate,byId,saveCurrent,question});return {view,inReader,`);
  vm.runInNewContext(runtime,{URL,console,location,document,window:{localStorage:store,sessionStorage:store,addEventListener:noop,scrollTo:noop,confirm:()=>true},
   localStorage:store,sessionStorage:store,history:{replaceState(a,b,c){location.hash=c}},requestAnimationFrame:noop,cancelAnimationFrame:noop,setTimeout:noop,clearTimeout:noop,expose:x=>test=x});
  const visit=h=>{location.hash='#'+h;test.render();return root.innerHTML};
  const click=(act,props={})=>{
   const button={dataset:{act,...props},tagName:'BUTTON',closest:s=>s==='button'||s==='button,a'?button:null};
   for(const fn of listeners.click)fn({target:button,preventDefault:noop});
   if(location.hash&&!location.hash.startsWith('#'))visit(location.hash);
  };
  return {...test,visit,click,html:()=>root.innerHTML}
 }
 const topicRef='3.4';
 const probe=launch();
 const pool=[...probe.byId.values()].filter(q=>q.ref===topicRef||Object.hasOwn(q.parts||{},topicRef));
 const seen=pool.find(q=>q.kind==='MCQ');
 saved.set('wlsa-ap1-sources-log-v1',JSON.stringify({events:[{key:seen.id,ref:topicRef,answer:seen.key,ok:true,at:Date.now()}],attempts:[]}));
 const full=launch();
 full.visit('practice/topic/t18');
 assert.equal(pool.length,28);
 assert.equal(full.current().items.length,28,'topic review should include its full question pool');
 assert.equal(new Set(full.current().items.map(e=>e.id)).size,28);
 assert(full.current().items.some(e=>e.id===seen.id),'completed questions remain available for review');
 assert.equal(full.current().items.filter(e=>full.byId.get(e.id).kind==='MCQ').length,15);
 assert.equal(full.current().items.filter(e=>full.byId.get(e.id).kind==='FRQ').length,13);
 full.start('repeat',{ref:topicRef,kind:'FRQ'});
 assert.equal(full.current().items.length,13,'the FRQ filter should still include every matching FRQ');
 saved.clear();location.hash='#practice';
 let env=launch();
 const draft=()=>{
  assert.doesNotMatch(env.html(),/ptSolution|pt-outcome|pt-verdict|class="(?:right|wrong)"|Correct answer|Scoring guide|\p{Script=Han}/u);
  assert.equal(env.study.events().length,0)
 };
 env.visit('practice/auto');
 assert.equal(env.current().items.length,5);draft();
 let a=env.current(),ids=a.items.map(e=>e.id);
 assert.equal(new Set(ids).size,5);
 const first=env.byId.get(ids[0]);
 env.choose(first.key[0]);env.click('forward');draft();
 assert.equal(env.current().index,1);env.click('back');
 assert.equal(env.current().current.id,first.id);assert.equal(env.current().current.answer,first.key[0]);
 assert(a.items.every(item=>item.elimination));env.strike(first.key[0]);assert.equal(env.current().current.answer,'');
 env.current().current.note='Test note';env.current().current.flag=true;env.saveCurrent();
 env.click('check');draft();assert.match(env.html(),/Check Your Work/);
 env.submitRound();draft();assert(!a.finished);
 env=launch();a=env.current();assert.equal(a.stage,'check');assert(a.current.flag);assert.equal(a.current.note,'Test note');
 for(const [i,e] of a.items.entries()){
  env.navigate(i);const q=env.byId.get(e.id);
  for(const c of (i===0?[...q.choices].filter(c=>!q.key.includes(c)).slice(0,q.key.length):q.key))env.choose(c);
  draft()
 }
 env.click('forward');assert.equal(a.stage,'check');draft();
 env.click('submit');assert.equal(env.study.events().length,5);assert.match(env.html(),/4 of 5 MCQs correct/);
 assert(a.items.every(e=>Number.isFinite(e.seconds)&&!Object.hasOwn(e,'ms')));
 assert(env.study.events().every(e=>Number.isInteger(e.seconds)));
 env.click('responses');assert.match(env.html(),/Correct answer/);assert.match(env.html(),/Incorrect/);
 assert.match(env.html(),/Time spent <strong>\d+ s<\/strong>/);
 const final=env.current().current.answer;env.choose(first.key[0]);assert.equal(env.current().current.answer,final);
 env.submitRound();assert.equal(env.study.events().length,5);
 const sheet=env.referencePanel();
 assert.doesNotMatch(sheet,/\p{Script=Han}|<merror|katex-error/u);
 assert.equal((sheet.match(/<summary>/g)||[]).length,8);
 assert.equal((sheet.match(/<table>/g)||[]).length,2);
 assert.equal((sheet.match(/role="img"/g)||[]).length,2);
 assert.match(sheet,/Simple Harmonic Motion, and Fluids/);
 assert.match(sheet,/Geometry and Trigonometry/);
 assert.match(sheet,/Expand All/);assert.match(sheet,/Collapse All/);
 assert((sheet.match(/<math /g)||[]).length>150);
 assert.doesNotMatch(fs.readFileSync('edition/materials/practice.css','utf8'),/\.pt-(?:choice|options-row)[^{}]*:hover/);
 assert.equal(env.calcValue('2x^2+1',true,0,3),19);
 const frq=env.byId.get('WFK-1');
 env.visit('practice/item/'+frq.id);env.saveDraft(frq,['',['br'],'  ']);env.click('forward');
 assert(!env.answered(env.current().current));env.click('submit');assert.equal(env.study.events().length,5);
 env.click('back');env.saveDraft(frq,['',['b','My response']]);env.click('forward');env.click('submit');
 assert.match(env.html(),/self-checked/);assert.equal(env.study.events().length,5);
 env.click('responses');assert.match(env.html(),/My response/);assert.match(env.html(),/ptSolution/);assert.doesNotMatch(env.html(),/contenteditable="true"/);
 env.markFRQ(false);env.markFRQ(true);assert.equal(env.study.events().length,6);
 env.study.revoke(a.uid);env.study.revoke(a.uid);assert.equal(env.study.events().length,1);assert(env.study.attempt(a.uid).revoked);
 env=launch();assert.equal(env.study.events().length,1);
 env.visit('practice/record/'+a.uid);assert.match(env.html(),/Attempt revoked/);
 env.click('retry');assert.equal(env.current().items.length,5);assert.equal(env.current().current.answer,undefined);assert(!env.current().current.flag);
 assert.equal(env.current().current.note,undefined);
 const two=[...env.byId.values()].find(q=>q.key.length===2);
 env.visit('practice/item/'+two.id);env.choose(two.key[0]);assert(!env.answered(env.current().current));
 env.choose(two.key[1]);assert(env.answered(env.current().current));
 // Topic 2.8 includes both formats. Feedback must wait for both.
 env.visit('practice/topic/t13');
 const mixed=env.current(),frIndex=mixed.items.findIndex(e=>env.byId.get(e.id).kind==='FRQ');
 assert(frIndex>0);
 for(let i=0;i<frIndex;i++){
  env.navigate(i);for(const c of env.byId.get(mixed.current.id).key)env.choose(c)
 }
 env.navigate(frIndex);assert.match(env.html(),/Section II/);assert.doesNotMatch(env.html(),/ptSolution|pt-eliminate|Correct answer/);
 env.click('check');env.submitRound();assert.equal(env.study.events().length,1);
 for(let i=frIndex;i<mixed.items.length;i++){
  env.navigate(i);env.saveDraft(env.byId.get(mixed.current.id),'Free response '+i)
 }
 env.navigate(0);assert.equal(mixed.current.answer,env.byId.get(mixed.current.id).key);
 env.click('check');env.click('submit');assert.equal(env.study.events().length,1+frIndex);
 assert.match(env.html(),/self-checked/);
 // Check the full submitted view for every item under either site language.
 for(const q of env.byId.values()){
  env.visit('practice/item/'+q.id);
  const a=env.current();
  Object.assign(a.current,q.kind==='MCQ'?{answer:q.key,key:q.key,ok:true}:{draft:'My response'});
  a.current.graded=true;
  a.finished=true;
  a.stage='feedback';
  const review=env.question(a);
  assert.doesNotMatch(review,/\p{Script=Han}|<merror|katex-error/u,q.id+' review');
  assert.match(review,q.kind==='MCQ'?/Correct answer/:/Your response/,q.id);
  if(q.kind==='FRQ'){
   const [screen,print]=review.split('<div class="pt-print">');
   const parts=Object.keys(q.positions||{single:true});
   for(const output of [screen,print]){
    assert.deepEqual([...output.matchAll(/data-guide-part="(\w+)"/g)].map(m=>m[1]),parts,q.id);
    assert.equal((output.match(/<h4>Example Response<\/h4>/g)||[]).length,parts.length,q.id);
    assert.equal((output.match(/class="sg-instruction"/g)||[]).length,parts.length,q.id);
    assert.equal((output.match(/class="sg-description"/g)||[]).length,parts.length,q.id);
    assert.equal((output.match(/class="sg-highlight"/g)||[]).length,parts.length,q.id);
    assert.match(output,/Unofficial practice rubric/);
    assert.doesNotMatch(output,/undefined|\$\$|<merror/);
   }
   const max=(screen.match(/data-criterion=/g)||[]).length;
   assert(max>=parts.length&&screen.includes('0 / '+max+' points · Not self-checked</output>'),q.id);
   assert.equal((screen.match(/data-view-score=/g)||[]).length,max+parts.length,q.id);
   assert.equal((print.match(/class="sg-box"/g)||[]).length,max,q.id);
   assert.match(screen,/<details class="sg-original">/);
   assert.match(screen,/class="pt-work pt-self-check"/,q.id);
   assert.match(screen,/aria-label="Submitted response"/,q.id);
   assert.match(screen,/aria-label="Scoring guide"/,q.id);
   assert(screen.indexOf('aria-label="Your submitted work"')<screen.indexOf('id="ptSolution"'),q.id);
   assert.doesNotMatch(print,/data-criterion|data-view-score|local-practice\/slices/);
  }
  assert(!review.includes('contenteditable="true"'),q.id+' unlocked review')
 }
 console.log(lang,'delayed release, navigation, resume, select-two, FRQ, grading and revocation passed');
 // A full graph set can be resumed without disturbing the other practice sources.
 saved.clear();location.hash='#practice';env=launch();
 assert.match(env.visit('practice/bank/graphs'),/Practice all 8/);
 env.click('graphs');env.visit('practice/round');
 assert.equal(env.current().items.length,8);
 const expected={'GR-01':'C','GR-02':'B','GR-03':'D','GR-04':'A',
                 'GR-05':'A','GR-06':'D','GR-07':'B','GR-08':'C'};
 assert.deepEqual(Array.from(env.current().items,e=>e.id).sort(),Object.keys(expected));
 env.choose(expected[env.current().current.id]);env.click('forward');draft();
 env.visit('practice/bank/wb');env.visit('practice/bank/graphs');env.visit('practice/round');
 assert.equal(env.current().index,1);
 for(let i=1;i<8;i++){
  assert.equal(env.current().current.elimination,true);
  env.choose(expected[env.current().current.id]);env.click('forward');draft()
 }
 assert.equal(env.current().stage,'check');
 env.click('submit');assert.equal(env.study.events().length,8);
 assert(env.study.events().every(e=>e.ok));
 console.log(lang,'graph practice, source switching and full submission passed');
 // Exercise the actual selector, delayed scoring and both render paths, independently of the bank keys.
 saved.clear();location.hash='#practice';env=launch();
 for(const [id,key] of [['WP-15','B'],['WE-35','C'],['WS-19','A']]){
  for(const letter of 'ABCD'){
   const prompt=env.visit('practice/item/'+id);
   assert.doesNotMatch(prompt,/pt-derivation|ptSolution|Correct answer|class="right"/);
   if(id==='WP-15'){
    assert.match(prompt,/FALSE/);assert.doesNotMatch(prompt,/Which TWO/);
    assert.match(prompt,/less massive car/);
   }
   env.click('forward');env.submitRound();assert(!env.current().finished);
   env.click('back');env.choose(letter);env.click('forward');env.click('submit');
   const item=env.current().items[0];
   assert.equal(item.answer,letter);assert.equal(item.key,key);assert.equal(item.ok,letter===key);
   env.click('responses');
   const [review,print]=env.html().split('<div class="pt-print">');
   for(const panel of [review,print])assert.match(panel,/pt-derivation[\s\S]*?<math /);
   assert.match(review,/Original (scoring guide|workbook pages)/);
   assert.doesNotMatch(print,/local-practice\/slices/);
   assert(review.includes('Correct answer <strong>'+key+'</strong>'));
   assert.match(review,/Time spent <strong>\d+ s<\/strong>/);
   assert.match(review,letter===key?/Your answer · Correct/:/Your answer · Incorrect/);
   if(letter!==key)assert.match(review,/<span class="pt-choice-result">Correct answer<\/span>/);
   assert(Number.isFinite(item.seconds)&&!Object.hasOwn(item,'ms'));
  }
 }
 env=launch();assert.equal(env.study.events().length,12);
 assert.equal(env.study.events().filter(e=>e.ok).length,3);
 const pairs=[...env.byId.values()].filter(q=>q.key?.length===2);
 assert.equal(pairs.length,9);
 for(const q of pairs){
  env.visit('practice/item/'+q.id);
  env.choose(q.key[1]);assert(!env.answered(env.current().current));
  env.choose(q.key[0]);assert.equal(env.current().current.answer,q.key);
  env.click('forward');env.click('submit');assert(env.current().items[0].ok)
 }

 // An old event may predate saved rounds. Do not reconstruct events from attempts:
 // that would lose legacy activity or restore a revoked score.
 saved.clear();
 const logKey='wlsa-ap1-sources-log-v1';
 const items=[['WP-15','A','B'],['WE-35','C','D'],['WS-19','D','D']].map(([id,answer,key])=>
  ({id,answer,key,ok:answer===key,graded:true,ref:env.byId.get(id).ref}));
 items[1].ms=12500;
 const old={uid:'prior',finished:true,mode:'topic',items,filters:{},elapsed:42,at:1000};
 const events=items.map(e=>({key:e.id,ok:e.ok,answer:e.answer,at:1000,attempt:'prior'}));
 events.push({key:'WS-19',answer:'A',ok:false,at:2000});
 saved.set(logKey,JSON.stringify({events,attempts:[old,{...old,uid:'withdrawn',revoked:true}]}));
 const draftKey='wlsa-ap1-practice-v1-single-WP-15';
 saved.set(draftKey,JSON.stringify({uid:'prior-draft',mode:'single',stage:'check',index:0,filters:{},elapsed:0,
  items:[{id:'WP-15',ref:'4.3',answer:'B',removed:['C'],note:'retain',flag:true}]}));
 location.hash='#practice';env=launch();
 assert.equal(env.study.attempt('prior').items[1].seconds,12.5);
 assert(!Object.hasOwn(env.study.attempt('prior').items[1],'ms'));
 assert.equal(env.study.events().length,3);
 assert.deepEqual(Array.from(env.study.events(),e=>e.ok),[true,false,true]);
 assert.equal(env.study.stats().flatMap(s=>s.a).length,3);
 assert.deepEqual(Array.from(env.study.mistakes(),e=>e.key),['WS-19']);
 assert.match(env.visit('dashboard'),/Not scored|旧版题目不计分/);
 assert.match(env.visit('practice/record/prior'),/1 of 2 MCQs correct/);
 assert.match(env.html(),/1 retired question\(s\) excluded from the totals/);
 env.click('responses');assert.match(env.html(),/Your original answer/);
 assert.doesNotMatch(env.html(),/Correct answer|class="(?:right|wrong)"/);
 env.click('forward');assert.match(env.html(),/Correct answer <strong>C/);assert.match(env.html(),/answer key was corrected/);
 env.click('forward');assert.match(env.html(),/Correct answer <strong>A/);
 env.visit('practice/item/WP-15');env.submitRound();
 assert(!env.current().finished);
 assert.equal(env.current().current.previousDraft.answer,'B');
 assert(!env.current().current.answer);assert(!env.current().current.removed);
 assert.equal(env.current().current.note,'retain');assert(env.current().current.flag);
 env.click('back');env.choose('B');env=launch();
 assert.equal(env.current().current.answer,'B');
 env.click('forward');env.click('submit');env=launch();
 assert.equal(env.study.events().length,4);
 assert.equal(env.study.events().at(-1).ok,true);
 const [wp,we,ws]=env.study.attempt('prior').items;
 assert(wp.unscored);assert.equal(wp.answer,'A');assert.equal(wp.ok,false);
 assert.equal(we.originalKey,'D');assert.equal(we.originalOk,false);
 assert.equal(ws.originalOk,true);assert.equal(ws.key,'A');
 assert.equal(JSON.parse(saved.get(logKey)).events.length,5);
 env.study.revoke('prior');env=launch();assert.equal(env.study.events().length,2);
 assert(env.study.attempt('withdrawn').revoked);
 console.log(lang,'workbook corrections, archived scores, drafts and all nine select-two items passed');
 // Workbook letter gaps changed, but choice order and saved scores must not.
 for(const [id,oldLetters,oldKey,key] of [['WK-5','ABCE','C','C'],['WK-26','BCDE','C','B'],['WD-8','ABDE','D','C']]){
  const ref=env.byId.get(id).ref;
  for(const [i,letter] of [...'ABCD'].entries()){
   saved.clear();
   const answer=oldLetters[i],ok=letter===key;
   const item={id,ref,answer,key:oldKey,ok,graded:true};
   saved.set(logKey,JSON.stringify({attempts:[{uid:'old',mode:'single',finished:true,items:[item]}],
    events:[{key:id,answer,ok,at:1000,attempt:'old'}]}));
   saved.set('wlsa-ap1-practice-v1-single-'+id,JSON.stringify({uid:'resume',mode:'single',stage:'answer',index:0,
    items:[{id,ref,answer,removed:[oldLetters[(i+1)%4]],note:'keep'}]}));
   location.hash='#practice/item/'+id;env=launch();
   const step=env.current().current;
   assert.equal(step.answer,letter);assert.equal(step.removed[0],'ABCD'[(i+1)%4]);assert.equal(step.note,'keep');
   env.choose(letter);env=launch();assert.equal(env.current().current.answer,letter);
   env.click('forward');env.click('submit');env=launch();env.click('responses');
   for(const uid of ['old','resume']){
    const result=env.study.attempt(uid).items[0];
    assert.equal(result.answer,letter);assert.equal(result.key,key);assert.equal(result.ok,ok);
   }
   assert.equal(env.study.events().length,2);
   assert(env.study.events().every(e=>e.key===id&&e.answer===letter&&e.ok===ok));
   for(const panel of env.html().split('<div class="pt-print">')){
    assert(panel.includes('Correct answer · '+key));
    assert.doesNotMatch(panel,/local-practice\/slices|undefined/);
   }
  }
 }
 console.log(lang,'consecutive workbook labels, saved choices, keys, eliminations and print guides passed');
 // A key correction changes the verdict, never the student's selected answer.
 for(const [id,oldKey,key] of [['WK-23','C','A'],['WK-70','B','D']]){
  const {ref,choices}=env.byId.get(id);
  for(const answer of choices){
   saved.clear();
   const item={id,ref,answer,key:oldKey,ok:answer===oldKey,graded:true};
   saved.set(logKey,JSON.stringify({attempts:[{uid:'old',mode:'single',finished:true,items:[item]}],
    events:[{key:id,answer,ok:item.ok,at:1000,attempt:'old'}]}));
   location.hash='#practice/item/'+id;env=launch();
   env.choose(answer);env.click('forward');env.click('submit');env=launch();
   const prior=env.study.attempt('old').items[0];
   assert.equal(prior.answer,answer);assert.equal(prior.key,key);assert.equal(prior.originalKey,oldKey);
   assert.equal(prior.ok,answer===key);
   if(item.ok!==prior.ok)assert.equal(prior.originalOk,item.ok);
   assert.equal(env.study.events().length,2);
   assert(env.study.events().every(e=>e.key===id&&e.answer===answer&&e.ok===(answer===key)));
  }
 }
 saved.clear();location.hash='#practice';env=launch();
 const solutions=JSON.parse(fs.readFileSync('edition/materials/workbook-solutions.json','utf8'));
 for(const id of Object.keys(solutions)){
  const q=env.byId.get(id);
  assert(q.reviewedGuide,id);
  env.visit('practice/item/'+id);
  for(const letter of q.key)env.choose(letter);
  env.click('forward');env.click('submit');env.click('responses');
  assert.equal(env.current().items[0].ok,true,id);
  const panels=env.html().split('<div class="pt-print">');
  assert.equal(panels.length,2,id);
  for(const panel of panels){
   assert(panel.includes('Correct answer · '+q.key),id);
   assert.doesNotMatch(panel,/local-practice\/slices|undefined/,id);
  }
 }
 console.log(lang,'reviewed workbook solutions, print guides and rescoring passed');
// FRQ totals are derived from validated criteria and stay separate from MCQ accuracy.
 saved.clear();location.hash='#practice';env=launch();
 const guides=JSON.parse(fs.readFileSync('edition/materials/frq-guides.json','utf8'));
 for(const [id,g] of Object.entries(guides)){
  const maximum=Object.values(g.parts).reduce((n,p)=>n+p.criteria.length,0);
  assert.equal(env.frqGuides.score({id}).maximum,maximum,id);
  const rubric=Object.fromEntries(Object.entries(g.parts).map(([key,p])=>[key,{score:p.criteria.length,checks:p.criteria.map((_,i)=>i)}]));
  const all=env.frqGuides.score({id,rubric});
  assert.equal(all.earned,maximum,id);assert(all.complete,id);
 }
 env.visit('practice/item/WFK-1');env.saveDraft(env.byId.get('WFK-1'),'My worked solution');
 env.click('forward');env.click('submit');
 const uid=env.current().uid;
 const selected=()=>env.study.attempt(uid).items[0];
 assert.equal(env.frqGuides.score(selected()).maximum,7);
 assert(!env.frqGuides.score(selected()).started);
 for(const mark of [{score:1,checks:[2]},{score:2,checks:[0,0]},{score:-1,checks:[]},
  {score:1.5,checks:[0]},{score:2,checks:[0]},{score:1,checks:[-1]},{score:1,checks:['0']}]){
  assert.equal(env.study.saveRubric(uid,'WFK-1','a',mark),false);
 }
 assert.equal(env.study.saveRubric(uid,'WFK-1','wrong',{score:0,checks:[]}),false);
 assert.equal(env.study.saveRubric('unknown','WFK-1','a',{score:0,checks:[]}),false);
 for(const [key,checks] of [['a',[0,1]],['b',[0]],['c',[0,1]],['d',[0]]]){
  assert(env.study.saveRubric(uid,'WFK-1',key,{score:checks.length,checks}));
 }
 assert.equal(env.frqGuides.score(selected()).earned,6);
 assert(env.frqGuides.score(selected()).complete);
 assert.equal(env.study.events().length,1);
 assert.equal(env.study.events()[0].earned,6);
 assert.equal(env.study.events()[0].maximum,7);
 assert.equal(env.study.stats().flatMap(s=>s.a).length,0,'FRQs must not change MCQ accuracy');
 env=launch();env.visit('practice/record/'+uid);
 assert.match(env.html(),/1 of 1 FRQs self-checked/);
 assert.match(env.html(),/class="pt-result-points">6 \/ 7/);
 env.click('responses');assert.match(env.html(),/6 <small>\/ 7 points/);
 assert(env.study.saveRubric(uid,'WFK-1','a',{score:1,checks:[0]}));
 assert.equal(env.study.events().length,1,'Edits must update the existing event');
 assert.equal(env.study.events()[0].earned,5);
 assert.match(env.visit('dashboard'),/5 \/ 7/);
 const legacy={id:'WFK-1',rubric:{a:{score:1,checks:[]}}};
 assert.equal(env.frqGuides.score(legacy).earned,0,'An old score without matching criteria cannot award points');
 env.visit('practice/record/'+uid);env.click('retry');
 env.saveDraft(env.byId.get('WFK-1'),'A second attempt');env.click('forward');env.click('submit');
 const nextUid=env.current().uid;
 assert.notEqual(nextUid,uid);
 assert(!env.frqGuides.score(env.study.attempt(nextUid).items[0]).started);
 assert(env.study.finishRubric(nextUid,'WFK-1'));
 const zero=env.frqGuides.score(env.study.attempt(nextUid).items[0]);
 assert.equal(zero.earned,0);assert.equal(zero.maximum,7);assert(zero.complete);
 assert.equal(env.study.events().length,2);
 env.study.revoke(uid);
 assert.equal(env.study.events().length,1);
 assert.equal(env.study.saveRubric(uid,'WFK-1','a',{score:2,checks:[0,1]}),false);
 assert.equal(env.study.finishRubric(uid,'WFK-1'),false);
 env=launch();env.visit('practice/record/'+nextUid);
 assert.match(env.html(),/class="pt-result-points">0 \/ 7/);
 assert.match(env.html(),/1 of 1 FRQs self-checked/);
 console.log(lang,'FRQ criteria, 6/7 partial credit, zero credit, saved edits, attempt isolation and revocation passed');

}
