import { md, type TopicContent } from "../../../types";

export const triangleInequality: TopicContent = {
  slug: "triangle-inequality",
  name: "Triangle inequality",
  difficulty: 4,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "triangle inequality",
  },
  prerequisites: ["modulus-and-argument"],
  subtopics: [
    { slug: "statement-and-proof", name: "Statement and proof" },
    { slug: "equality-cases", name: "When equality holds" },
    { slug: "extreme-values", name: "Greatest and least values of a modulus" },
  ],
  objectives: [
    "Prove |z₁ + z₂| ≤ |z₁| + |z₂| and ||z₁| − |z₂|| ≤ |z₁ − z₂|, both algebraically and from the geometry of a triangle.",
    "State exactly when equality holds in each inequality, in terms of the arguments of z₁ and z₂.",
    "Find the greatest and least values of |z| or |z − a| when z is restricted by a condition such as |z − z₀| = r or |z − k/z| = c.",
    "Verify that a bound from the triangle inequality is actually attained by exhibiting a suitable z.",
  ],
  misconceptions: [
    "Quoting the bound |z₁| + |z₂| as the maximum without checking that some allowed z makes z₁ and z₂ point the same way. A bound is only a maximum if it is attained.",
    "Writing |z₁ − z₂| ≤ |z₁| − |z₂|. The inequality goes the other way: ||z₁| − |z₂|| ≤ |z₁ − z₂|.",
    "Concluding from |z₁ + z₂| = |z₁| + |z₂| that z₁ = z₂. It only says z₁ and z₂ have the same argument, i.e. one is a positive multiple of the other.",
  ],
  keyFormulas: [
    { latex: md`\lvert z_1 + z_2\rvert \le \lvert z_1\rvert + \lvert z_2\rvert`, description: "Triangle inequality" },
    { latex: md`\big\lvert \lvert z_1\rvert - \lvert z_2\rvert \big\rvert \le \lvert z_1 \pm z_2\rvert \le \lvert z_1\rvert + \lvert z_2\rvert`, description: "Two-sided form" },
    { latex: md`\lvert z_1 + z_2 + \dots + z_n\rvert \le \lvert z_1\rvert + \lvert z_2\rvert + \dots + \lvert z_n\rvert`, description: "Extension to n terms" },
    { latex: md`\lvert z_1 + z_2\rvert = \lvert z_1\rvert + \lvert z_2\rvert \iff z_1\bar z_2 \ge 0`, description: "Equality: same argument (or one of them zero)" },
    { latex: md`\lvert z - z_0\rvert = r \implies \big\lvert \lvert z_0\rvert - r \big\rvert \le \lvert z\rvert \le \lvert z_0\rvert + r`, description: "Range of |z| on a circle" },
  ],
  lesson: {
    title: "The Triangle Inequality",
    overview: md`In any triangle, one side is shorter than the sum of the other two. For complex numbers this becomes $|z_1 + z_2| \le |z_1| + |z_2|$, one of the most useful inequalities in mathematics. In this lesson you will prove it in two ways, find its companion lower bound, pin down exactly when equality holds, and then use it to solve a classic JEE Advanced problem type: the greatest and least values of a modulus under a constraint.`,
    sections: [
      {
        kind: "concept",
        id: "statement-and-proof",
        title: "Statement and proof",
        markdown: md`**Theorem (triangle inequality).** For all complex numbers $z_1$, $z_2$,

$$|z_1 + z_2| \le |z_1| + |z_2|.$$

**Geometric reason.** Draw $O$, the point $z_1$, and the point $z_1 + z_2$. The three sides of this triangle have lengths $|z_1|$ (from $O$ to $z_1$), $|z_2|$ (from $z_1$ to $z_1 + z_2$, since that step is the vector $z_2$) and $|z_1 + z_2|$ (from $O$ to $z_1 + z_2$). In a triangle each side is at most the sum of the other two.

**Algebraic proof.** From the previous topic,

$$|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\operatorname{Re}(z_1\bar z_2).$$

Since the real part of a number never exceeds its modulus, $\operatorname{Re}(z_1\bar z_2) \le |z_1\bar z_2| = |z_1||z_2|$. Hence

$$|z_1 + z_2|^2 \le |z_1|^2 + |z_2|^2 + 2|z_1||z_2| = \left(|z_1| + |z_2|\right)^2,$$

and taking square roots (both sides are non-negative) gives the result.

**The lower bound.** Apply the theorem to $z_1 = (z_1 - z_2) + z_2$:

$$|z_1| \le |z_1 - z_2| + |z_2| \quad\Longrightarrow\quad |z_1| - |z_2| \le |z_1 - z_2|.$$

Swapping the roles of $z_1$ and $z_2$ gives $|z_2| - |z_1| \le |z_1 - z_2|$, so

$$\big||z_1| - |z_2|\big| \le |z_1 - z_2|.$$

Replacing $z_2$ by $-z_2$ in both results gives the complete two-sided form:

$$\big||z_1| - |z_2|\big| \le |z_1 \pm z_2| \le |z_1| + |z_2|.$$

**Many terms.** By induction, $|z_1 + z_2 + \dots + z_n| \le |z_1| + |z_2| + \dots + |z_n|$: a path made of several steps is never shorter than the straight line from start to finish.

**Distances.** Since $|z - a|$ is the distance from $z$ to $a$, the inequality also reads $|a - b| \le |a - z| + |z - b|$: going from $a$ to $b$ via $z$ is never shorter than going directly.`,
      },
      {
        kind: "concept",
        id: "equality-cases",
        title: "When equality holds",
        markdown: md`Look again at the algebraic proof. The only inequality used was $\operatorname{Re}(z_1\bar z_2) \le |z_1\bar z_2|$, and a number's real part equals its modulus exactly when the number is **real and non-negative**. So

$$|z_1 + z_2| = |z_1| + |z_2| \iff z_1\bar z_2 \ge 0.$$

If both numbers are non-zero, write $z_1 = r_1e^{i\theta_1}$ and $z_2 = r_2e^{i\theta_2}$. Then $z_1\bar z_2 = r_1r_2e^{i(\theta_1 - \theta_2)}$ is a positive real exactly when $\theta_1 = \theta_2$ (up to $2\pi$). So:

| Equality | Holds exactly when (for non-zero $z_1$, $z_2$) | Picture |
|---|---|---|
| $\lvert z_1 + z_2\rvert = \lvert z_1\rvert + \lvert z_2\rvert$ | $\arg z_1 = \arg z_2$, i.e. $z_1 = \lambda z_2$ with $\lambda > 0$ | $O$, $z_1$, $z_2$ on a ray from $O$ |
| $\lvert z_1 - z_2\rvert = \lvert z_1\rvert + \lvert z_2\rvert$ | $\arg z_1 - \arg z_2 = \pm\pi$, i.e. $z_1 = \lambda z_2$ with $\lambda < 0$ | $O$ between $z_1$ and $z_2$ |
| $\lvert z_1 - z_2\rvert = \big\lvert \lvert z_1\rvert - \lvert z_2\rvert \big\rvert$ | $\arg z_1 = \arg z_2$ | same ray from $O$ |
| $\lvert z_1 + z_2\rvert = \big\lvert \lvert z_1\rvert - \lvert z_2\rvert \big\rvert$ | $\arg z_1 - \arg z_2 = \pm\pi$ | opposite rays |

Geometrically, equality means the "triangle" has collapsed into a straight line.

**Distance form.** $|z - a| + |z - b| = |a - b|$ holds exactly when $z$ lies on the **segment** joining $a$ and $b$. This is why the locus $|z - a| + |z - b| = |a - b|$ is a segment, not an ellipse.

**Why equality matters.** An inequality like $|z| \le 7$ gives an upper bound. It is the **maximum** only if some allowed $z$ achieves $|z| = 7$, and the equality conditions tell you exactly which $z$ to try.`,
      },
      {
        kind: "concept",
        id: "extreme-values",
        title: "Greatest and least values of a modulus",
        markdown: md`**Pattern 1: $z$ on a circle.** Suppose $|z - z_0| = r$, a circle of radius $r$ about $z_0$. Writing $z = z_0 + (z - z_0)$,

$$|z| \le |z_0| + |z - z_0| = |z_0| + r, \qquad |z| \ge \big||z_0| - |z - z_0|\big| = \big||z_0| - r\big|.$$

Both bounds are attained on the line through $O$ and $z_0$: the farthest point is $z_0 + r\dfrac{z_0}{|z_0|}$ and the nearest is $z_0 - r\dfrac{z_0}{|z_0|}$ (when $|z_0| \ge r$). Geometrically: the distance from $O$ to points of the circle ranges from (distance to the centre) $-$ $r$ to (distance to the centre) $+$ $r$. If $O$ is inside the circle ($|z_0| < r$), the least value is $r - |z_0|$. The same idea gives the range of $|z - w|$ for any fixed point $w$: replace $|z_0|$ by $|z_0 - w|$.

**Pattern 2: a condition like $\left|z - \dfrac{k}{z}\right| = c$** (with $k, c > 0$). Let $r = |z|$. The two-sided inequality gives

$$\left|r - \frac{k}{r}\right| \le \left|z - \frac{k}{z}\right| = c.$$

This is a pair of quadratic inequalities in $r$: $r^2 - cr - k \le 0$ and $r^2 + cr - k \ge 0$. Solving them gives

$$\frac{-c + \sqrt{c^2 + 4k}}{2} \le r \le \frac{c + \sqrt{c^2 + 4k}}{2}.$$

Then **check attainment**: equality in $\big||z| - |k/z|\big| \le |z - k/z|$ needs $z$ and $-k/z$ to point in opposite directions, i.e. $z$ and $k/z$ in the **same** direction. Since $k/z$ has argument $-\arg z$, this means $\arg z = -\arg z$, so $z$ is real. For a condition with a plus sign, $\left|z + \dfrac{k}{z}\right| = c$, the extremes instead occur on the imaginary axis.`,
      },
      {
        kind: "example",
        id: "example-circle-extremes",
        title: "Worked example: z on a circle",
        problem: md`The complex number $z$ satisfies $|z - 3 - 4i| = 2$. Find the greatest and least values of $|z|$, and the points where they occur.`,
        solution: md`The condition says $z$ lies on the circle with centre $z_0 = 3 + 4i$ and radius $2$. Here $|z_0| = 5 > 2$, so the origin is outside the circle.

**Bounds.** Writing $z = z_0 + (z - z_0)$,

$$|z| \le |z_0| + |z - z_0| = 5 + 2 = 7, \qquad |z| \ge |z_0| - |z - z_0| = 5 - 2 = 3.$$

**Attainment.** Equality needs $z - z_0$ to point along $z_0$ (for the maximum) or against it (for the minimum). The unit vector along $z_0$ is $\dfrac{3 + 4i}{5}$, so

$$z_{\max} = (3 + 4i) + 2\cdot\frac{3 + 4i}{5} = \frac{7}{5}(3 + 4i) = \frac{21}{5} + \frac{28}{5}i,$$

$$z_{\min} = (3 + 4i) - 2\cdot\frac{3 + 4i}{5} = \frac{3}{5}(3 + 4i) = \frac{9}{5} + \frac{12}{5}i.$$

Check: $|z_{\max}| = \dfrac75 \times 5 = 7$ and $|z_{\max} - z_0| = \dfrac25 \times 5 = 2$ ✓; $|z_{\min}| = 3$ and $|z_{\min} - z_0| = 2$ ✓.

**Answer:** greatest $|z| = 7$ at $z = \dfrac{21}{5} + \dfrac{28}{5}i$; least $|z| = 3$ at $z = \dfrac{9}{5} + \dfrac{12}{5}i$.`,
      },
      {
        kind: "example",
        id: "example-reciprocal-condition",
        title: "Worked example: a condition involving 1/z",
        problem: md`The complex number $z$ satisfies $\left|z - \dfrac{3}{z}\right| = 2$. Find the greatest and least possible values of $|z|$.`,
        solution: md`Let $r = |z| > 0$. Then $\left|\dfrac{3}{z}\right| = \dfrac{3}{r}$, and the two-sided triangle inequality gives

$$\left|r - \frac{3}{r}\right| \le \left|z - \frac{3}{z}\right| = 2, \qquad\text{so}\qquad -2 \le r - \frac{3}{r} \le 2.$$

**Upper bound.** $r - \dfrac{3}{r} \le 2 \Rightarrow r^2 - 2r - 3 \le 0 \Rightarrow (r - 3)(r + 1) \le 0 \Rightarrow r \le 3$ (as $r > 0$).

**Lower bound.** $r - \dfrac{3}{r} \ge -2 \Rightarrow r^2 + 2r - 3 \ge 0 \Rightarrow (r + 3)(r - 1) \ge 0 \Rightarrow r \ge 1$.

**Attainment.** Equality needs $z$ and $\dfrac{3}{z}$ to have the same argument, which happens when $z$ is real.

- $z = 3$: $\left|3 - 1\right| = 2$ ✓, so $|z| = 3$ is attained.
- $z = 1$: $|1 - 3| = 2$ ✓, so $|z| = 1$ is attained.

**Answer:** the greatest value of $|z|$ is $3$ and the least is $1$.

Without the attainment check you could not be sure these are the actual extremes. In the variant $\left|z + \dfrac{2}{z}\right| = 1$, for example, the bound $|z| \le 2$ is attained at $z = 2i$, not at the real number $z = 2$, which gives $\left|2 + 1\right| = 3$.`,
      },
      {
        kind: "check",
        id: "check-possible-values",
        title: "Quick check",
        prompt: md`If $|z_1| = 4$ and $|z_2| = 3$, which of the following values can $|z_1 + z_2|$ **not** take?`,
        options: [
          { id: "A", text: md`$1$` },
          { id: "B", text: md`$5$` },
          { id: "C", text: md`$7$` },
          { id: "D", text: md`$8$` },
        ],
        correctOptionId: "D",
        explanation: md`By the two-sided inequality, $4 - 3 \le |z_1 + z_2| \le 4 + 3$, so $|z_1 + z_2| \in [1, 7]$, and $8$ is impossible. The value $1$ occurs when $z_2$ points opposite to $z_1$ (e.g. $4$ and $-3$), $7$ when they point the same way ($4$ and $3$), and $5$ when they are perpendicular ($4$ and $3i$).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\big||z_1| - |z_2|\big| \le |z_1 \pm z_2| \le |z_1| + |z_2|$; the proof uses $\operatorname{Re}(z_1\bar z_2) \le |z_1||z_2|$.
- Equality in $|z_1 + z_2| \le |z_1| + |z_2|$ holds iff $z_1\bar z_2 \ge 0$: same argument (or a zero).
- Equality in $\big||z_1| - |z_2|\big| \le |z_1 - z_2|$ also needs the same argument; with $z_1 + z_2$, opposite arguments.
- $|z - a| + |z - b| = |a - b|$ iff $z$ is on the segment from $a$ to $b$.
- On $|z - z_0| = r$: $\big||z_0| - r\big| \le |z| \le |z_0| + r$, attained on the line through $O$ and $z_0$.
- For $|z \pm k/z| = c$: solve $\big|r - k/r\big| \le c$ as quadratics in $r = |z|$, then check that the extremes are attained.
- A bound is a maximum or minimum only when some allowed $z$ attains it.`,
      },
    ],
  },
  notes: md`## Triangle inequality

### Statement
For all complex $z_1$, $z_2$:
$$\big||z_1| - |z_2|\big| \le |z_1 \pm z_2| \le |z_1| + |z_2|.$$
Extension: $|z_1 + \dots + z_n| \le |z_1| + \dots + |z_n|$.

### Proof idea
$|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2\operatorname{Re}(z_1\bar z_2)$ and $\operatorname{Re}(z_1\bar z_2) \le |z_1||z_2|$, so $|z_1 + z_2|^2 \le (|z_1| + |z_2|)^2$. The lower bound follows from $z_1 = (z_1 - z_2) + z_2$.

### Equality (non-zero $z_1$, $z_2$)
- $|z_1 + z_2| = |z_1| + |z_2| \iff \arg z_1 = \arg z_2$ ($z_1/z_2 > 0$).
- $|z_1 - z_2| = |z_1| + |z_2| \iff z_1/z_2 < 0$ (opposite directions).
- $|z_1 - z_2| = \big||z_1| - |z_2|\big| \iff z_1/z_2 > 0$.
- $|z - a| + |z - b| = |a - b| \iff z$ lies on the segment $ab$.

### Extreme values
**On a circle** $|z - z_0| = r$:
- $|z|_{\max} = |z_0| + r$, $\ |z|_{\min} = \big||z_0| - r\big|$, both on the line through $O$ and $z_0$.
- For a fixed point $w$: $|z - w|$ ranges over $\big[\,\big||z_0 - w| - r\big|,\ |z_0 - w| + r\,\big]$.

**Two discs** $|z - a| \le r_1$, $|w - b| \le r_2$: $|z - w|_{\max} = |a - b| + r_1 + r_2$.

**Condition $|z \pm k/z| = c$** ($k, c > 0$): with $r = |z|$,
$$\frac{\sqrt{c^2 + 4k} - c}{2} \le r \le \frac{\sqrt{c^2 + 4k} + c}{2}.$$
For $z - k/z$ the extremes occur at real $z$; for $z + k/z$, at purely imaginary $z$.

### Method
1. Split the expression so that the given modulus appears.
2. Apply the triangle inequality in the direction you need.
3. Find a $z$ that satisfies the constraint and makes the equality condition true.

### Common mistakes
- Stopping at a bound without checking that it is attained.
- Writing $|z_1 - z_2| \le |z_1| - |z_2|$.
- Reading equality as $z_1 = z_2$ rather than "same direction".
- Forgetting the absolute value in $\big||z_0| - r\big|$ when $O$ is inside the circle.`,
  practice: [
    {
      key: "complex-numbers-triangle-p1",
      subtopic: "extreme-values",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $|z| = 2$, the greatest value of $|z + 3 - 4i|$ is:`,
      options: [
        { id: "A", text: md`$7$` },
        { id: "B", text: md`$3$` },
        { id: "C", text: md`$5$` },
        { id: "D", text: md`$\sqrt{29}$` },
      ],
      correct: "A",
      hints: [
        md`Apply the triangle inequality to $z + (3 - 4i)$.`,
        md`$|3 - 4i| = 5$. Is the bound $2 + 5$ attained by some $z$ with $|z| = 2$?`,
      ],
      solution: md`By the triangle inequality,

$$|z + (3 - 4i)| \le |z| + |3 - 4i| = 2 + 5 = 7.$$

Equality needs $z$ to point the same way as $3 - 4i$: take $z = 2\cdot\dfrac{3 - 4i}{5} = \dfrac{6}{5} - \dfrac{8}{5}i$. Then $|z| = 2$ and $z + 3 - 4i = \dfrac{7}{5}(3 - 4i)$, of modulus $7$. ✓

The greatest value is $7$.`,
      commonMistakes: [
        md`Giving the least value $5 - 2 = 3$ (option B).`,
        md`Adding squares, $\sqrt{2^2 + 5^2} = \sqrt{29}$ (option D): that is the value when $z$ is perpendicular to $3 - 4i$, not the maximum.`,
      ],
    },
    {
      key: "complex-numbers-triangle-p2",
      subtopic: "extreme-values",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The complex number $z$ satisfies $|z - 3| = 2$. The least value of $|z - 4i|$ is:`,
      options: [
        { id: "A", text: md`$3$` },
        { id: "B", text: md`$7$` },
        { id: "C", text: md`$5$` },
        { id: "D", text: md`$2$` },
      ],
      correct: "A",
      hints: [
        md`$|z - 4i|$ is the distance from $z$ to the point $4i$, and $z$ lies on a circle with centre $3$ and radius $2$.`,
        md`The distance from $4i$ to the centre $3$ is $|3 - 4i| = 5$.`,
      ],
      solution: md`Write $z - 4i = (z - 3) + (3 - 4i)$. By the lower form of the triangle inequality,

$$|z - 4i| \ge |3 - 4i| - |z - 3| = 5 - 2 = 3.$$

Geometrically, $z$ is on the circle with centre $3$ and radius $2$, and $4i$ is at distance $5$ from the centre, outside the circle. The nearest point of the circle lies on the segment from $3$ to $4i$:

$$z = 3 + 2\cdot\frac{4i - 3}{5} = \frac{9}{5} + \frac{8}{5}i, \qquad |z - 4i| = \left|\frac{9}{5} - \frac{12}{5}i\right| = 3. \ ✓$$

The least value is $3$.`,
      commonMistakes: [
        md`Giving the greatest value $5 + 2 = 7$ (option B).`,
        md`Giving the distance to the centre, $5$, and ignoring the radius (option C).`,
      ],
    },
    {
      key: "complex-numbers-triangle-p3",
      subtopic: "equality-cases",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`For non-zero complex numbers $z_1$ and $z_2$, the equality $|z_1 - z_2| = |z_1| + |z_2|$ holds if and only if:`,
      options: [
        { id: "A", text: md`$\dfrac{z_1}{z_2}$ is a positive real number` },
        { id: "B", text: md`$\dfrac{z_1}{z_2}$ is a negative real number` },
        { id: "C", text: md`$\dfrac{z_1}{z_2}$ is purely imaginary` },
        { id: "D", text: md`$|z_1| = |z_2|$` },
      ],
      correct: "B",
      hints: [
        md`Write $z_1 - z_2 = z_1 + (-z_2)$ and use the equality condition for $|w_1 + w_2| = |w_1| + |w_2|$.`,
        md`Equality needs $z_1$ and $-z_2$ to have the same direction.`,
      ],
      solution: md`Apply the equality condition to $w_1 = z_1$ and $w_2 = -z_2$: $|w_1 + w_2| = |w_1| + |w_2|$ exactly when $w_1$ is a positive multiple of $w_2$, that is, $z_1 = \lambda(-z_2)$ with $\lambda > 0$. Equivalently $\dfrac{z_1}{z_2} = -\lambda$ is a negative real number.

Geometrically, the origin lies between the points $z_1$ and $z_2$ on a straight line, so the distance between them is the sum of their distances from $O$.

- A gives $|z_1 + z_2| = |z_1| + |z_2|$ instead.
- C is the perpendicular case, where $|z_1 - z_2|^2 = |z_1|^2 + |z_2|^2$.
- D is neither necessary nor sufficient (try $z_1 = 1$, $z_2 = i$).`,
      commonMistakes: [
        md`Using the equality condition for a sum (option A) without replacing $z_2$ by $-z_2$.`,
      ],
    },
    {
      key: "complex-numbers-triangle-p4",
      subtopic: "extreme-values",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`The complex number $z$ satisfies $\left|z + \dfrac{2}{z}\right| = 1$. Find the greatest possible value of $|z|$.`,
      answer: 2,
      hints: [
        md`Let $r = |z|$. The lower form of the triangle inequality gives $\left|r - \dfrac{2}{r}\right| \le 1$.`,
        md`Solve $r - \dfrac{2}{r} \le 1$, then find a $z$ with that modulus that satisfies the condition. Equality needs $z$ and $\dfrac{2}{z}$ to point in opposite directions.`,
      ],
      solution: md`Let $r = |z| > 0$, so $\left|\dfrac{2}{z}\right| = \dfrac{2}{r}$. By $\big||w_1| - |w_2|\big| \le |w_1 + w_2|$,

$$\left|r - \frac{2}{r}\right| \le \left|z + \frac{2}{z}\right| = 1 \quad\Longrightarrow\quad r - \frac{2}{r} \le 1 \quad\Longrightarrow\quad r^2 - r - 2 \le 0 \quad\Longrightarrow\quad (r - 2)(r + 1) \le 0,$$

so $r \le 2$.

**Is $r = 2$ attained?** Equality needs $z$ and $\dfrac{2}{z}$ to point in **opposite** directions. If $z = 2e^{i\theta}$, then $\dfrac{2}{z} = e^{-i\theta}$, and these are opposite when $e^{2i\theta} = -1$, i.e. $\theta = \pm\dfrac{\pi}{2}$. Take $z = 2i$:

$$z + \frac{2}{z} = 2i + \frac{2}{2i} = 2i - i = i, \qquad |i| = 1. \ ✓$$

So the greatest value of $|z|$ is $2$.

(The other inequality, $\dfrac{2}{r} - r \le 1$, gives $r \ge 1$, attained at $z = i$: $i + \dfrac{2}{i} = i - 2i = -i$.)`,
      commonMistakes: [
        md`Testing the real number $z = 2$, which gives $\left|2 + 1\right| = 3 \ne 1$, and wrongly concluding that $r = 2$ is not attained.`,
        md`Using $|z| + \left|\dfrac{2}{z}\right| \le 1$, an inequality in the wrong direction.`,
      ],
    },
    {
      key: "complex-numbers-triangle-p5",
      subtopic: "extreme-values",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "multiple_correct",
      stem: md`The complex number $z$ satisfies $|z + 6 - 8i| = 4$. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: md`The greatest value of $|z|$ is $14$.` },
        { id: "B", text: md`The least value of $|z|$ occurs at $z = -\dfrac{18}{5} + \dfrac{24}{5}i$.` },
        { id: "C", text: md`For every such $z$, $|z - 6 - 8i| \ge 10$.` },
        { id: "D", text: md`There is such a $z$ with $|z| = 5$.` },
      ],
      correct: ["A", "B"],
      hints: [
        md`Rewrite the condition as $|z - (-6 + 8i)| = 4$: a circle with centre $-6 + 8i$ and radius $4$. How far is the centre from $O$?`,
        md`For C, the distance from the centre $-6 + 8i$ to the point $6 + 8i$ is $12$; the circle comes as close as $12 - 4$ to that point.`,
      ],
      solution: md`The condition is $|z - z_0| = 4$ with $z_0 = -6 + 8i$, $|z_0| = 10$.

- **A — correct.** $|z| \le |z_0| + 4 = 14$, attained at $z = z_0 \cdot \dfrac{14}{10} = -\dfrac{42}{5} + \dfrac{56}{5}i$.
- **B — correct.** $|z| \ge 10 - 4 = 6$, attained at the point of the circle on the segment from $O$ to $z_0$: $z = z_0\cdot\dfrac{6}{10} = -\dfrac{18}{5} + \dfrac{24}{5}i$. Check: its modulus is $6$ and $|z - z_0| = \left|\tfrac{2}{5}(6 - 8i)\right| = 4$. ✓
- **C — incorrect.** The distance from $z_0$ to $6 + 8i$ is $|{-12}| = 12$, so $|z - 6 - 8i|$ ranges from $12 - 4 = 8$ to $16$. For example, $z = -2 + 8i$ is on the circle ($|-2 + 8i + 6 - 8i| = 4$) and $|z - 6 - 8i| = 8 < 10$.
- **D — incorrect.** Every such $z$ has $6 \le |z| \le 14$, so $|z| = 5$ is impossible.`,
      commonMistakes: [
        md`Reading the centre as $6 - 8i$ instead of $-6 + 8i$; the condition $|z + 6 - 8i| = 4$ means $|z - (-6 + 8i)| = 4$.`,
        "Marking C after checking only the far side of the circle.",
      ],
    },
  ],
};
