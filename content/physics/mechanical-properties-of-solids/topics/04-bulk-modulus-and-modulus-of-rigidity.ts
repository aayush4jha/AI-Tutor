import { md, type TopicContent } from "../../../types";

export const bulkModulusAndModulusOfRigidity: TopicContent = {
  slug: "bulk-modulus-and-modulus-of-rigidity",
  name: "Bulk modulus and modulus of rigidity",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "bulk modulus and modulus of rigidity",
    jee_advanced: "Modulus of rigidity and bulk modulus in mechanics",
  },
  prerequisites: ["youngs-modulus"],
  subtopics: [
    { slug: "bulk-modulus", name: "Bulk modulus and compressibility" },
    { slug: "density-change", name: "Changes in volume, density and size under pressure" },
    { slug: "modulus-of-rigidity", name: "Modulus of rigidity (shear modulus)" },
    { slug: "comparing-moduli", name: "Comparing the moduli of solids, liquids and gases" },
  ],
  objectives: [
    "Calculate the fractional change in volume, density or linear size of a body under a pressure change using the bulk modulus.",
    "Calculate shearing stress, angle of shear and lateral displacement using the modulus of rigidity.",
    "Explain why solids have all three elastic moduli while liquids and gases have only a bulk modulus.",
    "Compare the bulk moduli and compressibilities of solids, liquids and gases.",
  ],
  misconceptions: [
    "Reporting a negative bulk modulus: the minus sign in B = −Δp/(ΔV/V) is there because the volume decreases when the pressure increases, so B itself is positive.",
    "Thinking liquids have a modulus of rigidity or a Young's modulus: a fluid at rest cannot resist a shear or keep a length of its own, so it has only a bulk modulus.",
    "Using the area of the face perpendicular to the force for shearing stress: the tangential force acts on the face parallel to it.",
    "Equating the fractional change in radius of a sphere to the fractional change in its volume: ΔV/V = 3Δr/r, so the radius changes by one-third of the volume fraction.",
  ],
  keyFormulas: [
    { latex: String.raw`B = -\frac{\Delta p}{\Delta V / V}`, description: "Bulk modulus: hydraulic stress over volume strain (Pa); positive because ΔV < 0 when Δp > 0" },
    { latex: String.raw`k = \frac{1}{B}`, description: "Compressibility: fractional decrease in volume per unit increase in pressure (Pa⁻¹)" },
    { latex: String.raw`\frac{\Delta \rho}{\rho} = -\frac{\Delta V}{V} = \frac{\Delta p}{B}`, description: "Fractional increase in density under a small pressure increase" },
    { latex: String.raw`\frac{\Delta V}{V} = 3\,\frac{\Delta r}{r}`, description: "Small changes for a sphere (or a cube, with the edge in place of r)" },
    { latex: String.raw`G = \frac{F/A}{\theta},\qquad \theta \approx \frac{\Delta x}{L}`, description: "Modulus of rigidity: shearing stress over shear strain; A is the face on which F acts tangentially" },
  ],
  lesson: {
    title: "Bulk Modulus and Modulus of Rigidity",
    overview: md`Young's modulus describes stretching. Two other ways of deforming a body need their own moduli: squeezing it from all sides, as the sea squeezes a submarine, and shearing it, as a sideways push slides the top of a block relative to its base. In this lesson you will meet the **bulk modulus**, which measures resistance to compression and applies to solids, liquids and gases alike, and the **modulus of rigidity**, which measures resistance to shear and exists only for solids. Together with Young's modulus they complete the description of elastic behaviour.`,
    sections: [
      {
        kind: "concept",
        id: "bulk-modulus",
        title: "Bulk modulus: resisting compression",
        markdown: md`When a body is immersed in a fluid and the pressure increases by $\Delta p$, it is pushed in equally on every face. This **hydraulic stress** $\Delta p$ produces a **volume strain** $\Delta V/V$, with no change of shape. Within the elastic limit the two are proportional, and the **bulk modulus** is

$$B = -\frac{\Delta p}{\Delta V/V}.$$

The minus sign makes $B$ positive: an increase in pressure ($\Delta p > 0$) causes a decrease in volume ($\Delta V < 0$). The unit is the pascal.

The reciprocal of the bulk modulus is the **compressibility**,

$$k = \frac{1}{B} = -\frac{1}{V}\frac{\Delta V}{\Delta p}\quad (\text{unit } \text{Pa}^{-1}),$$

the fractional decrease in volume per unit increase in pressure.

| Substance | $B$ (Pa) |
|---|---|
| Steel | $1.6 \times 10^{11}$ |
| Copper | $1.4 \times 10^{11}$ |
| Glass | $3.7 \times 10^{10}$ |
| Mercury | $2.5 \times 10^{10}$ |
| Water | $2.2 \times 10^{9}$ |
| Air (at atmospheric pressure, constant temperature) | $1.0 \times 10^{5}$ |

Solids are the least compressible, because their atoms are already packed close together and the repulsive forces rise steeply when they are pushed closer. Liquids are compressible only slightly (to compress water by $1\%$ needs about $2.2 \times 10^{7}\ \text{Pa}$, some $220$ atmospheres). Gases are more than twenty thousand times as compressible as water; for a gas, $B$ also depends on whether the temperature is held constant during compression.`,
      },
      {
        kind: "concept",
        id: "density-and-size",
        title: "What happens to density and size",
        markdown: md`**Density.** The mass $m = \rho V$ of a sample does not change when it is compressed, so $\rho V$ is constant. For small changes, $\dfrac{\Delta\rho}{\rho} + \dfrac{\Delta V}{V} = 0$, and therefore

$$\frac{\Delta\rho}{\rho} = -\frac{\Delta V}{V} = \frac{\Delta p}{B}.$$

The density goes up by the same fraction as the volume goes down. At a depth $h$ in the sea, the extra pressure is $\rho g h$ and water there is denser by the fraction $\rho g h / B$.

**Linear size.** For a sphere, $V = \tfrac43 \pi r^3$, so for small changes

$$\frac{\Delta V}{V} = 3\,\frac{\Delta r}{r}.$$

The radius shrinks by **one-third** of the fractional volume change. The same holds for each edge of a cube ($V = a^3$). A $0.3\%$ decrease in volume means only a $0.1\%$ decrease in radius.

**Why Bernoulli's and Pascal's analyses can treat water as incompressible.** For the pressures met in pipes and tanks (up to a few atmospheres), $\Delta V/V$ for water is about $10^{-4}$ or less. The approximation of an incompressible liquid is therefore excellent, which is why it is used throughout the next chapter on fluids.`,
      },
      {
        kind: "example",
        id: "example-oil-compression",
        title: "Worked example: compressing the oil in a hydraulic press",
        problem: md`A hydraulic press contains $2.0\ \text{L}$ of oil of density $850\ \text{kg/m}^3$ and bulk modulus $1.6 \times 10^{9}\ \text{Pa}$. When the press is working, the pressure of the oil rises by $8.0 \times 10^{6}\ \text{Pa}$. Find (a) the decrease in the volume of the oil and (b) the density of the oil under pressure.`,
        solution: md`**(a)** From $B = -\dfrac{\Delta p}{\Delta V/V}$:

$$\frac{\Delta V}{V} = -\frac{\Delta p}{B} = -\frac{8.0 \times 10^{6}}{1.6 \times 10^{9}} = -5.0 \times 10^{-3}.$$

With $V = 2.0\ \text{L} = 2.0 \times 10^{-3}\ \text{m}^3$:

$$\Delta V = -(5.0 \times 10^{-3})(2.0 \times 10^{-3}) = -1.0 \times 10^{-5}\ \text{m}^3 = -10\ \text{mL}.$$

The oil loses $10\ \text{mL}$, half a percent of its volume, which is why the pump has to push a little extra oil in before the press starts to move.

**(b)** The density rises by the same fraction:

$$\rho' = \rho\left(1 + \frac{\Delta p}{B}\right) = 850 \times 1.005 \approx 854\ \text{kg/m}^3.$$`,
      },
      {
        kind: "concept",
        id: "modulus-of-rigidity",
        title: "Modulus of rigidity: resisting shear",
        markdown: md`Fix the bottom face of a block and push its top face sideways with a force $F$ spread over the top face of area $A$. The block does not change volume; it changes **shape**, its vertical faces tilting through a small angle $\theta$. If the top face shifts by $\Delta x$ relative to the bottom and the block's height is $L$,

$$\text{shearing stress} = \frac{F}{A}, \qquad \text{shear strain} = \theta \approx \tan\theta = \frac{\Delta x}{L}.$$

The **modulus of rigidity** (shear modulus) is their ratio:

$$G = \frac{F/A}{\theta} = \frac{FL}{A\,\Delta x}.$$

Here $A$ is the area of the face **parallel** to the force, and $L$ is the distance between the two sheared faces, **perpendicular** to the force. Do not use the formula for Young's modulus with these lengths swapped.

| Material | $G$ (Pa) | $Y$ (Pa) |
|---|---|---|
| Aluminium | $2.5 \times 10^{10}$ | $7.0 \times 10^{10}$ |
| Copper | $4.2 \times 10^{10}$ | $1.2 \times 10^{11}$ |
| Steel | $8.4 \times 10^{10}$ | $2.0 \times 10^{11}$ |

For metals, $G$ is roughly one-third to two-fifths of $Y$: it is easier to slide layers of atoms past one another than to pull them apart. Twisting a rod or shaft (torsion) is also a shear deformation, so the stiffness of a car's drive shaft or the wire of a torsion balance is set by $G$.`,
      },
      {
        kind: "example",
        id: "example-shear",
        title: "Worked example: shearing a metal cube",
        problem: md`An aluminium cube of edge $5.0\ \text{cm}$ ($G = 2.5 \times 10^{10}\ \text{Pa}$) has its lower face clamped. A force of $1.0 \times 10^{5}\ \text{N}$ is applied tangentially and uniformly over its upper face. Find the shear strain and the displacement of the upper face relative to the lower face.`,
        solution: md`The force acts on the upper face, of area $A = (0.050)^2 = 2.5 \times 10^{-3}\ \text{m}^2$:

$$\text{shearing stress} = \frac{1.0 \times 10^{5}}{2.5 \times 10^{-3}} = 4.0 \times 10^{7}\ \text{Pa}.$$

$$\theta = \frac{\text{stress}}{G} = \frac{4.0 \times 10^{7}}{2.5 \times 10^{10}} = 1.6 \times 10^{-3}\ \text{rad} \quad (\approx 0.09^\circ).$$

The faces are $L = 0.050\ \text{m}$ apart, so

$$\Delta x = \theta L = (1.6 \times 10^{-3})(0.050) = 8.0 \times 10^{-5}\ \text{m} = 0.080\ \text{mm}.$$

Even a ten-tonne sideways force barely tilts a solid aluminium cube.`,
      },
      {
        kind: "concept",
        id: "comparing-moduli",
        title: "Which moduli does each state of matter have?",
        markdown: md`| State | Young's modulus $Y$ | Bulk modulus $B$ | Modulus of rigidity $G$ |
|---|---|---|---|
| Solid | yes | yes | yes |
| Liquid | no | yes | no ($G = 0$) |
| Gas | no | yes | no ($G = 0$) |

- A fluid has no shape of its own, so it cannot keep a length under tension and has **no Young's modulus**.
- A fluid at rest cannot resist a tangential force; any shearing stress, however small, makes it flow. So its **modulus of rigidity is zero**. (Viscosity, which you will meet in the next chapter, resists the *rate* of shear in a moving fluid, not a static shear.)
- Every substance resists compression, so all three states have a **bulk modulus**: largest for solids, smaller for liquids and far smaller for gases.

**Going further: Poisson's ratio.** A wire that is stretched also becomes thinner. The ratio of the lateral contraction strain to the longitudinal strain is called Poisson's ratio; it is about $0.3$ for most metals and close to $0.5$ for rubber, which hardly changes volume as it stretches. For a uniform (isotropic) material, it links $Y$, $B$ and $G$, so only two of the three moduli are independent. You will not need these relations in this chapter, but they explain why $G$ is always smaller than $Y$ for metals.`,
      },
      {
        kind: "check",
        id: "check-liquid-moduli",
        title: "Quick check",
        prompt: md`Which of the elastic moduli can be defined for water?`,
        options: [
          { id: "A", text: "Young's modulus, bulk modulus and modulus of rigidity" },
          { id: "B", text: "Only the bulk modulus" },
          { id: "C", text: "Only the modulus of rigidity" },
          { id: "D", text: "Young's modulus and bulk modulus, but not the modulus of rigidity" },
        ],
        correctOptionId: "B",
        explanation: md`Water at rest cannot resist a shearing force, so $G = 0$, and it has no fixed length to stretch, so Young's modulus is not defined. It does resist being squeezed, so it has a bulk modulus, about $2.2 \times 10^{9}\ \text{Pa}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Bulk modulus: $B = -\dfrac{\Delta p}{\Delta V/V}$ (positive). Compressibility $k = 1/B$.
- $B$: solids $\sim 10^{11}$, water $2.2 \times 10^{9}$, air $\sim 10^{5}\ \text{Pa}$.
- Under a pressure rise $\Delta p$: $\dfrac{\Delta\rho}{\rho} = -\dfrac{\Delta V}{V} = \dfrac{\Delta p}{B}$, and the radius of a sphere changes by one-third of the volume fraction.
- Modulus of rigidity: $G = \dfrac{F/A}{\theta}$, $\theta \approx \dfrac{\Delta x}{L}$; $A$ is the face parallel to $F$, $L$ the distance between the sheared faces. For metals $G \approx Y/3$.
- Solids have $Y$, $B$ and $G$; liquids and gases have only $B$.`,
      },
    ],
  },
  notes: md`## Bulk modulus and modulus of rigidity

### Bulk modulus
Hydraulic stress $\Delta p$ (equal on all faces) produces a volume strain $\Delta V/V$ with no change of shape:
$$B = -\frac{\Delta p}{\Delta V/V}$$
- $B > 0$; the minus sign accounts for $\Delta V < 0$ when $\Delta p > 0$.
- Compressibility: $k = 1/B$ ($\text{Pa}^{-1}$).
- Values: steel $1.6 \times 10^{11}$, copper $1.4 \times 10^{11}$, mercury $2.5 \times 10^{10}$, water $2.2 \times 10^{9}$, air $\approx 1.0 \times 10^{5}\ \text{Pa}$ (isothermal, at 1 atm).
- Solids are least compressible, gases most.

### Consequences of compression
- Density: $\dfrac{\Delta\rho}{\rho} = \dfrac{\Delta p}{B}$ (mass fixed).
- Sphere or cube: $\dfrac{\Delta V}{V} = 3\,\dfrac{\Delta r}{r}$.
- At depth $h$ in a liquid, $\Delta p = \rho g h$.
- A liquid heated in a rigid sealed container: the pressure rises by $B\gamma\,\Delta T$, where $\gamma$ is its coefficient of volume expansion (the pressure must undo the free expansion).

### Modulus of rigidity (shear modulus)
$$G = \frac{\text{shearing stress}}{\text{shear strain}} = \frac{F/A}{\theta},\qquad \theta \approx \frac{\Delta x}{L}$$
- $A$: the face on which the tangential force acts.
- $L$: the distance between the two sheared faces; $\Delta x$: their relative sideways shift.
- Shape changes, volume does not.
- Metals: $G \approx Y/3$ (aluminium $2.5 \times 10^{10}$, steel $8.4 \times 10^{10}\ \text{Pa}$).
- Twisting (torsion) of a rod is a shear.

### Which moduli exist
| | $Y$ | $B$ | $G$ |
|---|---|---|---|
| Solid | ✓ | ✓ | ✓ |
| Liquid, gas | ✗ | ✓ | $0$ |

### Common mistakes
- Dropping the minus sign or giving $B$ a negative value.
- Using the perpendicular face for shearing stress.
- Using $\Delta V/V$ for the fractional change in radius (it is a third of that).
- Converting percentages carelessly: $0.05\% = 5 \times 10^{-4}$.`,
  practice: [
    {
      key: "mechanical-properties-of-solids-bulk-rigidity-p1",
      subtopic: "bulk-modulus",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The bulk modulus of water is $2.2 \times 10^{9}\ \text{Pa}$. When the pressure on a sample of water is increased by $2.2 \times 10^{6}\ \text{Pa}$, its volume:`,
      options: [
        { id: "A", text: md`decreases by $0.10\%$` },
        { id: "B", text: md`decreases by $1.0\%$` },
        { id: "C", text: md`increases by $0.10\%$` },
        { id: "D", text: md`decreases by $0.010\%$` },
      ],
      correct: "A",
      hints: [
        md`$\dfrac{\Delta V}{V} = -\dfrac{\Delta p}{B}$.`,
        "Convert the fraction to a percentage, and think about the sign.",
      ],
      solution: md`$$\frac{\Delta V}{V} = -\frac{\Delta p}{B} = -\frac{2.2 \times 10^{6}}{2.2 \times 10^{9}} = -1.0 \times 10^{-3} = -0.10\%.$$

The volume decreases by $0.10\%$.`,
      commonMistakes: [
        "Ignoring the sign and saying the volume increases.",
        md`Converting $10^{-3}$ to $1\%$ instead of $0.1\%$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-bulk-rigidity-p2",
      subtopic: "comparing-moduli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which one of the following statements about elastic moduli is correct?`,
      options: [
        { id: "A", text: "A liquid has a bulk modulus and a Young's modulus, but no modulus of rigidity." },
        { id: "B", text: "At atmospheric pressure, air is less compressible than water." },
        { id: "C", text: "For a given metal, the modulus of rigidity is smaller than Young's modulus." },
        { id: "D", text: "The bulk modulus of a steel ball is larger for a larger ball." },
      ],
      correct: "C",
      hints: [
        "Can a liquid keep a length of its own under tension?",
        "Compare the tabulated values of G and Y for aluminium, copper and steel.",
      ],
      solution: md`- **A — incorrect.** A liquid has only a bulk modulus. It has no Young's modulus (it cannot be stretched as a wire), and its modulus of rigidity is zero.
- **B — incorrect.** The bulk modulus of air at atmospheric pressure is about $10^{5}\ \text{Pa}$, some $20\,000$ times smaller than that of water, so air is far **more** compressible.
- **C — correct.** For metals $G$ is roughly a third of $Y$: for steel, $G = 8.4 \times 10^{10}\ \text{Pa}$ against $Y = 2.0 \times 10^{11}\ \text{Pa}$.
- **D — incorrect.** A modulus is a property of the material, not of the size of the sample.`,
      commonMistakes: [
        "Choosing A by forgetting that a fluid cannot sustain tension along a length.",
        "Thinking a bigger sample has a bigger modulus because it needs a bigger force for the same change.",
      ],
    },
    {
      key: "mechanical-properties-of-solids-bulk-rigidity-p3",
      subtopic: "density-change",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 0.69,
      tolerance: 0.01,
      unit: "%",
      stem: md`A sealed flexible bag of sea water is lowered from the surface to a depth of $1.5\ \text{km}$ in the Arabian Sea. Take the density of sea water as $1030\ \text{kg/m}^3$ (unchanged with depth for computing the pressure), its bulk modulus as $2.2 \times 10^{9}\ \text{Pa}$, and $g = 9.8\ \text{m/s}^2$. Find the percentage decrease in the volume of the water in the bag, to two decimal places.`,
      hints: [
        md`The extra pressure at depth $h$ is $\Delta p = \rho g h$.`,
        md`Then $\left|\dfrac{\Delta V}{V}\right| = \dfrac{\Delta p}{B}$; multiply by $100$.`,
      ],
      solution: md`Increase in pressure:

$$\Delta p = \rho g h = 1030 \times 9.8 \times 1500 = 1.514 \times 10^{7}\ \text{Pa}.$$

Fractional decrease in volume:

$$\frac{|\Delta V|}{V} = \frac{\Delta p}{B} = \frac{1.514 \times 10^{7}}{2.2 \times 10^{9}} = 6.88 \times 10^{-3} = 0.688\%.$$

To two decimal places, the volume decreases by $0.69\%$ (and the density rises by the same fraction).`,
      commonMistakes: [
        "Reporting the fraction 0.0069 instead of the percentage.",
        md`Adding atmospheric pressure to $\Delta p$: only the change in pressure between the surface and the depth matters.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-bulk-rigidity-p4",
      subtopic: "density-change",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "integer",
      answer: 50,
      unit: "μm",
      stem: md`A solid sphere of radius $5.0\ \text{cm}$ is made of a material of bulk modulus $1.0 \times 10^{10}\ \text{Pa}$. It is placed in a pressure chamber, and the pressure around it is raised by $3.0 \times 10^{7}\ \text{Pa}$. By how many micrometres does its radius decrease?`,
      hints: [
        md`First find the fractional change in volume, $\Delta p/B$.`,
        md`For a sphere, $\dfrac{\Delta V}{V} = 3\,\dfrac{\Delta r}{r}$.`,
      ],
      solution: md`$$\frac{|\Delta V|}{V} = \frac{\Delta p}{B} = \frac{3.0 \times 10^{7}}{1.0 \times 10^{10}} = 3.0 \times 10^{-3}.$$

Since $V \propto r^3$, $\dfrac{|\Delta r|}{r} = \dfrac{1}{3}\,\dfrac{|\Delta V|}{V} = 1.0 \times 10^{-3}$, so

$$|\Delta r| = (1.0 \times 10^{-3})(5.0 \times 10^{-2}\ \text{m}) = 5.0 \times 10^{-5}\ \text{m} = 50\ \mu\text{m}.$$`,
      commonMistakes: [
        md`Using $\Delta r/r = \Delta V/V$, which gives $150\ \mu\text{m}$.`,
        md`Using the diameter instead of the radius, which gives $100\ \mu\text{m}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-bulk-rigidity-p5",
      subtopic: "modulus-of-rigidity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A $50\ \text{kg}$ machine rests on four identical rubber pads. Each pad is $5.0\ \text{cm} \times 5.0\ \text{cm}$ in area and $2.0\ \text{cm}$ thick, and the modulus of rigidity of the rubber is $1.0 \times 10^{6}\ \text{Pa}$. A horizontal force of $100\ \text{N}$ pushes the machine, which does not slide; the pads share the force equally. By how much does the machine move sideways? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$0.20\ \text{mm}$` },
        { id: "B", text: md`$0.80\ \text{mm}$` },
        { id: "C", text: md`$1.0\ \text{mm}$` },
        { id: "D", text: md`$0.50\ \text{mm}$` },
      ],
      correct: "A",
      hints: [
        "Only the horizontal force shears the pads; the weight compresses them. How much horizontal force does each pad carry?",
        md`Shear strain $= \dfrac{F/A}{G}$; sideways shift $=$ strain $\times$ thickness.`,
      ],
      solution: md`Each pad carries $100/4 = 25\ \text{N}$ of horizontal force on its top face of area $(0.050)^2 = 2.5 \times 10^{-3}\ \text{m}^2$:

$$\text{shearing stress} = \frac{25}{2.5 \times 10^{-3}} = 1.0 \times 10^{4}\ \text{Pa}, \qquad \theta = \frac{1.0 \times 10^{4}}{1.0 \times 10^{6}} = 1.0 \times 10^{-2}.$$

The two sheared faces of a pad (top and bottom) are $2.0\ \text{cm}$ apart:

$$\Delta x = \theta L = (1.0 \times 10^{-2})(0.020) = 2.0 \times 10^{-4}\ \text{m} = 0.20\ \text{mm}.$$

The $500\ \text{N}$ weight acts perpendicular to the pads and does not contribute to the shear.`,
      commonMistakes: [
        "Letting one pad carry the whole 100 N, which gives 0.80 mm.",
        "Using the weight shared among the pads (125 N each) as the shearing force, which gives 1.0 mm.",
        "Multiplying the strain by the 5.0 cm side instead of the 2.0 cm thickness, which gives 0.50 mm.",
      ],
    },
  ],
};
