import { md, type TopicContent } from "../../../types";

export const relationsBetweenRootsAndCoefficients: TopicContent = {
  slug: "relations-between-roots-and-coefficients",
  name: "Relations between roots and coefficients",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Relations between roots and coefficients",
    jee_advanced: "relations between roots and coefficients",
  },
  prerequisites: ["solving-quadratic-equations"],
  subtopics: [
    { slug: "sum-and-product", name: "Sum and product of the roots of a quadratic" },
    { slug: "cubic-and-higher", name: "Roots and coefficients of cubics and higher polynomials" },
    { slug: "conditions-on-roots", name: "Conditions on roots: ratio, reciprocal and opposite roots" },
    { slug: "common-roots", name: "Common roots of two quadratics" },
  ],
  objectives: [
    "Derive the sum and product of the roots of a quadratic by comparing coefficients in its factorised form.",
    "Extend the relations to cubic and higher-degree polynomials and use them to evaluate expressions in the roots.",
    "Translate conditions such as 'one root is twice the other' into equations in the coefficients.",
    "Find the condition for two quadratics to have one or both roots in common.",
  ],
  misconceptions: [
    "Writing the sum of roots as b/a instead of −b/a, or the product as c instead of c/a when the leading coefficient is not 1.",
    "Using the cubic relations with the wrong alternating signs: for ax³ + bx² + cx + d the product of the roots is −d/a, not d/a.",
    "Thinking two quadratics with a common root must have identical coefficients: that is only the condition for both roots to be common.",
    "Forgetting to check the special parameter value at which the subtracted equation becomes 0 = 0 when hunting for a common root.",
  ],
  keyFormulas: [
    { latex: md`\alpha + \beta = -\frac{b}{a}`, description: "Sum of the roots of ax² + bx + c = 0" },
    { latex: md`\alpha\beta = \frac{c}{a}`, description: "Product of the roots of ax² + bx + c = 0" },
    { latex: md`\alpha + \beta + \gamma = -\frac{b}{a},\ \ \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a},\ \ \alpha\beta\gamma = -\frac{d}{a}`, description: "Roots of the cubic ax³ + bx² + cx + d = 0" },
    { latex: md`(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)`, description: "Condition for exactly one common root of two quadratics" },
    { latex: md`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`, description: "Condition for both roots to be common" },
  ],
  lesson: {
    title: "Relations between Roots and Coefficients",
    overview: md`You rarely need the roots of a quadratic themselves. Their sum and their product, which can be read straight off the coefficients, are enough to evaluate most expressions, impose conditions such as "one root is twice the other", and decide when two equations share a root. This lesson proves these relations (often called Vieta's formulas), extends them to cubics and beyond, and develops the standard JEE method for common roots.`,
    sections: [
      {
        kind: "concept",
        id: "sum-and-product",
        title: "Sum and product from the factorised form",
        markdown: md`Let $\alpha$ and $\beta$ be the roots of $ax^2 + bx + c = 0$, $a \ne 0$. From the previous topic, the quadratic factorises as

$$ax^2 + bx + c = a(x - \alpha)(x - \beta) = ax^2 - a(\alpha + \beta)x + a\alpha\beta.$$

Two polynomials that are equal for all $x$ have equal coefficients. Comparing the coefficients of $x$ and the constant terms:

$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$

You can also see this from the formula: adding $\dfrac{-b + \sqrt{D}}{2a}$ and $\dfrac{-b - \sqrt{D}}{2a}$ cancels the roots, and multiplying them gives $\dfrac{b^2 - D}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$.

These hold for **any** complex coefficients, and whether the roots are real, repeated or non-real.

**Difference of the roots.** Since $(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = \dfrac{b^2 - 4ac}{a^2}$,

$$\lvert \alpha - \beta \rvert = \frac{\sqrt{D}}{\lvert a \rvert} \qquad (\text{real roots}).$$

**Expressions in the roots.** Any expression that is unchanged when $\alpha$ and $\beta$ are swapped can be written using $\alpha + \beta$ and $\alpha\beta$ alone. For example, for $2x^2 - 3x - 4 = 0$ we have $\alpha + \beta = \tfrac32$ and $\alpha\beta = -2$, so

$$\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta} = -\frac{3}{4}, \qquad \alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = \frac{9}{4} + 4 = \frac{25}{4}.$$

(The topic *Symmetric functions of roots* develops this systematically.)`,
      },
      {
        kind: "concept",
        id: "cubic-and-higher",
        title: "Cubics and higher degrees",
        markdown: md`The same comparison of coefficients works for any degree. If $\alpha$, $\beta$, $\gamma$ are the roots of $ax^3 + bx^2 + cx + d = 0$, then

$$ax^3 + bx^2 + cx + d = a(x - \alpha)(x - \beta)(x - \gamma).$$

Expanding the right side gives $a\bigl[x^3 - (\alpha + \beta + \gamma)x^2 + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma\bigr]$, so

$$\alpha + \beta + \gamma = -\frac{b}{a}, \qquad \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}, \qquad \alpha\beta\gamma = -\frac{d}{a}.$$

**The pattern for degree n.** For $a_n x^n + a_{n-1}x^{n-1} + \dots + a_0 = 0$, the sum of the products of the roots taken $k$ at a time is

$$(-1)^k\,\frac{a_{n-k}}{a_n}.$$

So the signs alternate $-, +, -, +, \dots$, and the product of all $n$ roots is $(-1)^n a_0 / a_n$.

**Example.** $x^3 - 6x^2 + 11x - 6 = 0$ has roots $1, 2, 3$. Check: sum $= 6$ ✓, pairwise sum $= 2 + 6 + 3 = 11$ ✓, product $= 6 = -(-6)/1$ ✓.

**Conditions on the roots.** A condition such as "one root is twice the other" or "the roots are in A.P." is handled by naming the roots to fit the condition ($\alpha$ and $2\alpha$; or $a - d$, $a$, $a + d$) and writing the Vieta relations for them. For a cubic whose roots are in A.P., the sum gives $3a = -b/a_3$ at once, which pins down the middle root.`,
      },
      {
        kind: "example",
        id: "example-ratio-of-roots",
        title: "Worked example: one root twice the other",
        problem: md`Find all real values of $k$ for which one root of $x^2 - kx + 8 = 0$ is twice the other.`,
        solution: md`Let the roots be $\alpha$ and $2\alpha$. Vieta's relations give

$$\alpha + 2\alpha = k \quad\Longrightarrow\quad 3\alpha = k,$$
$$\alpha \cdot 2\alpha = 8 \quad\Longrightarrow\quad \alpha^2 = 4 \quad\Longrightarrow\quad \alpha = \pm 2.$$

So $k = 3\alpha = 6$ or $-6$.

**Check.** $k = 6$: $x^2 - 6x + 8 = (x - 2)(x - 4)$, roots $2$ and $4$ ✓. $k = -6$: $x^2 + 6x + 8 = (x + 2)(x + 4)$, roots $-2$ and $-4$ ✓.

**Answer:** $k = \pm 6$.

**General result.** If the roots of $ax^2 + bx + c = 0$ are in the ratio $m : n$, then writing them as $m\lambda$ and $n\lambda$ and eliminating $\lambda$ gives

$$mn\,b^2 = (m + n)^2\,ac.$$

Here $m = 1$, $n = 2$, $a = 1$, $b = -k$, $c = 8$: $2k^2 = 9 \times 8$, so $k^2 = 36$. ✓`,
      },
      {
        kind: "concept",
        id: "common-roots",
        title: "Common roots of two quadratics",
        markdown: md`Suppose $a_1x^2 + b_1x + c_1 = 0$ and $a_2x^2 + b_2x + c_2 = 0$ share a root $\alpha$:

$$a_1\alpha^2 + b_1\alpha + c_1 = 0, \qquad a_2\alpha^2 + b_2\alpha + c_2 = 0.$$

Treat these as two linear equations in the "unknowns" $\alpha^2$ and $\alpha$. Solving by cross-multiplication:

$$\frac{\alpha^2}{b_1c_2 - b_2c_1} = \frac{\alpha}{c_1a_2 - c_2a_1} = \frac{1}{a_1b_2 - a_2b_1}.$$

So $\alpha = \dfrac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}$ and $\alpha^2 = \dfrac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1}$. Squaring the first and equating to the second gives the **condition for a common root**:

$$(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1).$$

**Both roots common.** This happens exactly when one equation is a multiple of the other:

$$\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}.$$

**The practical method.** In most problems it is faster to **eliminate $x^2$** by subtracting suitable multiples of the two equations. This leaves a linear equation that gives the common root directly; substitute it back into either quadratic. Watch for the parameter value at which the linear equation collapses to $0 = 0$: there the two quadratics are identical, so both roots are common.

**Shortcut.** If one of the quadratics factorises, the common root must be one of its roots: try each in turn.`,
      },
      {
        kind: "example",
        id: "example-common-root",
        title: "Worked example: finding a common root",
        problem: md`Find the values of $a$ for which the equations $x^2 + ax + 1 = 0$ and $x^2 + x + a = 0$ have at least one common root.`,
        solution: md`Let $\alpha$ be a common root. Subtract the second equation from the first:

$$(a - 1)\alpha + (1 - a) = 0 \quad\Longrightarrow\quad (a - 1)(\alpha - 1) = 0.$$

**Case $a \ne 1$.** Then $\alpha = 1$. Substituting into $x^2 + x + a = 0$: $1 + 1 + a = 0$, so $a = -2$.

Check: $x^2 - 2x + 1 = (x - 1)^2$ and $x^2 + x - 2 = (x - 1)(x + 2)$ share the root $1$ ✓.

**Case $a = 1$.** Both equations become $x^2 + x + 1 = 0$, so **both** roots (the non-real $\tfrac{-1 \pm i\sqrt{3}}{2}$) are common.

**Answer:** $a = -2$ (exactly one common root, $x = 1$) or $a = 1$ (both roots common). If the question asks for a common **real** root, only $a = -2$ qualifies.`,
      },
      {
        kind: "check",
        id: "check-cubic-product",
        title: "Quick check",
        prompt: md`For the cubic equation $x^3 - 6x^2 + 11x - 6 = 0$, the product of the three roots is:`,
        options: [
          { id: "A", text: md`$-6$` },
          { id: "B", text: md`$6$` },
          { id: "C", text: md`$11$` },
          { id: "D", text: md`$-11$` },
        ],
        correctOptionId: "B",
        explanation: md`For $ax^3 + bx^2 + cx + d = 0$, the product of the roots is $-\dfrac{d}{a} = -\dfrac{-6}{1} = 6$. Indeed the roots are $1$, $2$, $3$. The value $11$ is the sum of the products taken two at a time, and $-6$ forgets the alternating sign.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- For $ax^2 + bx + c = 0$: $\alpha + \beta = -\dfrac{b}{a}$, $\alpha\beta = \dfrac{c}{a}$, and $\lvert \alpha - \beta \rvert = \dfrac{\sqrt{D}}{\lvert a \rvert}$ for real roots.
- For $ax^3 + bx^2 + cx + d = 0$: $\sum\alpha = -\dfrac{b}{a}$, $\sum\alpha\beta = \dfrac{c}{a}$, $\alpha\beta\gamma = -\dfrac{d}{a}$. Signs alternate with $k$, the number of roots in each product.
- Encode conditions by naming the roots: $\alpha, 2\alpha$; $\alpha, \tfrac{1}{\alpha}$; $\alpha, -\alpha$; $a - d, a, a + d$.
- Roots in ratio $m : n$: $mn\,b^2 = (m + n)^2 ac$.
- Common root: eliminate $x^2$ to get a linear equation for the root, then substitute back. Both roots common iff $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$.`,
      },
    ],
  },
  notes: md`## Relations between roots and coefficients

### Quadratic
If $\alpha, \beta$ are the roots of $ax^2 + bx + c = 0$ ($a \ne 0$), comparing coefficients in $a(x - \alpha)(x - \beta)$ gives
$$\alpha + \beta = -\frac{b}{a}, \qquad \alpha\beta = \frac{c}{a}.$$
Also $(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = \dfrac{D}{a^2}$.

### Cubic
For $ax^3 + bx^2 + cx + d = 0$ with roots $\alpha, \beta, \gamma$:
$$\alpha + \beta + \gamma = -\frac{b}{a}, \quad \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}, \quad \alpha\beta\gamma = -\frac{d}{a}.$$

### Degree n
The sum of the products of the roots taken $k$ at a time is $(-1)^k\,a_{n-k}/a_n$. The product of all roots is $(-1)^n a_0/a_n$.

### Special conditions (quadratic)
| Condition | Translate as |
|---|---|
| roots equal in magnitude, opposite in sign | $\alpha + \beta = 0$, so $b = 0$ |
| roots reciprocal | $\alpha\beta = 1$, so $c = a$ |
| one root zero | $c = 0$ |
| roots in ratio $m : n$ | $mn\,b^2 = (m + n)^2 ac$ |
| roots of opposite signs (real coefficients) | $c/a < 0$ |

### Common roots
For $a_1x^2 + b_1x + c_1 = 0$ and $a_2x^2 + b_2x + c_2 = 0$:
- one common root: $(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1)$, and the root is $\alpha = \dfrac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}$;
- both roots common: $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$.

Method: subtract to eliminate $x^2$, solve the linear equation for the root, substitute back. If one equation factorises, test its roots directly.

### Common mistakes
- Sign of the sum: it is $-b/a$.
- Forgetting to divide by $a$ when $a \ne 1$.
- Missing the alternating signs for cubics ($\alpha\beta\gamma = -d/a$).
- Ignoring the parameter value that makes the two equations identical.`,
  practice: [
    {
      key: "quadratic-equations-relations-p1",
      subtopic: "sum-and-product",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 5x + 3 = 0$, then $\dfrac{1}{\alpha} + \dfrac{1}{\beta}$ equals:`,
      options: [
        { id: "A", text: md`$\dfrac{3}{5}$` },
        { id: "B", text: md`$\dfrac{5}{3}$` },
        { id: "C", text: md`$-\dfrac{5}{3}$` },
        { id: "D", text: md`$-\dfrac{3}{5}$` },
      ],
      correct: "B",
      hints: [
        md`Combine the fractions: $\dfrac{1}{\alpha} + \dfrac{1}{\beta} = \dfrac{\alpha + \beta}{\alpha\beta}$.`,
        md`Here $\alpha + \beta = 5$ and $\alpha\beta = 3$.`,
      ],
      solution: md`$\alpha + \beta = -\dfrac{-5}{1} = 5$ and $\alpha\beta = 3$, so

$$\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha + \beta}{\alpha\beta} = \frac{5}{3}.$$`,
      commonMistakes: [
        md`Inverting the fraction to $\dfrac{\alpha\beta}{\alpha + \beta} = \dfrac{3}{5}$.`,
        md`Taking the sum of roots as $b/a = -5$ instead of $-b/a$, giving $-\dfrac{5}{3}$.`,
      ],
    },
    {
      key: "quadratic-equations-relations-p2",
      subtopic: "conditions-on-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`If one root of $2x^2 - 9x + k = 0$ is twice the other, then $k$ equals:`,
      options: [
        { id: "A", text: md`$9$` },
        { id: "B", text: md`$\dfrac{9}{2}$` },
        { id: "C", text: md`$18$` },
        { id: "D", text: md`$36$` },
      ],
      correct: "A",
      hints: [
        md`Let the roots be $\alpha$ and $2\alpha$. Remember to divide by the leading coefficient $2$.`,
        md`Sum: $3\alpha = \dfrac{9}{2}$. Product: $2\alpha^2 = \dfrac{k}{2}$.`,
      ],
      solution: md`Let the roots be $\alpha$ and $2\alpha$.

- Sum: $3\alpha = \dfrac{9}{2}$, so $\alpha = \dfrac{3}{2}$.
- Product: $2\alpha^2 = \dfrac{k}{2}$, so $k = 4\alpha^2 = 4 \times \dfrac{9}{4} = 9$.

Check: $2x^2 - 9x + 9 = (2x - 3)(x - 3)$ has roots $\tfrac32$ and $3$, and $3 = 2 \times \tfrac32$. ✓`,
      alternativeSolution: md`Use the ratio condition $mn\,b^2 = (m + n)^2 ac$ with $m : n = 1 : 2$: $2 \times 81 = 9 \times 2k$, so $k = 9$.`,
      commonMistakes: [
        md`Taking the product of roots as $k$ instead of $k/2$, giving $\dfrac{9}{2}$.`,
        md`Taking the sum of roots as $9$ instead of $\tfrac{9}{2}$, which gives $\alpha = 3$ and then $k = 36$ (or $18$ if the product is also taken as $k$).`,
      ],
    },
    {
      key: "quadratic-equations-relations-p3",
      subtopic: "common-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`The equations $x^2 - 7x + a = 0$ and $x^2 - 5x + 6 = 0$ have exactly one root in common. Find the sum of all possible values of $a$.`,
      answer: 22,
      hints: [
        md`The second equation factorises. Its roots are the only candidates for the common root.`,
        md`$x^2 - 5x + 6 = (x - 2)(x - 3)$. Substitute $x = 2$ and $x = 3$ in turn into the first equation.`,
      ],
      solution: md`$x^2 - 5x + 6 = (x - 2)(x - 3)$, so the common root is $2$ or $3$.

- Common root $2$: $4 - 14 + a = 0$, so $a = 10$. Then $x^2 - 7x + 10 = (x - 2)(x - 5)$: only $2$ is shared ✓.
- Common root $3$: $9 - 21 + a = 0$, so $a = 12$. Then $x^2 - 7x + 12 = (x - 3)(x - 4)$: only $3$ is shared ✓.

Both roots cannot be common, because the coefficients of $x$ differ ($-7 \ne -5$) while the leading coefficients are equal.

Sum of the possible values: $10 + 12 = 22$.`,
      commonMistakes: [
        "Finding only one of the two possible common roots.",
        md`Using the general condition and making an algebra slip, when testing the two known roots is much quicker.`,
      ],
    },
    {
      key: "quadratic-equations-relations-p4",
      subtopic: "cubic-and-higher",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`If $\alpha$, $\beta$, $\gamma$ are the roots of $x^3 - 2x^2 + 3x - 4 = 0$, then $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma}$ equals:`,
      options: [
        { id: "A", text: md`$\dfrac{3}{4}$` },
        { id: "B", text: md`$-\dfrac{3}{4}$` },
        { id: "C", text: md`$\dfrac{4}{3}$` },
        { id: "D", text: md`$\dfrac{1}{2}$` },
      ],
      correct: "A",
      hints: [
        md`Over a common denominator, $\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma} = \dfrac{\beta\gamma + \gamma\alpha + \alpha\beta}{\alpha\beta\gamma}$.`,
        md`For $x^3 + bx^2 + cx + d$: $\sum\alpha\beta = c$ and $\alpha\beta\gamma = -d$.`,
      ],
      solution: md`For $x^3 - 2x^2 + 3x - 4 = 0$:

