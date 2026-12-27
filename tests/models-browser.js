// Run from the repository root with PRACTICE_URL, or PRACTICE_OFFLINE pointing to the extracted HTML.
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium, webkit } = require('playwright-core');
const models = require('../edition/materials/v3/models.json');
const offline = process.env.PRACTICE_OFFLINE;
const base = offline ? pathToFileURL(offline).href : process.env.PRACTICE_URL || 'http://127.0.0.1:8846/';

async function check(browser, lang, width) {
  const mobile = width < 600;
  const p = await browser.newPage({
    viewport: {width, height: 820}, reducedMotion: 'reduce', isMobile: mobile,
    hasTouch: mobile, offline: Boolean(offline && !process.env.WEBKIT), locale: lang === 'zh' ? 'zh-CN' : 'en-US'
  });
  // WebKit's offline emulation also blocks local file navigations. Deny HTTP(S) explicitly.
  if (offline) await p.route(/^https?:/, route => route.abort());
  p.setDefaultTimeout(9000);
  const errors = [];
  p.on('pageerror', error => errors.push(error.message));
  const find = selector => p.locator(selector);
  const rows = find('.model-row a');
  const query = find('#bookSearch');
  const saved = find('.book-trail [data-save="m64"]');
  const count = n => p.waitForFunction(n => document.querySelectorAll('.model-row').length === n, n);
  const all = Object.keys(models).length;
  try {
    await p.goto(base + '?lang=' + lang + '#models');
    await count(all);
    await find('[data-save="m1"]').click();
    await find('.book-tools a[href$="/lab"]').click();
    await count(9);
    await find('.model-row a[href="#m1"]').click();
    const control = find('#lab input[type=range]').first();
    const initial = await control.inputValue();
    const readings = await find('#lab .readings').textContent();
    await control.press(initial === await control.getAttribute('max') ? 'ArrowLeft' : 'ArrowRight');
    assert.notEqual(await find('#lab .readings').textContent(), readings);
    await find('#lab #reset').click();
    assert.equal(await control.inputValue(), initial);
    await find('.book-trail a[href="#models"]').click();
    await count(all);
    if (mobile) await find('#bookUnit').selectOption('u4');
    else await find('[data-chapter="u4"]').click();
    await count(Object.values(models).filter(m => m.ref.startsWith('4.')).length);
    for (const [term, id] of [['shell theorem','m74'], ['弹道摆','m64'], ['ballistic pendulum','m64']]) {
      await query.fill(term);
      await find('.model-row a[href="#' + id + '"]').waitFor();
    }
    await query.fill('no-such-model-987');
    await find('.book-none').waitFor();
    assert.equal(await rows.count(), 0);
    await query.fill(lang === 'en' ? '弹道摆' : 'ballistic pendulum');
    await find('.model-row a[href="#m64"]').click();
    await saved.click();
    await p.reload();
    await saved.waitFor();
    assert.equal(await saved.getAttribute('aria-pressed'), 'true');
    for (const i of [0, 1]) {
      const button = find('.book-figure[data-illustration="' + i + '"]');
      const zoom = find('dialog[open] .book-zoom img');
      await button.click();
      await zoom.evaluate(img => img.decode());
      assert.equal(await zoom.getAttribute('alt'), await button.locator('img').getAttribute('alt'));
      assert((await zoom.getAttribute('alt')).length > 10);
      await find('.book-zoom [data-do="close"]').click();
    }
    await find('.book-transfer summary').click();
    await find('.book-transfer[open] p').waitFor();
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

    const topic = await find('.book-end .actions a[href^="#practice/topic/"]').getAttribute('href');
    const target = '#' + topic.split('/').pop();
    await find('.book-more a[href="' + target + '"]').click();
    await find('.is-concept .book-more a[href="#m64"]').click();
    await saved.waitFor();
    const other = lang === 'en' ? 'zh' : 'en';
    await find('[data-do="language"]:visible').first().click();
    await p.waitForFunction(lang => document.documentElement.lang.startsWith(lang) &&
      document.querySelector('.book-trail [data-save="m64"]'), other);
    assert((await find('.book-lead h1').textContent()).endsWith(models.m64[other].name));
    assert.equal(await saved.getAttribute('aria-pressed'), 'true');
    await saved.click();
    await find('.book-trail a[href="#models"]').click();
    await count(all);
    assert.equal(await find('[data-save="m1"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await find('[data-save="m64"]').getAttribute('aria-pressed'), 'false');
    await find('[data-do="search"]:visible').first().click();
    await find('#term').fill('banked turn');
    await find('#results a[href="#m46"]').click();
    await find('.book-trail [data-save="m46"]').waitFor();
    await find('.book-end .actions a[href^="#practice/topic/"]').click();
    await find('.pt-navigator').waitFor();
    assert.equal(await p.evaluate(() => document.body.dataset.screen), 'practice');
    assert.deepEqual(errors, []);
    console.log('PASS model filters, lab, search, bookmarks, zoom, transfer, topic and practice', lang, width);
  } finally {
    await p.close();
  }
}

(async () => {
  const browser = process.env.WEBKIT ? await webkit.launch() : await chromium.launch({channel: 'chrome'});
  try {
    for (const lang of ['en', 'zh']) for (const width of [1280, 375]) await check(browser, lang, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
