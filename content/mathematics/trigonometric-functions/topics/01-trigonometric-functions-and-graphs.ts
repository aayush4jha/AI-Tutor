import { md, type TopicContent } from "../../../types";

export const trigonometricFunctionsAndGraphs: TopicContent = {
  slug: "trigonometric-functions-and-graphs",
  name: "Trigonometric functions, periodicity and graphs",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "trigonometrical functions",
    jee_advanced: "Trigonometric functions, their periodicity and graphs",
  },
  prerequisites: [],
  subtopics: [
    { slug: "radian-measure", name: "Radian measure and arc length" },
    { slug: "unit-circle", name: "Unit-circle definitions, signs and allied angles" },
    { slug: "periodicity", name: "Periodicity and fundamental period" },
    { slug: "graphs", name: "Graphs and transformations" },
  ],
  objectives: [
    md`Convert between degrees and radians and use $s = r\theta$ for arc length and $\tfrac12 r^2\theta$ for sector area.`,
    md`Define the six trigonometric functions for every real angle using the unit circle, and state their domains, ranges and signs in each quadrant.`,
    md`Reduce the trigonometric function of any angle to that of an acute angle using periodicity and the allied-angle rule.`,
    md`Determine the fundamental period of sums, powers and moduli of trigonometric functions, and sketch $y = A\sin(Bx + C) + D$.`,
  ],
  misconceptions: [
    md`Using $s = r\theta$ with $\theta$ in degrees: the formula holds only when $\theta$ is in radians.`,
    md`Assuming the LCM of the periods is always the fundamental period: $\lvert\sin x\rvert + \lvert\cos x\rvert$ has period $\pi/2$, not $\pi$.`,
    md`Thinking $\tan x$ has period $2\pi$ like $\sin x$: its fundamental period is $\pi$.`,
    md`Switching to the co-function for $\pi \pm \theta$ or $2\pi \pm \theta$: the function changes only for odd multiples of $\pi/2$.`,
  ],
  keyFormulas: [
    { latex: String.raw`\pi\ \text{rad} = 180^\circ`, description: "Degree–radian conversion" },
    { latex: String.raw`s = r\theta, \quad A = \tfrac12 r^2 \theta`, description: "Arc length and sector area (θ in radians)" },
    { latex: String.raw`\sin(\theta + 2\pi) = \sin\theta, \quad \tan(\theta + \pi) = \tan\theta`, description: "Basic periods: 2π for sin, cos, sec, cosec; π for tan, cot" },
    { latex: String.raw`T\big(f(ax + b)\big) = \frac{T(f)}{\lvert a \rvert}`, description: "Period of a horizontally scaled function" },
    { latex: String.raw`\sin(-\theta) = -\sin\theta, \quad \cos(-\theta) = \cos\theta`, description: "sin is odd, cos is even" },
    { latex: String.raw`\sin(\pi - \theta) = \sin\theta, \quad \cos(\pi - \theta) = -\cos\theta`, description: "Supplementary-angle reduction" },
  ],
  lesson: {
    title: "Trigonometric Functions, Periodicity and Graphs",
    overview: md`In earlier classes sine and cosine were ratios of sides in a right triangle, so they made sense only for acute angles. JEE needs them for every real number: angles of $750^\circ$, of $-3\pi$, or of $x$ radians where $x$ is any real variable. In this lesson you will measure angles in radians, redefine all six functions through the unit circle, learn to reduce any angle to an acute one, and study the periods and graphs of the functions. These graphs are the tool you will later use to count the solutions of equations.`,
    sections: [
      {
        kind: "concept",
        id: "radian-measure",
        title: "Radian measure",
        markdown: md`An angle is the amount of rotation of a ray about its vertex. Anticlockwise rotation is **positive** and clockwise rotation is **negative**, and there is no upper limit: one and a half turns is $540^\circ$.

**Definition.** Draw a circle of radius $r$ centred at the vertex. If the angle cuts off an arc of length $s$, its measure in **radians** is

$$\theta = \frac{s}{r}.$$

So one radian is the angle that cuts off an arc equal to the radius. Because it is a ratio of two lengths, the radian has no dimensions, which is why $\theta$ in radians can be treated as a plain real number.

**Conversion.** A full turn cuts off the whole circumference $2\pi r$, so a full turn is $2\pi r / r = 2\pi$ radians. Hence

$$\pi\ \text{rad} = 180^\circ, \qquad 1\ \text{rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ, \qquad 1^\circ = \frac{\pi}{180}\ \text{rad}.$$

Common values: $30^\circ = \tfrac{\pi}{6}$, $45^\circ = \tfrac{\pi}{4}$, $60^\circ = \tfrac{\pi}{3}$, $90^\circ = \tfrac{\pi}{2}$, $135^\circ = \tfrac{3\pi}{4}$.

**Arc and sector.** Rearranging the definition gives the arc length $s = r\theta$. The sector is the fraction $\theta / 2\pi$ of the disc, so its area is

$$A = \frac{\theta}{2\pi} \cdot \pi r^2 = \tfrac12 r^2 \theta.$$

Both formulas need $\theta$ in **radians**. With degrees you would have to write $s = \pi r\theta/180$, which is where many errors creep in. In this chapter an angle written without the degree sign is in radians: $\sin 2$ means the sine of $2$ radians, about $114.6^\circ$.

For example, a cricket ball is hit along a circular boundary rope of radius $70\ \text{m}$; if a fielder runs $55\ \text{m}$ along the rope, the angle he sweeps at the centre is $55/70 = 11/14\ \text{rad} \approx 45^\circ$.`,
      },
      {
        kind: "concept",
        id: "unit-circle-definitions",
        title: "The unit-circle definitions",
        markdown: md`Place the angle $\theta$ in **standard position**: vertex at the origin, initial ray along the positive $x$-axis. The terminal ray meets the unit circle $x^2 + y^2 = 1$ at a point $P(\theta)$. Define

$$\cos\theta = x\text{-coordinate of } P, \qquad \sin\theta = y\text{-coordinate of } P,$$

$$\tan\theta = \frac{\sin\theta}{\cos\theta}, \quad \cot\theta = \frac{\cos\theta}{\sin\theta}, \quad \sec\theta = \frac{1}{\cos\theta}, \quad \operatorname{cosec}\theta = \frac{1}{\sin\theta}.$$

For an acute angle this agrees with the triangle definition: drop a perpendicular from $P$ to the $x$-axis and you get a right triangle with hypotenuse $1$, base $\cos\theta$ and height $\sin\theta$. But the new definition works for **every** real $\theta$.

**Domains and ranges.** Since $P$ lies on the unit circle, $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$.

| Function | Undefined where | Range |
|---|---|---|
| $\sin\theta$, $\cos\theta$ | nowhere | $[-1, 1]$ |
| $\tan\theta$, $\sec\theta$ | $\cos\theta = 0$, i.e. $\theta = (2n+1)\tfrac{\pi}{2}$ | $\mathbb{R}$; and $(-\infty, -1] \cup [1, \infty)$ |
| $\cot\theta$, $\operatorname{cosec}\theta$ | $\sin\theta = 0$, i.e. $\theta = n\pi$ | $\mathbb{R}$; and $(-\infty, -1] \cup [1, \infty)$ |

Here and below $n$ is any integer.

**Signs.** The signs of $x$ and $y$ in each quadrant give the signs of the functions:

| Quadrant | Positive functions |
|---|---|
| I ($0$ to $\tfrac{\pi}{2}$) | all |
| II ($\tfrac{\pi}{2}$ to $\pi$) | $\sin$, $\operatorname{cosec}$ |
| III ($\pi$ to $\tfrac{3\pi}{2}$) | $\tan$, $\cot$ |
| IV ($\tfrac{3\pi}{2}$ to $2\pi$) | $\cos$, $\sec$ |

The mnemonic "**A**ll **S**tudents **T**ake **C**offee" lists the positive function in quadrants I, II, III, IV.

**Negative angles.** $P(-\theta)$ is the mirror image of $P(\theta)$ in the $x$-axis: same $x$, opposite $y$. So $\cos(-\theta) = \cos\theta$ (cos is **even**) and $\sin(-\theta) = -\sin\theta$ (sin is **odd**); tan, cot and cosec are odd, sec is even.`,
      },
      {
        kind: "concept",
        id: "allied-angles",
        title: "Allied angles: reducing any angle to an acute one",
        markdown: md`Angles of the form $\tfrac{k\pi}{2} \pm \theta$ (with $k$ an integer) are called **allied angles** of $\theta$. Their trigonometric values follow from the symmetries of the unit circle.

- Rotating by $\tfrac{\pi}{2}$ sends $(x, y)$ to $(-y, x)$, so $\cos\left(\tfrac{\pi}{2} + \theta\right) = -\sin\theta$ and $\sin\left(\tfrac{\pi}{2} + \theta\right) = \cos\theta$.
- Rotating by $\pi$ sends $(x, y)$ to $(-x, -y)$, so $\sin(\pi + \theta) = -\sin\theta$ and $\cos(\pi + \theta) = -\cos\theta$.
- Reflecting in the $y$-axis sends $(x, y)$ to $(-x, y)$, so $\sin(\pi - \theta) = \sin\theta$ and $\cos(\pi - \theta) = -\cos\theta$.

All such results are captured by one **rule**. To evaluate $f\left(\tfrac{k\pi}{2} \pm \theta\right)$:

1. **Function.** If $k$ is even (the angle is $n\pi \pm \theta$), keep the same function. If $k$ is odd ($\tfrac{\pi}{2} \pm \theta$, $\tfrac{3\pi}{2} \pm \theta$, ...), switch to the co-function: $\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$, $\sec \leftrightarrow \operatorname{cosec}$.
2. **Sign.** Pretend $\theta$ is acute, find the quadrant in which $\tfrac{k\pi}{2} \pm \theta$ lies, and attach the sign that the **original** function $f$ has in that quadrant.

For example, $\tan\left(\tfrac{3\pi}{2} - \theta\right)$: $k = 3$ is odd, so the answer is $\pm\cot\theta$; for acute $\theta$ the angle is in quadrant III, where $\tan$ is positive. Hence $\tan\left(\tfrac{3\pi}{2} - \theta\right) = \cot\theta$.

**Large angles.** First remove whole turns using the period: $\sin$ and $\cos$ repeat every $2\pi$ (every $360^\circ$). For instance $1020^\circ = 2 \times 360^\circ + 300^\circ$, so $\cos 1020^\circ = \cos 300^\circ = \cos(360^\circ - 60^\circ) = \cos 60^\circ = \tfrac12$.`,
      },
      {
        kind: "example",
        id: "example-allied-angles",
        title: "Worked example: evaluating awkward angles",
        problem: md`Find the exact value of

$$\sin\frac{25\pi}{6} + \cos\left(-\frac{17\pi}{3}\right) + \tan\frac{15\pi}{4}.$$`,
        solution: md`Handle each term separately: remove whole turns, then reduce.

**First term.** $\dfrac{25\pi}{6} = 4\pi + \dfrac{\pi}{6}$, and $4\pi$ is two whole turns, so

$$\sin\frac{25\pi}{6} = \sin\frac{\pi}{6} = \frac12.$$

**Second term.** Cosine is even, so $\cos\left(-\tfrac{17\pi}{3}\right) = \cos\tfrac{17\pi}{3}$. Now $\dfrac{17\pi}{3} = 6\pi - \dfrac{\pi}{3}$, so

$$\cos\frac{17\pi}{3} = \cos\left(-\frac{\pi}{3}\right) = \cos\frac{\pi}{3} = \frac12.$$

**Third term.** $\tan$ has period $\pi$, and $\dfrac{15\pi}{4} = 4\pi - \dfrac{\pi}{4}$, so

$$\tan\frac{15\pi}{4} = \tan\left(-\frac{\pi}{4}\right) = -1.$$

**Total:**

$$\frac12 + \frac12 - 1 = 0.$$

A quadrant check confirms the signs: $\tfrac{15\pi}{4}$ lies in quadrant IV (where tan is negative), and $\tfrac{17\pi}{3}$ also lies in quadrant IV (where cos is positive).`,
      },
      {
        kind: "concept",
        id: "periodicity",
        title: "Periodicity and the fundamental period",
        markdown: md`A function $f$ is **periodic** if there is a $T > 0$ with $f(x + T) = f(x)$ for every $x$ in its domain. The smallest such $T$ is the **fundamental period** (usually just "the period").

**The basic periods.** Adding $2\pi$ to $\theta$ brings $P(\theta)$ back to the same point, so $\sin$, $\cos$, $\sec$ and $\operatorname{cosec}$ repeat every $2\pi$; no smaller positive number works, because $\sin\theta = 1$ only once per turn. Adding $\pi$ sends $P$ to the diametrically opposite point $(-x, -y)$: both coordinates change sign, so their ratio does not. Hence $\tan$ and $\cot$ have period $\pi$.

**Rules for building periods.**

1. **Scaling.** If $f$ has period $T$, then $f(ax + b)$ has period $\dfrac{T}{\lvert a\rvert}$. So $\sin 3x$ has period $\tfrac{2\pi}{3}$ and $\tan\tfrac{x}{2}$ has period $2\pi$.
2. **Modulus and even powers** can halve the period. $\lvert \sin x\rvert$ and $\sin^2 x$ have period $\pi$, because $\sin(x + \pi) = -\sin x$ and the sign is lost. Odd powers keep it: $\sin^3 x$ still has period $2\pi$.
3. **Sums.** If $f$ has period $T_1$ and $g$ has period $T_2$, then $T = \operatorname{LCM}(T_1, T_2)$ is **a** period of $f + g$. For rational multiples of $\pi$, $\operatorname{LCM}\left(\tfrac{a}{b}\pi, \tfrac{c}{d}\pi\right) = \dfrac{\operatorname{LCM}(a, c)}{\operatorname{HCF}(b, d)}\,\pi$ (fractions in lowest terms).

**Caution.** The LCM need not be the *fundamental* period. Each of $\lvert\sin x\rvert$ and $\lvert\cos x\rvert$ has period $\pi$, yet

$$\lvert \sin(x + \tfrac{\pi}{2})\rvert + \lvert \cos(x + \tfrac{\pi}{2})\rvert = \lvert\cos x\rvert + \lvert\sin x\rvert,$$

so the sum has period $\tfrac{\pi}{2}$. Similarly $\sin^4 x + \cos^4 x$ has period $\tfrac{\pi}{2}$. Whenever the two parts swap into each other under a shift, test that shift.`,
        plot: {
          title: "y = sin x and y = cos x: the same wave, shifted by π/2",
          xLabel: "x (rad)",
          yLabel: "y",
          xDomain: [-6.5, 6.5],
          yDomain: [-1.5, 1.5],
          series: [
            { label: "sin x", expr: "sin(x)" },
            { label: "cos x", expr: "cos(x)", dashed: true },
          ],
          annotations: [
            { x: 1.571, y: 1, text: "sin x = 1 at π/2" },
            { x: 0, y: 1, text: "cos x = 1 at 0" },
          ],
        },
      },
      {
        kind: "concept",
        id: "graphs-and-transformations",
        title: "Graphs and transformations",
        markdown: md`**Sine and cosine.** $y = \sin x$ is a smooth wave through the origin, reaching $1$ at $\tfrac{\pi}{2}$, back to $0$ at $\pi$, down to $-1$ at $\tfrac{3\pi}{2}$, and $0$ again at $2\pi$. Since $\cos x = \sin\left(x + \tfrac{\pi}{2}\right)$, the cosine graph is the sine graph shifted left by $\tfrac{\pi}{2}$. The graph of $\sin$ is symmetric about the origin (odd); that of $\cos$ is symmetric about the $y$-axis (even).

**Tangent.** $y = \tan x$ passes through the origin with slope $1$, increases on each interval $\left(-\tfrac{\pi}{2}, \tfrac{\pi}{2}\right) + n\pi$, and has vertical asymptotes at $x = (2n+1)\tfrac{\pi}{2}$ where $\cos x = 0$. Each branch takes every real value exactly once.

**Transformations.** For $y = A\sin(Bx + C) + D$:

| Feature | Value |
|---|---|
| Amplitude | $\lvert A \rvert$ |
| Period | $\dfrac{2\pi}{\lvert B \rvert}$ |
| Phase shift | the graph of $\sin Bx$ moved left by $\dfrac{C}{B}$ |
| Range | $[D - \lvert A\rvert,\ D + \lvert A \rvert]$ |

For example, $y = 3 - 2\sin\left(2x - \tfrac{\pi}{3}\right)$ has amplitude $2$, period $\pi$ and range $[1, 5]$.

**Why graphs matter in JEE.** The number of solutions of an equation $f(x) = g(x)$ is the number of points where the two graphs meet. For $\sin x = \tfrac{x}{10}$, only $\lvert x\rvert \le 10$ can work (because $\lvert\sin x\rvert \le 1$), and you count how often the line crosses each hump of the sine wave.`,
        plot: {
          title: "y = tan x: period π, asymptotes at odd multiples of π/2",
          xLabel: "x (rad)",
          yLabel: "y",
          xDomain: [-1.6, 4.8],
          yDomain: [-4, 4],
          series: [
            { label: "tan x (branch through 0)", expr: "tan(x)", from: -1.3, to: 1.3 },
            { label: "tan x (branch through π)", expr: "tan(x)", from: 1.8416, to: 4.4416 },
          ],
          annotations: [
            { x: 0, y: 0, text: "tan 0 = 0" },
            { x: 3.1416, y: 0, text: "tan π = 0" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-fundamental-period",
        title: "Worked example: period of a sum",
        problem: md`Find the fundamental period of $f(x) = 2\sin 3x + 3\cos 2x$.`,
        solution: md`**Periods of the parts.** By the scaling rule,

$$T(\sin 3x) = \frac{2\pi}{3}, \qquad T(\cos 2x) = \frac{2\pi}{2} = \pi.$$

**A common period.** We need the smallest $T$ that is a whole-number multiple of both: $T = p \cdot \tfrac{2\pi}{3} = q \cdot \pi$ with $p, q$ positive integers. This means $2p = 3q$, and the smallest solution is $p = 3$, $q = 2$, giving $T = 2\pi$. (By the formula: $\operatorname{LCM}\left(\tfrac{2}{3}\pi, \tfrac{1}{1}\pi\right) = \tfrac{\operatorname{LCM}(2, 1)}{\operatorname{HCF}(3, 1)}\pi = 2\pi$.)

**Is it fundamental?** The two parts are waves of different frequencies ($3$ and $2$), so no shift can turn one into the other; a period of the sum must then be a period of each part, and $2\pi$ is the smallest such number. A spot check shows that the tempting smaller candidate $\pi$ (the period of the second term) fails:

$$f\left(\tfrac{\pi}{6}\right) = 2\sin\tfrac{\pi}{2} + 3\cos\tfrac{\pi}{3} = 3.5, \qquad f\left(\tfrac{7\pi}{6}\right) = 2\sin\tfrac{7\pi}{2} + 3\cos\tfrac{7\pi}{3} = -2 + 1.5 = -0.5.$$

**Answer:** the fundamental period is $2\pi$.`,
        plot: {
          title: "y = 2 sin 3x + 3 cos 2x repeats every 2π",
          xLabel: "x (rad)",
          yLabel: "y",
          xDomain: [0, 12.6],
          yDomain: [-5.5, 5.5],
          series: [{ label: "2 sin 3x + 3 cos 2x", expr: "2*sin(3*x) + 3*cos(2*x)" }],
          annotations: [
            { x: 0, y: 3, text: "f(0) = 3" },
            { x: 6.2832, y: 3, text: "f(2π) = 3" },
          ],
        },
      },
      {
        kind: "check",
        id: "check-period",
        title: "Quick check",
        prompt: md`What is the fundamental period of $f(x) = \sin^2 x$?`,
        options: [
          { id: "A", text: md`$2\pi$` },
          { id: "B", text: md`$\pi$` },
          { id: "C", text: md`$\dfrac{\pi}{2}$` },
          { id: "D", text: md`$4\pi$` },
        ],
        correctOptionId: "B",
        explanation: md`$\sin(x + \pi) = -\sin x$, so $\sin^2(x + \pi) = \sin^2 x$: $\pi$ is a period. Nothing smaller works, because $\sin^2 x = 0$ only at $x = n\pi$, and consecutive zeros are $\pi$ apart. Squaring removes the sign, which halves the period of $\sin x$ from $2\pi$ to $\pi$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Radian measure: $\theta = s/r$; $\pi\ \text{rad} = 180^\circ$. Arc $s = r\theta$, sector $\tfrac12 r^2\theta$, with $\theta$ in radians.
- On the unit circle, $\cos\theta$ and $\sin\theta$ are the coordinates of $P(\theta)$; the other four are ratios and reciprocals of these.
- $\sin, \cos \in [-1, 1]$; $\sec, \operatorname{cosec}$ have $\lvert\cdot\rvert \ge 1$; $\tan, \cot$ take all real values. Signs: All, Sin, Tan, Cos in quadrants I to IV.
- Allied angles $\tfrac{k\pi}{2} \pm \theta$: co-function when $k$ is odd, same function when $k$ is even; sign from the quadrant, treating $\theta$ as acute.
- Periods: $2\pi$ for $\sin, \cos, \sec, \operatorname{cosec}$; $\pi$ for $\tan, \cot$. $f(ax + b)$ has period $T/\lvert a\rvert$. Modulus or squaring can halve the period.
- The LCM of the parts' periods is a period of a sum, but check smaller shifts when the parts can swap (e.g. $\lvert\sin x\rvert + \lvert\cos x\rvert$ has period $\tfrac{\pi}{2}$).
- $A\sin(Bx + C) + D$: amplitude $\lvert A\rvert$, period $2\pi/\lvert B\rvert$, range $[D - \lvert A\rvert, D + \lvert A\rvert]$. Count solutions of $f(x) = g(x)$ by counting graph intersections.`,
      },
    ],
  },
  notes: md`## Trigonometric functions, periodicity and graphs

### Radian measure
- $\theta = \dfrac{s}{r}$ (arc over radius); $\pi\ \text{rad} = 180^\circ$, $1\ \text{rad} \approx 57.3^\circ$.
- Arc length $s = r\theta$; sector area $\tfrac12 r^2\theta$. **Radians only.**
- An angle written without a degree sign is in radians.

### Unit-circle definitions
For the point $P(\theta) = (x, y)$ on $x^2 + y^2 = 1$: $\cos\theta = x$, $\sin\theta = y$, $\tan\theta = y/x$, and $\cot$, $\sec$, $\operatorname{cosec}$ are the reciprocals of $\tan$, $\cos$, $\sin$.

| Function | Domain excludes | Range |
|---|---|---|
| $\sin$, $\cos$ | nothing | $[-1, 1]$ |
| $\tan$, $\sec$ | $(2n+1)\tfrac{\pi}{2}$ | $\mathbb{R}$; $\lvert\sec\rvert \ge 1$ |
| $\cot$, $\operatorname{cosec}$ | $n\pi$ | $\mathbb{R}$; $\lvert\operatorname{cosec}\rvert \ge 1$ |

Signs: quadrant I all positive, II $\sin$, III $\tan$, IV $\cos$ (with their reciprocals).

Even and odd: $\cos$ and $\sec$ are even; $\sin$, $\tan$, $\cot$, $\operatorname{cosec}$ are odd.

### Allied angles
For $f\left(\tfrac{k\pi}{2} \pm \theta\right)$: odd $k$ means switch to the co-function; even $k$ means keep $f$. Sign: that of $f$ in the quadrant of the angle, with $\theta$ treated as acute.
- $\sin(\pi - \theta) = \sin\theta$, $\cos(\pi - \theta) = -\cos\theta$
- $\sin(\pi + \theta) = -\sin\theta$, $\cos(\pi + \theta) = -\cos\theta$
- $\sin\left(\tfrac{\pi}{2} + \theta\right) = \cos\theta$, $\cos\left(\tfrac{\pi}{2} + \theta\right) = -\sin\theta$

### Periodicity
- Fundamental periods: $2\pi$ ($\sin$, $\cos$, $\sec$, $\operatorname{cosec}$), $\pi$ ($\tan$, $\cot$).
- $f(ax + b)$ has period $T/\lvert a\rvert$.
- $\lvert\sin x\rvert$, $\sin^2 x$, $\lvert\cos x\rvert$, $\cos^2 x$ have period $\pi$; $\sin^3 x$ keeps $2\pi$.
- $\operatorname{LCM}\left(\tfrac{a}{b}\pi, \tfrac{c}{d}\pi\right) = \tfrac{\operatorname{LCM}(a, c)}{\operatorname{HCF}(b, d)}\pi$ is a period of the sum; the fundamental period can be smaller. Example: $\lvert\sin x\rvert + \lvert\cos x\rvert$ and $\sin^4 x + \cos^4 x$ have period $\tfrac{\pi}{2}$.

### Graphs
- $y = A\sin(Bx + C) + D$: amplitude $\lvert A\rvert$, period $\tfrac{2\pi}{\lvert B\rvert}$, range $[D - \lvert A\rvert, D + \lvert A\rvert]$.
- $\tan x$: increasing on each branch, asymptotes at $(2n+1)\tfrac{\pi}{2}$.
- Solutions of $f(x) = g(x)$ are the intersections of the two graphs; use $\lvert\sin x\rvert \le 1$ to bound the search.

### Common mistakes
- Using degrees in $s = r\theta$.
- Taking the LCM as the fundamental period without checking a smaller shift.
- Switching to the co-function for $\pi \pm \theta$.
- Forgetting that $\tan$ repeats every $\pi$, not $2\pi$.`,
  practice: [
    {
      key: "trigonometric-functions-graphs-p1",
      subtopic: "radian-measure",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A cyclist rides at a constant speed of $18\ \text{km/h}$ around a circular track of radius $140\ \text{m}$. Through what angle does the line joining the centre of the track to the cyclist turn in $22\ \text{s}$?`,
      options: [
        { id: "A", text: md`$\dfrac{11}{14}\ \text{rad}$` },
        { id: "B", text: md`$\dfrac{11}{28}\ \text{rad}$` },
        { id: "C", text: md`$\dfrac{99}{35}\ \text{rad}$` },
        { id: "D", text: md`$\dfrac{14}{11}\ \text{rad}$` },
      ],
      correct: "A",
      hints: [
        md`Find the arc length first: convert the speed to m/s and multiply by the time.`,
        md`Then use $\theta = s/r$, which gives the angle in radians.`,
      ],
      solution: md`Speed: $18\ \text{km/h} = 18 \times \tfrac{5}{18} = 5\ \text{m/s}$. In $22\ \text{s}$ the cyclist covers an arc of

$$s = 5 \times 22 = 110\ \text{m}.$$

The angle at the centre is

$$\theta = \frac{s}{r} = \frac{110}{140} = \frac{11}{14}\ \text{rad}\ (\approx 45^\circ).$$`,
      commonMistakes: [
        md`Dividing by the diameter $280\ \text{m}$ instead of the radius, giving $\tfrac{11}{28}$.`,
        md`Not converting km/h to m/s: $18 \times 22 / 140 = \tfrac{99}{35}$.`,
        md`Inverting the ratio, $r/s = \tfrac{14}{11}$.`,
      ],
    },
    {
      key: "trigonometric-functions-graphs-p2",
      subtopic: "unit-circle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Find the value of $\sin 750^\circ \cos 480^\circ + \cos 1020^\circ \sin(-1110^\circ)$.`,
      options: [
        { id: "A", text: md`$-\dfrac12$` },
        { id: "B", text: md`$0$` },
        { id: "C", text: md`$\dfrac12$` },
        { id: "D", text: md`$-\dfrac14$` },
      ],
      correct: "A",
      hints: [
        md`Remove whole turns of $360^\circ$ from each angle first.`,
        md`$750^\circ \to 30^\circ$, $480^\circ \to 120^\circ$, $1020^\circ \to 300^\circ$, and $\sin(-1110^\circ) = -\sin 1110^\circ$ with $1110^\circ \to 30^\circ$.`,
      ],
      solution: md`Reduce each factor:

- $\sin 750^\circ = \sin(720^\circ + 30^\circ) = \sin 30^\circ = \tfrac12$.
- $\cos 480^\circ = \cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\tfrac12$.
- $\cos 1020^\circ = \cos 300^\circ = \cos(360^\circ - 60^\circ) = \cos 60^\circ = \tfrac12$.
- $\sin(-1110^\circ) = -\sin 1110^\circ = -\sin(1080^\circ + 30^\circ) = -\sin 30^\circ = -\tfrac12$.

Hence

$$\tfrac12\left(-\tfrac12\right) + \tfrac12\left(-\tfrac12\right) = -\tfrac14 - \tfrac14 = -\tfrac12.$$`,
      commonMistakes: [
        md`Taking $\cos 120^\circ = +\tfrac12$ (quadrant II has negative cosine), which makes the two terms cancel to $0$.`,
        md`Forgetting that sine is odd, so $\sin(-1110^\circ) = -\sin 1110^\circ$.`,
      ],
    },
    {
      key: "trigonometric-functions-graphs-p3",
      subtopic: "periodicity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`What is the fundamental period of $f(x) = \sin\dfrac{2x}{3} + \cos\dfrac{x}{2}$?`,
      options: [
        { id: "A", text: md`$12\pi$` },
        { id: "B", text: md`$4\pi$` },
        { id: "C", text: md`$7\pi$` },
        { id: "D", text: md`$6\pi$` },
      ],
      correct: "A",
      hints: [
        md`Use $T\big(f(ax)\big) = T/\lvert a\rvert$ for each term.`,
        md`The periods are $3\pi$ and $4\pi$. Find their LCM.`,
      ],
      solution: md`By the scaling rule,

$$T\left(\sin\tfrac{2x}{3}\right) = \frac{2\pi}{2/3} = 3\pi, \qquad T\left(\cos\tfrac{x}{2}\right) = \frac{2\pi}{1/2} = 4\pi.$$

A period of the sum must be a whole-number multiple of both: $\operatorname{LCM}(3\pi, 4\pi) = 12\pi$. The two terms have different frequencies, so no smaller shift works, and the fundamental period is $12\pi$.

Check of a smaller candidate: at $T = 6\pi$, $\cos\tfrac{x + 6\pi}{2} = \cos\left(\tfrac{x}{2} + 3\pi\right) = -\cos\tfrac{x}{2}$, so $6\pi$ fails.`,
      commonMistakes: [
        md`Adding the periods ($7\pi$) instead of taking their LCM.`,
        md`Taking the larger period ($4\pi$) as the answer.`,
        md`Computing the period of $\sin\tfrac{2x}{3}$ as $\tfrac{4\pi}{3}$ (multiplying instead of dividing by the coefficient).`,
      ],
    },
    {
      key: "trigonometric-functions-graphs-p4",
      subtopic: "periodicity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following functions has fundamental period exactly $\pi$?`,
      options: [
        { id: "A", text: md`$\lvert \sin x \rvert + \lvert \cos x \rvert$` },
        { id: "B", text: md`$\sin x + \lvert \sin x \rvert$` },
        { id: "C", text: md`$\tan\dfrac{x}{2}$` },
        { id: "D", text: md`$\lvert \cos x \rvert$` },
      ],
      correct: "D",
      hints: [
        md`Shifting by $\pi$ changes the sign of $\sin x$ and $\cos x$. Which expressions survive a sign change?`,
        md`For option A, also try the shift $\tfrac{\pi}{2}$. For option B, write the function on $[0, \pi]$ and on $[\pi, 2\pi]$ separately.`,
      ],
      solution: md`- **A.** $\lvert\sin(x + \tfrac{\pi}{2})\rvert + \lvert\cos(x + \tfrac{\pi}{2})\rvert = \lvert\cos x\rvert + \lvert\sin x\rvert$, so $\tfrac{\pi}{2}$ is already a period. Its fundamental period is $\tfrac{\pi}{2}$, not $\pi$.
- **B.** On $[0, \pi]$, $\sin x \ge 0$ and the function is $2\sin x$; on $[\pi, 2\pi]$ it is $0$. It is not periodic with period $\pi$; its period is $2\pi$.
- **C.** $\tan\tfrac{x}{2}$ has period $\dfrac{\pi}{1/2} = 2\pi$.
- **D.** $\lvert\cos(x + \pi)\rvert = \lvert -\cos x\rvert = \lvert\cos x\rvert$, so $\pi$ is a period. Nothing smaller works: $\lvert\cos x\rvert = 1$ only at $x = n\pi$, which are $\pi$ apart.

Only **D** has fundamental period $\pi$.`,
      commonMistakes: [
        md`Choosing A by taking the LCM of the periods of $\lvert\sin x\rvert$ and $\lvert\cos x\rvert$ without testing $\tfrac{\pi}{2}$.`,
        md`Choosing B because $\lvert\sin x\rvert$ has period $\pi$: the term $\sin x$ still has period $2\pi$.`,
        md`Choosing C by assuming every tangent has period $\pi$, ignoring the factor $\tfrac12$.`,
      ],
    },
    {
      key: "trigonometric-functions-graphs-p5",
      subtopic: "graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`Find the number of real solutions of the equation $\sin x = \dfrac{x}{10}$.`,
      answer: 7,
      hints: [
        md`Since $\lvert\sin x\rvert \le 1$, any solution has $\lvert x\rvert \le 10$. Both sides are odd functions, so count the positive solutions and use symmetry.`,
        md`On $x > 0$, the line is positive, so only the positive humps of $\sin x$ (on $(0, \pi)$ and $(2\pi, 3\pi)$, since $3\pi \approx 9.42 < 10 < 4\pi$) can meet it. How many times does the line cross each hump?`,
      ],
      solution: md`**Bound.** $\lvert\sin x\rvert \le 1$ forces $\lvert x/10 \rvert \le 1$, i.e. $-10 \le x \le 10$.

**Symmetry.** Both $\sin x$ and $x/10$ are odd, so if $x$ is a solution, so is $-x$. And $x = 0$ is a solution. Count the solutions with $0 < x \le 10$.

**Positive side.** For $x > 0$ the line $y = x/10$ is positive, so a solution needs $\sin x > 0$: $x \in (0, \pi)$ or $(2\pi, 3\pi)$ (the next positive hump starts at $4\pi \approx 12.6 > 10$).

- On $(0, \pi)$: near $0$, $\sin x \approx x > x/10$; at $x = \pi$, $\sin x = 0 < 0.314$. The hump starts above the line and ends below it, crossing once. **1 solution.**
- On $(2\pi, 3\pi) \approx (6.28, 9.42)$: at both ends $\sin x = 0$ lies below the line; at the peak $x = \tfrac{5\pi}{2} \approx 7.85$, $\sin x = 1 > 0.785$. The hump rises above the line and comes back down: **2 solutions.**

So there are $3$ positive solutions, $3$ negative ones, and $x = 0$:

$$3 + 3 + 1 = 7.$$`,
      commonMistakes: [
        md`Forgetting the solution $x = 0$ (answer $6$).`,
        md`Counting only one crossing on the hump $(2\pi, 3\pi)$; the line enters and leaves the hump.`,
        md`Counting the negative humps on $x > 0$, where $\sin x < 0$ cannot equal a positive number.`,
      ],
    },
  ],
};
