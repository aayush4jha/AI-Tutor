import { md, type TopicContent } from "../../../types";

export const symmetricFunctionsOfRoots: TopicContent = {
  slug: "symmetric-functions-of-roots",
  name: "Symmetric functions of roots",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "symmetric functions of roots",
  },
  prerequisites: ["relations-between-roots-and-coefficients"],
  subtopics: [
    { slug: "standard-identities", name: "Standard identities in α + β and αβ" },
    { slug: "power-sums", name: "Power sums and the recurrence" },
    { slug: "three-roots", name: "Symmetric functions of the roots of a cubic" },
  ],
  objectives: [
    "Identify symmetric and non-symmetric expressions in the roots and explain why every symmetric polynomial is expressible through the elementary symmetric functions.",
    "Express α² + β², α³ + β³, α⁴ + β⁴ and (α − β)² in terms of α + β and αβ.",
    "Derive and apply the recurrence Sₙ = (α + β)Sₙ₋₁ − αβSₙ₋₂ for power sums and for αⁿ − βⁿ.",
    "Evaluate symmetric functions of the three roots of a cubic, such as Σα², Σ1/α and Σα³.",
  ],
  misconceptions: [
    "Treating α − β as symmetric and writing it as √((α + β)² − 4αβ) without a ± sign: only (α − β)² and |α − β| are determined by the coefficients.",
    "Writing α³ + β³ = (α + β)³ − 3αβ, forgetting the factor (α + β) in the correction term.",
    "Expecting Σα² to be non-negative: for non-real roots the sum of squares can be negative, which is itself a quick proof that some roots are non-real.",
    "Starting the power-sum recurrence with S₀ = 1 instead of S₀ = 2 for two roots (or 3 for three roots).",
  ],
  keyFormulas: [
    { latex: md`\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta`, description: "Sum of squares" },
    { latex: md`\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)`, description: "Sum of cubes" },
    { latex: md`(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta`, description: "Square of the difference" },
    { latex: md`S_n = (\alpha + \beta)S_{n-1} - \alpha\beta\,S_{n-2}`, description: "Power sums Sₙ = αⁿ + βⁿ (S₀ = 2, S₁ = α + β)" },
    { latex: md`\alpha^2 + \beta^2 + \gamma^2 = \Big(\sum\alpha\Big)^2 - 2\sum\alpha\beta`, description: "Sum of squares of three roots" },
    { latex: md`\alpha^3 + \beta^3 + \gamma^3 - 3\alpha\beta\gamma = \Big(\sum\alpha\Big)\Big(\sum\alpha^2 - \sum\alpha\beta\Big)`, description: "Sum of cubes of three roots" },
  ],
  lesson: {
    title: "Symmetric Functions of Roots",
    overview: md`An expression in the roots that does not change when the roots are swapped can always be computed from the coefficients alone, without solving the equation. This lesson explains why, builds the standard identities, and then gives the single most useful tool for high powers: the recurrence $S_n = (\alpha + \beta)S_{n-1} - \alpha\beta\,S_{n-2}$, which turns "find $\alpha^7 + \beta^7$" into a few lines of arithmetic. We finish with the three-root identities for cubics, a favourite of JEE Advanced.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-symmetric",
        title: "Symmetric functions and why they are computable",
        markdown: md`A function $F(\alpha, \beta)$ of the roots is **symmetric** if $F(\alpha, \beta) = F(\beta, \alpha)$. Examples:

$$\alpha + \beta, \quad \alpha\beta, \quad \alpha^2 + \beta^2, \quad \alpha^2\beta + \alpha\beta^2, \quad \frac{\alpha}{\beta} + \frac{\beta}{\alpha}, \quad (\alpha - \beta)^2.$$

Not symmetric: $\alpha - \beta$, $\alpha^2 - \beta^2$, $\alpha + 2\beta$.

The two **elementary symmetric functions** are $s = \alpha + \beta$ and $p = \alpha\beta$, and for $ax^2 + bx + c = 0$ they are $s = -b/a$ and $p = c/a$.

**Fundamental theorem of symmetric polynomials (statement).** Every symmetric polynomial in $\alpha$, $\beta$ is a polynomial in $s$ and $p$. Similarly, every symmetric polynomial in $\alpha, \beta, \gamma$ is a polynomial in $\sum\alpha$, $\sum\alpha\beta$ and $\alpha\beta\gamma$.

**Proof idea for two variables.** Group terms in pairs $\alpha^i\beta^j + \alpha^j\beta^i$ with $i \ge j$. Factor out $(\alpha\beta)^j = p^j$, leaving $\alpha^{i-j} + \beta^{i-j}$, a **power sum**. So it suffices to express every power sum $S_n = \alpha^n + \beta^n$ in terms of $s$ and $p$, and the recurrence below does exactly that.

**Non-symmetric expressions** are determined only up to swapping the roots. For instance $\alpha - \beta = \pm\sqrt{s^2 - 4p}$: the sign depends on which root you call $\alpha$. When a question asks for $\alpha - \beta$, it must say which root is larger (for real roots), or ask for $\lvert \alpha - \beta \rvert$.`,
      },
      {
        kind: "concept",
        id: "standard-identities",
        title: "The standard identities",
        markdown: md`With $s = \alpha + \beta$ and $p = \alpha\beta$:

| Expression | In terms of $s$ and $p$ |
|---|---|
| $\alpha^2 + \beta^2$ | $s^2 - 2p$ |
| $(\alpha - \beta)^2$ | $s^2 - 4p$ |
| $\alpha^3 + \beta^3$ | $s^3 - 3ps$ |
| $\alpha^4 + \beta^4$ | $(s^2 - 2p)^2 - 2p^2$ |
| $\alpha^2\beta + \alpha\beta^2$ | $ps$ |
| $\dfrac{1}{\alpha} + \dfrac{1}{\beta}$ | $\dfrac{s}{p}$ |
| $\dfrac{1}{\alpha^2} + \dfrac{1}{\beta^2}$ | $\dfrac{s^2 - 2p}{p^2}$ |
| $\dfrac{\alpha}{\beta} + \dfrac{\beta}{\alpha}$ | $\dfrac{s^2 - 2p}{p}$ |

Each comes from expanding a power of $s$ and removing the unwanted terms. For example, $s^3 = \alpha^3 + 3\alpha^2\beta + 3\alpha\beta^2 + \beta^3 = (\alpha^3 + \beta^3) + 3p s$, so $\alpha^3 + \beta^3 = s^3 - 3ps$.

**Non-symmetric pieces via the difference.** Using $\alpha - \beta = \pm\sqrt{s^2 - 4p}$:

$$\alpha^2 - \beta^2 = (\alpha + \beta)(\alpha - \beta), \qquad \alpha^3 - \beta^3 = (\alpha - \beta)\bigl(s^2 - p\bigr).$$

**Three roots.** For a cubic with $e_1 = \sum\alpha$, $e_2 = \sum\alpha\beta$, $e_3 = \alpha\beta\gamma$:

$$\sum\alpha^2 = e_1^2 - 2e_2, \qquad \sum\frac{1}{\alpha} = \frac{e_2}{e_3}, \qquad \sum\alpha^2\beta^2 = e_2^2 - 2e_1e_3,$$

$$\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3.$$

The last one follows from $\alpha^3 + \beta^3 + \gamma^3 - 3\alpha\beta\gamma = (\alpha + \beta + \gamma)(\sum\alpha^2 - \sum\alpha\beta)$.`,
      },
      {
        kind: "concept",
        id: "power-sum-recurrence",
        title: "Power sums: the recurrence",
        markdown: md`Let $\alpha$, $\beta$ be the roots of $x^2 - sx + p = 0$ and let $S_n = \alpha^n + \beta^n$.

**Derivation.** Each root satisfies its equation: $\alpha^2 = s\alpha - p$. Multiply by $\alpha^{n-2}$:

$$\alpha^n = s\,\alpha^{n-1} - p\,\alpha^{n-2}.$$

Write the same for $\beta$ and add:

$$S_n = s\,S_{n-1} - p\,S_{n-2}, \qquad S_0 = 2, \quad S_1 = s.$$

**The same recurrence for any combination.** The derivation used only $\alpha^2 = s\alpha - p$ and $\beta^2 = s\beta - p$, so **any** sequence $a_n = A\alpha^n + B\beta^n$ satisfies $a_n = s\,a_{n-1} - p\,a_{n-2}$. In particular $D_n = \alpha^n - \beta^n$ obeys it too.

**A common JEE pattern.** If $\alpha$, $\beta$ are the roots of $x^2 - 4x - 3 = 0$, then $\alpha^2 = 4\alpha + 3$, so $a_n = \alpha^n - \beta^n$ satisfies $a_n = 4a_{n-1} + 3a_{n-2}$. Hence an expression like

$$\frac{a_{12} - 3a_{10}}{a_{11}}$$

equals $4$ immediately, without computing any power.

**For cubics** with roots $\alpha, \beta, \gamma$ of $x^3 - e_1x^2 + e_2x - e_3 = 0$, the same argument gives $S_n = e_1S_{n-1} - e_2S_{n-2} + e_3S_{n-3}$, with $S_0 = 3$.`,
      },
      {
        kind: "example",
        id: "example-fifth-powers",
        title: "Worked example: α⁵ + β⁵ without solving",
        problem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 3x + 1 = 0$, find $\alpha^5 + \beta^5$.`,
        solution: md`Here $s = 3$ and $p = 1$, so $S_n = 3S_{n-1} - S_{n-2}$ with $S_0 = 2$, $S_1 = 3$.

$$
\begin{aligned}
S_2 &= 3(3) - 2 = 7,\\
S_3 &= 3(7) - 3 = 18,\\
S_4 &= 3(18) - 7 = 47,\\
S_5 &= 3(47) - 18 = 123.
\end{aligned}
$$

**Answer:** $\alpha^5 + \beta^5 = 123$.

Check $S_2$ and $S_3$ with the identities: $s^2 - 2p = 9 - 2 = 7$ ✓ and $s^3 - 3ps = 27 - 9 = 18$ ✓. (The roots are $\tfrac{3 \pm \sqrt5}{2}$; computing their fifth powers directly would take far longer.)`,
      },
      {
        kind: "example",
        id: "example-cubic-sums",
        title: "Worked example: three roots of a cubic",
        problem: md`Let $\alpha$, $\beta$, $\gamma$ be the roots of $x^3 - 2x^2 + 3x - 1 = 0$. Find $\alpha^2 + \beta^2 + \gamma^2$ and $\alpha^3 + \beta^3 + \gamma^3$, and deduce that the cubic has non-real roots.`,
        solution: md`From the coefficients: $e_1 = 2$, $e_2 = 3$, $e_3 = 1$.

**Sum of squares.**

$$\sum\alpha^2 = e_1^2 - 2e_2 = 4 - 6 = -2.$$

**Sum of cubes.**

$$\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3 = 8 - 18 + 3 = -7.$$

Check with the recurrence: $S_3 = e_1S_2 - e_2S_1 + e_3S_0 = 2(-2) - 3(2) + 1(3) = -7$ ✓.

**Non-real roots.** If all three roots were real, $\sum\alpha^2$ would be a sum of squares of reals, hence $\ge 0$. It equals $-2$, so the cubic must have non-real roots. Since non-real roots of a real cubic come in a conjugate pair, it has exactly one real root and two non-real ones.`,
      },
      {
        kind: "check",
        id: "check-symmetric",
        title: "Quick check",
        prompt: md`Which of the following is **not** a symmetric function of the roots $\alpha$, $\beta$ of a quadratic?`,
        options: [
          { id: "A", text: md`$\alpha^2\beta + \alpha\beta^2$` },
          { id: "B", text: md`$\alpha - \beta$` },
          { id: "C", text: md`$(\alpha - \beta)^2$` },
          { id: "D", text: md`$\dfrac{\alpha}{\beta} + \dfrac{\beta}{\alpha}$` },
        ],
        correctOptionId: "B",
        explanation: md`Swapping $\alpha$ and $\beta$ turns $\alpha - \beta$ into $\beta - \alpha = -(\alpha - \beta)$, so it changes (unless the roots are equal). The other three are unchanged by the swap. That is why the coefficients determine $(\alpha - \beta)^2 = s^2 - 4p$ but only fix $\alpha - \beta$ up to sign.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Symmetric means unchanged when the roots are swapped; every symmetric polynomial is a polynomial in $s = \alpha + \beta$ and $p = \alpha\beta$.
- $\alpha^2 + \beta^2 = s^2 - 2p$; $(\alpha - \beta)^2 = s^2 - 4p$; $\alpha^3 + \beta^3 = s^3 - 3ps$; $\alpha^4 + \beta^4 = (s^2 - 2p)^2 - 2p^2$.
- Power sums: $S_n = sS_{n-1} - pS_{n-2}$ with $S_0 = 2$; the same recurrence holds for $\alpha^n - \beta^n$ and any $A\alpha^n + B\beta^n$.
- Cubic: $\sum\alpha^2 = e_1^2 - 2e_2$, $\sum 1/\alpha = e_2/e_3$, $\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3$, $S_n = e_1S_{n-1} - e_2S_{n-2} + e_3S_{n-3}$.
- A negative $\sum\alpha^2$ proves that some roots are non-real.`,
      },
    ],
  },
  notes: md`## Symmetric functions of roots

### Definitions
$F(\alpha, \beta)$ is symmetric if $F(\alpha, \beta) = F(\beta, \alpha)$. Elementary symmetric functions: $s = \alpha + \beta = -b/a$ and $p = \alpha\beta = c/a$. Every symmetric polynomial in the roots is a polynomial in $s$ and $p$.

### Two roots
| Expression | Value |
|---|---|
| $\alpha^2 + \beta^2$ | $s^2 - 2p$ |
| $(\alpha - \beta)^2$ | $s^2 - 4p$ |
| $\alpha^3 + \beta^3$ | $s^3 - 3ps$ |
| $\alpha^4 + \beta^4$ | $(s^2 - 2p)^2 - 2p^2$ |
| $\alpha^2\beta + \alpha\beta^2$ | $ps$ |
| $1/\alpha + 1/\beta$ | $s/p$ |
| $\alpha/\beta + \beta/\alpha$ | $(s^2 - 2p)/p$ |

Non-symmetric: $\alpha - \beta = \pm\sqrt{s^2 - 4p}$; $\alpha^2 - \beta^2 = s(\alpha - \beta)$.

### Power-sum recurrence
For roots of $x^2 - sx + p = 0$ and $S_n = \alpha^n + \beta^n$:
$$S_n = sS_{n-1} - pS_{n-2}, \qquad S_0 = 2,\ S_1 = s.$$
Proof: multiply $\alpha^2 = s\alpha - p$ by $\alpha^{n-2}$, do the same for $\beta$, add. Holds also for $\alpha^n - \beta^n$ (with first terms $0$ and $\alpha - \beta$).

Pattern: if $\alpha^2 = s\alpha + q$ then $\dfrac{a_{n} - q\,a_{n-2}}{a_{n-1}} = s$ for $a_n = \alpha^n \pm \beta^n$.

### Three roots
With $e_1 = \sum\alpha$, $e_2 = \sum\alpha\beta$, $e_3 = \alpha\beta\gamma$:
- $\sum\alpha^2 = e_1^2 - 2e_2$
- $\sum 1/\alpha = e_2/e_3$
- $\sum\alpha^2\beta^2 = e_2^2 - 2e_1e_3$
- $\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3$
- $S_n = e_1S_{n-1} - e_2S_{n-2} + e_3S_{n-3}$, $S_0 = 3$

### Common mistakes
- $\alpha^3 + \beta^3 = s^3 - 3p$ (missing the factor $s$).
- $\alpha^4 + \beta^4 = (s^2 - 2p)^2 - p^2$ (the correction is $2p^2$).
- Using $S_0 = 1$.
- Concluding $\sum\alpha^2 \ge 0$ when roots may be non-real.`,
  practice: [
    {
      key: "quadratic-equations-symmetric-p1",
      subtopic: "standard-identities",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 5x + 2 = 0$, then $\alpha^3 + \beta^3$ equals:`,
      options: [
        { id: "A", text: md`$95$` },
        { id: "B", text: md`$155$` },
        { id: "C", text: md`$119$` },
        { id: "D", text: md`$125$` },
      ],
      correct: "A",
      hints: [
        md`Expand $(\alpha + \beta)^3$ and isolate $\alpha^3 + \beta^3$.`,
        md`$\alpha^3 + \beta^3 = s^3 - 3ps$ with $s = 5$, $p = 2$.`,
      ],
      solution: md`$s = \alpha + \beta = 5$, $p = \alpha\beta = 2$.

$$\alpha^3 + \beta^3 = s^3 - 3ps = 125 - 3(2)(5) = 125 - 30 = 95.$$`,
      commonMistakes: [
        md`Adding instead of subtracting $3ps$: $125 + 30 = 155$.`,
        md`Using $s^3 - 3p = 119$, forgetting the factor $s$.`,
        md`Taking $\alpha^3 + \beta^3 = (\alpha + \beta)^3 = 125$.`,
      ],
    },
    {
      key: "quadratic-equations-symmetric-p2",
      subtopic: "standard-identities",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 6x + 4 = 0$, then $\alpha^4 + \beta^4$ equals:`,
      options: [
        { id: "A", text: md`$752$` },
        { id: "B", text: md`$768$` },
        { id: "C", text: md`$776$` },
        { id: "D", text: md`$784$` },
      ],
      correct: "A",
      hints: [
        md`First find $\alpha^2 + \beta^2 = s^2 - 2p$.`,
        md`Then $\alpha^4 + \beta^4 = (\alpha^2 + \beta^2)^2 - 2(\alpha\beta)^2$.`,
      ],
      solution: md`$s = 6$, $p = 4$.

$$\alpha^2 + \beta^2 = 36 - 8 = 28, \qquad \alpha^4 + \beta^4 = 28^2 - 2(4)^2 = 784 - 32 = 752.$$

Check with the recurrence $S_n = 6S_{n-1} - 4S_{n-2}$: $S_2 = 6(6) - 4(2) = 28$, $S_3 = 6(28) - 4(6) = 144$, $S_4 = 6(144) - 4(28) = 864 - 112 = 752$ ✓.`,
      commonMistakes: [
        md`Subtracting $(\alpha\beta)^2 = 16$ instead of $2(\alpha\beta)^2$, giving $768$.`,
        md`Subtracting $2\alpha\beta = 8$ instead of $2(\alpha\beta)^2$, giving $776$.`,
        md`Forgetting the correction entirely: $28^2 = 784$.`,
      ],
    },
    {
      key: "quadratic-equations-symmetric-p3",
      subtopic: "power-sums",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`If $\alpha$ and $\beta$ are the roots of $x^2 - 2x - 1 = 0$, find $\alpha^6 + \beta^6$.`,
      answer: 198,
      hints: [
        md`Each root satisfies $x^2 = 2x + 1$, so $S_n = 2S_{n-1} + S_{n-2}$.`,
        md`Start from $S_0 = 2$ and $S_1 = 2$.`,
      ],
      solution: md`Here $s = 2$ and $p = -1$, so $S_n = 2S_{n-1} + S_{n-2}$ with $S_0 = 2$, $S_1 = 2$:

$$
\begin{aligned}
S_2 &= 2(2) + 2 = 6,\\
S_3 &= 2(6) + 2 = 14,\\
S_4 &= 2(14) + 6 = 34,\\
S_5 &= 2(34) + 14 = 82,\\
S_6 &= 2(82) + 34 = 198.
\end{aligned}
$$

So $\alpha^6 + \beta^6 = 198$.

Check: $S_6 = S_3^2 - 2(\alpha\beta)^3 = 196 - 2(-1) = 198$ ✓.`,
      alternativeSolution: md`Use $\alpha^6 + \beta^6 = (\alpha^3 + \beta^3)^2 - 2(\alpha\beta)^3$. With $\alpha^3 + \beta^3 = s^3 - 3ps = 8 + 6 = 14$ and $(\alpha\beta)^3 = -1$: $196 + 2 = 198$.`,
      commonMistakes: [
        md`Writing the recurrence as $S_n = 2S_{n-1} - S_{n-2}$ (wrong sign of $p$; here $p = -1$).`,
        md`Starting with $S_0 = 1$.`,
      ],
    },
    {
      key: "quadratic-equations-symmetric-p4",
      subtopic: "power-sums",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Let $\alpha$ and $\beta$ be the roots of $x^2 - 4x - 3 = 0$, and let $a_n = \alpha^n - \beta^n$ for $n \ge 1$. The value of $\dfrac{a_{12} - 3a_{10}}{2a_{11}}$ is:`,
      options: [
        { id: "A", text: md`$2$` },
        { id: "B", text: md`$4$` },
        { id: "C", text: md`$-2$` },
        { id: "D", text: md`$\dfrac{1}{2}$` },
      ],
      correct: "A",
      hints: [
        md`Each root satisfies $x^2 = 4x + 3$. Multiply by $x^{10}$.`,
        md`So $\alpha^{12} = 4\alpha^{11} + 3\alpha^{10}$, and similarly for $\beta$. Subtract to get a relation between $a_{12}$, $a_{11}$, $a_{10}$.`,
      ],
      solution: md`Since $\alpha^2 = 4\alpha + 3$, multiplying by $\alpha^{10}$ gives $\alpha^{12} = 4\alpha^{11} + 3\alpha^{10}$. Likewise $\beta^{12} = 4\beta^{11} + 3\beta^{10}$. Subtracting:

$$a_{12} = 4a_{11} + 3a_{10} \quad\Longrightarrow\quad a_{12} - 3a_{10} = 4a_{11}.$$

Here $a_{11} \ne 0$, because the roots $2 \pm \sqrt7$ have different absolute values. Therefore

$$\frac{a_{12} - 3a_{10}}{2a_{11}} = \frac{4a_{11}}{2a_{11}} = 2.$$`,
      commonMistakes: [
        md`Forgetting the factor $2$ in the denominator and answering $4$.`,
        md`Writing $\alpha^2 = 4\alpha - 3$ (sign slip in the constant), after which the expression no longer simplifies.`,
        "Trying to compute the twelfth powers numerically.",
      ],
    },
    {
      key: "quadratic-equations-symmetric-p5",
      subtopic: "three-roots",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "multiple_correct",
      stem: md`Let $\alpha$, $\beta$, $\gamma$ be the roots of $x^3 - 3x^2 + x + 1 = 0$. Which of the following is/are correct?`,
      options: [
        { id: "A", text: md`$\alpha^2 + \beta^2 + \gamma^2 = 7$` },
        { id: "B", text: md`$\dfrac{1}{\alpha} + \dfrac{1}{\beta} + \dfrac{1}{\gamma} = 1$` },
        { id: "C", text: md`$\alpha^3 + \beta^3 + \gamma^3 = 15$` },
        { id: "D", text: md`$\alpha^2\beta^2 + \beta^2\gamma^2 + \gamma^2\alpha^2 = -5$` },
      ],
      correct: ["A", "C"],
      hints: [
        md`Read off $e_1 = \sum\alpha = 3$, $e_2 = \sum\alpha\beta = 1$, $e_3 = \alpha\beta\gamma = -1$. Watch the alternating signs.`,
        md`Use $\sum\alpha^2 = e_1^2 - 2e_2$, $\sum\tfrac{1}{\alpha} = \tfrac{e_2}{e_3}$, $\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3$, $\sum\alpha^2\beta^2 = e_2^2 - 2e_1e_3$.`,
      ],
      solution: md`For $x^3 - 3x^2 + x + 1 = 0$: $e_1 = 3$, $e_2 = 1$, $e_3 = -1$.

- **A — correct.** $\sum\alpha^2 = 9 - 2 = 7$.
- **B — incorrect.** $\sum\dfrac{1}{\alpha} = \dfrac{e_2}{e_3} = \dfrac{1}{-1} = -1$.
- **C — correct.** $\sum\alpha^3 = 27 - 3(3)(1) + 3(-1) = 27 - 9 - 3 = 15$.
- **D — incorrect.** $\sum\alpha^2\beta^2 = e_2^2 - 2e_1e_3 = 1 - 2(3)(-1) = 7$.

Check: $x = 1$ is a root, and the cubic factorises as $(x - 1)(x^2 - 2x - 1)$, with roots $1$ and $1 \pm \sqrt2$. Then $\sum\alpha^2 = 1 + 6 = 7$ and $\sum\alpha^3 = 1 + 14 = 15$ ✓.`,
      commonMistakes: [
        md`Taking $\alpha\beta\gamma = +1$ (forgetting $e_3 = -d/a$), which makes B appear correct.`,
        md`Writing $\sum\alpha^2\beta^2 = e_2^2 + 2e_1e_3$, which gives $-5$ (option D).`,
      ],
    },
  ],
};
