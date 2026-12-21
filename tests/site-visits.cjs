const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const script=fs.readFileSync('edition/materials/site-visits.js','utf8');
function simulate(origin,hash,navigator={},pathname='/'){
 const listeners={},scripts=[];
 const addEventListener=(name,fn)=>listeners[name]=fn;
 const ctx={location:{origin,pathname,hash},navigator,URL,window:{addEventListener},document:{visibilityState:'visible',addEventListener,head:{append:s=>scripts.push(s)},createElement:()=>({dataset:{}})}};
 vm.runInNewContext(script,ctx);
 return {ctx,listeners,scripts}
}
const host='https://wlsa-ap1.vercel.app';
for(const origin of ['http://localhost:8000','https://wlsa-ap1-admin.vercel.app','null']){
 assert.equal(simulate(origin,'#home').scripts.length,0)
}
for(const pref of [{globalPrivacyControl:true},{doNotTrack:'1'}])assert.equal(simulate(host,'#home',pref).scripts.length,0);
const {ctx,listeners,scripts}=simulate(host,'#mock/review/private-id/2');
assert.equal(scripts[0].dataset.disableAutoTrack,'1');
assert.equal(scripts[0].src,'/_vercel/insights/script.js');
for(const hash of ['#mock/exam','#mock/results/sensitive','#practice/item/not-for-analytics','#practice/round','#revision/1/Review','#revision/2/1','#t21','#u3','#m15','#home','#unexpected-token']){
 ctx.location.hash=hash;listeners.hashchange()
}
const queue=ctx.window.vaq;
assert.deepEqual(queue.filter(([kind])=>kind==='pageview').map(([,v])=>v.path).join(','),'/mock,/practice,/revision,/concepts,/models,/');
assert(!JSON.stringify(queue).includes('sensitive'));
const clean=queue[0][1];
assert.equal(clean({type:'pageview',url:host+'/mock?rev=123#review/123'}).url,host+'/mock');
assert.equal(clean({type:'event',url:host}),null);
assert.equal(simulate(host,'#q12',{},'/classic/').ctx.window.vaq[1][1].path,'/classic');
console.log('PASS analytics routing, no duplicated views, privacy settings and offline exclusion');
