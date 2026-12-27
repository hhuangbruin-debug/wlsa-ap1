const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const mapFormulas=require('../edition/tools/revision_math.cjs');
const unitTypography=require('../edition/tools/revision_units.cjs');
assert.equal(unitTypography('<li><em>ω</em> = angular speed, in <em>rad</em>/<em>s</em></li>'),
 '<li><em>ω</em> = angular speed, in rad/s</li>');
assert.equal(unitTypography('<p><em>v</em> = <em>12 m</em>/<em>s</em>; acceleration in rad/s2</p>'),
 '<p><em>v</em> = 12 m/s; acceleration in rad/s²</p>');
assert.equal(unitTypography('<p>mass <em>m</em>; period <em>T</em>; in <em>m</em></p>'),
 '<p>mass <em>m</em>; period <em>T</em>; in m</p>');
const {motionTex,searchNotation,solutionText}=require('../edition/tools/revision_notation.cjs');
// Formula option labels have multiple spellings in the archived notes.
const choices={};
vm.runInNewContext(fs.readFileSync('edition/materials/v3/revision-questions.js','utf8'),choices);
for(const [source,letter,tex] of [
 [String.raw`\mathrm{A.}|\Delta x_1|`,'A',String.raw`|\Delta x_1|`],
 [String.raw`\mathbf{B.}\,|\Delta x_2|`,'B',String.raw`|\Delta x_2|`],
 [String.raw`\mathrm{A}{\cdot}{\frac12}`,'A',String.raw`{\frac12}`],
 [String.raw`\mathrm{D.{\frac{2}{3}}}`,'D',String.raw`{\frac{2}{3}}`],
 [String.raw`\mathbf{D.}\frac{1}{12}ML^2`,'D',String.raw`\frac{1}{12}ML^2`],
 [String.raw`\mathbf{A}.\ {\frac K2}`,'A',String.raw`{\frac K2}`],
 [String.raw`\text{C.}\quad L=MRv`,'C','L=MRv'],
 [String.raw`{\bf C}.\tau_B=\frac12\tau_A`,'C',String.raw`\tau_B=\frac12\tau_A`],
]){
 const parsed=choices.revisionChoiceFormula(source);
 assert.equal(parsed?.letter,letter,source);
 assert.equal(parsed?.tex,tex,source);
}
for(const source of [String.raw`\mathbf{A}`,String.raw`\mathrm{B}=2`,'A+B','D.'])assert.equal(choices.revisionChoiceFormula(source),null,source);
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
// The updated examples each share their page with older examples. Compare
// everything outside those two blocks against the original textbook.
function withoutRevision(text,number,html){
 if(!number)return text;
 const start=text.indexOf(html?'<div class="worked" id="example-4-'+number+'">':'Example 4.'+number+' Question');
 const end=number===13?text.length:text.indexOf(html?'<h3>Examiner Tips and Tricks':'Examiner Tips and Tricks',start);
 assert(start>=0&&end>start);
 return text.slice(0,start)+text.slice(end);
}
let images=0,formulas=0;
for(let ci=0;ci<source.length;ci++){
 const a=source[ci],b=destination[ci];
 assert.equal(b.id,a.id);
 assert.equal(b.pages.length,a.pages.length);
 for(let pi=0;pi<a.pages.length;pi++){
  const before=a.pages[pi],after=b.pages[pi];
  const number=a.id==='4'&&({6:5,10:13})[pi+1];
  const index=searchNotation(a.id,before.searchText,before.id);
  assert.equal(withoutRevision(after.searchText,number),withoutRevision(index,number));
  assert.equal(after.title,before.title);
  const expected=unitTypography(solutionText(before.id,before.html)).replaceAll('revision-figures/','revision-notes/revision-figures/').replaceAll('assets/','revision-notes/assets/');
  const originalHtml=withoutRevision(expected,number,true),builtHtml=withoutRevision(after.html,number,true);
  assert.equal(mapFormulas(builtHtml,formulaSource),mapFormulas(originalHtml,(tex,opts)=>formulaSource(motionTex(a.id,tex,before.id),opts)));
  assert.deepEqual([...after.html.matchAll(/<img\b[^>]*>/g)].map(m=>m[0]),[...expected.matchAll(/<img\b[^>]*>/g)].map(m=>m[0]));
  formulas+=(after.html.match(/class="katex"/g)||[]).length;
  assert(!/class="(?:base|strut|overlay|sizing |mord accent[ "])/.test(after.html),'Stale KaTeX markup in '+after.title);
  for(const [,src] of after.html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){
   images++;
   assert(src.startsWith('revision-notes/'),src);
   assert(fs.statSync(path.join('dist',src)).size>0,src);
  }
  assert.equal((builtHtml.match(/<svg\b/g)||[]).length,(originalHtml.match(/<svg\b/g)||[]).length);
 }
}
// Only calculations and derivations receive supplemental working. Original
// part letters must survive even when earlier parts have been skipped.
const katex=require('../edition/node_modules/katex');
const examples=new Set(),supplements=new Set();
const expectedParts={'1-1':'AB','1-6':'BD','1-8':'ABC','4-6':'AB','4-7':'BC','4-10':'AB',
 '4-12':'AB','4-16':'A','5-7':'A','5-9':'AB','6-9':'AB'};
