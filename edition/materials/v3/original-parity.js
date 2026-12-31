// Adapted from the public wlsa-ap1.vercel.app release 3a66c114aa4e5096.
// Retains the original course rail, home illustration, exam tools and timed mock exam.
const hoopPhysics = (() => {
  const dt = 1 / 480, g = 9.8, m = 0.62, r = 0.12, inertia = 2 * m * r * r / 3;
  const bounds = Object.freeze({left: -4.65, right: 6.35, top: 10.5});
  const rim = Object.freeze({x: 4, y: 3.05, radius: 0.238, tube: 0.0095});
  // Side elevation, in metres. The outer edge of the FIBA arc is 6.75 m from the basket.
  const arcX = rim.x - 6.75;
  const glass = Object.freeze({x: 4.38, bottom: 2.9, top: 3.95});
  // Solid silhouette of the foot, padding, shaft and cap in hoops-art.js.
  const post = [
    {left: 4.716, right: 5.040, bottom: 0, top: 0.044},
    {left: 4.778, right: 5.027, bottom: 0.044, top: 2.113},
    {left: 4.849, right: 4.995, bottom: 2.113, top: 2.958},
    {left: 4.790, right: 4.995, bottom: 2.958, top: 3.083}
  ];
  const left = rim.x - rim.radius, right = rim.x + rim.radius;
  const clearance = r + rim.tube, exit = rim.y - 0.45 - r;
  const settleSpeed = Math.sqrt(2 * g * 0.003);
  const dragK = 0.5 * 1.2 * 0.5 * Math.PI * r * r;
  const limit = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const eps = 1e-10;
  // Normal restitution and Coulomb friction are model parameters.
  const material = {
    floor: [0.79, 0.68], glass: [0.76, 0.42], rim: [0.69, 0.5],
    post: [0.43, 0.71], wall: [0.45, 0.45], ceiling: [0.45, 0.45]
  };

  // Project an initial position supplied by the caller out of solid surfaces.
  // A ball cannot fit between the rear rim and the front face of the glass.
  function place(s) {
    s.x = limit(s.x, bounds.left + r, bounds.right - r);
    s.y = limit(s.y, r, bounds.top - r);
    function separate(x, y, radius) {
      const dx = s.x - x, dy = s.y - y, dist = Math.hypot(dx, dy);
      if (dist >= radius) return;
      s.x = x + (dist ? dx / dist : 0) * radius;
      s.y = y + (dist ? dy / dist : 1) * radius;
    }
    if (s.y >= glass.bottom && s.y <= glass.top && Math.abs(s.x - glass.x) < r) {
      s.x = glass.x + (s.x < glass.x ? -r : r);
    } else {
      separate(glass.x, limit(s.y, glass.bottom, glass.top), r);
    }
    // Find the nearest exit from the union, including the rounded corners
    // traced by the ball center. Keep a ball behind the post on that side.
    let lo = Infinity, hi = -Infinity, top = 0;
    for (const box of post) {
      const dx = s.x - limit(s.x, box.left, box.right);
      const dy = s.y - limit(s.y, box.bottom, box.top);
      if (Math.abs(dx) < r) top = Math.max(top, box.top + Math.sqrt(r * r - dx * dx));
      if (Math.abs(dy) < r) {
        const side = Math.sqrt(r * r - dy * dy);
        lo = Math.min(lo, box.left - side);
        hi = Math.max(hi, box.right + side);
      }
    }
    if (s.x > lo && s.x < hi) {
      if (top - s.y < Math.min(s.x - lo, hi - s.x)) s.y = top;
      else s.x = s.x - lo < hi - s.x ? lo : hi;
    }
    separate(left, rim.y, clearance);
    if (s.x >= right && s.x <= glass.x - r + eps && Math.hypot(s.x - right, s.y - rim.y) < clearance) {
      s.y = rim.y + (s.y < rim.y ? -1 : 1) * Math.sqrt(clearance ** 2 - (s.x - right) ** 2);
    } else {
      separate(right, rim.y, clearance);
    }
  }

  function create(x, y, vx = 0, vy = 0, omega = 0) {
    const forces = {};
    for (const key of ['gravity', 'drag', 'normal', 'friction', 'hand', 'net']) {
      forces[key] = {x: 0, y: 0};
    }
    const s = {
      x, y, vx, vy, omega, angle: 0, ax: 0, ay: 0, forces,
      scored: 0, impact: null, inNet: false
    };
    place(s);
    applied(s, null);
    return s;
  }

  function applied(s, grip) {
    const f = s.forces;
    f.normal.x = f.normal.y = f.friction.x = f.friction.y = 0;
    f.gravity.y = -m * g;
    const k = dragK * Math.hypot(s.vx, s.vy);
    f.drag.x = -k * s.vx;
    f.drag.y = -k * s.vy;
    f.hand.x = f.hand.y = 0;
    if (grip) {
      // Damped spring tracking a moving hand. Limit the target speed when a
      // pointer jumps, retaining the tracking velocity on ordinary throws.
      let u = (grip.vx || 0) + 29 * (grip.x - s.x);
      let v = (grip.vy || 0) + 29 * (grip.y - s.y);
      const scale = Math.min(1, 16 / (Math.hypot(u, v) || 1));
      const ax = 116 * (scale * u - s.vx), ay = 116 * (scale * v - s.vy);
      const gain = m * Math.min(1, 400 / (Math.hypot(ax, ay) || 1));
      f.hand.x = gain * ax;
      f.hand.y = gain * ay + m * g;
    }
    f.net.x = f.net.y = 0;
    if (s.inNet) {
      // Tapered, compliant strands. Their spring force points inward and
      // upward. The moving mesh damps lateral motion and slows the descent.
      const depth = rim.y - s.y;
      const load = limit(depth / 0.08, 0, 1) * limit((s.y - exit) / r, 0, 1);
      const offset = s.x - rim.x;
      const slope = (rim.radius - rim.tube - 0.115) / 0.45;
      const gap = rim.radius - clearance - slope * Math.min(0.45, depth);
      const pull = 145 * Math.max(0, Math.abs(offset) - gap);
      f.net.x = load * (-Math.sign(offset) * pull - 7.2 * s.vx);
      f.net.y = load * (slope * pull - 2.3 * s.vy);
    } else if (s.y < rim.y && s.y > rim.y - .46) {
      // A missed shot can brush the outside of the hanging mesh.
      const depth = rim.y - s.y, offset = s.x - rim.x;
      const gap = Math.abs(offset) - (.228 - .25 * depth);
      if (offset * s.vx < 0 && gap > 0 && gap < r) {
        const contact = Math.sin(Math.PI * gap / r);
        f.net.x = -1.9 * contact * s.vx;
        f.net.y = -.45 * contact * s.vy;
      }
    }
    s.ax = (f.hand.x + f.drag.x + f.net.x) / m;
    s.ay = (f.hand.y + f.drag.y + f.net.y + f.gravity.y) / m;
  }

  // Sweep the ball center against expanded shapes. The first intersection
  // wins even if the whole obstacle would be crossed within one time step.
  function hit(s, vx, vy, remaining) {
    let best = null;
    function offer(t, nx, ny, type) {
      if (t < -eps || t > remaining || (best && t >= best.t) || nx * vx + ny * vy >= -eps) return;
      best = {t: Math.max(0, t), nx, ny, type};
    }
    if (vy < 0) offer((r - s.y) / vy, 0, 1, 'floor');
    if (vy > 0) offer((bounds.top - r - s.y) / vy, 0, -1, 'ceiling');
    if (vx < 0) offer((bounds.left + r - s.x) / vx, 1, 0, 'wall');
    if (vx > 0) offer((bounds.right - r - s.x) / vx, -1, 0, 'wall');
    const minX = s.x + Math.min(0, vx * remaining), maxX = s.x + Math.max(0, vx * remaining);
    const minY = s.y + Math.min(0, vy * remaining), maxY = s.y + Math.max(0, vy * remaining);
    if (maxX >= post[0].left - r && minX <= post[0].right + r) {
      for (const box of post) {
        if (minY > box.top + r || maxY < box.bottom - r) continue;
        if (vx) {
          const t = ((vx > 0 ? box.left - r : box.right + r) - s.x) / vx;
          const y = s.y + vy * t;
          if (y >= box.bottom && y <= box.top) offer(t, vx > 0 ? -1 : 1, 0, 'post');
        }
        if (vy) {
          const t = ((vy > 0 ? box.bottom - r : box.top + r) - s.y) / vy;
          const x = s.x + vx * t;
          if (x >= box.left && x <= box.right) offer(t, 0, vy > 0 ? -1 : 1, 'post');
        }
        circle(box.left, box.top, r, 'post');
        circle(box.right, box.top, r, 'post');
        circle(box.left, box.bottom, r, 'post');
        circle(box.right, box.bottom, r, 'post');
      }
    }
    if (maxY < glass.bottom - r || minY > glass.top + r ||
        maxX < left - clearance || minX > glass.x + r) return best;

    function circle(x, y, radius, type) {
      const dx = s.x - x, dy = s.y - y;
      const dot = dx * vx + dy * vy;
      if (dot >= 0) return;
      const vv = vx * vx + vy * vy;
      const disc = dot * dot - vv * (dx * dx + dy * dy - radius * radius);
      if (disc <= 0) return;
      const time = Math.max(0, (-dot - Math.sqrt(disc)) / vv);
      if (time > remaining) return;
      const a = dx + time * vx, b = dy + time * vy, d = Math.hypot(a, b);
      if (d > eps) offer(time, a / d, b / d, type);
    }
    circle(left, rim.y, clearance, 'rim');
    circle(right, rim.y, clearance, 'rim');
    circle(glass.x, glass.bottom, r, 'glass');
    circle(glass.x, glass.top, r, 'glass');
    if (vx) {
      const nx = vx > 0 ? -1 : 1;
      const time = (glass.x + nx * r - s.x) / vx;
      const y = s.y + time * vy;
      if (y >= glass.bottom && y <= glass.top) offer(time, nx, 0, 'glass');
    }
    return best;
  }

  function impulse(s, {nx, ny, type}, held) {
    const approaching = -(s.vx * nx + s.vy * ny);
    if (approaching <= 0) return;
    const [bounce, mu] = material[type];
    let e = held ? 0 : bounce * limit((approaching - 0.15) / 0.65, 0, 1);
    // Settle rebounds below 3 mm into continuous rolling contact. Otherwise
    // a barely visible hop switches the displayed support force on and off.
    if (type === 'floor' && e * approaching < settleSpeed) e = 0;
    const jn = (1 + e) * m * approaching;
    // Contact arm is -r n. In the tangent direction t = (-ny,nx) the
    // surface velocity is v·t - r omega. Limit the sticking impulse to μJn.
    const tx = -ny, ty = nx;
    const slip = s.vx * tx + s.vy * ty - r * s.omega;
    const stick = -slip / (1 / m + r * r / inertia);
    let jt = limit(stick, -mu * jn, mu * jn);
    // At a floor/wall corner, a second contact can kick the ball off the
    // floor again from residual spin. Allow the wall to slip for tiny lifts.
    if (ny === 0 && s.y <= r + eps && s.vy === 0 && ty * jt > 0 && ty * jt < m * settleSpeed) jt = 0;
    s.omega -= r * jt / inertia;
    if (type === 'floor' && !e && stick === jt) {
      // Rolling resistance torque 0.035 r N acts against spin. Solve for
      // the matching change in center speed that preserves no-slip rolling.
      const dv = 0.035 * jn / (m + inertia / (r * r));
      const extra = limit(m * limit(-s.omega * r, -dv, dv), -mu * jn - jt, mu * jn - jt);
      jt += extra;
      s.omega += extra / (m * r);
    }
    s.vx += (jn * nx + jt * tx) / m;
    s.vy += (jn * ny + jt * ty) / m;
    if (type === 'floor' && !e) { s.y = r; s.vy = 0; }
    s.forces.normal.x += jn * nx / dt;
    s.forces.normal.y += jn * ny / dt;
    s.forces.friction.x += jt * tx / dt;
    s.forces.friction.y += jt * ty / dt;
    if (approaching > (s.impact?.strength || 0.15)) {
      s.impact = {type, x: s.x - nx * r, y: s.y - ny * r, strength: approaching};
    }
  }

  function advance(s, vx, vy, elapsed, held) {
    const x = s.x + vx * elapsed, y = s.y + vy * elapsed;
    if (!held && !s.inNet && s.y >= rim.y && y < rim.y) {
      const crossing = s.x + vx * (rim.y - s.y) / vy;
      if (Math.abs(crossing - rim.x) < rim.radius - clearance) {
        s.scored++;
        s.inNet = true;
      }
    }
    if (y <= exit || y > rim.y + r || Math.abs(x - rim.x) > 0.36) s.inNet = false;
    s.x = x;
    s.y = y;
    s.angle += s.omega * elapsed;
  }

  function step(s, grip = null) {
    s.impact = null;
    applied(s, grip);
    // Midpoint displacement for free flight and impulse response at each
    // swept contact. Retain the unused time for secondary hits in the step.
    let vx = s.vx + 0.5 * dt * s.ax, vy = s.vy + 0.5 * dt * s.ay;
    s.vx += dt * s.ax;
    s.vy += dt * s.ay;
    let remaining = dt;
    for (let i = 0; i < 8 && remaining > eps; i++) {
      const collision = hit(s, vx, vy, remaining);
      advance(s, vx, vy, collision ? collision.t : remaining, !!grip);
      if (!collision) break;
      remaining -= collision.t;
      impulse(s, collision, !!grip);
      vx = s.vx;
      vy = s.vy;
    }
    const {normal, friction} = s.forces;
    s.ax += (normal.x + friction.x) / m;
    s.ay += (normal.y + friction.y) / m;
    return s;
  }

  return {dt, g, m, r, inertia, bounds, rim, arcX, glass, create, step};
})();

// Pointer velocity stays independent of the camera, a blocked grip and the
// render loop. Coordinates are CSS pixels, positive y points up.
const hoopGesture=(()=>{
 const {hypot,min,max}=Math;
 function create(x,y,time,scale){
  return {scale,x,y,moved:false,points:[{x,y,time}],vx:0,vy:0,stroke:null,restart:null}
 }
 function sample(g,x,y,time){
  const points=g.points,prev=points[points.length-1];
  if(time<prev.time||hypot(x-prev.x,y-prev.y)<.7)return;
  if(hypot(x-g.x,y-g.y)>3)g.moved=true;
  if(!g.moved)return;
  // Following a long hold the old timestamp is not a measure of how long
  // the new flick took. Keep one frame of stationary history at its start.
  // A new stroke after a hold is independent of the pickup motion.
  if(g.stroke&&!g.restart&&time-prev.time>120)g.restart=prev;
  if(time-prev.time>72){
   points.splice(0,points.length,{x:prev.x,y:prev.y,time:time-32});
  }
  if(time===prev.time&&points.length>1)points.pop();
  points.push({x,y,time});
  while(points.length>2&&time-points[0].time>88)points.shift();
  const start=points[0];
  let sum=0,at=0,ax=0,ay=0,tt=0,tx=0,ty=0;
  for(const p of points){
   const age=(time-p.time)/1000,w=Math.exp(-age*17);
   sum+=w;at+=age*w;ax+=(p.x-x)*w;ay+=(p.y-y)*w;
   tt+=age*age*w;tx+=age*(p.x-x)*w;ty+=age*(p.y-y)*w
  }
  const den=tt*sum-at*at;
  const seconds=max(12,time-start.time)/1000;
  const vx=(den>1e-9&&time-start.time>=12?(at*ax-tx*sum)/den:(x-start.x)/seconds)/g.scale;
  const vy=(den>1e-9&&time-start.time>=12?(at*ay-ty*sum)/den:(y-start.y)/seconds)/g.scale;
  const speed=hypot(vx,vy),cap=min(1,12/(speed||1));
  g.vx=vx*cap;g.vy=vy*cap;
  // A stationary hand and a remembered throw are different quantities.
  // Spatial checkpoints keep a short wrist recoil from replacing the last
  // clear stroke, even when the pointer pauses before lift-off.
  const last=g.stroke;
  const anchor=g.restart||last||g;
  const dx=x-anchor.x,dy=y-anchor.y,d=hypot(dx,dy);
  // A flick can end between two checkpoints. Count its last forward
  // sample without refreshing the throw on a stationary finger or recoil.
  if(last&&time-last.time<70&&speed>.65&&speed*g.scale>55&&
     (x-prev.x)*last.ux+(y-prev.y)*last.uy>0)last.activeAt=time;
  if(d<(g.restart?14:7))return;
  const ux=dx/d,uy=dy/d;
  const aligned=last&&ux*last.ux+uy*last.uy>.72;
  if(last&&!aligned&&d<19)return;

  // Blend small course corrections. On a real turn use only the new
  // movement, since the velocity fit may still include the old direction.
  const continuing=aligned&&!g.restart;
  const mix=continuing ? .45 : 0;
  const sx=ux*(1-mix)+(last?.ux||0)*mix,sy=uy*(1-mix)+(last?.uy||0)*mix;
  const length=hypot(sx,sy);
  const along=vx*ux+vy*uy;
  const segmentTime=max(16,time-max(start.time,last?.time??start.time));
  const measured=along>.7*speed?along:d*1000/(segmentTime*g.scale);
  // Slow placement must not generate a minimum launch impulse. Ignore
  // hand tremor without refreshing the time of the previous flick.
  if(measured<.65||measured*g.scale<55)return;
  // Roll off fast flicks gradually instead of clipping all of them at 12 m/s.
  const raw=1.24*measured,extra=max(0,raw-5);
  const speedOut=min(raw,5)+7*extra/(7+extra);
  const strength=continuing&&time-last.time<90?max(speedOut,last.speed*.95):speedOut;
  g.restart=null;
  g.stroke={x,y,time,activeAt:time,ux:sx/length,uy:sy/length,speed:strength}
 }
 // Allow time for finger lift and a little recoil. Once the hand has
 // stopped, release from rest even if the browser sent no more moves.
 const grace=160,stop=240;
 function canThrow(g,now){
  return !!g.stroke&&now-g.stroke.activeAt<stop
 }
 function launch(g,now){
  if(!canThrow(g,now))return {vx:0,vy:0};
  const s=g.stroke,u=max(0,(now-s.activeAt-grace)/(stop-grace));
  const speed=s.speed*(1-u*u*(3-2*u));
  return {vx:speed*s.ux,vy:speed*s.uy}
 }
 return {create,sample,canThrow,launch}
})();

