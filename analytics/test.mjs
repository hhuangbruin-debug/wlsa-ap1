import {DatabaseSync} from 'node:sqlite'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker,{day,query,report} from './worker.mjs'
import {dashboard} from './dashboard.mjs'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('schema.sql',import.meta.url),'utf8'))
const time=Date.parse('2026-12-17T16:00:00Z')
assert.equal(day(time-1),'2026-12-17')
assert.equal(day(time),'2026-12-18')
const put=db.prepare('insert or ignore into visits values (?,?)')
for(const n of [-31,-30,-24,-1,0])for(let i=0;i<50;i++)put.run(day(time,n),String(i<20?i:n+'-'+i))
put.run(day(time),'1')
const rows=report(db.prepare(query).all(day(time,-31),day(time)),time)
assert.deepEqual(rows[0],{day:'2026-11-17',dau:50,ret:0,fresh:50,d1:20,d7:20,d30:20})
assert.deepEqual(rows.at(-1),{day:day(time),dau:50,ret:20,fresh:30})
assert.deepEqual(report([{day:day(time),dau:9,ret:3}],time).at(-1),{day:day(time)})
assert.equal(report([{day:day(time),dau:21,ret:3}],time).at(-1).ret,undefined)
const env={ADMIN:'a'.repeat(40),SALT:'b'.repeat(40),ENABLED:'yes',DB:{prepare:s=>({bind:(...args)=>({run:()=>db.prepare(s).run(...args),all:()=>({results:db.prepare(s).all(...args)})})})}}
const call=(p,opts)=>worker.fetch(new Request('https://example.org/'+p,opts),env)
assert.equal((await call('report')).status,401)
assert.equal((await call('report',{headers:{Authorization:'Basic '+btoa('teacher:'+env.ADMIN)}})).status,200)
const visit=(action,origin='https://hhuangbruin-debug.github.io')=>call('visit',{method:'POST',headers:{origin,'Content-Length':'38'},body:action+':'+'c'.repeat(32)})
assert.equal((await visit('add','https://example.org')).status,403)
db.exec('delete from visits')
for(let i=0;i<2;i++)assert.equal((await visit('add')).status,204)
const count=()=>db.prepare('select count(*) n from visits').get().n
assert.equal(count(),1)
await visit('erase');assert.equal(count(),0)
if(process.argv.includes('--demo'))writeFileSync('WLSA_Analytics_Demo.html',dashboard(Array.from({length:32},(_,i)=>{
 const ret=20+(i*7)%31,fresh=30+(i*13)%29
 return {day:day(time,i-31),ret,fresh,dau:ret+fresh,d1:i<30?15:null,d7:i<24?12:null,d30:i<1?10:null}
}),true))
console.log('PASS')