let solutions=0;
for(const c of destination)for(const p of c.pages){
 const ids=[...p.html.matchAll(/id="(example-[P0-9]+-\d+)"/g)].map(m=>m[1]);
 for(const key of Object.keys(p.working||{}))assert(ids.includes(key),key);
 for(const id of ids){
  assert(!examples.has(id),id);
  examples.add(id);
  const parts=p.working?.[id];
  const letters=expectedParts[id.slice(8)]||'';
  if(!parts){assert(!letters,id);continue}
  supplements.add(id);
  assert.equal(parts.length,letters.length||1,id);
  for(const [i,part] of parts.entries()){
   solutions++;
   assert.equal(part.part,letters[i],id);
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
  }
 }
}
assert.equal(examples.size,103);
assert.equal(supplements.size,54);
assert.equal(solutions,64);
console.log(solutions,'five-step solutions checked for',supplements.size,'numbered examples.');
// Read the actual KaTeX output separately from the source comparison.
const page=(chapter,number)=>destination[chapter].pages[number-1];
for(const c of destination.slice(1,8))for(const p of c.pages){
 assert(!p.html.includes('<mi>V</mi>'),p.title);
 assert(!/V(?![a-z]{2})/.test(p.searchText),p.title);
 if(c.id==='1')assert(!/<mi>[XY]<\/mi>/.test(p.html),p.title);
}
const crumplePage=page(4,6),dart=page(4,10);
const carPrompt=crumplePage.html.split('id="example-4-5"')[1].split('class="example-answer"')[0];
assert.deepEqual([...carPrompt.matchAll(/<strong>([A-D]\.)<\/strong>/g)].map(m=>m[1]),['A.','B.','C.','D.']);
assert(!carPrompt.includes('mcq-options'));
assert(crumplePage.searchText.includes('each car’s acceleration is constant'));
assert(crumplePage.searchText.includes('10.7%')&&!crumplePage.searchText.includes('9.3 times lower'));
assert(!crumplePage.working?.['example-4-5']);
assert(dart.searchText.includes('Interval I begins at first contact'));
assert(dart.searchText.includes('The correct answer is A. Interval I only.'));
assert(!dart.searchText.includes('dart-block-string-Earth'));
assert(!dart.working?.['example-4-13']);
for(const [p,tex] of [[crumplePage,String.raw`\frac{F_Y}{F_X}=\frac{d_X}{d_Y}=\frac{1.40}{0.150}\approx9.33`],
 [dart,String.raw`\Delta p_x=-(m+M)v\ne0`]]){
 assert(p.searchText.includes(tex)&&p.html.includes(tex));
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
