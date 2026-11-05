import { md, type TopicContent } from "../../../types";

export const formingQuadraticEquations: TopicContent = {
  slug: "forming-quadratic-equations",
  name: "Forming quadratic equations from given roots",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "the formation of quadratic equations with given roots",
    jee_advanced: "formation of quadratic equations with given roots",
  },
  prerequisites: ["relations-between-roots-and-coefficients"],
  subtopics: [
    { slug: "from-given-roots", name: "Equation from given roots" },
    { slug: "conjugate-roots", name: "Real or rational equations from one given root" },
    { slug: "transformed-roots", name: "Equations whose roots are functions of given roots" },
  ],
  objectives: [
    "Form the quadratic equation with given roots as x² − (sum)x + (product) = 0 and clear fractions to integer coefficients.",
    "Construct the real (or rational) quadratic with a given complex (or surd) root by using the conjugate root.",
    "Form equations whose roots are α + h, kα, 1/α, α² or (α − 1)/(α + 1), either by substitution or through sum and product.",
    "Simplify expressions in a root by reducing powers with the equation the root satisfies.",
  ],
  misconceptions: [
    "Writing x² + (sum)x + (product) = 0: the coefficient of x is minus the sum of the roots.",
    "Substituting x + h instead of x − h to shift the roots by +h: the new root y = α + h means α = y − h, so the substitution is x → x − h.",
    "Forming an equation with one complex root and stopping there, when the question wants real coefficients and so the conjugate must also be a root.",
    "Computing the product of transformed roots such as (α + 1/α)(β + 1/β) as αβ + 1/(αβ) and dropping the cross terms.",
  ],
  keyFormulas: [
    { latex: md`x^2 - (\alpha + \beta)x + \alpha\beta = 0`, description: "Monic quadratic with roots α and β" },
    { latex: md`x^2 - 2px + (p^2 + q^2) = 0`, description: "Real quadratic with roots p ± iq" },
    { latex: md`f(x - h) = 0`, description: "Roots α + h, β + h" },
    { latex: md`f\!\left(\frac{x}{k}\right) = 0`, description: "Roots kα, kβ (k ≠ 0)" },
    { latex: md`x^2 f\!\left(\frac{1}{x}\right) = cx^2 + bx + a = 0`, description: "Roots 1/α, 1/β (c ≠ 0)" },
  ],
  lesson: {
    title: "Forming Quadratic Equations",
    overview: md`Going from roots back to the equation is the reverse of solving, and it is one of the most common JEE tasks. Sometimes the roots are given outright; more often they are disguised, as "the squares of the roots of" another equation or "$\alpha + \tfrac{1}{\beta}$ and $\beta + \tfrac{1}{\alpha}$". This lesson gives two reliable methods (sum-and-product, and substitution), shows when each is faster, and explains how a single complex or surd root determines a real or rational equation.`,
    sections: [
      {
        kind: "concept",
        id: "sum-and-product-form",
        title: "From roots to equation",
        markdown: md`If $\alpha$ and $\beta$ are the roots, then $(x - \alpha)(x - \beta) = 0$, which expands to

$$x^2 - (\alpha + \beta)x + \alpha\beta = 0,$$

that is, $x^2 - S x + P = 0$ with $S$ the sum and $P$ the product. Any non-zero multiple $k\bigl(x^2 - Sx + P\bigr) = 0$ has the same roots, so we usually multiply through to get integer coefficients.

**Example.** Roots $\tfrac{2}{3}$ and $-\tfrac{1}{2}$: $S = \tfrac16$, $P = -\tfrac13$, so $x^2 - \tfrac16 x - \tfrac13 = 0$, or $6x^2 - x - 2 = 0$.

**From one complex root (real coefficients).** If the equation must have real coefficients and $p + iq$ ($q \ne 0$) is a root, then $p - iq$ is the other. Then $S = 2p$ and $P = p^2 + q^2$:

$$x^2 - 2px + (p^2 + q^2) = 0.$$

For example the real quadratic with root $3 + 2i$ is $x^2 - 6x + 13 = 0$.

**From one surd root (rational coefficients).** If $p + \sqrt{q}$ is a root and the coefficients must be rational, the other root is $p - \sqrt{q}$, so $x^2 - 2px + (p^2 - q) = 0$. For $1 + \sqrt5$: $x^2 - 2x - 4 = 0$.

Without the condition (real or rational coefficients), the second root is not determined.`,
      },
      {
        kind: "concept",
        id: "transformations",
        title: "Transformed roots: the substitution method",
        markdown: md`Let $f(x) = ax^2 + bx + c$ have roots $\alpha$, $\beta$. We want an equation whose roots are $g(\alpha)$, $g(\beta)$ for some function $g$.

**Idea.** Put $y = g(x)$ and solve for $x$ in terms of $y$, say $x = h(y)$. Since $f(\alpha) = 0$, the number $y = g(\alpha)$ satisfies $f\bigl(h(y)\bigr) = 0$. So the required equation is $f\bigl(h(y)\bigr) = 0$, cleared of fractions (then rename $y$ as $x$).

| New roots | Substitute $x \to$ | Resulting equation |
|---|---|---|
| $\alpha + h$ | $x - h$ | $a(x - h)^2 + b(x - h) + c = 0$ |
| $k\alpha$ | $x/k$ | $ax^2 + bkx + ck^2 = 0$ |
| $-\alpha$ | $-x$ | $ax^2 - bx + c = 0$ |
| $1/\alpha$ | $1/x$ | $cx^2 + bx + a = 0$ (coefficients reversed) |
| $\alpha^2$ | $\sqrt{x}$ | from $a x + c = -b\sqrt{x}$, square: $(ax + c)^2 = b^2 x$ |

**When to use sum and product instead.** If the new roots are not of the form $g(\alpha)$, $g(\beta)$ with the same $g$ (for instance $\alpha/\beta$ and $\beta/\alpha$, or $\alpha + \tfrac1\beta$ and $\beta + \tfrac1\alpha$), compute the new sum and product from $\alpha + \beta$ and $\alpha\beta$ and write $x^2 - Sx + P = 0$.

**Reducing powers.** Each root satisfies its own equation, which lets you rewrite high powers. If $\alpha^2 = 3\alpha - 1$, then $\alpha^3 = 3\alpha^2 - \alpha = 3(3\alpha - 1) - \alpha = 8\alpha - 3$. A messy root expression like $\alpha^2 - 2\alpha$ often collapses to something linear in $\alpha$ (here $\alpha - 1$), after which a shift does the rest.`,
      },
      {
        kind: "example",
        id: "example-ratio-roots",
        title: "Worked example: roots α/β and β/α",
        problem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 3x + 1 = 0$, form the quadratic equation whose roots are $\dfrac{\alpha}{\beta}$ and $\dfrac{\beta}{\alpha}$.`,
        solution: md`From the equation, $\alpha + \beta = 3$ and $\alpha\beta = 1$.

**New sum.**

$$\frac{\alpha}{\beta} + \frac{\beta}{\alpha} = \frac{\alpha^2 + \beta^2}{\alpha\beta} = \frac{(\alpha + \beta)^2 - 2\alpha\beta}{\alpha\beta} = \frac{9 - 2}{1} = 7.$$

**New product.** $\dfrac{\alpha}{\beta} \cdot \dfrac{\beta}{\alpha} = 1$.

**Answer:** $x^2 - 7x + 1 = 0$.

Check: the roots of $x^2 - 3x + 1 = 0$ are $\tfrac{3 \pm \sqrt5}{2}$, and $\dfrac{3 + \sqrt5}{3 - \sqrt5} = \dfrac{(3 + \sqrt5)^2}{4} = \dfrac{7 + 3\sqrt5}{2}$, which is indeed a root of $x^2 - 7x + 1 = 0$ (roots $\tfrac{7 \pm \sqrt{45}}{2} = \tfrac{7 \pm 3\sqrt5}{2}$). ✓`,
      },
      {
        kind: "example",
        id: "example-substitution",
        title: "Worked example: roots 2α − 1 and 2β − 1",
        problem: md`If $\alpha$ and $\beta$ are the roots of $2x^2 + 3x - 5 = 0$, find the equation whose roots are $2\alpha - 1$ and $2\beta - 1$.`,
        solution: md`**Substitution.** Let $y = 2x - 1$, so $x = \dfrac{y + 1}{2}$. Substitute into $2x^2 + 3x - 5 = 0$:

$$2\left(\frac{y + 1}{2}\right)^2 + 3\left(\frac{y + 1}{2}\right) - 5 = 0.$$

Multiply by $2$:

$$(y + 1)^2 + 3(y + 1) - 10 = 0 \quad\Longrightarrow\quad y^2 + 5y - 6 = 0.$$

**Answer:** $x^2 + 5x - 6 = 0$.

**Check with sum and product.** $\alpha + \beta = -\tfrac32$ and $\alpha\beta = -\tfrac52$. New sum $= 2(\alpha + \beta) - 2 = -5$; new product $= 4\alpha\beta - 2(\alpha + \beta) + 1 = -10 + 3 + 1 = -6$. So $x^2 + 5x - 6 = 0$ ✓.

**Direct check.** The roots of $2x^2 + 3x - 5 = 0$ are $1$ and $-\tfrac52$, so the new roots are $1$ and $-6$, which are the roots of $(x - 1)(x + 6) = x^2 + 5x - 6$ ✓.`,
      },
      {
        kind: "check",
        id: "check-reciprocal-roots",
        title: "Quick check",
        prompt: md`The equation whose roots are the reciprocals of the roots of $3x^2 - 5x + 2 = 0$ is:`,
        options: [
          { id: "A", text: md`$2x^2 - 5x + 3 = 0$` },
          { id: "B", text: md`$3x^2 + 5x + 2 = 0$` },
          { id: "C", text: md`$2x^2 + 5x + 3 = 0$` },
          { id: "D", text: md`$3x^2 - 2x + 5 = 0$` },
        ],
        correctOptionId: "A",
        explanation: md`Replace $x$ by $\tfrac1x$ and multiply by $x^2$: $3 - 5x + 2x^2 = 0$, i.e. the coefficients are reversed, giving $2x^2 - 5x + 3 = 0$. Check: $3x^2 - 5x + 2 = 0$ has roots $1$ and $\tfrac23$; their reciprocals $1$ and $\tfrac32$ are the roots of $2x^2 - 5x + 3 = (2x - 3)(x - 1)$. Option B has roots $-1$ and $-\tfrac23$ (negatives, not reciprocals).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Roots $\alpha$, $\beta$: $x^2 - (\alpha + \beta)x + \alpha\beta = 0$; multiply to clear fractions.
- Real coefficients with root $p + iq$: $x^2 - 2px + p^2 + q^2 = 0$. Rational coefficients with root $p + \sqrt q$: $x^2 - 2px + p^2 - q = 0$.
- New roots $g(\alpha)$, $g(\beta)$: write $y = g(x)$, solve for $x$, substitute into $f(x) = 0$.
- Standard substitutions: $\alpha + h \to f(x - h)$; $k\alpha \to f(x/k)$; $-\alpha \to f(-x)$; $1/\alpha \to$ reverse the coefficients.
- For mixed roots such as $\alpha/\beta$, use the new sum and product.
- Reduce powers of a root using the equation it satisfies before transforming.`,
      },
    ],
  },
  notes: md`## Forming quadratic equations

### Basic form
With roots $\alpha, \beta$:
$$x^2 - (\alpha + \beta)x + \alpha\beta = 0,$$
or any non-zero multiple. Clear denominators at the end.

### One root given
- **Real coefficients**, root $p + iq$ ($q \ne 0$): other root $p - iq$; equation $x^2 - 2px + (p^2 + q^2) = 0$.
- **Rational coefficients**, root $p + \sqrt{q}$ ($q$ not a perfect square): other root $p - \sqrt{q}$; equation $x^2 - 2px + (p^2 - q) = 0$.

### Transformations of $f(x) = ax^2 + bx + c$
| New roots | Equation |
|---|---|
| $\alpha + h$ | $f(x - h) = 0$ |
| $k\alpha$ | $f(x/k) = 0$, i.e. $ax^2 + bkx + ck^2 = 0$ |
| $-\alpha$ | $ax^2 - bx + c = 0$ |
| $1/\alpha$ | $cx^2 + bx + a = 0$ |
| $\alpha^2$ | $(ax + c)^2 = b^2x$ |
| $g(\alpha)$ in general | put $y = g(x)$, solve $x = h(y)$, use $f(h(y)) = 0$ |

### Sum-and-product method
For roots that are not the same function of each original root ($\alpha/\beta$ and $\beta/\alpha$; $\alpha + \tfrac1\beta$ and $\beta + \tfrac1\alpha$), compute
$$S = \text{new sum}, \qquad P = \text{new product}$$
in terms of $\alpha + \beta$ and $\alpha\beta$, then write $x^2 - Sx + P = 0$.

Useful: $\dfrac{\alpha}{\beta} + \dfrac{\beta}{\alpha} = \dfrac{(\alpha + \beta)^2 - 2\alpha\beta}{\alpha\beta}$.

### Reducing powers
If $\alpha^2 = p\alpha + q$, then $\alpha^3 = p\alpha^2 + q\alpha = (p^2 + q)\alpha + pq$, and so on. Use this to collapse expressions like $\alpha^2 - 2\alpha$ before forming the equation.

### Common mistakes
- Sign of the middle term: it is $-S$.
- Shift direction: roots $\alpha + h$ need $x \to x - h$.
- Dropping cross terms in products of transformed roots.
- Forgetting the conjugate root when real or rational coefficients are required.`,
  practice: [
    {
      key: "quadratic-equations-forming-p1",
      subtopic: "conjugate-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The quadratic equation with real coefficients, leading coefficient $1$, and one root $3 + 2i$ is:`,
      options: [
        { id: "A", text: md`$x^2 - 6x + 13 = 0$` },
        { id: "B", text: md`$x^2 + 6x + 13 = 0$` },
        { id: "C", text: md`$x^2 - 6x + 5 = 0$` },
        { id: "D", text: md`$x^2 - 6x - 13 = 0$` },
      ],
      correct: "A",
      hints: [
        "With real coefficients, the conjugate of a complex root is also a root.",
        md`The roots are $3 \pm 2i$. Find their sum and product; remember $i^2 = -1$.`,
      ],
      solution: md`The other root is $3 - 2i$.

- Sum $= 6$.
- Product $= (3 + 2i)(3 - 2i) = 9 - 4i^2 = 9 + 4 = 13$.

So the equation is $x^2 - 6x + 13 = 0$.`,
      commonMistakes: [
        md`Writing $+6x$: the coefficient of $x$ is minus the sum.`,
        md`Computing the product as $9 - 4 = 5$, forgetting that $(2i)^2 = -4$.`,
      ],
    },
    {
      key: "quadratic-equations-forming-p2",
      subtopic: "transformed-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 4x + 2 = 0$, the equation whose roots are $\alpha^2$ and $\beta^2$ is:`,
      options: [
        { id: "A", text: md`$x^2 - 12x + 4 = 0$` },
        { id: "B", text: md`$x^2 - 16x + 4 = 0$` },
        { id: "C", text: md`$x^2 - 12x + 2 = 0$` },
        { id: "D", text: md`$x^2 + 12x + 4 = 0$` },
      ],
      correct: "A",
      hints: [
        md`New sum $= \alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$. New product $= (\alpha\beta)^2$.`,
        md`$\alpha + \beta = 4$, $\alpha\beta = 2$.`,
      ],
      solution: md`$\alpha + \beta = 4$ and $\alpha\beta = 2$.

- New sum: $\alpha^2 + \beta^2 = 16 - 4 = 12$.
- New product: $\alpha^2\beta^2 = 4$.

Equation: $x^2 - 12x + 4 = 0$.

**By substitution:** from $x^2 + 2 = 4x$, put $x = \sqrt{y}$: $y + 2 = 4\sqrt{y}$, square: $y^2 + 4y + 4 = 16y$, so $y^2 - 12y + 4 = 0$ ✓.`,
      commonMistakes: [
        md`Taking $\alpha^2 + \beta^2 = (\alpha + \beta)^2 = 16$, forgetting $-2\alpha\beta$.`,
        md`Keeping the product as $\alpha\beta = 2$ instead of squaring it.`,
      ],
    },
    {
      key: "quadratic-equations-forming-p3",
      subtopic: "transformed-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      stem: md`Let $\alpha$ and $\beta$ be the roots of $x^2 - 2x - 1 = 0$. The quadratic equation whose roots are $\alpha^2 + 1$ and $\beta^2 + 1$ is $x^2 - px + q = 0$. Find $p + q$.`,
      answer: 16,
      hints: [
        md`Each root satisfies $\alpha^2 = 2\alpha + 1$. Use it to simplify $\alpha^2 + 1$.`,
        md`$\alpha^2 + 1 = 2\alpha + 2 = 2(\alpha + 1)$. Now find the sum and product of $2(\alpha + 1)$ and $2(\beta + 1)$.`,
      ],
      solution: md`From the equation, $\alpha + \beta = 2$, $\alpha\beta = -1$, and $\alpha^2 = 2\alpha + 1$. So

$$\alpha^2 + 1 = 2\alpha + 2 = 2(\alpha + 1), \qquad \beta^2 + 1 = 2(\beta + 1).$$

- Sum: $p = 2(\alpha + \beta) + 4 = 4 + 4 = 8$.
- Product: $q = 4(\alpha + 1)(\beta + 1) = 4(\alpha\beta + \alpha + \beta + 1) = 4(-1 + 2 + 1) = 8$.

So $p + q = 16$.

Check: the roots are $1 \pm \sqrt2$; $(1 + \sqrt2)^2 + 1 = 4 + 2\sqrt2$ and $(1 - \sqrt2)^2 + 1 = 4 - 2\sqrt2$, with sum $8$ and product $16 - 8 = 8$ ✓.`,
      commonMistakes: [
        md`Computing $\alpha^2 + \beta^2$ as $(\alpha + \beta)^2 = 4$ and getting $p = 6$.`,
        md`Taking the product as $\alpha^2\beta^2 + 1$, forgetting the cross terms $\alpha^2 + \beta^2$.`,
      ],
    },
    {
      key: "quadratic-equations-forming-p4",
      subtopic: "from-given-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - px + q = 0$ with $q \ne 0$, the equation whose roots are $\dfrac{\alpha}{\beta}$ and $\dfrac{\beta}{\alpha}$ is:`,
      options: [
        { id: "A", text: md`$qx^2 - (p^2 - 2q)x + q = 0$` },
        { id: "B", text: md`$qx^2 - (p^2 + 2q)x + q = 0$` },
        { id: "C", text: md`$x^2 - (p^2 - 2q)x + q = 0$` },
        { id: "D", text: md`$qx^2 + (p^2 - 2q)x + q = 0$` },
      ],
      correct: "A",
      hints: [
        md`$\alpha + \beta = p$ and $\alpha\beta = q$. The new product is $1$.`,
        md`New sum $= \dfrac{\alpha^2 + \beta^2}{\alpha\beta} = \dfrac{p^2 - 2q}{q}$.`,
      ],
      solution: md`$\alpha + \beta = p$, $\alpha\beta = q$.

- New sum: $\dfrac{\alpha}{\beta} + \dfrac{\beta}{\alpha} = \dfrac{\alpha^2 + \beta^2}{\alpha\beta} = \dfrac{p^2 - 2q}{q}$.
- New product: $1$.

So $x^2 - \dfrac{p^2 - 2q}{q}x + 1 = 0$; multiplying by $q$:

$$qx^2 - (p^2 - 2q)x + q = 0.$$

(With $p = 3$, $q = 1$ this gives $x^2 - 7x + 1 = 0$, matching the worked example.)`,
      commonMistakes: [
        md`Using $\alpha^2 + \beta^2 = p^2 + 2q$ (sign error), giving option B.`,
        md`Forgetting to multiply the whole equation by $q$, so the sum is wrong (option C).`,
      ],
    },
    {
      key: "quadratic-equations-forming-p5",
      subtopic: "transformed-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 5x + 3 = 0$, the equation whose roots are $\dfrac{\alpha - 1}{\alpha + 1}$ and $\dfrac{\beta - 1}{\beta + 1}$ is:`,
      options: [
        { id: "A", text: md`$9x^2 - 4x - 1 = 0$` },
        { id: "B", text: md`$9x^2 + 4x - 1 = 0$` },
        { id: "C", text: md`$x^2 - 4x - 1 = 0$` },
        { id: "D", text: md`$x^2 + 4x - 9 = 0$` },
      ],
      correct: "A",
      hints: [
        md`Put $y = \dfrac{x - 1}{x + 1}$ and solve for $x$: $x = \dfrac{1 + y}{1 - y}$.`,
        md`Substitute into $x^2 - 5x + 3 = 0$ and multiply by $(1 - y)^2$.`,
      ],
      solution: md`Let $y = \dfrac{x - 1}{x + 1}$. Then $y(x + 1) = x - 1$, so $x = \dfrac{1 + y}{1 - y}$. Substitute into $x^2 - 5x + 3 = 0$ and multiply by $(1 - y)^2$:

$$(1 + y)^2 - 5(1 + y)(1 - y) + 3(1 - y)^2 = 0.$$

Expand: $(1 + 2y + y^2) - 5(1 - y^2) + 3(1 - 2y + y^2) = 9y^2 - 4y - 1$.

**Answer:** $9x^2 - 4x - 1 = 0$.

**Check with sum and product** ($\alpha + \beta = 5$, $\alpha\beta = 3$):

$$\text{product} = \frac{\alpha\beta - (\alpha + \beta) + 1}{\alpha\beta + (\alpha + \beta) + 1} = \frac{3 - 5 + 1}{3 + 5 + 1} = -\frac{1}{9}, \qquad \text{sum} = \frac{2\alpha\beta - 2}{9} = \frac{4}{9}.$$

So $x^2 - \tfrac49 x - \tfrac19 = 0$, i.e. $9x^2 - 4x - 1 = 0$ ✓.`,
      commonMistakes: [
        md`Inverting the transformation (using $y = \dfrac{x + 1}{x - 1}$), which gives the reciprocal roots: $x^2 + 4x - 9 = 0$.`,
        md`Dropping the denominator $9$ when converting sum and product into the equation (option C).`,
      ],
    },
  ],
};
