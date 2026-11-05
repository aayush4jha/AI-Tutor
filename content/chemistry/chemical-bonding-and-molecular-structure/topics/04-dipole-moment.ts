import { md, type TopicContent } from "../../../types";

export const dipoleMoment: TopicContent = {
  slug: "dipole-moment",
  name: "Dipole moment and molecular polarity",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "dipole moment",
    jee_advanced: "Polarity in molecules, dipole moment",
  },
  prerequisites: ["kossel-lewis-approach"],
  subtopics: [
    { slug: "bond-dipole", name: "Bond polarity and the definition of dipole moment" },
    { slug: "vector-addition", name: "Molecular dipole moment as a vector sum" },
    { slug: "ionic-character", name: "Percentage ionic character and applications" },
  ],
  objectives: [
    "Define dipole moment, convert between debye and coulomb metre, and state the arrow conventions used for it.",
    "Calculate the resultant dipole moment of a molecule by vector addition of bond moments.",
    "Predict whether a molecule is polar from its shape, including the effect of lone pairs.",
    "Calculate the percentage ionic character of a bond from its observed dipole moment and bond length.",
  ],
  misconceptions: [
    "Thinking that a molecule with polar bonds must be polar: in CO₂, BF₃ and CCl₄ the bond moments cancel by symmetry.",
    "Ignoring lone pairs: in NH₃ the lone-pair moment adds to the N–H bond moments, while in NF₃ it opposes the N–F bond moments, which is why NF₃ has the much smaller dipole moment.",
    "Adding bond moments as numbers instead of vectors: two equal bond moments at 120° to each other give a resultant equal to one bond moment, not twice it.",
    "Forgetting to convert pm to m (or D to C m) when calculating percentage ionic character.",
  ],
  keyFormulas: [
    { latex: String.raw`\mu = q \times d`, description: "Dipole moment: magnitude of the separated charge times the distance between the charge centres" },
    { latex: String.raw`1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}`, description: "The debye, the usual unit of dipole moment" },
    { latex: String.raw`\mu_{\text{R}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}`, description: "Resultant of two bond moments at angle θ" },
    { latex: String.raw`\mu_{\text{R}} = 2\mu\cos\tfrac{\theta}{2}`, description: "Resultant of two equal bond moments μ at angle θ (e.g. H₂O)" },
    { latex: String.raw`\%\ \text{ionic character} = \frac{\mu_{\text{observed}}}{e\,d} \times 100`, description: "Observed dipole moment as a percentage of the value for complete transfer of one electron over the bond length d" },
  ],
  lesson: {
    title: "Dipole Moment and Molecular Polarity",
    overview: md`When two different atoms share electrons, the more electronegative atom pulls the shared pair towards itself and the bond acquires a positive end and a negative end. The **dipole moment** measures how strongly separated these charges are. Because it is a vector, the dipole moment of a whole molecule depends on its **shape**: carbon dioxide has two very polar bonds yet no dipole moment, while water has a large one. In this lesson you will define dipole moment and its units, add bond moments as vectors, see how lone pairs change the result, and use dipole moments to estimate the ionic character of a bond and to decide molecular shapes.`,
    sections: [
      {
        kind: "concept",
        id: "bond-polarity",
        title: "Bond polarity and the definition of dipole moment",
        markdown: md`In $\ce{H2}$ or $\ce{Cl2}$ the shared pair is shared equally: the bond is **non-polar**. In $\ce{HF}$ the fluorine atom, being much more electronegative, pulls the pair towards itself. Fluorine carries a partial negative charge $\delta^-$ and hydrogen a partial positive charge $\delta^+$, and the bond is **polar**:

$$\ce{H^{\delta+}-F^{\delta-}}$$

A pair of equal and opposite charges separated by a distance is an electric **dipole**. Its **dipole moment** is

$$\mu = q \times d,$$

where $q$ is the magnitude of either charge and $d$ the distance between the centres of positive and negative charge.

**Units.** In SI, $\mu$ is in coulomb metre (C m). Molecular values are tiny, so chemists use the **debye** (D):

$$1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}.$$

A single electronic charge ($1.602 \times 10^{-19}\ \text{C}$) separated by $100\ \text{pm}$ would give $1.602 \times 10^{-29}\ \text{C m} = 4.80\ \text{D}$, so molecular dipole moments are a few debye at most.

**Direction.** Dipole moment is a **vector**. In physics it points from the negative charge to the positive charge. In chemistry the dipole of a bond is usually shown by a crossed arrow drawn on the bond, with the cross at the positive end and the arrow head at the negative end (pointing towards the more electronegative atom). Whichever convention you use, use it consistently: the magnitudes of resultants are the same.`,
      },
      {
        kind: "concept",
        id: "vector-sum",
        title: "The dipole moment of a molecule is a vector sum",
        markdown: md`A polyatomic molecule has several polar bonds. Its dipole moment is the **vector sum** of the individual bond moments (plus a contribution from any lone pairs). For two bond moments $\mu_1$ and $\mu_2$ at an angle $\theta$:

$$\mu_{\text{R}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}$$

For two **equal** bond moments $\mu$ this simplifies to $\mu_{\text{R}} = 2\mu\cos(\theta/2)$.

**Symmetry makes polar bonds cancel.** In each molecule below the bonds are polar, but they point symmetrically outward and the vector sum is zero:

| Shape | Examples with $\mu = 0$ |
|---|---|
| Linear, two identical bonds | $\ce{CO2}$, $\ce{BeF2}$ |
| Trigonal planar, three identical bonds | $\ce{BF3}$, $\ce{SO3}$ |
| Tetrahedral, four identical bonds | $\ce{CH4}$, $\ce{CCl4}$ |
| Trigonal bipyramidal, octahedral, square planar | $\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF4}$ |

If the shape is unsymmetrical, or the atoms around the centre are different, the moments do **not** cancel: $\ce{H2O}$ (bent, 1.85 D), $\ce{NH3}$ (pyramidal, 1.47 D), $\ce{CHCl3}$ (tetrahedral but with one different atom).

**Lone pairs contribute too.** A lone pair is electron density on one side of the central atom, so it has its own moment, pointing away from the nucleus. Compare two pyramidal molecules:

- In $\ce{NH3}$, nitrogen is more electronegative than hydrogen, so the N–H bond moments point towards N, the same way as the lone-pair moment. They **reinforce**: $\mu = 1.47\ \text{D}$.
- In $\ce{NF3}$, fluorine is more electronegative than nitrogen, so the N–F bond moments point away from N, **opposite** to the lone-pair moment. They largely cancel: $\mu \approx 0.23\ \text{D}$.

The N–F bonds are actually more polar than the N–H bonds, yet $\ce{NF3}$ has the far smaller dipole moment.`,
      },
      {
        kind: "example",
        id: "example-dichlorobenzenes",
        title: "Worked example: the three dichlorobenzenes",
        problem: md`Treat the benzene ring as a regular hexagon and take each C–Cl bond moment as $1.6\ \text{D}$ (the C–H bond moments are small and may be neglected). Calculate the dipole moments of 1,2- (ortho), 1,3- (meta) and 1,4- (para) dichlorobenzene.`,
        solution: md`The bonds from the ring to adjacent positions point $60^\circ$ apart, so the angle between the two C–Cl bond moments is $60^\circ$ (ortho), $120^\circ$ (meta) or $180^\circ$ (para). With equal moments, $\mu_{\text{R}} = 2\mu\cos(\theta/2)$:

- **Ortho**, $\theta = 60^\circ$: $\mu_{\text{R}} = 2(1.6)\cos 30^\circ = 1.6\sqrt{3} = 2.77\ \text{D}$.
- **Meta**, $\theta = 120^\circ$: $\mu_{\text{R}} = 2(1.6)\cos 60^\circ = 1.6\ \text{D}$.
- **Para**, $\theta = 180^\circ$: $\mu_{\text{R}} = 2(1.6)\cos 90^\circ = 0$.

So $\mu$: **ortho (2.77 D) > meta (1.6 D) > para (0)**. The order holds whatever the exact bond moment: the closer the two polar bonds point in the same direction, the larger the resultant. This is one way to tell the three isomers apart. In the same way, *cis*-1,2-dichloroethene is polar while the *trans* isomer has zero dipole moment.`,
      },
      {
        kind: "concept",
        id: "ionic-character",
        title: "Percentage ionic character and other uses",
        markdown: md`If the bond in $\ce{HCl}$ were **completely ionic** ($\ce{H+Cl-}$), one full electronic charge $e$ would be separated by the bond length $d$, giving $\mu_{\text{ionic}} = e\,d$. The observed dipole moment is smaller, because the electrons are only partly transferred. The ratio is a measure of ionic character:

$$\%\ \text{ionic character} = \frac{\mu_{\text{observed}}}{e\,d} \times 100.$$

This simple model ignores polarisation of the electron clouds, so treat the result as an estimate. It does show the expected trend with electronegativity difference: $\ce{HF}$ is about 41% ionic, $\ce{HCl}$ about 17%, $\ce{HBr}$ and $\ce{HI}$ less still.

**Uses of dipole moments**

1. **Deciding shape.** $\ce{CO2}$ has $\mu = 0$, so it must be linear; $\ce{H2O}$ has $\mu \neq 0$, so it must be bent. $\ce{BF3}$ ($\mu = 0$) is planar; $\ce{NH3}$ ($\mu \neq 0$) is not.
2. **Distinguishing isomers**: *cis* versus *trans* alkenes; ortho, meta and para disubstituted benzenes.
3. **Estimating ionic character** of a bond, as above.
4. **Explaining physical properties**: polar molecules attract one another more strongly and tend to have higher boiling points and to dissolve in polar solvents.`,
      },
      {
        kind: "example",
        id: "example-hf",
        title: "Worked example: ionic character of hydrogen fluoride",
        problem: md`Hydrogen fluoride has a dipole moment of $1.82\ \text{D}$ and a bond length of $92\ \text{pm}$. Estimate the percentage ionic character of the H–F bond. ($e = 1.602 \times 10^{-19}\ \text{C}$, $1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}$.)`,
        solution: md`**Dipole moment for a fully ionic bond:**

$$\mu_{\text{ionic}} = e\,d = (1.602 \times 10^{-19}\ \text{C})(92 \times 10^{-12}\ \text{m}) = 1.474 \times 10^{-29}\ \text{C m}.$$

Convert to debye:

$$\mu_{\text{ionic}} = \frac{1.474 \times 10^{-29}}{3.336 \times 10^{-30}}\ \text{D} = 4.42\ \text{D}.$$

**Percentage ionic character:**

$$\frac{1.82}{4.42} \times 100 = 41\%.$$

The H–F bond is about 41% ionic: strongly polar, but still mainly covalent.`,
      },
      {
        kind: "check",
        id: "check-co2-so2",
        title: "Quick check",
        prompt: md`Both $\ce{CO2}$ and $\ce{SO2}$ contain two polar bonds between the central atom and oxygen. Why does $\ce{SO2}$ have a dipole moment (about 1.6 D) while $\ce{CO2}$ has none?`,
        options: [
          { id: "A", text: md`S–O bonds are polar but C–O bonds are not.` },
          { id: "B", text: md`$\ce{CO2}$ is linear, so its bond moments cancel; $\ce{SO2}$ is bent, so they do not.` },
          { id: "C", text: md`$\ce{SO2}$ is linear, but its lone pairs add a moment along the axis.` },
          { id: "D", text: md`Sulfur is more electronegative than oxygen, which reverses the bond moments.` },
        ],
        correctOptionId: "B",
        explanation: md`The C–O bonds are certainly polar (O is more electronegative than C), but in the **linear** $\ce{CO2}$ molecule the two bond moments are equal and opposite, so they cancel. $\ce{SO2}$ has a lone pair on sulfur and is **bent** (O–S–O about $119^\circ$), so its two bond moments add to give a resultant. Sulfur is less electronegative than oxygen, so D is false.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A polar bond has partial charges $\delta^+$ and $\delta^-$; its dipole moment is $\mu = q \times d$.
- $1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}$. Chemists draw a crossed arrow from the positive end to the negative end of a bond.
- A molecule's dipole moment is the **vector sum** of its bond moments and lone-pair moments: $\mu_{\text{R}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}$, or $2\mu\cos(\theta/2)$ for equal moments.
- Symmetrical molecules ($\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$, $\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF4}$) have $\mu = 0$ even though their bonds are polar.
- Lone pairs matter: $\ce{NH3}$ (1.47 D) $>$ $\ce{NF3}$ (0.23 D).
- Dichlorobenzenes: ortho $>$ meta $>$ para ($= 0$); *cis*-1,2-dichloroethene is polar, *trans* is not.
- $\%$ ionic character $= \mu_{\text{obs}}/(e\,d) \times 100$: about 41% for HF and 17% for HCl.`,
      },
    ],
  },
  notes: md`## Dipole moment and molecular polarity

### Definitions
- A bond between atoms of different electronegativity is **polar**: $\ce{H^{\delta+}-Cl^{\delta-}}$.
- Dipole moment $\mu = q \times d$ (charge times separation of the charge centres).
- Units: $1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}$. One electronic charge over 100 pm is 4.80 D.
- Vector. Chemistry convention: crossed arrow on the bond, cross at the positive end, head at the negative end.

### Resultant of bond moments
$$\mu_{\text{R}} = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}$$
Equal moments: $\mu_{\text{R}} = 2\mu\cos(\theta/2)$. At $\theta = 60^\circ$, $\sqrt3\,\mu$; at $120^\circ$, $\mu$; at $180^\circ$, $0$.

### Zero dipole moment (symmetry)
Linear $\ce{CO2}$, $\ce{BeF2}$; trigonal planar $\ce{BF3}$; tetrahedral $\ce{CH4}$, $\ce{CCl4}$; trigonal bipyramidal $\ce{PCl5}$; octahedral $\ce{SF6}$; square planar $\ce{XeF4}$; *trans*-1,2-dichloroethene; 1,4-dichlorobenzene.

### Non-zero dipole moment
Bent $\ce{H2O}$ (1.85 D), $\ce{SO2}$; pyramidal $\ce{NH3}$ (1.47 D), $\ce{NF3}$ (0.23 D); $\ce{CHCl3}$, $\ce{CH2Cl2}$, $\ce{CH3Cl}$.

**Lone-pair effect:** in $\ce{NH3}$ the lone-pair moment and the N–H bond moments point the same way; in $\ce{NF3}$ they oppose. Hence $\mu(\ce{NH3}) > \mu(\ce{NF3})$ even though N–F bonds are more polar.

### Percentage ionic character
$$\%\ \text{ionic} = \frac{\mu_{\text{observed}}}{e\,d} \times 100$$
$e = 1.602 \times 10^{-19}\ \text{C}$; convert $d$ to metres. HF $\approx 41\%$, HCl $\approx 17\%$.

### Applications
- Shape: $\mu = 0$ for $\ce{CO2}$ means linear; $\mu \neq 0$ for $\ce{H2O}$ means bent.
- Isomers: ortho $>$ meta $>$ para dichlorobenzene; *cis* polar, *trans* non-polar.
- Polar molecules have stronger intermolecular attractions.

### Common mistakes
- Concluding "polar bonds, so polar molecule" without checking the shape.
- Adding bond moments arithmetically instead of as vectors.
- Leaving out the lone-pair moment.
- Using pm instead of m, or forgetting to convert C m to D.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-dipole-p1",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following molecules has **zero** dipole moment even though all its bonds are polar?`,
      options: [
        { id: "A", text: md`$\ce{NH3}$` },
        { id: "B", text: md`$\ce{BF3}$` },
        { id: "C", text: md`$\ce{SO2}$` },
        { id: "D", text: md`$\ce{CHCl3}$` },
      ],
      correct: "B",
      hints: [
        "A molecule with polar bonds is non-polar only if its shape makes the bond moments cancel.",
        "Which of these molecules is perfectly symmetrical, with identical atoms around the centre and no lone pair on it?",
      ],
      solution: md`- $\ce{NH3}$: pyramidal with a lone pair; polar (1.47 D).
- $\ce{BF3}$: **trigonal planar**, three identical B–F bonds at $120^\circ$; the three bond moments cancel, $\mu = 0$.
- $\ce{SO2}$: bent; polar.
- $\ce{CHCl3}$: tetrahedral, but one H and three Cl around C, so the moments do not cancel; polar.

The answer is $\ce{BF3}$.`,
      commonMistakes: [
        md`Choosing $\ce{CHCl3}$ because it is tetrahedral like $\ce{CCl4}$: the cancellation needs four **identical** bonds.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-dipole-p2",
      subtopic: "ionic-character",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 16.9,
      tolerance: 0.1,
      unit: "%",
      stem: md`The dipole moment of $\ce{HCl}$ is $1.03\ \text{D}$ and its bond length is $127\ \text{pm}$. Estimate the percentage ionic character of the H–Cl bond, correct to one decimal place. Take $e = 1.602 \times 10^{-19}\ \text{C}$ and $1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}$.`,
      hints: [
        md`A completely ionic bond would have $\mu_{\text{ionic}} = e \times d$. Convert $d$ to metres.`,
        md`$\mu_{\text{ionic}} = (1.602 \times 10^{-19})(127 \times 10^{-12})\ \text{C m}$; convert this to debye and divide $1.03\ \text{D}$ by it.`,
      ],
      solution: md`$$\mu_{\text{ionic}} = e\,d = (1.602 \times 10^{-19})(127 \times 10^{-12}) = 2.0345 \times 10^{-29}\ \text{C m}$$

