import { md, type TopicContent } from "../../../types";

export const matterAtomsAndDaltonsTheory: TopicContent = {
  slug: "matter-atoms-and-daltons-theory",
  name: "Matter, atoms, molecules and Dalton's theory",
  difficulty: 1,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Matter and its nature, Dalton's atomic theory, Concept of atom, molecule, element and compound",
    jee_advanced: "Concept of atoms and molecules; Dalton's atomic theory",
  },
  prerequisites: [],
  subtopics: [
    { slug: "classification-of-matter", name: "States and classification of matter" },
    { slug: "daltons-theory", name: "Dalton's atomic theory and its limits" },
    { slug: "atoms-and-molecules", name: "Atoms, molecules and atomicity" },
  ],
  objectives: [
    "Classify a sample of matter as an element, a compound, a homogeneous mixture or a heterogeneous mixture, giving the reason.",
    "State the postulates of Dalton's atomic theory and explain which laws of chemical combination each one accounts for.",
    "Identify the observations (isotopes, isobars, subatomic particles, gaseous volumes) that Dalton's theory cannot explain.",
    "Distinguish an atom, a molecule and a formula unit, and deduce the atomicity of a gaseous element from combining volumes.",
  ],
  misconceptions: [
    "Thinking that a homogeneous sample must be a pure substance: air, brass and sugar solution are uniform throughout but are mixtures of variable composition.",
    "Believing that a compound keeps the properties of its elements: sodium is a reactive metal and chlorine a poisonous gas, but sodium chloride is table salt.",
    "Saying that sodium chloride is made of NaCl molecules: it is a giant lattice of ions, and NaCl is only its formula unit.",
    "Assuming that every gaseous element exists as single atoms: hydrogen, oxygen, nitrogen and chlorine are diatomic, ozone is triatomic and phosphorus vapour is tetratomic.",
  ],
  keyFormulas: [],
  lesson: {
    title: "Matter, Atoms, Molecules and Dalton's Theory",
    overview: md`Chemistry is the study of matter and the changes it undergoes. Before we can count atoms or balance equations, we need a clear vocabulary: what makes a substance pure, how an element differs from a compound, and what we mean by an atom and a molecule. In this lesson you will classify matter, learn the five postulates of Dalton's atomic theory (1808) and see why they were so successful, find out where modern discoveries proved them wrong, and use Avogadro's idea of molecules to work out how many atoms there are in a molecule of a gaseous element.`,
    sections: [
      {
        kind: "concept",
        id: "matter-and-its-states",
        title: "Matter and its three states",
        markdown: md`**Matter** is anything that has mass and occupies space. The book in your hand, the water in a matka and the air around you are all matter. Light and heat are not: they are forms of energy.

Matter exists in three common physical states, which differ in how closely the particles are packed and how freely they move.

| State | Arrangement of particles | Shape | Volume |
|---|---|---|---|
| Solid | Closely packed in fixed positions; particles only vibrate | Definite | Definite |
| Liquid | Close together but able to move past one another | Takes the shape of the container | Definite |
| Gas | Far apart, moving rapidly and randomly | Fills the container | Fills the container |

The three states interconvert when temperature or pressure changes. Heating ice at $0^\circ\text{C}$ melts it to water, and heating water at $100^\circ\text{C}$ (at $1\ \text{atm}$) turns it into steam. These are **physical changes**: the substance is still water, $\ce{H2O}$, in every state.

A **chemical change** produces a new substance with a new composition and new properties, such as the rusting of iron or the burning of a matchstick. The whole of this chapter is about measuring such changes quantitatively, and that starts with knowing exactly what is present.`,
      },
      {
        kind: "concept",
        id: "classifying-matter",
        title: "Pure substances and mixtures",
        markdown: md`At the macroscopic level, matter is sorted by **composition**.

**Mixtures** contain two or more substances in **any proportion**, and each component keeps its own properties.

- A **homogeneous mixture** has a uniform composition throughout: sugar dissolved in water, air, brass (copper and zinc), and 22-carat gold.
- A **heterogeneous mixture** is not uniform; you can see (sometimes with a microscope) regions of different composition: sand in water, a mixture of salt and iron filings, or a plate of chana with onions.

Mixtures can be separated by **physical methods** such as filtration, evaporation, distillation, crystallisation, chromatography or using a magnet.

**Pure substances** have a **fixed composition** and fixed properties (sharp melting and boiling points).

- An **element** contains only one kind of atom and cannot be broken into simpler substances by chemical means: copper, oxygen, carbon (as graphite or diamond).
- A **compound** is formed when atoms of two or more elements combine chemically in a **fixed ratio**: water ($\ce{H2O}$), carbon dioxide ($\ce{CO2}$), sodium chloride ($\ce{NaCl}$).

A compound can be broken into its elements **only by chemical methods** (electrolysis of water gives hydrogen and oxygen), and its properties are entirely different from those of its elements. Hydrogen burns and oxygen supports burning, yet water puts out fires.

$$
\text{Matter}
\begin{cases}
\text{Mixtures} \begin{cases} \text{homogeneous} \\ \text{heterogeneous} \end{cases} \\[6pt]
\text{Pure substances} \begin{cases} \text{elements} \\ \text{compounds} \end{cases}
\end{cases}
$$

**Test for a mixture versus a compound:** ask whether the composition can vary. Salt water can be 2% or 10% salt; pure water is always 11.2% hydrogen by mass. Being uniform (homogeneous) is not enough to make something pure.`,
      },
      {
        kind: "concept",
        id: "daltons-theory",
        title: "Dalton's atomic theory",
        markdown: md`In 1808 John Dalton proposed that matter is made of tiny particles. His postulates were:

1. Matter consists of indivisible particles called **atoms**.
2. All atoms of a given element have **identical properties, including identical mass**. Atoms of different elements differ in mass.
3. **Compounds** are formed when atoms of different elements combine in a **fixed ratio of small whole numbers**.
4. **Chemical reactions** involve only the **reorganisation of atoms**. Atoms are neither created nor destroyed in a chemical reaction.
5. (Implied) Atoms of the same element can combine in more than one whole-number ratio to give different compounds.

**What the theory explained.** Its strength is that it gave a physical reason for the laws of chemical combination you will meet in the next topic.

| Law | Explained by |
|---|---|
| Conservation of mass | Postulate 4: atoms are only rearranged, so the total mass is unchanged |
| Definite proportions | Postulates 2 and 3: a fixed atom ratio of atoms with fixed masses fixes the mass ratio |
| Multiple proportions | Postulates 3 and 5: different whole-number atom ratios give simple ratios of masses |

**What it could not explain.** Later discoveries showed that several postulates are not strictly true.

- **Atoms are divisible.** They contain electrons, protons and neutrons (next chapter).
- **Isotopes:** atoms of the same element can have different masses, for example $\ce{^{35}Cl}$ and $\ce{^{37}Cl}$. This contradicts postulate 2.
- **Isobars:** atoms of different elements can have the same mass number, for example $\ce{^{40}Ar}$ and $\ce{^{40}Ca}$.
- **Gay-Lussac's law of gaseous volumes** (1808): Dalton could not explain why 1 volume of hydrogen and 1 volume of chlorine give **2** volumes of hydrogen chloride, because he took gaseous elements to be single atoms.
- **Allotropes** (diamond and graphite are both pure carbon with very different properties) and the large, non-simple ratios in molecules such as sucrose, $\ce{C12H22O11}$.
- It gave no reason **why** atoms combine at all.

Postulate 4 survives in modern chemistry: in a chemical (not nuclear) reaction, every atom present at the start is present at the end. This idea, the conservation of atoms, is the basis of every stoichiometry calculation in this chapter.`,
      },
      {
        kind: "concept",
        id: "atoms-molecules-atomicity",
        title: "Atoms, molecules and atomicity",
        markdown: md`An **atom** is the smallest particle of an element that can take part in a chemical reaction. It may or may not be able to exist on its own.

A **molecule** is the smallest particle of a substance (element or compound) that can exist independently and still has all the properties of that substance. A molecule is a group of two or more atoms held together by chemical bonds.

The number of atoms in one molecule of an element is its **atomicity**.

| Atomicity | Examples |
|---|---|
| Monoatomic (1) | noble gases: $\ce{He}$, $\ce{Ne}$, $\ce{Ar}$ |
| Diatomic (2) | $\ce{H2}$, $\ce{N2}$, $\ce{O2}$, $\ce{Cl2}$ |
| Triatomic (3) | ozone, $\ce{O3}$ |
| Tetratomic (4) | white phosphorus, $\ce{P4}$ |
| Polyatomic | rhombic sulphur, $\ce{S8}$ |

Molecules of compounds contain different kinds of atoms: $\ce{H2O}$, $\ce{NH3}$, $\ce{C6H12O6}$.

**Formula units.** Ionic solids such as $\ce{NaCl}$ do not contain separate molecules. A crystal of salt is a continuous three-dimensional array of $\ce{Na+}$ and $\ce{Cl-}$ ions in a $1 : 1$ ratio. The formula $\ce{NaCl}$ describes the simplest ratio of ions, called a **formula unit**, and its mass is the **formula mass**.

**Avogadro's rescue of Dalton.** In 1811 Amedeo Avogadro proposed that **equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules**, and that the particles of gaseous elements are molecules made of more than one atom. Then

$$
\underbrace{1\ \text{vol}}_{n\ \ce{H2}} + \underbrace{1\ \text{vol}}_{n\ \ce{Cl2}} \longrightarrow \underbrace{2\ \text{vol}}_{2n\ \ce{HCl}}
$$

is easy to understand: each $\ce{H2}$ molecule and each $\ce{Cl2}$ molecule splits into atoms, and the atoms recombine as two $\ce{HCl}$ molecules. Combining volumes therefore let us **count atoms in a molecule**, as the next example shows.`,
      },
      {
        kind: "example",
        id: "example-atomicity-oxygen",
        title: "Worked example: how many atoms in an oxygen molecule?",
        problem: md`At the same temperature and pressure, 2 volumes of hydrogen gas react exactly with 1 volume of oxygen gas to give 2 volumes of steam. Hydrogen is known to be diatomic ($\ce{H2}$). Using Avogadro's hypothesis, show that a molecule of oxygen must contain an even number of atoms, and that if oxygen is diatomic, the formula of water is $\ce{H2O}$.`,
        solution: md`**Step 1: volumes become numbers of molecules.** By Avogadro's hypothesis, equal volumes contain equal numbers of molecules. If 1 volume holds $n$ molecules, then

$$2n\ \ce{H2} + n\ \text{oxygen molecules} \longrightarrow 2n\ \text{water molecules}.$$

Dividing by $n$: 2 molecules of $\ce{H2}$ and 1 molecule of oxygen give 2 molecules of water.

**Step 2: oxygen must split.** The single oxygen molecule ends up shared between 2 water molecules. Each water molecule must contain at least one oxygen atom, so the oxygen molecule must contain at least 2 atoms. If it contained 3 atoms, the two water molecules would have to share 3 atoms, which is impossible with identical molecules. So the number of atoms is even (2, 4, …).

**Step 3: the formula of water.** Taking oxygen as $\ce{O2}$: the 2 water molecules contain $2 \times 2 = 4$ hydrogen atoms and 2 oxygen atoms between them. Each water molecule therefore has 2 H and 1 O:

$$\ce{2H2 + O2 -> 2H2O}.$$

**Answer:** an oxygen molecule contains an even number of atoms (in fact 2), and water is $\ce{H2O}$. Dalton, who assumed single atoms of oxygen, wrote water as HO and could not explain why 2 volumes of steam, not 1, are produced.`,
      },
      {
        kind: "check",
        id: "check-pure-or-mixture",
        title: "Quick check",
        prompt: md`A colourless liquid boils sharply at a fixed temperature, and electrolysis splits it into two gases whose mass ratio is the same for every sample tested. The liquid is best described as:`,
        options: [
          { id: "A", text: "an element" },
          { id: "B", text: "a compound" },
          { id: "C", text: "a homogeneous mixture" },
          { id: "D", text: "a heterogeneous mixture" },
        ],
        correctOptionId: "B",
        explanation: md`A sharp, fixed boiling point and a fixed composition mean a **pure substance**, which rules out both kinds of mixture. Because it can be broken into two simpler substances by a chemical method (electrolysis), it is not an element. It is a **compound** (water behaves exactly like this).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Matter** has mass and occupies space; it exists as solid, liquid or gas.
- **Mixtures** have variable composition and are separated physically; they may be **homogeneous** (air, brass, sugar solution) or **heterogeneous** (sand in water).
- **Pure substances** have fixed composition: **elements** (one kind of atom) and **compounds** (elements chemically combined in a fixed ratio, separable only by chemical means).
- **Dalton's theory:** indivisible atoms; identical atoms for an element; compounds in small whole-number ratios; reactions only rearrange atoms. It explains conservation of mass, definite and multiple proportions.
- **Limitations:** subatomic particles, isotopes, isobars, Gay-Lussac's volumes, allotropes.
- **Atom:** smallest particle that takes part in a reaction. **Molecule:** smallest particle that exists independently. **Atomicity:** atoms per molecule of an element ($\ce{He}$ 1, $\ce{O2}$ 2, $\ce{O3}$ 3, $\ce{P4}$ 4, $\ce{S8}$ 8).
- Ionic solids such as $\ce{NaCl}$ are described by **formula units**, not molecules.
- **Avogadro:** equal volumes of gases (same T and P) contain equal numbers of molecules, so combining volumes reveal how many atoms a molecule contains.`,
      },
    ],
  },
  notes: md`## Matter, atoms, molecules and Dalton's theory

### Classification of matter
- **Matter:** anything with mass that occupies space. States: solid (definite shape and volume), liquid (definite volume only), gas (neither).
- **Mixture:** components in any proportion, each keeping its properties; separated by physical methods.
  - Homogeneous: uniform throughout (air, brass, sugar solution).
  - Heterogeneous: non-uniform (sand and water, salt and iron filings).
- **Pure substance:** fixed composition, sharp melting and boiling points.
  - **Element:** one kind of atom; cannot be broken down chemically.
  - **Compound:** two or more elements chemically combined in a fixed mass ratio; broken down only chemically; properties differ from those of its elements.

### Dalton's atomic theory (1808)
1. Matter is made of indivisible atoms.
2. Atoms of an element are identical in mass and properties.
3. Compounds form from atoms combined in small whole-number ratios.
4. Reactions rearrange atoms; atoms are not created or destroyed.

Explains: conservation of mass, definite proportions, multiple proportions.

Fails for: subatomic particles, **isotopes** (same element, different mass: $\ce{^{35}Cl}$, $\ce{^{37}Cl}$), **isobars** (different elements, same mass number: $\ce{^{40}Ar}$, $\ce{^{40}Ca}$), Gay-Lussac's law of gaseous volumes, allotropy, and the reason atoms combine.

### Atoms, molecules, formula units
- **Atom:** smallest particle of an element that takes part in a reaction.
- **Molecule:** smallest particle of a substance that exists independently.
- **Atomicity:** $\ce{He}$ 1, $\ce{H2}$, $\ce{N2}$, $\ce{O2}$, $\ce{Cl2}$ 2, $\ce{O3}$ 3, $\ce{P4}$ 4, $\ce{S8}$ 8.
- **Formula unit:** simplest ion ratio of an ionic solid ($\ce{NaCl}$, $\ce{CaCl2}$); these have no discrete molecules.

### Avogadro's hypothesis (1811)
Equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. So the volume ratio in a gas reaction equals the **molecule ratio**, which lets you deduce atomicities and formulae.

### Common mistakes
- Calling a uniform sample pure; check whether its composition can vary.
- Writing that NaCl consists of molecules.
- Taking gaseous elements as monoatomic when using combining volumes.
- Thinking isotopes contradict conservation of mass; they contradict only "identical masses".`,
  practice: [
    {
      key: "some-basic-concepts-of-chemistry-matter-p1",
      subtopic: "classification-of-matter",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following is a pure substance that can be broken down into simpler substances by chemical means?`,
      options: [
        { id: "A", text: "Brass" },
        { id: "B", text: "Diamond" },
        { id: "C", text: md`Dry ice (solid $\ce{CO2}$)` },
        { id: "D", text: "Filtered air" },
      ],
      correct: "C",
      hints: [
        "First decide which options are pure substances and which are mixtures.",
        "Of the pure substances, which one contains more than one element?",
      ],
      solution: md`- **Brass** is an alloy of copper and zinc in variable proportions: a homogeneous mixture.
- **Diamond** is pure carbon: an element, so it cannot be broken down chemically.
- **Dry ice** is solid carbon dioxide, $\ce{CO2}$: a **compound** of carbon and oxygen with a fixed composition. It can be decomposed into carbon and oxygen only by chemical means.
- **Air**, even when filtered, is a homogeneous mixture of nitrogen, oxygen, argon, carbon dioxide and water vapour.

**Answer: (C).**`,
      commonMistakes: [
        "Choosing brass or air because they look uniform: being homogeneous does not make a sample pure.",
        "Choosing diamond because it is pure: an element is pure but cannot be broken down chemically.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-matter-p2",
      subtopic: "atoms-and-molecules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      stem: md`Blue vitriol is copper sulphate pentahydrate, $\ce{CuSO4.5H2O}$. How many atoms in total are present in one formula unit of it? Enter a whole number.`,
      answer: 21,
      hints: [
        md`Count the atoms in $\ce{CuSO4}$ and in one $\ce{H2O}$ separately.`,
        md`The 5 in front of $\ce{H2O}$ multiplies every atom in the water molecule.`,
      ],
      solution: md`- $\ce{CuSO4}$: 1 Cu + 1 S + 4 O $= 6$ atoms.
- $\ce{5H2O}$: $5 \times (2\ \text{H} + 1\ \text{O}) = 5 \times 3 = 15$ atoms.

Total $= 6 + 15 = 21$ atoms per formula unit.`,
      commonMistakes: [
        md`Applying the 5 only to the oxygen of water, or only to hydrogen, and getting 11 or 16.`,
        md`Counting only $\ce{CuSO4}$ (6) and ignoring the water of crystallisation.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-matter-p3",
      subtopic: "daltons-theory",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which of the following observations directly contradicts a postulate of Dalton's atomic theory?`,
      options: [
        { id: "A", text: "The total mass of the substances in a sealed flask does not change when a reaction occurs inside it." },
        { id: "B", text: "Water from any source contains hydrogen and oxygen in the mass ratio 1 : 8." },
        { id: "C", text: "Naturally occurring chlorine contains atoms of mass about 35 u and atoms of mass about 37 u." },
        { id: "D", text: "Carbon forms two oxides in which the masses of oxygen combined with 12 g of carbon are 16 g and 32 g." },
      ],
      correct: "C",
      hints: [
        "Three of these are laws of chemical combination that Dalton's theory was built to explain.",
        "Which postulate makes a claim about the masses of all atoms of one element?",
      ],
      solution: md`- **(A)** is the law of conservation of mass, explained by the postulate that atoms are only rearranged in a reaction.
- **(B)** is the law of definite proportions, explained by atoms of fixed mass combining in a fixed ratio.
- **(D)** is the law of multiple proportions ($16 : 32 = 1 : 2$), explained by whole-number atom ratios.
- **(C)** describes **isotopes**, $\ce{^{35}Cl}$ and $\ce{^{37}Cl}$. Dalton postulated that all atoms of an element have **identical mass**, so isotopes contradict his theory.

**Answer: (C).**`,
      commonMistakes: [
        "Thinking that isotopes violate conservation of mass: they only violate Dalton's claim that all atoms of an element have the same mass.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-matter-p4",
      subtopic: "atoms-and-molecules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which statement about sodium chloride is correct?`,
      options: [
        { id: "A", text: md`A crystal of sodium chloride is made of discrete $\ce{NaCl}$ molecules packed together.` },
        { id: "B", text: md`$\ce{NaCl}$ is a formula unit: the simplest $1 : 1$ ratio of $\ce{Na+}$ and $\ce{Cl-}$ ions in a continuous lattice.` },
        { id: "C", text: md`Sodium chloride is a mixture of sodium and chlorine, because it can be made from them.` },
        { id: "D", text: md`Sodium chloride is an element, because it has a fixed composition.` },
      ],
      correct: "B",
      hints: [
        "Is sodium chloride ionic or molecular?",
        "In an ionic solid, can you pick out a separate particle containing one sodium and one chlorine?",
      ],
      solution: md`Sodium chloride is an **ionic compound**. In the crystal, each $\ce{Na+}$ ion is surrounded by six $\ce{Cl-}$ ions and each $\ce{Cl-}$ by six $\ce{Na+}$, extending in three dimensions. No particular sodium "belongs" to a particular chloride, so there are no discrete molecules. The formula $\ce{NaCl}$ gives the simplest ion ratio, the **formula unit**.

- (A) is wrong for the reason above.
- (C) is wrong: it is a compound with a fixed composition and properties unlike those of sodium or chlorine.
- (D) is wrong: fixed composition makes it pure, but it contains two elements.

**Answer: (B).**`,
      commonMistakes: [
        "Treating every chemical formula as a molecule; ionic solids are described by formula units.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-matter-p5",
      subtopic: "atoms-and-molecules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      stem: md`At a high temperature, white phosphorus vaporises. At the same temperature and pressure, 1 volume of phosphorus vapour reacts exactly with 6 volumes of chlorine gas to give 4 volumes of phosphorus trichloride vapour, $\ce{PCl3}$. Chlorine is diatomic. Using Avogadro's hypothesis, find the number of atoms in one molecule of phosphorus vapour. Enter a whole number.`,
      answer: 4,
      hints: [
        "By Avogadro's hypothesis, the volume ratio is the ratio of numbers of molecules.",
        md`Write $\ce{P_x + 6Cl2 -> 4PCl3}$ and balance the phosphorus atoms.`,
      ],
      solution: md`By Avogadro's hypothesis, equal volumes contain equal numbers of molecules, so the reaction is, molecule for molecule,

$$\ce{P_x + 6Cl2 -> 4PCl3}.$$

**Check chlorine:** left $6 \times 2 = 12$ atoms; right $4 \times 3 = 12$ atoms. Consistent.

**Balance phosphorus:** right side has $4 \times 1 = 4$ P atoms, all of which came from one molecule of phosphorus vapour. So $x = 4$: phosphorus vapour is $\ce{P4}$.

**Answer: 4.**`,
      commonMistakes: [
        "Assuming phosphorus is monoatomic like a metal and answering 1, which would need 4 volumes of phosphorus, not 1.",
        "Taking chlorine as monoatomic, which makes the chlorine atoms fail to balance.",
      ],
    },
  ],
};
