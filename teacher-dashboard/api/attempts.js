const {headers,allowedOrigin,teacher}=require('../lib/security.cjs');
const store=require('../lib/store.cjs');
module.exports=async(req,res)=>{
 headers(req,res);if(!allowedOrigin(req))return res.status(403).end();if(req.method==='OPTIONS')return res.status(204).end();if(req.method!=='GET')return res.status(405).end();
 if(!await teacher(req))return res.status(401).end();
 try{
  if(req.query.id){const item=await store.readAttempt(req.query.id);if(item){const {writeHash,...data}=item.record;return res.status(200).json(data)}const old=await store.legacy(req.query.id);return old?res.status(200).json(old):res.status(404).end()}
  return res.status(200).json(await store.attempts());
 }catch{return res.status(503).json({error:'Results are temporarily unavailable.'})}
};
