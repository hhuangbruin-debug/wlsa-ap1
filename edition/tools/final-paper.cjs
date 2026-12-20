// Original WLSA semester practice. Compile the figures and math once for both locales.
const assert = require('node:assert/strict');
const katex = require('katex');
const paper = require('../materials/v3/final-paper.json');
const {mcq,frq} = paper;
assert.deepEqual([1,2,3,4,5].map(u=>mcq.filter(q=>q.unit===u).length), [1,1,6,6,6]);
assert.equal(mcq.length,20);
for(const q of mcq) {
  assert.equal(q.options.length,4);
  assert.equal(new Set(q.options).size,4);
  assert(q.solution && q.ask);
}
assert.deepEqual(Array.from('ABCD',k=>mcq.filter(q=>q.key===k).length),[5,5,5,5]);
assert.deepEqual(frq.map(q=>q.parts.reduce((n,p)=>n+p.points.length,0)),[15,12,13,20]);
function diagram(alt,body){
  return `<svg role="img" aria-label="${alt}" viewBox="0 0 400 175" class="fe-figure" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#293f5d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
}
const text=(x,y,s)=>`<text x="${x}" y="${y}" fill="#11294a" stroke="none" font-family="Inter, sans-serif" font-size="14" text-anchor="middle">${s}</text>`;
const block=(x,y,s)=>`<rect x="${x-15}" y="${y-13}" width="30" height="26" rx="2" fill="#d9eeff"/>${text(x,y+5,s)}`;
const tick=(x,y,s)=>`<path d="M${x} ${y}v4"/>${text(x,y+20,s)}`;
const line=d=>`<path stroke="#086965" stroke-width="3" d="${d}"/>`;
const figures={
  work:diagram('Force in N versus position in m. Straight lines join (0,0), (2,3) and (4,0). From 4 to 6 m the force is −2 N.',
   '<path d="M54 18V149 M41 92H360"/><path stroke-dasharray="4 5" stroke="#98a9bf" d="M54 32H154V92 M54 132H354V117 M254 117V132"/>'+
   line('M54 92L154 32L254 92 M254 132H354')+text(28,16,'F (N)')+text(376,83,'x (m)')+text(39,37,'3')+text(33,137,'−2')+text(40,109,'0')+[2,4,6].map(n=>tick(54+50*n,92,n)).join('')),
  beam:diagram('Left pivot. Upward force at L and a force 30 degrees below horizontal at 3L.',
   '<path d="M40 83H345 M40 83l-10 16h20Z M289 83A34 34 0 0 1 284.4 100"/><circle cx="40" cy="83" r="3" fill="#293f5d"/>'+
   line('M113 83V21m-5 8 5-8 5 8 M255 83l53.69 31m-11 0 11 0-5-9')+text(130,28,'F')+text(319,122,'F')+text(316,99,'30°')+text(40,120,'Pivot')+text(113,106,'L')+text(249,106,'3L')),
  potential:diagram('Potential energy in J versus x in m. Line segments join (0,6), (2,4), (4,4), (6,8), (8,0). P, Q, R, S are their respective midpoints.',
   '<path d="M48 14V140H360"/><path stroke="#9dacbb" stroke-dasharray="3 5" d="M48 84H200V140 M48 28H276V140 M124 84V140"/>'+
   line('M48 56L124 84H200L276 28L352 140')+text(23,16,'U (J)')+text(375,131,'x (m)')+text(30,60,6)+text(30,32,8)+text(30,88,4)+text(33,155,0)+[2,4,6,8].map(n=>tick(48+38*n,140,n)).join('')+
   [70,84,56,84].map((y,i)=>`<circle cx="${86+i*76}" cy="${y}" r="3.5" fill="#086965"/>`+text(86+i*76,y-14,'PQRS'[i])).join('')),
  ramp:diagram('A starts 1.8 m above B. Both enter a 4.0 m rough strip after impact.',
   '<path d="M25 56H109Q130 56 150 95T201 132H380 M56 56V132 M50 56H62 M50 132H62"/><path stroke="#96622d" stroke-dasharray="3 3" stroke-width="5" d="M260 132H380"/>'+
   block(90,43,'A')+block(221,119,'B')+text(29,99,'1.8 m')+text(319,157,'4.0 m')+text(319,116,'Rough strip')),
  pulse:diagram('Force on B in N versus time in seconds. Straight segments from (0,0) to (0.50,10) to (1.0,0).',
   '<path d="M54 16V140H352"/><path stroke-dasharray="4 5" stroke="#98a9bf" d="M54 30H194V140"/>'+
   line('M54 140L194 30L334 140')+text(25,16,'F (N)')+text(376,145,'t (s)')+text(33,35,'10')+tick(54,140,'0')+tick(194,140,'0.50')+tick(334,140,'1.0')),
  launch:diagram('A compressed spring launches the block to the right from a tabletop of height h. D is measured from below the edge to first impact.',
   '<path d="M20 28V65H177V146M20 146H383 M20 46h7l5-9 8 18 8-18 8 18 8-18 7 9h9 M130 34h35l-8-5m8 5-8 5"/><path stroke-dasharray="4 4" stroke="#086965" d="M177 52Q250 52 345 133 M345 133V146"/>'+
   block(95,52,'m')+text(157,110,'h')+text(260,166,'D')+text(342,112,'Impact')+'<path d="M177 151v6m168-6v6 M177 154H243 M277 154H345"/>'),
  drums:diagram('Front view. A on the left hangs from the larger drum, B on the right from the smaller drum. The two drums share an axle.',
   '<circle cx="194" cy="68" r="58" fill="#edf4fa"/><circle cx="194" cy="68" r="30" fill="#fff"/><path d="M136 68V135 M224 68V135 M136 68H224"/><circle cx="194" cy="68" r="3" fill="#293f5d"/>'+
   block(136,148,'A')+block(224,148,'B')+text(159,59,'xR')+text(209,59,'R')+
   line('M95 109V151m-5-7 5 7 5-7 M265 151V109m-5 7 5-7 5 7'))
};
function compile(value) {
  if(typeof value==='string'){
    const result=value.replace(/\$([^$]+)\$/g,(_,tex)=>katex.renderToString(tex,{strict:'error',trust:false}));
    assert(!result.includes('$'),value);
    return result.replace('JUSTIFY your answer in words without referring to any formulas','<strong>JUSTIFY your answer in words without referring to any formulas</strong>').replace('JUSTIFY both comparisons in words without referring to any formulas','<strong>JUSTIFY both comparisons in words without referring to any formulas</strong>');
  }
  if(Array.isArray(value))return value.map(compile);
  if(value && typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,compile(v)]));
  return value;
}
for(const q of [...mcq,...frq])if(q.figure)assert(figures[q.figure]);
process.stdout.write('window.WLSA_FINAL='+JSON.stringify({...compile(paper),figures})+';\n');
