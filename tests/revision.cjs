const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const mapFormulas=require('../edition/tools/revision_math.cjs');
const {motionTex,searchNotation,solutionText}=require('../edition/tools/revision_notation.cjs');
const formulaSource=(tex,{displayMode})=>JSON.stringify([tex,displayMode]);
const original={};
vm.runInNewContext(fs.readFileSync('revision-notes/book-data.js','utf8')
 .replace('export const chapters = ','globalThis.chapters = ')
 .replace(/export const pages = .*;\s*$/,''),original);
const built={window:{}};
vm.runInNewContext(fs.readFileSync('dist/revision-notes/data.js','utf8'),built);
const source=original.chapters,destination=built.window.REVISION_CHAPTERS;
assert.equal(source.length,10);
assert.equal(source.reduce((sum,c)=>sum+c.pages.length,0),376);
assert.equal(destination.length,source.length);
let images=0,formulas=0;
for(let ci=0;ci<source.length;ci++){
 const a=source[ci],b=destination[ci];
 assert.equal(b.id,a.id);
 assert.equal(b.pages.length,a.pages.length);
 for(let pi=0;pi<a.pages.length;pi++){
  const before=a.pages[pi],after=b.pages[pi];
  assert.equal(after.searchText,searchNotation(a.id,before.searchText,before.id));
  assert.equal(after.title,before.title);
  const expected=solutionText(before.id,before.html).replaceAll('revision-figures/','revision-notes/revision-figures/').replaceAll('assets/','revision-notes/assets/');
  assert.equal(mapFormulas(after.html,formulaSource),mapFormulas(expected,(tex,opts)=>formulaSource(motionTex(a.id,tex,before.id),opts)));
  formulas+=(after.html.match(/class="katex"/g)||[]).length;
  assert(!/class="(?:base|strut|overlay|sizing |mord accent[ "])/.test(after.html),'Stale KaTeX markup in '+after.title);
  for(const [,src] of after.html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){
   images++;
   assert(src.startsWith('revision-notes/'),src);
   assert(fs.statSync(path.join('dist',src)).size>0,src);
  }
  assert.equal((after.html.match(/<svg\b/g)||[]).length,(before.html.match(/<svg\b/g)||[]).length);
 }
}
// Each numbered example has a supplement, including the lab in Chapter 9.
const katex=require('../edition/node_modules/katex');
const supplements=new Set();
let solutions=0;
for(const c of destination)for(const p of c.pages){
 const ids=[...p.html.matchAll(/id="(example-[P0-9]+-\d+)"/g)].map(m=>m[1]);
 assert.deepEqual(Object.keys(p.working||{}),ids);
 for(const id of ids){
  assert(!supplements.has(id),id);
  supplements.add(id);
  const parts=p.working[id];
  assert(parts.length,id);
  for(const [i,part] of parts.entries()){
   solutions++;
   assert.equal(part.part,parts.length>1?'ABCDE'[i]:undefined,id);
   assert.equal(part.rows.length,5,id);
   assert(part.answer.trim(),id);
   for(const line of part.rows){
    if(typeof line==='string'){assert(line.trim(),id);continue}
    assert(line.length,id);
    for(const [j,tex] of line.entries()){
     assert(tex.trim(),id);
     katex.renderToString('\\displaystyle '+tex+(j<line.length-1?',':''),{strict:'error'});
    }
   }
   const key=p.html.split('id="'+id+'"')[1].split('class="worked"')[0].match(/The correct answer is\s*([A-D])/)?.[1];
   if(key)assert(part.answer.startsWith(key+'.'),id);
  }
 }
}
assert.equal(supplements.size,103);
assert.equal(solutions,132);
console.log(solutions,'five-step solutions checked for',supplements.size,'numbered examples.');
// Read the actual KaTeX output separately from the source comparison.
const page=(chapter,number)=>destination[chapter].pages[number-1];
for(const c of destination.slice(1,8))for(const p of c.pages){
 assert(!p.html.includes('<mi>V</mi>'),p.title);
 assert(!/V(?![a-z]{2})/.test(p.searchText),p.title);
 if(c.id==='1')assert(!/<mi>[XY]<\/mi>/.test(p.html),p.title);
}
for(const [p,expected] of [
 [page(5,21),[String.raw`TR=I\alpha`,String.raw`a=\frac{mg}{m+\tfrac12 M}`]],
 [page(6,6),[String.raw`\omega_f=\omega+\alpha t`,
  String.raw`\bar P_{\rm wheel}=\frac{\Delta K_{\rm rot}}{t}=-\frac{I\omega^2}{2t}`,
  String.raw`\bar P_{\rm dissipated}=-\bar P_{\rm wheel}=\frac{I\omega^2}{2t}`]]
]){
 const formulas=[];
 mapFormulas(p.html,tex=>{formulas.push(tex);return ''});
 for(const tex of expected)assert(formulas.includes(tex)&&p.searchText.includes(tex),tex);
}
assert(page(6,6).html.includes('The braking torque does negative work on the wheel.'));
for(const n of [4,27]){
 const {html,searchText}=page(1,n);
 assert(searchText.includes('v_x=v_{x0}+a_xt'));
 for(const sub of ['<mi>v</mi><mi>x</mi>','<mi>v</mi><mrow><mi>x</mi><mn>0</mn></mrow>','<mi>a</mi><mi>x</mi>'])
  assert(html.includes('<msub>'+sub+'</msub>'),sub);
}
assert(page(1,56).searchText.includes('v={\\sqrt{239'));
assert(page(1,56).searchText.includes('v\\,=\\,258'));
assert(page(4,6).searchText.includes('F_X')&&page(4,6).searchText.includes('F_Y'));
assert(page(5,20).searchText.includes('v_t=r\\omega'));
assert(page(5,20).searchText.includes('a_t=r\\alpha'));
assert(page(6,14).searchText.includes('\\omega\\sum_i m_i r_i^2'));
assert(page(8,16).html.includes('<mi>V</mi>')&&page(8,16).html.includes('<mi>v</mi>'));
assert(images>400);
assert.equal(formulas,3365);
assert.deepEqual(fs.readFileSync('dist/revision-notes/assets/katex.min.css'),
 fs.readFileSync('edition/node_modules/katex/dist/katex.min.css'),'Reader and editor must use the renderer’s stylesheet');
