const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const src=['icons','data','runtime'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8')).join('\n');
assert(!/AP Classroom|Progress Checks?|raw\.githubusercontent\.com/i.test(src));
const noop=()=>{};
for(const lang of ['zh','en']){
 const root={focus:noop},el={setAttribute:noop}, storage={getItem:()=>null,setItem:noop};
 const location={href:'https://example.org/?lang='+lang,hash:'#home',replace(s){this.target=s}};
 let render,questions;
 vm.runInNewContext(src.replace(/^render\(\);$/gm, 'expose(render,PRACTICE);render();'),{
   document:{documentElement:{},querySelector:s=>s==='main'?root:s==='#lab'?null:el,querySelectorAll:()=>[],addEventListener:noop},
   window:{addEventListener:noop,scrollTo:noop,localStorage:storage,sessionStorage:storage},history:{replaceState:noop},
   URL,location,console,localStorage:storage,sessionStorage:storage,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop,
   expose(fn,bank){render=fn;questions=bank;
     assert.equal(bank.filter(q=>q.src==='wb').length,326);
     assert.equal(bank.filter(q=>q.src!=='wb').length,40);
     assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
     assert.equal(new Set(bank.filter(q=>q.kind==='MCQ').map(q=>q.ref)).size,43);},
 });
 assert(root.innerHTML.includes('V3.0'));
 function visit(hash){location.hash='#'+hash;render();assert(root.innerHTML.length>50,hash);return root.innerHTML}
 for(const hash of ['practice','dashboard','concepts','models','saved','guide','formulas','practice/wrong','mock']) visit(hash);
 for(const [key,n] of [['u',8],['t',43],['m',28]])for(let i=1;i<=n;i++)visit(key+i);
 for(const q of questions){
  const html=visit('practice/item/'+q.id);
  assert.doesNotMatch(html,/\p{Script=Han}/u,q.id+' localized reader text under '+lang);
  assert(html.includes('class="pt-work" lang="en"')&&html.includes('Mark for Review'));
  assert.doesNotMatch(html,/class="pt-repaired"/,q.id+' workbook callout in practice or print');
  const visible=html.split('<div class="pt-print">')[0];
  assert(visible.includes('data-reading="stem"'),q.id+' missing typeset stem');
  assert(visible.includes('class="pt-line"'),q.id+' missing native text');
  assert(!visible.includes('class="pt-slices'),q.id+' showed an uncut page');
  assert(!/AP Physics (?:Free Response|Multiple Choice) Practice|\(modified\)|\b(?:19|20)\d\dB\d|local-practice\/slices\//i.test(visible),q.id+' workbook header or scan');
  for(const [,image] of visible.matchAll(/<img [^>]*src="(local-practice\/figures\/[^"]+)"/g))assert(fs.existsSync('dist/'+image),image);
  assert(!visible.includes('pt-fragments')&&!visible.includes('[[choice|'),q.id+' unfinished text');
  assert(html.split('<div class="pt-print">')[1].includes('data-reading="stem"'),q.id+' missing print text');
  for(const part of Object.keys(q.positions||{}))
   assert(visible.includes('data-question-part="'+part+'"'),q.id+' missing part '+part);
  for(const [,alt] of visible.matchAll(/<img [^>]*alt="([^"]*)"/g))assert(alt.trim(),q.id+' diagram needs alt text');
  assert(!/Questions?\s+\d+\s*[–-]\s*\d+/i.test(html),q.id+' fixed workbook numbering');
  if(q.id==='WK-12'){
   const times=[...visible.matchAll(/<math [^>]*>(.*?)<\/math>/gs)].map(m=>m[1].replace(/<[^>]*>|\s/g,''));
   assert(times.includes('t=0s')&&times.includes('t=40s'),'typeset time with units');
   assert(visible.includes('Car Y is behind car X.')&&visible.includes('the areas under both curves are equal'));
   assert(visible.includes('<math ')&&visible.includes('<msub>'));
   assert(!visible.includes(q.q.at(-1)[0]+'.webp'),'text-only page loaded as a scan')
  }
  if(q.id==='WFK-1')assert(visible.includes('the sprinter’s constant acceleration'));
  if(q.id==='WFP-5')assert(visible.includes('<table>')&&visible.includes('<th scope="col">'));
  assert(!visible.includes('id="ptSolution"'),q.id+' showed the guide early');
  if(q.kind==='MCQ'){
   assert.match(q.choices,/^ABCDE?$/,q.id+' consecutive choices');
   if(q.id==='WK-51')assert.equal(q.choices,'ABCDE');
   assert.equal([...html.matchAll(/class="pt-static-choice"><b>\(([A-E])\)/g)].map(m=>m[1]).join(''),q.choices,q.id+' print order');
   const choices=[...visible.matchAll(/data-option="([A-Z])"[^>]*>([\s\S]*?)<\/button>/g)];
   assert(visible.includes('aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="true"'));
   assert.equal([...visible.matchAll(/data-strike="([A-E])"/g)].map(m=>m[1]).join(''),q.choices,q.id+' elimination by default');
   assert.doesNotMatch(visible,/data-enlarge|pt-figure-zoom|Enlarge choice/,q.id+' choice zoom');
   if(q.src==='graphs'){
    assert.match(visible,/data-act="zoom"/,q.id+' missing main graph zoom');
    if(['GR-01','GR-06','GR-07'].includes(q.id))assert(choices.every(c=>c[2].includes('<img ')),q.id);
   }
   assert.equal(choices.map(m=>m[1]).join(''),q.choices,q.id+' option order');
   for(const [,letter,content] of choices){
    assert(content.includes('data-reading="'+letter+'"'),q.id+' missing choice '+letter);
    assert(content.includes('pt-crop')||content.includes('class="pt-line"'),q.id+' empty choice '+letter)
   }
   assert(!visible.includes('pt-format'),q.id+' editor leaked into MCQ')
  }else{
   assert(visible.includes('pt-separator')&&visible.includes('data-reading="context"'),q.id+' missing split FRQ');
   if(q.id!=='WFE-2')assert(visible.includes('data-question-part="a">Part A</h2>'),q.id+' missing heading');
   if(q.id==='WFP-14'){
    assert(visible.includes('<ol class="pt-subparts" type="i">'));
    assert.equal((visible.match(/<li>/g)||[]).length,3);
    assert(visible.includes('<strong>draw</strong> and <strong>label</strong>'));
    assert(visible.includes('class="pt-caption">Figure 4</div>'));
   }
   assert(visible.includes('role="textbox"')&&visible.includes('contenteditable="true"'),q.id+' missing rich response');
   const strip=visible.indexOf('class="pt-strip"'),stem=visible.indexOf('data-reading="stem"'),box=visible.indexOf('id="ptDraft"');
   assert(strip>=0&&strip<stem&&stem<box,q.id+' unexpected FRQ order');
   assert.deepEqual([...visible.matchAll(/data-edit="(\w+)"/g)].map(m=>m[1]),
    ['bold','italic','underline','symbols','equation','cut','copy','paste','undo','redo','superscript','subscript','indent','image'])
  }
 }
 assert.doesNotMatch(visit('practice'),/\p{Script=Han}/u,'English practice overview');
 assert.doesNotMatch(visit('practice/wrong'),/\p{Script=Han}/u,'English review queue');
 assert(visit('practice/topic/t43').includes('data-question="BP-06"'));
 const directory=visit('practice');
 assert.match(directory,/Browse individual questions · \d+ questions/);
 assert((directory.match(/class="pt-item"/g)||[]).length>5,'the unit should expose more than one short round');
 const frqDirectory=visit('practice/frq');
 assert.match(frqDirectory,/<option value="wb" selected>/);
 const frqList=frqDirectory.split('<details class="pt-question-directory" open>')[1]?.split('</details>')[0];
 assert(frqList&&frqList.includes('FRQ ·')&&!frqList.includes('MCQ ·'),'FRQ shortcut opens workbook responses');
 visit('levels/t1/2');assert(location.target.endsWith('#levels/t1/2'));
 console.log(lang,'V3 public routes passed')
}

const styles=fs.readFileSync('edition/src/styles.css','utf8');
const parity=fs.readFileSync('edition/materials/v3/original-parity.css','utf8');
const practice=fs.readFileSync('edition/materials/practice.css','utf8');
assert.match(styles,/transform 100ms ease-out/);
assert.match(styles,/prefers-reduced-motion:no-preference\)\{\s*[^{}]*:disabled[^{}]*\.hoop-grab[^{}]*\.pt-choice[^{}]*:active\{transform:scale\(\.97\)/);
assert.match(parity,/\.mx-work \.pt-choice button:active\{transform:none/);
assert.match(practice,/button\[data-option\]:enabled:not\(\.right,\.wrong,\[aria-checked=true\][^)]*\):active\{background:/);
for(const selector of ['.course-rail','body>header::before']){
 const block=parity.split(selector+'{')[1].split('}')[0];
 assert(block.includes('background:rgba(255,255,255,.72)'));
 for(const prefix of ['-webkit-',''])assert(block.includes(';'+prefix+'backdrop-filter:blur(20px) saturate(180%)'));
}
assert.match(parity,/prefers-reduced-transparency:reduce\),\(prefers-contrast:more\)\{\s*\.course-rail,body>header::before\{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none/);
