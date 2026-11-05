import { md, type TopicContent } from "../../../types";

export const modulusAndArgument: TopicContent = {
  slug: "modulus-and-argument",
  name: "Modulus and argument",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "modulus and argument (or amplitude) of a complex number",
    jee_advanced: "properties of modulus and principal argument",
  },
  prerequisites: ["argand-plane-and-polar-form"],
  subtopics: [
    { slug: "modulus-properties", name: "Properties of the modulus" },
    { slug: "principal-argument", name: "The principal argument" },
    { slug: "argument-rules", name: "Arguments of products, quotients and powers" },
  ],
  objectives: [
    "Compute the modulus and the principal argument of any non-zero complex number, including numbers on the axes.",
    "Prove and apply |z₁z₂| = |z₁||z₂|, |z|² = z·z̄ and |z₁ + z₂|² = |z₁|² + |z₂|² + 2 Re(z₁·z̄₂).",
    "Find the principal argument of a product, quotient or power, adding or subtracting 2π to land in (−π, π].",
    "Use |z| = 1 ⟺ z̄ = 1/z to simplify expressions and to prove that an expression is real or purely imaginary.",
  ],
  misconceptions: [
    "Assuming Arg(z₁z₂) = Arg z₁ + Arg z₂ always. The sum may fall outside (−π, π]; for z₁ = z₂ = −1, the sum is 2π but Arg(1) = 0.",
    "Mixing up the ranges (−π, π] and [0, 2π). This course uses (−π, π] for the principal argument; 7π/6 is an argument of −√3 − i but not its principal argument.",
    "Writing |z₁ + z₂| = |z₁| + |z₂|. In general only the inequality ≤ holds; the exact value needs the cross term 2 Re(z₁·z̄₂).",
    "Saying Arg 0 = 0. The number 0 has modulus 0 and no argument at all.",
  ],
  keyFormulas: [
    { latex: md`\lvert z\rvert = \sqrt{a^2 + b^2} = \sqrt{z\bar z}`, description: "Modulus: distance of z from the origin" },
    { latex: md`\lvert z_1 z_2\rvert = \lvert z_1\rvert\,\lvert z_2\rvert, \qquad \left\lvert \frac{z_1}{z_2}\right\rvert = \frac{\lvert z_1\rvert}{\lvert z_2\rvert}`, description: "Modulus of a product and of a quotient" },
    { latex: md`\lvert z_1 \pm z_2\rvert^2 = \lvert z_1\rvert^2 + \lvert z_2\rvert^2 \pm 2\operatorname{Re}(z_1\bar z_2)`, description: "Modulus of a sum or difference" },
    { latex: md`-\pi < \operatorname{Arg} z \le \pi`, description: "Range of the principal argument (z ≠ 0)" },
    { latex: md`\arg(z_1 z_2) = \arg z_1 + \arg z_2 + 2k\pi`, description: "Arguments add under multiplication, up to a multiple of 2π" },
    { latex: md`\lvert z\rvert = 1 \iff \bar z = \frac{1}{z}`, description: "Points on the unit circle" },
  ],
  lesson: {
    title: "Modulus and Argument",
    overview: md`Every non-zero complex number has a length, its **modulus** $|z|$, and a direction, its **argument** $\arg z$. The modulus behaves beautifully: it multiplies under multiplication, and $|z|^2 = z\bar z$ turns many problems into algebra. The argument adds under multiplication, but only up to a multiple of $2\pi$, so the **principal argument** needs care. This lesson develops both, with the quadrant rules, the "add $2\pi$" adjustments, and the unit-circle trick $\bar z = 1/z$ that JEE uses constantly.`,
    sections: [
      {
        kind: "concept",
        id: "modulus-properties",
        title: "The modulus and its properties",
        markdown: md`The **modulus** of $z = a + ib$ is

$$|z| = \sqrt{a^2 + b^2},$$

the distance from the origin to the point $z$. More generally, $|z_1 - z_2|$ is the **distance between the points** $z_1$ and $z_2$. For example, $|3 - 4i| = 5$, $|-7| = 7$, $|2i| = 2$.

**Basic facts.** $|z| \ge 0$, with equality only for $z = 0$; $|z| = |\bar z| = |-z|$; and

$$|\operatorname{Re} z| \le |z|, \qquad |\operatorname{Im} z| \le |z|,$$

since $|a| \le \sqrt{a^2 + b^2}$. The most useful identity is

$$|z|^2 = z\bar z.$$

**Product and quotient rules.** Using $|w|^2 = w\bar w$ and $\overline{z_1z_2} = \bar z_1\bar z_2$:

$$|z_1z_2|^2 = (z_1z_2)(\bar z_1\bar z_2) = (z_1\bar z_1)(z_2\bar z_2) = |z_1|^2|z_2|^2,$$

so $|z_1z_2| = |z_1||z_2|$. Similarly $\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$ and $|z^n| = |z|^n$. So you can find the modulus of a complicated product or quotient without multiplying it out: for instance $\left|\dfrac{(3 + 4i)(1 - i)}{2 + i}\right| = \dfrac{5\sqrt2}{\sqrt5} = \sqrt{10}$.

**Sums need a cross term.** There is no product-style rule for $|z_1 + z_2|$. Instead,

$$|z_1 + z_2|^2 = (z_1 + z_2)(\bar z_1 + \bar z_2) = |z_1|^2 + |z_2|^2 + z_1\bar z_2 + \bar z_1 z_2 = |z_1|^2 + |z_2|^2 + 2\operatorname{Re}(z_1\bar z_2),$$

because $\bar z_1 z_2$ is the conjugate of $z_1\bar z_2$. Replacing $z_2$ by $-z_2$ gives the same formula with a minus sign. Adding the two:

$$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right),$$

the **parallelogram law**: the squares of the diagonals of a parallelogram add up to the squares of its four sides. Also, if $z_1 = r_1e^{i\theta_1}$ and $z_2 = r_2e^{i\theta_2}$, then $\operatorname{Re}(z_1\bar z_2) = r_1r_2\cos(\theta_1 - \theta_2)$: the cross term is the cosine rule in disguise.

**The unit circle.** If $|z| = 1$, then $z\bar z = 1$, so

$$\bar z = \frac{1}{z}.$$

This lets you replace every $\bar z$ by $1/z$ when $z$ lies on the unit circle, and more generally $\bar z = r^2/z$ when $|z| = r$.`,
      },
      {
        kind: "concept",
        id: "principal-argument",
        title: "The principal argument",
        markdown: md`An **argument** of $z \ne 0$ is any angle $\theta$ with $z = |z|(\cos\theta + i\sin\theta)$. If $\theta$ is one argument, so is $\theta + 2k\pi$ for every integer $k$; the set of all of them is written $\arg z$. The **principal argument** $\operatorname{Arg} z$ is the unique one with

$$-\pi < \operatorname{Arg} z \le \pi.$$

(Some books use $[0, 2\pi)$ instead. Read the question. Here we always use $(-\pi, \pi]$.) The argument is also called the **amplitude**.

**Computing it.** Let $\alpha = \tan^{-1}\left|\dfrac{b}{a}\right| \in \left[0, \dfrac{\pi}{2}\right)$ for $a \ne 0$.

| Position of $z = a + ib$ | $\operatorname{Arg} z$ |
|---|---|
| first quadrant, or positive real axis | $\alpha$ |
| second quadrant | $\pi - \alpha$ |
| negative real axis | $\pi$ |
| third quadrant | $-\pi + \alpha$ |
| fourth quadrant | $-\alpha$ |
| positive / negative imaginary axis | $\pi/2$ / $-\pi/2$ |
| $z = 0$ | not defined |

So in the upper half-plane $\operatorname{Arg} z \in (0, \pi]$, and in the lower half-plane $\operatorname{Arg} z \in (-\pi, 0)$.

**Examples.** $\operatorname{Arg}(1 - i) = -\dfrac{\pi}{4}$; $\ \operatorname{Arg}(-\sqrt3 + i) = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$; $\ \operatorname{Arg}(-1 - i\sqrt3) = -\pi + \dfrac{\pi}{3} = -\dfrac{2\pi}{3}$; $\ \operatorname{Arg}(-5) = \pi$.

**Disguised polar forms.** If $z = \sin\phi + i\cos\phi$, rewrite it first: $\sin\phi = \cos\left(\tfrac{\pi}{2} - \phi\right)$ and $\cos\phi = \sin\left(\tfrac{\pi}{2} - \phi\right)$, so $z = e^{i(\pi/2 - \phi)}$. Similarly, $\cos\phi - i\sin\phi = e^{-i\phi}$.`,
      },
      {
        kind: "concept",
        id: "argument-rules",
        title: "Arguments of products, quotients and powers",
        markdown: md`From the polar multiplication rule, for non-zero $z_1$, $z_2$:

$$\arg(z_1z_2) = \arg z_1 + \arg z_2, \qquad \arg\frac{z_1}{z_2} = \arg z_1 - \arg z_2, \qquad \arg(z^n) = n\arg z,$$

**as sets of angles**, that is, up to adding a multiple of $2\pi$. For **principal** arguments you must correct the sum:

$$\operatorname{Arg}(z_1z_2) = \operatorname{Arg} z_1 + \operatorname{Arg} z_2 + 2k\pi,$$

where the integer $k \in \{-1, 0, 1\}$ is chosen to bring the result into $(-\pi, \pi]$.

**Example of the correction.** Let $z_1 = z_2 = -1 + i$, so $\operatorname{Arg} z_1 = \operatorname{Arg} z_2 = \dfrac{3\pi}{4}$. The sum is $\dfrac{3\pi}{2}$, outside the range. Indeed $z_1z_2 = (-1 + i)^2 = -2i$, whose principal argument is $-\dfrac{\pi}{2} = \dfrac{3\pi}{2} - 2\pi$.

**Conjugates and negatives.** For $z$ not on the negative real axis:

$$\operatorname{Arg}\bar z = -\operatorname{Arg} z.$$

(For a negative real $z$, both are $\pi$.) Also $\operatorname{Arg}(-z) = \operatorname{Arg} z - \pi$ if $\operatorname{Arg} z > 0$, and $\operatorname{Arg} z + \pi$ if $\operatorname{Arg} z \le 0$.

**Two useful consequences.**

- $\dfrac{z_1}{z_2}$ is real and positive exactly when $z_1$, $z_2$ have the same argument; real and negative when the arguments differ by $\pi$; purely imaginary when they differ by $\pm\dfrac{\pi}{2}$ (that is, when $Oz_1 \perp Oz_2$).
- **The half-angle trick.** For real $\phi$, factor out $e^{i\phi/2}$:

$$1 + e^{i\phi} = e^{i\phi/2}\left(e^{-i\phi/2} + e^{i\phi/2}\right) = 2\cos\frac{\phi}{2}\, e^{i\phi/2}.$$

If $\cos(\phi/2) > 0$, this is already in polar form: $|1 + e^{i\phi}| = 2\cos\dfrac{\phi}{2}$, and $\phi/2$ is an argument. If $\cos(\phi/2) < 0$, the factor in front is negative, so take its absolute value and add or subtract $\pi$ from the angle.`,
      },
      {
        kind: "example",
        id: "example-arg-of-quotient",
        title: "Worked example: modulus and principal argument of a quotient",
        problem: md`Find the modulus and the principal argument of

$$z = \frac{(1 + i)^5}{(1 - i\sqrt3)^2}.$$`,
        solution: md`**Polar forms of the pieces.** $1 + i = \sqrt2\,e^{i\pi/4}$ (first quadrant). $1 - i\sqrt3$ has modulus $2$ and lies in the fourth quadrant with acute angle $\pi/3$, so $1 - i\sqrt3 = 2e^{-i\pi/3}$.

**Modulus.** By the product and quotient rules,

$$|z| = \frac{(\sqrt2)^5}{2^2} = \frac{4\sqrt2}{4} = \sqrt2.$$

**Argument.** An argument of $z$ is

$$5\cdot\frac{\pi}{4} - 2\left(-\frac{\pi}{3}\right) = \frac{5\pi}{4} + \frac{2\pi}{3} = \frac{15\pi + 8\pi}{12} = \frac{23\pi}{12}.$$

This is not in $(-\pi, \pi]$; subtract $2\pi$:

$$\operatorname{Arg} z = \frac{23\pi}{12} - 2\pi = -\frac{\pi}{12}.$$

**Answer:** $|z| = \sqrt2$ and $\operatorname{Arg} z = -\dfrac{\pi}{12}$, so $z = \sqrt2\,e^{-i\pi/12}$, a point just below the positive real axis.

**Check by direct computation.** $(1 + i)^5 = (1 + i)\big((1 + i)^2\big)^2 = (1 + i)(2i)^2 = -4 - 4i$, and $(1 - i\sqrt3)^2 = 1 - 2i\sqrt3 - 3 = -2 - 2i\sqrt3$. Their quotient has modulus $\dfrac{4\sqrt2}{4} = \sqrt2$ ✓, and the angles are $-\dfrac{3\pi}{4}$ and $-\dfrac{2\pi}{3}$, whose difference is $-\dfrac{3\pi}{4} + \dfrac{2\pi}{3} = -\dfrac{\pi}{12}$ ✓.`,
      },
      {
        kind: "example",
        id: "example-unit-circle",
        title: "Worked example: using z̄ = 1/z",
        problem: md`Let $|z| = 1$ and $z \ne -1$. Prove that $w = \dfrac{z - 1}{z + 1}$ is purely imaginary or zero, and express it in terms of $\theta = \operatorname{Arg} z$.`,
        solution: md`**Proof with the conjugate test.** Since $|z| = 1$, $\bar z = \dfrac{1}{z}$. Then

$$\bar w = \frac{\bar z - 1}{\bar z + 1} = \frac{\frac{1}{z} - 1}{\frac{1}{z} + 1} = \frac{1 - z}{1 + z} = -w.$$

A number equal to minus its own conjugate has zero real part, so $w$ is purely imaginary (or $w = 0$, which happens when $z = 1$).

**Exact value.** Write $z = e^{i\theta}$ and factor out $e^{i\theta/2}$ from the top and the bottom:

$$w = \frac{e^{i\theta} - 1}{e^{i\theta} + 1} = \frac{e^{i\theta/2}\left(e^{i\theta/2} - e^{-i\theta/2}\right)}{e^{i\theta/2}\left(e^{i\theta/2} + e^{-i\theta/2}\right)} = \frac{2i\sin(\theta/2)}{2\cos(\theta/2)} = i\tan\frac{\theta}{2}.$$

(Here $\cos(\theta/2) \ne 0$ because $\theta \ne \pi$, as $z \ne -1$.)

**Answer:** $w = i\tan\dfrac{\theta}{2}$, purely imaginary for $z \ne 1$. For instance $z = i$ ($\theta = \pi/2$) gives $w = \dfrac{i - 1}{i + 1} = i$, and $\tan\dfrac{\pi}{4} = 1$. ✓`,
      },
      {
        kind: "check",
        id: "check-principal-argument",
        title: "Quick check",
        prompt: md`Taking the principal argument in $(-\pi, \pi]$, the principal argument of $-\sqrt3 - i$ is:`,
        options: [
          { id: "A", text: md`$\dfrac{\pi}{6}$` },
          { id: "B", text: md`$\dfrac{7\pi}{6}$` },
          { id: "C", text: md`$-\dfrac{\pi}{6}$` },
          { id: "D", text: md`$-\dfrac{5\pi}{6}$` },
        ],
        correctOptionId: "D",
        explanation: md`The point $(-\sqrt3, -1)$ is in the third quadrant, with acute angle $\alpha = \tan^{-1}\dfrac{1}{\sqrt3} = \dfrac{\pi}{6}$. So $\operatorname{Arg} z = -\pi + \dfrac{\pi}{6} = -\dfrac{5\pi}{6}$. The angle $\dfrac{7\pi}{6}$ describes the same direction but lies outside $(-\pi, \pi]$. Option A is the calculator value $\tan^{-1}\dfrac{-1}{-\sqrt3}$, which points to $\sqrt3 + i$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $|z| = \sqrt{a^2 + b^2}$ is the distance from $O$; $|z_1 - z_2|$ is the distance between two points.
- $|z|^2 = z\bar z$; $|z_1z_2| = |z_1||z_2|$; $|z_1/z_2| = |z_1|/|z_2|$; $|z^n| = |z|^n$.
- $|z_1 \pm z_2|^2 = |z_1|^2 + |z_2|^2 \pm 2\operatorname{Re}(z_1\bar z_2)$; adding gives the parallelogram law.
- $|z| = 1 \iff \bar z = 1/z$ (and $\bar z = r^2/z$ on $|z| = r$).
- $\operatorname{Arg} z \in (-\pi, \pi]$, found from the quadrant; $\operatorname{Arg} 0$ is undefined.
- Arguments add under multiplication and subtract under division, **up to $2\pi$**; correct the result into $(-\pi, \pi]$.
- $\operatorname{Arg}\bar z = -\operatorname{Arg} z$ (except on the negative real axis).
- Half-angle trick: $1 + e^{i\phi} = 2\cos(\phi/2)\,e^{i\phi/2}$; watch the sign of $\cos(\phi/2)$.`,
      },
    ],
  },
  notes: md`## Modulus and argument

### Modulus
$|z| = \sqrt{a^2 + b^2}$: the distance from $O$ to $z$. $|z_1 - z_2|$ is the distance between the points $z_1$ and $z_2$.
- $|z| = |\bar z| = |-z|$, $\ |\operatorname{Re} z| \le |z|$, $\ |\operatorname{Im} z| \le |z|$
- $|z|^2 = z\bar z$
- $|z_1z_2| = |z_1||z_2|$, $\ |z_1/z_2| = |z_1|/|z_2|$, $\ |z^n| = |z|^n$
- $|z_1 \pm z_2|^2 = |z_1|^2 + |z_2|^2 \pm 2\operatorname{Re}(z_1\bar z_2)$, where $\operatorname{Re}(z_1\bar z_2) = |z_1||z_2|\cos(\theta_1 - \theta_2)$
- Parallelogram law: $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$
- $|z| = 1 \iff \bar z = 1/z$; more generally $|z| = r \iff \bar z = r^2/z$

### Principal argument
$\operatorname{Arg} z \in (-\pi, \pi]$, undefined for $z = 0$. With $\alpha = \tan^{-1}|b/a|$:

| Quadrant | I | II | III | IV |
|---|---|---|---|---|
| $\operatorname{Arg} z$ | $\alpha$ | $\pi - \alpha$ | $\alpha - \pi$ | $-\alpha$ |

Axes: $0$, $\pi/2$, $\pi$, $-\pi/2$ for the positive real, positive imaginary, negative real and negative imaginary axes.

### Rules for arguments (mod $2\pi$)
- $\arg(z_1z_2) = \arg z_1 + \arg z_2$, $\ \arg(z_1/z_2) = \arg z_1 - \arg z_2$, $\ \arg z^n = n\arg z$
- For principal values add $2k\pi$ ($k = -1, 0, 1$) to return to $(-\pi, \pi]$.
- $\operatorname{Arg}\bar z = -\operatorname{Arg} z$ unless $z$ is negative real.
- $z_1/z_2 > 0 \iff$ equal arguments; $z_1/z_2$ purely imaginary $\iff Oz_1 \perp Oz_2$.

### Half-angle trick
$$1 + e^{i\phi} = 2\cos\tfrac{\phi}{2}\,e^{i\phi/2}, \qquad 1 - e^{i\phi} = -2i\sin\tfrac{\phi}{2}\,e^{i\phi/2}.$$
If the real factor in front is negative, make it positive by adjusting the angle by $\pi$.

### Common mistakes
- Adding principal arguments without correcting into $(-\pi, \pi]$.
- Giving $7\pi/6$ (outside the range) instead of $-5\pi/6$.
- Using $|z_1 + z_2| = |z_1| + |z_2|$.
- Forgetting that $\bar z = 1/z$ needs $|z| = 1$.`,
  practice: [
    {
      key: "complex-numbers-modarg-p1",
      subtopic: "modulus-properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The modulus of $\dfrac{(3 + 4i)(1 - i)}{2 + i}$ is:`,
      options: [
        { id: "A", text: md`$10$` },
        { id: "B", text: md`$\sqrt{2}$` },
        { id: "C", text: md`$5\sqrt{2}$` },
        { id: "D", text: md`$\sqrt{10}$` },
      ],
      correct: "D",
      hints: [
        "You do not need to simplify the fraction. Use the product and quotient rules for the modulus.",
        md`$|3 + 4i| = 5$, $|1 - i| = \sqrt2$, $|2 + i| = \sqrt5$.`,
      ],
      solution: md`$$\left|\frac{(3 + 4i)(1 - i)}{2 + i}\right| = \frac{|3 + 4i|\,|1 - i|}{|2 + i|} = \frac{5\sqrt2}{\sqrt5} = \sqrt5\cdot\sqrt2 = \sqrt{10}.$$

Check by simplifying: $(3 + 4i)(1 - i) = 7 + i$, and $\dfrac{7 + i}{2 + i} = \dfrac{(7 + i)(2 - i)}{5} = \dfrac{15 - 5i}{5} = 3 - i$, whose modulus is $\sqrt{10}$. ✓`,
      commonMistakes: [
        md`Taking $|2 + i| = 5$ instead of $\sqrt5$ (option B).`,
        md`Forgetting to divide by $|2 + i|$ (option C).`,
      ],
    },
    {
      key: "complex-numbers-modarg-p2",
      subtopic: "principal-argument",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The principal argument of $z = \sin\dfrac{\pi}{5} + i\cos\dfrac{\pi}{5}$ is:`,
      options: [
        { id: "A", text: md`$\dfrac{\pi}{5}$` },
        { id: "B", text: md`$\dfrac{3\pi}{10}$` },
        { id: "C", text: md`$\dfrac{7\pi}{10}$` },
        { id: "D", text: md`$-\dfrac{\pi}{5}$` },
      ],
      correct: "B",
      hints: [
        "This is not yet in the form cos θ + i sin θ: the sine and cosine are in the wrong places.",
        md`Use $\sin\phi = \cos\left(\tfrac{\pi}{2} - \phi\right)$ and $\cos\phi = \sin\left(\tfrac{\pi}{2} - \phi\right)$.`,
      ],
      solution: md`Rewrite with complementary angles:

$$z = \cos\left(\frac{\pi}{2} - \frac{\pi}{5}\right) + i\sin\left(\frac{\pi}{2} - \frac{\pi}{5}\right) = \cos\frac{3\pi}{10} + i\sin\frac{3\pi}{10}.$$

Since $|z| = 1$ and $\dfrac{3\pi}{10} \in (-\pi, \pi]$, $\operatorname{Arg} z = \dfrac{3\pi}{10}$.

Check: both $\sin\dfrac{\pi}{5}$ and $\cos\dfrac{\pi}{5}$ are positive, so $z$ is in the first quadrant, and $\cos\dfrac{\pi}{5} > \sin\dfrac{\pi}{5}$, so $z$ is closer to the imaginary axis: its angle exceeds $\dfrac{\pi}{4}$. ✓`,
      commonMistakes: [
        md`Reading off $\pi/5$ directly (option A), without noticing that sine and cosine are swapped.`,
        md`Using $\dfrac{\pi}{2} + \dfrac{\pi}{5}$ (option C).`,
      ],
    },
    {
      key: "complex-numbers-modarg-p3",
      subtopic: "argument-rules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Non-zero complex numbers $z_1$ and $z_2$ have principal arguments $\operatorname{Arg} z_1 = \dfrac{3\pi}{4}$ and $\operatorname{Arg} z_2 = \dfrac{\pi}{2}$. The principal argument of $z_1z_2$ is:`,
      options: [
        { id: "A", text: md`$\dfrac{5\pi}{4}$` },
        { id: "B", text: md`$-\dfrac{3\pi}{4}$` },
        { id: "C", text: md`$\dfrac{\pi}{4}$` },
        { id: "D", text: md`$-\dfrac{\pi}{4}$` },
      ],
      correct: "B",
      hints: [
        "Arguments add under multiplication, but only up to a multiple of 2π.",
        md`$\dfrac{3\pi}{4} + \dfrac{\pi}{2} = \dfrac{5\pi}{4}$. Is this in $(-\pi, \pi]$?`,
      ],
      solution: md`An argument of $z_1z_2$ is $\dfrac{3\pi}{4} + \dfrac{\pi}{2} = \dfrac{5\pi}{4}$, which exceeds $\pi$. Subtract $2\pi$:

$$\operatorname{Arg}(z_1z_2) = \frac{5\pi}{4} - 2\pi = -\frac{3\pi}{4}.$$

Check with numbers: take $z_1 = -1 + i$ and $z_2 = i$. Then $z_1z_2 = -i - 1 = -1 - i$, which is in the third quadrant with principal argument $-\dfrac{3\pi}{4}$. ✓`,
      commonMistakes: [
        md`Leaving the answer as $\dfrac{5\pi}{4}$ (option A), outside the principal range.`,
        md`Subtracting the arguments (option C), which gives $\operatorname{Arg}(z_1/z_2)$.`,
      ],
    },
    {
      key: "complex-numbers-modarg-p4",
      subtopic: "modulus-properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 3.16,
      tolerance: 0.02,
      stem: md`Complex numbers $z_1$ and $z_2$ satisfy $|z_1| = 2$, $|z_2| = 3$ and $|z_1 + z_2| = 4$. Find $|z_1 - z_2|$, correct to two decimal places.`,
      hints: [
        md`Expand $|z_1 + z_2|^2$ and $|z_1 - z_2|^2$; they differ only in the sign of $2\operatorname{Re}(z_1\bar z_2)$.`,
        md`Parallelogram law: $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$.`,
      ],
      solution: md`By the parallelogram law,

$$|z_1 - z_2|^2 = 2\left(|z_1|^2 + |z_2|^2\right) - |z_1 + z_2|^2 = 2(4 + 9) - 16 = 10.$$

So $|z_1 - z_2| = \sqrt{10} \approx 3.16$.

(Equivalently, $16 = 4 + 9 + 2\operatorname{Re}(z_1\bar z_2)$ gives $2\operatorname{Re}(z_1\bar z_2) = 3$, and then $|z_1 - z_2|^2 = 4 + 9 - 3 = 10$.)`,
      commonMistakes: [
        md`Assuming $|z_1 - z_2| = |z_1| + |z_2| - |z_1 + z_2|$, or any other linear combination of moduli.`,
        md`Forgetting the factor $2$ in the parallelogram law and getting $\sqrt{13 - 16}$, which is not real.`,
      ],
    },
    {
      key: "complex-numbers-modarg-p5",
      subtopic: "argument-rules",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Let $z = \cos\theta + i\sin\theta$, where $\pi < \theta < 2\pi$. The principal argument of $1 + z$ is:`,
      options: [
        { id: "A", text: md`$\dfrac{\theta}{2}$` },
        { id: "B", text: md`$\dfrac{\theta}{2} - \pi$` },
        { id: "C", text: md`$\pi - \dfrac{\theta}{2}$` },
        { id: "D", text: md`$\dfrac{\theta}{2} + \pi$` },
      ],
      correct: "B",
      hints: [
        md`Factor out $e^{i\theta/2}$: $1 + e^{i\theta} = 2\cos\dfrac{\theta}{2}\,e^{i\theta/2}$.`,
        md`For $\pi < \theta < 2\pi$, $\dfrac{\theta}{2}$ is in the second quadrant, so $\cos\dfrac{\theta}{2} < 0$. A negative factor in front shifts the angle by $\pi$.`,
      ],
      solution: md`Using the half-angle trick,

$$1 + z = 1 + e^{i\theta} = 2\cos\frac{\theta}{2}\,e^{i\theta/2}.$$

Here $\dfrac{\pi}{2} < \dfrac{\theta}{2} < \pi$, so $\cos\dfrac{\theta}{2} < 0$ and this is **not** yet a polar form. Write $-1 = e^{-i\pi}$:

$$1 + z = \left(-2\cos\frac{\theta}{2}\right)e^{-i\pi}e^{i\theta/2} = \left(-2\cos\frac{\theta}{2}\right)e^{i(\theta/2 - \pi)}.$$

Now the modulus $-2\cos\dfrac{\theta}{2}$ is positive, and the angle $\dfrac{\theta}{2} - \pi$ lies in $\left(-\dfrac{\pi}{2}, 0\right) \subset (-\pi, \pi]$. So

$$\operatorname{Arg}(1 + z) = \frac{\theta}{2} - \pi.$$

**Sense check.** $z$ is in the lower half of the unit circle, so $1 + z$ has a negative imaginary part and positive real part ($1 + \cos\theta > 0$): it is in the fourth quadrant, where the argument is between $-\pi/2$ and $0$. ✓ For example, $\theta = \dfrac{3\pi}{2}$ gives $1 + z = 1 - i$, with $\operatorname{Arg} = -\dfrac{\pi}{4} = \dfrac{3\pi}{4} - \pi$. ✓`,
      commonMistakes: [
        md`Answering $\theta/2$ (option A) without checking the sign of $\cos(\theta/2)$; that angle points into the second quadrant.`,
        md`Adding $\pi$ instead of subtracting it (option D), which leaves the principal range.`,
      ],
    },
  ],
};
