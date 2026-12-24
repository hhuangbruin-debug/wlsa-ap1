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
assert.match(app.root.innerHTML,/无需登录，练习结果不参与分班/);
assert.match(app.click('resume'),/E1/);
assert.match(app.click('a1'),/E2/);
app.click('language');
assert.match(app.location.url,/lang=en#g10/);
app=open('en');
assert.match(app.root.innerHTML,/E2/);
assert.match(app.click('a0'),/K1/);
assert.match(app.click('a3'),/K2/);
assert.match(app.click('results'),/Not attempted/);
app=open('zh');
assert.match(app.root.innerHTML,/圈出速度变号点/);
assert.match(app.click('resume'),/K2/);
for(const a of [1,0,2,1,0])app.click('a'+a);
assert.match(app.root.innerHTML,/8 \/ 8/);
assert.match(app.click('resume'),/K1/);
app.click('a2');
assert.equal((app.click('results').match(/ · 正确<\/strong>/g)||[]).length,8);
app.click('clear');
assert.ok(!data.has(key));
app.click('save');
app.click('resume');
app.click('a0');
assert.match(app.click('language'),/E2/);
assert.match(app.click('results'),/Label each branch/);
assert.ok(!data.has(key));
console.log('G10 bilingual quiz passed');
