import { md, type TopicContent } from "../../../types";

export const bernoullisPrinciple: TopicContent = {
  slug: "bernoullis-principle",
  name: "Bernoulli's principle and its applications",
  difficulty: 4,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Bernoulli's principle and its applications",
    jee_advanced: "Bernoulli's theorem and its applications",
  },
  prerequisites: ["equation-of-continuity", "pressure-in-a-fluid"],
  subtopics: [
    { slug: "derivation", name: "Derivation and meaning" },
    { slug: "torricelli", name: "Speed of efflux and jets from a tank" },
    { slug: "venturimeter", name: "Venturimeter and pipes" },
    { slug: "dynamic-lift", name: "Dynamic lift and everyday effects" },
  ],
  objectives: [
    "Derive Bernoulli's equation by applying the work-energy theorem to an ideal fluid in steady flow.",
    "State the conditions under which Bernoulli's equation holds and identify its static, dynamic and hydrostatic terms.",
    "Calculate the speed of efflux from a tank, the range of the jet and the time to drain a tank.",
    "Apply Bernoulli's equation with continuity to venturimeters, pipes, roofs and aircraft wings.",
  ],
  misconceptions: [
    "Believing that a faster fluid exerts more pressure: in a horizontal streamline flow, where the speed is higher the pressure is lower.",
    "Applying Bernoulli's equation to viscous or turbulent flow, or between points on different streamlines of a rotational flow.",
    "Forgetting that the surface of a large tank moves so slowly that its speed can be taken as zero, or wrongly including atmospheric pressure on only one side of the equation.",
    "Measuring the depth of a hole from the bottom of the tank instead of from the free surface when finding the speed of efflux.",
  ],
  keyFormulas: [
    { latex: String.raw`p + \tfrac12 \rho v^2 + \rho g h = \text{constant}`, description: "Bernoulli's equation along a streamline (steady, incompressible, non-viscous flow)" },
    { latex: String.raw`v = \sqrt{2gh}`, description: "Torricelli: speed of efflux from a hole at depth h below the free surface of a large open tank" },
    { latex: String.raw`R = 2\sqrt{h\,(H - h)}`, description: "Horizontal range of a jet from a hole at height h above the ground, water surface at height H" },
    { latex: String.raw`v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left[(A_1/A_2)^2 - 1\right]}}`, description: "Venturimeter: speed in the wide section from the pressure difference" },
    { latex: String.raw`t = \frac{A}{a}\sqrt{\frac{2H}{g}}`, description: "Time to drain a tank of area A through a small hole of area a from depth H" },
  ],
  lesson: {
    title: "Bernoulli's Principle and Its Applications",
    overview: md`Why does a strong wind lift a tin roof off a house, why does water spurt faster from a hole near the bottom of a tank, and how does a carburettor or a perfume sprayer draw liquid up a tube? All of these follow from one statement of energy conservation for a moving fluid: Bernoulli's equation. In this lesson you will derive it from the work-energy theorem, learn exactly when it applies, and use it with the equation of continuity for tanks, pipes, venturimeters and wings.`,
    sections: [
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving Bernoulli's equation",
        markdown: md`Consider an **ideal fluid** (incompressible and non-viscous) in **steady** flow through a tube of flow. At section 1 the area is $A_1$, the speed $v_1$, the pressure $p_1$ and the height $h_1$; at section 2 these are $A_2$, $v_2$, $p_2$ and $h_2$.

Follow the fluid between the two sections for a short time $\Delta t$.

- The fluid at section 1 moves forward by $v_1\Delta t$, so a volume $\Delta V = A_1 v_1 \Delta t$ enters.
- By continuity, the same volume $\Delta V = A_2 v_2 \Delta t$ leaves at section 2.

**Work done by pressure.** The fluid behind section 1 pushes forward with force $p_1A_1$ through $v_1\Delta t$, doing work $p_1\Delta V$. At section 2 the fluid ahead pushes back, doing work $-p_2\Delta V$. Net work:

$$W = (p_1 - p_2)\,\Delta V.$$

**Change in energy.** In steady flow the fluid between the sections looks the same before and after, so the net effect is as if a mass $\Delta m = \rho\,\Delta V$ had been carried from section 1 to section 2:

$$\Delta K = \tfrac12 \rho\,\Delta V\,(v_2^2 - v_1^2), \qquad \Delta U = \rho\,\Delta V\,g\,(h_2 - h_1).$$

**Work-energy theorem.** With no viscosity there is no energy lost to heat, so $W = \Delta K + \Delta U$:

$$(p_1 - p_2)\Delta V = \tfrac12\rho\Delta V(v_2^2 - v_1^2) + \rho \Delta V g (h_2 - h_1).$$

Cancel $\Delta V$ and collect the terms for each section:

$$p_1 + \tfrac12\rho v_1^2 + \rho g h_1 = p_2 + \tfrac12\rho v_2^2 + \rho g h_2.$$

Since sections 1 and 2 were arbitrary,

$$p + \tfrac12\rho v^2 + \rho g h = \text{constant along a streamline}.$$

Every term is an **energy per unit volume**, with unit $\text{J/m}^3 = \text{N/m}^2 = \text{Pa}$.`,
      },
      {
        kind: "concept",
        id: "meaning-and-conditions",
        title: "Reading the equation, and when it holds",
        markdown: md`The three terms have names:

| Term | Name | Energy per unit volume of |
|---|---|---|
| $p$ | static pressure | pressure (work the fluid can do by pushing) |
| $\tfrac12 \rho v^2$ | dynamic pressure | motion |
| $\rho g h$ | hydrostatic term | position in the gravitational field |

Dividing by $\rho g$ gives the "heads" used by engineers: $\dfrac{p}{\rho g} + \dfrac{v^2}{2g} + h = \text{constant}$, each a length.

**Two quick consequences.**

1. **Fluid at rest** ($v = 0$ everywhere): $p + \rho g h = \text{constant}$, so $p$ increases by $\rho g d$ at a depth $d$. Hydrostatics is a special case.
2. **Horizontal flow** ($h$ constant): $p + \tfrac12 \rho v^2 = \text{constant}$. **Where the fluid moves faster, its pressure is lower.** Combined with continuity, a narrow section of a horizontal pipe has both higher speed and lower pressure.

**Conditions.** The derivation assumed:

- **steady** flow (the velocity at each point does not change with time),
- **incompressible** fluid (constant $\rho$),
- **non-viscous** fluid (no energy lost to internal friction),
- the two points lie on the **same streamline**. (If the flow is also irrotational, the constant is the same for all streamlines.)

Real liquids have some viscosity, so in long pipes the pressure falls along the flow even where the pipe is uniform. Bernoulli's equation is the ideal limit, and it fails badly for turbulent flow.`,
      },
      {
        kind: "concept",
        id: "torricelli",
        title: "Speed of efflux: Torricelli's law",
        markdown: md`A large open tank holds liquid with its free surface at depth $h$ above a small hole in the side. Take point 1 on the free surface and point 2 in the jet just outside the hole.

- Both points are open to the air: $p_1 = p_2 = p_0$.
- The tank is much wider than the hole, so by continuity the surface falls very slowly: $v_1 \approx 0$.
- Point 1 is a height $h$ above point 2.

Bernoulli's equation gives

$$p_0 + 0 + \rho g h = p_0 + \tfrac12 \rho v^2 + 0 \quad\Rightarrow\quad v = \sqrt{2gh}.$$

This is **Torricelli's law**: the liquid leaves with the speed it would gain by falling freely through the depth $h$ of the hole below the **free surface**.

**If the tank is closed** and the air above the liquid is at pressure $p$ (not $p_0$), then $v = \sqrt{\dfrac{2(p - p_0)}{\rho} + 2gh}$.

**Range of the jet.** Let the tank stand on the ground with the free surface at height $H$ and the hole at height $y$. The jet leaves horizontally with $v = \sqrt{2g(H - y)}$ and falls through $y$ in time $t = \sqrt{2y/g}$, so it lands at

$$R = vt = \sqrt{2g(H - y)}\sqrt{\frac{2y}{g}} = 2\sqrt{y\,(H - y)}.$$

The range is the same for holes at heights $y$ and $H - y$, and it is greatest, $R_{\max} = H$, for a hole at mid-height. The graph shows $R$ for a tank filled to $H = 1.0\ \text{m}$.

**Draining a tank.** If the tank has cross-sectional area $A$ and the hole has area $a \ll A$, the level falls at the rate $-A\dfrac{dh}{dt} = a\sqrt{2gh}$. Separating variables and integrating from depth $H$ to $0$:

$$t = \frac{A}{a}\sqrt{\frac{2H}{g}}.$$

The speed of efflux falls as the level drops, so the tank takes twice as long to empty as it would at a constant initial speed.`,
        plot: {
          title: "Range of the jet for a tank filled to H = 1.0 m",
          xLabel: "height of hole above ground y (m)",
          yLabel: "range R (m)",
          xDomain: [0, 1],
          yDomain: [0, 1.2],
          series: [{ label: "R = 2√(y(H − y))", expr: "2*sqrt(x*(1-x))" }],
          annotations: [{ x: 0.5, y: 1.0, text: "maximum R = H at y = H/2" }],
        },
      },
      {
        kind: "concept",
        id: "venturi-and-lift",
        title: "Venturimeter and dynamic lift",
        markdown: md`**Venturimeter.** A horizontal pipe of area $A_1$ narrows smoothly to a throat of area $A_2$. Continuity gives $v_2 = v_1 A_1/A_2$, and Bernoulli's equation along the axis gives

$$p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2) = \tfrac12 \rho v_1^2\left[\left(\frac{A_1}{A_2}\right)^2 - 1\right].$$

Measure $p_1 - p_2$ and you know the speed and the flow rate $Q = A_1 v_1$. The pressure difference is read from the difference in height $\Delta h$ of liquid in two open vertical tubes ($\Delta p = \rho g\,\Delta h$), or from a U-tube manometer containing a denser liquid of density $\rho_m$ ($\Delta p = (\rho_m - \rho) g\,\Delta h$). The carburettor of a petrol engine uses the low pressure at a throat to draw fuel into the air stream.

**Dynamic lift** is the force on a body due to its motion through a fluid.

- **Aircraft wing.** The wing's shape and tilt make the air flow faster over the top than underneath. The pressure above is therefore lower, and the pressure difference times the wing area gives an upward lift. (Equivalently, the wing deflects air downward, and the air pushes the wing up.)
- **Roofs in a storm.** Wind rushing over a roof lowers the pressure above it, while the air inside the house is nearly still at atmospheric pressure. The net upward force can tear off a light roof.
- **Sprayer and atomiser.** Fast air blown across the top of a tube dipping into a liquid lowers the pressure there, so atmospheric pressure on the liquid surface pushes the liquid up the tube and into the air stream.
- **Spinning ball.** A spinning ball drags air round with it, so the air moves faster on one side than the other. The pressure difference pushes the ball sideways and its path curves (the Magnus effect, used in table tennis top-spin).
- **Passing trains.** Stand well back from the platform edge: the fast air between you and a passing train is at lower pressure than the air behind you.`,
      },
      {
        kind: "example",
        id: "example-roof",
        title: "Worked example: wind on a roof",
        problem: md`During a cyclone, wind blows at $40\ \text{m/s}$ over the flat roof of a house. The roof has an area of $100\ \text{m}^2$ and the air inside the house is still. Taking the density of air as $1.2\ \text{kg/m}^3$ and neglecting the small height difference across the roof, find the net upward force on the roof.`,
        solution: md`Apply Bernoulli's equation between still air inside (pressure $p_{\text{in}}$, speed $0$) and moving air just above the roof (pressure $p_{\text{out}}$, speed $v$), at practically the same height:

$$p_{\text{in}} = p_{\text{out}} + \tfrac12 \rho v^2 \quad\Rightarrow\quad p_{\text{in}} - p_{\text{out}} = \tfrac12 \times 1.2 \times 40^2 = 960\ \text{Pa}.$$

The net upward force is

$$F = (p_{\text{in}} - p_{\text{out}})A = 960 \times 100 = 9.6 \times 10^4\ \text{N}.$$

That is the weight of about $9.6$ tonnes, which is why light sheet roofs are often torn off in cyclones unless they are firmly anchored. (Strictly, the inside and outside air are not on one streamline; the usual justification is that the air far from the house has a single value of $p + \tfrac12\rho v^2$.)`,
      },
      {
        kind: "example",
        id: "example-venturi",
        title: "Worked example: a venturimeter",
        problem: md`Water flows through a horizontal venturimeter whose main section has cross-sectional area $50\ \text{cm}^2$ and whose throat has area $25\ \text{cm}^2$. Open vertical tubes fitted at the main section and at the throat show a difference of $15\ \text{cm}$ in water level. Find the speed of the water in the main section and the volume flow rate. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**Pressure difference** from the two water columns:

$$p_1 - p_2 = \rho g\,\Delta h = 1000 \times 10 \times 0.15 = 1500\ \text{Pa}.$$

**Continuity:** $A_1/A_2 = 2$, so $v_2 = 2v_1$.

**Bernoulli** (horizontal):

$$p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2) = \tfrac12 \rho v_1^2(4 - 1) = 1500 v_1^2.$$

So $1500 v_1^2 = 1500$ and $v_1 = 1.0\ \text{m/s}$ (and $v_2 = 2.0\ \text{m/s}$ at the throat).

**Flow rate:**

$$Q = A_1 v_1 = 50 \times 10^{-4} \times 1.0 = 5.0 \times 10^{-3}\ \text{m}^3/\text{s} = 5.0\ \text{L/s}.$$`,
      },
      {
        kind: "check",
        id: "check-paper-sheets",
        title: "Quick check",
        prompt: md`Two sheets of paper hang vertically and parallel, a few centimetres apart. You blow air steadily into the gap between them. The sheets:`,
        options: [
          { id: "A", text: "move apart, pushed by the moving air" },
          { id: "B", text: "move towards each other" },
          { id: "C", text: "stay where they are, because the air pushes equally on both" },
          { id: "D", text: "swing in the direction of the air stream without coming closer" },
        ],
        correctOptionId: "B",
        explanation: md`The air in the gap moves fast, so by Bernoulli's equation its pressure is below the atmospheric pressure of the still air outside. The pressure difference pushes each sheet inward, and the sheets come together. Most people expect them to fly apart, which is why this demonstration is memorable.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Bernoulli's equation:** $p + \tfrac12 \rho v^2 + \rho g h = \text{constant}$ along a streamline. It is the work-energy theorem per unit volume.
- **Conditions:** steady, incompressible, non-viscous flow, along one streamline.
- **Horizontal flow:** faster means lower pressure. With continuity, a narrow section has high speed and low pressure.
- **Torricelli:** $v = \sqrt{2gh}$ for a hole at depth $h$ below the free surface. Jet range $R = 2\sqrt{y(H - y)}$, greatest ($= H$) at $y = H/2$. Draining time $t = \dfrac{A}{a}\sqrt{\dfrac{2H}{g}}$.
- **Venturimeter:** $p_1 - p_2 = \tfrac12 \rho v_1^2\left[(A_1/A_2)^2 - 1\right]$, and $Q = A_1 v_1$.
- **Dynamic lift:** wings, roofs in storms, sprayers, spinning balls and passing trains all involve low pressure where the air moves fast.`,
      },
    ],
  },
  notes: md`## Bernoulli's principle

### The equation
$$p + \tfrac12 \rho v^2 + \rho g h = \text{constant (along a streamline)}$$
Each term is energy per unit volume (Pa = J/m³): static pressure, dynamic pressure, hydrostatic term. In heads: $\dfrac{p}{\rho g} + \dfrac{v^2}{2g} + h = \text{constant}$.

### Derivation in one line
Net work by pressure on a volume $\Delta V$ moved from section 1 to section 2, $(p_1 - p_2)\Delta V$, equals the gain in kinetic plus potential energy of a mass $\rho \Delta V$. Continuity ensures the same $\Delta V$ passes both sections.

### Conditions
Steady flow; incompressible; non-viscous (no energy loss); points on the same streamline. Not valid for turbulent flow.

### Special cases
- Fluid at rest: $p + \rho g h = \text{constant}$ (hydrostatics).
- Horizontal flow: $p + \tfrac12 \rho v^2 = \text{constant}$, so higher speed means lower pressure.

### Torricelli's law
Hole at depth $h$ below the free surface of a large open tank: $v = \sqrt{2gh}$.
- Closed tank with gas at pressure $p$ above the liquid: $v = \sqrt{2(p - p_0)/\rho + 2gh}$.
- Tank on the ground, surface at height $H$, hole at height $y$: range $R = 2\sqrt{y(H - y)}$; equal for $y$ and $H - y$; $R_{\max} = H$ at $y = H/2$.
- Draining a tank of area $A$ through a hole of area $a$ ($a \ll A$): $t = \dfrac{A}{a}\sqrt{\dfrac{2H}{g}}$.

### Venturimeter
$$p_1 - p_2 = \tfrac12 \rho v_1^2\left[\left(\frac{A_1}{A_2}\right)^2 - 1\right], \qquad Q = A_1 v_1$$
Pressure difference from open tubes: $\rho g\,\Delta h$; from a manometer with liquid of density $\rho_m$: $(\rho_m - \rho)g\,\Delta h$.

### Dynamic lift
- Wing: faster air above, lower pressure above; lift $\approx \tfrac12 \rho (v_{\text{top}}^2 - v_{\text{bottom}}^2) \times \text{area}$.
- Roof in a storm: upward force $\approx \tfrac12 \rho v^2 \times \text{area}$.
- Atomiser, carburettor, spinning ball (Magnus effect), passing trains.

### Common mistakes
- Thinking faster fluid means higher pressure.
- Measuring the hole's depth from the tank bottom instead of from the free surface.
- Dropping the factor $\tfrac12$, or writing $\tfrac12\rho(v_2 - v_1)^2$ instead of $\tfrac12 \rho (v_2^2 - v_1^2)$.
- Ignoring $v_1$ in a venturimeter: the fluid in the wide section is also moving.
- Using absolute pressure of the gas in a closed tank instead of its excess over atmospheric pressure.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-bernoulli-p1",
      subtopic: "derivation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Water (density $1000\ \text{kg/m}^3$) flows steadily through a horizontal pipe. At one section its speed is $2.0\ \text{m/s}$, and at a narrower section it is $6.0\ \text{m/s}$. Treating the water as an ideal fluid, how much lower is the pressure at the narrower section?`,
      options: [
        { id: "A", text: md`$16\ \text{kPa}$` },
        { id: "B", text: md`$32\ \text{kPa}$` },
        { id: "C", text: md`$8.0\ \text{kPa}$` },
        { id: "D", text: md`$2.0\ \text{kPa}$` },
      ],
      correct: "A",
      hints: [
        md`The pipe is horizontal, so $p + \tfrac12 \rho v^2$ is the same at both sections.`,
        md`$p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2)$. Square each speed before subtracting.`,
      ],
      solution: md`$$p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2) = \tfrac12 \times 1000 \times (36 - 4) = 500 \times 32 = 1.6 \times 10^4\ \text{Pa} = 16\ \text{kPa}.$$

The pressure is lower where the water moves faster.`,
      commonMistakes: [
        md`Dropping the $\tfrac12$, which gives $32\ \text{kPa}$.`,
        md`Squaring the difference of the speeds, $\tfrac12 \rho (6 - 2)^2 = 8.0\ \text{kPa}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-bernoulli-p2",
      subtopic: "torricelli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 1.73,
      tolerance: 0.01,
      unit: "m",
      stem: md`A wide open tank stands on level ground and is filled with water to a height of $2.0\ \text{m}$. A small hole is made in its vertical side at a height of $0.50\ \text{m}$ above the ground. How far from the base of the tank does the jet strike the ground, in metres, correct to two decimal places? Take $g = 10\ \text{m/s}^2$ and neglect air resistance.`,
      hints: [
        md`The depth of the hole below the free surface is $2.0 - 0.50 = 1.5\ \text{m}$. Use Torricelli's law for the speed.`,
        md`The jet leaves horizontally and falls $0.50\ \text{m}$. Find the time of fall, then the range; or use $R = 2\sqrt{y(H - y)}$.`,
      ],
      solution: md`**Speed of efflux** (depth $1.5\ \text{m}$ below the surface):

$$v = \sqrt{2gh} = \sqrt{2 \times 10 \times 1.5} = \sqrt{30} \approx 5.48\ \text{m/s}.$$

**Time to fall** $0.50\ \text{m}$ from rest vertically:

$$t = \sqrt{\frac{2y}{g}} = \sqrt{\frac{2 \times 0.50}{10}} = \sqrt{0.10} \approx 0.316\ \text{s}.$$

**Range:** $R = vt = \sqrt{30} \times \sqrt{0.10} = \sqrt{3} \approx 1.73\ \text{m}$.

Check with $R = 2\sqrt{y(H - y)} = 2\sqrt{0.50 \times 1.5} = 2\sqrt{0.75} = 1.73\ \text{m}$.`,
      commonMistakes: [
        md`Using the hole's height above the ground ($0.50\ \text{m}$) as the depth in $\sqrt{2gh}$.`,
        md`Using the full water height ($2.0\ \text{m}$) as the depth, which gives $2.00\ \text{m}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-bernoulli-p3",
      subtopic: "venturimeter",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Water flows through a horizontal venturimeter whose main section has area $20\ \text{cm}^2$ and whose throat has area $10\ \text{cm}^2$. Open vertical tubes at the main section and at the throat show a difference in water level of $60\ \text{cm}$. Taking $g = 10\ \text{m/s}^2$, the volume flow rate is:`,
      options: [
        { id: "A", text: md`$4.0\ \text{L/s}$` },
        { id: "B", text: md`$3.5\ \text{L/s}$` },
        { id: "C", text: md`$2.8\ \text{L/s}$` },
        { id: "D", text: md`$6.9\ \text{L/s}$` },
      ],
      correct: "A",
      hints: [
        md`The pressure difference is $\rho g \Delta h$. Continuity gives $v_2 = 2v_1$.`,
        md`Use $p_1 - p_2 = \tfrac12 \rho (v_2^2 - v_1^2) = \tfrac12 \rho v_1^2 (2^2 - 1)$, then $Q = A_1 v_1$.`,
      ],
      solution: md`**Pressure difference:** $p_1 - p_2 = \rho g\,\Delta h = 1000 \times 10 \times 0.60 = 6000\ \text{Pa}$.

**Continuity:** $v_2 = v_1 A_1/A_2 = 2v_1$.

**Bernoulli:** $6000 = \tfrac12 \times 1000 \times (4v_1^2 - v_1^2) = 1500 v_1^2$, so $v_1 = 2.0\ \text{m/s}$.

**Flow rate:** $Q = A_1 v_1 = 20 \times 10^{-4} \times 2.0 = 4.0 \times 10^{-3}\ \text{m}^3/\text{s} = 4.0\ \text{L/s}$.`,
      commonMistakes: [
        md`Ignoring the speed in the main section ($6000 = \tfrac12\rho v_2^2$), which gives $3.5\ \text{L/s}$.`,
        md`Dropping the factor $\tfrac12$, which gives $2.8\ \text{L/s}$.`,
        md`Using the area ratio $2$ instead of its square, which gives $6.9\ \text{L/s}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-bernoulli-p4",
      subtopic: "torricelli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "single_correct",
      stem: md`A vertical cylindrical tank of cross-sectional area $0.50\ \text{m}^2$, open at the top, contains water to a depth of $1.8\ \text{m}$. A small hole of area $1.0\ \text{cm}^2$ is opened in the bottom. Treating the water as an ideal fluid and taking $g = 10\ \text{m/s}^2$, how long does the tank take to empty completely?`,
      options: [
        { id: "A", text: "25 min" },
        { id: "B", text: "50 min" },
        { id: "C", text: "35 min" },
        { id: "D", text: "0.5 min" },
      ],
      correct: "B",
      hints: [
        md`When the depth is $h$, water leaves at $\sqrt{2gh}$, so the level falls at the rate $-\dfrac{dh}{dt} = \dfrac{a}{A}\sqrt{2gh}$.`,
        md`Separate variables: $\displaystyle\int_H^0 \frac{dh}{\sqrt{h}} = -\frac{a}{A}\sqrt{2g}\,t$, which gives $t = \dfrac{A}{a}\sqrt{\dfrac{2H}{g}}$.`,
      ],
      solution: md`At depth $h$, Torricelli's law gives the efflux speed $\sqrt{2gh}$. Continuity between the falling surface and the jet:

$$-A\frac{dh}{dt} = a\sqrt{2gh}.$$

Separate and integrate from $h = H$ at $t = 0$ to $h = 0$:

$$\int_H^0 \frac{dh}{\sqrt{h}} = -\frac{a}{A}\sqrt{2g}\int_0^t dt \quad\Rightarrow\quad 2\sqrt{H} = \frac{a}{A}\sqrt{2g}\,t \quad\Rightarrow\quad t = \frac{A}{a}\sqrt{\frac{2H}{g}}.$$

With $A/a = 0.50/(1.0 \times 10^{-4}) = 5000$:

$$t = 5000 \times \sqrt{\frac{2 \times 1.8}{10}} = 5000 \times 0.60 = 3000\ \text{s} = 50\ \text{min}.$$`,
      commonMistakes: [
        md`Assuming the water keeps leaving at its initial speed $\sqrt{2gH} = 6\ \text{m/s}$, which gives 25 min; the speed falls as the level drops.`,
        md`Converting $1.0\ \text{cm}^2$ as $10^{-2}\ \text{m}^2$, which gives 0.5 min.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-bernoulli-p5",
      subtopic: "torricelli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "m/s",
      stem: md`A large sealed tank contains water, and the air trapped above the water is at an absolute pressure of $2.8 \times 10^5\ \text{Pa}$. A small hole in the side of the tank, $2.0\ \text{m}$ below the water surface, opens to the atmosphere (pressure $1.0 \times 10^5\ \text{Pa}$). Taking $g = 10\ \text{m/s}^2$ and the density of water as $1000\ \text{kg/m}^3$, find the speed of the water jet leaving the hole, in m/s.`,
      answer: 20,
      hints: [
        md`Apply Bernoulli's equation between the water surface (pressure $p$, speed about zero) and the jet (pressure $p_0$).`,
        md`$p + \rho g h = p_0 + \tfrac12 \rho v^2$, so $v^2 = \dfrac{2(p - p_0)}{\rho} + 2gh$.`,
      ],
      solution: md`Between the free surface (pressure $p = 2.8 \times 10^5\ \text{Pa}$, $v \approx 0$, height $h = 2.0\ \text{m}$ above the hole) and the jet (pressure $p_0$):

$$p + \rho g h = p_0 + \tfrac12 \rho v^2.$$

$$v^2 = \frac{2(p - p_0)}{\rho} + 2gh = \frac{2 \times 1.8 \times 10^5}{1000} + 2 \times 10 \times 2.0 = 360 + 40 = 400.$$

So $v = 20\ \text{m/s}$.`,
      commonMistakes: [
        md`Ignoring the excess air pressure and using $\sqrt{2gh} \approx 6.3\ \text{m/s}$.`,
        md`Using the absolute pressure $2.8 \times 10^5\ \text{Pa}$ instead of the excess over atmospheric, which gives about $24.5\ \text{m/s}$.`,
      ],
    },
  ],
};
