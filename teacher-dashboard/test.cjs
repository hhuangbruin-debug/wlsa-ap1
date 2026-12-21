const assert=require('node:assert/strict'),crypto=require('node:crypto');
const blobs=new Map();let etag=0;
require.cache[require.resolve('@vercel/blob')]={exports:{
 async get(path){const x=blobs.get(path);return x?{stream:x.body,blob:{etag:x.etag}}:null},
 async put(path,body,opts){const old=blobs.get(path);if(old&&opts.ifMatch!==undefined)assert.equal(opts.ifMatch,old.etag);if(old&&opts.allowOverwrite===false)throw Error('conflict');blobs.set(path,{body,etag:String(++etag)})},
 async list({prefix}){return {blobs:[...blobs.keys()].filter(x=>x.startsWith(prefix)).map(pathname=>({pathname}))}}
}};
require.cache[require.resolve('google-auth-library')]={exports:{OAuth2Client:class{async verifyIdToken({idToken,audience}){assert.equal(audience,'client-id');if(idToken==='bad')throw Error('bad');return {getPayload:()=>({sub:idToken,email:idToken==='teacher'?'teacher@example.test':'other@example.test',email_verified:true})}}}}};
process.env.NODE_ENV='test';process.env.GOOGLE_CLIENT_ID='client-id';process.env.TEACHER_GOOGLE_SUB='teacher';process.env.STUDENT_SHARE_CODE='test-class-code';
const submit=require('./api/submit.js'),attempts=require('./api/attempts.js'),photo=require('./api/photo.js'),config=require('./api/config.js');
const id=crypto.randomUUID(),photoId=crypto.randomUUID(),key=crypto.randomUUID()+':'+crypto.randomUUID(),origin='https://hhuangbruin-debug.github.io';
const sample={id,nickname:'Alex',surname:'Chen',revision:0,submitted:Date.now(),paperVersion:5,timedOut:false,answers:[...Array(20).fill('A'),...Array(4).fill('work')],correct:7,frq:[null,null,null,null],photos:[{id:photoId,question:1}]};
async function call(fn,{method='GET',body,auth,query={},source=origin,code='test-class-code'}={}){let status=200,data,headers={};const res={setHeader(k,v){headers[k]=v},status(n){status=n;return this},end(){return this},json(v){data=v;return this}};await fn({method,body,query,headers:{origin:source,authorization:auth||'','x-share-code':code}},res);return {status,data,headers}}
(async()=>{
 assert.equal((await call(config)).status,200);
 const production='https://wlsa-ap1.vercel.app';
 assert.equal((await call(config,{source:production})).headers['Access-Control-Allow-Origin'],production);
 assert.equal((await call(attempts,{auth:'Bearer stranger',source:production})).status,401);
 assert.equal((await call(attempts,{auth:'Bearer stranger'})).status,401);
 assert.equal((await call(attempts,{auth:'Bearer bad'})).status,401);
 assert.equal((await call(submit,{method:'POST',body:sample,auth:'Bearer '+key,source:'https://other.example'})).status,403);
 assert.equal((await call(submit,{method:'POST',body:{...sample,answers:['A']},auth:'Bearer '+key})).status,400);
 assert.equal((await call(submit,{method:'POST',body:sample,auth:'Bearer '+key,code:'wrong-code'})).status,403);
 assert.equal((await call(submit,{method:'POST',body:sample,auth:'Bearer '+key})).status,204);
 assert.equal((await call(submit,{method:'POST',body:{...sample,revision:1},auth:'Bearer '+crypto.randomUUID()+':'+crypto.randomUUID()})).status,403);
 assert.equal((await call(submit,{method:'POST',body:{...sample,revision:2,frq:[15,10,null,0]},auth:'Bearer '+key,code:'old-class-code'})).status,204);
 assert.equal((await call(submit,{method:'POST',body:{...sample,revision:1},auth:'Bearer '+key})).status,409);
 let list=await call(attempts,{auth:'Bearer teacher'});assert.equal(list.status,200);assert.equal(list.data.length,1);assert(!('answers' in list.data[0]));assert(!('writeHash' in list.data[0]));
 let detail=await call(attempts,{auth:'Bearer teacher',query:{id}});assert.equal(detail.status,200);assert.equal(detail.data.answers[20],'work');assert(!('writeHash' in detail.data));
 const legacyId=crypto.randomUUID();process.env.LEGACY_SCORE_BLOB_TOKEN='test-token';
 blobs.set('final-scores/'+legacyId+'.json',{etag:'legacy',body:JSON.stringify({fullName:'Sam Lee',mcq:18,frqSelfAssessed:[null,null,null,null],firstReceived:'2026-12-21T04:00:00.000Z',updated:'2026-12-21T04:00:00.000Z'})});
 list=await call(attempts,{auth:'Bearer teacher'});assert.equal(list.data.length,2);assert(list.data.find(x=>x.id===legacyId).scoreOnly);
 detail=await call(attempts,{auth:'Bearer teacher',query:{id:legacyId}});assert.equal(detail.data.answers,null);assert.equal(detail.data.correct,9);
 delete process.env.LEGACY_SCORE_BLOB_TOKEN;
 const image='data:image/png;base64,aGVsbG8=';
 assert.equal((await call(photo,{method:'POST',body:{id,photoId,data:image},auth:'Bearer '+key})).status,204);
 assert.equal((await call(photo,{query:{id,photoId},auth:'Bearer stranger'})).status,401);
 assert.equal((await call(photo,{query:{id,photoId},auth:'Bearer teacher'})).data.data,image);
 assert.equal((await call(photo,{method:'POST',body:{id,photoId:crypto.randomUUID(),data:image},auth:'Bearer '+key})).status,403);
 delete process.env.TEACHER_GOOGLE_SUB;assert.equal((await call(config)).status,503);assert.equal((await call(attempts,{auth:'Bearer teacher'})).status,401);
 console.log('Teacher API: private access, opt-in submission validation, photos and revision ordering passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
