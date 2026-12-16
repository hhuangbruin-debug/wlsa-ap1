"""Exercise every question ID, skill link and both language bundles in a fresh browser."""

import json
from pathlib import Path

from local_practice import check_zip
from playwright.sync_api import sync_playwright

QUESTIONS = json.loads(Path("dist/local-practice/bank.json").read_text())
TOPICS = [x.split("|")[0] for x in Path("materials/topics.txt").read_text().splitlines()]
VISIT = r"""({items,topics})=>{
 const $=sel=>document.querySelector(sel), $$=sel=>Array.from(document.querySelectorAll(sel));
 let route='';
 const verify=(valid,s)=>{if(!valid)throw Error(route+' '+s)};
 function go(path) {
   route=path;
   history.replaceState(null,'','#'+path);
   window.dispatchEvent(new HashChangeEvent('hashchange'));
   verify($('main h1')?.textContent,'missing title');
   verify(!/undefined|NaN|Hard Extension|分层练习|[本]次新增 76/.test($('main').textContent),'stale label');
   verify(!/undefined|\bNaN\b/.test($('main').innerHTML),'missing attribute');
   verify(!$$('main a').some(a=>/^#(?:q\d+|f\d+|levels|drill|mock)/.test(a.hash)),'legacy link');
 }
 for(const page of ['home','practice','dashboard','guide','saved','concepts','models','formulas']){
   go(page);
   verify(document.documentElement.scrollWidth<=innerWidth+1,'page overflow');
 }
 for(const focus of ['MR','ED','TBR','QQT']){
   go('guide');
   verify($('a[href="#practice/frq/'+focus+'"]'),'guide '+focus);
   go('practice/frq/'+focus);
   verify($('[data-filter=focus]').value===focus,'focus');
   verify($$('[data-choose]').length>0,'accessible topics');
 }
 for(let i=1;i<=8;i++){
   go('u'+i);
   const units=topics.filter(x=>x[0]===String(i)).length;
   verify($$('[data-choose]').length===units,'unit links');
   go('practice/u'+i);
   verify($$('[data-choose]').length===units,'directory');
 }
 for(let i=1;i<=28;i++){
   go('m'+i);
   verify($('a[href^="#practice/topic/t"]'),'model link');
   if([1,4,7,10,13,16,19,22,25].includes(i))verify($('#lab svg'),'lab');
 }
 for(let i=1;i<=topics.length;i++){
   go('t'+i);
   verify($('[data-scale]'),'relationship');
   verify($('a[href="#practice/topic/t'+i+'"]'),'topic link');
   go('practice/topic/t'+i);
   verify($('.pt-question-title h1').textContent.includes(topics[i-1]),'starting from topic');
   verify(!$('#ptSolution')&&$('.pt-sheet img'),'fresh prompt');
 }
 for(const q of items){
   const path='practice/item/'+q.id;
   go(path);
   verify($('.pt-question-title h1').textContent.includes(q.ref),'heading');
   verify($$('.pt-sheet img').length===q.q.length&&!$('#ptSolution'),'prompt');
   verify($$('[data-option]').length===q.choices.length,'choices');
   const bank=q.src==='wb'?'Practice Book':'AP Classroom';
   const tag=$('.pt-sheet .pt-origin');
   verify(tag.textContent===bank&&tag.querySelector('.pt-source')?.textContent===bank,'bank label only');
   verify(!$('.pt-sheet-heading details')&&!tag.hasAttribute('title'),'no expandable source');
   if(q.kind==='MCQ'){
     if(['WK-45','WE-3','WG-18'].includes(q.id))verify($$('.pt-repaired li').length===4,'labels');
     if(['WK-26','WK-5','WD-8','WK-7','WD-31'].includes(q.id))verify($('.pt-repaired p'),'clarification');
     verify($$('[data-option]').map(b=>b.innerText).join('')===q.choices,'letter mismatch');
     for(const key of q.key)$('[data-option="'+key+'"]').click();
     $('[data-act="submit"]').click();
     verify($('.pt-verdict.pass'),'key');
   }else{
     verify($('#ptDraft'),'draft');
     $('[data-act="reveal"]').click();
     if(q.a.length>1&&q.positions)verify($$('#ptSolution [data-part]').length===Object.keys(q.positions).length,'parts');
   }
   verify($('#ptSolution'),'solution');
   verify($('#ptSolution .pt-source').textContent===bank,'answer bank');
   verify($('#ptSolution .pt-origin').textContent.includes('p. '+q.answerPage),'guide page');
   verify($$('#ptSolution img').length===q.a.length,'solution pages');
   if(!q.a.length)verify($('.pt-derivation p')?.textContent.length>6,'explanation');
   for(const [ref,part] of Object.entries(q.parts||{})){
     go(path+'/t'+(topics.indexOf(ref)+1));
     verify($('.pt-question-title h1').textContent.includes(ref),'focus title');
     verify(!$('#ptSolution'),'no reveal on new focus');
     verify($('.pt-sheet [data-part="'+part[0].toLowerCase()+'"]'),'focus');
     $('[data-act="reveal"]').click();
     verify($('#ptSolution .pt-target'),'rubric target');
   }
 }
 go('dashboard');
 verify($('.studyHeat'),'dashboard after large record');
 return items.length
}"""


def test(browser, lang, offline):
    errors = []
    page = browser.new_page(viewport={"width": 1440, "height": 920})
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("response", lambda r: errors.append([r.status, r.url]) if r.status >= 400 else None)
    # Each source image is decoded independently by source_regions.py. Keep this DOM
    # sweep isolated from real student data and the preview server's access log.
    page.goto(offline + "?lang=" + lang + "#practice")
    page.locator("#ptQuery").wait_for()
    page.set_default_timeout(180000)
    count = page.evaluate(VISIT, dict(items=QUESTIONS, topics=TOPICS))
    assert count == len(QUESTIONS) and not errors, (count, errors[:4])
    page.close()
    print(
        "PASS",
        lang,
        count,
        "items, all cross-links, topics, units, models and navigation",
        flush=True,
    )


if __name__ == "__main__":
    with check_zip() as offline, sync_playwright() as pw:
        with pw.chromium.launch(channel="chrome") as browser:
            for language in ("zh", "en"):
                test(browser, language, offline)
