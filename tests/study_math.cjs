// Run after build.py. Test the generated data and the exported lesson controls
// in isolation so their values can be checked without screen rounding.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const source = file => fs.readFileSync(file, 'utf8');
const {relationships, scaleTrials, trialReadings} = vm.runInNewContext(
  source('dist/data.js') + '\n;({relationships,scaleTrials,trialReadings})',
  {URL, document:{addEventListener(){}}, location:{href:'http://127.0.0.1/'}}
);
const {labs,trialVisual} = vm.runInNewContext(
  source('dist/lab.js') + '\n' + source('materials/v3/trials.js') + '\n;({labs,trialVisual})',
  {document:{addEventListener(){}},relationships,trLevel:en=>en}
);
function near(actual, expected, error=1e-8, label='') {
  assert.ok(Number.isFinite(actual) && Math.abs(actual-expected)<=error+1e-10,
    `${label} actual ${actual}, expected ${expected} ± ${error}`);
}

// Read the rendered tip and rotation, so correct readouts alone cannot pass.
// Infer a scale once per diagram and require it to hold across the full sweep.
const scales=new Map();
let vectors=0;
function checkForces(key,shape,expected,label,width=560,height=250){
 const matches=shape.matchAll(/<g data-force="([^"]+)" transform="translate\((\S+) ([^)]+)\) rotate\(([^)]+)\)"><path [^>]*?d="M0 [^>]*? L(\S+) 0 /g);
 const seen=new Set();
 for(const [,name,x,y,degrees,len] of matches){
   assert.ok(expected[name]&&!seen.has(name),label+' unexpected force '+name);
   seen.add(name);
   const [fx,fy]=expected[name], magnitude=Math.hypot(fx,fy);
   assert.ok(magnitude>1e-9 && +len>0,label+' zero vector '+name);
   if(!scales.has(key))scales.set(key,len/magnitude);
   const scale=scales.get(key), angle=degrees*Math.PI/180;
   const dx=len*Math.cos(angle),dy=len*Math.sin(angle);
   near(dx,fx*scale,1e-7,label+' '+name+' dx');
   near(dy,fy*scale,1e-7,label+' '+name+' dy');
   assert.ok(+x+dx>=0&&+x+dx<=width&&+y+dy>=0&&+y+dy<=height,label+' clipped '+name);
   vectors++;
 }
 for(const [name,components] of Object.entries(expected)){
   assert.equal(seen.has(name),Math.hypot(...components)>1e-9,label+' visibility '+name);
 }
}
function trialForces(ref,x){
 const vertical=(up,down)=>({up:[0,-up],down:[0,down]});
 switch(ref){
   case '2.2':return {mg:[0,10*x],N:[-2.5*Math.sqrt(3)*x,-7.5*x],T:[2.5*Math.sqrt(3)*x,-2.5*x]};
   case '2.3':return {'B-A':[-x,0],'A-B':[x,0]};
   case '2.5':return {pull:[x,0],TA:[.4*x,0],TB:[-.4*x,0]};
   case '2.6':return {gravity:[-36/x**2,0]};
   case '2.7':return {pull:[x,0],friction:[x<=20?-x:-12,0]};
   case '2.8':return vertical(x/2,2);
   case '2.9':return vertical(5000-50*x*x,5000);
   case '3.2':return {net:[8-2*x,0]};
   case '3.3':return {net:[-100*x,0]};
   case '5.3':return {pull:[10*Math.sqrt(3),10]};
   case '5.5':return {left:[0,300],right:[0,600/x],board:[0,100],support:[0,-400-600/x]};
   case '5.6':return vertical(20*x/(x+.08),20);
   case '6.6':return {gravity:[-16e6/x**2,0]};
   case '7.1':return vertical(5+x,5);
   case '7.3':return {net:[-Math.cos(x*Math.PI/2),0]};
   case '7.4':return {net:[-50*x,0]};
   case '8.2':return {net:[0,300*x]};
   case '8.3':return vertical(10*x,15);
   default:return {};
 }
}
function labForces(i,a,b,p){
 switch(i){
   case 1:{
     const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);
     return {mg:[0,20],N:[-20*c*s,-20*c*c],fk:[20*b*c*c,-20*b*c*s]};
   }
   case 2:return {mg:[0,1],N:[0,Math.max(0,2*(a-2)-1)]};
   case 4:return {left:[0,10*a],right:[0,10*b]};
   case 5:return {gravity:[-Math.cos(2*Math.PI*p)/a**2,Math.sin(2*Math.PI*p)/a**2]};
   case 6:return {spring:[-.2*b*Math.cos(4*p*Math.sqrt(b/a)),0]};
   case 8:{
     const up=60+20*a,right=up*4/3;
     return {T:[-right,-up],Rx:[right,0],Ry:[0,up-200],W:[0,120],P:[0,80]};
   }
   default:return {};
 }
}

