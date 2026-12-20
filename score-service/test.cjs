// Exercise score validation and ordering without a real store or student data.
const assert=require('node:assert/strict');
let row,etag=0;
const blob=require.resolve('@vercel/blob');
require.cache[blob]={exports:{
 async get(path,opts){
  assert.deepEqual(opts,{access:'private',useCache:false});
  return row?{stream:JSON.stringify(row),blob:{etag}}:null;
 },
 async put(path,body,opts){
  assert.equal(path,'final-scores/'+sample.id+'.json');
  assert.equal(opts.access,'private');
  if(row)assert.equal(opts.ifMatch,etag);
  else assert.equal(opts.allowOverwrite,false);
  row=JSON.parse(body);
  etag++;
 }
}};
const handler=require('./api/final-score.js');
const host='wlsa-ap1-olive.vercel.app',headers={host,origin:'https://'+host,'content-type':'application/json'};
const sample={id:crypto.randomUUID(),nickname:'Alex',surname:'Chen',correct:12,frq:[null,null,null,null],timedOut:false,revision:0};
async function send(expected,changes={},over={}){
 let code;
 await handler({method:'POST',headers,body:{...sample,...changes},...over},{setHeader(){},status(n){code=n;return this},end(){}});
 assert.equal(code,expected);
}
(async()=>{
 await send(405,{},{method:'GET'});
 await send(403,{},{headers:{...headers,origin:'https://other.invalid'}});
 await send(400,{id:'bad'});await send(400,{surname:''});await send(400,{frq:[12,16,11,9]});
 await send(400,{correct:21});await send(400,{nickname:'=1'});
 await send(204,{answers:['C']});
 assert.equal(row.total,null);
 assert.equal(row.mcq,24);
 assert.equal(row.answers,undefined);
 await send(204,{revision:2,frq:[15,14,13,0]});
 await send(204,{revision:1});await send(409,{correct:19,revision:3});
 assert.equal(row.total,66);assert.equal(row.fullName,'Alex Chen');
 assert.equal(etag,2);
 console.log('Private records, validation, pending scores, zero marks and revision order passed');
})();
