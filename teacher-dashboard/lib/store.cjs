const {get,put,list}=require('@vercel/blob');
const crypto=require('node:crypto');
const prefix='teacher-final-attempts/';
const idPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const keyPattern=/^[0-9a-f-]{36}:[0-9a-f-]{36}$/;
const hash=key=>crypto.createHash('sha256').update(key).digest('hex');
function matches(key,expected) {
 if(!keyPattern.test(key||'') || !/^[0-9a-f]{64}$/.test(expected||''))return false;
 return crypto.timingSafeEqual(Buffer.from(hash(key),'hex'),Buffer.from(expected,'hex'));
}
async function load(path){const blob=await get(path,{access:'private',useCache:false});return blob?{record:await new Response(blob.stream).json(),etag:blob.blob.etag}:null;}
async function readAttempt(id){return idPattern.test(id||'')?load(prefix+id+'.json'):null;}
async function saveAttempt(data,key){
 const path=prefix+data.id+'.json',old=await load(path);
 if(old&&!matches(key,old.record.writeHash))return 403;
 if(old&&data.revision<old.record.revision)return 409;
 if(old&&data.revision===old.record.revision)return 204;
 const now=new Date().toISOString();
 const {id,nickname,surname,revision,submitted,paperVersion,timedOut,answers,correct,frq,photos}=data;
 const stored={id,nickname,surname,revision,submitted,paperVersion,timedOut,answers,correct,frq,photos,writeHash:old?.record.writeHash||hash(key),received:old?.record.received||now,updated:now};
 await put(path,JSON.stringify(stored),{access:'private',addRandomSuffix:false,contentType:'application/json',...(old?{ifMatch:old.etag}:{allowOverwrite:false})});
 return 204;
}
async function legacy(id){
 const token=process.env.LEGACY_SCORE_BLOB_TOKEN;
 if(!token||!idPattern.test(id||''))return null;
 const blob=await get('final-scores/'+id+'.json',{access:'private',useCache:false,token});
 if(!blob)return null;
 const s=await new Response(blob.stream).json();
 return {id,nickname:s.fullName,surname:'',correct:s.mcq/2,frq:s.frqSelfAssessed,submitted:Date.parse(s.firstReceived),received:s.firstReceived,updated:s.updated,scoreOnly:true,answers:null,photos:[]};
}
async function attempts(){
 let cursor;const items=[];
 do{const page=await list({prefix,cursor,limit:100});for(const b of page.blobs){if(!b.pathname.endsWith('.json'))continue;const item=await load(b.pathname);if(item){const {writeHash,answers,photos,...summary}=item.record;items.push(summary)}}cursor=page.cursor}while(cursor);
 const token=process.env.LEGACY_SCORE_BLOB_TOKEN;
 if(token){
  cursor=undefined;const existing=new Set(items.map(x=>x.id));
  do{const page=await list({prefix:'final-scores/',cursor,limit:100,token});for(const b of page.blobs){const id=b.pathname.slice('final-scores/'.length).replace(/\.json$/,'');if(!idPattern.test(id)||existing.has(id))continue;const item=await legacy(id);if(item){const {answers,photos,...summary}=item;items.push(summary)}}cursor=page.cursor}while(cursor);
 }
 return items.sort((a,b)=>b.updated.localeCompare(a.updated));
}
async function savePhoto(id,photoId,data){
 await put('teacher-final-photos/'+id+'/'+photoId+'.json',JSON.stringify({data}),{access:'private',addRandomSuffix:false,contentType:'application/json',allowOverwrite:true});
}
async function readPhoto(id,photoId){
 if(!idPattern.test(id||'')||!idPattern.test(photoId||''))return null;
 return load('teacher-final-photos/'+id+'/'+photoId+'.json');
}
module.exports={idPattern,keyPattern,hash,matches,readAttempt,saveAttempt,attempts,legacy,savePhoto,readPhoto};
