// Run after python3 build.py. Exercise the shipped mock grader in both languages.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=['local-exam-library/questions','icons','data','runtime']
 .map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n');
const noop=()=>{};
// Audited fixed papers, in printed order. Do not derive these from the grader.
const keys={
 A:'CDDCDBAABCBCACBBADDCDADBBDCDCBDBABACAACBCA',
 B:'ABDDCCDCCBDDBCABDAACBCABDABDBAACCADABCCDBA',
 C:'DDAACCACDDCDDBABBDCADBACACBCDABABDACBCBABC',
 D:'ADACCABDADACBCBBDCCADDBBACCBDBAADADCCBABDD',
 E:'ACBCBCCADACBBCACAADBCADCDADBDBADBBDDACBCDA',
 F:'CBCDABBDDCCDDADBCADCAACBABCCBAADCADDCBBDBA',
 G:'CADDCBCCAADABCBCDDCDBDABABAADACBDBCCBCBADC',
 H:'DACCBABDBBABADCDCADCBCDADCCDBCBDAACBDABBCC'
};
for(const lang of ['en','zh']){
 const root={focus:noop},el={setAttribute:noop},saved=new Map();
 const store={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)};
 let exam;
 vm.runInNewContext(source.replaceAll('return {view,mount,unmount,testing,blocksAI}',()=>{
  return 'expose({forms,bank,reviewItem,reviewGuide,mockGuideCorrections,grade(s){a=s;finish(100);return total(log[0])}});return {view,mount,unmount,testing,blocksAI}';
 }),{
  document:{documentElement:{},querySelector:s=>s==='main'?root:s==='#lab'?null:el,querySelectorAll:()=>[],addEventListener:noop},
  window:{addEventListener:noop,scrollTo:noop,localStorage:store,sessionStorage:store},history:{replaceState:noop},
  URL,location:{href:'https://example.org/?lang='+lang,hash:'#home',replace:noop},console,
  localStorage:store,sessionStorage:store,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop,
  expose:e=>exam=e
 });
 const {forms,bank,reviewItem,reviewGuide,mockGuideCorrections}=exam;
 assert.equal(forms.filter(f=>f.id!=='Mix').length,8);
 for(const [id,answers] of Object.entries(keys)){
  const form=forms.find(f=>f.id===id);
  assert.equal(form.mcq.length,42);assert.equal(form.frq.length,4);
  const s={id,uid:'audit-'+id,mode:'both',
   mcq:form.mcq.map((id,j)=>({id,answer:answers[j],removed:[]})),
   frq:form.frq.map((id,j)=>({id,points:[10,12,10,8][j]}))};
  assert.equal(exam.grade(s),'100%',id);
  s.mcq.forEach((e,j)=>{
   const html=reviewItem(s,0,j);
   assert(e.correct,e.id);
   assert(html.includes('Correct answer <b>'+answers[j]+'</b>'),e.id);
   assert.equal((html.match(/class="right"/g)||[]).length,1,e.id);
   assert.equal((html.match(/data-option="/g)||[]).length,bank.get(e.id).choices.length,e.id);
  });
  s.frq.forEach((e,j)=>{
   const q=bank.get(e.id),html=reviewItem(s,1,j);
   assert(html.includes(' / '+e.points+'</label>'),e.id);
   if(q.local)assert.equal(q.points,e.points);
   else assert.equal([...html.matchAll(/\) (\d+) pts? ·/g)].reduce((n,row)=>n+Number(row[1]),0),e.points,e.id);
  });
  for(const e of s.mcq)e.answer=e.answer==='A'?'B':'A';
  assert.equal(exam.grade(s),'50%',id);
  assert(s.mcq.every(e=>!e.correct));
 }
 for(const [id,solution] of Object.entries(mockGuideCorrections)){
  const q=bank.get(id);assert(q?.local,id);
  const html=reviewGuide(q,{});
  assert(!html.includes('<img')&&!html.includes('undefined'),id);
  if(q.kind==='MCQ')assert(html.includes(solution.replaceAll('>','&gt;').replaceAll('<','&lt;')),id);
  else {
   assert.equal(solution.length,q.partPoints.length,id);
   q.partPoints.forEach((n,i)=>assert(html.includes('('+String.fromCharCode(97+i)+') '+n+' pts'),id));
   assert.equal(q.partPoints.reduce((a,b)=>a+b,0),q.points,id);
  }
 }
 for(const q of bank.values())if(q.local&&q.kind==='MCQ'){
  assert(q.choices.includes(q.key)&&q.key.length===1,q.id);
  assert.equal(Object.keys(q.options).join(''),q.choices,q.id);
  assert(reviewGuide(q,{}).length>0,q.id);
 }
 console.log(lang,'mock forms A–H, grading, review and random-bank guides passed');
}
