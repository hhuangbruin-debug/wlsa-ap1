'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=$('main'),dlg=$('dialog');
const searchLabel=dlg.getAttribute?.('aria-label')||'Site search';
const {topics:T,models:M}=BANK;
const release=typeof embedded==='undefined'?document.documentElement?.dataset?.release:'';
const labels=['运动学','力与平动动力学','功、能量与功率','线动量','力矩与转动动力学','转动系统的能量与动量','振动','流体'];
const titles=['Kinematics','Force and Translational Dynamics','Work, Energy, and Power','Linear Momentum','Torque and Rotational Dynamics','Energy and Momentum of Rotating Systems','Oscillations','Fluids'];
const U=labels.map((name,i)=>({name,en:isEnglish?'':titles[i],id:'u'+(i+1),n:i+1,weight:i===1||i===2?'18%–23%':i===5||i===6?'5%–8%':'10%–15%',topics:T.filter(t=>+t.ref[0]===i+1)}));
const groups={MR:['数学推导','Mathematical Routines','从物理定律出发，列出约束，消去中间量，最后检查单位和极限。'],TBR:['表征转换','Translation Between Representations','用斜率、面积、方向或端点，把图像、语言和方程联系起来。'],ED:['实验设计与分析','Experimental Design and Analysis','说明改变什么、怎样测、怎样减小不确定度。解释拟合线斜率或截距的含义。'],QQT:['定性与定量分析','Qualitative/Quantitative Translation','先用物理语言预测，再用代数推导。说明结果中的哪一项支持或修正了预测。']};
const nav={home:'复习总览',concepts:'核心概念',revision:'教材原文笔记',models:'重点模型',practice:'专项练习',mock:'Mock Exam',formulas:'公式速查'},kind={t:'考点',m:'模型',u:'单元'};
const DB=[...U,...T,...M],id=k=>DB.find(t=>t.id===k),unit=x=>U[+(x.n||x.ref[0])-1],topic=x=>T.find(t=>t.ref===x.ref),name=x=>x.name||topic(x).name+' · '+x.type;
const wm='Henry Huang · WLSA Shanghai Academy',students=`<span class="studentByline" lang="en">Student Collaborators: <span>Victor Dong</span>, <span>Kenneth Yao</span>, <span>Silas Hao</span></span>`,stamp=`<span class="wm">${wm}${students}</span>`,official='https://apcentral.collegeboard.org/courses/ap-physics-1',pdf='https://apcentral.collegeboard.org/media/pdf/ap-physics-1-';
const img=s=>typeof embedded==='undefined'?'art/'+s:embedded['art/'+s];
const offlineLink=label=>typeof embedded==='undefined'?`<a href="offline-parts.json?v=${release||'2'}" data-do="download">${label}</a>`:'';
const download=offlineLink('下载离线版');
let downloading=false;
async function downloadOffline(link){
 if(downloading)return;
 downloading=true;
 const label=link.textContent;
 link.setAttribute('aria-busy','true');
 try{
  const response=await fetch(link.href);
  if(!response.ok)throw Error('manifest');
  const manifest=await response.json();
  if(manifest.release!==release||!Array.isArray(manifest.parts)||!manifest.parts.length)throw Error('release');
  let complete=0;
  const pieces=await Promise.all(manifest.parts.map(async part=>{
   if(!/^offline-part-\d{2}\.bin$/.test(part))throw Error('part');
   const file=await fetch(part+'?v='+release);
   if(!file.ok)throw Error('file');
   const bytes=await file.arrayBuffer();
   link.textContent=label+' '+(++complete)+'/'+manifest.parts.length;
   return bytes
  }));
  const zip=new Blob(pieces,{type:'application/zip'});
  if(zip.size!==manifest.bytes)throw Error('size');
  const url=URL.createObjectURL(zip),a=document.createElement('a');
  a.href=url;a.download='AP_Physics_1_2027.zip';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 }catch{flash('离线版下载失败，请重试。')}
 finally{link.textContent=label;link.removeAttribute('aria-busy');downloading=false}
}
const ic=(s,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[s]}</svg>`;
const btn=(h,label,icon='',c='blue')=>`<a class="btn ${c}" href="#${h}">${icon?ic(icon):''}${label}</a>`;
const print=`<button class="btn quiet print" data-do="print">${ic('Printer')}打印</button>`;
const state={done:[],saved:[],last:'',view:'grid'},key='hh-physics-27-v2';
let temporary=false;try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{temporary=true}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary=true}}
function toggle(k,x){let set=new Set(state[k]);set.has(x)?set.delete(x):set.add(x);state[k]=[...set];save();return set.has(x)}
const done=x=>state.done.includes(x.id),count=u=>u.topics.filter(done).length;
let page,route,toastClock;
function flash(msg){let e=$('#toast');e.textContent=msg;e.hidden=false;e.className='show';clearTimeout(toastClock);toastClock=setTimeout(()=>e.className='',1600)}
function mark(x,full=false){let y=state.saved.includes(x.id);return `<button class="mark ${full?'btn quiet':''} ${y?'filled':''}" data-save="${x.id}" aria-pressed="${y}" aria-label="${y?'取消收藏':'收藏'}${name(x)}">${ic('Bookmark',19)}${full?(y?'已收藏':'收藏'):''}</button>`}
const tag=u=>`<span class="tag c${u.n}">UNIT ${u.n}</span>`;
function frame(){
 const active=({t:'concepts',u:'concepts',m:'models'})[id(page)?.id[0]]||page;
 $('header').innerHTML=campus.navigation(active);
 if(courses.separate()){
  $('footer').innerHTML=courses.footer();
  return;
 }
 $('footer').innerHTML=`<div><b>${wm} · V3.0</b>${students}<p>${temporary?'浏览器存储不可用，进度仅在本次访问中保留。':'复习进度、收藏和答题记录仅保存在当前浏览器。'}</p></div><div class="links"><a href="#guide">考试指南</a><a href="#guide/sources">考纲来源</a><a href="#practice/wrong">错题本</a><a href="#ai">学习助手</a>${download}</div>`
}
function home(){
 let t=T.find(t=>!done(t));if(id(state.last)&&!done(id(state.last)))t=id(state.last);
 return `<section class="hero"><div class="sky" aria-hidden="true">
 <svg viewBox="0 0 1320 350" preserveAspectRatio="none" fill="none"><defs><linearGradient id="orbit"><stop stop-color="#5894ff" stop-opacity="0"/><stop offset=".24" stop-color="#71aeff" stop-opacity=".64"/><stop offset=".76" stop-color="#eaf9ff" stop-opacity=".94"/><stop offset="1" stop-color="#bceaff" stop-opacity=".15"/></linearGradient><filter id="glow" x="-600%" y="-600%" width="1200%" height="1200%"><feGaussianBlur stdDeviation="5"/></filter></defs><g stroke="url(#orbit)"><path d="M470 355Q852 -56 1375 105" stroke-width="1.1" opacity=".8" stroke-dasharray="5.2 5.6"/><path d="M435 315Q985 404 1247 -62" opacity=".68"/><path d="M396 349Q823 -111 1341 47" opacity=".24"/></g><g fill="#84deff"><circle cx="704" cy="158.3" r="9" filter="url(#glow)"/><circle cx="704" cy="158.3" r="3.4" fill="white"/><circle cx="1169" cy="58" r="8" filter="url(#glow)"/><circle cx="1169" cy="58" r="2.7" fill="white"/></g></svg>
 <img src="${img('sat.webp')}" decoding="async" alt=""></div><div class="copy"><div class="edition">${ic('GraduationCap',17)}2027 考纲版 · V3.0</div>
 <h1>AP Physics 1 <span>复习指南</span></h1><div class="meta"><span>8 个单元</span><i></i><span>43 个核心考点</span><i></i><span>${M.length} 个重点模型</span><i></i><span>${PRACTICE.length} 道专项练习题</span></div>
 <div class="actions">${btn('practice',nav.practice,'NotebookPen')}${btn(t?t.id:'concepts',!t?'回顾考点':state.last?'继续复习':'开始复习','BookOpen','ghost')}${btn('guide','考试指南','CalendarDays','ghost')}</div></div>${stamp}</section>
 ${reviewHandbook()}${classicMenu()}
 <a class="pathEntry studyEntry" href="#dashboard">${ic("ChartPie")} ${study.title} <span>练习达标 ${practiceUI.masteredCount()} / ${practiceUI.capacity()} →</span></a><div class="titlebar"><h2>单元复习</h2><div class="prog"><span>复习进度</span><progress value="${state.done.length}" max="43" aria-label="已掌握的考点数"></progress><span><b>${state.done.length}</b> / 43</span></div><div class="views">${['grid','list'].map((k,j)=>`<button data-view="${k}" aria-label="${j?'列表':'网格'}视图" aria-pressed="${state.view===k}">${ic(j?'List':'LayoutGrid')}</button>`).join('')}</div></div>
 <section class="units ${state.view}">${U.map(u=>`<a href="#${u.id}" class="unit c${u.n}"><div class="cardtop">${tag(u)}<span class="weight" title="选择题权重">${ic('ChartPie',15)}${u.weight}</span></div>
 <div class="title"><h3>${u.name}</h3><p>${u.en}</p></div><div class="info">${ic(count(u)===u.topics.length?'CircleCheck':'Layers',16)}${count(u)?count(u)+' / '+u.topics.length+' 已掌握':u.topics.length+' 个考点'}</div>
 <div class="art"><img loading="lazy" decoding="async" src="${img(u.n+'.webp')}" alt=""></div></a>`).join('')}</section><div class="below"><span>${ic('ChartPie',16)} 单元占比为选择题（MCQ）考查权重。</span><a href="#guide/sources">查看官方考纲</a></div>`
}
const heading=(h,p,act='')=>`<div class="heading"><div><h1>${h}</h1><p>${p}</p></div><div>${act}${stamp}</div></div>`;
const crumb=arr=>`<div class="crumb"><a href="#home">复习总览</a>${arr.map(([url,label])=>ic('ChevronRight',14)+(url?`<a href="#${url}">${label}</a>`:label)).join('')}${stamp}</div>`;
const eq=t=>`<div class="equations">${t.math.split(';</math>').join('').split(/;(?=<(?:math|span)\b)/).map(m=>'<span>'+m+'</span>').join('')}</div>`;
const per=(arr,x)=>arr.filter(t=>unit(t)===unit(x)),rel=(arr,x)=>per(arr,x).sort((a,b)=>Number(b.ref===x.ref)-Number(a.ref===x.ref));
const modelDemo=x=>['m1','m4','m7','m10','m13','m16','m19','m22','m25'].includes(x.id);
function tabs(items,active,fn){return `<div class="tabs">${Object.entries(items).map(([k,t])=>`<a class="${k==active?'on':''}" href="#${fn(k)}">${t}</a>`).join('')}</div>`}
function row(t){
 return `<div class="row paper"><a href="#${t.id}">${t.id[0]==='t'?'<b>'+t.ref+'</b>':tag(unit(t))}<div><strong>${name(t)}</strong><small>${t.en||kind[t.id[0]]+' · '+t.ref}</small></div>${done(t)?ic('CircleCheck'):''}</a>${mark(t)}</div>`
}
function formula(t){return `<article class="formula"><div class="line"><a href="#${t.id}"><b>${t.ref}</b>　${t.name}</a>${mark(t)}</div>${eq(t)}<p>${t.idea}</p><details><summary>用法与易错点</summary><p>${t.use}</p><p>${t.note}</p></details></article>`}
function list(){
 if(page!=='formulas')return lessons.index();
 const sel=route[1]||'all';
 const act=`<div class="actions">${print}<a class="btn blue" href="${pdf}equations-sheet.pdf" target="_blank" rel="noopener">${ic('FileText')}官方公式表</a></div>`;
 return heading(nav[page],'按单元速查物理关系和使用条件。点击标题回到对应考点。',act)+reviewHandbook()
  +tabs(Object.fromEntries([['all','全部单元'],...U.map(u=>[u.id,'Unit '+u.n])]),sel,k=>page+'/'+k)
  +U.filter(u=>sel==='all'||sel===u.id).map(u=>`<div class="line group"><a href="#${u.id}">${tag(u)}<h2>${u.name}</h2></a><small>MCQ ${u.weight}</small></div><div class="paper">${u.topics.map(formula).join('')}</div>`).join('')
}
function unitPage(u){
 let first=u.topics.find(t=>!done(t))||u.topics[0];
 return crumb([['concepts','核心概念'],['',u.name]])+`<section class="banner paper c${u.n}"><div>${tag(u)}<h1>${u.name}</h1><p>${u.en}</p><b>MCQ 占比 ${u.weight}　 ·　${count(u)} / ${u.topics.length} 个考点已掌握</b></div><img src="${img(u.n+'.webp')}" alt=""></section>
 <div class="group line"><h2>核心概念</h2><div class="actions">${mark(u,true)}${btn(first.id,count(u)?'继续复习':'开始复习','BookOpen')}</div></div><div class="book-list">${u.topics.map(lessons.row).join('')}</div>
 <div class="group"><h2>重点模型</h2></div><div class="book-list">${lessons.models(u).map(lessons.row).join('')}</div>
 <div class="group line"><h2>单元练习</h2>${btn('formulas/'+u.id,'本单元公式','Sigma','quiet')}</div>${practiceUI.unitLinks(u)}`
}
function empty(msg,sub,url,label){return `<section class="paper empty">${ic('BookMarked',35)}<h2>${msg}</h2><p>${sub}</p>${btn(url,label,'BookOpen')}</section>`}
function saved(){
 const a=state.saved.map(id).filter(Boolean).reverse();
 return heading('我的收藏','将需要回顾的单元、考点、模型和题目收在一起。',btn('practice/wrong','错题本','History','quiet'))+practiceUI.saved()+(a.length?'<div class="pair">'+a.map(row).join('')+'</div>':practiceUI.savedCount()?'':empty('还没有收藏','点击考点、模型或题目旁的书签即可收藏。','concepts','浏览考点'))
}
function guide(){
 const sources=[[official,'课程框架与单元权重'],[official+'/exam','2027 考试形式与时间'],[pdf+'course-and-exam-description.pdf','课程与考试说明（CED）'],[pdf+'course-and-exam-description-clarifications.pdf','2026 年秋季更新说明'],[pdf+'equations-sheet.pdf','考试公式表'],[official+'/exam/past-exam-questions','历年 FRQ 与评分标准']];
 return heading('2027 考试指南','AP Physics 1 · Algebra-Based　｜　2027 年 5 月 5 日（周三），具体开考时间以考点通知为准。',print)+
 `<section class="pair">${[['选择题 MCQ',42,85,'在 Bluebook 内阅读并作答，包含独立题和共用材料的题组。'],['自由回答题 FRQ',4,95,'在 Bluebook 内读题，在纸质答题册上手写作答。四类题型各一道。']].map(([k,n,m,p])=>`<article class="paper exam"><h2>${k}</h2><div><b>${n} 题</b><b>${m} 分钟</b><b>占 50%</b></div><p>${p}</p></article>`).join('')}</section>
 <div class="tip">2027 年 5 月起采用以上题量与时间，共 180 分钟。可使用符合要求的计算器。考试公式表可在 Bluebook 内查看，考场也提供纸质版。</div>
 <h2 class="group">四类自由回答题</h2><div class="pair">${Object.entries(groups).map(([k,[n,en,p]])=>`<a class="exam paper" href="#practice/frq/${k}"><h3>${n} · ${k}</h3><small>${en}</small><p>${p}</p><b>练习此题型</b></a>`).join('')}</div>
 <h2 class="group">单元与选择题权重</h2><div class="paper">${U.map(u=>`<a class="weightRow c${u.n}" href="#${u.id}">${tag(u)}<span>${u.name}</span><i style="--w:${parseInt(u.weight.split('–')[1])*100/23}%"></i><strong>${u.weight}</strong></a>`).join('')}</div>
 <h2 class="group">科学实践与作答方法</h2><div class="three">${[['构建表征 · SP 1','FRQ 占比 20%–35%。标明物理量与单位，核对刻度、截距、斜率和端点。在受力图里注明每个外力的来源。'],['数学运算 · SP 2','FRQ 占比 30%–40%。推导先用符号列式，消去题目未给的量，检查量纲、极限和正负号。比较题先写两式的比值。'],['科学提问与论证 · SP 3','FRQ 占比 35%–45%。写清仪器、改变与控制的量、数据采集和减小误差的做法。论证中说明证据如何支持结论。']].map(([n,s])=>`<article class="exam paper"><h3>${n}</h3><p>${s}</p></article>`).join('')}</div>
 <h2 class="group" id="sources">College Board 官方资料</h2><section class="pair">${sources.map(([url,txt])=>`<a href="${url}" target="_blank" rel="noopener" class="resource paper">${ic('FileText')}${txt}${ic('SquareArrowOutUpRight',16)}</a>`).join('')}</section>
 <p class="disclaimer">${practiceUI.sourceNote()}</p>
 ${download?`<div class="tip"><b>${download}</b>　解压后用浏览器打开 HTML 文件即可复习。离线版不自动更新，请在题库更新后重新下载。下载包不含个人进度，官方资料链接需要联网。</div>`:''}`
}
function render(stay=false){
 demo?.leave();
 const previous=page;
 const position=pageHistory?.restoring;
 // Cancel a transition still moving the old screen before measuring its replacement.
 root.getAnimations?.().forEach(animation=>animation.cancel());
 if(dlg.open)dlg.close();stopLab();
 route=location.hash.slice(1).split('/');page=route[0]||'home';
 if(!demo&&['learn','teach','reflect'].includes(page))page='home';
 if(page==='classic'||page==='levels'||page==='drill'||/^[qf]\d+$/.test(page)){
  location.replace((typeof embedded==='undefined'?'classic/':'classic/AP_Physics_1_Henry_Huang.html')+'?lang='+(isEnglish?'en':'zh')+(page==='classic'?'#practice':location.hash));return;


 }
 if(page!=='practice')practiceUI.leave();
 let x=id(page),k=x?.id[0];
 let fn={ap2:courses.view,mechanics:courses.view,em:courses.view,g10:g10?.view,learn:demo?.view,teach:demo?.view,reflect:demo?.view,mock:mockExam?.view??campus.mockClosed,dashboard:study.dashboard,home:campus.home,guide,concepts:list,revision:revisionUI.view,formulas:list,models:list,practice:practiceUI.view,saved,ai:aiStudy.view}[page];
 if(x)fn=()=>({t:lessons.page,u:unitPage,m:lessons.page}[k])(x);
 examTools.unmount();
 finalExam?.unmount();
 mockExam?.unmount();
 frame();
 if(demo)$("footer").innerHTML+=demo.links;
 root.innerHTML=campus.shortcuts()+(typeof fn==='function'?fn:home)();
 if(page==='mock')mockExam?.mount();
 if(page==='practice')practiceUI.mountReview();
 campus.mount(stay||page==='revision'||!!position||(page==='mock'&&route[1]==='final'));
 finalExam?.mount();
 aiStudy.sync();
 const reader=practiceUI.inReader()||mockExam?.testing()||!!$('.fe-reader');
 document.documentElement.lang=reader||courses.english()?'en':'zh-CN';
 dlg.setAttribute('aria-label',reader?'Practice tools':courses.separate()?courses.searchLabel():searchLabel);
 document.title=courses.separate()?courses.title()+' | Henry Huang':(page==='mock'?'Mock Exam':reader?'Practice':x?name(x):nav[page]||({guide:'考试指南',saved:'我的收藏'})[page]||'复习指南')+' · AP Physics 1 | Henry Huang';
 if($('#lab'))createLab(unit(x).n,x.id);
 // Wait for the textbook script before consuming a deep link or a saved position.
 if(page==='revision'&&!revisionUI.mount(position))return;
 if(pageHistory)pageHistory.restoring=null;
 if(!stay&&page!=='revision'){
  const reviewed=page==='g10'&&root.querySelector?.('.prep-review[data-reviewed]');
  root.focus({preventScroll:true});
  if(position){
   const search=$('#bookSearch');
   if(search&&position.filter){
    search.value=position.filter;
    search.dispatchEvent(new Event('input',{bubbles:true}))
   }
   window.scrollTo(0,position.y)
  }else if(reviewed){
   reviewed.querySelector('summary').focus({preventScroll:true});
   reviewed.scrollIntoView({block:'nearest'});
  }else if(page==='guide'&&route[1]==='sources')$('#sources').scrollIntoView();
  else if(previous===page&&['concepts','models','formulas'].includes(page)){
   const list=$('#bookResults')||$('.group');
   if(list&&list.getBoundingClientRect().top<parseFloat(getComputedStyle(list).scrollMarginTop))
    list.scrollIntoView({block:'start',behavior:'instant'})
  }else window.scrollTo(0,0)
 }
}
const aliases={'1.3':'图像 v-t x-t a-t','1.5':'抛物线 平抛 斜抛 projectile','2.2':'fbd 受力分析','2.5':'牛二 F=ma','2.6':'万有引力','2.7':'动摩擦','2.8':'胡克定律','2.9':'向心力 centripetal','3.4':'能量守恒 机械能','3.3':'重力势能 弹性势能','4.2':'冲量定理 动量定理 f-t','5.3':'扭矩','5.4':'moment of inertia','6.6':'天体 轨道 orbital','7.2':'单摆 pendulum','8.3':'阿基米德 Archimedes','8.4':'伯努利方程 流量 连续性方程'};
const norm=s=>String(s).toLowerCase().replace(/<[^>]+>/g,'').replace(/[\s–-]/g,'');
/*STUDY*/
const idx=DB.map(x=>({x,key:norm(name(x)+' '+(x.en||'')+' '+(x.ref||'')+' unit '+unit(x).n),body:norm([kind[x.id[0]],x.idea,x.use,x.ask,x.note,x.math,x.id,LESSONS[x.id]?.hook,lessons.keywords(x),TOPIC_NAMES[x.ref],aliases[x.ref],searchTerms(x.ref)].filter(Boolean).join(' '))}));
function search(term){
 if(courses.separate())return courses.search(term);
 let s=norm(term),hits=idx.filter(i=>i.key.includes(s)||i.body.includes(s)).sort((a,b)=>Number(b.key.includes(s))-Number(a.key.includes(s)));
 $('#results').innerHTML=s?`<small>${hits.length?'找到 '+hits.length+' 项':'没有找到相关内容，试试“单摆”或“能量”。'}</small>${hits.map(({x})=>`<a href="#${x.id}" class="result">${tag(unit(x))}<strong>${name(x)}</strong><small>${kind[x.id[0]]} ${x.ref||''}</small></a>`).join('')}`:`<small>常用搜索</small><div class="actions">${['抛体运动','受力图','机械能','冲量','转动惯量','简谐运动','浮力','牛顿第二定律'].map(t=>`<button class="btn quiet" data-term="${t}">${t}</button>`).join('')}</div>`
}
function openSearch(){
 dlg.innerHTML=`<div class="searchline">${ic('Search',21)}<input type="search" aria-label="搜索关键词" id="term" placeholder="搜索知识点、模型或考点编号" autocomplete="off"><button data-do="close" aria-label="关闭搜索">${ic('X',20)}</button></div><div id="results"></div>`;
 if(courses.separate())courses.setupSearch();
 dlg.showModal();$('#term').focus();search('')
}
document.addEventListener('click',e=>{
 if(e.target===dlg){dlg.close();return}
 let b=e.target.closest('a,button');if(!b)return;
 if(b.dataset.do==='download'){e.preventDefault();downloadOffline(b);return}
 if(b.tagName==='A'){
  if(dlg.open)dlg.close();
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||b.target||!b.getAttribute('href')?.startsWith('#'))return;
  if(page==='revision'&&b.matches('.rev-contents [aria-current],.course-nav [aria-current]')){
   e.preventDefault();
   if($('.course-rail.open'))campus.menu();
   return
  }
  if(b.hash&&b.hash===location.hash){
   e.preventDefault();
   if($('.course-rail.open'))campus.menu();
   if(page==='revision')revisionUI.repeat(b);
   else if(b.hasAttribute('data-chapter')&&$('#bookSearch')?.value){
    const input=$('#bookSearch');
    input.value='';
    input.dispatchEvent(new Event('input',{bubbles:true}))
   }
  }
  return
 }
 let d=b.dataset;
 if(page==='g10'&&g10?.handle(d))return;
 if(demo?.handle(d))return;
 if(d.do==='courses')return courses.open(b);
 if(d.courseAnswer!==undefined)return courses.respond(d.courseAnswer);
 if(d.do==='menu')campus.menu();
 if(d.do==='pin-guide')pinGuide.open();
 if(d.do==='search')openSearch();
 if(d.do==='print')window.print();
 if(d.do==='close')dlg.close();
 if(d.do==='language'){if(pageHistory)pageHistory.language=true;switchLanguage()}
 if(d.term){$('#term').value=d.term;search(d.term);$('#term').focus()}
 if(d.view){state.view=d.view;save();campus.layout(d.view);$$('[data-view]').forEach(a=>a.setAttribute('aria-pressed',a===b))}
 if(d.save){
  let yes=toggle('saved',d.save);if(page==='saved')render(true);else b.outerHTML=mark(id(d.save),b.classList.contains('btn'));flash(yes?'已添加到我的收藏':'已取消收藏')
 }
 if(d.done){let yes=toggle('done',d.done);b.outerHTML=lessons.mastery(id(d.done));document.querySelector('[data-done]').focus({preventScroll:true});flash(yes?'已掌握该考点':'已恢复为待复习')}
});
document.addEventListener('input',e=>{if(e.target.id==='term')search(e.target.value)});
document.addEventListener('keydown',e=>{
 if(!mockExam?.testing()&&!$('.pt-work')&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)openSearch();else $('#term')?.focus()}
 if(dlg.open&&e.key==='Enter'&&e.target.id==='term'&&$('.result')){e.preventDefault();$('.result').click()}
 if(e.key==='Escape'&&$('.course-rail.open'))campus.menu()
});
let notOpen=[];
window.addEventListener('beforeprint',()=>{notOpen=$$('details:not([open])');notOpen.forEach(t=>t.open=true)});
window.addEventListener('afterprint',()=>notOpen.forEach(t=>t.open=false));
// Browser history entries can share a hash but refer to different reading positions.
// Save on departure only. Do not put a scroll listener or a storage write on each frame.
const pageHistory=(()=>{
 if(!document.body||typeof history==='undefined'||!('scrollRestoration' in history))return null;
 history.scrollRestoration='manual';
 const positions=new Map();
 let key;
 const result={restoring:null,language:false};
 const tabKey='wlsa-ap1-reading-position';
 function enter(){
  const saved=history.state?.ap1View;
  key=saved?.key||Math.random().toString(36).slice(2);
  result.restoring=positions.get(key)||null;
  if(!saved)try{history.replaceState({...history.state,ap1View:{key}},'')}catch{}
 }
 function snapshot(){
  return {y:window.scrollY,filter:$('#bookSearch')?.value,reader:page==='revision'?revisionUI.remember():null}
 }
 enter();
 // On reload a history mutation in pagehide arrives too late for some browsers.
 // Hand off one position within this tab only, never to another student's profile.
 try{
  const last=JSON.parse(sessionStorage.getItem(tabKey));
  if(last&&last.path===location.pathname+location.hash&&
     (last.key===key||last.language&&Date.now()-last.time<30000))result.restoring=last.position;
  if(last)sessionStorage.removeItem(tabKey)
 }catch{}
 window.addEventListener('hashchange',()=>{
  positions.set(key,snapshot());
  if(positions.size>80)positions.delete(positions.keys().next().value);
  enter()
 });
 window.addEventListener('pagehide',()=>{
  if(page!=='revision'||!$('.rev-paper'))return;
  try{
   sessionStorage.setItem(tabKey,JSON.stringify({key,path:location.pathname+location.hash,
    language:result.language,time:Date.now(),position:snapshot()}))
  }catch{}
 });
 return result
})();
window.addEventListener('hashchange',()=>render());
render();
pinGuide.welcome();
