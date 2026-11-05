import { md, type TopicContent } from "../../../types";

export const algebraOfComplexNumbers: TopicContent = {
  slug: "algebra-of-complex-numbers",
  name: "Algebra of complex numbers and conjugates",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "algebra of complex numbers",
    jee_advanced: "Algebra of complex numbers, addition, multiplication, conjugation",
  },
  prerequisites: ["complex-numbers-as-ordered-pairs"],
  subtopics: [
    { slug: "operations", name: "Addition, subtraction and multiplication" },
    { slug: "conjugate", name: "The conjugate and its properties" },
    { slug: "division", name: "Division and the reciprocal" },
    { slug: "square-roots", name: "Square roots of a complex number" },
  ],
  objectives: [
    "Add, subtract, multiply and divide complex numbers in the form a + ib, rationalising a denominator with its conjugate.",
    "Prove and apply the properties of the conjugate, including the conjugate of a sum, product and quotient, and z·z̄ = a² + b².",
    "Use the tests z = z̄ (real) and z = −z̄ (purely imaginary) to solve equations in z and z̄.",
    "Find both square roots of a complex number by equating real and imaginary parts.",
  ],
  misconceptions: [
    "Dividing part by part: (a + ib)/(c + id) is not a/c + i(b/d). Multiply the numerator and the denominator by c − id instead.",
    "Believing z·z̄ = a² − b², or that it can be negative. In fact z·z̄ = a² + b², a non-negative real number.",
    "Writing the conjugate of iz as i·z̄. The conjugate of i is −i, so the conjugate of iz is −i·z̄.",
    "Listing four square roots by taking every sign combination of x and y. The condition 2xy = b fixes the relative sign, leaving exactly two roots, negatives of each other.",
  ],
  keyFormulas: [
    { latex: md`\bar z = a - ib \quad \text{for } z = a + ib`, description: "Conjugate" },
    { latex: md`z + \bar z = 2\operatorname{Re} z, \qquad z - \bar z = 2i\operatorname{Im} z`, description: "Real and imaginary parts from z and its conjugate" },
    { latex: md`z\bar z = a^2 + b^2`, description: "Product with the conjugate is real and non-negative" },
    { latex: md`\overline{z_1 \pm z_2} = \bar z_1 \pm \bar z_2, \quad \overline{z_1 z_2} = \bar z_1\, \bar z_2, \quad \overline{\left(\tfrac{z_1}{z_2}\right)} = \tfrac{\bar z_1}{\bar z_2}`, description: "Conjugation respects all four operations" },
    { latex: md`\frac{1}{z} = \frac{\bar z}{z \bar z} = \frac{a - ib}{a^2 + b^2}`, description: "Reciprocal of a non-zero complex number" },
    { latex: md`z \in \mathbb{R} \iff z = \bar z, \qquad z \text{ purely imaginary} \iff z = -\bar z,\ z \ne 0`, description: "Tests for real and purely imaginary numbers" },
  ],
  lesson: {
    title: "Algebra of Complex Numbers and Conjugates",
    overview: md`Complex numbers can be added, subtracted, multiplied and divided, and all the usual laws of algebra survive. The key new tool is the **conjugate** $\bar z$: multiplying $z$ by $\bar z$ always gives a non-negative real number, which is what makes division possible, and conjugation passes through sums, products and quotients. In this lesson you will practise the four operations, prove the conjugate rules, use them to test whether a number is real, and find square roots of complex numbers by equating parts.`,
    sections: [
      {
        kind: "concept",
        id: "operations",
        title: "Addition, subtraction and multiplication",
        markdown: md`For $z_1 = a + ib$ and $z_2 = c + id$ (with $a, b, c, d$ real):

$$z_1 \pm z_2 = (a \pm c) + i(b \pm d), \qquad z_1 z_2 = (ac - bd) + i(ad + bc).$$

Multiplication is ordinary expansion followed by $i^2 = -1$. These operations obey the same laws as real numbers:

- **commutative:** $z_1 + z_2 = z_2 + z_1$ and $z_1 z_2 = z_2 z_1$;
- **associative:** $(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$, and the same for products;
- **distributive:** $z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3$;
- **identities and inverses:** $0$ and $1$ are the identities; $-z = -a - ib$; and every $z \ne 0$ has a reciprocal (shown below).

Because these laws hold, every algebraic identity you know for reals stays true: $(z_1 + z_2)^2 = z_1^2 + 2z_1 z_2 + z_2^2$, $z_1^2 - z_2^2 = (z_1 - z_2)(z_1 + z_2)$, the binomial theorem, and so on. Three small results are worth memorising because they appear everywhere:

$$(1 + i)^2 = 1 + 2i + i^2 = 2i, \qquad (1 - i)^2 = -2i, \qquad \frac{1 + i}{1 - i} = i.$$

(For the last one, multiply top and bottom by $1 + i$: $\dfrac{(1 + i)^2}{(1 - i)(1 + i)} = \dfrac{2i}{2} = i$.) So, for example, $(1 + i)^{8} = (2i)^4 = 16$ without any long multiplication.

What does **not** survive is ordering (no $<$ between complex numbers) and the rule $\sqrt{x}\sqrt{y} = \sqrt{xy}$.`,
      },
      {
        kind: "concept",
        id: "conjugate",
        title: "The conjugate and its properties",
        markdown: md`The **conjugate** of $z = a + ib$ is $\bar z = a - ib$: the same real part, the opposite imaginary part. For example $\overline{3 - 2i} = 3 + 2i$, $\bar i = -i$, and $\bar 5 = 5$.

**Basic identities.** Adding and subtracting $z$ and $\bar z$:

$$z + \bar z = 2a = 2\operatorname{Re} z, \qquad z - \bar z = 2ib = 2i\operatorname{Im} z,$$

$$z\,\bar z = (a + ib)(a - ib) = a^2 - i^2 b^2 = a^2 + b^2.$$

So $z\bar z$ is **real and non-negative**, and it is $0$ only when $z = 0$. Also $\overline{\bar z} = z$.

**Conjugation passes through the operations.** For $z_1 = a + ib$, $z_2 = c + id$:

- $\overline{z_1 + z_2} = (a + c) - i(b + d) = \bar z_1 + \bar z_2$, and similarly for differences;
- $\overline{z_1 z_2} = \overline{(ac - bd) + i(ad + bc)} = (ac - bd) - i(ad + bc)$, while $\bar z_1 \bar z_2 = (a - ib)(c - id) = (ac - bd) - i(ad + bc)$. They agree, so $\overline{z_1 z_2} = \bar z_1 \bar z_2$;
- from the product rule, $\overline{z^n} = (\bar z)^n$ and $\overline{(z_1 / z_2)} = \bar z_1 / \bar z_2$ for $z_2 \ne 0$.

**Tests for real and imaginary numbers.** From $z - \bar z = 2i\operatorname{Im} z$ and $z + \bar z = 2\operatorname{Re} z$:

$$z \text{ is real} \iff z = \bar z, \qquad z \text{ is purely imaginary} \iff z = -\bar z \ (z \ne 0).$$

These tests are often faster than expanding into $a + ib$: to show an expression $w$ is real, compute $\bar w$ using the rules above and show it equals $w$.

**A consequence for polynomials.** If $P(x) = a_n x^n + \dots + a_1 x + a_0$ has **real** coefficients, then taking conjugates of $P(z) = 0$ gives $a_n \bar z^n + \dots + a_0 = 0$, that is, $P(\bar z) = 0$. So the non-real roots of a real polynomial come in conjugate pairs. This is why a quadratic with real coefficients and negative discriminant has roots $p \pm iq$.`,
      },
      {
        kind: "concept",
        id: "division",
        title: "Division and the reciprocal",
        markdown: md`To divide by $c + id$, multiply the numerator and the denominator by the conjugate $c - id$. The denominator becomes the real number $c^2 + d^2$:

$$\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{(c + id)(c - id)} = \frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}.$$

Do not memorise this formula; just remember to multiply by the conjugate. In particular the **reciprocal** of $z = a + ib \ne 0$ is

$$\frac{1}{z} = \frac{\bar z}{z\bar z} = \frac{a - ib}{a^2 + b^2}.$$

For example, $\dfrac{1}{i} = \dfrac{-i}{1} = -i$, matching $i^{-1} = -i$ from the powers of $i$.

**Example.**

$$\frac{3 + 4i}{1 - 2i} = \frac{(3 + 4i)(1 + 2i)}{1^2 + 2^2} = \frac{3 + 6i + 4i + 8i^2}{5} = \frac{-5 + 10i}{5} = -1 + 2i.$$

Check by multiplying back: $(-1 + 2i)(1 - 2i) = -1 + 2i + 2i - 4i^2 = 3 + 4i$. ✓`,
      },
      {
        kind: "example",
        id: "example-square-root",
        title: "Worked example: the square roots of −15 − 8i",
        problem: md`Find all complex numbers $z$ with $z^2 = -15 - 8i$.`,
        solution: md`Let $z = x + iy$ with $x, y$ real. Then $z^2 = (x^2 - y^2) + 2ixy$, so equating parts:

$$x^2 - y^2 = -15, \qquad 2xy = -8.$$

A third equation makes this easy. Since $z^2 \bar z^2 = (z \bar z)^2$, we have $(x^2 + y^2)^2 = (-15)^2 + (-8)^2 = 289$, so (as $x^2 + y^2 \ge 0$)

$$x^2 + y^2 = 17.$$

Adding and subtracting with the first equation: $2x^2 = 2$ and $2y^2 = 32$, so $x^2 = 1$ and $y^2 = 16$, giving $x = \pm 1$, $y = \pm 4$.

Now use $2xy = -8 < 0$: $x$ and $y$ must have **opposite** signs. So $(x, y) = (1, -4)$ or $(-1, 4)$:

$$z = \pm(1 - 4i).$$

**Check:** $(1 - 4i)^2 = 1 - 8i + 16i^2 = -15 - 8i$. ✓

There are exactly **two** square roots, and they are negatives of each other. In general, the square roots of $a + ib$ are

$$\pm\left(\sqrt{\frac{\sqrt{a^2 + b^2} + a}{2}} + i\,\sigma\sqrt{\frac{\sqrt{a^2 + b^2} - a}{2}}\right),$$

where $\sigma = 1$ if $b > 0$ and $\sigma = -1$ if $b < 0$.`,
      },
      {
        kind: "example",
        id: "example-z-and-conjugate",
        title: "Worked example: an equation in z and its conjugate",
        problem: md`Find all complex numbers $z$ satisfying $z^2 + \bar z = 0$.`,
        solution: md`The equation mixes $z$ and $\bar z$, so it is not a polynomial equation in $z$. Write $z = x + iy$ with $x, y$ real:

$$(x^2 - y^2 + 2ixy) + (x - iy) = 0 \quad\Longrightarrow\quad (x^2 - y^2 + x) + i(2xy - y) = 0.$$

Equate both parts to zero:

$$x^2 - y^2 + x = 0, \qquad y(2x - 1) = 0.$$

**Case $y = 0$:** $x^2 + x = 0$, so $x = 0$ or $x = -1$. This gives $z = 0$ and $z = -1$.

**Case $x = \tfrac12$:** $\tfrac14 - y^2 + \tfrac12 = 0$, so $y^2 = \tfrac34$ and $y = \pm\dfrac{\sqrt3}{2}$. This gives $z = \dfrac12 \pm \dfrac{\sqrt3}{2}i$.

**Answer:** four solutions, $z = 0,\ -1,\ \dfrac{1}{2} + \dfrac{\sqrt3}{2}i,\ \dfrac{1}{2} - \dfrac{\sqrt3}{2}i$.

Check one: for $z = \tfrac12 + \tfrac{\sqrt3}{2}i$, $z^2 = \tfrac14 - \tfrac34 + \tfrac{\sqrt3}{2}i = -\tfrac12 + \tfrac{\sqrt3}{2}i$, and $\bar z = \tfrac12 - \tfrac{\sqrt3}{2}i$; the sum is $0$. ✓

Notice that a "degree-2" equation has **four** solutions here. That is not a contradiction: an equation involving $\bar z$ is not a polynomial in $z$, so the rule "degree $n$ means $n$ roots" does not apply.`,
      },
      {
        kind: "check",
        id: "check-conjugate-of-iz",
        title: "Quick check",
        prompt: md`If $z = 2 - 3i$, then $\overline{iz}$ equals:`,
        options: [
          { id: "A", text: md`$3 + 2i$` },
          { id: "B", text: md`$3 - 2i$` },
          { id: "C", text: md`$-3 - 2i$` },
          { id: "D", text: md`$-3 + 2i$` },
        ],
        correctOptionId: "B",
        explanation: md`$iz = i(2 - 3i) = 2i - 3i^2 = 3 + 2i$, so $\overline{iz} = 3 - 2i$. Using the product rule instead: $\overline{iz} = \bar i\,\bar z = (-i)(2 + 3i) = -2i - 3i^2 = 3 - 2i$. Option A is $iz$ itself, before conjugating; option D is $i\bar z$, which wrongly keeps $i$ unchanged.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Add and multiply as in ordinary algebra with $i^2 = -1$; all the usual laws and identities hold.
- Useful facts: $(1 + i)^2 = 2i$, $(1 - i)^2 = -2i$, $\dfrac{1 + i}{1 - i} = i$.
- Conjugate $\bar z = a - ib$; $z + \bar z = 2\operatorname{Re} z$, $z - \bar z = 2i\operatorname{Im} z$, $z\bar z = a^2 + b^2 \ge 0$.
- Conjugation passes through $+$, $-$, $\times$, $\div$ and powers; remember $\bar i = -i$.
- $z$ is real $\iff z = \bar z$; $z$ is purely imaginary $\iff z = -\bar z$ (with $z \ne 0$).
- Divide by multiplying the numerator and the denominator by the conjugate of the denominator.
- Square roots: solve $x^2 - y^2 = a$, $x^2 + y^2 = \sqrt{a^2 + b^2}$, and fix the relative sign of $x$ and $y$ from $2xy = b$. There are exactly two roots, $\pm(x + iy)$.
- Equations that involve $\bar z$: substitute $z = x + iy$ and equate parts.`,
      },
    ],
  },
  notes: md`## Algebra of complex numbers and conjugates

### Operations
For $z_1 = a + ib$, $z_2 = c + id$:
- $z_1 \pm z_2 = (a \pm c) + i(b \pm d)$
- $z_1 z_2 = (ac - bd) + i(ad + bc)$
- $\dfrac{z_1}{z_2} = \dfrac{z_1 \bar z_2}{z_2 \bar z_2} = \dfrac{(ac + bd) + i(bc - ad)}{c^2 + d^2}$, for $z_2 \ne 0$

The commutative, associative and distributive laws hold, so every real algebraic identity carries over. Useful: $(1 \pm i)^2 = \pm 2i$, $\dfrac{1 + i}{1 - i} = i$, $\dfrac{1}{i} = -i$.

### The conjugate
$\bar z = a - ib$.
- $z + \bar z = 2\operatorname{Re} z$, $\ z - \bar z = 2i\operatorname{Im} z$, $\ \overline{\bar z} = z$
- $z\bar z = a^2 + b^2$, real and $\ge 0$; zero only for $z = 0$
- $\overline{z_1 \pm z_2} = \bar z_1 \pm \bar z_2$, $\ \overline{z_1 z_2} = \bar z_1 \bar z_2$, $\ \overline{z_1/z_2} = \bar z_1/\bar z_2$, $\ \overline{z^n} = \bar z^{\,n}$
- $z$ real $\iff z = \bar z$; $z$ purely imaginary $\iff z = -\bar z$, $z \ne 0$
- If a polynomial has real coefficients and $P(z) = 0$, then $P(\bar z) = 0$: non-real roots come in conjugate pairs.

### Square roots of a + ib
Put $(x + iy)^2 = a + ib$:
$$x^2 - y^2 = a, \qquad x^2 + y^2 = \sqrt{a^2 + b^2}, \qquad 2xy = b.$$
Solve the first two for $x^2$ and $y^2$; choose signs so that $xy$ has the sign of $b$. The two roots are $\pm(x + iy)$.

### Equations in z and z̄
Substitute $z = x + iy$ and equate real and imaginary parts. Such equations can have more solutions than their apparent degree, because they are not polynomials in $z$.

### Common mistakes
- Dividing componentwise.
- Forgetting $\bar i = -i$ when conjugating a product containing $i$.
- Taking all four sign choices in a square root.
- Writing $z\bar z = a^2 - b^2$.
- Treating an equation with $\bar z$ as a polynomial with a fixed number of roots.`,
  practice: [
    {
      key: "complex-numbers-algebra-p1",
      subtopic: "division",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The value of $\dfrac{4 + 7i}{2 + i}$ is:`,
      options: [
        { id: "A", text: md`$3 + 2i$` },
        { id: "B", text: md`$2 + 7i$` },
        { id: "C", text: md`$\dfrac{1 + 18i}{5}$` },
        { id: "D", text: md`$\dfrac{1 + 10i}{5}$` },
      ],
      correct: "A",
      hints: [
        md`Multiply the numerator and the denominator by the conjugate of $2 + i$.`,
        md`$(2 + i)(2 - i) = 5$. Expand $(4 + 7i)(2 - i)$ carefully, using $i^2 = -1$.`,
      ],
      solution: md`$$\frac{4 + 7i}{2 + i} = \frac{(4 + 7i)(2 - i)}{(2 + i)(2 - i)} = \frac{8 - 4i + 14i - 7i^2}{4 + 1} = \frac{15 + 10i}{5} = 3 + 2i.$$

Check: $(3 + 2i)(2 + i) = 6 + 3i + 4i + 2i^2 = 4 + 7i$. ✓`,
      commonMistakes: [
        md`Dividing part by part, $\tfrac{4}{2} + i\tfrac{7}{1}$ (option B).`,
        md`Multiplying by $2 + i$ instead of its conjugate (option C).`,
        md`Taking $i^2 = +1$ in the expansion (option D).`,
      ],
    },
    {
      key: "complex-numbers-algebra-p2",
      subtopic: "conjugate",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The complex number $z$ satisfies $z + 2\bar z = 6 - 4i$. Then $z$ equals:`,
      options: [
        { id: "A", text: md`$2 - 4i$` },
        { id: "B", text: md`$2 + 4i$` },
        { id: "C", text: md`$2 - \dfrac{4}{3}i$` },
        { id: "D", text: md`$2 + \dfrac{4}{3}i$` },
      ],
      correct: "B",
      hints: [
        md`Write $z = x + iy$, so $\bar z = x - iy$.`,
        md`The left side becomes $3x - iy$. Equate it with $6 - 4i$.`,
      ],
      solution: md`Let $z = x + iy$ with $x, y$ real. Then

$$z + 2\bar z = (x + iy) + 2(x - iy) = 3x - iy.$$

Equating with $6 - 4i$: $3x = 6$ and $-y = -4$, so $x = 2$ and $y = 4$.

$$z = 2 + 4i.$$

Check: $(2 + 4i) + 2(2 - 4i) = 6 - 4i$. ✓`,
      commonMistakes: [
        md`Treating $\bar z$ as $z$, giving $3z = 6 - 4i$ and option C.`,
        md`Dropping the minus sign on $-iy$ and reading off $y = -4$ (option A).`,
      ],
    },
    {
      key: "complex-numbers-algebra-p3",
      subtopic: "square-roots",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The square roots of $7 - 24i$ are:`,
      options: [
        { id: "A", text: md`$\pm(4 + 3i)$` },
        { id: "B", text: md`$\pm(3 - 4i)$` },
        { id: "C", text: md`$\pm(3 + 4i)$` },
        { id: "D", text: md`$\pm(4 - 3i)$` },
      ],
      correct: "D",
      hints: [
        md`Let $(x + iy)^2 = 7 - 24i$. You get $x^2 - y^2 = 7$ and $2xy = -24$.`,
        md`Also $x^2 + y^2 = \sqrt{7^2 + 24^2} = 25$. The sign of $2xy$ tells you whether $x$ and $y$ have the same sign.`,
      ],
      solution: md`Let $(x + iy)^2 = 7 - 24i$ with $x, y$ real:

$$x^2 - y^2 = 7, \qquad 2xy = -24, \qquad x^2 + y^2 = \sqrt{49 + 576} = 25.$$

So $x^2 = 16$ and $y^2 = 9$. Since $xy = -12 < 0$, $x$ and $y$ have opposite signs: $(x, y) = (4, -3)$ or $(-4, 3)$.

$$\sqrt{7 - 24i} = \pm(4 - 3i).$$

Check: $(4 - 3i)^2 = 16 - 24i + 9i^2 = 7 - 24i$. ✓`,
      commonMistakes: [
        md`Ignoring the sign of $2xy$ (option A squares to $7 + 24i$).`,
        md`Swapping $x^2$ and $y^2$ (option B squares to $-7 - 24i$).`,
      ],
    },
    {
      key: "complex-numbers-algebra-p4",
      subtopic: "division",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`The real numbers $a$ and $b$ satisfy

$$\frac{a}{1 + i} + \frac{b}{1 - 2i} = 2 + i.$$

Find $ab$.`,
      answer: 10,
      hints: [
        md`Rationalise each fraction: $\dfrac{1}{1 + i} = \dfrac{1 - i}{2}$ and $\dfrac{1}{1 - 2i} = \dfrac{1 + 2i}{5}$.`,
        md`Equate real parts: $\dfrac{a}{2} + \dfrac{b}{5} = 2$. Equate imaginary parts: $-\dfrac{a}{2} + \dfrac{2b}{5} = 1$.`,
      ],
      solution: md`Rationalising,

$$\frac{a(1 - i)}{2} + \frac{b(1 + 2i)}{5} = 2 + i.$$

Since $a$ and $b$ are real, equate parts:

$$\text{real: } \frac{a}{2} + \frac{b}{5} = 2, \qquad \text{imaginary: } -\frac{a}{2} + \frac{2b}{5} = 1.$$

Adding the two equations: $\dfrac{3b}{5} = 3$, so $b = 5$. Then $\dfrac{a}{2} = 2 - 1 = 1$, so $a = 2$.

Check: $\dfrac{2}{1 + i} = 1 - i$ and $\dfrac{5}{1 - 2i} = 1 + 2i$; the sum is $2 + i$. ✓

$$ab = 2 \times 5 = 10.$$`,
      commonMistakes: [
        md`Writing $\dfrac{1}{1 - 2i} = \dfrac{1 + 2i}{3}$, using $1 - 4$ instead of $1 + 4$ in the denominator.`,
        md`Equating parts before rationalising, as if $\dfrac{a}{1 + i}$ had real part $a$.`,
      ],
    },
    {
      key: "complex-numbers-algebra-p5",
      subtopic: "conjugate",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Two complex numbers $z_1$ and $z_2$ are such that both $z_1 + z_2$ and $z_1 z_2$ are real. Which of the following must be true?`,
      options: [
        { id: "A", text: md`$z_1$ and $z_2$ are both real.` },
        { id: "B", text: md`$z_2 = \bar z_1$.` },
        { id: "C", text: md`Either $z_1$ and $z_2$ are both real, or $z_2 = \bar z_1$.` },
        { id: "D", text: md`$z_1 = z_2$.` },
      ],
      correct: "C",
      hints: [
        md`$z_1$ and $z_2$ are the roots of $t^2 - (z_1 + z_2)t + z_1 z_2 = 0$. What kind of coefficients does this quadratic have?`,
        "The non-real roots of a polynomial with real coefficients come in conjugate pairs.",
      ],
      solution: md`Let $s = z_1 + z_2$ and $p = z_1 z_2$, both real. Then $z_1$ and $z_2$ are exactly the two roots of

$$t^2 - st + p = 0,$$

because $(t - z_1)(t - z_2) = t^2 - (z_1 + z_2)t + z_1 z_2$. This quadratic has **real** coefficients, so:

- if $s^2 - 4p \ge 0$, both roots are real;
- if $s^2 - 4p < 0$, the roots are a non-real conjugate pair, so $z_2 = \bar z_1$.

Hence C must be true. The other options can fail:

- A fails for $z_1 = 1 + i$, $z_2 = 1 - i$ (sum $2$, product $2$).
- B fails for $z_1 = 1$, $z_2 = 2$ (sum $3$, product $2$, but $\bar z_1 = 1 \ne 2$).
- D fails for both of these examples.`,
      alternativeSolution: md`Direct proof. Since $z_1 + z_2$ is real, $\operatorname{Im} z_2 = -\operatorname{Im} z_1$; write $z_1 = a + ib$ and $z_2 = c - ib$. Then $\operatorname{Im}(z_1 z_2) = -ab + bc = b(c - a) = 0$. So $b = 0$ (both numbers real) or $c = a$ (then $z_2 = a - ib = \bar z_1$).`,
      commonMistakes: [
        "Choosing A or B: each describes one of the two possible cases, but neither is forced.",
      ],
    },
  ],
};
