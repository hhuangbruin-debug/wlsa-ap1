const fs = require('node:fs');
const katex = require('katex');
require('katex/contrib/mhchem');

const formulas = JSON.parse(fs.readFileSync(0, 'utf8'));
for (const [key, tex] of Object.entries(formulas)) {
  const html = katex.renderToString(tex, {output:'html', throwOnError:true, trust:false,
    displayMode:true, strict:'ignore'});
  const start = html.indexOf('<span class="katex-html"');
  if (start < 0 || !html.includes('class="sqrt"') && !html.includes(' sqrt"'))
    throw Error('Missing radical for ' + key);
  formulas[key] = html.slice(start, -'</span></span>'.length);
}
process.stdout.write(JSON.stringify(formulas));
