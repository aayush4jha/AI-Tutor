import { md, type TopicContent } from "../../../types";

export const argandPlaneAndPolarForm: TopicContent = {
  slug: "argand-plane-and-polar-form",
  name: "Argand plane and polar representation",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "their representation in a plane, Argand diagram",
    jee_advanced: "polar representation",
  },
  prerequisites: ["algebra-of-complex-numbers"],
  subtopics: [
    { slug: "argand-diagram", name: "The Argand diagram" },
    { slug: "polar-form", name: "Polar form r(cos θ + i sin θ)" },
    { slug: "products-and-powers", name: "Products, rotation and De Moivre's theorem" },
  ],
  objectives: [
    "Plot complex numbers in the Argand plane and interpret addition, subtraction, conjugation and multiplication by i geometrically.",
    "Convert a complex number between the forms a + ib, r(cos θ + i sin θ) and re^{iθ}, choosing θ in the correct quadrant.",
    "Derive the rule for multiplying complex numbers in polar form and interpret multiplication by e^{iα} as a rotation.",
    "Apply De Moivre's theorem to compute integer powers such as (−√3 + i)⁵.",
  ],
  misconceptions: [
    "Taking θ = tan⁻¹(b/a) without checking the quadrant: for −1 − i this gives π/4, but the point is in the third quadrant and θ = −3π/4.",
    "Writing a 'polar form' with a negative modulus, such as −2(cos θ + i sin θ). The modulus r must be positive; absorb the minus sign by adding π to θ.",
    "Thinking that multiplying by i moves a point up by one unit. It rotates the point through 90° anticlockwise about the origin.",
    "Believing z̄ is the mirror image of z in the imaginary axis. It is the mirror image in the real axis.",
  ],
  keyFormulas: [
    { latex: md`r = \sqrt{a^2 + b^2}, \quad a = r\cos\theta, \quad b = r\sin\theta`, description: "Cartesian and polar coordinates of z = a + ib" },
    { latex: md`z = r(\cos\theta + i\sin\theta) = re^{i\theta}`, description: "Polar (and Euler) form, r > 0" },
    { latex: md`e^{i\theta} = \cos\theta + i\sin\theta`, description: "Euler's notation" },
    { latex: md`r_1 e^{i\theta_1} \cdot r_2 e^{i\theta_2} = r_1 r_2\, e^{i(\theta_1 + \theta_2)}`, description: "Multiply moduli, add angles" },
    { latex: md`\frac{r_1 e^{i\theta_1}}{r_2 e^{i\theta_2}} = \frac{r_1}{r_2}\, e^{i(\theta_1 - \theta_2)}`, description: "Divide moduli, subtract angles" },
    { latex: md`(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta`, description: "De Moivre's theorem (n any integer)" },
  ],
  lesson: {
    title: "The Argand Plane and Polar Form",
    overview: md`A complex number $a + ib$ is a pair of real numbers, so it can be drawn as the point $(a, b)$ in a plane. This picture, the Argand diagram, turns algebra into geometry: addition becomes vector addition, conjugation becomes a reflection, and multiplication becomes rotation combined with scaling. To see the rotation clearly we describe each point by its distance $r$ from the origin and its angle $\theta$, which gives the polar form $r(\cos\theta + i\sin\theta)$. In this lesson you will convert between forms, prove the multiplication rule, and use De Moivre's theorem to raise complex numbers to large powers in a few lines.`,
    sections: [
      {
        kind: "concept",
        id: "argand-diagram",
        title: "The Argand diagram",
        markdown: md`Represent $z = a + ib$ by the point $P(a, b)$, or by the arrow (vector) from the origin $O$ to $P$. The horizontal axis is the **real axis** and the vertical axis is the **imaginary axis**. Real numbers lie on the real axis; purely imaginary numbers lie on the imaginary axis.

**Addition is vector addition.** $z_1 + z_2$ has coordinates $(a + c, b + d)$, so it is the fourth vertex of the parallelogram with sides $Oz_1$ and $Oz_2$ (the parallelogram law).

**Subtraction gives the vector between two points.** $z_2 - z_1$ is the arrow from the point $z_1$ to the point $z_2$, moved to start at the origin. So the distance between the points $z_1$ and $z_2$ is the length of $z_2 - z_1$; this idea drives most of the geometry later in the chapter.

**Simple transformations.** For $z = a + ib$, the plot below shows $z = 3 + 2i$ with three related points:

| Number | Point | Transformation of $z$ |
|---|---|---|
| $\bar z = a - ib$ | $(a, -b)$ | reflection in the real axis |
| $-z = -a - ib$ | $(-a, -b)$ | half-turn about the origin |
| $iz = -b + ia$ | $(-b, a)$ | rotation through $90^\circ$ anticlockwise about $O$ |

The last row deserves a check: $i(a + ib) = ia + i^2 b = -b + ia$. The point $(a, b)$ goes to $(-b, a)$, which has the same distance from $O$ and is perpendicular to it, because the dot product $a(-b) + b(a) = 0$. Multiplying by $i$ once more gives $-z$ (a half-turn), as it should, since $i^2 = -1$.`,
        plot: {
          title: "z = 3 + 2i and three related points",
          xLabel: "Re",
          yLabel: "Im",
          xDomain: [-4, 4],
          yDomain: [-4, 4],
          series: [
            { label: "z = 3 + 2i", points: [[0, 0], [3, 2]] },
            { label: "iz = −2 + 3i", points: [[0, 0], [-2, 3]] },
            { label: "conjugate 3 − 2i", points: [[0, 0], [3, -2]], dashed: true },
            { label: "−z = −3 − 2i", points: [[0, 0], [-3, -2]], dashed: true },
          ],
          annotations: [
            { x: 3, y: 2, text: "z" },
            { x: -2, y: 3, text: "iz (rotated 90°)" },
            { x: 3, y: -2, text: "conjugate (reflected)" },
            { x: -3, y: -2, text: "−z (half-turn)" },
          ],
        },
      },
      {
        kind: "concept",
        id: "polar-form",
        title: "Polar form",
        markdown: md`Instead of the coordinates $(a, b)$, describe the point by

- $r$, its **distance** from $O$: $r = \sqrt{a^2 + b^2}$ (always $\ge 0$), and
- $\theta$, the **angle** from the positive real axis to $OP$, measured anticlockwise.

Then $a = r\cos\theta$ and $b = r\sin\theta$, so

$$z = r(\cos\theta + i\sin\theta).$$

This is the **polar form**. The number $r$ is the modulus of $z$ and $\theta$ is an argument; the next topic studies both in detail. The angle is not unique: $\theta$ and $\theta + 2\pi k$ describe the same point. The usual choice is the **principal value** in $(-\pi, \pi]$. For $z = 0$, $r = 0$ and no angle is defined.

**Finding $\theta$: use the quadrant.** Let $\alpha = \tan^{-1}\left|\dfrac{b}{a}\right|$, an acute angle. Then

| Quadrant of $(a, b)$ | $\theta$ in $(-\pi, \pi]$ |
|---|---|
| I ($a > 0$, $b > 0$) | $\alpha$ |
| II ($a < 0$, $b > 0$) | $\pi - \alpha$ |
| III ($a < 0$, $b < 0$) | $-(\pi - \alpha)$ |
| IV ($a > 0$, $b < 0$) | $-\alpha$ |

**Examples.**

- $1 + i\sqrt3$: $r = 2$, first quadrant, $\alpha = \pi/3$, so $1 + i\sqrt3 = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$.
- $-1 - i$: $r = \sqrt2$, third quadrant, $\alpha = \pi/4$, so $\theta = -\dfrac{3\pi}{4}$. (The calculator value $\tan^{-1}(1) = \pi/4$ points to $1 + i$, the wrong quadrant.)
- $-3 = 3(\cos\pi + i\sin\pi)$ and $-2i = 2\left(\cos\left(-\dfrac{\pi}{2}\right) + i\sin\left(-\dfrac{\pi}{2}\right)\right)$.

**Euler's notation.** We write

$$e^{i\theta} = \cos\theta + i\sin\theta,$$

so that $z = re^{i\theta}$. For now treat this as shorthand; the next section shows that it obeys the law of exponents $e^{i\alpha}e^{i\beta} = e^{i(\alpha + \beta)}$, which is what makes it so convenient. Useful values: $e^{i\pi/2} = i$, $e^{i\pi} = -1$, $e^{2\pi i} = 1$, and $\overline{e^{i\theta}} = e^{-i\theta}$.`,
      },
      {
        kind: "concept",
        id: "products-and-rotation",
        title: "Multiplication in polar form, rotation and De Moivre's theorem",
        markdown: md`Let $z_1 = r_1(\cos\theta_1 + i\sin\theta_1)$ and $z_2 = r_2(\cos\theta_2 + i\sin\theta_2)$. Multiply and collect real and imaginary parts:

$$z_1 z_2 = r_1 r_2\big[(\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2)\big].$$

The brackets are the addition formulas for cosine and sine, so

$$z_1 z_2 = r_1 r_2\big[\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\big], \quad\text{i.e.}\quad r_1e^{i\theta_1} \cdot r_2e^{i\theta_2} = r_1r_2\,e^{i(\theta_1 + \theta_2)}.$$

**To multiply, multiply the moduli and add the angles.** Since $\dfrac{z_1}{z_2} \cdot z_2 = z_1$, division divides the moduli and subtracts the angles.

**Multiplication as rotation.** Multiplying $z$ by $e^{i\alpha}$ (modulus $1$) leaves its distance from $O$ unchanged and adds $\alpha$ to its angle: it **rotates $z$ about the origin through $\alpha$** (anticlockwise if $\alpha > 0$). Multiplying by $re^{i\alpha}$ rotates through $\alpha$ and scales by $r$. The case $\alpha = \pi/2$ is multiplication by $i$ from the first section.

**De Moivre's theorem.** Multiplying $\cos\theta + i\sin\theta$ by itself $n$ times adds $\theta$ to the angle $n$ times:

$$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta \qquad (n = 1, 2, 3, \dots).$$

(A formal proof is by induction: multiply the case $n$ by $\cos\theta + i\sin\theta$ and use the product rule.) It also holds for $n = 0$ and for negative integers, because $(\cos\theta + i\sin\theta)^{-1} = \cos\theta - i\sin\theta = \cos(-\theta) + i\sin(-\theta)$. For any $z = re^{i\theta}$,

$$z^n = r^n e^{in\theta} = r^n(\cos n\theta + i\sin n\theta).$$

**Why this matters.** Computing $(1 + i)^{10}$ by expansion is slow. In polar form, $1 + i = \sqrt2\,e^{i\pi/4}$, so $(1 + i)^{10} = 32\,e^{i\,10\pi/4} = 32\,e^{i\,5\pi/2} = 32\,e^{i\pi/2} = 32i$, after removing $2\pi$ from the angle.`,
      },
      {
        kind: "example",
        id: "example-de-moivre",
        title: "Worked example: a fifth power",
        problem: md`Write $z = -\sqrt3 + i$ in polar form, and hence find $z^5$ in the form $a + ib$.`,
        solution: md`**Modulus.** $r = \sqrt{(-\sqrt3)^2 + 1^2} = \sqrt{4} = 2$.

**Angle.** The point $(-\sqrt3, 1)$ is in the second quadrant. The acute angle is $\alpha = \tan^{-1}\dfrac{1}{\sqrt3} = \dfrac{\pi}{6}$, so

$$\theta = \pi - \frac{\pi}{6} = \frac{5\pi}{6}, \qquad z = 2\left(\cos\frac{5\pi}{6} + i\sin\frac{5\pi}{6}\right) = 2e^{i5\pi/6}.$$

Check: $2\cos\dfrac{5\pi}{6} = -\sqrt3$ and $2\sin\dfrac{5\pi}{6} = 1$. ✓

**Fifth power.** By De Moivre's theorem,

$$z^5 = 2^5 e^{i\,25\pi/6}.$$

Remove whole turns: $\dfrac{25\pi}{6} - 4\pi = \dfrac{\pi}{6}$. So

$$z^5 = 32\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) = 32\left(\frac{\sqrt3}{2} + \frac{1}{2}i\right) = 16\sqrt3 + 16i.$$

**Answer:** $z = 2e^{i5\pi/6}$ and $z^5 = 16\sqrt3 + 16i$.

Notice the quadrant step. Taking $\theta = \tan^{-1}\left(\dfrac{1}{-\sqrt3}\right) = -\dfrac{\pi}{6}$ would describe $\sqrt3 - i$, a completely different number, and give the wrong fifth power.`,
      },
      {
        kind: "example",
        id: "example-square",
        title: "Worked example: completing a square by rotation",
        problem: md`$OABC$ is a square in the Argand plane, with $O$ at the origin, the vertex $A$ at $3 + 4i$, and the vertices labelled anticlockwise. Find the complex numbers at $B$ and $C$.`,
        solution: md`Going anticlockwise round the square, the side $OC$ is the side $OA$ rotated through $90^\circ$ anticlockwise about $O$, with the same length. Rotation through $90^\circ$ is multiplication by $i$:

$$C = i(3 + 4i) = 3i + 4i^2 = -4 + 3i.$$

The fourth vertex completes the parallelogram on $OA$ and $OC$:

$$B = A + C = (3 + 4i) + (-4 + 3i) = -1 + 7i.$$

**Check.** All four sides have length $5$: $|A| = 5$, $|C| = 5$, $|B - A| = |-4 + 3i| = 5$, $|B - C| = |3 + 4i| = 5$. The diagonal $OB$ should be $\sqrt2$ times a side: $|-1 + 7i| = \sqrt{50} = 5\sqrt2$. ✓

**Answer:** $B = -1 + 7i$, $C = -4 + 3i$. (Had the square been labelled clockwise, we would multiply by $-i$ instead, getting $C = 4 - 3i$ and $B = 7 + i$.)`,
      },
      {
        kind: "check",
        id: "check-negative-modulus",
        title: "Quick check",
        prompt: md`Which of the following is the polar form of $-2\left(\cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6}\right)$?`,
        options: [
          { id: "A", text: md`$2\left(\cos\dfrac{7\pi}{6} + i\sin\dfrac{7\pi}{6}\right)$` },
          { id: "B", text: md`$2\left(\cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6}\right)$` },
          { id: "C", text: md`$2\left(\cos\left(-\dfrac{\pi}{6}\right) + i\sin\left(-\dfrac{\pi}{6}\right)\right)$` },
          { id: "D", text: md`$2\left(\cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6}\right)$` },
        ],
        correctOptionId: "A",
        explanation: md`The given expression has a negative factor in front, so it is not yet in polar form. Since $-1 = e^{i\pi}$, multiplying by $-1$ adds $\pi$ to the angle: $-2e^{i\pi/6} = 2e^{i(\pi/6 + \pi)} = 2e^{i7\pi/6}$. Numerically both equal $-\sqrt3 - i$. Option B equals $-\sqrt3 + i$, option C equals $\sqrt3 - i$ and option D equals $\sqrt3 + i$. (The principal-value form of the answer is $2e^{-i5\pi/6}$, the same number.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $z = a + ib$ is the point $(a, b)$; $z_1 + z_2$ follows the parallelogram law, and $z_2 - z_1$ is the vector from $z_1$ to $z_2$.
- $\bar z$: reflection in the real axis. $-z$: half-turn about $O$. $iz$: rotation through $90^\circ$ anticlockwise about $O$.
- Polar form $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$ with $r = \sqrt{a^2 + b^2} > 0$. Find $\theta$ from the quadrant, not from $\tan^{-1}(b/a)$ alone.
- Products: multiply moduli, add angles. Quotients: divide moduli, subtract angles.
- Multiplying by $e^{i\alpha}$ rotates about the origin through $\alpha$.
- De Moivre: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for every integer $n$, so $z^n = r^n e^{in\theta}$.
- After raising to a power, subtract multiples of $2\pi$ from the angle before converting back to $a + ib$.`,
      },
    ],
  },
  notes: md`## Argand plane and polar representation

### The Argand diagram
$z = a + ib \leftrightarrow$ the point $(a, b)$, or the vector from $O$ to it.
- $z_1 + z_2$: diagonal of the parallelogram on $Oz_1$ and $Oz_2$.
- $z_2 - z_1$: the vector from point $z_1$ to point $z_2$; its length is the distance between them.
- $\bar z$ = reflection in the real axis; $-z$ = half-turn about $O$; $-\bar z$ = reflection in the imaginary axis; $iz$ = rotation by $+90^\circ$ about $O$.

### Polar form
$$z = r(\cos\theta + i\sin\theta) = re^{i\theta}, \qquad r = \sqrt{a^2 + b^2},\quad \cos\theta = \frac{a}{r},\quad \sin\theta = \frac{b}{r}.$$
- $r > 0$; $\theta$ is defined up to adding $2\pi k$; the principal value lies in $(-\pi, \pi]$.
- With $\alpha = \tan^{-1}|b/a|$: Q I $\theta = \alpha$; Q II $\theta = \pi - \alpha$; Q III $\theta = \alpha - \pi$; Q IV $\theta = -\alpha$.
- On the axes: $\theta = 0$ (positive real), $\pi$ (negative real), $\pi/2$ (positive imaginary), $-\pi/2$ (negative imaginary).
- A negative factor in front: $-re^{i\theta} = re^{i(\theta + \pi)}$.

### Euler's notation
$e^{i\theta} = \cos\theta + i\sin\theta$; $e^{i\pi/2} = i$, $e^{i\pi} = -1$, $e^{2\pi i} = 1$; $\overline{e^{i\theta}} = e^{-i\theta} = 1/e^{i\theta}$.

### Products, quotients and rotation
$$r_1e^{i\theta_1} \cdot r_2e^{i\theta_2} = r_1r_2e^{i(\theta_1 + \theta_2)}, \qquad \frac{r_1e^{i\theta_1}}{r_2e^{i\theta_2}} = \frac{r_1}{r_2}e^{i(\theta_1 - \theta_2)}.$$
Proof: expand and use the addition formulas for $\cos$ and $\sin$. Multiplying by $e^{i\alpha}$ rotates about $O$ through $\alpha$; multiplying by $re^{i\alpha}$ also scales by $r$.

### De Moivre's theorem
$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ for every integer $n$; hence $(re^{i\theta})^n = r^ne^{in\theta}$.
Standard values: $1 \pm i = \sqrt2 e^{\pm i\pi/4}$, $\ \sqrt3 \pm i = 2e^{\pm i\pi/6}$, $\ 1 \pm i\sqrt3 = 2e^{\pm i\pi/3}$.

### Common mistakes
- Reading $\theta$ off a calculator's $\tan^{-1}$ without checking the quadrant.
- Leaving a negative number in front of $(\cos\theta + i\sin\theta)$.
- Forgetting to reduce $n\theta$ by multiples of $2\pi$.
- Rotating clockwise when the problem (or the labelling) needs anticlockwise.`,
  practice: [
    {
      key: "complex-numbers-argand-p1",
      subtopic: "polar-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The polar form of $-1 + i\sqrt3$ is:`,
      options: [
        { id: "A", text: md`$2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$` },
        { id: "B", text: md`$2\left(\cos\dfrac{2\pi}{3} + i\sin\dfrac{2\pi}{3}\right)$` },
        { id: "C", text: md`$2\left(\cos\left(-\dfrac{\pi}{3}\right) + i\sin\left(-\dfrac{\pi}{3}\right)\right)$` },
        { id: "D", text: md`$4\left(\cos\dfrac{2\pi}{3} + i\sin\dfrac{2\pi}{3}\right)$` },
      ],
      correct: "B",
      hints: [
        md`Find $r = \sqrt{a^2 + b^2}$ first. Which quadrant is $(-1, \sqrt3)$ in?`,
        md`The acute angle is $\tan^{-1}\sqrt3 = \dfrac{\pi}{3}$; in the second quadrant, $\theta = \pi - \dfrac{\pi}{3}$.`,
      ],
      solution: md`$r = \sqrt{1 + 3} = 2$. The point $(-1, \sqrt3)$ is in the second quadrant, with acute angle $\alpha = \tan^{-1}\sqrt3 = \dfrac{\pi}{3}$. So $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$, and

$$-1 + i\sqrt3 = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right).$$

Check: $2\cos\dfrac{2\pi}{3} = -1$ and $2\sin\dfrac{2\pi}{3} = \sqrt3$. ✓`,
      commonMistakes: [
        md`Using the acute angle $\pi/3$ without adjusting for the quadrant (option A gives $1 + i\sqrt3$).`,
        md`Taking $\tan^{-1}(-\sqrt3) = -\pi/3$ directly (option C gives $1 - i\sqrt3$).`,
        md`Forgetting the square root in $r$ (option D).`,
      ],
    },
    {
      key: "complex-numbers-argand-p2",
      subtopic: "argand-diagram",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In the Argand plane, the point representing $-\bar z$ is obtained from the point representing $z$ by:`,
      options: [
        { id: "A", text: "reflection in the real axis" },
        { id: "B", text: "reflection in the imaginary axis" },
        { id: "C", text: "a half-turn about the origin" },
        { id: "D", text: "rotation through 90° anticlockwise about the origin" },
      ],
      correct: "B",
      hints: [
        md`Write $z = a + ib$ and compute $-\bar z$ in terms of $a$ and $b$.`,
        md`$-\bar z = -a + ib$. Which coordinate changed sign?`,
      ],
      solution: md`For $z = a + ib$, $\bar z = a - ib$, so $-\bar z = -a + ib$. The point $(a, b)$ goes to $(-a, b)$: the imaginary part is kept and the real part changes sign. That is reflection in the imaginary axis.

For comparison: $\bar z$ is reflection in the real axis (A), $-z$ is the half-turn (C), and $iz$ is the $90^\circ$ rotation (D).`,
      commonMistakes: [
        md`Confusing $-\bar z$ with $\bar z$ (option A) or with $-z$ (option C).`,
      ],
    },
    {
      key: "complex-numbers-argand-p3",
      subtopic: "products-and-powers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`The number

$$z = \frac{(\sqrt3 + i)^9}{(1 - i)^6}$$

is a real number. Find $z$.`,
      answer: -64,
      hints: [
        md`Write $\sqrt3 + i = 2e^{i\pi/6}$ and $1 - i = \sqrt2\,e^{-i\pi/4}$.`,
        md`Numerator: $2^9 e^{i\,9\pi/6}$. Denominator: $(\sqrt2)^6 e^{-i\,6\pi/4}$. Divide the moduli and subtract the angles.`,
      ],
      solution: md`In polar form, $\sqrt3 + i = 2e^{i\pi/6}$ and $1 - i = \sqrt2\,e^{-i\pi/4}$. By De Moivre's theorem,

$$(\sqrt3 + i)^9 = 2^9 e^{i\,3\pi/2} = 512\,e^{i\,3\pi/2}, \qquad (1 - i)^6 = (\sqrt2)^6 e^{-i\,3\pi/2} = 8\,e^{-i\,3\pi/2}.$$

Dividing,

$$z = \frac{512}{8}\,e^{i(3\pi/2 + 3\pi/2)} = 64\,e^{3\pi i} = 64\,e^{i\pi} = -64.$$

Check: $e^{i\,3\pi/2} = -i$, so the numerator is $-512i$; $e^{-i\,3\pi/2} = i$, so the denominator is $8i$; and $\dfrac{-512i}{8i} = -64$. ✓`,
      commonMistakes: [
        md`Taking $\arg(1 - i) = +\pi/4$, which makes the angles cancel and gives $+64$.`,
        md`Using $(\sqrt2)^6 = 4$ instead of $8$.`,
      ],
    },
    {
      key: "complex-numbers-argand-p4",
      subtopic: "argand-diagram",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The point representing $z = 2 + i$ is rotated about the origin through $90^\circ$ anticlockwise, and the resulting point is then reflected in the real axis. The final point represents:`,
      options: [
        { id: "A", text: md`$-1 - 2i$` },
        { id: "B", text: md`$-1 + 2i$` },
        { id: "C", text: md`$1 + 2i$` },
        { id: "D", text: md`$1 - 2i$` },
      ],
      correct: "A",
      hints: [
        md`A $90^\circ$ anticlockwise rotation about the origin is multiplication by $i$.`,
        md`Reflection in the real axis is conjugation. Apply the two steps in the order given.`,
      ],
      solution: md`**Rotate:** $iz = i(2 + i) = 2i + i^2 = -1 + 2i$.

**Reflect in the real axis:** $\overline{-1 + 2i} = -1 - 2i$.

The final point is $-1 - 2i$.`,
      commonMistakes: [
        md`Stopping after the rotation (option B).`,
        md`Doing the steps in the wrong order: $i\bar z = i(2 - i) = 1 + 2i$ (option C).`,
        md`Rotating clockwise, $-iz = 1 - 2i$, and then forgetting the reflection (option D).`,
      ],
    },
    {
      key: "complex-numbers-argand-p5",
      subtopic: "products-and-powers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`The least positive value of $\theta$ for which

$$(\cos\theta + i\sin\theta)(\cos 3\theta + i\sin 3\theta)(\cos 5\theta + i\sin 5\theta)\cdots(\cos 11\theta + i\sin 11\theta) = -1$$

is:`,
      options: [
        { id: "A", text: md`$\dfrac{\pi}{18}$` },
        { id: "B", text: md`$\dfrac{\pi}{72}$` },
        { id: "C", text: md`$\dfrac{\pi}{36}$` },
        { id: "D", text: md`$\dfrac{\pi}{21}$` },
      ],
      correct: "C",
      hints: [
        md`Each factor is $e^{ik\theta}$ with $k = 1, 3, 5, \dots, 11$. Multiplying adds the angles.`,
        md`$1 + 3 + 5 + 7 + 9 + 11 = 36$, so the product is $e^{36i\theta}$. When is $e^{i\phi} = -1$?`,
      ],
      solution: md`Each factor has modulus $1$, and multiplying adds the angles:

$$e^{i\theta}e^{3i\theta}e^{5i\theta}\cdots e^{11i\theta} = e^{i(1 + 3 + 5 + 7 + 9 + 11)\theta} = e^{36i\theta}.$$

(The sum of the first $6$ odd numbers is $6^2 = 36$.) Now $e^{i\phi} = -1$ exactly when $\phi = \pi + 2\pi k$ for an integer $k$. So

$$36\theta = (2k + 1)\pi \quad\Longrightarrow\quad \theta = \frac{(2k + 1)\pi}{36}.$$

The least positive value is $\theta = \dfrac{\pi}{36}$ (with $k = 0$).`,
      commonMistakes: [
        md`Solving $e^{36i\theta} = +1$ instead of $-1$, giving $\theta = \dfrac{2\pi}{36} = \dfrac{\pi}{18}$ (option A).`,
        md`Summing $1 + 2 + \dots + 6 = 21$ as if the multiples were consecutive, giving $\dfrac{\pi}{21}$ (option D).`,
      ],
    },
  ],
};
