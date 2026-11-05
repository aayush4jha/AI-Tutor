import { md, type TopicContent } from "../../../types";

export const viscosityAndStokesLaw: TopicContent = {
  slug: "viscosity-and-stokes-law",
  name: "Viscosity, Stokes' law and terminal velocity",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "viscosity, Stoke's law, terminal velocity",
    jee_advanced: "Viscosity (Poiseuille's equation excluded) ... Stoke's law; Terminal velocity",
  },
  prerequisites: ["buoyancy"],
  subtopics: [
    { slug: "coefficient-of-viscosity", name: "Viscous force and the coefficient of viscosity" },
    { slug: "stokes-law", name: "Stokes' law" },
    { slug: "terminal-velocity", name: "Terminal velocity" },
  ],
  objectives: [
    "Define the coefficient of viscosity from Newton's law of viscous flow and state its SI unit, CGS unit and dimensions.",
    "Explain why the viscosity of a liquid falls, and that of a gas rises, with temperature.",
    "Derive the terminal velocity of a sphere falling through a viscous fluid using Stokes' law and buoyancy.",
    "Apply the scaling of terminal velocity with radius to coalescing drops, rising bubbles and the power dissipated by viscous drag.",
  ],
  misconceptions: [
    "Treating viscous drag like solid friction, independent of speed and area: viscous force is proportional to the area and the velocity gradient.",
    "Forgetting the buoyant force when finding the terminal velocity, which gives (ρ) instead of (ρ − σ) in the formula.",
    "Thinking that all bodies fall through a fluid at the same terminal speed, as in free fall: the terminal velocity grows as the square of the radius.",
    "Expecting the viscosity of every fluid to fall on heating: for gases it increases with temperature.",
  ],
  keyFormulas: [
    { latex: String.raw`F = \eta A \frac{dv}{dx}`, description: "Newton's law of viscosity: tangential force between layers (magnitude)" },
    { latex: String.raw`[\eta] = [\text{M}\,\text{L}^{-1}\text{T}^{-1}], \quad 1\ \text{poise} = 0.1\ \text{Pa s}`, description: "Dimensions and units of the coefficient of viscosity" },
    { latex: String.raw`F = 6\pi \eta r v`, description: "Stokes' law: drag on a small sphere moving slowly through a fluid" },
    { latex: String.raw`v_t = \frac{2 r^2 (\rho - \sigma) g}{9 \eta}`, description: "Terminal velocity of a sphere of density ρ in a fluid of density σ" },
    { latex: String.raw`P = F v_t = 6\pi\eta r v_t^2`, description: "Rate of heat production by viscous drag at terminal velocity" },
  ],
  lesson: {
    title: "Viscosity, Stokes' Law and Terminal Velocity",
    overview: md`Honey pours slowly, water quickly, and a raindrop falls at a gentle steady speed instead of hitting you at bullet speed. All three are effects of viscosity, the internal friction of a fluid. In this lesson you will define the coefficient of viscosity, see how it depends on temperature, meet Stokes' law for the drag on a sphere, and use it to find the terminal velocity of falling balls, raindrops and rising bubbles.`,
    sections: [
      {
        kind: "concept",
        id: "viscous-force",
        title: "Viscous force and the coefficient of viscosity",
        markdown: md`Put a thin layer of oil between a fixed table and a flat plate, and drag the plate sideways at a steady speed $v$. The oil touching the table stays at rest, and the oil touching the plate moves with the plate (fluids do not slip at a solid surface). In between, the oil moves in thin layers, each sliding over the next, with the speed rising steadily from $0$ to $v$. This orderly layered motion is called **laminar flow**.

Each layer drags the slower layer below it forward and is held back by it. This internal friction is **viscosity**. Newton found that the tangential force between layers is proportional to the area $A$ of contact and to the **velocity gradient** $dv/dx$ (the rate at which speed changes as you move across the layers):

$$F = \eta A \frac{dv}{dx}.$$

The constant $\eta$ (eta) is the **coefficient of viscosity** of the fluid. For a thin film of thickness $d$ with a linear speed profile, $dv/dx = v/d$ and $F = \eta A v/d$.

**Units and dimensions.**

$$\eta = \frac{F}{A\, (dv/dx)} \quad\Rightarrow\quad [\eta] = \frac{[\text{MLT}^{-2}]}{[\text{L}^2][\text{T}^{-1}]} = [\text{ML}^{-1}\text{T}^{-1}].$$

The SI unit is $\text{N s m}^{-2} = \text{Pa s}$ (sometimes called the poiseuille). The CGS unit is the **poise**: $1\ \text{poise} = 1\ \text{g cm}^{-1}\text{s}^{-1} = 0.1\ \text{Pa s}$.

| Fluid (about 20 °C) | $\eta$ (Pa s) |
|---|---|
| Air | $1.8 \times 10^{-5}$ |
| Water | $1.0 \times 10^{-3}$ |
| Engine oil | about $0.2$ |
| Glycerine | about $1.5$ |
| Honey | several |

Unlike solid friction, the viscous force depends on speed (through the velocity gradient) and on the contact area, and it vanishes when the relative motion stops.`,
      },
      {
        kind: "concept",
        id: "temperature-dependence",
        title: "How viscosity depends on temperature",
        markdown: md`**Liquids.** Viscosity in a liquid comes mainly from the cohesive forces between neighbouring molecules, which resist the sliding of one layer over another. Heating gives the molecules more energy to break free, so **the viscosity of a liquid decreases as the temperature rises**, often steeply. Warm honey or ghee pours much more easily than cold; water at 90 °C is about three times less viscous than at 20 °C.

**Gases.** Gas molecules are far apart and cohesion is negligible. Viscosity in a gas comes from molecules wandering between layers and carrying their forward momentum with them: a molecule that crosses from a fast layer into a slow one speeds the slow layer up, and vice versa. Hotter molecules move faster and cross more often, so **the viscosity of a gas increases with temperature**.

Viscosity also matters for machines: engine oils are graded by how their viscosity changes between a cold start and normal running temperature.`,
      },
      {
        kind: "example",
        id: "example-plate",
        title: "Worked example: dragging a plate over oil",
        problem: md`A flat plate of area $0.50\ \text{m}^2$ is pulled at a steady $0.40\ \text{m/s}$ over a horizontal fixed surface, separated from it by an oil film $1.0\ \text{mm}$ thick. The coefficient of viscosity of the oil is $1.2\ \text{poise}$. Assuming the speed varies linearly across the film, find the force needed.`,
        solution: md`Convert to SI: $\eta = 1.2\ \text{poise} = 0.12\ \text{Pa s}$ and $d = 1.0 \times 10^{-3}\ \text{m}$.

The velocity gradient is uniform:

$$\frac{dv}{dx} = \frac{v}{d} = \frac{0.40}{1.0 \times 10^{-3}} = 400\ \text{s}^{-1}.$$

At steady speed the applied force balances the viscous force:

$$F = \eta A \frac{dv}{dx} = 0.12 \times 0.50 \times 400 = 24\ \text{N}.$$

Doubling the speed or halving the film thickness would double the force: this is why a thicker oil film eases the load on moving machine parts.`,
      },
      {
        kind: "concept",
        id: "stokes-law",
        title: "Stokes' law",
        markdown: md`When a small sphere moves slowly through a viscous fluid, it drags along the layer of fluid touching it, setting up velocity gradients around it, and so feels a viscous drag opposite to its velocity.

**Dimensional argument.** Suppose the drag depends only on the viscosity $\eta$, the radius $r$ and the speed $v$: $F = k\, \eta^a r^b v^c$. Matching dimensions,

$$[\text{MLT}^{-2}] = [\text{ML}^{-1}\text{T}^{-1}]^a [\text{L}]^b [\text{LT}^{-1}]^c,$$

gives $a = 1$ (from M), then $-a - c = -2$ so $c = 1$ (from T), and $-a + b + c = 1$ so $b = 1$ (from L). So $F \propto \eta r v$. A full calculation by Stokes gives the constant $6\pi$:

$$F = 6\pi \eta r v.$$

**Conditions.** Stokes' law holds for a small, smooth, rigid sphere moving slowly enough that the flow around it stays laminar, in a fluid that extends far beyond the sphere. At higher speeds the flow becomes turbulent and the drag grows faster than $v$.`,
      },
      {
        kind: "concept",
        id: "terminal-velocity",
        title: "Terminal velocity",
        markdown: md`Release a sphere of radius $r$ and density $\rho$ in a fluid of density $\sigma$ and viscosity $\eta$. Three forces act:

- weight $\tfrac43 \pi r^3 \rho g$, downward;
- buoyant force $\tfrac43 \pi r^3 \sigma g$, upward;
- viscous drag $6\pi\eta r v$, upward (opposite to the velocity), growing as the sphere speeds up.

At first $v = 0$ and there is no drag, so the sphere accelerates. As $v$ grows, the drag grows, until the forces balance. From then on the sphere moves at a constant **terminal velocity** $v_t$:

$$6\pi\eta r v_t = \tfrac43 \pi r^3 (\rho - \sigma) g \quad\Rightarrow\quad v_t = \frac{2 r^2 (\rho - \sigma) g}{9 \eta}.$$

**Reading the formula.**

- $v_t \propto r^2$: big drops fall faster than small ones. If $n$ identical drops merge, the volume is conserved, $R = n^{1/3} r$, and the new terminal velocity is $n^{2/3}$ times the old one.
- If $\rho < \sigma$, $v_t$ is negative: the body rises. An air bubble in a liquid rises at a steady speed, and the drag on it then points **down**.
- At terminal velocity the drag does work at the rate $P = F v_t = 6\pi\eta r v_t^2$, all of it turned into heat. Since the kinetic energy is constant, this equals the rate at which the net force $(W - B)$ does work, $(W - B)v_t$.
- Measuring $v_t$ for a ball of known size and density gives $\eta$: this is the falling-ball viscometer.

**Approach to terminal velocity.** Newton's second law gives $m\, dv/dt = (W - B) - 6\pi\eta r v$, whose solution is $v = v_t\,(1 - e^{-t/\tau})$ with $\tau = m/(6\pi\eta r) = 2r^2\rho/(9\eta)$. The speed rises quickly at first and then levels off; after $5\tau$ it is within 1% of $v_t$. The graph below is for a steel ball of radius $1.5\ \text{mm}$ in glycerine (worked example below), for which $\tau \approx 2.6\ \text{ms}$.`,
        plot: {
          title: "Steel ball (r = 1.5 mm) released in glycerine",
          xLabel: "t (ms)",
          yLabel: "v (cm/s)",
          xDomain: [0, 15],
          yDomain: [0, 2.5],
          series: [
            { label: "v = vt (1 − e^(−t/τ))", expr: "2.14 * (1 - exp(-x / 2.6))" },
            { label: "terminal velocity vt", points: [[0, 2.14], [15, 2.14]], dashed: true },
          ],
          annotations: [{ x: 2.6, y: 1.35, text: "t = τ: 63% of vt" }],
        },
      },
      {
        kind: "example",
        id: "example-terminal",
        title: "Worked example: a steel ball in glycerine",
        problem: md`A steel ball of radius $1.5\ \text{mm}$ and density $7800\ \text{kg/m}^3$ is dropped into a tall jar of glycerine of density $1260\ \text{kg/m}^3$ and viscosity $1.5\ \text{Pa s}$. Find (a) its terminal velocity and (b) the viscous force on it at terminal velocity. Take $g = 9.8\ \text{m/s}^2$.`,
        solution: md`**(a)** With $r = 1.5 \times 10^{-3}\ \text{m}$:

$$v_t = \frac{2 r^2 (\rho - \sigma) g}{9\eta} = \frac{2 \times (1.5 \times 10^{-3})^2 \times (7800 - 1260) \times 9.8}{9 \times 1.5}.$$

Numerator: $2 \times 2.25 \times 10^{-6} \times 6540 \times 9.8 \approx 0.2884$; denominator: $13.5$.

$$v_t \approx 2.14 \times 10^{-2}\ \text{m/s} = 2.14\ \text{cm/s}.$$

**(b)** At terminal velocity the drag balances the weight minus the buoyant force:

$$F = 6\pi\eta r v_t = 6\pi \times 1.5 \times 1.5 \times 10^{-3} \times 2.14 \times 10^{-2} \approx 9.1 \times 10^{-4}\ \text{N}.$$

Check: $\tfrac43 \pi r^3 (\rho - \sigma) g = \tfrac43 \pi (1.5 \times 10^{-3})^3 \times 6540 \times 9.8 \approx 9.1 \times 10^{-4}\ \text{N}$. ✓

The time constant is $\tau = 2r^2\rho/(9\eta) \approx 2.6\ \text{ms}$, so the ball is within 1% of its terminal velocity after about $13\ \text{ms}$, having fallen less than a millimetre. Even so, in a viscometer the steady speed is timed over a marked section well below the surface, away from the disturbance caused by the ball's entry.`,
      },
      {
        kind: "check",
        id: "check-rising-bubble",
        title: "Quick check",
        prompt: md`A small air bubble rises through a jar of glycerine at a constant speed. The viscous force on the bubble is:`,
        options: [
          { id: "A", text: "upward, helping the buoyant force" },
          { id: "B", text: "downward, opposing the motion of the bubble" },
          { id: "C", text: "zero, because the bubble moves at constant speed" },
          { id: "D", text: "equal to the weight of the air in the bubble" },
        ],
        correctOptionId: "B",
        explanation: md`Viscous drag always opposes the velocity of a body relative to the fluid. The bubble moves up, so the drag acts down. At constant speed the forces balance: buoyant force (up) $=$ weight of the air (down) $+$ viscous drag (down). The air's weight is tiny, so the drag is nearly equal to the buoyant force, far larger than the weight of the air. A constant speed means the *net* force is zero, not the drag.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Viscosity is internal friction between fluid layers: $F = \eta A\, dv/dx$; $[\eta] = [\text{ML}^{-1}\text{T}^{-1}]$; $1\ \text{poise} = 0.1\ \text{Pa s}$.
- On heating, the viscosity of liquids decreases and that of gases increases.
- Stokes' law: $F = 6\pi\eta r v$ for a small sphere in slow, laminar flow.
- Terminal velocity: $v_t = \dfrac{2r^2(\rho - \sigma)g}{9\eta}$; do not forget the buoyant force. $v_t \propto r^2$.
- $n$ drops merging: $v_t$ becomes $n^{2/3}$ times; a bubble ($\rho < \sigma$) rises with drag pointing down.
- At terminal velocity, heat is produced at the rate $6\pi\eta r v_t^2 = (W - B)v_t$, proportional to $r^5$ for spheres of one material in one fluid.`,
      },
    ],
  },
  notes: md`## Viscosity, Stokes' law and terminal velocity

### Viscosity
Internal friction between adjacent layers of a fluid in relative motion (laminar flow). Newton's law of viscosity:
$$F = \eta A \frac{dv}{dx}$$
Thin film of thickness $d$, plate speed $v$, linear profile: $F = \eta A v/d$.
- Dimensions $[\text{ML}^{-1}\text{T}^{-1}]$; SI unit $\text{Pa s} = \text{N s m}^{-2}$; $1\ \text{poise} = 0.1\ \text{Pa s}$.
- Water $\approx 10^{-3}\ \text{Pa s}$, air $\approx 1.8 \times 10^{-5}\ \text{Pa s}$, glycerine $\approx 1.5\ \text{Pa s}$.
- Unlike solid friction, viscous force depends on area and on the velocity gradient.

### Temperature dependence
- **Liquids:** $\eta$ decreases with temperature (cohesive forces are overcome more easily).
- **Gases:** $\eta$ increases with temperature (faster molecules transfer more momentum between layers).

### Stokes' law
$$F = 6\pi\eta r v$$
Small sphere, low speed, laminar flow, fluid extending far beyond the sphere. Dimensional analysis gives $F \propto \eta r v$; the $6\pi$ comes from the full theory.

### Terminal velocity
Weight $=$ buoyant force $+$ drag:
$$v_t = \frac{2 r^2 (\rho - \sigma) g}{9\eta}$$
- $v_t \propto r^2$ and $\propto (\rho - \sigma)$.
- $\rho < \sigma$: the body (e.g. an air bubble) rises; drag acts downward.
- $n$ equal drops coalesce: $R = n^{1/3} r$, $v_t' = n^{2/3} v_t$.
- Approach: $v = v_t (1 - e^{-t/\tau})$, $\tau = \dfrac{2 r^2 \rho}{9\eta}$.
- Viscosity from a falling-ball viscometer: $\eta = \dfrac{2 r^2 (\rho - \sigma) g}{9 v_t}$.

### Power at terminal velocity
$$P = 6\pi\eta r v_t^2 = (W - B) v_t$$
For spheres of the same material in the same fluid, the drag at terminal velocity scales as $r^3$ and the power as $r^5$.

### Common mistakes
- Using $\rho$ instead of $(\rho - \sigma)$.
- Forgetting to convert poise to Pa s or mm to m.
- Taking $v_t \propto r$ (from Stokes' law alone) or $\propto r^3$ (from the weight alone) instead of $r^2$.
- Saying the drag is zero at terminal velocity: the net force is zero.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-viscosity-p1",
      subtopic: "coefficient-of-viscosity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`When the temperature is raised, the coefficient of viscosity of a liquid such as water and that of a gas such as air change as follows:`,
      options: [
        { id: "A", text: "both decrease" },
        { id: "B", text: "both increase" },
        { id: "C", text: "that of the liquid decreases, that of the gas increases" },
        { id: "D", text: "that of the liquid increases, that of the gas decreases" },
      ],
      correct: "C",
      hints: [
        "In a liquid, viscosity comes mainly from cohesive forces between neighbouring molecules.",
        "In a gas, viscosity comes from molecules carrying momentum from one layer to another. What happens to their speeds on heating?",
      ],
      solution: md`In a liquid, the resistance to layers sliding past one another comes mainly from intermolecular attraction. Heating helps molecules overcome it, so the liquid's viscosity **decreases**.

