import { md, type TopicContent } from "../../../types";

export const valenceBondTheoryAndHybridisation: TopicContent = {
  slug: "valence-bond-theory-and-hybridisation",
  name: "Valence bond theory and hybridisation",
  difficulty: 4,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Valence bond theory - its important features, the concept of hybridization involving s, p and d orbitals",
    jee_advanced: "Orbital overlap and covalent bond; Hybridisation involving s, p and d orbitals only",
  },
  prerequisites: ["vsepr-theory"],
  subtopics: [
    { slug: "valence-bond-theory", name: "Bond formation in H₂ and orbital overlap" },
    { slug: "sigma-and-pi", name: "Sigma and pi bonds" },
    { slug: "hybridisation-sp", name: "sp, sp² and sp³ hybridisation" },
    { slug: "hybridisation-d", name: "Hybridisation involving d orbitals" },
  ],
  objectives: [
    "Explain the formation of the H₂ molecule from the energy changes as two hydrogen atoms approach, and relate bond length and bond enthalpy to the potential energy minimum.",
    "Distinguish σ and π bonds by the way the orbitals overlap, and predict which orbital combinations give σ, π or zero overlap.",
    "Determine the hybridisation of a central atom from its steric number and relate it to the shape of the molecule.",
    "Describe sp³d and sp³d² hybridisation, including which d orbitals take part, and explain why the axial and equatorial bonds of PCl₅ differ.",
  ],
  misconceptions: [
    "Thinking that hybridisation causes the shape of a molecule: the shape is found by experiment (or predicted by VSEPR), and hybridisation is a model chosen to describe it.",
    "Believing that a π bond can form on its own between two atoms in ordinary molecules: in VBT a π bond forms only alongside a σ bond between the same atoms.",
    "Counting π bonds as using hybrid orbitals: π bonds are formed by unhybridised p orbitals; hybrid orbitals form σ bonds or hold lone pairs.",
    "Assuming that all five P–Cl bonds in PCl₅ are equivalent: the two axial bonds are longer and weaker than the three equatorial bonds.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{SN} = 2, 3, 4, 5, 6 \;\Rightarrow\; sp,\ sp^2,\ sp^3,\ sp^3d,\ sp^3d^2`, description: "Hybridisation from the steric number (bonded atoms + lone pairs on the central atom)" },
    { latex: String.raw`\%\,s\ \text{character}:\ sp = 50,\ sp^2 = 33.3,\ sp^3 = 25`, description: "More s character means a shorter, stronger bond and a more electronegative hybrid orbital" },
    { latex: String.raw`n_\pi = n_{\text{double}} + 2\,n_{\text{triple}}`, description: "Each double bond is 1σ + 1π; each triple bond is 1σ + 2π" },
  ],
  lesson: {
    title: "Valence Bond Theory and Hybridisation",
    overview: md`Lewis structures and VSEPR theory tell us how many bonds a molecule has and what shape it takes, but not *why* a shared pair of electrons holds two atoms together, or why carbon forms four identical bonds when its ground state has only two unpaired electrons. **Valence bond theory** (Heitler, London, Pauling and Slater) answers these questions in terms of atomic orbitals: a bond forms when orbitals on two atoms **overlap**, and atoms can **hybridise** their orbitals to point bonds in the right directions. In this lesson you will follow the energy of two hydrogen atoms as they approach, classify overlaps as σ or π, and assign sp, sp², sp³, sp³d and sp³d² hybridisation.`,
    sections: [
      {
        kind: "concept",
        id: "h2-formation",
        title: "How a covalent bond forms: the hydrogen molecule",
        markdown: md`Consider two hydrogen atoms, A and B, each with one electron, approaching each other. New forces appear:

- **Attractive:** nucleus A attracts electron B, and nucleus B attracts electron A (in addition to each atom's own attraction).
- **Repulsive:** the two electrons repel each other, and so do the two nuclei.

At large separations the attractions dominate and the potential energy **falls** as the atoms approach. At very short separations the nucleus–nucleus repulsion dominates and the energy **rises** steeply. In between there is a **minimum**: this is the stable molecule.

- The separation at the minimum, **74 pm**, is the **bond length** of $\ce{H2}$.
- The depth of the minimum, **435.8 kJ/mol**, is the energy released when the bond forms, and so also the **bond enthalpy**: the energy needed to separate one mole of $\ce{H2}$ molecules into atoms.

A bond forms only if the two electrons have **opposite spins**; with parallel spins the energy rises at every distance and no molecule forms.

**Valence bond picture.** As the atoms approach, their $1s$ orbitals **overlap**. The two electrons, with opposite spins, are concentrated in the overlap region between the nuclei and attract both nuclei. The greater the overlap, the stronger the bond. This is the **orbital overlap concept**: a covalent bond forms by overlap of half-filled valence orbitals, each containing one electron.`,
        plot: {
          title: "Potential energy of two H atoms against internuclear distance",
          xLabel: "internuclear distance r (pm)",
          yLabel: "potential energy (kJ/mol)",
          xDomain: [30, 300],
          yDomain: [-500, 400],
          series: [{ label: "H + H (opposite spins)", expr: "436 * ((1 - exp(-0.0194 * (x - 74)))^2 - 1)" }],
          annotations: [{ x: 74, y: -436, text: "minimum: r = 74 pm, E = −436 kJ/mol" }],
        },
      },
      {
        kind: "concept",
        id: "sigma-and-pi",
        title: "Types of overlap: σ and π bonds",
        markdown: md`Whether two orbitals can form a bond depends on their **symmetry** about the line joining the nuclei (the internuclear axis, taken here as $z$).

- **Positive overlap** (same sign of the wavefunction in the overlapping region) builds electron density between the nuclei and gives a bond.
- **Negative overlap** (opposite signs) and **zero overlap** (positive and negative regions cancel exactly) give no bond.

**Sigma (σ) bond: head-on overlap along the axis.** The electron density is cylindrically symmetrical about the internuclear axis.

| Overlap | Example |
|---|---|
| $s + s$ | $\ce{H2}$ |
| $s + p_z$ | $\ce{HF}$ (H $1s$ with F $2p_z$) |
| $p_z + p_z$ | $\ce{F2}$ |
| hybrid $+$ hybrid or $s$ | C–C and C–H bonds in $\ce{CH4}$, $\ce{C2H6}$ |

**Pi (π) bond: sideways overlap of parallel p orbitals.** The overlap is above and below the axis, and the π bond has a **nodal plane** containing the internuclear axis. With $z$ as the axis, $p_x + p_x$ and $p_y + p_y$ give π bonds.

**Zero overlap.** $p_x + p_y$, $s + p_x$ and $p_z + p_x$ (with $z$ as the axis) cancel exactly by symmetry and form no bond.

**Comparing σ and π bonds**

- Head-on overlap is more extensive, so a **σ bond is stronger** than a π bond.
- Between two atoms the first bond is always σ. A double bond is $1\sigma + 1\pi$; a triple bond is $1\sigma + 2\pi$.
- Rotation about a σ bond leaves the overlap unchanged, but rotating one end of a π bond destroys the sideways overlap. That is why there is no free rotation about a $\ce{C=C}$ double bond, and why *cis* and *trans* isomers exist.`,
      },
      {
        kind: "concept",
        id: "hybridisation",
        title: "Hybridisation: s, p mixing",
        markdown: md`Ground-state carbon, $\ce{1s^2 2s^2 2p^2}$, has only two unpaired electrons, yet carbon forms four equal bonds in $\ce{CH4}$, pointing to the corners of a tetrahedron. Pauling's explanation has two steps.

1. **Promotion:** one $2s$ electron moves to the empty $2p$ orbital, giving $2s^1 2p_x^1 2p_y^1 2p_z^1$ with four unpaired electrons. The energy cost is repaid by forming two extra bonds.
2. **Hybridisation:** the $2s$ and three $2p$ orbitals **mix** to give four equivalent **sp³ hybrid orbitals**, pointing to the corners of a tetrahedron ($109.5^\circ$). Each overlaps an H $1s$ orbital to form a σ bond.

**Features of hybridisation**

- The number of hybrid orbitals equals the number of atomic orbitals mixed.
- Only orbitals of similar energy, on the same atom, mix.
- Hybrid orbitals are equivalent in energy and shape, have one large lobe, and point in definite directions; they give stronger σ bonds than pure s or p orbitals.
- Hybrid orbitals form σ bonds or hold lone pairs. **π bonds are formed by unhybridised p orbitals.**

**The hybridisation follows from the steric number** (atoms bonded plus lone pairs on the central atom, as in VSEPR):

| SN | Hybridisation | Orbitals mixed | Geometry | % s character | Examples |
|---|---|---|---|---|---|
| 2 | sp | $s + p$ | linear, $180^\circ$ | 50 | $\ce{BeCl2}$, $\ce{C2H2}$, $\ce{CO2}$ |
| 3 | sp² | $s + 2p$ | trigonal planar, $120^\circ$ | 33.3 | $\ce{BF3}$, $\ce{C2H4}$ |
| 4 | sp³ | $s + 3p$ | tetrahedral, $109.5^\circ$ | 25 | $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ |

In $\ce{NH3}$ and $\ce{H2O}$ the central atom is sp³, with one and two hybrid orbitals holding lone pairs.

**More s character, shorter and stronger bonds.** An s orbital is held closer to the nucleus than a p orbital, so a hybrid with more s character is smaller and more electronegative. C–H bond lengths: ethane (sp³) about 109 pm, ethene (sp²) about 108.7 pm, ethyne (sp) about 106 pm.`,
      },
      {
        kind: "example",
        id: "example-ethene-ethyne",
        title: "Worked example: bonding in ethene and ethyne",
        problem: md`Describe the hybridisation of carbon and count the σ and π bonds in ethene, $\ce{CH2=CH2}$, and ethyne, $\ce{HC#CH}$.`,
        solution: md`**Ethene.** Each C is bonded to three atoms (two H and one C) and has no lone pair, so $\text{SN} = 3$: **sp²**. The three sp² orbitals of each carbon lie in a plane at $120^\circ$ and form σ bonds: one C–C and two C–H. The unhybridised $2p$ orbital on each carbon is perpendicular to this plane; the two overlap sideways to form a **π bond**.

- σ bonds: $1\ (\ce{C-C}) + 4\ (\ce{C-H}) = 5$
- π bonds: $1$

All six atoms lie in one plane, and twisting one $\ce{CH2}$ group would break the π overlap, so there is no free rotation.

**Ethyne.** Each C is bonded to two atoms, $\text{SN} = 2$: **sp**. The two sp orbitals point in opposite directions ($180^\circ$) and form one C–C and one C–H σ bond. Each carbon keeps two unhybridised p orbitals ($p_x$ and $p_y$, if $z$ is the molecular axis), which overlap sideways in pairs to give **two π bonds** at right angles to each other.

- σ bonds: $1\ (\ce{C-C}) + 2\ (\ce{C-H}) = 3$
- π bonds: $2$

The molecule is linear. The carbon–carbon bond shortens as more bonds are added: $\ce{C-C}$ about 154 pm (ethane), $\ce{C=C}$ about 134 pm, $\ce{C#C}$ about 120 pm.`,
      },
      {
        kind: "concept",
        id: "d-hybridisation",
        title: "Hybridisation involving d orbitals",
        markdown: md`Elements of period 3 and beyond have empty $d$ orbitals in their valence shell, close in energy to the $s$ and $p$ orbitals. Mixing these in allows five, six or seven hybrid orbitals.

| SN | Hybridisation | $d$ orbitals used | Geometry | Examples |
|---|---|---|---|---|
| 5 | sp³d | $d_{z^2}$ | trigonal bipyramidal | $\ce{PCl5}$, $\ce{SF4}$, $\ce{ClF3}$, $\ce{XeF2}$ |
| 6 | sp³d² | $d_{z^2}$, $d_{x^2-y^2}$ | octahedral | $\ce{SF6}$, $\ce{BrF5}$, $\ce{XeF4}$ |
| 7 | sp³d³ | three $d$ orbitals | pentagonal bipyramidal | $\ce{IF7}$ |

The $d$ orbitals used are those whose lobes point along the bond directions: $d_{z^2}$ along the axial $z$ direction of a trigonal bipyramid, and $d_{z^2}$ plus $d_{x^2-y^2}$ along the six octahedral directions. (In square planar complexes such as $\ce{[Ni(CN)4]^2-}$, the inner $d_{x^2-y^2}$ orbital mixes with $s$, $p_x$ and $p_y$ to give dsp² hybrids; you will meet these in coordination chemistry.)

**$\ce{PCl5}$ (sp³d).** Phosphorus, $\ce{[Ne] 3s^2 3p^3}$, promotes one $3s$ electron to a $3d$ orbital, giving five unpaired electrons in $3s$, $3p_x$, $3p_y$, $3p_z$ and $3d_{z^2}$. These hybridise to five sp³d orbitals: three equatorial at $120^\circ$ and two axial at $90^\circ$ to the equatorial plane. The two **axial bonds are longer and weaker** than the three equatorial bonds, because each axial bond pair is repelled by three bond pairs at $90^\circ$, while each equatorial bond pair has only two such neighbours. This is why $\ce{PCl5}$ easily loses $\ce{Cl2}$ on heating.

**$\ce{SF6}$ (sp³d²).** Sulfur, $\ce{[Ne] 3s^2 3p^4}$, promotes one $3s$ and one $3p$ electron into two $3d$ orbitals, giving six unpaired electrons. Six sp³d² hybrids point to the corners of an octahedron and form six equal S–F bonds at $90^\circ$.

**Lone pairs occupy hybrid orbitals too.** $\ce{SF4}$, $\ce{ClF3}$ and $\ce{XeF2}$ are all sp³d (SN 5), with one, two and three lone pairs; $\ce{BrF5}$ and $\ce{XeF4}$ are sp³d² (SN 6), with one and two lone pairs. The hybridisation describes the electron-pair arrangement, not the final shape.`,
      },
      {
        kind: "check",
        id: "check-s-character",
        title: "Quick check",
        prompt: md`The C–H bond in ethyne (about 106 pm) is shorter than the C–H bond in ethane (about 109 pm). What is the best explanation?`,
        options: [
          { id: "A", text: "Ethyne has fewer hydrogen atoms, so each C–H bond carries more electrons." },
          { id: "B", text: "The carbon orbital forming the C–H bond in ethyne is sp, with 50% s character, which is held closer to the nucleus than an sp³ orbital." },
          { id: "C", text: "The π bonds of ethyne pull the hydrogen atoms towards carbon." },
          { id: "D", text: "Carbon in ethyne is sp³ hybridised, like carbon in ethane, but more electronegative." },
        ],
        correctOptionId: "B",
        explanation: md`In ethyne each carbon is sp hybridised, so its C–H σ bond uses an orbital with 50% s character, against 25% for the sp³ orbitals of ethane. An s orbital is concentrated closer to the nucleus, so a hybrid with more s character is smaller and more electronegative and gives a shorter, stronger bond. The π bonds lie between the two carbon atoms and do not involve the hydrogens.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A covalent bond forms when half-filled orbitals with electrons of opposite spin overlap. For $\ce{H2}$, the energy minimum gives the bond length (74 pm) and bond enthalpy (435.8 kJ/mol).
- **σ bond:** head-on overlap along the axis ($s$–$s$, $s$–$p_z$, $p_z$–$p_z$, hybrids); stronger. **π bond:** sideways overlap of parallel p orbitals ($p_x$–$p_x$, $p_y$–$p_y$); weaker, with a nodal plane containing the axis and no free rotation. $p_x$–$p_y$ and $s$–$p_x$ give zero overlap.
- Double bond $= 1\sigma + 1\pi$; triple bond $= 1\sigma + 2\pi$.
- **Hybridisation from the steric number:** 2 sp (linear), 3 sp² (trigonal planar), 4 sp³ (tetrahedral), 5 sp³d (trigonal bipyramidal, uses $d_{z^2}$), 6 sp³d² (octahedral, uses $d_{z^2}$ and $d_{x^2-y^2}$), 7 sp³d³.
- Hybrid orbitals form σ bonds and hold lone pairs; π bonds use unhybridised p orbitals.
- More s character means shorter, stronger bonds: C–H in ethyne $<$ ethene $<$ ethane.
- In $\ce{PCl5}$ the axial bonds are longer than the equatorial bonds.`,
      },
    ],
  },
  notes: md`## Valence bond theory and hybridisation

### Formation of H₂
As two H atoms approach, attraction (each nucleus with the other electron) first dominates and the energy falls; at short range nuclear repulsion dominates. The minimum gives bond length 74 pm and bond enthalpy 435.8 kJ/mol. Electron spins must be opposite.

### Orbital overlap
- A covalent bond forms by overlap of half-filled orbitals; more overlap, stronger bond.
- Positive overlap bonds; negative and zero overlap do not.

| Overlap ($z$ = internuclear axis) | Result |
|---|---|
| $s + s$, $s + p_z$, $p_z + p_z$, hybrid orbitals | σ |
| $p_x + p_x$, $p_y + p_y$ | π |
| $p_x + p_y$, $s + p_x$, $p_z + p_x$ | zero |

**σ vs π:** σ is head-on, cylindrically symmetric and stronger; π is sideways, has a nodal plane containing the axis, forms only alongside a σ bond and prevents free rotation. Double bond $= 1\sigma + 1\pi$; triple $= 1\sigma + 2\pi$.

### Hybridisation
Mixing of orbitals of similar energy on one atom to give equivalent, directed hybrid orbitals. Number of hybrids $=$ number of orbitals mixed. Hybrids form σ bonds or hold lone pairs; π bonds use unhybridised p orbitals.

| SN | Type | Shape of electron pairs | $d$ orbitals | Examples |
|---|---|---|---|---|
| 2 | sp | linear | — | $\ce{BeCl2}$, $\ce{C2H2}$ |
| 3 | sp² | trigonal planar | — | $\ce{BF3}$, $\ce{C2H4}$ |
| 4 | sp³ | tetrahedral | — | $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ |
| 5 | sp³d | trigonal bipyramidal | $d_{z^2}$ | $\ce{PCl5}$, $\ce{SF4}$, $\ce{ClF3}$, $\ce{XeF2}$ |
| 6 | sp³d² | octahedral | $d_{z^2}$, $d_{x^2-y^2}$ | $\ce{SF6}$, $\ce{BrF5}$, $\ce{XeF4}$ |
| 7 | sp³d³ | pentagonal bipyramidal | three | $\ce{IF7}$ |

**s character:** sp 50%, sp² 33.3%, sp³ 25%. More s character gives shorter, stronger bonds and a more electronegative carbon (ethyne $>$ ethene $>$ ethane).

### PCl₅
Axial P–Cl bonds are longer and weaker than equatorial bonds (three 90° neighbours versus two).

### Common mistakes
- Using hybrid orbitals for π bonds.
- Forgetting lone pairs when finding the steric number (XeF₂ is sp³d, not sp).
- Saying hybridisation "causes" the shape; it describes it.
- Treating $p_x + p_y$ as a π bond.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-vbt-p1",
      subtopic: "hybridisation-sp",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In which of the following is the central atom **sp²** hybridised?`,
      options: [
        { id: "A", text: md`$\ce{NH3}$` },
        { id: "B", text: md`$\ce{BF3}$` },
        { id: "C", text: md`$\ce{BeCl2}$` },
        { id: "D", text: md`$\ce{CH4}$` },
      ],
      correct: "B",
      hints: [
        "Find the steric number of the central atom: bonded atoms plus lone pairs.",
        "sp² corresponds to a steric number of 3.",
      ],
      solution: md`- $\ce{NH3}$: 3 bonded atoms $+$ 1 lone pair $= 4$, sp³.
- $\ce{BF3}$: 3 bonded atoms $+$ 0 lone pairs $= 3$, **sp²**.
- $\ce{BeCl2}$: 2 bonded atoms $+$ 0 lone pairs $= 2$, sp.
- $\ce{CH4}$: 4 bonded atoms, sp³.

The answer is $\ce{BF3}$.`,
      commonMistakes: [
        md`Choosing $\ce{NH3}$ because it has three bonds, forgetting that the lone pair on nitrogen also occupies a hybrid orbital.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vbt-p2",
      subtopic: "sigma-and-pi",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`How many **σ bonds** are present in one molecule of $\ce{HC#C-CH=CH-C#N}$?`,
      answer: 8,
      hints: [
        "Every bond between two atoms contains exactly one σ bond, whether it is single, double or triple.",
        "Count the C–H bonds and the bonds along the chain separately.",
      ],
      solution: md`Each pair of bonded atoms is joined by exactly one σ bond; the extra bonds of double and triple bonds are π.

- C–H bonds: $1$ (on the terminal carbon) $+ 2$ (on the two CH carbons) $= 3$
- Bonds along the chain $\ce{C-C-C-C-C-N}$: $5$ (one C≡C, one C–C, one C=C, one C–C, one C≡N)

σ bonds $= 3 + 5 = 8$. (The π bonds are $2 + 1 + 2 = 5$.) **Answer: 8.**`,
      commonMistakes: [
        "Counting every line in the structure as a σ bond (13), including the π components of the multiple bonds.",
        "Forgetting the C–H bonds on the CH=CH carbons.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vbt-p3",
      subtopic: "hybridisation-d",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which statement about the P–Cl bonds in $\ce{PCl5}$ (trigonal bipyramidal, sp³d hybridised phosphorus) is correct?`,
      options: [
        { id: "A", text: "All five P–Cl bonds are equal in length because all five hybrid orbitals are equivalent." },
        { id: "B", text: "The two axial bonds are longer than the three equatorial bonds, because each axial bond pair is repelled by three bond pairs at 90°." },
        { id: "C", text: "The three equatorial bonds are longer than the two axial bonds, because they are crowded together in one plane at 120°." },
        { id: "D", text: "The axial bonds are formed by pure d orbitals, so they are weaker than the equatorial bonds." },
      ],
      correct: "B",
      hints: [
        "How many bond pairs are at 90° to an axial bond, and how many to an equatorial bond?",
        "More repulsion at 90° pushes a bond pair further from the nucleus.",
      ],
      solution: md`In a trigonal bipyramid each **axial** position is at $90^\circ$ to all three equatorial positions, while each **equatorial** position is at $90^\circ$ only to the two axial positions (the other equatorial positions are at $120^\circ$, where repulsion is much weaker). The axial bond pairs therefore suffer more repulsion and are pushed further out: the axial bonds are **longer and weaker**. Option B. This explains why $\ce{PCl5}$ readily loses $\ce{Cl2}$ to form $\ce{PCl3}$ on heating.

A is false because the five sp³d positions are not geometrically equivalent; D is false because all five bonds use sp³d hybrid orbitals, not pure $d$ orbitals.`,
      commonMistakes: [
        "Assuming that hybrid orbitals of one type must give identical bonds; sp³d positions are of two kinds.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vbt-p4",
      subtopic: "hybridisation-d",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`In which of the following species does the central atom have the **same hybridisation** as sulfur in $\ce{SF4}$?`,
      options: [
        { id: "A", text: md`$\ce{SO4^2-}$` },
        { id: "B", text: md`$\ce{XeF4}$` },
        { id: "C", text: md`$\ce{XeF2}$` },
        { id: "D", text: md`$\ce{PF6-}$` },
      ],
      correct: "C",
      hints: [
        md`Find the steric number of S in $\ce{SF4}$: $\tfrac12(6 + 4)$. Which hybridisation does that correspond to?`,
        "Do the same for each option, remembering lone pairs and ionic charges. Doubly bonded O atoms count 0 in the shortcut.",
      ],
      solution: md`$\ce{SF4}$: $\text{SN} = \tfrac12(6 + 4) = 5$ (4 bonds $+$ 1 lone pair), so S is **sp³d**.

| Species | SN | Hybridisation |
|---|---|---|
| $\ce{SO4^2-}$ | $\tfrac12(6 + 0 + 2) = 4$ | sp³ |
| $\ce{XeF4}$ | $\tfrac12(8 + 4) = 6$ | sp³d² |
| $\ce{XeF2}$ | $\tfrac12(8 + 2) = 5$ | **sp³d** |
| $\ce{PF6-}$ | $\tfrac12(5 + 6 + 1) = 6$ | sp³d² |

$\ce{XeF2}$ has 2 bond pairs and 3 lone pairs on Xe, so it is sp³d like $\ce{SF4}$, even though its shape is linear. Option C.`,
      commonMistakes: [
        md`Rejecting $\ce{XeF2}$ because a linear molecule "must be sp": the three lone pairs on xenon also occupy hybrid orbitals.`,
        md`Choosing $\ce{XeF4}$ because, like $\ce{SF4}$, it has four F atoms; it has two lone pairs, so its steric number is 6.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vbt-p5",
      subtopic: "sigma-and-pi",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Two atoms lie on the $z$-axis. Which pair of atomic orbitals, one on each atom, can overlap to form a **π bond**?`,
      options: [
        { id: "A", text: md`$s$ and $p_z$` },
        { id: "B", text: md`$p_z$ and $p_z$` },
        { id: "C", text: md`$p_x$ and $p_x$` },
        { id: "D", text: md`$p_x$ and $p_y$` },
      ],
      correct: "C",
      hints: [
        "Which orbitals point along the internuclear axis (head-on overlap), and which are perpendicular to it?",
        "A π bond needs two parallel orbitals perpendicular to the axis.",
      ],
      solution: md`- $s$ and $p_z$: the $p_z$ lobe points along the axis, so the overlap is head-on: **σ**.
- $p_z$ and $p_z$: both point along the axis, head-on: **σ**.
- $p_x$ and $p_x$: both perpendicular to the axis and parallel to each other, so they overlap sideways above and below the axis: **π**.
- $p_x$ and $p_y$: perpendicular to each other; the positive and negative contributions cancel, so there is **zero overlap** and no bond.

The answer is C.`,
      commonMistakes: [
        md`Choosing $p_z$ and $p_z$ because "p orbitals form π bonds": along the axis, $p_z$ orbitals overlap head-on and give a σ bond.`,
        md`Choosing $p_x$ and $p_y$: orbitals at right angles to each other give zero net overlap.`,
      ],
    },
  ],
};
