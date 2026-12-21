const {headers,allowedOrigin,teacher,configured}=require('../lib/security.cjs');
const store=require('../lib/store.cjs');
module.exports=async(req,res)=>{
 headers(req,res);if(!allowedOrigin(req))return res.status(403).end();if(req.method==='OPTIONS')return res.status(204).end();
 try{
  if(req.method==='POST'){
   if(!configured()||!process.env.STUDENT_SHARE_CODE||process.env.STUDENT_SHARE_CODE.length<12)return res.status(503).end();
   const {id,photoId,data}=req.body||{},key=(req.headers.authorization||'').replace(/^Bearer /,'');
   if(!store.idPattern.test(id||'')||!store.idPattern.test(photoId||'')||typeof data!=='string'||data.length>2500000||!/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(data))return res.status(400).end();
   const item=await store.readAttempt(id);if(!item||!store.matches(key,item.record.writeHash)||!item.record.photos.some(p=>p.id===photoId))return res.status(403).end();
   await store.savePhoto(id,photoId,data);return res.status(204).end();
  }
  if(req.method==='GET'){
   if(!await teacher(req))return res.status(401).end();
   const item=await store.readPhoto(req.query.id,req.query.photoId);return item?res.status(200).json(item.record):res.status(404).end();
  }
  return res.status(405).end();
 }catch{return res.status(503).end()}
};
