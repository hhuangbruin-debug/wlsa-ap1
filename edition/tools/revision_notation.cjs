// Corrections to the frozen edition-10 solutions. Scope them by page so
// shared symbols elsewhere in the textbook retain their original meaning.
const raw = String.raw;
const solutionTex = {
  'ch5-massive-pulley': new Map([
    [raw`T R=I a`, raw`TR=I\alpha`],
    [raw`a\,=\,\frac{m_{\mathcal C}}{\displaystyle m\,+\,\frac{1}{2}\,M}`, raw`a=\frac{mg}{m+\tfrac12 M}`],
  ]),
  'ch6-work-from-graphs': new Map([
    [raw`P_{\mathrm{avg}}=\frac{W}{\Delta t}\,=\,\frac{\tau\Delta\,\theta}{\Delta\,t}\,=\,\frac{\,I\alpha\,\Delta\,\theta}{\Delta\,t}`, raw`\bar P_{\rm wheel}=\frac{W}{t}=\frac{\tau\Delta\theta}{t}`],
    [raw`{\mathcal{O}}_{0}`, raw`\omega_f`],
    [raw`\omega\,=\,\omega_{0}\,+\,\alpha l`, raw`\omega_f=\omega+\alpha t`],
    [raw`\Delta\,\theta=\,\frac{1}{2}\bigl(\omega_{0}\,+\,\omega\bigr)t`, raw`\Delta\theta=\tfrac12(\omega+\omega_f)t`],
    [raw`{p}_{\mathrm{avg}}=\frac{I\alpha\Delta\theta}{\Delta t}`, raw`\bar P_{\rm wheel}=\frac{I\alpha\Delta\theta}{t}`],
    [raw`P_{\mathrm{{avg}}}={\frac{I\!\!(-{\frac{\omega}{t}})\!\!({\frac{1}{2}}\,\omega t)}{t}}`, raw`\bar P_{\rm wheel}=\frac{I(-\omega/t)(\omega t/2)}{t}`],
    [raw`P_{\mathrm{avg}}=-\frac{I\omega^2}{2\Delta t}`, raw`\bar P_{\rm wheel}=\frac{\Delta K_{\rm rot}}{t}=-\frac{I\omega^2}{2t}`],
    [raw`P_{\mathrm{avg}}=\frac{\Delta K_{\mathrm{rot}}}{\Delta t}=\frac{I\omega^{2}}{2\Delta t}`, raw`\bar P_{\rm dissipated}=-\bar P_{\rm wheel}=\frac{I\omega^2}{2t}`],
  ]),
};

function solutionText(pageId, text) {
  if (pageId !== 'ch6-work-from-graphs') return text;
  return text.replace(
    'The negative sign shows that energy is removed from the wheel, so the average',
    'The braking torque does negative work on the wheel. The average power dissipated is the positive rate at which the wheel loses energy.');
}

// The archived mechanics chapters use V for speed. In fluids and labs V is volume.
// Work only on formula source, before KaTeX produces both HTML and MathML.
function motionTex(chapter, tex, pageId) {
  const corrected = solutionTex[pageId]?.get(tex);
  if (corrected) return corrected;
  tex = tex.replace(/^\\mathrm(?=\{[A-E]\.?\}(?:[.\\\s]|$))/, '\\mathbf');
  if (!/^[1-7]$/.test(chapter)) return tex;
  if (chapter === '1') {
    // A magnitude is a scalar. The jet example uses two spellings of "x+y".
    tex = tex
      .replaceAll('V_{x\\,+\\,y}', 'v')
      .replaceAll('V_{x}\\,_{+\\,y}', 'v')
      .replaceAll('V_{\\boldsymbol{X}}', 'v_x')
      .replaceAll('V_{{\\boldsymbol{x}},0}', 'v_{x0}')
      .replaceAll('V_{y,0}', 'v_{y0}')
      .replaceAll('{\\mathcal{A}}_{X}', 'a_x')
      .replaceAll('{\\cal X}', 'x')
      .replaceAll('{\\cal{X}}', 'x')
      .replaceAll('X', 'x')
      .replaceAll('_{_{_{x}}}', '_x')
      .replaceAll('_{_{x}0}', '_{x0}')
      .replaceAll('_{_{x\\;0}}', '_{x0}')
      .replaceAll('_{y(0)}', '_{y0}')
      .replaceAll('_{_0}', '_0');
  }
  if (chapter === '4') {
    tex = tex
      .replaceAll('V_{\\mathrm{{S}}}', 'v_s')
      .replaceAll('{\\cal V}_{_{S}}', 'v_s')
      .replaceAll('V_{{}_{x,\\mathrm{cm}}}', 'v_{x,\\mathrm{cm}}')
      .replace(/V_\{_\{n\\:([12])\}\}/g, 'v_{n$1}');
  }
  if (chapter === '5') {
    // The pulley example lost the radius in both tangential relations.
    if (tex === 'V_{\\ T}=\\ I\\omega') return 'v_t=r\\omega';
    if (tex === 'a_{T}=\\ m') return 'a_t=r\\alpha';
    tex = tex.replace(/a_(?:\{_T\}|T\b)/g, 'a_t');
  }
  // Substitution of v_i = r_i omega contributes a second factor of radius.
  if (chapter === '6' && tex.startsWith('L\\;=\\;\\sum_{i}\\bigl(m_{i}V_{i}r_{i}'))
    return 'L=\\sum_i m_i v_i r_i=\\sum_i m_i(r_i\\omega)r_i=\\omega\\sum_i m_i r_i^2';

  return tex
    .replace(/\\cal V|\\cal\{V\}|\\(?:mathcal|mathit|textbf)\{[vV]\}/g, 'v')
    .replaceAll('V', 'v')
    .replaceAll('{\\mathcal{A}}_{c}', 'a_c')
    .replaceAll('\\vec{X}', '\\vec{x}')
    .replaceAll('X_{_', 'x_{_')
    // Collapse empty subscript levels that otherwise shrink the axis letters.
    .replace(/([vax])_\{(?:\\,)?_\{([xy]0?|[0-9cE])\}\}/g, '$1_{$2}')
    .replaceAll('{v}_{_{0}}', 'v_0')
    .replace(/v_\{_(\d)\}/g, 'v_$1')
    .replace(/\b([vax])_\{([xy0])\}/g, '$1_$2')
    .replaceAll('v_x=\\ v_{x0}+\\ a_xt', 'v_x=v_{x0}+a_xt');
}

function searchNotation(chapter, text, pageId) {
  text = solutionText(pageId, text);
  // The source index truncates two inequalities at "<" in the explosion example.
  if (chapter === '4') text = text.replace('\\[-1\\, This means: \\[\\frac{V_{1}}{V_{2}} Fragment',
    '\\[-1 < \\frac{v_1}{v_2} < 0\\] This means: \\[\\frac{v_1}{v_2}<1\\] Fragment');
  return text.replace(/\\\((.*?)\\\)|\\\[(.*?)\\\]/gs, (match, inline, display) =>
    match.slice(0, 2) + motionTex(chapter, inline ?? display, pageId) + match.slice(-2));
}

module.exports = {motionTex, searchNotation, solutionText};
