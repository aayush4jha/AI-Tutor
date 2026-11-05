import { md, type TopicContent } from "../../../types";

export const centreOfMassOfTwoParticleSystem: TopicContent = {
  slug: "centre-of-mass-of-two-particle-system",
  name: "Centre of mass of a two-particle system",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Centre of mass of a two-particle system",
    jee_advanced: "Systems of particles; Centre of mass",
  },
  prerequisites: [],
  subtopics: [
    { slug: "definition", name: "Definition and formula" },
    { slug: "inverse-ratio", name: "Location between two particles" },
    { slug: "several-particles", name: "Several particles in two dimensions" },
    { slug: "shift-of-cm", name: "Shift of the centre of mass" },
  ],
  objectives: [
    "Define the centre of mass of two particles and locate it using r_cm = (m₁r₁ + m₂r₂)/(m₁ + m₂).",
    "Show that the centre of mass divides the line joining two particles in the inverse ratio of their masses.",
    "Calculate the coordinates of the centre of mass of several discrete particles in two dimensions.",
    "Find the displacement of the centre of mass when some particles of a system are moved.",
  ],
  misconceptions: [
    "Placing the centre of mass closer to the lighter particle: it always lies closer to the heavier one.",
    "Assuming the centre of mass must lie on a particle or inside material: for a ring or a pair of separated masses it lies in empty space.",
    "Thinking the centre of mass changes when the origin changes: its coordinates change, but the physical point does not.",
    "Averaging the positions without weighting by mass (taking the midpoint for unequal masses).",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{r}_{\text{cm}} = \frac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}`, description: "Centre of mass of two particles" },
    { latex: String.raw`r_1 = \frac{m_2 d}{m_1 + m_2},\quad r_2 = \frac{m_1 d}{m_1 + m_2}`, description: "Distances of the two particles from the centre of mass (separation d)" },
    { latex: String.raw`m_1 r_1 = m_2 r_2`, description: "The centre of mass divides the separation in the inverse ratio of the masses" },
    { latex: String.raw`x_{\text{cm}} = \frac{\sum m_i x_i}{\sum m_i},\quad y_{\text{cm}} = \frac{\sum m_i y_i}{\sum m_i}`, description: "Centre of mass of several particles, coordinate by coordinate" },
    { latex: String.raw`\Delta\vec{r}_{\text{cm}} = \frac{\sum m_i\,\Delta\vec{r}_i}{\sum m_i}`, description: "Displacement of the centre of mass when particles are displaced" },
  ],
  lesson: {
    title: "Centre of Mass of a Two-Particle System",
    overview: md`Throw a cricket bat spinning into the air and its motion looks complicated, yet one special point of it follows a clean parabola, as if the whole bat were a single particle. That point is the centre of mass. In this lesson you will define it for two particles, see why it lies nearer the heavier one, extend the definition to many particles, and learn how it shifts when parts of a system move. These ideas underpin rigid bodies, momentum conservation and rotation in the rest of the chapter.`,
    sections: [
      {
        kind: "concept",
        id: "why-centre-of-mass",
        title: "Why we need a centre of mass",
        markdown: md`Newton's laws, as you first learnt them, describe a single particle. Real objects such as a bat, a car or the Earth–Moon pair are made of many particles that may move in different ways. We want one point whose motion summarises the motion of the whole system.

For two particles of masses $m_1$ and $m_2$ at position vectors $\vec{r}_1$ and $\vec{r}_2$, the **centre of mass** is the point with position vector

$$\vec{r}_{\text{cm}} = \frac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}.$$

It is a **mass-weighted average** of the positions. In coordinates,

$$x_{\text{cm}} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}, \qquad y_{\text{cm}} = \frac{m_1y_1 + m_2y_2}{m_1 + m_2}.$$

Three properties follow at once.

- **Equal masses:** $\vec{r}_{\text{cm}} = \tfrac12(\vec{r}_1 + \vec{r}_2)$, the midpoint.
- **Unequal masses:** the centre of mass is pulled toward the heavier particle. If $m_2 \gg m_1$, it practically coincides with $m_2$.
- **Origin independence:** shift the origin by $\vec{a}$ and every position, including $\vec{r}_{\text{cm}}$, shifts by $\vec{a}$. The coordinates change; the physical point does not.

