import { md, type TopicContent } from "../../../types";

export const quantumNumbers: TopicContent = {
  slug: "quantum-numbers",
  name: "Quantum numbers and electron spin",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "various quantum numbers (principal, angular momentum and magnetic quantum numbers) and their significance ... electron spin and spin quantum number",
    jee_advanced: "quantum numbers",
  },
  prerequisites: ["quantum-mechanical-model"],
  subtopics: [
    { slug: "n-and-l", name: "Principal and azimuthal quantum numbers" },
    { slug: "ml-and-spin", name: "Magnetic and spin quantum numbers" },
    { slug: "counting-and-validity", name: "Allowed sets, counting orbitals and electrons" },
  ],
  objectives: [
    "State the allowed values and the physical significance of the four quantum numbers n, l, mₗ and mₛ.",
    "Decide whether a given set of quantum numbers is allowed, and name the orbital it describes.",
    "Calculate the number of orbitals and electrons in a shell or subshell, or those sharing given quantum numbers.",
    "Calculate the orbital angular momentum of an electron from its azimuthal quantum number.",
  ],
  misconceptions: [
    "Allowing l = n: the azimuthal quantum number runs only from 0 to n − 1, so a 2d or 1p orbital does not exist.",
    "Thinking mₗ ranges from 0 to l: it runs from −l to +l through zero, giving 2l + 1 values.",
    "Using Bohr's nh/2π for the orbital angular momentum of an electron in an orbital: quantum mechanics gives √(l(l + 1)) h/2π, which is zero for s electrons.",
    "Picturing spin as a literal spinning ball: it is an intrinsic property of the electron with two possible orientations, labelled mₛ = +½ and −½.",
  ],
  keyFormulas: [
    { latex: String.raw`l = 0, 1, 2, \dots, (n - 1)`, description: "Allowed azimuthal quantum numbers for a given n" },
    { latex: String.raw`m_l = -l, \dots, 0, \dots, +l`, description: "2l + 1 orbitals in a subshell" },
    { latex: String.raw`m_s = +\tfrac{1}{2} \text{ or } -\tfrac{1}{2}`, description: "Spin quantum number" },
    { latex: String.raw`\text{orbitals in shell } n = n^2, \qquad \text{electrons} = 2n^2`, description: "Capacity of a shell" },
    { latex: String.raw`\text{electrons in a subshell} = 2(2l + 1)`, description: "2, 6, 10, 14 for s, p, d, f" },
    { latex: String.raw`L = \sqrt{l(l + 1)}\,\frac{h}{2\pi}`, description: "Orbital angular momentum of an electron" },
  ],
  lesson: {
    title: "Quantum Numbers and Electron Spin",
    overview: md`Every electron in an atom can be described by four numbers, much as a seat in a cricket stadium is described by its stand, block, row and seat number. Three of them, $n$, $l$ and $m_l$, come out of the Schrödinger equation and identify the orbital: its size and energy, its shape and its orientation. The fourth, $m_s$, describes the electron's spin. In this lesson you will learn the allowed values and meaning of each, check whether a set is possible, and count orbitals and electrons quickly.`,
    sections: [
      {
        kind: "concept",
        id: "n-and-l",
        title: "Principal and azimuthal quantum numbers",
        markdown: md`**Principal quantum number, $n$.** Allowed values $n = 1, 2, 3, \dots$ It identifies the **shell**: $n = 1, 2, 3, 4$ are the K, L, M, N shells.

- It largely determines the **size** of the orbital (the electron's average distance from the nucleus grows with $n$).
- It largely determines the **energy**. In hydrogen-like species the energy depends on $n$ alone.
- A shell $n$ contains $n^2$ orbitals.

**Azimuthal (orbital angular momentum) quantum number, $l$.** For a given $n$,

$$l = 0, 1, 2, \dots, (n - 1),$$

so there are $n$ possible values. It identifies the **subshell** and fixes the **shape** of the orbital:

| $l$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| subshell | s | p | d | f |
| orbitals ($2l + 1$) | 1 | 3 | 5 | 7 |
| max electrons $2(2l + 1)$ | 2 | 6 | 10 | 14 |

A subshell is named by $n$ followed by the letter: $n = 3$, $l = 2$ is **3d**. Since $l \le n - 1$, the first shell has only 1s, the second has 2s and 2p, the third has 3s, 3p and 3d; there is no 1p, 2d or 3f.

$l$ also sets the size of the electron's **orbital angular momentum**:

$$L = \sqrt{l(l + 1)}\,\frac{h}{2\pi}.$$

For an s electron ($l = 0$) this is **zero**, quite unlike Bohr's picture, where even the ground-state electron had angular momentum $h/2\pi$. In multi-electron atoms, $l$ also affects the energy: within a shell, $s < p < d < f$.`,
      },
      {
        kind: "concept",
        id: "ml-and-spin",
        title: "Magnetic and spin quantum numbers",
        markdown: md`**Magnetic quantum number, $m_l$.** For a given $l$,

$$m_l = -l, -(l - 1), \dots, 0, \dots, (l - 1), +l,$$

a total of $2l + 1$ values. Each value is **one orbital**, and $m_l$ describes the **orientation** of that orbital in space (relative to a chosen axis, such as the direction of an applied magnetic field). So:

- s ($l = 0$): $m_l = 0$, one orbital.
- p ($l = 1$): $m_l = -1, 0, +1$, three orbitals ($p_x$, $p_y$, $p_z$).
- d ($l = 2$): $m_l = -2, -1, 0, +1, +2$, five orbitals.

In a free atom, the orbitals of one subshell have the same energy; a magnetic field splits them, which is the origin of the Zeeman effect.

**Spin quantum number, $m_s$.** High-resolution spectra show lines split into close pairs, which the three orbital quantum numbers cannot explain. In 1925 Uhlenbeck and Goudsmit proposed that the electron has an intrinsic angular momentum called **spin**, which can point in only two directions relative to a chosen axis:

$$m_s = +\tfrac{1}{2} \ (\text{often drawn } \uparrow) \quad\text{or}\quad m_s = -\tfrac{1}{2} \ (\downarrow).$$

Spin does not come from the Schrödinger equation (it emerges from Dirac's relativistic theory), and it is not literal spinning, but it makes the electron behave like a tiny magnet. The spin angular momentum has magnitude $\sqrt{s(s + 1)}\,\dfrac{h}{2\pi}$ with $s = \tfrac12$, i.e. $\dfrac{\sqrt{3}}{2}\,\dfrac{h}{2\pi}$.

**Summary of roles**

| Quantum number | Symbol | Allowed values | Tells you |
|---|---|---|---|
| principal | $n$ | $1, 2, 3, \dots$ | shell, size, energy |
| azimuthal | $l$ | $0$ to $n - 1$ | subshell, shape |
| magnetic | $m_l$ | $-l$ to $+l$ | orientation (which orbital) |
| spin | $m_s$ | $\pm\tfrac12$ | spin direction |

The first three specify an **orbital**; all four specify an **electron**.`,
      },
      {
        kind: "concept",
        id: "counting",
        title: "Allowed sets and counting",
        markdown: md`**Checking a set.** A set $(n, l, m_l, m_s)$ is allowed only if all four conditions hold:

1. $n \ge 1$, a whole number;
2. $0 \le l \le n - 1$;
3. $-l \le m_l \le +l$;
4. $m_s = \pm\tfrac12$.

For example $(3, 2, -2, +\tfrac12)$ is allowed (a 3d electron), but $(2, 2, 0, +\tfrac12)$ is not ($l$ cannot equal $n$), $(3, 1, 2, -\tfrac12)$ is not ($|m_l| > l$), and $(2, 0, 0, 0)$ is not ($m_s$ must be $\pm\tfrac12$).

**Counting rules.**

- Orbitals in shell $n$: $1 + 3 + 5 + \dots + (2n - 1) = n^2$. Electrons: $2n^2$.
- Orbitals in a subshell: $2l + 1$. Electrons: $2(2l + 1)$.
- Each orbital (fixed $n$, $l$, $m_l$) holds **at most two** electrons, with opposite spins.
- Electrons sharing a given $n$ and $m_l$: count the subshells of that shell with $l \ge |m_l|$; each contributes one orbital, i.e. two electrons.
- Electrons with a given $m_s$: half of the total capacity.`,
      },
      {
        kind: "example",
        id: "example-third-shell",
        title: "Worked example: mapping the third shell",
        problem: md`For the shell with $n = 3$: (a) list the subshells and the $m_l$ values of each, (b) find the number of orbitals and the maximum number of electrons, (c) find how many electrons in this shell can have $m_l = +1$, and (d) write a valid set of four quantum numbers for the outermost electron of a sodium atom, $1s^2\,2s^2\,2p^6\,3s^1$.`,
        solution: md`**(a)** $l = 0, 1, 2$:

- 3s ($l = 0$): $m_l = 0$
- 3p ($l = 1$): $m_l = -1, 0, +1$
- 3d ($l = 2$): $m_l = -2, -1, 0, +1, +2$

**(b)** Orbitals $= 1 + 3 + 5 = 9 = n^2$. Maximum electrons $= 2 \times 9 = 18 = 2n^2$.

**(c)** $m_l = +1$ occurs once in 3p and once in 3d: two orbitals, so at most $2 \times 2 = 4$ electrons.

**(d)** The outermost electron of sodium is in 3s: $n = 3$, $l = 0$, $m_l = 0$, and $m_s = +\tfrac12$ (or $-\tfrac12$; a single unpaired electron can have either spin). One valid set is $\left(3, 0, 0, +\tfrac12\right)$.`,
      },
      {
        kind: "check",
        id: "check-f-capacity",
        title: "Quick check",
        prompt: md`What is the maximum number of electrons in a subshell with $l = 3$?`,
        options: [
          { id: "A", text: "7" },
          { id: "B", text: "10" },
          { id: "C", text: "14" },
          { id: "D", text: "18" },
        ],
        correctOptionId: "C",
        explanation: md`$l = 3$ is an f subshell, with $m_l = -3$ to $+3$: $2l + 1 = 7$ orbitals. Each holds two electrons, so the capacity is $2 \times 7 = 14$. Option A counts orbitals, not electrons; 10 is the d capacity; 18 is the capacity of the whole $n = 3$ shell.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $n = 1, 2, 3, \dots$: shell, size and (mainly) energy; $n^2$ orbitals, $2n^2$ electrons.
- $l = 0$ to $n - 1$: subshell (s, p, d, f) and shape; $2l + 1$ orbitals; orbital angular momentum $\sqrt{l(l + 1)}\,h/2\pi$.
- $m_l = -l$ to $+l$: orientation; each value is one orbital.
- $m_s = \pm\tfrac12$: the two spin orientations of the electron.
- Three quantum numbers define an orbital; four define an electron. An orbital holds at most two electrons, of opposite spin.
- To check a set, test $l \le n - 1$, $|m_l| \le l$ and $m_s = \pm\tfrac12$.`,
      },
    ],
  },
  notes: md`## Quantum numbers

### The four quantum numbers
| Name | Symbol | Values | Significance |
|---|---|---|---|
| Principal | $n$ | $1, 2, 3, \dots$ | shell (K, L, M, …), size, energy |
| Azimuthal | $l$ | $0, 1, \dots, n - 1$ | subshell, shape |
| Magnetic | $m_l$ | $-l, \dots, 0, \dots, +l$ | orientation of the orbital |
| Spin | $m_s$ | $+\tfrac12, -\tfrac12$ | direction of electron spin |

- $l = 0, 1, 2, 3$ correspond to s, p, d, f.
- $n$, $l$, $m_l$ come from the Schrödinger equation; spin was added to explain the splitting of spectral lines into doublets.

### Counting
- Subshells in shell $n$: $n$. Orbitals: $n^2$. Electrons: $2n^2$.
- Orbitals in a subshell: $2l + 1$ (1, 3, 5, 7). Electrons: $2(2l + 1)$ (2, 6, 10, 14).
- One orbital: at most two electrons, with opposite spins.

### Angular momenta
- Orbital: $L = \sqrt{l(l + 1)}\,\dfrac{h}{2\pi}$ (zero for s, $\sqrt{2}\,h/2\pi$ for p, $\sqrt{6}\,h/2\pi$ for d, $\sqrt{12}\,h/2\pi$ for f).
- Spin: $\sqrt{s(s + 1)}\,\dfrac{h}{2\pi} = \dfrac{\sqrt{3}}{2}\,\dfrac{h}{2\pi}$.
- Do not confuse these with Bohr's $nh/2\pi$.

### Validity checklist
$n \ge 1$; $0 \le l \le n - 1$; $|m_l| \le l$; $m_s = \pm\tfrac12$. Examples of forbidden sets: $l = n$ (no 2d), $|m_l| > l$, $m_s = 0$.

### Linking quantum numbers to energy
- Hydrogen-like species: energy depends on $n$ only, $E_n = -13.6\,Z^2/n^2\ \text{eV}$. An electron with a given $l$ must have $n \ge l + 1$.
- Multi-electron atoms: energy depends on $n$ and $l$ (the $n + l$ rule, next topic).

### Common mistakes
- Allowing $l = n$.
- Counting orbitals when electrons are asked for (or the reverse).
- Forgetting that $m_l = 0$ also occurs in every subshell, including s.
- Writing $m_s = \pm 1$.`,
  practice: [
    {
      key: "structure-of-atom-qn-p1",
      subtopic: "counting-and-validity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following sets of quantum numbers $(n, l, m_l, m_s)$ is **not** allowed?`,
      options: [
        { id: "A", text: md`$\left(3, 2, -2, +\tfrac12\right)$` },
        { id: "B", text: md`$\left(2, 2, 0, -\tfrac12\right)$` },
        { id: "C", text: md`$\left(4, 0, 0, +\tfrac12\right)$` },
        { id: "D", text: md`$\left(3, 1, -1, -\tfrac12\right)$` },
      ],
      correct: "B",
      hints: [
        md`Check each condition: $l \le n - 1$ and $|m_l| \le l$.`,
        md`What is the largest $l$ allowed when $n = 2$?`,
      ],
      solution: md`For $n = 2$, $l$ can only be $0$ or $1$. Set B has $l = 2$, which would be a "2d" orbital, and does not exist.

The others are allowed: A is a 3d electron, C a 4s electron and D a 3p electron.`,
      commonMistakes: [
        md`Rejecting A because $m_l$ is negative; $m_l$ runs from $-l$ to $+l$.`,
      ],
    },
    {
      key: "structure-of-atom-qn-p2",
      subtopic: "counting-and-validity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 6,
      stem: md`What is the maximum number of electrons in an atom that can have the quantum numbers $n = 4$ and $m_l = -1$?`,
      hints: [
        md`For $n = 4$, the subshells are $l = 0, 1, 2, 3$. Which of them contain an orbital with $m_l = -1$?`,
        md`Every subshell with $l \ge 1$ has exactly one orbital with $m_l = -1$. Each orbital holds 2 electrons.`,
      ],
      solution: md`For $n = 4$: 4s ($l = 0$), 4p ($l = 1$), 4d ($l = 2$), 4f ($l = 3$).

$m_l = -1$ requires $l \ge 1$, so it appears once in each of 4p, 4d and 4f: three orbitals. Each holds two electrons:

$$3 \times 2 = 6.$$`,
      commonMistakes: [
        "Answering 3: counting orbitals rather than electrons.",
        "Answering 8: including 4s, which has only mₗ = 0.",
      ],
    },
    {
      key: "structure-of-atom-qn-p3",
      subtopic: "n-and-l",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the magnitude of the orbital angular momentum of an electron in a $3d$ orbital?`,
      options: [
        { id: "A", text: md`$\sqrt{2}\,\dfrac{h}{2\pi}$` },
        { id: "B", text: md`$\sqrt{6}\,\dfrac{h}{2\pi}$` },
        { id: "C", text: md`$3\,\dfrac{h}{2\pi}$` },
        { id: "D", text: md`$\sqrt{12}\,\dfrac{h}{2\pi}$` },
      ],
      correct: "B",
      hints: [
        md`Orbital angular momentum depends on $l$, not on $n$: $L = \sqrt{l(l + 1)}\,\dfrac{h}{2\pi}$.`,
        md`For a d orbital, $l = 2$.`,
      ],
      solution: md`For a d electron $l = 2$:

$$L = \sqrt{l(l + 1)}\,\frac{h}{2\pi} = \sqrt{2 \times 3}\,\frac{h}{2\pi} = \sqrt{6}\,\frac{h}{2\pi}.$$

The value of $n$ ($= 3$) does not enter.`,
      commonMistakes: [
        md`Option C: using Bohr's $nh/2\pi$ with $n = 3$.`,
        md`Option A: using $l = 1$ (a p orbital).`,
        md`Option D: using $l = 3$ (an f orbital).`,
      ],
    },
    {
      key: "structure-of-atom-qn-p4",
      subtopic: "ml-and-spin",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: "Which quantum number determines the orientation of an orbital in space, and which determines its shape?",
      options: [
        { id: "A", text: md`orientation: $m_l$; shape: $l$` },
        { id: "B", text: md`orientation: $l$; shape: $m_l$` },
        { id: "C", text: md`orientation: $n$; shape: $l$` },
        { id: "D", text: md`orientation: $m_s$; shape: $m_l$` },
      ],
      correct: "A",
      hints: [
        "The letters s, p, d, f describe shapes. Which quantum number do they come from?",
        md`The three p orbitals differ only in which axis they point along. What labels them?`,
      ],
      solution: md`The azimuthal quantum number $l$ fixes the subshell (s, p, d, f) and hence the **shape**. The magnetic quantum number $m_l$ distinguishes the $2l + 1$ orbitals of a subshell by their **orientation**. The principal quantum number $n$ sets size and energy, and $m_s$ describes the electron's spin, not the orbital.`,
      commonMistakes: [
        md`Option B: swapping the roles of $l$ and $m_l$.`,
      ],
    },
    {
      key: "structure-of-atom-qn-p5",
      subtopic: "n-and-l",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: -1.51,
      tolerance: 0.01,
      unit: "eV",
      stem: md`An electron in a hydrogen atom has an orbital angular momentum of magnitude $\sqrt{6}\,\dfrac{h}{2\pi}$. What is the **lowest** energy, in eV, that this electron can have? Use $E_n = -13.6/n^2\ \text{eV}$ and give your answer to two decimal places (include the sign).`,
      hints: [
        md`Solve $l(l + 1) = 6$ for $l$.`,
        md`Since $l \le n - 1$, the smallest possible $n$ is $l + 1$. The lowest energy is the most negative one, at the smallest $n$.`,
      ],
      solution: md`$\sqrt{l(l + 1)} = \sqrt{6}$ gives $l(l + 1) = 6$, so $l = 2$: a d electron.

A d orbital requires $n \ge l + 1 = 3$. The energy $E_n = -13.6/n^2$ is lowest (most negative) for the smallest allowed $n$, which is $n = 3$:

$$E_3 = -\frac{13.6}{9} = -1.51\ \text{eV}.$$

(In hydrogen the energy depends only on $n$, so the 3d electron has the same energy as a 3s or 3p electron.)`,
      commonMistakes: [
        md`Using $n = 2$ and getting $-3.40\ \text{eV}$: there is no 2d orbital.`,
        md`Reading $\sqrt{6}\,h/2\pi$ as Bohr's $nh/2\pi$ with $n = \sqrt{6}$.`,
      ],
    },
  ],
};
