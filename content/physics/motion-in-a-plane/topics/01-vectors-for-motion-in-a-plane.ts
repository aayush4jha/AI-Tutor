import { md, type TopicContent } from "../../../types";

export const vectorsForMotionInAPlane: TopicContent = {
  slug: "vectors-for-motion-in-a-plane",
  name: "Vectors for motion in a plane",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Motion in a plane (vector algebra itself is Mathematics Unit 12)",
    jee_advanced: "(implied by) Kinematics in ... two dimensions (Cartesian coordinates only)",
  },
  prerequisites: [],
  subtopics: [
    { slug: "scalars-and-vectors", name: "Scalars, vectors and their representation" },
    { slug: "vector-addition", name: "Adding and subtracting vectors" },
    { slug: "components-and-unit-vectors", name: "Components and unit vectors" },
  ],
  objectives: [
    "Distinguish scalar and vector quantities, and represent a vector by its magnitude and direction or by a unit vector.",
    "Add and subtract vectors with the triangle and parallelogram laws, and calculate the magnitude and direction of the resultant.",
    "Resolve a vector into perpendicular components and add vectors by adding their components.",
    "Calculate the angle between two vectors and the component of one vector along another using the scalar product.",
  ],
  misconceptions: [
    md`Adding magnitudes directly: $\lvert \vec A + \vec B \rvert = A + B$ only when the two vectors point the same way; otherwise it is smaller.`,
    md`Using the wrong angle in $R^2 = A^2 + B^2 + 2AB\cos\theta$: $\theta$ is the angle between the vectors drawn tail to tail, not the angle inside the triangle formed head to tail.`,
    md`Believing that subtracting a vector always gives something smaller: $\lvert \vec A - \vec B \rvert$ can be larger than both $A$ and $B$ (for example when they point in opposite directions).`,
    md`Reading the direction of a vector from $\tan^{-1}(A_y/A_x)$ without checking the quadrant: $(-3, -4)$ and $(3, 4)$ give the same ratio but point in opposite directions.`,
  ],
  keyFormulas: [
    { latex: String.raw`R = \sqrt{A^2 + B^2 + 2AB\cos\theta}`, description: "Magnitude of the resultant of two vectors at angle θ (tail to tail)" },
    { latex: String.raw`\tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}`, description: "Angle α between the resultant and the vector A" },
    { latex: String.raw`\lvert \vec A - \vec B \rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}`, description: "Magnitude of the difference of two vectors" },
    { latex: String.raw`\vec A = A\cos\theta\,\hat i + A\sin\theta\,\hat j`, description: "Resolution into components, θ measured anticlockwise from +x" },
    { latex: String.raw`A = \sqrt{A_x^2 + A_y^2}`, description: "Magnitude from components" },
    { latex: String.raw`\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y`, description: "Scalar (dot) product: angle between vectors and components along a direction" },
  ],
  lesson: {
    title: "Vectors for Motion in a Plane",
    overview: md`In a straight line, a plus or minus sign was enough to describe direction. In a plane it is not: a velocity can point anywhere through a full $360^\circ$. This lesson builds the vector tools that the rest of the chapter runs on: adding and subtracting vectors (graphically and with the law of cosines), resolving a vector into perpendicular components, writing vectors with unit vectors, and using the scalar product to find angles and components. Everything you do later, from projectiles to river crossings, is these few operations applied with care.`,
    sections: [
      {
        kind: "concept",
        id: "scalars-and-vectors",
        title: "Scalars and vectors",
        markdown: md`A **scalar** is fully specified by a number and a unit: mass, time, temperature, path length, speed. Scalars combine by ordinary arithmetic.

A **vector** needs a magnitude *and* a direction, **and** it must combine by the triangle law (below). Displacement, velocity, acceleration and force are vectors. Electric current has a direction along a wire, but currents meeting at a junction simply add as numbers, so current is a scalar.

We write a vector as $\vec A$ and its magnitude as $\lvert \vec A \rvert$ or simply $A$ (always $\ge 0$). Graphically it is an arrow whose length represents $A$.

Some basic rules:

- **Equal vectors** have the same magnitude and the same direction. Sliding an arrow parallel to itself does not change the vector.
- **Negative of a vector:** $-\vec A$ has the same magnitude as $\vec A$ and the opposite direction.
- **Multiplying by a scalar:** $k\vec A$ has magnitude $\lvert k \rvert A$; it points along $\vec A$ if $k > 0$ and opposite to it if $k < 0$. If $k$ carries a unit (for example $\vec v\,t$), the product is a new physical quantity (a displacement).
- **Zero vector:** $\vec A + (-\vec A) = \vec 0$, with zero magnitude. The displacement for a round trip is the zero vector.
- **Unit vector:** $\hat A = \vec A / A$ has magnitude 1 and the direction of $\vec A$. It carries direction only, with no unit.`,
      },
      {
        kind: "concept",
        id: "adding-vectors",
        title: "Adding vectors: triangle and parallelogram laws",
        markdown: md`**Triangle law.** To add $\vec B$ to $\vec A$, place the tail of $\vec B$ at the head of $\vec A$. The resultant $\vec R = \vec A + \vec B$ runs from the tail of $\vec A$ to the head of $\vec B$. Walking 3 m east and then 4 m north takes you 5 m from the start, not 7 m.

**Parallelogram law.** Equivalently, draw $\vec A$ and $\vec B$ from a common tail and complete the parallelogram; the diagonal from the common tail is $\vec R$. Vector addition is commutative ($\vec A + \vec B = \vec B + \vec A$) and associative.

**Magnitude of the resultant.** Let $\theta$ be the angle between $\vec A$ and $\vec B$ **when drawn tail to tail**. Put $\vec B$ at the head of $\vec A$ and split it into a part along $\vec A$, of length $B\cos\theta$, and a part perpendicular to $\vec A$, of length $B\sin\theta$. Pythagoras gives

$$R^2 = (A + B\cos\theta)^2 + (B\sin\theta)^2 = A^2 + B^2 + 2AB\cos\theta.$$

The angle $\alpha$ that $\vec R$ makes with $\vec A$ follows from the same right triangle:

$$\tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}.$$

**Special cases worth knowing.**

| Angle between them | Resultant |
|---|---|
| $\theta = 0^\circ$ (parallel) | $R = A + B$ (largest) |
| $\theta = 90^\circ$ | $R = \sqrt{A^2 + B^2}$ |
| $\theta = 180^\circ$ (antiparallel) | $R = \lvert A - B \rvert$ (smallest) |
| $A = B$, any $\theta$ | $R = 2A\cos(\theta/2)$, along the bisector |

So the resultant always lies in the range $\lvert A - B \rvert \le R \le A + B$. For equal magnitudes, $R = A$ exactly when $\theta = 120^\circ$.

**Subtraction.** $\vec A - \vec B$ means $\vec A + (-\vec B)$. Reversing $\vec B$ turns $\theta$ into $180^\circ - \theta$, so

$$\lvert \vec A - \vec B \rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}.$$

For equal magnitudes this is $2A\sin(\theta/2)$, a result you will use for the change in velocity in circular motion. Drawn tail to tail, $\vec A - \vec B$ is the arrow from the head of $\vec B$ to the head of $\vec A$.`,
      },
      {
        kind: "example",
        id: "example-two-displacements",
        title: "Worked example: two successive walks",
        problem: md`A student walks $6\ \text{km}$ due east and then $4\ \text{km}$ in a direction $60^\circ$ north of east. Find the magnitude and direction of the net displacement.`,
        solution: md`Drawn tail to tail, the two displacements make $\theta = 60^\circ$ with each other.

**Magnitude:**

$$R = \sqrt{6^2 + 4^2 + 2(6)(4)\cos 60^\circ} = \sqrt{36 + 16 + 24} = \sqrt{76} \approx 8.72\ \text{km}.$$

**Direction** (angle $\alpha$ north of east, measured from the first displacement):

$$\tan\alpha = \frac{4\sin 60^\circ}{6 + 4\cos 60^\circ} = \frac{3.464}{8} = 0.433 \quad\Rightarrow\quad \alpha \approx 23.4^\circ.$$

The net displacement is about $8.72\ \text{km}$ at $23.4^\circ$ north of east. The path length is $10\ \text{km}$; the displacement is shorter because the two legs are not parallel.

**Common slip:** using the angle inside the head-to-tail triangle ($120^\circ$ here) gives $\sqrt{28} \approx 5.29\ \text{km}$, which is the magnitude of the *difference* of the two vectors.`,
      },
      {
        kind: "concept",
        id: "components-and-unit-vectors",
        title: "Components and unit vectors",
        markdown: md`The law of cosines handles two vectors. For three or more, or for anything that changes with time, **components** are far easier.

Choose perpendicular axes with unit vectors $\hat i$ (along $+x$) and $\hat j$ (along $+y$). A vector of magnitude $A$ at angle $\theta$ measured anticlockwise from $+x$ is

$$\vec A = A_x\,\hat i + A_y\,\hat j, \qquad A_x = A\cos\theta, \quad A_y = A\sin\theta.$$

If you measure $\theta$ anticlockwise from $+x$ every time, the signs of the components come out automatically: a vector at $150^\circ$ has $A_x = A\cos 150^\circ < 0$.

Going back:

$$A = \sqrt{A_x^2 + A_y^2}, \qquad \tan\theta = \frac{A_y}{A_x}.$$

The ratio alone cannot tell $(3, 4)$ from $(-3, -4)$, so **always check the quadrant** from the signs of the components.

**Adding by components.** Vectors add component by component:

$$\vec A + \vec B = (A_x + B_x)\,\hat i + (A_y + B_y)\,\hat j.$$

This is the triangle law in disguise, and it extends to any number of vectors and to subtraction, $\vec A - \vec B = (A_x - B_x)\,\hat i + (A_y - B_y)\,\hat j$.

**A component is never larger than the vector.** Since $\lvert\cos\theta\rvert \le 1$, each perpendicular component satisfies $\lvert A_x \rvert \le A$. Components along axes that are *not* perpendicular do not follow these formulas; in this chapter the axes are always perpendicular.

**Unit vector along a given vector:** $\hat A = \dfrac{A_x\,\hat i + A_y\,\hat j}{\sqrt{A_x^2 + A_y^2}}$. For $\vec A = 3\hat i + 4\hat j$, $\hat A = 0.6\,\hat i + 0.8\,\hat j$.`,
      },
      {
        kind: "concept",
        id: "scalar-product",
        title: "The scalar product: angles and components along a direction",
        markdown: md`Later in this chapter you will need the part of one vector that lies along another, for example the part of the acceleration along the velocity, which changes the speed. The tool is the **scalar (dot) product**:

$$\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y.$$

Three uses:

1. **Angle between two vectors:** $\cos\theta = \dfrac{\vec A \cdot \vec B}{AB}$.
2. **Perpendicular test:** $\vec A \perp \vec B$ exactly when $\vec A \cdot \vec B = 0$ (for non-zero vectors).
3. **Component of $\vec A$ along $\vec B$:** $A\cos\theta = \vec A \cdot \hat B = \dfrac{\vec A \cdot \vec B}{B}$. It is negative when the angle exceeds $90^\circ$.

For example, with $\vec A = 2\hat i + 3\hat j$ and $\vec B = 4\hat i - \hat j$: $\vec A \cdot \vec B = 8 - 3 = 5$, so the component of $\vec A$ along $\vec B$ is $5/\sqrt{17} \approx 1.21$.

Also note $\vec A \cdot \vec A = A^2$. Expanding $(\vec A + \vec B)\cdot(\vec A + \vec B)$ gives $A^2 + B^2 + 2\vec A \cdot \vec B$, which is the law of cosines again.`,
      },
      {
        kind: "example",
        id: "example-three-displacements",
        title: "Worked example: three displacements by components",
        problem: md`A delivery rider makes three straight trips in succession: $4\ \text{km}$ due east, then $6\sqrt{2}\ \text{km}$ towards the north-east, then $2\ \text{km}$ due west. Taking $\hat i$ east and $\hat j$ north, find (a) the net displacement as a vector, (b) its magnitude and direction, (c) the unit vector along it, and (d) the total path length.`,
        solution: md`**(a) Components of each trip.** North-east is $45^\circ$ from east, so the second trip has components $6\sqrt{2}\cos 45^\circ = 6$ and $6\sqrt{2}\sin 45^\circ = 6$.

| Trip | $x$ (km) | $y$ (km) |
|---|---|---|
| $4\ \text{km}$ east | $4$ | $0$ |
| $6\sqrt{2}\ \text{km}$ north-east | $6$ | $6$ |
| $2\ \text{km}$ west | $-2$ | $0$ |
| **Sum** | $8$ | $6$ |

$$\vec R = (8\,\hat i + 6\,\hat j)\ \text{km}.$$

**(b)** $R = \sqrt{8^2 + 6^2} = 10\ \text{km}$, at $\tan^{-1}(6/8) \approx 36.9^\circ$ north of east (both components positive, so the first quadrant).

**(c)** $\hat R = \dfrac{8\,\hat i + 6\,\hat j}{10} = 0.8\,\hat i + 0.6\,\hat j$, which has magnitude $\sqrt{0.64 + 0.36} = 1$, as a unit vector must.

**(d)** Path length $= 4 + 6\sqrt{2} + 2 \approx 14.49\ \text{km}$, larger than the $10\ \text{km}$ displacement.`,
      },
      {
        kind: "check",
        id: "check-resultant-range",
        title: "Quick check",
        prompt: md`Two vectors have magnitudes $5$ units and $3$ units, and the angle between them can be anything. Which of these **cannot** be the magnitude of their sum?`,
        options: [
          { id: "A", text: md`$2$ units` },
          { id: "B", text: md`$5$ units` },
          { id: "C", text: md`$8$ units` },
          { id: "D", text: md`$9$ units` },
        ],
        correctOptionId: "D",
        explanation: md`The resultant lies between $\lvert A - B \rvert = 2$ (antiparallel) and $A + B = 8$ (parallel). Every value in $[2, 8]$ is possible for some angle; $5$ needs $\cos\theta = -0.3$. A magnitude of $9$ would need the vectors to be "more than parallel", which is impossible.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A vector has magnitude and direction and adds by the triangle (or parallelogram) law.
- $R = \sqrt{A^2 + B^2 + 2AB\cos\theta}$ with $\theta$ the angle **tail to tail**; $\lvert A - B \rvert \le R \le A + B$.
- $\lvert \vec A - \vec B \rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}$; for equal magnitudes, sum $= 2A\cos(\theta/2)$ and difference $= 2A\sin(\theta/2)$.
- Components: $A_x = A\cos\theta$, $A_y = A\sin\theta$ ($\theta$ from $+x$, anticlockwise). Add vectors by adding components. Check the quadrant when finding a direction.
- $\hat A = \vec A / A$ is a direction with magnitude 1.
- $\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y$ gives angles, perpendicularity and components along a direction.`,
      },
    ],
  },
  notes: md`## Vectors for motion in a plane

### Scalars and vectors
A scalar is a number with a unit. A vector has magnitude and direction **and** adds by the triangle law. Displacement, velocity, acceleration and force are vectors; distance, speed, time and current are scalars. $k\vec A$ has magnitude $\lvert k \rvert A$ and is reversed if $k < 0$.

### Adding two vectors
With $\theta$ the angle between $\vec A$ and $\vec B$ drawn **tail to tail**:
$$R = \sqrt{A^2 + B^2 + 2AB\cos\theta}, \qquad \tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}$$
where $\alpha$ is the angle of $\vec R$ from $\vec A$.

- Range: $\lvert A - B \rvert \le R \le A + B$.
- Perpendicular: $R = \sqrt{A^2 + B^2}$.
- Equal magnitudes: $R = 2A\cos(\theta/2)$; $R = A$ when $\theta = 120^\circ$.

### Subtracting
$$\lvert \vec A - \vec B \rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}$$
Equal magnitudes: $\lvert \vec A - \vec B \rvert = 2A\sin(\theta/2)$. If $\lvert \vec A + \vec B \rvert = \lvert \vec A - \vec B \rvert$, the vectors are perpendicular.

### Components and unit vectors
$$\vec A = A\cos\theta\,\hat i + A\sin\theta\,\hat j, \qquad A = \sqrt{A_x^2 + A_y^2}$$
Measure $\theta$ anticlockwise from $+x$ and the signs take care of themselves. Add or subtract vectors component by component. Unit vector: $\hat A = \vec A / A$.

### Scalar product
$$\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y$$
- Angle: $\cos\theta = \vec A \cdot \vec B / (AB)$.
- Perpendicular if and only if $\vec A \cdot \vec B = 0$.
- Component of $\vec A$ along $\vec B$: $\vec A \cdot \vec B / B$.
- $\lvert \vec A + \vec B \rvert^2 = A^2 + B^2 + 2\vec A \cdot \vec B$.

### Common mistakes
- Adding magnitudes of non-parallel vectors.
- Using the interior angle of the head-to-tail triangle in the cosine law (it gives the difference, not the sum).
- Reading a direction from $\tan^{-1}(A_y/A_x)$ without checking the quadrant.
- Forgetting the minus sign of a component pointing along $-x$ or $-y$.`,
  practice: [
    {
      key: "motion-in-a-plane-vectors-p1",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two vectors of equal magnitude $F$ are added, and their resultant also has magnitude $F$. What is the angle between the two vectors?`,
      options: [
        { id: "A", text: md`$60^\circ$` },
        { id: "B", text: md`$90^\circ$` },
        { id: "C", text: md`$120^\circ$` },
        { id: "D", text: md`$180^\circ$` },
      ],
      correct: "C",
      hints: [
        md`Use $R^2 = A^2 + B^2 + 2AB\cos\theta$ with $A = B = R = F$.`,
        md`You should get $\cos\theta = -\tfrac12$.`,
      ],
      solution: md`With $A = B = R = F$:

$$F^2 = F^2 + F^2 + 2F^2\cos\theta \quad\Rightarrow\quad \cos\theta = -\frac12 \quad\Rightarrow\quad \theta = 120^\circ.$$

Equivalently, for equal vectors $R = 2F\cos(\theta/2) = F$ gives $\cos(\theta/2) = \tfrac12$, so $\theta/2 = 60^\circ$ and $\theta = 120^\circ$.`,
      commonMistakes: [
        md`Choosing $60^\circ$: that is $\theta/2$ from $R = 2F\cos(\theta/2)$; the half-angle was not doubled.`,
        md`Choosing $180^\circ$: antiparallel equal vectors give a zero resultant, not $F$.`,
      ],
    },
    {
      key: "motion-in-a-plane-vectors-p2",
      subtopic: "components-and-unit-vectors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two displacement vectors are $\vec A = (2\hat i + 3\hat j)\ \text{m}$ and $\vec B = (-\hat i + 4\hat j)\ \text{m}$. What is the magnitude of $\vec A - \vec B$?`,
      options: [
        { id: "A", text: md`$\sqrt{50}\ \text{m}$` },
        { id: "B", text: md`$\sqrt{10}\ \text{m}$` },
        { id: "C", text: md`$\sqrt{2}\ \text{m}$` },
        { id: "D", text: md`$\sqrt{30}\ \text{m}$` },
      ],
      correct: "B",
      hints: [
        "Subtract component by component, keeping track of signs.",
        md`$A_x - B_x = 2 - (-1)$.`,
      ],
      solution: md`$$\vec A - \vec B = (2 - (-1))\,\hat i + (3 - 4)\,\hat j = 3\hat i - \hat j.$$

$$\lvert \vec A - \vec B \rvert = \sqrt{3^2 + (-1)^2} = \sqrt{10} \approx 3.16\ \text{m}.$$`,
      commonMistakes: [
        md`Choosing $\sqrt{2}$: writing $2 - (-1) = 1$ (a sign error) gives $\hat i - \hat j$.`,
        md`Choosing $\sqrt{50}$: that is $\lvert \vec A + \vec B \rvert = \lvert \hat i + 7\hat j \rvert$.`,
        md`Choosing $\sqrt{30}$: that assumes the vectors are perpendicular, $\sqrt{A^2 + B^2} = \sqrt{13 + 17}$. Here $\vec A \cdot \vec B = -2 + 12 = 10 \ne 0$.`,
      ],
    },
    {
      key: "motion-in-a-plane-vectors-p3",
      subtopic: "components-and-unit-vectors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 4.05,
      tolerance: 0.02,
      unit: "km",
      stem: md`A delivery rider rides $5\ \text{km}$ due east, then $8\ \text{km}$ in a direction $60^\circ$ north of west, and finally $3\ \text{km}$ due south. Find the magnitude of the rider's net displacement in kilometres, correct to two decimal places.`,
      hints: [
        md`Take $\hat i$ east and $\hat j$ north, and resolve each trip into components.`,
        md`"$60^\circ$ north of west" has components $(-8\cos 60^\circ,\ +8\sin 60^\circ) = (-4,\ 6.93)$.`,
      ],
      solution: md`Resolve each trip ($\hat i$ east, $\hat j$ north):

| Trip | $x$ (km) | $y$ (km) |
|---|---|---|
| $5\ \text{km}$ east | $5$ | $0$ |
| $8\ \text{km}$, $60^\circ$ N of W | $-8\cos 60^\circ = -4$ | $8\sin 60^\circ = 6.928$ |
| $3\ \text{km}$ south | $0$ | $-3$ |
| **Sum** | $1$ | $3.928$ |

$$R = \sqrt{1^2 + 3.928^2} = \sqrt{16.43} \approx 4.05\ \text{km}.$$

The direction is $\tan^{-1}(3.928/1) \approx 75.7^\circ$ north of east.`,
      commonMistakes: [
        md`Giving the west-pointing $x$-component a positive sign, which gives $x = 9\ \text{km}$.`,
        md`Swapping sine and cosine for "$60^\circ$ north of west": the $60^\circ$ is measured from the west direction, so the westward part is $8\cos 60^\circ$.`,
      ],
    },
    {
      key: "motion-in-a-plane-vectors-p4",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The resultant of two vectors $\vec P$ and $\vec Q$ is perpendicular to $\vec P$, and its magnitude equals the magnitude of $\vec P$. What is the angle between $\vec P$ and $\vec Q$?`,
      options: [
        { id: "A", text: md`$45^\circ$` },
        { id: "B", text: md`$90^\circ$` },
        { id: "C", text: md`$120^\circ$` },
        { id: "D", text: md`$135^\circ$` },
      ],
      correct: "D",
      hints: [
        md`Resolve $\vec Q$ along $\vec P$ and perpendicular to it. The resultant has no component along $\vec P$.`,
        md`So $P + Q\cos\theta = 0$, and the resultant's magnitude is $Q\sin\theta$.`,
      ],
      solution: md`Let $\theta$ be the angle between $\vec P$ and $\vec Q$. Along $\vec P$ and perpendicular to it, the resultant has components

$$R_\parallel = P + Q\cos\theta, \qquad R_\perp = Q\sin\theta.$$

The resultant is perpendicular to $\vec P$, so $R_\parallel = 0$: $\ Q\cos\theta = -P$.

Its magnitude is $R = Q\sin\theta = P$.

Dividing, $\tan\theta = \dfrac{Q\sin\theta}{Q\cos\theta} = \dfrac{P}{-P} = -1$. With $\sin\theta > 0$ and $\cos\theta < 0$, $\theta$ is in the second quadrant: $\theta = 135^\circ$. (Then $Q = \sqrt{2}\,P$.)`,
      commonMistakes: [
        md`Choosing $45^\circ$: dropping the minus sign in $Q\cos\theta = -P$. With $\theta < 90^\circ$ the resultant always has a positive component along $\vec P$.`,
        md`Choosing $90^\circ$: if $\vec Q \perp \vec P$, the resultant still contains all of $\vec P$ and cannot be perpendicular to it.`,
      ],
    },
    {
      key: "motion-in-a-plane-vectors-p5",
      subtopic: "vector-addition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 31,
      stem: md`Two vectors satisfy $\lvert \vec A \rvert = 3$, $\lvert \vec B \rvert = 5$ and $\lvert \vec A + \vec B \rvert = 7$. Find the value of $\lvert 2\vec A - \vec B \rvert^2$.`,
      hints: [
        md`First find $\cos\theta$ from $\lvert \vec A + \vec B \rvert^2 = A^2 + B^2 + 2AB\cos\theta$.`,
        md`Then expand $(2\vec A - \vec B)\cdot(2\vec A - \vec B) = 4A^2 + B^2 - 4\,\vec A \cdot \vec B$.`,
      ],
      solution: md`From the given resultant:

$$49 = 9 + 25 + 2(3)(5)\cos\theta \quad\Rightarrow\quad \cos\theta = \frac{15}{30} = \frac12, \quad \theta = 60^\circ.$$

So $\vec A \cdot \vec B = AB\cos\theta = 15 \times \tfrac12 = 7.5$.

$$\lvert 2\vec A - \vec B \rvert^2 = 4A^2 + B^2 - 4\,\vec A \cdot \vec B = 36 + 25 - 30 = 31.$$`,
      alternativeSolution: md`$2\vec A$ has magnitude $6$, and $-\vec B$ (magnitude $5$) makes $180^\circ - 60^\circ = 120^\circ$ with it. By the cosine law, $\lvert 2\vec A - \vec B \rvert^2 = 36 + 25 + 2(6)(5)\cos 120^\circ = 61 - 30 = 31$.`,
      commonMistakes: [
        md`Using $2\vec A \cdot \vec B$ instead of $4\,\vec A \cdot \vec B$ in the expansion (the cross term is $2 \times (2\vec A)\cdot\vec B$), which gives $46$.`,
        md`Forgetting to square the factor 2 on $\vec A$: $\lvert 2\vec A \rvert^2 = 4A^2 = 36$, not $18$.`,
      ],
    },
  ],
};
