// One source ID can be reached through several FRQ subparts. Keep the original
// question as the unit of deduplication and preserve the chosen focus on review.
const practiceRef=(q,ref)=>q.parts&&Object.hasOwn(q.parts,ref)?ref:q.ref;
// Progress Checks belong to the AP Classroom bank.
const practiceSource=q=>q.src==='wb'?'wb':'cb';
// Pure selection logic, shared by the directory, dashboard and live rounds.
function practicePlan(bank,events,mistakes,now=Date.now(),manual=[]){
 const index=new Map(bank.map(q=>[q.id,q]));
 const statuses=new Map(), latest=new Map(), due=new Set(),dueRef=new Map(),claimed=new Set(manual);
 const recentGroups=new Set(events.slice(-8).map(e=>index.get(e.key)?.group).filter(Boolean));
 for(const q of bank){
  if(!statuses.has(q.ref))statuses.set(q.ref,{ref:q.ref,mc:[],seen:new Set(),due:[],errors:[],last:0});
 }
 for(const event of events){
  const q=index.get(event.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,event.ref));
  if(!s.seen.has(q.id)&&q.kind==='MCQ')s.mc.push({id:q.id,level:q.level,ok:event.ok===true});
  s.seen.add(q.id);s.last=event.at;latest.set(q.id,event);
 }
 for(const m of mistakes){
  const q=index.get(m.key);if(!q)continue;
  const s=statuses.get(practiceRef(q,m.ref));
  if(!m.stage)s.errors.push(m.key);
  if(m.due<=now){
   s.due.push(m.key);due.add(m.key);
   if(!dueRef.has(m.key))dueRef.set(m.key,new Set());
   dueRef.get(m.key).add(s.ref)
  }
 }
 for(const s of statuses.values()){
  const recent=s.mc.slice(-3);
  s.streak=0;
  for(const x of recent.slice().reverse()){if(!x.ok)break;s.streak++}
  s.ready=!s.due.length&&s.streak===3&&recent.filter(x=>x.level>=2).length>=2;
  const sample=s.mc.slice(-5);
  s.weak=!!(s.errors.length||(!s.ready&&sample.length&&sample.filter(x=>x.ok).length/sample.length<.8));
  s.skip=s.ready||(claimed.has(s.ref)&&!s.weak&&!s.due.length);
 }
 const status=ref=>statuses.get(ref);
 const matches=(q,f)=> (!f.ref||practiceRef(q,f.ref)===f.ref)&&(!f.unit||practiceRef(q,f.ref)[0]===String(f.unit))&&
  (!f.level||q.level===Number(f.level))&&(!f.kind||q.kind===f.kind)&&(!f.focus||q.focus===f.focus)&&
  (!f.src||practiceSource(q)===f.src);
 const available=(q,mode,ref)=>mode==='repeat'||(mode!=='review'&&!latest.has(q.id))||
  (due.has(q.id)&&(!ref||dueRef.get(q.id).has(ref)));
 const possible=(f={},mode='topic')=>bank.filter(q=>matches(q,f)&&available(q,mode,f.ref));
 // Deterministic tie break for the duration of one round. A new round gets a fresh seed.
 function order(id,seed){
  let x=seed|0;
  for(const ch of id)x=Math.imul(x^ch.charCodeAt(0),16777619);
  x=Math.imul(x^(x>>>16),0x7feb352d);
  return (x^(x>>>15))>>>0
 }
 function next({filters={},mode='smart',steps=[],seed=0}={}){
  const prev=steps.at(-1),last=index.get(prev?.id);
  const used=new Set(steps.map(e=>e.id)),groups=new Set(),seen=new Map(),units=new Set();
  for(const e of steps){
   const q=index.get(e.id);if(!q)continue;
   if(q.group)groups.add(q.group);
   const ref=practiceRef(q,e.ref);
   units.add(ref[0]);
   seen.set(ref,(seen.get(ref)||0)+1);
  }
  const smart=mode==='smart', adaptive=mode==='topic'&&!filters.kind&&!filters.level;
  if(adaptive&&steps.length&&status(filters.ref)?.ready&&prev?.ok)return null;
  let best=null;
  for(const q of bank){
   if(used.has(q.id)||!matches(q,filters)||!available(q,mode,filters.ref))continue;
   const refs=dueRef.get(q.id);
   const ref=practiceRef(q,filters.ref||refs?.values().next().value);
   const review=refs?.has(ref),first=!latest.has(q.id);
   const s=status(ref);
   if(smart&&s.skip)continue;
   // Unseen MCQs establish proficiency. Self-checked responses never count as proof.
   if(smart&&!review&&q.kind!=='MCQ')continue;
   const follow=prev?.ok===false&&last&&practiceRef(last,prev.ref)===ref&&first;
   const target=follow?Math.max(1,last.level-1):s.weak&&!s.streak?1:s.streak>=2?3:2;
   const hits=seen.get(ref)||0;
   let rank=0;
   if(follow&&mode!=='review')rank+=500;
   if(review)rank+=300;
   if(smart){
    rank+=s.weak?150:s.mc.length===0?85:Math.max(0,65-s.mc.length);
    if(!follow&&!review&&!s.weak&&units.has(ref[0]))rank-=21;
    rank-=hits*105;
    if(hits>=2&&!review)rank-=680;
   }
   if(!filters.kind&&!review)rank+=q.kind==='MCQ'?45:0;
   rank-=Math.abs(q.level-target)*12;
   if(!follow&&s.streak>=1&&q.level===1)rank-=15;
   if(q.group&&!review){
    if(groups.has(q.group))rank-=90;
    else if(recentGroups.has(q.group))rank-=40;
   }
   if(q.a.length)rank+=3;
   if(!first&&!review)rank-=30;
   const tie=order(q.id,seed);
   if(!best||rank>best.rank||(rank===best.rank&&tie>best.tie)){
    const reason=review?'review':follow?'follow':s.weak?'weak':s.streak>=2&&q.level===3?'advance':!s.seen.size?'first':'fresh';
    best={id:q.id,ref,reason,rank,tie};
   }
  }
  return best&&{id:best.id,ref:best.ref,reason:best.reason}
 }
 return {status,latest,due,matches,available,possible,next};
}

