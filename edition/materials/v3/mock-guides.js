// Corrections are keyed by question so a random draw gets the same guide.
// FRQ entries follow the original part order. Read the points from the bank.
const mockGuideCorrections = {
  // Multiple choice
  'U2-M29-057': 'At constant speed in a circle, the net force has magnitude mv²/r and points inward. The rod must also cancel the tangential component of gravity. Its force is the vector difference between the required inward force and the weight. It is greatest at the lowest positions and equal at equal heights, so F₂ = F₃ > F₄ > F₁.',
  'U7-M7374-042': 'Each block starts at one turning point and reaches the opposite turning point after 1 s. Both periods are therefore 2 s. The distance traveled is twice the amplitude. Block 1 travels farther, so A₁ > A₂. Equal initial energies give k₁A₁² = k₂A₂² and hence k₁ < k₂. Equal periods require the same m/k, so m₁ < m₂.',
  'U3-M35-007': 'Use the stated assumption of negligible friction. The applied force does work equal to the gain in kinetic energy, ½mv². Dividing by the elapsed time gives average power mv²/(2t). If friction did appreciable work, this expression would give the average net power.',
  'U2-M22-032': 'Microscopic interactions at the contact surface produce both a normal force and friction. Friction is the sum of the components parallel to the surface. For a block sliding to the right over a stationary surface, this force points left. D describes the microscopic origin of friction.',
  'U2-M23-030': 'The mutual gravitational forces cancel in the total force on the pair. With no external force, the center of mass keeps its initial velocity. A assumes the pair starts with zero total momentum, as implied by the drawing. If the pair were drifting, its center of mass would keep drifting at constant velocity.',
  'U7-M7374-041': 'For an ideal spring the maximum kinetic energy equals the elastic energy at a turning point, ½kA². A smaller amplitude on the same spring means a smaller maximum kinetic energy, regardless of mass. The initial energy is entirely elastic only if the block starts at a turning point.',
  'U3-M35-014': 'Treat the listed force as the average along the displacement. Then average power is work divided by time, (average force) × d/Δt. The four trials give about 200, 270, 292 and 196 W, respectively. Trial C gives the greatest power. A time average of a varying force alone would require more information about speed.',
  'U1-M1112-016': 'Take left as positive and use the same acceleration for both cars. Car 1 goes from −v₀ to zero, so both cars gain v₀ in velocity. Car 2 starts at +v₀ and ends at +2v₀. The direction of acceleration alone would not establish this result if the magnitudes differed.',
  'U7-M7374-020': 'The block and cart move together, so both contribute to the kinetic energy. Their combined mass is 3.0 kg. At equilibrium the graph gives a peak speed near 0.80 m/s. At a turning point that kinetic energy is stored in the spring, giving ½(3.0)(0.80)² = 0.96 J.',
  'U3-M34-080': 'The two kinetic energies increase by 400 J and 1,000 J. With mechanical energy conserved, ΔU = −ΔK = −1,400 J. The gravitational potential energy decreases by 1,400 J. The choices give the magnitude of that change.',

  // Free response
  'U8-F8-002': [
    'Keep the liquid level above the hole the same at the start of each trial. Measure the hole height h above the floor and the horizontal distance x to the first splash. Repeat and average at each of several heights, using books to raise the container.',
    'The fall time is √(2h/g), so x = v√(2h/g). Plot x vertically against √h horizontally. The slope s gives the initial exit speed v = s√(g/2). Award 1 point for suitable axes and 1 for recovering the speed from the slope.',
    'Plot gauge pressure against v². Label the horizontal axis in m²/s² and use an evenly spaced scale. Plot the five points with horizontal coordinates 19.36, 16.00, 11.56, 7.84 and 1.96 in table order. Draw a straight best-fit line.',
    'Since P = ½ρv², twice the slope in SI units gives the density. A slope of 0.40 kPa per m²/s² gives ρ ≈ 800 kg/m³. Accept a consistent fit in the guide’s range of 750 to 975 kg/m³.'
  ],
  'U4-F4-025': [
    'The blocks move together at nearly v₀. The much lighter second block gains little momentum at that speed. Its impulse is equal and opposite to the impulse on the first block, so the heavier block slows only slightly.',
    'With negligible external horizontal impulse, initial and final momenta agree. M₁v₀ + M₂(0) = (M₁ + M₂)v′, giving v′ = M₁v₀/(M₁ + M₂).',
    'The speed varies inversely with the total mass when M₁ and v₀ are fixed. As M₂ approaches zero, the denominator approaches M₁ and the final speed approaches v₀ from below.'
  ],
  'U7-F7-016': [
    'At x = 0 draw only kinetic energy. At +x₀ draw only spring energy. Each nonzero bar must equal the starting energy at −x₀.',
    'Hooke’s law gives k = Fₘₐₓ/x₀. One full cycle takes 2t₀. Substituting in T = 2π√(m/k) gives m = (t₀/π)² Fₘₐₓ/x₀.',
    'Sketch a sine curve that starts at zero with positive slope, repeats every 2t₀ and reaches equal positive and negative peak speeds. The first peak is at 0.5t₀ and the first trough at 1.5t₀. Continue to 4t₀.',
    'The force sketch is inconsistent. At 1.5t₀ the velocity is at its minimum and the speed is at its maximum. The velocity graph has zero slope there, so a = 0. The block is at equilibrium and the spring force is zero. Only weight and the balancing normal force remain.'
  ],
  'U4-F4-016': [
    'Put a photogate on each side of stationary B. Launch A toward B. Record the speed of A before impact and both speeds after impact, noting directions. For a rebound, use the return crossing of the first gate. Repeat for several launch speeds and average repeated trials.',
    'Take A’s initial direction as positive. Write u for the initial velocity of A and v and w for the final velocities of A and B. Since B starts at rest, mₐ(u − v) = mᵦ w. Plot the velocity lost by A vertically against B’s final velocity horizontally. The slope is mᵦ/mₐ. If you plot the signed change v − u instead, the slope is negative and mᵦ = −mₐ × slope.',
    'For the spring launch, plot v₂/v₁ against the number N of attached blocks. Label the horizontal axis with equally spaced counts from 0 to 4. The ratios are approximately 0.48, 0.90, 1.18, 1.62 and 2.08. Draw a best-fit line.',
    'Equal and opposite momenta give (m₁ + Nmₐ)v₁ = m₂v₂ for the two speeds. The slope is mₐ/m₂. A slope near 0.391 gives m₂ = 0.100/0.391 ≈ 0.256 kg. Accept 0.25 to 0.28 kg with a consistent calculation.'
  ],
  'U8-F8-004': [
    'Sketch equal horizontal speed lines in II and III above the speed in I (2 pts). The diameters are 2d and d, so the radii are d and d/2. Continuity gives πd²v₁ = π(d/2)²v₃. Use Bernoulli’s equation P + ρgy + ½ρv² = constant. For the rise H, substitute y₁ = 0, y₃ = H and v₃ = 4v₁ to obtain P₃ = P₀ − ρgH − (15/2)ρv₁². Award 1 point each for Bernoulli’s equation, continuity, the speed ratio, a correct radius or height substitution and the pressure expression.',
    'In the second pipe the same narrowing raises the speed, but the water drops by H. Thus P₃ − P₁ = ρgH − (15/2)ρv₁². The pressure rises, stays equal or falls according to whether the height term is greater than, equal to or less than the speed term.'
  ],
  'U2-F2A-025': [
    'Use a meterstick to measure each spring’s relaxed length and its length at static equilibrium with the block attached. Subtract to find the equilibrium extension. Repeat measurements and use several known spring constants.',
    'Plot equilibrium extension against 1/k. At equilibrium kx = mg, so the slope equals mg. Divide the slope by g to obtain the mass. Measuring the largest extension during oscillation would give a different result.',
    'In the horizontal experiment plot the stretch at the threshold of sliding against 1/k in m/N. Use a linear scale, plot all five measurements and draw a best-fit line.',
    'At the threshold kx = μₛmg. The slope is μₛmg. With a 2.0 kg block a slope near 5.86 N gives μₛ ≈ 5.86/(2.0 × 9.8) ≈ 0.30. Award 1 point for relating slope to friction and 1 for a consistent result from 0.1 to 0.3, allowing for rounding.'
  ],

  // Additional questions available in random exams
  'U2-F2A-019': [
    'Record the glider’s position at measured times as it coasts on the level track. Repeat runs at several initial speeds to check for a systematic change in speed.',
    'Plot position against time for each run. A straight line of constant slope within uncertainty supports negligible friction. Curvature showing a decreasing speed would indicate resistance.',
    'Plot the glider and onboard washer mass M in kg against acceleration a in m/s². Use a linear horizontal scale, plot the five pairs from the table and fit a descending straight line.',
    'From M = C − (C/g)a, the vertical intercept gives C ≈ 2.76 kg. Subtract the glider and all six washers to get 2.76 − 0.50 − 6(0.30) ≈ 0.46 kg. Alternatively use C = −g × slope, with the slope measured in kg per m/s². Accept a justified fit in the range 0.15 to 0.90 kg.'
  ],
  'U6-F6-010': [
    'Use a ruler to measure the spring extension x. Release the cylinder from rest. Once the string goes slack, time five full turns with a stopwatch. Repeat for several extensions and average repeated times.',
    'Conservation of energy gives kx² = Iω² with ω = 10π/t. Plot x against 1/t. If the slope is s, then s = 10π√(I/k), so k = 100π²I/s².',
    'For the rolling experiment plot 1/t² in s⁻² against the drop Δy in m. Use a linear scale covering at least half the vertical axis. Plot all five measurements and draw the best-fit line.',
    'With slope s, the given energy relation gives I = MR²[2g/(L²s) − 1]. Using s ≈ 1.299 s⁻²/m, M = 2.00 kg, R = 0.0500 m and L = 3.00 m gives I ≈ 0.00338 kg·m² for g = 9.8 m/s², or 0.00355 kg·m² for g = 10 m/s². Use the student’s own best-fit slope.'
  ]
};