$$\mu_{\text{ionic}} = \frac{2.0345 \times 10^{-29}}{3.336 \times 10^{-30}} = 6.099\ \text{D}$$

$$\%\ \text{ionic character} = \frac{1.03}{6.099} \times 100 = 16.9\%$$`,
      commonMistakes: [
        md`Using $127 \times 10^{-10}\ \text{m}$ (treating pm as Å), which gives an answer 100 times too small.`,
        md`Comparing $1.03\ \text{D}$ directly with $2.03 \times 10^{-29}\ \text{C m}$ without converting units.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-dipole-p3",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Both $\ce{NH3}$ and $\ce{NF3}$ are pyramidal with one lone pair on nitrogen, and the N–F bond is more polar than the N–H bond. Yet the dipole moment of $\ce{NH3}$ (1.47 D) is much larger than that of $\ce{NF3}$ (0.23 D). Why?`,
      options: [
        { id: "A", text: md`$\ce{NF3}$ is planar, so its bond moments cancel.` },
        { id: "B", text: md`Fluorine is less electronegative than nitrogen, so the N–F bonds are almost non-polar.` },
        { id: "C", text: md`In $\ce{NH3}$ the lone-pair moment reinforces the resultant of the bond moments; in $\ce{NF3}$ it opposes it.` },
        { id: "D", text: md`The lone pair on nitrogen in $\ce{NF3}$ is used in bonding, so it has no moment.` },
      ],
      correct: "C",
      hints: [
        "Decide which way each bond moment points: towards N or away from N?",
        "The lone pair on N has its own moment, pointing away from N on the side opposite the three bonds. Compare it with the bond moments in each molecule.",
      ],
      solution: md`In $\ce{NH3}$, N is more electronegative than H, so each bond moment points (chemistry convention) from H towards N, i.e. up towards the lone pair. The lone-pair moment points the same way, and the two add.

In $\ce{NF3}$, F is more electronegative than N, so each bond moment points from N towards F, i.e. down, away from the lone pair. Now the lone-pair moment **opposes** the resultant of the bond moments, and they nearly cancel.

So $\mu(\ce{NH3}) \gg \mu(\ce{NF3})$ although the individual N–F bonds are more polar. Option C. ($\ce{NF3}$ is pyramidal, not planar; F is more electronegative than N; and the lone pair is not used in bonding.)`,
      commonMistakes: [
        "Expecting the molecule with the more polar bonds to have the larger dipole moment, without adding the lone-pair moment as a vector.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-dipole-p4",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`What is the correct order of dipole moments of the three isomeric dichlorobenzenes, $\ce{C6H4Cl2}$?`,
      options: [
        { id: "A", text: "para > meta > ortho" },
        { id: "B", text: "ortho > meta > para" },
        { id: "C", text: "meta > ortho > para" },
        { id: "D", text: "ortho = meta > para" },
      ],
      correct: "B",
      hints: [
        md`The angle between the two C–Cl bond moments is $60^\circ$ (ortho), $120^\circ$ (meta) and $180^\circ$ (para).`,
        md`For equal moments, $\mu_{\text{R}} = 2\mu\cos(\theta/2)$.`,
      ],
      solution: md`With bond moment $\mu$ for each C–Cl bond:

- ortho ($60^\circ$): $2\mu\cos 30^\circ = \sqrt{3}\,\mu \approx 1.73\mu$
- meta ($120^\circ$): $2\mu\cos 60^\circ = \mu$
- para ($180^\circ$): $2\mu\cos 90^\circ = 0$

So **ortho > meta > para**.`,
      commonMistakes: [
        "Thinking that the chlorine atoms further apart give a larger dipole moment (option A): what matters is the angle between the bond moments, and at 180° they cancel.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-dipole-p5",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 1.51,
      tolerance: 0.01,
      unit: "D",
      stem: md`The water molecule has a dipole moment of $1.85\ \text{D}$ and an H–O–H bond angle of $104.5^\circ$. Treating the molecular dipole moment as the vector sum of the two O–H bond moments only, find the O–H bond moment in debye, correct to two decimal places.`,
      hints: [
        md`The two equal bond moments make an angle of $104.5^\circ$. Their resultant is $\mu_{\text{R}} = 2\mu_{\ce{OH}}\cos(\theta/2)$.`,
        md`Solve $1.85 = 2\mu_{\ce{OH}}\cos 52.25^\circ$ for $\mu_{\ce{OH}}$.`,
      ],
      solution: md`For two equal bond moments at angle $\theta$, the resultant lies along the bisector:

$$\mu_{\text{R}} = 2\mu_{\ce{OH}}\cos\frac{\theta}{2}$$

$$\mu_{\ce{OH}} = \frac{1.85}{2\cos 52.25^\circ} = \frac{1.85}{2 \times 0.6122} = \frac{1.85}{1.2244} = 1.51\ \text{D}.$$

Each O–H bond moment is about $1.51\ \text{D}$.`,
      commonMistakes: [
        md`Dividing by 2 only ($0.93\ \text{D}$), as if the bond moments were parallel.`,
        md`Using $\cos 104.5^\circ$ instead of $\cos 52.25^\circ$.`,
      ],
    },
  ],
};
