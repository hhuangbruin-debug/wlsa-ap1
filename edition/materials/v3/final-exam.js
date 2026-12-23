// The final is deliberately separate from repeatable forms, previews and their history.
const finalExam=(()=>{
 const t=trLevel, bank=window.WLSA_FINAL, key='wlsa-physics.final.units1-5.v1';
 const name='WLSA AP Physics 1 Final Exam Tailored Practice';
 const title='Specialty Limited: '+name+'';
 const offline=typeof embedded!=='undefined';
 const localOnly=typeof STUDENT_FINAL_ONLY!=='undefined'&&STUDENT_FINAL_ONLY;
 const teacherAPI=typeof TEACHER_API_URL==='string'?TEACHER_API_URL:'';
 const canShare=!!teacherAPI&&!offline&&((location.origin==='https://hhuangbruin-debug.github.io'&&location.pathname.startsWith('/wlsa-ap1/'))||location.origin==='https://wlsa-ap1.vercel.app');
 const onlineHome=localOnly?'https://wlsa-ap1.vercel.app':'https://wlsa-ap1-olive.vercel.app';
 const questions=bank?[...bank.mcq,...bank.frq]:[];
 const label=i=>i<20?'MCQ '+(i+1):'FRQ '+(i-19);
 const lettersForParts='ABCDE';
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const rawMax=q=>sum(q.parts.map(p=>p.points.length));
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const active=()=>page==='mock'&&route[1]==='final';
 const link=offline?onlineHome+'/?lang='+(isEnglish?'en':'zh')+'#mock/final':'#mock/final';
 const back=()=>`<a href="#mock" class="fe-back">← ${t('All mock exams','全部模考')}</a>`;
 const button=(act,text,primary=false)=>`<button class="course-btn${primary?'':' secondary'}" data-fe="${act}">${text}</button>`;
 let state, position=null, confirmation=false;
 const errorText=()=>t('Could not save in this browser. Check site storage and use a single tab. Your last saved answers are retained.','无法保存，请检查浏览器存储空间并只用一个标签页。上次保存的答案会保留。');
 function read(){
  const raw=localStorage.getItem(key);
  if(raw===null)return null;
  const s=JSON.parse(raw);
  if(!s?.started||!Array.isArray(s.answers)||s.answers.length!==24||!s.flags||!s.grades||!Number.isInteger(s.at)||s.at<0||s.at>24)throw Error('Invalid sitting');
  if(!s.paperVersion){
   // Keep an existing lab response paired with the data the student saw.
   s.previousLab=!!(s.submitted||complete(s,22));
   s.paperVersion=2;
   if(s.submitted&&Object.keys(s.grades).length){
    s.previousGrades=s.grades;
    s.grades={};
   }
  }
  if(s.paperVersion===2){
   s.horizontalLab=!s.previousLab&&!!(s.submitted||complete(s,22));
   s.paperVersion=3;
  }
  if(s.paperVersion===3){
   s.previousRotation=!!(s.submitted||complete(s,23));
   s.paperVersion=4;
  }
  return s;
 }
 const examTag=()=>`<div class="fe-tag"><span lang="en">Specialty Limited</span> ${t('Retakes allowed','可重新考试')}</div>`;
 // The report is local to the browser and requires a completed self-check for every FRQ.
 const reportReady=s=>!!s?.submitted&&bank.frq.every((_,j)=>graded(s,j+20));
 function reportButton(s){
  if(offline||!bank||!s?.submitted||!s.student?.nickname||!s.student?.surname)return '';
  const ready=reportReady(s);
  return `<span class="fe-report-control"><button type="button" class="course-btn fe-report-download" data-final-report="${Number(s.started)}" ${ready?'':'disabled'}>${t('Download exam report (PDF)','下载考试报告（PDF）')}</button>${ready?'':`<span class="fe-report-hint">${t('Complete all four FRQ self-checks to download.','完成全部四道简答题自评后即可下载。')}</span>`}</span>`;
 }
 function reportPdf(s){
  const canvas=document.createElement('canvas');
  canvas.width=1836;canvas.height=2376;
  const c=canvas.getContext('2d');c.scale(3,3);
  const ink='#171717',gray='#555555',ruleColor='#bdbdbd',pale='#e5e5e5';
  c.fillStyle='white';c.fillRect(0,0,612,792);
  function text(value,x,y,size=10,bold=false,color=ink,max){
   c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px "Times New Roman", "Noto Serif CJK SC", serif';
   if(max)c.fillText(String(value),x,y,max);else c.fillText(String(value),x,y);
  }
  function right(value,x,y,size=10,bold=false,color=ink){
   c.textAlign='right';text(value,x,y,size,bold,color);c.textAlign='left';
  }
  function rule(y,width=.55){c.strokeStyle=ruleColor;c.lineWidth=width;c.beginPath();c.moveTo(48,y);c.lineTo(564,y);c.stroke()}
  function bar(x,y,fraction){
   const filled=Math.max(0,Math.min(7,Math.round(fraction*7)));
   for(let i=0;i<7;i++){c.fillStyle=i<filled?ink:pale;c.fillRect(x+i*30,y,28,7)}
  }
  const score=bank.frq.map((_,j)=>points(earned(s,j+20)));
  const total=points(sum(score)),mcq=mcqFor(s), correct=correctCount(s);
  const student=[s.student.nickname,s.student.surname].map(v=>v.trim()).join(' ');
  const date=new Date(s.submitted+8*3600000).toISOString().slice(0,10);
  text('WLSA  |  AP PHYSICS 1',48,38,9,true);
  right(t('PRACTICE EXAMINATION','模拟考试'),564,38,8,true,gray);rule(48,1);
  text(t('Practice Examination Score Report','模拟考试成绩报告'),48,73,22,true);
  text(t('STUDENT','学生'),48,112,8,true,gray);text(student,48,127,11,true,ink,190);
  text(t('EXAMINATION','考试'),265,112,8,true,gray);text(t('Final Exam Tailored Practice','期末考试专项练习'),265,127,10,false,ink,170);
  text(t('SUBMITTED (UTC+8)','提交日期（UTC+8）'),450,112,8,true,gray);text(date,450,127,10);rule(140,1);
  text(t('Section Scores','考试成绩'),48,160,14,true);
  text(t('MULTIPLE CHOICE','选择题'),48,179,8,true,gray);text(correct*2+' / 40',48,200,16,true);text(t(correct+' of 20 correct','答对 '+correct+' / 20 题'),48,214,9);
  text(t('FREE RESPONSE','简答题'),227,179,8,true,gray);text(total+' / 60',227,200,16,true);text(t('Self-assessed','学生自评'),227,214,9);
  text(t('COMBINED SCORE','总分'),404,179,8,true,gray);text(points(correct*2+total)+' / 100',404,200,16,true);rule(225,1);
  text(t('Multiple Choice  |  Knowledge by Unit','选择题  |  单元知识'),48,243,13,true);
  text(t('CONTENT AREA','知识领域'),48,260,8,true,gray);text(t('Less evidence','表现较少'),350,260,8,false,gray);right(t('More evidence','表现较多'),560,260,8,false,gray);rule(266);
  const units=[[3,t('Work, Energy, and Power','功、能和功率')],[4,t('Linear Momentum','线动量')],[5,t('Torque and Rotational Dynamics','力矩和转动动力学')]];
  units.forEach(([unit,title],i)=>{const y=281+i*20,subset=mcq.map((q,j)=>({q,j})).filter(x=>x.q.unit===unit);
   text(t('Unit '+unit,'单元 '+unit),48,y,9,true,gray);text(title,94,y,10,false,ink,245);
   bar(350,y-7,subset.filter(x=>s.answers[x.j]===x.q.key).length/subset.length);rule(y+7)});
  rule(335,1);text(t('Free Response  |  Self-Grading','简答题  |  自评成绩'),48,353,13,true);
  text(t('QUESTION','题目'),48,370,8,true,gray);right(t('SCORE','得分'),564,370,8,true,gray);rule(376);
  score.forEach((value,i)=>{const y=390+i*19;text('FRQ '+(i+1),48,y,9,true,gray);text(question(s,20+i).title||bank.frq[i].title,94,y,10,false,ink,360);right(value+' / 15',564,y,10,true);rule(y+6)});
  rule(461,1);text(t('Free Response  |  Knowledge and Skills','简答题  |  知识与技能'),48,479,13,true);
  text(t('SKILL AREA','技能领域'),48,496,8,true,gray);text(t('Less evidence','表现较少'),350,496,8,false,gray);right(t('More evidence','表现较多'),560,496,8,false,gray);rule(502);
  // Group related self-scored rubric parts. Older numeric guides lack criterion-level
  // detail, so their normalized question score is used for the affected groups.
  function skill(groups){
   let earnedPoints=0,possible=0;
   for(const [j,parts] of groups){
    const i=20+j,q=question(s,i);
    if(prior(s,i)){earnedPoints+=score[j];possible+=15;continue}
    for(const part of parts){
     const max=q.parts[part]?.points.length||0;
     if(max){earnedPoints+=Math.max(0,Math.min(max,Number(s.grades[i+'-'+part])||0));possible+=max}
    }
   }
   return possible?earnedPoints/possible:0;
  }
  const qqtHoist=s.paperVersion>=6&&!s.previousRotation;
  const skills=[[t('Energy and momentum','能量与动量'),[[0,[0,1,2,3,4]]]],[t('Mathematical routines','数学运算'),[[0,[0,1,2,3,4]],[2,[1,3]],...(qqtHoist?[[3,[2,3]]]:[])]],
   [t('Graphs and representations','图像与表征'),[[1,[1,2]],[2,[2]],...(qqtHoist?[[3,[0]]]:[])]],[t('Scientific reasoning','科学推理'),[[1,[0,3]],[3,qqtHoist?[1,3]:[0,1]]]],
   [t('Experimental methods','实验方法'),[[2,[0,2]]]],[t('Data analysis','数据分析'),[[2,[1,3]]]],[t('Rotational systems','转动系统'),[[3,[0,1,2,3,4]]]]];
  skills.forEach(([name,groups],i)=>{const y=518+i*25;text(name,48,y,10,true,ink,285);bar(350,y-7,skill(groups));rule(y+8)});
  const start=Number.isFinite(s.deadline)?s.deadline-duration:s.started;
  const end=s.timedOut&&s.deadline?s.deadline:s.submitted;
  const format=ms=>Number.isFinite(ms)?new Date(ms+8*3600000).toISOString().slice(0,19).replace('T',' '):'—';
  const elapsed=Math.max(0,Math.floor((end-start)/1000));
  const clock=[Math.floor(elapsed/3600),Math.floor(elapsed/60)%60,elapsed%60].map(n=>String(n).padStart(2,'0')).join(':');
  text(t('STARTED (UTC+8)','开始时间（UTC+8）'),48,701,8,true,gray);text(format(start),48,716,9);
  text(t('SUBMITTED (UTC+8)','提交时间（UTC+8）'),245,701,8,true,gray);text(format(end),245,716,9);
  text(t('ELAPSED TIME','考试用时'),445,701,8,true,gray);text(clock,445,716,9);
  right(s.timedOut?t('AUTO-SUBMITTED','自动交卷'):t('SUBMITTED','已交卷'),564,729,8,true,gray);
  rule(739);text('WLSA AP Physics 1  |  '+t('Practice score report','模拟考试成绩报告'),48,754,8,false,gray);right('1 / 1',564,754,8,false,gray);
  const jpeg=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',0.95).split(',')[1]),x=>x.charCodeAt(0));
  const pdf=['%PDF-1.4\n'],offsets=[];
  const size=()=>pdf.reduce((n,x)=>n+x.length,0);
  function obj(...parts){offsets.push(String(size()).padStart(10,'0')+' 00000 n \n');pdf.push(offsets.length+' 0 obj\n',...parts,'\nendobj\n')}
  obj('<< /Type /Catalog /Pages 2 0 R >>');
  obj('<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
  obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>');
  obj('<< /Type /XObject /Subtype /Image /Width 1836 /Height 2376 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n',jpeg,'\nendstream');
  const draw='q 612 0 0 792 0 0 cm /Im Do Q';obj('<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream');
  pdf.push('xref\n0 6\n0000000000 65535 f \n'+offsets.join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+size()+'\n%%EOF\n');
  return new Blob(pdf,{type:'application/pdf'});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-final-report]');
  if(!b||page!=='mock'||offline||!bank)return;
  try{
   const s=read();
   if(!s?.submitted||Number(b.dataset.finalReport)!==s.started||!reportReady(s)){
    flash(t('Complete all four FRQ self-checks before downloading.','请先完成全部四道简答题自评。'));return;
   }
   if(!reportButton(s)){
    flash(t('Reopen the latest results.','请重新打开最新成绩。'));return;
   }
   const a=document.createElement('a');
   a.href=URL.createObjectURL(reportPdf(s));
   a.download=('AP1-Mock-Final-'+s.student.nickname+'-'+s.student.surname).replace(/[^\p{L}\p{N}_-]/gu,'_')+'.pdf';
   document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  }catch{flash(t('Report unavailable. Please try again.','成绩单生成失败，请重试。'))}
 });
 function panel(){
  let s;
  try{s=read()}catch{}
  const action=offline?t('Open online','在线打开'):s?.submitted?t('View results','查看成绩'):s?t('Resume exam','继续考试'):t('Exam details','查看详情');
  return `<section class="fe-banner" aria-label="${title}">
   <div>${examTag()}
   <h2 lang="en">${name}</h2>
   <p>${t('90 minutes · 20 multiple-choice questions · 4 free-response questions','90 分钟 · 20 道选择题 · 4 道简答题')}</p></div>
   <div style="display:grid;gap:10px">
    <a href="${link}" class="course-btn">${action} ${campus.arrow}</a>
    ${s?.submitted&&s.student?`<span style="overflow-wrap:anywhere;text-align:center">${esc(s.student.nickname+' '+s.student.surname)}</span>`:''}
    ${reportButton(s)}
    ${!offline&&s&&(s.submitted||!s.deadline||s.deadline>Date.now())?`<button type="button" data-final-restart="${Number(s.started)}" style="border:1px solid currentColor;background:transparent;color:inherit;border-radius:12px;padding:10px 14px;font:inherit;cursor:pointer">${t('Reset & retake','完全重置并重考')}</button>`:''}
   </div></section>`;
 }
 function identify(resume=false){
  return `<article class="fe-sheet fe-entry">
   ${examTag()}
   <h1 lang="en">${name}</h1>
   <p>${resume?t('Enter your name to resume. Your timer is still running.','请输入姓名继续考试。倒计时仍在进行。'):t('Enter the English nickname and surname your teacher uses to identify you. Select “Begin exam” to start your 90-minute attempt.','请填写老师熟悉的英文名和姓氏。选择“开始考试”后，系统将开始 90 分钟倒计时。')}</p>
   <div class="fe-fields">
    <label>${t('English nickname','英文名')}<input id="fe-nickname" required maxlength="32" autocomplete="nickname" spellcheck="false" placeholder="Alex"></label>
    <label>${t('Surname','姓氏（拼音或英文）')}<input id="fe-surname" required maxlength="32" autocomplete="family-name" spellcheck="false" placeholder="Chen"></label>
   </div>
   <aside>${localOnly?canShare?t('Your answers and scores stay in this browser unless you choose to share them below. Complete all four FRQ self-checks to download your PDF report.','除非你在下方选择分享，作答和成绩仅保存在当前浏览器。完成全部四道简答题自评后可下载 PDF 成绩报告。'):t('Your answers and scores stay in this browser. Complete all four FRQ self-checks to download your PDF report.','作答和成绩仅保存在当前浏览器。完成全部四道简答题自评后可下载 PDF 成绩报告。'):canShare?t('On submission, your name and MCQ score are shared with your teacher. Your FRQ scores update as you self-score. Written answers and photos stay on this device unless you choose to share them below.','交卷后，姓名和选择题成绩将发送给老师，自评成绩会同步更新。除非你在下方选择分享，书面答案和照片仅保留在本机。'):t('On submission, Olive shares your name and multiple-choice score with your teacher. Your FRQ scores and total update as you self-score. Written answers and photos stay on this device.','交卷后，Olive 会将姓名和选择题成绩发送给老师。完成自评后，简答题成绩和总分会同步更新。书面答案和照片仅保留在本机。')}
   ${canShare?`<label style="display:block;margin-top:12px"><input type="checkbox" id="fe-teacher-share"> ${t('Share my submitted answers, attached photos and results with Henry. Sharing starts only after I submit.','交卷后将我的答案、附图和成绩分享给 Henry。分享仅在交卷后开始。')}</label><label style="display:block;margin-top:8px">${t('Class sharing code (only if sharing)','班级分享码（仅分享时填写）')} <input id="fe-share-code" type="password" autocomplete="off" maxlength="128"></label>`:''}</aside>
   <div class="fe-actions">${resume?'':button('cancel',t('Cancel','取消'))}${button('begin',resume?t('Resume exam','继续考试'):t('Begin exam','开始考试'),true)}</div>
  </article>`;
 }
 function identity(){
  const fields=[$('#fe-nickname'),$('#fe-surname')];
  if(!fields.every(Boolean))return;
  for(const field of fields){
   field.value=field.value.normalize().trim().replace(/\s+/g,' ');
   const valid=/^\p{Script=Latin}[\p{Script=Latin}\p{M}]*(?:[ ’'-]\p{Script=Latin}[\p{Script=Latin}\p{M}]*)*$/u.test(field.value);
   field.setCustomValidity(valid?'':t('Use letters, spaces, hyphens or apostrophes.','请使用英文字母、空格、连字符或撇号。'));
   if(!field.reportValidity())return;
  }
  return {nickname:fields[0].value,surname:fields[1].value,id:crypto.randomUUID()};
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&e.target.closest?.('.fe-fields')){
   e.preventDefault();
   if(e.target.id==='fe-nickname')$('#fe-surname').focus();
   else $('.fe-entry [data-fe=begin]').click();
  }
 });

 function intro(){
  if(confirmation)return identify();
  return `<article class="fe-sheet fe-instructions">
   ${examTag()}
   <h1 lang="en">${name}</h1>
   <p class="fe-timing"><strong>${t('You have 90 minutes to complete both sections.','两部分共计 90 分钟。')}</strong> ${t('The timer continues after you leave. Reset & retake clears this attempt on this device. At 00:00, your saved responses are submitted automatically and cannot be changed.','离开后仍会计时。选择“完全重置并重考”会清空本机本次作答。倒计时归零（00:00）时，系统将自动提交已保存的答案。交卷后无法修改答案。')}</p>
   <table class="fe-list" aria-label="${t('Exam format and scoring','考试结构及分值')}">
    <thead><tr><th scope="col">${t('Section','考试部分')}</th><th scope="col">${t('Questions','题数')}</th><th scope="col">${t('Points each','每题分值')}</th><th scope="col">${t('Points','分值')}</th></tr></thead>
    <tbody>
     <tr><th scope="row">${t('I. Multiple choice','一、选择题')}</th><td>20</td><td>2</td><td>40</td></tr>
     <tr><th scope="row">${t('II. Free response','二、简答题')}</th><td>4</td><td>15</td><td>60</td></tr>
    </tbody>
    <tfoot><tr><th scope="row">${t('Total','总计')}</th><td>24</td><td>—</td><td>100</td></tr></tfoot>
   </table>
   <h2>${t('Instructions for candidates','考生须知')}</h2>
   <ol>
    <li><strong>${t('Work independently.','独立作答。')}</strong> ${t('For an accurate assessment of your preparation, complete the exam without AI tools or outside assistance.','为如实评估备考情况，请独立完成考试，不使用人工智能工具，也不寻求他人协助。')}</li>
    <li><strong>${t('Limit distractions.','排除干扰。')}</strong> ${t('Choose a quiet place. Close unrelated tabs and applications, silence notifications, and put away devices you will not need.','请选择安静的场所，关闭无关的浏览器标签页、应用程序和消息提醒，收起与考试无关的电子设备。')}</li>
    <li><strong>${t('Prepare your materials.','备齐考试用品。')}</strong> ${t('Have a calculator, scratch paper, pens or pencils, and an eraser ready.','请备好计算器、草稿纸、钢笔或铅笔及橡皮。')}</li>
    <li><strong>${t('Attach handwritten responses.','预留上传时间。')}</strong> ${t('If you write on paper, have a phone or camera ready. Allow time to photograph your work, check that it is legible, and attach each image to the correct question.','如在纸上作答，请用手机或相机逐题拍照，确保字迹清晰，并在考试结束前将照片附在对应题目的答题区内。')}</li>
   </ol>
   <div class="fe-actions">
    <p>${t('The timer starts when you select “Begin exam” on the next screen. To resume, use the same browser and device.','在下一页选择“开始考试”后，系统开始计时。如需继续作答，请使用原设备和原浏览器。')}</p>
    ${button('start',t('Continue','继续'),true)}
   </div>
  </article>`;
 }

 // Earlier editions stored a separate plain-text answer for each part.
 function draft(a){
  return a.draft??lettersForParts.split('').map((letter,j)=>a[j]?'('+letter+') '+a[j]:'').filter(Boolean).join('\n\n');
 }
 function complete(s,i){
  const a=s.answers[i];
  return i<20?!!a:!!a.paper||!!frqEditor.plain(draft(a)).trim();
 }
 // Preserve historical results until that question is scored against the new guide.
 const previousMax=[15,12,13,20];
 // A sitting keeps the prompts, choices and answer key it began with.
 const mcqFor=s=>s.paperVersion<5?bank.previousMCQ:bank.mcq;
 const correctCount=s=>mcqFor(s).filter((q,i)=>s.answers[i]===q.key).length;
 function question(s,i){
  if(i<20)return mcqFor(s)[i];
  if(i===22&&s.previousLab)return bank.previousLab;
  if(i===22&&s.horizontalLab)return bank.horizontalLab;
  if(i===23&&s.previousRotation)return bank.previousRotation;
   if(i===23&&s.paperVersion<6)return bank.previousHoist;
  return questions[i];
 }
 const hasMark=(s,grades,i)=>question(s,i).parts.some((_,j)=>grades?.[i+'-'+j]!=null);
 const prior=(s,i)=>hasMark(s,s.previousGrades,i)&&!hasMark(s,s.grades,i);
 const points=n=>Number(n.toFixed(2));
 function earned(s,i){
  const old=prior(s,i),grades=old?s.previousGrades:s.grades;
  const marks=sum(question(s,i).parts.map((_,j)=>grades[i+'-'+j]||0));
  return old?15*marks/previousMax[i-20]:marks;
 }
 const graded=(s,i)=>question(s,i).parts.every((_,j)=>(prior(s,i)?s.previousGrades:s.grades)[i+'-'+j]!=null);
 // A pending score can be reconstructed after a reload from the locked sitting.
 // No response text, answer selections, attachments or notes leave the browser.
 const receiptKey=key+'.receipt';
 let sending=false,retry,delayed=false;
 function notice(){
  return `<small class="fe-delivery" role="status" ${delayed?'':'hidden'}>${t('Score delivery pending. Reconnect and keep this page open to retry.','成绩待同步。请恢复网络连接并保持页面打开以便重试。')}</small>`;
 }
 async function sendScore(){
  if(localOnly||offline||sending)return;
  const olive='https://wlsa-ap1-olive.vercel.app';
  const pages=location.origin==='https://hhuangbruin-debug.github.io'&&location.pathname.startsWith('/wlsa-ap1/');
  if(!pages&&location.origin!==olive)return;
  clearTimeout(retry);
  let s;
  try{s=read()}catch{return}
  if(!s?.submitted||!s.student)return;
  const revision=s.revision||0,receipt=s.student.id+':'+revision;
  if(localStorage.getItem(receiptKey)===receipt)return;
  sending=true;
  try{
   const body=JSON.stringify({...s.student,revision,timedOut:!!s.timedOut,
    correct:correctCount(s),
    frq:bank.frq.map((_,j)=>graded(s,j+20)?earned(s,j+20):null)});
   const res=await fetch((pages?olive:'')+'/api/final-score',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},
    body,keepalive:true,signal:AbortSignal.timeout(20000)});
   if(res.status!==204)throw Error('Score delivery pending');
   if(read()?.student?.id!==s.student.id)return;
   localStorage.setItem(receiptKey,receipt);
   delayed=false;
  }catch{delayed=state?.student?.id===s.student.id}
  finally{
   sending=false;
   for(const el of $$('.fe-delivery'))el.hidden=!delayed;
   retry=setTimeout(sendScore,delayed?30000:0);
  }
 }
 window.addEventListener('online',sendScore);
 // Sharing is a separate, explicit choice; old attempts are never uploaded silently.
 const teacherReceipt=key+'.teacher-receipt';
 let teacherSending=false,teacherRetry,teacherPending=false,teacherReason='';
 function photoRefs(value,question,out){
  if(!Array.isArray(value))return;
  if(value[0]==='img'&&typeof value[1]==='string'){if(!out.some(p=>p.id===value[1]&&p.question===question))out.push({question,id:value[1]});return}
  for(const item of value)photoRefs(item,question,out);
 }
 function teacherNotice(s){
  if(!canShare||!s.submitted)return '';
  if(!s.teacherSharing)return `<button type="button" class="btn quiet" data-fe="share-teacher">${t('Share work with Henry','与 Henry 分享作答')}</button>`;
  const delivered=localStorage.getItem(teacherReceipt)===s.student.id+':'+(s.revision||0);
  return `<small class="fe-teacher-delivery" role="status">${teacherPending?teacherReason:delivered?t('Work shared with Henry','作答已分享给 Henry'):t('Sharing work with Henry','正在与 Henry 分享作答')}</small> <button type="button" class="btn quiet" data-fe="teacher-code">${t('Change sharing code','更改分享码')}</button>`;
 }
 async function teacherPhoto(data){
  if(typeof data!=='string'||!/^data:image\/(?:webp|png|jpeg);base64,/.test(data))throw Error('photo');
  if(data.length<=2400000)return data;
  const bitmap=await createImageBitmap(await (await fetch(data)).blob());
  try{
   for(const limit of [1400,1000,700]){
    const scale=Math.min(1,limit/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
    const smaller=canvas.toDataURL('image/webp',.78);if(smaller.length<=2400000)return smaller;
   }
  }finally{bitmap.close()}
  throw Error('photo');
 }
 async function sendTeacher(){
  if(!canShare||teacherSending)return;
  clearTimeout(teacherRetry);let s;try{s=read()}catch{return}
  if(!s?.submitted||!s.student||!s.teacherSharing?.writeKey)return;
  const revision=s.revision||0,receipt=s.student.id+':'+revision;
  if(localStorage.getItem(teacherReceipt)===receipt){teacherPending=false;return}
  teacherSending=true;
  try{
   const photos=[];for(let i=20;i<24;i++)photoRefs(draft(s.answers[i]),i-19,photos);
   const body={id:s.student.id,nickname:s.student.nickname,surname:s.student.surname,revision,submitted:s.submitted,
    paperVersion:s.paperVersion,timedOut:!!s.timedOut,answers:[...s.answers.slice(0,20),...s.answers.slice(20).map(a=>frqEditor.plain(draft(a)))],
    correct:correctCount(s),frq:bank.frq.map((_,j)=>graded(s,j+20)?earned(s,j+20):null),photos};
   const auth={Authorization:'Bearer '+s.teacherSharing.writeKey,'Content-Type':'application/json','X-Share-Code':s.teacherSharing.classCode||''};
   const send=async(path,value)=>{const response=await fetch(teacherAPI+path,{method:'POST',credentials:'omit',headers:auth,body:JSON.stringify(value),signal:AbortSignal.timeout(20000)});if(response.status!==204)throw Error(response.status===403?'code':'network')};
   await send('/api/submit',body);
   for(const photo of photos){const data=await teacherPhoto(await frqEditor.readPhoto(photo.id));await send('/api/photo',{id:s.student.id,photoId:photo.id,data})}
   if(read()?.student?.id===s.student.id)localStorage.setItem(teacherReceipt,receipt);
   teacherPending=false;
  }catch(error){teacherPending=true;teacherReason=error.message==='code'?t('Sharing code was not accepted. Change it to retry.','分享码无效，请更改后重试。'):error.message==='photo'?t('An attachment could not be shared. Your original work remains on this device.','附图未能分享，原始作答仍保存在本机。'):t('Work sharing pending. Check your connection and keep this page open.','作答待分享，请检查网络并保持页面打开。')}
  finally{
   teacherSending=false;
   for(const el of $$('.fe-teacher-delivery'))el.textContent=teacherPending?teacherReason:t('Work shared with Henry','作答已分享给 Henry');
   teacherRetry=setTimeout(sendTeacher,teacherPending?30000:0);
  }
 }
 window.addEventListener('online',sendTeacher);

 function results(s){
  const correct=correctCount(s);
  const fr=sum(bank.frq.map((_,j)=>earned(s,j+20)));
  const count=bank.frq.filter((_,j)=>graded(s,j+20)).length;
  return `<div class="fe-results"><strong>${t('Submitted','已交卷')} · MCQ ${correct*2}/40</strong>
   <span>FRQ ${points(fr)}/60 · ${count}/4 ${t('self-scored','已自评')}</span>
   <b>${count===4?t('Total ','总分 ')+points(correct*2+fr)+'/100':t('Total pending self-scoring','自评后显示总分')}</b>${notice()}${teacherNotice(s)}</div>`;
 }
 const P=practiceUI.exam;
 function navigator(s,i,popup=true){
  const outcomes=new Set(['correct','incorrect']);
  const tile=(q,k)=>{
   const here=i===k,flag=s.flags[k],answered=complete(s,k);
   const result=!s.submitted?'':k<20?s.answers[k]===q.key?'correct':'incorrect':
    !graded(s,k)?'pending':earned(s,k)===rawMax(q)?'correct':earned(s,k)?'partial':'incorrect';
   if(result)outcomes.add(result);
   const status=result||(answered?'answered':'unanswered');
   return `<button type="button" class="bb-square is-${status}${result==='correct'?' is-answered':''}${here?' is-current':''}${flag?' is-marked':''}"
    data-fe="go" data-index="${k}" aria-label="${label(k)}, ${status}${flag?', marked for review':''}" ${here?'aria-current="step"':''}>
    ${here?P.pin(18):''}<span class="bb-square-number">${k%20+1}</span>${flag?'<span class="bb-corner-flag" aria-hidden="true"></span>':''}</button>`;
  };
  const sections=[mcqFor(s),bank.frq].map((items,j)=>{
   const heading=s.submitted?(j?'Section II - FRQ':'Section I - MCQ'):
    (j?'Section II: Free Response':'Section I: Multiple Choice');
   const grid=`<div class="bb-question-grid">${items.map((q,k)=>tile(q,20*j+k)).join('')}</div>`;
   return popup?`<section class="bb-nav-section"><h2 class="bb-nav-section-title">${heading}</h2>${grid}</section>`:
    `<section class="bb-review-group"><h3>${heading}</h3><div class="bb-review-grid">${grid}</div></section>`;
  }).join('');
  if(!popup)return sections;
  const labels={correct:'Correct',incorrect:'Incorrect',partial:'Partial credit',pending:'Grading pending'};
  const title=s.submitted?'Answer review questions':'All questions';
  const legend=s.submitted?Object.keys(labels).filter(result=>outcomes.has(result)).map(result=>`<span><i class="bb-legend-result is-${result}"></i>${labels[result]}</span>`).join(''):
   '<span><i class="bb-legend-unanswered"></i>Unanswered</span><span><i class="bb-legend-flag"></i>For Review</span>';
  return `<section class="bb-nav-popover${s.submitted?' fe-review-nav':''}" role="dialog" aria-label="${s.submitted?title:'Question navigation'}">
   <div class="bb-nav-heading"><strong>${title}</strong><button data-fe="close" aria-label="Close question navigation">${ic('X',21)}</button></div>
   <div class="bb-legend bb-feedback-legend"><span>${P.pin(19)}Current</span>${legend}</div>
   <div class="bb-nav-sections">${sections}</div>
   ${s.submitted?'':'<button class="bb-go-review" data-fe="check">Go to Review Page</button>'}</section>`;
 }
 function checklist(s){
  const remaining=questions.filter((_,k)=>!complete(s,k)).length;
  const flagged=s.flags.filter(Boolean).length;
  return `<div class="bb-review-intro"><h1>Check Your Work</h1>
    <p>${remaining} unanswered · ${flagged} marked for review. Select a question number to go back.</p></div>
   <section class="bb-review-card">
    <div class="bb-review-card-header"><h2>All questions</h2><div class="bb-legend"><span><i class="bb-legend-unanswered"></i>Unanswered</span><span><i class="bb-legend-flag"></i>For Review</span></div></div>
    ${navigator(s,24,false)}
   </section>
   <p class="fe-confirm">Check all parts of your written responses and any graphs on paper. Submitting locks this attempt permanently.</p>`;
 }
 function checkButtons(){
  return confirmation?
   `<button class="btn quiet" data-fe="cancel">${t('Cancel','取消')}</button><button class="btn blue" data-fe="submit">${t('Submit and lock answers','确认交卷并锁定答案')}</button>`:
   `<button class="btn quiet" data-fe="last">${t('Back','返回')}</button><button class="btn blue" data-fe="confirm">${t('Submit exam','交卷')}</button>`;
 }
 function stepFor(s,i){
  return {answer:s.answers[i],graded:!!s.submitted,elimination:s.elimination!==false,removed:s.removed?.[i]||''};
 }
 const scoreText=(s,i)=>points(earned(s,i))+'/15 points';
 function scoreState(s,i){
  if(prior(s,i))return 'Previous guide. Checking a criterion starts a new self-check.';
  return graded(s,i)?'Self-check saved':hasMark(s,s.grades,i)?'In progress':'Not self-checked';
 }
 function feedback(q,i,s){
  const a=s.answers[i],title=`FRQ ${i-19} · ${q.title}`;
  const score=`<output class="fe-score" aria-live="polite">${scoreText(s,i)}</output>`;
  const finish=`<button type="button" class="btn blue" data-fe="finish-check" ${graded(s,i)?'disabled':''}>${graded(s,i)?'Self-check saved':'Finish self-check'}</button>`;
  const response=`<div class="pt-self-check-heading"><h2>Your response</h2><span>${title}</span></div>
   <div class="pt-frq-score"><div><span>FRQ score</span><strong>${score}</strong></div>
    <span class="pt-score-state">${scoreState(s,i)}</span></div>
   <div class="pt-response">
    <div class="pt-past-draft fe-answer" role="region" aria-label="Your submitted work">${frqEditor.format(draft(a))}</div>
    ${a.paper?'<p>See work on paper.</p>':''}
    <div class="pt-response-actions">${finish}</div>
   </div>
   <details class="pt-self-check-question"><summary>View original question</summary>
    <div class="pt-paper">${P.reading(q,'context',false)}<article class="fe-prompts">${P.reading(q,'stem',false)}</article></div>
   </details>`;
  const sections=q.parts.map((p,j)=>{
   const id=i+'-'+j,mark=s.grades[id],checks=s.criteria?.[id];
   const part={label:p.heading||'Part '+lettersForParts[j],criteria:p.points,fullSentences:!q.reading.exampleGraph,
    note:p.note,example:`<span class="pt-line">${p.solution}</span>${j===2&&q.reading.exampleGraph?P.reading(q,'exampleGraph'):''}`};
   // Older numeric marks do not tell us which criteria earned partial credit.
   const old=checks===undefined&&mark>0&&mark<p.points.length;
   if(old)part.note=`<span class="fe-previous-score">You saved ${mark} of ${p.points.length} points. Checking a box replaces this part’s score. </span>${p.note||''}`;
   return frqGuides.partMarkup(id,part,{score:mark,checks,previousScore:mark},false,false);
  }).join('');
  const guide=`<section class="pt-solution" id="ptSolution"><article class="sg-guide fe-guide">
   <div class="sg-tools">${score}<p>Check each criterion your response meets. Each check earns 1 point and saves automatically. The green number shows a preview. Select “Finish self-check” to record zero for any unscored parts.</p></div>
   <div class="sg-header"><div class="sg-heading"><span class="sg-brand"><b>WLSA</b>AP Physics 1</span><span>Scoring Guide</span></div>
    <div class="sg-title"><h2>${title}</h2><span class="sg-source">Final Exam Mock · 15 points</span></div></div>
   <div class="sg-body">${sections}</div>
    ${q.source&&q.figure==='hoist'?`<p class="sg-note fe-source">The pulley arrangement and velocity question are adapted from <a href="${q.source.question}" target="_blank" rel="noopener noreferrer">${q.source.label}</a> and its <a href="${q.source.guide}" target="_blank" rel="noopener noreferrer">published solution</a>. This version uses a separate pull cord and adds original follow-up tasks.</p>`:q.source?`<p class="sg-note fe-source">Parts A and B adapt the vertical launch experiment from <a href="${q.source.question}" target="_blank" rel="noopener noreferrer">${q.source.label}</a> and its <a href="${q.source.guide}" target="_blank" rel="noopener noreferrer">mark scheme</a>. Parts C and D use a separate WLSA experiment with simulated data.</p>`:''}
   <div class="sg-finish">${score}${finish}</div></article></section>`;
  return P.selfCheckGrid(response,guide);
 }
 function header(s,i){
  if(s.submitted)return `<div class="pt-top pt-review-bar">${results(s)}${reportButton(s)}${examTools.reviewButton()}<a href="#mock" class="btn quiet">Exit review</a></div>`;
  const tool=(name,label)=>`<button type="button" data-exam-tool="${name}" aria-expanded="false" aria-label="${label}">${P.icons[name]}<span>${label}</span></button>`;
  return `<div class="pt-top" role="region" aria-label="Final exam tools">
   <div class="pt-section-info"><h1>${i===24?'Final Exam':i<20?'Section I':'Section II'}</h1>
    <button data-fe="directions" class="csa-directions-trigger" aria-expanded="false">Directions${P.caret}</button></div>
   ${timer(s)}<div class="pt-battery" aria-hidden="true"></div>
   <div class="pt-tools">${tool('notes','Highlights & Notes')}${tool('calculator','Calculator')}${tool('reference','Reference')}
    <div class="bb-more bb-more-csa"><button class="bb-more-trigger" data-fe="more" aria-label="More" aria-expanded="false">${P.icons.more}<span>More</span></button></div>
   </div></div>`;
 }
 function mcqVerdict(answer,key){
  const right=answer===key;
  const message=right?'Correct':answer?'Incorrect':'Unanswered';
  return `<span class="fe-verdict ${right?'is-right':'is-wrong'}" role="status">
   <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="${right?'M20 6 9 17l-5-5':'M18 6 6 18M6 6l12 12'}"/>
   </svg>
   <span>${message}</span></span>`;
 }
 function sitting(s,i){
  const review=!!s.submitted,mc=i<20,q=question(s,i),kind=mc?'MCQ':'FRQ';
  const student=esc(s.student?s.student.nickname+' '+s.student.surname:P.studentName());
  const host='<div id="exam-tool-host"></div>';
  const save=`<span class="pt-exit">${student}</span>`;
  if(i===24)return `<div class="pt-work fe-reader" lang="en">${header(s,i)}
    <section class="bb-section-review">${checklist(s)}</section><div class="pt-bottom pt-check-footer">${save}<div class="pt-actions">${checkButtons()}</div></div>${host}</div>`;
  const step=stepFor(s,i),single=!q.reading.context.length;
  const mark=review?(mc?mcqVerdict(step.answer,q.key):''):P.reviewMark(q,'final',s.flags[i]);
  const stem=P.reading(q,'stem');
  const selfCheck=review&&!mc;
  const body=selfCheck?null:mc?`<div class="pt-prompt${single?' pt-sheet':''}">${stem}</div>${P.choices(q,step)}
    ${review?`<div class="pt-response"><p>Your answer <strong>${step.answer||'—'}</strong> · Correct answer <strong>${q.key}</strong></p><p>${q.solution}</p></div>`:''}`:
    `<article class="pt-sheet fe-prompts">${stem}</article>${frqEditor.view(draft(s.answers[i]))}`;
  return `<div class="pt-work fe-reader${selfCheck?' pt-self-check':''}" lang="en" data-question="${q.id}" data-kind="${kind}">
   ${header(s,i)}
   ${selfCheck?feedback(q,i,s):P.questionGrid({q,mc,single,step,review,number:i%20+1,mark,body})}
   <div class="pt-bottom">${save}
    ${P.navButton({index:i%20,items:mc?mcqFor(s):bank.frq},kind)}
    <div class="pt-actions">${i?'<button class="btn quiet" data-fe="prev">Back</button>':''}
     ${review&&i===23?'<a class="btn blue" href="#mock">Done</a>':'<button class="btn blue" data-fe="next">Next</button>'}</div></div>${host}</div>`;
 }
 const duration=90*60*1000,warningSeconds=5*60;
 const warningKey=key+'.five-minute-dismissed';
 let dismissedFor;
 try{dismissedFor=sessionStorage.getItem(warningKey)}catch{}
 function updateWarning(clock,urgent){
  const header=clock.closest('.pt-top'),warning=header.querySelector('.fe-time-warning');
  if(!urgent||dismissedFor===String(state.started)){
   warning?.remove();
   return;
  }
  if(warning)return;
  header.insertAdjacentHTML('beforeend',`<aside class="fe-time-warning" aria-label="Five-minute warning">
   <div role="alert"><h2>5 Minutes Left in the Exam</h2>
    <p>Your answers will be submitted automatically when time runs out.</p></div>
   <button type="button" data-fe="dismiss-warning" aria-label="Dismiss five-minute warning">${ic('X',22)}</button>
  </aside>`);
 }
 let clockTask,expiring=false,ending=null,showing=false,hidden=false,mounted=false;
 const seconds=s=>Math.max(0,Math.ceil((s.deadline-Date.now())/1000));
 const clockText=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 function timer(s){
  const n=seconds(s);
  return `<div class="pt-clock"><span role="timer" tabindex="-1" aria-label="Time remaining" class="fe-clock${n<=warningSeconds?' urgent':''}">${clockText(n)}</span>
   <button data-fe="hide" aria-pressed="${hidden}">${hidden?'Show':'Hide'}</button></div>`;
 }
 function expire(){
  if(expiring)return;
  expiring=true;
  change(null,{timeout:true}).finally(()=>{
   expiring=false;
   if(state&&!state.submitted)clockTask=setTimeout(tick,1000);
  });
 }
 function tick(){
  clearTimeout(clockTask);
  if(!state?.deadline||state.submitted)return;
  const n=seconds(state);
  const clock=$('.fe-clock');
  if(clock){
   const urgent=n<=warningSeconds;
   if(urgent)hidden=false;
   clock.textContent=hidden?'--:--':clockText(n);
   const toggle=clock.nextElementSibling;
   toggle.hidden=urgent;
   toggle.textContent=hidden?'Show':'Hide';
   toggle.setAttribute('aria-pressed',String(hidden));
   clock.classList.toggle('urgent',urgent);
   updateWarning(clock,urgent&&n>0);
  }
  if(n===0){expire();return}
  clockTask=setTimeout(tick,Math.max(1,state.deadline-Date.now()-(n-1)*1000));
 }

 function finishScreen(){
  return `<section class="fe-end fe-over" role="status" lang="en">
   <div><h1>This Module Is Over</h1>
   <p>All your work has been saved.</p>
   <p>You’ll move on automatically in just a moment.</p>
   <p>Do not refresh this page or quit the app.</p>
   <svg aria-hidden="true" viewBox="0 0 64 64">${[4,3.8,3.3,2.9,2.1,1.5,.9,.5].map((r,i)=>`<circle cx="32" cy="5" r="${r}" transform="rotate(${235-i*28} 32 32)"/>`).join('')}</svg></div>
  </section>`;
 }
 function confetti(){
  const colors=['#ffca05','#df7296','#93e8e6','#96cee1','#9da7d5'];
  return `<div class="fe-confetti" aria-hidden="true">${Array.from({length:135},(_,i)=>{
   const random=Math.random;
   return `<i style="left:${random()*100}%;background:${colors[i%5]};animation-delay:${random()*3}s;animation-duration:${3.3+random()*2.8}s;--drift:${random()*16-8}vw;--spin:${(i%2?1:-1)*(450+random()*550)}deg"></i>`;
  }).join('')}</div>`;
 }
 function finished(){
  return `<section class="fe-end fe-finished" lang="en">
   <div class="fe-top"><a href="#home">Return to Home <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 9 10 1l9 8M4 7v11h12V7M8 18v-5a2 2 0 0 1 4 0v5"/></svg></a></div>
   <h1 tabindex="-1">You're All Finished!</h1>
   <div class="fe-card">
    <svg viewBox="0 0 246 224" aria-hidden="true">
     <circle cx="123" cy="112" r="110.5" fill="#f5f8fe" stroke="#e6edf8" stroke-width="3"/>
     <ellipse cx="123" cy="198" rx="120" ry="7" fill="#000" opacity=".12"/>
     <g stroke="#45413c" stroke-width="2.7" stroke-linejoin="round">
      <path fill="#d7dee8" d="M20 170V52a11 11 0 0 1 11-11h184a12 12 0 0 1 12 12v117Z"/>
      <path fill="#edf1f7" stroke="none" d="M21.5 167V53q0-10.5 10-10.5H177Z"/>
      <rect x="44.5" y="55" width="157" height="101" rx="1" fill="#fafafa"/>
      <path fill="#c9d2df" d="M3 186v-11q0-6 6-6h228q6 0 6 6v11Z"/>
      <path fill="#eff4fa" d="M3 186h240q-6 11-19 11H22Q9 197 3 186Z"/>
      <g stroke-width="3.6" stroke-linecap="round">
       <circle cx="123" cy="106" r="36" fill="#d1f2ff"/>
       <path fill="none" d="M105 97c0-6 11-6 11 0m14 0c0-6 11-6 11 0"/>
       <path fill="#fff" d="M106 114h34c-6 16-28 16-34 0Z"/>
      </g>
     </g>
    </svg>
    <p>${state.timedOut?'Time is up. Your answers were submitted automatically.':'Your exam has been submitted.'} To start over, choose Reset &amp; retake on the mock exam page.</p>${notice()}
    <p>${reportButton(state)}</p>
    <p><button data-fe="results">View results</button> to check your multiple-choice answers and score your written responses.</p>
    <a class="fe-home" href="#home">Return to Home</a>
   </div>${confetti()}
  </section>`;
 }

 function view(){
  confirmation=false;
  if(offline)return back()+panel();
  if(!bank)return back()+'<p role="alert">'+t('Exam data could not load. Reload to try again.','试卷加载失败，请刷新重试。')+'</p>';
  try{state=read()}catch{return back()+`<p role="alert">${errorText()}</p>`}
  if(!state)return `<div class="fe-wrap">${back()}${intro()}</div>`;
  if(!state.submitted){
   position=null;
   if(!state.deadline){
    // Students with an unfinished untimed draft get the full time on first resume.
    change(s=>({...s,deadline:s.deadline||Date.now()+duration}));
    return '<p role="status" id="fe-save">'+t('Resuming your saved work…','正在恢复作答…')+'</p>';
   }
   if(Date.now()>=state.deadline){
    expire();
    return '<p role="status" id="fe-save">'+t('Time is up. Submitting…','时间到，正在交卷…')+'</p>';
   }
   if(!state.student)return `<div class="fe-wrap">${back()}${identify(true)}</div>`;
  }else if(ending===state.started)return finishScreen();
  return sitting(state,state.submitted?position??0:state.at);
 }

 // Serialize read-modify-write across tabs. A stale draft must never replace a submission.
 const status=text=>{const node=$('#fe-save');if(node)node.textContent=text};
 let pending=Promise.resolve(), dirty=false;
 function change(edit,{start=false,grade=false,refresh=true,timeout=false,restart=false}={}){
  const started=state?.started, wasSubmitted=!!state?.submitted, priorRevision=state?.revision||0;
  const requested=Date.now();
  const write=()=>{
   const s=read();
   if(start?s!==null:!s||s.started!==started||!!s.submitted!==(restart?wasSubmitted:grade)||restart&&(s.revision||0)!==priorRevision){
    if(s?.submitted&&!grade&&!start&&started===s.started)ending=s.started;
    if(active())render();
    return;
   }
   // Even a resumed tab or a queued event must respect the original deadline.
   const expired=s?.deadline&&!s.submitted&&(restart?Date.now():requested)>=s.deadline;
   if(timeout&&!expired)return;
   if(restart&&!expired){
    localStorage.removeItem(key);
    clearTimeout(retry); delayed=false;
    try{localStorage.removeItem(receiptKey)}catch{}
    clearTimeout(clockTask);
    try{sessionStorage.removeItem(warningKey)}catch{}
    state=null;position=null;confirmation=false;ending=null;hidden=false;dismissedFor=null;
    aiStudy.sync();
    if(page==='mock'&&!active())location.hash='mock/final';
    if(page==='mock')render();
    return;
   }
   const next=expired?{...s,at:0,submitted:s.deadline,timedOut:true}:edit(s);
   if(grade)next.revision=(s.revision||0)+1;
   localStorage.setItem(key,JSON.stringify(next));
   if(next.submitted&&next.student)sendScore();
   if(next.submitted&&next.teacherSharing)sendTeacher();
   state=next;
   if(next.submitted&&!grade){
    ending=next.started;
    position=0;
    clearTimeout(clockTask);
    aiStudy.sync();
    if(active()||page==='mock'&&!route[1])render();
    return;
   }
   if(!active()){tick();return}
   if(refresh)render();
   else if(grade){
    const summary=$('.fe-results');
    for(const score of $$('.fe-score'))score.textContent=scoreText(next,position);
    const status=$('.fe-reader .pt-score-state');
    if(status)status.textContent=scoreState(next,position);
    for(const btn of $$('[data-fe="finish-check"]')){
     btn.disabled=graded(next,position);
     btn.textContent=btn.disabled?'Self-check saved':'Finish self-check';
    }
    if(summary)summary.outerHTML=results(next);
    for(const control of $$('.fe-report-control'))control.outerHTML=reportButton(next);
   }
  };
  const run=()=>window.navigator?.locks?window.navigator.locks.request(key,write):write();
  pending=pending.then(()=>{
   if(dirty&&refresh&&!timeout)throw Error('Unsaved response');
   return run();
  }).then(()=>{dirty=false}).catch(()=>{
   if(!refresh)dirty=true;
   status(errorText());
   flash(errorText());
  });
  return pending;
 }
 function toolStatus(){
  for(const b of $$('[data-exam-tool]'))b.setAttribute('aria-expanded',String(examTools.isOpen(b.dataset.examTool)));
 }
 function closeMenu(){
  $('.fe-reader .mx-pop')?.remove();
  $('.fe-reader [data-fe][aria-expanded=true]')?.setAttribute('aria-expanded','false');
 }
 function menu(b){
  const open=b.getAttribute('aria-expanded')==='true';
  closeMenu();
  if(open)return;
  b.setAttribute('aria-expanded','true');
  if(b.dataset.fe==='more'){
   b.parentNode.insertAdjacentHTML('beforeend',`<div class="mx-pop mx-more" role="menu">
    <button data-exam-tool="line" role="menuitem">${examTools.isOpen('line')?'Hide ':''}Line Reader</button>
    ${state.at===24?'':'<button data-fe="check" role="menuitem">Check Your Work</button>'}
    <button data-fe="exit" role="menuitem">Save and Exit</button></div>`);
  }else{
   $('.fe-reader .pt-top').insertAdjacentHTML('beforeend',`<div class="mx-pop mx-directions" role="dialog" aria-label="Directions">
    <div><strong>Final Exam Mock · 90 minutes · 100 points</strong>
     <p>Choose one answer for each of 20 multiple-choice questions worth 2 points each. Show all work for the four free-response questions. Each is worth 15 points. Label each part of your response.</p>
     <p>Use the question navigator to move between sections or check your work. The countdown runs across both sections, even if you leave. It turns red at 05:00 and submits your saved work at 00:00.</p>
     <p>Your progress saves automatically. You can reset this attempt on the mock exam page.</p></div>
     <button class="btn" data-fe="dismiss">Close</button></div>`);
  }
 }
 document.addEventListener('pointerdown',e=>{
  if(active()&&!e.target.closest('.mx-pop,[data-fe=more],[data-fe=directions]'))closeMenu();
 });
 document.addEventListener('keydown',e=>{
  if(!active())return;
  if(e.key==='Escape')closeMenu();
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,[contenteditable],select,.et-portal')||dlg.open||$('.mx-pop,.bb-nav-popover'))return;
  if(/^[a-d]$/i.test(e.key))$('.fe-reader [data-option="'+e.key.toUpperCase()+'"]')?.click();
 });
 function updateChoice(i,d){
  const letter=d.option||d.strike;
  change(s=>{
   if(d.act==='elimination')s.elimination=s.elimination===false;
   else{
    s.removed??={};
    const removed=s.removed[i]||'';
    s.removed[i]=d.strike&&!removed.includes(letter)?removed+letter:removed.replace(letter,'');
    if(d.option)s.answers[i]=letter;
    else if(s.answers[i]===letter)s.answers[i]='';
   }
   return s;
  },{refresh:false}).then(()=>{
   if(!active()||!state||state.submitted||state.at!==i)return;
   const step=stepFor(state,i);
   $('.fe-reader .pt-eliminate')?.setAttribute('aria-pressed',String(step.elimination));
   const picks=$('.fe-reader .pt-picks');
   if(picks){
    picks.outerHTML=P.choices(question(state,i),step);
    if(letter)$('.fe-reader [data-'+(d.option?'option':'strike')+'="'+letter+'"]')?.focus({preventScroll:true});
   }
  });
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('.fe-banner [data-final-restart]');
  if(!b||offline||!bank||page!=='mock'||b.disabled||!state||Number(b.dataset.finalRestart)!==state.started)return;
  const warning=localOnly?t('Clear this attempt, including answers and scores? Save your PDF report first. The timer starts when you begin again.','确定清除本次作答和成绩？请先保存 PDF 报告。重新开始考试时才会计时。'):t('Permanently clear this attempt on this device? This deletes your answers, flags, name, progress and local scores. Complete self-checking and save your report first. Uploaded scores are kept. A fresh 90 minutes starts only when you start again.','完全重置本次考试？本机保存的答案、标记、姓名、进度和本地成绩将永久清除。请先完成自评并保存成绩单。已上传的成绩保留。重新开始时才会计时 90 分钟。');
  let extra='';
  if(!localOnly&&state.submitted&&state.student&&localStorage.getItem(receiptKey)!==state.student.id+':'+(state.revision||0))
   extra=t('Score upload is unconfirmed. Resetting may lose unsynced scores. Cancel to wait.','成绩尚未确认同步，重置可能丢失未上传的分数。如需保留，请取消并等待同步。')+'\n\n';
  if(!window.confirm(extra+warning))return;
  b.disabled=true;
  change(null,{restart:true}).finally(()=>{b.disabled=false});
 });
 document.addEventListener('click',e=>{
  if(!active()||!bank)return;
  const b=e.target.closest?.('button');
  if(!b||b.disabled||!b.closest('.fe-reader,.fe-sheet,.fe-end,.pt-viewer'))return;
  const d=b.dataset,act=d.fe;
  if(d.scale!==undefined)return P.changeScale(b);
  if(d.act==='zoom')return P.zoom(b.closest('figure'));
  if(d.examTool&&mounted){closeMenu();examTools.toggle(d.examTool);toolStatus();return}
  if(act==='more'||act==='directions')return menu(b);
  if(act==='dismiss')return closeMenu();
  if(act==='exit'){if(!frqEditor.busy())location.hash='mock';return}
  if(act==='dismiss-warning'){
   dismissedFor=String(state.started);
   try{sessionStorage.setItem(warningKey,dismissedFor)}catch{}
   b.closest('.fe-time-warning').remove();
   $('.fe-clock')?.focus({preventScroll:true});
   return;
  }
  if(act==='hide'){hidden=!hidden;tick();return}
  if(act==='close')return P.closeNav(true);
  if(act==='results'&&state?.submitted){
   ending=null;position=0;render();return;
  }
  if(['start','confirm','cancel'].includes(act)){
   confirmation=act!=='cancel';
   if(state)$('.pt-check-footer .pt-actions').innerHTML=checkButtons();
   else $('.fe-sheet').outerHTML=intro();
   $('#fe-nickname,.fe-actions button,.pt-check-footer .pt-actions button')?.focus();
   return;
  }
  if(act==='begin'&&(confirmation&&!state||state&&!state.submitted&&!state.student)){
   const student=identity();
   if(!student)return;
   const share=canShare&&!!$('#fe-teacher-share')?.checked,code=$('#fe-share-code');
   if(share&&(!code||!code.value.trim())){code?.setCustomValidity(t('Enter the class sharing code.','请输入班级分享码。'));code?.reportValidity();return}
   code?.setCustomValidity('');
   const teacherSharing=share?{writeKey:crypto.randomUUID()+':'+crypto.randomUUID(),classCode:code.value.trim()}:undefined;
   if(state)return change(s=>s.student?s:{...s,student,teacherSharing});
   return change(()=>{
    const started=Date.now();
    return {student,teacherSharing,paperVersion:6,started,deadline:started+duration,at:0,answers:questions.map((q,i)=>i<20?'':{}),flags:questions.map(()=>false),grades:{}};
   },{start:true});
  }
  if(!state)return;
  if(act==='share-teacher'&&canShare&&state.submitted&&!state.teacherSharing){
   if(!confirm(t('Share this submitted attempt, including answers, attached photos and results, with Henry?','将本次已提交的答案、附图和成绩分享给 Henry？')))return;
   const classCode=prompt(t('Enter the class sharing code.','请输入班级分享码。'))?.trim();if(!classCode)return;
   return change(s=>({...s,teacherSharing:{writeKey:crypto.randomUUID()+':'+crypto.randomUUID(),classCode}}),{grade:true});
  }
  if(act==='teacher-code'&&canShare&&state.submitted&&state.teacherSharing){
   const classCode=prompt(t('Enter the class sharing code.','请输入班级分享码。'))?.trim();if(!classCode)return;
   return change(s=>({...s,teacherSharing:{...s.teacherSharing,classCode}}),{grade:true});
  }
  const i=state.submitted?position??0:state.at;
  if(d.tool==='navigator')return P.toggleNav(null,navigator(state,i));
  const target=({next:i+1,prev:i-1,first:0,go:Number(b.dataset.index),check:24,last:23})[act];
  if(Number.isInteger(target)&&target>=0&&target<=(state.submitted?23:24)){
   if(state.submitted){position=target;render();return}
   if(frqEditor.busy())return;
   return change(s=>({...s,at:target}));
  }
  if(state.submitted){
   if(i<20)return;
   if(d.viewScore!==undefined)return frqGuides.preview(b.closest('[data-guide-part]'),Number(d.viewScore));
   if(act==='finish-check')return change(s=>{
    question(s,i).parts.forEach((_,j)=>{s.grades[i+'-'+j]??=0});
    return s;
   },{grade:true});
   return;
  }
  if(act==='submit'&&confirmation&&i===24){
   position=0;
   change(s=>({...s,submitted:Date.now(),at:0}));
  }
  if(d.star&&b.closest('.fe-reader .pt-strip'))change(s=>{s.flags[i]=!s.flags[i];return s},{refresh:false}).then(()=>b.setAttribute('aria-pressed',String(state.flags[i])));
  if(i<20&&(d.option||d.strike||d.act==='elimination'))updateChoice(i,d);
 });
 document.addEventListener('change',e=>{
  if(!active()||!state?.submitted||!e.target.matches('.fe-guide [data-criterion]'))return;
  const section=e.target.closest('[data-guide-part]'),id=section.dataset.guidePart;
  const checks=[...section.querySelectorAll('[data-criterion]:checked')].map(input=>Number(input.dataset.criterion));
  frqGuides.preview(section,checks.length);
  const previous=section.querySelector('.fe-previous-score');
  if(previous){
   const note=previous.closest('.sg-note');
   previous.remove();
   if(note.childNodes.length===2&&!note.lastChild.textContent.trim())note.remove();
  }
  change(s=>{
   s.criteria??={};
   s.criteria[id]=checks;
   s.grades[id]=checks.length;
   return s;
  },{grade:true,refresh:false});
 });
 document.addEventListener('input',e=>{
  if(!active()||!state||state.submitted)return;
  if(e.target.id!=='ptDraft')return;
  const value=frqEditor.read(e.target),i=state.at;
  change(s=>{s.answers[i].draft=value;return s},{refresh:false});
 });
 window.addEventListener('storage',e=>{
  if(e.key!==key||!bank)return;
  const before=state;
  try{state=read()}catch{return}
  aiStudy.sync();
  if(state?.submitted&&before&&!before.submitted)ending=state.started;
  if(showing&&ending&&active()&&before?.submitted)return;
  if(page==='mock'&&(!route[1]||active()))render(!ending);
  else tick();
 });
 function mount(){
  if(!bank||offline)return;
  if(!active()&&showing){ending=null;showing=false}
  if(!state)try{state=read()}catch{return}
  const reader=active()&&$('.fe-reader');
  if(reader){
   const grid=reader.querySelector('.pt-grid');
   const session='final-'+state.started;
   if(state.submitted){
    frqEditor.restoreImages(grid);
    examTools.mountReview(grid,session,position??0)
   }else{
    P.showBattery();
    if(grid?.classList.contains('pt-frq'))frqEditor.mount(grid);
    examTools.mount({session,key:session+'-'+state.at,content:grid||$('.bb-section-review'),host:$('#exam-tool-host'),onChange:toolStatus});
    mounted=true;toolStatus();
   }
  }
  const screen=active()&&$('.fe-over');
  if(screen){
   showing=true;
   setTimeout(()=>{
    if(screen.isConnected&&active()){
     screen.outerHTML=finished();
     $('.fe-finished h1')?.focus({preventScroll:true});
    }
   },2800);
  }
  tick();
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 window.addEventListener('pageshow',()=>{
  if(!bank||offline)return;
  const before=state;
  try{state=read()}catch{return}
  if(state?.submitted&&state.student){sendScore();sendTeacher()}
  if(active()&&before&&!before.submitted&&state?.submitted){ending=state.started;render()}
  else tick();
 });
 function unmount(){
  if(!mounted)return;
  for(const modal of $$('dialog.pt-equation-dialog[open],dialog.pt-symbols[open]'))modal.close();
  mounted=false;
 }
 const blocksAI=()=>!!state&&!state.submitted&&!!state.deadline;
 // Share the single-exam lobby with Pages without loading standard forms or their history.
 const only={
   view(){
    if(route[1]==='final')return finalExam.view();
    if(localOnly&&route[1])return campus.mockClosed();
    const tr=trLevel;
    return `<div class="mock-hub">
    <div class="course-title"><h1>${tr('Mock exam','模拟考试')}</h1><a href="#guide">${tr('Exam guide','考试指南')+' 2027'}${ic('ChevronRight',17)}</a></div>
    ${finalExam.panel()}</div>`
   },
   mount(){},unmount(){},testing:()=>false,blocksAI:()=>false
 };
 return {panel,view,mount,unmount,blocksAI,only};
})();
