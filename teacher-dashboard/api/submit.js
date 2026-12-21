const {headers,allowedOrigin,configured}=require('../lib/security.cjs');
const {saveAttempt,readAttempt}=require('../lib/store.cjs');
const crypto=require('node:crypto');
const valid=require('../lib/validate.cjs');
module.exports=async(req,res)=>{
 headers(req,res);if(!allowedOrigin(req))return res.status(403).end();
 if(req.method==='OPTIONS')return res.status(204).end();if(req.method!=='POST')return res.status(405).end();
 if(!configured()||!process.env.STUDENT_SHARE_CODE||process.env.STUDENT_SHARE_CODE.length<12)return res.status(503).end();
 const key=(req.headers.authorization||'').replace(/^Bearer /,'');
 if(!valid(req.body,key)||Buffer.byteLength(JSON.stringify(req.body))>500000)return res.status(400).end();
 try{
  const old=await readAttempt(req.body.id);
  if(!old){
   const expected=Buffer.from(process.env.STUDENT_SHARE_CODE),provided=Buffer.from(req.headers['x-share-code']||'');
   if(expected.length!==provided.length||!crypto.timingSafeEqual(expected,provided))return res.status(403).end();
  }
  return res.status(await saveAttempt(req.body,key)).end();
 }catch{return res.status(503).end()}
};
