import { md, type TopicContent } from "../../../types";

export const angleOfContactAndCapillaryRise: TopicContent = {
  slug: "angle-of-contact-and-capillary-rise",
  name: "Angle of contact and capillary rise",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "angle of contact ... capillary rise",
    jee_advanced: "angle of contact ... capillary rise",
  },
  prerequisites: ["surface-energy-and-surface-tension"],
  subtopics: [
    { slug: "angle-of-contact", name: "Cohesion, adhesion and angle of contact" },
    { slug: "capillary-rise", name: "Capillary rise and Jurin's law" },
    { slug: "special-cases", name: "Short, tilted and accelerated tubes; parallel plates" },
  ],
  objectives: [
    "Define the angle of contact and relate whether it is acute or obtuse to the relative strength of adhesion and cohesion.",
    "Derive the capillary rise formula from the balance between surface-tension force and the weight of the liquid column.",
    "Calculate capillary rise or depression for tubes and parallel plates, using Jurin's law for changes of radius.",
    "Predict what happens in a tube of insufficient length, a tilted tube and a tube in an accelerating lift.",
  ],
  misconceptions: [
    "Expecting liquid to overflow from a capillary tube that is shorter than the natural rise: the meniscus flattens (its radius grows) and the liquid stops at the top.",
    "Thinking that the length of liquid in a tilted capillary equals the vertical rise: the vertical height is unchanged, so the length along the tube is larger.",
    "Measuring the angle of contact outside the liquid: it is measured inside the liquid, between the solid surface and the tangent to the liquid surface.",
    "Using the diameter of the tube in place of the radius in h = 2T cos θ/(ρgr), which halves the answer.",
  ],
  keyFormulas: [
    { latex: String.raw`h = \frac{2T\cos\theta}{\rho g r}`, description: "Capillary rise (negative for depression) in a tube of radius r" },
    { latex: String.raw`h\,r = \text{constant}`, description: "Jurin's law: for a given liquid and tube material, rise is inversely proportional to radius" },
    { latex: String.raw`h\,R = \frac{2T}{\rho g}`, description: "h times the meniscus radius R = r/cos θ is fixed; used for tubes of insufficient length" },
    { latex: String.raw`h = \frac{2T\cos\theta}{\rho g d}`, description: "Rise between two parallel plates a distance d apart" },
  ],
  lesson: {
    title: "Angle of Contact and Capillary Rise",
    overview: md`Dip a fine glass tube into water and the water climbs up inside it; dip it into mercury and the mercury sinks below the outside level. A cotton wick draws oil up to the flame, and blotting paper soaks up ink, for the same reason. In this lesson you will learn how the angle of contact describes whether a liquid wets a solid, derive the height of capillary rise, and handle the special cases that JEE problems love: short tubes, tilted tubes, lifts and parallel plates.`,
    sections: [
      {
        kind: "concept",
        id: "angle-of-contact",
        title: "Cohesion, adhesion and the angle of contact",
        markdown: md`Where a liquid surface meets a solid, two kinds of attraction compete:

- **cohesion**, between molecules of the liquid, and
- **adhesion**, between liquid molecules and molecules of the solid.

The outcome shows in the shape of the liquid surface near the wall. The **angle of contact** $\theta$ is the angle between the solid surface and the tangent to the liquid surface at the point of contact, **measured inside the liquid**.

| Case | Angle of contact | Behaviour | Example |
|---|---|---|---|
| Adhesion relatively strong | $\theta < 90^\circ$ | liquid **wets** the solid; meniscus concave (curving up at the wall) | water and clean glass, $\theta \approx 0^\circ$ |
| Adhesion relatively weak | $\theta > 90^\circ$ | liquid does not wet; meniscus convex (curving down at the wall); drops bead up | mercury and glass, $\theta \approx 140^\circ$; water on a waxy leaf |

More precisely, the contact line is in equilibrium under three surface tensions: solid-air $S_{sa}$, solid-liquid $S_{sl}$ and liquid-air $S_{la}$. Balancing them along the solid surface gives

$$S_{sa} = S_{sl} + S_{la}\cos\theta \quad\Rightarrow\quad \cos\theta = \frac{S_{sa} - S_{sl}}{S_{la}}.$$

The angle of contact is a property of the **pair** of substances (and of how clean the surface is), not of the liquid alone.

**Changing it on purpose.**

- **Wetting agents** such as soaps and detergents reduce $\theta$, so water spreads into the fibres of a cloth.
- **Waterproofing agents** coat fabric so that $\theta$ with water becomes obtuse; water then forms beads and runs off instead of soaking in.`,
      },
      {
        kind: "concept",
        id: "capillary-rise",
        title: "Capillary rise: the force balance",
        markdown: md`A clean tube of small internal radius $r$ (a **capillary**) dips vertically into a liquid of density $\rho$ and surface tension $T$, with angle of contact $\theta$. The liquid rises to a height $h$ above the outside level.

**Upward force.** Along the circle where the liquid surface meets the glass (length $2\pi r$), the surface pulls on the wall with force $T$ per unit length, directed along the liquid surface at angle $\theta$ to the wall. By Newton's third law, the wall pulls the liquid with an equal and opposite force. Its vertical component is $T\cos\theta$ per unit length, so the total upward force on the liquid is

$$F = 2\pi r\,T\cos\theta.$$

**Weight of the raised column** (neglecting the small amount of liquid in the meniscus itself):

$$W = (\pi r^2 h)\,\rho g.$$

**Equilibrium:** $2\pi r T\cos\theta = \pi r^2 h \rho g$, so

$$h = \frac{2T\cos\theta}{\rho g r}.$$

**Reading the formula.**

- $\theta < 90^\circ$: $\cos\theta > 0$, so the liquid **rises** (water in glass).
- $\theta > 90^\circ$: $\cos\theta < 0$, so $h$ is negative: the liquid is **depressed** below the outside level (mercury in glass).
- **Jurin's law:** for a given liquid and tube material, $h \propto 1/r$, i.e. $hr = \text{constant}$. Halve the radius and the rise doubles.

The graph shows the rise of water ($T = 0.073\ \text{N/m}$, $\theta = 0$, $g = 9.8\ \text{m/s}^2$) for radii from $0.1$ to $1\ \text{mm}$: fine tubes give dramatic rises.

**Another way to see it.** The meniscus is a spherical cap of radius $R = r/\cos\theta$. Just below a concave surface the pressure is lower than atmospheric by $2T/R$ (you will derive this in the next topic). The liquid rises until hydrostatic pressure makes up the difference: $\rho g h = 2T/R = 2T\cos\theta/r$, the same result.

**Where you see it.** Oil climbing a lamp wick, ink soaking into blotting paper, water spreading through a towel or through soil. (Capillarity alone cannot lift sap to the top of a tall tree; other effects are needed.)`,
        plot: {
          title: "Capillary rise of water against tube radius",
          xLabel: "tube radius r (mm)",
          yLabel: "rise h (mm)",
          xDomain: [0.1, 1],
          yDomain: [0, 160],
          series: [{ label: "h = 2T/(ρgr)", expr: "14.9/x" }],
          annotations: [{ x: 0.5, y: 29.8, text: "r = 0.5 mm: h ≈ 3.0 cm" }],
        },
      },
      {
        kind: "example",
        id: "example-water-and-mercury",
        title: "Worked example: water rises, mercury falls",
        problem: md`A clean glass capillary tube of internal radius $0.50\ \text{mm}$ is dipped vertically (a) into water, with $T = 0.073\ \text{N/m}$, $\theta = 0^\circ$ and $\rho = 1000\ \text{kg/m}^3$, and (b) into mercury, with $T = 0.465\ \text{N/m}$, $\theta = 140^\circ$ and $\rho = 13\,600\ \text{kg/m}^3$. Find the capillary rise or depression in each case. Take $g = 9.8\ \text{m/s}^2$.`,
        solution: md`Use $h = \dfrac{2T\cos\theta}{\rho g r}$ with $r = 5.0 \times 10^{-4}\ \text{m}$.

**(a) Water:**

$$h = \frac{2 \times 0.073 \times 1}{1000 \times 9.8 \times 5.0 \times 10^{-4}} = \frac{0.146}{4.9} \approx 0.0298\ \text{m} \approx 3.0\ \text{cm}\ \text{(rise)}.$$

**(b) Mercury:** $\cos 140^\circ \approx -0.766$.

$$h = \frac{2 \times 0.465 \times (-0.766)}{13\,600 \times 9.8 \times 5.0 \times 10^{-4}} = \frac{-0.712}{66.6} \approx -0.0107\ \text{m}.$$

The mercury is **depressed** by about $1.1\ \text{cm}$ below the outside level, with a convex meniscus. Its surface tension is over six times that of water, but its large density and obtuse angle of contact reverse and reduce the effect.`,
      },
      {
        kind: "concept",
        id: "special-cases",
        title: "Special cases",
        markdown: md`**Tube of insufficient length.** Suppose water would rise to $h$ in a tube, but only a length $h' < h$ sticks out above the water. The liquid rises to the top and **does not overflow**. At the top, the liquid surface can no longer climb, so it flattens: the meniscus radius $R$ increases until the reduced upward pull just supports the shorter column. Since $\rho g h = 2T/R$ in all cases,

$$h R = h' R' \quad\Rightarrow\quad R' = R\,\frac{h}{h'}.$$

(An overflowing capillary would be a perpetual-motion machine: water falling back could drive a wheel for ever.)

**Tilted tube.** The rise is set by pressure balance, which depends only on the **vertical** height. If the tube makes an angle $\alpha$ with the vertical, the vertical height is still $h$, and the length of liquid along the tube is

$$\ell = \frac{h}{\cos\alpha}.$$

**Accelerating lift.** In a lift accelerating upward with $a$, the effective gravity is $g + a$, so $h' = \dfrac{2T\cos\theta}{\rho (g + a) r}$ is smaller. Accelerating downward, $h$ is larger; in free fall ($g_{\text{eff}} = 0$) the liquid climbs to the top of any tube.

**Two parallel plates** a small distance $d$ apart, dipped vertically into a liquid. Take a strip of width $L$. There are two contact lines, each of length $L$, giving an upward force $2TL\cos\theta$; the raised liquid has weight $\rho g h L d$. So

$$h = \frac{2T\cos\theta}{\rho g d},$$

which is **half** the rise in a tube whose diameter equals the gap $d$.

**Energy.** Surface tension does work $2\pi r T\cos\theta \times h$ in raising the column, but the column's potential energy is only half of this ($mg \times h/2$, since its centre of mass is at $h/2$). The other half is turned into heat as the rising liquid overshoots, oscillates and is brought to rest by viscosity.`,
      },
      {
        kind: "example",
        id: "example-short-tube",
        title: "Worked example: a tube that is too short",
        problem: md`Water rises $6.0\ \text{cm}$ in a long clean capillary tube (angle of contact zero). The same tube is now pushed down so that only $4.0\ \text{cm}$ of it projects above the water surface. Describe what happens and find the new radius of curvature of the meniscus in terms of the tube radius $r$.`,
        solution: md`The water rises to the top of the tube and stops; it does **not** overflow.

In the long tube, $\theta = 0$, so the meniscus is a hemisphere of radius $R = r/\cos 0^\circ = r$. In every case $\rho g h = 2T/R$, so the product $hR$ is fixed:

$$h R = h' R' \quad\Rightarrow\quad R' = R\,\frac{h}{h'} = r \times \frac{6.0}{4.0} = 1.5\,r.$$

The meniscus becomes flatter (radius $1.5r$, so the surface meets the glass at an angle $\cos^{-1}(1/1.5) \approx 48^\circ$ to the vertical), exactly enough that its upward pull supports the shorter $4.0\ \text{cm}$ column.`,
      },
      {
        kind: "check",
        id: "check-waterproofing",
        title: "Quick check",
        prompt: md`A raincoat fabric is treated with a waterproofing agent. The treatment works because it makes the angle of contact between water and the fabric:`,
        options: [
          { id: "A", text: "close to zero, so that water spreads in a thin layer and evaporates quickly" },
          { id: "B", text: "greater than 90°, so that water forms beads and does not soak into the fibres" },
          { id: "C", text: "exactly 90°, so that there is no capillary rise or depression" },
          { id: "D", text: "unchanged, while raising the surface tension of the water" },
        ],
        correctOptionId: "B",
        explanation: md`The gaps between fibres act like capillaries. With an obtuse angle of contact, $\cos\theta < 0$, so water is pushed **out** of the gaps (capillary depression) and stands on the surface as beads that roll off. Detergents do the opposite: they reduce $\theta$ so water soaks in.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Angle of contact** $\theta$: between the solid and the tangent to the liquid surface, measured inside the liquid. $\theta < 90^\circ$: wets, concave meniscus, rise. $\theta > 90^\circ$: does not wet, convex meniscus, depression.
- Water-glass $\theta \approx 0^\circ$; mercury-glass $\theta \approx 140^\circ$. Detergents lower $\theta$; waterproofing raises it.
- **Capillary rise:** $h = \dfrac{2T\cos\theta}{\rho g r}$ from $2\pi rT\cos\theta = \pi r^2 h\rho g$. **Jurin's law:** $hr = \text{constant}$.
- **Short tube:** no overflow; $hR = h'R'$, so the meniscus flattens.
- **Tilted tube:** same vertical height; length along the tube $h/\cos\alpha$.
- **Lift:** replace $g$ by $g + a$ (upward acceleration). **Parallel plates:** $h = \dfrac{2T\cos\theta}{\rho g d}$.
- Only half the work done by surface tension is stored as potential energy; the rest becomes heat.`,
      },
    ],
  },
  notes: md`## Angle of contact and capillary rise

### Angle of contact
Angle between the solid surface and the tangent to the liquid surface at the contact point, **measured inside the liquid**.
- $\theta < 90^\circ$: adhesion dominates, liquid wets, concave meniscus, capillary rise (water-clean glass, $\theta \approx 0^\circ$).
- $\theta > 90^\circ$: cohesion dominates, liquid does not wet, convex meniscus, capillary depression (mercury-glass, $\theta \approx 140^\circ$).
- Equilibrium of the contact line: $S_{sa} = S_{sl} + S_{la}\cos\theta$.
- Depends on the solid-liquid pair and cleanliness. Wetting agents (detergents) lower $\theta$; waterproofing agents raise it above $90^\circ$.

### Capillary rise
Force balance on the raised column in a tube of radius $r$:
$$2\pi r\,T\cos\theta = \pi r^2 h\,\rho g \quad\Rightarrow\quad h = \frac{2T\cos\theta}{\rho g r}$$
- Negative $h$ means depression.
- **Jurin's law:** $hr = \text{constant}$ for a given liquid and tube material.
- With meniscus radius $R = r/\cos\theta$: $\rho g h = 2T/R$, so $hR = 2T/(\rho g)$.

### Special cases
- **Insufficient length** $h' < h$: liquid reaches the top, no overflow; meniscus radius becomes $R' = Rh/h'$.
- **Tilted tube** at angle $\alpha$ to the vertical: vertical rise unchanged; length of column $= h/\cos\alpha$.
- **Lift** accelerating upward with $a$: $h' = \dfrac{2T\cos\theta}{\rho (g + a) r}$; downward: use $g - a$; free fall: liquid fills the tube.
- **Parallel plates**, gap $d$: $h = \dfrac{2T\cos\theta}{\rho g d}$ (half the rise in a tube of diameter $d$).

### Energy
Work by surface tension $= 2\pi rT\cos\theta \cdot h$; potential energy gained $= \tfrac12$ of this. The other half is dissipated as heat.

### Common mistakes
- Using the diameter for $r$.
- Forgetting $\cos\theta$, or its sign for $\theta > 90^\circ$.
- Expecting overflow from a short tube.
- Taking the length of a tilted column equal to $h$.
- Using $g - a$ for a lift accelerating upward.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-capillary-p1",
      subtopic: "angle-of-contact",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A clean glass capillary tube is dipped vertically into a dish of mercury. Which statement correctly describes and explains what is observed?`,
      options: [
        { id: "A", text: "The mercury rises in the tube and its meniscus is concave, because the angle of contact is acute." },
        { id: "B", text: "The mercury level in the tube falls below the outside level and its meniscus is convex, because the angle of contact is obtuse." },
        { id: "C", text: "The mercury level in the tube falls and its meniscus is concave, because adhesion between mercury and glass is stronger than cohesion." },
        { id: "D", text: "The mercury level in the tube equals the outside level, because mercury is too dense to be affected by surface tension." },
      ],
      correct: "B",
      hints: [
        "Does mercury wet glass? Think of how mercury forms round beads on a glass plate.",
        md`In $h = \dfrac{2T\cos\theta}{\rho g r}$, what is the sign of $\cos\theta$ when $\theta \approx 140^\circ$?`,
      ],
      solution: md`For mercury and glass, cohesion is much stronger than adhesion, and the angle of contact is about $140^\circ$ (obtuse). Then $\cos\theta < 0$, so $h = \dfrac{2T\cos\theta}{\rho g r}$ is negative: the mercury is **depressed** below the outside level, and its surface near the glass curves downward, giving a **convex** meniscus. Option B is correct.`,
      commonMistakes: [
        "Assuming every liquid rises in a capillary, as water does.",
        "Thinking a large density stops capillary effects altogether: it only reduces their size.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-capillary-p2",
      subtopic: "capillary-rise",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      unit: "mm",
      stem: md`A clean glass capillary tube of internal radius $0.20\ \text{mm}$ is dipped vertically into water (surface tension $0.072\ \text{N/m}$, angle of contact $0^\circ$, density $1000\ \text{kg/m}^3$). Taking $g = 10\ \text{m/s}^2$, find the height to which the water rises in the tube, in millimetres.`,
      answer: 72,
      hints: [
        md`Use $h = \dfrac{2T\cos\theta}{\rho g r}$ with $r$ in metres.`,
        md`$r = 2.0 \times 10^{-4}\ \text{m}$ and $\cos 0^\circ = 1$.`,
      ],
      solution: md`$$h = \frac{2T\cos\theta}{\rho g r} = \frac{2 \times 0.072 \times 1}{1000 \times 10 \times 2.0 \times 10^{-4}} = \frac{0.144}{2.0} = 0.072\ \text{m} = 72\ \text{mm}.$$`,
      commonMistakes: [
        "Treating 0.20 mm as the diameter and using r = 0.10 mm, which doubles the answer.",
        "Dropping the factor 2, which gives 36 mm.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-capillary-p3",
      subtopic: "special-cases",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Water rises to a height $h$ in a capillary tube kept in a stationary lift. The lift now moves upward with a constant acceleration of $g/2$. When the water column has settled, its height in the tube is:`,
      options: [
        { id: "A", text: md`$\dfrac{2h}{3}$` },
        { id: "B", text: md`$\dfrac{3h}{2}$` },
        { id: "C", text: md`$2h$` },
        { id: "D", text: md`$h$` },
      ],
      correct: "A",
      hints: [
        "In the lift's frame, the liquid behaves as if gravity were stronger. What is the effective value of g?",
        md`$h \propto \dfrac{1}{g_{\text{eff}}}$ with $g_{\text{eff}} = g + a$.`,
      ],
      solution: md`In the lift's frame, the column feels an effective gravity $g_{\text{eff}} = g + a = \tfrac32 g$. The surface-tension force is unchanged, so

$$h' = \frac{2T\cos\theta}{\rho\,g_{\text{eff}}\,r} = h\,\frac{g}{g_{\text{eff}}} = h \times \frac{1}{3/2} = \frac{2h}{3}.$$`,
      commonMistakes: [
        md`Using $g - a$ for upward acceleration, which gives $2h$.`,
        md`Multiplying by $g_{\text{eff}}/g$ instead of dividing, which gives $3h/2$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-capillary-p4",
      subtopic: "special-cases",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Water rises $6.0\ \text{cm}$ in a long vertical capillary tube. The tube is now tilted so that it makes an angle of $60^\circ$ with the vertical, its lower end still dipping in the water. The length of the water column inside the tube is:`,
      options: [
        { id: "A", text: md`$12\ \text{cm}$` },
        { id: "B", text: md`$6.0\ \text{cm}$` },
        { id: "C", text: md`$3.0\ \text{cm}$` },
        { id: "D", text: md`$6.9\ \text{cm}$` },
      ],
      correct: "A",
      hints: [
        "The pressure balance depends only on the vertical height of the column. Does tilting change that height?",
        md`If the column has length $\ell$ along a tube at angle $\alpha$ to the vertical, its vertical height is $\ell\cos\alpha$.`,
      ],
      solution: md`The surface-tension pull and the meniscus are unchanged, so the vertical height of the column stays $h = 6.0\ \text{cm}$. Along a tube at $60^\circ$ to the vertical,

$$\ell = \frac{h}{\cos 60^\circ} = \frac{6.0}{0.5} = 12\ \text{cm}.$$`,
      commonMistakes: [
        md`Multiplying by $\cos 60^\circ$ instead of dividing, which gives $3.0\ \text{cm}$.`,
        md`Using the angle with the horizontal in place of the angle with the vertical: $6.0/\cos 30^\circ \approx 6.9\ \text{cm}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-capillary-p5",
      subtopic: "capillary-rise",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 2.88,
      tolerance: 0.02,
      unit: "cm",
      stem: md`Two clean, flat glass plates are held vertical and parallel, $0.50\ \text{mm}$ apart, with their lower edges dipping in water (surface tension $0.072\ \text{N/m}$, angle of contact $0^\circ$, density $1000\ \text{kg/m}^3$). Neglecting edge effects and taking $g = 10\ \text{m/s}^2$, find the height to which water rises between the plates, in cm, correct to two decimal places.`,
      hints: [
        md`Take a strip of the plates of width $L$. Along how many contact lines does surface tension pull the water up, and how long is each?`,
        md`Upward force $2TL$; weight of the raised water $\rho g h L d$.`,
      ],
      solution: md`For a strip of width $L$, the water touches each plate along a line of length $L$, so the upward surface-tension force is $2TL\cos\theta = 2TL$. The raised water forms a slab of volume $hLd$:

$$2TL = \rho g h L d \quad\Rightarrow\quad h = \frac{2T}{\rho g d} = \frac{2 \times 0.072}{1000 \times 10 \times 5.0 \times 10^{-4}} = 0.0288\ \text{m} = 2.88\ \text{cm}.$$

For comparison, a tube of **diameter** $0.50\ \text{mm}$ would give $5.76\ \text{cm}$: the plates give exactly half.`,
      commonMistakes: [
        md`Treating the gap as a tube of radius $d/2$, which gives $5.76\ \text{cm}$.`,
        md`Counting only one plate's contact line, which gives $1.44\ \text{cm}$.`,
      ],
    },
  ],
};
