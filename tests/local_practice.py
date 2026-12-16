"""Browser checks against a loopback preview and a freshly extracted local ZIP."""

import json
import os
import zipfile
from contextlib import contextmanager
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import expect, sync_playwright

BASE = "http://127.0.0.1:8127/"
WORK = Path(".local-physics/qa")
WORK.mkdir(exist_ok=True, parents=True)
bank = json.loads(Path("dist/local-practice/bank.json").read_text())
byid = {q["id"]: q for q in bank}
prefix = "wlsa-ap1-practice-v1-"


@contextmanager
def check_zip():
    with TemporaryDirectory(dir=WORK) as out:
        yield unpack(Path(out))


def unpack(target):
    with zipfile.ZipFile("dist/AP_Physics_1_2027.zip") as z:
        assert z.testzip() is None
        paths = {"local-practice/slices/" + x[0] + ".webp" for q in bank for x in q["q"] + q["a"]}
        assert paths == {s for s in z.namelist() if s.endswith(".webp")}
        assert not any("workbook1.pdf" in n or "TB_" in n or "SG_" in n for n in z.namelist())
        z.extractall(target)
    print("ZIP verified:", len(paths), "original page regions", flush=True)
    return (target / "AP_Physics_1_Henry_Huang.html").resolve().as_uri()


