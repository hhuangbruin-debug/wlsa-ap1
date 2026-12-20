const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const mapFormulas=require('../edition/tools/revision_math.cjs');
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
  assert.equal(after.searchText,before.searchText);
  assert.equal(after.title,before.title);
  const expected=before.html.replaceAll('revision-figures/','revision-notes/revision-figures/').replaceAll('assets/','revision-notes/assets/');
  assert.equal(mapFormulas(after.html,formulaSource),mapFormulas(expected,formulaSource));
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
 ['f117997f90e921a32dac.svg','15c67399254d982cdac0.svg'],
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
const directions=fs.readFileSync('dist/local-practice/figures/15c67399254d982cdac0.svg','utf8');
assert(directions.includes('Time <tspan font-style="italic">t</tspan>'));
assert(directions.includes('<tspan font-style="italic">V</tspan>'));
const cars=fs.readFileSync('dist/local-practice/figures/b4d1300cfc4fe430555f.svg','utf8');
assert(cars.includes('font-style="normal">0</tspan>'));
console.log('Revision notes retain all',376,'pages and',images,'image placements.');
