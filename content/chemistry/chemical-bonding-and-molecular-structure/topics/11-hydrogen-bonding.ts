import { md, type TopicContent } from "../../../types";

export const hydrogenBonding: TopicContent = {
  slug: "hydrogen-bonding",
  name: "Hydrogen bonding and its applications",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "hydrogen bonding and its applications",
    jee_advanced: "Hydrogen bond",
  },
  prerequisites: ["dipole-moment"],
  subtopics: [
    { slug: "nature-and-conditions", name: "Nature of the hydrogen bond and conditions for it" },
    { slug: "inter-and-intramolecular", name: "Intermolecular and intramolecular hydrogen bonds" },
    { slug: "effects-on-properties", name: "Effects on boiling point, solubility and viscosity" },
    { slug: "ice-and-biomolecules", name: "Ice, water and biological molecules" },
  ],
  objectives: [
    "State the conditions for hydrogen bonding and explain it as an attraction between a hydrogen atom bonded to F, O or N and a lone pair on another small, electronegative atom.",
    "Distinguish intermolecular from intramolecular hydrogen bonding and predict which occurs in a given molecule, such as o- and p-nitrophenol.",
    "Explain the anomalous boiling points of NH3, H2O and HF, the solubility of alcohols and amines, and the low density of ice using hydrogen bonding.",
    "Compare the strength of hydrogen bonds with covalent bonds and with ordinary dipole–dipole and dispersion forces.",
  ],
  misconceptions: [
    "Treating a hydrogen bond as a covalent bond to hydrogen. It is a much weaker, mainly electrostatic attraction (typically 10–40 kJ/mol, against about 460 kJ/mol for the O–H covalent bond in water).",
    "Expecting the substance with the strongest individual hydrogen bond to have the highest boiling point. F–H···F bonds are stronger than O–H···O bonds, yet water boils far above HF because each water molecule forms twice as many hydrogen bonds on average.",
    "Thinking intramolecular hydrogen bonding raises the boiling point. It uses up the O–H group inside the molecule, reduces association between molecules, and so lowers the boiling point (o-nitrophenol is more volatile than p-nitrophenol).",
    "Assuming any H attached to an electronegative atom forms strong hydrogen bonds. Chlorine has about the same electronegativity as nitrogen, but it is too large and diffuse, so H–Cl forms only very weak hydrogen bonds.",
  ],
  keyFormulas: [
    {
      latex: String.raw`\mathrm{X}^{\delta-}\!-\!\mathrm{H}^{\delta+}\cdots\mathrm{Y}^{\delta-}`,
      description: "Hydrogen bond (dotted): X and Y are small, highly electronegative atoms (F, O, N); the X–H bond is covalent",
    },
    {
      latex: String.raw`\text{H bonds per molecule} = \min(\text{donor H atoms},\ \text{acceptor lone pairs})`,
      description: "Rough limit on the average number of hydrogen bonds per molecule in the pure liquid or solid (water 2, HF 1, NH3 1)",
    },
  ],
  lesson: {
    title: "Hydrogen Bonding and Its Applications",
    overview: md`Water should be a gas at room temperature. Its neighbours in group 16, $\ce{H2S}$, $\ce{H2Se}$ and $\ce{H2Te}$, all boil below 0 °C, and the trend predicts about −80 °C for water. Instead water boils at 100 °C, ice floats, and life is possible. The reason is the **hydrogen bond**, a special attraction between molecules containing H bonded to F, O or N. In this lesson you will learn when hydrogen bonds form and how strong they are, distinguish bonds between molecules from bonds within one molecule, and use them to explain boiling points, solubility, viscosity, the structure of ice and the double helix of DNA.`,
    sections: [
      {
        kind: "concept",
        id: "nature-of-hydrogen-bond",
        title: "What a hydrogen bond is",
        markdown: md`When hydrogen is covalently bonded to a very electronegative atom X, the bonding pair is pulled strongly towards X. Hydrogen has no inner electrons, so its nucleus, a bare proton, is left almost exposed with a large partial positive charge. That tiny $\mathrm{H}^{\delta+}$ can approach a lone pair on another electronegative atom Y very closely and is attracted to it:

$$\mathrm{X}^{\delta-}\!-\!\mathrm{H}^{\delta+}\cdots\mathrm{Y}^{\delta-}$$

The dotted line is the **hydrogen bond**; the solid line is an ordinary covalent bond. Hydrogen thus acts as a bridge between two electronegative atoms.

**Conditions:**

1. H must be bonded to a **small, highly electronegative** atom: in practice **F, O or N**.
2. The other atom Y must carry a **lone pair** (again usually F, O or N).

Chlorine (electronegativity 3.0, the same as nitrogen) forms only very weak hydrogen bonds, because its lone pairs are spread over a much larger atom and the H cannot approach closely.

**Nature and strength.** The hydrogen bond is mainly electrostatic (a strong dipole–dipole attraction), with some covalent character. It is **directional**: X–H···Y tends to be linear. Typical strengths are about $10$–$40\ \text{kJ mol}^{-1}$, roughly a tenth of a covalent bond but much stronger than ordinary dipole–dipole or dispersion forces. The approximate order is

$$\ce{F-H\bond{...}F} \;>\; \ce{O-H\bond{...}O} \;>\; \ce{N-H\bond{...}N},$$

following the electronegativity of the atoms. Hydrogen bonding is most extensive in the solid, less in the liquid, and almost absent in the gas, where molecules are far apart.`,
      },
      {
        kind: "concept",
        id: "inter-and-intramolecular",
        title: "Intermolecular and intramolecular hydrogen bonds",
        markdown: md`**Intermolecular hydrogen bonds** form between different molecules, of the same substance or of different substances. They make molecules **associate**:

- **HF** forms zigzag chains $\ce{H-F\bond{...}H-F\bond{...}H-F}$ in the solid and liquid.
- **Water** forms a three-dimensional network; each molecule can donate two H atoms and accept at two lone pairs.
- **Carboxylic acids** such as ethanoic acid form cyclic **dimers** held by two O–H···O bonds. In the vapour and in benzene solution, ethanoic acid behaves as if its molar mass were about double, which shows up in colligative-property measurements.
- Alcohols and amines hydrogen-bond to each other and to water.

**Intramolecular hydrogen bonds** form **within one molecule**, when a donor group and an acceptor group are held close together, usually closing a six-membered ring. The classic cases have the groups on **neighbouring (ortho) positions** of a benzene ring:

- **o-nitrophenol**: the phenolic O–H bonds to an oxygen of the neighbouring $\ce{-NO2}$ group.
- **Salicylaldehyde** (o-hydroxybenzaldehyde): O–H···O=C to the aldehyde group.
- **Salicylic acid** (o-hydroxybenzoic acid).

In the **para** isomers the groups are on opposite sides of the ring and cannot reach each other, so they hydrogen-bond **between** molecules instead.

The two kinds have **opposite effects** on volatility. Intermolecular bonding holds molecules together and raises the boiling point. Intramolecular bonding "uses up" the O–H group inside each molecule, leaving less to bind neighbours, so the substance is **more volatile** and **less soluble in water**.`,
      },
      {
        kind: "concept",
        id: "effects-on-properties",
        title: "Effects on physical properties",
        markdown: md`**Boiling points of hydrides.** For the group 14 hydrides ($\ce{CH4}$ to $\ce{SnH4}$), which cannot hydrogen-bond, the boiling point rises smoothly with molar mass, as dispersion forces grow. In groups 15, 16 and 17 the first member breaks the trend:

| Group 15 | bp / °C | Group 16 | bp / °C | Group 17 | bp / °C |
|---|---|---|---|---|---|
| $\ce{NH3}$ | $-33$ | $\ce{H2O}$ | $100$ | $\ce{HF}$ | $20$ |
| $\ce{PH3}$ | $-88$ | $\ce{H2S}$ | $-60$ | $\ce{HCl}$ | $-85$ |
| $\ce{AsH3}$ | $-62$ | $\ce{H2Se}$ | $-41$ | $\ce{HBr}$ | $-67$ |
| $\ce{SbH3}$ | $-17$ | $\ce{H2Te}$ | $-2$ | $\ce{HI}$ | $-35$ |

$\ce{H2O}$ and $\ce{HF}$ have the highest boiling points in their groups. Ammonia is anomalously high compared with $\ce{PH3}$ and $\ce{AsH3}$, but its hydrogen bonds are weaker, and the much heavier $\ce{SbH3}$, with strong dispersion forces, boils higher still. So the boiling-point order in group 15 is $\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$.

**Solubility.** Molecules that can hydrogen-bond with water dissolve in it: ammonia, lower alcohols, lower amines, sugars and urea. Ethanol is miscible with water, but dimethyl ether (same formula, $\ce{C2H6O}$, no O–H) is much less soluble and far more volatile (bp −24 °C against 78 °C). As the hydrocarbon part of an alcohol grows, solubility falls.

**Viscosity and surface tension.** More O–H groups per molecule mean more hydrogen bonds: glycerol ($\ce{C3H5(OH)3}$, three O–H groups) is thick and syrupy, while ethanol (one) flows easily.`,
        plot: {
          title: "Boiling points of the hydrides of groups 14 to 17",
          xLabel: "Period of the central atom",
          yLabel: "Boiling point (°C)",
          xDomain: [1.5, 5.5],
          yDomain: [-180, 120],
          series: [
            { label: "Group 14 (CH4 → SnH4)", points: [[2, -161], [3, -112], [4, -88], [5, -52]] },
            { label: "Group 15 (NH3 → SbH3)", points: [[2, -33], [3, -88], [4, -62], [5, -17]] },
            { label: "Group 16 (H2O → H2Te)", points: [[2, 100], [3, -60], [4, -41], [5, -2]] },
            { label: "Group 17 (HF → HI)", points: [[2, 20], [3, -85], [4, -67], [5, -35]] },
          ],
          annotations: [
            { x: 2, y: 100, text: "H2O" },
            { x: 2, y: 20, text: "HF" },
            { x: 2, y: -33, text: "NH3" },
          ],
        },
      },
      {
        kind: "concept",
        id: "ice-and-biomolecules",
        title: "Ice, water and the molecules of life",
        markdown: md`**Why ice floats.** In ice every water molecule is hydrogen-bonded to **four** neighbours arranged tetrahedrally: it donates its two H atoms to two neighbours and accepts H atoms from two others at its two lone pairs. This fixed, directional arrangement builds an **open, cage-like structure** with a lot of empty space. When ice melts, some hydrogen bonds break, the open structure partly collapses, and the molecules pack more closely. So liquid water is **denser** than ice (about $1.00$ against $0.92\ \text{g cm}^{-3}$), and ice floats.

Water is densest at about 4 °C. In winter, when the surface of a lake such as Dal Lake in Srinagar freezes, the ice floats on top and insulates the water below, which stays at about 4 °C. Fish survive the winter underneath.

Since each hydrogen bond is shared between two molecules, the four contacts per molecule in ice mean **two hydrogen bonds per water molecule** on average.

**Biological molecules.** Hydrogen bonds are strong enough to hold large structures in shape, yet weak enough to be broken and remade at body temperature:

- **DNA**: the two strands of the double helix are held together by hydrogen bonds between base pairs, two between adenine and thymine and three between guanine and cytosine. During replication the strands separate by breaking these bonds, not covalent ones.
- **Proteins**: N–H···O=C hydrogen bonds hold the α-helix and β-sheet structures.

**Other consequences.** Hydrogen fluoride forms the very strong, symmetric $[\ce{F-H-F}]^-$ ion, so salts such as $\ce{KHF2}$ exist, while $\ce{KHCl2}$ does not. Hydrogen bonding between HF molecules is also one reason HF is a weak acid in water while HCl is strong.`,
      },
      {
        kind: "example",
        id: "example-water-hf-ammonia",
        title: "Worked example: H2O, HF and NH3",
        problem: md`The F–H···F hydrogen bond is stronger than the O–H···O bond, which is stronger than N–H···N. Yet the boiling points are $\ce{H2O}$ (100 °C) $>$ $\ce{HF}$ (20 °C) $>$ $\ce{NH3}$ (−33 °C). Explain this order.`,
        solution: md`The boiling point depends on the **total** hydrogen-bonding energy per molecule: the strength of each bond multiplied by how many bonds each molecule forms. Each hydrogen bond needs one H (donor) and one lone pair (acceptor), so the average number per molecule is limited by whichever is scarcer.

| Molecule | Donor H atoms | Lone pairs on F, O or N | H bonds per molecule (average) |
|---|---|---|---|
| $\ce{H2O}$ | 2 | 2 | 2 |
| $\ce{HF}$ | 1 | 3 | 1 |
| $\ce{NH3}$ | 3 | 1 | 1 |

- **Water** has exactly two H atoms and two lone pairs, so it can build a full three-dimensional network with about two hydrogen bonds per molecule.
- **HF** forms stronger individual bonds, but with only one H per molecule it can form only one hydrogen bond per molecule on average (zigzag chains).
- **Ammonia** has three H atoms but only one lone pair, so it also averages one hydrogen bond per molecule, and each N–H···N bond is the weakest of the three.

So water has the most hydrogen-bonding energy per molecule, then HF (one strong bond), then $\ce{NH3}$ (one weaker bond), which matches $\ce{H2O} > \ce{HF} > \ce{NH3}$.`,
      },
      {
        kind: "example",
        id: "example-nitrophenols",
        title: "Worked example: o- and p-nitrophenol",
        problem: md`o-Nitrophenol (bp about 216 °C) and p-nitrophenol (bp about 279 °C) have the same molecular formula, $\ce{C6H5NO3}$. Explain (a) the difference in boiling points, (b) which isomer is more soluble in water, and (c) how the difference is used to separate a mixture of the two.`,
        solution: md`**(a)** In **o-nitrophenol** the $\ce{-OH}$ and $\ce{-NO2}$ groups are next to each other. The O–H hydrogen bonds to an oxygen of the nitro group in the same molecule, closing a six-membered ring (**intramolecular** hydrogen bond). The O–H is then not available to bind neighbouring molecules, so the molecules are held only by weaker forces and the boiling point is lower.

In **p-nitrophenol** the groups are on opposite sides of the ring and cannot reach each other. The O–H of one molecule bonds to the nitro group of another (**intermolecular** hydrogen bonds), linking the molecules together and raising the boiling point.

**(b)** p-Nitrophenol is more soluble in water: its free O–H group can hydrogen-bond with water molecules. In the ortho isomer this group is already engaged inside the molecule.

**(c)** Because o-nitrophenol is much more volatile, it distils over with steam (it is **steam volatile**), while p-nitrophenol stays behind. Steam distillation therefore separates the two isomers; this is how they are separated after the nitration of phenol.`,
      },
      {
        kind: "check",
        id: "check-intramolecular",
        title: "Quick check",
        prompt: md`In which of the following compounds is **intramolecular** hydrogen bonding present?`,
        options: [
          { id: "A", text: "p-nitrophenol" },
          { id: "B", text: "o-nitrophenol" },
          { id: "C", text: "ethanol" },
          { id: "D", text: "p-hydroxybenzoic acid" },
        ],
        correctOptionId: "B",
        explanation: md`An intramolecular hydrogen bond needs a donor (O–H) and an acceptor close together in the **same** molecule, usually closing a five- or six-membered ring. In o-nitrophenol the O–H and the neighbouring $\ce{-NO2}$ group are on adjacent ring carbons. In the para compounds (A and D) the groups are on opposite sides of the ring, and ethanol has no acceptor near its O–H; these form only intermolecular hydrogen bonds.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Hydrogen bond: $\mathrm{X{-}H\cdots Y}$ with X, Y = F, O or N. Mainly electrostatic, directional, about 10–40 kJ/mol; strength order F–H···F > O–H···O > N–H···N.
- **Intermolecular** bonds associate molecules (HF chains, water network, acid dimers) and raise boiling points and solubility. **Intramolecular** bonds (ortho isomers such as o-nitrophenol, salicylaldehyde) lower boiling points and water solubility.
- Boiling points: $\ce{H2O} > \ce{HF} > \ce{NH3}$ (two, one and one H bonds per molecule). In group 15, $\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$.
- Ice: each molecule H-bonded tetrahedrally to four others; open structure, so ice is less dense than water and floats.
- Hydrogen bonds hold the DNA double helix (A–T two, G–C three) and protein structures; they explain $\ce{KHF2}$ and the high viscosity of glycerol.`,
      },
    ],
  },
  notes: md`## Hydrogen bonding

### Definition and conditions
Attraction between an H atom covalently bonded to a small, highly electronegative atom X and a lone pair on another such atom Y:
$$\mathrm{X}^{\delta-}\!-\!\mathrm{H}^{\delta+}\cdots\mathrm{Y}^{\delta-} \qquad (\text{X, Y} = \text{F, O, N})$$
- H has no inner electrons, so $\mathrm{H}^{\delta+}$ is a nearly bare proton that can approach Y closely.
- Cl (EN 3.0) is too large to form significant hydrogen bonds.

### Nature and strength
- Mainly electrostatic, partly covalent; directional (X–H···Y nearly linear).
- About 10–40 kJ/mol: weaker than covalent bonds, stronger than other intermolecular forces.
- Order: F–H···F > O–H···O > N–H···N.
- Most extensive in solids, least in gases.

### Types
- **Intermolecular**: HF (zigzag chains), $\ce{H2O}$, alcohols, amines, carboxylic acid dimers (apparent molar mass doubled in benzene).
- **Intramolecular**: o-nitrophenol, salicylaldehyde, salicylic acid (ortho groups, six-membered ring).
- Intramolecular H bonding: lower bp, more volatile (steam volatile), less soluble in water than the para isomer.

### Effects
- Anomalous boiling points: $\ce{H2O}$ (100 °C) > $\ce{HF}$ (20 °C) > $\ce{NH3}$ (−33 °C). Average H bonds per molecule: water 2, HF 1, $\ce{NH3}$ 1.
- Group 15 bp: $\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$.
- Solubility of $\ce{NH3}$, lower alcohols, amines, sugars in water.
- Viscosity: glycerol > ethylene glycol > ethanol.
- Ice: tetrahedral open structure; density of ice about $0.92$, water about $1.00\ \text{g cm}^{-3}$; maximum density of water at 4 °C.
- Biology: DNA base pairs (A–T 2, G–C 3), protein α-helix and β-sheet.
- $\ce{KHF2}$ (contains $[\ce{F-H-F}]^-$) exists; $\ce{KHCl2}$ does not.

### Common mistakes
- Calling the hydrogen bond a covalent bond.
- Ranking boiling points by H-bond strength alone (HF is not above water).
- Saying intramolecular H bonding raises the boiling point.
- Counting molecules with C–H or S–H groups as strong H-bond donors.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-hbond-p1",
      subtopic: "effects-on-properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following hydrogen halides has the highest boiling point?`,
      options: [
        { id: "A", text: md`$\ce{HF}$` },
        { id: "B", text: md`$\ce{HCl}$` },
        { id: "C", text: md`$\ce{HBr}$` },
        { id: "D", text: md`$\ce{HI}$` },
      ],
      correct: "A",
      hints: [
        "Which of these molecules can form hydrogen bonds between molecules?",
        "Hydrogen bonding is far stronger than the extra dispersion forces gained from a larger molar mass.",
      ],
      solution: md`Only $\ce{HF}$ forms significant intermolecular hydrogen bonds ($\ce{F-H\bond{...}F}$), because fluorine is small and highly electronegative. The others are held mainly by dipole–dipole and dispersion forces, which grow with molar mass, so among them HI boils highest.

Boiling points: $\ce{HF}$ $20$ °C, $\ce{HCl}$ $-85$ °C, $\ce{HBr}$ $-67$ °C, $\ce{HI}$ $-35$ °C. $\ce{HF}$ is highest.`,
      commonMistakes: ["Choosing HI by following the molar-mass trend and forgetting the hydrogen bonding in HF."],
    },
    {
      key: "chemical-bonding-and-molecular-structure-hbond-p2",
      subtopic: "ice-and-biomolecules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Ice floats on liquid water. The reason is that:`,
      options: [
        { id: "A", text: "in ice each water molecule is hydrogen-bonded tetrahedrally to four others, giving an open cage-like structure with empty spaces" },
        { id: "B", text: "ice always contains trapped bubbles of air" },
        { id: "C", text: "all the hydrogen bonds break when water freezes, so the molecules move apart" },
        { id: "D", text: "in ice, neighbouring water molecules are joined by covalent bonds between their oxygen atoms" },
      ],
      correct: "A",
      hints: [
        "Does freezing make or break hydrogen bonds?",
        "Think about how many neighbours each water molecule bonds to in ice, and how directional those bonds are.",
      ],
      solution: md`On freezing, hydrogen bonding becomes **more** extensive and fully ordered. Each water molecule donates two H atoms and accepts two at its lone pairs, so it is hydrogen-bonded to four neighbours at the corners of a tetrahedron. This directional arrangement creates an open, cage-like lattice with a lot of empty space, so ice (about $0.92\ \text{g cm}^{-3}$) is less dense than liquid water (about $1.00\ \text{g cm}^{-3}$), in which the structure partly collapses and molecules pack more closely.

Pure, bubble-free ice also floats, so B is not the reason. C reverses what happens. D is false: neighbouring molecules are linked by O–H···O hydrogen bonds, not O–O covalent bonds.`,
      commonMistakes: ["Choosing C: freezing forms more hydrogen bonds, not fewer."],
    },
    {
      key: "chemical-bonding-and-molecular-structure-hbond-p3",
      subtopic: "inter-and-intramolecular",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Salicylaldehyde (o-hydroxybenzaldehyde, bp about 197 °C) boils at a much lower temperature than its isomer p-hydroxybenzaldehyde (bp about 310 °C). The best explanation is:`,
      options: [
        { id: "A", text: "intramolecular hydrogen bonding in the ortho isomer reduces hydrogen bonding between its molecules" },
        { id: "B", text: "the ortho isomer has a lower molar mass" },
        { id: "C", text: "the para isomer has intramolecular hydrogen bonding, which raises its boiling point" },
        { id: "D", text: "the ortho isomer forms stronger intermolecular hydrogen bonds than the para isomer" },
      ],
      correct: "A",
      hints: [
        "The two compounds are isomers, so their molar masses are equal.",
        md`In which isomer are the $\ce{-OH}$ and $\ce{-CHO}$ groups close enough to bond to each other?`,
      ],
      solution: md`In salicylaldehyde the $\ce{-OH}$ and $\ce{-CHO}$ groups are on adjacent carbons. The O–H hydrogen-bonds to the carbonyl oxygen of the same molecule, forming a six-membered ring (**intramolecular** hydrogen bond). Its O–H is then largely unavailable for bonding to other molecules, so the molecules are held together weakly and the boiling point is low.

In p-hydroxybenzaldehyde the groups are on opposite sides of the ring. The O–H of one molecule bonds to the C=O of another (**intermolecular** hydrogen bonding), so the molecules associate and the boiling point is much higher.

B is false (they are isomers), C puts the intramolecular bond in the wrong isomer, and D reverses the truth.`,
      commonMistakes: ["Thinking any hydrogen bond raises the boiling point. Only hydrogen bonds between molecules do."],
    },
    {
      key: "chemical-bonding-and-molecular-structure-hbond-p4",
      subtopic: "nature-and-conditions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`How many of the following substances show intermolecular hydrogen bonding in the **pure liquid** state?

$\ce{HF}$, $\ce{CH3OH}$, $\ce{CH3OCH3}$, $\ce{NH3}$, $\ce{(CH3)3N}$, $\ce{CH3COOH}$, $\ce{CH4}$, $\ce{C2H5NH2}$`,
      answer: 5,
      hints: [
        "In the pure substance the same molecule must supply both the H (bonded to F, O or N) and the lone pair.",
        md`Look for an H attached directly to F, O or N. Does $\ce{CH3OCH3}$ or $\ce{(CH3)3N}$ have one?`,
      ],
      solution: md`A molecule can hydrogen-bond to others of its own kind only if it has **an H bonded to F, O or N** (donor) and **a lone pair on F, O or N** (acceptor).

| Substance | H on F, O or N? | H-bonded in pure liquid? |
|---|---|---|
| $\ce{HF}$ | yes (H–F) | yes |
| $\ce{CH3OH}$ | yes (O–H) | yes |
| $\ce{CH3OCH3}$ | no (all H on C) | no |
| $\ce{NH3}$ | yes (N–H) | yes |
| $\ce{(CH3)3N}$ | no (all H on C) | no |
| $\ce{CH3COOH}$ | yes (O–H) | yes |
| $\ce{CH4}$ | no | no |
| $\ce{C2H5NH2}$ | yes (N–H) | yes |

Count: $\ce{HF}$, $\ce{CH3OH}$, $\ce{NH3}$, $\ce{CH3COOH}$ and $\ce{C2H5NH2}$, so the answer is **5**. Dimethyl ether and trimethylamine have lone pairs and can accept hydrogen bonds from water when dissolved, but in the pure liquid there is no donor H.`,
      commonMistakes: [
        md`Counting $\ce{CH3OCH3}$ or $\ce{(CH3)3N}$ because they contain O or N. They can accept hydrogen bonds but have no H on O or N to donate.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-hbond-p5",
      subtopic: "effects-on-properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following is the correct order of **boiling points** of the group 15 hydrides?`,
      options: [
        { id: "A", text: md`$\ce{NH3} > \ce{SbH3} > \ce{AsH3} > \ce{PH3}$` },
        { id: "B", text: md`$\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$` },
        { id: "C", text: md`$\ce{SbH3} > \ce{AsH3} > \ce{PH3} > \ce{NH3}$` },
        { id: "D", text: md`$\ce{NH3} > \ce{PH3} > \ce{AsH3} > \ce{SbH3}$` },
      ],
      correct: "B",
      hints: [
        md`Two effects compete: hydrogen bonding (only in $\ce{NH3}$) and dispersion forces (which grow with molar mass).`,
        md`N–H···N hydrogen bonds are the weakest of the three common types, and $\ce{SbH3}$ is about seven times heavier than $\ce{NH3}$.`,
      ],
      solution: md`- $\ce{PH3}$, $\ce{AsH3}$ and $\ce{SbH3}$ cannot hydrogen-bond. Their boiling points rise with molar mass as dispersion forces grow: $\ce{PH3}$ (−88 °C) < $\ce{AsH3}$ (−62 °C) < $\ce{SbH3}$ (−17 °C).
- $\ce{NH3}$ is hydrogen-bonded, which lifts its boiling point to −33 °C, above $\ce{PH3}$ and $\ce{AsH3}$. But N–H···N bonds are relatively weak and each $\ce{NH3}$ forms only about one per molecule (one lone pair), so this is not enough to beat the strong dispersion forces of the heavy $\ce{SbH3}$ molecule.

Order: $\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$.

Compare group 16 and 17, where $\ce{H2O}$ and $\ce{HF}$, with stronger and more numerous hydrogen bonds, do boil highest in their groups.`,
      commonMistakes: [
        md`Choosing A: assuming that hydrogen bonding always gives the first hydride the highest boiling point, as for $\ce{H2O}$ and $\ce{HF}$.`,
        md`Choosing C: ignoring hydrogen bonding in $\ce{NH3}$ altogether; it boils well above $\ce{PH3}$ and $\ce{AsH3}$.`,
      ],
    },
  ],
};