const topicWords={
 '1.1':'向量 标量 矢量 相加 vector addition scalar direction',
 '1.2':'匀变速 直线运动 路程 速率 自由落体 加速 刹车 平均速度 free fall kinematics velocity distance speed motion',
 '1.3':'运动图象 位移图 速度图 斜率 面积 vt xt at graphs slope area velocity time',
 '1.4':'相对速度 参考系 过河 relative velocity reference frame',
 '1.5':'斜抛 平抛 射程 二维 抛物线 projectile range launch horizontal motion',
 '2.1':'质心 物体系 COM centre of mass mass distribution',
 '2.2':'画图 拉力 支持力 正压力 合力 力的分解 FBD tension normal force free body diagram',
 '2.3':'牛三 相互作用 作用力 反作用力 newton 3 third law interaction action reaction',
 '2.4':'牛一 惯性 平衡力 静止 匀速 newton 1 first law inertia equilibrium',
 '2.5':'牛二 斜面 电梯 滑轮 连接体 超重 失重 F=ma Newton 2 second law dynamics tension incline net force',
 '2.6':'引力常量 重力加速度 重量 万有引力定律 重力场 gravity gravitation weight',
 '2.7':'摩擦系数 摩擦力 摩擦 临界 动摩擦 斜面 friction static kinetic coefficient',
 '2.8':'弹力 弹性形变 伸长 弹簧 劲度系数 胡克定律 spring constant Hooke restoring force',
 '2.9':'圆周 向心加速度 向心力 过弯 转弯 circular centripetal vertical loop',
 '3.1':'动能 速度 质量 kinetic energy KE',
 '3.2':'变力做功 正功 负功 净功 功能关系 动能定理 work energy theorem work done net work F-x',
 '3.3':'势能 弹性势能 重力势能 势能曲线 势能图 potential energy potential curve',
 '3.4':'机械能守恒 能量转化 耗散 热能 摩擦 功能关系 conservation of energy mechanical energy system',
 '3.5':'平均功率 瞬时功率 power Fv rate',
 '4.1':'动量 质心速度 线动量 linear momentum center of mass',
 '4.2':'动量变化 冲量 动量定理 力时间 缓冲 impulse change in momentum force time',
 '4.3':'反冲 爆炸 动量守恒 碰撞 recoil conservation of momentum explosion collision',
 '4.4':'弹性碰撞 完全非弹性碰撞 粘连 动能损失 collision elastic inelastic',
 '5.1':'角位移 角速度 角加速度 转动 旋转 angular displacement velocity acceleration rotational motion',
 '5.2':'线速度 切向加速度 半径 角速度 角量 线量 tangential linear speed angular',
 '5.3':'力矩 力臂 转矩 扭矩 杠杆 torque lever arm moment of force',
 '5.4':'转动惯量 平行轴 转动惯性 rotational inertia moment of inertia parallel axis',
 '5.5':'杠杆平衡 静力学 力矩平衡 转动平衡 旋转平衡 static rotational equilibrium balance torque',
 '5.6':'转动牛二 转动定律 合力矩 转动动力学 角加速度 滑轮 torque angular acceleration rotational dynamics net torque',
 '6.1':'转动动能 旋转动能 rotational kinetic energy',
 '6.2':'转矩 做功 力矩做功 rotational work torque angle',
 '6.3':'角冲量 角动量 力矩 变化 angular momentum angular impulse',
 '6.4':'角动量守恒 碰撞 转盘 花滑 conservation angular momentum',
 '6.5':'纯滚动 无滑动 滚动 滑动 圆柱 rolling without slipping',
 '6.6':'轨道 天体 引力势能 开普勒 卫星 行星 satellite gravity orbital speed orbit kepler',
 '7.1':'振动 振子 简谐 回复力 弹簧 SHM equilibrium restoring force simple harmonic motion',
 '7.2':'单摆 摆长 弹簧振子 振动 频率 周期 pendulum oscillation spring period frequency SHM',
 '7.3':'振幅 位相 相位 振动图像 振动图象 简谐 位置时间 oscillation amplitude SHM graphs',
 '7.4':'弹簧 势能 动能 振子 振动 单摆 振幅 pendulum oscillator energy SHM oscillation',
 '8.1':'密度 体积 液体 流体 density volume mass fluid',
 '8.2':'液压 静水 压力 大气压 液体压强 流体 hydrostatic pressure gauge absolute fluid',
 '8.3':'浮沉 漂浮 悬浮 浮力 阿基米德 排水 流体 buoyancy archimedes floating submerged',
 '8.4':'连续性方程 伯努利 流体力学 流速 流量 水管 流体 continuity bernoulli flow rate'
};
function searchTerms(ref){return topicWords[ref]||''}