// Every accessible square root must be paired with a visible KaTeX radical.
for(const file of ['data.js','classic/data.js','revision-notes/data.js']){
 const data=fs.readFileSync('dist/'+file,'utf8').replaceAll('\\"','"');
 const roots=(data.match(/<msqrt\b/g)||[]).length;
 assert(roots>0);
 assert.equal((data.match(/class="mord sqrt\b/g)||[]).length,roots,'Unpaired square root in '+file);
}
const root=fs.readFileSync('dist/index.html','utf8');
assert(root.includes('revision-notes/assets/katex.min.css'));
assert(fs.readFileSync('dist/runtime.js','utf8').includes('#revision/'));
const release=JSON.parse(fs.readFileSync('dist/release.json','utf8')).release;
assert.notEqual(release,'3a66c114aa4e5096');
assert(root.includes(`data-release="${release}"`));
assert(root.includes(`data.js?v=${release}`));
const practiceData=fs.readFileSync('dist/data.js','utf8');
const correctedFigures=[
 ['2d3a83c58bfbf7a888aa.svg','b4d1300cfc4fe430555f.svg'],
 ['f117997f90e921a32dac.svg','8fd1a8f66504cb761667.svg'],
 ['faedd91f9f48f482f734.svg','78a6b522030b2eccc682.svg'],
];
for(const [oldName,newName] of correctedFigures){
 assert(!practiceData.includes(oldName),oldName);
 assert(practiceData.includes(newName),newName);
 assert(!fs.existsSync(path.join('dist/local-practice/figures',oldName)),oldName);
 assert(fs.statSync(path.join('dist/local-practice/figures',newName)).size>0,newName);
}
const threeCars=fs.readFileSync('dist/local-practice/figures/78a6b522030b2eccc682.svg','utf8');
assert.equal((threeCars.match(/font-style="normal">[0-5]<\/tspan>/g)||[]).length,18);
const directions=fs.readFileSync('dist/local-practice/figures/8fd1a8f66504cb761667.svg','utf8');
assert(directions.includes('Time <tspan font-style="italic">t</tspan>'));
assert.equal(directions.split('<tspan font-style="italic">v</tspan>').length-1,2);
assert(!practiceData.includes('15c67399254d982cdac0.svg'));
const practice=JSON.parse(fs.readFileSync('edition/materials/practice-text.json'));
assert(practice['WK-14'].stem.includes('\\mathbf{v}_1'));
assert(practice['WE-5'].stem.includes('$v$'));
assert(Object.values(practice['WE-5'].choices).every(choice=>choice.includes('mv')));
for(const n of [2,8])assert(page(6,n).searchText.includes('\\omega={\\frac{v}{r}}'));
const cars=fs.readFileSync('dist/local-practice/figures/b4d1300cfc4fe430555f.svg','utf8');
assert(cars.includes('font-style="normal">0</tspan>'));
console.log('Revision notes retain all',376,'pages and',images,'image placements.');
