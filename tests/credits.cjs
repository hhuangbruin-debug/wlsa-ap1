// The heading and print templates are also shipped in both offline editions.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const order='Victor Dong, Kenneth Yao, Silas Hao';
for(const path of ['index.html','app.js','runtime.js','classic/index.html','classic/runtime.js']){
 const html=fs.readFileSync('dist/'+path,'utf8').replace(/<\/?span[^>]*>/g,'');
 assert(html.includes(order),path);
 for(const list of html.matchAll(/(?:Victor Dong|Kenneth Yao|Silas Hao)(?:, (?:Victor Dong|Kenneth Yao|Silas Hao)){2}/g)){
  assert.equal(list[0],order,path);
 }
}
console.log('Student credits verified in both editions and print templates.');
