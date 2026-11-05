import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;
const ADV = ["jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "quadratic-equations-chapter-test",
  title: "Chapter Test: Quadratic Equations",
  description: md`A 60-minute timed test covering all six topics of the chapter: solving quadratics, roots and coefficients, nature and location of roots, forming equations, symmetric functions and the fundamental theorem of algebra. It follows the JEE Main format, with a JEE Advanced-style section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out, the test is submitted with the answers saved so far.
- Unless stated otherwise, $i = \sqrt{-1}$ and all coefficients are real.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Where a question asks for two decimal places, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the exact scheme in each year's JEE Advanced paper, so it can change.

Wrong answers are penalised in every section, so skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "quadratic-equations-ct-q1",
          topic: "solving-quadratic-equations",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The sum of all real roots of $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ is:`,
          options: [
            { id: "A", text: md`$6$` },
            { id: "B", text: md`$2$` },
            { id: "C", text: md`$3$` },
            { id: "D", text: md`$-6$` },
          ],
          correct: "A",
          hints: [
            md`Substitute $t = x^2 - 3x$.`,
            md`$t^2 - 2t - 8 = 0$ gives $t = 4$ or $t = -2$. Solve $x^2 - 3x = t$ for each.`,
          ],
          solution: md`Let $t = x^2 - 3x$. Then $t^2 - 2t - 8 = 0$, so $(t - 4)(t + 2) = 0$ and $t = 4$ or $t = -2$.

- $x^2 - 3x - 4 = 0$: $(x - 4)(x + 1) = 0$, so $x = 4, -1$.
- $x^2 - 3x + 2 = 0$: $(x - 1)(x - 2) = 0$, so $x = 1, 2$.

All four roots are real, and their sum is $4 - 1 + 1 + 2 = 6$. (Each quadratic in $x$ contributes a sum of $3$.)`,
          commonMistakes: [
            md`Adding the $t$-values ($4 + (-2) = 2$) instead of the $x$-values.`,
            md`Solving only one of the two quadratics in $x$ and answering $3$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q2",
          topic: "solving-quadratic-equations",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The roots of $z^2 + (1 - 2i)z - 2i = 0$ are:`,
          options: [
            { id: "A", text: md`$-1$ and $2i$` },
            { id: "B", text: md`$1$ and $-2i$` },
            { id: "C", text: md`$-1$ and $-2i$` },
            { id: "D", text: md`$2i$ and $-2i$` },
          ],
          correct: "A",
          hints: [
            md`The sum of the roots is $-(1 - 2i) = -1 + 2i$ and the product is $-2i$.`,
            md`Alternatively, compute $D = (1 - 2i)^2 + 8i$ and find its square root.`,
          ],
          solution: md`$D = (1 - 2i)^2 - 4(1)(-2i) = (1 - 4i - 4) + 8i = -3 + 4i$.

A square root of $-3 + 4i$ is $1 + 2i$, since $(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$. So

$$z = \frac{-(1 - 2i) \pm (1 + 2i)}{2} = \frac{4i}{2}\ \text{or}\ \frac{-2}{2} = 2i\ \text{or}\ -1.$$

Check: $(z + 1)(z - 2i) = z^2 + (1 - 2i)z - 2i$ ✓.

The roots are not conjugates; that is expected because the coefficients are not real.`,
          commonMistakes: [
            md`Taking the sum of roots as $+(1 - 2i)$, which leads to $1$ and $-2i$.`,
            md`Assuming that once $2i$ is a root, $-2i$ must be the other, which needs real coefficients.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q3",
          topic: "relations-between-roots-and-coefficients",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`If $\alpha$ and $\beta$ are the roots of $3x^2 - 5x - 2 = 0$, then $(\alpha + 1)(\beta + 1)$ equals:`,
          options: [
            { id: "A", text: md`$2$` },
            { id: "B", text: md`$1$` },
            { id: "C", text: md`$-\dfrac{4}{3}$` },
            { id: "D", text: md`$\dfrac{10}{3}$` },
          ],
          correct: "A",
          hints: [
            md`Expand: $(\alpha + 1)(\beta + 1) = \alpha\beta + (\alpha + \beta) + 1$.`,
            md`$\alpha + \beta = \tfrac53$ and $\alpha\beta = -\tfrac23$.`,
          ],
          solution: md`$\alpha + \beta = \dfrac{5}{3}$ and $\alpha\beta = -\dfrac{2}{3}$, so

$$(\alpha + 1)(\beta + 1) = \alpha\beta + (\alpha + \beta) + 1 = -\frac{2}{3} + \frac{5}{3} + 1 = 2.$$

Check: the roots are $2$ and $-\tfrac13$, and $(3)\left(\tfrac23\right) = 2$ ✓.`,
          commonMistakes: [
            md`Dropping the final $+1$ and answering $1$.`,
            md`Taking $\alpha + \beta = -\tfrac53$, which gives $-\tfrac43$.`,
            md`Taking $\alpha\beta = +\tfrac23$, which gives $\tfrac{10}{3}$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q4",
          topic: "relations-between-roots-and-coefficients",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The roots of $x^3 - 12x^2 + 39x - 28 = 0$ are in arithmetic progression. Their common difference is:`,
          options: [
            { id: "A", text: md`$\pm 3$` },
            { id: "B", text: md`$\pm\sqrt{23}$` },
            { id: "C", text: md`$\pm 4$` },
            { id: "D", text: md`$\pm 6$` },
          ],
          correct: "A",
          hints: [
            md`Write the roots as $a - d$, $a$, $a + d$. The sum fixes $a$ immediately.`,
            md`$3a = 12$, so $a = 4$. Now use the product of the roots, $(a - d)\,a\,(a + d) = 28$.`,
          ],
          solution: md`Let the roots be $a - d$, $a$, $a + d$.

- Sum: $3a = 12$, so $a = 4$.
- Product: $(4 - d)(4)(4 + d) = -(-28) = 28$, so $16 - d^2 = 7$ and $d = \pm 3$.

Check with the pairwise sum: the roots are $1, 4, 7$, and $1 \cdot 4 + 4 \cdot 7 + 7 \cdot 1 = 39$ ✓.`,
          commonMistakes: [
            md`Taking the product of the roots as $-28$, which gives $d^2 = 23$.`,
            md`Reporting the middle root $4$, or the spread $7 - 1 = 6$, as the common difference.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q5",
          topic: "nature-of-roots",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`The set of all real $a$ for which $(a - 2)x^2 + 2(a - 2)x + 4 > 0$ for **every** real $x$ is:`,
          options: [
            { id: "A", text: md`$[2, 6)$` },
            { id: "B", text: md`$(2, 6)$` },
            { id: "C", text: md`$[2, 6]$` },
            { id: "D", text: md`$(-\infty, 2) \cup (6, \infty)$` },
          ],
          correct: "A",
          hints: [
            md`First check $a = 2$ separately: what does the expression become?`,
            md`For $a \ne 2$ you need $a - 2 > 0$ and $\dfrac{D}{4} = (a - 2)^2 - 4(a - 2) < 0$.`,
          ],
          solution: md`**Case $a = 2$.** The expression is the constant $4 > 0$, so $a = 2$ works.

**Case $a \ne 2$.** We need the leading coefficient positive and the discriminant negative:

$$a - 2 > 0 \quad\text{and}\quad \frac{D}{4} = (a - 2)^2 - 4(a - 2) = (a - 2)(a - 6) < 0.$$

The second gives $2 < a < 6$, which also satisfies the first.

Combining the cases: $a \in [2, 6)$.

At $a = 6$ the expression is $4x^2 + 8x + 4 = 4(x + 1)^2$, which is $0$ at $x = -1$, so $a = 6$ is excluded.`,
          commonMistakes: [
            md`Forgetting the case $a = 2$, where the expression is not a quadratic, giving $(2, 6)$.`,
            md`Including $a = 6$, where $D = 0$ and the expression touches zero.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q6",
          topic: "nature-of-roots",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`The set of all real $k$ for which both roots of $x^2 - (k - 3)x + k = 0$ are real and positive is:`,
          options: [
            { id: "A", text: md`$[9, \infty)$` },
            { id: "B", text: md`$(3, \infty)$` },
            { id: "C", text: md`$(0, 1] \cup [9, \infty)$` },
            { id: "D", text: md`$(1, 9)$` },
          ],
          correct: "A",
          hints: [
            md`You need $D \ge 0$, sum of roots $> 0$ and product of roots $> 0$.`,
            md`$D = (k - 3)^2 - 4k = (k - 1)(k - 9)$, sum $= k - 3$, product $= k$.`,
          ],
          solution: md`- **Real roots:** $D = (k - 3)^2 - 4k = k^2 - 10k + 9 = (k - 1)(k - 9) \ge 0$, so $k \le 1$ or $k \ge 9$.
- **Sum positive:** $k - 3 > 0$, so $k > 3$.
- **Product positive:** $k > 0$.

Intersecting: $k \ge 9$, i.e. $k \in [9, \infty)$.

Check: $k = 9$ gives $x^2 - 6x + 9 = (x - 3)^2$, a repeated positive root ✓. $k = 1$ gives $(x + 1)^2$, whose root $-1$ is negative, so the sum condition correctly excludes $(0, 1]$.`,
          commonMistakes: [
            "Ignoring the discriminant and answering (3, ∞): for 3 < k < 9 the roots are not real.",
            md`Ignoring the sum condition, which wrongly keeps $(0, 1]$ where both roots are negative.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q7",
          topic: "forming-quadratic-equations",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 + px + q = 0$, the equation whose roots are $(\alpha - \beta)^2$ and $(\alpha + \beta)^2$ is:`,
          options: [
            { id: "A", text: md`$x^2 - 2(p^2 - 2q)x + p^2(p^2 - 4q) = 0$` },
            { id: "B", text: md`$x^2 + 2(p^2 - 2q)x + p^2(p^2 - 4q) = 0$` },
            { id: "C", text: md`$x^2 - 2(p^2 + 2q)x + p^2(p^2 + 4q) = 0$` },
            { id: "D", text: md`$x^2 - (p^2 - 2q)x + p^2(p^2 - 4q) = 0$` },
          ],
          correct: "A",
          hints: [
            md`$\alpha + \beta = -p$ and $\alpha\beta = q$, so $(\alpha + \beta)^2 = p^2$ and $(\alpha - \beta)^2 = p^2 - 4q$.`,
            "Find the sum and the product of these two values.",
          ],
          solution: md`$(\alpha + \beta)^2 = p^2$ and $(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = p^2 - 4q$.

- Sum: $p^2 + p^2 - 4q = 2(p^2 - 2q)$.
- Product: $p^2(p^2 - 4q)$.

So the equation is $x^2 - 2(p^2 - 2q)x + p^2(p^2 - 4q) = 0$.

Check with $p = 3$, $q = 1$: the new roots are $5$ and $9$, with sum $14 = 2(9 - 2)$ and product $45 = 9 \times 5$ ✓.`,
          commonMistakes: [
            md`Writing $(\alpha - \beta)^2 = p^2 + 4q$, which gives option C.`,
            md`Using $+$(sum) as the coefficient of $x$, which gives option B.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q8",
          topic: "forming-quadratic-equations",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 3x + 1 = 0$, the equation whose roots are $\alpha^2 - 2\alpha$ and $\beta^2 - 2\beta$ is:`,
          options: [
            { id: "A", text: md`$x^2 - x - 1 = 0$` },
            { id: "B", text: md`$x^2 - 5x + 5 = 0$` },
            { id: "C", text: md`$x^2 + x - 1 = 0$` },
            { id: "D", text: md`$x^2 - 7x + 1 = 0$` },
          ],
          correct: "A",
          hints: [
            md`Since $\alpha^2 = 3\alpha - 1$, simplify $\alpha^2 - 2\alpha$ to a linear expression in $\alpha$.`,
            md`$\alpha^2 - 2\alpha = \alpha - 1$. Now the new roots are $\alpha - 1$ and $\beta - 1$: shift the equation.`,
          ],
          solution: md`From $\alpha^2 - 3\alpha + 1 = 0$, $\alpha^2 = 3\alpha - 1$, so

$$\alpha^2 - 2\alpha = \alpha - 1, \qquad \beta^2 - 2\beta = \beta - 1.$$

Roots $\alpha - 1$, $\beta - 1$ come from $f(x + 1) = 0$, where $f(x) = x^2 - 3x + 1$:

$$(x + 1)^2 - 3(x + 1) + 1 = x^2 - x - 1 = 0.$$

Check with sum and product: sum $= (\alpha + \beta) - 2 = 1$, product $= \alpha\beta - (\alpha + \beta) + 1 = 1 - 3 + 1 = -1$ ✓.`,
          commonMistakes: [
            md`Shifting the wrong way, $f(x - 1) = 0$, which gives the roots $\alpha + 1$, $\beta + 1$ (option B).`,
            md`Dropping the $-2\alpha$ term and forming the equation for $\alpha^2$, $\beta^2$ (option D).`,
          ],
        },
        {
          key: "quadratic-equations-ct-q9",
          topic: "symmetric-functions-of-roots",
          exams: [...ADV],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Let $\alpha$ and $\beta$ be the roots of $x^2 - x - 1 = 0$, and let $a_n = \alpha^n + \beta^n$. The value of $a_8$ is:`,
          options: [
            { id: "A", text: md`$47$` },
            { id: "B", text: md`$29$` },
            { id: "C", text: md`$76$` },
            { id: "D", text: md`$21$` },
          ],
          correct: "A",
          hints: [
            md`Each root satisfies $x^2 = x + 1$, so $a_n = a_{n-1} + a_{n-2}$.`,
            md`Start from $a_0 = 2$ and $a_1 = 1$.`,
          ],
          solution: md`Since $\alpha^2 = \alpha + 1$ and $\beta^2 = \beta + 1$, we get $a_n = a_{n-1} + a_{n-2}$ with $a_0 = 2$, $a_1 = 1$:

$$a_2 = 3,\ a_3 = 4,\ a_4 = 7,\ a_5 = 11,\ a_6 = 18,\ a_7 = 29,\ a_8 = 47.$$

Check: $a_8 = a_4^2 - 2(\alpha\beta)^4 = 49 - 2 = 47$ ✓.`,
          commonMistakes: [
            md`Stopping one step early ($a_7 = 29$) or going one step too far ($a_9 = 76$).`,
            md`Starting with $a_0 = 1$, which produces the Fibonacci number $21$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q10",
          topic: "fundamental-theorem-of-algebra",
          exams: [...ADV],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A cubic polynomial $p(x)$ with real coefficients satisfies $p(1 + i) = 0$, $p(2) = 0$ and $p(0) = 8$. Then $p(1)$ equals:`,
          options: [
            { id: "A", text: md`$2$` },
            { id: "B", text: md`$10$` },
            { id: "C", text: md`$-1$` },
            { id: "D", text: md`$-2$` },
          ],
          correct: "A",
          hints: [
            md`Real coefficients: $1 - i$ is also a root. So $p(x) = k(x^2 - 2x + 2)(x - 2)$.`,
            md`Find $k$ from $p(0) = 8$.`,
          ],
          solution: md`The roots are $1 + i$, $1 - i$ and $2$, all three of a cubic. With $(x - 1 - i)(x - 1 + i) = x^2 - 2x + 2$,

$$p(x) = k(x^2 - 2x + 2)(x - 2).$$

From $p(0) = k(2)(-2) = -4k = 8$, $k = -2$. Then

$$p(1) = -2(1 - 2 + 2)(1 - 2) = -2(1)(-1) = 2.$$`,
          commonMistakes: [
            md`Using $x^2 + 2x + 2$ for the conjugate pair, which gives $10$.`,
            md`Forgetting the leading coefficient $k$, giving $-1$.`,
            md`Getting $k = 2$ from a sign slip, giving $-2$.`,
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter the answer as a number. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "quadratic-equations-ct-q11",
          topic: "solving-quadratic-equations",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "integer",
          stem: md`Find the number of real solutions of $\lvert x^2 - 4x + 3 \rvert = 1$.`,
          answer: 3,
          hints: [
            md`$\lvert u \rvert = 1$ means $u = 1$ or $u = -1$.`,
            md`Solve $x^2 - 4x + 2 = 0$ and $x^2 - 4x + 4 = 0$, and count distinct solutions.`,
          ],
          solution: md`$\lvert x^2 - 4x + 3 \rvert = 1$ means $x^2 - 4x + 3 = 1$ or $x^2 - 4x + 3 = -1$.

- $x^2 - 4x + 2 = 0$: $x = 2 \pm \sqrt{2}$, two real solutions.
- $x^2 - 4x + 4 = 0$: $(x - 2)^2 = 0$, one solution $x = 2$.

These are all different, so there are $3$ real solutions.`,
          commonMistakes: [
            "Counting the repeated root x = 2 twice and answering 4.",
            md`Solving only $x^2 - 4x + 3 = 1$ and answering $2$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q12",
          topic: "relations-between-roots-and-coefficients",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "integer",
          stem: md`Find the non-zero value of $k$ for which the equations $x^2 - 3x + k = 0$ and $x^2 - 5x + 2k = 0$ have a common root.`,
          answer: 2,
          hints: [
            md`Subtract the second equation from the first to eliminate $x^2$.`,
            md`You get $2x - k = 0$, so the common root is $\tfrac{k}{2}$. Substitute it back.`,
          ],
          solution: md`Let $\alpha$ be the common root. Subtracting the equations:

$$(-3\alpha + k) - (-5\alpha + 2k) = 0 \quad\Longrightarrow\quad 2\alpha - k = 0 \quad\Longrightarrow\quad \alpha = \frac{k}{2}.$$

Substitute into $x^2 - 3x + k = 0$:

$$\frac{k^2}{4} - \frac{3k}{2} + k = 0 \quad\Longrightarrow\quad \frac{k^2}{4} - \frac{k}{2} = 0 \quad\Longrightarrow\quad k(k - 2) = 0.$$

The non-zero value is $k = 2$. Check: $x^2 - 3x + 2 = (x - 1)(x - 2)$ and $x^2 - 5x + 4 = (x - 1)(x - 4)$ share the root $1 = \tfrac{k}{2}$ ✓.`,
          commonMistakes: [
            md`Making a sign slip in the subtraction, for example getting $\alpha = -\tfrac{k}{2}$.`,
            md`Reporting the common root ($1$) instead of $k$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q13",
          topic: "nature-of-roots",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          stem: md`Find the number of integer values of $a$ for which both roots of $x^2 - 2ax + a^2 - 9 = 0$ lie strictly between $-5$ and $6$.`,
          answer: 4,
          hints: [
            md`Compute $\dfrac{D}{4} = a^2 - (a^2 - 9)$. The roots turn out to be simple expressions in $a$.`,
            md`The roots are $a - 3$ and $a + 3$. Require $a - 3 > -5$ and $a + 3 < 6$.`,
          ],
          solution: md`$\dfrac{D}{4} = a^2 - (a^2 - 9) = 9$, so the roots are $a \pm 3$, always real and distinct.

Both lie in $(-5, 6)$ exactly when the smaller exceeds $-5$ and the larger is below $6$:

$$a - 3 > -5 \ \text{and}\ a + 3 < 6 \quad\Longrightarrow\quad -2 < a < 3.$$

The integers are $-1, 0, 1, 2$: there are $4$ of them.

The general conditions give the same result: $f(-5) = (a + 2)(a + 8) > 0$, $f(6) = (a - 3)(a - 9) > 0$ and $-5 < a < 6$ intersect in $(-2, 3)$.`,
          commonMistakes: [
            md`Including the endpoints $a = -2$ or $a = 3$, where a root equals $-5$ or $6$.`,
            md`Using only the vertex condition $-5 < a < 6$, which allows far too many values.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q14",
          topic: "symmetric-functions-of-roots",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 3.84,
          tolerance: 0.02,
          stem: md`If $\alpha$ and $\beta$ are the roots of $4x^2 - 6x + 1 = 0$, find $\alpha^5 + \beta^5$, correct to two decimal places.`,
          hints: [
            md`$s = \alpha + \beta = \tfrac32$ and $p = \alpha\beta = \tfrac14$. Use $S_n = sS_{n-1} - pS_{n-2}$.`,
            md`$S_0 = 2$, $S_1 = 1.5$, $S_2 = 1.75$.`,
          ],
          solution: md`$s = \dfrac{3}{2}$, $p = \dfrac{1}{4}$, so $S_n = \tfrac32 S_{n-1} - \tfrac14 S_{n-2}$ with $S_0 = 2$, $S_1 = \tfrac32$:

$$
\begin{aligned}
S_2 &= \tfrac32 \cdot \tfrac32 - \tfrac14 \cdot 2 = \tfrac94 - \tfrac12 = \tfrac74,\\
S_3 &= \tfrac32 \cdot \tfrac74 - \tfrac14 \cdot \tfrac32 = \tfrac{21}{8} - \tfrac38 = \tfrac{9}{4},\\
S_4 &= \tfrac32 \cdot \tfrac94 - \tfrac14 \cdot \tfrac74 = \tfrac{27}{8} - \tfrac{7}{16} = \tfrac{47}{16},\\
S_5 &= \tfrac32 \cdot \tfrac{47}{16} - \tfrac14 \cdot \tfrac94 = \tfrac{141}{32} - \tfrac{18}{32} = \tfrac{123}{32}.
\end{aligned}
$$

$\alpha^5 + \beta^5 = \dfrac{123}{32} = 3.84375 \approx 3.84$.

Check: the roots are $\tfrac{3 \pm \sqrt5}{4} \approx 1.309$ and $0.191$, and $1.309^5 + 0.191^5 \approx 3.8435 + 0.0003 \approx 3.84$ ✓.`,
          commonMistakes: [
            md`Using $s = -\tfrac32$ (sign of the sum).`,
            md`Forgetting to divide by the leading coefficient $4$, i.e. taking $s = 6$, $p = 1$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q15",
          topic: "fundamental-theorem-of-algebra",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          stem: md`The polynomial $x^4 - 5x^3 + ax^2 + bx + 4$ is divisible by $(x - 2)^2$. Find $a - b$.`,
          answer: 17,
          hints: [
            md`$x = 2$ is a repeated root, so both $p(2) = 0$ and $p'(2) = 0$.`,
            md`$p(2) = 0$ gives $2a + b = 10$; $p'(2) = 0$ gives $4a + b = 28$.`,
          ],
          solution: md`Let $p(x) = x^4 - 5x^3 + ax^2 + bx + 4$. A double root at $2$ means $p(2) = 0$ and $p'(2) = 0$.

- $p(2) = 16 - 40 + 4a + 2b + 4 = 0$, so $4a + 2b = 20$, i.e. $2a + b = 10$.
- $p'(x) = 4x^3 - 15x^2 + 2ax + b$, so $p'(2) = 32 - 60 + 4a + b = 0$, i.e. $4a + b = 28$.

Subtracting: $2a = 18$, so $a = 9$ and $b = 10 - 18 = -8$. Hence $a - b = 9 - (-8) = 17$.

Check: $(x - 2)^2(x^2 - x + 1) = (x^2 - 4x + 4)(x^2 - x + 1) = x^4 - 5x^3 + 9x^2 - 8x + 4$ ✓. The other two roots, from $x^2 - x + 1 = 0$, are non-real.`,
          commonMistakes: [
            md`Using only $p(2) = 0$, which gives one equation in two unknowns.`,
            md`Reporting $a + b = 1$ instead of $a - b$.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-2$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "quadratic-equations-ct-q16",
          topic: "nature-of-roots",
          exams: [...ADV],
          difficulty: 5,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Let $f(x) = ax^2 + bx + c$, where $a$, $b$, $c$ are real and $a \ne 0$. Suppose $c > 0$ and $a + b + c < 0$. Which of the following is/are **necessarily** true?`,
          options: [
            { id: "A", text: md`The equation $f(x) = 0$ has two distinct real roots.` },
            { id: "B", text: md`Exactly one root of $f(x) = 0$ lies in the interval $(0, 1)$.` },
            { id: "C", text: md`$a > 0$` },
            { id: "D", text: md`The product of the roots of $f(x) = 0$ is negative.` },
          ],
          correct: ["A", "B"],
          hints: [
            md`Translate the conditions: $f(0) = c > 0$ and $f(1) = a + b + c < 0$.`,
            md`Test C and D with examples such as $f(x) = x^2 - 3x + 1$ and $f(x) = -x^2 - x + 1$.`,
          ],
          solution: md`The conditions say $f(0) > 0$ and $f(1) < 0$.

- **A — correct.** $f$ takes both a positive and a negative value, so it changes sign. If $D \le 0$, a quadratic never changes sign (it keeps the sign of $a$, touching zero at most once). Hence $D > 0$: two distinct real roots.
- **B — correct.** Since $f(0)f(1) < 0$, the graph crosses the axis between $0$ and $1$, so at least one root lies in $(0, 1)$. If both roots lay in $(0, 1)$, then $0$ and $1$ would both be outside the roots, so $f(0)$ and $f(1)$ would both have the sign of $a$, contradicting $f(0)f(1) < 0$. So exactly one root lies in $(0, 1)$.
- **C — not necessarily.** $f(x) = x^2 - 3x + 1$ has $a > 0$, $f(0) = 1$, $f(1) = -1$; but $f(x) = -x^2 - x + 1$ also has $f(0) = 1$, $f(1) = -1$, with $a < 0$.
- **D — not necessarily.** The product is $c/a$: positive for $x^2 - 3x + 1$ (roots $\approx 0.38$ and $2.62$) and negative for $-x^2 - x + 1$ (roots $\approx 0.62$ and $-1.62$).`,
          commonMistakes: [
            "Assuming the parabola opens upward and so marking C.",
            "Thinking a sign change between 0 and 1 could hide two roots in (0, 1).",
          ],
        },
        {
          key: "quadratic-equations-ct-q17",
          topic: "symmetric-functions-of-roots",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Let $\alpha$ and $\beta$ be the roots of $x^2 + 3x + 1 = 0$, and let $S_n = \alpha^n + \beta^n$. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`$S_2 = 7$` },
            { id: "B", text: md`$S_3 = -18$` },
            { id: "C", text: md`$S_4 = 48$` },
            { id: "D", text: md`$S_5 = -123$` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`Here $s = \alpha + \beta = -3$ and $p = \alpha\beta = 1$, so $S_n = -3S_{n-1} - S_{n-2}$.`,
            md`Start from $S_0 = 2$ and $S_1 = -3$.`,
          ],
          solution: md`$s = -3$, $p = 1$, so $S_n = -3S_{n-1} - S_{n-2}$ with $S_0 = 2$, $S_1 = -3$:

$$
\begin{aligned}
S_2 &= -3(-3) - 2 = 7,\\
S_3 &= -3(7) - (-3) = -18,\\
S_4 &= -3(-18) - 7 = 47,\\
S_5 &= -3(47) - (-18) = -123.
\end{aligned}
$$

- **A — correct.** $S_2 = 7$ (also $s^2 - 2p = 9 - 2$).
- **B — correct.** $S_3 = -18$ (also $s^3 - 3ps = -27 + 9$).
- **C — incorrect.** $S_4 = 47$; the value $48$ comes from $(S_2)^2 - p^2$, forgetting the factor $2$ in $S_2^2 - 2p^2$.
- **D — correct.** $S_5 = -123$.`,
          commonMistakes: [
            md`Writing $S_4 = S_2^2 - p^2 = 48$ instead of $S_2^2 - 2p^2 = 47$.`,
            md`Using $s = +3$, which flips the signs of $S_3$ and $S_5$.`,
          ],
        },
        {
          key: "quadratic-equations-ct-q18",
          topic: "fundamental-theorem-of-algebra",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Let $p(x)$ be a monic polynomial of degree $4$ with real coefficients such that $p(i) = 0$ and $p(1 + 2i) = 0$. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`$p(x) = 0$ has no real root.` },
            { id: "B", text: md`$p(0) = 5$` },
            { id: "C", text: md`The coefficient of $x^3$ in $p(x)$ is $-2$.` },
            { id: "D", text: md`$p(-1) = 8$` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Real coefficients: $-i$ and $1 - 2i$ are roots too. That is all four roots.`,
            md`$p(x) = (x^2 + 1)(x^2 - 2x + 5)$. Expand or evaluate.`,
          ],
          solution: md`The four roots are $\pm i$ and $1 \pm 2i$, so

$$p(x) = (x^2 + 1)(x^2 - 2x + 5) = x^4 - 2x^3 + 6x^2 - 2x + 5.$$

- **A — correct.** All four roots are non-real, and a degree-4 polynomial has no other roots.
- **B — correct.** $p(0) = 1 \times 5 = 5$ (the product of the roots of a monic quartic).
- **C — correct.** The coefficient of $x^3$ is $-(\text{sum of roots}) = -(0 + 2) = -2$.
- **D — incorrect.** $p(-1) = (1 + 1)(1 + 2 + 5) = 16$. (The value $8$ is $p(1) = 2 \times 4$.)`,
          commonMistakes: [
            md`Forgetting the conjugate $-i$ and treating $p$ as having a real root.`,
            md`Confusing $p(-1)$ with $p(1)$, or the coefficient of $x^3$ with $+$(sum of roots).`,
          ],
        },
      ],
    },
  ],
};
