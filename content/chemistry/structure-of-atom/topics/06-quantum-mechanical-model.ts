import { md, type TopicContent } from "../../../types";

export const quantumMechanicalModel: TopicContent = {
  slug: "quantum-mechanical-model",
  name: "Quantum mechanical model and wave-function plots",
  difficulty: 4,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "elementary ideas of quantum mechanics, the quantum mechanical model of the atom and its important features, concept of atomic orbitals as one-electron wave functions, variation of ψ and ψ² with r for 1s and 2s orbitals",
    jee_advanced:
      "Qualitative quantum mechanical picture of hydrogen atom: Energies, quantum numbers, wave function and probability density (plots only)",
  },
  prerequisites: ["bohr-model", "heisenberg-uncertainty-principle"],
  subtopics: [
    { slug: "schrodinger-picture", name: "The Schrödinger equation and features of the model" },
    { slug: "orbitals-and-psi", name: "Orbitals as one-electron wave functions" },
    { slug: "probability-and-nodes", name: "Probability density, radial probability and nodes" },
  ],
  objectives: [
    "Describe the main features of the quantum mechanical model of the atom and how it differs from the Bohr model.",
    "Interpret ψ and ψ² for an electron, and sketch how ψ, ψ² and the radial probability vary with r for 1s and 2s orbitals.",
    "Calculate the number of radial, angular and total nodes of any orbital, and locate radial nodes from a given wave function.",
    "Compare the energies of orbitals in hydrogen (depending on n only) with those in multi-electron atoms (depending on n and l).",
  ],
  misconceptions: [
    "Treating an orbital as a path like a Bohr orbit: an orbital is a wave function that gives the probability of finding the electron, not a track it follows.",
    "Confusing probability density ψ² (largest at the nucleus for 1s) with radial probability 4πr²ψ² (largest at r = a₀ for 1s).",
    "Thinking a negative value of ψ means negative probability: ψ can be positive or negative; only ψ² is a probability density, and it is never negative.",
    "Assuming 2s and 2p have different energies in hydrogen: in a one-electron atom all orbitals of the same n are degenerate.",
  ],
  keyFormulas: [
    { latex: String.raw`\hat{H}\psi = E\psi`, description: "Schrödinger equation (Ĥ is the total energy operator)" },
    { latex: String.raw`\psi_{1s} \propto e^{-Zr/a_0}`, description: "Shape of the 1s wave function (no node)" },
    { latex: String.raw`\psi_{2s} \propto \left(2 - \frac{Zr}{a_0}\right)e^{-Zr/2a_0}`, description: "Shape of the 2s wave function (radial node at r = 2a₀/Z)" },
    { latex: String.raw`P(r)\,dr = 4\pi r^2\psi^2\,dr`, description: "Probability of finding an s electron between r and r + dr" },
    { latex: String.raw`\text{radial nodes} = n - l - 1, \quad \text{angular nodes} = l`, description: "Total nodes = n − 1" },
  ],
  lesson: {
    title: "The Quantum Mechanical Model of the Atom",
    overview: md`De Broglie showed that an electron behaves as a wave, and Heisenberg showed that it cannot have a definite path. In 1926 Erwin Schrödinger wrote down the equation that such a wave must obey, and its solutions for the hydrogen atom give the energies, the quantum numbers and the shapes of the regions where the electron is likely to be found. In this lesson you will meet the important features of this quantum mechanical model, learn what an orbital and its wave function $\psi$ really mean, and read the plots of $\psi$, $\psi^2$ and the radial probability for the 1s and 2s orbitals, including the nodes where the electron is never found.`,
    sections: [
      {
        kind: "concept",
        id: "schrodinger-picture",
        title: "The Schrödinger equation and the features of the model",
        markdown: md`**Quantum mechanics** is the theory of particles that show wave behaviour. Its central equation, for a system whose energy does not change with time, is the **Schrödinger equation**:

$$\hat{H}\psi = E\psi.$$

Here $\psi$ (psi) is the **wave function** of the electron, a function of its position, $E$ is its total energy, and $\hat{H}$ (the **Hamiltonian**) is a mathematical operator that represents the total energy, kinetic plus potential. You do not have to solve it in JEE; what matters is what the solutions tell us.

For the hydrogen atom the equation can be solved exactly. A physically acceptable $\psi$ (finite, single-valued and continuous everywhere) exists only for **certain energies**:

$$E_n = -\frac{2.18 \times 10^{-18}\,Z^2}{n^2}\ \text{J},$$

the same values Bohr found. In quantum mechanics, however, quantisation is not assumed; it **comes out of the mathematics**, just as a guitar string can vibrate only at certain frequencies.

**Important features of the quantum mechanical model**

1. The energy of an electron in an atom is **quantised**: only certain values are allowed.
2. The allowed energies are the solutions of the Schrödinger equation; each solution is labelled by **three quantum numbers** $n$, $l$ and $m_l$, which arise naturally.
3. The exact position and momentum of the electron cannot both be known (uncertainty principle), so its path is not defined. We can only state the **probability** of finding it at a point.
4. An **atomic orbital** is the wave function $\psi$ of one electron in an atom. Each orbital is defined by its set of $n$, $l$, $m_l$, and holds at most two electrons.
5. $\psi$ itself has no physical meaning, but $|\psi|^2$ gives the **probability density** at each point, so it tells us where the electron is most likely to be.`,
      },
      {
        kind: "concept",
        id: "orbitals-and-psi",
        title: "Orbitals as one-electron wave functions: ψ for 1s and 2s",
        markdown: md`An orbital is a **one-electron wave function**. For hydrogen-like species, the s orbitals depend only on the distance $r$ from the nucleus, so they are spherically symmetric. Measuring $r$ in units of $a_0 = 52.9\ \text{pm}$ and taking $Z = 1$:

$$\psi_{1s} \propto e^{-r/a_0}, \qquad \psi_{2s} \propto \left(2 - \frac{r}{a_0}\right)e^{-r/2a_0}.$$

What the plot below shows (each curve scaled to $1$ at the nucleus so the shapes can be compared):

- $\psi_{1s}$ is largest at the nucleus and falls smoothly towards zero. It never changes sign: **no node**.
- $\psi_{2s}$ starts positive, **passes through zero at $r = 2a_0$**, becomes negative, reaches its most negative value at $r = 4a_0$ and then approaches zero from below.

The point where $\psi$ changes sign is a **radial node**: a spherical surface on which $\psi = 0$, so the electron is never found there. For a hydrogen-like ion of charge $Z$, the whole pattern shrinks by a factor $Z$: the 2s node sits at $r = 2a_0/Z$.

The **sign** of $\psi$ is like the sign of a wave's displacement (crest or trough). It has no direct physical meaning, but it becomes important when orbitals overlap to form bonds.`,
        plot: {
          title: "ψ against r for 1s and 2s (scaled to 1 at the nucleus)",
          xLabel: "r / a₀",
          yLabel: "ψ (relative)",
          xDomain: [0, 10],
          yDomain: [-0.2, 1.05],
          series: [
            { label: "1s: exp(−r/a₀)", expr: "exp(-x)" },
            { label: "2s: (2 − r/a₀) exp(−r/2a₀), halved", expr: "(2 - x) * exp(-x / 2) / 2" },
          ],
          annotations: [
            { x: 2, y: 0, text: "2s radial node at 2a₀" },
            { x: 4, y: -0.135, text: "2s most negative at 4a₀" },
          ],
        },
      },
      {
        kind: "concept",
        id: "probability-density",
        title: "Probability density ψ² and radial probability",
        markdown: md`**Probability density.** $\psi^2$ is the probability of finding the electron per unit volume at a point. Squaring the curves above:

- $\psi_{1s}^2 \propto e^{-2r/a_0}$ is **largest at the nucleus** and decreases steadily.
- $\psi_{2s}^2 \propto \left(2 - \dfrac{r}{a_0}\right)^2 e^{-r/a_0}$ is largest at the nucleus, drops to **zero at $r = 2a_0$** (the node), rises to a small second maximum at $r = 4a_0$ and then dies away. It is never negative.

Pictured as a cloud of dots whose density follows $\psi^2$, the 1s orbital is a fuzzy ball densest at the centre, and the 2s orbital is a dense core surrounded by an empty spherical shell and then a thinner outer shell.

**Radial probability.** A more useful question is: what is the probability of finding the electron at **distance** $r$, in any direction? The volume of a thin spherical shell of radius $r$ and thickness $dr$ is $4\pi r^2\,dr$, so for an s orbital

$$P(r)\,dr = 4\pi r^2\psi^2\,dr.$$

$P(r)$ is the **radial probability distribution**. Near the nucleus $\psi^2$ is large but the shell volume $4\pi r^2$ is tiny; far away the shell is large but $\psi^2$ is tiny. The product has a maximum in between.

- For **1s**, $P(r)$ peaks at exactly $r = a_0 = 52.9\ \text{pm}$, the radius of Bohr's first orbit. Bohr's radius survives as the **most probable distance**, not as a fixed track.
- For **2s**, $P(r)$ has a small inner peak, falls to zero at the node ($r = 2a_0$), and has a larger outer peak near $r = 5.2a_0$: on average the 2s electron is much farther out than the 1s electron.

The number of peaks in $P(r)$ equals the number of radial nodes plus one.`,
        plot: {
          title: "Radial probability 4πr²ψ² for 1s and 2s (hydrogen)",
          xLabel: "r / a₀",
          yLabel: "4πr²ψ² (per a₀)",
          xDomain: [0, 12],
          yDomain: [0, 0.6],
          series: [
            { label: "1s", expr: "4 * x^2 * exp(-2 * x)" },
            { label: "2s", expr: "x^2 * (2 - x)^2 * exp(-x) / 8" },
          ],
          annotations: [
            { x: 1, y: 0.541, text: "1s maximum at r = a₀" },
            { x: 2, y: 0, text: "2s node" },
            { x: 5.24, y: 0.191, text: "2s main maximum" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-most-probable-radius",
        title: "Worked example: the most probable distance for a 1s electron",
        problem: md`For a hydrogen-like species with nuclear charge $Z$, $\psi_{1s} = A\,e^{-Zr/a_0}$, where $A$ is a constant. Show that the radial probability is greatest at $r = a_0/Z$, and find this distance for $\ce{He+}$ (take $a_0 = 52.9\ \text{pm}$).`,
        solution: md`The radial probability is

$$P(r) = 4\pi r^2\psi^2 = 4\pi A^2\, r^2 e^{-2Zr/a_0}.$$

At the maximum, $\dfrac{dP}{dr} = 0$. Differentiating (product rule):

$$\frac{dP}{dr} = 4\pi A^2 \left(2r - \frac{2Z}{a_0}r^2\right)e^{-2Zr/a_0} = 4\pi A^2 \cdot 2r\left(1 - \frac{Zr}{a_0}\right)e^{-2Zr/a_0}.$$

This is zero at $r = 0$ (where $P = 0$, a minimum) and at

$$1 - \frac{Zr}{a_0} = 0 \quad\Rightarrow\quad r = \frac{a_0}{Z}.$$

For $\ce{He+}$, $Z = 2$: $r = \dfrac{52.9}{2} = 26.45\ \text{pm}$.

So the most probable distance of the 1s electron equals the radius of the first Bohr orbit, $a_0/Z$. The doubled nuclear charge pulls the electron cloud of $\ce{He+}$ to half the size of hydrogen's.`,
      },
      {
        kind: "concept",
        id: "nodes",
        title: "Counting nodes and comparing energies",
        markdown: md`A **node** is a region where $\psi = 0$, so the probability of finding the electron is zero. There are two kinds:

- **Radial (spherical) nodes**: spheres at fixed $r$. Number $= n - l - 1$.
- **Angular nodes**: planes or cones through the nucleus, coming from the angular part of $\psi$. Number $= l$.
- **Total nodes** $= n - 1$.

| Orbital | $n$ | $l$ | Radial nodes | Angular nodes | Total |
|---|---|---|---|---|---|
| 1s | 1 | 0 | 0 | 0 | 0 |
| 2s | 2 | 0 | 1 | 0 | 1 |
| 2p | 2 | 1 | 0 | 1 | 1 |
| 3s | 3 | 0 | 2 | 0 | 2 |
| 3p | 3 | 1 | 1 | 1 | 2 |
| 3d | 3 | 2 | 0 | 2 | 2 |
| 4f | 4 | 3 | 0 | 3 | 3 |

Two quick consequences: an s orbital has $\psi \ne 0$ at the nucleus, while every orbital with $l \ge 1$ has $\psi = 0$ at the nucleus. And the more nodes, the higher the energy, just as a vibrating string with more nodes has a higher frequency.

**Energies.** In **hydrogen** (and any one-electron species) the energy depends only on $n$: $2s$ and $2p$ have the same energy, and $3s$, $3p$, $3d$ are all equal. Orbitals of equal energy are called **degenerate**. In **multi-electron atoms** the electrons repel and shield one another, and the energy depends on both $n$ and $l$: $3s < 3p < 3d$. That is the subject of the Aufbau topic.`,
      },
      {
        kind: "check",
        id: "check-nodes-4d",
        title: "Quick check",
        prompt: md`How many radial nodes and how many angular nodes does a $4d$ orbital have?`,
        options: [
          { id: "A", text: "2 radial, 1 angular" },
          { id: "B", text: "1 radial, 2 angular" },
          { id: "C", text: "3 radial, 0 angular" },
          { id: "D", text: "0 radial, 3 angular" },
        ],
        correctOptionId: "B",
        explanation: md`For $4d$, $n = 4$ and $l = 2$. Angular nodes $= l = 2$; radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$. The total, $3$, equals $n - 1$ as it must.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Schrödinger equation $\hat{H}\psi = E\psi$: acceptable solutions exist only for quantised energies; for hydrogen $E_n = -13.6\,Z^2/n^2\ \text{eV}$.
- An orbital is a one-electron wave function labelled by $n$, $l$, $m_l$. $\psi$ has no physical meaning; $\psi^2$ is the probability density.
- $\psi_{1s} \propto e^{-r/a_0}$ (no node); $\psi_{2s} \propto (2 - r/a_0)e^{-r/2a_0}$ (radial node at $2a_0$). For ions, distances scale as $1/Z$.
- $\psi^2$ for s orbitals is largest at the nucleus; the radial probability $4\pi r^2\psi^2$ for 1s peaks at $a_0/Z$.
- Radial nodes $= n - l - 1$, angular nodes $= l$, total $= n - 1$.
- In hydrogen, orbitals with the same $n$ are degenerate; in multi-electron atoms the energy depends on $n$ and $l$.`,
      },
    ],
  },
  notes: md`## Quantum mechanical model of the atom

### The Schrödinger equation
$\hat{H}\psi = E\psi$, where $\hat{H}$ is the total energy operator. Acceptable (finite, single-valued, continuous) solutions exist only for certain energies, so quantisation follows naturally. For hydrogen-like species $E_n = -2.18 \times 10^{-18}\,Z^2/n^2\ \text{J}$, the same as Bohr's values.

### Features of the model
1. Electron energies in atoms are quantised.
2. The solutions are labelled by three quantum numbers $n$, $l$, $m_l$.
3. The electron's path cannot be known; only probabilities can.
4. An atomic orbital is a one-electron wave function $\psi$; each holds at most two electrons.
5. $\psi$ has no physical meaning; $|\psi|^2$ is the probability density.

### ψ and ψ² for s orbitals ($r$ in units of $a_0$, $Z = 1$)
- $\psi_{1s} \propto e^{-r}$: maximum at the nucleus, no node.
- $\psi_{2s} \propto (2 - r)e^{-r/2}$: positive, zero at $r = 2a_0$, negative beyond (most negative at $4a_0$).
- $\psi^2$ is never negative; for both 1s and 2s it is largest at the nucleus; for 2s it is zero at $r = 2a_0$.
- For charge $Z$, replace $r$ by $Zr$: node of 2s at $2a_0/Z$.

### Radial probability
$P(r) = 4\pi r^2\psi^2$: probability per unit distance of finding the electron at distance $r$.
- 1s: maximum at $r = a_0/Z$ (Bohr radius).
- 2s: two maxima, the outer one larger (near $5.2a_0$), zero at the node.
- Number of maxima $=$ radial nodes $+ 1$.

### Nodes
- Radial nodes $= n - l - 1$; angular nodes $= l$; total $= n - 1$.
- s orbitals: $\psi \ne 0$ at the nucleus. Orbitals with $l \ge 1$: $\psi = 0$ at the nucleus.
- To locate radial nodes, set the polynomial part of $\psi$ equal to zero, e.g. $3s$: $27 - 18\sigma + 2\sigma^2 = 0$ with $\sigma = Zr/a_0$.

### Energies
- Hydrogen-like: depends on $n$ only; $ns$, $np$, $nd$, $nf$ are degenerate.
- Multi-electron: depends on $n$ and $l$; $ns < np < nd < nf$ within a shell.

### Common mistakes
- Mixing up $\psi^2$ (peak at nucleus) and $4\pi r^2\psi^2$ (peak at $a_0$ for 1s).
- Forgetting the factor $Z$ when locating nodes or maxima for ions.
- Counting $n - l$ radial nodes instead of $n - l - 1$.`,
  practice: [
    {
      key: "structure-of-atom-qmm-p1",
      subtopic: "schrodinger-picture",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In the quantum mechanical model of the atom, what does $|\psi|^2$ for an electron at a point represent?`,
      options: [
        { id: "A", text: "the amplitude of the electron wave, which can be positive or negative" },
        { id: "B", text: "the probability density of finding the electron at that point" },
        { id: "C", text: "the energy of the electron at that point" },
        { id: "D", text: "the radius of the orbit in which the electron moves" },
      ],
      correct: "B",
      hints: [
        md`$\psi$ itself has no direct physical meaning. What does squaring it give?`,
        "Think about what can be said about an electron whose path is unknown.",
      ],
      solution: md`$|\psi|^2$ is the **probability density**: the probability per unit volume of finding the electron at that point. It is never negative. $\psi$ itself (option A) can be positive or negative and has no direct physical meaning. The energy (C) is a single value for the whole orbital, and there is no orbit radius (D) in the quantum mechanical model.`,
      commonMistakes: ["Choosing A: that describes ψ, not its square."],
    },
    {
      key: "structure-of-atom-qmm-p2",
      subtopic: "probability-and-nodes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "integer",
      answer: 6,
      stem: md`What is the **total** number of radial nodes in the $3s$, $4p$ and $5d$ orbitals taken together?`,
      hints: [
        md`Radial nodes $= n - l - 1$.`,
        md`$l = 0$ for s, $1$ for p, $2$ for d.`,
      ],
      solution: md`Radial nodes $= n - l - 1$:

- $3s$: $3 - 0 - 1 = 2$
- $4p$: $4 - 1 - 1 = 2$
- $5d$: $5 - 2 - 1 = 2$

Total $= 2 + 2 + 2 = 6$.`,
      commonMistakes: [
        md`Counting total nodes $n - 1$ instead ($2 + 3 + 4 = 9$).`,
        md`Using $n - l$ ($3 + 3 + 3 = 9$).`,
      ],
    },
    {
      key: "structure-of-atom-qmm-p3",
      subtopic: "orbitals-and-psi",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For a hydrogen-like ion of nuclear charge $Z$, the 2s wave function is $\psi_{2s} \propto \left(2 - \dfrac{Zr}{a_0}\right)e^{-Zr/2a_0}$, with $a_0 = 52.9\ \text{pm}$. At what distance from the nucleus is the radial node of the 2s orbital of $\ce{Li^2+}$?`,
      options: [
        { id: "A", text: md`$17.6\ \text{pm}$` },
        { id: "B", text: md`$35.3\ \text{pm}$` },
        { id: "C", text: md`$105.8\ \text{pm}$` },
        { id: "D", text: md`$317.4\ \text{pm}$` },
      ],
      correct: "B",
      hints: [
        md`A radial node is where $\psi = 0$ (other than as $r \to \infty$).`,
        md`Set $2 - \dfrac{Zr}{a_0} = 0$ with $Z = 3$.`,
      ],
      solution: md`$\psi_{2s} = 0$ when $2 - \dfrac{Zr}{a_0} = 0$ (the exponential is never zero):

$$r = \frac{2a_0}{Z} = \frac{2 \times 52.9}{3} = 35.3\ \text{pm}.$$`,
      commonMistakes: [
        md`Choosing $105.8\ \text{pm}$: the hydrogen value $2a_0$, ignoring $Z$.`,
        md`Choosing $317.4\ \text{pm}$: multiplying by $Z$ instead of dividing.`,
        md`Choosing $17.6\ \text{pm}$: dropping the factor 2, i.e. using $a_0/Z$.`,
      ],
    },
    {
      key: "structure-of-atom-qmm-p4",
      subtopic: "schrodinger-picture",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: "Which of the following statements about orbital energies is correct?",
      options: [
        { id: "A", text: "In the hydrogen atom, the 3s, 3p and 3d orbitals all have the same energy." },
        { id: "B", text: "In the hydrogen atom, the 2s orbital is lower in energy than the 2p orbital." },
        { id: "C", text: "In the hydrogen atom, the 4s orbital is lower in energy than the 3d orbital." },
        { id: "D", text: "In a multi-electron atom, the 3s, 3p and 3d orbitals all have the same energy." },
      ],
      correct: "A",
      hints: [
        "In a one-electron atom, which quantum number alone fixes the energy?",
        md`For hydrogen, $E_n = -13.6/n^2\ \text{eV}$ depends only on $n$.`,
      ],
      solution: md`In hydrogen the energy depends only on $n$, so all orbitals with $n = 3$ (3s, 3p, 3d) are **degenerate**: A is correct.

- B is false: 2s and 2p are degenerate in hydrogen.
- C is false: in hydrogen, $4s$ ($n = 4$) is **higher** than $3d$ ($n = 3$). The order $4s < 3d$ applies to multi-electron atoms such as potassium.
- D is false: in a multi-electron atom, shielding and penetration make $3s < 3p < 3d$.`,
      commonMistakes: [
        "Choosing C: carrying the multi-electron filling order (4s before 3d) over to hydrogen.",
      ],
    },
    {
      key: "structure-of-atom-qmm-p5",
      subtopic: "probability-and-nodes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 375,
      tolerance: 2,
      unit: "pm",
      stem: md`The 3s wave function of the hydrogen atom has the form $\psi_{3s} \propto \left(27 - 18\sigma + 2\sigma^2\right)e^{-\sigma/3}$, where $\sigma = r/a_0$ and $a_0 = 52.9\ \text{pm}$. Find the distance of the **outer** radial node from the nucleus, in pm, to the nearest integer.`,
      hints: [
        md`Radial nodes are where the polynomial factor is zero: $2\sigma^2 - 18\sigma + 27 = 0$.`,
        md`Use the quadratic formula: $\sigma = \dfrac{18 \pm \sqrt{18^2 - 4(2)(27)}}{2(2)}$. Take the larger root and multiply by $a_0$.`,
      ],
      solution: md`The exponential is never zero, so the nodes are at the roots of

$$2\sigma^2 - 18\sigma + 27 = 0.$$

$$\sigma = \frac{18 \pm \sqrt{324 - 216}}{4} = \frac{18 \pm \sqrt{108}}{4} = \frac{18 \pm 10.392}{4}.$$

The roots are $\sigma = 1.902$ and $\sigma = 7.098$. As expected, a 3s orbital has $n - l - 1 = 2$ radial nodes. The outer node is at

$$r = 7.098 \times 52.9 = 375\ \text{pm}.$$

(The inner node is at $1.902 \times 52.9 = 101\ \text{pm}$.)`,
      commonMistakes: [
        md`Reporting the inner node ($101\ \text{pm}$).`,
        md`Leaving the answer in units of $a_0$ ($7.10$) instead of converting to pm.`,
      ],
    },
  ],
};
