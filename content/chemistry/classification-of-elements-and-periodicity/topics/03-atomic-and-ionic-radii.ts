import { md, type TopicContent } from "../../../types";

export const atomicAndIonicRadii: TopicContent = {
  slug: "atomic-and-ionic-radii",
  name: "Atomic and ionic radii",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "atomic and ionic radii",
    jee_advanced: "atomic radius, ionic radius",
  },
  prerequisites: ["s-p-d-f-blocks"],
  subtopics: [
    { slug: "types-of-radius", name: "Covalent, metallic and van der Waals radii" },
    { slug: "trends", name: "Trends across periods and down groups" },
    { slug: "ionic-radii", name: "Ionic radii and isoelectronic species" },
    { slug: "anomalies", name: "Poor shielding: Ga and the lanthanoid contraction" },
  ],
  objectives: [
    "Distinguish covalent, metallic, van der Waals and ionic radii and estimate a bond length from covalent radii.",
    "Explain the trends in atomic radius across a period and down a group using effective nuclear charge and shielding.",
    "Arrange ions, including isoelectronic species, in order of size and justify the order.",
    "Explain why Ga is smaller than Al and why Zr and Hf have almost equal radii.",
  ],
  misconceptions: [
    "Comparing a noble gas's van der Waals radius with its neighbours' covalent radii and concluding that size increases at the end of a period.",
    "Thinking that more electrons always means a bigger particle: in an isoelectronic series every species has the same number of electrons, and the one with the most protons is the smallest.",
    "Believing an anion is larger than its atom because the nucleus has changed: the nuclear charge is the same, but the extra electron increases repulsion and shielding, so the cloud expands.",
    "Expecting radius to increase smoothly down every group: Ga is smaller than Al, and Hf is about the same size as Zr, because d and f electrons shield poorly.",
  ],
  keyFormulas: [
    { latex: String.raw`r_{\text{cov}}(\text{A}) = \tfrac12\, d(\text{A–A})`, description: "Covalent radius from a homonuclear single-bond length" },
    { latex: String.raw`d(\text{A–B}) \approx r_{\text{A}} + r_{\text{B}}`, description: "Additivity estimate of a single-bond length (polar bonds are shorter)" },
    { latex: String.raw`Z_{\text{eff}} = Z - \sigma`, description: "Effective nuclear charge felt by an electron; σ is the shielding constant" },
  ],
  lesson: {
    title: "Atomic and Ionic Radii",
    overview: md`How big is an atom? An electron cloud has no sharp edge, so a radius is always defined through a distance we can measure: between two bonded nuclei, between neighbouring atoms in a metal, or between ions in a crystal. In this lesson you will learn which radius is meant in each case, why atoms shrink across a period and grow down a group, how to rank ions by size, and the two famous anomalies caused by poorly shielding d and f electrons.`,
    sections: [
      {
        kind: "concept",
        id: "types-of-radius",
        title: "Which radius? Covalent, metallic and van der Waals",
        markdown: md`Internuclear distances are measured precisely by X-ray diffraction or spectroscopy. A radius is obtained by sharing such a distance between the two atoms.

- **Covalent radius:** half the distance between the nuclei of two identical atoms joined by a **single covalent bond**. The Cl–Cl bond length is $198\ \text{pm}$, so $r_{\text{cov}}(\text{Cl}) = 99\ \text{pm}$.
- **Metallic radius:** half the distance between neighbouring nuclei in a metallic crystal. In copper metal that distance is $256\ \text{pm}$, so $r_{\text{met}}(\text{Cu}) = 128\ \text{pm}$.
- **Van der Waals radius:** half the distance between the nuclei of two identical atoms in **neighbouring molecules** (or noble-gas atoms) that are touching but not bonded.

For the same element,

$$r_{\text{van der Waals}} > r_{\text{metallic}} > r_{\text{covalent}}.$$

Bonded atoms overlap, so their nuclei are closer than those of atoms that merely touch. For chlorine, the covalent radius is $99\ \text{pm}$ but the van der Waals radius is about $175\ \text{pm}$.

**Additivity.** Covalent radii are roughly additive: the A–B single-bond length is close to $r_{\text{A}} + r_{\text{B}}$. Polar bonds come out somewhat **shorter** than this estimate, because the partial charges attract each other.

**A trap in data tables.** Noble gases form no ordinary covalent bonds, so tables quote their **van der Waals** radii. That is why argon appears much larger than chlorine. Compare like with like: atomic size does not jump up at the end of a period.`,
      },
      {
        kind: "concept",
        id: "trends",
        title: "Trends: effective nuclear charge and shielding",
        markdown: md`The size of an atom is set by its outermost electrons, and two things control how tightly they are held.

- **Effective nuclear charge** $Z_{\text{eff}} = Z - \sigma$: the actual nuclear charge $Z$ minus the shielding $\sigma$ provided by the other electrons, mainly those in inner shells.
- **Principal quantum number** $n$ of the valence shell: a higher shell is, on average, farther from the nucleus.

**Across a period** ($n$ fixed), each step adds one proton and one electron to the **same** shell. Electrons in the same shell shield each other poorly, so $Z_{\text{eff}}$ rises steadily and the cloud is pulled in. Atomic radius **decreases** from left to right:

| Period 2 | Li | Be | B | C | N | O | F |
|---|---|---|---|---|---|---|---|
| Atomic radius (pm) | 152 | 111 | 88 | 77 | 74 | 66 | 64 |

(Li and Be are metallic radii, the rest covalent radii.)

**Down a group** each element adds a **new shell**. $Z_{\text{eff}}$ for the valence electrons changes only slowly, because the extra protons are largely shielded by the extra inner electrons, but $n$ increases by one each time. Atomic radius **increases** down a group:

| Group 1 | Li | Na | K | Rb | Cs |
|---|---|---|---|---|---|
| Metallic radius (pm) | 152 | 186 | 231 | 244 | 262 |

The general picture: the smallest atoms are at the top right of the table, the largest at the bottom left.`,
      },
      {
        kind: "concept",
        id: "ionic-radii",
        title: "Ionic radii and isoelectronic species",
        markdown: md`Ionic radii are found by sharing the measured cation–anion distances in ionic crystals between the two ions.

**Cations are smaller than their atoms.** Removing electrons often empties the outer shell completely (Na, $[\text{Ne}]\,3s^1$, becomes $\ce{Na+}$, $[\text{Ne}]$). Even when it does not, the same nuclear charge now holds fewer electrons, so each is pulled in more strongly. Sodium shrinks from $186\ \text{pm}$ (atom) to about $102\ \text{pm}$ ($\ce{Na+}$). The higher the charge, the smaller the ion: $\ce{Fe} > \ce{Fe^2+} > \ce{Fe^3+}$.

**Anions are larger than their atoms.** The nuclear charge is unchanged, but the added electrons increase electron–electron repulsion and shielding, so the cloud expands. Fluorine grows from $64\ \text{pm}$ (covalent) to about $133\ \text{pm}$ ($\ce{F-}$).

**Isoelectronic species** have the same number of electrons. In such a series the only thing that changes is the nuclear charge, so **the more protons, the smaller the species**. For the ten-electron series:

| Species | $\ce{N^3-}$ | $\ce{O^2-}$ | $\ce{F-}$ | $\ce{Ne}$ | $\ce{Na+}$ | $\ce{Mg^2+}$ | $\ce{Al^3+}$ |
|---|---|---|---|---|---|---|---|
| Protons | 7 | 8 | 9 | 10 | 11 | 12 | 13 |

$$\ce{N^3-} > \ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+} > \ce{Al^3+}.$$

(Ne is left out of the size ranking because its radius is a van der Waals radius, not an ionic one.)`,
      },
      {
        kind: "example",
        id: "example-isoelectronic",
        title: "Worked example: ranking ions by size",
        problem: md`Arrange $\ce{K+}$, $\ce{Ca^2+}$, $\ce{Cl-}$ and $\ce{S^2-}$ in order of increasing ionic radius, and explain the order.`,
        solution: md`Count the electrons:

| Ion | Protons | Electrons |
|---|---|---|
| $\ce{S^2-}$ | 16 | 18 |
| $\ce{Cl-}$ | 17 | 18 |
| $\ce{K+}$ | 19 | 18 |
| $\ce{Ca^2+}$ | 20 | 18 |

All four have 18 electrons (the argon configuration), so they are isoelectronic. The same 18 electrons are held by 16, 17, 19 and 20 protons. The more protons, the stronger the pull on each electron and the smaller the ion:

$$\ce{Ca^2+} < \ce{K+} < \ce{Cl-} < \ce{S^2-}.$$

For an isoelectronic series, ranking by nuclear charge is enough. You do not need to look up the radii (about 100, 138, 181 and 184 pm respectively).`,
      },
      {
        kind: "concept",
        id: "anomalies",
        title: "Anomalies from poor shielding: gallium and the lanthanoid contraction",
        markdown: md`Shielding power falls in the order $s > p > d > f$. A $d$ or $f$ electron spends little time close to the nucleus, so it hides very little nuclear charge from the electrons outside it.

**Gallium is smaller than aluminium.** Going from Al ($Z = 13$) to Ga ($Z = 31$) adds 18 protons, but ten of the added electrons are $3d$ electrons, which shield poorly. The $4s$ and $4p$ electrons of Ga therefore feel a larger $Z_{\text{eff}}$ than expected, and gallium (atomic radius $135\ \text{pm}$) is slightly **smaller** than aluminium ($143\ \text{pm}$). The group 13 order is

$$\text{B}\ (85) < \text{Ga}\ (135) < \text{Al}\ (143) < \text{In}\ (167) < \text{Tl}\ (170)\ \text{pm}.$$

**Lanthanoid contraction.** Across the 14 lanthanoids, electrons enter the $4f$ subshell. Their shielding is so poor that the radius shrinks steadily from La to Lu. As a result, the elements of the third transition series (Hf, Ta, W, ...) are almost exactly the size of the second-series elements above them:

$$r(\text{Zr}) = 160\ \text{pm}, \qquad r(\text{Hf}) = 159\ \text{pm}.$$

Zr and Hf are so alike in size and chemistry that they occur together in minerals and are very hard to separate. The same poor shielding explains why In and Tl differ by only $3\ \text{pm}$.`,
      },
      {
        kind: "example",
        id: "example-bond-length",
        title: "Worked example: estimating a bond length",
        problem: md`The C–C bond length in diamond is $154\ \text{pm}$ and the Br–Br bond length in bromine is $228\ \text{pm}$. Estimate the C–Br bond length in $\ce{CH3Br}$.`,
        solution: md`Covalent radius $=$ half the homonuclear single-bond length:

$$r_{\text{C}} = \frac{154}{2} = 77\ \text{pm}, \qquad r_{\text{Br}} = \frac{228}{2} = 114\ \text{pm}.$$

By additivity,

$$d(\text{C–Br}) \approx r_{\text{C}} + r_{\text{Br}} = 77 + 114 = 191\ \text{pm}.$$

The measured value is about $194\ \text{pm}$, close to the estimate. Additivity works best when the two atoms have similar electronegativities, as C and Br roughly do. For a very polar bond the real length is noticeably shorter than the sum.`,
      },
      {
        kind: "check",
        id: "check-largest",
        title: "Quick check",
        prompt: md`Which of these has the largest radius: $\ce{Na}$, $\ce{Na+}$, $\ce{Mg}$ or $\ce{Mg^2+}$?`,
        options: [
          { id: "A", text: md`$\ce{Na}$` },
          { id: "B", text: md`$\ce{Na+}$` },
          { id: "C", text: md`$\ce{Mg}$` },
          { id: "D", text: md`$\ce{Mg^2+}$` },
        ],
        correctOptionId: "A",
        explanation: md`Na and Mg both have their outermost electrons in $n = 3$, and Na has the lower nuclear charge, so Na is larger ($186$ versus $160\ \text{pm}$). Both cations have lost the whole third shell ($[\text{Ne}]$ configuration), so they are much smaller than either atom.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Covalent radius $= \tfrac12 d(\text{A–A})$; metallic radius $= \tfrac12$ nearest-neighbour distance; van der Waals radius $= \tfrac12$ distance between non-bonded neighbours. $r_{\text{vdW}} > r_{\text{met}} > r_{\text{cov}}$.
- Bond length $\approx r_{\text{A}} + r_{\text{B}}$; polar bonds are shorter than this.
- Across a period, radius decreases ($Z_{\text{eff}}$ rises, same shell). Down a group, radius increases (new shell).
- Cations are smaller than their atoms, anions larger. Higher positive charge means a smaller ion.
- Isoelectronic species: more protons means smaller size, e.g. $\ce{N^3-} > \ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+} > \ce{Al^3+}$.
- Poor shielding by d and f electrons: Ga < Al; Zr ≈ Hf (lanthanoid contraction).
- Noble-gas radii in tables are van der Waals radii; do not compare them with covalent radii.`,
      },
    ],
  },
  notes: md`## Atomic and ionic radii

### Definitions
- **Covalent radius:** $\tfrac12$ the single-bond length between two identical atoms. Cl–Cl $= 198\ \text{pm}$ gives $r(\text{Cl}) = 99\ \text{pm}$.
- **Metallic radius:** $\tfrac12$ the nearest-neighbour distance in the metal.
- **Van der Waals radius:** $\tfrac12$ the distance between identical non-bonded atoms in contact (used for noble gases).
- **Ionic radius:** a share of the cation–anion distance in an ionic crystal.
- For one element: $r_{\text{vdW}} > r_{\text{met}} > r_{\text{cov}}$.
- Additivity: $d(\text{A–B}) \approx r_{\text{A}} + r_{\text{B}}$, shorter for polar bonds.

### Trends
$$Z_{\text{eff}} = Z - \sigma$$
- Across a period: same valence shell, $Z_{\text{eff}}$ increases, so radius **decreases**. Period 2 (pm): Li 152, Be 111, B 88, C 77, N 74, O 66, F 64.
- Down a group: new shell each time, so radius **increases**. Group 1 (pm): Li 152, Na 186, K 231, Rb 244, Cs 262.

### Ions
- Cation < parent atom; anion > parent atom.
- Same element: higher positive charge means a smaller ion, so $\ce{Fe} > \ce{Fe^2+} > \ce{Fe^3+}$.
- Isoelectronic species: size decreases as the number of protons increases.
  - 10 electrons: $\ce{N^3-} > \ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+} > \ce{Al^3+}$
  - 18 electrons: $\ce{S^2-} > \ce{Cl-} > \ce{K+} > \ce{Ca^2+}$

### Anomalies (shielding $s > p > d > f$)
- Ga (135 pm) < Al (143 pm): poor shielding by the ten $3d$ electrons. Group 13 order: B < Ga < Al < In < Tl.
- **Lanthanoid contraction:** the poor shielding of $4f$ electrons makes 5d-series elements nearly the same size as the 4d elements above them: Zr 160 pm, Hf 159 pm.

### Common mistakes
- Comparing a noble gas's van der Waals radius with covalent radii.
- Ranking isoelectronic ions by charge magnitude instead of by nuclear charge.
- Assuming a smooth increase down groups 13 and 4 to 6.
- Forgetting that additivity overestimates the length of polar bonds.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-radii-p1",
      subtopic: "ionic-radii",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following species has the largest radius?`,
      options: [
        { id: "A", text: md`$\ce{Mg^2+}$` },
        { id: "B", text: md`$\ce{Na+}$` },
        { id: "C", text: md`$\ce{F-}$` },
        { id: "D", text: md`$\ce{O^2-}$` },
      ],
      correct: "D",
      hints: [
        "Count the electrons in each species. What do you notice?",
        "In an isoelectronic series, the species with the fewest protons is the largest.",
      ],
      solution: md`All four species have 10 electrons: they are isoelectronic. Their nuclear charges are O 8, F 9, Na 11 and Mg 12. With the same number of electrons, the species with the smallest nuclear charge holds its electrons least tightly and is the largest:

$$\ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+}.$$

So $\ce{O^2-}$ (about $140\ \text{pm}$) is the largest.`,
      commonMistakes: ["Choosing Mg²⁺ because magnesium is the largest of the four atoms, forgetting that the ions all have the neon configuration."],
    },
    {
      key: "classification-of-elements-and-periodicity-radii-p2",
      subtopic: "ionic-radii",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which of the following orders of size is correct?`,
      options: [
        { id: "A", text: md`$\ce{Cl} > \ce{Cl-}$` },
        { id: "B", text: md`$\ce{Fe} > \ce{Fe^2+} > \ce{Fe^3+}$` },
        { id: "C", text: md`$\ce{Mg^2+} > \ce{Na+}$` },
        { id: "D", text: md`$\ce{Li} > \ce{Na}$` },
      ],
      correct: "B",
      hints: [
        "For the same element, how does removing electrons change the pull on those that remain?",
        "Compare atoms of the same group by the number of shells.",
      ],
      solution: md`- **A — incorrect.** An anion is larger than its atom: the added electron increases repulsion and shielding while the nuclear charge stays the same.
- **B — correct.** The same 26 protons hold 26, 24 and 23 electrons. Fewer electrons means each is held more strongly, so the size falls as the positive charge rises.
- **C — incorrect.** $\ce{Mg^2+}$ and $\ce{Na+}$ are isoelectronic (10 electrons), and Mg has more protons, so $\ce{Mg^2+}$ is smaller.
- **D — incorrect.** Na has one more shell than Li, so Na is larger.`,
      commonMistakes: ["Choosing C by reasoning that a higher charge makes an ion bigger."],
    },
    {
      key: "classification-of-elements-and-periodicity-radii-p3",
      subtopic: "types-of-radius",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 216.5,
      tolerance: 1,
      unit: "pm",
      stem: md`The Si–Si bond length in crystalline silicon is $235\ \text{pm}$ and the Cl–Cl bond length in chlorine is $198\ \text{pm}$. Using the additivity of covalent radii, estimate the Si–Cl bond length in pm, to one decimal place.`,
      hints: [
        "A covalent radius is half the bond length between two identical atoms.",
        md`$r_{\text{Si}} = 235/2$ and $r_{\text{Cl}} = 198/2$. Add them.`,
      ],
      solution: md`$$r_{\text{Si}} = \frac{235}{2} = 117.5\ \text{pm}, \qquad r_{\text{Cl}} = \frac{198}{2} = 99\ \text{pm}.$$

$$d(\text{Si–Cl}) \approx 117.5 + 99 = 216.5\ \text{pm}.$$

The measured Si–Cl bond length in $\ce{SiCl4}$ is about $202\ \text{pm}$, noticeably shorter than the estimate, because the Si–Cl bond is quite polar and the partial charges draw the atoms together.`,
      commonMistakes: [
        md`Adding the full bond lengths, $235 + 198 = 433\ \text{pm}$.`,
        md`Taking the whole Si–Si bond length as the radius of silicon: $235 + 99 = 334\ \text{pm}$.`,
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-radii-p4",
      subtopic: "types-of-radius",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A data table lists the radius of chlorine as $99\ \text{pm}$ and that of argon as about $190\ \text{pm}$, even though atomic radius generally decreases across period 3. What is the best explanation?`,
      options: [
        { id: "A", text: "Argon has one more electron shell than chlorine." },
        { id: "B", text: "Argon's outer electrons feel a smaller effective nuclear charge than chlorine's." },
        { id: "C", text: "The value for argon is a van der Waals radius, measured between non-bonded atoms, while the value for chlorine is a covalent radius." },
        { id: "D", text: "Argon's filled octet is unstable and swells to relieve electron repulsion." },
      ],
      correct: "C",
      hints: [
        "Argon forms no ordinary covalent bonds. What distance can be measured to give its radius?",
        "Compare a distance between bonded nuclei with a distance between touching but non-bonded atoms.",
      ],
      solution: md`Argon does not form Ar–Ar bonds, so its radius can only be found from the distance between neighbouring atoms in solid argon, which touch but are not bonded. That gives a **van der Waals** radius. Chlorine's tabulated value is a **covalent** radius, half the Cl–Cl bond length, and bonded atoms overlap. Van der Waals radii are always much larger than covalent radii (chlorine's own van der Waals radius is about $175\ \text{pm}$).

- A is false: Cl and Ar are both in period 3, with valence shell $n = 3$.
- B is false: $Z_{\text{eff}}$ is larger for Ar than for Cl.
- D is false: a filled octet is stable. The comparison is simply unfair.`,
      commonMistakes: ["Choosing B or D and trying to explain a real size increase that does not exist."],
    },
    {
      key: "classification-of-elements-and-periodicity-radii-p5",
      subtopic: "anomalies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following is the correct order of atomic radius for the group 13 elements?`,
      options: [
        { id: "A", text: "B < Al < Ga < In < Tl" },
        { id: "B", text: "B < Ga < Al < In < Tl" },
        { id: "C", text: "B < Ga < Al < Tl < In" },
        { id: "D", text: "Ga < B < Al < In < Tl" },
      ],
      correct: "B",
      hints: [
        md`Between Al and Ga the ten $3d$ electrons are added. How well do d electrons shield?`,
        md`Between In and Tl the fourteen $4f$ electrons are added as well, but Tl still has one more shell.`,
      ],
      solution: md`Atomic radii (pm): B 85, Al 143, Ga 135, In 167, Tl 170.

- **B to Al:** a new shell, so a large increase.
- **Al to Ga:** Ga has a new shell, but it also has ten $3d$ electrons that shield its $4s$ and $4p$ electrons poorly. Its $Z_{\text{eff}}$ is high enough that Ga ends up slightly **smaller** than Al.
- **Ga to In:** normal increase.
- **In to Tl:** the $4f$ and $5d$ electrons shield poorly (the lanthanoid contraction), so Tl is only slightly larger than In. It is still larger.

$$\text{B} < \text{Ga} < \text{Al} < \text{In} < \text{Tl}.$$`,
      commonMistakes: [
        "Choosing A, the simple down-the-group trend, and forgetting the d-block contraction at gallium.",
        "Choosing C by overextending the lanthanoid contraction: it makes Tl only slightly bigger than In, not smaller.",
      ],
    },
  ],
};
