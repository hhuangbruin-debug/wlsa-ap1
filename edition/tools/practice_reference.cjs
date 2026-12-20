// Render the English equation sheet once for the website and the offline guide.
// All expressions here are static. No student input is interpolated.
const katex = require('katex');
const tex = String.raw;
const math = expression => katex.renderToString(expression, {
  output: expression.includes('\\sqrt') ? 'htmlAndMathml' : 'mathml', strict: 'error', throwOnError: true, trust: false
});
const group = (title, content) =>
  `<details><summary>${title}</summary>${content}</details>`;
const block = (content, kind = '') =>
  `<div class="pt-ref-block ${kind}">${content}</div>`;
const columns = (parts, kind = '') => block(parts.map(rows =>
  `<div class="pt-ref-column">${rows.join('')}</div>`).join(''), 'pt-ref-columns '+kind);
const formulas = parts => columns(parts.map(part => part.split('\n').map(eq =>
  `<div class="pt-ref-eq">${math(eq)}</div>`)));
const glossary = (text, upright = false) => columns(text.split('|').map(part =>
  part.split(',').map(pair => {
    const [symbol, description] = pair.split('=');
    const lhs = upright ? tex`\mathrm{${symbol}}` : symbol;
    return `<div class="pt-ref-def">${math(tex`${lhs}=\text{${description}}`)}</div>`;
  })), 'pt-ref-defs');
const entry = (heading, ...expressions) =>
  `<div class="pt-ref-entry"><h3>${heading}</h3>${expressions.map(math).join('')}</div>`;
