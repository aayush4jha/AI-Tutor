import { md, type TopicContent } from "../../../types";

export const molecularOrbitalTheory: TopicContent = {
  slug: "molecular-orbital-theory",
  name: "Molecular orbital theory of homonuclear diatomics",
  difficulty: 4,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "Molecular Orbital Theory - Its important features, LCAOs, types of molecular orbitals (bonding, antibonding), sigma and pi-bonds, molecular orbital electronic configurations of homonuclear diatomic molecules",
    jee_advanced: "Molecular orbital energy diagrams for homonuclear diatomic species (up to Ne2)",
  },
  prerequisites: ["valence-bond-theory-and-hybridisation"],
  subtopics: [
    { slug: "lcao", name: "LCAO and conditions for combination" },
    { slug: "sigma-and-pi-mos", name: "Bonding and antibonding σ and π orbitals" },
    { slug: "energy-diagrams", name: "Energy-level diagrams up to Ne2" },
    { slug: "magnetic-behaviour", name: "Configurations and magnetic behaviour" },
  ],
  objectives: [
    "Explain how atomic orbitals combine by LCAO into bonding and antibonding molecular orbitals, and state the three conditions for effective combination.",
    "Distinguish σ and π molecular orbitals by their symmetry about the internuclear axis and by their nodal planes.",
    "Write the molecular orbital configuration of any homonuclear diatomic species from H2 to Ne2, using the correct energy order with and without s–p mixing.",
    "Predict whether a species is paramagnetic or diamagnetic, and whether it should exist, from its configuration.",
  ],
  misconceptions: [
    "Using the O2 energy order (σ2pz below π2p) for B2, C2 and N2. For these lighter molecules s–p mixing pushes σ2pz above the π2p pair.",
    "Thinking electrons in antibonding orbitals do not matter. An antibonding electron cancels (slightly more than) the bonding effect of one bonding electron.",
    "Concluding that O2 is diamagnetic because its Lewis structure O=O shows all electrons paired. Molecular orbital theory puts two unpaired electrons in the π* orbitals, and liquid O2 is attracted by a magnet.",
    "Combining any two orbitals of similar energy. Orbitals of different symmetry about the bond axis, such as 2s with 2px when z is the axis, have zero net overlap and do not combine.",
  ],
  keyFormulas: [
    { latex: String.raw`\psi_{\text{MO}} = \psi_A \pm \psi_B`, description: "LCAO: the sum gives the bonding MO, the difference the antibonding MO" },
    { latex: String.raw`\text{Bond order} = \tfrac{1}{2}\left(N_b - N_a\right)`, description: "N_b, N_a: numbers of electrons in bonding and antibonding MOs; the species is unstable if this is zero" },
    {
      latex: String.raw`\sigma 2s < \sigma^{*}2s < (\pi 2p_x = \pi 2p_y) < \sigma 2p_z < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z`,
      description: "Energy order for Li2, Be2, B2, C2, N2 (s–p mixing; σ1s and σ*1s lie lowest)",
    },
    {
      latex: String.raw`\sigma 2s < \sigma^{*}2s < \sigma 2p_z < (\pi 2p_x = \pi 2p_y) < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z`,
      description: "Energy order for O2, F2, Ne2 (no significant s–p mixing)",
    },
    { latex: String.raw`\mu_{\text{spin}} = \sqrt{n(n+2)}\ \text{BM}`, description: "Spin-only magnetic moment for n unpaired electrons" },
  ],
  lesson: {
    title: "Molecular Orbital Theory of Homonuclear Diatomics",
    overview: md`Valence bond theory pictures each bond as a pair of electrons shared between two atoms. It cannot explain why liquid oxygen sticks to the poles of a magnet, or why the ion $\ce{H2+}$, with just one electron, is a stable species. Molecular orbital (MO) theory treats electrons as belonging to the molecule as a whole. In this lesson you will build molecular orbitals from atomic orbitals, learn the two energy orders used for the second-period diatomics, and fill them to predict bond order, existence and magnetic behaviour for every homonuclear species from $\ce{H2}$ to $\ce{Ne2}$.`,
    sections: [
      {
        kind: "concept",
        id: "features-of-mot",
        title: "The main features of MO theory",
        markdown: md`In MO theory the electrons of a molecule occupy **molecular orbitals**, each spread over all the nuclei, just as the electrons of an atom occupy atomic orbitals around one nucleus. The key features are:

1. Atomic orbitals of **comparable energy and the same symmetry** combine to form molecular orbitals.
2. The **number of MOs formed equals the number of atomic orbitals combined**: two atomic orbitals give one bonding and one antibonding MO.
3. A **bonding MO** is lower in energy (more stable) than the atomic orbitals it came from; an **antibonding MO** is higher in energy.
4. An electron in an MO is attracted by **both** nuclei; an atomic orbital is monocentric, an MO is polycentric.
5. MOs are filled by the same rules as atomic orbitals: **aufbau** (lowest energy first), **Pauli** (at most two electrons, with opposite spins) and **Hund's rule** (degenerate orbitals are singly occupied first, with parallel spins).

These are the same three filling rules you already use for atoms. The new work is to find which MOs exist and in what order of energy they lie.`,
      },
      {
        kind: "concept",
        id: "lcao",
        title: "Linear combination of atomic orbitals (LCAO)",
        markdown: md`Electron waves on two atoms A and B can add or subtract. The approximate molecular wave functions are

$$\sigma = \psi_A + \psi_B \qquad \sigma^{*} = \psi_A - \psi_B.$$

- **Bonding MO ($\psi_A + \psi_B$).** The waves reinforce between the nuclei (constructive interference). Electron density builds up in the internuclear region and holds the two positive nuclei together. Its energy is lower than that of the atomic orbitals.
- **Antibonding MO ($\psi_A - \psi_B$).** The waves cancel between the nuclei (destructive interference), leaving a **nodal plane** perpendicular to the bond axis, midway between the nuclei. Electron density sits mostly outside, so the nuclei repel. Its energy is higher.

The antibonding orbital is raised **slightly more** than the bonding orbital is lowered. That is why two electrons in each (as in $\ce{He2}$) give a net repulsion and no molecule.

**Conditions for atomic orbitals to combine effectively:**

1. **Comparable energies.** In a homonuclear molecule, 1s combines with 1s and 2s with 2s; a 1s orbital does not combine with a 2s orbital of the other atom.
2. **Same symmetry about the internuclear axis.** Taking $z$ as the axis, $2p_z$ combines with $2p_z$ and $2p_x$ with $2p_x$. A $2s$ orbital and a $2p_x$ orbital have positive overlap on one side of the axis and equal negative overlap on the other, so the **net overlap is zero**.
3. **Large overlap.** The greater the overlap, the greater the build-up of density between the nuclei and the stronger the bond.`,
      },
      {
        kind: "concept",
        id: "sigma-and-pi",
        title: "σ and π molecular orbitals",
        markdown: md`Take the internuclear axis as $z$.

- **σ orbitals** are **symmetric about the axis**: rotating them about the axis changes nothing. They come from $1s + 1s$, $2s + 2s$ and the end-on overlap $2p_z + 2p_z$. They have **no nodal plane containing the axis**.
- **π orbitals** come from the **sideways** overlap of $2p_x$ with $2p_x$ (and $2p_y$ with $2p_y$). They have **one nodal plane containing the axis**, inherited from the $p$ orbitals, with electron density above and below it. The two π bonding orbitals, $\pi 2p_x$ and $\pi 2p_y$, have the same energy (they are **degenerate**); so do $\pi^{*}2p_x$ and $\pi^{*}2p_y$.

| MO | Formed by | Nodal plane containing the axis | Nodal plane between the nuclei, perpendicular to the axis |
|---|---|---|---|
| $\sigma 1s$, $\sigma 2s$ | $s + s$ | none | none |
| $\sigma^{*}1s$, $\sigma^{*}2s$ | $s - s$ | none | one |
| $\pi 2p_x$ | $2p_x + 2p_x$ | one ($yz$ plane) | none |
| $\pi^{*}2p_x$ | $2p_x - 2p_x$ | one ($yz$ plane) | one ($xy$ plane) |

So every antibonding orbital has a node between the nuclei, and every π orbital has a node along the axis. The $\pi^{*}$ orbitals have both: **two** nodal planes.

From the second period we get ten MOs: $\sigma 1s$, $\sigma^{*}1s$, $\sigma 2s$, $\sigma^{*}2s$, $\sigma 2p_z$, $\sigma^{*}2p_z$, $\pi 2p_x$, $\pi 2p_y$, $\pi^{*}2p_x$ and $\pi^{*}2p_y$.`,
      },
      {
        kind: "concept",
        id: "energy-order",
        title: "Two energy orders: the role of s–p mixing",
        markdown: md`Experiment (photoelectron spectra and magnetic data) shows two different orders for the second-period diatomics. The $\sigma 1s$ and $\sigma^{*}1s$ orbitals lie far below and are often written together as "KK".

**For $\ce{O2}$, $\ce{F2}$ and $\ce{Ne2}$:**

$$\sigma 2s < \sigma^{*}2s < \sigma 2p_z < (\pi 2p_x = \pi 2p_y) < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z$$

**For $\ce{Li2}$, $\ce{Be2}$, $\ce{B2}$, $\ce{C2}$ and $\ce{N2}$:**

$$\sigma 2s < \sigma^{*}2s < (\pi 2p_x = \pi 2p_y) < \sigma 2p_z < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z$$

**Why the switch?** The $\sigma 2s$ and $\sigma 2p_z$ orbitals have the same (σ) symmetry, so they can interact. In B, C and N the $2s$ and $2p$ atomic orbitals are close in energy, the interaction is strong, and it pushes $\sigma 2p_z$ **up**, above the π pair. Across the period the 2s–2p gap widens, because the 2s electrons feel a rapidly increasing nuclear charge. By oxygen the mixing is too weak to matter and the "normal" order returns.

The switch changes only the relative order of $\sigma 2p_z$ and $\pi 2p$. It never moves a bonding orbital above an antibonding one, so **the bond order of a species does not depend on which order you use**. It can change which orbital holds the last electrons, and so the magnetic behaviour.`,
      },
      {
        kind: "example",
        id: "example-n2-o2",
        title: "Worked example: N2 and O2",
        problem: md`Write the molecular orbital configurations of $\ce{N2}$ and $\ce{O2}$. Find the bond order of each, and say whether each is paramagnetic or diamagnetic.`,
        solution: md`**$\ce{N2}$: 14 electrons, s–p mixing order.**

$$\ce{N2}: (\sigma 1s)^2(\sigma^{*}1s)^2(\sigma 2s)^2(\sigma^{*}2s)^2(\pi 2p_x)^2(\pi 2p_y)^2(\sigma 2p_z)^2$$

Bonding electrons: $2 + 2 + 2 + 2 + 2 = 10$ ($\sigma 1s$, $\sigma 2s$, two π, $\sigma 2p_z$). Antibonding: $2 + 2 = 4$.

$$\text{Bond order} = \tfrac12(10 - 4) = 3.$$

All electrons are paired, so $\ce{N2}$ is **diamagnetic**. The triple bond (one σ, two π) matches its Lewis structure $\ce{N#N}$.

**$\ce{O2}$: 16 electrons, normal order.**

$$\ce{O2}: (\sigma 1s)^2(\sigma^{*}1s)^2(\sigma 2s)^2(\sigma^{*}2s)^2(\sigma 2p_z)^2(\pi 2p_x)^2(\pi 2p_y)^2(\pi^{*}2p_x)^1(\pi^{*}2p_y)^1$$

The 15th and 16th electrons enter the two degenerate $\pi^{*}$ orbitals. By Hund's rule they go **one in each, with parallel spins**.

Bonding electrons: $10$; antibonding: $2 + 2 + 2 = 6$.

$$\text{Bond order} = \tfrac12(10 - 6) = 2.$$

Two unpaired electrons make $\ce{O2}$ **paramagnetic**. This is the classic success of MO theory: the Lewis structure $\ce{O=O}$ gets the double bond right but cannot explain why liquid oxygen is attracted into a magnetic field.`,
      },
      {
        kind: "example",
        id: "example-b2-c2",
        title: "Worked example: how B2 reveals the energy order",
        problem: md`$\ce{B2}$ is found to be paramagnetic and $\ce{C2}$ diamagnetic. Show that the s–p mixing order explains both facts, while the $\ce{O2}$-type order would predict the opposite.`,
        solution: md`Only the valence electrons matter here: $\ce{B2}$ has $2 \times 3 = 6$ and $\ce{C2}$ has $2 \times 4 = 8$ valence electrons. The first four fill $\sigma 2s$ and $\sigma^{*}2s$ in both orders.

**With s–p mixing (π2p below σ2pz):**

- $\ce{B2}$: the remaining 2 electrons enter the degenerate $\pi 2p_x$ and $\pi 2p_y$ **singly** (Hund's rule): $(\pi 2p_x)^1(\pi 2p_y)^1$. Two unpaired electrons, **paramagnetic**. ✓
- $\ce{C2}$: the remaining 4 electrons fill $(\pi 2p_x)^2(\pi 2p_y)^2$. All paired, **diamagnetic**. ✓

**With the O2-type order (σ2pz below π2p):**

- $\ce{B2}$: the remaining 2 electrons pair up in $(\sigma 2p_z)^2$: diamagnetic. ✗
- $\ce{C2}$: $(\sigma 2p_z)^2(\pi 2p_x)^1(\pi 2p_y)^1$: paramagnetic. ✗

Bond orders are the same either way: $\ce{B2}$ $= \tfrac12(4 - 2) = 1$ and $\ce{C2}$ $= \tfrac12(6 - 2) = 2$ (valence electrons only). Only the magnetic data can tell the two orders apart, and they confirm s–p mixing for these light molecules.

Notice too that $\ce{C2}$ has a bond order of 2 made of **two π bonds and no σ bond** from the 2p set, which no simple Lewis structure suggests.`,
      },
      {
        kind: "check",
        id: "check-homo-n2",
        title: "Quick check",
        prompt: md`In the ground state of $\ce{N2}$, which molecular orbital is the highest occupied one?`,
        options: [
          { id: "A", text: md`$\pi 2p_x$ and $\pi 2p_y$` },
          { id: "B", text: md`$\sigma 2p_z$` },
          { id: "C", text: md`$\pi^{*}2p_x$ and $\pi^{*}2p_y$` },
          { id: "D", text: md`$\sigma^{*}2s$` },
        ],
        correctOptionId: "B",
        explanation: md`$\ce{N2}$ has 14 electrons and uses the s–p mixing order, in which $\sigma 2p_z$ lies **above** $\pi 2p$. Filling gives $\dots(\pi 2p_x)^2(\pi 2p_y)^2(\sigma 2p_z)^2$, so the highest occupied MO is $\sigma 2p_z$. Option A is what you would get with the $\ce{O2}$-type order, which does not apply to $\ce{N2}$. The $\pi^{*}$ orbitals are empty in $\ce{N2}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- MOs are formed by LCAO: $\psi_A + \psi_B$ (bonding, lower energy) and $\psi_A - \psi_B$ (antibonding, higher energy, node between the nuclei). $n$ atomic orbitals give $n$ MOs.
- Conditions for combination: comparable energy, same symmetry about the axis, good overlap.
- σ MOs are symmetric about the axis; π MOs have a nodal plane containing the axis. $\pi^{*}$ orbitals have two nodal planes.
- Order for $\ce{Li2}$ to $\ce{N2}$: $\sigma 2s < \sigma^{*}2s < \pi 2p < \sigma 2p_z < \pi^{*}2p < \sigma^{*}2p_z$. For $\ce{O2}$ to $\ce{Ne2}$: $\sigma 2p_z$ drops below $\pi 2p$.
- Fill by aufbau, Pauli and Hund. Bond order $= \tfrac12(N_b - N_a)$; zero means the molecule does not exist ($\ce{He2}$, $\ce{Be2}$, $\ce{Ne2}$).
- Unpaired electrons mean paramagnetism: $\ce{B2}$ and $\ce{O2}$ are paramagnetic; $\ce{C2}$, $\ce{N2}$, $\ce{F2}$ are diamagnetic.`,
      },
    ],
  },
  notes: md`## Molecular orbital theory

### Features
- Electrons occupy MOs that extend over the whole molecule (polycentric).
- $n$ atomic orbitals combine to give $n$ MOs: half bonding, half antibonding.
- Bonding MOs are lower and antibonding MOs higher in energy than the parent atomic orbitals; the antibonding MO is raised slightly more than the bonding MO is lowered.
- Fill by aufbau, Pauli and Hund's rule.

### LCAO
$$\sigma = \psi_A + \psi_B \ (\text{bonding}) \qquad \sigma^{*} = \psi_A - \psi_B \ (\text{antibonding})$$
Conditions: comparable energy, same symmetry about the internuclear axis, maximum overlap. With $z$ as the axis, $2s$ and $2p_z$ can mix, but $2s$ with $2p_x$, or $2p_x$ with $2p_z$, have zero net overlap.

### Types
- σ: end-on overlap ($s$–$s$, $p_z$–$p_z$), symmetric about the axis.
- π: sideways overlap ($p_x$–$p_x$, $p_y$–$p_y$), nodal plane containing the axis; the two π (and two π*) orbitals are degenerate.
- Every antibonding MO has a nodal plane between the nuclei. $\pi^{*}$ has two nodal planes.

### Energy orders
$\ce{Li2}$ to $\ce{N2}$ (s–p mixing):
$$\sigma 1s < \sigma^{*}1s < \sigma 2s < \sigma^{*}2s < \pi 2p_{x,y} < \sigma 2p_z < \pi^{*}2p_{x,y} < \sigma^{*}2p_z$$
$\ce{O2}$ to $\ce{Ne2}$:
$$\sigma 1s < \sigma^{*}1s < \sigma 2s < \sigma^{*}2s < \sigma 2p_z < \pi 2p_{x,y} < \pi^{*}2p_{x,y} < \sigma^{*}2p_z$$

### Results to remember

| Species | Valence electrons | Bond order | Magnetic |
|---|---|---|---|
| $\ce{B2}$ | 6 | 1 | para (2 unpaired, in π2p) |
| $\ce{C2}$ | 8 | 2 | dia |
| $\ce{N2}$ | 10 | 3 | dia |
| $\ce{O2}$ | 12 | 2 | para (2 unpaired, in π*) |
| $\ce{F2}$ | 14 | 1 | dia |
| $\ce{He2}$, $\ce{Be2}$, $\ce{Ne2}$ | — | 0 | do not exist |

### Magnetic moment
$$\mu_{\text{spin}} = \sqrt{n(n+2)}\ \text{BM}$$

### Common mistakes
- Using the $\ce{O2}$ order for $\ce{N2}$ (wrong HOMO) or the $\ce{N2}$ order for $\ce{O2}$.
- Pairing electrons in $\pi^{*}2p_x$ before putting one in $\pi^{*}2p_y$ (violates Hund's rule).
- Forgetting the 1s electrons when counting, then mixing totals: count either all electrons or only valence electrons, consistently.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-mot-p1",
      subtopic: "lcao",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Taking the $z$-axis as the internuclear axis, which pair of atomic orbitals **cannot** combine to form a molecular orbital?`,
      options: [
        { id: "A", text: md`$2s$ and $2s$` },
        { id: "B", text: md`$2p_z$ and $2p_z$` },
        { id: "C", text: md`$2p_x$ and $2p_x$` },
        { id: "D", text: md`$2s$ and $2p_x$` },
      ],
      correct: "D",
      hints: [
        "Orbitals combine only if they have the same symmetry about the internuclear axis.",
        md`Picture a $2s$ orbital next to a $2p_x$ lobe pair pointing perpendicular to the axis. Do the positive and negative overlaps cancel?`,
      ],
      solution: md`An $s$ orbital is spherically symmetric. A $2p_x$ orbital has a positive lobe on one side of the $z$-axis and a negative lobe on the other. The overlap of $2s$ with the positive lobe is cancelled exactly by its overlap with the negative lobe, so the **net overlap is zero** and no MO forms.

- $2s + 2s$ gives $\sigma 2s$ and $\sigma^{*}2s$.
- $2p_z + 2p_z$ (end-on) gives $\sigma 2p_z$ and $\sigma^{*}2p_z$.
- $2p_x + 2p_x$ (sideways) gives $\pi 2p_x$ and $\pi^{*}2p_x$.`,
      commonMistakes: [
        md`Choosing C because "p orbitals pointing sideways cannot overlap". Sideways overlap is exactly how π orbitals form.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-mot-p2",
      subtopic: "sigma-and-pi-mos",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`With $z$ as the internuclear axis, how many nodal planes does the $\pi^{*}2p_x$ molecular orbital have?`,
      options: [
        { id: "A", text: "0" },
        { id: "B", text: "1" },
        { id: "C", text: "2" },
        { id: "D", text: "3" },
      ],
      correct: "C",
      hints: [
        md`A $2p_x$ orbital has a nodal plane. Which plane is it, and does it survive in the molecular orbital?`,
        "What extra node does every antibonding orbital have?",
      ],
      solution: md`$\pi^{*}2p_x = \psi_A(2p_x) - \psi_B(2p_x)$.

1. Each $2p_x$ orbital is zero everywhere on the $yz$ plane, so the MO is zero there too: **one nodal plane containing the axis** (the $yz$ plane). Every π-type orbital has this.
2. Because the two orbitals are subtracted, the wave function changes sign halfway between the nuclei: **one nodal plane perpendicular to the axis** (the $xy$ plane through the midpoint). Every antibonding orbital has this.

Total: **2** nodal planes. (The bonding $\pi 2p_x$ has only the first, so it has 1.)`,
      commonMistakes: [
        md`Choosing 1: counting only the plane inherited from the $p$ orbital and forgetting the antibonding node between the nuclei.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-mot-p3",
      subtopic: "magnetic-behaviour",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which of the following molecules is paramagnetic in its ground state?`,
      options: [
        { id: "A", text: md`$\ce{N2}$` },
        { id: "B", text: md`$\ce{C2}$` },
        { id: "C", text: md`$\ce{B2}$` },
        { id: "D", text: md`$\ce{F2}$` },
      ],
      correct: "C",
      hints: [
        "Count the valence electrons of each molecule and fill the MOs. Which energy order applies to each?",
        md`For B, C and N the $\pi 2p$ pair lies below $\sigma 2p_z$. Where do the last two electrons of $\ce{B2}$ go?`,
      ],
      solution: md`Valence configurations (KK not shown):

- $\ce{B2}$ (6): $(\sigma 2s)^2(\sigma^{*}2s)^2(\pi 2p_x)^1(\pi 2p_y)^1$: two unpaired electrons, **paramagnetic**.
- $\ce{C2}$ (8): $(\sigma 2s)^2(\sigma^{*}2s)^2(\pi 2p_x)^2(\pi 2p_y)^2$: diamagnetic.
- $\ce{N2}$ (10): $\dots(\pi 2p_x)^2(\pi 2p_y)^2(\sigma 2p_z)^2$: diamagnetic.
- $\ce{F2}$ (14): $\dots(\sigma 2p_z)^2(\pi 2p)^4(\pi^{*}2p)^4$: diamagnetic.

Only $\ce{B2}$ is paramagnetic. Its two electrons go singly into the degenerate $\pi 2p_x$ and $\pi 2p_y$ orbitals by Hund's rule.`,
      commonMistakes: [
        md`Using the $\ce{O2}$-type order for $\ce{B2}$, which would put both electrons in $\sigma 2p_z$ and make it diamagnetic.`,
        md`Choosing $\ce{C2}$: with the wrong order, $\ce{C2}$ would have two unpaired π electrons. With s–p mixing it has four paired π electrons.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-mot-p4",
      subtopic: "magnetic-behaviour",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 1.73,
      tolerance: 0.01,
      unit: "BM",
      stem: md`Potassium superoxide, $\ce{KO2}$, is used in breathing apparatus because it releases oxygen. It contains the superoxide ion, $\ce{O2-}$. Using molecular orbital theory, calculate the spin-only magnetic moment of $\ce{O2-}$ in bohr magnetons (BM), correct to two decimal places.`,
      hints: [
        md`$\ce{O2-}$ has $16 + 1 = 17$ electrons. Where does the 17th electron go?`,
        md`Count the unpaired electrons $n$ and use $\mu = \sqrt{n(n+2)}\ \text{BM}$.`,
      ],
      solution: md`$\ce{O2-}$ has 17 electrons. Using the $\ce{O2}$ order, the first 16 give the $\ce{O2}$ configuration ending in $(\pi^{*}2p_x)^1(\pi^{*}2p_y)^1$. The 17th electron pairs up in one of the $\pi^{*}$ orbitals:

$$\ce{O2-}: \text{KK}\,(\sigma 2s)^2(\sigma^{*}2s)^2(\sigma 2p_z)^2(\pi 2p_x)^2(\pi 2p_y)^2(\pi^{*}2p_x)^2(\pi^{*}2p_y)^1$$

So there is $n = 1$ unpaired electron:

$$\mu = \sqrt{1(1 + 2)} = \sqrt{3} \approx 1.73\ \text{BM}.$$

(The bond order is $\tfrac12(10 - 7) = 1.5$.)`,
      commonMistakes: [
        md`Taking $n = 2$ as in $\ce{O2}$ and getting $2.83\ \text{BM}$.`,
        md`Taking $n = 3$ by putting the 17th electron in the empty $\sigma^{*}2p_z$, and getting $3.87\ \text{BM}$. The $\sigma^{*}2p_z$ orbital is higher in energy than $\pi^{*}$.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-mot-p5",
      subtopic: "energy-diagrams",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Suppose there were **no s–p mixing** in $\ce{C2}$, so that its molecular orbitals followed the same energy order as in $\ce{O2}$ ($\sigma 2p_z$ below $\pi 2p$). What would $\ce{C2}$ then be predicted to be?`,
      options: [
        { id: "A", text: "Paramagnetic, with bond order 2" },
        { id: "B", text: "Diamagnetic, with bond order 2" },
        { id: "C", text: "Paramagnetic, with bond order 3" },
        { id: "D", text: "Diamagnetic, with bond order 1" },
      ],
      correct: "A",
      hints: [
        md`$\ce{C2}$ has 8 valence electrons. Fill $\sigma 2s$, $\sigma^{*}2s$ and then $\sigma 2p_z$ before the π pair.`,
        "How many electrons are left for the two degenerate π orbitals, and how does Hund's rule place them?",
      ],
      solution: md`With the $\ce{O2}$-type order, the 8 valence electrons of $\ce{C2}$ fill:

$$(\sigma 2s)^2(\sigma^{*}2s)^2(\sigma 2p_z)^2(\pi 2p_x)^1(\pi 2p_y)^1$$

- The last two electrons occupy the degenerate π orbitals singly, with parallel spins (Hund's rule): **2 unpaired electrons, paramagnetic**.
- Bonding electrons $= 2 + 2 + 1 + 1 = 6$; antibonding $= 2$. Bond order $= \tfrac12(6 - 2) = 2$.

So the hypothetical $\ce{C2}$ would be **paramagnetic with bond order 2**. Real $\ce{C2}$, with s–p mixing, is $(\sigma 2s)^2(\sigma^{*}2s)^2(\pi 2p_x)^2(\pi 2p_y)^2$: also bond order 2, but diamagnetic. The bond order does not depend on the order chosen; the magnetism does, and the observed diamagnetism of $\ce{C2}$ is evidence for s–p mixing.`,
      commonMistakes: [
        md`Choosing B: that describes real $\ce{C2}$, not the hypothetical one asked about.`,
        "Choosing C: counting all six electrons beyond σ*2s as bonding pairs without subtracting the two antibonding electrons.",
      ],
    },
  ],
};
