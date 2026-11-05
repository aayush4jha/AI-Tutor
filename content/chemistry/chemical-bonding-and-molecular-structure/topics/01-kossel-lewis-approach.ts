import { md, type TopicContent } from "../../../types";

export const kosselLewisApproach: TopicContent = {
  slug: "kossel-lewis-approach",
  name: "Kossel-Lewis approach; ionic and covalent bonds",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Kossel-Lewis approach to chemical bond formation, the concept of ionic and covalent bonds",
    jee_advanced: "(implied by) Orbital overlap and covalent bond",
  },
  prerequisites: [],
  subtopics: [
    { slug: "octet-rule", name: "Lewis symbols and the octet rule" },
    { slug: "ionic-and-covalent", name: "Electron transfer and electron sharing" },
    { slug: "lewis-structures", name: "Drawing Lewis structures and formal charge" },
    { slug: "octet-limitations", name: "Limitations of the octet rule" },
  ],
  objectives: [
    "Explain why atoms combine, using the Kossel (electron transfer) and Lewis (electron sharing) pictures of the octet rule.",
    "Draw Lewis structures of molecules and polyatomic ions, including multiple and coordinate bonds.",
    "Calculate the formal charge on each atom and use formal charges to choose the most likely Lewis structure.",
    "Identify molecules with an incomplete octet, an odd number of electrons or an expanded octet.",
  ],
  misconceptions: [
    "Thinking the formal charge is the real charge on an atom: it is bookkeeping that assumes every bond is shared exactly equally.",
    "Counting a double bond as two bonding regions or as four electrons belonging to one atom: in formal charge each atom gets half of the shared electrons.",
    "Believing every stable molecule obeys the octet rule: BF3, NO and SF6 are all stable, yet none has an octet on every atom.",
    "Assuming a coordinate bond is weaker or different once formed: after formation it is indistinguishable from an ordinary covalent bond (all four N–H bonds in NH4+ are identical).",
  ],
  keyFormulas: [
    { latex: String.raw`\text{FC} = V - L - \tfrac{1}{2}B`, description: "Formal charge: V valence electrons of the free atom, L non-bonding (lone-pair) electrons, B bonding electrons around the atom" },
    { latex: String.raw`\sum \text{FC} = \text{charge on the species}`, description: "The formal charges in a Lewis structure always add up to the overall charge" },
    { latex: String.raw`N_{\text{lone pairs}} = \tfrac{1}{2}\left(N_{\text{valence e}^-} - 2N_{\text{bond pairs}}\right)`, description: "Lone pairs left after the bonds have been placed" },
  ],
  lesson: {
    title: "The Kossel-Lewis Approach: Ionic and Covalent Bonds",
    overview: md`Why do sodium and chlorine form $\ce{NaCl}$, while two chlorine atoms form $\ce{Cl2}$? In 1916 Kossel and Lewis gave the first successful answer: atoms combine so as to reach the stable eight-electron arrangement of a noble gas, either by **transferring** electrons (an ionic bond) or by **sharing** them (a covalent bond). In this lesson you will learn Lewis symbols and the octet rule, draw Lewis structures step by step, use formal charges to decide between possible structures, and see where the octet rule breaks down. The same ideas reappear in every later topic of this chapter.`,
    sections: [
      {
        kind: "concept",
        id: "lewis-symbols-and-octet",
        title: "Valence electrons, Lewis symbols and the octet rule",
        markdown: md`Only the electrons in the outermost shell, the **valence electrons**, take part in bonding. Lewis represented them as dots around the symbol of the element, the **Lewis symbol**. For a main-group element the number of dots equals its group number in the old A-group numbering (the group number minus 10 for groups 13–18):

| Element | Configuration | Valence electrons |
|---|---|---|
| Na | $\ce{[Ne] 3s^1}$ | 1 |
| Mg | $\ce{[Ne] 3s^2}$ | 2 |
| C | $\ce{[He] 2s^2 2p^2}$ | 4 |
| N | $\ce{[He] 2s^2 2p^3}$ | 5 |
| O | $\ce{[He] 2s^2 2p^4}$ | 6 |
| Cl | $\ce{[Ne] 3s^2 3p^5}$ | 7 |

The noble gases (except helium, which has 2) have eight valence electrons, an $ns^2np^6$ **octet**, and are very unreactive. Kossel and Lewis proposed the **octet rule**: atoms combine by losing, gaining or sharing electrons so that each ends up with eight electrons in its valence shell. Hydrogen, lithium and beryllium aim instead for the two-electron **duplet** of helium.

The number of electrons an atom must lose, gain or share to complete its octet is its **valence** (often called the *covalency* or *electrovalency*). Chlorine needs one more electron, so it is univalent; oxygen needs two, so it is divalent.`,
      },
      {
        kind: "concept",
        id: "kossel-ionic-bond",
        title: "Kossel: the ionic bond by electron transfer",
        markdown: md`Kossel noticed that the highly electropositive alkali metals sit just after a noble gas, and the highly electronegative halogens sit just before one. A metal atom can reach a noble-gas configuration by **losing** electrons, and a non-metal atom by **gaining** them:

$$\ce{Na -> Na+ + e-} \qquad \ce{[Ne] 3s^1 -> [Ne]}$$

$$\ce{Cl + e- -> Cl-} \qquad \ce{[Ne] 3s^2 3p^5 -> [Ar]}$$

The oppositely charged ions then attract each other electrostatically. This attraction is the **electrovalent** or **ionic bond**, and the number of electrons lost or gained is the electrovalency of the element.

The charges must balance. In magnesium nitride each Mg atom loses 2 electrons and each N atom gains 3, so the formula is $\ce{Mg3N2}$: three Mg atoms give up $3 \times 2 = 6$ electrons and two N atoms accept $2 \times 3 = 6$.

$$\ce{3Mg + 2N -> 3Mg^2+ + 2N^3-}$$

Two cautions:

- Ionic bonds form between elements with a **large difference in electronegativity**, typically a reactive metal with a reactive non-metal.
- An ionic solid contains no discrete "$\ce{NaCl}$ molecule". Each ion is surrounded by many ions of opposite charge in a three-dimensional lattice. Whether the compound forms at all is decided by energy; the next topic, *Ionic bonding and lattice enthalpy*, does that accounting.`,
      },
      {
        kind: "concept",
        id: "lewis-covalent-bond",
        title: "Lewis: the covalent bond by electron sharing",
        markdown: md`Two chlorine atoms cannot both gain an electron from each other. Lewis's insight was that they can **share** a pair, so that each atom counts the shared pair towards its own octet. Each Cl atom contributes its one unpaired electron to the shared pair and keeps its other three pairs as lone pairs, so both atoms end up with eight electrons:

$$\ce{Cl + Cl -> Cl-Cl}$$

A shared electron pair is a **single covalent bond**. Atoms may share two or three pairs, giving **double** and **triple** bonds:

| Molecule | Lewis description | Bonds |
|---|---|---|
| $\ce{H2O}$ | two O–H single bonds; 2 lone pairs on O | 2 single |
| $\ce{O2}$ | $\ce{O=O}$; 2 lone pairs on each O | 1 double |
| $\ce{CO2}$ | $\ce{O=C=O}$; 2 lone pairs on each O | 2 double |
| $\ce{N2}$ | $\ce{N#N}$; 1 lone pair on each N | 1 triple |

A **coordinate (dative) bond** is a covalent bond in which both shared electrons come from the same atom. In $\ce{NH4+}$ the lone pair on nitrogen is shared with an $\ce{H+}$ ion, and in the adduct $\ce{H3N->BF3}$ the nitrogen lone pair fills boron's incomplete octet. Once formed, a coordinate bond is just a covalent bond: the four N–H bonds in $\ce{NH4+}$ are identical.

**The orbital view (JEE Advanced).** Lewis's shared pair has a quantum-mechanical meaning. A covalent bond forms when a half-filled atomic orbital on one atom **overlaps** a half-filled orbital on the other, and the two electrons, with opposite spins, occupy the region of overlap between the nuclei. The greater the overlap, the stronger the bond. You will develop this picture in *Valence bond theory and hybridisation*.`,
      },
      {
        kind: "concept",
        id: "drawing-lewis-structures",
        title: "Drawing Lewis structures and assigning formal charge",
        markdown: md`Follow these steps for any molecule or ion:

1. **Count the valence electrons** of all atoms. Add one electron for each negative charge; subtract one for each positive charge.
2. **Choose the central atom**: usually the least electronegative atom other than H (hydrogen is always terminal).
3. **Join every outer atom to the central atom by a single bond** (2 electrons each).
4. **Complete the octets of the outer atoms** with lone pairs, then put any remaining electrons on the central atom.
5. **If the central atom is short of an octet**, convert lone pairs on outer atoms into multiple bonds.

**Formal charge.** To compare possible structures, give each atom *all* its lone-pair electrons and *half* of every shared pair:

$$\text{FC} = V - L - \tfrac{1}{2}B$$

where $V$ is the number of valence electrons of the free atom, $L$ the number of non-bonding electrons on it, and $B$ the number of electrons in its bonds. The formal charges always add up to the overall charge of the species.

**Choosing the best structure.** When several structures are possible, prefer the one that has

- the smallest formal charges (zero on every atom, if possible);
- no like charges on adjacent atoms;
- any negative formal charge on the **more electronegative** atom.

Formal charge is bookkeeping, not the real charge distribution: it pretends that every bond is shared exactly equally.`,
      },
      {
        kind: "example",
        id: "example-carbonate",
        title: "Worked example: the carbonate ion",
        problem: md`Draw a Lewis structure for the carbonate ion, $\ce{CO3^2-}$, and find the formal charge on every atom.`,
        solution: md`**Step 1. Valence electrons.** C has 4, each O has 6, and the $2-$ charge adds 2:

$$4 + 3(6) + 2 = 24\ \text{electrons} = 12\ \text{pairs}.$$

**Step 2. Central atom.** Carbon is less electronegative than oxygen, so C is central.

**Step 3. Single bonds.** Three C–O bonds use 3 pairs, leaving 9 pairs.

**Step 4. Outer octets.** Each O needs 3 lone pairs to complete its octet: $3 \times 3 = 9$ pairs. All 12 pairs are now used, but carbon has only 3 bond pairs (6 electrons).

**Step 5. Fix the central octet.** Turn one lone pair on one oxygen into a second C–O bond. Now C has 4 bond pairs (8 electrons). The structure has one $\ce{C=O}$ (that O keeps 2 lone pairs) and two $\ce{C-O}$ (each of those O atoms has 3 lone pairs).

**Formal charges:**

| Atom | $V$ | $L$ | $B$ | $\text{FC} = V - L - \tfrac12 B$ |
|---|---|---|---|---|
| C | 4 | 0 | 8 | $4 - 0 - 4 = 0$ |
| O (double-bonded) | 6 | 4 | 4 | $6 - 4 - 2 = 0$ |
| O (single-bonded), each | 6 | 6 | 2 | $6 - 6 - 1 = -1$ |

Check: $0 + 0 + 2(-1) = -2$, the charge of the ion. ✓

The double bond could have been drawn to any of the three oxygens, so one Lewis structure cannot describe the ion fully. Experiment shows that all three C–O bonds are equal; this is the idea of **resonance**, treated later in the chapter.`,
      },
      {
        kind: "concept",
        id: "octet-limitations",
        title: "Where the octet rule fails",
        markdown: md`The octet rule is a useful guide, not a law. It fails in three kinds of species.

**1. Incomplete octet of the central atom.** Elements with fewer than four valence electrons often form compounds with fewer than eight electrons around them:

| Species | Electrons around the central atom |
|---|---|
| $\ce{LiCl}$ (covalent description) | 2 around Li |
| $\ce{BeCl2}$ (gas-phase molecule) | 4 around Be |
| $\ce{BF3}$, $\ce{BCl3}$, $\ce{AlCl3}$ (monomer) | 6 around B or Al |

Such molecules are electron-deficient and readily accept a lone pair, as in $\ce{H3N->BF3}$.

**2. Odd-electron molecules.** A molecule with an odd total number of electrons cannot give every atom an octet. Examples: $\ce{NO}$ (11 valence electrons) and $\ce{NO2}$ (17 valence electrons).

**3. Expanded octet.** Elements of period 3 and beyond have vacant $3d$ orbitals in the same shell and can hold more than eight electrons around the central atom:

| Species | Electrons around the central atom |
|---|---|
| $\ce{PCl5}$ | 10 |
| $\ce{SF6}$ | 12 |
| $\ce{IF7}$ | 14 |

Period-2 elements (B to F) have no $2d$ orbitals, which is why $\ce{NCl5}$ does not exist although $\ce{PCl5}$ does.

**Other shortcomings.** The octet rule says nothing about the *shape* of a molecule, it does not explain why some noble gases form compounds such as $\ce{XeF2}$ and $\ce{XeF4}$, and it gives no account of bond energies. These gaps are filled by VSEPR theory, valence bond theory and molecular orbital theory.`,
      },
      {
        kind: "check",
        id: "check-odd-electron",
        title: "Quick check",
        prompt: md`Which of the following is an odd-electron molecule?`,
        options: [
          { id: "A", text: md`$\ce{CO}$` },
          { id: "B", text: md`$\ce{NO}$` },
          { id: "C", text: md`$\ce{N2O}$` },
          { id: "D", text: md`$\ce{CO2}$` },
        ],
        correctOptionId: "B",
        explanation: md`Add up the valence electrons. $\ce{CO}$: $4 + 6 = 10$; $\ce{NO}$: $5 + 6 = 11$; $\ce{N2O}$: $2(5) + 6 = 16$; $\ce{CO2}$: $4 + 2(6) = 16$. Only $\ce{NO}$ has an odd total, so one of its atoms must be left without an octet.`,
      },
      {
        kind: "example",
        id: "example-choosing-structure",
        title: "Worked example: using formal charge to choose a structure",
        problem: md`Two Lewis structures can be drawn for carbon dioxide in which every atom has an octet: (I) $\ce{O=C=O}$ and (II) $\ce{O#C-O}$. Use formal charges to decide which is the better description.`,
        solution: md`Both structures have $4 + 2(6) = 16$ valence electrons.

**Structure I, $\ce{O=C=O}$.** Each O has 2 lone pairs.

- C: $4 - 0 - \tfrac12(8) = 0$
- each O: $6 - 4 - \tfrac12(4) = 0$

**Structure II, $\ce{O#C-O}$.** The triply bonded O has 1 lone pair; the singly bonded O has 3 lone pairs.

- C: $4 - 0 - \tfrac12(8) = 0$
- O (triple bond): $6 - 2 - \tfrac12(6) = +1$
- O (single bond): $6 - 6 - \tfrac12(2) = -1$

Both sets add to zero, as they must for a neutral molecule. Structure I has zero formal charge on every atom, while structure II separates charge and puts a positive formal charge on oxygen, a very electronegative atom. **Structure I is the better description**, in agreement with the two equal C–O bond lengths (116 pm) found by experiment.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Atoms combine to reach a noble-gas configuration: an octet ($ns^2np^6$), or a duplet for H, Li and Be.
- **Kossel (ionic bond):** electron transfer from an electropositive metal to an electronegative non-metal gives ions held by electrostatic attraction. Charges must balance, as in $\ce{Mg3N2}$.
- **Lewis (covalent bond):** atoms share electron pairs; single, double and triple bonds share 1, 2 and 3 pairs. In a coordinate bond both electrons come from one atom. In the orbital picture, the shared pair occupies the overlap of two half-filled orbitals.
- **Lewis structures:** count valence electrons (adjust for charge), pick the central atom, place single bonds, complete outer octets, then form multiple bonds if the centre is short.
- **Formal charge** $\text{FC} = V - L - \tfrac12 B$; the formal charges sum to the overall charge. Prefer small formal charges, with any negative charge on the more electronegative atom.
- **Octet rule fails** for incomplete octets ($\ce{BF3}$, $\ce{BeCl2}$), odd-electron molecules ($\ce{NO}$, $\ce{NO2}$) and expanded octets ($\ce{PCl5}$, $\ce{SF6}$); it also says nothing about shape or bond energy.`,
      },
    ],
  },
  notes: md`## Kossel-Lewis approach

### Octet rule
Atoms lose, gain or share electrons to reach the eight-electron $ns^2np^6$ configuration of a noble gas. H, Li and Be aim for the helium **duplet**. Only valence electrons take part; a Lewis symbol shows them as dots.

### Ionic (electrovalent) bond — Kossel
- Electron **transfer** from a metal (low ionisation enthalpy) to a non-metal (high electron affinity); the ions attract electrostatically.
- Electrovalency $=$ number of electrons lost or gained.
- Balance the charges: $\ce{Mg3N2}$ involves $3 \times 2 = 2 \times 3 = 6$ electrons transferred per formula unit.
- An ionic solid is a lattice of ions, not a collection of molecules.

### Covalent bond — Lewis
- Electron **sharing**: 1, 2 or 3 shared pairs give single, double or triple bonds.
- **Coordinate bond:** both electrons from one atom ($\ce{NH4+}$, $\ce{H3N->BF3}$); once formed it is identical to any other covalent bond.
- Orbital picture: a covalent bond is the overlap of two half-filled orbitals holding two electrons of opposite spin.

### Drawing a Lewis structure
1. Total valence electrons; add 1 per negative charge, subtract 1 per positive charge.
2. Least electronegative atom (not H) in the centre.
3. Single bonds to the centre; complete outer octets with lone pairs.
4. Remaining electrons on the centre; make multiple bonds if the centre lacks an octet.

### Formal charge
$$\text{FC} = V - L - \tfrac{1}{2}B$$
The formal charges add up to the charge on the species. Best structure: smallest formal charges, no like charges side by side, negative charge on the more electronegative atom. Examples: $\ce{O3}$ has $0, +1, -1$ (end, centre, end); in $\ce{CO}$ with a triple bond, C is $-1$ and O is $+1$.

### Exceptions to the octet rule
| Type | Examples |
|---|---|
| Incomplete octet | $\ce{LiCl}$, $\ce{BeCl2}$ (4 e), $\ce{BF3}$, $\ce{BCl3}$, $\ce{AlCl3}$ (6 e) |
| Odd-electron molecules | $\ce{NO}$, $\ce{NO2}$ |
| Expanded octet (period 3 onwards) | $\ce{PCl5}$ (10 e), $\ce{SF6}$ (12 e), $\ce{IF7}$ (14 e) |

The rule also cannot explain molecular shape, noble-gas compounds ($\ce{XeF2}$) or bond energies.

### Common mistakes
- Forgetting to add or subtract electrons for the charge of an ion.
- Treating formal charge as the actual charge on an atom.
- Calling $\ce{PCl5}$ "electron-deficient": it has an expanded octet; $\ce{BF3}$ is the electron-deficient one.
- Expecting an expanded octet for N or O: period-2 atoms have no $d$ orbitals in the valence shell.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-kossel-p1",
      subtopic: "octet-limitations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In which of the following molecules does the central atom have an **incomplete** octet?`,
      options: [
        { id: "A", text: md`$\ce{PCl5}$` },
        { id: "B", text: md`$\ce{NCl3}$` },
        { id: "C", text: md`$\ce{BF3}$` },
        { id: "D", text: md`$\ce{SF6}$` },
      ],
      correct: "C",
      hints: [
        "Count the electrons around the central atom: two for every bond plus two for every lone pair.",
        "Boron has only three valence electrons, and each one is used in a B–F bond.",
      ],
      solution: md`Count the electrons in the valence shell of the central atom:

- $\ce{PCl5}$: 5 P–Cl bonds, so $10$ electrons (expanded octet).
- $\ce{NCl3}$: 3 N–Cl bonds and 1 lone pair, so $8$ electrons (octet).
- $\ce{BF3}$: 3 B–F bonds and no lone pair, so only $6$ electrons (**incomplete octet**).
- $\ce{SF6}$: 6 S–F bonds, so $12$ electrons (expanded octet).

The answer is $\ce{BF3}$. Its electron deficiency is why it accepts a lone pair from $\ce{NH3}$ to form $\ce{H3N->BF3}$.`,
      commonMistakes: [
        md`Choosing $\ce{PCl5}$ or $\ce{SF6}$: they also break the octet rule, but by having **more** than eight electrons around the central atom.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-kossel-p2",
      subtopic: "ionic-and-covalent",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      stem: md`Magnesium burns in nitrogen to form the ionic compound magnesium nitride, in which every ion has a noble-gas configuration. How many electrons are transferred from magnesium to nitrogen in forming **one formula unit** of the compound?`,
      answer: 6,
      hints: [
        md`Which ions do Mg ($\ce{[Ne] 3s^2}$) and N ($\ce{[He] 2s^2 2p^3}$) form to reach a noble-gas configuration?`,
        md`Mg forms $\ce{Mg^2+}$ and N forms $\ce{N^3-}$. Balance the charges to get the formula, then count electrons.`,
      ],
      solution: md`Magnesium loses its two $3s$ electrons: $\ce{Mg -> Mg^2+ + 2e-}$. Nitrogen gains three electrons to complete its octet: $\ce{N + 3e- -> N^3-}$.

For electrical neutrality, $3 \times (+2) = 2 \times (-3)$, so the formula is $\ce{Mg3N2}$.

Electrons transferred per formula unit $= 3 \times 2 = 6$ (lost by the three Mg atoms) $= 2 \times 3 = 6$ (gained by the two N atoms).

**Answer: 6.**`,
      commonMistakes: [
        "Answering 2 or 3, the electrons lost by one Mg atom or gained by one N atom, instead of the total per formula unit.",
        md`Writing the formula as $\ce{MgN}$ or $\ce{Mg2N3}$ by not balancing the charges.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-kossel-p3",
      subtopic: "lewis-structures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Ozone, $\ce{O3}$, is a bent molecule. In one of its Lewis structures the central O atom forms a double bond to one terminal O atom and a single bond to the other, and every atom has an octet. What are the formal charges on the three atoms, in the order (double-bonded terminal O, central O, single-bonded terminal O)?`,
      options: [
        { id: "A", text: md`$0,\ 0,\ 0$` },
        { id: "B", text: md`$-1,\ +2,\ -1$` },
        { id: "C", text: md`$0,\ -1,\ +1$` },
        { id: "D", text: md`$0,\ +1,\ -1$` },
      ],
      correct: "D",
      hints: [
        md`There are $3 \times 6 = 18$ valence electrons. After placing the bonds and completing octets, count the lone pairs on each O.`,
        md`Central O: one lone pair and 3 bond pairs. Use $\text{FC} = V - L - \tfrac12 B$ for each atom.`,
      ],
      solution: md`With $18$ valence electrons and a double plus a single bond (3 bond pairs, 6 electrons), the remaining 12 electrons form 6 lone pairs arranged to give every atom an octet:

| Atom | Lone pairs | $L$ | $B$ | $\text{FC} = 6 - L - \tfrac12 B$ |
|---|---|---|---|---|
| Terminal O (double bond) | 2 | 4 | 4 | $6 - 4 - 2 = 0$ |
| Central O | 1 | 2 | 6 | $6 - 2 - 3 = +1$ |
| Terminal O (single bond) | 3 | 6 | 2 | $6 - 6 - 1 = -1$ |

Check: $0 + 1 - 1 = 0$ for the neutral molecule. ✓ The formal charges are $0, +1, -1$.`,
      commonMistakes: [
        "Choosing 0, 0, 0 because ozone is neutral: the formal charges must add to zero, but they need not each be zero.",
        "Choosing 0, −1, +1: the central oxygen has three shared pairs and only one lone pair, so it owns fewer electrons than a free O atom and is positive.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-kossel-p4",
      subtopic: "lewis-structures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`Draw a Lewis structure of nitric acid, $\ce{HNO3}$, in which H is bonded to an oxygen atom, N is the central atom, and every atom other than H has an octet. What is the **total number of lone pairs** on all the atoms in this structure?`,
      answer: 7,
      hints: [
        md`Total valence electrons $= 1 + 5 + 3(6) = 24$, i.e. 12 pairs. Lone pairs $=$ total pairs $-$ bond pairs.`,
        md`The skeleton is H–O–N with two more O atoms on N. For N to have an octet it needs one N=O double bond. Count the bond pairs.`,
      ],
      solution: md`**Valence electrons:** $1 + 5 + 3 \times 6 = 24$, i.e. $12$ pairs.

**Bonds:** O–H (1 pair), O–N (1 pair), N=O (2 pairs) and N–O (1 pair). That is $5$ bond pairs, and nitrogen has 4 bond pairs, an octet.

**Lone pairs:** $12 - 5 = 7$. They sit as follows: 2 on the O of the O–H group, 2 on the double-bonded O, 3 on the single-bonded terminal O, and none on N. (Formal charges: N is $+1$ and the single-bonded terminal O is $-1$.)

**Answer: 7.** Moving the double bond to the other terminal oxygen gives an equivalent structure with the same count.`,
      commonMistakes: [
        "Forgetting the hydrogen's electron in the total, which gives 23 electrons and an impossible half pair.",
        "Using only single bonds from N, which gives 8 lone pairs but leaves N with just six electrons.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-kossel-p5",
      subtopic: "lewis-structures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Three Lewis structures, each with an octet on every atom, can be drawn for the cyanate ion, $\ce{OCN-}$ (atom order O–C–N):

- I: $\ce{O=C=N}$, with the charge of the ion carried in the lone pairs
- II: $\ce{O-C#N}$
- III: $\ce{O#C-N}$

Using formal charges, which structure is expected to contribute **most** to the actual structure of the ion?`,
      options: [
        { id: "A", text: "Structure I, in which the formal charges on O, C and N are 0, 0 and −1" },
        { id: "B", text: "Structure II, in which the formal charges on O, C and N are −1, 0 and 0" },
        { id: "C", text: "Structure III, in which the formal charges on O, C and N are +1, 0 and −2" },
        { id: "D", text: "Structures I and II contribute equally, because each has a single formal charge of −1" },
      ],
      correct: "B",
      hints: [
        md`The ion has $6 + 4 + 5 + 1 = 16$ valence electrons. Work out the lone pairs on O and N in each structure, then the formal charges.`,
        "When two structures have equally small formal charges, the better one puts the negative charge on the more electronegative atom. Which is more electronegative, O or N?",
      ],
      solution: md`Each structure has 4 bond pairs and 4 lone pairs (16 electrons), and C has no lone pair, so its formal charge is $4 - 0 - 4 = 0$ in all three.

| Structure | Lone pairs (O, N) | FC on O | FC on N |
|---|---|---|---|
| I, $\ce{O=C=N}$ | 2, 2 | $6 - 4 - 2 = 0$ | $5 - 4 - 2 = -1$ |
| II, $\ce{O-C#N}$ | 3, 1 | $6 - 6 - 1 = -1$ | $5 - 2 - 3 = 0$ |
| III, $\ce{O#C-N}$ | 1, 3 | $6 - 2 - 3 = +1$ | $5 - 6 - 1 = -2$ |

Each row sums to $-1$, the ion's charge. ✓

Structure III has large formal charges and a positive charge on oxygen, so it is the least important. Structures I and II both have just one formal charge of $-1$; in II it sits on **oxygen**, which is more electronegative than nitrogen and holds negative charge better. **Structure II contributes most.**`,
      commonMistakes: [
        "Choosing D: equal magnitudes of formal charge do not mean equal contributions; the location of the negative charge matters.",
        "Choosing A because it has no triple bond: the number of multiple bonds is not a criterion.",
      ],
    },
  ],
};
