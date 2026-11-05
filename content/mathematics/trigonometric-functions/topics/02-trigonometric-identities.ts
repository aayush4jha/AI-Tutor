import { md, type TopicContent } from "../../../types";

export const trigonometricIdentities: TopicContent = {
  slug: "trigonometric-identities",
  name: "Trigonometric identities",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Trigonometrical identities",
    jee_advanced: "(implied by) addition and subtraction formulae, formulae involving multiple and sub-multiple angles",
  },
  prerequisites: ["trigonometric-functions-and-graphs"],
  subtopics: [
    { slug: "pythagorean-identities", name: "Pythagorean identities and finding all ratios" },
    { slug: "proving-identities", name: "Proving identities and conjugate pairs" },
    { slug: "powers-and-extremes", name: "Powers, extreme values and elimination" },
  ],
  objectives: [
    md`Derive the three Pythagorean identities from the unit circle and state where each is valid.`,
    md`Find all six trigonometric ratios from one ratio and the quadrant, with the correct signs.`,
    md`Prove identities by working on one side, converting to $\sin$ and $\cos$, and using conjugate pairs such as $\sec\theta \pm \tan\theta$.`,
    md`Calculate the extreme values of expressions such as $\sin^4 x + \cos^4 x$ and $a\tan^2 x + b\cot^2 x$, and eliminate $\theta$ between two relations.`,
  ],
  misconceptions: [
    md`Taking the positive square root automatically: $\cos\theta = \sqrt{1 - \sin^2\theta}$ is wrong in quadrants II and III.`,
    md`Writing $\sqrt{\cos^2\theta} = \cos\theta$: the correct simplification is $\lvert\cos\theta\rvert$.`,
    md`"Proving" an identity by operating on both sides at once (for example, squaring both sides), which can make a false statement look true.`,
    md`Assuming $\sin^4 x + \cos^4 x = 1$ by analogy with $\sin^2 x + \cos^2 x = 1$.`,
  ],
  keyFormulas: [
    { latex: String.raw`\sin^2\theta + \cos^2\theta = 1`, description: "Valid for every real θ" },
    { latex: String.raw`1 + \tan^2\theta = \sec^2\theta`, description: "Valid where cos θ ≠ 0" },
    { latex: String.raw`1 + \cot^2\theta = \operatorname{cosec}^2\theta`, description: "Valid where sin θ ≠ 0" },
    { latex: String.raw`(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1`, description: "Conjugate pair; similarly for cosec θ ± cot θ" },
    { latex: String.raw`\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta`, description: "Range [1/2, 1]" },
    { latex: String.raw`\sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta`, description: "Range [1/4, 1]" },
  ],
  lesson: {
    title: "Trigonometric Identities",
    overview: md`An identity is an equation that holds for **every** value of the variable for which both sides are defined. Almost every identity in trigonometry grows out of one fact: the point $(\cos\theta, \sin\theta)$ lies on the unit circle. In this lesson you will derive the Pythagorean identities, use them to find all ratios from one, learn reliable strategies for proving identities, and use them to find maximum and minimum values, a favourite JEE theme.`,
    sections: [
      {
        kind: "concept",
        id: "fundamental-identities",
        title: "The three Pythagorean identities",
        markdown: md`The point $P(\theta) = (\cos\theta, \sin\theta)$ lies on the circle $x^2 + y^2 = 1$, so for **every** real $\theta$

$$\sin^2\theta + \cos^2\theta = 1.$$

(Here $\sin^2\theta$ means $(\sin\theta)^2$.)

Dividing by $\cos^2\theta$, which is allowed only when $\cos\theta \ne 0$:

$$\tan^2\theta + 1 = \sec^2\theta.$$

Dividing instead by $\sin^2\theta$, allowed when $\sin\theta \ne 0$:

$$1 + \cot^2\theta = \operatorname{cosec}^2\theta.$$

Each identity is true exactly where both sides are defined. Together with the **reciprocal relations** ($\sec = 1/\cos$, $\operatorname{cosec} = 1/\sin$, $\cot = 1/\tan$) and the **quotient relation** $\tan\theta = \sin\theta / \cos\theta$, they let you rewrite any expression in $\sin$ and $\cos$ alone.

**Immediate consequences.**

- $\sec^2\theta = 1 + \tan^2\theta \ge 1$, so $\lvert\sec\theta\rvert \ge 1$; likewise $\lvert\operatorname{cosec}\theta\rvert \ge 1$.
- Rearranged forms are just as useful: $1 - \sin^2\theta = \cos^2\theta$, $\sec^2\theta - \tan^2\theta = 1$, $\operatorname{cosec}^2\theta - \cot^2\theta = 1$.
- Every function can be written in terms of any other, up to a sign. For example, $\cos\theta = \pm\sqrt{1 - \sin^2\theta}$ and $\tan\theta = \pm\dfrac{\sin\theta}{\sqrt{1 - \sin^2\theta}}$; the sign comes from the quadrant.`,
      },
      {
        kind: "concept",
        id: "one-ratio-gives-all",
        title: "From one ratio to all six",
        markdown: md`Given one ratio and the quadrant, all six ratios are fixed. A reliable two-step method:

1. **Magnitudes from a reference triangle.** Ignore signs and draw a right triangle with the given ratio. For $\tan\theta = \tfrac{5}{12}$, take opposite side $5$, adjacent side $12$, and hypotenuse $\sqrt{5^2 + 12^2} = 13$. Then $\lvert\sin\theta\rvert = \tfrac{5}{13}$, $\lvert\cos\theta\rvert = \tfrac{12}{13}$.
2. **Signs from the quadrant.** Attach the sign each function has in the given quadrant (All, Sin, Tan, Cos).

The reason this works: the identities fix the magnitudes ($\cos^2\theta = 1/\sec^2\theta = 1/(1 + \tan^2\theta)$), while the quadrant fixes the signs of $x$ and $y$ on the unit circle.

**Why the quadrant matters.** $\sin\theta = \tfrac35$ alone does not determine $\cos\theta$: it could be $\tfrac45$ (quadrant I) or $-\tfrac45$ (quadrant II). A question that gives one ratio without a quadrant has two possible answers for the others, so read the conditions on $\theta$ carefully.

**Square roots.** In simplifications, $\sqrt{\cos^2\theta} = \lvert\cos\theta\rvert$, not $\cos\theta$. For example, for $\tfrac{\pi}{2} < \theta < \pi$,

$$\sqrt{1 - \sin^2\theta} = \lvert\cos\theta\rvert = -\cos\theta.$$`,
      },
      {
        kind: "example",
        id: "example-all-ratios",
        title: "Worked example: ratios in the second quadrant",
        problem: md`If $\tan\theta = -\dfrac{5}{12}$ and $\dfrac{\pi}{2} < \theta < \pi$, find $\sin\theta + \cos\theta$ and $\sec\theta$.`,
        solution: md`**Magnitudes.** With opposite side $5$ and adjacent side $12$, the hypotenuse is $\sqrt{25 + 144} = 13$. So $\lvert\sin\theta\rvert = \tfrac{5}{13}$ and $\lvert\cos\theta\rvert = \tfrac{12}{13}$.

**Signs.** In quadrant II, $\sin\theta > 0$ and $\cos\theta < 0$ (consistent with $\tan\theta < 0$). Hence

$$\sin\theta = \frac{5}{13}, \qquad \cos\theta = -\frac{12}{13}.$$

**Answers.**

$$\sin\theta + \cos\theta = \frac{5 - 12}{13} = -\frac{7}{13}, \qquad \sec\theta = \frac{1}{\cos\theta} = -\frac{13}{12}.$$

**Check with an identity:** $1 + \tan^2\theta = 1 + \tfrac{25}{144} = \tfrac{169}{144} = \sec^2\theta$. ✓`,
      },
      {
        kind: "concept",
        id: "proving-identities",
        title: "Strategies for proving identities",
        markdown: md`To prove $\text{LHS} = \text{RHS}$, **start from one side** (usually the more complicated one) and transform it until it becomes the other. Never square or cross-multiply both sides of the statement you are trying to prove: that assumes what you want to show, and can "prove" false results.

**Toolkit.**

1. **Convert to $\sin$ and $\cos$** when nothing else suggests itself.
2. **Combine fractions** over a common denominator.
3. **Multiply by a conjugate.** Because $(1 - \cos\theta)(1 + \cos\theta) = \sin^2\theta$,
$$\frac{1 - \cos\theta}{\sin\theta} = \frac{(1 - \cos\theta)(1 + \cos\theta)}{\sin\theta\,(1 + \cos\theta)} = \frac{\sin^2\theta}{\sin\theta\,(1 + \cos\theta)} = \frac{\sin\theta}{1 + \cos\theta}.$$
4. **Replace 1 cleverly.** The conjugate pairs
$$(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1, \qquad (\operatorname{cosec}\theta - \cot\theta)(\operatorname{cosec}\theta + \cot\theta) = 1$$
let you write $1 = \sec^2\theta - \tan^2\theta$ and factor.

**Illustration of tool 4.** Prove $\dfrac{\tan\theta + \sec\theta - 1}{\tan\theta - \sec\theta + 1} = \dfrac{1 + \sin\theta}{\cos\theta}$.

In the numerator replace $1$ by $\sec^2\theta - \tan^2\theta = (\sec\theta - \tan\theta)(\sec\theta + \tan\theta)$:

$$\tan\theta + \sec\theta - (\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = (\sec\theta + \tan\theta)\left(1 - \sec\theta + \tan\theta\right).$$

The bracket is exactly the denominator, so the LHS equals $\sec\theta + \tan\theta = \dfrac{1 + \sin\theta}{\cos\theta}$. ∎

**A useful consequence.** If $\sec\theta + \tan\theta = k$, then $\sec\theta - \tan\theta = \dfrac{1}{k}$. Adding and subtracting gives $\sec\theta$ and $\tan\theta$ separately, without any square roots.`,
      },
      {
        kind: "example",
        id: "example-sec-plus-tan",
        title: "Worked example: using a conjugate pair",
        problem: md`If $\sec\theta + \tan\theta = 3$, find $\sin\theta$.`,
        solution: md`Since $(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = \sec^2\theta - \tan^2\theta = 1$,

$$\sec\theta - \tan\theta = \frac13.$$

Adding and subtracting the two equations:

$$2\sec\theta = 3 + \frac13 = \frac{10}{3} \Rightarrow \sec\theta = \frac53, \qquad 2\tan\theta = 3 - \frac13 = \frac83 \Rightarrow \tan\theta = \frac43.$$

Then $\cos\theta = \tfrac35$ and

$$\sin\theta = \tan\theta\cos\theta = \frac43 \cdot \frac35 = \frac45.$$

**Check:** $\sin^2\theta + \cos^2\theta = \tfrac{16}{25} + \tfrac{9}{25} = 1$. ✓ The signs come out automatically: no quadrant needs to be assumed, because both $\sec\theta$ and $\tan\theta$ were found with their signs.`,
      },
      {
        kind: "concept",
        id: "powers-and-extremes",
        title: "Higher powers, extreme values and elimination",
        markdown: md`Write $s = \sin^2\theta$ and $c = \cos^2\theta$, so $s + c = 1$.

**Fourth powers.** $\sin^4\theta + \cos^4\theta = s^2 + c^2 = (s + c)^2 - 2sc = 1 - 2\sin^2\theta\cos^2\theta.$

**Sixth powers.** Using $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$:

$$\sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta.$$

**Range of the product.** By AM–GM, $sc \le \left(\tfrac{s + c}{2}\right)^2 = \tfrac14$, with equality when $s = c = \tfrac12$ (at $\theta = \tfrac{\pi}{4}$); and $sc \ge 0$, with equality when $\sin\theta = 0$ or $\cos\theta = 0$. So $0 \le \sin^2\theta\cos^2\theta \le \tfrac14$, and therefore

$$\tfrac12 \le \sin^4\theta + \cos^4\theta \le 1, \qquad \tfrac14 \le \sin^6\theta + \cos^6\theta \le 1.$$

**AM–GM with reciprocal pairs.** For positive $a, b$ and $\tan\theta \ne 0$ (with $\theta$ not an odd multiple of $\tfrac{\pi}{2}$),

$$a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab\,\tan^2\theta\cot^2\theta} = 2\sqrt{ab},$$

with equality when $a\tan^2\theta = b\cot^2\theta$, i.e. $\tan^2\theta = \sqrt{b/a}$. Always confirm that the equality case can actually occur; a bound that is never attained is not a minimum.

**Elimination.** To eliminate $\theta$ between two relations, isolate two functions that appear in an identity. If $x = a\sec\theta$ and $y = b\tan\theta$, then $\sec\theta = x/a$, $\tan\theta = y/b$, and $\sec^2\theta - \tan^2\theta = 1$ gives

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1.$$`,
      },
      {
        kind: "check",
        id: "check-range-fourth-powers",
        title: "Quick check",
        prompt: md`As $x$ varies over all real numbers, the set of values taken by $\sin^4 x + \cos^4 x$ is:`,
        options: [
          { id: "A", text: md`$[0, 1]$` },
          { id: "B", text: md`$\left[\tfrac12, 1\right]$` },
          { id: "C", text: md`$\left[\tfrac14, 1\right]$` },
          { id: "D", text: md`$\{1\}$` },
        ],
        correctOptionId: "B",
        explanation: md`$\sin^4 x + \cos^4 x = 1 - 2\sin^2 x\cos^2 x$, and $0 \le \sin^2 x\cos^2 x \le \tfrac14$. The expression is $1$ when $\sin x\cos x = 0$ (e.g. $x = 0$) and $1 - \tfrac24 = \tfrac12$ when $x = \tfrac{\pi}{4}$. Since it varies continuously, it takes every value in $\left[\tfrac12, 1\right]$. Option C is the range of $\sin^6 x + \cos^6 x$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\sin^2\theta + \cos^2\theta = 1$ for all $\theta$; $1 + \tan^2\theta = \sec^2\theta$ (where $\cos\theta \ne 0$); $1 + \cot^2\theta = \operatorname{cosec}^2\theta$ (where $\sin\theta \ne 0$).
- One ratio plus the quadrant fixes all six: magnitudes from a reference triangle, signs from the quadrant. $\sqrt{\cos^2\theta} = \lvert\cos\theta\rvert$.
- Prove identities by transforming one side. Tools: convert to $\sin$, $\cos$; combine fractions; multiply by a conjugate; replace $1$ by $\sec^2\theta - \tan^2\theta$.
- $\sec\theta + \tan\theta = k \Rightarrow \sec\theta - \tan\theta = 1/k$; similarly for $\operatorname{cosec}\theta \pm \cot\theta$.
- $\sin^4 + \cos^4 = 1 - 2\sin^2\cos^2 \in \left[\tfrac12, 1\right]$; $\sin^6 + \cos^6 = 1 - 3\sin^2\cos^2 \in \left[\tfrac14, 1\right]$.
- $a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab}$ for $a, b > 0$; check the equality case is attainable.
- Eliminate $\theta$ by isolating two functions linked by an identity.`,
      },
    ],
  },
  notes: md`## Trigonometric identities

### The fundamental identities
$$\sin^2\theta + \cos^2\theta = 1 \quad (\text{all } \theta)$$
$$1 + \tan^2\theta = \sec^2\theta \quad (\cos\theta \ne 0)$$
$$1 + \cot^2\theta = \operatorname{cosec}^2\theta \quad (\sin\theta \ne 0)$$

**Derivation.** $(\cos\theta, \sin\theta)$ lies on $x^2 + y^2 = 1$; divide by $\cos^2\theta$ or $\sin^2\theta$ for the other two.

Reciprocal and quotient relations: $\sec\theta = \tfrac{1}{\cos\theta}$, $\operatorname{cosec}\theta = \tfrac{1}{\sin\theta}$, $\cot\theta = \tfrac{1}{\tan\theta} = \tfrac{\cos\theta}{\sin\theta}$.

### Finding all ratios from one
1. Reference right triangle for magnitudes (Pythagoras for the third side).
2. Quadrant for signs: All, Sin, Tan, Cos in quadrants I to IV.

Without a quadrant, the other ratios are determined only up to sign.

### Conjugate pairs
$$(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1, \qquad (\operatorname{cosec}\theta + \cot\theta)(\operatorname{cosec}\theta - \cot\theta) = 1$$
If $\sec\theta + \tan\theta = k$: $\sec\theta = \tfrac12\left(k + \tfrac1k\right)$, $\tan\theta = \tfrac12\left(k - \tfrac1k\right)$.

Also $\dfrac{1 - \cos\theta}{\sin\theta} = \dfrac{\sin\theta}{1 + \cos\theta}$ and $\sqrt{\dfrac{1 - \sin\theta}{1 + \sin\theta}} = \dfrac{1 - \sin\theta}{\lvert\cos\theta\rvert}$.

### Powers and extreme values
- $\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta$, range $\left[\tfrac12, 1\right]$.
- $\sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta$, range $\left[\tfrac14, 1\right]$.
- $0 \le \sin^2\theta\cos^2\theta \le \tfrac14$ (AM–GM on $\sin^2\theta$ and $\cos^2\theta$).
- $a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab}$ ($a, b > 0$), equality at $\tan^2\theta = \sqrt{b/a}$.
- Equality must be attainable: for $a\sin^2\theta + b\operatorname{cosec}^2\theta$ with $b > a > 0$, AM–GM would need $\sin^2\theta = \sqrt{b/a} > 1$, so the true minimum is $a + b$ (at $\sin^2\theta = 1$).

### Elimination
Isolate two functions tied by an identity: $x = a\sec\theta$, $y = b\tan\theta$ gives $\tfrac{x^2}{a^2} - \tfrac{y^2}{b^2} = 1$; $x = a\cos\theta$, $y = b\sin\theta$ gives $\tfrac{x^2}{a^2} + \tfrac{y^2}{b^2} = 1$.

### How to prove an identity
Work on one side only. Convert to $\sin$ and $\cos$, combine fractions, multiply by conjugates, and replace $1$ by a Pythagorean expression when it helps factorise.

### Common mistakes
- Dropping the $\pm$ (or the modulus) when taking a square root.
- Squaring both sides of the identity to be proved.
- Treating $\sin^4 + \cos^4$ as $1$.
- Using AM–GM when the equality case cannot occur.`,
  practice: [
    {
      key: "trigonometric-functions-ident-p1",
      subtopic: "pythagorean-identities",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`If $\cos\theta = -\dfrac35$ and $\pi < \theta < \dfrac{3\pi}{2}$, find the value of $\tan\theta + \sec\theta$.`,
      options: [
        { id: "A", text: md`$-\dfrac13$` },
        { id: "B", text: md`$\dfrac13$` },
        { id: "C", text: md`$-3$` },
        { id: "D", text: md`$3$` },
      ],
      correct: "A",
      hints: [
        md`Find $\lvert\sin\theta\rvert$ from $\sin^2\theta + \cos^2\theta = 1$, then fix its sign from the quadrant.`,
        md`In quadrant III, $\sin\theta < 0$, $\cos\theta < 0$, so $\tan\theta > 0$ and $\sec\theta < 0$.`,
      ],
      solution: md`$\sin^2\theta = 1 - \tfrac{9}{25} = \tfrac{16}{25}$, and in quadrant III $\sin\theta < 0$, so $\sin\theta = -\tfrac45$.

$$\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{-4/5}{-3/5} = \frac43, \qquad \sec\theta = \frac{1}{\cos\theta} = -\frac53.$$

$$\tan\theta + \sec\theta = \frac43 - \frac53 = -\frac13.$$`,
      commonMistakes: [
        md`Taking $\tan\theta$ negative in quadrant III, giving $-\tfrac43 - \tfrac53 = -3$.`,
        md`Taking $\sec\theta$ positive, giving $\tfrac43 + \tfrac53 = 3$.`,
      ],
    },
    {
      key: "trigonometric-functions-ident-p2",
      subtopic: "proving-identities",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For $\dfrac{\pi}{2} < \theta < \pi$, the expression $\sqrt{\dfrac{1 - \sin\theta}{1 + \sin\theta}}$ equals:`,
      options: [
        { id: "A", text: md`$\sec\theta - \tan\theta$` },
        { id: "B", text: md`$\tan\theta - \sec\theta$` },
        { id: "C", text: md`$\sec\theta + \tan\theta$` },
        { id: "D", text: md`$-(\sec\theta + \tan\theta)$` },
      ],
      correct: "B",
      hints: [
        md`Multiply the numerator and denominator inside the root by $1 - \sin\theta$.`,
        md`You will reach $\dfrac{1 - \sin\theta}{\sqrt{\cos^2\theta}}$. What is $\sqrt{\cos^2\theta}$ in quadrant II?`,
      ],
      solution: md`Multiply inside the root by $\dfrac{1 - \sin\theta}{1 - \sin\theta}$:

$$\sqrt{\frac{(1 - \sin\theta)^2}{1 - \sin^2\theta}} = \frac{\lvert 1 - \sin\theta\rvert}{\sqrt{\cos^2\theta}} = \frac{1 - \sin\theta}{\lvert\cos\theta\rvert}.$$

Here $1 - \sin\theta > 0$ always, and in quadrant II $\cos\theta < 0$, so $\lvert\cos\theta\rvert = -\cos\theta$:

$$\frac{1 - \sin\theta}{-\cos\theta} = -\sec\theta + \tan\theta = \tan\theta - \sec\theta.$$

Check at $\theta = \tfrac{2\pi}{3}$: $\sin\theta = \tfrac{\sqrt3}{2}$, and the left side is $\sqrt{\tfrac{2 - \sqrt3}{2 + \sqrt3}} = 2 - \sqrt3 \approx 0.27$. On the right, $\tan\theta - \sec\theta = -\sqrt3 - (-2) = 2 - \sqrt3$. ✓`,
      commonMistakes: [
        md`Writing $\sqrt{\cos^2\theta} = \cos\theta$, which gives option A, a negative number in quadrant II, although a square root is never negative.`,
      ],
    },
    {
      key: "trigonometric-functions-ident-p3",
      subtopic: "proving-identities",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`If $\operatorname{cosec}\theta - \cot\theta = \dfrac14$, find $\cos\theta$.`,
      options: [
        { id: "A", text: md`$\dfrac{15}{17}$` },
        { id: "B", text: md`$\dfrac{8}{17}$` },
        { id: "C", text: md`$-\dfrac{15}{17}$` },
        { id: "D", text: md`$\dfrac{17}{15}$` },
      ],
      correct: "A",
      hints: [
        md`$(\operatorname{cosec}\theta - \cot\theta)(\operatorname{cosec}\theta + \cot\theta) = 1$. What is $\operatorname{cosec}\theta + \cot\theta$?`,
        md`Add and subtract to find $\operatorname{cosec}\theta$ and $\cot\theta$, then use $\cos\theta = \cot\theta / \operatorname{cosec}\theta$.`,
      ],
      solution: md`Since $\operatorname{cosec}^2\theta - \cot^2\theta = 1$, we get $\operatorname{cosec}\theta + \cot\theta = 4$. Then

$$2\operatorname{cosec}\theta = 4 + \tfrac14 = \tfrac{17}{4} \Rightarrow \operatorname{cosec}\theta = \tfrac{17}{8}, \qquad 2\cot\theta = 4 - \tfrac14 = \tfrac{15}{4} \Rightarrow \cot\theta = \tfrac{15}{8}.$$

$$\cos\theta = \frac{\cot\theta}{\operatorname{cosec}\theta} = \cot\theta\,\sin\theta = \frac{15}{8} \cdot \frac{8}{17} = \frac{15}{17}.$$

Check: $\sin\theta = \tfrac{8}{17}$ and $\tfrac{64 + 225}{289} = 1$. ✓`,
      commonMistakes: [
        md`Reporting $\sin\theta = \tfrac{8}{17}$ instead of $\cos\theta$.`,
        md`Subtracting the wrong way round, getting $\cot\theta = -\tfrac{15}{8}$.`,
        md`Computing $\operatorname{cosec}\theta / \cot\theta = \tfrac{17}{15}$, which is $\sec\theta$ (and greater than 1, so it cannot be a cosine).`,
      ],
    },
    {
      key: "trigonometric-functions-ident-p4",
      subtopic: "powers-and-extremes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`Find the minimum value of $16\tan^2\theta + 9\cot^2\theta$, where $\theta$ is not an integer multiple of $\dfrac{\pi}{2}$.`,
      answer: 24,
      hints: [
        md`Both terms are positive and their product is constant. Which inequality does that suggest?`,
        md`AM–GM: $16\tan^2\theta + 9\cot^2\theta \ge 2\sqrt{16 \cdot 9}$. Check that equality is possible.`,
      ],
      solution: md`Both terms are positive, and $\tan^2\theta \cdot \cot^2\theta = 1$. By AM–GM,

$$16\tan^2\theta + 9\cot^2\theta \ge 2\sqrt{16\tan^2\theta \cdot 9\cot^2\theta} = 2\sqrt{144} = 24.$$

Equality needs $16\tan^2\theta = 9\cot^2\theta$, i.e. $\tan^4\theta = \tfrac{9}{16}$, so $\tan^2\theta = \tfrac34$. This happens, for example, at $\tan\theta = \tfrac{\sqrt3}{2}$: then $16 \cdot \tfrac34 + 9 \cdot \tfrac43 = 12 + 12 = 24$.

The minimum value is $24$.`,
      commonMistakes: [
        md`Adding the coefficients ($25$), as if the minimum occurred at $\tan\theta = 1$.`,
        md`Forgetting the factor 2 in AM–GM and answering $12$.`,
      ],
    },
    {
      key: "trigonometric-functions-ident-p5",
      subtopic: "powers-and-extremes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Let $0 < \theta < \dfrac{\pi}{2}$, and let $\tan\theta + \sin\theta = m$ and $\tan\theta - \sin\theta = n$. Which relation between $m$ and $n$ holds?`,
      options: [
        { id: "A", text: md`$m^2 - n^2 = 4\sqrt{mn}$` },
        { id: "B", text: md`$m^2 - n^2 = 2\sqrt{mn}$` },
        { id: "C", text: md`$m^2 - n^2 = 4mn$` },
        { id: "D", text: md`$m^2 + n^2 = 4\sqrt{mn}$` },
      ],
      correct: "A",
      hints: [
        md`Compute $m^2 - n^2$ as $(m + n)(m - n)$, and compute $mn$ separately.`,
        md`$mn = \tan^2\theta - \sin^2\theta$. Factor out $\sin^2\theta$ and use $\sec^2\theta - 1 = \tan^2\theta$.`,
      ],
      solution: md`$$m^2 - n^2 = (m + n)(m - n) = (2\tan\theta)(2\sin\theta) = 4\tan\theta\sin\theta.$$

$$mn = \tan^2\theta - \sin^2\theta = \sin^2\theta\left(\frac{1}{\cos^2\theta} - 1\right) = \sin^2\theta\tan^2\theta.$$

For $0 < \theta < \tfrac{\pi}{2}$ both $\sin\theta$ and $\tan\theta$ are positive, so $\sqrt{mn} = \sin\theta\tan\theta$. Therefore

$$m^2 - n^2 = 4\sqrt{mn}.$$

Numerical check at $\theta = 0.7$: $m \approx 1.4865$, $n \approx 0.1981$, $m^2 - n^2 \approx 2.170$ and $4\sqrt{mn} \approx 2.170$, while $4mn \approx 1.178$ and $m^2 + n^2 \approx 2.249$.`,
      commonMistakes: [
        md`Forgetting that $(m + n)(m - n)$ carries two factors of 2, giving option B.`,
        md`Confusing $mn = \sin^2\theta\tan^2\theta$ with its square root, giving option C.`,
      ],
    },
  ],
};