In a gas, cohesion is negligible; viscosity arises because molecules crossing between layers carry momentum with them. Hotter molecules move faster and cross more often, so the gas's viscosity **increases**. The correct option is **C**.`,
      commonMistakes: ["Assuming that, like honey, every fluid becomes less viscous when heated."],
    },
    {
      key: "mechanical-properties-of-fluids-viscosity-p2",
      subtopic: "coefficient-of-viscosity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A block of mass $0.50\ \text{kg}$ with a flat base of area $0.020\ \text{m}^2$ slides down a plane inclined at $30^\circ$ to the horizontal. It is separated from the plane by an oil film $0.10\ \text{mm}$ thick, and it moves at a constant speed of $0.50\ \text{m/s}$. Assuming a linear velocity profile across the film, what is the coefficient of viscosity of the oil? ($g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$0.043\ \text{Pa s}$` },
        { id: "B", text: md`$0.025\ \text{Pa s}$` },
        { id: "C", text: md`$0.25\ \text{Pa s}$` },
        { id: "D", text: md`$0.050\ \text{Pa s}$` },
      ],
      correct: "B",
      hints: [
        "At constant speed, the viscous force balances the component of gravity along the incline.",
        md`Set $mg\sin 30^\circ = \eta A \dfrac{v}{d}$, with $d = 0.10\ \text{mm} = 1.0 \times 10^{-4}\ \text{m}$.`,
      ],
      solution: md`The driving force along the incline is $mg\sin 30^\circ = 0.50 \times 10 \times 0.5 = 2.5\ \text{N}$. At constant speed it equals the viscous force:

$$2.5 = \eta A \frac{v}{d} = \eta \times 0.020 \times \frac{0.50}{1.0 \times 10^{-4}} = 100\,\eta.$$

$$\eta = 0.025\ \text{Pa s}\ (= 0.25\ \text{poise}).$$`,
      commonMistakes: [
        md`Using $\cos 30^\circ$ instead of $\sin 30^\circ$ (0.043 Pa s).`,
        md`Converting $0.10\ \text{mm}$ to $10^{-3}\ \text{m}$ (0.25 Pa s).`,
        "Using the full weight mg as the driving force (0.050 Pa s).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-viscosity-p3",
      subtopic: "terminal-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Twenty-seven identical small raindrops fall through air, each at a terminal velocity of $4.0\ \text{cm/s}$. They coalesce into a single drop. Assuming Stokes' law still applies, what is the terminal velocity of the big drop?`,
      options: [
        { id: "A", text: md`$12\ \text{cm/s}$` },
        { id: "B", text: md`$36\ \text{cm/s}$` },
        { id: "C", text: md`$108\ \text{cm/s}$` },
        { id: "D", text: md`$4.0\ \text{cm/s}$` },
      ],
      correct: "B",
      hints: [
        md`Volume is conserved: $\tfrac43\pi R^3 = 27 \times \tfrac43 \pi r^3$.`,
        md`Terminal velocity is proportional to the square of the radius.`,
      ],
      solution: md`Volume conservation gives $R^3 = 27 r^3$, so $R = 3r$. Since $v_t \propto r^2$ (same densities, same air),

$$v_t' = 4.0 \times \left(\frac{R}{r}\right)^2 = 4.0 \times 9 = 36\ \text{cm/s}.$$

In general, $n$ drops merging give $n^{2/3}$ times the terminal velocity.`,
      commonMistakes: [
        md`Taking $v_t \propto r$ (12 cm/s), from the drag $6\pi\eta r v$ alone.`,
        "Taking v_t proportional to the volume or mass (108 cm/s).",
        "Assuming all drops fall at the same speed, as in free fall without air (4.0 cm/s).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-viscosity-p4",
      subtopic: "terminal-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 0.78,
      tolerance: 0.01,
      unit: "Pa s",
      stem: md`In a falling-ball viscometer, a steel ball of radius $1.0\ \text{mm}$ and density $7900\ \text{kg/m}^3$ is dropped into a tall column of oil of density $900\ \text{kg/m}^3$. Well below the surface it is found to move at a steady $2.0\ \text{cm/s}$. Find the coefficient of viscosity of the oil in Pa s, correct to two decimal places. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        "A steady speed is the terminal velocity: weight = buoyant force + Stokes drag.",
        md`Rearrange $v_t = \dfrac{2r^2(\rho - \sigma)g}{9\eta}$ for $\eta$, and work in metres.`,
      ],
      solution: md`At terminal velocity,

$$\eta = \frac{2 r^2 (\rho - \sigma) g}{9 v_t} = \frac{2 \times (1.0 \times 10^{-3})^2 \times (7900 - 900) \times 10}{9 \times 2.0 \times 10^{-2}} = \frac{0.14}{0.18} \approx 0.78\ \text{Pa s}.$$

(That is $7.8$ poise, typical of a heavy oil.)`,
      commonMistakes: [
        md`Ignoring buoyancy and using $\rho$ instead of $\rho - \sigma$, which gives $0.88\ \text{Pa s}$.`,
        "Leaving the radius in mm or the speed in cm/s.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-viscosity-p5",
      subtopic: "terminal-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Two solid spheres of the same material, of radii $r$ and $2r$, fall at their terminal velocities through the same viscous liquid. What is the ratio of the rates at which heat is produced by the viscous drag on the smaller and the larger sphere?`,
      options: [
        { id: "A", text: md`$1 : 4$` },
        { id: "B", text: md`$1 : 8$` },
        { id: "C", text: md`$1 : 16$` },
        { id: "D", text: md`$1 : 32$` },
      ],
      correct: "D",
      hints: [
        md`The rate of heat production is the power of the drag, $P = F v_t$.`,
        md`At terminal velocity $F = W - B \propto r^3$, and $v_t \propto r^2$.`,
      ],
      solution: md`At terminal velocity the drag balances the weight minus the buoyant force, so $F = \tfrac43\pi r^3(\rho - \sigma)g \propto r^3$. Also $v_t \propto r^2$. The rate of heat production is

$$P = F v_t \propto r^3 \cdot r^2 = r^5.$$

$$\frac{P_1}{P_2} = \left(\frac{r}{2r}\right)^5 = \frac{1}{32}.$$

(Equivalently, $P = 6\pi\eta r v_t^2 \propto r \cdot r^4 = r^5$.)`,
      commonMistakes: [
        "Giving the ratio of the terminal velocities (1 : 4) or of the drag forces (1 : 8).",
        md`Using $P \propto v_t^2$ and forgetting that the drag coefficient $6\pi\eta r$ also depends on $r$ (1 : 16).`,
      ],
    },
  ],
};