// Coordinates inside the hoop artwork are millimetres, measured from the rim.
const hoopArt=(()=>{
 const ink='#122951',steel='#477bb2',ice='#c6e1f9',white='#f9fdff',tau=Math.PI*2;
 const surface=(w,h)=>{
  if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas
 };
 // Keep a few exact half-size copies. Single-pass downscaling can leave
 // holes in fine outlines and make the grain shimmer during a long shot.
 function sizes(image,count){
  const copies=[image];
  while(--count){
   const next=surface(image.width/2,image.height/2);
   next.getContext('2d').drawImage(image,0,0,next.width,next.height);
   copies.push(next);image=next
  }
  return copies
 }
 function pick(copies,width){
  const pixels=width*(globalThis.devicePixelRatio||1);
  let i=0;
  while(i+1<copies.length&&copies[i].width>pixels*1.65)i++;
  return copies[i]
 }
 function stops(gradient,colors){
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
  return gradient
 }
 const tint=(c,x,y,u,v,...colors)=>stops(c.createLinearGradient(x,y,u,v),colors);
 function path(c,pts,fill,edge,size=9){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(edge){c.lineWidth=size;c.strokeStyle=edge;c.stroke()}
 }
 const line=(c,pts,color,size)=>path(c,pts,null,color,size);
 function bolt(c,x,y,r=12){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=ink;c.fill();
  c.beginPath();c.arc(x-r*.11,y-r*.17,r*.63,0,tau);c.fillStyle=ice;c.fill();
 }
 function beam(c,x,y,u,v,w){
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  const d=Math.hypot(v-y,u-x),b=w/2;
  path(c,[0,-b,d,-b,d,b,0,b],tint(c,0,-b,0,b,white,ice,'#88b4e6'),ink,10);
  line(c,[2,b*.65,d-2,b*.65],steel,w*.22);
  c.restore()
 }
 function frame(c){
  // Box-section truss with paired gussets and pivot hardware.
  path(c,[405,-692,545,-645,545,74,405,35],steel,ink);
  beam(c,514,-612,922,57,64);
  beam(c,506,70,915,626,72);
  beam(c,500,26,930,44,105);
  beam(c,525,-558,779,2,42);
  path(c,[790,-33,922,-33,965,13,966,223,928,223,816,81],
   tint(c,785,40,971,40,ice,'#6b9ed6'),ink);
  line(c,[790,-19,911,-19,951,20],white,8);
  bolt(c,828,32,16);bolt(c,924,76,16);
  path(c,[854,92,964,94,995,112,995,3004,849,3004],
   tint(c,850,90,996,90,'#5786bd','#294f89','#183562'),ink,12);
  path(c,[964,94,995,112,995,2940,964,2940],'#0b2249');
  line(c,[868,123,863,2856],'#88b9e7',9);
  path(c,[837,462,951,464,950,748,844,747,796,656],tint(c,800,500,956,500,ice,'#74a5d9'),ink);
  line(c,[837,484,845,720],white,7);
  bolt(c,893,519,17);bolt(c,893,680,17);
  // Padded upright and the steel foot. No cast shadow on the playing surface.
  path(c,[775,2978,995,2978,1040,3006,1040,3044,716,3044,716,3008],steel,ink,11);
  path(c,[716,3008,1040,3006,1040,3044,716,3044],ink);
  line(c,[734,3005,1009,3005],ice,8);
  path(c,[794,968,823,937,982,937,1027,965,1027,2971,1002,2994,802,2994,778,2975,778,988],
   tint(c,778,0,1027,0,'#3466a3','#1a4183','#15316f','#0d244f'),ink,13);
  path(c,[963,962,996,947,1026,966,1026,2971,998,2988,963,2975],'#0c2047');
  path(c,[794,969,824,942,979,942,1007,959,960,974],'#6594c4');
  line(c,[798,2971,798,1007,813,982,945,982],'#6998cb',7);
  line(c,[963,980,963,2967],'#31528a',6);
  for(const y of [1074,2848]){
   path(c,[785,y,962,y+48,1021,y+37,1021,y+79,962,y+89,785,y+41],'#0e2855');
   line(c,[785,y,962,y+48,1018,y+38],'#527db7',6)
  }
  // Sewn chevrons wrap onto the narrow return of the padding.
  for(let i=0;i<2;i++){
   const y=1260+i*107;
   path(c,[783,y+64,885,y,962,y+53,962,y+103,885,y+54,783,y+117],i?'#5d9bd8':'#d4e8fb');
   path(c,[962,y+53,1020,y+38,1020,y+88,962,y+103],i?'#2b548e':'#7096be')
  }
 }
 function glass(c){
  // A shallow return gives the laminated glass a visible edge. The board's
  // centreline meets the mounting plate at x = 380, y = 0.
  const xy=(x,y)=>[x,y+(x-380)*.49];
  const quad=(l,t,r,b)=>[...xy(l,t),...xy(r,t),...xy(r,b),...xy(l,b)];
  path(c,[...xy(200,-900),226,-998,585,-821,...xy(560,-900)],ice,ink,10);
  path(c,[...xy(560,-900),585,-821,585,229,...xy(560,150)],
   tint(c,558,0,585,0,'#9dc5e9','#4773ac'),ink,10);
  path(c,quad(200,-900,560,150),
   tint(c,200,-920,560,115,'#d5f3ffcf','#99c8ee94','#83bde99c','#5996d7a8'),ink,12);
  c.save();c.clip();
  path(c,[202,-993,460,-870,206,-140],'#ffffff64');
  path(c,[477,-877,522,-857,203,48,203,-99],'#ffffff51');
  path(c,[552,-510,552,-336,351,141,290,88],'#ffffff33');
  path(c,[549,-263,549,-241,392,170,375,165],'#ffffff68');
  c.restore();
  path(c,quad(216,-858,544,100),'#ffffff06','#ffffffec',12);
  path(c,quad(322,-455,438,-3),'#a2d2ff20','#325d915e',24);
  path(c,quad(322,-455,438,-3),'#ffffff13',white,15);
  line(c,[...xy(205,-889),...xy(205,119)],'#295588',8);
  line(c,[...xy(207,-897),...xy(551,-897)],white,5);
  for(const x of [232,528])for(const y of [-815,60])bolt(c,...xy(x,y),10);
  path(c,[...xy(195,100),...xy(564,100),...xy(564,154),...xy(195,154)],
   tint(c,196,40,561,160,'#416eab','#173e78','#10285a'),ink,8);
  line(c,[...xy(202,110),...xy(555,110)],'#87b9ee',8);
  path(c,[...xy(564,100),590,174,590,227,...xy(564,154)],ink,ink,5)
 }
 function mount(c){
  path(c,[355,-96,426,-62,426,87,355,54],tint(c,350,-33,424,-31,'#739dc3','#416d9b'),ink,8);
  for(const y of [-60,35])bolt(c,404,y+15,9);
  path(c,[341,-78,373,-64,373,77,341,61],'#ad341d',ink,9);
  path(c,[239,0,346,-19,347,66,310,59],tint(c,268,-5,317,60,'#ff7925','#cd3717','#852121'),ink,8);
  path(c,[228,-14,328,-30,371,-9,348,7,235,6],'#ff7c21',ink,7);
  line(c,[247,-10,324,-21,355,-9],'#ffc56c',6);
  line(c,[250,4,343,4],'#dc3d10',9);
  bolt(c,328,28,11)
 }
 let panel;
 function board(ctx,x,y,S){
  // The camera zooms continuously. Rasterise just once, above the largest
  // normal display density, and composite in CSS pixels on each frame.
  if(!panel){
   const image=surface(452,2052),c=image.getContext('2d');
   c.scale(.5,.5);c.translate(-168,1022);c.lineJoin='round';c.lineCap='round';
   frame(c);glass(c);mount(c);
   panel=sizes(image,3)
  }
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(pick(panel,.904*S),x+.168*S,y-1.022*S,.904*S,4.104*S);ctx.restore()
 }
 function rim(ctx,x,y,S,front){
  ctx.save();ctx.translate(x,y);ctx.scale(S/1000,S/1000);ctx.lineCap='round';
  function arc(dy,w,stroke){
   ctx.beginPath();ctx.ellipse(0,dy,238,48,0,0,Math.PI,!front);
   ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()
  }
  arc(0,19+Math.max(6,940/S),ink);
  arc(0,19,tint(ctx,-238,0,238,0,'#c6401d','#ff7824','#f15211','#ce3414','#f7691b'));
  arc(4,7,front?'#bd3110':'#a52b14');
  arc(-4,5,tint(ctx,-238,0,238,0,'#ff8c31','#ffe0a1','#ff9633','#ff7130','#ffc55d'));
  ctx.restore()
 }
 let hide;
 function leather(){
  // The grain follows the sphere. A jittered, latitude-dependent count keeps
  // the pebbles foreshortened along the silhouette without per-frame noise.
  const texture=surface(320,320),c=texture.getContext('2d');
  c.translate(160,160);c.scale(1.6,1.6);
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.fillStyle='#f77821';c.fillRect(-100,-100,200,200);
  let seed=37;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let ring=0;ring<32;ring++){
   const phi=ring*.049,n=Math.max(1,Math.round(tau*Math.sin(phi)/.052));
   for(let i=0;i<n;i++){
    const a=tau*(i+.5*(ring%2)+.26*rand())/n;
    const r=100*Math.sin(phi+.014*rand()),x=r*Math.cos(a),y=r*Math.sin(a);
    const b=1.4+rand()*.65,d=b*Math.cos(phi);
    c.beginPath();c.ellipse(x+.4,y+.75,d,b,a,0,tau);c.fillStyle='#9d260454';c.fill();
    c.beginPath();c.ellipse(x-.35,y-.45,d,b,a,0,tau);c.fillStyle='#ffc26080';c.fill()
   }
  }
  return sizes(texture,4)
 }
 function ball(ctx,x,y,radiusPx,angle=0){
  if(!(radiusPx>0))return;
  if(!hide)hide=leather();
  const c=ctx,r=radiusPx,channel=5.9+22/r,edge=3.7+52/r;
  c.save();c.translate(x,y);c.scale(r/100,r/100);c.imageSmoothingEnabled=true;
  c.beginPath();c.arc(0,0,100,0,tau);c.clip();
  c.save();c.rotate(-angle-.39);
  c.drawImage(pick(hide,r*2),-100,-100,200,200);
  c.beginPath();
  c.moveTo(-100,7);c.bezierCurveTo(-60,-15,39,-27,100,-6);
  c.moveTo(2,-100);c.bezierCurveTo(30,-73,34,57,-1,100);
  c.moveTo(-38,-94);c.bezierCurveTo(-87,-62,-79,45,-48,90);
  c.moveTo(38,-94);c.bezierCurveTo(83,-70,91,54,43,92);
  for(const [w,color] of [[channel+4,'#ffad57'],[channel+2,'#ac380c'],[channel,'#231e28']]){
   c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  c.restore();
  // The seams turn with the ball while the key light stays in world space.
  const light=c.createRadialGradient(-43,-53,2,-18,-18,123);
  for(const [offset,color] of [[0,'#fff8c5a8'],[.21,'#ffcb513f'],[.46,'#fc581000'],
   [.70,'#92240348'],[.88,'#4d120990'],[.96,'#65201978'],[1,'#ff9d4a88']])light.addColorStop(offset,color);
  c.fillStyle=light;c.fillRect(-100,-100,200,200);
  c.beginPath();c.arc(0,0,100-edge*.5,0,tau);c.lineWidth=edge;c.strokeStyle='#251f2b';c.stroke();
  c.restore()
 }
 return {board,rim,ball}
})();

// Coordinates relative to the rim, in metres. Y points down, Z toward the viewer.
const hoopNet = (() => {
  const count = 12, projection = .048 / .238;
  const radii = [.238, .213, .182, .155, .136, .121, .112, .109, .113];
  const depths = [0, .045, .101, .159, .219, .279, .339, .398, .455];
  const last = radii.length - 1;

  function create() {
    const nodes = [], links = [];
    const layers = [0, 1].map(() => ({cords: [], knots: [], hem: []}));
    const point = (row, j) => nodes[row * count + (j + count) % count];
    for (let row = 0; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        // Half a pitch between rows forms the opposing diagonals of each knot.
        const angle = (j + .25 + .5 * (row % 2)) * 2 * Math.PI / count;
        const x = radii[row] * Math.cos(angle), y = depths[row], z = radii[row] * Math.sin(angle);
        const p = {x, y, z, px: x, py: y, pz: z, x0: x, y0: y, z0: z, fixed: !row};
        nodes.push(p);
        if (row) layers[+(z > 0)].knots.push(p);
      }
    }
    function tie(a, b, stiffness, visible) {
      const length = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      links.push({a, b, length, stiffness});
      if (visible) layers[+(a.z + b.z >= 0)][visible].push({a, b});
    }
    for (let row = 1; row <= last; row++) {
      for (let j = 0; j < count; j++) {
        const p = point(row, j);
        tie(p, point(row - 1, j), .75, 'cords');
        tie(p, point(row - 1, j + (row % 2 ? 1 : -1)), .75, 'cords');
        // Soft, invisible cross-links resist folding without locking the weave.
        tie(p, point(row, j + 1), row === last ? .55 : .2, row === last && 'hem');
        if (row > 1) tie(p, point(row - 2, j), .13);
        if (j < count / 2) tie(p, point(row, j + count / 2), .08);
      }
    }
    return {nodes, links, layers, awake: 0};
  }

  function step(net, s, dt) {
    const bx = s.x - 4, by = 3.05 - s.y;
    const near = Math.abs(bx) < .52 && by > -.13 && by < .78;
    if (near) net.awake = 2.8;
    else if (net.awake <= 0) return;
    else net.awake -= dt;
    const {nodes, links} = net;
    const damping = Math.exp(-4.8 * dt), h2 = dt * dt;
    const load = s.inNet && s.forces.net;
    for (let i = count; i < nodes.length; i++) {
      const p = nodes[i];
      if (net.awake <= 0) {
        p.px = p.x = p.x0;
        p.py = p.y = p.y0;
        p.pz = p.z = p.z0;
        continue;
      }
      // Damped Verlet integration. Bound the inherited velocity when a pointer
      // moves the ball through several diamonds between consecutive frames.
      const dx = p.x - p.px, dy = p.y - p.py, dz = p.z - p.pz;
      const decay = damping * Math.min(1, 5 * dt / (Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-8));
      p.px = p.x; p.py = p.y; p.pz = p.z;
      const contact = load ? Math.max(0, 1 - Math.abs(p.y - by) / .19) : 0;
      p.x += dx * decay + h2 * (32 * (p.x0 - p.x) - (load ? load.x * contact * 1.7 : 0));
      p.y += dy * decay + h2 * (50 * (p.y0 - p.y) + (load ? load.y * contact * 2.4 : 0));
      p.z += dz * decay + h2 * 68 * (p.z0 - p.z);
    }
    if (net.awake <= 0) return;

    // Transmit a lateral pull through the hanging skirt, even before the ball
    // reaches it. Move each ring as a unit, leaving individual knots free to stretch.
    if (s.inNet) {
      const gain = .31 * Math.max(0, Math.min(1, by / .095, (.575 - by) / .12));
      for (let row = 1; row <= last; row++) {
        const start = row * count;
        let center = 0;
        for (let i = start; i < start + count; i++) center += nodes[i].x;
        const pull = bx * Math.min(1, depths[row] / Math.max(.11, by + .04));
        const shift = gain * (pull - center / count);
        for (let i = start; i < start + count; i++) {
          nodes[i].x += shift;
          nodes[i].px += .78 * shift;
        }
      }
    }

    // Project cord lengths, then keep each mobile knot outside the ball.
    // The ball solver owns the reaction force and scoring.
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < links.length; i++) {
        const {a, b, length, stiffness} = links[pass === 1 ? links.length - 1 - i : i];
        const x = a.x - b.x, y = a.y - b.y, z = a.z - b.z;
        const distance = Math.sqrt(x * x + y * y + z * z);
        const k = stiffness * (1 - length / (distance || 1e-8)) * (b.fixed ? 1 : .5);
        a.x -= x * k; a.y -= y * k; a.z -= z * k;
        if (!b.fixed) {
          b.x += x * k; b.y += y * k; b.z += z * k;
        }
        if (a.y0 > b.y0 && a.y - b.y < .58 * (a.y0 - b.y0)) {
          const gap = (.58 * (a.y0 - b.y0) - (a.y - b.y)) * (b.fixed ? .65 : .32);
          a.y += gap;
          if (!b.fixed) b.y -= gap;
        }
      }
      if (!near) continue;
      const radius = s.inNet ? .129 : .123;
      for (let i = count; i < nodes.length; i++) {
        const p = nodes[i], x = p.x - bx, y = p.y - by, z = p.z;
        const d2 = x * x + y * y + z * z;
        if (d2 >= radius * radius) continue;
        const push = .92 * (radius / (Math.sqrt(d2) || 1e-8) - 1);
        p.x += x * push; p.y += y * push; p.z += z * push;
      }
    }
  }

  function draw(net, ctx, x, y, S, front) {
    const {cords, knots, hem} = net.layers[front ? 1 : 0];
    const thread = Math.max(.68, .0063 * S), border = Math.max(.92, .0068 * S);
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    for (const {a, b} of cords) {
      ctx.moveTo(a.x * S, (a.y + a.z * projection) * S);
      ctx.lineTo(b.x * S, (b.y + b.z * projection) * S);
    }
    for (const {a, b} of hem) {
      const ax = a.x * S, ay = (a.y + a.z * projection) * S;
      const bx = b.x * S, by = (b.y + b.z * projection) * S;
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + .011 * S, bx, by);
    }
    ctx.lineWidth = thread + border;
    ctx.strokeStyle = front ? '#143f73dc' : '#38659591';
    ctx.stroke();
    ctx.lineWidth = thread;
    ctx.strokeStyle = front ? '#fff' : '#d4ecff';
    ctx.stroke();
    ctx.beginPath();
    const r = .9 * thread;
    for (const p of knots) {
      const u = p.x * S, v = (p.y + p.z * projection) * S;
      ctx.moveTo(u + r, v);
      ctx.arc(u, v, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = front ? '#fff' : '#d0e7fc';
    ctx.fill();
    ctx.restore();
  }
  return {create, step, draw};
})();

