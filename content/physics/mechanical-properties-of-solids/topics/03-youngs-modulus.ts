import { md, type TopicContent } from "../../../types";

export const youngsModulus: TopicContent = {
  slug: "youngs-modulus",
  name: "Young's modulus",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Young's modulus",
    jee_advanced: "Young's modulus",
  },
  prerequisites: ["hookes-law"],
  subtopics: [
    { slug: "definition", name: "Defining Young's modulus" },
    { slug: "searles-method", name: "Measuring Y with Searle's apparatus" },
    { slug: "loaded-and-composite-wires", name: "Composite wires and wires under their own weight" },
    { slug: "thermal-stress", name: "Thermal stress" },
  ],
  objectives: [
    "Calculate Young's modulus from load-extension data, and the extension of a wire from its Young's modulus.",
    "Describe how Searle's apparatus measures Young's modulus, and explain why a long thin wire and a reference wire are used.",
    "Compute the extension of composite wires and of a wire stretched by its own weight.",
    "Calculate the thermal stress and force in a rod that is heated or cooled while its ends are clamped.",
  ],
  misconceptions: [
    "Thinking Young's modulus depends on the length or thickness of the wire: it is a property of the material; a thicker wire stretches less only because its stress is smaller.",
    "Treating the weight of a hanging wire as if it all acted at the bottom: the tension falls to zero at the lower end, so the extension due to the wire's own weight is only half of what that assumption gives.",
    "Using the diameter in place of the radius in A = πr², which changes the answer by a factor of 4.",
    "Expecting the thermal stress in a clamped rod to depend on its length or area: σ = YαΔT depends on neither, though the force on the clamps is proportional to the area.",
  ],
  keyFormulas: [
    { latex: String.raw`Y = \frac{F/A}{\Delta L / L} = \frac{FL}{A\,\Delta L}`, description: "Young's modulus: longitudinal stress over longitudinal strain (Pa)" },
    { latex: String.raw`\Delta L = \frac{FL}{AY} = \frac{FL}{\pi r^2 Y}`, description: "Extension of a wire under tension F" },
    { latex: String.raw`Y = \frac{gL}{\pi r^2 s}`, description: "Searle's method, where s is the slope of the extension vs load-mass graph (m/kg)" },
    { latex: String.raw`\Delta L_{\text{own}} = \frac{\rho g L^2}{2Y} = \frac{MgL}{2AY}`, description: "Extension of a uniform hanging wire of mass M due to its own weight" },
    { latex: String.raw`\sigma_{\text{th}} = Y\alpha\,\Delta T,\qquad F = YA\alpha\,\Delta T`, description: "Thermal stress and force in a rod whose expansion is completely prevented" },
  ],
  lesson: {
    title: "Young's Modulus",
    overview: md`Young's modulus tells you how hard it is to stretch or compress a material. It decides how much a lift cable lengthens under a full load, how far a bridge sags, and how fiercely a welded railway track pushes on its fastenings on a hot afternoon. In this lesson you will define Young's modulus, use it to predict extensions (including the tricky case of a wire stretched by its own weight), see how it is measured in the laboratory with Searle's apparatus, and calculate the thermal stress in a rod that is not allowed to expand.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "Young's modulus",
        markdown: md`For tensile or compressive stress within the proportional limit, the ratio of stress to longitudinal strain is **Young's modulus**:

$$Y = \frac{\text{longitudinal stress}}{\text{longitudinal strain}} = \frac{F/A}{\Delta L/L} = \frac{FL}{A\,\Delta L}.$$

Its unit is the pascal and its dimensions are $[\text{M}\text{L}^{-1}\text{T}^{-2}]$. For most metals the value is the same in tension and in compression.

| Material | $Y$ (Pa) |
|---|---|
| Steel | $2.0 \times 10^{11}$ |
| Copper | $1.2 \times 10^{11}$ |
| Aluminium | $7.0 \times 10^{10}$ |
| Glass | $6.5 \times 10^{10}$ |
| Bone | $9.4 \times 10^{9}$ |
| Rubber | about $10^{6}$ to $10^{7}$ |

**A way to picture $Y$.** If Hooke's law held all the way, a stress equal to $Y$ would produce a strain of $1$, doubling the length. No real wire survives that ($Y$ for steel is several hundred times its breaking stress), but it shows that $Y$ is enormous compared with everyday stresses.

**Limiting cases.** A perfectly rigid body has zero strain for any stress, so its $Y$ would be infinite. Young's modulus of most materials decreases slightly as the temperature rises, because the atoms are held less tightly.

**What the extension depends on.** Rearranging,

$$\Delta L = \frac{FL}{AY} = \frac{FL}{\pi r^2 Y}.$$

For the same material and load, $\Delta L \propto L/r^2$: a longer wire stretches more (each metre of it stretches by the same amount), and a thicker wire stretches less. If a wire is **drawn** to a new length with its volume $AL$ unchanged, $A \propto 1/L$, so for the same load $\Delta L \propto L^2$.`,
      },
      {
        kind: "concept",
        id: "composite-and-own-weight",
        title: "Composite wires and wires stretched by their own weight",
        markdown: md`**Wires joined end to end.** Each wire carries the full tension $F$ (for light wires), so each stretches by its own $FL_i/(A_iY_i)$ and the extensions add:

$$\Delta L_{\text{total}} = F\left(\frac{L_1}{A_1Y_1} + \frac{L_2}{A_2Y_2}\right).$$

For example, a $1.2\ \text{m}$ steel wire ($Y = 2.0 \times 10^{11}\ \text{Pa}$) joined to a $0.80\ \text{m}$ brass wire ($Y = 1.0 \times 10^{11}\ \text{Pa}$), both of area $1.0\ \text{mm}^2$, carrying $120\ \text{N}$: the steel stretches $\dfrac{120 \times 1.2}{10^{-6} \times 2.0 \times 10^{11}} = 0.72\ \text{mm}$, the brass $\dfrac{120 \times 0.80}{10^{-6} \times 1.0 \times 10^{11}} = 0.96\ \text{mm}$, a total of $1.68\ \text{mm}$.

**A wire stretched by its own weight.** A uniform wire of length $L$, cross-section $A$ and density $\rho$ hangs from its top end. At a height $y$ above the bottom, the wire supports only the part below it, so the tension is $T(y) = \rho A g\,y$: zero at the bottom, the full weight $Mg$ at the top. A small element $dy$ stretches by $\dfrac{T(y)\,dy}{AY}$, so

$$\Delta L = \int_0^L \frac{\rho A g\,y}{AY}\,dy = \frac{\rho g L^2}{2Y} = \frac{MgL}{2AY}.$$

This is **half** the extension that the whole weight $Mg$ would produce if it hung from the end of a massless wire: on average, the wire carries half its weight. If a load $m$ also hangs at the bottom, the two effects add:

$$\Delta L = \frac{\left(m + \tfrac12 M\right) g L}{AY}.$$`,
      },
      {
        kind: "concept",
        id: "searles-method",
        title: "Measuring Y: Searle's apparatus",
        markdown: md`Searle's apparatus measures the tiny extension of a long, thin wire.

- Two long, identical wires of the same material hang side by side from a rigid support. One, the **reference wire**, carries a fixed load that keeps it straight and holds the main scale. The other, the **experimental wire**, carries a vernier scale and a hanger for slotted masses.
- A spirit level is bridged between the two wires. Adding mass to the experimental wire tilts the level; a micrometer screw is turned to level it again, and its reading gives the extension relative to the reference wire.
- The mass is increased in steps, then removed in the same steps. Equal readings on loading and unloading confirm that the wire stayed within its elastic limit.

The **reference wire** matters: if the support sags under the load or the room warms up, both wires move together, so these effects cancel in the relative reading.

Plot the extension $\Delta L$ against the added mass $m$. For a wire of length $L$ and radius $r$ (measured with a screw gauge at several places), the graph is a straight line of slope $s = \Delta L/m = gL/(\pi r^2 Y)$, so

$$Y = \frac{gL}{\pi r^2 s}.$$

A **long, thin** wire is used because $\Delta L \propto L/r^2$: it gives an extension large enough to measure accurately. The radius must be measured carefully, because it enters as $r^2$: a $1\%$ error in $r$ produces a $2\%$ error in $Y$.`,
      },
      {
        kind: "example",
        id: "example-searle",
        title: "Worked example: Y from Searle's readings",
        problem: md`In a Searle's experiment, the experimental wire is $2.0\ \text{m}$ long and $0.80\ \text{mm}$ in diameter. As the load is increased from $0$ to $4.0\ \text{kg}$, the micrometer readings show that the extension grows steadily to $0.78\ \text{mm}$, and the readings while unloading match. Taking $g = 9.8\ \text{m/s}^2$, find Young's modulus of the wire.`,
        solution: md`The readings on loading and unloading match, so the wire stayed within its elastic limit, and the steady growth means the extension is proportional to the load.

**Slope of the graph:** $s = \dfrac{0.78 \times 10^{-3}\ \text{m}}{4.0\ \text{kg}} = 1.95 \times 10^{-4}\ \text{m/kg}$.

**Area:** $r = 0.40\ \text{mm}$, so $A = \pi (4.0 \times 10^{-4})^2 = 5.03 \times 10^{-7}\ \text{m}^2$.

$$Y = \frac{gL}{A s} = \frac{9.8 \times 2.0}{(5.03 \times 10^{-7})(1.95 \times 10^{-4})} \approx 2.0 \times 10^{11}\ \text{Pa}.$$

The value suggests the wire is steel. Note how small the extension is: under a $39\ \text{N}$ load, a $2\ \text{m}$ wire stretches by less than a millimetre. That is why the micrometer and the long wire are needed.`,
      },
      {
        kind: "concept",
        id: "thermal-stress",
        title: "Thermal stress",
        markdown: md`A free rod of length $L$ heated by $\Delta T$ expands by $\alpha L\,\Delta T$, where $\alpha$ is the coefficient of linear expansion. If its ends are clamped between rigid walls, the walls must compress it back by exactly that amount. The rod is then under a compressive strain $\alpha\,\Delta T$, so by Hooke's law the **thermal stress** is

$$\sigma_{\text{th}} = Y\,\frac{\alpha L\,\Delta T}{L} = Y\alpha\,\Delta T,$$

and the force on each wall is $F = YA\alpha\,\Delta T$.

- The stress does **not** depend on the length (a longer rod would expand more but also needs more compression for the same strain) or on the area. The force does depend on the area.
- A rod clamped while hot and then **cooled** is put under tension of the same size, $YA\alpha\,\Delta T$. A wire stretched taut between two poles in summer tightens on a winter night.
- This is why railway tracks have expansion gaps (or are welded and pre-tensioned), why bridges sit on rollers, and why electric cables are hung with a sag.`,
      },
      {
        kind: "example",
        id: "example-rail",
        title: "Worked example: a welded rail on a hot day",
        problem: md`A continuously welded steel rail, fixed so that it cannot expand, was laid at $20\ ^\circ\text{C}$. On a summer afternoon in Rajasthan its temperature reaches $50\ ^\circ\text{C}$. For steel, $Y = 2.0 \times 10^{11}\ \text{Pa}$ and $\alpha = 1.2 \times 10^{-5}\ \text{K}^{-1}$; the rail's cross-section is $60\ \text{cm}^2$. Find (a) the thermal stress, (b) the compressive force in the rail and (c) the gap that a free $25\ \text{m}$ length of the same rail would need to expand freely.`,
        solution: md`$\Delta T = 30\ \text{K}$ and $A = 60 \times 10^{-4}\ \text{m}^2 = 6.0 \times 10^{-3}\ \text{m}^2$.

**(a)**

$$\sigma = Y\alpha\,\Delta T = (2.0 \times 10^{11})(1.2 \times 10^{-5})(30) = 7.2 \times 10^{7}\ \text{Pa}.$$

**(b)**

$$F = \sigma A = (7.2 \times 10^{7})(6.0 \times 10^{-3}) \approx 4.3 \times 10^{5}\ \text{N},$$

the weight of more than $40$ tonnes, pushing along each rail.

**(c)** Free expansion: $\alpha L\,\Delta T = (1.2 \times 10^{-5})(25)(30) = 9.0 \times 10^{-3}\ \text{m} = 9.0\ \text{mm}$.

The stress in (a) would be the same for a rail of any length; the length matters only for the free expansion in (c).`,
      },
      {
        kind: "check",
        id: "check-drawn-wire",
        title: "Quick check",
        prompt: md`A wire stretches by $\Delta L$ under a certain load. It is now drawn out to twice its original length, its volume staying the same. Under the same load, the new wire stretches by:`,
        options: [
          { id: "A", text: md`$2\,\Delta L$` },
          { id: "B", text: md`$4\,\Delta L$` },
          { id: "C", text: md`$8\,\Delta L$` },
          { id: "D", text: md`$\Delta L$, since the material is unchanged` },
        ],
        correctOptionId: "B",
        explanation: md`$\Delta L = \dfrac{FL}{AY}$. Drawing the wire to length $2L$ at constant volume halves its area to $A/2$. Then $\Delta L' = \dfrac{F(2L)}{(A/2)Y} = 4\,\dfrac{FL}{AY} = 4\,\Delta L$. Young's modulus is unchanged, but both the length and the area change.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $Y = \dfrac{FL}{A\,\Delta L}$, a property of the material (steel $\approx 2 \times 10^{11}\ \text{Pa}$). A rigid body would have $Y = \infty$.
- $\Delta L = \dfrac{FL}{\pi r^2 Y}$, so $\Delta L \propto L/r^2$; drawn at constant volume, $\Delta L \propto L^2$.
- Wires end to end: same tension, extensions add.
- Own weight: $\Delta L = \dfrac{MgL}{2AY} = \dfrac{\rho g L^2}{2Y}$, half the value for the weight hung at the end.
- Searle's apparatus: a long thin wire, a reference wire to cancel sag and temperature effects, and $Y = gL/(\pi r^2 s)$ from the slope $s$ of the extension-load graph.
- Clamped rod: $\sigma = Y\alpha\,\Delta T$ (independent of $L$ and $A$), $F = YA\alpha\,\Delta T$; compressive when heated, tensile when cooled.`,
      },
    ],
  },
  notes: md`## Young's modulus

### Definition
$$Y = \frac{\text{longitudinal stress}}{\text{longitudinal strain}} = \frac{FL}{A\,\Delta L}\quad (\text{Pa})$$
Typical values: steel $2.0 \times 10^{11}$, copper $1.2 \times 10^{11}$, aluminium $7.0 \times 10^{10}$, rubber about $10^{6}$ to $10^{7}\ \text{Pa}$. Perfectly rigid body: $Y \to \infty$. $Y$ usually decreases as temperature rises.

### Extension
$$\Delta L = \frac{FL}{AY} = \frac{FL}{\pi r^2 Y}$$
- Same material and load: $\Delta L \propto L/r^2$.
- Drawn wire (volume constant, $A \propto 1/L$): $\Delta L \propto L^2$.
- Wires end to end: $\Delta L = F\left(\dfrac{L_1}{A_1Y_1} + \dfrac{L_2}{A_2Y_2}\right)$.
- Equal extension needed for wires of different sizes: $F \propto r^2/L$.

### Wire under its own weight
Tension at height $y$ above the bottom: $\rho A g y$. Extension:
$$\Delta L = \frac{\rho g L^2}{2Y} = \frac{MgL}{2AY}$$
With a load $m$ at the bottom: $\Delta L = \dfrac{(m + M/2)gL}{AY}$. A rod pulled along a smooth floor by a force at one end stretches by $FL/(2AY)$ for the same reason: the tension falls linearly to zero.

### Searle's method
- Experimental and reference wires from the same support; the reference wire cancels sag of the support and temperature changes.
- Long, thin wire for a measurable extension; check that loading and unloading readings agree.
- $Y = \dfrac{gL}{\pi r^2 s}$ with $s$ the slope of $\Delta L$ vs $m$.
- $r$ enters squared: percentage error in $Y$ includes $2 \times$ the percentage error in $r$.

### Thermal stress
Rod clamped between rigid supports, temperature change $\Delta T$:
$$\sigma = Y\alpha\,\Delta T, \qquad F = YA\alpha\,\Delta T$$
Independent of length. Heating gives compression; cooling gives tension.

### Common mistakes
- Diameter used as radius.
- Forgetting the factor $\tfrac12$ for a wire's own weight.
- Thinking $Y$ changes with the wire's dimensions.
- Using $\text{cm}^2$ or $\text{mm}^2$ without converting to $\text{m}^2$.`,
  practice: [
    {
      key: "mechanical-properties-of-solids-youngs-p1",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A wire $2.0\ \text{m}$ long and $1.0\ \text{mm}$ in diameter stretches by $1.0\ \text{mm}$ when an $8.0\ \text{kg}$ mass hangs from it. Taking $g = 9.8\ \text{m/s}^2$, Young's modulus of the material is closest to:`,
      options: [
        { id: "A", text: md`$2.0 \times 10^{11}\ \text{Pa}$` },
        { id: "B", text: md`$5.0 \times 10^{10}\ \text{Pa}$` },
        { id: "C", text: md`$2.0 \times 10^{10}\ \text{Pa}$` },
        { id: "D", text: md`$1.0 \times 10^{11}\ \text{Pa}$` },
      ],
      correct: "A",
      hints: [
        md`Use $Y = \dfrac{FL}{A\,\Delta L}$ with $F = mg$.`,
        md`The radius is $0.50\ \text{mm}$, so $A = \pi (5.0 \times 10^{-4})^2\ \text{m}^2$.`,
      ],
      solution: md`$F = 8.0 \times 9.8 = 78.4\ \text{N}$ and $A = \pi (5.0 \times 10^{-4})^2 = 7.85 \times 10^{-7}\ \text{m}^2$.

$$Y = \frac{FL}{A\,\Delta L} = \frac{78.4 \times 2.0}{(7.85 \times 10^{-7})(1.0 \times 10^{-3})} \approx 2.0 \times 10^{11}\ \text{Pa}.$$`,
      commonMistakes: [
        md`Using the diameter as the radius, which gives $5.0 \times 10^{10}\ \text{Pa}$.`,
        md`Using the mass ($8.0$) as the force, which gives $2.0 \times 10^{10}\ \text{Pa}$.`,
        md`Leaving out the length $L$, which gives $1.0 \times 10^{11}\ \text{Pa}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-youngs-p2",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Two wires A and B of the same material carry equal loads. Their lengths are in the ratio $1 : 2$ and their diameters are in the ratio $1 : 2$. What is the ratio of the extension of A to that of B?`,
      options: [
        { id: "A", text: md`$2 : 1$` },
        { id: "B", text: md`$1 : 1$` },
        { id: "C", text: md`$1 : 2$` },
        { id: "D", text: md`$1 : 8$` },
      ],
      correct: "A",
      hints: [
        md`$\Delta L = \dfrac{FL}{AY}$ and $F$, $Y$ are the same for both.`,
        md`So $\Delta L \propto L/d^2$.`,
      ],
      solution: md`$$\frac{\Delta L_A}{\Delta L_B} = \frac{L_A}{L_B} \cdot \frac{d_B^2}{d_A^2} = \frac{1}{2} \cdot \frac{4}{1} = 2.$$

The ratio is $2 : 1$: the shorter wire stretches more because it is so much thinner.`,
      commonMistakes: [
        "Taking the area proportional to the diameter, which gives 1 : 1.",
        md`Multiplying by $d^2$ instead of dividing, which gives $1 : 8$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-youngs-p3",
      subtopic: "loaded-and-composite-wires",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 6.4,
      tolerance: 0.1,
      unit: "cm",
      stem: md`A uniform rubber cord $8.0\ \text{m}$ long hangs vertically from a hook, with nothing attached to its lower end. The density of the rubber is $1.2 \times 10^{3}\ \text{kg/m}^3$ and its Young's modulus is $6.0 \times 10^{6}\ \text{Pa}$. Assuming Hooke's law holds and taking $g = 10\ \text{m/s}^2$, find the extension of the cord due to its own weight, in centimetres, to one decimal place.`,
      hints: [
        "The tension is zero at the bottom and equal to the full weight at the top.",
        md`$\Delta L = \dfrac{\rho g L^2}{2Y}$.`,
      ],
      solution: md`The tension at height $y$ above the lower end is $\rho A g y$, so integrating the extension of each element gives

$$\Delta L = \frac{\rho g L^2}{2Y} = \frac{(1.2 \times 10^{3})(10)(8.0)^2}{2 \times 6.0 \times 10^{6}} = \frac{7.68 \times 10^{5}}{1.2 \times 10^{7}} = 0.064\ \text{m} = 6.4\ \text{cm}.$$

The strain, under $1\%$, is small enough for Hooke's law to be a fair approximation.`,
      commonMistakes: [
        md`Treating the whole weight as acting at the end, which doubles the answer to $12.8\ \text{cm}$.`,
        md`Forgetting to square the length.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-youngs-p4",
      subtopic: "thermal-stress",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 12,
      unit: "kN",
      stem: md`A steel rod of cross-sectional area $2.0\ \text{cm}^2$ fits exactly between two rigid walls at room temperature. It is then heated by $25\ ^\circ\text{C}$. For steel, $Y = 2.0 \times 10^{11}\ \text{Pa}$ and $\alpha = 1.2 \times 10^{-5}\ \text{K}^{-1}$. Find the force the rod exerts on each wall, in kilonewtons.`,
      hints: [
        "The walls must compress the rod by exactly the amount it would have expanded freely.",
        md`Strain $= \alpha\,\Delta T$, stress $= Y\alpha\,\Delta T$, force $=$ stress $\times A$.`,
      ],
      solution: md`The prevented strain is $\alpha\,\Delta T = (1.2 \times 10^{-5})(25) = 3.0 \times 10^{-4}$.

Thermal stress: $\sigma = Y\alpha\,\Delta T = (2.0 \times 10^{11})(3.0 \times 10^{-4}) = 6.0 \times 10^{7}\ \text{Pa}$.

Force: $F = \sigma A = (6.0 \times 10^{7})(2.0 \times 10^{-4}) = 1.2 \times 10^{4}\ \text{N} = 12\ \text{kN}$.

The rod's length is not needed.`,
      commonMistakes: [
        md`Converting $2.0\ \text{cm}^2$ as $2.0 \times 10^{-2}\ \text{m}^2$; in fact $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.`,
        "Thinking the rod's length is needed: the length cancels between the free expansion and the strain.",
      ],
    },
    {
      key: "mechanical-properties-of-solids-youngs-p5",
      subtopic: "loaded-and-composite-wires",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A uniform wire of mass $M$, length $L$, cross-sectional area $A$ and Young's modulus $Y$ hangs from a ceiling. A block, also of mass $M$, is attached to its lower end. What is the total extension of the wire?`,
      options: [
        { id: "A", text: md`$\dfrac{MgL}{AY}$` },
        { id: "B", text: md`$\dfrac{3MgL}{2AY}$` },
        { id: "C", text: md`$\dfrac{2MgL}{AY}$` },
        { id: "D", text: md`$\dfrac{MgL}{2AY}$` },
      ],
      correct: "B",
      hints: [
        "Treat the two causes of stretching separately and add the extensions.",
        md`The block gives $\dfrac{MgL}{AY}$. The wire's own weight gives half of what the same weight would give at the end.`,
      ],
      solution: md`At height $y$ above the lower end, the wire supports the block and the length $y$ of wire below:

$$T(y) = Mg + \frac{M}{L}g\,y.$$

$$\Delta L = \int_0^L \frac{T(y)}{AY}\,dy = \frac{1}{AY}\left(MgL + \frac{Mg}{L} \cdot \frac{L^2}{2}\right) = \frac{3MgL}{2AY}.$$

The block contributes $\dfrac{MgL}{AY}$ and the wire's own weight $\dfrac{MgL}{2AY}$.`,
      commonMistakes: [
        md`Adding the full weight of the wire to the load, as if it hung at the end, which gives $\dfrac{2MgL}{AY}$.`,
        md`Ignoring the wire's weight and choosing $\dfrac{MgL}{AY}$.`,
      ],
    },
  ],
};
