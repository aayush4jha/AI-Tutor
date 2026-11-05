import { md, type TopicContent } from "../../../types";

export const additionAndSubtractionFormulae: TopicContent = {
  slug: "addition-and-subtraction-formulae",
  name: "Addition and subtraction formulae",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Trigonometrical identities",
    jee_advanced: "addition and subtraction formulae",
  },
  prerequisites: ["trigonometric-identities"],
  subtopics: [
    { slug: "compound-angles", name: "Compound-angle formulae and their proof" },
    { slug: "tangent-of-sum", name: "Tangent of a sum and conditional identities" },
    { slug: "product-and-sum", name: "Product-to-sum and sum-to-product formulae" },
    { slug: "harmonic-form", name: "a sin x + b cos x and its range" },
  ],
  objectives: [
    md`Derive $\cos(A - B) = \cos A\cos B + \sin A\sin B$ from the distance between two points on the unit circle, and obtain the other compound-angle formulae from it.`,
    md`Evaluate exact values such as $\sin 15^\circ$ and $\tan 75^\circ$, and simplify expressions using $\tan(A \pm B)$ and conditions like $A + B = \tfrac{\pi}{4}$.`,
    md`Convert between products and sums of sines and cosines in both directions.`,
    md`Calculate the maximum and minimum of $a\sin x + b\cos x + c$ by writing it as $R\sin(x + \alpha) + c$.`,
  ],
  misconceptions: [
    md`Treating $\sin$ as linear: $\sin(A + B) \ne \sin A + \sin B$ (try $A = B = \tfrac{\pi}{2}$).`,
    md`Getting the sign wrong in $\cos(A + B)$: it is $\cos A\cos B - \sin A\sin B$, with a minus sign.`,
    md`Taking the maximum of $a\sin x + b\cos x$ as $a + b$: both terms cannot be at their maximum at the same $x$; the maximum is $\sqrt{a^2 + b^2}$.`,
    md`Dropping the minus sign in $\cos C - \cos D = -2\sin\tfrac{C + D}{2}\sin\tfrac{C - D}{2}$.`,
  ],
  keyFormulas: [
    { latex: String.raw`\cos(A \mp B) = \cos A\cos B \pm \sin A\sin B`, description: "Cosine of a difference or sum" },
    { latex: String.raw`\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B`, description: "Sine of a sum or difference" },
    { latex: String.raw`\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}`, description: "Tangent of a sum or difference" },
    { latex: String.raw`\sin C + \sin D = 2\sin\frac{C + D}{2}\cos\frac{C - D}{2}`, description: "Sum-to-product (one of four)" },
    { latex: String.raw`\cos C - \cos D = -2\sin\frac{C + D}{2}\sin\frac{C - D}{2}`, description: "Note the minus sign" },
    { latex: String.raw`-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}`, description: "Range of a linear combination" },
  ],
  lesson: {
    title: "Addition and Subtraction Formulae",
    overview: md`Trigonometric functions are not linear: $\sin(A + B)$ is not $\sin A + \sin B$. What is true is a set of exact formulae, all of which follow from a single one, $\cos(A - B) = \cos A\cos B + \sin A\sin B$. In this lesson you will prove that formula with nothing more than the distance formula, derive the rest of the family, learn to switch between products and sums, and use the results to find the range of $a\sin x + b\cos x$, one of the most frequently tested ideas in JEE trigonometry.`,
    sections: [
      {
        kind: "concept",
        id: "proof-cos-difference",
        title: "The master formula: cos(A − B)",
        markdown: md`Take two points on the unit circle, $P = (\cos A, \sin A)$ and $Q = (\cos B, \sin B)$. The angle $\angle POQ$ is $A - B$.

**Distance, first way.** By the distance formula,

$$PQ^2 = (\cos A - \cos B)^2 + (\sin A - \sin B)^2 = 2 - 2(\cos A\cos B + \sin A\sin B),$$

using $\cos^2 + \sin^2 = 1$ twice.

**Distance, second way.** Rotate the whole picture about $O$ through the angle $-B$. Lengths do not change. $Q$ moves to $(1, 0)$, and $P$ moves to $(\cos(A - B), \sin(A - B))$. So

$$PQ^2 = (\cos(A - B) - 1)^2 + \sin^2(A - B) = 2 - 2\cos(A - B).$$

**Compare.** The two expressions are equal, so

$$\cos(A - B) = \cos A\cos B + \sin A\sin B.$$

The argument used only coordinates on the unit circle, so the formula holds for **all** real $A$ and $B$, not just acute angles.

**First consequences.** Put $A = \tfrac{\pi}{2}$: $\cos\left(\tfrac{\pi}{2} - B\right) = \sin B$, the co-function relation. Replace $B$ by $-B$ (cos is even, sin is odd):

$$\cos(A + B) = \cos A\cos B - \sin A\sin B.$$`,
      },
      {
        kind: "concept",
        id: "the-family",
        title: "Sine and tangent of a sum, and special values",
        markdown: md`**Sine.** Using $\sin\theta = \cos\left(\tfrac{\pi}{2} - \theta\right)$,

$$\sin(A + B) = \cos\left(\left(\tfrac{\pi}{2} - A\right) - B\right) = \sin A\cos B + \cos A\sin B,$$

and replacing $B$ by $-B$ gives $\sin(A - B) = \sin A\cos B - \cos A\sin B$.

**Tangent.** Divide $\sin(A + B)$ by $\cos(A + B)$, then divide the numerator and denominator by $\cos A\cos B$:

$$\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}, \qquad \tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A\tan B},$$

valid when $A$, $B$ and $A \pm B$ are not odd multiples of $\tfrac{\pi}{2}$. Two special cases are worth knowing: $\tan\left(\tfrac{\pi}{4} + x\right) = \dfrac{1 + \tan x}{1 - \tan x}$ and $\tan\left(\tfrac{\pi}{4} - x\right) = \dfrac{1 - \tan x}{1 + \tan x}$.

**Exact values.**

$$\sin 15^\circ = \sin(45^\circ - 30^\circ) = \frac{1}{\sqrt2}\cdot\frac{\sqrt3}{2} - \frac{1}{\sqrt2}\cdot\frac12 = \frac{\sqrt6 - \sqrt2}{4},$$

and similarly $\cos 15^\circ = \dfrac{\sqrt6 + \sqrt2}{4}$, $\tan 15^\circ = 2 - \sqrt3$, $\tan 75^\circ = 2 + \sqrt3$.

**Products of a sum and a difference.** Multiplying out,

$$\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B, \qquad \cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B.$$

**Three angles adding to $\pi$.** If $A + B + C = \pi$ (none an odd multiple of $\tfrac{\pi}{2}$), then $\tan(A + B) = -\tan C$. Clearing the fraction gives

$$\tan A + \tan B + \tan C = \tan A\tan B\tan C.$$`,
      },
      {
        kind: "example",
        id: "example-tan-sum",
        title: "Worked example: when A + B = π/4",
        problem: md`Show that if $A + B = \dfrac{\pi}{4}$ then $(1 + \tan A)(1 + \tan B) = 2$, and hence find the value of $(1 + \tan 20^\circ)(1 + \tan 25^\circ)$.`,
        solution: md`Since $A + B = \tfrac{\pi}{4}$, $\tan(A + B) = 1$:

$$\frac{\tan A + \tan B}{1 - \tan A\tan B} = 1 \;\Rightarrow\; \tan A + \tan B = 1 - \tan A\tan B.$$

Rearranging, $\tan A + \tan B + \tan A\tan B = 1$. Adding $1$ to both sides:

$$1 + \tan A + \tan B + \tan A\tan B = 2 \;\Rightarrow\; (1 + \tan A)(1 + \tan B) = 2.$$

Now $20^\circ + 25^\circ = 45^\circ = \tfrac{\pi}{4}$, so

$$(1 + \tan 20^\circ)(1 + \tan 25^\circ) = 2.$$

(A calculator gives $1.36397 \times 1.46631 = 2.0000$.) The same reasoning shows $(1 + \tan 1^\circ)(1 + \tan 44^\circ) = 2$, which turns long products such as $\prod_{k=1}^{44}(1 + \tan k^\circ)$ into powers of $2$.`,
      },
      {
        kind: "concept",
        id: "product-and-sum",
        title: "Products to sums, and sums to products",
        markdown: md`Add and subtract the formulae for $\sin(A \pm B)$ and $\cos(A \pm B)$:

$$2\sin A\cos B = \sin(A + B) + \sin(A - B)$$
$$2\cos A\sin B = \sin(A + B) - \sin(A - B)$$
$$2\cos A\cos B = \cos(A + B) + \cos(A - B)$$
$$2\sin A\sin B = \cos(A - B) - \cos(A + B)$$

These turn **products into sums**, which is how you integrate or simplify products later.

Reading them backwards with $C = A + B$, $D = A - B$ (so $A = \tfrac{C + D}{2}$, $B = \tfrac{C - D}{2}$) turns **sums into products**:

| Sum | Product |
|---|---|
| $\sin C + \sin D$ | $2\sin\frac{C + D}{2}\cos\frac{C - D}{2}$ |
| $\sin C - \sin D$ | $2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$ |
| $\cos C + \cos D$ | $2\cos\frac{C + D}{2}\cos\frac{C - D}{2}$ |
| $\cos C - \cos D$ | $-2\sin\frac{C + D}{2}\sin\frac{C - D}{2}$ |

**Why it matters.** Factorising a sum is the key step in solving equations such as $\sin x + \sin 3x = 0$ and in simplifying ratios. For example,

$$\frac{\sin 70^\circ + \sin 50^\circ}{\cos 70^\circ + \cos 50^\circ} = \frac{2\sin 60^\circ\cos 10^\circ}{2\cos 60^\circ\cos 10^\circ} = \tan 60^\circ = \sqrt3.$$

A classic pattern: $\cos 20^\circ + \cos 100^\circ + \cos 140^\circ$. Pair the outer two: $\cos 20^\circ + \cos 140^\circ = 2\cos 80^\circ\cos 60^\circ = \cos 80^\circ$, and $\cos 100^\circ = -\cos 80^\circ$, so the sum is $0$.`,
      },
      {
        kind: "concept",
        id: "harmonic-form",
        title: "a sin x + b cos x as a single sine wave",
        markdown: md`Let $R = \sqrt{a^2 + b^2} > 0$. Then $\left(\tfrac{a}{R}\right)^2 + \left(\tfrac{b}{R}\right)^2 = 1$, so the point $\left(\tfrac{a}{R}, \tfrac{b}{R}\right)$ lies on the unit circle and there is an angle $\alpha$ with

$$\cos\alpha = \frac{a}{R}, \qquad \sin\alpha = \frac{b}{R}.$$

Then

$$a\sin x + b\cos x = R(\sin x\cos\alpha + \cos x\sin\alpha) = R\sin(x + \alpha).$$

**Consequences.**

- Since $-1 \le \sin(x + \alpha) \le 1$ and every value is attained,
$$-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}.$$
- The maximum occurs where $x + \alpha = \tfrac{\pi}{2} + 2n\pi$; it is **not** $\lvert a\rvert + \lvert b\rvert$, because $\sin x$ and $\cos x$ never both equal $1$.
- Adding a constant shifts the range: $a\sin x + b\cos x + c \in [c - R, c + R]$.
- Any combination $p\sin(x + \beta) + q\cos(x + \gamma)$ can first be expanded into the form $a\sin x + b\cos x$.

This is the trigonometric version of the fact that the sum of two waves of the same frequency is again a wave of that frequency, with a new amplitude and phase.`,
      },
      {
        kind: "example",
        id: "example-max-min",
        title: "Worked example: range of a linear combination",
        problem: md`Find the maximum and minimum values of $f(x) = 5\sin x - 12\cos x + 3$, and a value of $x$ in $[0, 2\pi)$ at which the maximum occurs (you may express it using an inverse trigonometric function).`,
        solution: md`Here $a = 5$, $b = -12$, so

$$R = \sqrt{5^2 + (-12)^2} = \sqrt{169} = 13.$$

Choose $\alpha$ with $\cos\alpha = \tfrac{5}{13}$, $\sin\alpha = -\tfrac{12}{13}$. Then $5\sin x - 12\cos x = 13\sin(x + \alpha)$, and

$$f(x) = 13\sin(x + \alpha) + 3 \in [3 - 13,\ 3 + 13] = [-10,\ 16].$$

**Maximum $16$, minimum $-10$.**

**Where is the maximum?** It needs $\sin(x + \alpha) = 1$, i.e. $x = \tfrac{\pi}{2} - \alpha$ (plus multiples of $2\pi$). Then

$$\sin x = \sin\left(\tfrac{\pi}{2} - \alpha\right) = \cos\alpha = \frac{5}{13}, \qquad \cos x = \cos\left(\tfrac{\pi}{2} - \alpha\right) = \sin\alpha = -\frac{12}{13}.$$

So $x$ lies in quadrant II: $x = \pi - \sin^{-1}\tfrac{5}{13} \approx 2.747$ rad. Substituting back:

$$5\cdot\frac{5}{13} - 12\cdot\left(-\frac{12}{13}\right) + 3 = \frac{25 + 144}{13} + 3 = 13 + 3 = 16. \checkmark$$

Substituting back is worth the few seconds: the tempting answer $x = \sin^{-1}\tfrac{5}{13}$ (in quadrant I) has $\cos x = +\tfrac{12}{13}$ and gives $f(x) = -\tfrac{119}{13} + 3$, far from the maximum.`,
      },
      {
        kind: "check",
        id: "check-max-linear-combination",
        title: "Quick check",
        prompt: md`What is the maximum value of $\sin x + \sqrt3\cos x$ over all real $x$?`,
        options: [
          { id: "A", text: md`$2$` },
          { id: "B", text: md`$1 + \sqrt3$` },
          { id: "C", text: md`$1$` },
          { id: "D", text: md`$\sqrt2$` },
        ],
        correctOptionId: "A",
        explanation: md`$R = \sqrt{1^2 + (\sqrt3)^2} = 2$, and $\sin x + \sqrt3\cos x = 2\sin\left(x + \tfrac{\pi}{3}\right)$, whose maximum is $2$ (at $x = \tfrac{\pi}{6}$: $\tfrac12 + \sqrt3 \cdot \tfrac{\sqrt3}{2} = 2$). Option B adds the two individual maxima, which cannot occur at the same $x$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\cos(A - B) = \cos A\cos B + \sin A\sin B$ (proof: chord length on the unit circle, computed two ways). Everything else follows.
- $\cos(A + B) = \cos A\cos B - \sin A\sin B$; $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$; $\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$.
- $\sin 15^\circ = \tfrac{\sqrt6 - \sqrt2}{4}$, $\cos 15^\circ = \tfrac{\sqrt6 + \sqrt2}{4}$, $\tan 15^\circ = 2 - \sqrt3$, $\tan 75^\circ = 2 + \sqrt3$.
- $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B$; $\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B$.
- $A + B = \tfrac{\pi}{4} \Rightarrow (1 + \tan A)(1 + \tan B) = 2$. $A + B + C = \pi \Rightarrow \sum\tan A = \prod\tan A$.
- Product-to-sum and sum-to-product formulae; watch the minus sign in $\cos C - \cos D$.
- $a\sin x + b\cos x = R\sin(x + \alpha)$ with $R = \sqrt{a^2 + b^2}$: range $[-R, R]$. Verify the point of maximum by substitution.`,
      },
    ],
  },
  notes: md`## Addition and subtraction formulae

### Compound angles
$$\cos(A \mp B) = \cos A\cos B \pm \sin A\sin B$$
$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$$
$$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}, \qquad \cot(A + B) = \frac{\cot A\cot B - 1}{\cot A + \cot B}$$

**Proof idea.** For $P = (\cos A, \sin A)$ and $Q = (\cos B, \sin B)$ on the unit circle, $PQ^2 = 2 - 2(\cos A\cos B + \sin A\sin B)$; rotating so that $Q = (1, 0)$ gives $PQ^2 = 2 - 2\cos(A - B)$. The other formulae follow using $B \to -B$ and $\sin\theta = \cos\left(\tfrac{\pi}{2} - \theta\right)$.

### Exact values
| Angle | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $15^\circ$ | $\frac{\sqrt6 - \sqrt2}{4}$ | $\frac{\sqrt6 + \sqrt2}{4}$ | $2 - \sqrt3$ |
| $75^\circ$ | $\frac{\sqrt6 + \sqrt2}{4}$ | $\frac{\sqrt6 - \sqrt2}{4}$ | $2 + \sqrt3$ |

### Useful consequences
- $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$
- $\cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B$
- $\tan\left(\tfrac{\pi}{4} \pm x\right) = \dfrac{1 \pm \tan x}{1 \mp \tan x}$
- $A + B = \tfrac{\pi}{4}$: $(1 + \tan A)(1 + \tan B) = 2$ and $(1 - \cot A)(1 - \cot B) = 2$
- $A + B + C = \pi$: $\tan A + \tan B + \tan C = \tan A\tan B\tan C$

### Products and sums
$$2\sin A\cos B = \sin(A + B) + \sin(A - B), \qquad 2\cos A\cos B = \cos(A + B) + \cos(A - B)$$
$$2\sin A\sin B = \cos(A - B) - \cos(A + B)$$
$$\sin C \pm \sin D = 2\sin\tfrac{C \pm D}{2}\cos\tfrac{C \mp D}{2}$$
$$\cos C + \cos D = 2\cos\tfrac{C + D}{2}\cos\tfrac{C - D}{2}, \qquad \cos C - \cos D = -2\sin\tfrac{C + D}{2}\sin\tfrac{C - D}{2}$$

### Linear combinations
$a\sin x + b\cos x = R\sin(x + \alpha)$, where $R = \sqrt{a^2 + b^2}$, $\cos\alpha = a/R$, $\sin\alpha = b/R$.
- Range: $[-R, R]$; with a constant $c$ added, $[c - R, c + R]$.
- Expand shifted terms first: $3\sin\left(x + \tfrac{\pi}{3}\right) = \tfrac32\sin x + \tfrac{3\sqrt3}{2}\cos x$.

### Common mistakes
- $\sin(A + B) = \sin A + \sin B$ (false).
- Sign slips: the minus in $\cos(A + B)$ and in $\cos C - \cos D$; the $1 \mp$ in the tangent formula.
- Maximum of $a\sin x + b\cos x$ taken as $a + b$.
- Locating the maximum point without substituting back to check.`,
  practice: [
    {
      key: "trigonometric-functions-addsub-p1",
      subtopic: "compound-angles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Find the exact value of $\cos 105^\circ$.`,
      options: [
        { id: "A", text: md`$\dfrac{\sqrt2 - \sqrt6}{4}$` },
        { id: "B", text: md`$\dfrac{\sqrt6 - \sqrt2}{4}$` },
        { id: "C", text: md`$\dfrac{\sqrt6 + \sqrt2}{4}$` },
        { id: "D", text: md`$-\dfrac{\sqrt6 + \sqrt2}{4}$` },
      ],
      correct: "A",
      hints: [
        md`Write $105^\circ = 60^\circ + 45^\circ$.`,
        md`Use $\cos(A + B) = \cos A\cos B - \sin A\sin B$. Expect a negative answer: $105^\circ$ is in quadrant II.`,
      ],
      solution: md`$$\cos 105^\circ = \cos 60^\circ\cos 45^\circ - \sin 60^\circ\sin 45^\circ = \frac12\cdot\frac{1}{\sqrt2} - \frac{\sqrt3}{2}\cdot\frac{1}{\sqrt2} = \frac{1 - \sqrt3}{2\sqrt2}.$$

Multiplying numerator and denominator by $\sqrt2$:

$$\cos 105^\circ = \frac{\sqrt2 - \sqrt6}{4} \approx -0.2588.$$

This equals $-\sin 15^\circ$, as it should, since $\cos(90^\circ + 15^\circ) = -\sin 15^\circ$.`,
      commonMistakes: [
        md`Using a plus sign in $\cos(A + B)$, which gives $\tfrac{\sqrt6 + \sqrt2}{4} = \cos 15^\circ$.`,
        md`Ignoring the quadrant and giving the positive value $\sin 15^\circ = \tfrac{\sqrt6 - \sqrt2}{4}$.`,
      ],
    },
    {
      key: "trigonometric-functions-addsub-p2",
      subtopic: "tangent-of-sum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $A$ and $B$ are acute angles with $\tan A = \dfrac12$ and $\tan B = \dfrac13$, then $A + B$ equals:`,
      options: [
        { id: "A", text: md`$\dfrac{\pi}{4}$` },
        { id: "B", text: md`$\dfrac{\pi}{3}$` },
        { id: "C", text: md`$\dfrac{\pi}{6}$` },
        { id: "D", text: md`$\dfrac{\pi}{2}$` },
      ],
      correct: "A",
      hints: [
        md`Compute $\tan(A + B)$ with the tangent addition formula.`,
        md`Since $A, B$ are acute, $0 < A + B < \pi$. Which angle in that range has the tangent you found?`,
      ],
      solution: md`$$\tan(A + B) = \frac{\tfrac12 + \tfrac13}{1 - \tfrac12\cdot\tfrac13} = \frac{5/6}{5/6} = 1.$$

Both angles are acute, so $0 < A + B < \pi$, and the only angle in this interval with tangent $1$ is $\tfrac{\pi}{4}$. Hence $A + B = \tfrac{\pi}{4}$.`,
      commonMistakes: [
        md`Using $1 + \tan A\tan B$ in the denominator, which gives $\tan(A + B) = \tfrac{5/6}{7/6} = \tfrac57$ and no standard angle.`,
      ],
    },
    {
      key: "trigonometric-functions-addsub-p3",
      subtopic: "harmonic-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`Find the maximum value of $f(x) = 5\sin x + 3\sin\left(x + \dfrac{\pi}{3}\right)$ over all real $x$.`,
      answer: 7,
      hints: [
        md`Expand $\sin\left(x + \tfrac{\pi}{3}\right)$ and collect the terms in $\sin x$ and $\cos x$.`,
        md`You should get $\tfrac{13}{2}\sin x + \tfrac{3\sqrt3}{2}\cos x$. Its maximum is $\sqrt{a^2 + b^2}$.`,
      ],
      solution: md`Expand the second term:

$$3\sin\left(x + \frac{\pi}{3}\right) = 3\left(\sin x\cdot\frac12 + \cos x\cdot\frac{\sqrt3}{2}\right) = \frac32\sin x + \frac{3\sqrt3}{2}\cos x.$$

So

$$f(x) = \frac{13}{2}\sin x + \frac{3\sqrt3}{2}\cos x.$$

Its maximum is

$$R = \sqrt{\left(\frac{13}{2}\right)^2 + \left(\frac{3\sqrt3}{2}\right)^2} = \sqrt{\frac{169}{4} + \frac{27}{4}} = \sqrt{\frac{196}{4}} = \sqrt{49} = 7.$$

The maximum value is $7$.`,
      alternativeSolution: md`Treat the two terms as vectors of lengths $5$ and $3$ at an angle of $\tfrac{\pi}{3}$ (phasors). The amplitude of the sum is $\sqrt{5^2 + 3^2 + 2\cdot 5\cdot 3\cos\tfrac{\pi}{3}} = \sqrt{25 + 9 + 15} = 7$.`,
      commonMistakes: [
        md`Adding the amplitudes: $5 + 3 = 8$. The two terms peak at different $x$.`,
        md`Forgetting to expand and using $\sqrt{5^2 + 3^2} = \sqrt{34}$, which would be right only if the second term were $3\cos x$.`,
      ],
    },
    {
      key: "trigonometric-functions-addsub-p4",
      subtopic: "compound-angles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Find the exact value of $\sin^2 52.5^\circ - \sin^2 22.5^\circ$.`,
      options: [
        { id: "A", text: md`$\dfrac{\sqrt6 + \sqrt2}{8}$` },
        { id: "B", text: md`$\dfrac{\sqrt6 - \sqrt2}{8}$` },
        { id: "C", text: md`$\dfrac{\sqrt6 + \sqrt2}{4}$` },
        { id: "D", text: md`$\dfrac{3\sqrt2 - \sqrt6}{8}$` },
      ],
      correct: "A",
      hints: [
        md`Use $\sin^2 A - \sin^2 B = \sin(A + B)\sin(A - B)$.`,
        md`$A + B = 75^\circ$ and $A - B = 30^\circ$.`,
      ],
      solution: md`$$\sin^2 52.5^\circ - \sin^2 22.5^\circ = \sin(52.5^\circ + 22.5^\circ)\sin(52.5^\circ - 22.5^\circ) = \sin 75^\circ\sin 30^\circ.$$

With $\sin 75^\circ = \sin(45^\circ + 30^\circ) = \dfrac{\sqrt6 + \sqrt2}{4}$ and $\sin 30^\circ = \tfrac12$:

$$\sin^2 52.5^\circ - \sin^2 22.5^\circ = \frac{\sqrt6 + \sqrt2}{8} \approx 0.4830.$$`,
      commonMistakes: [
        md`Using $\sin 15^\circ$ in place of $\sin 75^\circ$, giving option B.`,
        md`Dropping the factor $\sin 30^\circ = \tfrac12$, giving option C.`,
        md`Confusing the identity with $\cos^2 A - \sin^2 B = \cos(A + B)\cos(A - B)$, which gives $\cos 75^\circ\cos 30^\circ$ (option D).`,
      ],
    },
    {
      key: "trigonometric-functions-addsub-p5",
      subtopic: "product-and-sum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Real numbers $\alpha$ and $\beta$ satisfy $\sin\alpha + \sin\beta = \dfrac13$ and $\cos\alpha + \cos\beta = \dfrac12$. Find $\sin(\alpha + \beta)$.`,
      options: [
        { id: "A", text: md`$\dfrac{12}{13}$` },
        { id: "B", text: md`$\dfrac{5}{13}$` },
        { id: "C", text: md`$\dfrac23$` },
        { id: "D", text: md`$\dfrac{6}{13}$` },
      ],
      correct: "A",
      hints: [
        md`Convert each sum to a product. Let $\sigma = \tfrac{\alpha + \beta}{2}$ and $\delta = \tfrac{\alpha - \beta}{2}$.`,
        md`You get $2\sin\sigma\cos\delta = \tfrac13$ and $2\cos\sigma\cos\delta = \tfrac12$. Compute $\dfrac{2ab}{a^2 + b^2}$ for the two given sums $a$ and $b$.`,
      ],
      solution: md`Let $a = \sin\alpha + \sin\beta$, $b = \cos\alpha + \cos\beta$, $\sigma = \tfrac{\alpha + \beta}{2}$, $\delta = \tfrac{\alpha - \beta}{2}$. By the sum-to-product formulae,

$$a = 2\sin\sigma\cos\delta, \qquad b = 2\cos\sigma\cos\delta.$$

Then

$$a^2 + b^2 = 4\cos^2\delta, \qquad 2ab = 8\sin\sigma\cos\sigma\cos^2\delta.$$

Since $a^2 + b^2 \ne 0$, we may divide:

$$\frac{2ab}{a^2 + b^2} = 2\sin\sigma\cos\sigma = \sin(\sigma + \sigma) = \sin(\alpha + \beta).$$

With $a = \tfrac13$, $b = \tfrac12$:

$$\sin(\alpha + \beta) = \frac{2\cdot\frac13\cdot\frac12}{\frac19 + \frac14} = \frac{1/3}{13/36} = \frac{12}{13}.$$

(Such $\alpha, \beta$ exist: $a^2 + b^2 = 2 + 2\cos(\alpha - \beta)$ gives $\cos(\alpha - \beta) = -\tfrac{59}{72}$, which lies in $[-1, 1]$.)`,
      alternativeSolution: md`Dividing the two product forms gives $\tan\sigma = \tfrac{a}{b} = \tfrac23$. Then $\sin(\alpha + \beta) = \sin 2\sigma = \dfrac{2\tan\sigma}{1 + \tan^2\sigma} = \dfrac{4/3}{13/9} = \dfrac{12}{13}$.`,
      commonMistakes: [
        md`Computing $\cos(\alpha + \beta) = \dfrac{b^2 - a^2}{a^2 + b^2} = \dfrac{5}{13}$ instead of the sine.`,
        md`Stopping at $\tan\dfrac{\alpha + \beta}{2} = \dfrac23$.`,
        md`Losing the factor 2 and getting $\dfrac{ab}{a^2 + b^2} = \dfrac{6}{13}$.`,
      ],
    },
  ],
};
