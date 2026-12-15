'use strict';
const languageKey = 'wlsa-ap1-language';
const requested = new URL(location.href).searchParams.get('lang');
let preferred;
try { preferred = localStorage.getItem(languageKey); } catch {}
const isEnglish = (['en','zh'].includes(requested) ? requested : preferred) === 'en';
if (isEnglish) {
 document.documentElement.lang = 'en';
 document.querySelector('dialog').setAttribute('aria-label','Site search');
 document.querySelector('meta[name="description"]').content =
  'AP Physics 1 review by Henry Huang, WLSA Shanghai Academy. Concepts, equations, interactive models and original practice questions.';
}
function switchLanguage(){
 const url = new URL(location.href);
 const next = isEnglish ? 'zh' : 'en';
 try { localStorage.setItem(languageKey,next); } catch {}
 url.searchParams.set('lang',next);
 location.replace(url.href);
}