def flow(browser, engine, base, lang, width, offline=False):
    errors = []
    remotes = []
    ctx = browser.new_context(viewport=dict(width=width, height=895), accept_downloads=True)
    p = ctx.new_page()
    p.set_default_timeout(5000)
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("response", lambda r: errors.append([r.status, r.url]) if r.status >= 400 else None)
    p.on(
        "request",
        lambda r: remotes.append(r.url)
        if r.url.startswith("http") and (offline or not r.url.startswith(BASE))
        else None,
    )
    if offline:
        # WebKit's offline switch also refuses file: navigations. Deny HTTP(S)
        # instead, and separately assert that the page issued no network requests.
        if engine == "WebKit":
            ctx.route("http*://**/*", lambda route: route.abort())
        else:
            ctx.set_offline(True)

    def go(route):
        p.goto(base + "?lang=" + lang + "#" + route)
        p.wait_for_function("document.querySelector('main h1')!==null")

    def loc(s):
        return p.locator(s).first

    def click(s):
        loc(s + ":visible").click()

    def act(a):
        click('[data-act="' + a + '"]')

    def image(selector=".pt-sheet img"):
        loc(selector).scroll_into_view_if_needed()
        p.wait_for_function(
            "s=>{const el=document.querySelector(s);return el?.complete && el.naturalWidth>0}",
            arg=selector,
        )

    def current():
        if "#practice/item/" in p.url:
            return p.url.split("#practice/item/")[1].split("/")[0]
        return loc(".pt-work").get_attribute("data-question")

    def answer(ok=True):
        q = byid[current()]
        assert q["kind"] == "MCQ"
        for letter in (
            q["key"]
            if ok
            else "".join(x for x in q["choices"] if x not in q["key"])[: len(q["key"])]
        ):
            click('[data-option="' + letter + '"]')
        act("submit")
        expect(loc(".pt-verdict." + ("pass" if ok else "miss"))).to_be_visible()
        assert loc(".pt-options-row").locator("button:disabled").count() == len(q["choices"])

    def visible():
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"), (
            engine,
            p.url,
            width,
            p.evaluate("document.documentElement.scrollWidth"),
        )
        text = p.locator("main").inner_text()
        assert "undefined" not in text and "NaN" not in text and "Hard Extension" not in text

    try:
        go("practice")
        expect(loc("[data-unit]")).to_be_visible()
        assert p.locator(".pt-banks button span").all_text_contents() == ["1,851", "1,525", "326"]
        for src, count, mcq, frq in (("cb", "1,525", "1,349", "176"), ("wb", "326", "282", "44")):
            click("[data-bank=" + src + "]")
            expect(loc("#ptTotals")).to_contain_text(count)
            for kind, n in (("MCQ", mcq), ("FRQ", frq), ("", count)):
                click('[data-kind="' + kind + '"]')
                expect(loc("#ptTotals")).to_contain_text(n)
            visible()
        click('[data-unit="8"]')
        expect(loc("[data-act=allSources]")).to_be_visible()
        act("allSources")
        expect(loc(".pt-code")).to_contain_text("8.1")
        click('[data-unit="1"]')
        assert p.locator("[data-unit]").count() == 8
        assert p.locator("[data-choose]").count() == 5
        visible()
        loc("#ptQuery").fill("牛二")
        assert p.locator("[data-choose]").count() == 1
        assert "2.5" in loc(".pt-code").inner_text()
        loc("#ptQuery").fill("projectile")
        assert "1.5" in loc(".pt-code").inner_text()
        loc("#ptQuery").fill("bogusXYZ")
        expect(loc(".pt-none")).to_be_visible()
        act("clear")
        loc("#ptQuery").fill("2.7")
        loc("#ptQuery").press("Enter")
        image()
        q = byid[current()]
        assert q["ref"] == "2.7" and q["kind"] == "MCQ"
        visible()
        assert not p.locator("#ptSolution").count()
        act("zoom")
        expect(loc("dialog.pt-viewer")).to_be_visible()
        click('dialog [data-do="close"]')
        click("[data-star]")
        answer(False)
        if q["a"]:
            image("#ptSolution img")
        act("next")
        assert byid[current()]["ref"] == "2.7" and current() != q["id"]
        image()
        step = current()
        click(".pt-learn")
        expect(loc('main [href="#practice/round"]')).to_be_visible()
        click('main [href="#practice/round"]')
        image()
        assert current() == step
        click(".pt-back")
        expect(loc('[href="#practice/round"]')).to_be_visible()
        click('[href="#practice/round"]')
        expect(loc(".pt-question-title")).to_be_visible()
        assert current() == step
        if not offline:
            click('[data-do="language"]')
            p.wait_for_function(
                "l=>document.documentElement.lang.startsWith(l)", arg="en" if lang == "zh" else "zh"
            )
            image()
            assert current() == step
        if len(byid[step]["key"]) == 1:
            p.keyboard.press(byid[step]["key"])
            p.keyboard.press("Enter")
            expect(loc(".pt-verdict.pass")).to_be_visible()
        else:
            answer()
        act("finish")
        expect(loc(".pt-summary")).to_be_visible()
        visible()
        click('main [href="#practice/wrong"]')
        expect(loc(".pt-item")).to_be_visible()
        act("review")
        image()
        assert current() == q["id"]
        answer()
        act("next")
        expect(loc(".pt-summary")).to_be_visible()
        go("dashboard")
        expect(loc(".studyHeat")).to_be_visible()
        visible()
        assert "100%" not in loc(".studyNums").inner_text()
        if not offline:
            with p.expect_download(timeout=4000) as response:
                click("[data-report]")
            path = response.value.path()
            csv = Path(path).read_text(encoding="utf-8-sig")
            assert all(value in csv for value in (q["id"], q["questionPdf"], q["guidePdf"]))
        expect(loc(".studyRow .pt-source")).to_be_visible()
        go("saved")
        expect(loc(".pt-bookmarks")).to_be_visible()
        click(".pt-bookmarks a")
        image()
        click(".pt-star")
        go("practice")
        click("[data-bank=wb]")
        expect(loc("#ptTotals")).to_contain_text("326")
        act("filters")
        loc("[data-filter=level]").select_option("1")
        click("[data-kind=MCQ]")
        click("[data-choose]")
        image()
        q = byid[current()]
        assert q["src"] == "wb" and q["level"] == 1 and q["kind"] == "MCQ"
        answer()
        image("#ptSolution img")
        go("practice/frq")
        expect(loc("[data-kind=FRQ]")).to_have_attribute("aria-pressed", "true")
        click("[data-choose]")
        image()
        assert byid[current()]["kind"] == "FRQ" and byid[current()]["src"] == "wb"
        assert not p.locator("#ptSolution").count()
        loc("#ptDraft").fill("<b>F = ma</b> Δx")
        p.reload()
        expect(loc("#ptDraft")).to_have_value("<b>F = ma</b> Δx")
        act("reveal")
        image("#ptSolution img")
        act("miss")
        expect(loc(".pt-verdict.miss")).to_be_visible()
        visible()
        go("practice/bank/all")
        expect(loc('[data-bank=""]')).to_have_attribute("aria-pressed", "true")
        go("practice/item/M13-77")
        image()
        q = byid["M13-77"]
        click("[data-option=" + q["key"][0] + "]")
        assert loc("[data-act=submit]").is_disabled()
        click("[data-option=" + q["key"][1] + "]")
        act("submit")
        expect(loc(".pt-verdict.pass")).to_be_visible()
        act("retry")
        assert not p.locator("#ptSolution").count()
        go("practice/item/P1MCQ-3")
        image()
        assert not p.locator("#ptSolution").count()
        assert p.locator("[data-option]").count() == 4
        go("practice/item/WK-51")
        image()
        assert p.locator("[data-option]").count() == 5
        # Selecting a later part on a multi-focus prompt must go to its own rubric.
        go("practice/item/F1-1/t2")
        click(".pt-sheet [data-part=c]")
        act("reveal")
        expect(loc("#ptSolution [data-part=c]")).to_have_attribute("aria-pressed", "true")
        expect(loc("#ptSolution [data-part=b]")).to_have_attribute("aria-pressed", "false")
        click("#ptSolution [data-part=b]")
        act("prompt")
        expect(loc(".pt-sheet [data-part=b]")).to_have_attribute("aria-pressed", "true")
        go("practice/item/F8-6/t41")
        expect(loc("main h1")).to_contain_text("8.2")
        assert not p.locator("#ptSolution").count()
        click(".pt-sheet [data-part=c]")
        assert 45 < loc(".pt-sheet .pt-target").bounding_box()["y"] < 850
        act("reveal")
        assert 45 < loc("#ptSolution .pt-target").bounding_box()["y"] < 850
        act("prompt")
        assert 45 < loc(".pt-sheet .pt-target").bounding_box()["y"] < 850
        act("miss")
        go("practice/wrong")
        row = '.pt-item:has(a[href="#practice/item/F8-6/t41"])'
        expect(loc(row)).to_be_visible()
        # The same stem can have more than one unfinished topic, even after
        # a correction on one of them.
        go("practice/item/F8-6/t10")
        expect(loc("main h1")).to_contain_text("2.5")
        act("reveal")
        act("miss")
        go("practice/wrong")
        second = '.pt-item:has(a[href="#practice/item/F8-6/t10"])'
        expect(loc(row)).to_be_visible()
        expect(loc(second)).to_be_visible()
        click(second + " a")
        act("reveal")
        act("pass")
        go("practice/wrong")
        expect(loc(row)).to_be_visible()
        expect(loc(second)).to_be_visible()
        click(row + " button[data-star]")
        go("saved")
        expect(loc(".pt-bookmarks " + row)).to_be_visible()
        click(row + " a")
        expect(loc("main h1")).to_contain_text("8.2")
        assert not p.locator("#ptSolution").count()
        go("guide")
        click('a[href="#practice/frq/ED"]')
        expect(loc("[data-filter=focus]")).to_have_value("ED")
        click("[data-choose]")
        assert byid[current()]["focus"] == "ED"
        visible()
        go("practice/item/M31-7")
        assert not p.locator(".pt-derivation").count()
        answer()
        expect(loc(".pt-derivation")).to_contain_text(
            "本站解析" if lang == "zh" else "Site explanation"
        )
        go("practice/item/M13-71")
        image()
        answer()
        expect(loc(".pt-derivation math")).to_be_visible()
        click(".pt-derivation details summary")
        image("#ptSolution img")
        go("practice/item/WE-3")
        expect(loc(".pt-repaired ol li:last-child")).to_have_text("zero")
        answer()
        go("practice/item/WD-8")
        assert p.locator("[data-option]").all_text_contents() == ["A", "B", "D", "E"]
        answer()
        go("practice/item/M24-15")
        expect(loc(".pt-setup")).to_contain_text("roughness")
        go("practice/item/M51-20")
        image()
        assert p.locator(".pt-sheet img").count() >= 2
        go("practice/u8")
        p.wait_for_function(
            "()=>{const b=document.querySelector('[data-unit=\\\"8\\\"]');return b&&b.getBoundingClientRect().left>0&&b.getBoundingClientRect().right<=innerWidth}"
        )
        click('[data-unit="8"]')
        assert "8.1" in loc(".pt-code").inner_text()
        visible()
        for r in ["levels/t3/1", "q1", "f16", "drill/t4/3", "practice/new"]:
            go(r)
            expect(loc("#ptQuery")).to_be_visible()
        for r in [
            "home",
            "concepts",
            "u1",
            "t1",
            "models",
            "m1",
            "m2",
            "formulas",
            "guide",
            "saved",
            "dashboard",
        ]:
            go(r)
            visible()
            if r == "m1":
                expect(loc("#lab")).to_be_visible()
                slider = loc("#lab input[type=range]")
                slider.focus()
                slider.press("ArrowRight")
                assert p.locator("#lab svg").count()
            if r == "t1":
                slider = loc("[data-scale]")
                slider.focus()
                slider.press("ArrowRight")
                assert "1.05" in loc(".scaler output").inner_text()
        assert not errors, errors[:5]
        assert not remotes, remotes[:3]
        print("PASS", engine, lang, width, "offline" if offline else "HTTP", flush=True)
    except Exception:
        print("ERROR", engine, width, p.url, errors[:6], remotes[:2], flush=True)
        p.screenshot(path=WORK / "fail.png")
        raise
    finally:
        ctx.close()


