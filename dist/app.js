'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=$('main'),dlg=$('dialog');
const {topics:T,models:M,mcq:Q,frq:F}=BANK;
const recent=all=>all.filter(q=>q.edition==='2027.2');
const additions=recent([...Q,...F]);
const contexts=new Map(BANK.sets.map(g=>[g.slug,{...g,items:Q.filter(q=>q.set===g.slug)}]));
const release=typeof embedded==='undefined'?document.documentElement?.dataset?.release:'';
const labels=['运动学','力与平动动力学','功、能量与功率','线动量','力矩与转动动力学','转动系统的能量与动量','振动','流体'];
const titles=['Kinematics','Force and Translational Dynamics','Work, Energy, and Power','Linear Momentum','Torque and Rotational Dynamics','Energy and Momentum of Rotating Systems','Oscillations','Fluids'];
const U=labels.map((name,i)=>({name,en:isEnglish?'':titles[i],id:'u'+(i+1),n:i+1,weight:i===1||i===2?'18%–23%':i===5||i===6?'5%–8%':'10%–15%',topics:T.filter(t=>+t.ref[0]===i+1)}));
const groups={MR:['数学推导','Mathematical Routines','从物理定律出发，列出约束，消去中间量，最后检查单位和极限。'],TBR:['表征转换','Translation Between Representations','用斜率、面积、方向或端点，把图像、语言和方程联系起来。'],ED:['实验设计与分析','Experimental Design and Analysis','说明改变什么、怎样测、怎样减小不确定度。解释拟合线斜率或截距的含义。'],QQT:['定性与定量分析','Qualitative/Quantitative Translation','先用物理语言预测，再用代数推导。说明结果中的哪一项支持或修正了预测。']};
const tags=['全部题型','概念辨析','图像分析','比例推理','数值计算'],nav={home:'复习总览',concepts:'核心概念',models:'重点模型',practice:'题型训练',mock:'Mock Exam',formulas:'公式速查'},kind={t:'考点',m:'模型',q:'选择题',f:'自由回答题',u:'单元'};
const DB=[...U,...T,...M,...Q,...F],id=k=>DB.find(t=>t.id===k),unit=x=>U[+(x.n||x.ref[0])-1],topic=x=>T.find(t=>t.ref===x.ref),name=x=>x.name||topic(x).name+' · '+x.type;
const wm='Henry Huang · WLSA Shanghai Academy',students=`<span class="studentByline" lang="en">Student Collaborators: <span>Kenneth Yao</span>, <span>Silas Hao</span>, <span>Victor Dong</span></span>`,stamp=`<span class="wm">${wm}${students}</span>`,official='https://apcentral.collegeboard.org/courses/ap-physics-1',pdf='https://apcentral.collegeboard.org/media/pdf/ap-physics-1-';
const img=s=>typeof embedded==='undefined'?'art/'+s:embedded['art/'+s],download=typeof embedded==='undefined'?`<a download="AP_Physics_1_2027.zip" href="AP_Physics_1_2027.zip?v=${release||'2'}">下载离线版</a>`:'';
const ic=(s,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[s]}</svg>`;
const btn=(h,label,icon='',c='blue')=>`<a class="btn ${c}" href="#${h}">${icon?ic(icon):''}${label}</a>`;
const print=`<button class="btn quiet print" data-do="print">${ic('Printer')}打印</button>`;
const state={done:[],saved:[],answers:{},fr:[],checks:{},last:'',view:'grid'},key='hh-physics-27-v2';
let temporary=false;try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{temporary=true}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary=true}}
function toggle(k,x){let set=new Set(state[k]);set.has(x)?set.delete(x):set.add(x);state[k]=[...set];save();return set.has(x)}
const done=x=>state.done.includes(x.id),count=u=>u.topics.filter(done).length,answered=q=>q.id[0]==='q'?!!state.answers[q.id]:state.fr.includes(q.id),wrong=q=>q.id[0]==='q'&&answered(q)&&state.answers[q.id]!==q.key;
let page,route,origin='',retry='',toastClock;
function flash(msg){let e=$('#toast');e.textContent=msg;e.hidden=false;e.className='show';clearTimeout(toastClock);toastClock=setTimeout(()=>e.className='',1600)}
function mark(x,full=false){let y=state.saved.includes(x.id);return `<button class="mark ${full?'btn quiet':''} ${y?'filled':''}" data-save="${x.id}" aria-pressed="${y}" aria-label="${y?'取消收藏':'收藏'}${name(x)}">${ic('Bookmark',19)}${full?(y?'已收藏':'收藏'):''}</button>`}
const tag=u=>`<span class="tag c${u.n}">UNIT ${u.n}</span>`;
function frame(){
 let active=({t:'concepts',u:'concepts',m:'models',q:'practice',f:'practice'})[id(page)?.id[0]]||(page==='levels'?'practice':page);
 $('header').innerHTML=`<div class="shell bar"><a class="brand" href="#home"><img src="${img('wlsa.webp')}" alt="WLSA Shanghai Academy" width="104" height="45"><span>AP Physics 1</span></a>
 <nav aria-label="主导航">${Object.entries(nav).map(([k,t])=>`<a class="${k===active?'active':''}" href="#${k}">${t}</a>`).join('')}</nav>
 <div class="tools"><button class="find" data-do="search" aria-label="打开搜索">${ic('Search')}<span>搜索知识点</span><kbd>⌘ K</kbd></button><a href="#saved" class="favs" aria-label="我的收藏">${ic('Bookmark',20)}<span>我的收藏</span></a><button class="language" type="button" data-do="language" aria-label="${isEnglish?'Switch to Chinese':'切换至英文'}" title="${isEnglish?'Switch to Chinese':'切换至英文'}"><span aria-hidden="true">${isEnglish?'中文':'EN'}</span></button><button data-do="menu" class="burger" aria-label="展开导航" aria-expanded="false">${ic('Menu',23)}</button></div></div>`;
 $('footer').innerHTML=`<div><b>${wm}</b>${students}<p>${temporary?'浏览器存储不可用，进度仅在本次访问中保留。':'复习进度、收藏和答题记录仅保存在当前浏览器。'}</p></div><div class="links"><a href="#guide">考试指南</a><a href="#guide/sources">考纲来源</a><a href="#practice/wrong">错题本</a>${download}</div>`
}
function home(){
 let t=T.find(t=>!done(t));if(id(state.last)&&!done(id(state.last)))t=id(state.last);
 return `<section class="hero"><div class="sky" aria-hidden="true">
 <svg viewBox="0 0 1320 350" preserveAspectRatio="none" fill="none"><defs><linearGradient id="orbit"><stop stop-color="#5894ff" stop-opacity="0"/><stop offset=".24" stop-color="#71aeff" stop-opacity=".64"/><stop offset=".76" stop-color="#eaf9ff" stop-opacity=".94"/><stop offset="1" stop-color="#bceaff" stop-opacity=".15"/></linearGradient><filter id="glow" x="-600%" y="-600%" width="1200%" height="1200%"><feGaussianBlur stdDeviation="5"/></filter></defs><g stroke="url(#orbit)"><path d="M470 355Q852 -56 1375 105" stroke-width="1.1" opacity=".8" stroke-dasharray="5.2 5.6"/><path d="M435 315Q985 404 1247 -62" opacity=".68"/><path d="M396 349Q823 -111 1341 47" opacity=".24"/></g><g fill="#84deff"><circle cx="704" cy="158.3" r="9" filter="url(#glow)"/><circle cx="704" cy="158.3" r="3.4" fill="white"/><circle cx="1169" cy="58" r="8" filter="url(#glow)"/><circle cx="1169" cy="58" r="2.7" fill="white"/></g></svg>
 <img src="${img('sat.webp')}" alt=""></div><div class="copy"><div class="edition">${ic('GraduationCap',17)}2027 考纲版</div>
 <h1>AP Physics 1 <span>复习指南</span></h1><div class="meta"><span>8 个单元</span><i></i><span>43 个核心考点</span><i></i><span>24 个重点模型</span><i></i><span>${Q.length+F.length} 道原创练习</span></div>
 <div class="actions">${btn(t?t.id:'concepts',!t?'回顾考点':state.last?'继续复习':'开始复习','BookOpen')}${btn('practice/new','新增 '+additions.length+' 题','NotebookPen','ghost')}${btn('guide','考试指南','CalendarDays','ghost')}</div></div>${stamp}</section>
 ${reviewHandbook()}
 <a class="pathEntry studyEntry" href="#dashboard">${ic("ChartPie")} ${study.title} <span>${state.done.length} / 43 →</span></a><a class="pathEntry" href="#levels/t1/0">${ic("Layers")} ${trLevel("Practice by level","分层练习")} <span>Easy · Medium · Hard Extension →</span></a><div class="titlebar"><h2>单元复习</h2><div class="prog"><span>复习进度</span><progress value="${state.done.length}" max="43" aria-label="已掌握的考点数"></progress><span><b>${state.done.length}</b> / 43</span></div><div class="views">${['grid','list'].map((k,j)=>`<button data-view="${k}" aria-label="${j?'列表':'网格'}视图" aria-pressed="${state.view===k}">${ic(j?'List':'LayoutGrid')}</button>`).join('')}</div></div>
 <section class="units ${state.view}">${U.map(u=>`<a href="#${u.id}" class="unit c${u.n}"><div class="cardtop">${tag(u)}<span class="weight" title="选择题权重">${ic('ChartPie',15)}${u.weight}</span></div>
 <div class="title"><h3>${u.name}</h3><p>${u.en}</p></div><div class="info">${ic(count(u)===u.topics.length?'CircleCheck':'Layers',16)}${count(u)?count(u)+' / '+u.topics.length+' 已掌握':u.topics.length+' 个考点'}</div>
 <div class="art"><img src="${img(u.n+'.webp')}" alt=""></div></a>`).join('')}</section><div class="below"><span>${ic('ChartPie',16)} 单元占比为选择题（MCQ）考查权重。</span><a href="#guide/sources">查看官方考纲</a></div>`
}
const heading=(h,p,act='')=>`<div class="heading"><div><h1>${h}</h1><p>${p}</p></div><div>${act}${stamp}</div></div>`;
const crumb=arr=>`<div class="crumb"><a href="#home">复习总览</a>${arr.map(([url,label])=>ic('ChevronRight',14)+(url?`<a href="#${url}">${label}</a>`:label)).join('')}${stamp}</div>`;
const eq=t=>`<div class="equations">${t.math.split(';</math>').join('').split(';<math').map((m,j)=>'<span>'+(j?'<math':'')+m+'</span>').join('')}</div>`;
const per=(arr,x)=>arr.filter(t=>unit(t)===unit(x)),rel=(arr,x)=>per(arr,x).sort((a,b)=>Number(b.ref===x.ref)-Number(a.ref===x.ref));
const demo=x=>M.indexOf(x)%3===0;
function tabs(items,active,fn){return `<div class="tabs">${Object.entries(items).map(([k,t])=>`<a class="${k==active?'on':''}" href="#${fn(k)}">${t}</a>`).join('')}</div>`}
function row(t){
 return `<div class="row paper"><a href="#${t.id}">${t.id[0]==='t'?'<b>'+t.ref+'</b>':tag(unit(t))}<div><strong>${name(t)}</strong><small>${t.en||kind[t.id[0]]+' · '+t.ref}</small></div>${done(t)?ic('CircleCheck'):''}</a>${mark(t)}</div>`
}
function modelCard(x){let u=unit(x);return `<div class="card paper c${u.n}"><div class="line"><b>${demo(x)?ic('SlidersHorizontal',15)+' 互动演示':'考点 '+x.ref}</b>${mark(x)}</div><a href="#${x.id}"><h3>${x.name}</h3><small>${x.en}</small>${demo(x)?"":modelSketch(x)}<p>${x.idea}</p></a></div>`}
function qRow(q){
 let f=q.id[0]==='f',u=unit(q),ok=answered(q),bad=wrong(q);
 return `<div class="row qrow"><a href="#${q.id}"><span class="tag c${u.n}">${f?'FRQ':'MCQ'} ${q.id.slice(1).padStart(2,'0')}</span><div><strong>${q.name||topic(q).name}</strong><small>考点 ${q.ref} · ${f?groups[q.type][0]+' ('+q.type+')':q.type}${q.set?' · 题组':''}</small></div><span class="status ${bad?'bad':ok?'good':''}">${bad?'待订正':ok?(f?'已自查':'正确'):'未完成'}</span></a>${mark(q)}</div>`
}
function formula(t){return `<article class="formula"><div class="line"><a href="#${t.id}"><b>${t.ref}</b>　${t.name}</a>${mark(t)}</div>${eq(t)}<p>${t.idea}</p><details><summary>用法与易错点</summary><p>${t.use}</p><p>${t.note}</p></details></article>`}
function list(){
 let sel=route[1]||'all',isM=page==='models',isF=page==='formulas',lab=route[2]==='lab';
 let summary=isF?'按单元速查物理关系和使用条件。点击标题回到对应考点。':isM?'每个单元精选 3 个模型，先判断适用条件，再分步求解。':'43 个考点按考纲编号排列。进入考点查看公式、例子和易错提醒。';
 let act=isF?`<div class="actions">${print}<a class="btn blue" href="${pdf}equations-sheet.pdf" target="_blank" rel="noopener">${ic('FileText')}官方公式表</a></div>`:isM?btn('models/'+sel+(lab?'':'/lab'),lab?'全部模型':'只看互动演示','SlidersHorizontal',lab?'blue':'quiet'):btn('formulas','公式速查','Sigma','quiet');
 return heading(nav[page],summary,act)+(isF?reviewHandbook():'')+(isM?`<details class="paper pathBox"><summary>${trLevel('Interactive relationships','互动探究')} · 43</summary>${T.map((t,i)=>`<details><summary>${t.ref} · ${t.name}</summary>${scaleLab(i)}</details>`).join('')}</details>`:'')+tabs(Object.fromEntries([['all','全部单元'],...U.map(u=>[u.id,'Unit '+u.n])]),sel,k=>page+'/'+k+(lab?'/lab':''))+
 U.filter(u=>sel==='all'||sel===u.id).map(u=>`<div class="line group"><a href="#${u.id}">${tag(u)}<h2>${u.name}</h2></a><small>MCQ ${u.weight}</small></div><div class="${isM?'three':isF?'paper':'pair'}">${isM?per(M,u).filter(x=>!lab||demo(x)).map(modelCard).join(''):u.topics.map(isF?formula:row).join('')}</div>`).join('')
}
function unitPage(u){
 let first=u.topics.find(t=>!done(t))||u.topics[0];
 return crumb([['concepts','核心概念'],['',u.name]])+`<section class="banner paper c${u.n}"><div>${tag(u)}<h1>${u.name}</h1><p>${u.en}</p><b>MCQ 占比 ${u.weight}　 ·　${count(u)} / ${u.topics.length} 个考点已掌握</b></div><img src="${img(u.n+'.webp')}" alt=""></section>
 <div class="group line"><h2>核心概念</h2><div class="actions">${mark(u,true)}${btn(first.id,count(u)?'继续复习':'开始复习','BookOpen')}</div></div><div class="pair">${u.topics.map(row).join('')}</div>
 <div class="group"><h2>重点模型</h2></div><div class="three">${per(M,u).map(modelCard).join('')}</div>
 <div class="group line"><h2>单元练习</h2>${btn('formulas/'+u.id,'本单元公式','Sigma','quiet')}</div><div class="paper">${per([...Q,...F],u).map(qRow).join('')}</div>`
}
function related(arr,label){return `<section class="related"><h3>${label}</h3><div class="actions">${arr.map(x=>btn(x.id,name(x),x.id[0]==='m'?'Boxes':x.id[0]==='t'?'BookOpen':'NotebookPen','quiet')).join('')}</div></section>`}
function questionNav(q,pool,label){
 const u=unit(q);
 const section=p=>`<div class="nums">${p.map(v=>`<a href="#${v.id}" aria-label="${kind[v.id[0]]} ${v.id.slice(1)} · ${name(v)}" ${v===q?'aria-current="page"':''} class="${v===q?'on':wrong(v)?'bad':answered(v)?'good':''}">${v.id[0]==='f'?'F':''}${v.id.slice(1)}</a>`).join('')}</div>`;
 const units=U.filter(x=>per(pool,x).length);
 return `<aside class="paper qnav"><a href="#${u.id}">${tag(u)}<strong>${u.name}</strong></a><small>${label} · ${pool.filter(answered).length} / ${pool.length} 已答</small>
 ${units.length===1?section(pool):units.map(x=>`<details ${x===u?'open':''}><summary>Unit ${x.n}<span>${per(pool,x).filter(answered).length} / ${per(pool,x).length}</span></summary>${section(per(pool,x))}</details>`).join('')}
 ${pool.some(v=>v.id[0]==='f')?'<small>F 表示自由回答题</small>':''}</aside>`;
}
function sidebar(x,items,label,quiz=false){
 let u=unit(x);
 return `<aside class="paper"><a href="#${u.id}">${tag(u)}<strong>${u.name}</strong></a><small>${label}</small><div class="${quiz?'nums':'sidelist'}">${items.map(v=>`<a href="#${v.id}" class="${x===v?'on':wrong(v)?'bad':answered(v)?'good':''}">${quiz?v.id.slice(1):(v.id[0]==='t'?v.ref+'　':'')+name(v)}${done(v)?ic('CircleCheck',15):''}</a>`).join('')}</div></aside>`
}
function topLine(t,label){return `<div class="line"><b>${label}</b><div class="actions">${mark(t,true)}${print}</div></div>`}
function note(title,body){return `<div class="note"><h3>${ic('Lightbulb')}${title}</h3><p>${body}</p></div>`}
function lesson(t){
 const u=unit(t),m=t.id[0]==='m',j=T.indexOf(t),yes=done(t);
 if(!m){state.last=t.id;save()}
 let content=m?`${demo(t)?'<div id="lab"></div>':modelSketch(t)}<h3>${ic('NotebookPen')}典型例题</h3><p>${t.ask}</p><details class="answer"><summary>分步解析</summary><ol>${[t.a,t.b,t.c].map(s=>`<li>${s}</li>`).join('')}</ol>${note('变式思考',t.note)}</details>`:
 `<h3>${ic('Sigma')}关键关系</h3>${eq(t)}<h3>${ic('PencilRuler')}如何应用</h3><p>${t.use}</p>${note('易错提醒',t.note)}
 <div class="actions end"><button class="btn ${yes?'good':'blue'}" data-done="${t.id}">${ic(yes?'CheckCheck':'CircleCheck')}${yes?'已掌握':'标记为已掌握'}</button>${j<42?btn(T[j+1].id,'下一考点 '+T[j+1].ref,'','quiet'):btn('concepts','考点总览','BookOpen','quiet')}</div>`;
 return crumb([[m?'models':'concepts',m?'重点模型':'核心概念'],[u.id,u.name],['',m?t.name:t.ref]])+`<div class="read"><div><article class="paper lesson">${topLine(t,(m?'模型 · ':'')+'考点 '+t.ref)}<h1>${t.name}</h1><small>${t.en}</small><p class="lead">${t.idea}</p>${content}${m?btn("levels/"+topic(t).id,trLevel("Practice by level","分层练习")):scaleLab(j)+`<h3>${trLevel("Practice by level","分层练习")}</h3>`+ladder(j)+btn("m"+paths.data[j][0],trLevel("Explore a related model","查看相关模型"))}<div class="credit">${stamp}</div></article>
 ${m?'':related(rel(M,t).slice(0,2),'同单元模型')}${related([...(m?[topic(t)]:[]),...rel(Q,t).slice(0,2),...rel(F,t).filter((f,i)=>i===0||f.ref===t.ref)],m?'关联考点与练习':'配套练习')}</div>
 ${sidebar(t,m?per(M,t):u.topics,m?'本单元模型':'单元考点')}</div>`
}
function empty(msg,sub,url,label){return `<section class="paper empty">${ic('BookMarked',35)}<h2>${msg}</h2><p>${sub}</p>${btn(url,label,'BookOpen')}</section>`}
function saved(){
 const a=state.saved.map(id).filter(Boolean).reverse();
 return heading('我的收藏','将需要回顾的单元、考点、模型和题目收在一起。',btn('practice/wrong','错题本','History','quiet'))+(a.length?'<div class="pair">'+a.map(row).join('')+'</div>':empty('还没有收藏','点击考点、模型或题目旁的书签即可收藏。','concepts','浏览考点'))
}
const sortedByUnit=pool=>U.flatMap(u=>per(pool,u));
function filtered(src){
 let [,mode='mcq',u='all',type='all']=src.split('/');
 let pool=mode==='new'?additions:mode==='frq'?F:mode==='wrong'?Q.filter(wrong):Q;
 pool=pool.filter(q=>(u==='all'||unit(q).id===u)&&(type==='all'||
   (type==='sets'?!!q.set:type==='single'?q.id[0]==='q'&&!q.set:type==='written'?q.id[0]==='f':q.type===(mode==='frq'?type:tags[type]))));
 return sortedByUnit(pool);
}
function practice(){
 const [,mode='mcq',u='all',type='all']=route,f=mode==='frq',w=mode==='wrong',fresh=mode==='new',arr=filtered(route.join('/')),first=arr.find(q=>!answered(q))||arr[0];
 const select=(k,label,a,v)=>`<select id="${k}" aria-label="${label}"><option value="all">${label}</option>${a.map(([val,lab])=>`<option value="${val}" ${val==v?'selected':''}>${lab}</option>`).join('')}</select>`;
 const styles=[['sets','共用材料题组'],['single','独立选择题']];
 const choices=f?Object.entries(groups).map(([k,v])=>[k,v[0]]):fresh?[...styles,['written','自由回答题 FRQ']]:[...tags.slice(1).map((k,i)=>[i+1,k]),...styles];
 const desc=fresh?`新增 ${recent(Q).length} 道选择题和 ${recent(F).length} 道自由回答题，含 ${contexts.size} 组共用材料。已完成 ${additions.filter(answered).length} / ${additions.length} 道。`:
 `选择题已作答 ${Q.filter(answered).length} / ${Q.length}，答对 ${Q.filter(x=>answered(x)&&!wrong(x)).length} 道。自由回答题已自查 ${F.filter(answered).length} / ${F.length}。`;
 const rows=U.map(x=>{
  const items=per(arr,x);
  if(!items.length)return '';
  return `<section class="questionGroup"><div class="group line"><a href="#${x.id}">${tag(x)}<h2>${x.name}</h2></a><small>${items.filter(answered).length} / ${items.length} 已答</small></div><div class="paper">${items.map(qRow).join('')}</div></section>`;
 }).join('');
 return heading(fresh?'新增 AP 风格例题':'题型训练',desc,first?btn(first.id,w?'开始订正':answered(first)?'回顾练习':arr.some(answered)?'继续练习':'开始练习','NotebookPen'):'')+
 btn('levels/'+(U.find(x=>x.id===u)?.topics[0]?.id||'t1'),trLevel('Practice by level','分层练习')+' · Easy / Medium / Hard Extension','Layers','quiet')+'<section class="quizTabs">'+tabs({mcq:'选择题 MCQ',frq:'自由回答题 FRQ',new:'本次新增 '+additions.length,wrong:'错题本 '+Q.filter(wrong).length},mode,k=>'practice/'+k+(u!=='all'?'/'+u:''))+'</section>'+
 `<div class="filters"><div>${select('unit','全部单元',U.map(t=>[t.id,'Unit '+t.n+' · '+t.name]),u)}${select('type','全部题型',choices,type)}</div><small>共 ${arr.length} 道原创题</small></div>`+
 (f&&groups[type]?'<div class="tip">'+groups[type][2]+'</div>':'')+
 (rows||(w&&!Q.some(wrong)?empty('暂无待订正的选择题','错题答对后会自动移出错题本。','practice/mcq','去做选择题'):empty('没有符合条件的题目','换一个单元或题型试试。','practice/'+mode,'全部题目')));
}
function stimulus(q){
 let g=contexts.get(q.set);
 if(!g)return givenGraphic(q.id);
 return `<section class="stimulus"><div class="stimline"><b>${g.name}</b><div aria-label="同组选择题">${g.items.map(it=>`<a href="#${it.id}" class="${q===it?'on':''}" ${q===it?'aria-current="page"':''} aria-label="选择题 ${it.id.slice(1)}">${it.id.slice(1)}</a>`).join('')}</div></div><p lang="en">${g.stem}</p>${givenGraphic(g.slug)}</section>`;
}
function solution(q){
 return `<p>${q.explain}</p>${q.pitfall?`<p class="pitfall"><strong>易错点</strong>${q.pitfall}</p>`:''}`;
}

function frq(q){
 let parts=k=>`<div class="parts">${[...'abc'].map(s=>`<p><b>(${s})</b><span>${q[k+s]}</span></p>`).join('')}</div>`;
 return givenGraphic(q.id)+parts('')+`<div class="tip">${groups[q.type][2]} 建议先在纸上作答，再展开解析。</div><details class="answer" ${answered(q)?'open':''}><summary>参考答案与自查</summary>${parts('s')}${workedGraphic(q.id)}<div class="tip"><b>英文论证示例</b><p>${q.quote}</p></div><h3>${ic('ClipboardCheck')}答题自查</h3>${q.rubric.split('/').map((s,i)=>`<label class="check"><input type="checkbox" data-check="${q.id+i}" ${state.checks[q.id+i]?'checked':''}>${s}</label>`).join('')}<button class="btn ${answered(q)?'good':'quiet'}" data-fr="${q.id}">${ic('CircleCheck')}${answered(q)?'已完成自查':'标记为已自查'}</button></details>`
}
function question(q){
 const f=q.id[0]==='f',back=origin||'practice/'+(f?'frq':'mcq'),w=back.startsWith('practice/wrong');
 let pool=filtered(back);
 if(!pool.includes(q)){
  if(w)pool=[q,...pool];
  else if(q.set&&pool.some(it=>it.set===q.set))pool=contexts.get(q.set).items;
  else pool=sortedByUnit(f?F:Q);
 }
 let prev=pool[pool.indexOf(q)-1];
 let next=pool[pool.indexOf(q)+1]||(w&&pool.find(t=>t!==q)),ans=retry===q.id?null:state.answers[q.id],hit=ans===q.key;
 let mc=f?'':`${q.set?'':givenGraphic(q.id)}${graph(q.id)}<details class="hint"><summary>中文提示</summary><p>${q.hint}</p></details>
 <div class="choices">${[...'ABCD'].map(k=>`<button class="choice ${ans?k===q.key?'good':k===ans?'bad':'':''}" data-pick="${k}" ${ans?'disabled':''}><strong>${k}</strong><span>${q[k]}</span>${ans&&k===q.key?ic('CircleCheck'):ans&&k===ans?ic('CircleX'):''}</button>`).join('')}</div>
 ${ans?`<div class="note feedback ${hit?'good':'bad'}"><h3>${ic(hit?'CircleCheck':'CircleX')}${hit?'回答正确':'正确答案为 '+q.key+'，已加入错题本'}</h3>${solution(q)}${study.links(study.topicIndex(q),q.id)}</div>`:`<details class="answer peek"><summary>查看解析（不计入作答）</summary><section><h3>正确答案 · ${q.key}</h3>${solution(q)}</section></details>`}`;
 return crumb([[back,'题型训练'],['',kind[q.id[0]]+' '+q.id.slice(1)]])+`<div class="read"><div><article class="paper lesson quiz">
 ${topLine(q,(f?'FRQ':'MCQ')+' '+q.id.slice(1).padStart(2,'0')+' · 考点 '+q.ref)}<h1>${q.name||topic(q).name}</h1><small>${f?(isEnglish?'':groups[q.type][0]+' · ')+groups[q.type][1]:q.type+' · 单项选择'}</small>${q.set?stimulus(q):''}<p class="ask" lang="en">${q.ask}</p>
 ${f?frq(q):mc}
 <div class="actions end">${ans?`<button class="btn quiet" data-do="retry">${ic('RotateCcw')}重新作答</button>`:''}${btn(back,'题目列表','','quiet')}${prev?btn(prev.id,'上一题','','quiet'):''}${next?btn(next.id,'下一题'):''}</div><div class="credit">${stamp}</div></article>
 ${related([topic(q),rel(M,q)[0]],'复习相关知识')}</div>${questionNav(q,pool,w?'错题本':back.startsWith('practice/new')?'本次新增':kind[q.id[0]])}</div>`
}

function guide(){
 const sources=[[official,'课程框架与单元权重'],[official+'/exam','2027 考试形式与时间'],[pdf+'course-and-exam-description.pdf','课程与考试说明（CED）'],[pdf+'course-and-exam-description-clarifications.pdf','2026 年秋季更新说明'],[pdf+'equations-sheet.pdf','考试公式表'],[official+'/exam/past-exam-questions','历年 FRQ 与评分标准']];
 return heading('2027 考试指南','AP Physics 1 · Algebra-Based　｜　2027 年 5 月 5 日（周三），具体开考时间以考点通知为准。',print)+
 `<section class="pair">${[['选择题 MCQ',42,85,'在 Bluebook 内阅读并作答，包含独立题和共用材料的题组。'],['自由回答题 FRQ',4,95,'在 Bluebook 内读题，在纸质答题册上手写作答。四类题型各一道。']].map(([k,n,m,p])=>`<article class="paper exam"><h2>${k}</h2><div><b>${n} 题</b><b>${m} 分钟</b><b>占 50%</b></div><p>${p}</p></article>`).join('')}</section>
 <div class="tip">2027 年 5 月起采用以上题量与时间，共 180 分钟。可使用符合要求的计算器。考试公式表可在 Bluebook 内查看，考场也提供纸质版。</div>
 <h2 class="group">四类自由回答题</h2><div class="pair">${Object.entries(groups).map(([k,[n,en,p]])=>`<a class="exam paper" href="#practice/frq/all/${k}"><h3>${n} · ${k}</h3><small>${en}</small><p>${p}</p><b>练习此题型</b></a>`).join('')}</div>
 <h2 class="group">单元与选择题权重</h2><div class="paper">${U.map(u=>`<a class="weightRow c${u.n}" href="#${u.id}">${tag(u)}<span>${u.name}</span><i style="--w:${parseInt(u.weight.split('–')[1])*100/23}%"></i><strong>${u.weight}</strong></a>`).join('')}</div>
 <h2 class="group">科学实践与作答方法</h2><div class="three">${[['构建表征 · SP 1','FRQ 占比 20%–35%。标明物理量与单位，核对刻度、截距、斜率和端点。在受力图里注明每个外力的来源。'],['数学运算 · SP 2','FRQ 占比 30%–40%。推导先用符号列式，消去题目未给的量，检查量纲、极限和正负号。比较题先写两式的比值。'],['科学提问与论证 · SP 3','FRQ 占比 35%–45%。写清仪器、改变与控制的量、数据采集和减小误差的做法。论证中说明证据如何支持结论。']].map(([n,s])=>`<article class="exam paper"><h3>${n}</h3><p>${s}</p></article>`).join('')}</div>
 <h2 class="group" id="sources">College Board 官方资料</h2><section class="pair">${sources.map(([url,txt])=>`<a href="${url}" target="_blank" rel="noopener" class="resource paper">${ic('FileText')}${txt}${ic('SquareArrowOutUpRight',16)}</a>`).join('')}</section>
 <p class="disclaimer">核对日期为 2026 年 12 月 14 日。本站为教师编写的复习资料，站内例题与自查要点均为原创。使用往年试卷时，请对照现行考纲筛选题目。官方要求以 College Board 最新说明为准。</p>
 ${download?`<div class="tip"><b>${download}</b>　解压后用浏览器打开 HTML 文件即可复习。离线版不自动更新，请在题库更新后重新下载。下载包不含个人进度，官方资料链接需要联网。</div>`:''}`
}
function render(stay=false){
 if(dlg.open)dlg.close();stopLab();
 route=location.hash.slice(1).split('/');page=route[0]||'home';
 let x=id(page),k=x?.id[0];
 if(!stay){
  if(k!=='q'&&k!=='f')origin=page==='practice'?route.join('/'):'';
  retry=k==='q'&&origin.startsWith('practice/wrong')&&wrong(x)?page:'';
 }
 let fn={mock:()=>'<section class="paper mockPlaceholder"><h1>incoming</h1></section>',dashboard:study.dashboard,drill:study.drill,levels:()=>pathDirectory(T,route),home,guide,concepts:list,formulas:list,models:list,practice,saved}[page];
 if(x)fn=()=>({t:lesson,u:unitPage,m:lesson,q:question,f:question}[k])(x);
 frame();root.innerHTML=(typeof fn==='function'?fn:home)();
 document.title=(x?name(x):nav[page]||({drill:study.title,levels:trLevel('Practice by level','分层练习'),guide:'考试指南',saved:'我的收藏'})[page]||'复习指南')+' · AP Physics 1 | Henry Huang';
 if($('#lab'))createLab(unit(x).n);
 if(!stay){root.focus({preventScroll:true});if(page==='guide'&&route[1]==='sources')$('#sources').scrollIntoView();else window.scrollTo(0,0)}
}
const aliases={'1.3':'图像 v-t x-t a-t','1.5':'抛物线 平抛 斜抛 projectile','2.2':'fbd 受力分析','2.5':'牛二 F=ma','2.6':'万有引力','2.7':'动摩擦','2.8':'胡克定律','2.9':'向心力 centripetal','3.4':'能量守恒 机械能','3.3':'重力势能 弹性势能','4.2':'冲量定理 动量定理 f-t','5.3':'扭矩','5.4':'moment of inertia','6.6':'天体 轨道 orbital','7.2':'单摆 pendulum','8.3':'阿基米德 Archimedes','8.4':'伯努利方程 流量 连续性方程'};
const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s–-]/g,'');
const idx=DB.map(x=>({x,key:norm(name(x)+' '+(x.en||'')+' '+(x.ref||'')+' unit '+unit(x).n),body:norm([kind[x.id[0]],x.idea,x.use,x.ask,x.note,x.math,x.id,x.type,contexts.get(x.set)?.stem,contexts.get(x.set)?.name,x.id[0]==='f'?[x.a,x.b,x.c].join(' '):'',aliases[x.ref],groups[x.type]?.join(' ')].filter(Boolean).join(' '))}));
function search(term){
 let s=norm(term),hits=idx.filter(i=>i.key.includes(s)||i.body.includes(s)).sort((a,b)=>Number(b.key.includes(s))-Number(a.key.includes(s)));
 $('#results').innerHTML=s?`<small>${hits.length?'找到 '+hits.length+' 项':'没有找到相关内容，试试“单摆”或“能量”。'}</small>${hits.map(({x})=>`<a href="#${x.id}" class="result">${tag(unit(x))}<strong>${name(x)}</strong><small>${kind[x.id[0]]} ${x.ref||''}</small></a>`).join('')}`:`<small>常用搜索</small><div class="actions">${['抛体运动','受力图','机械能','冲量','转动惯量','简谐运动','浮力','实验设计'].map(t=>`<button class="btn quiet" data-term="${t}">${t}</button>`).join('')}</div>`
}
function openSearch(){
 dlg.innerHTML=`<div class="searchline">${ic('Search',21)}<input type="search" aria-label="搜索关键词" id="term" placeholder="搜索知识点、模型、题型或考点编号" autocomplete="off"><button data-do="close" aria-label="关闭搜索">${ic('X',20)}</button></div><div id="results"></div>`;dlg.showModal();$('#term').focus();search('')
}
document.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 let b=e.target.closest('a,button');if(!b)return;
 if(b.tagName==='A'){if(dlg.open)dlg.close();if(b.hash&&b.hash===location.hash){e.preventDefault();render()}return}
 let d=b.dataset;
 if(d.do==='menu'){let open=$('nav').classList.toggle('open');b.setAttribute('aria-expanded',open);b.innerHTML=ic(open?'X':'Menu',23)}
 if(d.do==='search')openSearch();
 if(d.do==='print')window.print();
 if(d.do==='close')dlg.close();
 if(d.do==='language')switchLanguage();
 if(d.do==='retry'){retry=page;render(true);$('.ask').scrollIntoView({block:'center'})}
 if(d.term){$('#term').value=d.term;search(d.term);$('#term').focus()}
 if(d.view){state.view=d.view;save();$('.units').className='units '+d.view;$$('[data-view]').forEach(a=>a.setAttribute('aria-pressed',a===b))}
 if(d.save){
  let yes=toggle('saved',d.save);if(page==='saved')render(true);else b.outerHTML=mark(id(d.save),b.classList.contains('btn'));flash(yes?'已添加到我的收藏':'已取消收藏')
 }
 if(d.done){let yes=toggle('done',d.done);render(true);flash(yes?'已掌握该考点':'已恢复为待复习')}
 if(d.fr){let yes=toggle('fr',d.fr);if(yes)study.record(study.topicIndex(id(d.fr)),d.fr,5,null);b.className='btn '+(yes?'good':'quiet');b.innerHTML=ic('CircleCheck')+(yes?'已完成自查':'标记为已自查');flash(yes?'自查已保存':'已取消自查')}
 if(d.pick){let q=id(page);study.record(study.topicIndex(q),page,0,d.pick===q.key,d.pick);state.answers[page]=d.pick;retry='';save();render(true);let n=$('.feedback');if(n&&n.getBoundingClientRect().bottom>innerHeight)n.scrollIntoView({block:'center'})}
});
document.addEventListener('change',e=>{
 let t=e.target;if(t.id==='unit'||t.id==='type')location.hash='practice/'+(route[1]||'mcq')+'/'+$('#unit').value+'/'+$('#type').value;
 if(t.dataset.check){state.checks[t.dataset.check]=t.checked;save()}
});
document.addEventListener('input',e=>{if(e.target.id==='term')search(e.target.value)});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)openSearch();else $('#term').focus()}
 if(dlg.open&&e.key==='Enter'&&e.target.id==='term'&&$('.result')){e.preventDefault();$('.result').click()}
 if(e.key==='Escape'&&$('nav.open'))$('.burger').click()
});
let notOpen=[];
window.addEventListener('beforeprint',()=>{notOpen=$$('details:not([open])');notOpen.forEach(t=>t.open=true)});
window.addEventListener('afterprint',()=>notOpen.forEach(t=>t.open=false));
window.addEventListener('hashchange',()=>render());
/*STUDY*/
render();


