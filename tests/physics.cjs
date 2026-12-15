// Run from the repository root with node tests/physics.cjs.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {data}=require('../materials/levels.json');
const {sqrt,PI,sin,hypot}=Math;
const results=[
 (420-180)/70,6*3/2+10*5/2,4*(5-3)/2+2*5,96/sqrt(25-9),12*3,(2+28-6)/4,
 .30*(50-25*.6),48*2/(64*.4),2*(8+4)/2+3*4,20-2*(20-5)/6,12*3/16,8*.35*10,
 .4*10*.03/.05,50*(10-144/20),36*2/8,sqrt(9+4*(8-2)/2),400*.15**2/(2*.5*10),
 sqrt(2*(2*10*4-16)/2),600*.75/300,hypot(12,16),6-40*.2/(2*.4),3*7/63,
 (2*25+3)/2-7**2/10,4*2/2+8*4/2,hypot(.5*16,.5*12),30*.6*.5-10*.2,
 3*2**2/12+3*.5**2,(100*2+200*3)/4,20/(2+.08/.2**2),
 4*3**2/2+(4*.5**2/2)*(3/.5)**2/2,6*((2+8)/2-1),(-.5*6+8/2)/.5,
 .6*100/2-(.6*10)**2/2,sqrt(2*10*2.7/1.5),3*sqrt(9**3),
 .3*sqrt(3.2/.2),30/15*sqrt(.36)*20,-.2*2*PI/1.2*sin(2*PI*.2/1.2),
 sqrt(80*(.25**2-.15**2)/.5),500-750/2.5,(800*.5+1000*.7)*10/1000,.6/.75-.6,
 1000*((2*3)**2-2**2)/2000
];
assert.equal(results.length,data.length);
results.forEach((value,i)=>assert(Math.abs(value-Number(data[i][4]))<=Math.abs(value)*.001,'Medium '+(i+1)));
for(const i of [26,29,33])assert.match(data[i][3],/I_cm =/);
const source=fs.readFileSync('materials/dashboard.js','utf8');
const variation=require('node:vm').runInNewContext(source.split('const study =')[0]+'\nvariation');
for(let n=2;n<=12;n++){
 const [rod,I]=variation(26,n),[disk,K]=variation(29,n);
 assert.match(rod,/I_cm =/);assert.match(disk,/I_cm =/);
 assert.equal(I,3*n*2**2/3);assert.equal(K,4*.5**2*n**2/4);
}
console.log('43 Medium keys and 22 rod/disk variants passed');
