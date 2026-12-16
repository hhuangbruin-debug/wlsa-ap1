const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const src=['icons','data','runtime'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8')).join('\n');
assert(!/AP Classroom|Progress Checks?|raw\.githubusercontent\.com/i.test(src));
const noop=()=>{};
for(const lang of ['zh','en']){
 const root={focus:noop},el={setAttribute:noop}, storage={getItem:()=>null,setItem:noop};
 const location={href:'https://example.org/?lang='+lang,hash:'#home',replace(s){this.target=s}};
 let render;
 vm.runInNewContext(src.replace(/^render\(\);$/gm, 'expose(render,PRACTICE);render();'),{
   document:{documentElement:{},querySelector:s=>s==='main'?root:s==='#lab'?null:el,querySelectorAll:()=>[],addEventListener:noop},
   window:{addEventListener:noop,scrollTo:noop,localStorage:storage,sessionStorage:storage},history:{replaceState:noop},
   URL,location,console,localStorage:storage,sessionStorage:storage,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop,
   expose(fn,bank){render=fn;assert.equal(bank.length,326);assert(bank.every(q=>q.src==='wb'));},
 });
 assert(root.innerHTML.includes('V3.0'));
 function visit(hash){location.hash='#'+hash;render();assert(root.innerHTML.length>50,hash);return root.innerHTML}
 for(const hash of ['practice','dashboard','concepts','models','saved','guide','formulas','practice/wrong','mock']) visit(hash);
 for(const [key,n] of [['u',8],['t',43],['m',28]])for(let i=1;i<=n;i++)visit(key+i);
 for(const q of JSON.parse(fs.readFileSync('edition/workbook.json'))){
  const html=visit('practice/item/'+q.id);
  const visible=html.split('<div class="pt-print">')[0];
  for(const [key] of q.q)assert(visible.includes(key+'.webp'),q.id+' missing scan');
  assert(!visible.includes('id="ptSolution"'),q.id+' showed the guide early');
  if(q.kind==='MCQ'){
   const choices=[...visible.matchAll(/data-option="([A-Z])"[^>]*>([\s\S]*?)<\/button>/g)];
   assert.equal(choices.map(m=>m[1]).join(''),q.choices,q.id+' option order');
   for(const [,letter,content] of choices){
    assert(content.includes('pt-crop')||content.includes('<span lang="en">'),q.id+' missing choice '+letter)
   }
  }else assert(visible.includes('id="ptDraft"'),q.id+' missing response field')
 }
 assert(visit('practice/topic/t43').includes('levels/t43/1'));
 visit('levels/t1/2');assert(location.target.endsWith('#levels/t1/2'));
 console.log(lang,'V3 public routes passed')
}
