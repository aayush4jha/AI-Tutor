import { md, type TopicContent } from "../../../types";

export const shapesOfOrbitals: TopicContent = {
  slug: "shapes-of-orbitals",
  name: "Shapes of s, p and d orbitals",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "shapes of s, p and d - orbitals",
    jee_advanced: "shapes of s, p and d orbitals",
  },
  prerequisites: ["quantum-numbers"],
  subtopics: [
    { slug: "boundary-surfaces", name: "Boundary surface diagrams" },
    { slug: "s-and-p", name: "Shapes of s and p orbitals" },
    { slug: "d-orbitals", name: "Shapes of the five d orbitals" },
    { slug: "nodal-planes", name: "Radial nodes, angular nodes and nodal planes" },
  ],
  objectives: [
    "Describe the boundary surface diagrams of s, p and d orbitals, including their size trends with n.",
    "Identify the lobes and nodal planes of px, py, pz and each of the five d orbitals.",
    "Calculate the radial, angular and total nodes of an orbital and name its nodal planes.",
    "Identify an orbital from a description of its nodes or from the form of its wave function.",
  ],
  misconceptions: [
    "Thinking the dumbbell of a p orbital means the electron spends half its time in each lobe and passes through the nucleus: the probability on the nodal plane is zero, and the electron is described by the whole orbital, not a path between lobes.",
    "Placing the lobes of d(xy) along the x and y axes: they lie between the axes; it is d(x²−y²) whose lobes lie along the axes.",
    "Claiming d(z²) has two nodal planes like the other d orbitals: its two angular nodes are cones, so it has no nodal plane.",
    "Believing a boundary surface encloses all of the electron density: it encloses about 90%, since ψ² never becomes exactly zero far from the nucleus.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{angular nodes} = l`, description: "Planes or cones through the nucleus" },
    { latex: String.raw`\text{radial nodes} = n - l - 1`, description: "Spherical nodes" },
    { latex: String.raw`\text{total nodes} = n - 1`, description: "Sum of radial and angular nodes" },
  ],
  lesson: {
    title: "Shapes of s, p and d Orbitals",
    overview: md`An orbital has no sharp edge, because the probability of finding an electron fades away gradually with distance. Chemists therefore draw a **boundary surface** that encloses most of the electron density, and these shapes, spheres for s, dumbbells for p and cloverleaves for d, explain why bonds point in particular directions. In this lesson you will picture each type of orbital, learn where its lobes and nodal planes lie, and count its nodes from $n$ and $l$.`,
    sections: [
      {
        kind: "concept",
        id: "boundary-surfaces",
        title: "Boundary surface diagrams",
        markdown: md`A **boundary surface diagram** is a surface of constant probability density $\psi^2$ chosen so that it encloses a large fraction, usually **about 90%**, of the probability of finding the electron. We cannot draw a surface enclosing 100%, because $\psi^2$ approaches zero only as $r \to \infty$; such a surface would be infinitely large.

The boundary surface shows the **shape** of an orbital. It does not show the internal structure (radial nodes are hidden inside it), and it is not a path. The **sign** of $\psi$ in each region, often marked $+$ and $-$ on the lobes, is the sign of the wave function there; it is not an electric charge.

The shape depends on $l$ (and on $m_l$ for the orientation); the size depends mainly on $n$.`,
      },
      {
        kind: "concept",
        id: "s-and-p",
        title: "s and p orbitals",
        markdown: md`**s orbitals ($l = 0$).** The boundary surface is a **sphere** centred on the nucleus: the probability of finding the electron is the same in every direction. As $n$ increases the sphere grows: $1s < 2s < 3s$ in size, and the energy rises. An $ns$ orbital has $n - 1$ radial nodes (spherical shells inside it) and no angular node.

**p orbitals ($l = 1$).** For $n \ge 2$ there are three p orbitals, with $m_l = -1, 0, +1$. Each consists of **two lobes** on opposite sides of the nucleus, like a dumbbell. They point along the three axes and are named accordingly:

| Orbital | Lobes along | Nodal plane |
|---|---|---|
| $p_x$ | $x$-axis | $yz$-plane |
| $p_y$ | $y$-axis | $xz$-plane |
| $p_z$ | $z$-axis | $xy$-plane |

The **nodal plane** passes through the nucleus and is perpendicular to the axis of the orbital. On it $\psi = 0$, so the probability density is zero there. The two lobes have opposite signs of $\psi$.

The three p orbitals of a subshell are identical in size, shape and energy (in a free atom) and differ only in orientation. There is no simple one-to-one match between $m_l$ values and the labels $x$, $y$, $z$ (only $p_z$ corresponds directly to $m_l = 0$). Like s orbitals, p orbitals get larger and higher in energy as $n$ increases: $2p < 3p < 4p$. An $np$ orbital has $n - 2$ radial nodes.`,
      },
      {
        kind: "concept",
        id: "d-orbitals",
        title: "The five d orbitals",
        markdown: md`For $n \ge 3$ there are five d orbitals ($l = 2$, $m_l = -2$ to $+2$). Four of them have the same **cloverleaf** shape of four lobes; the fifth is different.

| Orbital | Where the lobes lie | Nodal planes |
|---|---|---|
| $d_{xy}$ | in the $xy$-plane, **between** the $x$ and $y$ axes | $xz$ and $yz$ |
| $d_{yz}$ | in the $yz$-plane, between the $y$ and $z$ axes | $xy$ and $xz$ |
| $d_{xz}$ | in the $xz$-plane, between the $x$ and $z$ axes | $xy$ and $yz$ |
| $d_{x^2-y^2}$ | in the $xy$-plane, **along** the $x$ and $y$ axes | the two planes $x = y$ and $x = -y$ (both contain the $z$-axis) |
| $d_{z^2}$ | two lobes along the $z$-axis, plus a ring (doughnut) of density in the $xy$-plane | none: its two angular nodes are **cones** |

Every d orbital has $l = 2$ angular nodes. For four of them these are two planes. For $d_{z^2}$ they are two conical surfaces (making an angle of about $54.7^\circ$ with the $z$-axis) that separate the lobes from the ring. In a free atom all five 3d orbitals have the same energy despite the different look of $d_{z^2}$.

**Memory aids.** The subscript of $d_{xy}$, $d_{yz}$, $d_{xz}$ names the plane that contains the lobes; the lobes sit between those two axes, and the nodal planes are the two planes that contain the third axis. The subscript of $d_{x^2-y^2}$ and $d_{z^2}$ contains squares: their lobes lie **on** the axes named.`,
      },
      {
        kind: "example",
        id: "example-nodes",
        title: "Worked example: nodes of 4pz and 3dxy",
        problem: md`For (a) a $4p_z$ orbital and (b) a $3d_{xy}$ orbital, find the number of radial nodes, angular nodes and total nodes, and name any nodal planes.`,
        solution: md`Use radial nodes $= n - l - 1$, angular nodes $= l$, total $= n - 1$.

**(a) $4p_z$:** $n = 4$, $l = 1$.

- Radial nodes $= 4 - 1 - 1 = 2$ (two spherical surfaces where $\psi = 0$).
- Angular nodes $= 1$: the $xy$-plane, perpendicular to the $z$-axis along which the lobes point.
- Total $= 3 = n - 1$. ✓

**(b) $3d_{xy}$:** $n = 3$, $l = 2$.

- Radial nodes $= 3 - 2 - 1 = 0$.
- Angular nodes $= 2$: the $xz$-plane and the $yz$-plane. The four lobes lie in the $xy$-plane between the axes, so the planes containing the axes ($x = 0$ and $y = 0$) are where $\psi$ changes sign.
- Total $= 2 = n - 1$. ✓

Notice that every 3d orbital has no radial node, while $4p_z$ has two even though it has fewer angular nodes.`,
      },
      {
        kind: "check",
        id: "check-no-nodal-plane",
        title: "Quick check",
        prompt: md`Which d orbital has **no nodal plane**?`,
        options: [
          { id: "A", text: md`$d_{xy}$` },
          { id: "B", text: md`$d_{yz}$` },
          { id: "C", text: md`$d_{x^2-y^2}$` },
          { id: "D", text: md`$d_{z^2}$` },
        ],
        correctOptionId: "D",
        explanation: md`Like every d orbital, $d_{z^2}$ has $l = 2$ angular nodes, but they are two **cones** around the $z$-axis, not planes. The other three options each have two nodal planes: $xz$ and $yz$ for $d_{xy}$, $xy$ and $xz$ for $d_{yz}$, and $x = \pm y$ for $d_{x^2-y^2}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A boundary surface encloses about 90% of the electron probability; it shows shape, not internal nodes or a path.
- s: sphere; size grows with $n$; $n - 1$ radial nodes.
- p: two lobes along an axis; nodal plane perpendicular to that axis through the nucleus ($p_z$: $xy$-plane).
- d: $d_{xy}$, $d_{yz}$, $d_{xz}$ have lobes between the axes; $d_{x^2-y^2}$ along the $x$ and $y$ axes; $d_{z^2}$ has lobes on $z$ and a ring in the $xy$-plane, with conical nodes and no nodal plane.
- Radial nodes $= n - l - 1$; angular nodes $= l$; total $= n - 1$.
- Orbitals of one subshell have the same energy in a free atom; they differ only in orientation.`,
      },
    ],
  },
  notes: md`## Shapes of s, p and d orbitals

### Boundary surface diagrams
A surface of constant $\psi^2$ enclosing about 90% of the probability. It shows the shape (from $l$) and orientation (from $m_l$). The $+$ and $-$ signs on lobes are signs of $\psi$, not charges.

### s orbitals
- Spherical; same probability in all directions.
- Size and energy increase with $n$: $1s < 2s < 3s$.
- $ns$ has $n - 1$ radial nodes, no angular node; $\psi \ne 0$ at the nucleus.

### p orbitals
| Orbital | Lobes along | Nodal plane |
|---|---|---|
| $p_x$ | $x$ | $yz$ |
| $p_y$ | $y$ | $xz$ |
| $p_z$ | $z$ | $xy$ |

- Two lobes of opposite sign of $\psi$; zero density on the nodal plane and at the nucleus.
- $np$: $n - 2$ radial nodes, 1 angular node. The p subshell starts at $n = 2$.

### d orbitals (from $n = 3$)
| Orbital | Lobes | Nodal planes |
|---|---|---|
| $d_{xy}$ | between $x$ and $y$ axes | $xz$, $yz$ |
| $d_{yz}$ | between $y$ and $z$ axes | $xy$, $xz$ |
| $d_{xz}$ | between $x$ and $z$ axes | $xy$, $yz$ |
| $d_{x^2-y^2}$ | along $x$ and $y$ axes | $x = y$, $x = -y$ |
| $d_{z^2}$ | along $z$ + ring in $xy$-plane | none (two conical nodes) |

- All five have 2 angular nodes. $nd$ has $n - 3$ radial nodes, so 3d has none.
- Lobes along the axes: $d_{x^2-y^2}$, $d_{z^2}$. Lobes between the axes: $d_{xy}$, $d_{yz}$, $d_{xz}$.

### Nodes
Radial $= n - l - 1$; angular $= l$; total $= n - 1$.

### Identifying an orbital from its wave function
- The exponential $e^{-Zr/na_0}$ gives $n$.
- An angular factor: none for s; $\cos\theta$ (that is, $z/r$) for $p_z$; $\sin\theta\cos\phi$ for $p_x$.
- The number of roots of the radial polynomial gives the radial nodes, $n - l - 1$.

### Common mistakes
- Putting $d_{xy}$ lobes on the axes.
- Giving $d_{z^2}$ nodal planes.
- Forgetting that p and d orbitals have zero density at the nucleus.
- Thinking 2d or 1p orbitals exist.`,
  practice: [
    {
      key: "structure-of-atom-shapes-p1",
      subtopic: "s-and-p",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the nodal plane of a $p_x$ orbital?`,
      options: [
        { id: "A", text: md`the $xy$-plane` },
        { id: "B", text: md`the $yz$-plane` },
        { id: "C", text: md`the $xz$-plane` },
        { id: "D", text: md`a $p_x$ orbital has no nodal plane` },
      ],
      correct: "B",
      hints: [
        md`The lobes of $p_x$ point along the $x$-axis.`,
        md`The nodal plane passes through the nucleus, perpendicular to the axis of the lobes.`,
      ],
      solution: md`The lobes of $p_x$ lie along the $x$-axis on either side of the nucleus. $\psi$ changes sign as you cross $x = 0$, so the nodal plane is the plane $x = 0$: the **$yz$-plane**.`,
      commonMistakes: [
        md`Choosing the $xy$-plane: that is the nodal plane of $p_z$.`,
      ],
    },
    {
      key: "structure-of-atom-shapes-p2",
      subtopic: "d-orbitals",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which d orbital has four lobes lying **along** the $x$ and $y$ axes?`,
      options: [
        { id: "A", text: md`$d_{xy}$` },
        { id: "B", text: md`$d_{xz}$` },
        { id: "C", text: md`$d_{x^2-y^2}$` },
        { id: "D", text: md`$d_{yz}$` },
      ],
      correct: "C",
      hints: [
        md`The orbitals $d_{xy}$, $d_{yz}$, $d_{xz}$ have lobes between two axes.`,
        "Orbitals whose labels contain squares have lobes on the axes named.",
      ],
      solution: md`$d_{x^2-y^2}$ has four lobes in the $xy$-plane pointing along $+x$, $-x$, $+y$ and $-y$. $d_{xy}$ has its lobes in the same plane but **between** the axes (rotated by $45^\circ$). $d_{xz}$ and $d_{yz}$ lie in other planes altogether.`,
      commonMistakes: [
        md`Choosing $d_{xy}$: its lobes are in the $xy$-plane but point between the axes, along the lines $x = \pm y$.`,
      ],
    },
    {
      key: "structure-of-atom-shapes-p3",
      subtopic: "nodal-planes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 5,
      stem: md`Find the total number of **nodal planes** in the orbitals $p_x$, $d_{xy}$, $d_{x^2-y^2}$ and $d_{z^2}$ taken together.`,
      hints: [
        md`A p orbital has one nodal plane. Most d orbitals have two.`,
        md`Are the angular nodes of $d_{z^2}$ planes?`,
      ],
      solution: md`- $p_x$: 1 (the $yz$-plane)
- $d_{xy}$: 2 (the $xz$- and $yz$-planes)
- $d_{x^2-y^2}$: 2 (the planes $x = y$ and $x = -y$)
- $d_{z^2}$: 0 (its two angular nodes are cones, not planes)

Total $= 1 + 2 + 2 + 0 = 5$.`,
      commonMistakes: [
        md`Answering 7: counting the two conical nodes of $d_{z^2}$ as planes.`,
      ],
    },
    {
      key: "structure-of-atom-shapes-p4",
      subtopic: "nodal-planes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`For which of these orbitals is the probability of finding the electron **zero everywhere in the $xy$-plane**?`,
      options: [
        { id: "A", text: md`$p_z$` },
        { id: "B", text: md`$p_x$` },
        { id: "C", text: md`$d_{x^2-y^2}$` },
        { id: "D", text: md`$d_{z^2}$` },
      ],
      correct: "A",
      hints: [
        md`You need an orbital that has the $xy$-plane as a nodal plane.`,
        md`Where do the lobes (or ring) of each orbital lie relative to the $xy$-plane?`,
      ],
      solution: md`$p_z$ has its lobes along the $z$-axis and its nodal plane is the $xy$-plane, so $\psi = 0$ throughout that plane. The other three all have electron density in the $xy$-plane: $p_x$ has its lobes along $x$, $d_{x^2-y^2}$ has all four lobes in the $xy$-plane, and $d_{z^2}$ has its ring (doughnut) in the $xy$-plane.`,
      commonMistakes: [
        md`Choosing $d_{z^2}$: its main lobes are along $z$, but the ring around its middle lies in the $xy$-plane.`,
      ],
    },
    {
      key: "structure-of-atom-shapes-p5",
      subtopic: "nodal-planes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`The wave function of an orbital of the hydrogen atom is $\psi = k\,r\,e^{-r/2a_0}\cos\theta$, where $k$ is a constant and $\theta$ is the angle from the $z$-axis. Which orbital is it?`,
      options: [
        { id: "A", text: md`$2s$` },
        { id: "B", text: md`$2p_z$` },
        { id: "C", text: md`$2p_x$` },
        { id: "D", text: md`$3p_z$` },
      ],
      correct: "B",
      hints: [
        md`For hydrogen, the exponential factor is $e^{-r/na_0}$. What is $n$ here?`,
        md`$\cos\theta = z/r$. Where is $\psi$ zero because of the angular factor? And does the radial part ($r\,e^{-r/2a_0}$) vanish anywhere for $0 < r < \infty$?`,
      ],
      solution: md`- The exponential $e^{-r/2a_0}$ has the form $e^{-r/na_0}$ with $n = 2$.
- The angular factor $\cos\theta$ vanishes at $\theta = 90^\circ$, i.e. on the $xy$-plane. One angular node, so $l = 1$: a p orbital. Since $r\cos\theta = z$, the lobes point along $z$: it is $p_z$.
- The radial part $r\,e^{-r/2a_0}$ is never zero for $0 < r < \infty$: no radial node, consistent with $n - l - 1 = 2 - 1 - 1 = 0$.

So the orbital is $2p_z$.`,
      commonMistakes: [
        md`Choosing $3p_z$: a 3p orbital has one radial node, so its radial part would contain a factor such as $(6 - r/a_0)$, and its exponential would be $e^{-r/3a_0}$.`,
        md`Choosing $2p_x$: $p_x$ depends on $\sin\theta\cos\phi$, not $\cos\theta$.`,
        md`Choosing $2s$: an s orbital has no angular dependence.`,
      ],
    },
  ],
};
