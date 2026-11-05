import { md, type TopicContent } from "../../../types";

export const vseprTheory: TopicContent = {
  slug: "vsepr-theory",
  name: "VSEPR theory and shapes of molecules",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Valence Shell Electron Pair Repulsion (VSEPR) theory and shapes of simple molecules",
    jee_advanced: "VSEPR model and shapes of molecules (linear, angular, triangular, square planar, pyramidal, square pyramidal, trigonal bipyramidal, tetrahedral and octahedral)",
  },
  prerequisites: ["kossel-lewis-approach"],
  subtopics: [
    { slug: "electron-domains", name: "Postulates and counting electron pairs" },
    { slug: "basic-geometries", name: "Geometries without lone pairs" },
    { slug: "lone-pair-shapes", name: "Shapes with lone pairs" },
    { slug: "bond-angles", name: "Factors that change bond angles" },
  ],
  objectives: [
    "Count the bond pairs and lone pairs around a central atom, and find its steric number.",
    "Predict the electron-pair geometry and the molecular shape of a molecule or ion from its steric number and lone pairs.",
    "Explain why lone pairs occupy equatorial positions in a trigonal bipyramid and opposite positions in an octahedron.",
    "Compare bond angles using lone-pair repulsion and the electronegativities of the atoms.",
  ],
  misconceptions: [
    "Naming the shape after the electron-pair geometry: NH₃ has four electron pairs arranged tetrahedrally, but its shape (positions of the atoms) is trigonal pyramidal.",
    "Counting a double or triple bond as two or three electron domains: a multiple bond occupies one region around the central atom.",
    "Putting the lone pair of SF₄ in an axial position: lone pairs go equatorial in a trigonal bipyramid, where they meet fewer pairs at 90°.",
    "Assuming every molecule with four electron pairs has 109.5° angles: lone pairs squeeze the bond angles (NH₃ 107°, H₂O 104.5°).",
  ],
  keyFormulas: [
    { latex: String.raw`\text{SN} = (\text{atoms bonded to the centre}) + (\text{lone pairs on the centre})`, description: "Steric number: the number of electron-pair regions around the central atom" },
    { latex: String.raw`\text{SN} = \tfrac{1}{2}\left(V + M - c + a\right)`, description: "Shortcut: V valence electrons of the central atom, M monovalent atoms attached (H, halogens), c cation charge, a anion charge; doubly bonded O or S counts as 0" },
    { latex: String.raw`\text{lp--lp} > \text{lp--bp} > \text{bp--bp}`, description: "Order of repulsion between lone pairs (lp) and bond pairs (bp)" },
  ],
  lesson: {
    title: "VSEPR Theory and the Shapes of Molecules",
    overview: md`Lewis structures tell us which atoms are bonded, but not how the molecule is arranged in space. Why is $\ce{CO2}$ straight but $\ce{H2O}$ bent, and why is $\ce{XeF4}$ flat while $\ce{SF4}$ looks like a see-saw? The **valence shell electron pair repulsion (VSEPR) theory**, developed by Sidgwick, Powell, Gillespie and Nyholm, answers this with one idea: electron pairs around a central atom repel one another and get as far apart as possible. In this lesson you will count electron pairs, learn the basic geometries, see how lone pairs distort them, and predict shapes and bond angles for the molecules that appear in JEE.`,
    sections: [
      {
        kind: "concept",
        id: "postulates",
        title: "The postulates and how to count electron pairs",
        markdown: md`**Postulates of VSEPR theory**

1. The shape of a molecule depends on the number of electron pairs (bonded and non-bonded) in the valence shell of the **central atom**.
2. Electron pairs repel one another, because their electron clouds are negatively charged.
3. They arrange themselves as far apart as possible, to minimise the repulsion.
4. A **multiple bond** is treated as a single electron-pair region (a "super pair").
5. Lone pairs are held only by the central atom, so they spread out more than bond pairs and repel more strongly:

$$\text{lp--lp} > \text{lp--bp} > \text{bp--bp}$$

**Counting.** The **steric number** (SN) of the central atom is

$$\text{SN} = (\text{number of atoms bonded to it}) + (\text{number of lone pairs on it}).$$

Draw the Lewis structure and count, or use the shortcut

$$\text{SN} = \tfrac{1}{2}\left(V + M - c + a\right),$$

where $V$ is the number of valence electrons of the central atom, $M$ the number of **monovalent** atoms attached (H or a halogen), $c$ the positive charge of a cation and $a$ the negative charge of an anion. Oxygen or sulfur attached by a double bond contributes nothing to $M$.

| Species | $V$ | $M$ | Charge | SN | Bond pairs | Lone pairs |
|---|---|---|---|---|---|---|
| $\ce{NH4+}$ | 5 | 4 | $+1$ | $\tfrac12(5 + 4 - 1) = 4$ | 4 | 0 |
| $\ce{H2O}$ | 6 | 2 | 0 | $\tfrac12(6 + 2) = 4$ | 2 | 2 |
| $\ce{SO2}$ | 6 | 0 | 0 | $\tfrac12(6) = 3$ | 2 | 1 |
| $\ce{ClF3}$ | 7 | 3 | 0 | $\tfrac12(7 + 3) = 5$ | 3 | 2 |
| $\ce{I3-}$ | 7 | 2 | $-1$ | $\tfrac12(7 + 2 + 1) = 5$ | 2 | 3 |

The number of lone pairs is SN minus the number of attached atoms.`,
      },
      {
        kind: "concept",
        id: "basic-geometries",
        title: "Geometries when there are no lone pairs",
        markdown: md`If every electron pair on the central atom is a bond pair, the pairs spread out evenly and the shape is one of these:

| SN | Geometry | Bond angles | Examples |
|---|---|---|---|
| 2 | Linear | $180^\circ$ | $\ce{BeCl2}$ (gas), $\ce{CO2}$ |
| 3 | Trigonal planar | $120^\circ$ | $\ce{BF3}$, $\ce{SO3}$ |
| 4 | Tetrahedral | $109.5^\circ$ | $\ce{CH4}$, $\ce{NH4+}$, $\ce{SO4^2-}$ |
| 5 | Trigonal bipyramidal | $120^\circ$ (equatorial), $90^\circ$ (axial–equatorial) | $\ce{PCl5}$ |
| 6 | Octahedral | $90^\circ$ | $\ce{SF6}$, $\ce{PF6-}$ |
| 7 | Pentagonal bipyramidal | $72^\circ$ and $90^\circ$ | $\ce{IF7}$ |

The **trigonal bipyramid** is the only one in which the positions are not all equivalent. Three **equatorial** positions lie in a plane at $120^\circ$ to one another; two **axial** positions lie above and below that plane, at $90^\circ$ to every equatorial position. An axial pair therefore has three neighbours at $90^\circ$, while an equatorial pair has only two. This difference decides where lone pairs go.`,
      },
      {
        kind: "concept",
        id: "lone-pair-shapes",
        title: "Shapes when the central atom has lone pairs",
        markdown: md`Lone pairs take up positions in the electron-pair geometry, but the **shape** of a molecule describes only where the **atoms** are. Write the molecule as $\text{AB}_x\text{E}_y$, where B is an attached atom and E a lone pair.

| SN | Type | Shape | Example | Bond angle |
|---|---|---|---|---|
| 3 | $\text{AB}_2\text{E}$ | Bent (angular) | $\ce{SO2}$ | about $119^\circ$ |
| 4 | $\text{AB}_3\text{E}$ | Trigonal pyramidal | $\ce{NH3}$ | $107^\circ$ |
| 4 | $\text{AB}_2\text{E}_2$ | Bent (angular) | $\ce{H2O}$ | $104.5^\circ$ |
| 5 | $\text{AB}_4\text{E}$ | See-saw | $\ce{SF4}$ | see below |
| 5 | $\text{AB}_3\text{E}_2$ | T-shaped | $\ce{ClF3}$ | about $87.5^\circ$ |
| 5 | $\text{AB}_2\text{E}_3$ | Linear | $\ce{XeF2}$, $\ce{I3-}$ | $180^\circ$ |
| 6 | $\text{AB}_5\text{E}$ | Square pyramidal | $\ce{BrF5}$ | slightly below $90^\circ$ |
| 6 | $\text{AB}_4\text{E}_2$ | Square planar | $\ce{XeF4}$, $\ce{ICl4-}$ | $90^\circ$ |

**Where do the lone pairs go?** Repulsions at $90^\circ$ are far stronger than those at $120^\circ$, and lone pairs repel most strongly, so each lone pair takes the position with the fewest $90^\circ$ neighbours.

- **Trigonal bipyramid (SN 5):** lone pairs go **equatorial** (two $90^\circ$ neighbours instead of three). One equatorial lone pair gives the see-saw $\ce{SF4}$; two give the T-shaped $\ce{ClF3}$; three fill the equatorial plane and leave the two atoms axial, so $\ce{XeF2}$ and $\ce{I3-}$ are linear.
- **Octahedron (SN 6):** all positions are equivalent, so one lone pair can go anywhere (square pyramidal $\ce{BrF5}$). A second lone pair goes **opposite** the first, at $180^\circ$, so that the two lone pairs are not at $90^\circ$; this gives the square planar $\ce{XeF4}$.`,
      },
      {
        kind: "example",
        id: "example-clf3",
        title: "Worked example: the shape of chlorine trifluoride",
        problem: md`Predict the shape of $\ce{ClF3}$ and explain why it is not trigonal planar.`,
        solution: md`**Count the electron pairs.** Chlorine has 7 valence electrons. Three are used in the three Cl–F bonds, leaving 4 electrons, i.e. **2 lone pairs**. (Shortcut: $\text{SN} = \tfrac12(7 + 3) = 5$.) So $\text{SN} = 3 + 2 = 5$: the five electron pairs point to the corners of a **trigonal bipyramid**.

**Place the lone pairs.** Each lone pair goes **equatorial**, where it has only two neighbours at $90^\circ$. With both lone pairs equatorial, the three F atoms occupy the remaining equatorial position and the two axial positions.

**Shape.** The atoms Cl and three F lie in one plane, forming a **T-shape**. The lone pairs push the axial F atoms slightly towards the equatorial F, so the $\ce{F_{ax}-Cl-F_{eq}}$ angle is about $87.5^\circ$ rather than $90^\circ$.

**Why not trigonal planar?** A trigonal planar shape would need only three electron pairs on Cl. It ignores the two lone pairs, which occupy space and repel the bonds. Always count lone pairs before naming a shape.`,
      },
      {
        kind: "example",
        id: "example-xef4-i3",
        title: "Worked example: xenon tetrafluoride and the triiodide ion",
        problem: md`Predict the shapes of $\ce{XeF4}$ and $\ce{I3-}$.`,
        solution: md`**$\ce{XeF4}$.** Xenon has 8 valence electrons; four go into the Xe–F bonds, leaving 4 electrons, i.e. 2 lone pairs. $\text{SN} = 4 + 2 = 6$, so the electron pairs are **octahedral**. The two lone pairs take **opposite** (trans) positions, $180^\circ$ apart, which keeps them from meeting at $90^\circ$. The four F atoms then lie in a square around Xe: the shape is **square planar**, with F–Xe–F angles of $90^\circ$.

**$\ce{I3-}$.** Take the central iodine. It has 7 valence electrons plus 1 for the negative charge, i.e. 8. Two are used in the two I–I bonds, leaving 6 electrons, i.e. 3 lone pairs. $\text{SN} = 2 + 3 = 5$, a **trigonal bipyramid**. All three lone pairs go equatorial, so the two terminal I atoms are axial: the ion is **linear**, with an I–I–I angle of $180^\circ$.

Both results are worth remembering: a central atom with a steric number of 6 and two lone pairs gives a square planar shape, and one with a steric number of 5 and three lone pairs gives a linear shape.`,
      },
      {
        kind: "concept",
        id: "bond-angles",
        title: "What changes bond angles",
        markdown: md`VSEPR also explains why bond angles depart from the ideal values.

**1. Lone pairs compress bond angles.** With $\text{SN} = 4$:

$$\ce{CH4}\ (109.5^\circ) > \ce{NH3}\ (107^\circ) > \ce{H2O}\ (104.5^\circ)$$

Each lone pair pushes the bond pairs closer together, and two lone pairs push harder than one.

**2. A more electronegative central atom widens the angle.** If the central atom pulls the bonding pairs towards itself, they crowd together near it and repel more, opening the angle: $\ce{NH3}\ (107^\circ) > \ce{PH3}\ (93.5^\circ)$ and $\ce{H2O}\ (104.5^\circ) > \ce{H2S}\ (92^\circ)$.

**3. More electronegative surrounding atoms narrow the angle.** If the outer atoms pull the bonding pairs away from the centre, the pairs repel less and the lone pair spreads out: $\ce{NH3}\ (107^\circ) > \ce{NF3}\ (102^\circ)$.

**4. Multiple bonds take more room.** A double bond is a larger region of electron density than a single bond. So the angles next to it open up and the others close.

Use these factors only to **compare** similar molecules. For exact angles, rely on measured values.`,
      },
      {
        kind: "check",
        id: "check-sf4",
        title: "Quick check",
        prompt: md`In $\ce{SF4}$ the sulfur atom has four bond pairs and one lone pair, arranged as a trigonal bipyramid. Why does the lone pair occupy an **equatorial** position?`,
        options: [
          { id: "A", text: "There it has only two electron pairs at 90°, instead of three in an axial position." },
          { id: "B", text: "Equatorial positions are further from the nucleus, and lone pairs are large." },
          { id: "C", text: "There it is at 180° to all four bond pairs." },
          { id: "D", text: "Axial positions are always reserved for the most electronegative atoms, so the lone pair cannot go there." },
        ],
        correctOptionId: "A",
        explanation: md`An axial position has three neighbours at $90^\circ$ (the equatorial positions); an equatorial position has only two (the axial positions), the others being at $120^\circ$. Repulsions at $90^\circ$ dominate, and lone pairs repel most strongly, so the lone pair takes the equatorial site. The result is the see-saw shape of $\ce{SF4}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Electron pairs around the central atom repel and get as far apart as possible; a multiple bond counts as one region. Repulsion: lp–lp $>$ lp–bp $>$ bp–bp.
- **Steric number** $=$ attached atoms $+$ lone pairs $= \tfrac12(V + M - c + a)$.
- SN 2, 3, 4, 5, 6, 7: linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral, pentagonal bipyramidal.
- The **shape** names the positions of the atoms: $\ce{NH3}$ pyramidal, $\ce{H2O}$ and $\ce{SO2}$ bent, $\ce{SF4}$ see-saw, $\ce{ClF3}$ T-shaped, $\ce{XeF2}$ and $\ce{I3-}$ linear, $\ce{BrF5}$ square pyramidal, $\ce{XeF4}$ square planar.
- In a trigonal bipyramid lone pairs go **equatorial**; in an octahedron two lone pairs go **opposite** each other.
- Bond angles: $\ce{CH4 > NH3 > H2O}$; $\ce{NH3 > PH3}$; $\ce{NH3 > NF3}$.`,
      },
    ],
  },
  notes: md`## VSEPR theory

### Postulates
Electron pairs on the central atom repel each other and spread as far apart as possible. A multiple bond counts as one region. Repulsion: lp–lp $>$ lp–bp $>$ bp–bp.

### Steric number
$$\text{SN} = \text{bonded atoms} + \text{lone pairs} = \tfrac12(V + M - c + a)$$
$V$: valence electrons of the centre; $M$: monovalent atoms (H, halogens); $c$, $a$: cation or anion charge. Doubly bonded O or S counts 0.

### Shapes
| SN | Lone pairs | Shape | Examples |
|---|---|---|---|
| 2 | 0 | Linear | $\ce{BeCl2}$, $\ce{CO2}$, $\ce{NO2+}$ |
| 3 | 0 | Trigonal planar | $\ce{BF3}$, $\ce{SO3}$ |
| 3 | 1 | Bent | $\ce{SO2}$, $\ce{NO2-}$ |
| 4 | 0 | Tetrahedral | $\ce{CH4}$, $\ce{NH4+}$ |
| 4 | 1 | Trigonal pyramidal | $\ce{NH3}$, $\ce{H3O+}$ |
| 4 | 2 | Bent | $\ce{H2O}$, $\ce{OF2}$ |
| 5 | 0 | Trigonal bipyramidal | $\ce{PCl5}$ |
| 5 | 1 | See-saw | $\ce{SF4}$ |
| 5 | 2 | T-shaped | $\ce{ClF3}$, $\ce{BrF3}$ |
| 5 | 3 | Linear | $\ce{XeF2}$, $\ce{I3-}$ |
| 6 | 0 | Octahedral | $\ce{SF6}$ |
| 6 | 1 | Square pyramidal | $\ce{BrF5}$ |
| 6 | 2 | Square planar | $\ce{XeF4}$, $\ce{ICl4-}$ |
| 7 | 0 | Pentagonal bipyramidal | $\ce{IF7}$ |

### Placing lone pairs
- Trigonal bipyramid: lone pairs **equatorial** (two $90^\circ$ neighbours instead of three).
- Octahedron: second lone pair **opposite** the first.

### Bond angles
- $\ce{CH4}$ $109.5^\circ$ $>$ $\ce{NH3}$ $107^\circ$ $>$ $\ce{H2O}$ $104.5^\circ$ (lone pairs compress).
- More electronegative centre: wider angle ($\ce{NH3 > PH3}$, $\ce{H2O > H2S}$).
- More electronegative outer atoms: narrower angle ($\ce{NH3 > NF3}$).
- PCl5 (ideal): six $90^\circ$, three $120^\circ$ and one $180^\circ$ Cl–P–Cl angles.

### Common mistakes
- Naming the electron-pair geometry instead of the shape.
- Forgetting the charge when counting electrons in an ion.
- Counting a double bond as two regions.
- Putting a lone pair axial in a trigonal bipyramid.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-vsepr-p1",
      subtopic: "lone-pair-shapes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the shape of the hydronium ion, $\ce{H3O+}$?`,
      options: [
        { id: "A", text: "Trigonal planar" },
        { id: "B", text: "Trigonal pyramidal" },
        { id: "C", text: "Tetrahedral" },
        { id: "D", text: "T-shaped" },
      ],
      correct: "B",
      hints: [
        md`Count the electrons on O: 6 valence electrons, minus 1 for the positive charge.`,
        md`$\text{SN} = \tfrac12(6 + 3 - 1) = 4$. How many of these four pairs are lone pairs?`,
      ],
      solution: md`Oxygen has 6 valence electrons; the $+1$ charge removes one, leaving 5. Three are used in the three O–H bonds, leaving 2 electrons, i.e. **one lone pair**. $\text{SN} = 3 + 1 = 4$, so the electron pairs are tetrahedral. With one position taken by a lone pair, the three H atoms and O form a **trigonal pyramid** ($\text{AB}_3\text{E}$, like $\ce{NH3}$).`,
      commonMistakes: [
        "Answering trigonal planar by ignoring the lone pair.",
        "Answering tetrahedral: that is the arrangement of the electron pairs, not the shape of the ion.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vsepr-p2",
      subtopic: "lone-pair-shapes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      stem: md`How many of the following species are **linear**?

$\ce{CO2}$, $\ce{XeF2}$, $\ce{I3-}$, $\ce{SO2}$, $\ce{H2O}$, $\ce{NO2+}$, $\ce{NO2-}$, $\ce{OF2}$`,
      answer: 4,
      hints: [
        md`Find the steric number of the central atom in each, using $\text{SN} = \tfrac12(V + M - c + a)$ (O attached by a double bond counts 0).`,
        "A species is linear if SN = 2 with no lone pairs, or SN = 5 with three equatorial lone pairs.",
      ],
      solution: md`| Species | SN | Lone pairs | Shape |
|---|---|---|---|
| $\ce{CO2}$ | $\tfrac12(4) = 2$ | 0 | linear |
| $\ce{XeF2}$ | $\tfrac12(8 + 2) = 5$ | 3 | linear |
| $\ce{I3-}$ | $\tfrac12(7 + 2 + 1) = 5$ | 3 | linear |
| $\ce{SO2}$ | $\tfrac12(6) = 3$ | 1 | bent |
| $\ce{H2O}$ | $\tfrac12(6 + 2) = 4$ | 2 | bent |
| $\ce{NO2+}$ | $\tfrac12(5 - 1) = 2$ | 0 | linear |
| $\ce{NO2-}$ | $\tfrac12(5 + 1) = 3$ | 1 | bent |
| $\ce{OF2}$ | $\tfrac12(6 + 2) = 4$ | 2 | bent |

Linear: $\ce{CO2}$, $\ce{XeF2}$, $\ce{I3-}$ and $\ce{NO2+}$. **Answer: 4.**`,
      commonMistakes: [
        md`Treating $\ce{XeF2}$ and $\ce{I3-}$ as bent because their central atoms carry lone pairs; three equatorial lone pairs leave the two atoms axial, at $180^\circ$.`,
        md`Treating $\ce{NO2+}$ and $\ce{NO2-}$ alike; the extra two electrons in $\ce{NO2-}$ form a lone pair and bend the ion.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vsepr-p3",
      subtopic: "lone-pair-shapes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which pair of species has the **same** shape?`,
      options: [
        { id: "A", text: md`$\ce{SF4}$ and $\ce{XeF4}$` },
        { id: "B", text: md`$\ce{NH3}$ and $\ce{BF3}$` },
        { id: "C", text: md`$\ce{ClF3}$ and $\ce{PCl3}$` },
        { id: "D", text: md`$\ce{XeF4}$ and $\ce{ICl4-}$` },
      ],
      correct: "D",
      hints: [
        "Work out the number of lone pairs on the central atom of each species, not just the number of attached atoms.",
        md`For $\ce{ICl4-}$, count the extra electron from the negative charge: $\text{SN} = \tfrac12(7 + 4 + 1)$.`,
      ],
      solution: md`- $\ce{SF4}$: SN 5, 1 lone pair, **see-saw**. $\ce{XeF4}$: SN 6, 2 lone pairs, **square planar**. Different.
- $\ce{NH3}$: SN 4, 1 lone pair, **trigonal pyramidal**. $\ce{BF3}$: SN 3, no lone pair, **trigonal planar**. Different.
- $\ce{ClF3}$: SN 5, 2 lone pairs, **T-shaped**. $\ce{PCl3}$: SN 4, 1 lone pair, **trigonal pyramidal**. Different.
- $\ce{XeF4}$: SN 6, 2 lone pairs. $\ce{ICl4-}$: $\text{SN} = \tfrac12(7 + 4 + 1) = 6$, 2 lone pairs. **Both square planar.**

The answer is D.`,
      commonMistakes: [
        "Matching species by the number of attached atoms alone (four F atoms in both SF₄ and XeF₄; three atoms in NH₃ and BF₃).",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vsepr-p4",
      subtopic: "lone-pair-shapes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`In $\ce{XeO2F2}$, xenon is the central atom, bonded to two oxygen atoms by Xe=O double bonds and to two fluorine atoms by single bonds. What is its shape?`,
      options: [
        { id: "A", text: "Square planar" },
        { id: "B", text: "Tetrahedral" },
        { id: "C", text: "See-saw" },
        { id: "D", text: "Trigonal bipyramidal" },
      ],
      correct: "C",
      hints: [
        "Each Xe=O double bond uses two of xenon's electrons; each Xe–F bond uses one. How many of xenon's 8 valence electrons are left?",
        "Each double bond counts as one electron-pair region. Add the lone pairs to get the steric number.",
      ],
      solution: md`Xenon has 8 valence electrons. Two Xe=O double bonds use $2 \times 2 = 4$ of them and two Xe–F bonds use 2 more, leaving 2 electrons, i.e. **one lone pair**. (Shortcut: $\text{SN} = \tfrac12(8 + 2) = 5$, since only the two F atoms are monovalent.)

Electron-pair regions: 4 bonds (each double bond counts once) $+$ 1 lone pair $= 5$, so the arrangement is a **trigonal bipyramid**. The lone pair goes equatorial, giving an $\text{AB}_4\text{E}$ molecule: a **see-saw** shape, like $\ce{SF4}$.`,
      commonMistakes: [
        md`Choosing square planar by analogy with $\ce{XeF4}$: replacing two F atoms by doubly bonded O atoms uses two more Xe electrons and removes one lone pair.`,
        "Choosing tetrahedral by counting four attached atoms and ignoring the lone pair.",
        "Choosing trigonal bipyramidal: that describes the five electron-pair regions, not the positions of the four atoms.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-vsepr-p5",
      subtopic: "basic-geometries",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`Phosphorus pentachloride, $\ce{PCl5}$, is a trigonal bipyramid. Assuming the ideal geometry, how many of its Cl–P–Cl bond angles are exactly $90^\circ$?`,
      answer: 6,
      hints: [
        "Sort the five Cl atoms into two axial and three equatorial positions. Which pairs of positions are at 90° to each other?",
        "Every axial Cl is at 90° to every equatorial Cl. Equatorial–equatorial angles are 120°, and axial–axial is 180°.",
      ],
      solution: md`Five Cl atoms give $\binom{5}{2} = 10$ Cl–P–Cl angles:

| Pair of positions | Number of angles | Angle |
|---|---|---|
| axial–equatorial | $2 \times 3 = 6$ | $90^\circ$ |
| equatorial–equatorial | $3$ | $120^\circ$ |
| axial–axial | $1$ | $180^\circ$ |

Total $6 + 3 + 1 = 10$. ✓ **Answer: 6.**`,
      commonMistakes: [
        "Counting only the angles made by one axial Cl (3), and forgetting the second axial atom.",
        "Including the 180° axial–axial angle as two 90° angles.",
      ],
    },
  ],
};