$$\alpha + \beta + \gamma = 2, \qquad \alpha\beta + \beta\gamma + \gamma\alpha = 3, \qquad \alpha\beta\gamma = -(-4) = 4.$$

$$\frac{1}{\alpha} + \frac{1}{\beta} + \frac{1}{\gamma} = \frac{\alpha\beta + \beta\gamma + \gamma\alpha}{\alpha\beta\gamma} = \frac{3}{4}.$$`,
      commonMistakes: [
        md`Taking $\alpha\beta\gamma = -4$ (forgetting the alternating sign), giving $-\dfrac{3}{4}$.`,
        md`Using the sum of roots in the numerator, giving $\dfrac{2}{4} = \dfrac{1}{2}$.`,
      ],
    },
    {
      key: "quadratic-equations-relations-p5",
      subtopic: "common-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Let $a$, $b$, $c$ be non-zero real numbers with $a \ne b$. If the equations $x^2 + ax + bc = 0$ and $x^2 + bx + ca = 0$ have a common root, then their other roots are the roots of:`,
      options: [
        { id: "A", text: md`$x^2 + cx + ab = 0$` },
        { id: "B", text: md`$x^2 - cx + ab = 0$` },
        { id: "C", text: md`$x^2 + cx - ab = 0$` },
        { id: "D", text: md`$x^2 - cx - ab = 0$` },
      ],
      correct: "A",
      hints: [
        md`Subtract the two equations to find the common root in terms of $a$, $b$, $c$.`,
        md`The common root is $c$. Use the product of roots of each equation to find the other roots, and substitute $x = c$ to get a relation between $a$, $b$, $c$.`,
      ],
      solution: md`Let $\alpha$ be the common root. Subtracting the equations:

$$(a - b)\alpha + c(b - a) = 0 \quad\Longrightarrow\quad (a - b)(\alpha - c) = 0 \quad\Longrightarrow\quad \alpha = c \quad (a \ne b).$$

**Other roots.** In $x^2 + ax + bc = 0$ the product of roots is $bc$, so the other root is $bc/c = b$. In $x^2 + bx + ca = 0$ the product is $ca$, so the other root is $ca/c = a$.

**A relation.** Since $c$ is a root of the first equation, $c^2 + ac + bc = 0$, i.e. $c(a + b + c) = 0$. As $c \ne 0$, $a + b + c = 0$, so $a + b = -c$.

The equation with roots $a$ and $b$ is

$$x^2 - (a + b)x + ab = 0 \quad\Longrightarrow\quad x^2 + cx + ab = 0.$$

(Example: $a = 2$, $b = 3$, $c = -5$. The equations $x^2 + 2x - 15 = 0$ and $x^2 + 3x - 10 = 0$ have roots $\{3, -5\}$ and $\{2, -5\}$; the other roots $3$ and $2$ satisfy $x^2 - 5x + 6 = 0$, which is $x^2 + cx + ab = 0$.)`,
      commonMistakes: [
        md`Writing $x^2 - cx + ab = 0$ by forgetting that $a + b = -c$, not $+c$.`,
        "Taking the other root of the first equation as a (from the sum) without using the product relation.",
      ],
    },
  ],
};
