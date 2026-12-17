// Build-time only. Keep one MathML tree per expression. The output is
// embedded in the typed question bank for both web and offline use.
const fs = require('node:fs');
const katex = require('katex');
require('katex/contrib/mhchem');

function render(tex) {
  // The workbook uses upright roman text for its physical units.
  const formula = tex.replace(/\\mathrm\{([^{}]+)\}/g, (match, unit) =>
    '\\pu{' + unit.replace(/\\cdot\s*/g, '*').replace(/\\,/g, ' ') + '}');
  const html = katex.renderToString(formula, {
    output: 'mathml', throwOnError: true, strict: 'error', trust: false
  });
  const body = html.match(/<semantics>(.*?)<annotation/s)?.[1];
  if (!body || /<merror|<math\b/.test(body)) throw Error('Invalid MathML for ' + tex);
  return body;
}
if (require.main === module) {
  const expressions = JSON.parse(fs.readFileSync(0, 'utf8'));
  process.stdout.write(JSON.stringify(Object.fromEntries(expressions.map(t => [t,render(t)]))));
}
module.exports = render;
