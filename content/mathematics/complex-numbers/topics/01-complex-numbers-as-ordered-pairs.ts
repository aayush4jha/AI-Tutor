import { md, type TopicContent } from "../../../types";

export const complexNumbersAsOrderedPairs: TopicContent = {
  slug: "complex-numbers-as-ordered-pairs",
  name: "Complex numbers: ordered pairs and a + ib",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Complex numbers as ordered pairs of reals, Representation of complex numbers in the form a + ib",
    jee_advanced: "(implied by) Algebra of complex numbers",
  },
  prerequisites: [],
  subtopics: [
    { slug: "ordered-pairs", name: "Complex numbers as ordered pairs of reals" },
    { slug: "powers-of-i", name: "The imaginary unit and powers of i" },
    { slug: "equality", name: "Real part, imaginary part and equality" },
  ],
  objectives: [
    "Define a complex number as an ordered pair of real numbers with rules for addition and multiplication, and show that (0, 1)(0, 1) = (−1, 0).",
    "Convert between the ordered-pair form (a, b) and the form a + ib, and identify the real and imaginary parts.",
    "Evaluate any integer power of i using the cycle of four, and avoid the √(−a)·√(−b) trap.",
    "Solve equations involving complex numbers by equating real parts and imaginary parts.",
  ],
  misconceptions: [
    "Writing √(−4)·√(−9) = √36 = 6. The rule √x·√y = √(xy) holds only when x and y are not both negative; here the product is (2i)(3i) = −6.",
    "Taking the imaginary part of a + ib to be ib. The imaginary part is the real number b.",
    "Comparing complex numbers with < or >, as in 3 + 2i > 1 + i. Complex numbers cannot be ordered in a way that is consistent with multiplication.",
    "Equating real and imaginary parts when the unknowns are not known to be real. The method needs every unknown to be real.",
  ],
  keyFormulas: [
    { latex: md`(a, b) + (c, d) = (a + c,\ b + d)`, description: "Addition of ordered pairs" },
    { latex: md`(a, b)(c, d) = (ac - bd,\ ad + bc)`, description: "Multiplication of ordered pairs" },
    { latex: md`i = (0, 1), \quad i^2 = -1`, description: "The imaginary unit" },
    { latex: md`i^{4k} = 1,\ i^{4k+1} = i,\ i^{4k+2} = -1,\ i^{4k+3} = -i`, description: "Powers of i repeat with period 4 (k any integer)" },
    { latex: md`a + ib = c + id \iff a = c \text{ and } b = d`, description: "Equality of complex numbers (a, b, c, d real)" },
    { latex: md`\sqrt{-a} = i\sqrt{a}\quad (a > 0)`, description: "Square root of a negative real number" },
  ],
  lesson: {
    title: "Complex Numbers: Ordered Pairs and a + ib",
    overview: md`The equation $x^2 + 1 = 0$ has no real solution, because the square of a real number is never negative. Complex numbers extend the real numbers so that it does. In this lesson you will see the clean modern definition (a complex number is an ordered pair of reals with a special multiplication rule), why that definition produces a number $i$ with $i^2 = -1$, how it becomes the familiar form $a + ib$, how powers of $i$ cycle, and how to solve equations by comparing real and imaginary parts.`,
    sections: [
      {
        kind: "concept",
        id: "ordered-pairs",
        title: "Complex numbers as ordered pairs",
        markdown: md`We want a number system that contains the reals, obeys the usual laws of algebra, and contains a square root of $-1$. Hamilton's construction does this with nothing more than pairs of real numbers.

**Definition.** A complex number is an ordered pair $(a, b)$ of real numbers. Two pairs are equal when both entries agree. Addition and multiplication are defined by

$$(a, b) + (c, d) = (a + c,\ b + d),$$

$$(a, b)\,(c, d) = (ac - bd,\ ad + bc).$$

Addition is the obvious one. The multiplication rule looks strange, but it is exactly what makes the system work.

**The reals sit inside.** Pairs of the form $(a, 0)$ behave like real numbers:

$$(a, 0) + (c, 0) = (a + c, 0), \qquad (a, 0)(c, 0) = (ac - 0,\ 0 + 0) = (ac, 0).$$

So we may identify $(a, 0)$ with the real number $a$. In particular $(0, 0)$ is $0$ and $(1, 0)$ is $1$: you can check that $(1, 0)(c, d) = (c, d)$.

**A square root of $-1$.** Let $i = (0, 1)$. Then

$$i^2 = (0, 1)(0, 1) = (0 \cdot 0 - 1 \cdot 1,\ 0 \cdot 1 + 1 \cdot 0) = (-1, 0) = -1.$$

**From pairs to $a + ib$.** Any pair splits as

$$(a, b) = (a, 0) + (0, b) = (a, 0) + (b, 0)(0, 1) = a + b\,i.$$

(Check the middle step: $(b, 0)(0, 1) = (0 - 0,\ b + 0) = (0, b)$.) So the ordered pair $(a, b)$ and the expression $a + ib$ are the same object written two ways. From now on we write $z = a + ib$ and multiply by ordinary algebra, replacing $i^2$ by $-1$:

$$(a + ib)(c + id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc),$$

which is the pair rule again.

**Vocabulary.** For $z = a + ib$ with $a, b$ real:

- $a = \operatorname{Re} z$ is the **real part** and $b = \operatorname{Im} z$ is the **imaginary part**. Both are real numbers.
- $z$ is **purely real** if $b = 0$ and **purely imaginary** if $a = 0$ and $b \ne 0$.
- The set of all complex numbers is written $\mathbb{C}$; it contains $\mathbb{R}$.`,
      },
      {
        kind: "concept",
        id: "powers-of-i",
        title: "Powers of i and square roots of negative numbers",
        markdown: md`Multiplying by $i$ again and again gives a cycle of length four:

$$i^1 = i, \quad i^2 = -1, \quad i^3 = i^2 \cdot i = -i, \quad i^4 = (i^2)^2 = 1, \quad i^5 = i, \ \dots$$

So $i^n$ depends only on the remainder when $n$ is divided by $4$:

| $n$ | $4k$ | $4k + 1$ | $4k + 2$ | $4k + 3$ |
|---|---|---|---|---|
| $i^n$ | $1$ | $i$ | $-1$ | $-i$ |

This holds for negative $n$ too. Since $i \cdot (-i) = -i^2 = 1$, we get $i^{-1} = -i$, and then, for example, $i^{-35} = i^{-36} \cdot i = (i^4)^{-9} \cdot i = i$. The quickest rule: write $n = 4k + r$ with $r \in \{0, 1, 2, 3\}$, even when $n$ is negative.

**Four consecutive powers add to zero.** For any integer $n$,

$$i^n + i^{n+1} + i^{n+2} + i^{n+3} = i^n(1 + i - 1 - i) = 0.$$

So in a long sum of consecutive powers, whole blocks of four cancel, and only the leftover terms matter.

**Square roots of negative reals.** For $a > 0$ we define $\sqrt{-a} = i\sqrt{a}$; for example $\sqrt{-9} = 3i$. Squaring checks it: $(3i)^2 = 9i^2 = -9$.

**The trap.** The rule $\sqrt{x}\,\sqrt{y} = \sqrt{xy}$ is true for $x, y \ge 0$ but **fails when both are negative**:

$$\sqrt{-4}\,\sqrt{-9} = (2i)(3i) = 6i^2 = -6, \qquad \text{whereas} \qquad \sqrt{(-4)(-9)} = \sqrt{36} = 6.$$

Always convert each $\sqrt{-a}$ into $i\sqrt{a}$ **first**, then multiply or divide. Ignoring this gives the famous false "proof" $1 = \sqrt{1} = \sqrt{(-1)(-1)} = \sqrt{-1}\,\sqrt{-1} = i^2 = -1$.`,
      },
      {
        kind: "example",
        id: "example-powers",
        title: "Worked example: powers of i",
        problem: md`Evaluate (a) $i^{135}$, (b) $i^{-35}$, (c) $S = 1 + i + i^2 + i^3 + \dots + i^{2026}$.`,
        solution: md`**(a)** $135 = 4 \times 33 + 3$, so $i^{135} = i^3 = -i$.

**(b)** $-35 = 4 \times (-9) + 1$, so $i^{-35} = i^1 = i$.

Check: $i^{-35} \cdot i^{35} = 1$, and $i^{35} = i^{4 \times 8 + 3} = -i$; indeed $i \cdot (-i) = -i^2 = 1$. ✓

**(c)** The sum runs from $i^0$ to $i^{2026}$, which is $2027$ terms. Since $2027 = 4 \times 506 + 3$, the first $2024$ terms ($i^0$ to $i^{2023}$) form $506$ complete blocks of four, each adding to $0$. Three terms are left:

$$S = i^{2024} + i^{2025} + i^{2026} = 1 + i + (-1) = i.$$

Check with the geometric-series formula: $S = \dfrac{1 - i^{2027}}{1 - i} = \dfrac{1 - (-i)}{1 - i} = \dfrac{1 + i}{1 - i}$. Multiplying top and bottom by $1 + i$ gives $\dfrac{(1 + i)^2}{2} = \dfrac{2i}{2} = i$. ✓

**Answer:** (a) $-i$, (b) $i$, (c) $S = i$.`,
      },
      {
        kind: "concept",
        id: "equality-and-order",
        title: "Equality, equating parts, and why there is no order",
        markdown: md`**Equality.** Since $a + ib$ is just the pair $(a, b)$, two complex numbers are equal exactly when their real parts are equal **and** their imaginary parts are equal:

$$a + ib = c + id \iff a = c \text{ and } b = d \qquad (a, b, c, d \in \mathbb{R}).$$

In particular $a + ib = 0$ means $a = 0$ and $b = 0$. Why is this true in the $a + ib$ notation? If $a + ib = c + id$, then $a - c = i(d - b)$. If $d \ne b$, this says $i = \dfrac{a - c}{d - b}$ is real, which is impossible because no real number squares to $-1$. So $d = b$, and then $a = c$.

**Equating parts.** One complex equation is therefore **two** real equations. This is the main tool for finding unknown real numbers: expand both sides into the form (real) $+ i$(real) and compare. The method only works when every unknown is known to be real; if an unknown $z$ may be complex, first write $z = x + iy$ with $x, y$ real.

**No ordering.** For real numbers, sums and products of positive numbers are positive, and the square of every non-zero number is positive. Suppose some ordering of $\mathbb{C}$ kept these rules. Since $i \ne 0$, its square $i^2 = -1$ would be positive, and so would $1^2 = 1$; then their sum $(-1) + 1 = 0$ would be positive, a contradiction. So a statement like $2 + 3i > 1 + i$ has no meaning. Inequalities in this chapter are always between **real** quantities, such as real parts, imaginary parts or (later) moduli.`,
      },
      {
        kind: "example",
        id: "example-equating-parts",
        title: "Worked example: equating real and imaginary parts",
        problem: md`Find the real numbers $x$ and $y$ such that $(x + iy)(2 - 3i) = 4 + i$.`,
        solution: md`Expand the left side, using $i^2 = -1$:

$$(x + iy)(2 - 3i) = 2x - 3ix + 2iy - 3i^2 y = (2x + 3y) + i(2y - 3x).$$

Since $x$ and $y$ are real, equate real parts and imaginary parts with $4 + i$:

$$2x + 3y = 4, \qquad -3x + 2y = 1.$$

Multiply the first equation by $2$ and the second by $3$, then subtract to eliminate $y$:

$$4x + 6y = 8, \qquad -9x + 6y = 3 \quad\Longrightarrow\quad 13x = 5 \quad\Longrightarrow\quad x = \frac{5}{13}.$$

Then $3y = 4 - \dfrac{10}{13} = \dfrac{42}{13}$, so $y = \dfrac{14}{13}$.

**Check:** $\left(\tfrac{5}{13} + \tfrac{14}{13}i\right)(2 - 3i) = \dfrac{(10 + 42) + i(-15 + 28)}{13} = \dfrac{52 + 13i}{13} = 4 + i$. ✓

**Answer:** $x = \dfrac{5}{13}$, $y = \dfrac{14}{13}$.`,
      },
      {
        kind: "check",
        id: "check-root-trap",
        title: "Quick check",
        prompt: md`What is the value of $\sqrt{-16} \times \sqrt{-25}$?`,
        options: [
          { id: "A", text: md`$20$` },
          { id: "B", text: md`$-20$` },
          { id: "C", text: md`$20i$` },
          { id: "D", text: md`$-20i$` },
        ],
        correctOptionId: "B",
        explanation: md`Convert each root first: $\sqrt{-16} = 4i$ and $\sqrt{-25} = 5i$. Then $(4i)(5i) = 20i^2 = -20$. The answer $20$ comes from writing $\sqrt{(-16)(-25)} = \sqrt{400}$, which uses the rule $\sqrt{x}\sqrt{y} = \sqrt{xy}$ where it does not hold (both numbers negative).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A complex number is an ordered pair $(a, b)$ of reals with $(a, b) + (c, d) = (a + c, b + d)$ and $(a, b)(c, d) = (ac - bd, ad + bc)$.
- $(a, 0)$ is identified with the real $a$; $i = (0, 1)$ satisfies $i^2 = -1$; and $(a, b) = a + ib$.
- $\operatorname{Re} z = a$ and $\operatorname{Im} z = b$ are both **real**.
- Powers of $i$ repeat with period $4$: $1, i, -1, -i$. Any four consecutive powers add to $0$.
- $\sqrt{-a} = i\sqrt{a}$ for $a > 0$. Convert before multiplying: $\sqrt{-a}\,\sqrt{-b} = -\sqrt{ab}$.
- $a + ib = c + id$ means $a = c$ and $b = d$, so one complex equation gives two real equations (when the unknowns are real).
- Complex numbers cannot be ordered; only real quantities are compared with $<$ and $>$.`,
      },
    ],
  },
  notes: md`## Complex numbers: ordered pairs and a + ib

### Definition
A complex number is an ordered pair $(a, b)$ of real numbers, with
$$(a, b) + (c, d) = (a + c,\ b + d), \qquad (a, b)(c, d) = (ac - bd,\ ad + bc).$$
The pair $(a, 0)$ is the real number $a$. The pair $i = (0, 1)$ satisfies $i^2 = (-1, 0) = -1$, and every pair can be written $(a, b) = a + ib$.

### Parts
For $z = a + ib$ with $a, b$ real: $\operatorname{Re} z = a$, $\operatorname{Im} z = b$ (a real number, not $ib$).
- Purely real: $\operatorname{Im} z = 0$.
- Purely imaginary: $\operatorname{Re} z = 0$ and $\operatorname{Im} z \ne 0$.

### Powers of i
| $n \bmod 4$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $i^n$ | $1$ | $i$ | $-1$ | $-i$ |

- Works for negative $n$ as well: $i^{-1} = -i$, $i^{-2} = -1$, $i^{-3} = i$.
- $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$ for every integer $n$.
- For a long sum of consecutive powers, remove complete blocks of four and add the leftover terms.

### Square roots of negative reals
$\sqrt{-a} = i\sqrt{a}$ for $a > 0$. The rule $\sqrt{x}\sqrt{y} = \sqrt{xy}$ fails when $x < 0$ and $y < 0$:
$$\sqrt{-a}\,\sqrt{-b} = (i\sqrt a)(i\sqrt b) = -\sqrt{ab}.$$

### Equality
$a + ib = c + id \iff a = c$ and $b = d$ (all real). One complex equation gives two real equations. Write any complex unknown as $x + iy$ first.

### Order
There is no order on $\mathbb{C}$ compatible with multiplication: if there were, $i^2 = -1$ and $1^2 = 1$ would both be positive, so $0 = -1 + 1$ would be positive. Never write $z_1 < z_2$ for non-real numbers.

### Common mistakes
- $\sqrt{-4}\sqrt{-9} = 6$ (wrong; it is $-6$).
- Calling $ib$ the imaginary part of $a + ib$.
- Reducing $i^n$ by $n \bmod 2$ or $n \bmod 3$ instead of $n \bmod 4$.
- Forgetting the $i^0 = 1$ term when counting terms in $1 + i + i^2 + \dots$
- Equating parts while an unknown is still possibly complex.`,
  practice: [
    {
      key: "complex-numbers-pairs-p1",
      subtopic: "powers-of-i",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The value of $i^{19} + i^{-26}$ is:`,
      options: [
        { id: "A", text: md`$1 - i$` },
        { id: "B", text: md`$-1 + i$` },
        { id: "C", text: md`$-1 - i$` },
        { id: "D", text: md`$1 + i$` },
      ],
      correct: "C",
      hints: [
        "Reduce each exponent modulo 4, including the negative one.",
        md`$19 = 4 \times 4 + 3$ and $-26 = 4 \times (-7) + 2$.`,
      ],
      solution: md`$19 = 4 \times 4 + 3$, so $i^{19} = i^3 = -i$.

$-26 = 4 \times (-7) + 2$, so $i^{-26} = i^2 = -1$.

Hence $i^{19} + i^{-26} = -1 - i$.`,
      commonMistakes: [
        md`Treating $i^{-26}$ as $+1$ (option A): $-26$ leaves remainder $2$, not $0$, on division by $4$.`,
        md`Taking $i^{19} = i$ (option B) by reducing $19$ incorrectly.`,
      ],
    },
    {
      key: "complex-numbers-pairs-p2",
      subtopic: "ordered-pairs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Complex numbers are written as ordered pairs of reals with multiplication defined by $(a, b)(c, d) = (ac - bd,\ ad + bc)$. If $z_1 = (2, -3)$ and $z_2 = (1, 4)$, then $z_1 z_2$ equals:`,
      options: [
        { id: "A", text: md`$(-10, 5)$` },
        { id: "B", text: md`$(2, -12)$` },
        { id: "C", text: md`$(14, 11)$` },
        { id: "D", text: md`$(14, 5)$` },
      ],
      correct: "D",
      hints: [
        md`Here $a = 2$, $b = -3$, $c = 1$, $d = 4$. Keep track of the sign of $b$.`,
        md`First entry $ac - bd = 2 - (-12)$; second entry $ad + bc = 8 + (-3)$.`,
      ],
      solution: md`With $a = 2$, $b = -3$, $c = 1$, $d = 4$:

$$ac - bd = 2(1) - (-3)(4) = 2 + 12 = 14, \qquad ad + bc = 2(4) + (-3)(1) = 8 - 3 = 5.$$

So $z_1 z_2 = (14, 5)$.

Check in $a + ib$ form: $(2 - 3i)(1 + 4i) = 2 + 8i - 3i - 12i^2 = 14 + 5i$. ✓`,
      commonMistakes: [
        md`Using $ac + bd$ for the first entry (option A), which forgets that $i^2 = -1$.`,
        md`Multiplying entry by entry (option B): that is not the multiplication of complex numbers.`,
        md`Using $ad - bc$ for the second entry (option C).`,
      ],
    },
    {
      key: "complex-numbers-pairs-p3",
      subtopic: "equality",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For a real number $x$, the complex number $z = (x^2 - 5x + 6) + i(x^2 - 4)$ is purely imaginary with a non-zero imaginary part. Then:`,
      options: [
        { id: "A", text: md`$x = 2$ only` },
        { id: "B", text: md`$x = 3$ only` },
        { id: "C", text: md`$x = 2$ or $x = 3$` },
        { id: "D", text: md`$x = 2$ or $x = -2$` },
      ],
      correct: "B",
      hints: [
        "Purely imaginary means the real part is zero. What extra condition does 'non-zero imaginary part' add?",
        md`Solve $x^2 - 5x + 6 = 0$, then reject any root that makes $x^2 - 4 = 0$.`,
      ],
      solution: md`Since $x$ is real, both brackets are real, so $\operatorname{Re} z = x^2 - 5x + 6$ and $\operatorname{Im} z = x^2 - 4$.

**Real part zero:** $x^2 - 5x + 6 = (x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.

**Imaginary part non-zero:** $x^2 - 4 \ne 0$, so $x \ne \pm 2$.

At $x = 2$ we get $z = 0 + 0i = 0$, which is excluded. At $x = 3$ we get $z = 0 + 5i = 5i$. ✓

**Answer:** $x = 3$ only.`,
      commonMistakes: [
        md`Stopping at $x = 2$ or $3$ (option C) without checking the imaginary part; $x = 2$ gives $z = 0$.`,
        md`Setting the imaginary part to zero instead of the real part (option D).`,
      ],
    },
    {
      key: "complex-numbers-pairs-p4",
      subtopic: "powers-of-i",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The value of $\sqrt{-2}\,\sqrt{-8} + \dfrac{\sqrt{-3}}{\sqrt{-12}}$ is:`,
      options: [
        { id: "A", text: md`$-\dfrac{7}{2}$` },
        { id: "B", text: md`$\dfrac{9}{2}$` },
        { id: "C", text: md`$\dfrac{7}{2}$` },
        { id: "D", text: md`$-\dfrac{9}{2}$` },
      ],
      correct: "A",
      hints: [
        md`Rewrite each root as $i\sqrt{a}$ before combining anything.`,
        md`$\sqrt{-2}\,\sqrt{-8} = (i\sqrt2)(i\sqrt8)$; in the quotient, the two factors of $i$ cancel.`,
      ],
      solution: md`Convert each root first:

$$\sqrt{-2}\,\sqrt{-8} = (i\sqrt{2})(i\sqrt{8}) = i^2\sqrt{16} = -4.$$

$$\frac{\sqrt{-3}}{\sqrt{-12}} = \frac{i\sqrt{3}}{i\sqrt{12}} = \sqrt{\frac{3}{12}} = \frac{1}{2}.$$

Sum: $-4 + \dfrac12 = -\dfrac{7}{2}$.

Note that the quotient happens to agree with the naive $\sqrt{(-3)/(-12)}$, but the product does not agree with $\sqrt{(-2)(-8)} = 4$.`,
      commonMistakes: [
        md`Using $\sqrt{x}\sqrt{y} = \sqrt{xy}$ for the product (option B gives $4 + \tfrac12$).`,
        md`Assuming the quotient also flips sign (option D gives $-4 - \tfrac12$).`,
      ],
    },
    {
      key: "complex-numbers-pairs-p5",
      subtopic: "powers-of-i",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`Let $S = \displaystyle\sum_{k=1}^{50} k\, i^k = 1 \cdot i + 2 \cdot i^2 + 3 \cdot i^3 + \dots + 50 \cdot i^{50}$. If $S = a + ib$ with $a$ and $b$ real, find $b - a$.`,
      answer: 51,
      hints: [
        md`Group the terms in blocks of four: $k = 4m + 1, 4m + 2, 4m + 3, 4m + 4$. What does one block add up to?`,
        md`One block gives $(4m+1)i - (4m+2) - (4m+3)i + (4m+4) = 2 - 2i$, whatever $m$ is. There are $12$ full blocks up to $k = 48$; add $k = 49$ and $k = 50$ separately.`,
      ],
      solution: md`For $m = 0, 1, \dots, 11$, the block $k = 4m + 1, \dots, 4m + 4$ contributes

$$(4m + 1)i + (4m + 2)(-1) + (4m + 3)(-i) + (4m + 4)(1) = \big[(4m + 4) - (4m + 2)\big] + i\big[(4m + 1) - (4m + 3)\big] = 2 - 2i.$$

The $12$ blocks cover $k = 1$ to $48$ and give $12(2 - 2i) = 24 - 24i$.

The remaining terms are $49\, i^{49} = 49i$ (since $49 = 4 \times 12 + 1$) and $50\, i^{50} = -50$ (since $50 = 4 \times 12 + 2$).

$$S = (24 - 50) + i(-24 + 49) = -26 + 25i.$$

So $a = -26$, $b = 25$, and $b - a = 25 - (-26) = 51$.`,
      alternativeSolution: md`Use the arithmetico-geometric sum: with $r = i$, $\displaystyle\sum_{k=1}^{n} k r^k = \frac{r\big(1 - (n+1)r^n + n r^{n+1}\big)}{(1 - r)^2}$. For $n = 50$: $i^{50} = -1$, $i^{51} = -i$, so the bracket is $1 + 51 - 50i = 52 - 50i$. Also $(1 - i)^2 = -2i$. Then $S = \dfrac{i(52 - 50i)}{-2i} = -\dfrac{52 - 50i}{2} = -26 + 25i$, as before.`,
      commonMistakes: [
        md`Reporting $a + b = -1$ instead of $b - a$.`,
        md`Using $13$ full blocks (up to $k = 52$) and forgetting that the sum stops at $k = 50$.`,
      ],
    },
  ],
};
