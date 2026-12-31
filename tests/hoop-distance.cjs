// Fixed launch conditions for regression tests only. No UI input is changed here.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=fs.readFileSync('edition/materials/v3/original-parity.js','utf8');
const physics=code.slice(code.indexOf('const hoopPhysics'),code.indexOf('const hoopGesture'));
const P=vm.runInNewContext(physics+'\nhoopPhysics');
assert.equal(P.g,9.8);
assert.equal(P.rim.x-P.arcX,6.75);
const maxDistance=P.rim.x-(P.bounds.left+P.r);
assert(maxDistance>=8.5&&P.bounds.top>=10);
const far=P.create(-100,2.05);
assert.equal(far.x,P.bounds.left+P.r);
const drop=P.create(P.arcX,2.05);
for(let n=0;n<240;n++)P.step(drop);
assert.equal(drop.x,P.arcX);
assert.equal(drop.vx,0);
assert(drop.forces.drag.y>0&&drop.vy<0);
for(const [distance,v] of [[6.75,9.40],[7.25,9.75],[8.30,10.46]]){
 const theta=52*Math.PI/180;
 const ball=P.create(P.rim.x-distance,2.05,v*Math.cos(theta),v*Math.sin(theta));
 let net=false;
 for(let n=0;n<960;n++){
  P.step(ball);
  assert(!ball.impact,'Unexpected touch at '+distance+' m');
  if(ball.forces.net.y>0)net=true;
  if(ball.y<2.3&&ball.vy<0)break;
 }
 assert.equal(ball.scored,1);
 assert(net);
}
const roll=P.create(P.arcX,P.r,2,0);
P.step(roll);
assert(roll.vx<2&&roll.forces.friction.x<0);

// A stretched grip can cross a boundary, but the ball must stay on court.
{
 const {rubberband, bounds:{left,right,top}, r}=P;
 const width=right-left;
 assert.equal(rubberband(2,0,5,5),2);
 for(const sign of [-1,1]){
  const edge=sign<0?left+r:right-r;
  const stretch=d=>sign*(rubberband(edge+sign*d,left+r,right-r,width)-edge);
  assert.equal(rubberband(edge,left+r,right-r,width),edge);
  assert(Math.abs(stretch(1)-width*.55/(width+.55))<1e-10);
  assert(stretch(2)>stretch(1)&&stretch(2)<2*stretch(1));
  assert(stretch(1e6)<width);
  const ball=P.create((left+right)/2,top/2);
  const hand={x:edge+sign*stretch(10), y:rubberband(sign*2*top,r,top-r,top)};
  for(let i=0;i<480;i++){
   if(i===240)ball.vx=ball.vy=0;
   P.step(ball,i<240?hand:null);
   assert(ball.x>=left+r-1e-7&&ball.x<=right-r+1e-7);
   assert(ball.y>=r-1e-7&&ball.y<=top-r+1e-7);
  }
  assert(ball.y<top-r);
 }
}
console.log('Basketball passed. Range',maxDistance.toFixed(2),'m, vertical release, drag, friction, free shots and net reaction.');
