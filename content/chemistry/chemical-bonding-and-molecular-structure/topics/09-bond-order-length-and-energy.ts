import { md, type TopicContent } from "../../../types";

export const bondOrderLengthAndEnergy: TopicContent = {
  slug: "bond-order-length-and-energy",
  name: "Bond order, bond length and bond energy",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "the concept of bond order, bond length and bond energy",
    jee_advanced: "(implied by) Molecular orbital energy diagrams for homonuclear diatomic species (up to Ne2)",
  },
  prerequisites: ["molecular-orbital-theory"],
  subtopics: [
    { slug: "bond-order", name: "Bond order from Lewis structures and MO theory" },
    { slug: "bond-length", name: "Bond length and covalent radius" },
    { slug: "bond-enthalpy", name: "Bond enthalpy and average bond enthalpy" },
    { slug: "comparing-species", name: "Comparing related species" },
  ],
  objectives: [
    "Calculate bond order from a Lewis structure and from a molecular orbital configuration, including fractional bond orders.",
    "Rank related species (such as the O2, N2 and NO families) by bond length, bond enthalpy and stability using bond order and the number of antibonding electrons.",
    "Estimate bond lengths from covalent radii and explain how bond length varies with bond order and atomic size.",
    "Calculate average bond enthalpies from enthalpies of atomisation or formation, and use them to estimate reaction or atomisation enthalpies.",
  ],
  misconceptions: [
    "Assuming that removing an electron always weakens a bond. Removing an antibonding electron (O2 to O2+) raises the bond order and strengthens the bond; removing a bonding electron (N2 to N2+) weakens it.",
    "Treating species with equal bond order as equally stable. N2+ and N2− both have bond order 2.5, but N2− has more electrons in antibonding orbitals and is predicted to be less stable.",
    "Equating the average bond enthalpy in a polyatomic molecule with the energy needed to break any one bond. In water, breaking the first O–H bond takes 502 kJ/mol and the second 427 kJ/mol; 464.5 kJ/mol is only their average.",
    "Comparing bond enthalpies of different elements by bond order alone. F2 and Cl2 both have bond order 1, yet the F–F bond is weaker because of repulsion between lone pairs on the small fluorine atoms.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{Bond order} = \tfrac{1}{2}\left(N_b - N_a\right)`, description: "From the MO configuration: bonding minus antibonding electrons, halved" },
    {
      latex: String.raw`\text{Bond order} \uparrow \;\Rightarrow\; \text{bond length} \downarrow,\ \text{bond enthalpy} \uparrow`,
      description: "For bonds between the same pair of atoms",
    },
    { latex: String.raw`d_{\text{A-B}} \approx r_A + r_B`, description: "Single-bond length estimated from covalent radii (polar bonds are a little shorter)" },
    {
      latex: String.raw`\overline{E}_{\text{A-B}} = \frac{\Delta_a H}{n}`,
      description: "Average bond enthalpy: enthalpy of atomisation divided by the number n of identical bonds (e.g. CH4)",
    },
    {
      latex: String.raw`\Delta_r H \approx \sum E_{\text{bonds broken}} - \sum E_{\text{bonds formed}}`,
      description: "Estimating a reaction enthalpy from bond enthalpies (all species gaseous)",
    },
  ],
  lesson: {
    title: "Bond Order, Bond Length and Bond Energy",
    overview: md`Bond order, bond length and bond enthalpy are three numbers that describe how strong a bond is, and they move together: more bonds between two atoms pull them closer and take more energy to separate. In this lesson you will calculate bond order from Lewis structures and from molecular orbital configurations, learn a quick electron-count rule, see how bond lengths and bond enthalpies are defined and measured, and use these ideas to rank families of related species such as $\ce{O2+}$, $\ce{O2}$, $\ce{O2-}$ and $\ce{O2^2-}$, a favourite theme in JEE papers.`,
    sections: [
      {
        kind: "concept",
        id: "bond-order-two-ways",
        title: "Bond order in two ways",
        markdown: md`**From a Lewis structure**, the bond order is the number of electron pairs shared between two atoms: 1 in $\ce{H2}$, 2 in $\ce{O2}$, 3 in $\ce{N2}$ and $\ce{CO}$. With resonance, it is an average (1.5 in $\ce{O3}$).

**From MO theory**,

$$\text{Bond order} = \tfrac12\left(N_b - N_a\right),$$

where $N_b$ and $N_a$ are the numbers of electrons in bonding and antibonding MOs. This allows fractional values: $\ce{H2+}$ has one bonding electron and bond order $\tfrac12$, so it exists even though it has no electron pair. A bond order of **zero** means the molecule is not stable ($\ce{He2}$, $\ce{Be2}$, $\ce{Ne2}$); any positive value means it can exist.

**A shortcut by electron count.** For diatomic species made from first- and second-period atoms, the bond order depends only on the total number of electrons:

| Total electrons | 2 | 4 | 6 | 8 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bond order | 1 | 0 | 1 | 0 | 1 | 1.5 | 2 | 2.5 | 3 | 2.5 | 2 | 1.5 | 1 | 0.5 | 0 |

(Species with 1, 3, 5, 7 or 9 electrons have bond order 0.5.) The peak is at 14 electrons, where every bonding orbital of the second shell is full and every antibonding one is empty.

It follows that **isoelectronic species have the same bond order**. $\ce{N2}$, $\ce{CO}$, $\ce{NO+}$, $\ce{CN-}$ and $\ce{C2^2-}$ all have 14 electrons and bond order 3; $\ce{F2}$ and $\ce{O2^2-}$ have 18 electrons and bond order 1.`,
      },
      {
        kind: "concept",
        id: "bond-length",
        title: "Bond length",
        markdown: md`**Bond length** is the equilibrium distance between the nuclei of two bonded atoms. It is measured by spectroscopy, X-ray diffraction or electron diffraction. The atoms vibrate about this distance, so it is an average position.

Half the bond length of a single bond between two identical atoms is the **covalent radius**. Single-bond lengths are roughly additive:

$$d_{\text{A-B}} \approx r_A + r_B.$$

For example, with covalent radii $r_{\text{C}} = \pu{77 pm}$ and $r_{\text{Cl}} = \pu{99 pm}$, the C–Cl bond is predicted to be $77 + 99 = \pu{176 pm}$ (measured in $\ce{CCl4}$: $\pu{177 pm}$). In very polar bonds the measured length is a little shorter than this sum, because the partial ionic attraction pulls the atoms closer.

Bond length depends on:

- **Bond order.** More bonds between the same two atoms mean a shorter bond: C–C about $\pu{154 pm}$, $\ce{C=C}$ about $\pu{134 pm}$, $\ce{C#C}$ about $\pu{120 pm}$.
- **Atomic size.** Down a group the atoms grow, so the bonds lengthen: H–F $\pu{92 pm}$ < H–Cl $\pu{127 pm}$ < H–Br $\pu{141 pm}$ < H–I $\pu{161 pm}$.
- **Hybridisation.** More s character pulls the bonding electrons closer to the nucleus: C–H bonds shorten from $sp^3$ to $sp^2$ to $sp$ carbon.`,
      },
      {
        kind: "concept",
        id: "bond-enthalpy",
        title: "Bond enthalpy and average bond enthalpy",
        markdown: md`**Bond (dissociation) enthalpy** is the enthalpy change for breaking one mole of a particular bond in gaseous molecules to give gaseous atoms or fragments:

$$\ce{H2(g) -> 2H(g)} \qquad \Delta H = +435.8\ \text{kJ mol}^{-1}$$
$$\ce{O2(g) -> 2O(g)} \qquad \Delta H = +498\ \text{kJ mol}^{-1}$$
$$\ce{N2(g) -> 2N(g)} \qquad \Delta H = +946\ \text{kJ mol}^{-1}$$

The rise from $\ce{O2}$ (bond order 2) to $\ce{N2}$ (bond order 3) shows that a higher bond order means a stronger bond.

**In polyatomic molecules**, identical bonds are broken one after another, and each step needs a different energy because the fragment left behind changes:

$$\ce{H2O(g) -> H(g) + OH(g)} \qquad \Delta H = +502\ \text{kJ mol}^{-1}$$
$$\ce{OH(g) -> H(g) + O(g)} \qquad \Delta H = +427\ \text{kJ mol}^{-1}$$

The **average bond enthalpy** of O–H in water is $\tfrac12(502 + 427) = 464.5\ \text{kJ mol}^{-1}$. In general, the average bond enthalpy is the enthalpy of atomisation divided by the number of identical bonds. Tabulated "C–H" or "C–C" bond enthalpies are averages over many compounds, so estimates based on them are only approximate (often within a few per cent).

Using average bond enthalpies, a reaction enthalpy (all species gaseous) can be estimated as

$$\Delta_r H \approx \sum E_{\text{bonds broken}} - \sum E_{\text{bonds formed}}.$$`,
      },
      {
        kind: "concept",
        id: "comparing-species",
        title: "Ranking related species",
        markdown: md`For species of the same atoms, three quantities rise and fall together:

$$\text{higher bond order} \;\Longleftrightarrow\; \text{shorter bond} \;\Longleftrightarrow\; \text{larger bond enthalpy} \;\Longleftrightarrow\; \text{more stable}.$$

**Adding or removing electrons.** What happens depends on which orbital is involved:

| Change | Electron goes into / comes from | Effect on bond order |
|---|---|---|
| $\ce{N2 -> N2+}$ | removed from bonding $\sigma 2p_z$ | $3 \to 2.5$ (weaker) |
| $\ce{O2 -> O2+}$ | removed from antibonding $\pi^{*}$ | $2 \to 2.5$ (stronger) |
| $\ce{O2 -> O2-}$ | added to antibonding $\pi^{*}$ | $2 \to 1.5$ (weaker) |
| $\ce{C2 -> C2^2-}$ | added to bonding $\sigma 2p_z$ | $2 \to 3$ (stronger) |

**Tie-breaker for equal bond orders.** When two species have the same bond order, the one with **fewer antibonding electrons** is expected to be more stable: $\ce{N2+}$ (bond order 2.5, four antibonding electrons) is more stable than $\ce{N2-}$ (bond order 2.5, five), and $\ce{H2+}$ (no antibonding electrons) more than $\ce{He2+}$. Each antibonding electron destabilises slightly more than a bonding electron stabilises.

**Across different elements**, bond order is not the whole story. $\ce{F2}$ and $\ce{Cl2}$ both have bond order 1, but the F–F bond ($158.8\ \text{kJ mol}^{-1}$) is weaker than Cl–Cl ($242.6\ \text{kJ mol}^{-1}$) because the lone pairs on the two very small fluorine atoms repel each other strongly.`,
      },
      {
        kind: "example",
        id: "example-oxygen-family",
        title: "Worked example: the oxygen family",
        problem: md`Find the bond orders of $\ce{O2+}$, $\ce{O2}$, $\ce{O2-}$ (superoxide) and $\ce{O2^2-}$ (peroxide). Arrange them in order of increasing bond length, and give the number of unpaired electrons in each.`,
        solution: md`All four share the core $\text{KK}\,(\sigma 2s)^2(\sigma^{*}2s)^2(\sigma 2p_z)^2(\pi 2p_x)^2(\pi 2p_y)^2$, which holds 10 bonding and 4 antibonding electrons (counting the 1s electrons). Only the number of $\pi^{*}$ electrons differs.

| Species | Electrons | $\pi^{*}$ electrons | $N_b$ | $N_a$ | Bond order | Unpaired |
|---|---|---|---|---|---|---|
| $\ce{O2+}$ | 15 | 1 | 10 | 5 | $2.5$ | 1 |
| $\ce{O2}$ | 16 | 2 | 10 | 6 | $2$ | 2 |
| $\ce{O2-}$ | 17 | 3 | 10 | 7 | $1.5$ | 1 |
| $\ce{O2^2-}$ | 18 | 4 | 10 | 8 | $1$ | 0 |

For $\ce{O2}$ the two $\pi^{*}$ electrons occupy the two degenerate orbitals singly (Hund's rule), so it has 2 unpaired electrons. $\ce{O2-}$ has one $\pi^{*}$ orbital doubly occupied and one singly; $\ce{O2^2-}$ has both full.

Bond length decreases as bond order increases, so in order of increasing bond length:

$$\ce{O2+} < \ce{O2} < \ce{O2-} < \ce{O2^2-}.$$

(Measured values are about $\pu{112}$, $\pu{121}$, $\pu{133}$ and $\pu{149 pm}$.) $\ce{O2+}$, $\ce{O2}$ and $\ce{O2-}$ are paramagnetic; $\ce{O2^2-}$ is diamagnetic.`,
      },
      {
        kind: "example",
        id: "example-average-bond-enthalpy",
        title: "Worked example: using average bond enthalpies",
        problem: md`The enthalpy of atomisation of methane, $\ce{CH4(g) -> C(g) + 4H(g)}$, is $1665\ \text{kJ mol}^{-1}$. (a) Find the average C–H bond enthalpy. (b) Taking the C–C bond enthalpy as $348\ \text{kJ mol}^{-1}$, estimate the enthalpy of atomisation of propane, $\ce{C3H8(g)}$.`,
        solution: md`**(a)** Atomising methane breaks four C–H bonds:

$$\overline{E}_{\text{C-H}} = \frac{1665}{4} = 416.25 \approx 416\ \text{kJ mol}^{-1}.$$

**(b)** Propane, $\ce{CH3-CH2-CH3}$, has 8 C–H bonds and 2 C–C bonds. Atomising it breaks all of them:

$$\Delta_a H \approx 8(416.25) + 2(348) = 3330 + 696 = 4026\ \text{kJ mol}^{-1}.$$

The experimental value (from enthalpies of formation) is about $3999\ \text{kJ mol}^{-1}$, so the estimate is within 1%. The small difference arises because a C–H bond in propane is not exactly the same as one in methane: average bond enthalpies are transferable from molecule to molecule only approximately.`,
      },
      {
        kind: "check",
        id: "check-equal-bond-order",
        title: "Quick check",
        prompt: md`$\ce{N2+}$ and $\ce{N2-}$ both have a bond order of 2.5. According to molecular orbital theory, which statement is correct?`,
        options: [
          { id: "A", text: "They are equally stable, because their bond orders are equal." },
          { id: "B", text: md`$\ce{N2-}$ is more stable, because it has more electrons.` },
          { id: "C", text: md`$\ce{N2+}$ is more stable, because $\ce{N2-}$ has more electrons in antibonding orbitals.` },
          { id: "D", text: md`$\ce{N2+}$ is more stable, because its bond order is higher.` },
        ],
        correctOptionId: "C",
        explanation: md`$\ce{N2+}$ (13 electrons) has 9 bonding and 4 antibonding electrons; $\ce{N2-}$ (15 electrons) has 10 bonding and 5 antibonding, the extra one in $\pi^{*}$. The bond orders are equal ($\tfrac12 \times 5 = 2.5$), but an antibonding electron raises the energy slightly more than a bonding electron lowers it, so the species with fewer antibonding electrons, $\ce{N2+}$, is the more stable. Option D gives the right species for a wrong reason: the bond orders are the same.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Bond order $=$ number of shared pairs (Lewis) or $\tfrac12(N_b - N_a)$ (MO). Zero means the species does not exist; fractional values are allowed.
- For diatomics of first- and second-period atoms, bond order depends on the total electron count; it peaks at 3 for 14 electrons ($\ce{N2}$, $\ce{CO}$, $\ce{NO+}$, $\ce{CN-}$). Isoelectronic species have equal bond orders.
- Higher bond order means shorter and stronger bonds. Removing an antibonding electron strengthens a bond; removing a bonding electron weakens it.
- Equal bond orders: the species with fewer antibonding electrons is more stable ($\ce{N2+} > \ce{N2-}$).
- $d_{\text{A-B}} \approx r_A + r_B$; bonds lengthen down a group and shorten with more s character.
- Average bond enthalpy $=$ $\Delta_a H$ $\div$ number of bonds; successive bond-breaking enthalpies differ (water: 502 and 427 kJ/mol).`,
      },
    ],
  },
  notes: md`## Bond order, bond length and bond enthalpy

### Bond order
- Lewis: number of shared electron pairs (averaged over resonance structures).
- MO: $\text{BO} = \tfrac12(N_b - N_a)$. BO $= 0$: species does not exist.

**Electron-count rule** (diatomics of first- and second-period atoms):

| Total electrons | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Bond order | 1 | 1.5 | 2 | 2.5 | 3 | 2.5 | 2 | 1.5 | 1 | 0.5 | 0 |

Also: 2 electrons, BO 1; 4 electrons, 0; 6 electrons, 1; 8 electrons, 0; odd counts from 1 to 9, 0.5.

Isoelectronic species have equal bond orders: $\ce{N2}$, $\ce{CO}$, $\ce{NO+}$, $\ce{CN-}$, $\ce{C2^2-}$ (BO 3); $\ce{O2^2-}$, $\ce{F2}$ (BO 1).

### Families
- $\ce{O2+}$ (2.5) $>$ $\ce{O2}$ (2) $>$ $\ce{O2-}$ (1.5) $>$ $\ce{O2^2-}$ (1): order of bond strength; bond length the reverse.
- $\ce{N2}$ (3) $>$ $\ce{N2+}$ (2.5) $>$ $\ce{N2-}$ (2.5, more antibonding electrons).
- $\ce{NO+}$ (3) $>$ $\ce{NO}$ (2.5) $>$ $\ce{NO-}$ (2).

### Bond length
- Equilibrium internuclear distance. Covalent radius $=$ half the A–A single-bond length.
- $d_{\text{A-B}} \approx r_A + r_B$ (slightly less for polar bonds).
- Decreases with bond order (C–C 154, $\ce{C=C}$ 134, $\ce{C#C}$ 120 pm); increases down a group (H–F < H–Cl < H–Br < H–I); decreases with s character.

### Bond enthalpy
- Enthalpy to break one mole of a bond in the gas phase. $\ce{H2}$ 435.8, $\ce{O2}$ 498, $\ce{N2}$ 946 kJ/mol.
- Average bond enthalpy $= \Delta_a H / n$. Water: 502 and 427 kJ/mol, average 464.5. Methane: $1665/4 \approx 416$ kJ/mol.
- $\Delta_r H \approx \sum E_{\text{broken}} - \sum E_{\text{formed}}$.

### Common mistakes
- Assuming ionisation always weakens a bond ($\ce{O2+}$ is stronger than $\ce{O2}$).
- Using bond order alone to compare bonds between different elements ($\ce{F2}$ is weaker than $\ce{Cl2}$).
- Using $\tfrac12$ mol of $\ce{O2}$ (249 kJ) when one whole mole of O=O bonds is broken, or vice versa.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-bond-order-p1",
      subtopic: "bond-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following species has a bond order of 2.5?`,
      options: [
        { id: "A", text: md`$\ce{O2-}$` },
        { id: "B", text: md`$\ce{O2+}$` },
        { id: "C", text: md`$\ce{N2}$` },
        { id: "D", text: md`$\ce{F2+}$` },
      ],
      correct: "B",
      hints: [
        "Count the total electrons in each species.",
        "Use the electron-count rule: 13 or 15 electrons give bond order 2.5.",
      ],
      solution: md`Total electrons and bond orders:

- $\ce{O2-}$: 17 electrons, bond order $\tfrac12(10 - 7) = 1.5$.
- $\ce{O2+}$: 15 electrons, bond order $\tfrac12(10 - 5) = 2.5$. ✓
- $\ce{N2}$: 14 electrons, bond order $\tfrac12(10 - 4) = 3$.
- $\ce{F2+}$: 17 electrons, bond order $\tfrac12(10 - 7) = 1.5$.

Only $\ce{O2+}$ has bond order 2.5. Removing an electron from $\ce{O2}$ takes it from an antibonding $\pi^{*}$ orbital, so the bond order rises from 2 to 2.5.`,
      commonMistakes: [
        md`Choosing $\ce{O2-}$: thinking an added electron always strengthens the bond. In $\ce{O2-}$ it goes into an antibonding orbital.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-bond-order-p2",
      subtopic: "bond-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The cyanide ion, $\ce{CN-}$, has the same bond order as:`,
      options: [
        { id: "A", text: md`$\ce{O2}$` },
        { id: "B", text: md`$\ce{NO}$` },
        { id: "C", text: md`$\ce{N2}$` },
        { id: "D", text: md`$\ce{O2^2-}$` },
      ],
      correct: "C",
      hints: [
        md`Count the electrons in $\ce{CN-}$: $6 + 7 + 1$.`,
        "Isoelectronic diatomic species have the same bond order.",
      ],
      solution: md`$\ce{CN-}$ has $6 + 7 + 1 = 14$ electrons, so its bond order is 3 (Lewis structure $\ce{[C#N]-}$).

- $\ce{O2}$: 16 electrons, bond order 2.
- $\ce{NO}$: 15 electrons, bond order 2.5.
- $\ce{N2}$: 14 electrons, bond order 3. ✓
- $\ce{O2^2-}$: 18 electrons, bond order 1.

$\ce{CN-}$ is isoelectronic with $\ce{N2}$, so both have bond order 3.`,
      commonMistakes: [
        md`Counting the electrons of $\ce{CN}$ without the extra electron of the negative charge (13 electrons, bond order 2.5) and choosing $\ce{NO}$.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-bond-order-p3",
      subtopic: "comparing-species",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`In which of the following processes does the bond order **increase**?`,
      options: [
        { id: "A", text: md`$\ce{N2 -> N2+ + e-}$` },
        { id: "B", text: md`$\ce{O2 -> O2+ + e-}$` },
        { id: "C", text: md`$\ce{C2 -> C2+ + e-}$` },
        { id: "D", text: md`$\ce{F2 + e- -> F2-}$` },
      ],
      correct: "B",
      hints: [
        "For each change, identify the orbital the electron is removed from or added to: bonding or antibonding?",
        md`Remember the energy order: for $\ce{C2}$ and $\ce{N2}$ the highest occupied orbitals are bonding; for $\ce{O2}$ they are $\pi^{*}$.`,
      ],
      solution: md`- **A.** $\ce{N2}$'s highest occupied MO is the bonding $\sigma 2p_z$. Removing an electron from it: $3 \to 2.5$. Decrease.
- **B.** $\ce{O2}$'s highest occupied MOs are the antibonding $\pi^{*}$ orbitals. Removing an electron: $2 \to 2.5$. **Increase.** ✓
- **C.** $\ce{C2}$ (valence $\dots(\pi 2p)^4$) loses a bonding π electron: $2 \to 1.5$. Decrease.
- **D.** $\ce{F2}$ has all bonding and $\pi^{*}$ orbitals full; the added electron enters the antibonding $\sigma^{*}2p_z$: $1 \to 0.5$. Decrease.

Only the ionisation of $\ce{O2}$ raises the bond order.`,
      commonMistakes: [
        "Assuming ionisation always lowers the bond order. It depends on whether the electron leaves a bonding or an antibonding orbital.",
        md`Choosing D because "adding an electron to fluorine is favourable". Atomic electron gain enthalpy says nothing about which MO the electron enters in $\ce{F2}$.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-bond-order-p4",
      subtopic: "bond-enthalpy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 463,
      tolerance: 2.3,
      unit: "kJ/mol",
      stem: md`The standard enthalpy of formation of water vapour, $\ce{H2O(g)}$, is $-241.8\ \text{kJ mol}^{-1}$. The bond enthalpies of H–H and $\ce{O=O}$ are $436\ \text{kJ mol}^{-1}$ and $498\ \text{kJ mol}^{-1}$ respectively. Calculate the average O–H bond enthalpy in water, in $\text{kJ mol}^{-1}$, to the nearest whole number.`,
      hints: [
        md`Write the formation reaction: $\ce{H2(g) + 1/2 O2(g) -> H2O(g)}$. Which bonds are broken and which are formed?`,
        md`$\Delta_f H = [E(\text{H-H}) + \tfrac12 E(\ce{O=O})] - 2E(\text{O-H})$.`,
      ],
      solution: md`For $\ce{H2(g) + 1/2 O2(g) -> H2O(g)}$:

- Bonds broken: one H–H ($436$) and half a mole of $\ce{O=O}$ ($\tfrac12 \times 498 = 249$).
- Bonds formed: two O–H.

$$-241.8 = (436 + 249) - 2E_{\text{O-H}}$$

$$2E_{\text{O-H}} = 685 + 241.8 = 926.8 \quad\Rightarrow\quad E_{\text{O-H}} = 463.4 \approx 463\ \text{kJ mol}^{-1}.$$

This agrees well with the average of the two stepwise values, $\tfrac12(502 + 427) = 464.5\ \text{kJ mol}^{-1}$.`,
      commonMistakes: [
        md`Using the full $498$ for $\ce{O=O}$: only half a mole of $\ce{O2}$ is needed per mole of water. That gives $587.9$.`,
        md`Forgetting that two O–H bonds form, and reporting $926.8$.`,
        "Getting the sign of the enthalpy of formation wrong, which gives (685 − 241.8)/2 ≈ 222.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-bond-order-p5",
      subtopic: "comparing-species",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Consider the species $\ce{NO+}$, $\ce{NO}$ and $\ce{NO-}$. Which statement is correct?`,
      options: [
        { id: "A", text: md`Bond length: $\ce{NO+} < \ce{NO} < \ce{NO-}$; both $\ce{NO}$ and $\ce{NO-}$ are paramagnetic.` },
        { id: "B", text: md`Bond length: $\ce{NO+} < \ce{NO} < \ce{NO-}$; only $\ce{NO}$ is paramagnetic.` },
        { id: "C", text: md`Bond length: $\ce{NO-} < \ce{NO} < \ce{NO+}$; both $\ce{NO}$ and $\ce{NO-}$ are paramagnetic.` },
        { id: "D", text: md`Bond length: $\ce{NO} < \ce{NO+} < \ce{NO-}$; all three are paramagnetic.` },
      ],
      correct: "A",
      hints: [
        md`Count electrons: $\ce{NO+}$ 14, $\ce{NO}$ 15, $\ce{NO-}$ 16. Which homonuclear species is each isoelectronic with?`,
        md`$\ce{NO-}$ is isoelectronic with $\ce{O2}$. How are its two $\pi^{*}$ electrons arranged?`,
      ],
      solution: md`Electron counts and the isoelectronic homonuclear species:

| Species | Electrons | Like | $\pi^{*}$ electrons | Bond order | Unpaired |
|---|---|---|---|---|---|
| $\ce{NO+}$ | 14 | $\ce{N2}$ | 0 | 3 | 0 |
| $\ce{NO}$ | 15 | $\ce{O2+}$ | 1 | 2.5 | 1 |
| $\ce{NO-}$ | 16 | $\ce{O2}$ | 2 | 2 | 2 |

**Bond length** increases as bond order falls: $\ce{NO+} < \ce{NO} < \ce{NO-}$.

**Magnetism:** in $\ce{NO-}$ the two $\pi^{*}$ electrons occupy the two degenerate $\pi^{*}$ orbitals singly (Hund's rule), exactly as in $\ce{O2}$, so $\ce{NO-}$ is paramagnetic with two unpaired electrons. $\ce{NO}$ (one unpaired electron) is also paramagnetic; $\ce{NO+}$ is diamagnetic.

Statement A is correct.`,
      commonMistakes: [
        md`Choosing B: assuming an even number of electrons means all are paired. $\ce{NO-}$, like $\ce{O2}$, has two unpaired electrons in degenerate $\pi^{*}$ orbitals.`,
        "Choosing C: reversing the link between bond order and bond length.",
      ],
    },
  ],
};
