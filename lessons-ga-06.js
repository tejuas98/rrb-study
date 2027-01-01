/* General Awareness lesson 6 — Physics */
(window.NTPC.lessons = window.NTPC.lessons || []).push(
  {
    id: "ga-physics",
    track: "both",
    subject: "GA",
    mustSprint: true,
    title: "Physics one-liners that actually get asked",
    subtitle: "Units, motion, light, electricity and the channel's exact science facts.",
    read: 11,
    intro: "RRB science is not a physics degree. It asks definitions, units, formulas and everyday 'why' questions. This lesson gives you the minimum you must know, explains each formula in plain words, and ends with the channel-flagged facts (mirage, Ohm's law, R = ρL/A, Apsara) that are most likely to appear.",
    sections: [
      {
        h: "1 · Units, measurement & motion",
        body: `<p><strong>Physical quantity</strong> = anything you can measure (length, mass, time, speed). Every measurement has a number and a unit. The <strong>SI system</strong> (International System of Units) has <strong>7 base units</strong>:</p>
<table>
<thead><tr><th>Quantity</th><th>SI base unit</th><th>Symbol</th></tr></thead>
<tbody>
<tr><td>Length</td><td>metre</td><td>m</td></tr>
<tr><td>Mass</td><td>kilogram</td><td>kg</td></tr>
<tr><td>Time</td><td>second</td><td>s</td></tr>
<tr><td>Electric current</td><td>ampere</td><td>A</td></tr>
<tr><td>Temperature</td><td>kelvin</td><td>K</td></tr>
<tr><td>Amount of substance</td><td>mole</td><td>mol</td></tr>
<tr><td>Luminous intensity</td><td>candela</td><td>cd</td></tr>
</tbody>
</table>
<p><strong>Derived units:</strong> force = newton (N) = kg·m/s²; work/energy = joule (J) = N·m; power = watt (W) = J/s; pressure = pascal (Pa) = N/m²; frequency = hertz (Hz); electric charge = coulomb (C); potential difference = volt (V); resistance = ohm (Ω).</p>
<p><strong>Scalar vs vector:</strong> a <em>scalar</em> has size only (distance, speed, mass, time, temperature, energy); a <em>vector</em> has size <em>and</em> direction (displacement, velocity, acceleration, force, momentum, weight).</p>
<ul>
<li><strong>Distance</strong> = total path covered (scalar). <strong>Displacement</strong> = shortest straight-line change of position in a given direction (vector). If you walk around a track and return to the start, distance &gt; 0 but displacement = 0.</li>
<li><strong>Speed</strong> = distance ÷ time. <strong>Velocity</strong> = displacement ÷ time. <strong>Average speed</strong> = total distance ÷ total time. Units: m/s or km/h. To convert km/h → m/s, multiply by <strong>5/18</strong>; m/s → km/h, multiply by <strong>18/5</strong>.</li>
<li><strong>Acceleration</strong> = change in velocity ÷ time = (v − u)/t; unit m/s². Negative acceleration = retardation/deceleration.</li>
<li><strong>Equations of motion</strong> (uniform acceleration <em>a</em>): <strong>v = u + at</strong>; <strong>s = ut + ½at²</strong>; <strong>v² = u² + 2as</strong>. For a body dropped from rest, u = 0 and a = g ≈ 9.8 m/s² (take 10 m/s² for quick estimates).</li>
</ul>
<div class="formula">Speed = Distance ÷ Time<br>Acceleration a = (v − u) ÷ t<br>v = u + at &nbsp;·&nbsp; s = ut + ½at² &nbsp;·&nbsp; v² = u² + 2as</div>
<div class="callout"><strong>Newton's laws of motion (must memorise):</strong> <strong>1st law</strong> — a body stays at rest or in uniform motion unless an external force acts (law of inertia; mass is the measure of inertia). <strong>2nd law</strong> — Force = mass × acceleration (F = ma; more generally rate of change of momentum). <strong>3rd law</strong> — every action has an equal and opposite reaction, acting on two different bodies. Examples: when you jump, you push Earth down and Earth pushes you up; rocket propulsion; recoil of a gun. <strong>Momentum</strong> p = mv; unit kg·m/s. <strong>Conservation of momentum</strong> holds when no external force acts.</div>`
      },
      {
        h: "2 · Force, work, energy, gravitation & pressure",
        body: `<p><strong>Work (W)</strong> = force × displacement in the direction of the force (W = F·s·cos θ); unit joule. If the displacement is perpendicular to the force, work = 0 (e.g., a coolie carrying a load horizontally).</p>
<p><strong>Energy</strong> = capacity to do work; unit joule. <strong>Kinetic energy</strong> = ½mv² (energy of motion). <strong>Potential energy</strong> = mgh (energy due to position). <strong>Law of conservation of energy:</strong> energy can neither be created nor destroyed, only transformed. <strong>Power</strong> = work ÷ time = energy ÷ time; unit watt; 1 horsepower ≈ 746 W; commercial unit of electricity = kilowatt-hour (kWh) = 1 unit = 3.6 × 10⁶ J.</p>
<div class="formula">Work W = F × s (in the direction of force) &nbsp;·&nbsp; Unit: joule<br>Kinetic energy = ½mv² &nbsp;·&nbsp; Potential energy = mgh<br>Power P = W ÷ t &nbsp;·&nbsp; 1 kWh = 3.6 × 10⁶ J</div>
<p><strong>Gravitation:</strong> every object attracts every other object with a force F = G·m₁m₂/r² (Newton's universal law of gravitation). <strong>G</strong> = 6.67 × 10⁻¹¹ N·m²/kg² (universal constant). <strong>g</strong> = acceleration due to gravity ≈ 9.8 m/s² on Earth; it is maximum at the poles and minimum at the equator; it is zero at the centre of the Earth and decreases with altitude. <strong>Weight</strong> = mg (a force, in newtons); mass is constant everywhere, weight changes with g. On the Moon g is about 1/6 of Earth's, so your weight there is about 1/6 — your mass stays the same. Free fall is weightlessness because everything falls with the same acceleration.</p>
<p><strong>Pressure</strong> = force ÷ area (P = F/A); unit pascal (1 Pa = 1 N/m²). The same force gives more pressure on a smaller area — that is why a sharp knife cuts easily, a nail has a pointed tip and a camel's broad feet stop it sinking in sand. Pressure in a liquid increases with depth (P = hρg). <strong>Atmospheric pressure</strong> at sea level ≈ 101,325 Pa = 1 atm ≈ 760 mm of Hg; it falls with altitude (that is why climbers carry oxygen and aircraft cabins are pressurised). <strong>Buoyancy</strong> (Archimedes' principle): a body immersed in a fluid experiences an upward force equal to the weight of fluid displaced. A body floats if its weight is less than or equal to the buoyant force; that is how ships (hollow, low average density) float. <strong>Density</strong> = mass ÷ volume; relative density = density of substance ÷ density of water (no unit); ice floats because its density is about 0.92 g/cm³, less than water's 1 g/cm³. <strong>Pascal's law:</strong> pressure applied to an enclosed fluid is transmitted equally in all directions — used in hydraulic lifts and brakes.</p>
<div class="callout"><strong>Everyday applications:</strong> Why does a dam have a thicker wall at the bottom? Liquid pressure increases with depth. Why do we feel lighter in a swimming pool? Buoyant force. Why does a straw work? Atmospheric pressure pushes the liquid up when you reduce pressure inside the straw. Why are racing cars made low? Lower centre of gravity gives stability. Why do we slip on wet floors? Friction is reduced. <strong>Friction</strong> opposes relative motion, acts along the surface, depends on the nature of surfaces and normal force; ball bearings convert sliding friction into rolling friction.</div>`
      },
      {
        h: "3 · Heat, light, mirrors & lenses",
        body: `<p><strong>Heat vs temperature:</strong> heat is a form of energy that flows from a hotter body to a colder one; temperature measures the average kinetic energy of particles (hotness/coldness). SI unit of temperature: kelvin; common units: Celsius (°C) and Fahrenheit (°F). <strong>0 °C = 273.15 K</strong>; °F = (9/5)°C + 32; °C = (5/9)(°F − 32). <strong>Absolute zero</strong> = 0 K = −273.15 °C.</p>
<p><strong>Modes of heat transfer:</strong> <strong>conduction</strong> (solids, mainly metals — free electrons; cooking on a pan), <strong>convection</strong> (fluids — liquids and gases; sea breeze, trade winds, boiling water, room heater), <strong>radiation</strong> (no medium needed; heat from the Sun). Black surfaces absorb and radiate heat better than white/shiny surfaces (why we wear light clothes in summer). <strong>Specific heat</strong> = heat needed to raise the temperature of 1 kg of a substance by 1 K (water has a very high specific heat, which is why it is used as a coolant and keeps climate moderate). <strong>Latent heat</strong> = heat absorbed/released during a change of state at constant temperature (ice melts at 0 °C; steam condenses at 100 °C; steam at 100 °C causes worse burns than water at 100 °C because it releases latent heat). <strong>Evaporation</strong> causes cooling (sweating, earthen pots, wet cloth on a matka).</p>
<p><strong>Light:</strong> travels in straight lines at about 3 × 10⁸ m/s in vacuum. <strong>Reflection</strong> (mirrors): angle of incidence = angle of reflection; image in a plane mirror is virtual, erect, same size, laterally inverted, at the same distance behind the mirror. <strong>Refraction</strong> (lenses and glass): light bends when it changes speed on entering a different medium. <strong>Total internal reflection (TIR)</strong> happens when light goes from a denser to a rarer medium at an angle greater than the critical angle — used in optical fibres and causes the sparkle of diamonds.</p>
<table>
<thead><tr><th>Mirror / lens</th><th>Nature</th><th>Main uses</th></tr></thead>
<tbody>
<tr><td><strong>Concave mirror</strong></td><td>Converging; can form real or virtual images; used as a shaving mirror (virtual, magnified, when the face is within the focus), headlights, solar cookers</td><td>Dentist's mirror, torch reflector, solar furnace</td></tr>
<tr><td><strong>Convex mirror</strong></td><td>Diverging; always forms a virtual, erect, diminished image; wide field of view</td><td>Vehicle rear-view mirrors, shop security mirrors, blind turns</td></tr>
<tr><td><strong>Convex lens</strong></td><td>Converging; forms real or virtual images; magnifying glass when the object is within the focus</td><td>Corrects hypermetropia (long sight), camera, projector</td></tr>
<tr><td><strong>Concave lens</strong></td><td>Diverging; always forms a virtual, erect, diminished image</td><td>Corrects myopia (short sight), peepholes</td></tr>
</tbody>
</table>
<div class="formula">Mirror formula: 1/f = 1/v + 1/u &nbsp;·&nbsp; Lens formula: 1/f = 1/v − 1/u<br>Magnification m = h′/h = −v/u (mirror) = v/u (lens)<br>Power of a lens P = 1/f (in metres), unit dioptre (D)</div>
<div class="callout"><strong>Channel-flagged: the mirage.</strong> On a hot road you seem to see water in the distance. Hot air near the road is less dense (optically rarer) than the cooler air above. Light from the sky bends (refracts) as it passes through layers of different density and is <strong>totally internally reflected</strong> upward toward your eye. Your brain traces the ray straight back and thinks there is water (a virtual image of the sky). Answer in exams: <strong>total internal reflection / atmospheric refraction</strong>. Other everyday optics: a pencil looks bent in water (refraction); a coin in a bowl of water appears raised (refraction); the sky is blue because tiny air molecules scatter blue light more than red (Rayleigh scattering); a rainbow forms by dispersion, refraction and internal reflection of sunlight in water droplets (VIBGYOR, red on top); red is used for danger signals because it scatters the least and travels farthest.</div>`
      },
      {
        h: "4 · Sound & electricity",
        body: `<p><strong>Sound</strong> is a longitudinal mechanical wave — it needs a medium and cannot travel through a vacuum. In air at room temperature its speed is about <strong>343 m/s</strong>; it travels faster in liquids and fastest in solids (sound travels about 4 times faster in water and about 15 times faster in steel than in air). <strong>Frequency</strong> = number of vibrations per second in hertz (Hz). Humans hear about 20 Hz to 20,000 Hz; below 20 Hz = infrasound, above 20,000 Hz = ultrasound (used in SONAR, medical imaging, cleaning and detecting cracks). <strong>Amplitude</strong> decides loudness; <strong>frequency</strong> decides pitch (shrillness). <strong>Echo</strong> = reflected sound heard separately; needs a minimum distance of about 17 m from the reflector. <strong>Reverberation</strong> = repeated reflections in a hall (reduced by curtains, carpets and sound-absorbing panels). Musical instruments: string instruments (sitar, sarod, violin, guitar, veena) produce sound by <strong>vibrating strings</strong>; wind instruments (flute, shehnai) by vibrating air columns; percussion (tabla, drum) by vibrating membranes.</p>
<p><strong>Electric charge and current:</strong> charge is measured in coulombs (C); electric current I = charge ÷ time, unit ampere (A). Conventional current flows from + to − (electrons actually move from − to +). <strong>Potential difference</strong> V = work done ÷ charge, unit volt (V). <strong>Resistance</strong> R measures opposition to current, unit ohm (Ω).</p>
<div class="formula">Ohm's law: V = I × R &nbsp;(I = V/R, R = V/I)<br>Resistance of a wire: R = ρL/A &nbsp;(ρ = resistivity, L = length, A = area of cross-section)<br>Series: R = R₁ + R₂ + … &nbsp;·&nbsp; Parallel: 1/R = 1/R₁ + 1/R₂ + …<br>Electric power: P = VI = I²R = V²/R &nbsp;·&nbsp; Energy = P × t</div>
<p><strong>Channel-flagged reasoning on R = ρL/A:</strong> resistance is directly proportional to length and inversely proportional to area. Area of a circular wire A = πr², so area depends on the <em>square</em> of the radius. If the radius is halved, area becomes 1/4, so R becomes <strong>4 times</strong>. If the length is also doubled, R gets another ×2, so total becomes <strong>8 times</strong>. If a wire is stretched to double its length without changing volume, area halves and R becomes 4 times (2 from length, 2 from area).</p>
<ul>
<li><strong>Series connection:</strong> same current through each resistor; voltage divides; total resistance is larger than the largest resistor. <strong>Parallel:</strong> same voltage across each; current divides; total resistance is smaller than the smallest resistor. Household appliances are connected in <strong>parallel</strong> so each gets full 220 V and can be switched independently.</li>
<li><strong>Heating effect of current:</strong> H = I²Rt (Joule's law). Used in electric heaters, irons, toasters, geysers and electric bulbs (filament of tungsten glows). Fuse wire has high resistance and low melting point; it melts and breaks the circuit during overloading/short circuit. <strong>Short circuit</strong> = live and neutral wires touch directly, resistance drops, current becomes huge.</li>
<li><strong>Magnetism:</strong> a current-carrying conductor produces a magnetic field around it (Oersted's discovery); electromagnets, electric bells, motors, loudspeakers and MRI use this. <strong>Fleming's left-hand rule</strong> gives the direction of force on a current-carrying conductor in a magnetic field (motor); <strong>Fleming's right-hand rule</strong> gives the direction of induced current (generator). Alternating current (AC) reverses direction periodically; in India household supply is 220 V, 50 Hz. A step-up transformer increases voltage (for power transmission), a step-down transformer decreases it (for homes).</li>
<li><strong>Lightning & safety:</strong> lightning is an electric discharge between clouds or between a cloud and the ground; a lightning conductor (Franklin rod) provides a low-resistance path to the ground. Safety: use MCB/fuse, earthing, never touch switches with wet hands, avoid using a phone plugged into mains during lightning.</li>
</ul>
<div class="callout"><strong>Channel-flagged:</strong> <strong>Ohm's law: V = IR.</strong> <strong>R = ρL/A</strong> — radius halved ⇒ 4×; length also doubled ⇒ 8×. <strong>Apsara</strong> was India's (and Asia's) first nuclear research reactor; it achieved criticality on <strong>4 August 1956</strong> at Trombay (BARC, Mumbai). It was a swimming-pool type reactor using natural uranium fuel and heavy water as moderator. <strong>Nuclear fission</strong> splits a heavy nucleus (uranium-235/plutonium-239) and releases energy; <strong>nuclear fusion</strong> joins light nuclei (happens in the Sun). India's three-stage nuclear programme: PHWRs (natural uranium + heavy water) → fast breeder reactors (plutonium) → thorium-based reactors (India has large thorium reserves in Kerala).</div>`
      }
    ],
    takeaways: [
      "SI base units: metre, kilogram, second, ampere, kelvin, mole, candela. Force = newton, work = joule, power = watt, pressure = pascal.",
      "Speed = distance/time; acceleration = (v−u)/t; v = u + at; s = ut + ½at²; v² = u² + 2as. km/h → m/s: × 5/18.",
      "Newton's laws: inertia; F = ma; action–reaction on two bodies. Momentum = mv.",
      "Work = F × s; KE = ½mv²; PE = mgh; P = W/t; 1 kWh = 3.6 × 10⁶ J; g ≈ 9.8 m/s² (max at poles, zero at Earth's centre).",
      "Pressure = force/area; liquid pressure rises with depth; atmospheric pressure ≈ 760 mm Hg; buoyancy = weight of fluid displaced; ice floats (density 0.92).",
      "Heat transfer: conduction (solids), convection (fluids), radiation (no medium needed). 0 °C = 273 K. Water has high specific heat; steam burns worse due to latent heat.",
      "Mirrors: concave converges (shaving mirror, headlight); convex diverges and gives wide field of view (rear-view mirror). Lenses: convex converges (magnifying glass, hypermetropia); concave diverges (myopia).",
      "Mirage = total internal reflection / atmospheric refraction. Rainbow = dispersion + refraction + internal reflection; red scatters least.",
      "Sound is longitudinal, needs a medium, ~343 m/s in air; frequency = pitch, amplitude = loudness; ultrasound > 20,000 Hz; echo needs ~17 m.",
      "Ohm's law V = IR; R = ρL/A (radius halved → 4×, plus length doubled → 8×). Series adds resistance; parallel reduces it; household wiring is parallel. P = VI = I²R; H = I²Rt.",
      "Apsara = first nuclear research reactor, critical on 4 August 1956, Trombay (BARC).",
      "String instruments use vibrating strings; current-carrying conductor has a magnetic field (Oersted); transformer works on electromagnetic induction."
    ]
  }
);
