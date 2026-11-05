import { md, type TopicContent } from "../../../types";

export const cubeRootsOfUnity: TopicContent = {
  slug: "cube-roots-of-unity",
  name: "Cube roots of unity",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "cube roots of unity",
  },
  prerequisites: ["algebra-of-complex-numbers", "argand-plane-and-polar-form"],
  subtopics: [
    { slug: "finding-the-roots", name: "Finding the cube roots of unity" },
    { slug: "properties-of-omega", name: "Properties of ω" },
    { slug: "factorisation-and-evaluation", name: "Factorisation, divisibility and evaluation" },
  ],
  objectives: [
    "Derive the three cube roots of unity algebraically and in polar form, and locate them on the unit circle.",
    "Prove and apply ω³ = 1, 1 + ω + ω² = 0 and ω̄ = ω² = 1/ω.",
    "Evaluate expressions in ω by reducing powers modulo 3, including sums such as 1 + ωⁿ + ω²ⁿ.",
    "Factorise expressions such as a² + b² + c² − ab − bc − ca using ω, and test divisibility of a polynomial by x² + x + 1.",
  ],
  misconceptions: [
    "Thinking 1 + ωⁿ + ω²ⁿ = 0 for every n. It is 0 when n is not a multiple of 3, but 3 when n is a multiple of 3.",
    "Writing ω̄ = −ω or ω² = −ω. In fact ω̄ = ω² = 1/ω, and −ω = 1 + ω².",
    "Reducing powers of ω modulo 4 (as for i) instead of modulo 3.",
    "Assuming a result must change when ω is replaced by ω². Any expression symmetric in ω and ω² has the same value for either non-real cube root.",
  ],
  keyFormulas: [
    { latex: md`\omega = \frac{-1 + i\sqrt3}{2} = e^{2\pi i/3}, \qquad \omega^2 = \frac{-1 - i\sqrt3}{2} = e^{-2\pi i/3}`, description: "The non-real cube roots of unity" },
    { latex: md`\omega^3 = 1, \qquad 1 + \omega + \omega^2 = 0`, description: "The two defining identities" },
    { latex: md`\bar\omega = \omega^2 = \frac{1}{\omega}, \qquad \lvert\omega\rvert = 1`, description: "Conjugate and reciprocal" },
    { latex: md`1 + \omega^n + \omega^{2n} = \begin{cases} 3, & 3 \mid n \\ 0, & 3 \nmid n \end{cases}`, description: "Sum of the nth powers of the three cube roots" },
    { latex: md`x^2 + x + 1 = (x - \omega)(x - \omega^2)`, description: "Factorisation over the complex numbers" },
    { latex: md`a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)`, description: "Cubic identity factorised with ω" },
  ],
  lesson: {
    title: "Cube Roots of Unity",
    overview: md`The equation $z^3 = 1$ has one real root, $1$, and two complex ones, usually called $\omega$ and $\omega^2$. These numbers satisfy two short identities, $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$, and with them you can simplify large powers, factorise symmetric expressions, and test whether a polynomial is divisible by $x^2 + x + 1$ without long division. Geometrically, the three roots are the corners of an equilateral triangle inscribed in the unit circle, which links this topic to the geometry of the next one.`,
    sections: [
      {
        kind: "concept",
        id: "finding-the-roots",
        title: "Finding the cube roots of unity",
        markdown: md`**Algebraically.** Factorise $z^3 - 1 = 0$:

$$(z - 1)(z^2 + z + 1) = 0.$$

So $z = 1$, or $z^2 + z + 1 = 0$, which by the quadratic formula gives

$$z = \frac{-1 \pm \sqrt{1 - 4}}{2} = \frac{-1 \pm i\sqrt3}{2}.$$

**In polar form.** Write $z = re^{i\theta}$. Then $z^3 = r^3e^{3i\theta} = 1 = 1\cdot e^{2\pi ik}$. Comparing moduli, $r^3 = 1$, so $r = 1$; comparing angles, $3\theta = 2\pi k$, so $\theta = \dfrac{2\pi k}{3}$. The values $k = 0, 1, 2$ give three different points, and every other $k$ repeats one of them:

$$1, \qquad e^{2\pi i/3} = \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} = \frac{-1 + i\sqrt3}{2}, \qquad e^{4\pi i/3} = \frac{-1 - i\sqrt3}{2}.$$

**Notation.** Call $\omega = e^{2\pi i/3} = \dfrac{-1 + i\sqrt3}{2}$. Then $\omega^2 = e^{4\pi i/3}$ is the third root, so the cube roots of unity are $1$, $\omega$, $\omega^2$. Either non-real root can be called $\omega$: the square of each is the other, since $(\omega^2)^2 = \omega^4 = \omega$.

**Geometry.** All three roots lie on the unit circle $|z| = 1$, spaced $\dfrac{2\pi}{3}$ (that is, $120^\circ$) apart. So they are the vertices of an **equilateral triangle** inscribed in the unit circle, with centroid at the origin. Its side is $|1 - \omega| = \left|\dfrac{3}{2} - \dfrac{\sqrt3}{2}i\right| = \sqrt{\dfrac{9}{4} + \dfrac{3}{4}} = \sqrt3$.

**Cube roots of any number.** If $a$ is one cube root of $c$, then all three are $a$, $a\omega$, $a\omega^2$, because $(a\omega)^3 = a^3\omega^3 = c$. For example, the cube roots of $-8$ are $-2$, $-2\omega = 1 - i\sqrt3$ and $-2\omega^2 = 1 + i\sqrt3$.`,
      },
      {
        kind: "concept",
        id: "properties-of-omega",
        title: "Properties of ω",
        markdown: md`**The two key identities.**

$$\omega^3 = 1, \qquad 1 + \omega + \omega^2 = 0.$$

The first holds by definition. For the second: $\omega$ is a root of $z^2 + z + 1 = 0$, so $\omega^2 + \omega + 1 = 0$. (Alternatively, $1$, $\omega$, $\omega^2$ are the three roots of $z^3 - 0\cdot z^2 + 0\cdot z - 1 = 0$, and the sum of the roots is minus the coefficient of $z^2$, which is $0$.)

**Consequences.**

- **Reciprocal and conjugate:** $\dfrac{1}{\omega} = \dfrac{\omega^3}{\omega} = \omega^2$. Since $|\omega| = 1$, also $\bar\omega = \dfrac{1}{\omega} = \omega^2$. So $\bar\omega = \omega^2$ and $\overline{\omega^2} = \omega$.
- **Rearrangements of $1 + \omega + \omega^2 = 0$:** $1 + \omega = -\omega^2$, $\ 1 + \omega^2 = -\omega$, $\ \omega + \omega^2 = -1$.
- **Products:** $(1 - \omega)(1 - \omega^2) = 1 - \omega - \omega^2 + \omega^3 = 2 - (\omega + \omega^2) = 3$, and $\omega\cdot\omega^2 = 1$.
- **Difference:** for $\omega = e^{2\pi i/3}$, $\omega - \omega^2 = i\sqrt3$.

**Reducing powers.** Since $\omega^3 = 1$, $\omega^n$ depends only on $n \bmod 3$:

$$\omega^{3k} = 1, \qquad \omega^{3k + 1} = \omega, \qquad \omega^{3k + 2} = \omega^2.$$

This works for negative exponents too: $\omega^{-1} = \omega^2$, $\omega^{-2} = \omega$. For example, $\omega^{100} = \omega^{99}\omega = \omega$.

**Sums of nth powers.** For an integer $n$, let $S_n = 1 + \omega^n + \omega^{2n}$.

- If $3 \mid n$, every term is $1$, so $S_n = 3$.
- If $3 \nmid n$, then $\omega^n$ is $\omega$ or $\omega^2$, and $\omega^{2n}$ is the other one, so $S_n = 1 + \omega + \omega^2 = 0$.

A neat way to see this: $S_n$ is the sum of the $n$th powers of the three cube roots of unity, a geometric series $\dfrac{1 - \omega^{3n}}{1 - \omega^n} = 0$ whenever $\omega^n \ne 1$.

**Symmetric expressions.** The two non-real roots are conjugates, and they play symmetric roles. If an expression is unchanged when $\omega$ and $\omega^2$ are swapped (such as $\omega^{2026} + \omega^{4052}$ or $(a + b\omega)(a + b\omega^2)$), its value is the same whichever root you call $\omega$, and it is real when $a$ and $b$ are real.`,
      },
      {
        kind: "concept",
        id: "factorisation-and-evaluation",
        title: "Factorisation and divisibility",
        markdown: md`**Factorisations.** Since the roots of $x^2 + x + 1$ are $\omega$ and $\omega^2$,

$$x^2 + x + 1 = (x - \omega)(x - \omega^2), \qquad x^3 - 1 = (x - 1)(x - \omega)(x - \omega^2).$$

Replacing $x$ by $\dfrac{a}{b}$ (or $-\dfrac{a}{b}$) and clearing denominators gives

$$a^2 + ab + b^2 = (a - b\omega)(a - b\omega^2), \qquad a^3 + b^3 = (a + b)(a + b\omega)(a + b\omega^2).$$

Expanding $(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$ and using $\omega^3 = 1$ and $\omega + \omega^2 = -1$:

$$a^2 + b^2 + c^2 + ab(\omega + \omega^2) + bc(\omega + \omega^2) + ca(\omega + \omega^2) = a^2 + b^2 + c^2 - ab - bc - ca.$$

Multiplying by $a + b + c$ gives the identity

$$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega).$$

Because $a + b\omega^2 + c\omega$ is the conjugate of $a + b\omega + c\omega^2$ when $a$, $b$, $c$ are real, this also gives

$$|a + b\omega + c\omega^2|^2 = a^2 + b^2 + c^2 - ab - bc - ca \qquad (a, b, c \text{ real}).$$

**Divisibility by $x^2 + x + 1$.** A polynomial $P(x)$ is divisible by $x^2 + x + 1 = (x - \omega)(x - \omega^2)$ exactly when $P(\omega) = 0$ and $P(\omega^2) = 0$. If $P$ has **real** coefficients, $P(\omega^2) = P(\bar\omega) = \overline{P(\omega)}$, so checking $P(\omega) = 0$ is enough.

**Remainders.** More generally, the remainder when $P(x)$ is divided by $x^2 + x + 1$ is a linear polynomial $px + q$ with

$$P(\omega) = p\omega + q, \qquad P(\omega^2) = p\omega^2 + q.$$

Reducing the exponents in $P$ modulo $3$ makes $P(\omega)$ easy to compute.`,
      },
      {
        kind: "example",
        id: "example-remainder",
        title: "Worked example: a remainder without long division",
        problem: md`Find the remainder when $P(x) = x^{2026} + x^{1001} + 5$ is divided by $x^2 + x + 1$.`,
        solution: md`Write $P(x) = (x^2 + x + 1)Q(x) + (px + q)$. Substituting the roots $\omega$ and $\omega^2$ of $x^2 + x + 1$ kills the first term:

$$P(\omega) = p\omega + q, \qquad P(\omega^2) = p\omega^2 + q.$$

**Reduce the exponents modulo 3.** $2026 = 3 \times 675 + 1$ and $1001 = 3 \times 333 + 2$. So

$$P(\omega) = \omega^{2026} + \omega^{1001} + 5 = \omega + \omega^2 + 5 = -1 + 5 = 4.$$

For $\omega^2$: $(\omega^2)^{2026} = \omega^{4052}$ with $4052 = 3 \times 1350 + 2$, and $(\omega^2)^{1001} = \omega^{2002}$ with $2002 = 3 \times 667 + 1$. So

$$P(\omega^2) = \omega^2 + \omega + 5 = 4.$$

**Solve for $p$ and $q$.** Subtracting, $p(\omega - \omega^2) = 0$. Since $\omega \ne \omega^2$, $p = 0$, and then $q = 4$.

**Answer:** the remainder is $4$.

(Since $P$ has real coefficients, the second computation was guaranteed to give $\overline{4} = 4$; doing it anyway is a useful check.)`,
      },
      {
        kind: "example",
        id: "example-sum",
        title: "Worked example: a sum involving ω",
        problem: md`Let $\omega$ be a non-real cube root of unity. Evaluate

$$S = \sum_{k=1}^{10}\left(k + \omega^k\right)\left(k + \omega^{2k}\right).$$`,
        solution: md`**Simplify one term.** Expanding, and using $\omega^{3k} = 1$:

$$(k + \omega^k)(k + \omega^{2k}) = k^2 + k\left(\omega^k + \omega^{2k}\right) + 1.$$

**The bracket.** $\omega^k + \omega^{2k} = S_k - 1$, where $S_k = 1 + \omega^k + \omega^{2k}$. So

$$\omega^k + \omega^{2k} = \begin{cases} 2, & 3 \mid k, \\ -1, & 3 \nmid k. \end{cases}$$

**Add up.** Over $k = 1, \dots, 10$:

- $\displaystyle\sum k^2 = \frac{10 \cdot 11 \cdot 21}{6} = 385$, and the $+1$ terms give $10$.
- The multiples of $3$ are $k = 3, 6, 9$, with sum $18$; they contribute $2 \times 18 = 36$.
- The other $k$ have sum $55 - 18 = 37$; they contribute $-37$.

$$S = 385 + 10 + 36 - 37 = 394.$$

**Answer:** $S = 394$, a real number, as expected since each term is symmetric in $\omega$ and $\omega^2$.`,
      },
      {
        kind: "check",
        id: "check-sum-of-powers",
        title: "Quick check",
        prompt: md`If $\omega$ is a non-real cube root of unity, then $1 + \omega^{2025} + \omega^{4050}$ equals:`,
        options: [
          { id: "A", text: md`$0$` },
          { id: "B", text: md`$3$` },
          { id: "C", text: md`$1$` },
          { id: "D", text: md`$-1$` },
        ],
        correctOptionId: "B",
        explanation: md`$2025 = 3 \times 675$ is a multiple of $3$, so $\omega^{2025} = 1$ and $\omega^{4050} = (\omega^{2025})^2 = 1$. The sum is $1 + 1 + 1 = 3$. The identity $1 + \omega^n + \omega^{2n} = 0$ holds only when $3$ does not divide $n$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- The cube roots of unity are $1$, $\omega = \dfrac{-1 + i\sqrt3}{2} = e^{2\pi i/3}$ and $\omega^2 = \dfrac{-1 - i\sqrt3}{2}$: the vertices of an equilateral triangle of side $\sqrt3$ on the unit circle.
- $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$; hence $\bar\omega = \omega^2 = 1/\omega$, $1 + \omega = -\omega^2$, $(1 - \omega)(1 - \omega^2) = 3$.
- Reduce powers of $\omega$ modulo $3$, including negative powers.
- $1 + \omega^n + \omega^{2n}$ is $3$ if $3 \mid n$ and $0$ otherwise.
- The cube roots of $c$ are $a$, $a\omega$, $a\omega^2$, where $a$ is any one cube root.
- $a^2 + b^2 + c^2 - ab - bc - ca = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$, and for real $a, b, c$ it equals $|a + b\omega + c\omega^2|^2$.
- $P(x)$ is divisible by $x^2 + x + 1$ iff $P(\omega) = 0$ (for real coefficients); for a remainder $px + q$, use $P(\omega) = p\omega + q$ and $P(\omega^2) = p\omega^2 + q$.`,
      },
    ],
  },
  notes: md`## Cube roots of unity

### The roots
$z^3 = 1 \iff (z - 1)(z^2 + z + 1) = 0$, so the roots are
$$1, \qquad \omega = \frac{-1 + i\sqrt3}{2} = e^{2\pi i/3}, \qquad \omega^2 = \frac{-1 - i\sqrt3}{2} = e^{4\pi i/3}.$$
They lie on $|z| = 1$, $120^\circ$ apart: an equilateral triangle of side $\sqrt3$ with centroid $O$. Either non-real root may be called $\omega$; the other is then $\omega^2$.

### Identities
- $\omega^3 = 1$, $\ 1 + \omega + \omega^2 = 0$
- $\bar\omega = \omega^2 = \omega^{-1}$, $\ |\omega| = 1$
- $1 + \omega = -\omega^2$, $\ 1 + \omega^2 = -\omega$, $\ \omega + \omega^2 = -1$
- $(1 - \omega)(1 - \omega^2) = 3$, $\ \omega - \omega^2 = i\sqrt3$ (for $\omega = e^{2\pi i/3}$)
- $\omega^n$ depends on $n \bmod 3$: $\omega^{3k} = 1$, $\omega^{3k+1} = \omega$, $\omega^{3k+2} = \omega^2$
- $1 + \omega^n + \omega^{2n} = 3$ if $3 \mid n$, else $0$

### Factorisations
- $x^2 + x + 1 = (x - \omega)(x - \omega^2)$; $\ x^3 - 1 = (x - 1)(x - \omega)(x - \omega^2)$
- $a^2 + ab + b^2 = (a - b\omega)(a - b\omega^2)$; $\ a^3 + b^3 = (a + b)(a + b\omega)(a + b\omega^2)$
- $a^2 + b^2 + c^2 - ab - bc - ca = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$
- $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$
- For real $a, b, c$: $|a + b\omega + c\omega^2|^2 = a^2 + b^2 + c^2 - ab - bc - ca$

### Divisibility and remainders
- $x^2 + x + 1$ divides $P(x)$ iff $P(\omega) = P(\omega^2) = 0$; for real coefficients, $P(\omega) = 0$ suffices.
- Remainder $px + q$ on division by $x^2 + x + 1$: solve $P(\omega) = p\omega + q$, $P(\omega^2) = p\omega^2 + q$.
- $x^{2n} + x^n + 1$ is divisible by $x^2 + x + 1$ iff $3 \nmid n$.

### Cube roots of other numbers
If $a^3 = c$, the cube roots of $c$ are $a$, $a\omega$, $a\omega^2$.

### Common mistakes
- Using $1 + \omega^n + \omega^{2n} = 0$ when $3 \mid n$.
- Reducing exponents modulo 4 instead of 3.
- Writing $\bar\omega = -\omega$.
- Expanding long products directly instead of using $1 + \omega = -\omega^2$.`,
  practice: [
    {
      key: "complex-numbers-cuberoots-p1",
      subtopic: "properties-of-omega",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $\omega$ is a non-real cube root of unity, then $(3 + 3\omega + 5\omega^2)^6$ equals:`,
      options: [
        { id: "A", text: md`$64$` },
        { id: "B", text: md`$64\omega$` },
        { id: "C", text: md`$64\omega^2$` },
        { id: "D", text: md`$-64$` },
      ],
      correct: "A",
      hints: [
        md`Split off a multiple of $1 + \omega + \omega^2$.`,
        md`$3 + 3\omega + 5\omega^2 = 3(1 + \omega + \omega^2) + 2\omega^2 = 2\omega^2$.`,
      ],
      solution: md`Since $1 + \omega + \omega^2 = 0$,

$$3 + 3\omega + 5\omega^2 = 3(1 + \omega + \omega^2) + 2\omega^2 = 2\omega^2.$$

Then

$$(2\omega^2)^6 = 64\,\omega^{12} = 64\,(\omega^3)^4 = 64.$$`,
      commonMistakes: [
        md`Reducing $\omega^{12}$ incorrectly to $\omega^2$ or $\omega$ (options B and C); $12$ is a multiple of $3$.`,
      ],
    },
    {
      key: "complex-numbers-cuberoots-p2",
      subtopic: "properties-of-omega",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $\omega \ne 1$ is a cube root of unity, then $(1 - \omega)(1 - \omega^2)$ equals:`,
      options: [
        { id: "A", text: md`$0$` },
        { id: "B", text: md`$1$` },
        { id: "C", text: md`$3$` },
        { id: "D", text: md`$-3$` },
      ],
      correct: "C",
      hints: [
        "Expand the product and use ω³ = 1.",
        md`You will need $\omega + \omega^2 = -1$.`,
      ],
      solution: md`$$(1 - \omega)(1 - \omega^2) = 1 - \omega^2 - \omega + \omega^3 = 1 + 1 - (\omega + \omega^2) = 2 - (-1) = 3.$$

Another view: $1 - \omega$ and $1 - \omega^2$ are conjugates, so the product is $|1 - \omega|^2$, the square of the side of the equilateral triangle formed by the cube roots of unity: $(\sqrt3)^2 = 3$.`,
      commonMistakes: [
        md`Using $\omega + \omega^2 = +1$, which gives $1$ (option B).`,
        md`Forgetting the $\omega^3$ term, giving $1 - (\omega + \omega^2) = 2$, or making a sign error that gives $-3$.`,
      ],
    },
    {
      key: "complex-numbers-cuberoots-p3",
      subtopic: "factorisation-and-evaluation",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`If $\omega$ is a non-real cube root of unity, find $|2 + 5\omega + 3\omega^2|^2$.`,
      answer: 7,
      hints: [
        md`For real $a, b, c$: $|a + b\omega + c\omega^2|^2 = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$, since $\bar\omega = \omega^2$.`,
        md`That product equals $a^2 + b^2 + c^2 - ab - bc - ca$.`,
      ],
      solution: md`Since $a = 2$, $b = 5$, $c = 3$ are real and $\bar\omega = \omega^2$, the conjugate of $a + b\omega + c\omega^2$ is $a + b\omega^2 + c\omega$. So

$$|a + b\omega + c\omega^2|^2 = (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega) = a^2 + b^2 + c^2 - ab - bc - ca.$$

Substituting,

$$4 + 25 + 9 - 10 - 15 - 6 = 7.$$

**Check directly.** $2 + 5\omega + 3\omega^2 = 2(1 + \omega + \omega^2) + 3\omega + \omega^2 = 3\omega + \omega^2$. With $\omega = \dfrac{-1 + i\sqrt3}{2}$, this is $\dfrac{-3 + 3i\sqrt3 - 1 - i\sqrt3}{2} = -2 + i\sqrt3$, and $|-2 + i\sqrt3|^2 = 4 + 3 = 7$. ✓`,
      commonMistakes: [
        md`Using $a^2 + b^2 + c^2 + ab + bc + ca$ (the signs come from $\omega + \omega^2 = -1$).`,
        md`Treating $|a + b\omega + c\omega^2|$ as $|a| + |b| + |c|$.`,
      ],
    },
    {
      key: "complex-numbers-cuberoots-p4",
      subtopic: "finding-the-roots",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The three roots of $z^3 = -8$ are:`,
      options: [
        { id: "A", text: md`$2,\ -1 + i\sqrt3,\ -1 - i\sqrt3$` },
        { id: "B", text: md`$-2,\ -1 + i\sqrt3,\ -1 - i\sqrt3$` },
        { id: "C", text: md`$-2,\ 1 + i\sqrt3,\ 1 - i\sqrt3$` },
        { id: "D", text: md`$-2,\ 2i,\ -2i$` },
      ],
      correct: "C",
      hints: [
        md`One real cube root of $-8$ is $-2$. The other two are $-2\omega$ and $-2\omega^2$.`,
        md`$-2\omega = -2\cdot\dfrac{-1 + i\sqrt3}{2}$.`,
      ],
      solution: md`Since $(-2)^3 = -8$, the roots are $-2$, $-2\omega$ and $-2\omega^2$:

$$-2\omega = -2\cdot\frac{-1 + i\sqrt3}{2} = 1 - i\sqrt3, \qquad -2\omega^2 = -2\cdot\frac{-1 - i\sqrt3}{2} = 1 + i\sqrt3.$$

So the roots are $-2$, $1 + i\sqrt3$, $1 - i\sqrt3$.

Check: $1 + i\sqrt3 = 2e^{i\pi/3}$, so $(1 + i\sqrt3)^3 = 8e^{i\pi} = -8$. ✓ Also the three roots add to $0$, as the roots of $z^3 + 8 = 0$ must.`,
      commonMistakes: [
        md`Giving the roots of $z^3 = 8$ (option A).`,
        md`Multiplying $\omega$ by $+2$ instead of $-2$ (option B): $(2\omega)^3 = 8$, not $-8$.`,
      ],
    },
    {
      key: "complex-numbers-cuberoots-p5",
      subtopic: "factorisation-and-evaluation",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`Which of the following polynomials is/are divisible by $x^2 + x + 1$?`,
      options: [
        { id: "A", text: md`$x^{2026} + x^{1013} + 1$` },
        { id: "B", text: md`$x^{4050} + x^{2025} + 1$` },
        { id: "C", text: md`$x^5 + x^4 + 1$` },
        { id: "D", text: md`$(x + 1)^6 - x^6 - 1$` },
      ],
      correct: ["A", "C"],
      hints: [
        md`Each polynomial has real coefficients, so it is divisible by $x^2 + x + 1$ exactly when it vanishes at $x = \omega$.`,
        md`Reduce exponents modulo $3$. For D, use $\omega + 1 = -\omega^2$.`,
      ],
      solution: md`All four have real coefficients, so test $P(\omega) = 0$.

- **A — divisible.** $2026 = 3 \times 675 + 1$ and $1013 = 3 \times 337 + 2$, so $P(\omega) = \omega + \omega^2 + 1 = 0$.
- **B — not divisible.** $4050$ and $2025$ are multiples of $3$, so $P(\omega) = 1 + 1 + 1 = 3 \ne 0$.
- **C — divisible.** $\omega^5 = \omega^2$ and $\omega^4 = \omega$, so $P(\omega) = \omega^2 + \omega + 1 = 0$.
- **D — not divisible.** $(\omega + 1)^6 = (-\omega^2)^6 = \omega^{12} = 1$ and $\omega^6 = 1$, so $P(\omega) = 1 - 1 - 1 = -1 \ne 0$.

(A and B are both of the form $x^{2n} + x^n + 1$, which is divisible by $x^2 + x + 1$ exactly when $3 \nmid n$: here $n = 1013$ and $n = 2025$.)`,
      commonMistakes: [
        md`Assuming every polynomial of the form $x^{2n} + x^n + 1$ is divisible (marking B).`,
        md`Expanding $(x + 1)^6$ instead of substituting $x = \omega$ and using $1 + \omega = -\omega^2$.`,
      ],
    },
  ],
};