// Reference answers follow the numbers, signs and units printed in the examples.
const answers = [
  [-4,29,0,15,30],
  [60,20*Math.sqrt(3),-6,10,6,1,20,4,3200],
  [8,20,2,8,60],
  [.5,-3,2,4],
  [0,1.2,-6,2.88,400,5],
  [11,9,-.30,4,1,4],
  [-4,1.26,-Math.PI/10,.64],
  [.54,600,20,122.5]
];
let ticks = 0;
assert.equal(Object.keys(relationships).length,43);
assert.equal(Object.keys(scaleTrials).length,43);
function read(s) {return parseFloat(s.replace('−','-'))}
answers.forEach((unit, i) => unit.forEach((expected, j) => {
  const ref = `${i+1}.${j+1}`;
  const {x0, range:[lo,hi,step], unit:inUnit, outUnit} = relationships[ref];
  const last = Math.round((hi-lo)/step), start = Math.round((1-lo)/step);
  assert.ok(0<=start && start<=last && step>0);
  near(lo+last*step,hi);
  near(lo+start*step,1);
  near(scaleTrials[ref](x0),expected,1e-8,ref);
  for(let t=0;t<=last;t++){
    const [input, factor, output]=trialReadings(ref,t);
    assert.ok(input.endsWith(' '+inUnit) && output.endsWith(' '+outUnit));
    const x = (lo+t*step)*x0;
    near(read(input), x, .0005, ref);
    near(read(factor), lo+t*step, .005, ref);
    near(read(output), scaleTrials[ref](x), .0005, ref);
    const [,,,u,v]=trialReadings(ref,t);
    const shape=trialVisual(ref,u,v);
    checkForces(ref,shape,trialForces(ref,x),ref+' tick '+t,360,Number(shape.match(/360 (\d+)"/)?.[1]));
    ticks++;
  }
}));

// Check both sides of every change in regime, zero crossing or endpoint.
for (const [ref, x, y] of [
  ['1.1',6,0],['1.3',6,-2],['2.6',1,9],['2.7',19,19],['2.7',20,20],
  ['2.7',21,12],['2.9',10,0],['3.2',6,16],['3.4',1.2,0],['4.1',4/3,0],
  ['4.2',12.5,0],['5.1',3,2],['5.3',0,0],['5.4',0,1.44],
  ['6.2',0,5],['6.2',1,8],['6.2',3,8.5],['6.2',4,7],['6.3',1,0],
  ['6.5',6,0],['6.5',8,-1],['7.3',2,0],['7.3',3,Math.PI/10],
  ['7.4',.2,0],['8.2',0,0],['8.4',.75,120]
]) near(scaleTrials[ref](x),y,1e-8,ref);
console.log(`PASS 43 numerical examples, ${ticks} slider settings and sign/threshold checks`);

// Compare the three displayed readings of every lab against independent balances.
// Check all slider combinations, with extra animation samples for moving models.
assert.equal(labs.length,9);
let experiments=0;
function enumerate(params){
  return params.reduce((sets,[,,lo,hi,step]) =>
    sets.flatMap(values => Array.from({length:Math.round((hi-lo)/step)+1},
      (_,i) => [...values,+((lo+step*i).toFixed(6))])), [[]]);
}
for(const [i,[params,,draw]] of labs.entries()){
  const phases=[0,5,6].includes(i) ? [0,.25,.50,.75,1] : [0];
  for(const values of enumerate(params)){
    const [a,b] = values;
    for(const p of phases){
      const [shape,readings,seconds] = draw(values,p);
      const label = `lab ${i+1} ${values} phase ${p}`;
      assert.doesNotMatch(shape+JSON.stringify(readings), /NaN|Infinity|undefined/,label);
      checkForces(i,shape,labForces(i,a,b,p),label);
      assert.equal(readings.length,3);
      const [x,y,z] = readings.map(([,s])=>read(s));
      const check=(actual,expected,error=.005)=>near(actual,expected,error,label);
      switch(i){
        case 0: {
          const vx=a*Math.cos(b*Math.PI/180), vy=a*Math.sin(b*Math.PI/180);
          const t=seconds*p;
          check(seconds*vy-5*seconds**2,0);
          check(x,(a**2-vx**2)/20);
          check(y,vx*seconds);
          check(z,seconds);
          const ball=shape.match(/<circle cx="([^"]+)" cy="([^"]+)" r="8" fill="url\(#sphere\)"/);
          check(+ball[1],48+6.4*vx*t);
          check(+ball[2],218-6.4*(vy*t-5*t*t));
          break;
        }
        case 1: {
          const angle=a*Math.PI/180;
          check(x,20*Math.cos(angle));
          check(y,20*b*Math.cos(angle));
          check(2*z+y,20*Math.sin(angle),.015);
          assert.equal(shape.includes('fₖ'),b>0);
          break;
        }
        case 2: {
          check(x,a*b);
          if(a<2.5){
            assert.ok(Number.isNaN(y));
            assert.equal(readings[2][1],'会脱轨');
            // At separation v²/R = g cos(phi) with phi measured from the top.
            const point=shape.match(/<circle cx="([^"]+)" cy="([^"]+)" r="7"/);
            const cosPhi=(172-Number(point[2]))/55;
            check(20*(a-1-cosPhi),10*cosPhi,1e-8);
          } else {
            check(y,Math.sqrt(2*10*(a*b-2*b)));
            assert.equal(readings[2][1],a===2.5?'恰好通过':'保持接触');
            assert.equal(shape.includes('N = 0<'),a===2.5);
          }
          break;
        }
        case 3:
          check(x,2*a+b);
          check(x,3*y,.015);
          check(z,(a-b)**2/3);
          assert.ok(z>=0);
          break;
        case 4:
          check(x,10*a*1.5);
          check(y,-10*b*2);
          check(z,x+y);
          assert.equal(shape.includes('平衡'),z===0);
          break;
        case 5:
          check(x,Math.sqrt(1/a),.0005);
          check(seconds**2,16*a**3,1e-8);
          check(y,seconds/4,.0005);
          check(a*z,1,.002);
          break;
        case 6:
          check(x,2*Math.PI*Math.sqrt(a/b));
          check(y,1/(2*Math.PI*Math.sqrt(a/b)));
          check(z,Math.sqrt(b*.2**2/a));
          check(seconds,4);
          break;
        case 7:
          check(x,.8*b);
          check(y,10*x/a);
          check(z*1000+.5*1000*b*b,.5*1000*(10*x/a)**2,5);
          break;
        case 8:
          // Moment balance about B excludes T. Balance about O excludes the hinge.
          check(4*z,120*2+80*(4-a),.2);
          check(4*.6*x,120*2+80*a,.12);
          check(.8*x,y,.09);
          check(.6*x+z,200,.08);
          check(Math.hypot(y,200-z),x,.13);
          break;
      }
      experiments++;
    }
  }
}
console.log(`PASS 9 labs, ${experiments} states including contact, dissipation, orbit and beam equilibrium`);
// For m=1 and k=4, the spring passes through equilibrium at t=π/4.
for(const p of [Math.PI/16,Math.PI/8,3*Math.PI/16]){
  checkForces(6,labs[6][2]([1,4],p)[0],labForces(6,1,4,p),'spring crossing');
}
assert.equal(scales.size,24);
console.log(`PASS ${vectors} nonzero force vectors plus zero crossings across ${scales.size} diagrams`);
