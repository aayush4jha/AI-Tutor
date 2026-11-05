import { md, type TopicContent } from "../../../types";

export const solvingQuadraticEquations: TopicContent = {
  slug: "solving-quadratic-equations",
  name: "Quadratic equations in real and complex systems",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Quadratic equations in real and complex number systems and their solutions",
    jee_advanced: "Quadratic equations with real coefficients",
  },
  prerequisites: [],
  subtopics: [
    { slug: "quadratic-formula", name: "Completing the square and the quadratic formula" },
    { slug: "complex-roots", name: "Complex roots and complex coefficients" },
    { slug: "reducible-equations", name: "Equations reducible to quadratics" },
  ],
  objectives: [
    "Derive the quadratic formula by completing the square, and use it to solve any quadratic over the real or complex numbers.",
    "Solve quadratic equations with complex coefficients by finding the square root of a complex discriminant.",
    "Reduce modulus, exponential, reciprocal and radical equations to quadratics by a suitable substitution.",
    "Reject roots that violate the conditions of the original equation, such as a negative speed or an extraneous root introduced by squaring.",
  ],
  misconceptions: [
    "Dividing both sides by a factor containing x (for example x itself) and so losing the root that makes that factor zero.",
    "Saying a quadratic with negative discriminant has no solution: it has no real solution, but two non-real complex solutions.",
    "Forgetting that a substitution such as t = x + 1/x or t = 2^x restricts t (|t| ≥ 2, t > 0), and keeping t-values that give no real x.",
    "Accepting every root after squaring both sides of a radical equation without substituting back to check.",
  ],
  keyFormulas: [
    { latex: md`ax^2 + bx + c = 0,\quad a \ne 0`, description: "Standard form of a quadratic equation" },
    { latex: md`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, description: "Quadratic formula (any complex a, b, c with a non-zero)" },
    { latex: md`D = b^2 - 4ac`, description: "Discriminant" },
    { latex: md`x = \frac{-b \pm i\sqrt{4ac - b^2}}{2a}`, description: "Roots when a, b, c are real and D < 0" },
    { latex: md`ax^2 + bx + c = a(x - \alpha)(x - \beta)`, description: "Factorised form in terms of the roots" },
  ],
  lesson: {
    title: "Solving Quadratic Equations over the Reals and the Complex Numbers",
    overview: md`A quadratic equation $ax^2 + bx + c = 0$ always has exactly two roots once we allow complex numbers, and one formula finds them all. In this lesson you will derive that formula by completing the square, see what happens when the discriminant is negative or even non-real, and learn the substitutions that turn harder-looking equations (with $|x|$, $2^x$, $x + 1/x$ or square roots) into quadratics. Throughout, you will learn to check each root against the original equation, because the most common lost marks in JEE come from keeping a root that should have been rejected, or losing one that should have been kept.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-a-quadratic",
        title: "Quadratic equations, roots and identities",
        markdown: md`A **quadratic equation** in $x$ is an equation that can be written as

$$ax^2 + bx + c = 0, \qquad a \ne 0.$$

The numbers $a$, $b$, $c$ are the **coefficients**; they may be real or complex. A number $\alpha$ is a **root** (or solution) if $a\alpha^2 + b\alpha + c = 0$.

The condition $a \ne 0$ matters. If a parameter makes the leading coefficient vanish, the equation becomes linear (one root) or degenerate, and you must treat that case separately. For example $(k - 1)x^2 + 2x + 3 = 0$ is not a quadratic when $k = 1$.

**At most two roots — unless it is an identity.** Suppose $\alpha$ is a root. Then

$$ax^2 + bx + c = (ax^2 + bx + c) - (a\alpha^2 + b\alpha + c) = (x - \alpha)\bigl(a(x + \alpha) + b\bigr),$$

so $x - \alpha$ is a factor and the other factor is linear, giving at most one more root. Hence a quadratic with $a \ne 0$ has at most two roots. Turning this around:

> If $ax^2 + bx + c = 0$ is satisfied by **three distinct** values of $x$, then $a = b = c = 0$, and the equation holds for every $x$ (it is an **identity**).

This fact is used constantly in JEE to prove that an expression is identically zero: show that a polynomial of degree at most 2 vanishes at three different points.`,
      },
      {
        kind: "concept",
        id: "completing-the-square",
        title: "Completing the square: the quadratic formula",
        markdown: md`Divide by $a$ and move the constant across:

$$x^2 + \frac{b}{a}x = -\frac{c}{a}.$$

Half the coefficient of $x$ is $\dfrac{b}{2a}$; adding its square to both sides makes the left side a perfect square:

$$\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}.$$

Taking square roots,

$$x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a} \quad\Longrightarrow\quad x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

The quantity $D = b^2 - 4ac$ under the root is the **discriminant**. For real coefficients:

| Discriminant | Roots |
|---|---|
| $D > 0$ | two distinct real roots |
| $D = 0$ | one repeated real root, $x = -\dfrac{b}{2a}$ |
| $D < 0$ | two non-real roots $\dfrac{-b \pm i\sqrt{-D}}{2a}$, complex conjugates of each other |

So over the complex numbers **every** quadratic has two roots (counted with repetition). For example, $2x^2 - 4x + 5 = 0$ has $D = 16 - 40 = -24$, and

$$x = \frac{4 \pm i\sqrt{24}}{4} = 1 \pm \frac{\sqrt{6}}{2}\,i.$$

**Shortcut when b is even.** Write $b = 2b'$; then $x = \dfrac{-b' \pm \sqrt{b'^2 - ac}}{a}$. The quantity $b'^2 - ac = D/4$ is often quicker to compute.

**Factorisation first.** If you can spot two numbers with product $ac$ and sum $b$, splitting the middle term is faster than the formula: $6x^2 - x - 2 = 6x^2 - 4x + 3x - 2 = (2x + 1)(3x - 2)$, so $x = -\tfrac12$ or $\tfrac23$.`,
      },
      {
        kind: "example",
        id: "example-train",
        title: "Worked example: a train timetable",
        problem: md`An express train covers a distance of $360\ \text{km}$ at a uniform speed. If its speed had been $10\ \text{km/h}$ more, the journey would have taken $3\ \text{hours}$ less. Find the speed of the train.`,
        solution: md`Let the speed be $v\ \text{km/h}$ ($v > 0$). Time taken $= \dfrac{360}{v}$; at the higher speed it is $\dfrac{360}{v + 10}$. The difference is 3 hours:

$$\frac{360}{v} - \frac{360}{v + 10} = 3.$$

Combine the fractions:

$$\frac{360(v + 10) - 360v}{v(v + 10)} = 3 \quad\Longrightarrow\quad 3600 = 3v(v + 10) \quad\Longrightarrow\quad v^2 + 10v - 1200 = 0.$$

Factorise: we need two numbers with product $-1200$ and sum $10$, namely $40$ and $-30$:

$$(v + 40)(v - 30) = 0 \quad\Longrightarrow\quad v = 30 \ \text{or}\ v = -40.$$

A speed cannot be negative, so reject $v = -40$.

**Answer:** the train's speed is $30\ \text{km/h}$.

Check: at $30\ \text{km/h}$ the journey takes $12\ \text{h}$; at $40\ \text{km/h}$ it takes $9\ \text{h}$, which is 3 hours less. ✓`,
      },
      {
        kind: "concept",
        id: "complex-coefficients",
        title: "Quadratics with complex coefficients",
        markdown: md`The derivation by completing the square never used that $a$, $b$, $c$ are real. So the formula

$$z = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac,$$

works for complex coefficients too. The only new step is finding a square root of a complex number $D = p + qi$.

**Square root of a complex number.** Look for $x + yi$ (with $x, y$ real) such that $(x + yi)^2 = p + qi$. Comparing real and imaginary parts, and using moduli:

$$x^2 - y^2 = p, \qquad 2xy = q, \qquad x^2 + y^2 = \sqrt{p^2 + q^2}.$$

Adding and subtracting the first and third equations gives $x^2$ and $y^2$; the sign of $q$ tells you whether $x$ and $y$ have the same sign ($q > 0$) or opposite signs ($q < 0$).

**Important difference from the real case.** With real coefficients, non-real roots always come in conjugate pairs. With complex coefficients they need not: the two roots can be anything. For instance $(z + 1)(z - 2i) = z^2 + (1 - 2i)z - 2i$ has roots $-1$ and $2i$, which are not conjugates. Never assume "the other root is the conjugate" unless the coefficients are real.`,
      },
      {
        kind: "example",
        id: "example-complex-coefficients",
        title: "Worked example: a complex discriminant",
        problem: md`Solve $z^2 - (3 + i)z + (4 + 3i) = 0$.`,
        solution: md`Here $a = 1$, $b = -(3 + i)$, $c = 4 + 3i$.

**Discriminant.**

$$D = (3 + i)^2 - 4(4 + 3i) = (9 + 6i - 1) - 16 - 12i = -8 - 6i.$$

**Square root of D.** Let $(x + yi)^2 = -8 - 6i$. Then

$$x^2 - y^2 = -8, \qquad 2xy = -6, \qquad x^2 + y^2 = \sqrt{64 + 36} = 10.$$

Adding the first and third: $2x^2 = 2$, so $x^2 = 1$; subtracting: $2y^2 = 18$, so $y^2 = 9$. Since $xy = -3 < 0$, take $x = 1$, $y = -3$:

$$\sqrt{D} = \pm(1 - 3i).$$

Check: $(1 - 3i)^2 = 1 - 6i - 9 = -8 - 6i$. ✓

**Roots.**

$$z = \frac{(3 + i) \pm (1 - 3i)}{2} = \frac{4 - 2i}{2}\ \text{or}\ \frac{2 + 4i}{2}.$$

**Answer:** $z = 2 - i$ or $z = 1 + 2i$.

Check with the coefficients: sum $= 3 + i$ ✓ and product $= (2 - i)(1 + 2i) = 2 + 4i - i + 2 = 4 + 3i$ ✓. The roots are not conjugates, as expected for complex coefficients.`,
      },
      {
        kind: "concept",
        id: "reducible-equations",
        title: "Equations that reduce to quadratics",
        markdown: md`Many JEE equations are quadratics in disguise. The method is always the same: **substitute, solve the quadratic in the new variable, translate back, and check the restrictions.**

| Equation type | Substitution | Restriction on the new variable |
|---|---|---|
| $x^4 - 5x^2 + 4 = 0$ (biquadratic) | $t = x^2$ | real $x$ needs $t \ge 0$ |
| $x^2 - 5\lvert x \rvert + 6 = 0$ | $t = \lvert x \rvert$ (as $x^2 = \lvert x \rvert^2$) | $t \ge 0$ |
| $4^x - 3 \cdot 2^{x+2} + 32 = 0$ | $t = 2^x$ | $t > 0$ |
| $x^4 - 3x^3 + 4x^2 - 3x + 1 = 0$ (reciprocal) | divide by $x^2$, $t = x + \tfrac1x$ | real $x$ needs $\lvert t \rvert \ge 2$ |
| $\sqrt{x + 5} = x - 1$ | square both sides | the right side must be $\ge 0$ |

**Why restrictions matter.** For the reciprocal equation, dividing by $x^2$ (allowed since $x = 0$ is not a root) and using $x^2 + \tfrac{1}{x^2} = t^2 - 2$ gives $t^2 - 3t + 2 = 0$, so $t = 1$ or $t = 2$. But $x + \tfrac1x = 1$ has no real solution (for real $x \neq 0$, $\lvert x + \tfrac1x \rvert \ge 2$); it gives the non-real roots of $x^2 - x + 1 = 0$. Only $t = 2$ gives a real root, the repeated root $x = 1$.

**Squaring creates extraneous roots.** Squaring $\sqrt{x + 5} = x - 1$ gives $x + 5 = x^2 - 2x + 1$, i.e. $x^2 - 3x - 4 = 0$, so $x = 4$ or $x = -1$. Substituting back: $x = 4$ gives $3 = 3$ ✓, but $x = -1$ gives $2 = -2$ ✗. The root $x = -1$ belongs to $\sqrt{x + 5} = -(x - 1)$, which squares to the same equation.

**Never divide by an expression that can be zero.** From $x(x - 4) = 3x$, dividing by $x$ loses $x = 0$. Instead, bring everything to one side: $x^2 - 7x = 0$, so $x = 0$ or $x = 7$.`,
      },
      {
        kind: "check",
        id: "check-lost-root",
        title: "Quick check",
        prompt: md`A student solves $x^2 + 2x = 5x$ by dividing both sides by $x$, getting $x + 2 = 5$ and hence $x = 3$. What is the complete set of real solutions?`,
        options: [
          { id: "A", text: md`$\{3\}$` },
          { id: "B", text: md`$\{0, 3\}$` },
          { id: "C", text: md`$\{-3, 0\}$` },
          { id: "D", text: md`$\{0, 3, 5\}$` },
        ],
        correctOptionId: "B",
        explanation: md`Bring everything to one side: $x^2 - 3x = 0$, so $x(x - 3) = 0$ and $x = 0$ or $x = 3$. Dividing by $x$ silently assumes $x \ne 0$ and loses the root $x = 0$. A quadratic can have at most two roots, so $\{0, 3, 5\}$ is impossible.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A quadratic is $ax^2 + bx + c = 0$ with $a \ne 0$; always check separately the parameter values that make $a = 0$.
- Completing the square gives $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, valid for real **and** complex coefficients.
- Real coefficients: $D > 0$ two real roots, $D = 0$ a repeated root, $D < 0$ a pair of complex conjugate roots.
- Complex coefficients: find $\sqrt{D}$ by solving $x^2 - y^2 = p$, $2xy = q$, $x^2 + y^2 = \lvert D \rvert$; the roots need not be conjugates.
- A quadratic vanishing at three distinct points is identically zero.
- For disguised quadratics, substitute, solve, translate back, and apply the restriction ($t \ge 0$, $t > 0$, $\lvert t \rvert \ge 2$).
- After squaring, substitute every root into the original equation; never divide by an expression that might be zero.`,
      },
    ],
  },
  notes: md`## Solving quadratic equations

### Standard form
$ax^2 + bx + c = 0$ with $a \ne 0$. A root $\alpha$ satisfies $a\alpha^2 + b\alpha + c = 0$, and then $ax^2 + bx + c = a(x - \alpha)(x - \beta)$ for the second root $\beta$.

### Quadratic formula
Completing the square: $\left(x + \dfrac{b}{2a}\right)^2 = \dfrac{b^2 - 4ac}{4a^2}$, so
$$x = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac.$$
If $b = 2b'$: $x = \dfrac{-b' \pm \sqrt{b'^2 - ac}}{a}$.

### Real coefficients
- $D > 0$: two distinct real roots.
- $D = 0$: repeated root $-\dfrac{b}{2a}$.
- $D < 0$: $x = \dfrac{-b \pm i\sqrt{-D}}{2a}$, a conjugate pair.

### Complex coefficients
The same formula applies. To find $\sqrt{p + qi}$, solve $x^2 - y^2 = p$, $x^2 + y^2 = \sqrt{p^2 + q^2}$, and choose signs so that $2xy = q$. The two roots need **not** be conjugates.

### Identity principle
A polynomial of degree at most 2 that vanishes at three distinct values of $x$ has all coefficients zero.

### Disguised quadratics
| Form | Substitute | Keep only |
|---|---|---|
| contains $x^2$ and $\lvert x \rvert$ | $t = \lvert x \rvert$ | $t \ge 0$ |
| contains $a^{2x}$ and $a^x$ | $t = a^x$ | $t > 0$ |
| biquadratic in $x^2$ | $t = x^2$ | $t \ge 0$ for real $x$ |
| reciprocal (palindromic) quartic | $t = x + \tfrac1x$ | $\lvert t \rvert \ge 2$ for real $x$ |
| $\sqrt{f(x)} = g(x)$ | square | $g(x) \ge 0$; check every root |

### Word problems
Translate into an equation, solve, then reject roots that are meaningless (negative lengths, speeds or counts).

### Common mistakes
- Dividing by $x$ (or any factor that can vanish) and losing a root.
- Calling $D < 0$ "no solution" instead of "no real solution".
- Assuming the roots of a complex-coefficient quadratic are conjugates.
- Keeping $t$-values that violate the restriction of the substitution.
- Not checking roots after squaring.`,
  practice: [
    {
      key: "quadratic-equations-solving-p1",
      subtopic: "quadratic-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The roots of the equation $x^2 - 4x + 13 = 0$ are:`,
      options: [
        { id: "A", text: md`$2 \pm 3i$` },
        { id: "B", text: md`$-2 \pm 3i$` },
        { id: "C", text: md`$4 \pm 6i$` },
        { id: "D", text: md`$5$ and $-1$` },
      ],
      correct: "A",
      hints: [
        md`Compute the discriminant $D = b^2 - 4ac$ first. Is it positive or negative?`,
        md`$D = 16 - 52 = -36$, so $\sqrt{D} = 6i$. Now use $x = \dfrac{-b \pm \sqrt{D}}{2a}$.`,
      ],
      solution: md`$D = (-4)^2 - 4(1)(13) = 16 - 52 = -36$, so $\sqrt{D} = 6i$.

$$x = \frac{4 \pm 6i}{2} = 2 \pm 3i.$$

Check: sum $= 4$ and product $= 4 + 9 = 13$, matching $-b/a$ and $c/a$. ✓`,
      commonMistakes: [
        md`Using $+b$ instead of $-b$ in the formula, giving $-2 \pm 3i$.`,
        md`Forgetting to divide by $2a$, giving $4 \pm 6i$.`,
        md`Treating $\sqrt{-36}$ as $6$, giving the real values $5$ and $-1$.`,
      ],
    },
    {
      key: "quadratic-equations-solving-p2",
      subtopic: "reducible-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The sum of all real roots of the equation $x\lvert x \rvert - 5x + 6 = 0$ is:`,
      options: [
        { id: "A", text: md`$5$` },
        { id: "B", text: md`$-1$` },
        { id: "C", text: md`$0$` },
        { id: "D", text: md`$4$` },
      ],
      correct: "B",
      hints: [
        md`Split into the cases $x \ge 0$ (where $x\lvert x \rvert = x^2$) and $x < 0$ (where $x\lvert x \rvert = -x^2$).`,
        "Solve each case, and keep only the roots that lie in that case's range.",
      ],
      solution: md`**Case $x \ge 0$:** $x^2 - 5x + 6 = 0$, so $(x - 2)(x - 3) = 0$ and $x = 2$ or $x = 3$. Both are $\ge 0$, so both are kept.

**Case $x < 0$:** $-x^2 - 5x + 6 = 0$, i.e. $x^2 + 5x - 6 = 0$, so $(x + 6)(x - 1) = 0$ and $x = -6$ or $x = 1$. Only $x = -6$ satisfies $x < 0$; reject $x = 1$.

The real roots are $2$, $3$ and $-6$, with sum

$$2 + 3 + (-6) = -1.$$`,
      commonMistakes: [
        md`Solving only the case $x \ge 0$ and answering $5$.`,
        md`Keeping $x = 1$ from the case $x < 0$, giving the sum $0$.`,
        md`Writing the negative case as $-x^2 + 5x + 6 = 0$ (a sign slip), which gives the root $-1$ and the sum $4$.`,
      ],
    },
    {
      key: "quadratic-equations-solving-p3",
      subtopic: "reducible-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`Find the sum of all real values of $x$ satisfying $4^x - 3 \cdot 2^{x+2} + 32 = 0$.`,
      answer: 5,
      hints: [
        md`Write $4^x = (2^x)^2$ and $2^{x+2} = 4 \cdot 2^x$.`,
        md`With $t = 2^x > 0$ the equation becomes $t^2 - 12t + 32 = 0$.`,
      ],
      solution: md`Let $t = 2^x$, so $t > 0$, $4^x = t^2$ and $2^{x+2} = 4t$:

$$t^2 - 12t + 32 = 0 \quad\Longrightarrow\quad (t - 4)(t - 8) = 0 \quad\Longrightarrow\quad t = 4 \ \text{or}\ t = 8.$$

Both are positive, so both give real $x$: $2^x = 4 \Rightarrow x = 2$ and $2^x = 8 \Rightarrow x = 3$.

Sum of the real solutions $= 2 + 3 = 5$.`,
      commonMistakes: [
        md`Answering $12$, the sum of the $t$-values, instead of translating back to $x$.`,
        md`Writing $2^{x+2} = 2^x + 4$ instead of $4 \cdot 2^x$.`,
      ],
    },
    {
      key: "quadratic-equations-solving-p4",
      subtopic: "complex-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`The roots of $z^2 - 3z + (3 - i) = 0$ are:`,
      options: [
        { id: "A", text: md`$2 + i$ and $1 - i$` },
        { id: "B", text: md`$2 - i$ and $1 + i$` },
        { id: "C", text: md`$-2 - i$ and $-1 + i$` },
        { id: "D", text: md`$\dfrac{3 \pm \sqrt{3}\,i}{2}$` },
      ],
      correct: "A",
      hints: [
        md`The discriminant is $D = 9 - 4(3 - i) = -3 + 4i$. Find a complex number whose square is $-3 + 4i$.`,
        md`Try $(1 + 2i)^2$. Then use $z = \dfrac{3 \pm \sqrt{D}}{2}$.`,
      ],
      solution: md`$D = (-3)^2 - 4(3 - i) = 9 - 12 + 4i = -3 + 4i$.

Let $(x + yi)^2 = -3 + 4i$: $x^2 - y^2 = -3$, $x^2 + y^2 = \sqrt{9 + 16} = 5$, so $x^2 = 1$, $y^2 = 4$; since $2xy = 4 > 0$, take $x = 1$, $y = 2$. So $\sqrt{D} = \pm(1 + 2i)$.

$$z = \frac{3 \pm (1 + 2i)}{2} = 2 + i \ \text{or}\ 1 - i.$$

Check: sum $= 3$ ✓; product $= (2 + i)(1 - i) = 2 - 2i + i + 1 = 3 - i$ ✓.`,
      commonMistakes: [
        md`Assuming the roots must be conjugate pairs. In option B the sum is right but the product is $(2 - i)(1 + i) = 3 + i$, not $3 - i$. The conjugate-pair rule needs real coefficients.`,
        md`Ignoring the $-i$ in the constant term and solving $z^2 - 3z + 3 = 0$, which gives option D.`,
      ],
    },
    {
      key: "quadratic-equations-solving-p5",
      subtopic: "reducible-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`The number of distinct real roots of $x^4 - 3x^3 + 4x^2 - 3x + 1 = 0$ is:`,
      options: [
        { id: "A", text: md`$0$` },
        { id: "B", text: md`$1$` },
        { id: "C", text: md`$2$` },
        { id: "D", text: md`$4$` },
      ],
      correct: "B",
      hints: [
        md`The coefficients read the same forwards and backwards. Divide by $x^2$ (note $x = 0$ is not a root).`,
        md`Put $t = x + \dfrac{1}{x}$, so $x^2 + \dfrac{1}{x^2} = t^2 - 2$. For real $x$, which values of $t$ are possible?`,
      ],
      solution: md`$x = 0$ is not a root, so divide by $x^2$:

$$\left(x^2 + \frac{1}{x^2}\right) - 3\left(x + \frac{1}{x}\right) + 4 = 0.$$

With $t = x + \dfrac1x$: $(t^2 - 2) - 3t + 4 = 0$, i.e. $t^2 - 3t + 2 = 0$, so $t = 1$ or $t = 2$.

- $t = 1$: $x^2 - x + 1 = 0$ has $D = -3 < 0$, so no real root. (For real $x \ne 0$, $\lvert x + \tfrac1x \rvert \ge 2$, so $t = 1$ was never possible.)
- $t = 2$: $x^2 - 2x + 1 = 0$, so $x = 1$ (a repeated root).

So the equation has exactly **one** distinct real root, $x = 1$; the other two roots are the non-real $\dfrac{1 \pm i\sqrt{3}}{2}$.`,
      commonMistakes: [
        md`Counting the two $t$-values as two real roots.`,
        "Assuming a quartic with real coefficients has four real roots.",
        md`Forgetting the restriction $\lvert t \rvert \ge 2$ for real $x$.`,
      ],
    },
  ],
};
