// These two examples are authored in the formal notes. Keep the edition-10
// diagrams and surrounding lesson intact, including other examples on the page.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {parseFragment} = require('parse5');
const katex = require('katex');

const revisions = new Map([
  ['ch4-impulse-graphs', 5],
  ['ch4-center-mass-explosion', 13],
]);

function updateMomentumExample(page) {
  const number = revisions.get(page.id);
  if (!number) return;
  const id = 'example-4-' + number;
  const title = 'Example 4.' + number;
  const notes = fs.readFileSync(path.join(__dirname, '../../Formal Style Revision Notes/04-linear-momentum.md'), 'utf8');
  const source = notes.split('<!-- ' + id + ' -->')[1]?.split('<!-- /' + id + ' -->');
  if (source?.length !== 2) throw Error('Missing boundaries for ' + id);
  const fragment = parseFragment(page.html, {sourceCodeLocationInfo: true});
  const node = fragment.childNodes.find(n => n.attrs?.some(a => a.name === 'id' && a.value === id));
  const {startOffset, endOffset} = node.sourceCodeLocation;
  const archived = page.html.slice(startOffset, endOffset);
  const figure = archived.match(/<figure\b[^>]*>[\s\S]*?<\/figure>/)?.[0];

  const html = execFileSync('pandoc', ['-f', 'markdown-smart', '-t', 'html5', '--katex', '--wrap=none'], {
    input: source[0], encoding: 'utf8',
  }).replace('<ol type="A">', '<ol class="mcq-options" type="A">');
  const [question, answer] = html.split('<p><strong>Answer:</strong></p>');
  if (!answer || !!figure !== question.includes('<blockquote>')) throw Error('Invalid prompt for ' + id);
  const body = '<div class="worked" id="' + id + '"><h3><span class="example-number">' + title +
    '</span></h3><div class="example-question"><span class="example-label">Question</span>' +
    question.replace(/<blockquote>[\s\S]*?<\/blockquote>/, () => figure) +
    '</div><div class="example-answer"><span class="example-label">Model Answer</span>' + answer + '</div></div>';
  const math = /<span class="math display">([\s\S]*?)<\/span>/g;
  const rendered = body.replace(math, (_, tex) =>
    katex.renderToString(tex.trim(), {displayMode:true, strict:'error'}));
  page.html = page.html.slice(0, startOffset) + rendered + page.html.slice(endOffset);

  // Index the same wording and TeX, without the KaTeX layout or the compact answer.
  const text = body.replace(math, (_, tex) => '\\[' + tex.trim() + '\\]')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const start = page.searchText.indexOf(title + ' Question');
  const next = page.searchText.indexOf(' Examiner Tips and Tricks', start);
  if (start < 0) throw Error('Missing search entry for ' + id);
  page.searchText = page.searchText.slice(0, start) + text + (next < 0 ? '' : page.searchText.slice(next));
}

module.exports = updateMomentumExample;