// Court coordinates are SI units. The camera alone converts to screen space.
const hoops=(()=>{
 const t=trLevel, P=hoopPhysics, bounds=P.bounds, dt=P.dt, {hypot,abs,min,max,sin,cos,PI}=Math;
 const clamp=(n,l,h)=>min(h,max(l,n));
 const forceInfo=[
  ['gravity','mg',t('Gravity','重力'),'#c84a17'],
  ['drag','Fᴅ',t('Drag','空气阻力'),'#00766e'],
  ['normal','N',t('Normal','支持力'),'#ae4018'],
  ['friction','f',t('Friction','摩擦力'),'#c12558'],
  ['net','T',t('Net','球网作用力'),'#037693'],
  ['hand','Fʜ',t('Hand','手的作用力'),'#165eac']
 ];
 const glyph={
  play:'M6 4l13 8-13 8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  reset:'M3 12a9 9 0 1 0 2.7-6.4L3 8M3 3v5h5',
  expand:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
  shrink:'M10 4v6H4M14 4v6h6M14 20v-6h6M10 20v-6H4',
  step:'M5 5l10 7-10 7ZM19 5v14',
  grab:'M8.5 12V4a1.6 1.6 0 0 1 3.2 0v6-7a1.6 1.6 0 0 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v6c0 5-3.6 8-7 8-3.2 0-5.4-1.2-7.2-4l-4.3-6a1.9 1.9 0 0 1 3-2z'
 };
 const icon=k=>`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="${k==='play'||k==='pause'?'currentColor':'none'}" stroke-width="${k==='play'||k==='pause'?1:1.8}"><path d="${glyph[k]}"/></svg>`;
 const button=(k,label,content=icon(k),extra='')=>`<button type="button" data-court="${k}" aria-label="${label}" title="${label}" ${extra}>${content}</button>`;
 const hint=()=>icon('grab')+'<span>'+t('Drag & throw','拖动投篮')+'</span>';
 function html(){
  return `<div class="hoop-slot"><div class="hoop" role="group" aria-label="${t('Basketball physics','篮球运动与受力')}">
    <canvas aria-hidden="true"></canvas>
    <div class="hoop-tools">
     <div class="hoop-indicators"><div class="hoop-status" aria-live="polite">${hint()}</div><span>g = 9.8 m/s²</span></div>
     <div class="hoop-buttons">
      ${button('play',t('Drop ball','松开篮球'))}
      ${button('step',t('Step 1/60 s','前进 1/60 秒'),icon('step'),'hidden')}
      ${button('speed',t('Playback speed','播放速度'),'1×')}
      ${button('reset',t('Reset shot','复位'))}<i></i>
      ${button('expand',t('Expand court','展开球场'))}
     </div>
    </div>
    <div class="hoop-court">
     <button type="button" class="hoop-grab" aria-label="${t('Basketball. Drag and release, or press Enter to drop.','篮球。拖动后松手投篮，或按回车松开。')}"></button>
    </div>
    <div class="hoop-metrics">
     ${[['v','m/s',t('Speed','速率')],['a','m/s²',t('Acceleration magnitude','加速度大小')],['ΣF','N',t('Net force magnitude','合力大小')]].map(([symbol,unit,label])=>`<span title="${label}"><em>${symbol}</em><output aria-live="off" aria-label="${label}"></output><small>${unit}</small></span>`).join('')}
    </div>
    <div class="hoop-forces">${forceInfo.map(([,symbol,label,color])=>`<span title="${symbol}"><b style="--force:${color}">${label}</b><output aria-live="off" aria-label="${label}"></output><small>N</small></span>`).join('')}</div>
   </div></div>`
 }
 let dispose;
 function mount(slot){
  dispose?.();dispose=null;
  if(!slot)return;
  const scene=slot.querySelector('.hoop'),find=s=>scene.querySelector(s);
  const canvas=find('canvas'),frontBuffer=canvas.getContext('2d'),grab=find('.hoop-grab');
  const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d');
  if(!ctx||!frontBuffer)return;
  const values=scene.querySelectorAll('output'),status=find('.hoop-status'),buttonFor=k=>find('[data-court="'+k+'"]');
  const events=new AbortController(),on=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const popup=document.createElement('dialog');
  popup.className='hoop-big';popup.setAttribute('aria-label',scene.getAttribute('aria-label'));
  const zoomed=()=>popup.open;
  let ball,net,grip,impacts=[],swish=-1,phase='',steps=0,rate=1;
  let pointer=null,hover=false,visible=true,frame=0,last=0,debt=0,settled=0;
  let width=0,height=0,top=0,bottom=0,scale=1,ox=0,oy=0,hit=64;
  let baseY=0,ratio=0;
  const labels=new Map();
  const toX=x=>ox+x*scale, toY=y=>oy-y*scale;
  const iconOf=(k,symbol,label)=>{
   const b=buttonFor(k);
   b.innerHTML=icon(symbol);b.title=label;b.setAttribute('aria-label',label)
  };
  function mode(next){
   if(phase===next)return;
   phase=next;scene.dataset.phase=next;
   const moving=phase==='live'||phase==='held';
   iconOf('play',moving?'pause':'play',moving?t('Pause','暂停'):phase==='paused'?t('Resume','继续'):t('Drop ball','松开篮球'));
   if(next==='ready'||next==='rest')status.innerHTML=hint();
   else if(next==='held')status.textContent=t('Release to drop','松手下落');
   else if(next==='paused')status.textContent=t('Paused','已暂停');
   else status.textContent='';
   debt=0;last=performance.now()
  }
  function size(){
   const w=scene.clientWidth,h=scene.clientHeight,court=find('.hoop-court');
   if(!w||!h)return;
   const dpr=clamp(devicePixelRatio||1,1,3),inset=court.offsetTop,end=inset+court.clientHeight;
   if(w===width&&h===height&&top===inset&&bottom===end&&dpr===ratio)return;
   width=w;height=h;top=inset;bottom=end;ratio=dpr;
   const W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(canvas.width!==W||buffer.width!==W)canvas.width=buffer.width=W;
   if(canvas.height!==H||buffer.height!==H)canvas.height=buffer.height=H;
   frontBuffer.globalCompositeOperation='copy';
   ctx.setTransform(W/w,0,0,H/h,0,0);
   const margin=zoomed()?16:7;
   // Keep both end walls and the floor stripe in view. Scale equally on both axes.
   const floorPad=clamp((bottom-top)*.08,18,30);
   scale=min((width-2*margin)/(bounds.right-bounds.left),(bottom-top-margin-floorPad)/4.25);
   ox=(width-scale*(bounds.left+bounds.right))/2;
   baseY=min(bottom-floorPad,(top+bottom)/2+2.9*scale);
   hit=max(72,Math.round(2*P.r*scale+28));
   grab.style.setProperty('--hit',hit+'px');
   scene.style.setProperty('--grid',clamp(Math.round(scale*.42),22,38)+'px');
   labels.clear();camera(0,true);paint()
  }
  function camera(elapsed,snap=false){
   // A fixed projection keeps the ball the same size from pickup to landing.
   // Follow vertically only when necessary, with room for the next rebound.
   if(!width)return;
   const head=top+5+P.r*scale,foot=bottom-5-P.r*scale;
   const lo=head+ball.y*scale,hi=foot+ball.y*scale;
   if(pointer&&!snap){
    oy=clamp(oy,lo,hi);
    return
   }
   const lead=clamp(ball.vy*.13,-1.1,1.1)*scale;
   const desired=max(baseY,lo+max(0,lead)+.13*scale);
   const mix=snap?1:1-Math.exp(-elapsed*12);
   oy=clamp(oy+(desired-oy)*mix,lo,hi);
   if(abs(oy-desired)<.06)oy=desired
  }
  function reset(){
   dropPointer();
   labels.clear();net=hoopNet.create();
   ball=P.create(P.arcX,2.05);
   // Hold the ball at rest at hand height until a drag or a free drop.
   P.step(ball,{x:ball.x,y:ball.y});
   steps=0;settled=0;swish=-1;impacts=[];
   instant();mode('ready');camera(0,true);paint();wake()
  }
  function tick(count){
   // Integrate contact impulses over the displayed frame. A 2 ms collision
   // must still be visible on a 60 Hz display. Sum accelerations exactly.
   if(!count)return;
   const sums=forceInfo.map(()=>[0,0]);
   let scored=ball.scored,contact=false;
   // Move the spring target continuously across all solver substeps. A slower
   // screen must not produce a stronger series of jerks at the player's hand.
   const hand=grip&&{...grip};
   for(let n=0;n<count;n++){
    if(hand){
     const u=n/count;
     hand.x=grip.px+u*(grip.x-grip.px);
     hand.y=grip.py+u*(grip.y-grip.py)
    }
    P.step(ball,hand);steps++;
    if(steps%4===0)hoopNet.step(net,ball,dt*4);
    if(!grip&&ball.scored>scored){
     swish=steps;scored=ball.scored;
     status.innerHTML='<span class="hoop-makes">✓ '+t('Basket','命中')+'</span>'
    }
    if(ball.impact)contact=true;
    if(ball.impact&&ball.impact.strength>.58){
     const impact=ball.impact;
     impacts.push({...impact,t:steps,axis:Math.atan2(impact.y-ball.y,ball.x-impact.x)});
     if(impacts.length>7)impacts.shift();
    }
    for(let i=0;i<forceInfo.length;i++){
     const f=ball.forces[forceInfo[i][0]];if(!f)continue;
     sums[i][0]+=f.x;sums[i][1]+=f.y
    }
   }
   if(contact||grip){
    let fx=0,fy=0;
    displayed=sums.map(([x,y])=>{fx+=x/count;fy+=y/count;return {x:x/count,y:y/count}});
    accel={x:fx/P.m,y:fy/P.m};
   }else instant();
   if(swish>=0&&steps-swish>800){swish=-1;if(phase==='live')status.textContent=''}
   if(grip){grip.px=grip.x;grip.py=grip.y;return}
   settled=ball.y<P.r+.004&&hypot(ball.vx,ball.vy)<.012&&abs(ball.omega)<.12?settled+count:0;
   if(settled>380&&phase==='live')mode('rest')
  }
  let displayed=null,accel=null;
  function instant(){
   displayed=forceInfo.map(([name])=>ball.forces[name]||{x:0,y:0});
   accel={x:ball.ax,y:ball.ay}
  }
  function advance(now){
   const elapsed=clamp((now-last)*.001,0,.08);
   last=now;
   if(phase==='live'||phase==='held'){
    debt+=elapsed*(pointer?1:rate);
    const count=Math.floor(debt/dt);debt-=count*dt;
    tick(count);camera(elapsed);
   }
  }
  function animate(){
   frame=0;
   if(!active())return;
   const now=performance.now();
   if(pointer)target(now);
   advance(now);
   paint();
   if(phase==='live'||phase==='held')wake()
  }
  const active=()=>!document.hidden&&(visible||zoomed())&&!slot.hidden&&scene.isConnected;
  function wake(){if(!frame&&active())frame=requestAnimationFrame(animate)}
  function resume(){last=performance.now();wake()}
  function play(){
   if(pointer)return;
   if(phase==='live')mode('paused');
   else{
    if(phase==='rest')reset();
    mode('live');wake()
   }
  }
  function expand(){
   dropPointer();
   if(zoomed()){popup.close();return}
   document.body.append(popup);popup.append(scene);
   buttonFor('step').hidden=false;
   iconOf('expand','shrink',t('Close court','收起球场'));
   popup.showModal();buttonFor('expand').focus({preventScroll:true});size();resume()
  }
  on(popup,'close',()=>{
   dropPointer();slot.append(scene);
   buttonFor('step').hidden=true;
   iconOf('expand','expand',t('Expand court','展开球场'));
   popup.remove();buttonFor('expand').focus({preventScroll:true});size();resume()
  });
  on(scene,'click',e=>{
   const key=e.target.closest('[data-court]')?.dataset.court;
   if(!key||pointer)return;
   if(key==='play')play();
   if(key==='reset')reset();
   if(key==='speed'){
    rate=rate===1?.5:rate===.5?.25:1;
    buttonFor('speed').textContent=rate+'×';
   }
   if(key==='step'){
    if(phase==='rest')reset();
    mode('paused');tick(8);camera(1/60);paint()
   }
   if(key==='expand')expand()
  });
  on(grab,'click',e=>{if(e.detail===0)play()});
  function eventTime(e){
   const now=performance.now();
   return abs(e.timeStamp-now)<5000?e.timeStamp:now
  }
  function addSample(e){
   // Raw deltas still carry upward momentum after the visible ball reaches
   // the top of the canvas. Only the spring anchor is clipped to the court.
   hoopGesture.sample(pointer.motion,e.clientX,-e.clientY,eventTime(e))
  }
  function target(now){
   const motion=pointer.motion,last=motion.points[motion.points.length-1];
   const throwing=hoopGesture.canThrow(motion,now);
   if(grip.throwing!==throwing){
    grip.throwing=throwing;
    status.textContent=throwing?t('Release to throw','松手投篮'):t('Release to drop','松手下落')
   }
   const decay=clamp((75-(now-last.time))/45,0,1);
   grip.x=clamp(pointer.originX+(last.x-motion.x)/motion.scale,bounds.left+P.r,bounds.right-P.r);
   grip.y=clamp(pointer.originY+(last.y-motion.y)/motion.scale,P.r,bounds.top-P.r);
   grip.vx=motion.vx*decay;grip.vy=motion.vy*decay;
   if(grip.y<=P.r&&grip.vy<0||grip.y>=bounds.top-P.r&&grip.vy>0)grip.vy=0;
   if(grip.x<=bounds.left+P.r&&grip.vx<0||grip.x>=bounds.right-P.r&&grip.vx>0)grip.vx=0;
  }
  function dropPointer(){
   const id=pointer?.id;
   pointer=null;grip=null;
   if(id!=null&&grab.hasPointerCapture(id))grab.releasePointerCapture(id);
   if(phase==='held')mode('live')
  }
  on(grab,'pointerdown',e=>{
   if(pointer||e.button!==0||!e.isPrimary)return;
   e.preventDefault();
   const rect=canvas.getBoundingClientRect();
   pointer={id:e.pointerId,originX:ball.x,originY:ball.y,
    motion:hoopGesture.create(e.clientX,-e.clientY,eventTime(e),scale),
    dx:ball.x-(e.clientX-rect.left-ox)/scale,dy:ball.y-(oy-e.clientY+rect.top)/scale};
   grab.setPointerCapture(e.pointerId);
   grip={x:ball.x,y:ball.y,px:ball.x,py:ball.y,vx:0,vy:0,throwing:false};
   settled=0;swish=-1;ball.omega=0;
   mode('held');wake()
  });
  on(window,'pointermove',e=>{
   if(pointer?.id!==e.pointerId)return;
   if(e.pointerType==='mouse'&&!(e.buttons&1)){release(e);return}
   for(const p of e.getCoalescedEvents?.()||[])addSample(p);
   addSample(e)
  });
  function release(e,cancel=false){
   if(pointer?.id!==e.pointerId)return;
   // A lift event can report a different fingertip centroid or no useful
   // coordinates. Use the last deliberate movement before release.
   if(e.type==='pointerup'&&!pointer.motion.moved)addSample(e);
   const now=eventTime(e);
   target(now);advance(max(now,last));
   if(!cancel&&hoopGesture.canThrow(pointer.motion,now)){
    const {vx,vy}=hoopGesture.launch(pointer.motion,now);
    ball.vx=vx;ball.vy=vy;
    const spin=(pointer.dy*vx-pointer.dx*vy)/(P.r*P.r);
    ball.omega=clamp(spin*.32,-28,28)
   }else ball.vx=ball.vy=ball.omega=0;
   dropPointer();wake()
  }
  on(window,'pointerup',release);
  on(window,'pointercancel',e=>release(e,true));
  on(grab,'lostpointercapture',e=>{
   if(pointer?.id!==e.pointerId)return;
   // Losing capture is not a lift if the button is still pressed. Window
   // listeners continue to track the gesture until capture is restored.
   if(!(e.buttons&1)){release(e);return}
   try{grab.setPointerCapture(e.pointerId)}catch{/* The pointer left the window. */}
  });
  on(grab,'pointerenter',()=>{hover=true;wake()});
  on(grab,'pointerleave',()=>{hover=false;wake()});
  on(window,'blur',()=>{if(pointer){dropPointer();wake()}});
  on(document,'visibilitychange',()=>{if(document.hidden)dropPointer();resume()});
  on(window,'resize',size);

  // Draw the moving parts above a stationary CSS grid.
  function path(points,style,w){
   ctx.beginPath();for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
   ctx.strokeStyle=style;ctx.lineWidth=w;ctx.stroke()
  }
  function dot(x,y,r,fill,line,w=1){
   ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=fill;ctx.fill();
   if(line){ctx.lineWidth=w;ctx.strokeStyle=line;ctx.stroke()}
  }
  function ground(){
   const s=scale,fy=toY(0);
   if(fy<bottom){
    ctx.fillStyle='#d6e6fa';ctx.fillRect(0,fy,width,bottom-fy);
    for(let x=-s;x<width+s;x+=s*.75)path([x,fy,x+(x-width/2)*.14,bottom],'#b8cfee',.9);
    path([0,fy,width,fy],'#6b8cbd',1.6);
    const arc=toX(P.arcX);
    ctx.save();
    const tick=clamp(.05*s,2,6);
    path([arc+tick/2,fy-1,arc+tick/2,fy+6],'#204780',tick);
    ctx.fillStyle='#264e83';ctx.textAlign='center';ctx.textBaseline='top';
    ctx.font='600 '+(zoomed()?12:10)+'px Inter, sans-serif';
    ctx.fillText('6.75 m',arc,fy+7);
    ctx.restore();
    const lift=ball.y-P.r;
    ctx.save();ctx.translate(toX(ball.x),fy);ctx.scale(1,.14);
    const r=(P.r+.07+lift*.13)*s;
    const shade=ctx.createRadialGradient(0,0,0,0,0,r);
    shade.addColorStop(0,'#1633706b');shade.addColorStop(1,'#1c407200');
    ctx.globalAlpha=1/(1+lift*3);dot(0,0,r,shade);ctx.restore()
   }
   for(const x of [toX(bounds.left),toX(bounds.right)])path([x,top,x,min(bottom,fy)],'#83a2ce66',1)
  }
  function feedback(){
   if(reduced)return;
   ctx.save();
   for(const p of impacts){
    const u=(steps-p.t)/99;if(u>=1)continue;
    const x=toX(p.x),y=toY(p.y),r=scale*(.04+u*.14);
    ctx.globalAlpha=(1-u)*.72;
    dot(x,y,r,'transparent','#2c68c1',1.6);
    for(let j=0;j<5;j++){
     const a=2*PI*(j/5+.08);
     path([x+cos(a)*r*1.2,y+sin(a)*r*1.2,x+cos(a)*r*1.48,y+sin(a)*r*1.48],'#335da1',1.3)
    }
   }
   if(swish>=0&&steps-swish<200){
    const u=(steps-swish)/200;
    ctx.globalAlpha=(1-u)*.85;
    ctx.strokeStyle='#158b86';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(toX(4),toY(3.05),scale*(.24+.23*u),scale*(.049+.085*u),0,0,2*PI);ctx.stroke()
   }
   ctx.restore()
  }
  function vectors(x,y,r){
   const big=zoomed(),mult=width<385?.79:big?1.24:1;
   const arrows=[], boxes=[];
   function arrow(vx,vy,length,symbol,color,weight){
    const mag=hypot(vx,vy);if(mag<.02)return;
    const u=vx/mag,v=-vy/mag;
    // Keep gravity on the same side as the ball passes the apex. Taper
    // separation smoothly rather than flipping sides at almost equal angles.
    let offset=0;
    for(const a of arrows){
     const overlap=clamp((u*a.u+v*a.v-.84)/.14,0,1);
     const sign=symbol==='mg'||symbol==='N'||symbol==='T'?1:-1;
     offset+=sign*overlap*max(11,r*.88)
    }
    const start=Math.sqrt(max(0,(r+1)**2-offset**2));
    const X=x-offset*v+start*u,Y=y+offset*u+start*v;
    let len=length*mult;
    if(u>0)len=min(len,(width-5-X)/u);else if(u<0)len=min(len,(4-X)/u);
    if(v>0)len=min(len,(bottom-3-Y)/v);else if(v<0)len=min(len,(8-Y)/v);
    // Near a wall the vector is shifted inward without reversing its direction.
    const endX=X+u*len,endY=Y+v*len;
    const span=max(13*mult,len);
    const baseX=endX-u*span,baseY=endY-v*span;
    arrows.push({u,v,endX,endY,symbol,color});
    const q=min(7.5*mult,span*.41),bx=endX-u*q,by=endY-v*q;
    path([baseX,baseY,bx,by],color,weight*mult);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(endX,endY);
    ctx.lineTo(bx+v*q*.43,by-u*q*.43);ctx.lineTo(bx-v*q*.43,by+u*q*.43);ctx.closePath();ctx.fill()
   }
   ctx.save();ctx.lineCap='round';
   arrow(ball.vx,ball.vy,min(87,16+11*hypot(ball.vx,ball.vy)),'v','#1558cc',2.35);
   arrow(accel.x,accel.y,min(68,12+4.3*hypot(accel.x,accel.y)),'a','#7943bf',2.05);
   for(let i=0;i<forceInfo.length;i++){
    const {x:fx,y:fy}=displayed[i],F=hypot(fx,fy);
    if(F<.006)continue;
    const [,symbol,,color]=forceInfo[i];
    arrow(fx,fy,min(74,13+10*Math.sqrt(F)),symbol,color,1.85)
   }
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.lineJoin='round';
   ctx.font='italic 600 '+(big?17:width<390?12:14)+'px Georgia,serif';
   for(const a of arrows){
    const {endX:ex,endY:ey,u,v,symbol,color}=a;
    const radius=ctx.measureText(symbol).width*.5+2;
    let tx,ty;
    const positions=symbol==='mg'?[[4,14],[4,-14],[11,0],[-7,16],[-7,-16]]:[[12,0],[2,13],[2,-13],[-10,14],[-10,-14],[12,14],[12,-14]];
    // Prefer a label's previous slot until it really overlaps another.
    const prior=labels.get(symbol);
    let best=Infinity;
    for(let i=0;i<positions.length;i++){
     const [f,l]=positions[i];
     const px=clamp(ex+f*u-l*v,radius+1,width-radius-1),py=clamp(ey+f*v+l*u,top+5,bottom-10);
     let cost=i*2+max(0,r+radius+2-hypot(px-x,py-y))*8;
     for(const b of boxes)cost+=max(0,min(b.radius+radius-abs(px-b.x),15-abs(py-b.y)))*5;
     for(const b of arrows)if(b!==a)cost+=max(0,min(radius+4-abs(px-b.endX),10-abs(py-b.endY)))*2;
     if(prior)cost+=.53*hypot(px-x-prior.x,py-y-prior.y);
     if(cost<best){best=cost;tx=px;ty=py}
    }
    if(prior&&steps-prior.t<=24&&steps>prior.t){
     const k=1-Math.exp(-(steps-prior.t)*dt*48);
     tx=x+prior.x+(tx-x-prior.x)*k;
     ty=y+prior.y+(ty-y-prior.y)*k
    }
    labels.set(symbol,{x:tx-x,y:ty-y,t:steps});
    boxes.push({x:tx,y:ty,radius});
    ctx.strokeStyle='#ecf5ff';ctx.lineWidth=3;ctx.strokeText(symbol,tx,ty);ctx.fillStyle=color;ctx.fillText(symbol,tx,ty)
   }
   ctx.restore()
  }
  function metrics(){
   const speed=hypot(ball.vx,ball.vy),a=hypot(accel.x,accel.y);
   function set(i,n){
    const val=n<.005?'0.00':n>=100?n.toFixed(0):n.toFixed(2);
    if(values[i].textContent!==val)values[i].textContent=val
   }
   set(0,speed);set(1,a);set(2,P.m*a);
   if(zoomed())displayed.forEach((f,i)=>set(i+3,hypot(f.x,f.y)))
  }
  function paint(){
   if(!width||!height||!ball)return;
   metrics();
   const x=toX(ball.x),y=toY(ball.y),r=scale*P.r;
   const bx=toX(P.rim.x),mountY=toY(P.rim.y);
   // A small damped oscillation is visual only. Impulses use the steel rim.
   let by=mountY;
   if(!reduced)for(const p of impacts){
    if(p.type!=='rim')continue;
    const t=(steps-p.t)*dt;
    by+=scale*min(.014,.0025*p.strength)*Math.exp(-14*t)*sin(69*t)
   }
   grab.style.transform='translate3d('+(x-hit/2)+'px,'+(y-top-hit/2)+'px,0)';
   ctx.clearRect(0,0,width,height);
   ctx.save();ctx.beginPath();ctx.rect(0,0,width,bottom);ctx.clip();
   ground();
   const inside=ball.inNet||abs(ball.x-4)<.23&&ball.y>2.53;
   hoopArt.board(ctx,bx,mountY,scale);
   hoopArt.rim(ctx,bx,by,scale,false);
   hoopNet.draw(net,ctx,bx,by,scale,false);
   function front(){
    hoopNet.draw(net,ctx,bx,by,scale,true);
    hoopArt.rim(ctx,bx,by,scale,true)
   }
   if(!inside)front();
   if(phase==='ready'||phase==='rest'||hover||pointer){
    const activeGrip=pointer||hover;
    dot(x,y,max(14,r+5),activeGrip?'#3873c91f':'#ffffff5c',activeGrip?'#2c64bbaf':'#467bb870',1.3);
    if(pointer){
     const a=toX(grip.x),b=toY(grip.y);
     if(hypot(a-x,b-y)>r+3){path([x,y,a,b],'#2b4c8e99',1.5);dot(a,b,3,'white','#2b4c8e')}
    }
   }
   vectors(x,y,r);
   const p=impacts[impacts.length-1];
   const age=p?(steps-p.t)*dt:1;
   if(!reduced&&age<.062){
    const compression=min(.085,p.strength*.012)*sin(PI*age/.062);
    ctx.save();ctx.translate(x,y);ctx.rotate(p.axis);
    ctx.scale(1-compression,1+compression*.54);ctx.rotate(-p.axis);
    hoopArt.ball(ctx,0,0,r,ball.angle);ctx.restore()
   }else hoopArt.ball(ctx,x,y,r,ball.angle);
   if(inside)front();
   feedback();ctx.restore();
   // Only present complete frames. Never clear the on-screen canvas first.
   frontBuffer.drawImage(buffer,0,0)
  }

  reset();size();
  const resize=new ResizeObserver(size);
  resize.observe(scene);
  const view=new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting;if(visible)resume()
  });
  view.observe(slot);
  dispose=()=>{
   events.abort();cancelAnimationFrame(frame);
   resize.disconnect();view.disconnect();popup.remove();
  }
 }
 return {html,mount}
})();