function table(headers, rows) {
  return block(`<table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
}

const motion = group('Kinematics, Forces, Energy and Momentum', formulas([
  tex`v_x=v_{x0}+a_xt
x=x_0+v_{x0}t+\dfrac{1}{2}a_xt^2
v_x^2=v_{x0}^2+2a_x(x-x_0)
\vec{x}_{\mathrm{cm}}=\frac{\sum m_i\vec{x}_i}{\sum m_i}
\vec{a}_{\mathrm{sys}}=\frac{\sum\vec F}{m_{\mathrm{sys}}}=\frac{\vec F_{\mathrm{net}}}{m_{\mathrm{sys}}}`,
  tex`\left|\vec F_g\right|=G\frac{m_1m_2}{r^2}
\left|\vec F_f\right|\leq\left|\mu\vec F_n\right|
\vec F_s=-k\Delta\vec x
a_c=\dfrac{v^2}{r}
K=\dfrac{1}{2}mv^2
W=F_{\parallel}d=Fd\cos\theta`,
  tex`\Delta K=\sum W_i=\sum F_{\parallel,i}d_i
U_s=\frac12 k(\Delta x)^2
U_G=-\dfrac{Gm_1m_2}{r}
\Delta U_g=mg\Delta y
P_{\mathrm{avg}}=\frac W{\Delta t}=\frac{\Delta E}{\Delta t}
P_{\mathrm{inst}}=F_{\parallel}v=Fv\cos\theta`,
  tex`\vec p=m\vec v
\vec F_{\mathrm{net}}=\frac{\Delta\vec p}{\Delta t}=m\frac{\Delta\vec v}{\Delta t}=m\vec a
\vec J=\vec F_{\mathrm{avg}}\Delta t=\Delta\vec p
\vec v_{\mathrm{cm}}=\frac{\sum\vec p_i}{\sum m_i}=\frac{\sum m_i\vec v_i}{\sum m_i}`
]) + glossary(tex`a=acceleration,d=distance,E=energy,F=force,J=impulse|k=spring constant,K=kinetic energy,m=mass,p=momentum,P=power|r=radius or distance,t=time,U=potential energy,v=velocity or speed,W=work|x=position,y=vertical position,\theta=angle,\mu=coefficient of friction`));

const rotation = group('Rotation, Simple Harmonic Motion, and Fluids', formulas([
  tex`\omega=\omega_0+\alpha t
\theta=\theta_0+\omega_0t+\dfrac12\alpha t^2
\omega^2=\omega_0^2+2\alpha(\theta-\theta_0)
v=r\omega
a_T=r\alpha
\tau=r_{\perp}F=rF\sin\theta
I=\sum m_ir_i^2`,
  tex`I'=I_{\mathrm{cm}}+Md^2
\alpha_{\mathrm{sys}}=\frac{\sum\tau}{I_{\mathrm{sys}}}=\frac{\tau_{\mathrm{net}}}{I_{\mathrm{sys}}}
K=\dfrac12 I\omega^2
W=\tau\Delta\theta
L=I\omega
L=rmv\sin\theta
\Delta L=\tau\Delta t`,
  tex`\Delta x_{\mathrm{cm}}=r\Delta\theta
T=\dfrac{1}{f}
T_s=2\pi\sqrt{\dfrac{m}{k}}
T_p=2\pi\sqrt{\dfrac{\ell}{g}}
x=A\cos(2\pi ft)
x=A\sin(2\pi ft)
\rho=\dfrac mV`,
  tex`P=\dfrac{F_{\perp}}{A}
P=P_0+\rho gh
P_{\mathrm{gauge}}=\rho gh
F_b=\rho Vg
A_1v_1=A_2v_2
P_1+\rho gy_1+\frac12\rho v_1^2=P_2+\rho gy_2+\frac12\rho v_2^2`
]) + glossary(tex`a=acceleration,A=amplitude or area,d=distance,f=frequency,F=force,h=height,I=rotational inertia|k=spring constant,K=kinetic energy,\ell=length,L=angular momentum,m=mass,M=mass,P=pressure|r=radius or distance,t=time,T=period,v=velocity or speed,V=volume,W=work,x=position|y=vertical position,\alpha=angular acceleration,\theta=angle or angular position,\rho=density,\tau=torque,\omega=angular speed`));

const constants = group('Constants and Conversion Factors', columns([
  [entry('Universal gravitational constant,', tex`G=6.67\times10^{-11}\,\dfrac{\mathrm{m}^3}{\mathrm{kg}\cdot\mathrm{s}^2}=6.67\times10^{-11}\,\dfrac{\mathrm{N}\cdot\mathrm{m}^2}{\mathrm{kg}^2}`),
   entry('1 atmosphere of pressure,',tex`1\,\mathrm{atm}=1.0\times10^5\,\mathrm{N/m}^2=1.0\times10^5\,\mathrm{Pa}`)],
  [entry('Magnitude of the acceleration due to gravity at Earth’s surface,',tex`g=9.8\,\mathrm{m/s}^2`),
   entry('Magnitude of the gravitational field strength at Earth’s surface,',tex`g=9.8\,\mathrm{N/kg}`)]
], 'pt-ref-constants'));
const units = group('Unit Symbols',glossary('Hz=hertz,J=joule|kg=kilogram,m=meter|N=newton,Pa=pascal|s=second,W=watt',true));

// Scale the drawings and their labels together without rasterizing either.
const shapes = `<div class="pt-ref-shapes">
<svg viewBox="0 0 180 141" width="180" height="141" role="img" aria-label="A circle of radius r with an arc of length s subtending an angle theta.">
 <g fill="none" stroke="currentColor" stroke-width="1.2">
  <path d="M44.4 21.4A60.4 60.4 0 1 1 22.5 52" stroke-dasharray="7.5 3.3"/>
  <path d="M80 70L22.5 52A60.4 60.4 0 0 1 44.4 21.4Z"/>
  <path d="M61.7 64.3A19.2 19.2 0 0 1 68.6 54.5"/>
 </g>
 <g fill="currentColor" font-style="italic" font-size="12">
  <text x="24" y="32">s</text><text x="71.5" y="52">r</text><text x="56" y="59">θ</text>
 </g>
</svg>
<svg viewBox="0 0 180 105" width="180" height="105" role="img" aria-label="Right triangle with angle theta, opposite side a, adjacent side b, and hypotenuse c.">
 <g fill="none" stroke="currentColor" stroke-width="1">
  <path d="M5 83H145V8Z M136 83V74H145 M36 83A31 31 0 0 0 32.3 68.4"/>
 </g>
 <g fill="currentColor" font-style="italic" font-size="16">
  <text x="149" y="51">a</text><text x="71" y="99">b</text><text x="72" y="41">c</text>
  <text x="39.5" y="78">θ</text><text x="116.5" y="72" font-style="normal">90°</text>
 </g>
</svg></div>`;
const geometry = group('Geometry and Trigonometry', columns([
  [entry('Rectangle','A=bh'),entry('Rectangular Solid',tex`V=\ell wh`),entry('Circle',tex`A=\pi r^2`,tex`C=2\pi r`,tex`s=r\theta`)],
  [entry('Cylinder',tex`V=\pi r^2\ell`,tex`S=2\pi r\ell+2\pi r^2`), entry('Sphere',tex`V=\dfrac43\pi r^3`,tex`S=4\pi r^2`)],
  [entry('Triangle',tex`A=\dfrac12bh`),entry('Right Triangle','a^2+b^2=c^2',tex`\sin\theta=\dfrac ac`,tex`\cos\theta=\dfrac bc`,tex`\tan\theta=\dfrac ab`)],
  [shapes]
]) + glossary(tex`A=area,b=base,C=circumference|h=height,\ell=length,r=radius|s=arc length,S=surface area,V=volume|w=width,\theta=angle`));

const angles = group('Values of Trigonometric Functions for Common Angles',
  table([tex`\theta`,tex`\sin\theta`,tex`\cos\theta`,tex`\tan\theta`].map(math),
    [tex`0 0 1 0`,tex`30 \dfrac12 \dfrac{\sqrt3}{2} \dfrac{\sqrt3}{3}`,
     tex`37 \dfrac35 \dfrac45 \dfrac34`,tex`45 \dfrac{\sqrt2}{2} \dfrac{\sqrt2}{2} 1`,
     tex`53 \dfrac45 \dfrac35 \dfrac43`,tex`60 \dfrac{\sqrt3}{2} \dfrac12 \sqrt3`,
     tex`90 1 0 \infty`].map(row=>row.split(' ').map((cell,i)=>math(i?cell:cell+'^\\circ')))));
const prefixes = group('Prefixes',table(['Factor','Prefix','Symbol'],
  [[12,'tera','T'],[9,'giga','G'],[6,'mega','M'],[3,'kilo','k'],[-2,'centi','c'],
   [-3,'milli','m'],[-6,'micro','μ'],[-9,'nano','n'],[-12,'pico','p']]
    .map(([n,name,symbol])=>[math(`10^{${n}}`),name,symbol])));
const conventions = group('Exam Conventions',block(`<h3>Use these assumptions unless the question states otherwise.</h3>
<ul><li>Use an inertial frame of reference.</li><li>Neglect air resistance.</li>
<li>Treat springs and strings as ideal.</li><li>Assume ideal fluids and completely filled pipes.</li></ul>`));
process.stdout.write([motion,rotation,constants,units,geometry,angles,prefixes,conventions].join(''));
