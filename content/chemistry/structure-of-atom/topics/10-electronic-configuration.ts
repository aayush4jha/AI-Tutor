import { md, type TopicContent } from "../../../types";

export const electronicConfiguration: TopicContent = {
  slug: "electronic-configuration",
  name: "Electronic configuration and extra stability",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "electronic configuration of elements and extra stability of half-filled and completely filled orbitals",
    jee_advanced: "(implied by) Aufbau principle; electronic configuration of elements (Periodicity)",
  },
  prerequisites: ["aufbau-pauli-and-hund"],
  subtopics: [
    { slug: "writing-configurations", name: "Writing configurations of atoms" },
    { slug: "extra-stability", name: "Extra stability of half-filled and filled subshells" },
    { slug: "ions-and-unpaired", name: "Configurations of ions and unpaired electrons" },
  ],
  objectives: [
    "Write the ground-state electronic configurations of the elements up to Z = 30 in full and noble-gas notation.",
    "Explain the configurations of chromium and copper using symmetry and exchange energy of half-filled and completely filled subshells.",
    "Write the configurations of cations and anions, removing 4s electrons before 3d electrons for transition-metal ions.",
    "Calculate the number of unpaired electrons in atoms and ions, and link valence configurations to the position of an element in the periodic table.",
  ],
  misconceptions: [
    "Writing Cr as [Ar] 3d⁴ 4s² and Cu as [Ar] 3d⁹ 4s²: the observed configurations are [Ar] 3d⁵ 4s¹ and [Ar] 3d¹⁰ 4s¹.",
    "Removing 3d electrons first when forming transition-metal cations: the 4s electrons are lost first, so Fe²⁺ is [Ar] 3d⁶, not [Ar] 3d⁴ 4s².",
    "Thinking half-filled stability comes only from symmetry: the larger exchange energy of parallel spins is the main reason.",
    "Assuming every element of a group has exactly the same configuration: they share the same valence configuration, with a different n.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{Cr}: [\text{Ar}]\,3d^5\,4s^1, \qquad \text{Cu}: [\text{Ar}]\,3d^{10}\,4s^1`, description: "The two exceptions among the first 30 elements" },
    { latex: String.raw`\text{exchange pairs} = \frac{k(k - 1)}{2}`, description: "Exchanges possible among k electrons of parallel spin in a subshell" },
    { latex: String.raw`\text{Fe}^{2+}: [\text{Ar}]\,3d^6, \qquad \text{Fe}^{3+}: [\text{Ar}]\,3d^5`, description: "Transition-metal cations lose 4s electrons first" },
  ],
  lesson: {
    title: "Electronic Configuration and Extra Stability",
    overview: md`The electronic configuration of an atom is the address list of all its electrons: which shells and subshells they occupy and how many sit in each. It decides the element's chemistry: its valency, its magnetic behaviour and its place in the periodic table. In this lesson you will write configurations with the Aufbau, Pauli and Hund rules, see why chromium and copper break the expected pattern, write configurations of ions correctly, and count unpaired electrons.`,
    sections: [
      {
        kind: "concept",
        id: "writing-configurations",
        title: "Writing configurations",
        markdown: md`A configuration lists the occupied subshells in order with the number of electrons as a superscript. Sodium ($Z = 11$):

$$1s^2\,2s^2\,2p^6\,3s^1.$$

**Noble-gas (core) notation.** Replace the filled inner part by the symbol of the preceding noble gas in square brackets: sodium is $[\text{Ne}]\,3s^1$. The electrons written after the core are, for main-group elements, the **valence electrons**.

**Orbital diagrams** show each orbital as a box, applying Pauli and Hund. For nitrogen: $1s$ (↑↓), $2s$ (↑↓), $2p$ (↑)(↑)(↑).

**The first transition series** (filling 3d after 4s). Expected and observed configurations agree except at Cr and Cu:

| Element | $Z$ | Configuration | Unpaired electrons |
|---|---|---|---|
| Sc | 21 | $[\text{Ar}]\,3d^1\,4s^2$ | 1 |
| Ti | 22 | $[\text{Ar}]\,3d^2\,4s^2$ | 2 |
| V | 23 | $[\text{Ar}]\,3d^3\,4s^2$ | 3 |
| **Cr** | 24 | $[\text{Ar}]\,3d^5\,4s^1$ | 6 |
| Mn | 25 | $[\text{Ar}]\,3d^5\,4s^2$ | 5 |
| Fe | 26 | $[\text{Ar}]\,3d^6\,4s^2$ | 4 |
| Co | 27 | $[\text{Ar}]\,3d^7\,4s^2$ | 3 |
| Ni | 28 | $[\text{Ar}]\,3d^8\,4s^2$ | 2 |
| **Cu** | 29 | $[\text{Ar}]\,3d^{10}\,4s^1$ | 1 |
| Zn | 30 | $[\text{Ar}]\,3d^{10}\,4s^2$ | 0 |

By convention the subshells are often written in order of $n$ (3d before 4s), even though 4s filled first.

**Configuration and periodicity.** Elements with similar outer configurations fall in the same group and behave alike: Li, Na and K are all $ns^1$; F, Cl and Br are all $ns^2\,np^5$. The subshell receiving the last electron gives the **block**: s-block (groups 1 and 2), p-block (groups 13 to 18), d-block (transition elements), f-block (lanthanoids and actinoids). The period number is the highest $n$ in the configuration.`,
      },
      {
        kind: "concept",
        id: "extra-stability",
        title: "Extra stability of half-filled and filled subshells",
        markdown: md`Chromium "should" be $[\text{Ar}]\,3d^4\,4s^2$, but it is $[\text{Ar}]\,3d^5\,4s^1$. Copper "should" be $[\text{Ar}]\,3d^9\,4s^2$, but it is $[\text{Ar}]\,3d^{10}\,4s^1$. In each case one 4s electron moves into 3d to make the d subshell **exactly half-filled** ($d^5$) or **completely filled** ($d^{10}$). This is possible because 4s and 3d are very close in energy, and it is favourable for two reasons.

**1. Symmetrical distribution.** A half-filled or filled subshell has every orbital equally occupied, so the electron cloud is symmetrical. The electrons shield each other relatively poorly and are held more strongly by the nucleus, which lowers the energy.

**2. Exchange energy (the more important reason).** Electrons of parallel spin in degenerate orbitals can exchange positions; every such possible exchange lowers the energy (this "exchange energy" is the reason behind Hund's rule). Among $k$ electrons of the same spin in a subshell the number of exchange pairs is

$$\frac{k(k - 1)}{2}.$$

| d configuration | parallel spins | exchange pairs |
|---|---|---|
| $d^4$ (↑)(↑)(↑)(↑)( ) | 4 | 6 |
| $d^5$ (↑)(↑)(↑)(↑)(↑) | 5 | 10 |

Moving from $3d^4\,4s^2$ to $3d^5\,4s^1$ raises the number of exchanges in 3d from 6 to 10, and the stabilisation outweighs the small cost of promoting an electron. The same reasoning makes $d^{10}$ (two sets of 5 parallel spins: $10 + 10 = 20$ exchanges) especially stable.

Half-filled and filled p subshells show the same effect in ionisation energies: nitrogen ($2p^3$) has a higher first ionisation energy than oxygen ($2p^4$).`,
      },
      {
        kind: "concept",
        id: "ions-and-unpaired",
        title: "Configurations of ions and unpaired electrons",
        markdown: md`**Anions** gain electrons into the next available orbital by the Aufbau order: $\ce{Cl-}$ ($18$ electrons) is $[\text{Ne}]\,3s^2\,3p^6$, the same as argon. Species with the same number of electrons are **isoelectronic**.

**Main-group cations** lose electrons from the outermost subshell: $\ce{Na+}$ is $1s^2\,2s^2\,2p^6$.

**Transition-metal cations** lose their **4s electrons first**, then 3d. Once 3d is occupied, the 4s electrons are the outermost and the most easily removed, even though 4s filled first. So:

- Fe: $[\text{Ar}]\,3d^6\,4s^2$
- $\ce{Fe^2+}$: $[\text{Ar}]\,3d^6$ (both 4s electrons gone)
- $\ce{Fe^3+}$: $[\text{Ar}]\,3d^5$ (then one 3d electron)

The half-filled $3d^5$ of $\ce{Fe^3+}$ is one reason iron(III) is so common.

**Counting unpaired electrons.** Fill the partly filled subshell by Hund's rule. Substances with unpaired electrons are **paramagnetic** (attracted by a magnetic field); those with all electrons paired are **diamagnetic**. For a $d^k$ ion: $k = 1$ to $5$ gives $k$ unpaired; $k = 6$ to $10$ gives $10 - k$.`,
      },
      {
        kind: "example",
        id: "example-copper-iron",
        title: "Worked example: copper, Cu²⁺ and Fe²⁺",
        problem: md`Write the ground-state configurations of Cu ($Z = 29$), $\ce{Cu^2+}$ and $\ce{Fe^2+}$ ($Z_{\text{Fe}} = 26$) in noble-gas notation, and find the number of unpaired electrons in each. Which of them are paramagnetic?`,
        solution: md`**Cu:** the expected $[\text{Ar}]\,3d^9\,4s^2$ becomes the observed $[\text{Ar}]\,3d^{10}\,4s^1$ (filled 3d). The 3d subshell is full; the single 4s electron is unpaired: **1 unpaired**.

**$\ce{Cu^2+}$** ($29 - 2 = 27$ electrons): remove the 4s electron first, then one 3d electron: $[\text{Ar}]\,3d^9$. Orbital diagram (↑↓)(↑↓)(↑↓)(↑↓)(↑): **1 unpaired**.

**$\ce{Fe^2+}$** ($26 - 2 = 24$ electrons): Fe is $[\text{Ar}]\,3d^6\,4s^2$; remove both 4s electrons: $[\text{Ar}]\,3d^6$. By Hund's rule (↑↓)(↑)(↑)(↑)(↑): **4 unpaired**.

All three have unpaired electrons, so all are **paramagnetic**. Note that $\ce{Fe^2+}$ (24 electrons) has the same number of electrons as a Cr atom, but not the same configuration ($3d^6$ against $3d^5\,4s^1$): isoelectronic species need not have identical configurations when transition metals are involved.`,
      },
      {
        kind: "check",
        id: "check-copper",
        title: "Quick check",
        prompt: md`What is the ground-state electronic configuration of copper ($Z = 29$)?`,
        options: [
          { id: "A", text: md`$[\text{Ar}]\,3d^9\,4s^2$` },
          { id: "B", text: md`$[\text{Ar}]\,3d^{10}\,4s^1$` },
          { id: "C", text: md`$[\text{Ar}]\,3d^{10}$` },
          { id: "D", text: md`$[\text{Ar}]\,3d^8\,4s^2\,4p^1$` },
        ],
        correctOptionId: "B",
        explanation: md`The simple Aufbau order would give $3d^9\,4s^2$ (A), but a completely filled 3d subshell is extra stable (symmetry and exchange energy), so one 4s electron moves into 3d, giving $[\text{Ar}]\,3d^{10}\,4s^1$. Option C has only 28 electrons (it is $\ce{Cu+}$), and D wrongly puts an electron in 4p before 3d is full.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Fill by Aufbau, Pauli and Hund; use noble-gas cores, e.g. $\text{Na} = [\text{Ne}]\,3s^1$.
- Exceptions up to $Z = 30$: $\text{Cr} = [\text{Ar}]\,3d^5\,4s^1$ and $\text{Cu} = [\text{Ar}]\,3d^{10}\,4s^1$.
- Half-filled and filled subshells are extra stable because of symmetry and, mainly, larger exchange energy ($k(k-1)/2$ exchange pairs for $k$ parallel spins).
- Transition-metal cations lose 4s electrons before 3d: $\ce{Fe^2+} = [\text{Ar}]\,3d^6$, $\ce{Fe^3+} = [\text{Ar}]\,3d^5$.
- Unpaired electrons: $k$ for $d^1$ to $d^5$, $10 - k$ for $d^6$ to $d^{10}$; any unpaired electron makes the species paramagnetic.
- Similar valence configurations give similar chemistry: this is the basis of the periodic table.`,
      },
    ],
  },
  notes: md`## Electronic configuration

### Writing configurations
- Fill in Aufbau order, at most 2 electrons per orbital (Pauli), singly first in degenerate orbitals (Hund).
- Noble-gas notation: $\text{K} = [\text{Ar}]\,4s^1$; $\text{Cl} = [\text{Ne}]\,3s^2\,3p^5$.
- Check the electron count: the superscripts must add up to $Z$ (minus the charge for a cation, plus it for an anion).

### First transition series
$\text{Sc}$ to $\text{Zn}$: $[\text{Ar}]\,3d^{1\text{ to }10}\,4s^2$, except
- $\text{Cr} = [\text{Ar}]\,3d^5\,4s^1$ (6 unpaired)
- $\text{Cu} = [\text{Ar}]\,3d^{10}\,4s^1$ (1 unpaired)

### Extra stability
Half-filled ($p^3$, $d^5$, $f^7$) and completely filled ($p^6$, $d^{10}$, $f^{14}$) subshells are extra stable because of:
1. symmetrical electron distribution;
2. maximum exchange energy. For $k$ parallel spins, the number of exchange pairs is $k(k-1)/2$: $d^4$ gives 6, $d^5$ gives 10.

### Ions
- Anions: add electrons in Aufbau order ($\ce{O^2-} = [\text{Ne}]$).
- Main-group cations: remove from the outermost subshell.
- Transition-metal cations: remove $4s$ before $3d$.
  - $\ce{Fe^2+} = [\text{Ar}]\,3d^6$ (4 unpaired), $\ce{Fe^3+} = [\text{Ar}]\,3d^5$ (5 unpaired)
  - $\ce{Mn^2+} = [\text{Ar}]\,3d^5$, $\ce{Cu+} = [\text{Ar}]\,3d^{10}$, $\ce{Cu^2+} = [\text{Ar}]\,3d^9$, $\ce{Zn^2+} = [\text{Ar}]\,3d^{10}$

### Unpaired electrons and magnetism
- $d^k$: unpaired $= k$ for $k \le 5$, $10 - k$ for $k \ge 5$.
- Unpaired electrons: paramagnetic. All paired: diamagnetic.

### Periodicity
- Same valence configuration means same group and similar chemistry.
- Block = subshell receiving the last electron (s, p, d, f).
- Period = highest principal quantum number occupied.

### Common mistakes
- Writing Cr and Cu by the simple Aufbau order.
- Removing 3d electrons before 4s in cations.
- Miscounting electrons in ions.
- Assuming isoelectronic transition-metal species have identical configurations.`,
  practice: [
    {
      key: "structure-of-atom-econfig-p1",
      subtopic: "extra-stability",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the ground-state electronic configuration of chromium ($Z = 24$)?`,
      options: [
        { id: "A", text: md`$[\text{Ar}]\,3d^4\,4s^2$` },
        { id: "B", text: md`$[\text{Ar}]\,3d^5\,4s^1$` },
        { id: "C", text: md`$[\text{Ar}]\,3d^6$` },
        { id: "D", text: md`$[\text{Ar}]\,3d^3\,4s^2\,4p^1$` },
      ],
      correct: "B",
      hints: [
        "Chromium is one of the two exceptions in the first transition series.",
        "Which configuration gives a half-filled d subshell?",
      ],
      solution: md`The simple Aufbau order predicts $[\text{Ar}]\,3d^4\,4s^2$, but one 4s electron moves into 3d to give the extra-stable half-filled $3d^5$:

$$\text{Cr}: [\text{Ar}]\,3d^5\,4s^1.$$

This configuration has 6 unpaired electrons and the maximum exchange energy.`,
      commonMistakes: [
        "Option A: following the Aufbau order without the exception.",
        "Option C: this has 24 electrons but leaves 4s empty, which is not observed for the neutral atom.",
      ],
    },
    {
      key: "structure-of-atom-econfig-p2",
      subtopic: "ions-and-unpaired",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the ground-state electronic configuration of the $\ce{Fe^3+}$ ion? ($Z$ for Fe $= 26$.)`,
      options: [
        { id: "A", text: md`$[\text{Ar}]\,3d^3\,4s^2$` },
        { id: "B", text: md`$[\text{Ar}]\,3d^6$` },
        { id: "C", text: md`$[\text{Ar}]\,3d^5$` },
        { id: "D", text: md`$[\text{Ar}]\,3d^4\,4s^1$` },
      ],
      correct: "C",
      hints: [
        md`Start from Fe: $[\text{Ar}]\,3d^6\,4s^2$. $\ce{Fe^3+}$ has $26 - 3 = 23$ electrons.`,
        "Transition-metal atoms lose their 4s electrons first, then 3d electrons.",
      ],
      solution: md`Fe is $[\text{Ar}]\,3d^6\,4s^2$. Removing three electrons: first the two 4s electrons, then one 3d electron:

$$\ce{Fe^3+}: [\text{Ar}]\,3d^5.$$

It has 23 electrons and a half-filled 3d subshell with 5 unpaired electrons.`,
      commonMistakes: [
        "Option A: removing 3d electrons before 4s.",
        md`Option B: that is $\ce{Fe^2+}$ (only two electrons removed).`,
      ],
    },
    {
      key: "structure-of-atom-econfig-p3",
      subtopic: "ions-and-unpaired",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 16,
      stem: md`Find the **total** number of unpaired electrons in the ground states of Cr ($Z = 24$), $\ce{Mn^2+}$ ($Z_{\text{Mn}} = 25$), $\ce{Fe^3+}$ ($Z_{\text{Fe}} = 26$) and $\ce{Cu+}$ ($Z_{\text{Cu}} = 29$), taken together.`,
      hints: [
        "Write each configuration first, remembering the Cr and Cu exceptions and that cations lose 4s electrons first.",
        md`Cr: $3d^5\,4s^1$. $\ce{Mn^2+}$: $3d^5$. $\ce{Fe^3+}$: $3d^5$. $\ce{Cu+}$: $3d^{10}$.`,
      ],
      solution: md`- Cr: $[\text{Ar}]\,3d^5\,4s^1$: 5 (in 3d) $+ 1$ (in 4s) $= 6$
- $\ce{Mn^2+}$: $[\text{Ar}]\,3d^5$: $5$
- $\ce{Fe^3+}$: $[\text{Ar}]\,3d^5$: $5$
- $\ce{Cu+}$: $[\text{Ar}]\,3d^{10}$: $0$

Total $= 6 + 5 + 5 + 0 = 16$.`,
      commonMistakes: [
        md`Writing Cr as $3d^4\,4s^2$ (4 unpaired), which gives 14.`,
        md`Writing $\ce{Cu+}$ as $3d^9\,4s^1$ (2 unpaired) by removing a 3d electron first.`,
      ],
    },
    {
      key: "structure-of-atom-econfig-p4",
      subtopic: "extra-stability",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Exchange energy stabilises electrons of parallel spin in degenerate orbitals; each pair of such electrons counts as one possible exchange. How many possible exchanges are there in a half-filled d subshell ($d^5$, all spins parallel)?`,
      options: [
        { id: "A", text: "5" },
        { id: "B", text: "20" },
        { id: "C", text: "4" },
        { id: "D", text: "10" },
      ],
      correct: "D",
      hints: [
        md`Count the distinct pairs that can be formed from 5 electrons.`,
        md`Number of pairs $= \dfrac{k(k - 1)}{2}$ with $k = 5$.`,
      ],
      solution: md`Each exchange involves one pair of parallel-spin electrons. The number of distinct pairs among $k = 5$ electrons is

$$\frac{5 \times 4}{2} = 10.$$

Counting step by step: the first electron can exchange with 4 others, the second with 3 new ones, and so on: $4 + 3 + 2 + 1 = 10$. For $d^4$ the count is only $6$, which is why Cr prefers $3d^5\,4s^1$.`,
      commonMistakes: [
        md`Answering 20: counting each pair twice ($5 \times 4$).`,
        "Answering 4: counting only the exchanges of one electron.",
      ],
    },
    {
      key: "structure-of-atom-econfig-p5",
      subtopic: "ions-and-unpaired",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Which pair of species has the **same** number of unpaired electrons in the ground state? (Atomic numbers: V 23, Cr 24, Mn 25, Fe 26, Co 27, Ni 28, Cu 29.)`,
      options: [
        { id: "A", text: md`$\ce{Fe^2+}$ and $\ce{Co^2+}$` },
        { id: "B", text: md`Cr and Mn` },
        { id: "C", text: md`$\ce{V^2+}$ and $\ce{Cr^3+}$` },
        { id: "D", text: md`$\ce{Ni^2+}$ and $\ce{Cu^2+}$` },
      ],
      correct: "C",
      hints: [
        "Write each configuration, removing 4s electrons before 3d for the cations.",
        md`For $d^k$: unpaired $= k$ if $k \le 5$, and $10 - k$ if $k \ge 5$.`,
      ],
      solution: md`- A: $\ce{Fe^2+} = [\text{Ar}]\,3d^6$ (4 unpaired); $\ce{Co^2+} = [\text{Ar}]\,3d^7$ (3). Different.
- B: Cr $= [\text{Ar}]\,3d^5\,4s^1$ (6); Mn $= [\text{Ar}]\,3d^5\,4s^2$ (5). Different.
- C: $\ce{V^2+}$: V is $[\text{Ar}]\,3d^3\,4s^2$, so $\ce{V^2+} = [\text{Ar}]\,3d^3$ (3). $\ce{Cr^3+}$: Cr is $[\text{Ar}]\,3d^5\,4s^1$; remove the 4s electron and two 3d electrons: $[\text{Ar}]\,3d^3$ (3). **Same.** ✓
- D: $\ce{Ni^2+} = [\text{Ar}]\,3d^8$ (2); $\ce{Cu^2+} = [\text{Ar}]\,3d^9$ (1). Different.

$\ce{V^2+}$ and $\ce{Cr^3+}$ are isoelectronic (21 electrons each) with the same $3d^3$ configuration.`,
      commonMistakes: [
        md`Choosing B: counting only the five 3d electrons of Cr and matching them with Mn; the $4s^1$ electron of Cr is also unpaired, making 6.`,
        md`Removing 3d electrons before 4s when forming $\ce{Cr^3+}$.`,
      ],
    },
  ],
};
