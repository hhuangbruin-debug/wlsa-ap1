import {dashboard} from './dashboard.mjs'
export const day=(time,offset=0)=>new Date(time+28800000+offset*86400000).toISOString().slice(0,10)
export const query=`WITH seen AS (
 SELECT v.day,v.visitor, EXISTS(SELECT 1 FROM visits p WHERE p.visitor=v.visitor AND p.day BETWEEN date(v.day,'-30 days') AND date(v.day,'-1 day')) AS prior
 FROM visits v WHERE v.day BETWEEN ? AND ?)
 SELECT day,count(*) dau,sum(prior) ret,
 ${[1,7,30].map(n=>'sum((1-prior)*EXISTS(SELECT 1 FROM visits x WHERE x.visitor=seen.visitor AND x.day=date(seen.day,"+'+n+' days"))) d'+n).join(',').replaceAll('"',"'")}
 FROM seen GROUP BY day`
export function report(raw,time){
 return Array.from({length:32},(_,i)=>{
  const d=day(time,i-31),r=raw.find(x=>x.day===d),out={day:d}
  if(!r||r.dau<10)return out
  out.dau=r.dau
  const fresh=r.dau-r.ret
  if((fresh>0&&fresh<10)||(r.ret>0&&r.ret<10))return out
  Object.assign(out,{fresh,ret:r.ret})
  for(const n of [1,7,30])if(fresh&&i+n<31&&Math.min(r['d'+n],fresh-r['d'+n])>=10)out['d'+n]=r['d'+n]
  return out
 })
}
const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))
export default {
 async scheduled(_,env){await env.DB.prepare('DELETE FROM visits WHERE day < ?').bind(day(Date.now(),-89)).run()},
 async fetch(req,env){
 const path=new URL(req.url).pathname,time=Date.now()
 const headers={'Cache-Control':'private,no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'"}
 const reply=(status,body=null)=>new Response(body,{status,headers})
 if(path==='/report'&&req.method==='GET'){
  if(!env.ADMIN||env.ADMIN.length<32)return reply(503)
  const a=await digest(req.headers.get('Authorization')||''),b=await digest('Basic '+btoa('teacher:'+env.ADMIN))
  if(a.reduce((v,x,i)=>v|(x^b[i]),0)){headers['WWW-Authenticate']='Basic realm="WLSA Analytics"';return reply(401)}
  const {results}=await env.DB.prepare(query).bind(day(time,-31),day(time)).all()
  headers['Content-Type']='text/html;charset=utf-8'
  return reply(200,dashboard(report(results,time)))
 }
 if(path!=='/visit'||req.headers.get('Origin')!=='https://hhuangbruin-debug.github.io'||env.ENABLED!=='yes'||!(env.SALT?.length>=32))return reply(403)
 headers['Access-Control-Allow-Origin']='https://hhuangbruin-debug.github.io'
 if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('text/plain')||Number(req.headers.get('Content-Length')||999)>48)return reply(400)
 const body=await req.text()
 if(!/^(add|erase):[a-f0-9]{32}$/.test(body))return reply(400)
 const id=Array.from(await digest(env.SALT+body.split(':')[1])).join('-')
 if(body.startsWith('erase:'))await env.DB.prepare('DELETE FROM visits WHERE visitor=?').bind(id).run()
 else await env.DB.prepare('INSERT OR IGNORE INTO visits VALUES (?,?)').bind(day(time),id).run()
 return reply(204)
 }}
