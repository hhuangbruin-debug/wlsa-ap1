const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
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
let images=0;
for(let ci=0;ci<source.length;ci++){
 const a=source[ci],b=destination[ci];
 assert.equal(b.id,a.id);
 assert.equal(b.pages.length,a.pages.length);
 for(let pi=0;pi<a.pages.length;pi++){
  const before=a.pages[pi],after=b.pages[pi];
  assert.equal(after.searchText,before.searchText);
  assert.equal(after.title,before.title);
  assert.equal(after.html,before.html.replaceAll('revision-figures/','revision-notes/revision-figures/').replaceAll('assets/','revision-notes/assets/'));
  for(const [,src] of after.html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){
   images++;
   assert(src.startsWith('revision-notes/'),src);
   assert(fs.statSync(path.join('dist',src)).size>0,src);
  }
  assert.equal((after.html.match(/<svg\b/g)||[]).length,(before.html.match(/<svg\b/g)||[]).length);
 }
}
assert(images>400);
const root=fs.readFileSync('dist/index.html','utf8');
assert(root.includes('revision-notes/assets/katex.min.css'));
assert(fs.readFileSync('dist/runtime.js','utf8').includes('#revision/'));
console.log('Revision notes retain all',376,'pages and',images,'image placements.');
