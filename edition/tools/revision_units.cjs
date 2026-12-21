// The archived notes sometimes marked unit symbols as emphasis. Units are
// upright; physical variables remain italic. Apply only recognizable units or
// quantities, never a bare italic symbol in an equation or definition.
const {parseFragment} = require('parse5');
function unitTypography(html) {
  const unit = '(?:rad|kg|cm|mm|km|ms|Hz|Pa|kPa|N|J|W|m|s)';
  const italicUnit = `<em>(${unit})</em>`;
  const compound = new RegExp(`${italicUnit}((?:\\s*[·⋅/]\\s*${italicUnit})+)`, 'g');
  html = html.replace(compound, match => match.replace(/<\/?em>/g, '').replace(/\s*([·⋅/])\s*/g, '$1'));
  // A number and its unit are sometimes emphasized together in the archive.
  html = html.replace(new RegExp(`<em>([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)\\s+${unit})</em>\\s*/\\s*<em>(${unit})</em>`, 'g'), '$1/$2');
  html = html.replace(new RegExp(`<em>([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)\\s+${unit})</em>`, 'g'), '$1');
  html = html.replace(new RegExp(`(\\b(?:in|measured in|units? of)\\s+)${italicUnit}`, 'g'), '$1$2');
  // Restrict OCR corrections to prose, never KaTeX markup or its source.
  const edits = [];
  function visit(node, math = false) {
    math ||= node.attrs?.some(a => a.name === 'class' && /(?:^|\s)katex(?:-display)?(?:\s|$)/.test(a.value));
    if (!math && node.nodeName === '#text' && node.sourceCodeLocation) {
      const {startOffset, endOffset} = node.sourceCodeLocation;
      const before = html.slice(startOffset, endOffset);
      const after = before.replace(/\b(rad|m)\/s2\b/g, '$1/s²');
      if (before !== after) edits.push([startOffset, endOffset, after]);
    }
    for (const child of node.childNodes || []) visit(child, math);
  }
  visit(parseFragment(html, {sourceCodeLocationInfo: true}));
  for (const [start, end, replacement] of edits.reverse()) html = html.slice(0, start) + replacement + html.slice(end);
  return html;
}
module.exports = unitTypography;
