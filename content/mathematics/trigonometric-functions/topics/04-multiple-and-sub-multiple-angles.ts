import { md, type TopicContent } from "../../../types";

export const multipleAndSubMultipleAngles: TopicContent = {
  slug: "multiple-and-sub-multiple-angles",
  name: "Multiple and sub-multiple angle formulae",
  difficulty: 4,
  estimatedMinutes: 80,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Trigonometrical identities",
    jee_advanced: "formulae involving multiple and sub-multiple angles",
  },
  prerequisites: ["addition-and-subtraction-formulae"],
  subtopics: [
    { slug: "double-angle", name: "Double-angle formulae" },
    { slug: "triple-angle", name: "Triple-angle formulae" },
    { slug: "half-angle", name: "Half-angle (sub-multiple) formulae" },
    { slug: "special-values-and-products", name: "Special values and products" },
  ],
  objectives: [
    md`Derive the double- and triple-angle formulae from the addition formulae and choose the most useful form of $\cos 2A$ for a problem.`,
    md`Calculate half-angle values with the correct sign from the quadrant of the half angle.`,
    md`Derive exact values such as $\sin 18^\circ$, $\cos 36^\circ$ and $\tan 22.5^\circ$.`,
    md`Evaluate products such as $\cos A\cos 2A\cos 4A$ and $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta)$ by telescoping or by the triple-angle formula.`,
  ],
  misconceptions: [
    md`Writing $\sin 2A = 2\sin A$: the double-angle formula is $\sin 2A = 2\sin A\cos A$.`,
    md`Choosing the sign of $\sin\tfrac{\theta}{2}$ from the quadrant of $\theta$ instead of the quadrant of $\tfrac{\theta}{2}$.`,
    md`Mixing up $\sin 3A = 3\sin A - 4\sin^3 A$ with $\cos 3A = 4\cos^3 A - 3\cos A$ (the signs are opposite).`,
    md`Forgetting the reduction at the end of a telescoping product, e.g. that $\sin\tfrac{8\pi}{7} = -\sin\tfrac{\pi}{7}$, which flips the sign of the answer.`,
  ],
  keyFormulas: [
    { latex: String.raw`\sin 2A = 2\sin A\cos A = \frac{2\tan A}{1 + \tan^2 A}`, description: "Double angle for sine" },
    { latex: String.raw`\cos 2A = 2\cos^2 A - 1 = 1 - 2\sin^2 A = \frac{1 - \tan^2 A}{1 + \tan^2 A}`, description: "Double angle for cosine (also cos²A − sin²A)" },
    { latex: String.raw`\tan 2A = \frac{2\tan A}{1 - \tan^2 A}`, description: "Double angle for tangent" },
    { latex: String.raw`\sin 3A = 3\sin A - 4\sin^3 A, \quad \cos 3A = 4\cos^3 A - 3\cos A`, description: "Triple angle" },
    { latex: String.raw`\tan\frac{\theta}{2} = \frac{1 - \cos\theta}{\sin\theta} = \frac{\sin\theta}{1 + \cos\theta}`, description: "Half angle for tangent (no sign ambiguity)" },
    { latex: String.raw`\cos A\cos 2A\cos 4A\cdots\cos 2^{n-1}A = \frac{\sin 2^n A}{2^n\sin A}`, description: "Telescoping cosine product (sin A ≠ 0)" },
  ],
  lesson: {
    title: "Multiple and Sub-multiple Angle Formulae",
    overview: md`Put $B = A$ in the addition formulae and you get the double-angle formulae; put $B = 2A$ and you get the triple-angle formulae; run the double-angle formulae backwards and you get the half-angle formulae. Nothing new needs to be memorised from scratch, but the many equivalent forms, the sign of a half angle, and a handful of exact values ($18^\circ$, $36^\circ$, $22.5^\circ$) are tested again and again in JEE. This lesson derives each of them and shows the two big product patterns.`,
    sections: [
      {
        kind: "concept",
        id: "double-angle",
        title: "Double-angle formulae and their many forms",
        markdown: md`Set $B = A$ in the addition formulae:

$$\sin 2A = 2\sin A\cos A, \qquad \cos 2A = \cos^2 A - \sin^2 A, \qquad \tan 2A = \frac{2\tan A}{1 - \tan^2 A}.$$

**Three forms of $\cos 2A$.** Replacing $\sin^2 A$ or $\cos^2 A$ using $\sin^2 A + \cos^2 A = 1$:

$$\cos 2A = 2\cos^2 A - 1 = 1 - 2\sin^2 A.$$

Pick the form that keeps only the function you want. Solved for the squares, they give the **power-reduction** formulae

$$\cos^2 A = \frac{1 + \cos 2A}{2}, \qquad \sin^2 A = \frac{1 - \cos 2A}{2},$$

which also explain why $\sin^2 x$ has period $\pi$: it is a cosine wave of frequency $2$, shifted and halved.

**In terms of $\tan A$** (the "$t$-formulae"). Divide by $1 = \cos^2 A + \sin^2 A$ and then divide the numerator and denominator by $\cos^2 A$:

$$\sin 2A = \frac{2\sin A\cos A}{\cos^2 A + \sin^2 A} = \frac{2\tan A}{1 + \tan^2 A}, \qquad \cos 2A = \frac{1 - \tan^2 A}{1 + \tan^2 A}.$$

These express every function of $2A$ rationally in $t = \tan A$, a substitution that turns many trigonometric equations into algebraic ones.

**Useful by-products.**

- $1 + \cos 2A = 2\cos^2 A$, $\ 1 - \cos 2A = 2\sin^2 A$, $\ 1 \pm \sin 2A = (\cos A \pm \sin A)^2$.
- $\sin^2 x\cos^2 x = \tfrac14\sin^2 2x$, so $\sin^4 x + \cos^4 x = 1 - \tfrac12\sin^2 2x = \tfrac34 + \tfrac14\cos 4x$, which has period $\tfrac{\pi}{2}$.`,
      },
      {
        kind: "concept",
        id: "triple-angle",
        title: "Triple-angle formulae",
        markdown: md`Write $3A = 2A + A$:

$$\sin 3A = \sin 2A\cos A + \cos 2A\sin A = 2\sin A\cos^2 A + (1 - 2\sin^2 A)\sin A.$$

Replacing $\cos^2 A$ by $1 - \sin^2 A$:

$$\sin 3A = 2\sin A - 2\sin^3 A + \sin A - 2\sin^3 A = 3\sin A - 4\sin^3 A.$$

In the same way,

$$\cos 3A = 4\cos^3 A - 3\cos A, \qquad \tan 3A = \frac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}.$$

A memory check: at $A = 90^\circ$, $\sin 270^\circ = -1$ and $3(1) - 4(1)^3 = -1$ ✓; at $A = 0$, $\cos 0 = 1$ and $4 - 3 = 1$ ✓.

**The product identity.** Using $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B$ with $A = 60^\circ$, $B = \theta$:

$$\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \sin^2 60^\circ - \sin^2\theta = \tfrac34 - \sin^2\theta.$$

Multiplying by $\sin\theta$:

$$\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \tfrac14\left(3\sin\theta - 4\sin^3\theta\right) = \tfrac14\sin 3\theta.$$

Similarly $\cos\theta\cos(60^\circ - \theta)\cos(60^\circ + \theta) = \tfrac14\cos 3\theta$ and $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$. For example, $\cos 20^\circ\cos 40^\circ\cos 80^\circ = \tfrac14\cos 60^\circ = \tfrac18$ (take $\theta = 20^\circ$).`,
      },
      {
        kind: "concept",
        id: "half-angle",
        title: "Half-angle formulae and the sign problem",
        markdown: md`Replace $A$ by $\tfrac{\theta}{2}$ in the power-reduction formulae:

$$\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}, \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}.$$

**The sign is decided by the quadrant of $\tfrac{\theta}{2}$, not of $\theta$.** If $\pi < \theta < \tfrac{3\pi}{2}$, then $\tfrac{\pi}{2} < \tfrac{\theta}{2} < \tfrac{3\pi}{4}$, which is quadrant II: $\sin\tfrac{\theta}{2} > 0$ and $\cos\tfrac{\theta}{2} < 0$.

**Tangent without a sign problem.** Multiply the numerator and denominator of $\tan\tfrac{\theta}{2} = \dfrac{\sin(\theta/2)}{\cos(\theta/2)}$ by $2\sin\tfrac{\theta}{2}$ or by $2\cos\tfrac{\theta}{2}$:

$$\tan\frac{\theta}{2} = \frac{2\sin^2(\theta/2)}{2\sin(\theta/2)\cos(\theta/2)} = \frac{1 - \cos\theta}{\sin\theta} = \frac{\sin\theta}{1 + \cos\theta}.$$

These carry the correct sign automatically.

**Exact values from half angles.** With $\theta = 45^\circ$:

$$\tan 22.5^\circ = \frac{1 - \frac{1}{\sqrt2}}{\frac{1}{\sqrt2}} = \sqrt2 - 1, \qquad \tan 67.5^\circ = \frac{1}{\sqrt2 - 1} = \sqrt2 + 1,$$

and $\sin 22.5^\circ = \tfrac12\sqrt{2 - \sqrt2}$, $\cos 22.5^\circ = \tfrac12\sqrt{2 + \sqrt2}$.

**$t$-formulae with half angles.** With $t = \tan\tfrac{\theta}{2}$: $\sin\theta = \dfrac{2t}{1 + t^2}$, $\cos\theta = \dfrac{1 - t^2}{1 + t^2}$, $\tan\theta = \dfrac{2t}{1 - t^2}$.`,
      },
      {
        kind: "example",
        id: "example-sin-18",
        title: "Worked example: the exact value of sin 18°",
        problem: md`Show that $\sin 18^\circ = \dfrac{\sqrt5 - 1}{4}$, and deduce $\cos 36^\circ$.`,
        solution: md`Let $\theta = 18^\circ$. Then $5\theta = 90^\circ$, so $2\theta = 90^\circ - 3\theta$ and

$$\sin 2\theta = \sin(90^\circ - 3\theta) = \cos 3\theta.$$

Expand both sides:

$$2\sin\theta\cos\theta = 4\cos^3\theta - 3\cos\theta.$$

Since $\cos 18^\circ \ne 0$, divide by $\cos\theta$:

$$2\sin\theta = 4\cos^2\theta - 3 = 4(1 - \sin^2\theta) - 3 = 1 - 4\sin^2\theta.$$

So $s = \sin\theta$ satisfies $4s^2 + 2s - 1 = 0$, giving

$$s = \frac{-2 \pm \sqrt{4 + 16}}{8} = \frac{-1 \pm \sqrt5}{4}.$$

Since $\sin 18^\circ > 0$, take the plus sign: $\sin 18^\circ = \dfrac{\sqrt5 - 1}{4} \approx 0.3090$.

**Deduction.** $\cos 36^\circ = 1 - 2\sin^2 18^\circ = 1 - 2\cdot\dfrac{6 - 2\sqrt5}{16} = \dfrac{8 - 6 + 2\sqrt5}{8} = \dfrac{\sqrt5 + 1}{4} \approx 0.8090.$

Also $\cos 72^\circ = \sin 18^\circ$, and a neat consequence is $\cos 36^\circ - \cos 72^\circ = \tfrac12$.`,
      },
      {
        kind: "concept",
        id: "cosine-products",
        title: "Telescoping products of cosines",
        markdown: md`For a product in which each angle doubles the previous one, multiply and divide by $2\sin A$ and apply $2\sin x\cos x = \sin 2x$ repeatedly:

$$2\sin A\cdot\cos A\cos 2A\cos 4A = \sin 2A\cos 2A\cos 4A = \tfrac12\sin 4A\cos 4A = \tfrac14\sin 8A.$$

So $\cos A\cos 2A\cos 4A = \dfrac{\sin 8A}{8\sin A}$, and in general

$$\cos A\cos 2A\cos 4A\cdots\cos 2^{n-1}A = \frac{\sin 2^n A}{2^n\sin A}, \qquad \sin A \ne 0.$$

The formula is most useful when $\sin 2^n A$ reduces to $\pm\sin A$, which happens when $2^n A = \pi \pm A$ (that is, $A = \tfrac{\pi}{2^n \mp 1}$), or $2\pi \pm A$, and so on. Then the product is $\pm\tfrac{1}{2^n}$, and **the sign must be found by reducing $\sin 2^n A$ carefully**.

For instance, with $A = \tfrac{\pi}{9}$ and $n = 3$: $\sin\tfrac{8\pi}{9} = \sin\left(\pi - \tfrac{\pi}{9}\right) = \sin\tfrac{\pi}{9}$, so $\cos\tfrac{\pi}{9}\cos\tfrac{2\pi}{9}\cos\tfrac{4\pi}{9} = \tfrac18$.`,
      },
      {
        kind: "example",
        id: "example-cosine-product",
        title: "Worked example: a product with a sign twist",
        problem: md`Find the value of $\cos\dfrac{\pi}{7}\cos\dfrac{2\pi}{7}\cos\dfrac{4\pi}{7}$.`,
        solution: md`Let $A = \tfrac{\pi}{7}$; the angles are $A$, $2A$, $4A$, so $n = 3$:

$$\cos A\cos 2A\cos 4A = \frac{\sin 8A}{8\sin A} = \frac{\sin(8\pi/7)}{8\sin(\pi/7)}.$$

Now reduce carefully: $\tfrac{8\pi}{7} = \pi + \tfrac{\pi}{7}$ lies in quadrant III, so

$$\sin\frac{8\pi}{7} = -\sin\frac{\pi}{7}.$$

Hence

$$\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{4\pi}{7} = \frac{-\sin(\pi/7)}{8\sin(\pi/7)} = -\frac18.$$

**Sanity check of the sign:** $\tfrac{4\pi}{7} > \tfrac{\pi}{2}$, so $\cos\tfrac{4\pi}{7} < 0$, while the other two factors are positive. The product must be negative. ✓ (Numerically, $0.9010 \times 0.6235 \times (-0.2225) \approx -0.125$.)`,
      },
      {
        kind: "check",
        id: "check-half-angle-t",
        title: "Quick check",
        prompt: md`If $\tan\dfrac{\theta}{2} = \dfrac12$, then $\sin\theta$ equals:`,
        options: [
          { id: "A", text: md`$\dfrac35$` },
          { id: "B", text: md`$\dfrac{1}{\sqrt5}$` },
          { id: "C", text: md`$\dfrac45$` },
          { id: "D", text: md`$\dfrac{2}{\sqrt5}$` },
        ],
        correctOptionId: "C",
        explanation: md`With $t = \tan\tfrac{\theta}{2} = \tfrac12$: $\sin\theta = \dfrac{2t}{1 + t^2} = \dfrac{1}{5/4} = \dfrac45$. Option A is $\cos\theta = \dfrac{1 - t^2}{1 + t^2}$, and options B and D are $\sin\tfrac{\theta}{2}$ and $\cos\tfrac{\theta}{2}$ (for $\tfrac{\theta}{2}$ in quadrant I).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\sin 2A = 2\sin A\cos A$; $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$; $\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$.
- $t$-formulae: $\sin 2A = \dfrac{2t}{1 + t^2}$, $\cos 2A = \dfrac{1 - t^2}{1 + t^2}$ with $t = \tan A$.
- $\sin 3A = 3\sin A - 4\sin^3 A$, $\cos 3A = 4\cos^3 A - 3\cos A$, $\tan 3A = \dfrac{3t - t^3}{1 - 3t^2}$.
- $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \tfrac14\sin 3\theta$ (and the cos and tan analogues).
- Half angles: $\sin\tfrac{\theta}{2} = \pm\sqrt{\tfrac{1 - \cos\theta}{2}}$, sign from the quadrant of $\tfrac{\theta}{2}$; $\tan\tfrac{\theta}{2} = \tfrac{1 - \cos\theta}{\sin\theta}$ has no sign ambiguity.
- $\sin 18^\circ = \tfrac{\sqrt5 - 1}{4}$, $\cos 36^\circ = \tfrac{\sqrt5 + 1}{4}$, $\tan 22.5^\circ = \sqrt2 - 1$.
- $\cos A\cos 2A\cdots\cos 2^{n-1}A = \dfrac{\sin 2^n A}{2^n\sin A}$; reduce $\sin 2^n A$ carefully to get the sign.`,
      },
    ],
  },
  notes: md`## Multiple and sub-multiple angles

### Double angle
$$\sin 2A = 2\sin A\cos A = \frac{2\tan A}{1 + \tan^2 A}$$
$$\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A = \frac{1 - \tan^2 A}{1 + \tan^2 A}$$
$$\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$$

Power reduction: $\cos^2 A = \tfrac12(1 + \cos 2A)$, $\sin^2 A = \tfrac12(1 - \cos 2A)$.

Also: $1 \pm \sin 2A = (\cos A \pm \sin A)^2$; $\cot A - \tan A = 2\cot 2A$.

### Triple angle
$$\sin 3A = 3\sin A - 4\sin^3 A, \qquad \cos 3A = 4\cos^3 A - 3\cos A$$
$$\tan 3A = \frac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}$$

**Derivation:** $3A = 2A + A$, then eliminate $\cos^2 A$ (or $\sin^2 A$).

Products: $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \tfrac14\sin 3\theta$; $\cos\theta\cos(60^\circ - \theta)\cos(60^\circ + \theta) = \tfrac14\cos 3\theta$; $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$.

### Half angle
$$\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}}, \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}$$
Sign from the quadrant of $\tfrac{\theta}{2}$.
$$\tan\frac{\theta}{2} = \frac{1 - \cos\theta}{\sin\theta} = \frac{\sin\theta}{1 + \cos\theta}$$
With $t = \tan\tfrac{\theta}{2}$: $\sin\theta = \tfrac{2t}{1 + t^2}$, $\cos\theta = \tfrac{1 - t^2}{1 + t^2}$.

### Exact values
| Angle | Value |
|---|---|
| $\sin 18^\circ = \cos 72^\circ$ | $\frac{\sqrt5 - 1}{4}$ |
| $\cos 36^\circ = \sin 54^\circ$ | $\frac{\sqrt5 + 1}{4}$ |
| $\tan 22.5^\circ$ | $\sqrt2 - 1$ |
| $\tan 67.5^\circ$ | $\sqrt2 + 1$ |
| $\sin 22.5^\circ$ | $\frac12\sqrt{2 - \sqrt2}$ |

Derivation of $\sin 18^\circ$: from $\sin 2\theta = \cos 3\theta$ at $\theta = 18^\circ$, $4s^2 + 2s - 1 = 0$.

### Telescoping product
$$\cos A\cos 2A\cdots\cos 2^{n-1}A = \frac{\sin 2^n A}{2^n\sin A}$$
Multiply by $2\sin A$ and use $2\sin x\cos x = \sin 2x$ repeatedly. Typical values: $\cos\tfrac{\pi}{7}\cos\tfrac{2\pi}{7}\cos\tfrac{4\pi}{7} = -\tfrac18$; $\cos\tfrac{\pi}{9}\cos\tfrac{2\pi}{9}\cos\tfrac{4\pi}{9} = \tfrac18$.

### Choosing a form
If the expression contains only $\cos A$, use $\cos 2A = 2\cos^2 A - 1$; if only $\sin A$, use $1 - 2\sin^2 A$; if a square root of $1 \pm \cos\theta$ appears, use the half-angle forms to remove it. When a single tangent is given, the $t$-formulae give every ratio of the double angle without square roots.

### Common mistakes
- $\sin 2A = 2\sin A$ (false).
- Half-angle sign taken from the quadrant of $\theta$.
- Sign errors when reducing $\sin 2^n A$.
- Mixing the signs in $\sin 3A$ and $\cos 3A$.`,
  practice: [
    {
      key: "trigonometric-functions-multiple-p1",
      subtopic: "double-angle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`If $\sin A = \dfrac35$ and $\dfrac{\pi}{2} < A < \pi$, find $\sin 2A$.`,
      options: [
        { id: "A", text: md`$-\dfrac{24}{25}$` },
        { id: "B", text: md`$\dfrac{24}{25}$` },
        { id: "C", text: md`$-\dfrac{7}{25}$` },
        { id: "D", text: md`$\dfrac{7}{25}$` },
      ],
      correct: "A",
      hints: [
        md`You need $\cos A$, with its sign from the quadrant.`,
        md`In quadrant II, $\cos A = -\tfrac45$. Then use $\sin 2A = 2\sin A\cos A$.`,
      ],
      solution: md`$\cos^2 A = 1 - \tfrac{9}{25} = \tfrac{16}{25}$, and $\cos A < 0$ in quadrant II, so $\cos A = -\tfrac45$.

$$\sin 2A = 2\sin A\cos A = 2\cdot\frac35\cdot\left(-\frac45\right) = -\frac{24}{25}.$$

Consistency check: $2A$ lies between $\pi$ and $2\pi$, where sine is negative. ✓ (Also $\cos 2A = 1 - 2\sin^2 A = \tfrac{7}{25}$, and $\left(\tfrac{24}{25}\right)^2 + \left(\tfrac{7}{25}\right)^2 = 1$.)`,
      commonMistakes: [
        md`Taking $\cos A = +\tfrac45$ and getting $+\tfrac{24}{25}$.`,
        md`Computing $\cos 2A$ instead of $\sin 2A$.`,
      ],
    },
    {
      key: "trigonometric-functions-multiple-p2",
      subtopic: "half-angle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Find the exact value of $\tan 22.5^\circ$.`,
      options: [
        { id: "A", text: md`$\sqrt2 - 1$` },
        { id: "B", text: md`$\sqrt2 + 1$` },
        { id: "C", text: md`$2 - \sqrt3$` },
        { id: "D", text: md`$1 - \dfrac{1}{\sqrt2}$` },
      ],
      correct: "A",
      hints: [
        md`$22.5^\circ$ is half of $45^\circ$.`,
        md`Use $\tan\tfrac{\theta}{2} = \dfrac{1 - \cos\theta}{\sin\theta}$ with $\theta = 45^\circ$.`,
      ],
      solution: md`$$\tan 22.5^\circ = \frac{1 - \cos 45^\circ}{\sin 45^\circ} = \frac{1 - \frac{1}{\sqrt2}}{\frac{1}{\sqrt2}} = \sqrt2 - 1 \approx 0.414.$$

Check with the double-angle formula: with $t = \sqrt2 - 1$, $t^2 = 3 - 2\sqrt2$ and

$$\frac{2t}{1 - t^2} = \frac{2(\sqrt2 - 1)}{2\sqrt2 - 2} = 1 = \tan 45^\circ. \checkmark$$`,
      commonMistakes: [
        md`Giving $\sqrt2 + 1$, which is $\tan 67.5^\circ$.`,
        md`Giving $2 - \sqrt3$, which is $\tan 15^\circ$.`,
        md`Forgetting to divide by $\sin 45^\circ$, leaving $1 - \tfrac{1}{\sqrt2}$.`,
      ],
    },
    {
      key: "trigonometric-functions-multiple-p3",
      subtopic: "triple-angle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Find the value of $\sin 10^\circ\sin 50^\circ\sin 70^\circ$.`,
      options: [
        { id: "A", text: md`$\dfrac18$` },
        { id: "B", text: md`$\dfrac14$` },
        { id: "C", text: md`$\dfrac{\sqrt3}{8}$` },
        { id: "D", text: md`$\dfrac{1}{16}$` },
      ],
      correct: "A",
      hints: [
        md`$50^\circ = 60^\circ - 10^\circ$ and $70^\circ = 60^\circ + 10^\circ$.`,
        md`Use $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \tfrac14\sin 3\theta$.`,
      ],
      solution: md`With $\theta = 10^\circ$:

$$\sin 10^\circ\sin 50^\circ\sin 70^\circ = \sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \frac14\sin 30^\circ = \frac14\cdot\frac12 = \frac18.$$

(Recall the proof: $\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \sin^2 60^\circ - \sin^2\theta = \tfrac34 - \sin^2\theta$, and $\sin\theta\left(\tfrac34 - \sin^2\theta\right) = \tfrac14(3\sin\theta - 4\sin^3\theta) = \tfrac14\sin 3\theta$.)`,
      alternativeSolution: md`Write $\sin 50^\circ = \cos 40^\circ$, $\sin 70^\circ = \cos 20^\circ$ and $\sin 10^\circ = \cos 80^\circ$. Then the product is $\cos 20^\circ\cos 40^\circ\cos 80^\circ = \dfrac{\sin 160^\circ}{8\sin 20^\circ} = \dfrac18$, because $\sin 160^\circ = \sin 20^\circ$.`,
      commonMistakes: [
        md`Forgetting the factor $\tfrac14$ and answering $\sin 30^\circ = \tfrac12$, or keeping only $\tfrac14$.`,
        md`Using $\sin 60^\circ$ instead of $\sin 30^\circ$, which gives $\tfrac{\sqrt3}{8}$ (the value of $\sin 20^\circ\sin 40^\circ\sin 80^\circ$).`,
      ],
    },
    {
      key: "trigonometric-functions-multiple-p4",
      subtopic: "double-angle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`Find the value of $\dfrac{1}{\sin 10^\circ} - \dfrac{\sqrt3}{\cos 10^\circ}$.`,
      answer: 4,
      hints: [
        md`Combine over the common denominator $\sin 10^\circ\cos 10^\circ$.`,
        md`Write the numerator $\cos 10^\circ - \sqrt3\sin 10^\circ$ as $2\left(\tfrac12\cos 10^\circ - \tfrac{\sqrt3}{2}\sin 10^\circ\right)$ and recognise a compound angle. For the denominator use $\sin 2A = 2\sin A\cos A$.`,
      ],
      solution: md`$$\frac{1}{\sin 10^\circ} - \frac{\sqrt3}{\cos 10^\circ} = \frac{\cos 10^\circ - \sqrt3\sin 10^\circ}{\sin 10^\circ\cos 10^\circ}.$$

**Numerator.** $\cos 10^\circ - \sqrt3\sin 10^\circ = 2\left(\sin 30^\circ\cos 10^\circ - \cos 30^\circ\sin 10^\circ\right) = 2\sin(30^\circ - 10^\circ) = 2\sin 20^\circ.$

**Denominator.** $\sin 10^\circ\cos 10^\circ = \tfrac12\sin 20^\circ.$

$$\text{Value} = \frac{2\sin 20^\circ}{\tfrac12\sin 20^\circ} = 4.$$`,
      commonMistakes: [
        md`Writing the denominator as $\sin 20^\circ$ (dropping the $\tfrac12$), which gives $2$.`,
        md`Factoring out $\sqrt3$ instead of $2$, which leads nowhere because $(1, \sqrt3)$ needs $R = 2$.`,
      ],
    },
    {
      key: "trigonometric-functions-multiple-p5",
      subtopic: "special-values-and-products",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1.75,
      tolerance: 0.01,
      stem: md`Find the value of

$$\sin^4\frac{\pi}{12} + \sin^4\frac{5\pi}{12} + \sin^4\frac{7\pi}{12} + \sin^4\frac{11\pi}{12},$$

correct to two decimal places.`,
      hints: [
        md`Pair the angles using $\sin(\pi - x) = \sin x$: $\sin\tfrac{11\pi}{12} = \sin\tfrac{\pi}{12}$ and $\sin\tfrac{7\pi}{12} = \sin\tfrac{5\pi}{12}$. Also $\sin\tfrac{5\pi}{12} = \cos\tfrac{\pi}{12}$.`,
        md`The sum becomes $2\left(\sin^4 x + \cos^4 x\right)$ with $x = \tfrac{\pi}{12}$. Use $\sin^4 x + \cos^4 x = 1 - \tfrac12\sin^2 2x$.`,
      ],
      solution: md`Let $x = \tfrac{\pi}{12}$ ($15^\circ$). Since $\sin(\pi - \theta) = \sin\theta$,

$$\sin\frac{11\pi}{12} = \sin\frac{\pi}{12}, \qquad \sin\frac{7\pi}{12} = \sin\frac{5\pi}{12} = \cos\frac{\pi}{12}.$$

So the sum is

$$2\left(\sin^4 x + \cos^4 x\right) = 2\left(1 - 2\sin^2 x\cos^2 x\right) = 2\left(1 - \tfrac12\sin^2 2x\right).$$

With $2x = \tfrac{\pi}{6}$, $\sin^2 2x = \tfrac14$:

$$2\left(1 - \tfrac18\right) = \frac74 = 1.75.$$`,
      commonMistakes: [
        md`Assuming $\sin^4 x + \cos^4 x = 1$ and answering $2$.`,
        md`Using $\sin^2 2x$ with $2x = \tfrac{\pi}{3}$ (doubling twice), giving $2\left(1 - \tfrac38\right) = 1.25$.`,
      ],
    },
  ],
};
