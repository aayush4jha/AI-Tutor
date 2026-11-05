import { md, type TopicContent } from "../../../types";

export const excessPressureDropsAndBubbles: TopicContent = {
  slug: "excess-pressure-drops-and-bubbles",
  name: "Excess pressure in drops and bubbles",
  difficulty: 4,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "excess of pressure across a curved surface, application of surface tension: drops, bubbles",
    jee_advanced: "drops, bubbles",
  },
  prerequisites: ["surface-energy-and-surface-tension"],
  subtopics: [
    { slug: "drops-and-bubbles", name: "Excess pressure in drops, bubbles and curved films" },
    { slug: "bubble-at-depth", name: "Pressure inside a bubble under a liquid" },
    { slug: "bubble-systems", name: "Bubbles in contact, connected and merging" },
  ],
  objectives: [
    "Derive the excess pressure inside a liquid drop from the force balance on a hemisphere, and from energy.",
    "Distinguish the excess pressures 2T/R, 4T/R and T/R for a drop or air bubble, a soap bubble and a cylindrical surface.",
    "Calculate the total pressure inside an air bubble at a depth in a liquid.",
    "Analyse bubbles in contact, connected bubbles and isothermal merging of soap bubbles.",
  ],
  misconceptions: [
    "Using 2T/R for a soap bubble: its thin film has two surfaces, so the excess pressure is 4T/R.",
    "Using 4T/R for an air bubble inside water: it has only one liquid-air surface, so the excess pressure is 2T/R.",
    "Expecting a larger bubble to have the larger pressure inside: excess pressure varies as 1/R, so the smaller bubble has the higher pressure.",
    "Thinking two connected bubbles share air until they are equal: air flows from the smaller (higher pressure) to the larger, so the small one shrinks further.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta p = \frac{2T}{R}`, description: "Liquid drop, or air bubble inside a liquid (one surface)" },
    { latex: String.raw`\Delta p = \frac{4T}{R}`, description: "Soap bubble in air (two surfaces)" },
    { latex: String.raw`\Delta p = T\left(\frac{1}{R_1} + \frac{1}{R_2}\right)`, description: "General curved surface with principal radii R1, R2 (cylinder: T/R)" },
    { latex: String.raw`p_{\text{in}} = p_0 + \rho g h + \frac{2T}{r}`, description: "Air bubble of radius r at depth h below the free surface" },
    { latex: String.raw`r = \frac{r_1 r_2}{r_2 - r_1}`, description: "Radius of the common film of two soap bubbles in contact (r1 < r2)" },
  ],
  lesson: {
    title: "Excess Pressure in Drops and Bubbles",
    overview: md`A curved liquid surface pulls inward like a stretched skin, so the pressure on its concave side must be higher than on its convex side. This excess pressure decides how hard you must blow to start a balloon-like soap bubble, why tiny bubbles in a fizzy drink are under high pressure, and which way air flows between two connected bubbles. In this lesson you will derive the excess pressure for drops, bubbles and cylinders and apply it to bubbles under water and to bubbles that touch, connect or merge.`,
    sections: [
      {
        kind: "concept",
        id: "drop-derivation",
        title: "Why a curved surface needs a pressure difference",
        markdown: md`Consider a spherical liquid drop of radius $R$ with surface tension $T$. Let the pressure inside be $p_{\text{in}}$ and outside $p_{\text{out}}$. Imagine cutting the drop into two hemispheres and look at the forces on the right half.

- **Surface tension.** Along the circular cut, of length $2\pi R$, the left half's surface pulls the right half with force $T$ per unit length, towards the left. Total: $2\pi R T$.
- **Pressure.** The outside pressure acts on the curved surface of the hemisphere, and its net effect is the same as $p_{\text{out}}$ acting on the flat circular face of area $\pi R^2$: a force $p_{\text{out}}\pi R^2$ towards the left. The inside pressure pushes on the flat face towards the right: $p_{\text{in}}\pi R^2$.

Equilibrium of the hemisphere:

$$p_{\text{in}}\,\pi R^2 = p_{\text{out}}\,\pi R^2 + 2\pi R T \quad\Rightarrow\quad \Delta p = p_{\text{in}} - p_{\text{out}} = \frac{2T}{R}.$$

**The same result from energy.** If the drop grows from $R$ to $R + dR$ against the pressure difference, the work done by the excess pressure, $\Delta p\,dV = \Delta p \cdot 4\pi R^2\,dR$, must supply the new surface energy $T\,dA = T \cdot 8\pi R\,dR$. So $\Delta p = 2T/R$.

**Two key facts.**

1. The pressure is always **higher on the concave side** of a curved liquid surface.
2. The excess pressure varies as $1/R$: **smaller drops and bubbles have larger excess pressures**. For water ($T = 0.072\ \text{N/m}$), a drop of radius $1\ \text{mm}$ has $\Delta p = 144\ \text{Pa}$, but a droplet of radius about $1.4\ \mu\text{m}$ has an excess pressure of about one atmosphere.`,
      },
      {
        kind: "concept",
        id: "count-the-surfaces",
        title: "Drops, air bubbles, soap bubbles and cylinders",
        markdown: md`The derivation counts one surface pulling along the cut. Count the surfaces in each case:

| Situation | Surfaces | Excess pressure inside |
|---|---|---|
| Liquid drop in air | one | $\dfrac{2T}{R}$ |
| Air bubble inside a liquid | one (liquid-air) | $\dfrac{2T}{R}$ |
| Soap bubble in air | two (inside and outside of the film) | $\dfrac{4T}{R}$ |
| Cylindrical liquid surface, e.g. a thin jet | one, curved in one direction | $\dfrac{T}{R}$ |

For the **soap bubble**, the cut through the thin film exposes two surfaces, each pulling with $2\pi RT$, so $\Delta p\,\pi R^2 = 2 \times 2\pi R T$, giving $4T/R$. (Equivalently: the pressure rises by $2T/R$ across each surface.)

For a **cylinder** of radius $R$ and length $L$, cut it lengthwise: the pressure force on the flat rectangle is $\Delta p \cdot 2RL$ and the surface pulls along two lines of length $L$: $2TL$. So $\Delta p = T/R$.

**General result (Laplace).** For any curved surface with principal radii of curvature $R_1$ and $R_2$,

$$\Delta p = T\left(\frac{1}{R_1} + \frac{1}{R_2}\right).$$

A sphere has $R_1 = R_2 = R$ (giving $2T/R$); a cylinder has $R_1 = R$, $R_2 = \infty$ (giving $T/R$); a flat surface has no excess pressure.

**An air bubble under a liquid.** At depth $h$ below the free surface, the liquid pressure is $p_0 + \rho g h$. The air inside the bubble is higher by $2T/r$:

$$p_{\text{in}} = p_0 + \rho g h + \frac{2T}{r}.$$`,
      },
      {
        kind: "example",
        id: "example-pressures",
        title: "Worked example: how big is the excess pressure?",
        problem: md`Find the excess pressure inside (a) a soap bubble of radius $1.0\ \text{cm}$ (surface tension of soap solution $0.025\ \text{N/m}$), and (b) a water drop of radius $1.0\ \text{mm}$ ($T = 0.072\ \text{N/m}$). (c) Find the radius of a water droplet whose excess pressure equals $1.01 \times 10^5\ \text{Pa}$.`,
        solution: md`**(a) Soap bubble** (two surfaces):

$$\Delta p = \frac{4T}{R} = \frac{4 \times 0.025}{0.010} = 10\ \text{Pa}.$$

**(b) Water drop** (one surface):

$$\Delta p = \frac{2T}{R} = \frac{2 \times 0.072}{1.0 \times 10^{-3}} = 144\ \text{Pa}.$$

**(c)** Set $2T/R = 1.01 \times 10^5\ \text{Pa}$:

$$R = \frac{2 \times 0.072}{1.01 \times 10^5} \approx 1.4 \times 10^{-6}\ \text{m} = 1.4\ \mu\text{m}.$$

The soap bubble is large and its film's surface tension small, so its excess pressure is tiny; this is why a soap bubble is so easy to blow. Microscopic droplets, by contrast, have enormous excess pressures.`,
      },
      {
        kind: "concept",
        id: "bubble-systems",
        title: "Bubbles that touch, connect or merge",
        markdown: md`**Two soap bubbles in contact.** Bubbles of radii $r_1 < r_2$ stick together and share a common film. The smaller bubble has the higher pressure ($4T/r_1 > 4T/r_2$), so the common film bulges **into the larger bubble**. The film is itself a double surface, so its radius $r$ satisfies

$$\frac{4T}{r} = \frac{4T}{r_1} - \frac{4T}{r_2} \quad\Rightarrow\quad \frac{1}{r} = \frac{1}{r_1} - \frac{1}{r_2} \quad\Rightarrow\quad r = \frac{r_1 r_2}{r_2 - r_1}.$$

Equal bubbles ($r_1 = r_2$) share a **flat** film.

**Two bubbles connected by a tube.** Blow two soap bubbles of different sizes on the ends of a tube and then open the valve between them. Air flows from high pressure to low: from the **smaller** bubble into the **larger**. The small bubble shrinks, which raises its pressure further, so the process runs away. It stops only when what is left of the small bubble is a cap on the end of the tube whose radius of curvature equals the radius of the now-larger big bubble.

**Two soap bubbles merging at constant temperature.** The amount of air is conserved, so (Boyle's law) the total $pV$ is the same before and after:

$$p_1 V_1 + p_2 V_2 = pV, \qquad p_i = p_0 + \frac{4T}{r_i}.$$

- **In a vacuum** ($p_0 = 0$): $\dfrac{4T}{r_1}r_1^3 + \dfrac{4T}{r_2}r_2^3 = \dfrac{4T}{R}R^3$, so $R^2 = r_1^2 + r_2^2$. (The total surface area is unchanged.)
- **Where surface tension is negligible** compared with $p_0$: the volumes simply add, $R^3 = r_1^3 + r_2^3$.

Real bubbles in air fall between these two limits.`,
      },
      {
        kind: "example",
        id: "example-bubbles-in-contact",
        title: "Worked example: two bubbles in contact",
        problem: md`Two soap bubbles of radii $4.0\ \text{cm}$ and $12\ \text{cm}$ are in contact. Find the radius of curvature of their common film, and state which way it bulges.`,
        solution: md`The pressure difference across the common film is the difference of the two excess pressures:

$$\frac{4T}{r} = \frac{4T}{4.0} - \frac{4T}{12} \quad\Rightarrow\quad \frac1r = \frac{1}{4.0} - \frac{1}{12} = \frac{3 - 1}{12} = \frac{1}{6.0}.$$

So $r = 6.0\ \text{cm}$ (check: $\dfrac{r_1 r_2}{r_2 - r_1} = \dfrac{4.0 \times 12}{8.0} = 6.0\ \text{cm}$).

The smaller bubble has the higher pressure, so the film bulges **into the larger bubble**: it is convex towards the larger bubble and its centre of curvature lies on the side of the smaller one. Note that $T$ cancels; the answer does not depend on the soap solution.`,
      },
      {
        kind: "check",
        id: "check-bubble-vs-air-bubble",
        title: "Quick check",
        prompt: md`A soap bubble of radius $r$ floats in air. An air bubble of the same radius $r$ is trapped just below the surface of the same soap solution. The ratio of the excess pressure inside the soap bubble to that inside the air bubble is:`,
        options: [
          { id: "A", text: "1 : 1" },
          { id: "B", text: "2 : 1" },
          { id: "C", text: "1 : 2" },
          { id: "D", text: "4 : 1" },
        ],
        correctOptionId: "B",
        explanation: md`The soap bubble's film has two surfaces, giving $4T/r$; the air bubble in the liquid has a single liquid-air surface, giving $2T/r$. The ratio is $2 : 1$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Pressure is higher on the **concave** side of a curved liquid surface.
- Drop or air bubble in a liquid: $\Delta p = 2T/R$. Soap bubble: $\Delta p = 4T/R$. Cylinder: $T/R$. In general $\Delta p = T(1/R_1 + 1/R_2)$.
- Derive it by balancing a hemisphere: $\Delta p\,\pi R^2 = (\text{number of surfaces}) \times 2\pi RT$; or from $\Delta p\,dV = T\,dA$.
- Smaller bubbles have **higher** pressure.
- Air bubble at depth $h$: $p_{\text{in}} = p_0 + \rho g h + 2T/r$.
- Bubbles in contact: common film radius $r = \dfrac{r_1 r_2}{r_2 - r_1}$, bulging into the larger bubble.
- Connected bubbles: air flows from the smaller to the larger.
- Isothermal merging: $\sum p_i V_i = pV$; in vacuum $R^2 = r_1^2 + r_2^2$.`,
      },
    ],
  },
  notes: md`## Excess pressure in drops and bubbles

### The basic result
Force balance on a hemisphere of radius $R$:
$$\Delta p\,\pi R^2 = 2\pi R T \quad\Rightarrow\quad \Delta p = \frac{2T}{R}$$
Energy check: $\Delta p \cdot 4\pi R^2\,dR = T \cdot 8\pi R\,dR$.

Pressure is greater on the **concave** side. Excess pressure $\propto 1/R$.

### Which formula
| Case | $\Delta p$ |
|---|---|
| Liquid drop | $2T/R$ |
| Air bubble in a liquid | $2T/R$ |
| Soap bubble in air | $4T/R$ |
| Cylindrical surface | $T/R$ |
| General surface | $T(1/R_1 + 1/R_2)$ |

### Bubble at depth $h$
$$p_{\text{in}} = p_0 + \rho g h + \frac{2T}{r}$$

### Bubbles in contact ($r_1 < r_2$)
$$\frac1r = \frac1{r_1} - \frac1{r_2}, \qquad r = \frac{r_1 r_2}{r_2 - r_1}$$
The common film bulges into the larger bubble. Equal bubbles share a flat film.

### Connected bubbles
Air flows from the smaller (higher pressure) bubble to the larger. The small bubble shrinks until it is a cap with the same radius of curvature as the large one.

### Isothermal merging of soap bubbles
Total $pV$ conserved (Boyle's law), with $p_i = p_0 + 4T/r_i$:
$$\left(p_0 + \frac{4T}{r_1}\right)r_1^3 + \left(p_0 + \frac{4T}{r_2}\right)r_2^3 = \left(p_0 + \frac{4T}{R}\right)R^3$$
- In vacuum: $R^2 = r_1^2 + r_2^2$.
- Surface tension negligible: $R^3 = r_1^3 + r_2^3$.

### Link to capillarity
Below a concave meniscus of radius $R = r/\cos\theta$ the pressure is $p_0 - 2T/R$; hydrostatics then gives the capillary rise $h = 2T\cos\theta/(\rho g r)$.

### Common mistakes
- $2T/R$ for a soap bubble, or $4T/R$ for an air bubble in water.
- Forgetting $\rho g h$ (or $p_0$) when the total pressure inside an underwater bubble is asked.
- Using the diameter in place of the radius.
- Assuming air flows from the larger bubble to the smaller.
- Adding volumes when merging bubbles in a vacuum.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-excess-pressure-p1",
      subtopic: "drops-and-bubbles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A soap bubble of radius $2.0\ \text{cm}$ is blown from a soap solution of surface tension $0.030\ \text{N/m}$. The excess of the pressure inside the bubble over the pressure outside is:`,
      options: [
        { id: "A", text: md`$3.0\ \text{Pa}$` },
        { id: "B", text: md`$6.0\ \text{Pa}$` },
        { id: "C", text: md`$0.060\ \text{Pa}$` },
        { id: "D", text: md`$300\ \text{Pa}$` },
      ],
      correct: "B",
      hints: [
        "How many surfaces does a soap bubble's film have?",
        md`$\Delta p = 4T/R$ with $R$ in metres.`,
      ],
      solution: md`A soap bubble has two surfaces, so

$$\Delta p = \frac{4T}{R} = \frac{4 \times 0.030}{0.020} = 6.0\ \text{Pa}.$$`,
      commonMistakes: [
        md`Using $2T/R$, as for a drop, which gives $3.0\ \text{Pa}$.`,
        md`Leaving $R$ in centimetres, which gives $0.060\ \text{Pa}$.`,
        md`Dividing by $R^2$ instead of $R$, which gives $300\ \text{Pa}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-excess-pressure-p2",
      subtopic: "bubble-at-depth",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 11.44,
      tolerance: 0.06,
      unit: "kPa",
      stem: md`An air bubble of radius $0.10\ \text{mm}$ is held at a depth of $1.0\ \text{m}$ below the surface of a pond. The surface tension of water is $0.072\ \text{N/m}$ and its density $1000\ \text{kg/m}^3$; take $g = 10\ \text{m/s}^2$. By how much does the pressure inside the bubble exceed atmospheric pressure? Give your answer in kPa, correct to two decimal places.`,
      hints: [
        md`The water just outside the bubble is at $p_0 + \rho g h$. The air inside is higher than this by the excess pressure of a curved surface.`,
        md`An air bubble in water has one surface: excess $2T/r$.`,
      ],
      solution: md`**Hydrostatic part:** $\rho g h = 1000 \times 10 \times 1.0 = 10\,000\ \text{Pa}$.

**Surface-tension part** (one surface): $\dfrac{2T}{r} = \dfrac{2 \times 0.072}{1.0 \times 10^{-4}} = 1440\ \text{Pa}$.

$$p_{\text{in}} - p_0 = \rho g h + \frac{2T}{r} = 10\,000 + 1440 = 11\,440\ \text{Pa} = 11.44\ \text{kPa}.$$`,
      commonMistakes: [
        md`Using $4T/r$ (soap-bubble formula), which gives $12.88\ \text{kPa}$.`,
        md`Ignoring the depth and giving only $2T/r = 1.44\ \text{kPa}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-excess-pressure-p3",
      subtopic: "bubble-systems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two soap bubbles of radii $3.0\ \text{cm}$ and $6.0\ \text{cm}$ come into contact and stick together. The radius of curvature of the film common to both bubbles is:`,
      options: [
        { id: "A", text: md`$2.0\ \text{cm}$` },
        { id: "B", text: md`$3.0\ \text{cm}$` },
        { id: "C", text: md`$6.0\ \text{cm}$` },
        { id: "D", text: md`$9.0\ \text{cm}$` },
      ],
      correct: "C",
      hints: [
        "The pressure difference across the common film equals the difference between the excess pressures of the two bubbles.",
        md`$\dfrac{4T}{r} = \dfrac{4T}{r_1} - \dfrac{4T}{r_2}$.`,
      ],
      solution: md`$$\frac{1}{r} = \frac{1}{r_1} - \frac{1}{r_2} = \frac{1}{3.0} - \frac{1}{6.0} = \frac{1}{6.0} \quad\Rightarrow\quad r = 6.0\ \text{cm}.$$

Equivalently $r = \dfrac{r_1 r_2}{r_2 - r_1} = \dfrac{18}{3.0} = 6.0\ \text{cm}$. The film bulges into the larger bubble, because the smaller one is at higher pressure.`,
      commonMistakes: [
        md`Adding the reciprocals, $\dfrac{r_1 r_2}{r_1 + r_2} = 2.0\ \text{cm}$, as if the pressures added.`,
        md`Adding the radii, $9.0\ \text{cm}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-excess-pressure-p4",
      subtopic: "bubble-systems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two soap bubbles, one small and one large, are blown on the two ends of a tube fitted with a closed valve. The valve is then opened so that air can pass freely between the bubbles. What happens?`,
      options: [
        { id: "A", text: "Air flows from the larger bubble into the smaller one until both have the same radius." },
        { id: "B", text: "Air flows from the smaller bubble into the larger one; the smaller bubble shrinks and the larger one grows." },
        { id: "C", text: "No air flows, because both bubbles are open to the same atmosphere." },
        { id: "D", text: "Air flows from the smaller bubble into the larger one until both bubbles have equal volumes." },
      ],
      correct: "B",
      hints: [
        md`Compare the pressures inside: $p_0 + 4T/r$. Which bubble has the higher pressure?`,
        "As the smaller bubble loses air and shrinks, does its pressure rise or fall?",
      ],
      solution: md`The pressure inside a soap bubble is $p_0 + 4T/r$, so the **smaller** bubble is at the **higher** pressure. When the valve opens, air flows from the smaller bubble into the larger. As the small bubble shrinks its radius falls and its pressure rises even more, while the large bubble's pressure falls as it grows. The flow therefore continues: it stops only when the remnant of the small bubble is a cap whose radius of curvature equals the radius of the large bubble. The bubbles never become equal, so B is correct.`,
      commonMistakes: [
        "Expecting the bubbles to equalise, like two connected balloons of rubber that is barely stretched.",
        "Thinking the larger bubble, holding more air, must push air into the smaller one.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-excess-pressure-p5",
      subtopic: "bubble-systems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "cm",
      stem: md`Two soap bubbles of radii $3.0\ \text{cm}$ and $4.0\ \text{cm}$ are inside a vacuum chamber. They coalesce to form a single bubble, and the temperature stays constant throughout. Find the radius of the new bubble, in cm.`,
      answer: 5,
      hints: [
        md`In a vacuum, the pressure inside a soap bubble of radius $r$ is just $4T/r$.`,
        md`At constant temperature the total $pV$ of the air is conserved: $\dfrac{4T}{r_1}\cdot\dfrac43\pi r_1^3 + \dfrac{4T}{r_2}\cdot\dfrac43\pi r_2^3 = \dfrac{4T}{R}\cdot\dfrac43\pi R^3$.`,
      ],
      solution: md`Inside each bubble the pressure is $p = 4T/r$ (outside pressure zero). The air is conserved and the temperature is constant, so by Boyle's law the total $pV$ is unchanged:

$$\frac{4T}{r_1}\cdot\frac43\pi r_1^3 + \frac{4T}{r_2}\cdot\frac43\pi r_2^3 = \frac{4T}{R}\cdot\frac43\pi R^3.$$

Cancelling $\dfrac{16\pi T}{3}$:

$$r_1^2 + r_2^2 = R^2 \quad\Rightarrow\quad R = \sqrt{3.0^2 + 4.0^2} = 5.0\ \text{cm}.$$`,
      commonMistakes: [
        md`Adding volumes, $R^3 = r_1^3 + r_2^3$, which gives about $4.5\ \text{cm}$; that would be right only if the pressure were the same in all three bubbles.`,
        "Adding the radii to get 7 cm.",
      ],
    },
  ],
};
