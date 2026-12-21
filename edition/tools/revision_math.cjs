// Rebuild the archived KaTeX 0.16 markup with the same renderer as the editor.
// Splice only the formula ranges so the surrounding textbook HTML stays exact.
const fs = require('node:fs');
const {parseFragment} = require('parse5');
const katex = require('katex');
const {motionTex, searchNotation, solutionText} = require('./revision_notation.cjs');
const unitTypography = require('./revision_units.cjs');

function findAnnotation(node) {
  if (node.tagName === 'annotation' &&
      node.attrs.some(a => a.name === 'encoding' && a.value === 'application/x-tex')) return node;
  for (const child of node.childNodes || []) {
    const match = findAnnotation(child);
    if (match) return match;
  }
}

function mapFormulas(html, render) {
  if (!html.includes('class="katex"')) return html;
  const parts = [];
  let cursor = 0;
  function visit(node) {
    const cls = node.attrs?.find(a => a.name === 'class')?.value;
    if (node.tagName === 'span' && (cls === 'katex' || cls === 'katex-display')) {
      const {startOffset, endOffset} = node.sourceCodeLocation;
      const displayMode = cls === 'katex-display';
      const annotation = findAnnotation(node);
      if (!annotation)
        throw Error('Missing textbook formula source at offset ' + startOffset);
      const tex = annotation.childNodes.map(n => n.value).join('');
      parts.push(html.slice(cursor, startOffset), render(tex, {displayMode}));
      cursor = endOffset;
      return;
    }
    node.childNodes?.forEach(visit);
  }
  visit(parseFragment(html, {sourceCodeLocationInfo: true}));
  return parts.join('') + html.slice(cursor);
}

if (require.main === module) {
  // Keep supplemental answers separate from the archived text and search index.
  const updateMomentumExample = require('./revision_momentum.cjs');
  const working = require('../materials/v3/revision-working.json');
  const chapters = JSON.parse(fs.readFileSync(0, 'utf8'));
  for (const chapter of chapters) for (const page of chapter.pages) {
    page.html = mapFormulas(unitTypography(solutionText(page.id, page.html)), (tex, options) =>
      katex.renderToString(motionTex(chapter.id, tex, page.id), options));
    page.searchText = searchNotation(chapter.id, page.searchText, page.id);
    if (chapter.id === '4') updateMomentumExample(page);
    for (const [, id] of page.html.matchAll(/class="worked" id="([^"]+)"/g)) {
      // An empty list explicitly marks an MCQ or a purely qualitative example.
      if (!Array.isArray(working[id])) throw Error('Unreviewed working for ' + id);
      if (!working[id].length) continue;
      (page.working ??= {})[id] = working[id];
    }
  }
  process.stdout.write(JSON.stringify(chapters));
}
module.exports = mapFormulas;