In a uniform gravitational field the centre of mass coincides with the **centre of gravity**, the point where the total weight effectively acts. That is why a ruler balances on a finger placed under its centre of mass.`,
      },
      {
        kind: "concept",
        id: "inverse-ratio",
        title: "The inverse-ratio rule",
        markdown: md`Put the origin at the centre of mass and the two particles on the $x$-axis at distances $r_1$ (on one side) and $r_2$ (on the other). Then $x_{\text{cm}} = 0$ requires

$$m_1(-r_1) + m_2(r_2) = 0 \quad\Rightarrow\quad m_1r_1 = m_2r_2.$$

So **the centre of mass divides the line joining the particles in the inverse ratio of their masses**: the heavier particle is nearer. With separation $d = r_1 + r_2$,

$$r_1 = \frac{m_2\,d}{m_1 + m_2}, \qquad r_2 = \frac{m_1\,d}{m_1 + m_2}.$$

Two consequences:

- The centre of mass of two particles always lies **on the straight line joining them**, between them.
- It is a balance point: hang the two masses from the ends of a light rod, and a single support at the centre of mass balances it, because the weights give equal and opposite turning effects $m_1gr_1 = m_2gr_2$.

**A real example.** The Earth is about 81 times as massive as the Moon, and their centres are about $3.84 \times 10^5\ \text{km}$ apart. The Earth–Moon centre of mass is $\dfrac{3.84 \times 10^5}{82} \approx 4700\ \text{km}$ from the Earth's centre, inside the Earth (radius $6371\ \text{km}$). Both bodies actually orbit this point once a month, which is why the Earth wobbles slightly.`,
      },
      {
        kind: "check",
        id: "check-inverse-ratio",
        title: "Quick check",
        prompt: md`Two particles of masses $2\ \text{kg}$ and $6\ \text{kg}$ are $1.2\ \text{m}$ apart. How far is their centre of mass from the $2\ \text{kg}$ particle?`,
        options: [
          { id: "A", text: md`$0.3\ \text{m}$` },
          { id: "B", text: md`$0.4\ \text{m}$` },
          { id: "C", text: md`$0.6\ \text{m}$` },
          { id: "D", text: md`$0.9\ \text{m}$` },
        ],
        correctOptionId: "D",
        explanation: md`Distance from the $2\ \text{kg}$ particle $= \dfrac{m_2\,d}{m_1 + m_2} = \dfrac{6 \times 1.2}{8} = 0.9\ \text{m}$, so the centre of mass is $0.3\ \text{m}$ from the heavier $6\ \text{kg}$ particle. Choosing $0.3\ \text{m}$ puts the centre of mass nearer the lighter particle, which is backwards.`,
      },
      {
        kind: "example",
        id: "example-two-particles",
        title: "Worked example: two particles in a plane",
        problem: md`A $1\ \text{kg}$ particle is at $(1\ \text{m}, 2\ \text{m})$ and a $3\ \text{kg}$ particle is at $(5\ \text{m}, -2\ \text{m})$. Find the position of their centre of mass and check that it divides the line joining them in the ratio $3 : 1$.`,
        solution: md`$$x_{\text{cm}} = \frac{1(1) + 3(5)}{4} = \frac{16}{4} = 4\ \text{m}, \qquad y_{\text{cm}} = \frac{1(2) + 3(-2)}{4} = \frac{-4}{4} = -1\ \text{m}.$$

The centre of mass is at $(4\ \text{m}, -1\ \text{m})$.

**Check.** The separation vector from the $1\ \text{kg}$ particle to the $3\ \text{kg}$ particle is $(4, -4)$, of length $4\sqrt{2}\ \text{m}$. From the $1\ \text{kg}$ particle to the centre of mass: $(3, -3)$, length $3\sqrt{2}\ \text{m}$. From the centre of mass to the $3\ \text{kg}$ particle: $(1, -1)$, length $\sqrt{2}\ \text{m}$. The ratio is $3 : 1$, the inverse of the mass ratio $1 : 3$. ✓`,
      },
      {
        kind: "concept",
        id: "several-particles",
        title: "Several particles",
        markdown: md`The definition extends directly to $n$ particles of total mass $M = \sum m_i$:

$$\vec{r}_{\text{cm}} = \frac{\sum_i m_i\vec{r}_i}{M}, \qquad x_{\text{cm}} = \frac{\sum m_ix_i}{M}, \quad y_{\text{cm}} = \frac{\sum m_iy_i}{M}, \quad z_{\text{cm}} = \frac{\sum m_iz_i}{M}.$$

Practical tips:

- **Work one coordinate at a time.** Each is an independent weighted average.
- **Choose a clever origin.** Put the origin at a particle, or on an axis of symmetry, to make many terms zero.
- **Group particles.** You can replace any group of particles by a single particle of the group's total mass placed at the group's centre of mass, then combine the groups. For instance, two equal masses can be replaced by a double mass at their midpoint.
- **Symmetry.** Equal masses at the corners of a square, or of an equilateral triangle, have their centre of mass at the geometric centre.

**Shifting particles.** If particle $i$ is displaced by $\Delta\vec{r}_i$, the centre of mass moves by

$$\Delta\vec{r}_{\text{cm}} = \frac{\sum m_i\,\Delta\vec{r}_i}{M}.$$

To keep the centre of mass fixed, the mass-weighted displacements must cancel: $\sum m_i\,\Delta\vec{r}_i = 0$. If a $2\ \text{kg}$ particle moves $6\ \text{cm}$ to the right, a $3\ \text{kg}$ particle must move $4\ \text{cm}$ to the left to keep the centre of mass where it was.`,
      },
      {
        kind: "example",
        id: "example-three-particles",
        title: "Worked example: three particles",
        problem: md`Particles of masses $1\ \text{kg}$, $2\ \text{kg}$ and $3\ \text{kg}$ are placed at $(0, 0)$, $(4\ \text{m}, 0)$ and $(0, 3\ \text{m})$ respectively. Find the centre of mass of the system.`,
        solution: md`Total mass $M = 6\ \text{kg}$.

$$x_{\text{cm}} = \frac{1(0) + 2(4) + 3(0)}{6} = \frac{8}{6} = \frac{4}{3}\ \text{m}, \qquad y_{\text{cm}} = \frac{1(0) + 2(0) + 3(3)}{6} = \frac{9}{6} = 1.5\ \text{m}.$$

The centre of mass is at $\left(\tfrac43\ \text{m}, 1.5\ \text{m}\right)$. It lies inside the triangle formed by the particles, but not at its centroid $\left(\tfrac43, 1\right)$, because the masses are unequal: the heavy $3\ \text{kg}$ particle pulls it upward.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec{r}_{\text{cm}} = \dfrac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}$, a mass-weighted average of positions.
- For two particles it lies on the line joining them, nearer the heavier one: $m_1r_1 = m_2r_2$, $r_1 = \dfrac{m_2d}{m_1 + m_2}$.
- Many particles: $x_{\text{cm}} = \sum m_ix_i/M$, and similarly for $y$ and $z$.
- Groups of particles can be replaced by their total mass at their own centre of mass.
- The physical point does not depend on the origin.
- Displacing particles shifts the centre of mass by $\sum m_i\Delta\vec{r}_i / M$.`,
      },
    ],
  },
  notes: md`## Centre of mass of a two-particle system

### Definition
$$\vec{r}_{\text{cm}} = \frac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}$$
In coordinates: $x_{\text{cm}} = \dfrac{m_1x_1 + m_2x_2}{m_1 + m_2}$, and similarly for $y$, $z$.

### Location between two particles
- Lies on the line joining them, between them, nearer the heavier.
- Inverse-ratio rule: $m_1r_1 = m_2r_2$.
- With separation $d$:
$$r_1 = \frac{m_2d}{m_1 + m_2}, \qquad r_2 = \frac{m_1d}{m_1 + m_2}$$
- Equal masses: midpoint.

### Many particles
$$\vec{r}_{\text{cm}} = \frac{\sum m_i\vec{r}_i}{\sum m_i}$$
- Treat each coordinate separately.
- Replace any group by its total mass at its own centre of mass.
- Equal masses at the vertices of a regular polygon: geometric centre.
- The centre of mass of a triangle of three **equal** masses is the centroid; for unequal masses it shifts toward the heavier ones.

### Displacement of the centre of mass
$$\Delta\vec{r}_{\text{cm}} = \frac{\sum m_i\,\Delta\vec{r}_i}{\sum m_i}$$
Centre of mass stays fixed if $\sum m_i\,\Delta\vec{r}_i = 0$.

### Properties
- The point does not depend on the choice of origin (its coordinates do).
- It need not lie on any particle or inside any material.
- In a uniform gravitational field it coincides with the centre of gravity.

### Standard example
Earth–Moon (mass ratio about 81, separation $3.84 \times 10^5\ \text{km}$): centre of mass about $4700\ \text{km}$ from the Earth's centre, inside the Earth.

### Common mistakes
- Putting the centre of mass nearer the lighter particle.
- Using the midpoint when the masses differ.
- Mixing units (cm and m) between coordinates.
- Forgetting to divide by the total mass.`,
  practice: [
    {
      key: "centre-of-mass-and-system-of-particles-two-particle-p1",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A $3\ \text{kg}$ particle is at $x = 2\ \text{m}$ and a $5\ \text{kg}$ particle is at $x = 10\ \text{m}$ on the $x$-axis. Where is their centre of mass?`,
      options: [
        { id: "A", text: md`$x = 3\ \text{m}$` },
        { id: "B", text: md`$x = 5\ \text{m}$` },
        { id: "C", text: md`$x = 6\ \text{m}$` },
        { id: "D", text: md`$x = 7\ \text{m}$` },
      ],
      correct: "D",
      hints: [
        "The centre of mass is a mass-weighted average of the positions.",
        md`$x_{\text{cm}} = \dfrac{3(2) + 5(10)}{3 + 5}$.`,
      ],
      solution: md`$$x_{\text{cm}} = \frac{3 \times 2 + 5 \times 10}{8} = \frac{56}{8} = 7\ \text{m}.$$

It is $5\ \text{m}$ from the $3\ \text{kg}$ particle and $3\ \text{m}$ from the $5\ \text{kg}$ particle: the inverse ratio $5 : 3$ of the masses $3 : 5$.`,
      commonMistakes: [
        "Choosing 6 m: the midpoint, ignoring the unequal masses.",
        "Choosing 5 m: the masses were swapped, putting the centre of mass nearer the lighter particle.",
        "Choosing 3 m: that is the distance of the centre of mass from the heavier particle, not its coordinate.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-two-particle-p2",
      subtopic: "inverse-ratio",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For a system of two particles of unequal masses, the centre of mass lies:`,
      options: [
        { id: "A", text: "on the line joining the particles, nearer the lighter particle" },
        { id: "B", text: "on the line joining the particles, nearer the heavier particle" },
        { id: "C", text: "at the midpoint of the line joining the particles" },
        { id: "D", text: "on the line joining the particles extended beyond the heavier particle" },
      ],
      correct: "B",
      hints: [
        md`Write $x_{\text{cm}}$ with the origin at one particle and the other on the $x$-axis.`,
        md`The rule $m_1r_1 = m_2r_2$ says the larger mass has the smaller distance.`,
      ],
      solution: md`With the origin at the centre of mass, $m_1r_1 = m_2r_2$, so the distances are inversely proportional to the masses: the heavier particle is nearer. Since $x_{\text{cm}}$ is a weighted average of the two positions with positive weights, it always lies **between** the particles, on the line joining them. It is the midpoint only when the masses are equal.`,
      commonMistakes: ["Choosing A: reversing the inverse-ratio rule."],
    },
    {
      key: "centre-of-mass-and-system-of-particles-two-particle-p3",
      subtopic: "several-particles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 0.86,
      tolerance: 0.01,
      unit: "m",
      stem: md`Four particles of masses $1\ \text{kg}$, $2\ \text{kg}$, $3\ \text{kg}$ and $4\ \text{kg}$ are placed at the corners $(0, 0)$, $(1\ \text{m}, 0)$, $(1\ \text{m}, 1\ \text{m})$ and $(0, 1\ \text{m})$ of a square, in that order. Find the distance of the centre of mass from the origin, in metres, correct to two decimal places.`,
      hints: [
        "Work out x_cm and y_cm separately; total mass is 10 kg.",
        md`$x_{\text{cm}} = \dfrac{2(1) + 3(1)}{10}$ and $y_{\text{cm}} = \dfrac{3(1) + 4(1)}{10}$.`,
      ],
      solution: md`Total mass $M = 10\ \text{kg}$.

$$x_{\text{cm}} = \frac{1(0) + 2(1) + 3(1) + 4(0)}{10} = 0.5\ \text{m}, \qquad y_{\text{cm}} = \frac{1(0) + 2(0) + 3(1) + 4(1)}{10} = 0.7\ \text{m}.$$

$$d = \sqrt{0.5^2 + 0.7^2} = \sqrt{0.74} \approx 0.86\ \text{m}.$$`,
      commonMistakes: [
        md`Adding the coordinates ($0.5 + 0.7 = 1.2$) instead of using Pythagoras.`,
        md`Taking the centre of the square, $(0.5, 0.5)$, as for equal masses.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-two-particle-p4",
      subtopic: "shift-of-cm",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Two particles of masses $2\ \text{kg}$ and $3\ \text{kg}$ lie on the $x$-axis. The $2\ \text{kg}$ particle is moved $6\ \text{cm}$ in the $+x$ direction. How should the $3\ \text{kg}$ particle be moved along the axis so that the centre of mass stays where it was?`,
      options: [
        { id: "A", text: md`$4\ \text{cm}$ in the $-x$ direction` },
        { id: "B", text: md`$4\ \text{cm}$ in the $+x$ direction` },
        { id: "C", text: md`$9\ \text{cm}$ in the $-x$ direction` },
        { id: "D", text: md`$6\ \text{cm}$ in the $-x$ direction` },
      ],
      correct: "A",
      hints: [
        md`The centre of mass stays fixed if $\sum m_i\,\Delta x_i = 0$.`,
        md`$2(+6) + 3\,\Delta x = 0$.`,
      ],
      solution: md`$$\Delta x_{\text{cm}} = \frac{2(+6) + 3\,\Delta x}{5} = 0 \quad\Rightarrow\quad \Delta x = -4\ \text{cm}.$$

The $3\ \text{kg}$ particle must move $4\ \text{cm}$ in the $-x$ direction. The heavier particle moves less, in the inverse ratio of the masses.`,
      commonMistakes: [
        md`Choosing 9 cm: using the mass ratio the wrong way round ($6 \times 3/2$).`,
        "Choosing 6 cm: assuming equal and opposite displacements regardless of mass.",
        "Choosing B: moving it the same way would shift the centre of mass further.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-two-particle-p5",
      subtopic: "several-particles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      answer: 10,
      unit: "cm",
      stem: md`Three identical particles, each of mass $m$, sit at the vertices of an equilateral triangle of side $20\sqrt{3}\ \text{cm}$. One of the particles is replaced by a particle of mass $4m$ at the same vertex. By how many centimetres does the centre of mass of the system shift?`,
      hints: [
        md`With three equal masses, the centre of mass is at the centroid, which is $\dfrac{a}{\sqrt{3}}$ from each vertex.`,
        md`Put the origin at the centroid. Then $\sum m\vec{r}_i = 0$ for the original masses, and replacing $m$ by $4m$ adds an extra $3m$ at one vertex.`,
      ],
      solution: md`Take the origin at the centroid G. For three equal masses, $m\vec{r}_1 + m\vec{r}_2 + m\vec{r}_3 = 0$, and each vertex is at distance $\dfrac{a}{\sqrt{3}} = \dfrac{20\sqrt{3}}{\sqrt{3}} = 20\ \text{cm}$ from G.

Replacing the mass at vertex 1 by $4m$ is the same as adding $3m$ there. The new total mass is $6m$, so

$$\vec{r}_{\text{cm}} = \frac{(m\vec{r}_1 + m\vec{r}_2 + m\vec{r}_3) + 3m\vec{r}_1}{6m} = \frac{3m\vec{r}_1}{6m} = \frac{\vec{r}_1}{2}.$$

The centre of mass moves toward the heavy vertex by half of $20\ \text{cm}$, that is, $10\ \text{cm}$.`,
      alternativeSolution: md`Treat the two unchanged particles as a $2m$ mass at the midpoint M of the opposite side. The heavy vertex is at the median distance $h = \tfrac{\sqrt{3}}{2}a = 30\ \text{cm}$ from M. The new centre of mass is on this median at $\dfrac{4m}{6m} \times 30 = 20\ \text{cm}$ from M, while the old one (the centroid) was $\tfrac13 \times 30 = 10\ \text{cm}$ from M. Shift $= 20 - 10 = 10\ \text{cm}$.`,
      commonMistakes: [
        md`Dividing by the original total mass $3m$ instead of the new total $6m$, which gives $20\ \text{cm}$.`,
        md`Using the side length instead of the centroid-to-vertex distance $a/\sqrt{3}$.`,
      ],
    },
  ],
};
