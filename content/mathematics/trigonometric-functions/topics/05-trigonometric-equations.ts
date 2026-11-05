import { md, type TopicContent } from "../../../types";

export const trigonometricEquations: TopicContent = {
  slug: "trigonometric-equations",
  name: "General solution of trigonometric equations",
  difficulty: 4,
  estimatedMinutes: 90,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "general solution of trigonometric equations",
  },
  prerequisites: ["addition-and-subtraction-formulae", "multiple-and-sub-multiple-angles"],
  subtopics: [
    { slug: "general-solutions", name: "Principal and general solutions" },
    { slug: "reducible-equations", name: "Factorisation, quadratics and sum-to-product" },
    { slug: "linear-combination", name: "Equations of the form a cos θ + b sin θ = c" },
    { slug: "solutions-in-interval", name: "Counting solutions and extraneous roots" },
  ],
  objectives: [
    md`Derive the general solutions of $\sin\theta = \sin\alpha$, $\cos\theta = \cos\alpha$ and $\tan\theta = \tan\alpha$.`,
    md`Solve equations by factorisation, by reduction to a quadratic, by sum-to-product, and by writing $a\cos\theta + b\sin\theta$ as a single cosine.`,
    md`Identify and reject extraneous roots introduced by squaring or by functions that are undefined, and recover roots lost by cancelling a common factor.`,
    md`Count the solutions in a given interval from the general solution, and use boundedness to solve equations such as $\sin 2x + \cos 4x = 2$.`,
  ],
  misconceptions: [
    md`Writing the general solution of $\sin\theta = \sin\alpha$ as $\theta = 2n\pi \pm \alpha$, which is the form for cosine.`,
    md`Cancelling a common factor such as $\cos x$ from both sides, which silently loses the solutions where that factor is zero.`,
    md`Keeping roots at which $\tan x$, $\sec x$, $\cot x$ or $\operatorname{cosec} x$ in the original equation is undefined.`,
    md`Squaring both sides and not checking the results in the original equation.`,
  ],
  keyFormulas: [
    { latex: String.raw`\sin\theta = \sin\alpha \iff \theta = n\pi + (-1)^n\alpha`, description: "n any integer" },
    { latex: String.raw`\cos\theta = \cos\alpha \iff \theta = 2n\pi \pm \alpha`, description: "n any integer" },
    { latex: String.raw`\tan\theta = \tan\alpha \iff \theta = n\pi + \alpha`, description: "Both sides defined" },
    { latex: String.raw`\sin^2\theta = \sin^2\alpha \iff \theta = n\pi \pm \alpha`, description: "Same for cos² and tan²" },
    { latex: String.raw`\sin\theta = 0 \iff \theta = n\pi, \quad \cos\theta = 0 \iff \theta = (2n + 1)\tfrac{\pi}{2}`, description: "Zeros of sine and cosine" },
    { latex: String.raw`a\cos\theta + b\sin\theta = c \text{ is solvable} \iff \lvert c \rvert \le \sqrt{a^2 + b^2}`, description: "Condition for a linear trigonometric equation" },
  ],
  lesson: {
    title: "General Solution of Trigonometric Equations",
    overview: md`An equation like $\sin x = \tfrac12$ has infinitely many solutions, because sine is periodic. JEE asks for all of them at once, in a **general solution** written with an integer parameter $n$, or for exactly those in a given interval. In this lesson you will derive the three standard general solutions, learn the main methods for reducing harder equations to them, see how roots can be gained or lost along the way, and practise counting solutions in an interval.`,
    sections: [
      {
        kind: "concept",
        id: "principal-and-general",
        title: "Principal solutions and general solutions",
        markdown: md`A **solution** of a trigonometric equation is a value of the variable that satisfies it. Solutions in $[0, 2\pi)$ are called **principal solutions**. Because the functions are periodic, each principal solution generates infinitely many others; a formula containing an arbitrary integer $n$ that lists **all** solutions is the **general solution**. Throughout, $n \in \mathbb{Z}$.

**The zeros.** On the unit circle, $\sin\theta = 0$ when $P(\theta)$ is on the $x$-axis and $\cos\theta = 0$ when it is on the $y$-axis:

$$\sin\theta = 0 \iff \theta = n\pi, \qquad \cos\theta = 0 \iff \theta = (2n + 1)\frac{\pi}{2}, \qquad \tan\theta = 0 \iff \theta = n\pi.$$

**Deriving $\sin\theta = \sin\alpha$.** Move everything to one side and use sum-to-product:

$$\sin\theta - \sin\alpha = 2\cos\frac{\theta + \alpha}{2}\sin\frac{\theta - \alpha}{2} = 0.$$

So either $\tfrac{\theta - \alpha}{2} = m\pi$, giving $\theta = 2m\pi + \alpha$, or $\tfrac{\theta + \alpha}{2} = (2m + 1)\tfrac{\pi}{2}$, giving $\theta = (2m + 1)\pi - \alpha$. The first family has even multiples of $\pi$ with $+\alpha$; the second has odd multiples with $-\alpha$. Both are captured by

$$\theta = n\pi + (-1)^n\alpha.$$

**Deriving $\cos\theta = \cos\alpha$.** Now $\cos\theta - \cos\alpha = -2\sin\tfrac{\theta + \alpha}{2}\sin\tfrac{\theta - \alpha}{2} = 0$, so $\theta + \alpha = 2n\pi$ or $\theta - \alpha = 2n\pi$:

$$\theta = 2n\pi \pm \alpha.$$

**Deriving $\tan\theta = \tan\alpha$.** $\tan\theta - \tan\alpha = \dfrac{\sin(\theta - \alpha)}{\cos\theta\cos\alpha} = 0$ gives $\theta - \alpha = n\pi$:

$$\theta = n\pi + \alpha.$$

Geometrically: two angles have the same sine when their points on the unit circle are mirror images in the $y$-axis, the same cosine when they are mirror images in the $x$-axis, and the same tangent when they are equal or diametrically opposite.`,
      },
      {
        kind: "concept",
        id: "standard-forms",
        title: "The standard forms",
        markdown: md`To solve $\sin\theta = k$ (with $\lvert k\rvert \le 1$), choose **one** convenient $\alpha$ with $\sin\alpha = k$, usually the one in $\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$, and apply the formula.

| Equation | General solution | Convenient $\alpha$ |
|---|---|---|
| $\sin\theta = \sin\alpha$ | $n\pi + (-1)^n\alpha$ | $\alpha \in \left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$ |
| $\cos\theta = \cos\alpha$ | $2n\pi \pm \alpha$ | $\alpha \in [0, \pi]$ |
| $\tan\theta = \tan\alpha$ | $n\pi + \alpha$ | $\alpha \in \left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right)$ |
| $\sin^2\theta = \sin^2\alpha$ | $n\pi \pm \alpha$ | any |
| $\cos^2\theta = \cos^2\alpha$ | $n\pi \pm \alpha$ | any |
| $\tan^2\theta = \tan^2\alpha$ | $n\pi \pm \alpha$ | any |

The squared forms follow from the first three: for example $\sin^2\theta = \sin^2\alpha$ means $\cos 2\theta = \cos 2\alpha$ (by $\cos 2x = 1 - 2\sin^2 x$), so $2\theta = 2n\pi \pm 2\alpha$.

**Examples.**

- $\sin\theta = -\tfrac12$: take $\alpha = -\tfrac{\pi}{6}$, so $\theta = n\pi + (-1)^n\left(-\tfrac{\pi}{6}\right) = n\pi + (-1)^{n+1}\tfrac{\pi}{6}$.
- $\cos\theta = -\tfrac12$: take $\alpha = \tfrac{2\pi}{3}$, so $\theta = 2n\pi \pm \tfrac{2\pi}{3}$.
- $\tan 2\theta = -1$: $2\theta = n\pi - \tfrac{\pi}{4}$, so $\theta = \tfrac{n\pi}{2} - \tfrac{\pi}{8}$.

**Different-looking answers can be equal.** $n\pi \pm \tfrac{\pi}{3}$ and "$2n\pi \pm \tfrac{\pi}{3}$ or $2n\pi \pm \tfrac{2\pi}{3}$" describe the same set. To compare two answers, list the solutions each gives in $[0, 2\pi)$.`,
      },
      {
        kind: "concept",
        id: "methods",
        title: "Methods for harder equations, and roots gained or lost",
        markdown: md`The aim is always to reach one or more standard forms.

1. **Factorise.** Bring everything to one side and factor; set each factor to zero. **Never cancel a factor that can be zero.** In $\sin 2x = \cos x$, writing $2\sin x\cos x = \cos x$ and cancelling $\cos x$ loses $x = (2n + 1)\tfrac{\pi}{2}$. Instead write $\cos x(2\sin x - 1) = 0$.
2. **Quadratic in one function.** Use identities to express everything in one function, solve the quadratic, and reject values outside the range (for example $\sin x = 2$).
3. **Sum-to-product.** Pair terms whose angles average to a common angle: $\cos x + \cos 3x = 2\cos 2x\cos x$.
4. **Homogeneous equations.** In $a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0$, first check whether $\cos x = 0$ is a solution (it is iff $a = 0$), then divide by $\cos^2 x$ to get a quadratic in $\tan x$.
5. **Linear combination.** $a\cos\theta + b\sin\theta = c$: divide by $R = \sqrt{a^2 + b^2}$ to get $\cos(\theta - \alpha) = \tfrac{c}{R}$, where $\cos\alpha = \tfrac{a}{R}$, $\sin\alpha = \tfrac{b}{R}$. Solvable **iff** $\lvert c\rvert \le R$.

**Extraneous roots.** Two operations can add false roots:

- **Squaring** both sides: $\sin x = -\cos x$ and $\sin x = \cos x$ have the same square.
- **Clearing denominators**: an equation containing $\tan x$, $\sec x$, $\cot x$ or $\operatorname{cosec} x$ is meaningless where those are undefined. After multiplying through by $\cos x$ or $\sin x$, any root with $\cos x = 0$ (or $\sin x = 0$) must be rejected.

Always substitute candidate roots back into the **original** equation, or at least check its domain.`,
      },
      {
        kind: "example",
        id: "example-quadratic",
        title: "Worked example: a quadratic in sin θ",
        problem: md`Find the general solution of $2\cos^2\theta + 3\sin\theta = 0$.`,
        solution: md`Write everything in terms of $\sin\theta$ using $\cos^2\theta = 1 - \sin^2\theta$:

$$2(1 - \sin^2\theta) + 3\sin\theta = 0 \;\Rightarrow\; 2\sin^2\theta - 3\sin\theta - 2 = 0.$$

Factorise:

$$(2\sin\theta + 1)(\sin\theta - 2) = 0.$$

$\sin\theta = 2$ is impossible, since $\lvert\sin\theta\rvert \le 1$. So $\sin\theta = -\tfrac12 = \sin\left(-\tfrac{\pi}{6}\right)$, and

$$\theta = n\pi + (-1)^n\left(-\frac{\pi}{6}\right) = n\pi + (-1)^{n+1}\frac{\pi}{6}, \qquad n \in \mathbb{Z}.$$

**Check:** $n = 1$ gives $\theta = \pi + \tfrac{\pi}{6} = \tfrac{7\pi}{6}$: $2\cos^2\tfrac{7\pi}{6} + 3\sin\tfrac{7\pi}{6} = 2\cdot\tfrac34 - \tfrac32 = 0$. ✓ In $[0, 2\pi)$ the solutions are $\tfrac{7\pi}{6}$ and $\tfrac{11\pi}{6}$.`,
      },
      {
        kind: "example",
        id: "example-linear",
        title: "Worked example: a cos θ + b sin θ = c",
        problem: md`Find the general solution of $\sqrt3\cos\theta + \sin\theta = \sqrt2$.`,
        solution: md`Here $a = \sqrt3$, $b = 1$, so $R = \sqrt{3 + 1} = 2$, and $\lvert c\rvert = \sqrt2 \le 2$, so solutions exist. Divide by $2$:

$$\frac{\sqrt3}{2}\cos\theta + \frac12\sin\theta = \frac{1}{\sqrt2}.$$

Recognise $\cos\tfrac{\pi}{6} = \tfrac{\sqrt3}{2}$ and $\sin\tfrac{\pi}{6} = \tfrac12$:

$$\cos\theta\cos\frac{\pi}{6} + \sin\theta\sin\frac{\pi}{6} = \cos\left(\theta - \frac{\pi}{6}\right) = \frac{1}{\sqrt2} = \cos\frac{\pi}{4}.$$

Hence

$$\theta - \frac{\pi}{6} = 2n\pi \pm \frac{\pi}{4} \;\Rightarrow\; \theta = 2n\pi + \frac{5\pi}{12} \quad\text{or}\quad \theta = 2n\pi - \frac{\pi}{12}.$$

**Check** $\theta = \tfrac{5\pi}{12}$ ($75^\circ$): $\sqrt3\cos 75^\circ + \sin 75^\circ = \sqrt3\cdot\tfrac{\sqrt6 - \sqrt2}{4} + \tfrac{\sqrt6 + \sqrt2}{4} = \tfrac{3\sqrt2 - \sqrt6 + \sqrt6 + \sqrt2}{4} = \sqrt2$. ✓`,
      },
      {
        kind: "concept",
        id: "counting-and-bounds",
        title: "Counting solutions in an interval, and boundedness",
        markdown: md`**From a general solution.** Substitute $n = 0, \pm1, \pm2, \dots$ and keep the values in the interval. Watch the endpoints: $[0, 2\pi]$ includes both $0$ and $2\pi$, while $(0, 2\pi)$ includes neither. If the equation splits into several families, remove any value that appears in two families so it is not counted twice.

For example, $\sin 2x = \cos x$ on $[0, 2\pi]$: $\cos x(2\sin x - 1) = 0$ gives $\cos x = 0$ ($x = \tfrac{\pi}{2}, \tfrac{3\pi}{2}$) or $\sin x = \tfrac12$ ($x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}$): $4$ solutions.

**From graphs.** For equations like $\sin x = \tfrac{x}{10}$ that cannot be solved exactly, count the intersections of the two graphs.

**Boundedness.** Because $\lvert\sin\rvert$ and $\lvert\cos\rvert$ never exceed $1$, an equation that pushes a sum to its extreme value forces every term to its extreme.

- $\sin x + \cos x = 2$ has **no** solution, since $\sin x + \cos x = \sqrt2\sin\left(x + \tfrac{\pi}{4}\right) \le \sqrt2 < 2$.
- $\sin 2x + \cos 4x = 2$ needs $\sin 2x = 1$ **and** $\cos 4x = 1$. But $\sin 2x = 1$ means $2x = \tfrac{\pi}{2} + 2n\pi$, so $4x = \pi + 4n\pi$ and $\cos 4x = -1$. **No** solution.
- $\sin x + \sin y = 2$ forces $\sin x = \sin y = 1$: $x = 2m\pi + \tfrac{\pi}{2}$, $y = 2n\pi + \tfrac{\pi}{2}$.

The general habit: before heavy algebra, ask what range each side can take.`,
      },
      {
        kind: "check",
        id: "check-cosine-general",
        title: "Quick check",
        prompt: md`Which of the following is the general solution of $\cos\theta = -\dfrac12$ (with $n \in \mathbb{Z}$)?`,
        options: [
          { id: "A", text: md`$\theta = 2n\pi \pm \dfrac{\pi}{3}$` },
          { id: "B", text: md`$\theta = 2n\pi \pm \dfrac{2\pi}{3}$` },
          { id: "C", text: md`$\theta = n\pi \pm \dfrac{2\pi}{3}$` },
          { id: "D", text: md`$\theta = n\pi + (-1)^n\dfrac{2\pi}{3}$` },
        ],
        correctOptionId: "B",
        explanation: md`$\cos\tfrac{2\pi}{3} = -\tfrac12$, so $\theta = 2n\pi \pm \tfrac{2\pi}{3}$. Option A solves $\cos\theta = +\tfrac12$. Option C contains $\pi - \tfrac{2\pi}{3} = \tfrac{\pi}{3}$, where $\cos\theta = +\tfrac12$. Option D is the sine-type form: at $n = 1$ it gives $\tfrac{\pi}{3}$ again.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\sin\theta = 0 \iff \theta = n\pi$; $\cos\theta = 0 \iff \theta = (2n + 1)\tfrac{\pi}{2}$.
- $\sin\theta = \sin\alpha \iff \theta = n\pi + (-1)^n\alpha$; $\cos\theta = \cos\alpha \iff \theta = 2n\pi \pm \alpha$; $\tan\theta = \tan\alpha \iff \theta = n\pi + \alpha$.
- $\sin^2\theta = \sin^2\alpha$ (or $\cos^2$, $\tan^2$) $\iff \theta = n\pi \pm \alpha$.
- Methods: factorise (never cancel a factor that can vanish), reduce to a quadratic, sum-to-product, divide homogeneous equations by $\cos^n x$ after checking $\cos x = 0$, and write $a\cos\theta + b\sin\theta = R\cos(\theta - \alpha)$.
- $a\cos\theta + b\sin\theta = c$ has solutions iff $\lvert c\rvert \le \sqrt{a^2 + b^2}$.
- Reject roots where the original equation is undefined, and check roots after squaring.
- Count solutions in an interval by listing $n = 0, \pm1, \dots$; mind the endpoints and repeated values. Use boundedness when a sum is pushed to an extreme.`,
      },
    ],
  },
  notes: md`## General solution of trigonometric equations

Throughout, $n \in \mathbb{Z}$.

### Zeros
- $\sin\theta = 0 \iff \theta = n\pi$
- $\cos\theta = 0 \iff \theta = (2n + 1)\tfrac{\pi}{2}$
- $\tan\theta = 0 \iff \theta = n\pi$

### Standard general solutions
| Equation | General solution |
|---|---|
| $\sin\theta = \sin\alpha$ | $n\pi + (-1)^n\alpha$ |
| $\cos\theta = \cos\alpha$ | $2n\pi \pm \alpha$ |
| $\tan\theta = \tan\alpha$ | $n\pi + \alpha$ |
| $\sin^2\theta = \sin^2\alpha$, $\cos^2\theta = \cos^2\alpha$, $\tan^2\theta = \tan^2\alpha$ | $n\pi \pm \alpha$ |

Special cases: $\sin\theta = 1 \iff \theta = 2n\pi + \tfrac{\pi}{2}$; $\sin\theta = -1 \iff \theta = 2n\pi - \tfrac{\pi}{2}$; $\cos\theta = 1 \iff \theta = 2n\pi$; $\cos\theta = -1 \iff \theta = (2n + 1)\pi$.

**Proof idea.** $\sin\theta - \sin\alpha = 2\cos\tfrac{\theta + \alpha}{2}\sin\tfrac{\theta - \alpha}{2}$; set each factor to zero and combine the two families.

### Methods
1. Factorise; set each factor to zero. Do not cancel factors that can be zero.
2. Reduce to a quadratic in one function; reject values outside $[-1, 1]$ for $\sin$ and $\cos$.
3. Sum-to-product to create a common factor ($\sin x + \sin 3x = 2\sin 2x\cos x$).
4. Homogeneous in $\sin x, \cos x$: check $\cos x = 0$, then divide by $\cos^k x$ to get an equation in $\tan x$.
5. $a\cos\theta + b\sin\theta = c$: write as $R\cos(\theta - \alpha) = c$ with $R = \sqrt{a^2 + b^2}$; solvable iff $\lvert c\rvert \le R$.
6. Boundedness: $\sin x + \cos y = 2$ forces $\sin x = 1$, $\cos y = 1$.

### Gained and lost roots
- Squaring can add roots: check every candidate in the original equation.
- Multiplying out $\tan$, $\sec$, $\cot$, $\operatorname{cosec}$: reject roots where they are undefined (for example $\operatorname{cosec} x + \cot x = 2\sin x$ leads to $\cos x = -1$, which must be rejected because $\sin x = 0$ there).
- Cancelling a common factor loses the roots where it vanishes.

### Counting in an interval
List solutions for $n = 0, \pm1, \pm2, \dots$; respect open or closed endpoints; do not double-count values shared by two families.

### Common mistakes
- Using $2n\pi \pm \alpha$ for sine, or $n\pi + (-1)^n\alpha$ for cosine.
- Writing $n\pi + \alpha$ for $\tan\theta = \tan\alpha$ but forgetting that $\theta = (2n + 1)\tfrac{\pi}{2}$ must be excluded when $\tan$ appears in the original equation.
- Forgetting endpoints such as $x = 0$ and $x = 2\pi$ in closed intervals.`,
  practice: [
    {
      key: "trigonometric-functions-equations-p1",
      subtopic: "general-solutions",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The general solution of $\sin\theta = -\dfrac{\sqrt3}{2}$ is (with $n \in \mathbb{Z}$):`,
      options: [
        { id: "A", text: md`$\theta = n\pi + (-1)^{n+1}\dfrac{\pi}{3}$` },
        { id: "B", text: md`$\theta = n\pi + (-1)^n\dfrac{\pi}{3}$` },
        { id: "C", text: md`$\theta = 2n\pi \pm \dfrac{\pi}{3}$` },
        { id: "D", text: md`$\theta = n\pi - \dfrac{\pi}{3}$` },
      ],
      correct: "A",
      hints: [
        md`Pick $\alpha$ in $\left[-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right]$ with $\sin\alpha = -\tfrac{\sqrt3}{2}$.`,
        md`$\alpha = -\tfrac{\pi}{3}$. Then use $\theta = n\pi + (-1)^n\alpha$.`,
      ],
      solution: md`$\sin\left(-\tfrac{\pi}{3}\right) = -\tfrac{\sqrt3}{2}$, so with $\alpha = -\tfrac{\pi}{3}$,

$$\theta = n\pi + (-1)^n\left(-\frac{\pi}{3}\right) = n\pi + (-1)^{n+1}\frac{\pi}{3}.$$

Check: $n = 0$ gives $-\tfrac{\pi}{3}$ and $n = 1$ gives $\pi + \tfrac{\pi}{3} = \tfrac{4\pi}{3}$; both have sine $-\tfrac{\sqrt3}{2}$. In $[0, 2\pi)$ the solutions are $\tfrac{4\pi}{3}$ and $\tfrac{5\pi}{3}$, and option A produces exactly these (from $n = 1$ and $n = 2$).

The other options fail: B gives $\tfrac{\pi}{3}$ at $n = 0$; C gives $\tfrac{\pi}{3}$ at $n = 0$; D gives $\tfrac{2\pi}{3}$ at $n = 1$. All of these have sine $+\tfrac{\sqrt3}{2}$.`,
      commonMistakes: [
        md`Using $\alpha = \tfrac{\pi}{3}$ and forgetting the minus sign (option B).`,
        md`Using the cosine form $2n\pi \pm \alpha$ for a sine equation (option C).`,
      ],
    },
    {
      key: "trigonometric-functions-equations-p2",
      subtopic: "reducible-equations",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`Find the number of solutions of $2\sin^2 x - 3\sin x + 1 = 0$ in the interval $[0, 2\pi]$.`,
      answer: 3,
      hints: [
        md`Treat it as a quadratic in $s = \sin x$ and factorise.`,
        md`$(2s - 1)(s - 1) = 0$. How many $x$ in $[0, 2\pi]$ give $\sin x = \tfrac12$, and how many give $\sin x = 1$?`,
      ],
      solution: md`With $s = \sin x$: $2s^2 - 3s + 1 = (2s - 1)(s - 1) = 0$, so $\sin x = \tfrac12$ or $\sin x = 1$.

- $\sin x = \tfrac12$: $x = \tfrac{\pi}{6}, \tfrac{5\pi}{6}$ (2 solutions).
- $\sin x = 1$: $x = \tfrac{\pi}{2}$ (1 solution).

Total: $3$ solutions.`,
      commonMistakes: [
        md`Counting two solutions of $\sin x = 1$ in $[0, 2\pi]$; sine reaches $1$ only once per turn.`,
      ],
    },
    {
      key: "trigonometric-functions-equations-p3",
      subtopic: "linear-combination",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The general solution of $\sin x - \sqrt3\cos x = \sqrt2$ is (with $n \in \mathbb{Z}$):`,
      options: [
        { id: "A", text: md`$x = n\pi + (-1)^n\dfrac{\pi}{4} + \dfrac{\pi}{3}$` },
        { id: "B", text: md`$x = n\pi + (-1)^n\dfrac{\pi}{4} - \dfrac{\pi}{3}$` },
        { id: "C", text: md`$x = 2n\pi \pm \dfrac{\pi}{4} + \dfrac{\pi}{3}$` },
        { id: "D", text: md`$x = n\pi + (-1)^n\dfrac{\pi}{3} + \dfrac{\pi}{4}$` },
      ],
      correct: "A",
      hints: [
        md`Divide by $R = \sqrt{1 + 3} = 2$ and write the left side as $\sin(x - \beta)$.`,
        md`$\tfrac12\sin x - \tfrac{\sqrt3}{2}\cos x = \sin x\cos\tfrac{\pi}{3} - \cos x\sin\tfrac{\pi}{3} = \sin\left(x - \tfrac{\pi}{3}\right)$.`,
      ],
      solution: md`Dividing by $2$:

$$\frac12\sin x - \frac{\sqrt3}{2}\cos x = \frac{1}{\sqrt2} \;\Rightarrow\; \sin\left(x - \frac{\pi}{3}\right) = \sin\frac{\pi}{4}.$$

Hence

$$x - \frac{\pi}{3} = n\pi + (-1)^n\frac{\pi}{4} \;\Rightarrow\; x = n\pi + (-1)^n\frac{\pi}{4} + \frac{\pi}{3}.$$

In $[0, 2\pi)$ this gives $x = \tfrac{7\pi}{12}$ ($n = 0$) and $x = \tfrac{13\pi}{12}$ ($n = 1$). Check $\tfrac{7\pi}{12}$ ($105^\circ$): $\sin 105^\circ - \sqrt3\cos 105^\circ = \tfrac{\sqrt6 + \sqrt2}{4} - \sqrt3\cdot\tfrac{\sqrt2 - \sqrt6}{4} = \tfrac{\sqrt6 + \sqrt2 - \sqrt6 + 3\sqrt2}{4} = \sqrt2$. ✓

The other options contain non-solutions: B gives $-\tfrac{\pi}{12}$ at $n = 0$; C gives $\tfrac{\pi}{12}$ (with the minus sign, $n = 0$); D gives $\tfrac{11\pi}{12}$ at $n = 1$. In each case the left side is not $\sqrt2$.`,
      commonMistakes: [
        md`Getting the phase as $x + \tfrac{\pi}{3}$ instead of $x - \tfrac{\pi}{3}$ (option B).`,
        md`Writing a sine equation in the cosine form $2n\pi \pm \alpha$ (option C).`,
        md`Swapping the roles of $\tfrac{\pi}{3}$ and $\tfrac{\pi}{4}$ (option D).`,
      ],
    },
    {
      key: "trigonometric-functions-equations-p4",
      subtopic: "solutions-in-interval",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`How many solutions does the equation $\operatorname{cosec} x + \cot x = 2\sin x$ have in the interval $[0, 2\pi]$?`,
      options: [
        { id: "A", text: md`$1$` },
        { id: "B", text: md`$2$` },
        { id: "C", text: md`$3$` },
        { id: "D", text: md`$4$` },
      ],
      correct: "B",
      hints: [
        md`Write the left side as $\dfrac{1 + \cos x}{\sin x}$, noting that $\sin x \ne 0$ is required, and multiply through by $\sin x$.`,
        md`You get a quadratic in $\cos x$. Reject any root at which $\sin x = 0$.`,
      ],
      solution: md`The equation is defined only where $\sin x \ne 0$, i.e. $x \ne 0, \pi, 2\pi$ in the interval. There,

$$\frac{1 + \cos x}{\sin x} = 2\sin x \;\Rightarrow\; 1 + \cos x = 2\sin^2 x = 2 - 2\cos^2 x.$$

So $2\cos^2 x + \cos x - 1 = 0$, i.e. $(2\cos x - 1)(\cos x + 1) = 0$.

- $\cos x = -1$ gives $x = \pi$, where $\sin x = 0$: **rejected** ($\operatorname{cosec}\pi$ is undefined).
- $\cos x = \tfrac12$ gives $x = \tfrac{\pi}{3}$ and $x = \tfrac{5\pi}{3}$.

Check $x = \tfrac{5\pi}{3}$: $\sin x = -\tfrac{\sqrt3}{2}$, so $\operatorname{cosec} x + \cot x = -\tfrac{2}{\sqrt3} - \tfrac{1}{\sqrt3} = -\sqrt3 = 2\sin x$. ✓

There are $2$ solutions.`,
      alternativeSolution: md`$\operatorname{cosec} x + \cot x = \dfrac{1 + \cos x}{\sin x} = \cot\dfrac{x}{2}$, and $2\sin x = 4\sin\tfrac{x}{2}\cos\tfrac{x}{2}$. So $\cos\tfrac{x}{2}\left(\dfrac{1}{\sin(x/2)} - 4\sin\tfrac{x}{2}\right) = 0$. The factor $\cos\tfrac{x}{2} = 0$ gives $x = \pi$, which is outside the domain; the other gives $\sin^2\tfrac{x}{2} = \tfrac14$, so $\tfrac{x}{2} = \tfrac{\pi}{6}$ or $\tfrac{5\pi}{6}$, i.e. $x = \tfrac{\pi}{3}, \tfrac{5\pi}{3}$.`,
      commonMistakes: [
        md`Keeping $x = \pi$ from $\cos x = -1$ and answering $3$.`,
        md`Listing only $x = \tfrac{\pi}{3}$ for $\cos x = \tfrac12$ and forgetting $\tfrac{5\pi}{3}$.`,
      ],
    },
    {
      key: "trigonometric-functions-equations-p5",
      subtopic: "reducible-equations",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "multiple_correct",
      stem: md`Consider the equation $\sin 5x + \sin x = \sin 3x$, with $n \in \mathbb{Z}$. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: md`Every $x = \dfrac{n\pi}{3}$ is a solution.` },
        { id: "B", text: md`Every $x = n\pi \pm \dfrac{\pi}{6}$ is a solution.` },
        { id: "C", text: md`The equation has exactly $6$ solutions in $[0, \pi]$.` },
        { id: "D", text: md`Writing the equation as $2\sin 3x\cos 2x = \sin 3x$, cancelling $\sin 3x$ and solving $2\cos 2x = 1$ gives every solution.` },
      ],
      correct: ["A", "B", "C"],
      hints: [
        md`Apply sum-to-product to $\sin 5x + \sin x$.`,
        md`Factorise $\sin 3x\,(2\cos 2x - 1) = 0$ and list the solutions of each factor in $[0, \pi]$.`,
      ],
      solution: md`$\sin 5x + \sin x = 2\sin 3x\cos 2x$, so the equation is

$$2\sin 3x\cos 2x - \sin 3x = 0 \;\Rightarrow\; \sin 3x\,(2\cos 2x - 1) = 0.$$

- $\sin 3x = 0 \Rightarrow 3x = n\pi \Rightarrow x = \dfrac{n\pi}{3}$. **A is correct.**
- $\cos 2x = \tfrac12 = \cos\tfrac{\pi}{3} \Rightarrow 2x = 2n\pi \pm \tfrac{\pi}{3} \Rightarrow x = n\pi \pm \dfrac{\pi}{6}$. **B is correct.**
- **C is correct.** In $[0, \pi]$: from the first family $0, \tfrac{\pi}{3}, \tfrac{2\pi}{3}, \pi$ (4 values); from the second $\tfrac{\pi}{6}, \tfrac{5\pi}{6}$ (2 values). No value is in both families, so there are $6$ solutions.
- **D is incorrect.** Cancelling $\sin 3x$ loses all solutions with $\sin 3x = 0$, such as $x = 0$ and $x = \tfrac{\pi}{3}$.`,
      commonMistakes: [
        md`Cancelling the common factor $\sin 3x$ (statement D).`,
        md`Forgetting the endpoints $0$ and $\pi$ of the closed interval when counting.`,
      ],
    },
  ],
};
