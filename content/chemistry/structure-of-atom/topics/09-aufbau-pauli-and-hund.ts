import { md, type TopicContent } from "../../../types";

export const aufbauPauliAndHund: TopicContent = {
  slug: "aufbau-pauli-and-hund",
  name: "Aufbau principle, Pauli exclusion and Hund's rule",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "rules for filling electrons in orbitals – Aufbau principle, Pauli's exclusion principle and Hund's rule",
    jee_advanced: "Aufbau principle; Pauli's exclusion principle and Hund's rule",
  },
  prerequisites: ["quantum-numbers"],
  subtopics: [
    { slug: "aufbau-order", name: "The Aufbau principle and the (n + l) rule" },
    { slug: "pauli", name: "Pauli's exclusion principle" },
    { slug: "hund", name: "Hund's rule of maximum multiplicity" },
  ],
  objectives: [
    "Arrange orbitals of a multi-electron atom in order of increasing energy using the (n + l) rule.",
    "Explain, in terms of shielding and penetration, why orbital energy in a multi-electron atom depends on both n and l.",
    "Apply Pauli's exclusion principle to find the capacity of orbitals, subshells and shells, including in hypothetical rule changes.",
    "Draw orbital (box) diagrams that obey Hund's rule and count the unpaired electrons.",
  ],
  misconceptions: [
    "Thinking 4s is always lower in energy than 3d: the (n + l) order describes filling in neutral atoms; in hydrogen 3d is lower, and once 3d is occupied in transition-metal ions the 4s electrons are lost first.",
    "Pairing electrons in one p orbital before the other p orbitals have one electron each: Hund's rule requires single occupation of degenerate orbitals first.",
    "Drawing two parallel arrows in one orbital: that violates Pauli's principle, because the two electrons would have all four quantum numbers the same.",
    "Breaking an (n + l) tie in favour of the higher n: when n + l is equal, the orbital with the lower n fills first.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{lower } (n + l) \text{ fills first; if equal, lower } n \text{ first}`, description: "Bohr–Bury (n + l) rule for filling order" },
    { latex: String.raw`1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s`, description: "Order of filling" },
    { latex: String.raw`\text{max electrons per orbital} = 2`, description: "Consequence of Pauli's principle" },
  ],
  lesson: {
    title: "Aufbau Principle, Pauli Exclusion and Hund's Rule",
    overview: md`Knowing the orbitals is not enough; we need to know how an atom's electrons are distributed among them. Three rules do the job. The **Aufbau principle** says which orbitals fill first, **Pauli's exclusion principle** says how many electrons each orbital can take, and **Hund's rule** says how electrons spread among orbitals of equal energy. In this lesson you will learn the energy order of orbitals in multi-electron atoms and why it differs from hydrogen, then build orbital diagrams that obey all three rules.`,
    sections: [
      {
        kind: "concept",
        id: "multi-electron-energies",
        title: "Orbital energies in multi-electron atoms",
        markdown: md`In hydrogen, the energy of an orbital depends only on $n$. In an atom with several electrons, each electron feels not only the attraction of the nucleus but also the repulsion of the other electrons.

**Shielding.** Inner electrons partly cancel the nuclear charge felt by outer ones. An outer electron experiences an **effective nuclear charge** $Z_{\text{eff}}$ smaller than $Z$.

**Penetration.** Orbitals of different shape get close to the nucleus to different extents. The radial probability of an s orbital has inner peaks near the nucleus (you saw the small inner peak of 2s), so an s electron **penetrates** the inner shells and is shielded less. A p electron penetrates less, and a d electron less still. So, within one shell,

$$Z_{\text{eff}}:\ s > p > d > f \qquad\Rightarrow\qquad \text{energy}:\ ns < np < nd < nf.$$

The degeneracy of hydrogen is lifted: in a multi-electron atom the energy depends on both $n$ and $l$.

The penetration effect can be large enough to push a subshell of a higher shell below one of a lower shell. The classic case: in potassium and calcium the **4s** orbital lies below **3d**, because a 4s electron, despite its larger average distance, spends some time very close to the nucleus.`,
      },
      {
        kind: "concept",
        id: "aufbau-order",
        title: "The Aufbau principle and the (n + l) rule",
        markdown: md`**Aufbau principle** (German *aufbauen*, "to build up"): in the ground state of an atom, electrons occupy orbitals in order of increasing energy, filling the lowest available orbital first.

A practical rule for the energy order is the **$(n + l)$ rule** (Bohr–Bury rule):

1. The orbital with the **lower value of $(n + l)$** has the lower energy and fills first.
2. If two orbitals have the **same $(n + l)$**, the one with the **lower $n$** fills first.

| Orbital | 1s | 2s | 2p | 3s | 3p | 4s | 3d | 4p | 5s | 4d | 5p | 6s | 4f | 5d | 6p | 7s |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $n + l$ | 1 | 2 | 3 | 3 | 4 | 4 | 5 | 5 | 5 | 6 | 6 | 6 | 7 | 7 | 7 | 7 |

So the filling order is

$$1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s,\ 4f,\ 5d,\ 6p,\ 7s,\ 5f,\ 6d,\ 7p.$$

For example, 4s ($4 + 0 = 4$) fills before 3d ($3 + 2 = 5$); and among 3d, 4p, 5s (all with $n + l = 5$) the order is $3d < 4p < 5s$ by lower $n$.

A few elements break this simple order (chromium and copper are the famous ones); they are treated in the next topic.`,
      },
      {
        kind: "concept",
        id: "pauli-and-hund",
        title: "Pauli's exclusion principle and Hund's rule",
        markdown: md`**Pauli's exclusion principle (1926):** no two electrons in an atom can have the same set of all four quantum numbers.

Two electrons in the same orbital already share $n$, $l$ and $m_l$, so they must differ in $m_s$: one $+\tfrac12$, the other $-\tfrac12$. Consequences:

- An orbital holds **at most two electrons**, and they must have **opposite spins** (they are "paired").
- A subshell holds $2(2l + 1)$ electrons and a shell $2n^2$.

**Hund's rule of maximum multiplicity:** electrons do not pair up in orbitals of the same subshell (degenerate orbitals) until **each orbital of that subshell has one electron**. The singly occupied orbitals have electrons with **parallel spins**.

So pairing in p starts with the 4th electron, in d with the 6th, and in f with the 8th. The reasons: electrons in separate orbitals are farther apart and repel less, and parallel spins gain a stabilising **exchange energy**.

**Orbital (box) diagrams.** Each orbital is a box, each electron an arrow. For the 2p subshell:

| Atom | $2p$ electrons | Diagram | Unpaired |
|---|---|---|---|
| C | 2 | (↑)(↑)( ) | 2 |
| N | 3 | (↑)(↑)(↑) | 3 |
| O | 4 | (↑↓)(↑)(↑) | 2 |
| F | 5 | (↑↓)(↑↓)(↑) | 1 |
| Ne | 6 | (↑↓)(↑↓)(↑↓) | 0 |

Arrangements such as (↑↓)(↑)( ) for nitrogen are excited states (they break Hund's rule), and (↑↑) in one box is impossible (it breaks Pauli's principle).`,
      },
      {
        kind: "example",
        id: "example-order-and-diagram",
        title: "Worked example: ordering orbitals and drawing sulphur",
        problem: md`(a) Arrange the orbitals 5p, 4f, 6s and 5d in order of increasing energy using the $(n + l)$ rule. (b) Write the ground-state configuration of sulphur ($Z = 16$), draw the orbital diagram of its 3p subshell, and state the number of unpaired electrons.`,
        solution: md`**(a)** Compute $n + l$:

- 5p: $5 + 1 = 6$
- 6s: $6 + 0 = 6$
- 4f: $4 + 3 = 7$
- 5d: $5 + 2 = 7$

Lower $n + l$ first: 5p and 6s (6) come before 4f and 5d (7). Ties go to the lower $n$: $5p < 6s$ and $4f < 5d$. So

$$5p < 6s < 4f < 5d.$$

**(b)** Fill 16 electrons in Aufbau order: $1s^2\,2s^2\,2p^6\,3s^2\,3p^4$ (check: $2 + 2 + 6 + 2 + 4 = 16$).

The 3p subshell has four electrons in three orbitals. By Hund's rule, the first three go in singly with parallel spins; the fourth must pair (Pauli: with opposite spin):

$$3p:\ (\uparrow\downarrow)(\uparrow)(\uparrow)$$

Sulphur has **2 unpaired electrons**.`,
      },
      {
        kind: "check",
        id: "check-pauli",
        title: "Quick check",
        prompt: "Which statement follows directly from Pauli's exclusion principle?",
        options: [
          { id: "A", text: "Electrons fill the lowest-energy orbitals available first." },
          { id: "B", text: "An orbital can hold at most two electrons, and they must have opposite spins." },
          { id: "C", text: "Electrons occupy degenerate orbitals singly before pairing." },
          { id: "D", text: "The 4s orbital fills before the 3d orbital." },
        ],
        correctOptionId: "B",
        explanation: md`Two electrons in one orbital share $n$, $l$ and $m_l$, so Pauli's principle (no two electrons with all four quantum numbers equal) forces them to have different $m_s$, i.e. opposite spins, and leaves no room for a third. A is the Aufbau principle, C is Hund's rule, and D comes from the $(n + l)$ rule.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- In multi-electron atoms, shielding and penetration make energy depend on $n$ and $l$: $ns < np < nd < nf$.
- Aufbau: fill the lowest-energy orbitals first. Order by the $(n + l)$ rule; for equal $n + l$, lower $n$ first.
- Order: $1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s$.
- Pauli: no two electrons share all four quantum numbers, so at most two electrons per orbital, with opposite spins.
- Hund: in degenerate orbitals, occupy singly with parallel spins before pairing; pairing begins at $p^4$, $d^6$, $f^8$.`,
      },
    ],
  },
  notes: md`## Aufbau, Pauli and Hund

### Why energy depends on n and l
- Inner electrons **shield** outer ones, reducing the effective nuclear charge.
- s orbitals **penetrate** closest to the nucleus, then p, d, f; so within a shell $ns < np < nd < nf$.
- Penetration can reverse shells: 4s lies below 3d in K and Ca.
- In hydrogen (one electron) there is no shielding, so all orbitals of a shell are degenerate.

### Aufbau principle and (n + l) rule
Electrons enter the lowest-energy available orbital.
1. Lower $(n + l)$ fills first.
2. Equal $(n + l)$: lower $n$ fills first.

Order: $1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p$.

### Pauli's exclusion principle
No two electrons in an atom have the same four quantum numbers.
- At most 2 electrons per orbital, with opposite spins.
- Capacity: subshell $2(2l + 1)$; shell $2n^2$.
- Hypothetical variants: if $m_s$ could take $k$ values, each orbital would hold $k$ electrons and each capacity would scale by $k/2$.

### Hund's rule
In degenerate orbitals, electrons go in singly with parallel spins before any pairing.
- Pairing starts at the 4th p, 6th d and 8th f electron.
- Unpaired electrons in $p^1$ to $p^6$: 1, 2, 3, 2, 1, 0. In $d^1$ to $d^{10}$: 1, 2, 3, 4, 5, 4, 3, 2, 1, 0.
- Atoms with unpaired electrons are paramagnetic; with none, diamagnetic.

### Counting with spin
Each filled orbital contributes one $+\tfrac12$ and one $-\tfrac12$ electron. The spins of unpaired electrons are parallel, all $+\tfrac12$ or all $-\tfrac12$ by convention, so questions about one spin value ask for the **maximum** possible number.

### Common mistakes
- Breaking an $(n + l)$ tie by the higher $n$.
- Pairing before every degenerate orbital is singly occupied.
- Putting parallel spins in one orbital.
- Applying the filling order of neutral atoms to ions of transition metals.`,
  practice: [
    {
      key: "structure-of-atom-aufbau-p1",
      subtopic: "aufbau-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`According to the $(n + l)$ rule, which is the correct order of **increasing** energy for the orbitals 4s, 3d, 4p and 5s in a multi-electron atom?`,
      options: [
        { id: "A", text: md`$4s < 3d < 4p < 5s$` },
        { id: "B", text: md`$3d < 4s < 4p < 5s$` },
        { id: "C", text: md`$4s < 4p < 3d < 5s$` },
        { id: "D", text: md`$4s < 3d < 5s < 4p$` },
      ],
      correct: "A",
      hints: [
        md`Compute $n + l$ for each: 4s, 3d, 4p, 5s.`,
        md`3d, 4p and 5s all have $n + l = 5$. For a tie, the lower $n$ comes first.`,
      ],
      solution: md`$n + l$: 4s $= 4$; 3d $= 5$; 4p $= 5$; 5s $= 5$.

4s has the lowest value, so it comes first. The other three tie at 5, so they are ordered by $n$: 3d ($n = 3$), then 4p ($n = 4$), then 5s ($n = 5$).

$$4s < 3d < 4p < 5s.$$`,
      commonMistakes: [
        "Option B: using the hydrogen order (by n alone) for a multi-electron atom.",
        "Option D: breaking the tie in favour of s orbitals instead of lower n.",
      ],
    },
    {
      key: "structure-of-atom-aufbau-p2",
      subtopic: "hund",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The 2p subshell of nitrogen contains three electrons. In the diagrams below each pair of brackets is one 2p orbital and each arrow one electron. Which arrangement **violates Hund's rule but not Pauli's exclusion principle**?`,
      options: [
        { id: "A", text: "(↑↓)(↑)( )" },
        { id: "B", text: "(↑)(↑)(↑)" },
        { id: "C", text: "(↑↑)(↑)( )" },
        { id: "D", text: "(↓)(↓)(↓)" },
      ],
      correct: "A",
      hints: [
        "Pauli: two electrons in one orbital must have opposite spins.",
        "Hund: in degenerate orbitals, every orbital gets one electron before any pairing.",
      ],
      solution: md`- **A:** one orbital is doubly occupied (with opposite spins, so Pauli is satisfied) while another is empty. Pairing before all three orbitals have one electron **violates Hund's rule**. ✓
- **B:** three singly occupied orbitals with parallel spins: obeys both rules (the ground state).
- **C:** two electrons with the **same** spin in one orbital: violates **Pauli's** principle.
- **D:** three parallel spins pointing down: equivalent to B, obeys both rules.`,
      commonMistakes: [
        "Choosing C: it does break a rule, but the rule it breaks is Pauli's, not Hund's.",
        "Choosing D: the direction of the parallel spins (all up or all down) does not matter.",
      ],
    },
    {
      key: "structure-of-atom-aufbau-p3",
      subtopic: "pauli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 9,
      stem: md`What is the **maximum** number of electrons with $m_s = +\tfrac12$ in a ground-state phosphorus atom ($Z = 15$)?`,
      hints: [
        md`Write the configuration and find which electrons are paired. Each paired orbital has exactly one $+\tfrac12$ electron.`,
        md`The three 3p electrons have parallel spins; for the maximum, take them all as $+\tfrac12$.`,
      ],
      solution: md`Phosphorus: $1s^2\,2s^2\,2p^6\,3s^2\,3p^3$.

- Paired electrons: $1s^2\,2s^2\,2p^6\,3s^2$ = 12 electrons in 6 filled orbitals. Each filled orbital has one $+\tfrac12$ and one $-\tfrac12$ electron: **6** with $+\tfrac12$.
- $3p^3$: by Hund's rule, three unpaired electrons with parallel spins. They can all be $+\tfrac12$: **3** more.

Maximum $= 6 + 3 = 9$.`,
      commonMistakes: [
        md`Answering $7.5$ or $8$: halving the total; the unpaired electrons all share the same spin.`,
        md`Answering $6$: forgetting that the unpaired spins can be $+\tfrac12$.`,
      ],
    },
    {
      key: "structure-of-atom-aufbau-p4",
      subtopic: "aufbau-order",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: "In potassium, the 19th electron enters the 4s orbital rather than a 3d orbital. Which explanation is correct?",
      options: [
        { id: "A", text: "A 4s electron penetrates closer to the nucleus than a 3d electron, is less shielded by the inner electrons, and so has lower energy." },
        { id: "B", text: "The 4s orbital is smaller than the 3d orbital, so its electron is closer to the nucleus on average." },
        { id: "C", text: "The value of (n + l) for 4s is greater than for 3d." },
        { id: "D", text: "Hund's rule forbids a single electron from entering a d subshell." },
      ],
      correct: "A",
      hints: [
        "Think about the inner peaks of the radial probability of an s orbital.",
        md`Compute $n + l$ for 4s and 3d to test option C.`,
      ],
      solution: md`The radial probability of 4s has small inner maxima close to the nucleus, inside the region occupied by the inner electrons. A 4s electron therefore **penetrates** and feels a higher effective nuclear charge than a 3d electron, whose density stays outside the inner core. That lowers the energy of 4s below 3d in potassium.

- B is false: on average a 4s electron is **farther** from the nucleus than a 3d electron.
- C is false: $n + l$ is $4$ for 4s and $5$ for 3d, so 4s is lower (the rule agrees with the observed order, but the statement as written is wrong).
- D is false: Hund's rule says nothing of the kind.`,
      commonMistakes: [
        "Choosing B: penetration, not average size, explains the lower energy.",
      ],
    },
    {
      key: "structure-of-atom-aufbau-p5",
      subtopic: "pauli",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      answer: 12,
      stem: md`Imagine a universe in which the spin quantum number could take **three** values, $m_s = -\tfrac12, 0, +\tfrac12$, while all other rules (the allowed values of $n$, $l$, $m_l$, the Pauli principle and the Aufbau order) stay the same. How many elements would the **second** period of the periodic table contain?`,
      hints: [
        "By Pauli's principle, how many electrons could now occupy one orbital?",
        md`The second period fills the 2s and 2p subshells. How many orbitals is that?`,
      ],
      solution: md`With three possible values of $m_s$, Pauli's principle would allow **three** electrons per orbital (one for each $m_s$).

The second period fills the $n = 2$ shell: 2s (1 orbital) and 2p (3 orbitals), a total of 4 orbitals. Capacity:

$$4 \times 3 = 12 \text{ electrons},$$

so the second period would contain **12** elements (instead of 8). The first period would contain 3.`,
      commonMistakes: [
        "Answering 8: keeping two electrons per orbital.",
        "Answering 24: multiplying the usual 8 elements by 3; the capacity scales by 3/2 (three electrons per orbital instead of two), not by 3.",
      ],
    },
  ],
};
