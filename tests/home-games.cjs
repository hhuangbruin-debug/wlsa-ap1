const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('edition/materials/v3/original-parity.js','utf8');
const key='wlsa-home-game-v1',storage=new Map();
function check(k){assert([key,key+'-target',key+'-orbit'].includes(k))}
const localStorage={
 getItem(k){check(k);return storage.get(k)??null},
 setItem(k,v){check(k);storage.set(k,v)}
};
const G=vm.runInNewContext(code.slice(code.indexOf('const homeGames='),code.indexOf('// Test extraction end.'))+'\nhomeGames',{localStorage});
const game=G.session();
assert.equal(game.current,'hoop');
game.select('target');
game.state().total=13;
game.select('orbit');
assert.equal(game.state().total,undefined);
game.state().total=1;
assert.equal(storage.get(key),'orbit');
assert.equal(G.session().current,'orbit');
game.select('target');
assert.equal(game.state().total,13);
storage.set(key,'bad');
assert.equal(G.session().current,'hoop');
const landing=a=>G.shot(14,a).at(-1);
assert(Math.abs(landing(45)[0]-20)<1e-9);
assert.equal(landing(45)[1],0);
assert(Math.abs(landing(30)[0]-landing(60)[0])<1e-9);
const scores=[.5,-1,2,-3,3.01].map(d=>G.rings(20+d,20));
assert.deepEqual(scores,[10,6,3,1,0]);
assert.equal(G.best('target',scores.reduce((a,b)=>a+b)),20);
assert.equal(G.best('target',12),20);
assert.equal(G.best('orbit'),0);
for(let i=10;i<=30;i++){
 const flight=G.orbit(i/20);
 assert.equal(flight.result,i<=16?'crash':i>=29?'escape':'success');
}
assert.equal(G.orbit(1).score,100);
assert(G.orbit(.9).score<100);
assert.equal(G.best('orbit',100),100);
assert.equal(G.best('orbit',0),100);
assert.equal(G.best('target'),20);
