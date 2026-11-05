import { md, type TopicContent } from "../../../types";

export const elasticBehaviourStressStrain: TopicContent = {
  slug: "elastic-behaviour-stress-strain",
  name: "Elastic behaviour and stress-strain relationship",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Elastic behaviour, stress-strain relationship",
    jee_advanced: "(implied by) Hooke's law, Young's modulus",
  },
  prerequisites: [],
  subtopics: [
    { slug: "elasticity-and-plasticity", name: "Elasticity, plasticity and restoring forces" },
    { slug: "stress", name: "Types of stress" },
    { slug: "strain", name: "Types of strain" },
    { slug: "stress-strain-curve", name: "The stress-strain curve" },
  ],
  objectives: [
    "Distinguish elastic, plastic and (ideally) rigid behaviour, and explain elasticity in terms of interatomic forces.",
    "Calculate tensile, compressive, shearing and hydraulic stress, and the corresponding longitudinal, shear and volume strains.",
    "Interpret the stress-strain curve of a metal wire: proportional limit, elastic limit (yield point), ultimate tensile strength and fracture point.",
    "Classify materials as ductile, brittle or elastomeric from the shape of their stress-strain curves.",
  ],
  misconceptions: [
    "Thinking rubber is more elastic than steel because it stretches more: in physics a material is more elastic if it needs a larger stress for the same strain, so steel is far more elastic.",
    "Using the wrong area: tensile stress uses the cross-section perpendicular to the force, while shearing stress uses the area of the face parallel to the force.",
    "Treating the proportional limit and the elastic limit as the same point: just beyond the proportional limit stress is no longer proportional to strain, yet the wire still recovers fully until the elastic limit.",
    "Giving strain a unit: strain is a ratio of two lengths (or two volumes, or an angle in radians), so it is dimensionless.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{stress} = \frac{F}{A}`, description: "Restoring force per unit area (Pa); equals the applied force per unit area in equilibrium" },
    { latex: String.raw`\text{longitudinal strain} = \frac{\Delta L}{L}`, description: "Fractional change in length under tensile or compressive stress" },
    { latex: String.raw`\text{shear strain} = \frac{\Delta x}{L} = \tan\theta \approx \theta`, description: "Relative sideways displacement of two faces a distance L apart" },
    { latex: String.raw`\text{volume strain} = \frac{\Delta V}{V}`, description: "Fractional change in volume under hydraulic stress (a pressure change)" },
    { latex: String.raw`L_{\max} = \frac{\sigma_{\text{b}}}{\rho g}`, description: "Longest uniform wire that can hang under its own weight (breaking stress over weight per unit volume)" },
  ],
  lesson: {
    title: "Elastic Behaviour and the Stress-Strain Relationship",
    overview: md`Pull a steel wire and it gets longer; let go and it springs back. Squeeze a lump of clay and it stays squashed. In this lesson you will see why solids resist deformation, learn to measure the deforming effect of a force by the **stress** it produces and the response of the body by the **strain**, and read the stress-strain curve of a metal wire from the first gentle stretch to the moment it snaps. These ideas are the language of the whole chapter.`,
    sections: [
      {
        kind: "concept",
        id: "elasticity-and-restoring-force",
        title: "Why solids spring back",
        markdown: md`A force that changes the shape or size of a body is a **deforming force**. In a solid, each atom sits at an equilibrium position where the attractive and repulsive forces from its neighbours balance. Stretch the solid and the atoms are pulled slightly apart: the interatomic forces become net attractive and pull them back. Compress it and the atoms are pushed together: the forces become net repulsive. Either way, an internal **restoring force** appears that opposes the deformation.

A useful picture is a lattice of balls joined by tiny springs. Small deformations stretch or compress the springs, and when the deforming force is removed the springs return every ball to its place.

- **Elasticity** is the property of a body by which it regains its original shape and size when the deforming force is removed. A steel wire, a quartz fibre and a cricket ball (for small dents) are elastic.
- **Plasticity** is the tendency to stay deformed. Putty, clay and wet dough are nearly plastic.
- A **perfectly rigid body** would not deform at all, however large the force. It is an idealisation; every real body deforms a little.

"More elastic" has a precise meaning here: it means **harder to deform**. Steel is more elastic than rubber, because a much larger force per unit area is needed to produce the same fractional change in length.`,
      },
      {
        kind: "concept",
        id: "stress",
        title: "Stress: the restoring force per unit area",
        markdown: md`When a body is in equilibrium under deforming forces, the internal restoring force across any section equals the applied force. The **stress** is this restoring force per unit area:

$$\text{stress} = \frac{F}{A}.$$

Its SI unit is the pascal, $1\ \text{Pa} = 1\ \text{N/m}^2$, and its dimensions are $[\text{M}\text{L}^{-1}\text{T}^{-2}]$, the same as pressure and energy per unit volume. There are three kinds, distinguished by how the force acts on the area.

| Stress | Force relative to the area | Example |
|---|---|---|
| **Tensile** (normal) | perpendicular, pulling outward | a wire carrying a load |
| **Compressive** (normal) | perpendicular, pushing inward | a pillar holding up a bridge |
| **Shearing** (tangential) | parallel to the surface | the top of a book pushed sideways |
| **Hydraulic** | equal pressure on all faces | a stone at the bottom of the sea |

Two points trip students up:

1. **Choose the right area.** For tensile or compressive stress, $A$ is the cross-section **perpendicular** to the force, so for a wire of radius $r$, $A = \pi r^2$. For shearing stress, $A$ is the area of the face **parallel** to the force, the face the force acts on.
2. **Stress depends on area, not just load.** The same $100\ \text{N}$ load on a wire of half the diameter produces four times the stress, because $A \propto d^2$. This is why thin wires snap first.

For hydraulic stress, the stress is simply the change in pressure, $\Delta p$, acting normally on every face.`,
      },
      {
        kind: "concept",
        id: "strain",
        title: "Strain: the fractional deformation",
        markdown: md`**Strain** measures how much a body deforms relative to its size. Each kind of stress produces its own kind of strain:

- **Longitudinal strain** (from tensile or compressive stress): $\dfrac{\Delta L}{L}$, the change in length over the original length.
- **Shear strain** (from shearing stress): if the top face of a block of height $L$ shifts sideways by $\Delta x$ relative to the bottom face, the shear strain is $\dfrac{\Delta x}{L} = \tan\theta$, where $\theta$ is the angle through which the vertical faces tilt. For the small angles met in practice, $\tan\theta \approx \theta$ in radians.
- **Volume strain** (from hydraulic stress): $\dfrac{\Delta V}{V}$, the change in volume over the original volume.

Every strain is a ratio of like quantities, so it is **dimensionless** and has no unit. Strains in metals are tiny: a steel wire carrying its safe load stretches by about one part in a thousand ($\Delta L/L \sim 10^{-3}$).

Notice the different lengths used: longitudinal strain divides by the length **along** the force, while shear strain divides the sideways shift by the distance **between** the two sheared faces (the thickness of the block, perpendicular to the force).`,
      },
      {
        kind: "example",
        id: "example-stress-in-a-wire",
        title: "Worked example: stress and strain in a loaded wire",
        problem: md`A steel wire of length $2.0\ \text{m}$ and diameter $1.0\ \text{mm}$ hangs from a hook and carries a $10\ \text{kg}$ load. It stretches by $1.25\ \text{mm}$. Taking $g = 9.8\ \text{m/s}^2$ and neglecting the wire's own weight, find (a) the tensile stress, (b) the longitudinal strain and (c) the ratio of stress to strain.`,
        solution: md`**(a) Stress.** The radius is $r = 0.50\ \text{mm} = 5.0 \times 10^{-4}\ \text{m}$, so

$$A = \pi r^2 = \pi (5.0 \times 10^{-4})^2 = 7.85 \times 10^{-7}\ \text{m}^2.$$

The tension equals the load's weight, $F = 10 \times 9.8 = 98\ \text{N}$:

$$\text{stress} = \frac{F}{A} = \frac{98}{7.85 \times 10^{-7}} \approx 1.25 \times 10^{8}\ \text{Pa}.$$

**(b) Strain.**

$$\frac{\Delta L}{L} = \frac{1.25 \times 10^{-3}}{2.0} = 6.25 \times 10^{-4}.$$

**(c) Ratio.**

$$\frac{\text{stress}}{\text{strain}} = \frac{1.25 \times 10^{8}}{6.25 \times 10^{-4}} \approx 2.0 \times 10^{11}\ \text{Pa}.$$

This ratio does not depend on the size of the wire or the load (as long as the load is small): it is a property of steel, its **Young's modulus**, which you will meet in the next two topics. Using the diameter instead of the radius in $\pi r^2$ would have made the stress four times too small, the commonest error in this chapter.`,
      },
      {
        kind: "concept",
        id: "stress-strain-curve",
        title: "The stress-strain curve of a metal wire",
        markdown: md`Load a metal wire gradually and plot stress against strain. The curve has a characteristic shape (sketched below, not to scale; in a real metal the straight part ends at a strain of about $10^{-3}$).

- **O to A: the proportional region.** Stress is proportional to strain; the graph is a straight line. A is the **proportional limit**. This is the region where Hooke's law holds.
- **A to B: still elastic, no longer proportional.** If the load is removed anywhere before B, the wire returns to its original length. B is the **elastic limit**, also called the **yield point**, and the stress there is the **yield strength**.
- **B to D: plastic region.** Beyond B the strain grows rapidly for small increases in stress. If the load is removed at a point C in this region, the wire contracts along a line roughly parallel to OA but does not return to zero strain: it keeps a **permanent set**.
- **D: ultimate tensile strength.** The greatest stress the wire can withstand. Beyond D the wire develops a narrow neck and the force it carries falls.
- **E: fracture point.** The wire breaks.

The curve differs between materials:

- **Ductile** materials (copper, aluminium, mild steel) have a long plastic region between D and the elastic limit and a large gap between D and E, so they can be drawn into wires.
- **Brittle** materials (glass, cast iron) fracture soon after the elastic limit, with almost no plastic region.
- **Elastomers** (rubber, the tissue of the aorta) have no straight region at all, yet stretch elastically to several times their length and recover.`,
        plot: {
          title: "Stress-strain curve of a ductile metal (schematic)",
          xLabel: "strain (not to scale)",
          yLabel: "stress (not to scale)",
          xDomain: [0, 10],
          yDomain: [0, 8],
          series: [
            { label: "loading", points: [[0, 0], [2, 4], [2.4, 4.6], [3, 4.8], [5, 6], [6, 6.6], [8, 7.2], [9.5, 6.4]] },
            { label: "unloading from C", points: [[5, 6], [2, 0]], dashed: true },
          ],
          annotations: [
            { x: 2, y: 4, text: "A: proportional limit" },
            { x: 2.4, y: 4.6, text: "B: elastic limit" },
            { x: 5, y: 6, text: "C" },
            { x: 8, y: 7.2, text: "D: ultimate strength" },
            { x: 9.5, y: 6.4, text: "E: fracture" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-breaking-length",
        title: "Worked example: how long can a hanging wire be?",
        problem: md`An aluminium wire hangs vertically from a high tower, fixed at its top end and carrying no load. The breaking stress of aluminium is $2.7 \times 10^{8}\ \text{Pa}$ and its density is $2700\ \text{kg/m}^3$. Find the greatest length the wire can have without breaking under its own weight. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`The tension in a hanging wire is largest at the top, where the wire must hold up its entire weight. For a wire of length $L$ and cross-section $A$, that weight is $\rho A L g$, so the stress at the top is

$$\sigma_{\text{top}} = \frac{\rho A L g}{A} = \rho g L.$$

The area cancels. The wire breaks when $\sigma_{\text{top}}$ reaches the breaking stress $\sigma_{\text{b}}$:

$$L_{\max} = \frac{\sigma_{\text{b}}}{\rho g} = \frac{2.7 \times 10^{8}}{2700 \times 10} = 1.0 \times 10^{4}\ \text{m} = 10\ \text{km}.$$

A thicker wire does not help: doubling the area doubles both the weight and the area that carries it. To hang a longer cable you need a material with a larger ratio of breaking stress to density.`,
      },
      {
        kind: "check",
        id: "check-more-elastic",
        title: "Quick check",
        prompt: md`Identical rods of steel and rubber are pulled with the same tensile stress, well within their elastic limits. The rubber rod stretches much more. Which statement is correct?`,
        options: [
          { id: "A", text: "Rubber is more elastic, because it stretches more and still recovers." },
          { id: "B", text: "Steel is more elastic, because a larger stress is needed to produce the same strain in it." },
          { id: "C", text: "Both are equally elastic, because both recover their original length." },
          { id: "D", text: "Neither can be compared, because the rods have the same stress." },
        ],
        correctOptionId: "B",
        explanation: md`In physics, elasticity is measured by the stress needed per unit strain. For the same stress, steel shows a far smaller strain, so the ratio stress/strain (the elastic modulus) is far larger for steel, roughly $2 \times 10^{11}\ \text{Pa}$ against about $10^{6}$ to $10^{7}\ \text{Pa}$ for rubber. Steel is the more elastic material. Rubber's large recoverable stretch makes it an elastomer, not a "more elastic" solid.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Deforming forces are opposed by internal restoring forces arising from interatomic forces. Elastic bodies recover; plastic bodies stay deformed.
- Stress $= F/A$ (Pa). Tensile and compressive stress use the area perpendicular to the force; shearing stress uses the area parallel to it; hydraulic stress is a pressure change $\Delta p$.
- Strain is dimensionless: $\Delta L/L$ (longitudinal), $\Delta x/L \approx \theta$ (shear), $\Delta V/V$ (volume).
- Stress-strain curve: proportional limit, elastic limit (yield point), plastic region with permanent set, ultimate tensile strength, fracture.
- Ductile: long plastic region. Brittle: breaks just after the elastic limit. Elastomer: large elastic strain with no straight region.
- A hanging uniform wire breaks first at the top; its maximum length $L_{\max} = \sigma_{\text{b}}/(\rho g)$ does not depend on its thickness.`,
      },
    ],
  },
  notes: md`## Elastic behaviour and stress-strain

### Elasticity and plasticity
- **Deforming force:** changes the shape or size of a body. **Restoring force:** the internal force, from interatomic attraction and repulsion, that opposes the deformation.
- **Elastic:** regains its original shape and size when the force is removed (steel, quartz fibre). **Plastic:** stays deformed (putty, clay). **Perfectly rigid:** never deforms; an idealisation.
- "More elastic" means a larger stress is needed for a given strain. Steel is more elastic than rubber.

### Stress
$$\text{stress} = \frac{F}{A}\quad (\text{Pa} = \text{N/m}^2,\ [\text{M}\text{L}^{-1}\text{T}^{-2}])$$

| Type | Area used |
|---|---|
| Tensile or compressive | cross-section perpendicular to $F$ (wire: $\pi r^2$) |
| Shearing | face parallel to $F$ |
| Hydraulic | stress $= \Delta p$ on every face |

For the same load, stress $\propto 1/d^2$.

### Strain (dimensionless)
- Longitudinal: $\Delta L/L$.
- Shear: $\Delta x/L = \tan\theta \approx \theta$, where $L$ is the distance between the sheared faces.
- Volume: $\Delta V/V$.

### Stress-strain curve (metal wire)
1. **Proportional limit:** end of the straight part (Hooke's law region).
2. **Elastic limit / yield point:** last point of full recovery.
3. **Plastic region:** unloading leaves a **permanent set**.
4. **Ultimate tensile strength:** maximum stress; the wire then necks.
5. **Fracture point:** the wire breaks.

Ductile materials (copper, aluminium) have a long plastic region. Brittle materials (glass, cast iron) break just beyond the elastic limit. Elastomers (rubber) have no linear region but large elastic strains.

### Breaking
- Breaking force $=$ breaking stress $\times$ area, so it scales with $d^2$ and does not depend on length.
- A uniform wire hanging under its own weight has the greatest stress at the top, $\rho g L$. Maximum length: $L_{\max} = \sigma_{\text{b}}/(\rho g)$, independent of the area.

### Common mistakes
- Using the diameter in place of the radius in $\pi r^2$.
- Using the wrong area for shearing stress.
- Treating the proportional limit and the elastic limit as one point.
- Forgetting that the wire's own weight adds to the stress at its top.`,
  practice: [
    {
      key: "mechanical-properties-of-solids-stress-strain-p1",
      subtopic: "stress",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two wires P and Q, made of the same steel, carry equal loads. The diameter of P is $d$ and that of Q is $2d$. What is the ratio of the tensile stress in P to that in Q?`,
      options: [
        { id: "A", text: md`$1 : 2$` },
        { id: "B", text: md`$2 : 1$` },
        { id: "C", text: md`$4 : 1$` },
        { id: "D", text: md`$1 : 1$` },
      ],
      correct: "C",
      hints: [
        "Stress is force per unit area. Which area, and how does it depend on the diameter?",
        md`$A = \pi d^2 / 4$, so for equal forces stress $\propto 1/d^2$.`,
      ],
      solution: md`The loads are equal, so the stress depends only on the cross-sectional area:

$$\frac{\sigma_P}{\sigma_Q} = \frac{A_Q}{A_P} = \frac{\pi (2d)^2/4}{\pi d^2/4} = 4.$$

The ratio is $4 : 1$: the thinner wire is under four times the stress.`,
      commonMistakes: [
        "Choosing 2 : 1, as if the area were proportional to the diameter rather than its square.",
        "Choosing 1 : 1, thinking stress depends only on the load (and the material).",
      ],
    },
    {
      key: "mechanical-properties-of-solids-stress-strain-p2",
      subtopic: "strain",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A rectangular rubber block has a top face $50\ \text{cm} \times 20\ \text{cm}$ and a height of $5.0\ \text{cm}$. Its bottom face is glued to the floor. A horizontal force of $1.0 \times 10^{3}\ \text{N}$, parallel to the $50\ \text{cm}$ edge, is applied uniformly over the top face, which shifts by $0.25\ \text{mm}$ relative to the bottom face. What are the shearing stress and the shear strain?`,
      options: [
        { id: "A", text: md`$1.0 \times 10^{4}\ \text{Pa}$ and $5.0 \times 10^{-3}$` },
        { id: "B", text: md`$4.0 \times 10^{4}\ \text{Pa}$ and $5.0 \times 10^{-3}$` },
        { id: "C", text: md`$1.0 \times 10^{4}\ \text{Pa}$ and $5.0 \times 10^{-4}$` },
        { id: "D", text: md`$4.0 \times 10^{4}\ \text{Pa}$ and $5.0 \times 10^{-4}$` },
      ],
      correct: "A",
      hints: [
        "For shearing stress, use the area of the face on which the tangential force acts.",
        "Shear strain is the sideways shift divided by the distance between the two sheared faces (here, the height).",
      ],
      solution: md`**Stress.** The force acts tangentially on the top face, of area $0.50 \times 0.20 = 0.10\ \text{m}^2$:

$$\text{shearing stress} = \frac{1.0 \times 10^{3}}{0.10} = 1.0 \times 10^{4}\ \text{Pa}.$$

**Strain.** The top and bottom faces are $5.0\ \text{cm}$ apart:

$$\text{shear strain} = \frac{\Delta x}{L} = \frac{0.25 \times 10^{-3}}{0.050} = 5.0 \times 10^{-3}.$$`,
      commonMistakes: [
        md`Using the side face $50\ \text{cm} \times 5\ \text{cm}$ (perpendicular to the force) as the area, which gives $4.0 \times 10^{4}\ \text{Pa}$.`,
        md`Dividing the shift by the $50\ \text{cm}$ edge instead of the $5\ \text{cm}$ height, which gives $5.0 \times 10^{-4}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-stress-strain-p3",
      subtopic: "stress",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 6.44,
      tolerance: 0.03,
      unit: "× 10⁷ Pa",
      stem: md`A steel wire of length $10\ \text{m}$ and diameter $2.0\ \text{mm}$ hangs vertically from a ceiling and carries a $20\ \text{kg}$ load at its lower end. The density of steel is $7800\ \text{kg/m}^3$. Taking $g = 10\ \text{m/s}^2$ and including the weight of the wire, find the tensile stress at the top of the wire, in units of $10^{7}\ \text{Pa}$, to two decimal places.`,
      hints: [
        "At the top, the wire must support the load and the whole of its own weight.",
        md`Stress at the top $= \dfrac{mg}{A} + \dfrac{\rho A L g}{A} = \dfrac{mg}{A} + \rho g L$.`,
      ],
      solution: md`The cross-section is $A = \pi (1.0 \times 10^{-3})^2 = 3.14 \times 10^{-6}\ \text{m}^2$.

**From the load:**

$$\frac{mg}{A} = \frac{200}{3.14 \times 10^{-6}} = 6.37 \times 10^{7}\ \text{Pa}.$$

**From the wire's own weight** (the area cancels):

$$\rho g L = 7800 \times 10 \times 10 = 7.8 \times 10^{5}\ \text{Pa} = 0.078 \times 10^{7}\ \text{Pa}.$$

**Total at the top:**

$$\sigma_{\text{top}} = 6.366 \times 10^{7} + 0.078 \times 10^{7} \approx 6.44 \times 10^{7}\ \text{Pa}.$$

The answer is $6.44$. The stress falls steadily down the wire to $6.37 \times 10^{7}\ \text{Pa}$ at the bottom, where only the load acts.`,
      commonMistakes: [
        md`Ignoring the wire's weight and answering $6.37$.`,
        md`Using the diameter as the radius, which makes the area four times too large.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-stress-strain-p4",
      subtopic: "stress-strain-curve",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 8,
      unit: "km",
      stem: md`A uniform wire of a high-strength steel is to hang vertically from a fixed point with nothing attached to its lower end. Its breaking stress is $6.4 \times 10^{8}\ \text{Pa}$ and its density is $8000\ \text{kg/m}^3$. Taking $g = 10\ \text{m/s}^2$, find the greatest length of wire, in kilometres, that can hang without breaking.`,
      hints: [
        "Where along the wire is the tension greatest?",
        md`At the top the stress is $\rho A L g / A = \rho g L$. Set this equal to the breaking stress.`,
      ],
      solution: md`The top of the wire supports the whole weight $\rho A L g$, so the stress there is $\rho g L$, whatever the cross-section. Breaking occurs when this reaches $6.4 \times 10^{8}\ \text{Pa}$:

$$L_{\max} = \frac{\sigma_{\text{b}}}{\rho g} = \frac{6.4 \times 10^{8}}{8000 \times 10} = 8.0 \times 10^{3}\ \text{m} = 8\ \text{km}.$$`,
      commonMistakes: [
        "Thinking the answer needs the wire's diameter: the area cancels, because weight and load-bearing area both scale with it.",
        md`Using half the weight (as for the average tension) and getting $16\ \text{km}$; breaking starts where the stress is greatest, at the top.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-stress-strain-p5",
      subtopic: "stress-strain-curve",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Tensile tests on two materials give these results. **P:** the stress-strain graph is a straight line up to a strain of $0.0020$ at a stress of $400\ \text{MPa}$, and the specimen fractures at a strain of $0.0025$. **Q:** the graph is a straight line up to a strain of $0.0040$ at a stress of $200\ \text{MPa}$, and the specimen fractures only at a strain of $0.30$. Which statement is correct?`,
      options: [
        { id: "A", text: "P is ductile and Q is brittle." },
        { id: "B", text: "P needs the larger stress per unit strain in the linear region, and Q is the more ductile." },
        { id: "C", text: "Q needs the larger stress per unit strain in the linear region, because it reaches a larger strain before breaking." },
        { id: "D", text: "P needs the larger stress per unit strain in the linear region, and P is the more ductile." },
      ],
      correct: "B",
      hints: [
        "The stiffness in the linear region is the slope of the straight part: stress divided by strain.",
        "Ductility is about how much plastic strain occurs between the end of the elastic region and fracture.",
      ],
      solution: md`**Slopes of the linear regions:**

$$P:\ \frac{400 \times 10^{6}}{0.0020} = 2.0 \times 10^{11}\ \text{Pa}, \qquad Q:\ \frac{200 \times 10^{6}}{0.0040} = 5.0 \times 10^{10}\ \text{Pa}.$$

P is four times stiffer.

**Ductility.** P fractures at a strain of $0.0025$, barely beyond its linear region: it is brittle. Q goes on to a strain of $0.30$, a hundred times its elastic strain, before breaking: it is ductile.

So P is stiffer and Q is more ductile: option B. Option C confuses the strain at fracture with stiffness; the slope, not the final strain, measures how hard a material is to stretch.`,
      commonMistakes: [
        "Judging stiffness by the strain at fracture instead of by the slope of the linear part.",
        "Taking a high stress at the end of the linear region as a sign of ductility.",
      ],
    },
  ],
};
