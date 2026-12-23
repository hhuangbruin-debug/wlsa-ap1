const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('edition/materials/v3/momentum-lab.js','utf8').split('const momentumLab=')[0];
const P=vm.runInNewContext(source+'\nmomentumPhysics;');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
function experiment(opts){
 const s=P.create(opts);for(let i=0;i<2500&&!s.event&&!s.ended;i++)P.step(s);
 assert.ok(s.event,'expected a collision');return s;
}
function conserved(s,elastic){
 const {before,after}=s.event;close(before.x,after.x);close(before.y,after.y);
 assert.ok(after.ke<=before.ke+1e-9);
 if(elastic)close(after.ke,before.ke);else assert.ok(after.ke<before.ke);
}
let s=experiment({});conserved(s,true);close(s.balls[0].vx,0);close(s.balls[1].vx,2);
s=experiment({m1:.10,m2:.40,speed:2});conserved(s,true);close(s.balls[0].vx,-1.2);close(s.balls[1].vx,.8);
s=experiment({angle:5});conserved(s,true);assert.ok(Math.abs(s.balls[1].vy)>.1);
s=experiment({e:0,m1:.2,m2:.4});conserved(s,false);close(s.balls[0].vx,s.balls[1].vx);
s=experiment({e:.35,angle:-5});conserved(s,false);
s=P.create({angle:25});for(let i=0;i<2500&&!s.ended;i++)P.step(s);assert.ok(s.ended);assert.equal(s.event,null);
assert.ok(s.balls.every(b=>b.x>=P.R-1e-9&&b.x<=P.W-P.R+1e-9&&b.y>=P.R-1e-9&&b.y<=P.H-P.R+1e-9));
console.log('Momentum lab: elastic, unequal-mass, 2D, inelastic, and missed-shot conservation checks passed.');