// Test extraction start (tests/home-games.cjs).
const homeGames=(()=>{
 const key='wlsa-home-game-v1',ids=['hoop','target','orbit'];
 function read(k){try{return localStorage.getItem(k)}catch{return null}}
 function write(k,v){try{localStorage.setItem(k,String(v))}catch{}}
 function session(){
  const saved=read(key),states={hoop:{},target:{},orbit:{}};
  let current=ids.includes(saved)?saved:'hoop';
  return {
   get current(){return current},
   select(id){if(ids.includes(id)){current=id;write(key,id)}},
   state(){return states[current]}
  }
 }
 function best(id,score=0){
  const k=key+'-'+id,old=Number(read(k))||0;
  if(score>old)write(k,score);
  return Math.max(old,score)
 }
 function shot(speed,angle){
  const a=angle*Math.PI/180,vy=speed*Math.sin(a),time=2*vy/9.8;
  const range=speed*Math.cos(a)*time;
  return Array.from({length:101},(_,i)=>[range*i/100,vy*time*(i/100)*(1-i/100)])
 }
 function rings(x,target){
  const d=Math.abs(x-target);
  return d<=.5?10:d<=1?6:d<=2?3:d<=3?1:0
 }
 // GM and launch radius are both one. Kick-drift-kick with shorter steps near Earth.
 function orbit(speed){
  let x=1,y=0,vx=0,vy=speed,r=1,near=1,far=1,angle=0;
  const path=[[x,y,speed]];
  for(let i=0;i<2000;i++){
   const dt=.012*r**1.5,k=dt/(2*r**3);
   vx-=x*k;vy-=y*k;
   const a=x,b=y;
   x+=vx*dt;y+=vy*dt;r=Math.hypot(x,y);
   vx-=x*dt/(2*r**3);vy-=y*dt/(2*r**3);
   path.push([x,y,Math.hypot(vx,vy)]);
   near=Math.min(near,r);far=Math.max(far,r);
   angle+=Math.atan2(a*y-b*x,a*x+b*y);
   if(r<=.55)return {path,result:'crash',score:0};
   if(r>4&&x*vx+y*vy>0&&speed>=Math.SQRT2)return {path,result:'escape',score:0};
   if(angle>=2*Math.PI)return {path,result:'success',
    score:Math.round(100*(1-(far-near)/(far+near))*(1-Math.abs(speed-1)))}
  }
  throw Error('Orbit did not finish')
 }
 return {ids,session,best,shot,rings,orbit}
})();
// Test extraction end.
const gameCard=(()=>{
 const t=trLevel,G=homeGames,game=G.session();
 const labels=[t('Basketball','投篮'),t('Target','打靶'),t('Orbit','入轨')];
 function html(){
  return `<div class="home-games"><div class="game-tabs" role="group" aria-label="${t('Games','小游戏')}">${G.ids.map((id,i)=>`<button type="button" data-game="${id}" aria-pressed="${game.current===id}">${labels[i]}</button>`).join('')}</div>${hoops.html()}<div class="game-lab hoop-slot" hidden></div></div>`
 }
 let stop;
 function mount(card){
  stop?.();hoops.mount(null);
  if(!card)return;
  const court=card.querySelector('.hoop-slot'),lab=card.querySelector('.game-lab');
  let started=false;
  function show(){
   stop?.();stop=null;
   court.hidden=game.current!=='hoop';lab.hidden=!court.hidden;
   for(const b of card.querySelectorAll('[data-game]'))b.setAttribute('aria-pressed',String(b.dataset.game===game.current));
   if(!lab.hidden)stop=play(lab,game.current,game.state());
   else if(!started){hoops.mount(court);started=true}
  }
  for(const b of card.querySelectorAll('[data-game]'))b.onclick=()=>{
   if(game.current!==b.dataset.game){game.select(b.dataset.game);show()}
  };
  show()
 }
 function play(box,id,s){
  const space=id==='orbit',distance=n=>12+n*5+Math.round(Math.random()*3);
  const tips=space?[
   t('v₀ = √(GM/r₀) at launch.','v₀ 为发射高度的圆轨道速度 √(GM/r₀)。'),
   t('Escape speed is √2 times circular speed.','逃逸速度是圆轨道速度的 √2 倍。'),
   t('A satellite moves faster near Earth.','卫星越靠近地球，速度越快。')
  ]:[
   t('On level ground, 45° gives maximum range.','同高度起落时，45° 射程最远。'),
   t('Complementary angles give equal range.','同速发射，互余角的射程相同。'),
   t('Vertical launch speed sets flight time.','竖直初速度决定滞空时间。'),
   t('Horizontal speed stays constant without drag.','忽略空气阻力，水平速度不变。')
  ];
  function reset(){
   Object.assign(s,{speed:space ? .85:16,angle:45,count:0,total:0,target:distance(0),
    best:Math.max(s.best||0,G.best(id)),path:null,running:false,message:'',index:0})
  }
  if(!s.speed)reset();
  const slider=(name,label,min,max,step)=>`<label>${label}<input type="range" name="${name}" min="${min}" max="${max}" step="${step}" value="${s[name]}"><output></output></label>`;
  box.innerHTML=`<div class="game-score" role="status"></div><canvas></canvas><div class="game-read"></div>
   ${space?slider('speed',t('Launch','初速'),.5,1.5,.05):
    slider('speed',t('Speed','初速'),8,22,.1)+slider('angle',t('Angle','角度'),10,80,1)}
   <div class="game-actions">${space?`<button type="button">${t('Reset','重置')}</button>`:`<label><input type="checkbox" ${s.predict?'checked':''}>${t('Predict','预测轨迹')}</label>`}<button type="button"></button></div><div class="game-tip"></div>`;
  const find=q=>box.querySelector(q),canvas=find('canvas'),c=canvas.getContext('2d');
  const fire=find('button:last-child'),inputs=box.querySelectorAll('input');
  let frame,last,timer;
  function update(){
   find('.game-score').textContent=(space?t('Orbits ','入轨 ')+s.total+'/'+s.count:
    t('Shots ','已发 ')+s.count+'/5 · '+t('Score ','得分 ')+s.total)+' · '+t('Best ','最佳 ')+s.best+'   '+s.message;
   find('.game-tip').textContent=tips[s.count%tips.length];
   clearTimeout(timer);
   const waiting=!space&&s.path&&!s.running&&s.count<5;
   if(waiting)timer=setTimeout(()=>{advance();update()},1200);
   fire.disabled=s.running||!!waiting;
   fire.textContent=!space&&s.count===5?t('Play again','再来一局'):t('Launch','发射');
   for(const el of inputs)if(el.name){
    el.disabled=s.running;el.value=s[el.name];
    el.nextElementSibling.textContent=space?s.speed.toFixed(2)+' × v₀':el.name==='angle'?s.angle+'°':s.speed.toFixed(1)+' m/s'
   }
   draw()
  }
  function draw(){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   const d=Math.min(devicePixelRatio,2);
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
   }
   c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
   const end=Math.floor(s.index),p=s.path?.[end]||(space?[1,0,s.speed]:[0,0]);
   const preview=!space&&s.predict&&!s.running&&s.count<5?G.shot(s.speed,s.angle):null;
   const scale=space ? .45*Math.min(w,h)/Math.max(1.4,Math.hypot(...p.slice(0,2)),s.extent||0):0;
   const X=x=>space?w/2+x*scale:12+x*(w-24)/50;
   const Y=y=>space?h/2-y*scale:h-13-y*(h-24)/25;
   function dot(x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(X(x),Y(y),r,0,2*Math.PI);c.fill()
   }
   function line(path,n,dashed){
    c.beginPath();c.setLineDash(dashed?[4,5]:[]);c.strokeStyle=dashed?'#6287bf':'#245bd5';c.lineWidth=2;
    for(let i=0;i<=n;i++)c.lineTo(X(path[i][0]),Y(path[i][1]));
    c.stroke();c.setLineDash([])
   }
   let info;
   if(space){
    dot(0,0,scale*.55,'#245bd5');dot(-.14,.14,scale*.28,'#528df1');
    info='v = '+p[2].toFixed(2)+' × v₀ · '+t('Circular','圆轨道')+' = '+(1/Math.sqrt(Math.hypot(p[0],p[1]))).toFixed(2)+' × v₀'
   }else{
    line([[0,0],[50,0]],1,false);
    [3,2,1,.5].forEach((r,i)=>{
     c.fillStyle=['#acc9ff','#4778ca','#fff','#de5521'][i];
     c.fillRect(X(s.target-r),Y(0)-5,X(2*r)-X(0),10)
    });
    if(preview)line(preview,100,true);
    info=t('Target ','靶心 ')+s.target+' m · x = '+p[0].toFixed(1)+' m'
   }
   if(s.path)line(s.path,end,false);
   dot(p[0],p[1],5,'#c54a17');
   find('.game-read').textContent=info
  }
  function tick(now){
   const n=s.path.length-1;
   s.index=matchMedia('(prefers-reduced-motion: reduce)').matches?n:
    Math.min(n,s.index+(last?Math.min(60,now-last):0)*n/(space?3400:1600));
   last=now;
   if(s.index<n){draw();frame=requestAnimationFrame(tick);return}
   s.running=false;s.count++;
   if(space){
    if(s.result==='success')s.total++;
    s.message={success:'+'+s.points,crash:t('Crash','坠毁'),escape:t('Escape','逃逸')}[s.result]
   }else{
    s.total+=s.points;s.message='+'+s.points
   }
   if(space||s.count===5)s.best=Math.max(s.best,G.best(id,space?s.points:s.total));
   update()
  }
  function advance(){
   if(!space&&s.path&&!s.running&&s.count<5){s.target=distance(s.count);s.path=null;s.index=0}
  }
  for(const el of inputs)el.oninput=()=>{
   if(el.name){advance();s[el.name]=+el.value;if(space){s.path=null;s.extent=0}}
   else s.predict=el.checked;
   update()
  };
  if(space)find('button').onclick=()=>{cancelAnimationFrame(frame);reset();s.extent=0;update()};
  fire.onclick=()=>{
   if(!space&&s.count===5){reset();update();return}
   advance();
   if(space){
    const {path,result,score}=G.orbit(s.speed);
    Object.assign(s,{path,result,points:score,extent:Math.max(...path.map(([x,y])=>Math.hypot(x,y)))})
   }else{
    s.path=G.shot(s.speed,s.angle);s.points=G.rings(s.path[100][0],s.target)
   }
   s.message='';s.index=0;s.running=true;last=0;update();tick(performance.now())
  };
  const observer=new ResizeObserver(draw);observer.observe(canvas);
  update();if(s.running)tick(performance.now());
  return ()=>{clearTimeout(timer);observer.disconnect();cancelAnimationFrame(frame)}
 }
 return {html,mount}
})();

