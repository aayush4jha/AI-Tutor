import { md, type TopicContent } from "../../../types";

export const atomicMolecularMassesAndMoleConcept: TopicContent = {
  slug: "atomic-molecular-masses-and-mole-concept",
  name: "Atomic and molecular masses; mole concept",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Atomic and molecular masses, mole concept, molar mass",
    jee_advanced: "Mole concept",
  },
  prerequisites: ["matter-atoms-and-daltons-theory"],
  subtopics: [
    { slug: "atomic-mass", name: "Atomic mass unit and average atomic mass" },
    { slug: "molecular-mass", name: "Molecular mass and formula mass" },
    { slug: "mole-and-molar-mass", name: "The mole, Avogadro constant and molar mass" },
    { slug: "mole-conversions", name: "Converting between mass, moles, particles and gas volume" },
  ],
  objectives: [
    "Define the unified atomic mass unit and calculate the average atomic mass of an element from isotopic masses and abundances.",
    "Calculate the molecular mass or formula mass of a substance from its formula.",
    "Convert between mass, amount in moles, number of particles and volume of a gas at STP.",
    "Count the atoms, ions, electrons or neutrons in a given mass of a substance.",
  ],
  misconceptions: [
    "Confusing the number of molecules with the number of atoms: 1 mol of H₂O contains 1 mol of molecules but 3 mol of atoms.",
    "Thinking the average atomic mass must equal the mass of some real atom: no chlorine atom has a mass of 35.5 u.",
    "Using 22.4 L/mol for a gas that is not at STP, or for a liquid such as water at room temperature.",
    "Mixing up atomic mass (in u, for one atom) with molar mass (in g/mol, for one mole): they have the same number but different units and meanings.",
  ],
  keyFormulas: [
    { latex: String.raw`1\ \text{u} = \tfrac{1}{12}\,m\left(\ce{^{12}C}\right) = 1.6605 \times 10^{-24}\ \text{g}`, description: "Unified atomic mass unit" },
    { latex: String.raw`\bar{A} = \sum_i x_i A_i`, description: "Average atomic mass: x is the fractional abundance of isotope i" },
    { latex: String.raw`n = \frac{m}{M} = \frac{N}{N_A}`, description: "Amount in moles from mass m (molar mass M) or number of particles N" },
    { latex: String.raw`N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}`, description: "Avogadro constant" },
    { latex: String.raw`n = \frac{V}{22.4\ \text{L mol}^{-1}}`, description: "Gas at STP (273 K, 1 atm); use 22.7 L/mol at 273 K and 1 bar" },
  ],
  lesson: {
    title: "Atomic and Molecular Masses; the Mole Concept",
    overview: md`Atoms are far too small to count one by one: a single drop of water contains more than $10^{21}$ molecules. Chemists solve this the way a shopkeeper sells rice by the kilogram rather than by the grain. In this lesson you will learn how atomic masses are measured relative to carbon-12, why the atomic mass of chlorine is 35.5, what a mole is and why it is so convenient, and how to move confidently between grams, moles, numbers of particles and volumes of gas. Almost every calculation in physical chemistry starts here.`,
    sections: [
      {
        kind: "concept",
        id: "atomic-mass-unit",
        title: "Atomic mass and the atomic mass unit",
        markdown: md`A hydrogen atom has a mass of about $1.67 \times 10^{-24}\ \text{g}$. Numbers like this are awkward, so atomic masses are expressed **relative to a standard**.

**The standard.** Since 1961 the standard has been one atom of carbon-12. By definition,

$$1\ \text{u} = \frac{1}{12} \times \text{mass of one } \ce{^{12}C} \text{ atom} = 1.6605 \times 10^{-24}\ \text{g}.$$

The symbol **u** is the unified atomic mass unit (older books write amu). So a $\ce{^{12}C}$ atom has a mass of exactly $12\ \text{u}$, and

- the **atomic mass** of an atom is its mass in u;
- the **relative atomic mass** is the same number without units: how many times heavier the atom is than $\tfrac{1}{12}$ of a $\ce{^{12}C}$ atom.

For example, an atom of $\ce{^{16}O}$ is $1.3329$ times as heavy as a $\ce{^{12}C}$ atom, so its atomic mass is $1.3329 \times 12 = 15.995\ \text{u}$.

**Average atomic mass.** Most elements are mixtures of isotopes. The atomic mass quoted in the periodic table is the **weighted average** over the naturally occurring isotopes:

$$\bar{A} = \sum_i x_i A_i,$$

where $x_i$ is the fractional abundance (percentage divided by 100) of isotope $i$ and $A_i$ its atomic mass. Because it is an average, it need not equal the mass of any actual atom.`,
      },
      {
        kind: "example",
        id: "example-chlorine",
        title: "Worked example: why chlorine is 35.5",
        problem: md`Natural chlorine contains 75.77% $\ce{^{35}Cl}$ (atomic mass $34.969\ \text{u}$) and 24.23% $\ce{^{37}Cl}$ (atomic mass $36.966\ \text{u}$). Calculate the average atomic mass of chlorine.`,
        solution: md`Convert the percentages to fractions and take the weighted average:

$$\bar{A} = (0.7577)(34.969) + (0.2423)(36.966)$$

$$\bar{A} = 26.496 + 8.957 = 35.453\ \text{u}.$$

**Answer:** $35.45\ \text{u}$, which is why chlorine is taken as $35.5$ in calculations.

**Sanity check:** the answer must lie between the two isotopic masses and closer to the more abundant one ($\ce{^{35}Cl}$). It does: $34.97 < 35.45 < 36.97$, and it is nearer $35$. No real chlorine atom weighs $35.45\ \text{u}$.`,
      },
      {
        kind: "concept",
        id: "molecular-and-formula-mass",
        title: "Molecular mass and formula mass",
        markdown: md`The **molecular mass** of a molecule is the sum of the atomic masses of all the atoms in it.

$$M(\ce{H2O}) = 2(1.008) + 16.00 = 18.016\ \text{u} \approx 18\ \text{u}$$

$$M(\ce{C6H12O6}) = 6(12.01) + 12(1.008) + 6(16.00) = 180.16\ \text{u}$$

For **ionic** compounds, which have no discrete molecules, the same sum over the formula unit is called the **formula mass**:

$$\text{formula mass of } \ce{NaCl} = 23.0 + 35.5 = 58.5\ \text{u}.$$

For hydrates, include the water of crystallisation: $\ce{CuSO4.5H2O}$ has formula mass $63.5 + 32 + 64 + 5(18) = 249.5\ \text{u}$.

In JEE problems, use the atomic masses given in the question (often rounded: H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35.5, Ca 40).`,
      },
      {
        kind: "concept",
        id: "the-mole",
        title: "The mole and molar mass",
        markdown: md`**Definition (SI, 2019).** One **mole** contains exactly $6.02214076 \times 10^{23}$ elementary entities. This number is the **Avogadro constant**:

$$N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}.$$

The entities must be specified: atoms, molecules, ions, electrons or formula units. "One mole of oxygen" is ambiguous; "one mole of $\ce{O2}$ molecules" ($2$ mol of O atoms) is not.

**Why this number?** It was chosen so that one mole of $\ce{^{12}C}$ atoms has a mass of almost exactly $12\ \text{g}$. Since $1\ \text{u} = 1.6605 \times 10^{-24}\ \text{g}$,

$$N_A \times 1\ \text{u} = (6.022 \times 10^{23})(1.6605 \times 10^{-24}\ \text{g}) = 1.000\ \text{g}.$$

So a substance whose particles have a mass of $M\ \text{u}$ has a **molar mass** of $M\ \text{g mol}^{-1}$: the mass of one mole is the atomic, molecular or formula mass expressed in grams.

| Substance | Mass of one particle | Molar mass |
|---|---|---|
| $\ce{C}$ | $12\ \text{u}$ | $12\ \text{g mol}^{-1}$ |
| $\ce{H2O}$ | $18\ \text{u}$ | $18\ \text{g mol}^{-1}$ |
| $\ce{NaCl}$ | $58.5\ \text{u}$ | $58.5\ \text{g mol}^{-1}$ |

**The mass of one atom or molecule** follows by dividing the molar mass by $N_A$. One $\ce{^{12}C}$ atom: $\dfrac{12\ \text{g}}{6.022 \times 10^{23}} = 1.993 \times 10^{-23}\ \text{g}$.

**Gases.** One mole of any ideal gas occupies $22.4\ \text{L}$ at $273\ \text{K}$ and $1\ \text{atm}$ (the STP convention used in most JEE problems). NCERT now uses $273.15\ \text{K}$ and $1\ \text{bar}$, where the molar volume is $22.7\ \text{L}$. Always use the value the question states, and never use it for liquids or solids.`,
      },
      {
        kind: "concept",
        id: "mole-conversions",
        title: "The mole roadmap",
        markdown: md`Every conversion goes **through moles**:

$$
\text{mass } m \;\xrightarrow{\ \div M\ }\; \text{moles } n \;\xrightarrow{\ \times N_A\ }\; \text{number of particles } N
$$

$$
\text{gas volume at STP } V \;\xrightarrow{\ \div 22.4\ \text{L mol}^{-1}\ }\; \text{moles } n
$$

So $n = \dfrac{m}{M} = \dfrac{N}{N_A} = \dfrac{V_{\text{STP}}}{22.4\ \text{L}}$.

**Counting smaller particles.** Once you have moles of the substance, multiply by the number of the smaller particle **per formula**:

- atoms of each element: subscripts in the formula;
- total atoms: sum of the subscripts ($\ce{CH4}$: 5);
- electrons: sum of atomic numbers, adjusted for charge ($\ce{NH4+}$: $7 + 4 - 1 = 10$);
- neutrons: (mass number $-$ atomic number) for each atom.

**Comparing samples.** When asked which sample has the most atoms or molecules, convert each to moles first. Mass alone tells you nothing: $2\ \text{g}$ of $\ce{H2}$ (1 mol) contains as many molecules as $32\ \text{g}$ of $\ce{O2}$ (1 mol).`,
      },
      {
        kind: "example",
        id: "example-counting",
        title: "Worked example: counting particles in carbon dioxide",
        problem: md`For $8.8\ \text{g}$ of $\ce{CO2}$ (C = 12, O = 16; $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$), find (a) the amount in moles, (b) the number of molecules, (c) the number of oxygen atoms and (d) the volume at STP (taking $22.4\ \text{L mol}^{-1}$).`,
        solution: md`Molar mass: $M(\ce{CO2}) = 12 + 2(16) = 44\ \text{g mol}^{-1}$.

**(a)** $n = \dfrac{m}{M} = \dfrac{8.8}{44} = 0.20\ \text{mol}$.

**(b)** $N = nN_A = 0.20 \times 6.022 \times 10^{23} = 1.204 \times 10^{23}$ molecules.

**(c)** Each molecule has 2 O atoms, so there are $2 \times 0.20 = 0.40\ \text{mol}$ of O atoms:

$$0.40 \times 6.022 \times 10^{23} = 2.409 \times 10^{23}\ \text{O atoms}.$$

**(d)** $V = 0.20 \times 22.4 = 4.48\ \text{L}$ at STP.

The key step in every part is (a): convert to moles first, then go wherever the question asks.`,
      },
      {
        kind: "check",
        id: "check-most-atoms",
        title: "Quick check",
        prompt: md`Each sample below contains exactly 1 mol of molecules. Which contains the largest number of atoms?`,
        options: [
          { id: "A", text: md`$18\ \text{g}$ of $\ce{H2O}$` },
          { id: "B", text: md`$2\ \text{g}$ of $\ce{H2}$` },
          { id: "C", text: md`$16\ \text{g}$ of $\ce{CH4}$` },
          { id: "D", text: md`$4\ \text{g}$ of $\ce{He}$` },
        ],
        correctOptionId: "C",
        explanation: md`With 1 mol of molecules in each, the number of atoms depends only on the atoms per molecule: $\ce{H2O}$ 3, $\ce{H2}$ 2, $\ce{CH4}$ 5, $\ce{He}$ 1. Methane has the most: $5 \times 6.022 \times 10^{23} = 3.011 \times 10^{24}$ atoms.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $1\ \text{u} = \tfrac{1}{12}$ of the mass of a $\ce{^{12}C}$ atom $= 1.6605 \times 10^{-24}\ \text{g}$.
- Average atomic mass $\bar{A} = \sum x_i A_i$ (weighted by abundance); it lies between the isotopic masses.
- Molecular mass (molecules) and formula mass (ionic solids) are sums of atomic masses; include water of crystallisation.
- **Mole:** $N_A = 6.022 \times 10^{23}$ specified entities. Molar mass in $\text{g mol}^{-1}$ equals the particle mass in u.
- $n = \dfrac{m}{M} = \dfrac{N}{N_A} = \dfrac{V_{\text{STP}}}{22.4\ \text{L}}$ (gases at 273 K, 1 atm; 22.7 L at 1 bar).
- Mass of one particle $= M / N_A$.
- To count atoms, ions, electrons or neutrons: moles of substance $\times$ number per formula $\times N_A$.
- Always say which entity you are counting: molecules, atoms or ions.`,
      },
    ],
  },
  notes: md`## Atomic and molecular masses; mole concept

### Atomic mass
- $1\ \text{u} = \tfrac{1}{12}$ of the mass of one $\ce{^{12}C}$ atom $= 1.6605 \times 10^{-24}\ \text{g}$.
- Atomic mass of an atom: its mass in u. Relative atomic mass: the same number, dimensionless.
- **Average atomic mass:** $\bar{A} = \sum x_i A_i$, with $x_i$ the fractional abundance. For two isotopes with abundance $x$ and $1 - x$: $\bar{A} = xA_1 + (1 - x)A_2$, so $x = \dfrac{A_2 - \bar{A}}{A_2 - A_1}$.

### Molecular and formula mass
Sum of the atomic masses of the atoms in the molecule (or formula unit for ionic solids). Include water of crystallisation in hydrates.

### The mole
- 1 mol $= 6.02214076 \times 10^{23}$ entities exactly; $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$.
- Molar mass $M$ (g/mol) is numerically equal to the atomic, molecular or formula mass in u.
- Mass of one particle $= M/N_A$; e.g. one $\ce{^{12}C}$ atom $= 1.993 \times 10^{-23}\ \text{g}$.

### Conversions
$$n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{STP}}}{22.4\ \text{L mol}^{-1}}$$

- STP here means $273\ \text{K}$ and $1\ \text{atm}$ (22.4 L/mol). At $273.15\ \text{K}$ and $1\ \text{bar}$, use 22.7 L/mol. Use whatever the question states.
- Molar volume applies to gases only.

### Counting particles
Number of X $=$ (moles of substance) $\times$ (X per formula) $\times N_A$.
- Atoms in $\ce{C6H12O6}$: 24 per molecule.
- Electrons in an ion: sum of $Z$ minus the charge ($\ce{N^3-}$: $7 + 3 = 10$).
- Neutrons in $\ce{D2O}$ ($\ce{^{2}H}$, $\ce{^{16}O}$): $2(1) + 8 = 10$.

### Gas density
Molar mass from density at STP: $M = \rho \times 22.4\ \text{L mol}^{-1}$.

### Common mistakes
- Counting molecules when atoms are asked (or the reverse).
- Forgetting that $\ce{O2}$, $\ce{N2}$, $\ce{Cl2}$ are diatomic when converting mass to atoms.
- Applying 22.4 L/mol to water or any non-gas, or at conditions other than STP.
- Writing molar mass without units or with u instead of g/mol.`,
  practice: [
    {
      key: "some-basic-concepts-of-chemistry-mole-p1",
      subtopic: "mole-conversions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`How many water molecules are present in $9.0\ \text{g}$ of water? (H = 1, O = 16; $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$6.022 \times 10^{23}$` },
        { id: "B", text: md`$3.011 \times 10^{23}$` },
        { id: "C", text: md`$9.033 \times 10^{23}$` },
        { id: "D", text: md`$1.506 \times 10^{23}$` },
      ],
      correct: "B",
      hints: [
        "Convert the mass to moles first.",
        md`$M(\ce{H2O}) = 18\ \text{g mol}^{-1}$, so $9.0\ \text{g}$ is $0.50\ \text{mol}$.`,
      ],
      solution: md`$$n = \frac{9.0}{18} = 0.50\ \text{mol}$$

$$N = 0.50 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}\ \text{molecules}.$$

**Answer: (B).**`,
      commonMistakes: [
        md`Choosing $9.033 \times 10^{23}$: that is the number of **atoms** ($3$ per molecule).`,
        md`Choosing $6.022 \times 10^{23}$: that assumes $9\ \text{g}$ is one mole.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-mole-p2",
      subtopic: "atomic-mass",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "%",
      stem: md`Copper has two natural isotopes, $\ce{^{63}Cu}$ (atomic mass $62.93\ \text{u}$) and $\ce{^{65}Cu}$ (atomic mass $64.93\ \text{u}$). The average atomic mass of copper is $63.55\ \text{u}$. Find the percentage abundance of $\ce{^{63}Cu}$, to the nearest integer.`,
      answer: 69,
      hints: [
        md`Let the fractional abundance of $\ce{^{63}Cu}$ be $x$; then that of $\ce{^{65}Cu}$ is $1 - x$.`,
        md`Solve $62.93x + 64.93(1 - x) = 63.55$.`,
      ],
      solution: md`Let the fraction of $\ce{^{63}Cu}$ be $x$:

$$62.93x + 64.93(1 - x) = 63.55$$

$$64.93 - 2.00x = 63.55 \quad\Rightarrow\quad x = \frac{1.38}{2.00} = 0.69.$$

The abundance of $\ce{^{63}Cu}$ is **69%** (and of $\ce{^{65}Cu}$, 31%). Check: the average, 63.55, is closer to 62.93, so the lighter isotope should be the more abundant one.`,
      commonMistakes: [
        md`Reporting 31%, the abundance of $\ce{^{65}Cu}$, by attaching $x$ to the wrong isotope.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-mole-p3",
      subtopic: "mole-conversions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following samples contains the largest number of **atoms**? (H = 1, C = 12, O = 16)`,
      options: [
        { id: "A", text: md`$4.0\ \text{g}$ of $\ce{H2}$` },
        { id: "B", text: md`$90\ \text{g}$ of glucose, $\ce{C6H12O6}$` },
        { id: "C", text: md`$32\ \text{g}$ of $\ce{O2}$` },
        { id: "D", text: md`$46\ \text{g}$ of ethanol, $\ce{C2H5OH}$` },
      ],
      correct: "B",
      hints: [
        "Find the moles of molecules in each sample, then multiply by the atoms per molecule.",
        md`Glucose has 24 atoms per molecule; ethanol has 9.`,
      ],
      solution: md`| Sample | Moles of molecules | Atoms per molecule | Moles of atoms |
|---|---|---|---|
| $4.0\ \text{g}\ \ce{H2}$ | $4.0/2 = 2.0$ | 2 | 4.0 |
| $90\ \text{g}\ \ce{C6H12O6}$ | $90/180 = 0.50$ | 24 | 12 |
| $32\ \text{g}\ \ce{O2}$ | $32/32 = 1.0$ | 2 | 2.0 |
| $46\ \text{g}\ \ce{C2H5OH}$ | $46/46 = 1.0$ | 9 | 9.0 |

Glucose has the most atoms, $12 \times 6.022 \times 10^{23} = 7.23 \times 10^{24}$, even though it has the fewest molecules.

**Answer: (B).**`,
      commonMistakes: [
        md`Choosing (A) because it has the most **molecules** (2.0 mol); the question asks for atoms.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-mole-p4",
      subtopic: "mole-conversions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Heavy water, $\ce{D2O}$, is made of deuterium ($\ce{^{2}_{1}H}$) and oxygen-16 ($\ce{^{16}_{8}O}$); its molar mass is $20\ \text{g mol}^{-1}$. How many neutrons are present in $2.0\ \text{g}$ of heavy water? ($N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$4.82 \times 10^{23}$` },
        { id: "B", text: md`$6.02 \times 10^{22}$` },
        { id: "C", text: md`$6.02 \times 10^{23}$` },
        { id: "D", text: md`$1.20 \times 10^{24}$` },
      ],
      correct: "C",
      hints: [
        "Neutrons in an atom = mass number minus atomic number.",
        md`Each deuterium atom has 1 neutron and each $\ce{^{16}O}$ atom has 8. How many per $\ce{D2O}$ molecule?`,
      ],
      solution: md`**Moles of $\ce{D2O}$:** $n = \dfrac{2.0}{20} = 0.10\ \text{mol}$.

**Neutrons per molecule:**
- each $\ce{^{2}_{1}H}$: $2 - 1 = 1$ neutron, and there are two: $2$;
- $\ce{^{16}_{8}O}$: $16 - 8 = 8$ neutrons.

Total $= 2 + 8 = 10$ neutrons per molecule.

**Neutrons in the sample:**

$$0.10 \times 10 \times 6.022 \times 10^{23} = 6.02 \times 10^{23}.$$

**Answer: (C).**`,
      commonMistakes: [
        md`Forgetting the neutrons in deuterium (counting only oxygen's 8): $4.82 \times 10^{23}$.`,
        md`Counting all nucleons (20 per molecule): $1.20 \times 10^{24}$.`,
        md`Stopping at the number of molecules: $6.02 \times 10^{22}$.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-mole-p5",
      subtopic: "mole-and-molar-mass",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      unit: "g/mol",
      stem: md`A gaseous hydrocarbon has a density of $1.25\ \text{g L}^{-1}$ at STP, where one mole of gas occupies $22.4\ \text{L}$. Find its molar mass in $\text{g mol}^{-1}$, to the nearest integer.`,
      answer: 28,
      hints: [
        "Density is the mass of one litre. What is the mass of 22.4 L?",
        md`$M = \rho \times V_m$.`,
      ],
      solution: md`One mole occupies $22.4\ \text{L}$ at STP, so the mass of one mole is

$$M = \rho \times V_m = 1.25\ \text{g L}^{-1} \times 22.4\ \text{L mol}^{-1} = 28.0\ \text{g mol}^{-1}.$$

(This is ethene, $\ce{C2H4}$: $2(12) + 4(1) = 28$.)`,
      commonMistakes: [
        md`Dividing instead of multiplying: $1.25 / 22.4 = 0.056$.`,
      ],
    },
  ],
};
