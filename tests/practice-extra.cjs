// Exercise the actual compiled reader with a deterministic image loader.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=['icons','data','runtime'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n');
const extra=require('../edition/materials/practice-extra.json');
const noop=()=>{},storage={getItem:()=>null,setItem:noop};
const root={focus:noop},el={setAttribute:noop},location={href:'https://example.org/?lang=en',hash:'#practice',replace:noop};
const navigator={connection:{saveData:true}},requests=[];
let api;
class Picture{
 set src(u){this.url=u;requests.push(this)}
 decode(){this.decoded=true;return Promise.resolve()}
}
vm.runInNewContext(source.replaceAll('return {view,inReader,',()=> 'expose({preloadRound,clearPreloads,byId,explanation});return {view,inReader,'),{
 document:{documentElement:{},querySelector:s=>s==='main'?root:s==='#lab'||s[0]==='.'||s[0]==='['?null:el,querySelectorAll:()=>[],addEventListener:noop},
 window:{localStorage:storage,sessionStorage:storage,addEventListener:noop,scrollTo:noop},history:{replaceState:noop}, URL,location,console,localStorage:storage,sessionStorage:storage,cancelAnimationFrame:noop,requestAnimationFrame:noop,clearTimeout:noop,setTimeout:noop,
 Image:Picture,navigator,expose:v=>api=v
});
const a={index:0,items:['APB-01','BP-05','BP-06','BP-07','WK-12'].map(id=>({id}))};
api.preloadRound(a);assert.equal(requests.length,0);
navigator.connection.saveData=false;
api.preloadRound(a);assert.equal(requests.length,2);
api.preloadRound(a);assert.equal(requests.length,2);
(async()=>{
 for(let i=0;i<requests.length;i++){
  const r=requests[i];
  assert.equal(r.fetchPriority,'low');
  assert(r.url.startsWith('local-practice/figures/'));
  assert(fs.existsSync('dist/'+r.url));
  r.onload();await Promise.resolve();assert(r.decoded)
 }
 assert.equal(requests.length,4);
 assert.equal(new Set(requests.map(r=>r.url)).size,4);
 a.finished=true;api.preloadRound(a);
 assert(requests.some(r=>r.url.includes('slices/')));
 api.clearPreloads();
 for(const row of extra){
  const q=api.byId.get(row.id),solution=api.explanation(q,{});
  assert.equal(q.key,row.key);
  assert(!/undefined|unscored|incorrect answer label|merror|\p{Script=Han}/u.test(solution),row.id);
  assert(solution.includes('pt-derivation'),row.id);
  if(row.src==='bpho')assert(solution.includes('CC BY 4.0'));
  if(row.paper)assert(solution.includes(q.sourceUrl));
 }
 const graphs=extra.filter(row=>row.src==='graphs');
 assert.equal(graphs.map(q=>q.ref[0]).join(''),'12345678');
 assert.equal(graphs.map(q=>q.key).sort().join(''),'AABBCCDD');
 requests.length=0;
 api.preloadRound({index:0,items:[{id:'GR-02'},{id:'GR-06'},{id:'GR-06'}]});
 for(let i=0;i<requests.length;i++){requests[i].onload();await Promise.resolve()}
 assert.equal(requests.length,5,'preload the graph and its four options once');
 console.log('Practice preload order, data saver, solution gating and '+extra.length+' typed solutions passed');
})().catch(e=>{console.error(e);process.exitCode=1});
