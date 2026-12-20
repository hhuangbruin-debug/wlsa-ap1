// Write-only student endpoint. Teachers read the private store using Vercel credentials.
const {get,put}=require('@vercel/blob');
const host='wlsa-ap1-olive.vercel.app';
const pagesOrigin='https://hhuangbruin-debug.github.io';
const validName=value=>typeof value==='string'&&value.length<=32&&/^\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:[ ’'-]\p{Script=Latin}[\p{Script=Latin}\p{M}]*)*$/u.test(value);
const validId=value=>typeof value==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value);
const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(!['POST','OPTIONS'].includes(req.method))return res.status(405).end();
 const origin=req.headers.origin;
 if(req.headers.host!==host||!['https://'+host,pagesOrigin].includes(origin))return res.status(403).end();
 res.setHeader('Vary','Origin');
 if(origin===pagesOrigin){
  res.setHeader('Access-Control-Allow-Origin',pagesOrigin);
  res.setHeader('Access-Control-Allow-Methods','POST');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
 }
 if(req.method==='OPTIONS')return res.status(204).end();
 if(req.headers['content-type']?.split(';')[0]!=='application/json'||Number(req.headers['content-length'])>2048)return res.status(400).end();
 let body;
 try{body=req.body}catch{return res.status(400).end()}
 const {id,nickname,surname,correct,frq,timedOut,revision}=body||{};
 if(!validId(id)||!validName(nickname)||!validName(surname)||!integer(correct,20)||
    !Array.isArray(frq)||frq.length!==4||!frq.every(n=>n===null||integer(n,15))||
    typeof timedOut!=='boolean'||!integer(revision,100000))return res.status(400).end();
 const path='final-scores/'+id+'.json';
 try{
  const existing=await get(path,{access:'private',useCache:false});
  const old=existing?await new Response(existing.stream).json():null;
  const fullName=nickname+' '+surname,mcq=correct*2;
  if(old){
   if(old.fullName!==fullName||old.mcq!==mcq||old.timedOut!==timedOut)return res.status(409).end();
   if(old.revision>=revision)return res.status(204).end();
  }
  const now=new Date().toISOString();
  const record={fullName,mcq,frqSelfAssessed:frq,total:frq.includes(null)?null:frq.reduce((a,b)=>a+b,mcq),
   timedOut,firstReceived:old?.firstReceived||now,updated:now,revision};
  await put(path,JSON.stringify(record),{access:'private',addRandomSuffix:false,contentType:'application/json',
   ...(existing?{ifMatch:existing.blob.etag}:{allowOverwrite:false})});
  return res.status(204).end();
 }catch{
  // Transient errors and concurrent conditional writes are retried by the client.
  return res.status(503).end();
 }
};