def bank_switching(browser, base):
    """Switch with unfinished rounds and verify that a review never leaks across banks."""
    p = browser.new_page(viewport={"width": 390, "height": 844})
    p.set_default_timeout(5000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    first, second = {}, {}
    names = {"cb": "AP Classroom", "wb": "Practice Book"}

    def pick_bank(src):
        b = p.locator(f'[data-bank="{src}"]')
        b.click()
        expect(b).to_have_attribute("aria-pressed", "true")

    def item(src):
        expect(p.locator(".pt-sheet .pt-source")).to_have_text(names[src])
        ident = p.locator(".pt-work").get_attribute("data-question")
        q = byid[ident]
        assert (q["src"] == "wb") == (src == "wb")
        return q

    for src in ("wb", "cb"):
        p.goto(base + "?lang=zh#practice/bank/" + src)
        expect(p.locator("[data-bank=" + src + "]")).to_have_attribute("aria-pressed", "true")
        p.locator("[data-act=auto]").click()
        q = first[src] = item(src)
        expect(p.locator(".pt-sheet .pt-origin")).to_have_text(names[src])
        expect(p.locator(".pt-sheet-heading details")).to_have_count(0)
        p.locator(".pt-star").click()
        wrong = [x for x in q["choices"] if x not in q["key"]][: len(q["key"])]
        for letter in wrong:
            p.locator("[data-option=" + letter + "]").click()
        p.locator("[data-act=submit]").click()
        expect(p.locator(".pt-verdict.miss")).to_be_visible()
        p.locator("[data-act=next]").first.click()
        second[src] = item(src)
        assert second[src]["id"] != first[src]["id"]
        p.locator(".pt-back").click()
    for src in ("wb", "cb"):
        pick_bank(src)
        p.reload()
        p.locator('main [href="#practice/round"]').click()
        assert item(src)["id"] == second[src]["id"]
        p.locator(".pt-back").click()
    for route in ("saved", "practice/wrong"):
        p.goto(base + "?lang=en#" + route)
        for src in ("", "cb", "wb"):
            pick_bank(src)
            expect(p.locator(".pt-item")).to_have_count(1 if src else 2)
            if src:
                expect(p.locator(".pt-item .pt-source")).to_have_text(names[src])
                expect(p.locator(".pt-item a")).to_have_attribute(
                    "href", "#practice/item/" + first[src]["id"]
                )
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    p.locator("[data-act=review]").click()
    assert item("wb")["id"] == first["wb"]["id"]
    assert not errors, errors
    p.close()
    print(
        "PASS bank selection, independent rounds, source labels, bookmarks and review", flush=True
    )


def diagnostic(browser):
    p = browser.new_page()
    p.set_default_timeout(4000)
    p.goto(BASE + "?lang=zh#practice")
    p.locator("[data-act=auto]").click()
    seen = set()
    for j in range(5):
        p.locator(".pt-options-row").wait_for()
        q = byid[p.evaluate("JSON.parse(localStorage.getItem('" + prefix + "round')).current.id")]
        assert q["ref"] not in seen and q["kind"] == "MCQ"
        seen.add(q["ref"])
        for letter in q["key"]:
            p.locator("[data-option=" + letter + "]").click()
        p.locator("[data-act=submit]").click()
        p.locator("[data-act=next]").first.click()
    p.locator(".pt-summary").wait_for()
    assert "5 / 5" in p.locator(".pt-summary").inner_text()
    p.close()
    p = browser.new_page()
    p.goto(BASE + "?lang=zh#practice/topic/t3")
    for j in range(3):
        p.locator(".pt-options-row").wait_for()
        q = byid[p.evaluate("JSON.parse(localStorage.getItem('" + prefix + "round')).current.id")]
        assert q["ref"] == "1.3"
        for letter in q["key"]:
            p.locator("[data-option=" + letter + "]").click()
        p.locator("[data-act=submit]").click()
        p.locator("[data-act=next]").first.click()
    p.locator(".pt-summary").wait_for()
    assert "已达标" in p.locator(".pt-summary").inner_text()
    p.close()
    p = browser.new_page()
    p.goto(BASE + "?lang=zh#practice/auto")
    get_round = "JSON.parse(localStorage.getItem('" + prefix + "round'))"
    initial = p.evaluate(get_round + ".current")
    p.locator("[data-act=known]").click()
    replacement = p.evaluate(get_round + ".current")
    assert initial["ref"] != replacement["ref"]
    assert not p.evaluate(get_round + ".steps.length")
    p.locator("[data-restore]").click()
    assert initial == p.evaluate(get_round + ".current")
    p.locator("[data-act=known]").click()
    p.reload()
    assert replacement == p.evaluate(get_round + ".current")
    p.locator("[data-act=finish]").click()
    p.locator(".pt-summary [data-restore]").wait_for()
    assert not p.evaluate(
        "JSON.parse(localStorage.getItem('wlsa-ap1-sources-log-v1'))?.events.length || 0"
    )
    p.goto(BASE + "?lang=zh#practice")
    p.locator("#ptQuery").fill(initial["ref"])
    expect(p.locator(".pt-status").first).to_have_text("已标掌握")
    p.close()
    print(
        "PASS diagnostic: five distinct topics, targeted mastery, automatic stop, bypass and undo",
        flush=True,
    )


if __name__ == "__main__":
    with check_zip() as offline, sync_playwright() as pw:
        with pw.chromium.launch(channel="chrome") as b:
            flow(b, "Chrome", BASE, "zh", 1440)
            flow(b, "Chrome", BASE, "en", 390)
            flow(b, "Chrome", offline, "zh", 1390, True)
            diagnostic(b)
            bank_switching(b, BASE)
        if "WEBKIT_PATH" in os.environ or Path(pw.webkit.executable_path).exists():
            with pw.webkit.launch(executable_path=os.environ.get("WEBKIT_PATH")) as b:
                flow(b, "WebKit", BASE, "en", 1280)
                flow(b, "WebKit", offline, "en", 1280, True)
                bank_switching(b, offline)
