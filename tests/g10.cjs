const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=new vm.Script(['icons','data','runtime'].map(name=>fs.readFileSync('dist/'+name+'.js','utf8')).join('\n'));
const noop=()=>{}, key='wlsa-g10-prep-v1', data=new Map();
const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
function open(lang){
 const root={focus:noop}, header={}, el={setAttribute:noop};
 const location={href:'https://example.org/?lang='+lang+'#g10',hash:'#g10',replace(url){this.url=url}};
 const handlers=[];
 code.runInNewContext({
  document:{documentElement:{},querySelector:s=>s==='main'?root:s==='header'?header:s==='#lab'?null:el,querySelectorAll:()=>[],addEventListener:(type,fn)=>{if(type==='click')handlers.push(fn)}},
  window:{addEventListener:noop,scrollTo:noop,localStorage:storage,sessionStorage:storage},history:{replaceState:noop},
  URL,location,console,localStorage:storage,sessionStorage:storage,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop
 });
 assert.match(header.innerHTML,/href="#g10"/);
 function click(prep){
  const language=prep==='language';
  assert.ok((language?header:root).innerHTML.includes(language?'data-do="language"':'data-prep="'+prep+'"'),prep);
  const b={tagName:'BUTTON',dataset:language?{do:prep}:{prep}};
  const fn=handlers.find(h=>h.toString().includes('g10?.handle'));
  fn({target:{closest:()=>b}});
  return root.innerHTML;
 }
 return {root,click,location};
}
let app=open('zh');
assert.match(app.root.innerHTML,/模块地图/);
assert.equal((app.root.innerHTML.match(/未开始/g)||[]).length,6);
for(const m of 'MKFWPE'){
 const card=app.click(m);
 assert.match(card,/关键公式[\s\S]*例题[\s\S]*常见坑/);
 assert.match(card,/role="img"/);
 app.click('map');
}
app.click('M');
assert.match(app.click('startM'),/M1/);
assert.match(app.click('a1'),/答错/);
assert.match(app.click('map'),/1 \/ 4 · 进行中/);
assert.match(app.click('M1'),/整体除以/);
assert.match(app.click('next'),/M2/);
assert.match(app.click('a3'),/不确定[\s\S]*正确答案 · 5 N/);
app.click('language');
assert.match(app.location.url,/lang=en#g10/);
app=open('en');
assert.match(app.root.innerHTML,/Not sure[\s\S]*adjacent side/);
assert.match(app.click('next'),/M3/);
app.click('clear');
const solutions={M:'0120',K:'2110',F:'0221',W:'1020',P:'1021',E:'1002'};
for(const [m,solution] of Object.entries(solutions)){
 const lesson=app.click(m);
 assert.match(lesson,/Worked example/);
 assert.match(lesson,/role="img"/);
 assert.match(lesson,/aria-label=/);
 assert.match(lesson,/Common pitfall/);
 app.click('map');
 let html=app.click('start'+m);
 for(let i=0;i<4;i++){
  const id=m+(i+1);
  assert.ok(html.includes(id));
  const a=({M1:1,M2:3,P4:0})[id]??solution[i];
  html=app.click('a'+a);
  assert.match(html,/Correct answer/);
  assert.ok(html.includes(id));
  assert.doesNotMatch(html,/[一-龥]/);
  html=app.click('next');
 }
}
const result=app.root.innerHTML;
assert.match(result,/24 \/ 24 · Correct 21/);
assert.match(result,/Weakest completed modules · Math & vectors/);
assert.match(result,/Math & vectors · 2 \/ 4[\s\S]*Momentum basics · 3 \/ 4[\s\S]*Kinematics · 4 \/ 4/);
assert.match(app.click('map'),/Needs review/);
assert.match(app.root.innerHTML,/Mastered/);
app.click('results');
assert.match(app.click('retry'),/M1/);
app.click('a0');
assert.match(app.click('next'),/M2/);
app=open('en');
assert.doesNotMatch(app.root.innerHTML,/Correct answer/);
app.click('a1');
assert.match(app.click('next'),/P4/);
app.click('a1');
assert.match(app.click('next'),/All mastered/);
assert.doesNotMatch(app.root.innerHTML,/data-prep="retry"/);
const answers={E1:1,E2:0,K1:2,K2:1,F1:0,F2:3,W1:1,W2:0};
data.set(key,JSON.stringify({step:8,answers}));
app=open('zh');
assert.match(app.root.innerHTML,/8 \/ 24 · 答对 7/);
assert.match(app.click('startE'),/E3/);
assert.deepEqual(JSON.parse(data.get(key)).answers,answers);
app.click('map');
assert.match(app.click('F2'),/正确答案 · 右，左/);
app.click('clear');
assert.ok(!data.has(key));
app.click('startE');
app.click('a1');
app.click('save');
assert.ok(!data.has(key));
assert.match(app.click('language'),/Ohm’s law/);
assert.match(app.click('next'),/E2/);
app.click('a0');
assert.ok(!data.has(key));
app=open('zh');
assert.match(app.root.innerHTML,/0 \/ 24/);
for(const [m,solution] of Object.entries(solutions)){
 app.click('start'+m);
 for(const a of solution){
  assert.match(app.click('a'+a),/正确答案/);
  app.click('next');
 }
}
assert.match(app.root.innerHTML,/全部已掌握/);
app.click('clear');
console.log('G10 bilingual placement prep passed');

// All sixteen distractors have specific explanations. A student who abstains
// should see the worked solution without a guess about their misconception.
const ids=['E1','E2','K1','K2','F1','F2','W1','W2'];
const correct=[1,0,2,1,0,2,1,0];
for(const lang of ['en','zh']){
 const reasons=new Set();
 for(const pick of [0,1,2,3]){
  const answers=Object.fromEntries(ids.map((id,i)=>[id,pick<2?[0,1,2].filter(c=>c!==correct[i])[pick]:pick===2?correct[i]:3]));
  data.set(key,JSON.stringify({page:'quick',step:8,answers}));
  const html=open(lang).root.innerHTML;
  const matches=[...html.matchAll(/<span class="prep-reason">([^<]+)<\/span>/g)];
  assert.equal(matches.length,pick<2?8:0);
  assert.doesNotMatch(html,/undefined|NaN/);
  assert.equal((html.match(/<details open>/g)||[]).length,pick===2?0:8);
  for(const [,text] of matches){
   assert.equal(/[\u4e00-\u9fff]/.test(text),lang==='zh');
   reasons.add(text);
  }
 }
 assert.equal(reasons.size,16);
}
console.log('G10 review verified for every option in both languages');

// Enter a module after the quick quiz, then resume with no duplicate questions.
data.clear();
app=open('en');
app.click('resume');
app.click('a1');
app.click('a0');
assert.match(app.click('results'),/2 \/ 8 answered/);
assert.match(open('zh').root.innerHTML,/2 \/ 8 已作答/);
data.set(key,JSON.stringify({...JSON.parse(data.get(key)),page:'map'}));
app=open('en');
assert.match(app.root.innerHTML,/2 \/ 24 · Correct 2/);
assert.match(app.click('startE'),/data-question-id="E3"/);
app.click('a0');
app.click('map');
assert.match(app.click('resume'),/data-question-id="K1"/);
assert.deepEqual(JSON.parse(data.get(key)).answers,{E1:1,E2:0,E3:0});
app.click('clear');
console.log('G10 shared progress across the quick quiz and full bank passed');
