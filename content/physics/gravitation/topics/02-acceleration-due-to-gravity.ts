import { md, type TopicContent } from "../../../types";

export const accelerationDueToGravity: TopicContent = {
  slug: "acceleration-due-to-gravity",
  name: "Acceleration due to gravity and its variation",
  difficulty: 3,
  estimatedMinutes: 65,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Acceleration due to gravity and its variation with altitude and depth",
    jee_advanced: "Acceleration due to gravity",
  },
  prerequisites: ["universal-law-of-gravitation"],
  subtopics: [
    { slug: "surface-g", name: "g at the surface and the mass of the Earth" },
    { slug: "altitude", name: "Variation with altitude" },
    { slug: "depth", name: "Variation with depth" },
    { slug: "rotation", name: "Effect of the Earth's rotation" },
  ],
  objectives: [
    "Derive g = GM/R² and use it to relate g to the mass, radius and density of a planet.",
    "Calculate g at a height h, using the exact expression and the approximation for h much smaller than R, and know when the approximation fails.",
    "Derive g at a depth d using the shell theorem, and sketch g against distance from the centre.",
    "Calculate the reduction in effective g at the equator caused by the Earth's rotation.",
  ],
  misconceptions: [
    "Using g(1 − 2h/R) for any height: it is valid only when h is much smaller than R; for large heights use g R²/(R + h)².",
    "Thinking g keeps increasing as you go down a mine because you get closer to the centre: for a uniform Earth g decreases linearly with depth and is zero at the centre.",
    "Believing mass changes with location: mass is the same everywhere; only weight mg changes because g changes.",
    "Assuming g is the same everywhere on the surface: the Earth's rotation and its equatorial bulge both make g smaller at the equator than at the poles.",
  ],
  keyFormulas: [
    { latex: String.raw`g = \frac{GM}{R^2} = \frac{4}{3}\pi G \rho R`, description: "g at the surface of a uniform spherical planet" },
    { latex: String.raw`g_h = g\left(\frac{R}{R + h}\right)^2`, description: "g at height h above the surface (exact)" },
    { latex: String.raw`g_h \approx g\left(1 - \frac{2h}{R}\right)`, description: "g at height h, valid only for h ≪ R" },
    { latex: String.raw`g_d = g\left(1 - \frac{d}{R}\right)`, description: "g at depth d below the surface of a uniform Earth" },
    { latex: String.raw`g' = g - \omega^2 R \cos^2\lambda`, description: "Effective g at latitude λ due to rotation (to first order in ω²)" },
  ],
  lesson: {
    title: "Acceleration Due to Gravity and Its Variation",
    overview: md`A body falling freely near the Earth accelerates at about $9.8\ \text{m/s}^2$. This number is not a fundamental constant: it follows from Newton's law of gravitation, and it changes as you climb a mountain, descend a mine, or move from the poles to the equator. In this lesson you will derive $g$ from $G$, $M$ and $R$, find how it varies with height and with depth, see the graph of $g$ from the centre of the Earth to far outside it, and work out how the Earth's spin makes things slightly lighter at the equator.`,
    sections: [
      {
        kind: "concept",
        id: "g-at-surface",
        title: "Where g comes from",
        markdown: md`Treat the Earth as a uniform sphere of mass $M$ and radius $R$. By the shell theorem it pulls a body of mass $m$ on its surface as if all its mass were at the centre:

$$
F = \frac{GMm}{R^2}.
$$

This force is the body's weight $mg$. Equating the two,

$$
g = \frac{GM}{R^2}.
$$

The mass $m$ cancels, which is why all bodies fall with the same acceleration in the absence of air resistance.

**Weighing the Earth.** Rearranging, $M = gR^2/G$. With $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$,

$$
M = \frac{9.8 \times (6.4 \times 10^6)^2}{6.67 \times 10^{-11}} \approx 6.0 \times 10^{24}\ \text{kg}.
$$

This is why Cavendish's measurement of $G$ is often called "weighing the Earth".

**In terms of density.** With $M = \tfrac{4}{3}\pi R^3 \rho$,

$$
g = \frac{4}{3}\pi G\rho R.
$$

So for planets of equal mean density, $g \propto R$; for planets of equal mass, $g \propto 1/R^2$.

**Mass and weight.** The mass of a body is the same everywhere. Its weight $mg$ changes because $g$ changes from place to place.`,
      },
      {
        kind: "concept",
        id: "variation-with-height",
        title: "Variation with height",
        markdown: md`At a height $h$ above the surface the body is $R + h$ from the centre, so

$$
g_h = \frac{GM}{(R + h)^2} = g\,\frac{R^2}{(R + h)^2} = \frac{g}{(1 + h/R)^2}.
$$

This is **exact** for any height. At $h = R$ (one Earth radius up) $g$ falls to $g/4$.

**The small-height approximation.** If $h \ll R$, use the binomial approximation $(1 + x)^{-2} \approx 1 - 2x$ for small $x$:

$$
g_h \approx g\left(1 - \frac{2h}{R}\right).
$$

The fractional decrease is $\dfrac{\Delta g}{g} \approx \dfrac{2h}{R}$. On top of Mount Everest ($h \approx 8.8\ \text{km}$), $g$ is lower by about $2 \times 8.8/6400 \approx 0.28\%$.

**When not to use it.** The approximation keeps only the first term of a series. It is good to within a fraction of a percent of $g$ for heights of a few tens of kilometres, but it becomes useless for satellites: at $h = R/2$ it predicts $g_h = 0$, whereas the exact value is $\tfrac{4}{9}g$. When $h$ is comparable to $R$, always use the exact form.`,
      },
      {
        kind: "concept",
        id: "variation-with-depth",
        title: "Variation with depth",
        markdown: md`Go down a mine to depth $d$, so you are at distance $r = R - d$ from the centre. Split the Earth into two parts:

- the **outer shell** of thickness $d$, which by the shell theorem exerts **zero** net force on you;
- the **inner sphere** of radius $r$, which acts as a point mass at the centre.

For uniform density, the inner mass is a fraction of the total in proportion to volume:

$$
M_{\text{inner}} = M\,\frac{r^3}{R^3}.
$$

So

$$
g_d = \frac{G M_{\text{inner}}}{r^2} = \frac{GM}{R^3}\,r = g\,\frac{r}{R} = g\left(1 - \frac{d}{R}\right).
$$

This is **exact** for a uniform Earth (no approximation was made), and it gives $g = 0$ at the centre. Inside, $g$ grows linearly with $r$; outside, it falls as $1/r^2$. The maximum value is at the surface.

**Comparing height and depth.** For small $h$ and $d$, the fractional decrease is $2h/R$ going up and $d/R$ going down. So $g$ falls by the same amount at depth $d = 2h$ as at height $h$: going up reduces $g$ about twice as fast as going down.

(The real Earth is denser at the core than in the crust, so $g$ actually rises slightly for the first part of the way down. JEE problems assume uniform density unless told otherwise.)`,
        plot: {
          title: "g/g₀ against r/R for a uniform spherical Earth",
          xLabel: "r / R",
          yLabel: "g / g₀",
          xDomain: [0, 4],
          yDomain: [0, 1.1],
          series: [
            { label: "inside: g ∝ r", expr: "x", from: 0, to: 1 },
            { label: "outside: g ∝ 1/r²", expr: "1/x^2", from: 1, to: 4 },
          ],
          annotations: [
            { x: 1, y: 1, text: "maximum at the surface" },
            { x: 2, y: 0.25, text: "g/4 at r = 2R" },
          ],
        },
      },
      {
        kind: "concept",
        id: "rotation",
        title: "Effect of the Earth's rotation",
        markdown: md`The Earth spins once a day with angular speed $\omega = \dfrac{2\pi}{T}$. A body at rest on the surface at latitude $\lambda$ moves in a circle of radius $R\cos\lambda$ about the axis. Part of the gravitational pull is used to supply the centripetal force $m\omega^2 R\cos\lambda$, so the spring balance reading (apparent weight) is a little less than $mg$.

**At the equator** ($\lambda = 0$) gravity and the centripetal direction both point to the centre, so

$$
mg' = mg - m\omega^2 R \quad\Rightarrow\quad g' = g - \omega^2 R.
$$

With $T = 24\ \text{h}$ and $R = 6.4 \times 10^6\ \text{m}$: $\omega = 7.27 \times 10^{-5}\ \text{rad/s}$ and $\omega^2 R \approx 0.034\ \text{m/s}^2$, about $0.35\%$ of $g$.

**At latitude $\lambda$**, keeping only terms of first order in $\omega^2$ (which is all that matters for the real Earth),

$$
g' \approx g - \omega^2 R\cos^2\lambda.
$$

At the poles ($\lambda = 90^\circ$) there is no reduction. At other latitudes the effective $g$ also tilts slightly away from the true vertical.

**Shape of the Earth.** The Earth bulges at the equator (equatorial radius about $21\ \text{km}$ more than the polar radius), which also makes $g$ smaller at the equator. Both effects make $g$ largest at the poles.`,
      },
      {
        kind: "example",
        id: "example-one-percent",
        title: "Worked example: 1 per cent lighter, up or down",
        problem: md`Take $R = 6400\ \text{km}$ and treat the Earth as a uniform sphere. (a) At what height above the surface is $g$ reduced by $1\%$? Use the approximation first, then check with the exact formula. (b) At what depth is $g$ reduced by $1\%$?`,
        solution: md`**(a) Height.** We need $\dfrac{\Delta g}{g} = 0.01$.

Approximate: $\dfrac{2h}{R} = 0.01 \Rightarrow h = \dfrac{0.01 \times 6400}{2} = 32\ \text{km}$.

Exact: $\left(\dfrac{R}{R + h}\right)^2 = 0.99 \Rightarrow \dfrac{R + h}{R} = \dfrac{1}{\sqrt{0.99}} = 1.005038$,

$$h = 0.005038 \times 6400 \approx 32.2\ \text{km}.$$

The approximation is excellent here because $h/R = 0.005$ is small.

**(b) Depth.** $g_d = g\left(1 - \dfrac{d}{R}\right)$ is exact, so

$$\frac{d}{R} = 0.01 \;\Rightarrow\; d = 0.01 \times 6400 = 64\ \text{km}.$$

**Answer:** about $32\ \text{km}$ up, or $64\ \text{km}$ down: the depth is twice the height, as expected for small changes.`,
      },
      {
        kind: "example",
        id: "example-weightless-equator",
        title: "Worked example: a day short enough to float",
        problem: md`How long would a day have to be for a body resting on the equator to have zero apparent weight? Take $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$.`,
        solution: md`At the equator, $g' = g - \omega^2 R$. The apparent weight is zero when

$$\omega^2 R = g \;\Rightarrow\; \omega = \sqrt{\frac{g}{R}} = \sqrt{\frac{9.8}{6.4 \times 10^6}} = 1.237 \times 10^{-3}\ \text{rad/s}.$$

The length of the day is

$$T = \frac{2\pi}{\omega} = \frac{2\pi}{1.237 \times 10^{-3}} \approx 5.08 \times 10^3\ \text{s} \approx 84.6\ \text{min} \approx 1.41\ \text{h}.$$

The Earth would have to spin about 17 times faster than it does. Notice that $84.6\ \text{min}$ is also the period of a satellite skimming the surface: a body on the equator would then be "in orbit" while touching the ground.`,
      },
      {
        kind: "check",
        id: "check-depth-height",
        title: "Quick check",
        prompt: md`For a uniform Earth, $g$ at a small height $h$ above the surface ($h \ll R$) is equal to $g$ at a depth $d$ below it. Then $d$ is approximately:`,
        options: [
          { id: "A", text: md`$h$` },
          { id: "B", text: md`$2h$` },
          { id: "C", text: md`$h/2$` },
          { id: "D", text: md`$4h$` },
        ],
        correctOptionId: "B",
        explanation: md`For small $h$, $g_h \approx g\left(1 - \dfrac{2h}{R}\right)$, and $g_d = g\left(1 - \dfrac{d}{R}\right)$ exactly. Equating, $\dfrac{d}{R} = \dfrac{2h}{R}$, so $d = 2h$. Going up reduces $g$ twice as fast as going down.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $g = \dfrac{GM}{R^2} = \dfrac43\pi G\rho R$; mass of the Earth $M = gR^2/G \approx 6.0 \times 10^{24}\ \text{kg}$.
- Height (exact): $g_h = g\left(\dfrac{R}{R + h}\right)^2$; small heights only: $g_h \approx g\left(1 - \dfrac{2h}{R}\right)$.
- Depth (exact for uniform Earth): $g_d = g\left(1 - \dfrac{d}{R}\right)$; zero at the centre.
- Graph: $g \propto r$ inside, $g \propto 1/r^2$ outside, maximum at the surface.
- For small changes, depth $2h$ gives the same $g$ as height $h$.
- Rotation: $g' = g - \omega^2R$ at the equator (about $0.034\ \text{m/s}^2$ less); $g' \approx g - \omega^2R\cos^2\lambda$ in general; no change at the poles.
- Mass is constant; weight $mg$ varies with $g$.`,
      },
    ],
  },
  notes: md`## Acceleration due to gravity

### At the surface
$$g = \frac{GM}{R^2} = \frac{4}{3}\pi G\rho R$$
- Independent of the falling body's mass.
- Mass of the Earth: $M = gR^2/G \approx 6.0 \times 10^{24}\ \text{kg}$ (with $g = 9.8\ \text{m/s}^2$, $R = 6400\ \text{km}$).
- Same density: $g \propto R$. Same mass: $g \propto 1/R^2$.

### Variation with height $h$
Exact, any height:
$$g_h = g\left(\frac{R}{R + h}\right)^2$$
Only for $h \ll R$:
$$g_h \approx g\left(1 - \frac{2h}{R}\right), \qquad \frac{\Delta g}{g} \approx \frac{2h}{R}$$
At $h = R$: $g/4$. At $h = 2R$: $g/9$.

### Variation with depth $d$ (uniform Earth)
The outer shell exerts no force, and the inner mass is $M r^3/R^3$:
$$g_d = g\left(1 - \frac{d}{R}\right) = g\,\frac{r}{R}$$
Exact for uniform density; $g = 0$ at the centre.

### Graph of g against r
- $0 \le r \le R$: $g = \dfrac{GM}{R^3}r$ (straight line through the origin).
- $r \ge R$: $g = \dfrac{GM}{r^2}$.
- Maximum at the surface; continuous there.

### Height versus depth
For small changes, $g$ at depth $d = 2h$ equals $g$ at height $h$.

### Rotation of the Earth
$\omega = 2\pi/T = 7.27 \times 10^{-5}\ \text{rad/s}$ (for $T = 24\ \text{h}$).
- Equator: $g' = g - \omega^2R$, a reduction of about $0.034\ \text{m/s}^2$.
- Latitude $\lambda$: $g' \approx g - \omega^2R\cos^2\lambda$ (first order in $\omega^2$).
- Poles: $g' = g$.
- Zero apparent weight at the equator if $\omega = \sqrt{g/R}$, a day of about $84.6\ \text{min}$.
- The equatorial bulge also lowers $g$ at the equator, so $g$ is largest at the poles.

### Typical numbers
- Top of Mount Everest ($h \approx 8.8\ \text{km}$): $g$ is lower by about $0.28\%$.
- One Earth radius up ($h = R$): $g/4 \approx 2.45\ \text{m/s}^2$.
- A mine $64\ \text{km}$ deep: $g$ is lower by $1\%$, the same as at a height of about $32\ \text{km}$.
- A spring balance reads $mg$, so it shows these changes; a beam balance compares masses and does not.

### Common mistakes
- Using $g(1 - 2h/R)$ when $h$ is not small compared with $R$.
- Forgetting the square: $g_h \ne gR/(R + h)$.
- Using the depth formula for heights or vice versa.
- Saying mass changes with $g$.`,
  practice: [
    {
      key: "gravitation-g-p1",
      subtopic: "altitude",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`At what height above the Earth's surface does the acceleration due to gravity become $\dfrac19$ of its value at the surface? ($R$ is the radius of the Earth.)`,
      options: [
        { id: "A", text: md`$2R$` },
        { id: "B", text: md`$3R$` },
        { id: "C", text: md`$8R$` },
        { id: "D", text: md`$\dfrac{4R}{9}$` },
      ],
      correct: "A",
      hints: [
        "The height is not small compared with R, so use the exact inverse-square formula.",
        md`Solve $\left(\dfrac{R}{R + h}\right)^2 = \dfrac19$.`,
      ],
      solution: md`$$\left(\frac{R}{R + h}\right)^2 = \frac19 \;\Rightarrow\; \frac{R + h}{R} = 3 \;\Rightarrow\; h = 2R.$$

The body is then $3R$ from the centre, and $g$ falls as $1/r^2$: $1/3^2 = 1/9$.`,
      commonMistakes: [
        md`Reporting $3R$: that is the distance from the centre, not the height above the surface.`,
        md`Forgetting the square and solving $\dfrac{R}{R + h} = \dfrac19$, which gives $8R$.`,
        md`Using $g(1 - 2h/R)$, valid only for small $h$, which gives $\dfrac{4R}{9}$.`,
      ],
    },
    {
      key: "gravitation-g-p2",
      subtopic: "depth",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 100,
      type: "single_correct",
      stem: md`Treat the Earth as a uniform sphere of radius $R$. What is the ratio of the acceleration due to gravity at a depth $R/2$ below the surface to that at a height $R/2$ above the surface?`,
      options: [
        { id: "A", text: md`$\dfrac98$` },
        { id: "B", text: md`$\dfrac89$` },
        { id: "C", text: md`$1$` },
        { id: "D", text: md`$\dfrac34$` },
      ],
      correct: "A",
      hints: [
        "Use the exact formulas for both: the height here is far from small.",
        md`$g_d = g\left(1 - \dfrac{d}{R}\right)$ and $g_h = g\left(\dfrac{R}{R + h}\right)^2$.`,
      ],
      solution: md`At depth $R/2$: $g_d = g\left(1 - \tfrac12\right) = \dfrac{g}{2}$.

At height $R/2$: $g_h = g\left(\dfrac{R}{3R/2}\right)^2 = \dfrac{4g}{9}$.

$$\frac{g_d}{g_h} = \frac{1/2}{4/9} = \frac{9}{8}.$$

So $g$ is slightly larger at the depth $R/2$ than at the height $R/2$.`,
      commonMistakes: [
        md`Inverting the ratio and choosing $\dfrac89$.`,
        md`Forgetting the square in the height formula, $g_h = \tfrac23 g$, which gives $\dfrac34$.`,
        "Assuming equal distances up and down give equal g.",
      ],
    },
    {
      key: "gravitation-g-p3",
      subtopic: "rotation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 3.38,
      tolerance: 0.02,
      unit: "cm/s²",
      stem: md`Considering only the Earth's rotation (ignore its shape), by how much is the effective acceleration due to gravity at the equator less than at the poles? Take the length of a day as $24\ \text{h}$ and $R = 6400\ \text{km}$. Give your answer in $\text{cm/s}^2$, correct to two decimal places.`,
      hints: [
        md`At the poles there is no reduction; at the equator the reduction is $\omega^2 R$.`,
        md`$\omega = \dfrac{2\pi}{24 \times 3600}\ \text{rad/s}$.`,
      ],
      solution: md`$$\omega = \frac{2\pi}{86\,400\ \text{s}} = 7.272 \times 10^{-5}\ \text{rad/s}.$$

The reduction at the equator is

$$\omega^2 R = (7.272 \times 10^{-5})^2 \times 6.4 \times 10^6 = 0.03385\ \text{m/s}^2 \approx 3.38\ \text{cm/s}^2.$$

At the poles $\cos\lambda = 0$, so there is no reduction. The difference is therefore $3.38\ \text{cm/s}^2$, about $0.35\%$ of $g$.`,
      commonMistakes: [
        md`Using $\omega = 1/86\,400$ instead of $2\pi/86\,400$.`,
        "Leaving the answer in m/s² (0.0338) when cm/s² was asked for.",
      ],
    },
    {
      key: "gravitation-g-p4",
      subtopic: "depth",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Treat the Earth as a uniform sphere of radius $R$. Using the **exact** expressions for both, find the non-zero value of $h$ (if there is one) for which $g$ at a height $h$ above the surface equals $g$ at a depth $h$ below the surface.`,
      options: [
        { id: "A", text: md`$\dfrac{(\sqrt5 - 1)R}{2}$` },
        { id: "B", text: md`$\dfrac{R}{2}$` },
        { id: "C", text: md`$\dfrac{(\sqrt5 + 1)R}{2}$` },
        { id: "D", text: md`No non-zero value of $h$ satisfies the condition` },
      ],
      correct: "A",
      hints: [
        md`Set $\dfrac{1}{(1 + x)^2} = 1 - x$ with $x = h/R$.`,
        md`Multiply out: $(1 - x)(1 + x)^2 = 1$ simplifies to $x(1 - x - x^2) = 0$. A depth cannot exceed $R$, so reject any root with $x > 1$ or $x < 0$.`,
      ],
      solution: md`Let $x = h/R$. Exact expressions:

$$g_h = \frac{g}{(1 + x)^2}, \qquad g_d = g(1 - x).$$

Setting them equal:

$$(1 - x)(1 + x)^2 = 1 \;\Rightarrow\; 1 + x - x^2 - x^3 = 1 \;\Rightarrow\; x(1 - x - x^2) = 0.$$

Apart from $x = 0$, we need $x^2 + x - 1 = 0$, so

$$x = \frac{-1 \pm \sqrt5}{2}.$$

Only the positive root is physical: $x = \dfrac{\sqrt5 - 1}{2} \approx 0.618$, so $h = \dfrac{(\sqrt5 - 1)R}{2} \approx 0.618R \approx 3960\ \text{km}$.

Check: $1/(1.618)^2 = 0.382$ and $1 - 0.618 = 0.382$. ✓`,
      commonMistakes: [
        md`Using the small-height approximation $g(1 - 2h/R)$, which gives $1 - 2x = 1 - x$ and so only $x = 0$ (option D). The approximation fails because $h$ is not small.`,
        md`Choosing $\dfrac{(\sqrt5 + 1)R}{2}$: this is the magnitude of the negative root, and a depth greater than $R$ is impossible.`,
      ],
    },
    {
      key: "gravitation-g-p5",
      subtopic: "altitude",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 100,
      type: "integer",
      unit: "km",
      answer: 4800,
      stem: md`Treat the Earth as a uniform sphere of radius $6400\ \text{km}$. Find the depth below the surface, in kilometres, at which the acceleration due to gravity equals its value at a height of $6400\ \text{km}$ above the surface.`,
      hints: [
        md`At a height equal to $R$, the distance from the centre is $2R$. What fraction of $g$ is that?`,
        md`Set $g\left(1 - \dfrac{d}{R}\right) = \dfrac{g}{4}$.`,
      ],
      solution: md`At height $h = R$: $g_h = g\left(\dfrac{R}{2R}\right)^2 = \dfrac{g}{4}$.

At depth $d$: $g_d = g\left(1 - \dfrac{d}{R}\right)$. Setting $g_d = g/4$:

$$1 - \frac{d}{R} = \frac14 \;\Rightarrow\; d = \frac{3R}{4} = \frac34 \times 6400 = 4800\ \text{km}.$$`,
      commonMistakes: [
        md`Using $g_h = g/2$ (forgetting the square), which gives $3200\ \text{km}$.`,
        md`Using the approximate height formula $g(1 - 2h/R)$, which gives a negative $g$ at $h = R$.`,
      ],
    },
  ],
};
