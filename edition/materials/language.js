'use strict';
const languageKey = 'wlsa-ap1-language';
const requested = new URL(location.href).searchParams.get('lang');
let preferred;
try { preferred = localStorage.getItem(languageKey); } catch {}
// Browser chrome and lesson text can have different languages.
const browserEnglish = !/^zh(?:-|$)/i.test(globalThis.navigator?.language || 'en');
const isEnglish = ['en','zh'].includes(requested) ? requested==='en' :
 ['en','zh'].includes(preferred) ? preferred==='en' : browserEnglish;
if (isEnglish) {
 document.documentElement.lang = 'en';
 document.querySelector('dialog').setAttribute('aria-label','Site search');
 document.querySelector('meta[name="description"]').content =
  'AP Physics 1 review by Henry Huang, WLSA Shanghai Academy. Concepts, equations, interactive models and topic-based practice.';
}
const skipLink = document.querySelector('.skip-link');
if (skipLink) {
 if (isEnglish) skipLink.textContent = 'Skip to main content';
 skipLink.onclick = () => {
  const main = document.getElementById('main-content');
  main.focus({preventScroll:true});
  main.scrollIntoView({block:'start'});
 };
}
function switchLanguage(){
 const url = new URL(location.href);
 const next = isEnglish ? 'zh' : 'en';
 try { localStorage.setItem(languageKey,next); } catch {}
 url.searchParams.set('lang',next);
 location.replace(url.href);
}


function reviewHandbook(){
 const file='AP_Physics_1_Bilingual_Reference.pdf';
 const parts=isEnglish?['Equations','Principles','FRQ comparisons','Graphs & experiments']:['公式与条件','基本原理','FRQ 数学表达','图像与实验论证'];
 return `<section class="reviewBook">
 <div><strong>${isEnglish?'Bilingual review guide · Equations & FRQ writing':'中英双语复习手册 · 公式与 FRQ 表达'}</strong>
 <p>${isEnglish?'Before you practice, check when each equation applies. Then justify your choice of principle in English.':'做题前先核对公式的适用条件，再试着用英文解释为什么能用这条物理原理。'}</p>
 <div>${[2,6,7,8].map((n,i)=>`<a target="_blank" rel="noopener" href="${file}#page=${n}">${parts[i]} <small>p. ${n}</small></a>`).join('')}</div></div>
 <a class="btn blue" target="_blank" rel="noopener" href="${file}">${isEnglish?'Open PDF · 8 pages':'打开手册 · 8 页 PDF'} ↗</a></section>`
}

function classicLink(route,label){
 const target=typeof embedded==='undefined'?'classic/':'classic/AP_Physics_1_Henry_Huang.html';
 return '<a class="btn quiet" href="'+target+'?lang='+(isEnglish?'en':'zh')+'#'+route+'">'+label+' ↗</a>'
}
function classicMenu(){
 return '<div class="actions originalLinks">'+classicLink('practice',isEnglish?'Original questions':'原创题库')+classicLink('levels/t1/0',isEnglish?'Tiered practice':'分层练习')+classicLink('dashboard',isEnglish?'Study record':'学习记录')+'</div>'
}