// Course navigation, learning shortcuts and interactive illustrations.
const campus=(()=>{
 const tr=courses.translate;
 const glyph=(paths,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
 const arrow=glyph('<path d="M4 12h16m-6-6 6 6-6 6"/>',17);
 const logo=`<svg width="35" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g transform="rotate(-36 20 20)" stroke="var(--wlsa)" stroke-width="2.1"><ellipse cx="20" cy="20" rx="20" ry="9.4"/><ellipse cx="20" cy="20" rx="9.4" ry="19.6"/></g><circle cx="20" cy="20" r="4" fill="var(--wlsa)"/><circle cx="33.4" cy="9.2" r="3.7" fill="var(--accent)" stroke="white" stroke-width="1.2"/></svg>`;
 const symbols={
  home:glyph('<rect x="3" y="3" width="7" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/>'),
  models:glyph('<path d="M12 3 3 8v9l9 5 9-5V8l-9-5Zm0 19V12M3 8l9 4 9-4M7 5.8l9 4.3"/>'),
  dashboard:glyph('<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>'),
  mock:glyph('<circle cx="12" cy="14" r="8.25"/><path d="M12 10v4l3 2M9 2h6m-3 0v3m7 3 1.6-1.7"/>'),
  guide:ic('CalendarDays',19), practice:ic('NotebookPen',19), formulas:ic('Sigma',20), concepts:ic('BookOpen',19),revision:ic('BookOpen',19),saved:ic('Bookmark',19),'practice/wrong':ic('History',19)
 };
 function dueCount(){
  const now=Date.now();
  return new Set(study.mistakes().filter(e=>e.due<=now).map(e=>e.key)).size;
 }
 const lang=(desktop=false)=>`<button data-do="language" aria-label="${tr('Switch to Chinese','切换至英文')}" class="switch-locale">${glyph('<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.1" ry="9.5"/><path d="M3 9h18M3 15h18"/>',17)}${desktop?'EN / 中文':tr('中文','EN')}</button>`;
 function unavailable(label,compact=false){
  return `<span class="mock-unavailable" role="link" aria-disabled="true">${compact?'':symbols.mock}<span>${label}<small lang="en">Coming Soon</small></span></span>`
 }
 function mockClosed(){
  return `<section class="mock-closed"><h1>${tr('Mock Exam','模拟考试')}</h1>
   <p lang="en">Coming Soon</p>
   <a class="course-btn" href="#practice">${tr('Practice','专项练习')}${arrow}</a></section>`
 }
 function shortcuts(){
  if(route[1]||courses.separate())return '';
  const items={
   concepts:[['models',tr('Physics models','物理模型')],['formulas',tr('Formulas','公式速查')],['revision',tr('Textbook notes','教材原文笔记')]],
   mock:[['guide',tr('Exam guide','考试指南')]],
   dashboard:[['saved',tr('Bookmarks','我的收藏')]]
  }[page];
  return items?`<div class="actions group-links">${items.map(([key,label])=>`<a class="btn quiet" href="#${key}">${symbols[key]}${label}</a>`).join('')}</div>`:'';
 }
 function navigation(active){
  const brand=courses.brand(logo),separate=courses.separate();
  const searchKey=/Mac|iPhone|iPad/.test(globalThis.navigator?.platform||'')?'⌘ K':'Ctrl K';
  const here=({models:'concepts',formulas:'concepts',revision:'concepts',guide:'mock',saved:'dashboard'})[active]||active;
  const labels={home:tr('Overview','复习总览'),concepts:tr('Learn','学'),practice:tr('Practice','练'),mock:tr('Exam','考'),dashboard:tr('Mine','我的')};
  const link=k=>k==='mock'&&!mockExam?unavailable(labels.mock):`<a href="#${k}" ${here===k?'aria-current="page"':''}>${symbols[k]}<span>${labels[k]}</span></a>`;
  const progress=separate?0:T.filter(done).length;
  const menu=`<button class="course-menu" data-do="menu" aria-label="${tr('Menu','菜单')}" aria-expanded="false" aria-controls="courseNav">${ic('Menu',22)}</button>`;
  return `<div class="mobile-head">${menu}${brand}${separate?'':`<a href="#practice" class="mob-practice">${labels.practice}</a>${mockExam?`<a href="#mock" class="mob-mock">${tr('Mock','模考')}</a>`:unavailable(tr('Mock','模考'),true)}`}<button data-do="search" aria-label="${tr('Search','搜索')}">${ic('Search',20)}</button>${lang()}</div>
   <button class="rail-shade" tabindex="-1" data-do="menu" aria-label="${tr('Close','关闭')}"></button>
   <div class="course-rail" id="courseNav">
    <div class="rail-name">${brand}<button data-do="menu" aria-label="${tr('Close','关闭')}">${ic('X')}</button></div>
    <button class="course-search" data-do="search" aria-keyshortcuts="Meta+K Control+K">${ic('Search',17)}${tr('Search topics','搜索考点')}<kbd>${searchKey}</kbd></button>
    <nav class="course-nav" aria-label="${tr('Course','课程')}">
     ${separate?courses.nav(symbols):Object.keys(labels).map(link).join('')}
    </nav>
    ${separate?'':`<a class="rail-progress" href="#dashboard">${tr('Study progress','学习进度')}
     <span>${tr('Mastered','已掌握')} ${progress} / ${T.length}</span>
     <progress value="${progress}" max="${T.length}" aria-label="${tr('Mastered','已掌握')}"></progress></a>`}
    <div class="rail-bottom"><img src="${img('wlsa.webp')}" alt="WLSA Shanghai Academy" width="92">${lang(true)}</div>
   </div>${courses.picker()}`
 }
 function menu(){
  const open=$('.course-rail').classList.toggle('open');
  $('.course-menu').setAttribute('aria-expanded',String(open));
  $(open?'.rail-name [data-do=menu]':'.course-menu').focus({preventScroll:true});
 }
 // Small chapter plates share an ink line and two spot colours.
 const plates=[
  '<path d="M6 62q35-36 45-18t-21 9Q22 42 73 30" stroke-dasharray="4 5"/><g class="motion"><path fill="white" d="M53 24 134 6 93 64 80 40 55 56 63 34Z"/><path fill="var(--spot)" d="m134 6-71 28-8 22 25-16Z"/><path fill="var(--wash)" d="M55 56 78 39 88 53Z"/></g>',
  '<path fill="var(--wash)" d="M14 64h115V17Z"/><path d="m108 64 1-9 9-3v12M7 64h133"/><g transform="rotate(-22 73 42)"><rect x="53" y="10" width="39" height="32" rx="2" fill="white"/><path fill="var(--spot)" d="M83 10h9v32h-9Z"/><path stroke="var(--spot)" stroke-width="3" d="M72 26h57m-7-5 7 5-7 5"/><circle cx="72" cy="26" r="3" fill="currentColor"/></g>',
  '<path d="M18 29v35m14-35v35m38-18v18m14-21v21m15-37v37m16-52v52m17-51v51M7 64h133M18 33l14 31M99 27l16 37 17-46" opacity=".65"/><path d="M8 34C43 5 52 86 96 31q19-24 43-14" stroke-width="5" stroke="var(--spot)"/><path d="M8 30C43 1 52 82 96 27q19-24 43-14"/><g transform="translate(67 40) rotate(-10)"><path d="M-18-15h36l-5 14h-26Z" fill="var(--spot)"/><circle cx="-9" r="4" fill="white"/><circle cx="9" r="4" fill="white"/><path d="M-12-15v-7h7v7m11 0v-7h7v7"/></g>',
  '<path d="M14 48h22M6 40h30m47-17 17-13m-10 0h10v9M97 54l26 10m-9 3 9-3-4-8" stroke="var(--spot)" stroke-width="2.6"/><circle cx="60" cy="44" r="20" fill="white"/><circle cx="96" cy="33" r="18" fill="var(--spot)"/><path d="M47 40q4-9 11-9m26-1q4-8 10-8" stroke-width="3"/><path d="M35 66h66" opacity=".5"/>',
  '<path d="M54 62h38L73 34Z" fill="var(--spot)"/><path d="M28 63h90"/><g transform="rotate(-10 73 35)"><rect x="10" y="30" width="126" height="9" fill="white"/><circle cx="73" cy="35" r="3" fill="var(--spot)"/><path d="M19 8h23v22H19Z" fill="var(--wash)"/><path d="M106 14h16v16h-16Z" fill="var(--spot)"/><path d="M56 30v4m8-4v4m18-4v4m8-4v4"/></g>',
  '<g transform="rotate(-19 72 37)"><ellipse cx="72" cy="37" rx="63" ry="20" stroke-dasharray="4 6"/><circle cx="72" cy="37" r="25" fill="var(--wash)"/><path fill="var(--spot)" d="M48 32q18 5 22-5t18-8q-21-18-39 9Zm1 16q18 1 18 9l3 5a25 25 0 0 1-21-14Zm31-9q-9 2 1 13l6 5q8-6 10-22Z"/><path d="M10 40q14 24 91 15"/><circle cx="123" cy="25" r="8" fill="white"/></g>',
  '<path d="M40 6h66M73 6v49M34 38q37 39 78 0" stroke-dasharray="4 4" opacity=".56"/><path d="M48 6h50M73 6 34 38" stroke-width="2.6"/><circle cx="34" cy="38" r="11" fill="var(--spot)"/><circle cx="73" cy="55" r="11" fill="white"/><path d="M73 6 112 38"/><circle cx="112" cy="38" r="11" fill="var(--wash)"/><path d="M56 20q15 13 33 0" stroke="var(--spot)"/>',
  '<path fill="white" d="M36 9h76l-9 10v45H46V19Z"/><path d="M46 34q9-7 20 0t19 0q10-6 18 0v30H46Z" fill="var(--wash)"/><g transform="rotate(15 72 31)"><path d="M61 17h23v24H61Z" fill="var(--spot)"/></g><path d="M46 34q9-7 20 0t19 0q10-6 18 0M94 23h9m-6 8h6m-9 12h9m-6 9h6M32 65h86"/>'
 ];
 const plate=n=>`<svg aria-hidden="true" class="chapter-art" viewBox="0 0 146 74" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linejoin="round" stroke-linecap="round">${plates[n-1]}</svg>`;
 const pad=n=>String(n).padStart(2,'0');
 function chapter(u){
  const mastered=count(u),total=u.topics.length;
  return `<a class="chapter chapter-${u.n}" href="#${u.id}">
   <span class="unit-code">UNIT ${pad(u.n)}</span>
   ${plate(u.n)}
   <div class="chapter-name">${u.name}</div>
   <small>${mastered?'✓ '+mastered+' / ':''}${total}${tr(' topics',' 个考点')}<i></i>${u.weight}</small>${ic('ChevronRight',16)}
  </a>`
 }
 function home(){
  const last=T.find(x=>x.id===state.last&&!done(x)), next=last||T.find(x=>!done(x))||T[0], u=unit(next);
  const progress=T.filter(done).length;
  const due=dueCount();
  return `<div class="overview" data-edition="V3.0">
   <div class="course-title"><h1>${tr('Overview','复习总览')}</h1>${pinGuide.button()}
    <a href="#dashboard">${tr('Mastered','已掌握')} <b>${progress} / ${T.length}</b><progress aria-label="${tr('Progress','学习进度')}" value="${progress}" max="${T.length}"></progress>${ic('ChevronRight',15)}</a>
   </div>
   <p class="overview-intro">${tr('We bring missed questions back until you get them right. No sign-up needed. Progress stays on this device.','错题会反复提醒你练习，直到做对。无需注册，进度保存在本机。')}</p>
   <section class="resume-card">
    <div class="resume-copy">
     <div><span>UNIT ${pad(u.n)}</span> <i></i> ${u.name}</div>
     <h2>${next.name}</h2>
     <p>${tr('Topic','考点')} ${next.ref} <i></i> ${tr('Chapter progress','单元进度')} ${count(u)}/${u.topics.length}</p>
     <div class="resume-actions"><a href="#${next.id}">${last||progress?tr('Continue','继续复习'):tr('Start learning','开始复习')}${arrow}</a>
      <a href="#practice/topic/${next.id}">${ic('NotebookPen',16)}${tr('Practice','专项练习')}</a></div>
    </div>${gameCard.html()}
   </section>
   <div class="overview-review">
   <a href="#dashboard">${tr('Weak areas','我的弱项')}${arrow}</a>
   ${due?`<a class="overview-due" href="#practice/wrong/all">${tr(due===1?'1 missed question due today':due+' missed questions due today','今日到期错题 '+due+' 道')}${arrow}</a>`:''}
   </div>
   <div class="chapter-heading"><h2>${tr('Units','课程单元')}</h2><div class="chapter-switch">${['grid','list'].map((k,j)=>`<button data-view="${k}" aria-label="${j?tr('List','列表视图'):tr('Grid','网格视图')}" aria-pressed="${state.view===k}">${ic(j?'List':'LayoutGrid',17)}</button>`).join('')}</div></div>
   <div class="chapters ${state.view==='list'?'list':'grid'}">${U.map(chapter).join('')}</div>
   <div class="study-resources">
    ${mockExam?`<a href="#mock">${symbols.mock}<span>${tr('Mock exam','模拟考试')}</span>${ic('ChevronRight',16)}</a>`:unavailable(tr('Mock exam','模拟考试'))}
    <a href="AP_Physics_1_Bilingual_Reference.pdf" target="_blank" rel="noopener">${ic('FileText')}<span>${tr('Bilingual reference','双语复习手册')}</span>${ic('SquareArrowOutUpRight',15)}</a>
    <a href="#guide">${symbols.guide}<span>${tr('Exam guide','考试指南')} · 2027</span>${ic('ChevronRight',16)}</a>
   </div>
   <details class="classic-links"><summary>${tr('Classic edition','原版资料')} </summary>${classicMenu()}</details>
  </div>`
 }
 function layout(k){
  const grid=$('.chapters');
  const bounds=[...grid.children].map(el=>el.getBoundingClientRect());
  grid.className='chapters '+k;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  [...grid.children].forEach((el,i)=>{
   const box=el.getBoundingClientRect(),prev=bounds[i];
   el.animate([{transform:`translate(${prev.x-box.x}px,${prev.y-box.y}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:335,easing:'cubic-bezier(.2,.8,.32,1)'});
  });
 }
 function mount(stay){
  if(!document.body)return;
  document.body.dataset.screen=page;
  const reader=!!root.querySelector('.pt-work');
  document.body.classList.toggle('full-reader',reader);
  // Scroll the index itself, leaving the page and saved reading position alone.
  const rail=$('.course-nav'),selected=rail?.querySelector?.('[aria-current="page"]');
  if(selected&&rail.scrollHeight>rail.clientHeight){
   const overflow=selected.getBoundingClientRect().bottom-rail.getBoundingClientRect().bottom;
   if(overflow>0)rail.scrollTop=overflow+12;
  }
  gameCard.mount(page==='home'?root.querySelector('.home-games'):null);
  if(stay||reader||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  root.animate?.([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
  if(page==='home'){
   $$('.chapter').forEach((node,i)=>node.animate?.([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:335,delay:30+i*32,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}));
  }
 }
 return {home,shortcuts,navigation,layout,mount,menu,arrow,glyph,plate,mockClosed};
})();

// Practice forms assembled for the 2027 format. These are mixed-source sets.
// https://apcentral.collegeboard.org/courses/ap-physics-1/exam
// https://apcentral.collegeboard.org/courses/ap-physics-1
// At 42 items the eight minimum whole-question counts already sum to 42.
// Both forms use 5, 8, 8, 5, 5, 3, 3, 5. Four fluid items recur across forms
// because six distinct items cover that unit in the current practice bank.
// Keep item order stable for saved exams. FRQs follow MR, TBR, ED, QQT.
const mockForms = [
  {
    id: 'A',
    mcq: [
      'WD-30', 'WP-1', 'BP-06', 'WT-3', 'WE-8', 'WS-6', 'APB-08',
      'WP-38', 'WP-21', 'WK-73', 'APB-07', 'GR-08', 'WD-9', 'APB-12',
      'APB-09', 'WS-17', 'WK-79', 'WP-42', 'WD-49', 'WE-37', 'WK-19',
      'BP-04', 'WE-3', 'WT-7', 'WD-29', 'WG-22', 'WK-32', 'WE-30',
      'APB-15', 'WP-33', 'WE-20', 'WC-29', 'WS-9', 'WT-13', 'WP-5',
      'WG-16', 'GR-05', 'WE-2', 'WK-17', 'APB-16', 'WD-42', 'WE-4'
    ],
    frq: ['WFP-11', 'WFE-7', 'WFS-4', 'WFE-25']
  },
  {
    id: 'B',
    mcq: [
      'WK-11', 'WK-12', 'WE-15', 'GR-06', 'WD-17', 'APB-06', 'APB-10',
      'WK-6', 'APB-15', 'WC-6', 'APB-13', 'WS-16', 'WE-7', 'WT-8',
      'BP-04', 'WP-41', 'WK-14', 'WC-16', 'WD-25', 'WE-18', 'WE-19',
      'WE-14', 'PB-08', 'GR-02', 'BP-06', 'WP-40', 'WE-39', 'WD-53',
      'APB-16', 'WT-15', 'WE-29', 'WP-36', 'APB-01', 'WS-24', 'GR-03',
      'WK-36', 'WD-51', 'BP-08', 'WP-34', 'BP-03', 'WT-16', 'WG-3'
    ],
    frq: ['WFP-9', 'WFT-1', 'WFC-4', 'WFS-1']
  }
];

// Independent review notes, shown only after the exam. Keep source transcripts
// and scans unchanged. Point allocations by part are for self-assessment.
const mockReviewNotes = {
  // Form A
  'WD-30': 'The tractor pulls forward on the trailer, and the trailer pulls back on the tractor. Newton’s third law gives these two forces equal magnitudes even when the masses differ.',
  'WP-1': 'The impulse needed to stop the first car has magnitude Ft = mv. At the same speed the heavier car starts with twice the momentum, so the same braking force must act for 2t.',
  'WT-3': 'The torque magnitude is rF sin θ. At the free end, r is greatest. Pushing perpendicular to the door also makes sin θ = 1, giving the largest torque.',
  'WE-8': 'Friction removes the car’s kinetic energy on dry pavement, so μmgd = ½mv². Doubling the speed quadruples the energy and the stopping distance to 4d.',
  'WS-6': 'The pendulum period 2π√(L/g) is independent of mass and stays T. The spring period 2π√(m/k) increases to √2 times T when the mass doubles.',
  'WP-38': 'The tension acts through the hole, so it exerts zero torque about that point. Angular momentum stays constant as the radius shrinks and the tangential speed rises.',
  'WP-21': 'The two momenta cancel both before and after the collision. Doubling each speed quadruples the total kinetic energy. A release of stored potential energy could supply the increase.',
  'WK-73': 'The velocity points up at P and down at Q. Subtracting the initial velocity from the final velocity gives a downward change. Average acceleration points in that same direction.',
  'WD-9': 'The hanging weight mg must accelerate both blocks. Adding the equations along the cord cancels tension and gives mg = (m + 3m)a, so a = g/4.',
  'WS-17': 'The particle moves fastest through equilibrium at 0, T/2 and T. It stops momentarily at T/4 and 3T/4. Kinetic energy peaks three times on the displayed interval and never goes negative.',
  'WK-79': 'The cars close the gap at 60 + 40 = 100 km/h. They meet after 150 km ÷ (100 km/h) = 1.5 h.',
  'WP-42': 'The velocity component parallel to the wall stays the same. The normal component reverses from v cos θ to −v cos θ. The ball and wall receive opposite impulses of magnitude 2mv cos θ.',
  'WD-49': 'At either terminal velocity the acceleration is zero. The total upward force balances the same weight in both cases.',
  'WE-37': 'The block starts and ends at rest. Friction must remove all the initial spring energy over distance x. Setting μMgx = ½kx² gives μ = kx/(2Mg).',
  'WK-19': 'As a light ball gains speed, upward air resistance increases. Its downward acceleration decreases, so the fall takes longer than a constant-g calculation predicts.',
  'WE-3': 'The ball’s speed stays constant as its velocity changes direction. Its kinetic energy stays constant too, so the net work equals ΔK = 0.',
  'WT-7': 'At tipping, the roof edge is the pivot. The plank’s center lies 2.5 − 2.0 = 0.50 m inside that edge. Balancing torques gives 100g(0.50 m) = 50gx, so x = 1.0 m.',
  'WD-29': 'Take upward as positive. The scale reads the normal force N. The downward acceleration gives N − mg = −m(1.0 m/s²), so N = 50(9.8 − 1.0) N = 440 N. Using g ≈ 10 m/s² gives the listed 450 N.',
  'WG-22': 'Assume a small forward thrust that keeps the spacecraft in a bound orbit. The spacecraft is still at P immediately after the thrust. Its tangential speed now exceeds the circular speed at that radius. It moves outward into an ellipse whose closest point to Earth is P.',
  'WK-32': 'From rest, distance fallen is proportional to elapsed time squared. At 2 s the total distance is 4h. Subtract the first second’s h to obtain 3h during the next second.',
  'WE-30': 'The area under the force–displacement graph equals the change in kinetic energy. The first three graphs each cover half the grid. The curved graph lies above the diagonal and encloses more area.',
  'WP-33': 'The vertical momenta cancel. The horizontal momenta add to 2m₀v₀ cos 60°. Dividing by the combined mass 2m₀ gives a final speed of v₀/2.',
  'WE-20': 'The block moves past the bottom, so it rises some distance. Friction converts part of the initial energy mgh into thermal energy. The turning height lies between zero and h and depends on the energy lost.',
  'WC-29': 'The radius is 4.0 m and f = 45/60 = 0.75 Hz. The wall provides the inward force N = m(2πf)²r. At the threshold of slipping, μₛN = mg, so μₛ = g/[(2πf)²r] ≈ 0.11.',
  'WS-9': 'In simple harmonic motion a = −ω²y. The most positive acceleration occurs at the most negative displacement, y = −5 cm at t = 1 s.',
  'WT-13': 'Balance torques about O. The rope acts at twice the distance of the weight, so its upward component is W/2. The pivot supplies the remaining W/2 upward and balances the rope’s leftward pull by pushing right.',
  'WP-5': 'Choose the 75 kg player’s direction as positive. The total momentum is 75(6) − 100(8) = −350 kg·m/s. Dividing by 175 kg gives a velocity of −2 m/s and a speed of 2 m/s.',
  'WG-16': 'Surface gravity is GM/R². Doubling the mass while keeping gravity fixed requires doubling the radius squared. The new radius is √2 times Earth’s radius.',
  'WE-2': 'At constant velocity the horizontal forces balance, so friction has magnitude F cos θ. Friction points opposite the displacement and does work −Fd cos θ.',
  'WK-17': 'The ball starts with zero vertical velocity. Falling 10 m takes √(2h/g) ≈ √2 s. The horizontal speed needed to cover 3 m in that time is about 3/√2 m/s.',
  'WD-42': 'Both surfaces oppose the lower block’s motion. The top interface supports W and can supply μW of friction. The floor supports 2W and can supply 2μW. Together they resist a pull of up to 3μW.',
  'WE-4': 'The bob’s vertical distance below the pivot decreases from L to L cos θ. Its height increases by L(1 − cos θ), so the gain in gravitational potential energy is mgL(1 − cos θ).',

  // Form B
  'WK-11': 'At 20 s the cars have the same speed. Compare the areas under their speed curves up to that instant. Y’s triangle has half the area of X’s rectangle, so Y is still behind X.',
  'WK-12': 'The cars start side by side and travel in the same direction. Equal areas under the curves mean they are side by side again at 40 s. Y is moving faster at that instant, so Y is passing X.',
  'WE-15': 'The horizontal velocity stays v₀ while the downward speed grows to gt. Adding the squared components gives K = ½m(v₀² + g²t²). The graph starts above zero with a horizontal tangent and curves upward.',
  'WD-17': 'Consider just the left half of the rope. The person pulls it outward with 100 N. To balance that force, the right half must pull it inward with 100 N. This internal force is the tension.',
  'WK-6': 'The same height and initial vertical velocity give the same time in the air. Horizontal distance is speed times flight time, so doubling the horizontal speed gives 2d.',
  'WC-6': 'At the lowest point the velocity is tangent to the road and points right. The car’s speed stays constant, so the acceleration points toward the center of curvature, directly upward.',
  'WS-16': 'The fall takes √(2h/g) ≈ 1.4 s. An elastic bounce returns the ball to its original height in another 1.4 s. This 2.8 s cycle is periodic. Between impacts the acceleration stays constant, unlike the restoring acceleration in simple harmonic motion.',
  'WE-7': 'During the skid μmgd = ½mv². Solving gives d = v²/(2μg). Doubling the mass doubles both the braking force and the initial energy, leaving the distance unchanged.',
  'WT-8': 'The uniform pole’s weight acts at the pivot. The fish’s lever arm is L/4, half the lever arm of either end mass. After canceling gL/2, torque balance gives 3.5 + m/2 = 5.0 with masses in kilograms. The fish has mass 3.0 kg.',
  'WP-41': 'The area under the force–time graph is the impulse. Each triangle contributes 1 N·s and the rectangle contributes 4 N·s. Divide the total 6 N·s by 2 kg to get a speed increase of 3 m/s.',
  'WK-14': 'Draw both velocity vectors with their tails together. The arrow from the tip of v₁ to the tip of v₂ points west and slightly north. This change in velocity sets the direction of the average acceleration.',
  'WC-16': 'The wheel center moves at constant velocity. The stone rotates about that center at constant angular speed, so its acceleration points toward the hub. At the bottom of the tire that direction is straight up.',
  'WD-25': 'Horizontal balance gives f = P cos θ, which is smaller than P. The upward component of the pull also supports part of the weight, so N = W − P sin θ is smaller than W.',
  'WE-18': 'At IV the ball is at rest 1 m above II. When half the total energy is potential energy, the ball is at half that height, 0.5 m above II. This is point III.',
  'WE-19': 'From a turning point to II the ball descends 1 m. Gravitational potential energy becomes kinetic energy, giving v = √(2gh) ≈ 4.43 m/s. The nearest choice is 4.5 m/s.',
  'WE-14': 'At each turning point the energy of oscillation is entirely potential. At equilibrium it is entirely kinetic. Both maxima equal the conserved energy and occur a quarter period apart.',
  'WP-40': 'With negligible external impulse, the total momentum stays Mv. The collision is elastic, so the total kinetic energy also keeps its initial value of ½Mv².',
  'WE-39': 'The object starts with kinetic energy mgH. By H/2 it has gained mgH/2 in potential energy, leaving half the initial kinetic energy.',
  'WD-53': 'All three blocks share acceleration a = F/(3m). Only static friction accelerates block 1 horizontally. Its required magnitude is ma = F/3. Setting the limiting force μₛmg equal to F/3 gives μₛ = F/(3mg).',
  'WT-15': 'The two torque balances give mℓ₁ = M₁ℓ₂ and M₂ℓ₁ = mℓ₂. Dividing the first equation by the second cancels both lever arms, leaving m/M₂ = M₁/m. Thus m = √(M₁M₂).',
  'WE-29': 'As m₂ drops by h it loses m₂gh of potential energy. The cord lifts m₁ by h, adding m₁gh. The net decrease is (m₂ − m₁)gh.',
  'WP-36': 'Both discs move right. Their momenta add to mv + 2m(v/2) = 2mv. The joined mass 3m moves at 2v/3, so its kinetic energy is ½(3m)(2v/3)² = 2mv²/3.',
  'WS-24': 'For a fixed length, T = 2π√(L/g) makes T² inversely proportional to g. Doubling the period reduces the gravitational acceleration to g/4.',
  'WK-36': 'With uniform acceleration the average speed is (0 + 20.0)/2 = 10.0 m/s. Over 15.0 s the car travels 150 m.',
  'WD-51': 'The acceleration is a = (6 − 4)g/(6 + 4) = 0.2g. The 4 kg cube accelerates upward, so T = 4(g + a) ≈ 47 N. The light string and ideal pulley give the same tension on both sides.',
  'WP-34': 'The masses are equal. Subtract X’s final velocity from the initial velocity to get Y’s velocity, (10 − 6 cos 53°, −6 sin 53°) ≈ (6.4, −4.8) m/s. That is 8 m/s at 37° below the original direction.',
  'WT-16': 'Take counterclockwise as positive. The downward force on the left gives 3FR. The two bottom forces add 2FR and 3FR. The top force gives −6FR. Their sum is 2FR.',
  'WG-3': 'Weight scales as GMm/R². Doubling both the planet’s mass and its radius multiplies weight by 2/2² = 1/2. The new weight is 400 N.',

  // Written responses
  'WFP-11': [
    '(a) 2 pts · Taking right as positive, the initial momentum is M(3v₀) + Mv₀ = 4Mv₀ to the right.',
    '(b) 2 pts · If the objects stick, 2M v = 4Mv₀, so both move right at 2v₀.',
    '(c) 3 pts · For the observed collision, M vₐ + M(2.5v₀) = 4Mv₀. Object A moves right at 1.5v₀.',
    '(d) 3 pts · Initial kinetic energy is 5Mv₀². Final kinetic energy is ½M[(1.5v₀)² + (2.5v₀)²] = 4.25Mv₀². The change is −0.75Mv₀², so the amount dissipated is positive 0.75Mv₀².'
  ].join('\n'),
  'WFE-7': [
    '(a) 3 pts · With zero potential energy at the bottom, U = mgh = 320 J, K = ½mv² = 180 J and E = 500 J.',
    '(b) 4 pts · Use distance fallen d in meters. Draw straight lines U = 320 − 4d and K = 180 + 4d in joules, with total energy horizontal at 500 J. Label all three. At d = 80 m, U = 0 and K = 500 J.',
    '(c) 5 pts · Substitute d = 5t². In joules, U = 320 − 20t² curves down and K = 180 + 20t² curves up. Both have zero slope initially. Label the curves and stop at impact, t = 4 s.'
  ].join('\n'),
  'WFS-4': [
    '(a) 4 pts · Use a ruler and known masses. Measure the unloaded length, then record the equilibrium extension Δx and weight mg for several loads. The slope of weight versus extension is k. A single ideal measurement also gives k = mg/Δx.',
    '(b) 2 pts · The frequency is f = √(k/m)/(2π) = √(500/2.0)/(2π) ≈ 2.5 Hz.',
    '(c) 4 pts · One valid design uses a balanced meterstick pivoted at its center. Draw the load hanging close to the pivot on one side and the scale pulling down farther out on the other. Begin with the load supported, then transfer its weight gradually. Keep the scale reading F below 25 N by shortening the load arm. Measure both arms with the stick level. Torque balance gives weight = F × (scale arm)/(load arm). Other safe, justified designs earn credit.'
  ].join('\n'),
  'WFE-25': [
    '(a) 2 pts · Use 55 = 25(3.0) + ½a(3.0)². The acceleration points left and has magnitude 4.44 m/s².',
    '(b) 1 pt · Draw the upward normal force, downward weight and leftward static friction on the crate.',
    '(c) 2 pts · The crate stays fixed relative to the bed. The largest static friction is μₛmg, so the minimum coefficient is 4.44/9.8 ≈ 0.45.',
    '(d) 2 pts · Assuming uniform acceleration in the new setup, a = 25/10 = 2.5 m/s². The spring alone accelerates the crate. Its extension is ma/k = 900(2.5)/9200 ≈ 0.245 m.',
    '(e) 1 pt · Less. At constant velocity in equilibrium, the net horizontal force is zero. With no friction the spring must be relaxed.'
  ].join('\n'),
  'WFP-9': [
    '(a) 2 pts · With no friction along the arc, MgR = ½Mv². The incoming speed is √(2gR).',
    '(b) 3 pts · During the brief collision, horizontal momentum is conserved. Mv = 2Mu gives a shared speed u = √(2gR)/2.',
    '(c) 3 pts · Kinetic energy falls from MgR to ½(2M)u² = MgR/2. The internal energy of the blocks increases by MgR/2.',
    '(d) 2 pts · On the level track, the sliding friction has magnitude μ(2Mg). Over distance L the additional thermal energy is 2μMgL.'
  ].join('\n'),
  'WFT-1': [
    '(a) 4 pts · Draw four forces on the box. Weight acts down at its center, the floor pushes up at the base, kinetic friction acts left at the floor, and the rope pulls right at its attachment.',
    '(b) 3 pts · Vertical balance gives N = 100 N. At constant speed, the rope balances kinetic friction, so F = 0.4(100 N) = 40 N.',
    '(c) 5 pts · At impending tip the ground forces act through P. Weight gives a counterclockwise torque of 100 N × 0.50 m. For the horizontal pull, the moment arm is 5/3 m. Balance the opposing torques to obtain F′ = 50 N·m ÷ (5/3 m) = 30 N.'
  ].join('\n'),
  'WFC-4': [
    '(a) 2 pts · Time N complete revolutions. Divide the total distance 2πrN by the elapsed time. Multiple turns reduce the effect of reaction time.',
    '(b) 2 pts · The horizontal-cord model gives T = mv²/r = 0.200(3.7)²/0.500 = 5.476 N, or about 5.5 N.',
    '(c) 2 pts · State your denominator. Using the mean of the two values gives 100 × |5.8 − 5.476| ÷ 5.638 ≈ 5.7%. Using 5.5 N gives 5.3% by the same method. Also accept the signed comparison with the measured value if the reference is stated. The rounded prediction is 5.2% low.',
    '(d) 4 pts · Show weight downward and tension toward the tube, above horizontal. The vertical component balances weight. The inward component gives the centripetal force. Hence tan θ = gr/v², giving about 20° above horizontal. Using the measured tension instead with sin θ = mg/T gives a similar angle.'
  ].join('\n'),
  'WFS-1': [
    '(a) 2 pts · Draw weight straight down, cord tension up toward the pivot and the horizontal string force to the right.',
    '(b) 2 pts · Vertical equilibrium gives T cos 60° = mg, hence T = 2mg.',
    '(c) 3 pts · The bob falls L(1 − cos 60°) = L/2. Energy conservation gives v² = gL. At the bottom T − mg = mv²/L, so T = 2mg, the same load the cord already supported.',
    '(d) 1 pt · The motion is periodic. Its tangential restoring force is −mg sin θ, which is not proportional to the angular displacement over a 60° swing. Simple harmonic motion is a small-angle approximation here.'
  ].join('\n'),
};

// Exam tools are mounted only while a question is visible. The calculator
// lives outside the reader so that changing questions preserves its work.
const examTools=(()=>{
 const titles={calculator:'Calculator',reference:'Reference',notes:'Highlights & Notes',line:'Line Reader'};
 const paths={
  move:'M8 5h.1M12 5h.1M16 5h.1M8 10h.1M12 10h.1M16 10h.1M8 15h.1M12 15h.1M16 15h.1M8 20h.1M12 20h.1M16 20h.1',
  close:'M5 5l14 14M5 19L19 5',min:'M4 16h16',restore:'M4 5h16v14H4zM4 9h16',
  expand:'M4 14v6h6M20 10V4h-6M4 20l6-6M20 4l-6 6',
  shrink:'M10 20v-6H4M14 4v6h6M10 14l-6 6M14 10l6-6',
  left:'M3 9l12 12M4 16l4 4',right:'M21 9L9 21M20 16l-4 4',
  graph:'M3 3v18h18M6 14c5-12 8 10 15-9',
  science:'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 6h8M8 11h.2m3.8 0h.2m3.8 0h.2M8 15h.2m3.8 0h.2m3.8 0v3M8 18h.2m3.8 0h.2',
  note:'M4 3h16v12l-6 6H4zM14 21v-6h6M12 6v6M9 9h6',
  trash:'M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7M14 10v7',
  draw:'M4 14V4h10m-5 5H4M9 4v5m5 11H4v-3M17 4h3v3m0 4v3m0 3v3h-3',
  up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',
 };
 const icon=(name,size=19)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="'+(name==='move'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
 const button=(id,title,symbol=id)=>'<button type="button" data-et="'+id+'" title="'+title+'" aria-label="'+title+'">'+icon(symbol)+'</button>';
 const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
 const focus=el=>el?.focus({preventScroll:true});
 const el=(name,cls)=>{const item=document.createElement(name);item.className=cls;return item};
 const cache=new Map();
 let context,session,portal,active='',line,palette,selection,highlightMode=false,panels={},guideY=0;
 const isOpen=name=>!!context&&(name==='line'?!!line:active===name);
 function reviewButton(){
  return '<button type="button" data-review-notes aria-keyshortcuts="Control+H" aria-expanded="false" aria-label="Highlights & Notes" title="Highlights & Notes">'+practiceUI.exam.icons.notes+'<span>Highlights & Notes</span></button>'
 }
 function mountReview(content,id,question,initial){
  const host=$('[data-review-notes]');
  if(!content?.querySelector||!host?.append)return;
  const key=id+'-'+question;
  const onChange=()=>host.setAttribute('aria-expanded',String(isOpen('notes')));
  // Seed review from the submitted annotations, then keep edits in a separate namespace.
  mount({session:'review-'+id,key:'review-'+key,review:true,content,host,onChange,
   initial:()=>initial||cache.get(key)||JSON.parse(localStorage.getItem('wlsa-ap1-exam-notes:'+key))});
  host.addEventListener('click',()=>toggle('notes'),{signal:context.signal});
  content.setAttribute('data-annotation-review','')
 }
 function mount(params){
  unmount();
  if(!params.content?.querySelector||!params.host?.append)return;
  if(session!==params.session){
   session=params.session;portal?.remove();portal=null;panels={};active='';guideY=0;cache.clear();
  }
  if(!portal){
   portal=el('div','et-portal');portal.lang='en';
   portal.addEventListener('keydown',e=>e.stopPropagation());
   portal.addEventListener('click',e=>e.stopPropagation());
  }
  if(!portal.isConnected)document.body.append(portal);
  portal.hidden=false;
  const controller=new AbortController(),{signal}=controller;
  context={...params,controller,signal};
  const {host,content,key}=context;
  host.classList.add('et-tools');
  context.storageKey='wlsa-ap1-exam-notes:'+key;
  let saved=cache.get(key);
  if(!saved)try{saved=JSON.parse(localStorage.getItem(context.storageKey))}catch{}
  if(!saved&&params.initial)try{saved=structuredClone(params.initial())}catch{}
  context.notes=Array.isArray(saved?.marks)?saved:{marks:[],note:''};
  cache.set(key,context.notes);
  setupAnnotations();
  if(guideY)showLine();
  if(active){
   const panel=panels[active];
   if(active==='notes')renderNotes();
   panel.hidden=false;fit(panel);
  }
  window.addEventListener('resize',resized,{signal});
  window.visualViewport?.addEventListener('resize',resized,{signal});
  document.addEventListener('keydown',shortcut,{signal,capture:true});
  window.addEventListener('offline',()=>panels.calculator?.local(),{signal});
  window.addEventListener('online',()=>panels.calculator?.refresh(),{signal});
  context.onChange?.();
 }
 function unmount(){
  if(!context)return;
  context.controller.abort();
  context.observer?.disconnect();
  context.host.classList.remove('et-tools');
  dismissSelection();
  finishDrawing();
  line?.remove();line=null;
  portal.hidden=true;
  context=null;
  // Navigating to the next item remounts synchronously. Outside the exam
  // the practice reader must never match a hidden exam sheet or calculator.
  queueMicrotask(()=>{if(!context)portal?.remove()})
 }
 function shortcut(e){
  if(e.defaultPrevented||e.isComposing||e.repeat||document.querySelector('dialog[open],.mx-pop,[aria-modal="true"]:not([hidden])'))return;
  const k=e.key.toLowerCase();
  const cmd=e.ctrlKey&&!e.shiftKey&&!e.metaKey?(e.altKey?{c:'calculator',r:'reference'}:{h:'notes',l:'line'})[k]:null;
  if(context.review&&cmd&&cmd!=='notes')return;
  if(cmd){
   e.preventDefault();e.stopImmediatePropagation();
   if(cmd==='notes'&&selection){focus(palette?.querySelector('button'));return}
   toggle(cmd);
  }else if(k==='escape'&&(selection||highlightMode||active||line)){
   if(palette?.querySelector('.bb-underline-menu')&&palette.contains(e.target))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(selection){dismissSelection();window.getSelection()?.removeAllRanges()}
   else if(highlightMode)finishDrawing();
   else if(active)toggle(active);
   else toggle('line')
  }
 }
 function toggle(name){
  if(!context||!Object.hasOwn(titles,name))return;
  if(name==='line'){
   if(line){line.remove();line=null;guideY=0}
   else{guideY=innerHeight/2;showLine();focus(line.querySelector('[data-et=move]'))}
   context.onChange?.();return;
  }
  if(name==='notes'&&selection){saveMark({edit:true});return}
  if(isOpen(name))closePanel();else openPanel(name);
 }
 function closePanel(){
  if(!active)return;
  const name=active;
  panels[name].hidden=true;active='';
  focus(context.review?context.host:document.querySelector('[data-exam-tool="'+name+'"]'));
  context.onChange?.();
 }
 function openPanel(name,autoFocus=true){
  finishDrawing();dismissSelection();
  if(active&&active!==name)panels[active].hidden=true;
  const panel=panels[name]??=makePanel(name);
  if(name==='notes')renderNotes();
  panel.hidden=false;active=name;
  minimize(panel,false);
  if(name==='calculator'&&!navigator.onLine)panel.local();
  if(autoFocus)focus(panel.querySelector('[role="tab"][aria-selected="true"],.pt-ref-scroll,.et-question-note'));
  context.onChange?.();
  return panel
 }
 function resized(){
  if(active)fit(panels[active]);
  if(line)positionLine(guideY);
  positionPalette()
 }
 function makePanel(name){
  const title=titles[name];
  const panel=el('section','et-panel et-'+name+(name==='reference'?' pt-reference':''));
  panel.setAttribute('role','dialog');panel.setAttribute('aria-label',title);
  panel.innerHTML='<div class="et-cap">'+button('move','Move '+title+' with arrow keys or drag')+
   (name==='calculator'?'<div class="et-modes" role="tablist" aria-label="Calculator mode">'+
    '<button role="tab" data-type="graph">'+icon('graph',16)+'Graphing</button>'+
    '<button role="tab" data-type="scientific">'+icon('science',16)+'Scientific</button></div>':'<h2>'+title+'</h2>')+
   '<span class="et-grab"></span>'+button('min','Minimize '+title)+button('expand','Expand '+title)+button('close','Close '+title)+'</div>'+
   '<div class="et-body"></div>'+button('left','Resize from left corner')+button('right','Resize from right corner');
  portal.append(panel);
  const body=panel.querySelector('.et-body');
  if(name==='calculator')calculator(panel,body);
  if(name==='reference'){
   body.classList.add('pt-ref-scroll');body.tabIndex=0;
   body.setAttribute('aria-label','Equations and tables');body.setAttribute('role','region');
   body.innerHTML='<div class="pt-ref-actions"><button data-refs="open">Expand All</button><button data-refs="close">Collapse All</button></div>'+PRACTICE_REFERENCE;
   body.addEventListener('click',e=>{
    if(e.target.dataset.refs)for(const group of body.querySelectorAll('details'))group.open=e.target.dataset.refs==='open'
   })
  }
  const cap=panel.querySelector('.et-cap');
  const control=id=>panel.querySelector('[data-et="'+id+'"]');
  control('close').onclick=closePanel;
  control('min').onclick=()=>minimize(panel,!panel.classList.contains('et-mini'));
  control('expand').onclick=()=>{
   minimize(panel,false);
   const big=panel.classList.toggle('et-expanded');
   control('expand').innerHTML=icon(big?'shrink':'expand');
   control('expand').title=big?'Restore size':'Expand '+title;
   control('expand').setAttribute('aria-label',control('expand').title);
   fit(panel)
  };
  for(const node of [cap,control('left'),control('right')]){
   const kind=node.dataset.et||'move',handle=control(kind);
   const adjust=(rect,dx,dy)=>{
    if(panel.classList.contains('et-expanded'))control('expand').click();
    fit(panel,rect,kind,dx,dy)
   };
   node.onpointerdown=e=>{
    if(e.button!==0||(e.target.closest('button')&&e.target.closest('button')!==handle))return;
    const rect=panel.getBoundingClientRect();
    panel.classList.add('et-drag');
    drag(e,node,(x,y)=>adjust(rect,x-e.clientX,y-e.clientY),()=>panel.classList.remove('et-drag'))
   };
   arrowKeys(handle,(x,y)=>adjust(panel.getBoundingClientRect(),x,y))
  }
  return panel
 }
 function arrowKeys(handle,adjust){
  handle.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();e.stopPropagation();
   const delta=e.shiftKey?36:8;
   adjust(e.key==='ArrowLeft'?-delta:e.key==='ArrowRight'?delta:0,e.key==='ArrowUp'?-delta:e.key==='ArrowDown'?delta:0)
  }
 }
 function drag(e,handle,update,finish=()=>{}){
  e.preventDefault();e.stopPropagation();handle.setPointerCapture(e.pointerId);
  const controller=new AbortController(),{signal}=controller;
  const stop=()=>{if(signal.aborted)return;controller.abort();finish()};
  context.signal.addEventListener('abort',stop,{signal,once:true});
  handle.addEventListener('pointermove',evt=>{if(evt.pointerId===e.pointerId)update(evt.clientX,evt.clientY)},{signal});
  handle.addEventListener('lostpointercapture',stop,{signal,once:true})
 }
 function minimize(panel,value){
  panel.classList.toggle('et-mini',value);
  const btn=panel.querySelector('[data-et=min]');
  btn.innerHTML=icon(value?'restore':'min');
  btn.title=(value?'Restore ':'Minimize ')+panel.getAttribute('aria-label');
  btn.setAttribute('aria-label',btn.title);
  fit(panel)
 }
 function fit(panel,rect=panel.getBoundingClientRect(),kind='move',dx=0,dy=0){
  if(panel.hidden||panel.classList.contains('et-expanded'))return;
  const vw=innerWidth,vh=window.visualViewport?.height||innerHeight,margin=8;
  const width=clamp(rect.width+(kind==='left'?-dx:kind==='right'?dx:0),Math.min(328,vw-16),
   (kind==='left'?rect.right:kind==='right'?vw-rect.left:vw-margin)-margin);
  const height=panel.classList.contains('et-mini')?rect.height:
    clamp(rect.height+(kind==='move'?0:dy),Math.min(220,vh-16),vh-(kind==='move'?margin:rect.top)-margin);
  const left=clamp(kind==='left'?rect.right-width:rect.left+(kind==='move'?dx:0),margin,vw-width-margin);
  const top=clamp(rect.top+(kind==='move'?dy:0),margin,vh-height-margin);
  panel.style.left=left+'px';panel.style.top=top+'px';
  panel.style.width=width+'px';
  if(!panel.classList.contains('et-mini'))panel.style.height=height+'px'
 }
 function calculator(panel,body){
  // No question or page URL is sent with a calculator request.
  const tabs=Array.from(panel.querySelectorAll('[data-type]'));
  body.innerHTML='<div class="et-screen"><div class="pt-local-calc" hidden></div></div>'+
    '<div class="et-engine"><span role="status"></span><button type="button"></button></div>';
  const screen=body.firstElementChild,local=screen.firstElementChild,status=body.querySelector('[role=status]'),swap=body.querySelector('.et-engine button');
  let mode='graph',online=location.protocol!=='file:'&&navigator.onLine;
  function select(type){
   mode=type;
   for(const tab of tabs){
    const shown=tab.dataset.type===type;
    tab.setAttribute('aria-selected',String(shown));tab.tabIndex=shown?0:-1
   }
   local.hidden=online;
   for(const frame of screen.querySelectorAll('iframe'))frame.hidden=!online||frame.dataset.mode!==type;
   status.textContent=online?'Desmos':'Built-in calculator';
   swap.textContent=online?'Use built-in instead':'Use Desmos';
   swap.hidden=location.protocol==='file:'||!navigator.onLine;
   if(!online){
    if(!local.childElementCount){
     practiceUI.calculatorTools(local);
     local.querySelector('.pt-modes').remove()
    }
    local.switchMode(type);
    return
   }
   if(screen.querySelector('iframe[data-mode="'+type+'"]'))return;
   const frame=document.createElement('iframe');
   frame.dataset.mode=type;frame.referrerPolicy='no-referrer';
   frame.title='Desmos '+(type==='graph'?'Graphing':'Scientific')+' Calculator';
   frame.src='https://www.desmos.com/testing/collegeboard/'+(type==='graph'?'graphing':'scientific')+'?lang=en';
   frame.addEventListener('error',()=>{if(type===mode)panel.local()},{once:true});
   screen.append(frame)
  }
  panel.local=()=>{online=false;select(mode)};
  panel.refresh=()=>select(mode);
  swap.onclick=()=>{online=!online;select(mode)};
  for(const tab of tabs){
   tab.onclick=()=>select(tab.dataset.type);
   tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const target=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs.find(t=>t!==tab);
    focus(target);target.click()
   }
  }
  select(mode)
 }
 function showLine(){
  line=el('div','et-line');
  line.innerHTML='<span>'+button('move','Move line reader')+button('up','Move up')+button('down','Move down')+button('close','Close line reader')+'</span>';
  portal.append(line);positionLine(guideY);
  const move=line.querySelector('[data-et=move]');
  arrowKeys(move,(_,dy)=>positionLine(guideY+dy));
  line.onpointerdown=e=>{
   if(e.button!==0||e.target.closest('button')!==move&&e.target.closest('button'))return;
   const shift=e.clientY-guideY;drag(e,line,(_,y)=>positionLine(y-shift))
  };
  line.onclick=e=>{
   const cmd=e.target.closest('button')?.dataset.et;
   if(cmd==='up'||cmd==='down')positionLine(guideY+(cmd==='up'?-24:24));
   if(cmd==='close')toggle('line')
  }
 }
 function positionLine(y){
  guideY=clamp(y,38,innerHeight-36);line.style.top=guideY+'px'
 }

 // Address text by paragraph and character offset so reflow, zoom and
 // resizing a pane never invalidate a saved highlight. Keep MathML intact.
 const lineSelector='.pt-reading .pt-line,.pt-reading td,.pt-reading th,[data-exam-text]';
 const pictureSelector='.pt-scan,.et-annotatable';
 // Keep question offsets stable across submission, even when a solution precedes the stem.
 const reviewSelector='.pt-past-draft,.pt-response>p,.sg-criteria label>span,.sg-example,.sg-note,.pt-derivation>p,.pt-derivation>.pt-reading,.mx-guidance>p';
 function lines(){
  const question=[...context.content.querySelectorAll(lineSelector)].filter(x=>!x.querySelector(lineSelector));
  if(!context.review)return question;
  const extra=[...context.content.querySelectorAll(reviewSelector)];
  return question.filter(x=>!x.closest(reviewSelector)).concat(extra)
 }
 function pictures(){
  const images=[...context.content.querySelectorAll(pictureSelector)];
  if(!context.review)return images;
  // A solution image may appear before the original prompt in a two-pane review.
  const solution='.pt-solution,.mx-guidance';
  return images.filter(x=>!x.closest(solution)).concat(images.filter(x=>x.closest(solution)))
 }
 function save(){
  try{localStorage.setItem(context.storageKey,JSON.stringify(context.notes))}
  catch{
   if(!context.warned){
    context.warned=true;
    const message=el('div','et-message');
    message.setAttribute('role','status');
    message.textContent='Storage unavailable. Keep this tab open to retain notes.';
    portal.append(message);setTimeout(()=>message.remove(),5000)
   }
  }
 }
 function textSelection(){
  const sel=window.getSelection();
  if(!sel?.rangeCount||sel.isCollapsed||!context.content.contains(sel.anchorNode)||!context.content.contains(sel.focusNode))return;
  const range=sel.getRangeAt(0).cloneRange(),ranges=[];
  lines().forEach((line,i)=>{
   if(!range.intersectsNode(line))return;
   const {start:a,end:b,text}=annotationLine(line).selection(range);
   if(text.trim())ranges.push({i,a,b,text})
  });
  if(!ranges.length)return;
  const index=context.notes.marks.findIndex(h=>h.ranges?.length===ranges.length&&ranges.every((r,i)=>r.i===h.ranges[i].i&&r.a===h.ranges[i].a&&r.b===h.ranges[i].b));
  return {index,ranges,range}
 }
 function styleInk(node,h,index){
  node.className='et-ink';node.dataset.etMark=index;
  node.dataset.color=h.color;node.dataset.line=h.line;
  node.title=h.note||'Edit annotation'
 }
 function positionBox(node,{x,y,w,h}){
  node.style.left=x*100+'%';node.style.top=y*100+'%';
  node.style.width=w*100+'%';node.style.height=h*100+'%'
 }
 function restore(){
  const nodes=lines(),imgs=pictures(),groups=new Map();
  const parents=new Set();
  for(const mark of context.content.querySelectorAll('.et-ink')){
   if(mark.tagName==='MARK'){parents.add(mark.parentNode);mark.replaceWith(...mark.childNodes)}
   else mark.remove()
  }
  for(const p of parents)p.normalize();
  context.notes.marks.forEach((h,index)=>{
   if(h.box){
    const img=imgs[h.box.i];if(!img)return;
    const node=el('span','');styleInk(node,h,index);
    positionBox(node,h.box);img.append(node);return
   }
   for(const r of h.ranges){
    if(!groups.has(r.i))groups.set(r.i,[]);
    groups.get(r.i).push({...r,h,index})
   }
  });
  for(const [i,ranges] of groups){
   const line=nodes[i];if(!line)continue;
   const {parts:pieces,source}=annotationLine(line);
   for(const {a,b,text,h,index} of ranges.sort((r,s)=>s.a-r.a)){
    if(source.slice(a,b)!==text)continue;
    for(const {node,start,end,math} of pieces){
     if(a>=end||b<=start)continue;
     const mark=el('mark','');styleInk(mark,h,index);
     if(math){node.before(mark);mark.append(node);continue}
     const lo=Math.max(0,a-start),hi=Math.min(b-start,node.length);
     if(lo>=hi)continue;
     const piece=node.splitText(lo);
     if(hi-lo<piece.length)piece.splitText(hi-lo);
     piece.before(mark);mark.append(piece)
    }
   }
  }
 }
 function dismissSelection(){
  palette?.remove();palette=null;selection=null
 }
 function positionPalette(){
  if(!selection||!palette)return;
  const anchor=selection.range||context.content.querySelector('[data-et-mark="'+selection.index+'"]');
  if(!anchor)return dismissSelection();
  const bounds=context.content.getBoundingClientRect();
  const rect=Array.from(anchor.getClientRects()).find(r=>r.bottom>bounds.top&&r.top<bounds.bottom&&r.width>0);
  palette.style.visibility=rect?'visible':'hidden';if(!rect)return;
  palette.style.left=clamp((rect.left+rect.right-palette.offsetWidth)/2,8,innerWidth-palette.offsetWidth-8)+'px';
  const top=rect.top-palette.offsetHeight-7;
  const y=clamp(top>8?top:rect.bottom+7,8,innerHeight-palette.offsetHeight-8);
  palette.style.top=y+'px';
  positionUnderlineMenu(palette,y,palette.offsetHeight,8,innerHeight-8)
 }
 function showPalette(target){
  dismissSelection();selection=target;
  palette=el('div','bb-selection-tools');
  portal.append(palette);
  annotationToolbar.mount(palette,{
   getMark:()=>context.notes.marks[target.index],position:positionPalette,
   editNote:()=>saveMark({edit:true}),apply:update=>saveMark(update||{remove:true})
  })
 }
 // When highlights overlap, keep the unselected parts of older marks.
 function subtract(ranges,cuts){
  for(const cut of cuts)ranges=ranges.flatMap(r=>{
   if(r.i!==cut.i||cut.b<=r.a||r.b<=cut.a)return [r];
   const keep=[];
   if(cut.a>r.a)keep.push({...r,b:cut.a,text:r.text.slice(0,cut.a-r.a)});
   if(cut.b<r.b)keep.push({...r,a:cut.b,text:r.text.slice(cut.b-r.a)});
   return keep
  });
  return ranges
 }
 function saveMark({color,line,edit,remove}){
  let {index,ranges}=selection;
  const marks=context.notes.marks;
  window.getSelection()?.removeAllRanges();
  if(index===-1){
   for(const previous of marks)if(previous.ranges&&previous.note)ranges=subtract(ranges,previous.ranges);
   if(!ranges.length){dismissSelection();return openPanel('notes')}
   for(let i=marks.length-1;i>=0;i--){
    if(!marks[i].ranges)continue;
    marks[i].ranges=subtract(marks[i].ranges,ranges);
    if(!marks[i].ranges.length)marks.splice(i,1)
   }
   index=marks.push({ranges,color:line?'none':'yellow',line:false,note:''})-1
  }
  const h=marks[index];if(!h)return dismissSelection();
  if(color)h.color=color;
  if(line!==undefined)h.line=line==='none'?false:line;
  const discard=remove||!edit&&h.color==='none'&&annotationToolbar.lineOf(h)==='none'&&!h.note;
  if(discard)marks.splice(index,1);
  // Keep keyboard focus in the same toolbar and anchor it to the restored mark.
  if(discard||edit)dismissSelection();
  else{selection.index=index;delete selection.range}
  save();restore();
  if(edit){
   const panel=openPanel('notes',false);
   focus(panel.querySelector('[data-index="'+index+'"] textarea'));
   panel.querySelector('[data-index="'+index+'"]')?.scrollIntoView({block:'nearest'})
  }else if(active==='notes')renderNotes()
 }
 function renderNotes(){
  const body=panels.notes.querySelector('.et-body');
  body.innerHTML='<label>Question notes<textarea class="et-question-note" maxlength="4000" rows="3" placeholder="Write a note for this question."></textarea></label>'+
   '<p>Select words in the question to highlight, underline or annotate them.</p>';
  const note=body.querySelector('textarea');
  note.value=context.notes.note;
  note.oninput=()=>{context.notes.note=note.value;save()};
  if(pictures().length){
   const draw=el('button','et-draw');draw.type='button';
   draw.innerHTML=icon('draw')+'Highlight an image';
   draw.onclick=beginDrawing;body.append(draw)
  }
  context.notes.marks.forEach((h,index)=>{
   const card=el('article','et-card');
   card.dataset.index=index;
   card.innerHTML='<div><button class="et-quote" title="Go to highlight"><span></span></button>'+button('trash','Remove annotation')+'</div>'+
     '<textarea aria-label="Note on highlight" rows="2" maxlength="4000" placeholder="Add a note"></textarea>';
   const quote=card.querySelector('.et-quote'),span=quote.querySelector('span');
   span.dataset.color=h.color;span.dataset.line=h.line;
   span.textContent=h.box?'Image '+(h.box.i+1):h.ranges.map(r=>r.text).join(' ').slice(0,320);
   quote.onclick=()=>{
    const mark=context.content.querySelector('[data-et-mark="'+index+'"]');
    if(!mark)return;
    closePanel();mark.scrollIntoView({block:'center',inline:'nearest'});
    showPalette({index})
   };
   const textarea=card.querySelector('textarea');
   textarea.value=h.note;
   textarea.oninput=()=>{
    h.note=textarea.value;save();
    for(const m of context.content.querySelectorAll('[data-et-mark="'+index+'"]'))m.title=h.note||'Edit annotation'
   };
   const trash=card.querySelector('[data-et=trash]');
   trash.onclick=()=>{
    if(h.note&&!card.querySelector('.et-confirm')){
     const confirm=el('div','et-confirm');confirm.innerHTML='Delete note and highlight?<button>Cancel</button><button>Delete</button>';
     card.append(confirm);confirm.firstElementChild.onclick=()=>{confirm.remove();focus(trash)};
     confirm.lastElementChild.onclick=()=>{selection={index};saveMark({remove:true})};
     focus(confirm.firstElementChild)
    }else if(!h.note){selection={index};saveMark({remove:true})}
   };
   body.append(card)
  });
  const status=el('p','');status.textContent=context.warned?'Storage unavailable. Keep this tab open.':'Notes save automatically in this browser.';
  body.append(status)
 }
 function finishDrawing(){
  if(!highlightMode)return;
  context.content.classList.remove('et-drawing');highlightMode.remove();highlightMode=false
 }
 function beginDrawing(){
  closePanel();dismissSelection();
  highlightMode=el('div','et-message');
  highlightMode.innerHTML='Drag across part of an image to highlight it. <button type="button">Cancel</button>';
  highlightMode.querySelector('button').onclick=finishDrawing;
  context.content.classList.add('et-drawing');portal.append(highlightMode)
 }
 function drawBox(e,figure){
  const rect=figure.getBoundingClientRect();
  const startX=clamp((e.clientX-rect.left)/rect.width,0,1),startY=clamp((e.clientY-rect.top)/rect.height,0,1);
  const box={i:pictures().indexOf(figure),x:startX,y:startY,w:0,h:0};
  const ghost=el('span','et-ink');ghost.dataset.color='yellow';figure.append(ghost);
  const mounted=context;
  drag(e,figure,(x,y)=>{
   const endX=clamp((x-rect.left)/rect.width,0,1),endY=clamp((y-rect.top)/rect.height,0,1);
   box.x=Math.min(startX,endX);box.y=Math.min(startY,endY);
   box.w=Math.abs(endX-startX);box.h=Math.abs(endY-startY);positionBox(ghost,box)
  },()=>{
   ghost.remove();if(mounted.signal.aborted||!highlightMode)return;
   if(box.w*rect.width<5||box.h*rect.height<5)return;
   const index=context.notes.marks.push({box,color:'yellow',note:''})-1;
   finishDrawing();save();restore();showPalette({index})
  })
 }
 function setupAnnotations(){
  const {content,signal}=context;
  // Some local imports supply one or more image regions instead of text.
  for(const img of content.querySelectorAll('img.mx-scan')){
   if(img.closest(pictureSelector))continue;
   const box=el('span','et-annotatable');
   img.before(box);box.append(img)
  }
  restore();
  // Reapply answer highlights when the eliminator refreshes just the choices.
  context.observer=new MutationObserver(records=>{
   if(records.some(record=>Array.from(record.addedNodes).some(n=>n.nodeType===1&&
    (n.matches('.pt-reading,.pt-picks')||n.querySelector('.pt-reading')))))restore()
  });
  context.observer.observe(content,{childList:true,subtree:true});
  let held=false,annotationGesture=false,firstClick;
  function check(){
   if(held||highlightMode||signal.aborted||palette?.contains(document.activeElement))return;
   const target=textSelection();
   if(target)showPalette(target);else if(selection?.range)dismissSelection()
  }
  document.addEventListener('selectionchange',check,{signal});
  document.addEventListener('pointerdown',e=>{
   annotationGesture=false;
   if(palette?.contains(e.target)||e.target.closest('[data-exam-tool=notes],[data-review-notes]'))return;
   dismissSelection();held=content.contains(e.target);
   const figure=e.target.closest(pictureSelector);
   if(held&&highlightMode&&figure&&e.button===0){
    annotationGesture=true;
    drawBox(e,figure)
   }
  },{signal,capture:true});
  document.addEventListener('pointerup',()=>{
   if(!held)return;
   const sel=window.getSelection();
   if(sel&&!sel.isCollapsed&&content.contains(sel.anchorNode))annotationGesture=true;
   held=false;requestAnimationFrame(check)
  },{capture:true,signal});
  document.addEventListener('pointercancel',()=>{held=false},{signal});
  content.addEventListener('click',e=>{
   const option=e.target.closest('[data-option]');
   // Keyboard activation and restoring an earlier answer do not select text.
   if(!e.detail&&!highlightMode&&e.target.matches('[data-option],[data-strike]'))return;
   if(context.review&&e.target.closest('input,select,button:not([data-option]),summary,a'))return;
   // A drag can generate a click on the answer button after pointer capture
   // ends and drawing mode closes. Never turn that gesture into an answer.
   const target=e.target.closest('[data-et-mark]');
   if(annotationGesture||highlightMode||target||textSelection()){
    e.preventDefault();e.stopImmediatePropagation();
    // On a double-click the browser selects the word only after the first
    // click already changed the answer. Restore it through the exam controls.
    if(e.detail===2&&option&&option===firstClick?.option&&textSelection()){
     (firstClick.answer||option).click();
     firstClick.strike?.click()
    }
    firstClick=null;
    if(target&&!annotationGesture&&!highlightMode&&window.getSelection()?.isCollapsed)showPalette({index:Number(target.dataset.etMark)})
   }else{
    firstClick=e.detail===1&&option?{
     option,answer:content.querySelector('[data-option][aria-checked=true]'),
     strike:option.parentNode.querySelector('[data-strike][aria-pressed=true]')
    }:null
   }
  },{capture:true,signal});
  document.addEventListener('scroll',positionPalette,{capture:true,signal,passive:true})
 }
 return {mount,unmount,mountReview,reviewButton,isOpen,toggle}
})();

// Timed, hybrid AP Physics 1 simulation. A section's deadline, not a ticking
// counter, is authoritative even across reloads and background tab throttling.
const mockExam=(()=>{
 // Temporary Pages-only switch. Keep stored standard attempts untouched.
 const finalOnly=typeof location!=='undefined'&&location.hostname==='hhuangbruin-debug.github.io';
 if(finalOnly)return finalExam.only;
 const tr=trLevel, P=practiceUI.exam, bank=new Map(PRACTICE.map(q=>[q.id,q]));
 const liveKey='wlsa-physics.mock.active.v1', historyKey='wlsa-physics.mock.results.v1';
 const labels=['Section I: Multiple Choice','Section II: Free Response'];
 const types=['Mathematical Routines','Translation Between Representations','Experimental Design and Analysis','Qualitative/Quantitative Translation'];
 const durations=[85,95], weights=[10,12,10,8], gap=10*60*1000;
 const sections=['mcq','frq'];
 const formatDate=ts=>new Date(ts).toLocaleString(isEnglish?'en-US':'zh-CN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clock=ms=>{const n=Math.max(0,Math.ceil(ms/1000));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
 let forms=[...mockForms], storageOK=true, interval, mounted=false, review=null;
 let demo=null, stored=null, initialHelp=false;
 let selected='A', mode='both',strict=true, a, log, inTest=false, navOpen=false;
 function read(k,fallback){
  try{
   const value=JSON.parse(localStorage.getItem(k))??fallback;
   for(const sitting of k===historyKey?value:[value]){
    for(const e of sitting?.mcq||[])restoreChoiceLabels(e,bank.get(e.id))
   }
   return value
  }catch{return fallback}
 }
 function write(k,val){
  try{localStorage.setItem(k,JSON.stringify(val))}
  catch{if(storageOK){storageOK=false;flash(tr('Storage unavailable. Keep this page open.','浏览器无法保存，请保持页面打开。'))}}
 }
 a=read(liveKey,null);log=read(historyKey,[]);
 const persist=()=>{if(!a?.preview)write(liveKey,a)};
 const grading=()=>!!review;
 const testing=()=>inTest;
 const title=f=>f.id==='Mix'?tr('Unit bank · Random','单元题库 · 随机组卷'):f.local?tr('Unit bank','分单元题库')+' '+f.id:tr('Form ','模拟卷 ')+f.id;
 const uses=(s,i)=>s.mode==='both'||s.mode===sections[i];
 const local=q=>q?.local===true;
 function addLibrary(){
  // The optional unit index is provided only by a library-enabled server or
  // a packaged deployment. The standalone edition works without this script.
  const library=window.AP1_UNIT_BANK||window.AP1_LOCAL;
  if(!Array.isArray(library?.items))return;
  for(const q of library.items){
   if(!/^[\w-]+$/.test(q.id)||bank.has(q.id))continue;
   bank.set(q.id,{...q,local:true,choices:q.kind==='MCQ'?'ABCD':'',ref:String(q.unit)});
  }
  for(const form of library.forms||[]){
   if(!/^[A-Z]\d?$/.test(form.id)||form.mcq.length!==42||form.frq.length!==4)continue;
   if(form.mcq.every(k=>bank.get(k)?.kind==='MCQ')&&form.frq.every(k=>bank.get(k)?.kind==='FRQ'))forms.push({...form,local:true})
  }
 }
 addLibrary();
 // Keep the IDs in an attempt, so even a random paper survives a reload.
 function mixedForm(){
  const pool=[...bank.values()].filter(local), used=new Set(),units=new Set();
  const draw=(list,n)=>{
   const picked=[];
   while(list.length&&picked.length<n){
    const [q]=list.splice(Math.floor(Math.random()*list.length),1);
    if(used.has(q.fingerprint))continue;
    used.add(q.fingerprint);picked.push(q.id)
   }
   return picked
  };
  const mcq=[5,8,8,5,5,3,3,5].flatMap((n,i)=>draw(pool.filter(q=>q.kind==='MCQ'&&q.unit===i+1),n));
  for(let i=mcq.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[mcq[i],mcq[j]]=[mcq[j],mcq[i]]
  }
  const frq=['MR','TBR','ED','QQT'].map((type,i)=>{
   const [id]=draw(pool.filter(q=>q.kind==='FRQ'&&q.type===type&&q.points===weights[i]&&!units.has(q.unit)),1);
   units.add(bank.get(id)?.unit);return id
  });
  return {id:'Mix',mcq,frq,local:true}
 }
 if(forms.some(f=>f.local))forms.push({id:'Mix',local:true});

 const ready=s=>[...s.mcq,...s.frq].every(e=>bank.has(e.id));
 const items=()=>a[sections[a.section]];
 const current=()=>items()[a.index];
 const left=()=>a.preview?0:a.paused??Math.max(0,a.until-Date.now());
 function jump(hash){
  history.replaceState(null,'','#mock'+hash);render()
 }
 function initSection(section){
  a.section=section;a.stage='question';a.index=0;a.hidden=false;a.alerted=false;
  a.until=Date.now()+durations[section]*60000;delete a.paused;
  persist()
 }
 function preview(){
  if(!demo){
   const make=id=>({id,answer:'',flag:false,removed:[],elimination:true});
   demo={id:'Sample',preview:true,name:guest.trim()||'Student',uid:'preview',section:0,index:0,mode:'both',stage:'question',
    mcq:['WE-18','WP-1','GR-06','WD-30','WK-11','WS-6','APB-08','WP-38','WP-21','WK-73','APB-07','GR-08','WD-9','APB-12','APB-09'].map(make),
    frq:mockForms[0].frq.map(make),strict:false,until:Infinity};
  }
  if(!a?.preview)stored=a;
  a=demo;
 }
 function start(){
  const f=selected==='Mix'?mixedForm():forms.find(x=>x.id===selected);if(!f||a)return;
  if(f.mcq.length!==42||f.frq.some(k=>!k))return flash(tr('Choose a fixed form.','请改选固定试卷。'));
  const entries=ids=>ids.map(id=>({id,answer:'',flag:false,removed:[],elimination:true}));
  a={id:f.id,uid:Date.now().toString(36),local:!!f.local,at:Date.now(),mode,strict,mcq:entries(f.mcq),frq:entries(f.frq),name:($('#exam-name')?.value.trim()||'Student').slice(0,42)};
  for(const e of a.mcq)restoreChoiceLabels(e,bank.get(e.id));
  initSection(mode==='frq'?1:0);initialHelp=true;
  if(location.hash==='#mock/exam')redraw();else location.hash='mock/exam'
 }
 function finish(at){
  a.finished=at;a.stage='results';
  for(const e of a.mcq)e.correct=e.answer===bank.get(e.id)?.key;
  const id=a.uid;
  log=[a,...log.filter(x=>x.uid!==id)].slice(0,30);
  write(historyKey,log);a=null;persist();
  return id
 }
 function endSection(at=Date.now()){
  if(a.section===0&&a.mode==='both'){
   a.stage='break';a.until=at+gap;a.hidden=false;delete a.paused;persist();return ''
  }
  return finish(at)
 }
 // Breaking out of a tab never buys extra time. Section II waits until
 // "Resume Testing", as it does after the scheduled break on test day.
 function reconcile(){
  if(!a||a.preview||!ready(a)||a.paused!=null||a.until>Date.now())return '';
  if(a.stage==='break'||a.stage==='ready'){
   if(a.stage!=='ready'){a.stage='ready';persist()}
   return ''
  }
  const id=endSection(a.until);if(!id&&a.until<=Date.now()){a.stage='ready';persist()}
  return id
 }
 const score=s=>s.mcq.filter(x=>x.correct).length;
 const total=s=>{
  if(!uses(s,1))return score(s)+' / 42';
  if(s.frq.some(e=>e.points==null))return tr('FRQ self-check','FRQ 待自评');
  const earned=s.frq.reduce((sum,e)=>sum+e.points,0);
  return s.mode==='both'?Math.round(50*(score(s)/42+earned/40)*10)/10+'%':earned+' / 40'
 };
 function historyList(){
  if(!log.length)return '';
  return `<h2 class="mock-sub">${tr('Past attempts','模考记录')}</h2><div class="mx-history">${log.map(s=>`<a href="#mock/results/${escape(s.uid)}"><strong>${escape(title(s))}</strong><span>${s.mode==='both'?tr('Full exam','全卷'):s.mode.toUpperCase()}</span><time>${formatDate(s.finished)}</time><b>${total(s)}</b>${ic('ChevronRight',16)}</a>`).join('')}</div>`
 }
 function hub(){
  const f=forms.find(x=>x.id===selected)||forms[0];
  const modes=[['both',tr('Full exam','完整模考')],['mcq',tr('Multiple choice','只做选择题')],['frq',tr('Free response','只做简答题')]];
  const minutes=mode==='both'?180:mode==='mcq'?85:95;
  const resume=a&&ready(a);
  const status=a&&(a.stage==='break'||a.stage==='ready'?tr('Break','中场休息'):labels[a.section]+' · '+(a.index+1)+' / '+items().length);
  return `<div class="mock-hub">
    <div class="course-title"><h1>${tr('Mock exam','模拟考试')}</h1><a href="#guide">${tr('Exam guide','考试指南')+' 2027'}${ic('ChevronRight',17)}</a></div>
    ${finalExam.panel()}
    ${a?`<section class="mx-config"><h2>${escape(title(a))}</h2><p>${status}</p><p>${!resume?tr('Reopen the version with the same question bank to continue.','请在含有这套题库的版本中继续。'):a.paused!=null?tr('Paused','已暂停'):a.stage==='ready'?tr('Ready for Section II','可以开始第二部分'):tr('Time remaining','剩余时间')+' <b data-mx-time>'+clock(left())+'</b>'}</p><div class="mx-launch">${resume?`<a class="course-btn" href="#mock/exam">${tr('Resume','继续考试')}${campus.arrow}</a>`:''}<button class="mx-plain" data-mx="discard">${tr('Discard attempt','放弃本次')}</button></div></section>`:`<section class="mx-config">
     <div class="mx-pick"><div class="mx-modes">${modes.map(([k,v])=>`<button data-mx="mode" data-value="${k}" aria-pressed="${mode===k}">${v}</button>`).join('')}</div>
      <label class="mx-select">${tr('Test','试卷')}<select id="exam-form">${forms.map(x=>`<option value="${x.id}" ${x===f?'selected':''}>${title(x)}</option>`).join('')}</select></label></div>
     <div class="mx-config-body">
      <div class="mx-schedule">
       <h2>AP Physics 1 <span>${minutes} ${tr('min','分钟')}</span></h2>
       ${mode!=='frq'?`<div class="mx-part"><b>I</b><div><strong>${tr('Multiple choice','选择题')}</strong><small>${tr('42 questions · Answer on screen','42 道单选题 · 屏幕作答')}</small></div><span>85 min</span></div>`:''}
       ${mode==='both'?`<div class="mx-gap"><i></i>${tr('Break','中场休息')}<span>10 min</span></div>`:''}
       ${mode!=='mcq'?`<div class="mx-part"><b>II</b><div><strong>${tr('Free response','简答题')}</strong><small>${tr('4 questions · Write on paper','4 道大题 · 屏幕读题，纸笔作答')}</small></div><span>95 min</span></div>`:''}
       ${mode!=='mcq'?`<button class="mx-print" data-mx="booklet">${ic('Printer',16)}${tr('Print answer booklet','打印答题纸')}</button>`:''}
      </div>
      <div class="mx-settings">
       <label>${tr('Name on screen','屏幕显示名')}<input id="exam-name" maxlength="42" placeholder="Student" autocomplete="off" value="${escape(guest)}"></label>
       <label class="mx-toggle"><input type="checkbox" id="exam-strict" ${strict?'checked':''}>${tr('Exam timing','正式计时')}</label>
       <small id="timing-hint">${timingHint()}</small>
       <button data-mx="start" class="course-btn">${tr('Start exam','开始考试')}${campus.arrow}</button>
       <a class="mx-try" href="#mock/preview">${ic('Play',14)}${tr('Test preview · 15 questions','界面预览 · 15 题不限时')}</a>
      </div></div>
    </section>
    <p class="mx-source">${f.local?tr('Unit bank · Unofficial practice.','单元题库组卷，非官方整卷。'):tr('Workbook questions and supplemental items · Unofficial practice.','历年题与补充题混编，非官方整卷。')} ${tr('Saved in this browser.','记录仅保存在当前浏览器。')}</p>`}
    ${historyList()}
   </div>`
 }
 let guest='';
 function timingHint(){
  return strict?tr('Auto-submit when time ends. No pause or early finish.','到时自动交卷，不能暂停或提前交卷。'):tr('You can pause, skip the break and finish early.','可暂停、提前交卷和跳过休息。')
 }
 function top(){
  const tool=(name,label)=>`<button type="button" data-exam-tool="${name}" aria-expanded="false" aria-label="${label}">${P.icons[name]}<span>${label}</span></button>`;
  return `<div class="pt-top">
    <div class="pt-section-info"><h1>Section ${a.section?'II':'I'}</h1>
     <button data-mx="directions" class="csa-directions-trigger" aria-expanded="false">Directions${P.caret}</button></div>
    <div class="pt-clock"><span role="timer" data-mx-time>${clock(left())}</span><button data-mx="hide">Hide</button></div>
    <div class="pt-battery" aria-hidden="true"></div>
    <div class="pt-tools">${tool('notes','Highlights & Notes')}${tool('calculator','Calculator')}${tool('reference','Reference')}
     <div class="bb-more"><button class="bb-more-trigger" data-mx="more" aria-label="More" aria-expanded="false">${P.icons.more}<span>More</span></button></div>
    </div>
   </div>`
 }
 function legend(popup){
  return `<div class="bb-legend">${popup?'<span>'+P.pin(19)+'Current</span>':''}<span><i class="bb-legend-unanswered"></i>${a.section?'Not viewed':'Unanswered'}</span><span><i class="bb-legend-flag"></i>For Review</span></div>`
 }
 function grid(popup=false){
  const html=items().map((e,i)=>{
   const here=popup&&i===a.index,answered=a.section?e.seen:!!e.answer;
   const caption=a.section?answered?'viewed':'not viewed':answered?'answered':'unanswered';
   return `<button class="bb-square ${answered?'is-answered':'is-unanswered'}${here?' is-current':''}${e.flag?' is-marked':''}" data-mx="go" data-value="${i}" aria-label="Question ${i+1}, ${caption}${e.flag?', marked for review':''}" ${here?'aria-current="step"':''}>${here?P.pin(18):''}<span class="bb-square-number">${i+1}</span>${e.flag?'<span class="bb-corner-flag"></span>':''}</button>`
  }).join('');
  return '<div class="bb-question-grid">'+html+'</div>'
 }
 function bottom(check=false){
  const p=a.index+1+' of '+items().length;
  return `<div class="pt-bottom ${check?'pt-check-footer':''}"><span class="pt-exit">${escape(a.name)}</span>
   ${check?'':`<div class="pt-nav-anchor"><button class="pt-navigator bb-nav-toggle" aria-haspopup="dialog" aria-expanded="false" data-mx="nav">
    <svg viewBox="5 5 14 14" class="bb-nav-toggle-arrow" width="16" height="16" aria-hidden="true"><path d="m6 14 6-6 6 6-1.5 1.5-4.5-4.4-4.5 4.4z"/></svg>
    <span class="bb-nav-toggle-label"><span class="bb-nav-toggle-content"><span>Question</span><span>${p}</span></span></span></button></div>`}
   <div class="pt-actions">${a.index||check?'<button class="btn blue" data-mx="back">Back</button>':''}
    ${check?a.preview?'<button class="btn blue" data-mx="advance">'+(a.section?'End Preview':'Next')+'</button>':a.strict?'<button class="btn blue" data-mx="go" data-value="0">Review</button>':'<button class="btn blue" data-mx="submit">Submit</button>':'<button class="btn blue" data-mx="next">Next</button>'}
   </div></div>`
 }
 function check(){
  return `<section class="bb-section-review">
   <div class="bb-review-intro"><h1>Check Your Work</h1><p>Select a question number to review your work.${a.strict?' This section ends when time runs out.':''}</p></div>
   <div class="bb-review-card"><div class="bb-review-card-header"><h2>Section ${a.section?"II":"I"} Questions</h2>${legend(false)}</div><div class="bb-review-grid">${grid()}</div></div>
  </section>`
 }
 function scans(paths,desc){
  const assets=location.hostname==='hhuangbruin-debug.github.io'?'https://wlsa-ap1-olive.vercel.app':'';
  return (paths||[]).map((src,i)=>`<img class="mx-scan" src="${assets}/local-exam-library/${src.split('/').map(encodeURIComponent).join('/')}" alt="${desc} · ${i+1}">`).join('')
 }
 function contextOf(q){
  if(!local(q))return P.reading(q,'context');
  if(!q.sharedCount)return '';
  const material=scans(q.stem.slice(0,q.sharedCount),'Source material');
  const width=Math.max(205,Number(q.diagramWidth)||640);
  return '<div class="pt-reading">'+P.figure(material,q.diagram?'style="--size:'+width+'px;--aspect:1"':'')+'</div>'
 }
 function stem(q){
  return local(q)?'<div class="pt-reading mx-scans">'+scans(q.stem.slice(q.sharedCount||0),'Question')+'</div>':P.reading(q,'stem')
 }
 function choices(q,e,graded){
  if(!local(q))return P.choices(q,{...e,graded});
  return `<div class="pt-picks"><div class="pt-options-row" role="radiogroup" aria-label="Select one answer">${[...q.choices].map(k=>{
   const out=e.removed.includes(k)&&!graded;
   return `<div class="pt-choice ${out?'pt-removed':''}"><button data-option="${k}" role="radio" aria-checked="${e.answer===k}" ${graded?'disabled':''} class="${graded?(q.key===k?'right':e.answer===k?'wrong':''):''}"><span class="pt-letter">${k}</span><span class="pt-reading">${scans(q.options[k],k)}</span></button>
    ${e.elimination&&!graded?`<button data-strike="${k}" aria-pressed="${out}" aria-label="${out?'Restore':'Eliminate'} option ${k}">${out?'Undo':'<span>'+k+'</span>'}</button>`:''}</div>`
  }).join('')}</div></div>`
 }

 function question(){
  const e=current(),q=bank.get(e.id),free=a.section===1;
  if(!e.seen){e.seen=true;persist()}
  const context=contextOf(q);
  const zoomScan=local(q)?'<button data-mx="scan" class="mx-zoom-scan" aria-label="Enlarge question" title="Enlarge question">'+ic('Search',17)+'</button>':'';
  const mark=`<button data-mx="flag" class="pt-star" aria-pressed="${e.flag}"><svg aria-hidden="true" width="14" height="19" viewBox="0 0 17 22"><path d="M1 1h15v19l-7.5-5.43L1 20V1z" fill="white" stroke="currentColor" stroke-width="2"/></svg><span>Mark for Review</span></button>`;
  return `<div class="pt-grid ${context?'':'pt-single'} ${free?'mx-free':''}">
    ${context?`<div class="pt-doc" role="region" tabindex="0" aria-label="Question information"><article class="pt-sheet">${context}</article></div>
     <div class="pt-separator" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50" tabindex="0" aria-label="Resize question panel"><span></span></div>`:''}
    <div class="pt-controls" role="region" tabindex="0" aria-label="Question ${a.index+1}">
     <div class="pt-pane">
      <div class="pt-strip"><strong>${a.index+1}</strong>${mark}${zoomScan}
       ${free?'':`<button class="pt-eliminate" data-mx="eliminate" aria-label="Answer elimination mode" title="Toggle answer elimination" aria-pressed="${e.elimination}"><span>ABC</span></button>`}
      </div>
      ${free?'<p class="mx-paper">Write your response to question '+(a.index+1)+' in your free-response booklet.</p>':''}
      <div class="pt-prompt pt-sheet">${stem(q)}</div>${free?'':choices(q,e,false)}
     </div>
    </div>
   </div>`
 }
 function exam(){
  if(a.stage==='break'||a.stage==='ready')return `<div class="pt-work mx-break" lang="en"><section><h1>Take a Break</h1>
    <p>Remaining Break Time</p><b data-mx-time>${clock(left())}</b>
    <p>Section I is complete. Have your free-response booklet and calculator ready for Section II.</p>
    <button class="btn" data-mx="resume" ${a.stage==='break'&&a.strict?'disabled':''}>${a.stage==='break'&&!a.strict?'Skip Break':'Resume Testing'}</button>
    </section><div>${escape(a.name)}</div></div>`;
  if(a.paused!=null)return `<div class="pt-work mx-break" lang="en"><section><h1>Test Paused</h1><p>${labels[a.section]}</p><b>${clock(left())}</b><button class="btn" data-mx="resume">Resume Testing</button></section></div>`;
  return `<div class="pt-work mx-work" lang="en">${top()}<div class="mx-preview">${a.preview?'THIS IS A TEST PREVIEW':'THIS IS A MOCK EXAM'}</div>${a.stage==='check'?check():question()}${bottom(a.stage==='check')}<div id="exam-tool-host"></div></div>`
 }
 function results(s){
  if(!ready(s))return `<div class="mock-hub"><a href="#mock">← ${tr('Mock exam','模拟考试')}</a><p>${tr('Reopen the version with the same bank to review.','请在含有这套题库的版本中复盘。')}</p></div>`;
  const mc=uses(s,0),fr=uses(s,1),earned=s.frq.reduce((sum,e)=>sum+(e.points||0),0);
  return `<div class="mock-hub">
   <div class="course-title"><h1>${tr('Exam results','模考结果')}</h1><a href="#mock">${tr('All exams','全部模考')+' →'}</a></div>
   <section class="mx-outcome"><div><h2>${escape(title(s))}</h2><small>${formatDate(s.finished)}</small></div>
    ${mc?`<div>MCQ <b>${score(s)} / 42</b></div>`:''}
    ${fr?`<div>FRQ <b>${s.frq.some(e=>e.points==null)?s.frq.filter(e=>e.points!=null).length+' / 4 '+tr('checked','已自评'):earned+' / 40'}</b></div>`:''}
    ${mc&&fr?`<div>${tr('Weighted score','加权成绩')}<b>${total(s)}</b></div>`:''}
   </section>
   ${sections.map((k,i)=>!uses(s,i)?'':`<section class="mx-out-grid"><h2>${labels[i]}</h2>
    <div class="mx-stats">${i?tr('Compare your paper with the guide and record your points.','请对照评分说明，给纸上答案打分。'):tr('Correct','答对')+' '+score(s)+'　'+tr('Incorrect','答错')+' '+s.mcq.filter(e=>!e.correct&&e.answer).length+'　'+tr('Skipped','未答')+' '+s.mcq.filter(e=>!e.answer).length}</div>
    <div class="mx-tiles ${k}">${s[k].map((e,j)=>`<a href="#mock/review/${s.uid}/${i}/${j}" class="${i?'mx-fr-tile':e.correct?'good':e.answer?'miss':''}" aria-label="${i?types[j]:'Question '+(j+1)+(!e.answer?', skipped':e.correct?', correct':', incorrect')}">${j+1}${i?`<span>${types[j]}</span><strong>${e.points??'—'} / ${weights[j]}</strong>`:''}${e.flag?'<i class="bb-corner-flag"></i>':''}</a>`).join('')}</div></section>`).join('')}
   <div class="mx-launch">${mc&&score(s)<42?`<a class="course-btn" href="#mock/review/${s.uid}/0/${s.mcq.findIndex(e=>!e.correct)}">${tr('Review mistakes','查看错题')}${campus.arrow}</a>`:''}
   <a class="course-btn secondary" href="#mock">${tr('Another exam','再做一套')}</a></div>
   ${mc&&fr?`<p class="mx-source">${tr('Practice score only. MCQ and FRQ each count for 50%.','选择题和简答题各占 50%，仅供练习参考。')}</p>`:''}
   </div>`
 }
 function source(q){
  if(local(q))return escape(q.source)+' · Q'+Number(q.number)+' · p. '+Number(q.page);
  if(q.src==='wb')return 'Practice Book · '+escape(q.label||'p. '+q.page)+' · '+q.id;
  return escape(practiceUI.sourceName(q))+' · '+q.id
 }
 // Use the same solution for ordinary review and enlarged scans. Some
 // source scans contradict their own answer or refer to a missing option.
 function reviewGuide(q,e){
  const correction=mockGuideCorrections[q.id];
  if(Array.isArray(correction))return correction.map((part,index)=>
   `<p><b>(${String.fromCharCode(97+index)}) ${q.partPoints[index]} pts</b> · ${escape(part)}</p>`
  ).join('');
  const note=correction||mockReviewNotes[q.id];
  const text=note?`<p class="mx-explanation">${escape(note)}</p>`:'';
  if(correction||q.id==='WT-3'||q.id==='WG-22')return text;
  const guide=local(q)?scans(q.guide,'Scoring guide'):P.explanation(q,e);
  if(!note)return guide;
  const label=q.kind==='FRQ'?'Original scoring guide':'Workbook solution';
  return text+`<details><summary>${label}</summary>${guide}</details>`
 }
 function reviewItem(s,i,j){
  review={s,i,j};
  const e=s[sections[i]][j],q=bank.get(e.id);
  const link=n=>'#mock/review/'+s.uid+'/'+i+'/'+n;
  return `<div class="mx-review" lang="en">
   <div class="mx-crumb"><a href="#mock/results/${s.uid}">← Results</a> / ${labels[i]} / Question ${j+1}${examTools.reviewButton()}</div>
   <div class="mx-reading">
    <article class="pt-sheet">${contextOf(q)}${stem(q)}${i?'':choices(q,e,true)}</article>
    <section class="mx-guidance">
     ${i?`<h2>${types[j]}</h2><label>Your points <select id="mx-marks"><option value="">—</option>${Array.from({length:weights[j]+1},(_,n)=>`<option ${e.points===n?'selected':''}>${n}</option>`).join('')}</select> / ${weights[j]}</label>`:`<h2>${e.answer?e.correct?'Correct':'Incorrect':'Unanswered'}</h2><p>Your answer <b>${escape(e.answer||'—')}</b>　 Correct answer <b>${q.key}</b></p>`}
     <div class="mx-meta">${source(q)}</div>${local(q)?'<button class="course-btn secondary" data-mx="scan">Enlarge scan</button>':''}
     ${reviewGuide(q,e)}
     ${i&&!local(q)?'<small>Use the mock point scale. The source guide may use different totals.</small>':''}
    </section>
   </div><div class="mx-launch">${j?`<a class="course-btn secondary" href="${link(j-1)}">Back</a>`:''}<a class="course-btn" href="${j<s[sections[i]].length-1?link(j+1):'#mock/results/'+s.uid}">${j<s[sections[i]].length-1?'Next':'Results'}${campus.arrow}</a></div></div>`
 }
 function view(){
  if(route[1]==='final')return finalExam.view();
  const ended=reconcile();
  if(route[1]==='preview')preview();
  if(ended&&route[1]==='exam'){route=['mock','results',ended];history.replaceState(null,'','#'+route.join('/'))}
  inTest=['exam','preview'].includes(route[1])&&!!a&&ready(a);
  if(inTest)return exam();
  const s=log.find(x=>x.uid===route[2]);
  if(s&&route[1]==='results')return results(s);
  if(s&&route[1]==='review'){
   const i=+route[3],j=+route[4];
   if(ready(s)&&sections[i]&&uses(s,i)&&s[sections[i]][j]&&Number.isInteger(j))return reviewItem(s,i,j);
   return results(s)
  }
  return hub()
 }
 function redraw(){render(true)}
 function toolStatus(){
  $$('[data-exam-tool]').forEach(node=>node.setAttribute('aria-expanded',String(examTools.isOpen(node.dataset.examTool))))
 }
 function mount(){
  if(review){
   const {s,i,j}=review;
   examTools.mountReview($('.mx-reading'),s.uid,i+'-'+j);
   return
  }
  if(!document.body||!a||!ready(a))return;
  if(inTest&&$('.mx-work')){
   const host=$('#exam-tool-host');
   P.showBattery();
   examTools.mount({key:a.uid+'-'+a.section+'-'+a.index,session:a.uid,content:$('.mx-work .pt-grid')||$('.bb-section-review'),host,onChange:toolStatus});
   mounted=true;toolStatus();
   if(initialHelp){initialHelp=false;togglePop('directions')}
  }
  if(!review&&$('[data-mx-time]')){
   updateClock();interval=window.setInterval(tick,300)
  }
 }
 function unmount(){
  if(interval){window.clearInterval(interval);interval=null}
  mounted=false;
  if(a?.preview&&(page!=='mock'||route[1]!=='preview')){a=stored;stored=null}
  inTest=false;review=null;navOpen=false
 }
 function updateClock(){
  const node=$('[data-mx-time]');if(!node||!a)return;
  const ms=left(),urgent=!a.preview&&ms<=300000&&a.stage!=='break',hide=a.hidden&&!urgent&&inTest;
  const text=hide?'—:——':clock(ms);
  if(node.textContent!==text)node.textContent=text;
  const b=$('[data-mx="hide"]');
  if(b){
   node.classList.toggle('mx-warn',urgent);
   b.disabled=urgent;b.hidden=urgent;b.textContent=hide?'Show':'Hide';b.setAttribute('aria-pressed',String(hide));
   if(urgent&&!a.alerted){a.alerted=true;persist();flash('5 minutes remaining')}
  }
 }
 function tick(){
  if(!a)return;
  const before=a.stage,ended=reconcile();
  if(ended||before!==a.stage){
   if(ended)jump('/results/'+ended);else redraw();
   return
  }
  updateClock()
 }
 function setQuestion(i){
  if(!Number.isInteger(i)||i<0||i>=items().length)return;
  a.index=i;a.stage='question';persist();redraw();root.focus({preventScroll:true})
 }
 function goCheck(){a.stage='check';persist();redraw();$('.bb-review-intro h1')?.setAttribute('tabindex','-1');$('.bb-review-intro h1')?.focus()}
 function forward(){if(a.stage==='check'){if(a.preview)commands.advance();else if(!a.strict)ask('submit');return}if(a.index===items().length-1)goCheck();else setQuestion(a.index+1)}
 function back(){setQuestion(a.stage==='check'?a.index:a.index-1)}
 function closeMenus(){
  $$('.mx-pop').forEach(el=>el.remove());
  $$('[data-mx][aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
  navOpen=false
 }
 function togglePop(key){
  const b=$('[data-mx="'+key+'"]');if(!b)return;
  const opened=b.getAttribute('aria-expanded')==='true';closeMenus();if(opened)return;
  b.setAttribute('aria-expanded','true');
  let html;
  if(key==='nav'){
   navOpen=true;
   html=`<section class="mx-pop bb-nav-popover" role="dialog" aria-label="Question navigation"><div class="bb-nav-heading"><strong>Section ${a.section?"II":"I"} Questions</strong><button data-mx="closepop" aria-label="Close">${ic('X',22)}</button></div>
    ${legend(true)}${grid(true)}<button class="bb-go-review" data-mx="check">Go to Review Page</button></section>`
  }else if(key==='more'){
   html=`<div class="mx-pop mx-more" role="menu">
    <button data-exam-tool="line" role="menuitem">${examTools.isOpen('line')?'Hide ':''}Line Reader</button>
    <button data-mx="keys" role="menuitem">Keyboard Shortcuts</button>
    <button data-mx="full" role="menuitem">${document.fullscreenElement?'Exit Full Screen':'Full Screen'}</button>
    ${a.preview?'<button data-mx="endPreview" role="menuitem">Exit Preview</button>':(!a.strict?'<button data-mx="pause" role="menuitem">Pause Test</button>':'')+'<button data-mx="exit" role="menuitem">Save and Exit</button>'}</div>`
  }else{
   html=`<div class="mx-pop mx-directions" role="dialog" aria-label="Directions">
    <div><strong>${a.preview?'This untimed preview lets you explore the controls. It contains fewer questions than a full exam.':'This is a timed AP Physics 1 practice exam. Your responses are saved on this device.'}</strong>
    <h2>Physics 1</h2><p>${a.section?'Section II contains four free-response questions. Write all answers in your paper booklet. Show your reasoning and include units when appropriate.':'In the 2027 format, Section I has 42 multiple-choice questions and lasts 85 minutes. Choose the best of four answers for each question.'}</p>
    <p>Unless stated otherwise, you may use <i>g</i> = 10 m/s² in your calculations.</p>
    <p>You may use a calculator, a ruler and a straightedge. Select Reference to open the physics equations.</p>
    <p>You can revisit any question in this section.${a.preview?'':' At five minutes remaining, the clock will turn red. When the timer reaches zero, this section will close automatically.'}</p></div>
    <button class="btn" data-mx="closepop">Close</button></div>`
  }
  b.insertAdjacentHTML('afterend',html);
  const pop=b.nextElementSibling;pop.querySelector('[aria-current=step],button[role=menuitem],.btn')?.focus({preventScroll:true});
  if(navOpen)pop.querySelector('[aria-current=step]')?.scrollIntoView({block:'nearest'})
 }
 function modal(body){
  if(dlg.open)dlg.close();
  dlg.classList.add('exam-modal');
  dlg.setAttribute('aria-label','Mock exam');
  dlg.innerHTML=body;
  dlg.addEventListener('close',()=>{dlg.classList.remove('exam-modal');dlg.setAttribute('aria-label',searchLabel)},{once:true});
  dlg.showModal()
 }
 function ask(action){
  closeMenus();
  const miss=items().filter(x=>!x.answer).length;
  const [headline,desc,yes]={
   discard:[tr('Discard this attempt?','放弃本次考试？'),tr('Your answers for this attempt will be removed.','本次作答将清除，历史记录不受影响。'),tr('Discard','放弃本次')],
   exit:['Save and Exit?',a.strict?'The timer will keep running while you are away.':'The timer will pause until you resume.','Save and Exit'],
   submit:[a.section||a.mode!=='both'?'Submit your exam?':'Finish Section I?',(!a.section&&miss?'You have '+miss+' unanswered question'+(miss===1?'':'s')+'. ':'')+'You won’t be able to change your answers in this section.','Submit']
  }[action];
  modal(`<h2>${headline}</h2><p>${desc}</p><div><button class="btn quiet" data-mx="close">${action==='discard'?tr('Cancel','取消'):'Cancel'}</button><button class="btn blue" data-mx="confirm-${action}">${yes}</button></div>`)
 }
 function booklet(){
  const sheet=document.createElement('div');sheet.id='mx-book';
  sheet.innerHTML=types.map((type,i)=>`<section><h2>AP Physics 1 · ${escape(selected)}</h2><h3>Question ${i+1}　${type}　/ ${weights[i]} pt</h3><div></div></section>`).join('');
  document.body.append(sheet);
  window.addEventListener('afterprint',()=>sheet.remove(),{once:true});window.print()
 }
 function changeOption(letter,strike){
  if(a.stage!=='question'||a.section)return;
  const e=current(),q=bank.get(e.id);
  if(!q.choices.includes(letter))return;
  const removed=new Set(e.removed);
  if(strike){
   if(!e.elimination)return;
   if(removed.has(letter))removed.delete(letter);else{removed.add(letter);if(e.answer===letter)e.answer=''}
  }else{
   removed.delete(letter);e.answer=e.answer===letter?'':letter
  }
  e.removed=[...removed];persist();
  // Don't replace the reading nodes. They can contain highlights and selections.
  for(const option of $$('.mx-work [data-option]')){
   const k=option.dataset.option,off=removed.has(k);
   option.setAttribute('aria-checked',String(e.answer===k));option.parentNode.classList.toggle('pt-removed',off);
   const b=option.parentNode.querySelector('[data-strike]');
   if(b&&b.getAttribute('aria-pressed')!==String(off)){
    b.setAttribute('aria-pressed',String(off));b.setAttribute('aria-label',(off?'Restore':'Eliminate')+' option '+k);
    b.innerHTML=off?'Undo':'<span>'+k+'</span>'
   }
  }
 }
 function elimination(){
  if(a.section||a.stage!=='question')return;
  const e=current();e.elimination=!e.elimination;persist();
  const btn=$('[data-mx="eliminate"]');btn.setAttribute('aria-pressed',String(e.elimination));
  const template=document.createElement('template');
  template.innerHTML=choices(bank.get(e.id),e,false);
  for(const option of $$('.mx-work [data-option]')){
   option.parentNode.querySelector('[data-strike]')?.remove();
   if(e.elimination)option.after(template.content.querySelector('[data-strike="'+option.dataset.option+'"]'))
  }
 }
 function flag(){
  if(a.stage!=='question')return;
  const e=current();e.flag=!e.flag;persist();
  $('[data-mx="flag"]').setAttribute('aria-pressed',String(e.flag))
 }
 function hide(){if(a.preview||left()>300000){a.hidden=!a.hidden;persist();updateClock()}}
 function pause(){a.paused=left();persist()}
 function keys(){
  closeMenus();
  const five=a.mcq.some(e=>bank.get(e.id)?.choices.length===5);
  modal(`<h2>Keyboard Shortcuts</h2><dl>${Object.entries({[five?'A – E':'A – D']:'Select answer','Ctrl + Alt + B / X':'Back / Next','Ctrl + Alt + G':'Question menu','Ctrl + Alt + V':'Mark for review','Ctrl + Alt + T':'Show / hide timer','Ctrl + Alt + O':'Answer elimination',[five?'Ctrl + Alt + 1–5':'Ctrl + Alt + 1–4']:'Eliminate choice','Ctrl + Alt + C / R':'Calculator / Reference','Ctrl + H / L':'Notes / Line reader'}).map(([k,v])=>'<dt>'+v+'</dt><dd>'+k+'</dd>').join('')}</dl><div><button class="btn blue" data-mx="close">Close</button></div>`)
 }
 function scanView(){
  const entry=review?review.s[sections[review.i]][review.j]:current(),q=bank.get(entry.id);
  const choices=Object.entries(q.options).map(([letter,imgs])=>'<div class="scan-line"><b>'+letter+'</b><div>'+scans(imgs,letter)+'</div></div>').join('');
  modal('<div class="scan-view"><div>'+scans(q.stem,'Question')+choices+(review?reviewGuide(q,entry):'')+'</div></div>'+
    '<div class="scan-actions"><button class="btn quiet" data-mx="smaller" aria-label="Zoom out">−</button><button class="btn quiet" data-mx="bigger" aria-label="Zoom in">+</button><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function resizeScan(factor){
  const inner=$('.scan-view>div');
  const width=Math.min(1500,Math.max(300,inner.offsetWidth*factor));
  inner.style.width=width+'px';
  inner.style.fontSize=Math.max(14,18*width/820)+'px'
 }
 function zoom(button){
  const fig=button.closest('figure');if(!fig)return;
  const copy=fig.cloneNode(true);copy.querySelector('[data-act=zoom]')?.remove();
  modal('<div class="mx-large pt-sheet">'+copy.outerHTML+'</div><div><button class="btn blue" data-mx="close">Close</button></div>')
 }
 function syncDeadline(){
  if(!a||a.preview||a.paused!=null||a.stage==='ready'||left()>0||!ready(a))return false;
  tick();return true
 }
 const commands={
  endPreview:()=>{demo=null;jump('')},
  advance:()=>{if(!a.preview)return;if(a.section)return commands.endPreview();a.section=1;a.index=0;a.stage='question';redraw()},
  scan:scanView,smaller:()=>resizeScan(.8),bigger:()=>resizeScan(1.25),
  mode:v=>{mode=v;redraw()},start,booklet,hide,flag,eliminate:elimination,go:v=>setQuestion(Number(v)),
  check:goCheck,next:forward,back,nav:()=>togglePop('nav'),more:()=>togglePop('more'),directions:()=>togglePop('directions'),
  closepop:()=>{const trigger=$('[data-mx][aria-expanded=true]');closeMenus();trigger?.focus()},
  close:()=>dlg.close(),discard:()=>ask('discard'),exit:()=>ask('exit'),submit:()=>ask('submit'),keys,
  'confirm-discard':()=>{a=null;persist();jump('')},
  'confirm-exit':()=>{if(!a.strict)pause();jump('')},
  'confirm-submit':()=>{const id=endSection();if(id)jump('/results/'+id);else redraw()},
  pause:()=>{if(!a.strict){pause();redraw()}},
  resume:()=>{
   if(a.paused!=null){a.until=Date.now()+a.paused;delete a.paused;persist()}
   else if(a.stage==='ready'||a.stage==='break'&&!a.strict)initSection(1);
   redraw()
  },
  full:async()=>{
   closeMenus();
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch{flash('Full screen is unavailable in this browser.')}
  }
 };
 document.addEventListener('input',e=>{
  if(e.target.id==='exam-name')guest=e.target.value;
 });
 document.addEventListener('change',e=>{
  const f=e.target;
  if(f.id==='exam-strict'){strict=f.checked;$('#timing-hint').textContent=timingHint()}
  if(f.id==='exam-form'){selected=f.value;redraw()}
  if(f.id==='mx-marks'&&review){
   const e=review.s.frq[review.j];
   e.points=f.value!==''?+f.value:null;write(historyKey,log)
  }
 });
 document.addEventListener('pointerdown',e=>{
  if(inTest&&!e.target.closest('.mx-pop,[data-mx="nav"],[data-mx="more"],[data-mx="directions"]'))closeMenus()
 });
 document.addEventListener('click',e=>{
  if(page!=='mock'||route[1]==='final')return;
  const b=e.target.closest?.('button');if(!b||b.disabled||syncDeadline())return;
  const d=b.dataset;
  if(d.scale!==undefined)return P.changeScale(b);
  if(d.act==='zoom')return zoom(b);
  if(d.mx&&Object.hasOwn(commands,d.mx))return commands[d.mx](d.value);
  if(!mounted)return;
  if(d.examTool){closeMenus();examTools.toggle(d.examTool);toolStatus();return}
  if(d.option||d.strike)changeOption(d.option||d.strike,!!d.strike)
 });
 document.addEventListener('keydown',e=>{
  if(!mounted||dlg.open||e.defaultPrevented||e.isComposing||e.repeat||e.target.closest?.('input,select,textarea,[contenteditable],.et-tools,.et-portal'))return;
  if(syncDeadline())return;
  if(e.key==='Escape'&&$('.mx-pop')){commands.closepop();return}
  const k=e.key.toLowerCase();
  if(e.ctrlKey&&e.altKey){
   const fn=({b:back,x:forward,g:commands.nav,v:flag,t:hide,o:elimination})[k];
   if(fn){e.preventDefault();fn()}
   else if(/^[1-5]$/.test(k)){e.preventDefault();changeOption('ABCDE'[+k-1],true)}
   return
  }
  if(e.ctrlKey||e.altKey||e.metaKey||$('.mx-pop'))return;
  if(/^[abcde]$/.test(k)){e.preventDefault();changeOption(k.toUpperCase(),false)}
  if(e.target.hasAttribute?.('data-option')&&k.startsWith('arrow')){
   const os=$$('.mx-work [data-option]'),i=os.indexOf(e.target);
   const o=os[(i+(['arrowright','arrowdown'].includes(k)?1:-1)+os.length)%os.length];
   e.preventDefault();o.focus();if(o.getAttribute('aria-checked')!=='true')changeOption(o.dataset.option,false)
  }
 });
 document.addEventListener('visibilitychange',()=>{if(inTest&&!document.hidden)tick()});
 window.addEventListener('storage',e=>{
  if(e.key===historyKey)log=read(historyKey,[]);
  if(e.key===liveKey){
   if(a?.preview)stored=read(liveKey,null);
   else{a=read(liveKey,null);if(page==='mock'&&!review)redraw()}
   aiStudy.sync();
  }
 });
 // Exam previews are local to the reader. Timed attempts also cover other tabs.
 const blocksAI=()=>inTest||!!a&&(a.paused!=null||a.until>Date.now()||a.mode==='both'&&a.section===0);
 return {view,mount,unmount,testing,blocksAI}
})();
