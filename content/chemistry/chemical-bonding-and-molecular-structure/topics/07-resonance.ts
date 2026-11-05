import { md, type TopicContent } from "../../../types";

export const resonance: TopicContent = {
  slug: "resonance",
  name: "Resonance",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "resonance",
    jee_advanced: "(implied by) Resonance ... effects (Basic Principles of Organic Chemistry)",
  },
  prerequisites: ["kossel-lewis-approach"],
  subtopics: [
    { slug: "resonance-structures", name: "Drawing resonance structures" },
    { slug: "relative-stability", name: "Relative importance of contributing structures" },
    { slug: "average-bond-order", name: "Average bond order and bond length" },
    { slug: "resonance-energy", name: "Resonance energy" },
  ],
  objectives: [
    "Draw valid resonance structures by moving only lone pairs and π electrons while keeping every nucleus in place.",
    "Rank contributing structures using octets, formal charges and electronegativity.",
    "Calculate average bond orders in species such as ozone, nitrite, nitrate, carbonate and benzene, and use them to compare bond lengths.",
    "Calculate resonance energy from enthalpy data and explain why the resonance hybrid is more stable than any contributor.",
  ],
  misconceptions: [
    "Picturing the molecule as flipping back and forth between its resonance structures. The real molecule has one structure, the hybrid, at every instant; the contributors are only our way of describing it with Lewis diagrams.",
    "Moving an atom (usually a hydrogen) to get a new 'resonance structure'. Structures that differ in the position of a nucleus are different compounds (tautomers or isomers), not resonance contributors.",
    "Assuming every contributor counts equally. A structure with complete octets, fewer formal charges and negative charge on the more electronegative atom contributes more; only equivalent structures contribute equally.",
    "Thinking the hybrid is an average in energy as well as in structure. The hybrid is lower in energy than every contributor, by the resonance energy.",
  ],
  keyFormulas: [
    {
      latex: String.raw`\text{average bond order} = \frac{\text{total number of bonds between the two kinds of atom}}{\text{number of equivalent bond positions}}`,
      description: "Average bond order of equivalent bonds in a resonance hybrid (count a double bond as 2, a single bond as 1)",
    },
    {
      latex: String.raw`\text{FC} = V - N - \tfrac{1}{2}B`,
      description: "Formal charge: V valence electrons of the free atom, N non-bonding electrons, B bonding electrons on that atom",
    },
    {
      latex: String.raw`E_{\text{res}} = E_{\text{most stable contributor}} - E_{\text{actual}}`,
      description: "Resonance energy: how much more stable the real molecule is than its best single Lewis structure (always positive)",
    },
  ],
  lesson: {
    title: "Resonance",
    overview: md`Some molecules and ions cannot be described by a single Lewis structure. Ozone, the nitrate ion, the carbonate ion and benzene all have bonds that are measured to be identical, yet any one Lewis structure we draw makes them different. Resonance solves the problem: the real species is a **hybrid** of two or more contributing structures that differ only in where electrons are placed. In this lesson you will learn the rules for drawing contributors, how to judge which ones matter most, how to calculate average bond orders and compare bond lengths, and why delocalising electrons lowers the energy of a molecule.`,
    sections: [
      {
        kind: "concept",
        id: "why-one-structure-fails",
        title: "When one Lewis structure is not enough",
        markdown: md`Draw a Lewis structure for ozone, $\ce{O3}$. The 18 valence electrons give a bent molecule with one double bond and one single bond:

$$\mathrm{O{=}\overset{+}{O}{-}O^{-}}$$

This predicts two **different** O–O bonds: an $\ce{O=O}$ bond (about $\pu{121 pm}$, as in $\ce{O2}$) and an $\ce{O-O}$ bond (about $\pu{148 pm}$, as in $\ce{H2O2}$). Experiment shows that **both** O–O bonds in ozone are $\pu{128 pm}$ long, between the two.

The double bond could equally well have been drawn on the other side. Neither structure is right on its own, so we write both, joined by a double-headed arrow:

$$\mathrm{O{=}\overset{+}{O}{-}O^{-}} \;\longleftrightarrow\; \mathrm{{}^{-}O{-}\overset{+}{O}{=}O}$$

The real molecule is the **resonance hybrid**: its π electron pair is spread (delocalised) over all three oxygen atoms, so each O–O bond is "one and a half" bonds.

The hybrid does **not** switch between the two structures. A useful picture is a mule, the offspring of a horse and a donkey: a mule is not a horse one moment and a donkey the next; it is always a mule. In the same way ozone is always the hybrid. The double-headed arrow ($\longleftrightarrow$) means "resonance between", and must never be confused with the equilibrium arrows ($\ce{<=>}$), which connect different substances.`,
      },
      {
        kind: "concept",
        id: "rules-for-contributors",
        title: "Rules for drawing contributing structures",
        markdown: md`Contributing (canonical) structures must obey these rules:

1. **Nuclei stay put.** Every contributor has the same arrangement of atoms, with the same atoms bonded by σ bonds. Only **lone pairs and π electrons** move.
2. **Same number of electrons and same total charge.** The formal charges in each structure must add up to the charge on the species.
3. **Same number of unpaired electrons.**
4. **Each must be a valid Lewis structure.** A second-period atom (C, N, O, F) can never have more than eight valence electrons.

Electron movement is shown with curved arrows: an arrow starts at a lone pair or a π bond and ends where the pair goes (a new π bond or a new lone pair).

**Example: the carbonate ion, $\ce{CO3^2-}$.** Carbon forms one double bond and two single bonds to oxygen, with each singly bonded oxygen carrying a negative charge. The double bond can be placed on any of the three oxygens, giving three **equivalent** contributors. Each has the same energy, so each contributes equally.

**What is *not* resonance.** Propanone, $\ce{CH3-CO-CH3}$, and its enol, $\ce{CH2=C(OH)-CH3}$, look alike, but a hydrogen nucleus has moved from carbon to oxygen. They are two different compounds (tautomers) in equilibrium, and the right symbol between them is $\ce{<=>}$, not $\longleftrightarrow$.`,
      },
      {
        kind: "concept",
        id: "relative-stability",
        title: "Which contributors matter most",
        markdown: md`When the contributors are not equivalent, they do not contribute equally. The more stable a contributor (as a Lewis structure), the more the hybrid resembles it. In order of importance:

1. **Complete octets and more covalent bonds** are better.
2. **Less charge separation** is better: a neutral structure beats one with $+$ and $-$ formal charges.
3. If charges are unavoidable, **negative charge should sit on the more electronegative atom** (O rather than C or N).
4. **Like charges on adjacent atoms** make a structure very unfavourable.

**Example: carbon dioxide.** Three structures can be drawn:

$$\ce{O=C=O} \qquad \ce{^{+}O#C-O^{-}} \qquad \ce{^{-}O-C#O^{+}}$$

All three obey the octet rule, but the first has no formal charges, so it is the **major** contributor. The two charge-separated forms are minor; they shorten the C–O bonds slightly (C–O in $\ce{CO2}$ is $\pu{116 pm}$, shorter than a typical $\ce{C=O}$ bond of about $\pu{121 pm}$) and add some extra stability.

**Equivalent contributors give the largest effect.** When two or more structures of equal energy can be drawn, as in $\ce{O3}$, $\ce{NO3-}$, $\ce{CO3^2-}$, the carboxylate ion $\ce{RCOO-}$ and benzene, the bonds become exactly equal and the stabilisation is greatest.`,
      },
      {
        kind: "concept",
        id: "average-bond-order",
        title: "Average bond order and bond length",
        markdown: md`In a hybrid with **equivalent** bonds, the bonding electrons are shared equally among those positions. Count the total number of bonds between the two kinds of atom in any one contributor (a double bond counts 2) and divide by the number of positions:

$$\text{average bond order} = \frac{\text{total bonds between the two kinds of atom}}{\text{number of equivalent positions}}$$

| Species | One contributor has | Positions | Average bond order |
|---|---|---|---|
| $\ce{O3}$ | 1 double + 1 single O–O | 2 | $3/2 = 1.5$ |
| $\ce{NO2-}$ | 1 double + 1 single N–O | 2 | $3/2 = 1.5$ |
| $\ce{HCOO-}$ | 1 double + 1 single C–O | 2 | $3/2 = 1.5$ |
| $\ce{NO3-}$ | 1 double + 2 single N–O | 3 | $4/3 \approx 1.33$ |
| $\ce{CO3^2-}$ | 1 double + 2 single C–O | 3 | $4/3 \approx 1.33$ |
| $\ce{C6H6}$ | 3 double + 3 single C–C | 6 | $9/6 = 1.5$ |

**Higher bond order means a shorter bond** between the same pair of atoms. For carbon–oxygen bonds:

$$\underset{\text{BO } 3}{\ce{CO}} \;<\; \underset{\text{BO } 2}{\ce{CO2}} \;<\; \underset{\text{BO } 1.5}{\ce{HCOO-}} \;<\; \underset{\text{BO } 1.33}{\ce{CO3^2-}} \;<\; \underset{\text{BO } 1}{\ce{CH3OH}}$$

(in order of increasing C–O bond length). In benzene all six C–C bonds are $\pu{139 pm}$, between a C–C single bond (about $\pu{154 pm}$) and a $\ce{C=C}$ double bond (about $\pu{134 pm}$).

Only use this method for the second-period species above, where each contributor is an unambiguous octet structure. For ions such as $\ce{SO4^2-}$ or $\ce{PO4^3-}$ the answer depends on which (expanded-octet or charge-separated) structures one chooses to draw.`,
      },
      {
        kind: "example",
        id: "example-carbonate",
        title: "Worked example: the carbonate ion",
        problem: md`For the carbonate ion, $\ce{CO3^2-}$: (a) draw one contributing structure and find the formal charge on each atom; (b) state how many equivalent contributors there are; (c) find the average C–O bond order; (d) predict whether a C–O bond in $\ce{CO3^2-}$ is longer or shorter than in $\ce{CO2}$.`,
        solution: md`**(a)** Valence electrons: $4 + 3(6) + 2 = 24$. Carbon is central with one double bond and two single bonds to oxygen; the doubly bonded O has 2 lone pairs and each singly bonded O has 3 lone pairs.

Using $\text{FC} = V - N - \tfrac12 B$:

- C: $4 - 0 - \tfrac12(8) = 0$
- doubly bonded O: $6 - 4 - \tfrac12(4) = 0$
- each singly bonded O: $6 - 6 - \tfrac12(2) = -1$

The formal charges add up to $-2$, the charge on the ion. ✓

**(b)** The double bond can be drawn to any of the three oxygens: **3 equivalent contributors**.

**(c)** One contributor has $2 + 1 + 1 = 4$ bonds spread over 3 C–O positions:

$$\text{average bond order} = \frac{4}{3} \approx 1.33.$$

**(d)** In $\ce{CO2}$ the C–O bond order is 2. Since $1.33 < 2$, each C–O bond in carbonate is **longer** than in $\ce{CO2}$ (measured: about $\pu{129 pm}$ against $\pu{116 pm}$). All three C–O bonds in $\ce{CO3^2-}$ are identical, and the $-2$ charge is shared equally by the three oxygens ($-\tfrac23$ each).`,
      },
      {
        kind: "concept",
        id: "resonance-energy",
        title: "Resonance energy: why delocalisation stabilises",
        markdown: md`Spreading electrons over a larger region lowers their energy, much as a particle in a bigger box has lower kinetic energy. So the hybrid is **more stable than any single contributor**. The difference is the **resonance energy**:

$$E_{\text{res}} = E_{\text{most stable contributor}} - E_{\text{actual molecule}}.$$

We cannot make a contributor in a bottle, but we can estimate its energy. For benzene, compare enthalpies of hydrogenation:

- Cyclohexene (one $\ce{C=C}$) $+\ \ce{H2}$ $\to$ cyclohexane: $\Delta H \approx -120\ \text{kJ mol}^{-1}$.
- A hypothetical "cyclohexatriene" with three isolated $\ce{C=C}$ bonds would release about $3 \times 120 = 360\ \text{kJ mol}^{-1}$.
- Benzene $+ 3\ce{H2}$ $\to$ cyclohexane actually releases only about $208\ \text{kJ mol}^{-1}$.

Benzene starts about $360 - 208 = 152\ \text{kJ mol}^{-1}$ lower in energy than the Kekulé structure predicts: that is its resonance energy.

**Consequences you will meet again:**

- Benzene resists addition reactions that would destroy its delocalised ring.
- Carboxylic acids are far stronger acids than alcohols, because the carboxylate ion $\ce{RCOO-}$ is stabilised by two equivalent contributors, while the alkoxide ion $\ce{RO-}$ has none.
- In organic chemistry the same idea appears as the **resonance (mesomeric) effect**: groups such as $\ce{-OH}$ and $\ce{-NH2}$ push lone-pair electrons into a π system ($+R$), while groups such as $\ce{-NO2}$ and $\ce{-CHO}$ pull π electrons out of it ($-R$).`,
      },
      {
        kind: "example",
        id: "example-benzene-energy",
        title: "Worked example: resonance energy from hydrogenation",
        problem: md`The enthalpy of hydrogenation of cyclohexene to cyclohexane is $-119.5\ \text{kJ mol}^{-1}$, and that of benzene to cyclohexane is $-208.5\ \text{kJ mol}^{-1}$. Estimate the resonance energy of benzene.`,
        solution: md`If benzene were a single Kekulé structure with three independent $\ce{C=C}$ bonds, each would behave like the one in cyclohexene:

$$\Delta H_{\text{expected}} = 3 \times (-119.5) = -358.5\ \text{kJ mol}^{-1}.$$

The observed value is $-208.5\ \text{kJ mol}^{-1}$. Both reactions end at the same product (cyclohexane), so the difference reflects the starting energies: real benzene lies lower than the Kekulé structure by

$$E_{\text{res}} = 358.5 - 208.5 = 150\ \text{kJ mol}^{-1}.$$

The resonance energy of benzene is about $150\ \text{kJ mol}^{-1}$. It is reported as a positive number: the amount by which delocalisation **stabilises** the molecule.`,
      },
      {
        kind: "check",
        id: "check-hybrid",
        title: "Quick check",
        prompt: md`Benzene is often drawn as two Kekulé structures joined by a double-headed arrow. Which statement describes real benzene?`,
        options: [
          { id: "A", text: "Each molecule switches rapidly between the two Kekulé structures." },
          { id: "B", text: "Half the molecules in a sample have one Kekulé structure and half have the other." },
          { id: "C", text: md`Every molecule has a single structure in which all six C–C bonds are identical, with bond order 1.5.` },
          { id: "D", text: "Every molecule has three short and three long C–C bonds, as each Kekulé structure shows." },
        ],
        correctOptionId: "C",
        explanation: md`Resonance structures are not real, separate species, and the molecule does not oscillate between them. Benzene is always the hybrid: its six π electrons are delocalised round the ring, so all six C–C bonds are the same length ($\pu{139 pm}$) with an average bond order of $9/6 = 1.5$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- When one Lewis structure cannot explain the measured bonds, the real species is a **resonance hybrid** of several contributors, shown with $\longleftrightarrow$.
- Contributors keep every nucleus in place; only lone pairs and π electrons move. Same charge, same number of unpaired electrons, valid octets.
- Major contributors: full octets, fewest formal charges, negative charge on the more electronegative atom. Equivalent contributors contribute equally.
- Average bond order $=$ total bonds $\div$ equivalent positions: $\ce{O3}$, $\ce{NO2-}$, $\ce{HCOO-}$, benzene $1.5$; $\ce{NO3-}$, $\ce{CO3^2-}$ $1.33$.
- Higher bond order means a shorter bond: C–O length $\ce{CO} < \ce{CO2} < \ce{HCOO-} < \ce{CO3^2-}$.
- The hybrid is more stable than any contributor by the **resonance energy** (benzene: about $150\ \text{kJ mol}^{-1}$).`,
      },
    ],
  },
  notes: md`## Resonance

### Idea
When one Lewis structure cannot account for a species' properties (equal bond lengths, extra stability), the real species is a **resonance hybrid** of two or more **contributing (canonical) structures**. The hybrid exists; the contributors do not. Resonance is shown with $\longleftrightarrow$, never with equilibrium arrows.

### Rules for contributors
- Same positions of all nuclei; only lone pairs and π electrons move.
- Same total charge and same number of unpaired electrons.
- Valid Lewis structures: no more than 8 electrons on C, N, O or F.

### Importance of contributors
1. Complete octets, more bonds.
2. Fewer formal charges (less charge separation).
3. Negative charge on the more electronegative atom.
4. No like charges on adjacent atoms.

Equivalent contributors contribute equally and give the greatest stabilisation.

### Formal charge
$$\text{FC} = V - N - \tfrac12 B$$
The formal charges in a structure must add up to the charge on the species.

### Average bond order
$$\text{BO}_{\text{avg}} = \frac{\text{total bonds between the two kinds of atom}}{\text{number of equivalent positions}}$$

| Species | Average bond order |
|---|---|
| $\ce{O3}$, $\ce{NO2-}$, $\ce{HCOO-}$, $\ce{C6H6}$ (C–C) | $1.5$ |
| $\ce{NO3-}$, $\ce{CO3^2-}$ | $4/3 \approx 1.33$ |

Higher bond order means a shorter, stronger bond. C–O bond length: $\ce{CO} < \ce{CO2} < \ce{HCOO-} < \ce{CO3^2-} < \ce{CH3OH}$.

Ozone: both O–O bonds are $\pu{128 pm}$, between $\ce{O=O}$ ($\pu{121 pm}$) and $\ce{O-O}$ ($\pu{148 pm}$). Benzene: all C–C bonds $\pu{139 pm}$.

### Resonance energy
$$E_{\text{res}} = E_{\text{most stable contributor}} - E_{\text{actual}} > 0$$
Benzene: expected hydrogenation enthalpy $3 \times (-120) = -360\ \text{kJ mol}^{-1}$; observed about $-208$; resonance energy about $150\ \text{kJ mol}^{-1}$.

### Common mistakes
- Saying the molecule "oscillates" between contributors.
- Moving a hydrogen atom: that gives a tautomer, not a contributor.
- Giving N or O ten electrons in a contributor.
- Counting the bonds in all contributors instead of in one contributor when finding the average bond order.
- Applying the bond-order formula to $\ce{SO4^2-}$ or $\ce{PO4^3-}$, where the answer depends on the structures chosen.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-resonance-p1",
      subtopic: "average-bond-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the average N–O bond order in the nitrite ion, $\ce{NO2-}$?`,
      options: [
        { id: "A", text: md`$1.33$` },
        { id: "B", text: md`$1.5$` },
        { id: "C", text: md`$2$` },
        { id: "D", text: md`$1$` },
      ],
      correct: "B",
      hints: [
        "Draw one Lewis structure of the nitrite ion. How many N–O bonds of each kind does it have?",
        md`One contributor is $\ce{O=N-O^-}$. Count the total bonds and divide by the number of N–O positions.`,
      ],
      solution: md`Valence electrons: $5 + 2(6) + 1 = 18$. One contributor has an $\ce{N=O}$ double bond, an $\ce{N-O}$ single bond (with the negative charge on that oxygen) and a lone pair on nitrogen. The double bond can sit on either oxygen, so there are two equivalent contributors:

$$\ce{O=N-O^-} \;\longleftrightarrow\; \ce{^{-}O-N=O}$$

Total bonds in one contributor $= 2 + 1 = 3$, shared over 2 positions:

$$\text{average bond order} = \frac{3}{2} = 1.5.$$`,
      commonMistakes: [
        md`Choosing 1.33: that is the value for nitrate, $\ce{NO3-}$, which has three N–O positions.`,
        "Choosing 2 or 1: reading the bond order from a single contributor instead of the hybrid.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-resonance-p2",
      subtopic: "resonance-structures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which of the following pairs is **not** a pair of resonance structures of the same species?`,
      options: [
        { id: "A", text: "The two Kekulé structures of benzene" },
        { id: "B", text: md`The two structures of the acetate ion in which the C=O double bond is drawn to one oxygen or to the other` },
        { id: "C", text: md`Propanone, $\ce{CH3-CO-CH3}$, and its enol form, $\ce{CH2=C(OH)-CH3}$` },
        { id: "D", text: md`The two structures of ozone, $\mathrm{O{=}\overset{+}{O}{-}O^{-}}$ and $\mathrm{{}^{-}O{-}\overset{+}{O}{=}O}$` },
      ],
      correct: "C",
      hints: [
        "In resonance structures, which particles are allowed to move, and which must stay in place?",
        "Compare the position of every hydrogen atom in the two structures of option C.",
      ],
      solution: md`Resonance structures differ only in the placement of lone pairs and π electrons; every nucleus stays where it is.

- **A, B and D** differ only in where the π bond (and the lone pair or charge) is drawn. They are genuine contributors to the benzene, acetate and ozone hybrids.
- **C**: going from propanone to its enol, a hydrogen nucleus moves from a carbon atom to the oxygen atom. The two are different compounds (keto and enol **tautomers**) that interconvert by a chemical reaction and exist in equilibrium, $\ce{CH3-CO-CH3 <=> CH2=C(OH)-CH3}$.

So C is not a pair of resonance structures.`,
      commonMistakes: [
        "Treating keto and enol forms as resonance structures because they 'look similar'. A moved hydrogen means a different compound.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-resonance-p3",
      subtopic: "average-bond-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following shows the correct order of **increasing C–O bond length**?`,
      options: [
        { id: "A", text: md`$\ce{CO3^2-} < \ce{HCOO-} < \ce{CO2} < \ce{CO}$` },
        { id: "B", text: md`$\ce{CO} < \ce{CO2} < \ce{CO3^2-} < \ce{HCOO-}$` },
        { id: "C", text: md`$\ce{CO2} < \ce{CO} < \ce{HCOO-} < \ce{CO3^2-}$` },
        { id: "D", text: md`$\ce{CO} < \ce{CO2} < \ce{HCOO-} < \ce{CO3^2-}$` },
      ],
      correct: "D",
      hints: [
        "Find the C–O bond order in each species. A higher bond order means a shorter bond.",
        md`$\ce{CO}$ has a triple bond. Formate, $\ce{HCOO-}$, has two equivalent C–O positions; carbonate has three.`,
      ],
      solution: md`C–O bond orders:

- $\ce{CO}$: Lewis structure $\ce{C#O}$, bond order $3$.
- $\ce{CO2}$: $\ce{O=C=O}$, bond order $2$.
- $\ce{HCOO-}$: one $\ce{C=O}$ and one $\ce{C-O^-}$ shared over two positions, $3/2 = 1.5$.
- $\ce{CO3^2-}$: one $\ce{C=O}$ and two $\ce{C-O^-}$ over three positions, $4/3 \approx 1.33$.

Bond length decreases as bond order increases, so in order of increasing length:

$$\ce{CO} < \ce{CO2} < \ce{HCOO-} < \ce{CO3^2-}.$$`,
      commonMistakes: [
        "Choosing A: reversing the relationship. More bonds pull the atoms closer, so higher bond order means a shorter bond.",
        md`Choosing B: swapping the bond orders of formate (1.5) and carbonate (1.33).`,
        md`Choosing C: taking $\ce{CO}$ as a double bond. In $\ce{CO}$ the octets are completed only by a triple bond.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-resonance-p4",
      subtopic: "resonance-structures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`The azide ion, $\ce{N3-}$, is linear. Draw its contributing structures that obey the octet rule (for example $\ce{^{-}N=N^{+}=N^{-}}$ with the lone pairs added). What is the formal charge on the **central** nitrogen atom? (Enter the value with its sign; a positive value may be entered without a sign.)`,
      answer: 1,
      hints: [
        md`Total valence electrons $= 3 \times 5 + 1 = 16$. Draw the structure with two double bonds, then the two with one triple and one single bond.`,
        md`Use $\text{FC} = V - N - \tfrac12 B$ for the central atom. How many lone pairs can it have if it already forms four bonds?`,
      ],
      solution: md`Valence electrons: $3(5) + 1 = 16$. Three octet structures can be drawn: $\ce{^{-}N=N^{+}=N^{-}}$, $\ce{N#N^{+}-N^{2-}}$ and $\mathrm{{}^{2-}N{-}\overset{+}{N}{\equiv}N}$.

In each of them the central nitrogen forms four bonds (8 bonding electrons) and has no lone pair:

$$\text{FC}_{\text{central}} = 5 - 0 - \tfrac12(8) = +1.$$

Check for the first structure: each terminal N has two lone pairs and a double bond, $\text{FC} = 5 - 4 - 2 = -1$; total $-1 + 1 - 1 = -1$. ✓ In the other two, the triply bonded terminal N has $\text{FC} = 5 - 2 - 3 = 0$ and the singly bonded one has $5 - 6 - 1 = -2$; total $0 + 1 - 2 = -1$. ✓

The central nitrogen carries a formal charge of $+1$ in every contributor. (The structure with two double bonds, with charges spread as $-1, +1, -1$, is the major contributor.)`,
      commonMistakes: [
        "Putting a lone pair on the central nitrogen as well as four bonds, which gives it ten electrons.",
        "Reporting the charge of the whole ion (−1) instead of the formal charge on the central atom.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-resonance-p5",
      subtopic: "resonance-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "numerical",
      answer: 118.6,
      tolerance: 0.6,
      unit: "kJ/mol",
      stem: md`Use the data below to estimate the resonance energy of carbon dioxide, in $\text{kJ mol}^{-1}$, correct to one decimal place.

- Standard enthalpy of formation of $\ce{CO2(g)}$: $-393.5\ \text{kJ mol}^{-1}$
- Enthalpy of atomisation of graphite, $\ce{C(s) -> C(g)}$: $+716.7\ \text{kJ mol}^{-1}$
- Bond enthalpy of $\ce{O=O}$: $498.4\ \text{kJ mol}^{-1}$
- Bond enthalpy of a "normal" $\ce{C=O}$ bond (as in a ketone): $745\ \text{kJ mol}^{-1}$

Take the resonance energy as the amount by which the real $\ce{CO2}$ is more stable than a molecule with two normal $\ce{C=O}$ bonds.`,
      hints: [
        md`Calculate $\Delta_f H$ for $\ce{C(s) + O2(g) -> CO2(g)}$ through gaseous atoms, as if $\ce{CO2}$ had two normal $\ce{C=O}$ bonds.`,
        md`$\Delta_f H_{\text{calc}} = 716.7 + 498.4 - 2(745)$. Compare it with the observed $-393.5\ \text{kJ mol}^{-1}$.`,
      ],
      solution: md`Build $\ce{CO2}$ from its elements through gaseous atoms, assuming two normal $\ce{C=O}$ bonds:

$$\ce{C(s) -> C(g)} \qquad +716.7$$
$$\ce{O2(g) -> 2O(g)} \qquad +498.4$$
$$\ce{C(g) + 2O(g) -> CO2(g)} \qquad -2(745) = -1490$$

$$\Delta_f H_{\text{calc}} = 716.7 + 498.4 - 1490 = -274.9\ \text{kJ mol}^{-1}.$$

The observed value is $-393.5\ \text{kJ mol}^{-1}$, so real $\ce{CO2}$ is lower in energy by

$$E_{\text{res}} = -274.9 - (-393.5) = 118.6\ \text{kJ mol}^{-1}.$$

This extra stability comes from the minor contributors $\ce{^{+}O#C-O^{-}}$ and $\ce{^{-}O-C#O^{+}}$; they also make the C–O bonds in $\ce{CO2}$ ($\pu{116 pm}$) shorter than a normal $\ce{C=O}$ bond.`,
      commonMistakes: [
        md`Using $\tfrac12 \times 498.4$ for oxygen: one mole of $\ce{CO2}$ needs one mole of $\ce{O2}$, so the whole $498.4$ is needed.`,
        md`Forgetting the atomisation of carbon, which gives $498.4 - 1490 = -991.6$ and a nonsense resonance energy.`,
        "Reporting the answer as negative. Resonance energy is the stabilisation and is quoted as a positive quantity.",
      ],
    },
  ],
};
