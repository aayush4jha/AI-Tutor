import { md, type TopicContent } from "../../../types";

export const natureOfRoots: TopicContent = {
  slug: "nature-of-roots",
  name: "Nature of roots",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "nature of roots",
    jee_advanced: "(implied by) Quadratic equations with real coefficients",
  },
  prerequisites: ["solving-quadratic-equations"],
  subtopics: [
    { slug: "discriminant", name: "The discriminant and conjugate roots" },
    { slug: "sign-of-quadratic", name: "Graph and sign of a quadratic expression" },
    { slug: "location-of-roots", name: "Location of roots relative to given numbers" },
  ],
  objectives: [
    "Classify the roots of a quadratic with real coefficients using the discriminant, including when they are rational.",
    "Explain why non-real roots of real quadratics, and irrational roots of rational quadratics, occur in conjugate pairs.",
    "Determine when a quadratic expression is positive (or negative) for every real x, including the degenerate case a = 0.",
    "Find parameter ranges for which the roots lie on a given side of a number or inside an interval, using D, f(k) and the vertex.",
  ],
  misconceptions: [
    "Using the discriminant to judge rational or real roots when the coefficients are irrational or complex: the classification needs rational (respectively real) coefficients.",
    "Writing only D < 0 as the condition for ax² + bx + c > 0 for all real x, and forgetting a > 0 (or the case a = 0 when a is a parameter).",
    "Using only f(k) > 0 for 'both roots greater than k': that also holds when both roots are less than k, so the vertex condition is needed.",
    "Assuming a + b√q is a root forces a − b√q to be a root even when the coefficients are merely real, not rational.",
  ],
  keyFormulas: [
    { latex: md`D = b^2 - 4ac`, description: "Discriminant: D > 0, D = 0, D < 0 give distinct real, equal real, conjugate complex roots (real coefficients)" },
    { latex: md`ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a^2}\right]`, description: "Completed-square form; vertex at (−b/2a, −D/4a)" },
    { latex: md`ax^2 + bx + c > 0\ \ \forall x \in \mathbb{R} \iff a > 0,\ D < 0`, description: "Expression always positive (a ≠ 0)" },
    { latex: md`a\,f(k) < 0`, description: "k lies strictly between the two real roots" },
    { latex: md`D \ge 0,\ \ a\,f(k) > 0,\ \ -\frac{b}{2a} > k`, description: "Both roots greater than k" },
  ],
  lesson: {
    title: "Nature of Roots and the Sign of a Quadratic",
    overview: md`For a quadratic with real coefficients, one number, the discriminant, tells you whether the roots are real or complex, equal or distinct, and (for rational coefficients) rational or irrational. Combined with the graph of $y = ax^2 + bx + c$, it also tells you where the expression is positive or negative and where its roots lie. This lesson builds both tools and then turns them into the conditions JEE uses again and again: "positive for all $x$", "$k$ lies between the roots", and "both roots exceed $k$".`,
    sections: [
      {
        kind: "concept",
        id: "discriminant",
        title: "What the discriminant tells you",
        markdown: md`Let $a$, $b$, $c$ be **real** with $a \ne 0$, and $D = b^2 - 4ac$. From the formula $x = \dfrac{-b \pm \sqrt{D}}{2a}$:

| $D$ | Nature of roots |
|---|---|
| $D > 0$ | real and distinct |
| $D = 0$ | real and equal, $x = -\dfrac{b}{2a}$ |
| $D < 0$ | non-real, a complex conjugate pair $p \pm iq$, $q \ne 0$ |

If moreover $a$, $b$, $c$ are **rational**:

| $D$ | Nature of roots |
|---|---|
| $D > 0$ and a perfect square of a rational | rational and distinct |
| $D > 0$ but not a perfect square | irrational, a conjugate pair $p \pm \sqrt{q}$ |

**Why conjugate pairs?** If the coefficients are real and $z$ is a root, take complex conjugates of $az^2 + bz + c = 0$: since $\bar a = a$ and so on, $a\bar z^2 + b\bar z + c = 0$, so $\bar z$ is also a root. The same argument with $\sqrt{q} \mapsto -\sqrt{q}$ works when the coefficients are rational and $q$ is not a perfect square.

**The coefficient conditions matter.** For $x^2 - 2\sqrt{2}\,x + 1 = 0$, $D = 8 - 4 = 4$ is a perfect square, yet the roots $\sqrt{2} \pm 1$ are irrational: the coefficients are not rational. And $x^2 - (3 + \sqrt2)x + 3\sqrt2 = 0$ has the roots $3$ and $\sqrt2$, with no partner $-\sqrt2$.

**Quick facts for real coefficients.**
- If $a$ and $c$ have opposite signs, then $ac < 0$, so $D = b^2 - 4ac > 0$: the roots are real, and of opposite signs since $\alpha\beta = c/a < 0$.
- If $a + b + c = 0$, then $x = 1$ is a root (the other is $c/a$).`,
      },
      {
        kind: "concept",
        id: "graph-and-sign",
        title: "The graph of y = ax² + bx + c and the sign rule",
        markdown: md`Completing the square,

$$ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a^2}\right].$$

So the graph is a parabola with axis $x = -\dfrac{b}{2a}$ and vertex $\left(-\dfrac{b}{2a},\ -\dfrac{D}{4a}\right)$, opening upward if $a > 0$ and downward if $a < 0$. The real roots are where it meets the $x$-axis.

The three parabolas plotted below all have $a = 1$ and the same axis $x = 1$; only $c$ changes:

- $x^2 - 2x - 3$: $D = 16 > 0$, cuts the axis at $-1$ and $3$;
- $x^2 - 2x + 1$: $D = 0$, touches the axis at $x = 1$;
- $x^2 - 2x + 3$: $D = -8 < 0$, lies entirely above the axis.

**Sign rule.** Reading off the bracket above (for $a \ne 0$):

- If $D < 0$, the bracket is always positive, so $ax^2 + bx + c$ has the **same sign as $a$** for every real $x$.
- If $D = 0$, it has the sign of $a$ except at $x = -\dfrac{b}{2a}$, where it is $0$.
- If $D > 0$ with roots $\alpha < \beta$, it has the sign of $a$ outside $[\alpha, \beta]$ and the opposite sign strictly between the roots.

Hence

$$ax^2 + bx + c > 0 \ \text{for all real } x \iff a > 0 \ \text{and}\ D < 0,$$
$$ax^2 + bx + c < 0 \ \text{for all real } x \iff a < 0 \ \text{and}\ D < 0.$$

**Parameter in the leading coefficient.** If $a$ depends on a parameter, check the value that makes $a = 0$ separately: the expression is then linear or constant, and a non-zero constant may well satisfy the condition.`,
        plot: {
          title: "y = x² − 2x + c for c = −3, 1, 3",
          xLabel: "x",
          yLabel: "y",
          xDomain: [-2, 4],
          yDomain: [-5, 10],
          series: [
            { label: "x² − 2x − 3 (D > 0)", expr: "x^2 - 2*x - 3" },
            { label: "x² − 2x + 1 (D = 0)", expr: "x^2 - 2*x + 1" },
            { label: "x² − 2x + 3 (D < 0)", expr: "x^2 - 2*x + 3", dashed: true },
          ],
          annotations: [
            { x: -1, y: 0, text: "root −1" },
            { x: 3, y: 0, text: "root 3" },
            { x: 1, y: 0, text: "double root" },
            { x: 1, y: 2, text: "vertex (1, 2)" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-always-positive",
        title: "Worked example: positive for every x",
        problem: md`Find all real $k$ for which $kx^2 + 4x + k > 0$ for every real $x$.`,
        solution: md`**Case $k = 0$.** The expression is $4x$, which is negative for $x < 0$. So $k = 0$ fails.

**Case $k \ne 0$.** By the sign rule we need $k > 0$ and $D < 0$:

$$D = 16 - 4k^2 < 0 \quad\Longrightarrow\quad k^2 > 4 \quad\Longrightarrow\quad k > 2 \ \text{or}\ k < -2.$$

Combined with $k > 0$: $k > 2$.

**Answer:** $k \in (2, \infty)$.

Check: $k = 2$ gives $2x^2 + 4x + 2 = 2(x + 1)^2$, which is $0$ at $x = -1$, so $k = 2$ is correctly excluded by the strict inequality. $k = 3$ gives $D = 16 - 36 < 0$ with $a > 0$ ✓.`,
      },
      {
        kind: "concept",
        id: "location-of-roots",
        title: "Location of roots",
        markdown: md`Let $f(x) = ax^2 + bx + c$ with real coefficients, and let $k$ be a real number. Looking at the parabola (draw it for $a > 0$, then note that multiplying by $a$ handles $a < 0$ too):

**1. $k$ lies strictly between the roots.** This happens exactly when $f(k)$ has the sign opposite to $a$:

$$a\,f(k) < 0.$$

No discriminant condition is needed: $a\,f(k) < 0$ already forces two distinct real roots.

**2. Both roots greater than $k$.** Three conditions are needed together:

$$D \ge 0, \qquad a\,f(k) > 0, \qquad -\frac{b}{2a} > k.$$

Why all three? $D \ge 0$ makes the roots real. $a\,f(k) > 0$ says $k$ is **not** between them, so both roots are on the same side of $k$. The vertex condition says which side: the axis, midway between the roots, lies to the right of $k$.

**3. Both roots less than $k$.** $D \ge 0$, $a\,f(k) > 0$, $-\dfrac{b}{2a} < k$.

**4. Both roots strictly inside $(k_1, k_2)$.**

$$D \ge 0, \qquad a\,f(k_1) > 0, \qquad a\,f(k_2) > 0, \qquad k_1 < -\frac{b}{2a} < k_2.$$

**5. Exactly one root in $(k_1, k_2)$.** $f(k_1)\,f(k_2) < 0$ (check the endpoints separately if a root may sit exactly on one).

**Special case $k = 0$.** "Both roots positive" becomes $D \ge 0$, $\alpha + \beta > 0$, $\alpha\beta > 0$, which is the same set of conditions written with Vieta's relations.`,
      },
      {
        kind: "example",
        id: "example-both-roots-less",
        title: "Worked example: both roots less than 3",
        problem: md`Find all real $a$ for which both roots of $x^2 - 2ax + a^2 + a - 3 = 0$ are real and less than $3$.`,
        solution: md`Let $f(x) = x^2 - 2ax + a^2 + a - 3$. The leading coefficient is $1 > 0$.

**(i) Real roots.**

$$\frac{D}{4} = a^2 - (a^2 + a - 3) = 3 - a \ge 0 \quad\Longrightarrow\quad a \le 3.$$

**(ii) 3 is not between the roots.**

$$f(3) = 9 - 6a + a^2 + a - 3 = a^2 - 5a + 6 = (a - 2)(a - 3) > 0 \quad\Longrightarrow\quad a < 2 \ \text{or}\ a > 3.$$

**(iii) The axis is to the left of 3.** $-\dfrac{b}{2a}$ here is $a$, so $a < 3$.

**Combine:** $a \le 3$, ($a < 2$ or $a > 3$), and $a < 3$ give $a < 2$.

**Answer:** $a \in (-\infty, 2)$.

Check: $a = 2$ gives $x^2 - 4x + 3 = (x - 1)(x - 3)$, with root $3$ (not less than $3$), correctly excluded. $a = 0$ gives roots $\pm\sqrt{3}$, both less than $3$ ✓. $a = 2.5$ gives roots $2.5 \pm \sqrt{0.5} \approx 1.79$ and $3.21$; the larger exceeds $3$, consistent with $a = 2.5$ being excluded.`,
      },
      {
        kind: "check",
        id: "check-sign-rule",
        title: "Quick check",
        prompt: md`For real $a$, $b$, $c$ with $a > 0$ and $b^2 - 4ac < 0$, the expression $ax^2 + bx + c$ is:`,
        options: [
          { id: "A", text: md`positive for every real $x$` },
          { id: "B", text: md`negative for every real $x$` },
          { id: "C", text: md`zero for exactly one real $x$` },
          { id: "D", text: md`positive for some real $x$ and negative for others` },
        ],
        correctOptionId: "A",
        explanation: md`With $D < 0$ the parabola never meets the $x$-axis, so the expression never changes sign. It has the sign of $a$, which is positive. Option C describes $D = 0$, and option D describes $D > 0$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Real coefficients: $D > 0$ real distinct, $D = 0$ real equal, $D < 0$ conjugate complex roots.
- Rational coefficients: $D$ a perfect square gives rational roots; otherwise irrational roots come in pairs $p \pm \sqrt{q}$.
- Vertex $\left(-\dfrac{b}{2a}, -\dfrac{D}{4a}\right)$; when $D < 0$ the expression has the sign of $a$ for every real $x$.
- Always positive: $a > 0$ and $D < 0$. If $a$ involves a parameter, test $a = 0$ separately.
- $k$ between the roots: $a\,f(k) < 0$.
- Both roots greater than $k$: $D \ge 0$, $a\,f(k) > 0$, $-\dfrac{b}{2a} > k$. Both less than $k$: the same with $-\dfrac{b}{2a} < k$.
- Both roots in $(k_1, k_2)$: $D \ge 0$, $a\,f(k_1) > 0$, $a\,f(k_2) > 0$, $k_1 < -\dfrac{b}{2a} < k_2$.`,
      },
    ],
  },
  notes: md`## Nature of roots

### Discriminant (real coefficients)
$D = b^2 - 4ac$.
- $D > 0$: real, distinct.
- $D = 0$: real, equal, $x = -b/(2a)$.
- $D < 0$: non-real conjugate pair.

With **rational** coefficients: $D$ a perfect square gives rational roots; $D > 0$ not a perfect square gives irrational roots $p \pm \sqrt{q}$.

### Conjugate pairs
- Real coefficients and root $p + iq$ imply root $p - iq$.
- Rational coefficients and root $p + \sqrt{q}$ imply root $p - \sqrt{q}$.
Neither holds without the condition on the coefficients.

### Graph
$f(x) = a\left[\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{D}{4a^2}\right]$; vertex $\left(-\dfrac{b}{2a}, -\dfrac{D}{4a}\right)$. The minimum value (for $a > 0$) is $-\dfrac{D}{4a}$.

### Sign of the expression (a ≠ 0)
| Case | Sign of $f(x)$ |
|---|---|
| $D < 0$ | sign of $a$ for all real $x$ |
| $D = 0$ | sign of $a$, zero at the vertex |
| $D > 0$, roots $\alpha < \beta$ | sign of $a$ outside $[\alpha, \beta]$, opposite sign inside |

Always positive: $a > 0,\ D < 0$. Always negative: $a < 0,\ D < 0$.

### Location of roots
| Requirement | Conditions |
|---|---|
| $k$ strictly between the roots | $a\,f(k) < 0$ |
| both roots $> k$ | $D \ge 0$, $a\,f(k) > 0$, $-b/(2a) > k$ |
| both roots $< k$ | $D \ge 0$, $a\,f(k) > 0$, $-b/(2a) < k$ |
| both roots in $(k_1, k_2)$ | $D \ge 0$, $a\,f(k_1) > 0$, $a\,f(k_2) > 0$, $k_1 < -b/(2a) < k_2$ |
| exactly one root in $(k_1, k_2)$ | $f(k_1)\,f(k_2) < 0$ |
| both roots positive | $D \ge 0$, $-b/a > 0$, $c/a > 0$ |
| roots of opposite signs | $c/a < 0$ |

### Common mistakes
- Forgetting $a > 0$ in "always positive", or the case $a = 0$.
- Using $f(k) > 0$ alone for "both roots greater than $k$".
- Using $D > 0$ where equal roots are allowed ($D \ge 0$).
- Applying the perfect-square test when the coefficients are irrational.`,
  practice: [
    {
      key: "quadratic-equations-nature-p1",
      subtopic: "discriminant",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The roots of $3x^2 - 2\sqrt{6}\,x + 2 = 0$ are:`,
      options: [
        { id: "A", text: "real, distinct and irrational" },
        { id: "B", text: "real and equal" },
        { id: "C", text: "non-real complex conjugates" },
        { id: "D", text: "real, distinct and rational" },
      ],
      correct: "B",
      hints: [
        md`Compute $D = b^2 - 4ac$ with $b = -2\sqrt{6}$.`,
        md`$b^2 = 4 \times 6 = 24$ and $4ac = 24$.`,
      ],
      solution: md`$$D = (-2\sqrt{6})^2 - 4(3)(2) = 24 - 24 = 0.$$

So the roots are real and equal: $x = \dfrac{2\sqrt{6}}{6} = \sqrt{\dfrac{2}{3}}$ (a repeated root). Indeed $3x^2 - 2\sqrt6\,x + 2 = (\sqrt3\,x - \sqrt2)^2$.`,
      commonMistakes: [
        md`Squaring $-2\sqrt6$ as $12$ or $4\sqrt6$ instead of $24$.`,
        "Seeing the surd coefficient and concluding the roots must be irrational and distinct without computing D.",
      ],
    },
    {
      key: "quadratic-equations-nature-p2",
      subtopic: "discriminant",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The set of all real $k$ for which $x^2 + kx + k + 3 = 0$ has real roots is:`,
      options: [
        { id: "A", text: md`$(-\infty, -2] \cup [6, \infty)$` },
        { id: "B", text: md`$[-2, 6]$` },
        { id: "C", text: md`$(-\infty, -6] \cup [2, \infty)$` },
        { id: "D", text: md`$(-2, 6)$` },
      ],
      correct: "A",
      hints: [
        md`Real roots means $D \ge 0$ (equal roots are real).`,
        md`$D = k^2 - 4(k + 3) = k^2 - 4k - 12$. Factorise.`,
      ],
      solution: md`$$D = k^2 - 4(k + 3) = k^2 - 4k - 12 = (k - 6)(k + 2) \ge 0.$$

A product of two factors is $\ge 0$ outside (and at) its roots, so $k \le -2$ or $k \ge 6$:

$$k \in (-\infty, -2] \cup [6, \infty).$$`,
      commonMistakes: [
        md`Taking the region between the roots, $[-2, 6]$, which is where $D \le 0$.`,
        md`Factorising $k^2 - 4k - 12$ as $(k + 6)(k - 2)$.`,
        "Using D > 0 and losing the endpoints, where the roots are equal (still real).",
      ],
    },
    {
      key: "quadratic-equations-nature-p3",
      subtopic: "sign-of-quadratic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`Find the number of integer values of $k$ for which $x^2 - (k - 3)x + k > 0$ for every real $x$.`,
      answer: 7,
      hints: [
        "The leading coefficient is 1 > 0. What condition on D makes the expression positive for every x?",
        md`Solve $(k - 3)^2 - 4k < 0$.`,
      ],
      solution: md`The leading coefficient is $1 > 0$, so we need $D < 0$:

$$(k - 3)^2 - 4k < 0 \quad\Longrightarrow\quad k^2 - 10k + 9 < 0 \quad\Longrightarrow\quad (k - 1)(k - 9) < 0 \quad\Longrightarrow\quad 1 < k < 9.$$

The integers in $(1, 9)$ are $2, 3, \dots, 8$: there are $7$ of them.

At $k = 1$ or $k = 9$, $D = 0$ and the expression vanishes at one point, so the strict inequality fails there.`,
      commonMistakes: [
        "Including k = 1 and k = 9 (answering 9): with D = 0 the expression is zero at the vertex.",
        md`Expanding $(k - 3)^2$ as $k^2 - 9$.`,
      ],
    },
    {
      key: "quadratic-equations-nature-p4",
      subtopic: "location-of-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "single_correct",
      stem: md`The set of all real $a$ for which both roots of $x^2 - 6ax + 9a^2 - 2a + 2 = 0$ are real and **greater than** $3$ is:`,
      options: [
        { id: "A", text: md`$\left(\dfrac{11}{9}, \infty\right)$` },
        { id: "B", text: md`$[1, \infty)$` },
        { id: "C", text: md`$\left(1, \dfrac{11}{9}\right)$` },
        { id: "D", text: md`$(-\infty, 1) \cup \left(\dfrac{11}{9}, \infty\right)$` },
      ],
      correct: "A",
      hints: [
        md`You need three conditions: $D \ge 0$, $f(3) > 0$, and the vertex $x = 3a$ to the right of $3$.`,
        md`$\dfrac{D}{4} = 2a - 2$ and $f(3) = 9a^2 - 20a + 11 = (9a - 11)(a - 1)$.`,
      ],
      solution: md`Let $f(x) = x^2 - 6ax + 9a^2 - 2a + 2$ (leading coefficient $1 > 0$).

**(i) Real roots:** $\dfrac{D}{4} = 9a^2 - (9a^2 - 2a + 2) = 2a - 2 \ge 0$, so $a \ge 1$.

**(ii) 3 not between the roots:** $f(3) = 9 - 18a + 9a^2 - 2a + 2 = 9a^2 - 20a + 11 = (9a - 11)(a - 1) > 0$, so $a < 1$ or $a > \dfrac{11}{9}$.

**(iii) Vertex to the right of 3:** $3a > 3$, so $a > 1$.

Intersecting: $a > \dfrac{11}{9}$.

Check: $a = \dfrac{11}{9}$ makes $f(3) = 0$, so $3$ itself is a root (not greater than $3$). For $a = 1.2$ the roots are $3.6 \pm \sqrt{0.4} \approx 2.97$ and $4.23$, so one is below $3$, consistent with exclusion. For $a = 1.3$ the roots are $3.9 \pm \sqrt{0.6} \approx 3.13$ and $4.67$ ✓.`,
      commonMistakes: [
        md`Using only $D \ge 0$, giving $[1, \infty)$.`,
        md`Using only $f(3) > 0$, giving $(-\infty, 1) \cup \left(\tfrac{11}{9}, \infty\right)$: for $a < 1$ the roots are not even real.`,
        md`Reversing the sign region of $(9a - 11)(a - 1) > 0$, giving $\left(1, \tfrac{11}{9}\right)$.`,
      ],
    },
    {
      key: "quadratic-equations-nature-p5",
      subtopic: "discriminant",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`If $2 + \sqrt{3}$ is a root of $x^2 + px + q = 0$, where $p$ and $q$ are **rational**, then $(p, q)$ is:`,
      options: [
        { id: "A", text: md`$(-4, 1)$` },
        { id: "B", text: md`$(4, 1)$` },
        { id: "C", text: md`$(-4, -1)$` },
        { id: "D", text: md`$(4, -1)$` },
      ],
      correct: "A",
      hints: [
        "With rational coefficients, irrational roots come in conjugate pairs. What is the other root?",
        md`The roots are $2 \pm \sqrt{3}$. Use $\alpha + \beta = -p$ and $\alpha\beta = q$.`,
      ],
      solution: md`Since $p$ and $q$ are rational, the other root is the conjugate $2 - \sqrt{3}$.

- Sum: $(2 + \sqrt3) + (2 - \sqrt3) = 4 = -p$, so $p = -4$.
- Product: $(2 + \sqrt3)(2 - \sqrt3) = 4 - 3 = 1 = q$.

So $(p, q) = (-4, 1)$ and the equation is $x^2 - 4x + 1 = 0$.

The word **rational** is essential: if $p$ and $q$ were only real, then for example $(x - 2 - \sqrt3)(x - 1)$ would give other answers.`,
      commonMistakes: [
        md`Setting $p$ equal to the sum of roots instead of $-p$, giving $(4, 1)$.`,
        md`Computing $(2 + \sqrt3)(2 - \sqrt3)$ as $4 + 3$ or $-1$.`,
      ],
    },
  ],
};
