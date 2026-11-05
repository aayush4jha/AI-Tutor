import { md, type TopicContent } from "../../../types";

export const fundamentalTheoremOfAlgebra: TopicContent = {
  slug: "fundamental-theorem-of-algebra",
  name: "Fundamental theorem of algebra (statement)",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Statement of fundamental theorem of algebra",
  },
  prerequisites: ["solving-quadratic-equations", "relations-between-roots-and-coefficients"],
  subtopics: [
    { slug: "statement", name: "Statement and consequences" },
    { slug: "multiplicity", name: "Factor theorem and repeated roots" },
    { slug: "conjugate-root-theorem", name: "Real polynomials and conjugate roots" },
  ],
  objectives: [
    "State the fundamental theorem of algebra and deduce that a degree-n polynomial has exactly n complex roots counted with multiplicity.",
    "Use the factor theorem and the derivative test to find and count repeated roots.",
    "Prove that non-real roots of a polynomial with real coefficients occur in conjugate pairs, and deduce that a real polynomial of odd degree has a real root.",
    "Apply the identity principle: a polynomial of degree at most n that vanishes at more than n points is identically zero.",
  ],
  misconceptions: [
    "Reading the theorem as 'every polynomial has a real root': it guarantees complex roots; x² + 1 has no real root.",
    "Counting a repeated root once when the question asks for the number of roots counted with multiplicity (or the reverse).",
    "Applying the conjugate root rule to polynomials with non-real coefficients, where roots need not pair up.",
    "Believing the theorem gives a formula for the roots: it only proves existence, and no general formula in radicals exists from degree 5 onwards.",
  ],
  keyFormulas: [
    { latex: md`p(x) = a_n(x - z_1)(x - z_2)\cdots(x - z_n)`, description: "Complete factorisation over the complex numbers" },
    { latex: md`p(a) = 0 \iff (x - a) \mid p(x)`, description: "Factor theorem" },
    { latex: md`p(a) = p'(a) = 0 \iff (x - a)^2 \mid p(x)`, description: "Test for a repeated (double) root" },
    { latex: md`(x - z)(x - \bar z) = x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2`, description: "Real quadratic factor from a conjugate pair" },
  ],
  lesson: {
    title: "The Fundamental Theorem of Algebra",
    overview: md`We have seen that every quadratic has two complex roots. The fundamental theorem of algebra says the same is true in every degree: a polynomial of degree $n$ has exactly $n$ complex roots, counted with multiplicity. JEE Advanced asks for the statement, not the proof, but its consequences are used constantly: counting roots, building polynomials from given roots, pairing conjugate roots of real polynomials, and proving that an expression is an identity. This lesson states the theorem precisely and develops each of these consequences.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "The statement and what it implies",
        markdown: md`**Fundamental theorem of algebra.** Every polynomial

$$p(x) = a_nx^n + a_{n-1}x^{n-1} + \dots + a_1x + a_0, \qquad n \ge 1,\ a_n \ne 0,$$

with **complex** coefficients (real coefficients included) has at least one root in $\mathbb{C}$.

**From one root to n roots.** If $z_1$ is a root, the factor theorem gives $p(x) = (x - z_1)q(x)$ with $q$ of degree $n - 1$. If $n - 1 \ge 1$, the theorem applies again to $q$. Repeating $n$ times:

$$p(x) = a_n(x - z_1)(x - z_2)\cdots(x - z_n).$$

So a degree-$n$ polynomial has **exactly $n$ roots in $\mathbb{C}$, counted with multiplicity**, and no others (a product of non-zero numbers is non-zero).

**What it does not say.**
- It does not promise a **real** root: $x^2 + 1$ has roots $\pm i$ only.
- It does not give a **formula**. Formulas in radicals exist for degrees 2, 3 and 4, but not in general for degree 5 or higher (the Abel–Ruffini theorem). The theorem is an existence result.

**Consequence: the identity principle.** A non-zero polynomial of degree at most $n$ has at most $n$ roots. So if a polynomial of degree at most $n$ vanishes at $n + 1$ distinct points, all its coefficients are zero. Equivalently, two polynomials of degree at most $n$ that agree at $n + 1$ points are identical.`,
      },
      {
        kind: "concept",
        id: "multiplicity",
        title: "Multiplicity and repeated roots",
        markdown: md`In the factorisation, a root may appear more than once. The **multiplicity** of a root $a$ is the number of times $(x - a)$ appears:

$$p(x) = (x - a)^m g(x), \qquad g(a) \ne 0.$$

For example $x^3(x - 1)^2(x^2 + 4)$ has degree $7$: the root $0$ has multiplicity $3$, the root $1$ has multiplicity $2$, and $\pm 2i$ are simple roots. That makes $3 + 2 + 1 + 1 = 7$ roots counted with multiplicity, but only $4$ **distinct** roots.

**Derivative test for repeated roots.** If $p(x) = (x - a)^2 g(x)$, then

$$p'(x) = 2(x - a)g(x) + (x - a)^2g'(x),$$

so $p'(a) = 0$ as well. Conversely, if $p(a) = 0$ and $p'(a) = 0$, write $p(x) = (x - a)h(x)$; then $p'(a) = h(a) = 0$, so $(x - a)$ divides $h$ too. Hence

$$a \text{ is a root of multiplicity at least } 2 \iff p(a) = 0 \ \text{and}\ p'(a) = 0.$$

More generally, a root of multiplicity $m$ is a root of $p, p', \dots, p^{(m-1)}$ but not of $p^{(m)}$.

**JEE use.** To find when $x^3 - 3x + k = 0$ has a repeated root, solve $p'(x) = 3x^2 - 3 = 0$ (so $x = \pm 1$) and require $p(\pm 1) = 0$: $k = 2$ (double root $1$) or $k = -2$ (double root $-1$).`,
      },
      {
        kind: "concept",
        id: "conjugate-roots",
        title: "Real coefficients: conjugate roots and real factors",
        markdown: md`**Conjugate root theorem.** If $p$ has **real** coefficients and $p(z) = 0$, then $p(\bar z) = 0$.

**Proof.** Conjugation respects sums and products, and $\bar a_k = a_k$ for real coefficients:

$$\overline{p(z)} = \sum \bar a_k\,\bar z^{\,k} = \sum a_k\,\bar z^{\,k} = p(\bar z).$$

Since $p(z) = 0$, its conjugate $p(\bar z)$ is $0$ too. (One can show $z$ and $\bar z$ also have equal multiplicities.)

**Consequences.**
1. A non-real root $z$ and its conjugate give the **real quadratic factor**

$$(x - z)(x - \bar z) = x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2.$$

So every real polynomial factorises over $\mathbb{R}$ into linear factors and quadratic factors with negative discriminant.

2. The non-real roots of a real polynomial come in pairs, so their number is **even**. Hence a real polynomial of **odd** degree has at least one real root. (Graphically: $p(x) \to \pm\infty$ in opposite directions as $x \to \pm\infty$, so the graph must cross the axis.)

3. The rule needs real coefficients. $x^2 - 3ix - 2 = (x - i)(x - 2i)$ has roots $i$ and $2i$ but not $-i$.`,
      },
      {
        kind: "example",
        id: "example-find-all-roots",
        title: "Worked example: all roots from one complex root",
        problem: md`Given that $1 + i$ is a root of $p(x) = x^4 - 2x^3 + 3x^2 - 2x + 2$, find all the roots of $p(x) = 0$.`,
        solution: md`The coefficients are real, so $1 - i$ is also a root. The corresponding real factor is

$$\bigl(x - (1 + i)\bigr)\bigl(x - (1 - i)\bigr) = x^2 - 2x + 2.$$

Divide $p(x)$ by $x^2 - 2x + 2$. Matching coefficients in $p(x) = (x^2 - 2x + 2)(x^2 + mx + n)$:

- $x^3$: $m - 2 = -2$, so $m = 0$;
- constant: $2n = 2$, so $n = 1$;
- check $x^2$: $n - 2m + 2 = 3$ ✓; check $x$: $-2n + 2m = -2$ ✓.

So $p(x) = (x^2 - 2x + 2)(x^2 + 1)$, and the roots are

$$1 + i, \quad 1 - i, \quad i, \quad -i.$$

**Answer:** $x = 1 \pm i,\ \pm i$. All four roots are non-real, as allowed for an even-degree real polynomial, and there are exactly four, as the theorem requires.`,
      },
      {
        kind: "example",
        id: "example-identity",
        title: "Worked example: proving an identity by counting roots",
        problem: md`Let $a$, $b$, $c$ be distinct numbers. Show that for every $x$,

$$\frac{(x - b)(x - c)}{(a - b)(a - c)} + \frac{(x - c)(x - a)}{(b - c)(b - a)} + \frac{(x - a)(x - b)}{(c - a)(c - b)} = 1.$$`,
        solution: md`Let $F(x)$ be the left side minus $1$. Each fraction is a polynomial of degree at most $2$ in $x$, so $F$ has degree at most $2$.

**Evaluate at $x = a$.** The second and third fractions contain the factor $(x - a)$, so they vanish; the first becomes $\dfrac{(a - b)(a - c)}{(a - b)(a - c)} = 1$. So $F(a) = 1 - 1 = 0$.

By the same argument $F(b) = 0$ and $F(c) = 0$.

So $F$, of degree at most $2$, vanishes at three distinct points. By the identity principle, $F$ is the zero polynomial, i.e. the given equation holds for **every** $x$.

**Consequence.** As an equation in $x$, it has infinitely many solutions, even though it looks like a quadratic. (This is Lagrange interpolation: the three fractions are the polynomials that equal $1$ at one of $a, b, c$ and $0$ at the other two.)`,
      },
      {
        kind: "check",
        id: "check-real-roots-count",
        title: "Quick check",
        prompt: md`A polynomial of degree $5$ with real coefficients has $2i$ and $1 - i$ among its roots. What is the number of real roots it has, counted with multiplicity?`,
        options: [
          { id: "A", text: md`$0$` },
          { id: "B", text: md`$1$` },
          { id: "C", text: md`$2$` },
          { id: "D", text: md`$3$` },
        ],
        correctOptionId: "B",
        explanation: md`Real coefficients force $-2i$ and $1 + i$ to be roots as well, giving four non-real roots. The degree is $5$, so exactly one root remains, and it must be real: if it were non-real its conjugate would also be a root, making six roots.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Every non-constant polynomial with complex coefficients has a complex root; hence a degree-$n$ polynomial has exactly $n$ complex roots counted with multiplicity and factorises as $a_n\prod(x - z_k)$.
- The theorem guarantees existence, not real roots and not a formula.
- Identity principle: degree at most $n$ and $n + 1$ distinct roots implies the zero polynomial.
- Multiplicity: $a$ is a repeated root iff $p(a) = p'(a) = 0$.
- Real coefficients: non-real roots pair as $z$, $\bar z$, giving real factors $x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2$; odd degree implies at least one real root.
- With non-real coefficients, conjugate pairing fails.`,
      },
    ],
  },
  notes: md`## Fundamental theorem of algebra

### Statement
Every polynomial of degree $n \ge 1$ with complex coefficients has at least one complex root. Repeated use of the factor theorem gives
$$p(x) = a_n(x - z_1)(x - z_2)\cdots(x - z_n),$$
so there are **exactly $n$ roots in $\mathbb{C}$ counted with multiplicity**.

It is an existence theorem: there is no general formula in radicals for degree $\ge 5$, and it does not promise real roots.

### Factor theorem
$p(a) = 0 \iff (x - a)$ divides $p(x)$. The remainder on dividing $p(x)$ by $(x - a)$ is $p(a)$.

### Multiplicity
$a$ has multiplicity $m$ if $p(x) = (x - a)^m g(x)$ with $g(a) \ne 0$.
- Repeated root test: $p(a) = 0$ and $p'(a) = 0$.
- Multiplicity $m$: $p, p', \dots, p^{(m-1)}$ vanish at $a$, $p^{(m)}$ does not.
- "Distinct roots" ignores multiplicity; "roots counted with multiplicity" always totals the degree.

### Real coefficients
- $p(z) = 0 \Rightarrow p(\bar z) = 0$, because $\overline{p(z)} = p(\bar z)$.
- Pair factor: $(x - z)(x - \bar z) = x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2$.
- The number of non-real roots is even, so odd degree means at least one real root.
- Rational coefficients: surd roots $p \pm \sqrt{q}$ also pair.

### Identity principle
A polynomial of degree at most $n$ with more than $n$ distinct roots is identically zero. Two polynomials of degree at most $n$ agreeing at $n + 1$ points are equal. Used to prove identities such as the Lagrange form
$$\sum \frac{(x - b)(x - c)}{(a - b)(a - c)} = 1.$$

### Building polynomials
Given some roots of a real polynomial, add their conjugates, multiply the factors, and fix the leading coefficient from one extra condition (such as the value $p(0)$).

### Common mistakes
- Assuming a real root must exist for even degree.
- Pairing conjugates when the coefficients are not real.
- Mixing up distinct roots and roots counted with multiplicity.
- Forgetting the leading coefficient when the polynomial is not monic.`,
  practice: [
    {
      key: "quadratic-equations-fta-p1",
      subtopic: "multiplicity",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`How many **distinct** complex roots does the polynomial $x^3(x - 1)^2(x^2 + 4)$ have?`,
      options: [
        { id: "A", text: md`$2$` },
        { id: "B", text: md`$3$` },
        { id: "C", text: md`$4$` },
        { id: "D", text: md`$7$` },
      ],
      correct: "C",
      hints: [
        "List the roots of each factor, including the non-real ones.",
        md`$x^2 + 4 = 0$ gives $x = \pm 2i$.`,
      ],
      solution: md`The roots are $0$ (multiplicity $3$), $1$ (multiplicity $2$), $2i$ and $-2i$ (each simple).

Distinct roots: $0, 1, 2i, -2i$, so there are $4$. Counted with multiplicity there are $3 + 2 + 1 + 1 = 7$, equal to the degree, as the fundamental theorem requires.`,
      commonMistakes: [
        "Answering 7, which counts roots with multiplicity.",
        "Answering 2 by counting only the real roots.",
        md`Taking only $2i$ from $x^2 + 4$ and answering $3$.`,
      ],
    },
    {
      key: "quadratic-equations-fta-p2",
      subtopic: "conjugate-root-theorem",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`If $2 - i$ is a root of $x^3 + ax^2 + bx + 10 = 0$, where $a$ and $b$ are real, then $(a, b)$ equals:`,
      options: [
        { id: "A", text: md`$(-2, -3)$` },
        { id: "B", text: md`$(2, -3)$` },
        { id: "C", text: md`$(-2, 3)$` },
        { id: "D", text: md`$(-6, 13)$` },
      ],
      correct: "A",
      hints: [
        md`The coefficients are real, so $2 + i$ is also a root. Call the third root $r$.`,
        md`Product of the roots of $x^3 + ax^2 + bx + 10$ is $-10$, and $(2 - i)(2 + i) = 5$.`,
      ],
      solution: md`The roots are $2 - i$, $2 + i$ and a real $r$.

- Product: $(2 - i)(2 + i)\,r = 5r = -10$, so $r = -2$.
- Sum: $(2 - i) + (2 + i) + r = 4 - 2 = 2 = -a$, so $a = -2$.
- Pairwise sum: $(2 - i)(2 + i) + r\bigl[(2 - i) + (2 + i)\bigr] = 5 + (-2)(4) = -3 = b$.

So $(a, b) = (-2, -3)$.

Check: $(x^2 - 4x + 5)(x + 2) = x^3 - 2x^2 - 3x + 10$ ✓.`,
      commonMistakes: [
        md`Taking the product of roots as $+10$, giving $r = 2$ and then $(a, b) = (-6, 13)$.`,
        md`Writing $a$ as the sum of roots rather than minus the sum, giving $(2, -3)$.`,
      ],
    },
    {
      key: "quadratic-equations-fta-p3",
      subtopic: "multiplicity",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`Find the positive value of $k$ for which the equation $x^3 - 3x + k = 0$ has a repeated root.`,
      answer: 2,
      hints: [
        md`A repeated root $a$ satisfies both $p(a) = 0$ and $p'(a) = 0$.`,
        md`$p'(x) = 3x^2 - 3 = 0$ gives $x = \pm 1$. Substitute each into $p(x) = 0$.`,
      ],
      solution: md`Let $p(x) = x^3 - 3x + k$. A repeated root $a$ must satisfy $p'(a) = 3a^2 - 3 = 0$, so $a = 1$ or $a = -1$.

- $a = 1$: $p(1) = 1 - 3 + k = 0$, so $k = 2$.
- $a = -1$: $p(-1) = -1 + 3 + k = 0$, so $k = -2$.

The positive value is $k = 2$. Check: $x^3 - 3x + 2 = (x - 1)^2(x + 2)$, with the double root $1$ ✓.`,
      commonMistakes: [
        "Answering with the repeated root (1) instead of the value of k.",
        md`Solving only $p'(x) = 0$ without imposing $p(a) = 0$.`,
      ],
    },
    {
      key: "quadratic-equations-fta-p4",
      subtopic: "conjugate-root-theorem",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A monic polynomial $p(x)$ of degree $4$ with real coefficients has $1 + 2i$ and $3 - i$ as roots. The value of $p(1)$ is:`,
      options: [
        { id: "A", text: md`$20$` },
        { id: "B", text: md`$40$` },
        { id: "C", text: md`$-20$` },
        { id: "D", text: md`$50$` },
      ],
      correct: "A",
      hints: [
        md`Real coefficients: $1 - 2i$ and $3 + i$ are roots too, so all four roots are known.`,
        md`Use $(x - z)(x - \bar z) = x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2$ for each pair.`,
      ],
      solution: md`The four roots are $1 \pm 2i$ and $3 \pm i$. Since $p$ is monic,

$$p(x) = (x^2 - 2x + 5)(x^2 - 6x + 10),$$

using $\lvert 1 + 2i \rvert^2 = 5$ and $\lvert 3 - i \rvert^2 = 10$. Then

$$p(1) = (1 - 2 + 5)(1 - 6 + 10) = 4 \times 5 = 20.$$`,
      commonMistakes: [
        md`Using $x^2 + 2x + 5$ for the first pair (sign error in $-2\,\mathrm{Re}(z)$), which gives $8 \times 5 = 40$.`,
        md`Using $1 - 4 = -3$ as $\lvert 1 + 2i \rvert^2$, giving the factor $x^2 - 2x - 3$ and $p(1) = -20$.`,
        md`Reporting $p(0) = 50$, the product of the roots, instead of $p(1)$.`,
      ],
    },
    {
      key: "quadratic-equations-fta-p5",
      subtopic: "statement",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: md`Every polynomial of degree $n \ge 1$ with complex coefficients has exactly $n$ complex roots, counted with multiplicity.` },
        { id: "B", text: md`Every polynomial of even degree with real coefficients has at least one real root.` },
        { id: "C", text: md`If $p(x)$ has real coefficients and $p(2 + 3i) = 0$, then $x^2 - 4x + 13$ divides $p(x)$.` },
        { id: "D", text: md`Every cubic polynomial with complex coefficients has at least one real root.` },
      ],
      correct: ["A", "C"],
      hints: [
        md`Test B and D with simple counterexamples such as $x^2 + 1$ and $(x - i)^3$.`,
        md`For C, use the conjugate root theorem and expand $(x - 2 - 3i)(x - 2 + 3i)$.`,
      ],
      solution: md`- **A — correct.** This is the fundamental theorem of algebra together with repeated use of the factor theorem.
- **B — incorrect.** $x^2 + 1$ has real coefficients and even degree, but its roots $\pm i$ are not real.
- **C — correct.** Real coefficients give $p(2 - 3i) = 0$ as well. The two distinct roots give the factors $(x - 2 - 3i)$ and $(x - 2 + 3i)$, whose product is $x^2 - 4x + 13$, so it divides $p(x)$.
- **D — incorrect.** The odd-degree argument needs real coefficients. For example $(x - i)^3$ is a cubic whose only root, $i$, is not real.`,
      commonMistakes: [
        "Marking D by applying the odd-degree rule to polynomials with non-real coefficients.",
        "Marking B by confusing 'complex root' with 'real root' in the theorem's statement.",
      ],
    },
  ],
};
