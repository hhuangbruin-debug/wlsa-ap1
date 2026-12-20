// Ready-to-edit AP Physics 1 expressions, based on the 2025 College Board
// exam reference sheet plus common classroom relations. Review when it changes:
// https://apcentral.collegeboard.org/media/pdf/ap-physics-1-equations-sheet.pdf
const FRQ_EQUATION_BANK=[
 ['Motion',[
  ['Average velocity',String.raw`\bar v=\frac{\Delta x}{\Delta t}`],
  ['Average acceleration',String.raw`\bar a=\frac{\Delta v}{\Delta t}`],
  ['Velocity at time t',String.raw`v_x=v_{x,0}+a_xt`],
  ['Position at time t',String.raw`x=x_0+v_{x,0}t+\frac12a_xt^2`],
  ['Velocity and displacement',String.raw`v_x^2=v_{x,0}^2+2a_x(x-x_0)`],
  ['Displacement from average velocity',String.raw`\Delta x=\frac{v_x+v_{x,0}}{2}t`]
 ]],
 ['Forces',[
  ['Newton’s second law',String.raw`\sum\vec F=m\vec a`],
  ['Weight near Earth',String.raw`F_g=mg`],
  ['Universal gravitation',String.raw`F_g=G\frac{m_1m_2}{r^2}`],
  ['Friction limit',String.raw`F_f\leq\mu F_N`],
  ['Kinetic friction',String.raw`F_k=\mu_kF_N`],
  ['Spring force',String.raw`\vec F_s=-k\Delta\vec x`],
  ['Centripetal acceleration',String.raw`a_c=\frac{v^2}{r}`],
  ['Centripetal force',String.raw`F_c=\frac{mv^2}{r}`]
 ]],
 ['Work & energy',[
  ['Translational kinetic energy',String.raw`K=\frac12mv^2`],
  ['Work by a constant force',String.raw`W=Fd\cos\theta`],
  ['Work–energy theorem',String.raw`\Delta K=W_{\mathrm{net}}`],
  ['Spring potential energy',String.raw`U_s=\frac12k(\Delta x)^2`],
  ['Change in gravitational potential',String.raw`\Delta U_g=mg\Delta y`],
  ['Gravitational potential energy',String.raw`U_G=-\frac{Gm_1m_2}{r}`],
  ['Energy conservation (closed system)',String.raw`E_i=E_f`],
  ['Average power',String.raw`P_{\mathrm{avg}}=\frac{W}{\Delta t}`],
  ['Instantaneous power',String.raw`P=Fv\cos\theta`]
 ]],
 ['Momentum',[
  ['Momentum',String.raw`\vec p=m\vec v`],
  ['Impulse',String.raw`\vec J=\vec F_{\mathrm{avg}}\Delta t=\Delta\vec p`],
  ['Force from momentum change',String.raw`\vec F_{\mathrm{net}}=\frac{\Delta\vec p}{\Delta t}`],
  ['Momentum conservation',String.raw`\sum\vec p_i=\sum\vec p_f`],
  ['Center of mass position',String.raw`\vec x_{\mathrm{cm}}=\frac{\sum m_i\vec x_i}{\sum m_i}`],
  ['Center of mass velocity',String.raw`\vec v_{\mathrm{cm}}=\frac{\sum m_i\vec v_i}{\sum m_i}`]
 ]],
 ['Rotation',[
  ['Arc length',String.raw`s=r\theta`],
  ['Angular velocity',String.raw`\omega=\frac{\Delta\theta}{\Delta t}`],
  ['Angular acceleration',String.raw`\alpha=\frac{\Delta\omega}{\Delta t}`],
  ['Angular velocity at time t',String.raw`\omega=\omega_0+\alpha t`],
  ['Angular position at time t',String.raw`\theta=\theta_0+\omega_0t+\frac12\alpha t^2`],
  ['Angular velocity and displacement',String.raw`\omega^2=\omega_0^2+2\alpha(\theta-\theta_0)`],
  ['Linear and angular speed',String.raw`v=r\omega`],
  ['Tangential acceleration',String.raw`a_T=r\alpha`],
  ['Torque',String.raw`\tau=rF\sin\theta`],
  ['Rotational inertia',String.raw`I=\sum m_ir_i^2`],
  ['Parallel axis theorem',String.raw`I^{\prime}=I_{\mathrm{cm}}+Md^2`],
  ['Rotational Newton’s law',String.raw`\sum\tau=I\alpha`],
  ['Rotational kinetic energy',String.raw`K_{\mathrm{rot}}=\frac12I\omega^2`],
  ['Rotational work',String.raw`W=\tau\Delta\theta`],
  ['Angular momentum',String.raw`L=I\omega`],
  ['Angular momentum of a particle',String.raw`L=rmv\sin\theta`],
  ['Angular impulse',String.raw`\Delta L=\tau\Delta t`]
 ]],
 ['Oscillations',[
  ['Period and frequency',String.raw`T=\frac1f`],
  ['Spring period',String.raw`T_s=2\pi\sqrt{\frac mk}`],
  ['Pendulum period',String.raw`T_p=2\pi\sqrt{\frac{\ell}g}`],
  ['Cosine displacement',String.raw`x=A\cos(2\pi ft)`],
  ['Sine displacement',String.raw`x=A\sin(2\pi ft)`]
 ]],
 ['Fluids',[
  ['Density',String.raw`\rho=\frac mV`],
  ['Pressure',String.raw`P=\frac{F_{\perp}}A`],
  ['Pressure at depth',String.raw`P=P_0+\rho gh`],
  ['Gauge pressure',String.raw`P_{\mathrm{gauge}}=\rho gh`],
  ['Buoyant force',String.raw`F_b=\rho_{\mathrm{fluid}}V_{\mathrm{disp}}g`],
  ['Continuity',String.raw`A_1v_1=A_2v_2`],
  ['Bernoulli',String.raw`P_1+\rho gy_1+\frac12\rho v_1^2=P_2+\rho gy_2+\frac12\rho v_2^2`]
 ]],
 ['Geometry & trig',[
  ['Triangle area',String.raw`A=\frac12bh`],
  ['Circle area',String.raw`A=\pi r^2`],
  ['Circle circumference',String.raw`C=2\pi r`],
  ['Pythagorean theorem',String.raw`a^2+b^2=c^2`],
  ['Sine ratio',String.raw`\sin\theta=\frac ac`],
  ['Cosine ratio',String.raw`\cos\theta=\frac bc`],
  ['Tangent ratio',String.raw`\tan\theta=\frac ab`]
 ]]
];
