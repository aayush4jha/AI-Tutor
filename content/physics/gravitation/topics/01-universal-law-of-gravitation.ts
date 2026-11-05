import { md, type TopicContent } from "../../../types";

export const universalLawOfGravitation: TopicContent = {
  slug: "universal-law-of-gravitation",
  name: "Universal law of gravitation",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The universal law of gravitation",
    jee_advanced: "Law of gravitation",
  },
  prerequisites: [],
  subtopics: [
    { slug: "newtons-law", name: "Newton's law and its vector form" },
    { slug: "superposition", name: "Superposition of gravitational forces" },
    { slug: "spherical-bodies", name: "Spheres, shells and the point-mass picture" },
  ],
  objectives: [
    "State Newton's law of gravitation in scalar and vector form, and explain each symbol and the value of G.",
    "Calculate the net gravitational force on a particle due to several masses by vector superposition.",
    "Apply the shell theorem to treat uniform spheres as point masses and to handle spheres with cavities.",
    "Locate the point between two masses where the net gravitational force on a third mass is zero.",
  ],
  misconceptions: [
    "Believing the heavier body pulls harder: the Earth pulls an apple and the apple pulls the Earth with forces of equal magnitude (Newton's third law); only the accelerations differ.",
    "Measuring r between the surfaces of two spheres: for uniform spheres r is the distance between their centres.",
    "Thinking a third body placed between two masses shields or changes the force between them: each pair interacts independently, and the forces simply add as vectors.",
    "Confusing G with g: G is a universal constant, while g is the acceleration due to gravity at a particular place and varies from place to place.",
  ],
  keyFormulas: [
    { latex: String.raw`F = \frac{G m_1 m_2}{r^2}`, description: "Magnitude of the attractive force between two point masses a distance r apart" },
    { latex: String.raw`\vec{F}_{12} = -\frac{G m_1 m_2}{r^2}\,\hat{r}_{12}`, description: "Force on m₂ due to m₁; the unit vector points from m₁ to m₂" },
    { latex: String.raw`G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2`, description: "Universal gravitational constant" },
    { latex: String.raw`\vec{F}_{\text{net}} = \sum_i \vec{F}_i`, description: "Superposition: forces from different masses add as vectors" },
    { latex: String.raw`\frac{x}{d} = \frac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}`, description: "Neutral point between two masses, measured from m₁" },
  ],
  lesson: {
    title: "Newton's Universal Law of Gravitation",
    overview: md`Every particle of matter in the universe attracts every other particle. The same force that makes a mango drop from a tree keeps the Moon in orbit and holds the planets around the Sun. In this lesson you will learn Newton's law of gravitation in its scalar and vector forms, see why the constant $G$ is so small, add gravitational forces from several bodies using superposition, and learn the shell theorem, the result that lets us treat the Earth, the Moon and the Sun as point masses.`,
    sections: [
      {
        kind: "concept",
        id: "newtons-law",
        title: "The law and what each symbol means",
        markdown: md`Newton's law of gravitation says: **any two point masses attract each other with a force directed along the line joining them, proportional to the product of their masses and inversely proportional to the square of the distance between them.**

$$
F = \frac{G m_1 m_2}{r^2}
$$

Here $G$ is the **universal gravitational constant**:

$$
G = 6.67 \times 10^{-11}\ \text{N m}^2\,\text{kg}^{-2}.
$$

Its dimensions follow from $G = Fr^2/(m_1 m_2)$: $[G] = [\text{M}^{-1}\text{L}^3\text{T}^{-2}]$. Henry Cavendish first measured it in 1798 with a torsion balance, by measuring the tiny twist produced when large lead spheres were brought near small ones.

**Why we do not feel it between everyday objects.** For two $60\ \text{kg}$ students standing $1\ \text{m}$ apart,

$$
F = \frac{(6.67 \times 10^{-11})(60)(60)}{1^2} \approx 2.4 \times 10^{-7}\ \text{N},
$$

about the weight of a grain of sand. Gravity matters only when at least one mass is astronomically large.

**Properties of the force.**

- It is always **attractive**.
- It is a **central force**: it acts along the line joining the two particles.
- It obeys **Newton's third law**: $m_1$ pulls $m_2$ exactly as hard as $m_2$ pulls $m_1$.
- It does **not depend on the medium** between the masses, and nothing can shield it.
- It acts **pairwise**: the force between two particles is unchanged by the presence of others.
- It is the weakest of the fundamental forces, but it has infinite range and adds up over huge masses, so it dominates at astronomical scales.`,
      },
      {
        kind: "concept",
        id: "vector-form",
        title: "The vector form",
        markdown: md`Let $\vec{r}_1$ and $\vec{r}_2$ be the position vectors of $m_1$ and $m_2$. Define the vector from $m_1$ to $m_2$:

$$
\vec{r}_{12} = \vec{r}_2 - \vec{r}_1, \qquad r = |\vec{r}_{12}|, \qquad \hat{r}_{12} = \frac{\vec{r}_{12}}{r}.
$$

The force **on** $m_2$ **due to** $m_1$ points from $m_2$ back towards $m_1$, that is along $-\hat{r}_{12}$:

$$
\vec{F}_{12} = -\frac{G m_1 m_2}{r^2}\,\hat{r}_{12} = -\frac{G m_1 m_2}{r^3}\,\vec{r}_{12}.
$$

The minus sign carries the physics: it says the force is attractive. Swapping the labels reverses $\hat{r}$, so $\vec{F}_{21} = -\vec{F}_{12}$, which is Newton's third law built into the formula.

**A quick worked use.** A $2\ \text{kg}$ mass sits at the origin and a $3\ \text{kg}$ mass at $(3\ \text{m}, 4\ \text{m})$. Then $r = 5\ \text{m}$ and $\hat{r}_{12} = (0.6, 0.8)$. The force on the $3\ \text{kg}$ mass is

$$
\vec{F} = -\frac{G (2)(3)}{25}(0.6\,\hat{i} + 0.8\,\hat{j}) \approx -(9.6\,\hat{i} + 12.8\,\hat{j}) \times 10^{-12}\ \text{N},
$$

pointing back towards the origin, as it must.`,
      },
      {
        kind: "concept",
        id: "superposition",
        title: "Several masses: superposition",
        markdown: md`When a particle is attracted by several masses, each pair interacts as if the others were absent, and the net force is the **vector sum**:

$$
\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots
$$

The method is always the same:

1. Draw each force on the chosen particle, pointing **towards** the mass that causes it.
2. Find each magnitude from $Gm_im/r_i^2$, using the correct distance for each pair.
3. Resolve along convenient axes (use symmetry) and add components.

**Example: equilateral triangle.** Three equal masses $m$ sit at the corners of an equilateral triangle of side $a$. On any one mass, the other two pull with equal forces $F_0 = Gm^2/a^2$ along the two sides, which meet at $60^\circ$. The resultant of two equal forces at angle $\theta$ is $2F_0\cos(\theta/2)$:

$$
F_{\text{net}} = 2F_0 \cos 30^\circ = \sqrt{3}\,\frac{Gm^2}{a^2},
$$

directed towards the centroid. At the centroid itself, three equal pulls at $120^\circ$ to each other cancel, so a fourth mass placed there feels no net force.

**The neutral point.** Between two masses $m_1$ and $m_2$ a distance $d$ apart there is one point on the joining line where their pulls on a third mass cancel. At a distance $x$ from $m_1$,

$$
\frac{G m_1}{x^2} = \frac{G m_2}{(d - x)^2} \;\Rightarrow\; \frac{d - x}{x} = \sqrt{\frac{m_2}{m_1}} \;\Rightarrow\; x = \frac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}\,d.
$$

The neutral point always lies **closer to the smaller mass**. It does not depend on the mass of the third body.`,
      },
      {
        kind: "concept",
        id: "shell-theorem",
        title: "Spheres and shells: the shell theorem",
        markdown: md`Newton's law is written for point masses. Real bodies are extended, and in principle we must add the pulls of all their small pieces. For spheres Newton proved two results (the **shell theorem**) that make this easy:

1. A **uniform thin spherical shell** attracts a particle **outside** it as if all the shell's mass were concentrated at its centre.
2. A uniform shell exerts **zero net force** on a particle anywhere **inside** it. (The near part of the shell is closer but smaller; the far part is farther but larger. For an inverse-square force the two effects cancel exactly in every direction.)

A uniform solid sphere, or any sphere whose density depends only on distance from the centre, is a set of nested shells. So, for a particle **outside**, a sphere of mass $M$ acts like a point mass $M$ at its centre:

$$
F = \frac{GMm}{r^2}, \qquad r \ge R.
$$

This is why we can use the distance between centres for the Earth and the Moon, or for two cricket balls.

**Spheres with cavities.** To find the pull of a sphere with a spherical hole, treat it as *(full sphere) minus (sphere that would fill the hole)*. For uniform density, mass scales with volume, so a hole of half the radius has $\left(\tfrac12\right)^3 = \tfrac18$ of the full mass. Compute both forces as point-mass forces from their own centres and subtract them as vectors.`,
      },
      {
        kind: "example",
        id: "example-neutral-point",
        title: "Worked example: where the Earth and the Moon pull equally",
        problem: md`The mass of the Earth is $81$ times that of the Moon, and the distance between their centres is $3.84 \times 10^8\ \text{m}$. At what distance from the centre of the Earth, on the line joining the two centres, is the net gravitational force on a spacecraft zero?`,
        solution: md`Let the point be at distance $x$ from the Earth's centre, so it is $d - x$ from the Moon's centre, with $d = 3.84 \times 10^8\ \text{m}$. Write $M_E = 81\,M_m$.

At the neutral point the two pulls on the spacecraft (mass $m$) are equal and opposite:

$$
\frac{G M_E m}{x^2} = \frac{G M_m m}{(d - x)^2}.
$$

Cancel $G$ and $m$ and take square roots (both distances are positive):

$$
\frac{d - x}{x} = \sqrt{\frac{M_m}{M_E}} = \frac{1}{9} \;\Rightarrow\; 9(d - x) = x \;\Rightarrow\; x = \frac{9}{10}\,d.
$$

$$
x = 0.9 \times 3.84 \times 10^8 = 3.456 \times 10^8\ \text{m} \approx 3.46 \times 10^8\ \text{m}.
$$

The neutral point is nine-tenths of the way to the Moon, much nearer the smaller mass, and its position does not depend on the spacecraft's mass. Between the Earth and this point the net pull is towards the Earth; beyond it, towards the Moon.`,
      },
      {
        kind: "check",
        id: "check-scaling",
        title: "Quick check",
        prompt: md`The gravitational force between two point masses is $F$. If both masses are doubled and the distance between them is halved, the new force is:`,
        options: [
          { id: "A", text: md`$4F$` },
          { id: "B", text: md`$8F$` },
          { id: "C", text: md`$16F$` },
          { id: "D", text: md`$F$` },
        ],
        correctOptionId: "C",
        explanation: md`$F \propto \dfrac{m_1 m_2}{r^2}$. Doubling both masses multiplies the numerator by $4$; halving $r$ divides $r^2$ by $4$, which multiplies $F$ by another $4$. So $F' = 4 \times 4 \times F = 16F$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $F = \dfrac{Gm_1m_2}{r^2}$, with $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$ and dimensions $[\text{M}^{-1}\text{L}^3\text{T}^{-2}]$.
- Vector form: $\vec{F}_{12} = -\dfrac{Gm_1m_2}{r^2}\hat{r}_{12}$; the minus sign means attraction, and $\vec{F}_{21} = -\vec{F}_{12}$.
- The force is attractive, central, independent of the medium, cannot be shielded and acts pairwise.
- Several masses: add the individual forces as **vectors**, each with its own distance.
- Shell theorem: a uniform shell acts as a point mass at its centre for outside points and exerts zero force inside. A uniform sphere acts as a point mass for outside points, so use centre-to-centre distances.
- Cavity problems: full sphere minus the filled-in hole, with the hole's mass found from the volume ratio.
- Neutral point between $m_1$ and $m_2$: $x = \dfrac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}\,d$ from $m_1$, closer to the smaller mass.`,
      },
    ],
  },
  notes: md`## Universal law of gravitation

### Statement
Every two point masses attract each other along the line joining them:
$$F = \frac{G m_1 m_2}{r^2}$$
- $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, dimensions $[\text{M}^{-1}\text{L}^3\text{T}^{-2}]$; first measured by Cavendish (torsion balance).
- $G$ is universal; $g$ is local and varies.

### Vector form
$$\vec{F}_{12} = -\frac{G m_1 m_2}{r^3}\,\vec{r}_{12}, \qquad \vec{r}_{12} = \vec{r}_2 - \vec{r}_1$$
Force on $m_2$ due to $m_1$. The minus sign means attraction; $\vec{F}_{21} = -\vec{F}_{12}$ (third law).

### Properties
- Always attractive, central, pairwise.
- Independent of the medium; cannot be shielded.
- Weakest fundamental force, but long-range and cumulative.

### Superposition
$$\vec{F}_{\text{net}} = \sum_i \frac{G m_i m}{r_i^2}\,(\text{unit vector towards } m_i)$$
Standard results:
- Three equal masses at the corners of an equilateral triangle of side $a$: force on each $= \sqrt{3}\,Gm^2/a^2$, towards the centroid.
- Four equal masses at the corners of a square of side $a$: force on each $= \left(\sqrt{2} + \tfrac12\right) Gm^2/a^2$, along the diagonal.
- Equal masses arranged symmetrically about a point exert zero net force on a mass at that point.

### Neutral point
For $m_1$ and $m_2$ a distance $d$ apart, the net force on a third mass is zero at
$$x = \frac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}\,d \quad \text{from } m_1,$$
which is always nearer the smaller mass.

### Shell theorem
- Uniform shell: outside, acts as a point mass at its centre; inside, net force zero.
- Uniform (or radially symmetric) sphere: outside, acts as a point mass at its centre. Use centre-to-centre distance.
- Cavity: $\vec{F} = \vec{F}_{\text{full sphere}} - \vec{F}_{\text{filled hole}}$; for uniform density, a hole of radius $R/2$ removes $M/8$.

### Common mistakes
- Using surface-to-surface distance instead of centre-to-centre.
- Adding force magnitudes instead of vectors.
- Taking a hole of half the radius as half the mass (it is one-eighth).
- Forgetting to square the distance.`,
  practice: [
    {
      key: "gravitation-ulg-p1",
      subtopic: "spherical-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Two uniform solid spheres, each of mass $10\ \text{kg}$ and radius $0.10\ \text{m}$, are placed so that the gap between their surfaces is $0.20\ \text{m}$. What is the magnitude of the gravitational force between them? (Take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$.)`,
      options: [
        { id: "A", text: md`$1.67 \times 10^{-7}\ \text{N}$` },
        { id: "B", text: md`$4.17 \times 10^{-8}\ \text{N}$` },
        { id: "C", text: md`$1.67 \times 10^{-8}\ \text{N}$` },
        { id: "D", text: md`$7.41 \times 10^{-8}\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        "For uniform spheres, which distance goes into Newton's law: between the surfaces or between the centres?",
        md`Centre-to-centre distance $= 0.10 + 0.20 + 0.10 = 0.40\ \text{m}$.`,
      ],
      solution: md`By the shell theorem each sphere acts as a point mass at its centre. The distance between centres is

$$r = 0.10 + 0.20 + 0.10 = 0.40\ \text{m}.$$

$$F = \frac{G m_1 m_2}{r^2} = \frac{(6.67 \times 10^{-11})(10)(10)}{(0.40)^2} = \frac{6.67 \times 10^{-9}}{0.16} \approx 4.17 \times 10^{-8}\ \text{N}.$$`,
      commonMistakes: [
        md`Using the surface gap $0.20\ \text{m}$ as $r$, which gives $1.67 \times 10^{-7}\ \text{N}$.`,
        md`Adding only one radius ($r = 0.30\ \text{m}$), which gives $7.41 \times 10^{-8}\ \text{N}$.`,
        md`Dividing by $r$ instead of $r^2$, which gives $1.67 \times 10^{-8}\ \text{N}$.`,
      ],
    },
    {
      key: "gravitation-ulg-p2",
      subtopic: "superposition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Four identical point masses $m$ are fixed at the corners of a square of side $a$. What is the magnitude of the net gravitational force on any one of them due to the other three?`,
      options: [
        { id: "A", text: md`$\dfrac{(2\sqrt{2} + 1)\,Gm^2}{2a^2}$` },
        { id: "B", text: md`$\dfrac{(\sqrt{2} + 1)\,Gm^2}{a^2}$` },
        { id: "C", text: md`$\dfrac{5\,Gm^2}{2a^2}$` },
        { id: "D", text: md`$\dfrac{\sqrt{2}\,Gm^2}{a^2}$` },
      ],
      correct: "A",
      hints: [
        "Two of the other masses are at distance a along the sides; the third is across the diagonal. By symmetry the net force points along the diagonal.",
        md`The two side forces, each $Gm^2/a^2$ at $90^\circ$, combine to $\sqrt{2}\,Gm^2/a^2$ along the diagonal. The diagonal mass is at $\sqrt{2}\,a$.`,
      ],
      solution: md`Pick the mass at one corner.

- The two neighbours along the sides each pull with $F_1 = \dfrac{Gm^2}{a^2}$. These forces are perpendicular, so their resultant is $\sqrt{2}\,F_1$, directed along the diagonal towards the opposite corner.
- The mass at the opposite corner is at distance $\sqrt{2}\,a$, so it pulls with $F_2 = \dfrac{Gm^2}{2a^2}$, also along the diagonal.

All of this lies along one line, so the magnitudes add:

$$F_{\text{net}} = \sqrt{2}\,\frac{Gm^2}{a^2} + \frac{Gm^2}{2a^2} = \left(\sqrt{2} + \frac12\right)\frac{Gm^2}{a^2} = \frac{(2\sqrt{2} + 1)\,Gm^2}{2a^2}.$$`,
      commonMistakes: [
        md`Taking the diagonal distance as $a$ (option B) instead of $\sqrt{2}\,a$.`,
        md`Adding the two side forces as scalars, $2Gm^2/a^2$, instead of as perpendicular vectors (option C).`,
        "Forgetting the mass at the opposite corner (option D).",
      ],
    },
    {
      key: "gravitation-ulg-p3",
      subtopic: "superposition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "cm",
      answer: 20,
      stem: md`Point masses of $2\ \text{kg}$ and $8\ \text{kg}$ are fixed $60\ \text{cm}$ apart. A small third mass is placed on the line joining them at the point where the net gravitational force on it is zero. Find the distance of this point from the $2\ \text{kg}$ mass, in centimetres.`,
      hints: [
        "The neutral point must lie between the two masses, nearer the smaller one.",
        md`Set $\dfrac{G(2)}{x^2} = \dfrac{G(8)}{(60 - x)^2}$ and take square roots.`,
      ],
      solution: md`Let the point be $x$ from the $2\ \text{kg}$ mass. The pulls on the third mass $m$ balance when

$$\frac{G(2)m}{x^2} = \frac{G(8)m}{(60 - x)^2} \;\Rightarrow\; \frac{60 - x}{x} = \sqrt{\frac{8}{2}} = 2.$$

So $60 - x = 2x$, giving $x = 20\ \text{cm}$.

Check with the formula: $x = \dfrac{\sqrt{2}}{\sqrt{2} + \sqrt{8}} \times 60 = \dfrac{\sqrt2}{3\sqrt2} \times 60 = 20\ \text{cm}$.`,
      commonMistakes: [
        md`Forgetting the square root and using the mass ratio directly ($\tfrac{60-x}{x} = 4$), which gives $12\ \text{cm}$.`,
        "Measuring from the 8 kg mass and reporting 40 cm.",
      ],
    },
    {
      key: "gravitation-ulg-p4",
      subtopic: "spherical-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`From a uniform solid sphere of mass $M$ and radius $R$, a spherical cavity of radius $R/2$ is cut out. The surface of the cavity touches the surface of the sphere, so the centre of the cavity is $R/2$ from the centre of the sphere. A point mass $m$ is placed at a distance $2R$ from the centre of the original sphere, on the line through the two centres, **on the same side as the cavity**. Here $M$ is the mass of the sphere before the cavity was cut. What is the gravitational force on $m$?`,
      options: [
        { id: "A", text: md`$\dfrac{7GMm}{36R^2}$` },
        { id: "B", text: md`$\dfrac{23GMm}{100R^2}$` },
        { id: "C", text: md`$\dfrac{GMm}{36R^2}$` },
        { id: "D", text: md`$\dfrac{7GMm}{32R^2}$` },
      ],
      correct: "A",
      hints: [
        "Treat the body as a full sphere of mass M minus a small sphere that would fill the cavity.",
        md`The filled-in cavity has mass $M/8$ and its centre is $2R - R/2 = 3R/2$ from $m$.`,
      ],
      solution: md`Superposition: (body with cavity) $=$ (full sphere) $-$ (sphere filling the cavity).

- Full sphere, mass $M$, centre at distance $2R$: $F_1 = \dfrac{GMm}{(2R)^2} = \dfrac{GMm}{4R^2}$.
- Filled cavity: radius $R/2$, so its mass is $M\left(\tfrac12\right)^3 = \dfrac{M}{8}$. Its centre is on the same side as $m$, at distance $2R - \tfrac{R}{2} = \tfrac{3R}{2}$:
$$F_2 = \frac{G(M/8)m}{(3R/2)^2} = \frac{GMm}{8} \cdot \frac{4}{9R^2} = \frac{GMm}{18R^2}.$$

Both forces point along the same line, towards the centres, so

$$F = F_1 - F_2 = \frac{GMm}{R^2}\left(\frac14 - \frac{1}{18}\right) = \frac{GMm}{R^2} \cdot \frac{9 - 2}{36} = \frac{7GMm}{36R^2}.$$`,
      commonMistakes: [
        md`Putting the cavity on the far side, at distance $5R/2$: that gives $\dfrac{23GMm}{100R^2}$.`,
        md`Taking the removed mass as $M/2$ because the radius is halved: that gives $\dfrac{GMm}{36R^2}$.`,
        md`Placing the removed mass at the centre of the sphere (distance $2R$): that gives $\dfrac{7GMm}{32R^2}$.`,
      ],
    },
    {
      key: "gravitation-ulg-p5",
      subtopic: "newtons-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A mango of mass $0.20\ \text{kg}$ falls from a tree. Take $g = 9.8\ \text{m/s}^2$ and the mass of the Earth as $6.0 \times 10^{24}\ \text{kg}$. While the mango is falling, what are the magnitude of the gravitational force the mango exerts on the Earth and the magnitude of the Earth's resulting acceleration?`,
      options: [
        { id: "A", text: md`$1.96\ \text{N}$ and $3.3 \times 10^{-25}\ \text{m/s}^2$` },
        { id: "B", text: md`$1.96\ \text{N}$ and $9.8\ \text{m/s}^2$` },
        { id: "C", text: md`$6.5 \times 10^{-26}\ \text{N}$ and $3.3 \times 10^{-25}\ \text{m/s}^2$` },
        { id: "D", text: md`$1.96\ \text{N}$ and zero, because the Earth is too massive to accelerate` },
      ],
      correct: "A",
      hints: [
        "Newton's third law: how does the force of the mango on the Earth compare with the force of the Earth on the mango?",
        md`The Earth's acceleration is that same force divided by the Earth's mass.`,
      ],
      solution: md`The Earth pulls the mango with $F = mg = 0.20 \times 9.8 = 1.96\ \text{N}$. By Newton's third law (built into the law of gravitation), the mango pulls the Earth with a force of the **same magnitude**, $1.96\ \text{N}$, directed towards the mango.

The Earth's acceleration is

$$a_E = \frac{F}{M_E} = \frac{1.96}{6.0 \times 10^{24}} \approx 3.3 \times 10^{-25}\ \text{m/s}^2.$$

It is not zero, only immeasurably small. The forces are equal; the accelerations differ because the masses differ.`,
      commonMistakes: [
        "Assuming the lighter body exerts a smaller force (option C): the forces of a gravitational pair are always equal in magnitude.",
        "Saying the Earth does not accelerate at all (option D): any non-zero net force produces a non-zero acceleration.",
      ],
    },
  ],
};
