import { md, type TopicContent } from "../../../types";

export const projectileMotion: TopicContent = {
  slug: "projectile-motion",
  name: "Projectile motion",
  difficulty: 3,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "projectile motion",
    jee_advanced: "projectiles",
  },
  prerequisites: ["position-velocity-acceleration-in-2d"],
  subtopics: [
    { slug: "independence-of-motions", name: "Horizontal and vertical motions" },
    { slug: "time-height-range", name: "Time of flight, maximum height and range" },
    { slug: "trajectory", name: "Equation of the trajectory" },
    { slug: "projection-from-height", name: "Projection from a height" },
  ],
  objectives: [
    "Derive the time of flight, maximum height, horizontal range and equation of the trajectory for a projectile launched from level ground.",
    "Calculate the velocity of a projectile, in magnitude and direction, at any instant or height.",
    "Solve problems on projectiles launched horizontally or at an angle from a height, using a single origin and sign convention.",
    "Explain why complementary angles of projection give equal ranges and why 45 degrees gives the greatest range on level ground.",
  ],
  misconceptions: [
    md`Thinking the velocity is zero at the highest point: only the vertical component is zero; the projectile is still moving horizontally at $u\cos\theta$.`,
    md`Thinking the acceleration changes along the path or vanishes at the top: without air resistance it is $g$, straight down, from launch to landing.`,
    "Believing the horizontal velocity slowly dies away during the flight: with no air resistance there is no horizontal force, so the horizontal velocity is constant.",
    md`Using the level-ground formulas $T = 2u\sin\theta/g$ and $R = u^2\sin 2\theta/g$ when the projectile lands at a different height from where it was launched.`,
  ],
  keyFormulas: [
    { latex: String.raw`T = \frac{2u\sin\theta}{g}`, description: "Time of flight on level ground" },
    { latex: String.raw`H = \frac{u^2\sin^2\theta}{2g}`, description: "Maximum height above the launch point" },
    { latex: String.raw`R = \frac{u^2\sin 2\theta}{g}`, description: "Horizontal range on level ground; largest, u²/g, at 45°" },
    { latex: String.raw`y = x\tan\theta - \frac{g x^2}{2u^2\cos^2\theta}`, description: "Equation of the trajectory (a parabola)" },
    { latex: String.raw`v_x = u\cos\theta, \quad v_y = u\sin\theta - gt`, description: "Velocity components at time t" },
    { latex: String.raw`t = \sqrt{\frac{2h}{g}}, \quad x = u\sqrt{\frac{2h}{g}}`, description: "Horizontal projection from height h: fall time and horizontal distance" },
  ],
  lesson: {
    title: "Projectile Motion",
    overview: md`A ball lofted over the boundary, water from a garden hose, a relief packet dropped from a helicopter: once released, each moves only under gravity. Such a body is a **projectile**. Its acceleration is constant, $g$ downward, so projectile motion is the most important case of constant acceleration in a plane. In this lesson you will split the motion into a uniform horizontal motion and a uniformly accelerated vertical motion, derive the time of flight, maximum height, range and path, and then handle launches from a height, where the level-ground formulas no longer apply.`,
    sections: [
      {
        kind: "concept",
        id: "two-independent-motions",
        title: "Two independent motions",
        markdown: md`**Assumptions.** Air resistance is neglected, $g$ is constant in magnitude and direction (the heights involved are small compared with the Earth's radius), and the ground is flat.

Put the origin at the launch point, $x$ horizontal in the direction of throw and $y$ vertically **up**. A projectile launched with speed $u$ at angle $\theta$ above the horizontal has

$$u_x = u\cos\theta, \qquad u_y = u\sin\theta, \qquad a_x = 0, \qquad a_y = -g.$$

Apply the constant-acceleration equations to each axis separately:

| Horizontal (uniform) | Vertical (uniformly accelerated) |
|---|---|
| $v_x = u\cos\theta$ | $v_y = u\sin\theta - gt$ |
| $x = (u\cos\theta)\,t$ | $y = (u\sin\theta)\,t - \tfrac12 gt^2$ |
| | $v_y^2 = u^2\sin^2\theta - 2gy$ |

The horizontal velocity never changes; the vertical motion is exactly that of a ball thrown straight up with speed $u\sin\theta$. A ball dropped from rest and a ball fired horizontally from the same height at the same instant hit level ground **together**, because their vertical motions are identical.

At any instant the speed and direction are

$$v = \sqrt{v_x^2 + v_y^2}, \qquad \tan\phi = \frac{v_y}{v_x},$$

where $\phi$ is the angle of the velocity above the horizontal (negative on the way down).

**Speed at a given height.** Since $v_x$ is fixed, $v^2 = v_x^2 + v_y^2 = u^2 - 2gy$. The speed at height $y$ depends only on $u$ and $y$, not on the angle of launch.`,
      },
      {
        kind: "concept",
        id: "time-height-range",
        title: "Time of flight, maximum height and range",
        markdown: md`For a projectile that lands back at the launch level:

**Time of flight.** Set $y = 0$: $\ t\left(u\sin\theta - \tfrac12 gt\right) = 0$. The non-zero root is

$$T = \frac{2u\sin\theta}{g}.$$

**Maximum height.** At the top $v_y = 0$, reached at $t = u\sin\theta/g = T/2$. From $v_y^2 = u^2\sin^2\theta - 2gy$ with $v_y = 0$:

$$H = \frac{u^2\sin^2\theta}{2g}.$$

At the top the velocity is horizontal, of magnitude $u\cos\theta$, and the acceleration is still $g$ downward.

**Horizontal range.** The horizontal distance covered in time $T$:

$$R = (u\cos\theta)\,T = \frac{2u^2\sin\theta\cos\theta}{g} = \frac{u^2\sin 2\theta}{g}.$$

Since $\sin 2\theta \le 1$, the range is greatest at $\theta = 45^\circ$: $R_{\max} = u^2/g$, with $H = R_{\max}/4$ at that angle.

The graph shows three launches at $20\ \text{m/s}$ with $g = 10\ \text{m/s}^2$. The $30^\circ$ and $60^\circ$ paths land at the same point, $34.6\ \text{m}$ away; the $45^\circ$ path goes farthest, $40\ \text{m}$. The heights are $5$, $10$ and $15\ \text{m}$.`,
        plot: {
          title: "Projectiles launched at 20 m/s (g = 10 m/s²)",
          xLabel: "x (m)",
          yLabel: "y (m)",
          xDomain: [0, 42],
          yDomain: [0, 16],
          series: [
            { label: "θ = 30°", expr: "x*sqrt(3)/3 - x^2/60", from: 0, to: 34.64 },
            { label: "θ = 45°", expr: "x - x^2/40", from: 0, to: 40 },
            { label: "θ = 60°", expr: "sqrt(3)*x - x^2/20", from: 0, to: 34.64 },
          ],
          annotations: [
            { x: 17.32, y: 15, text: "60°: H = 15 m" },
            { x: 20, y: 10, text: "45°: H = 10 m" },
            { x: 17.32, y: 5, text: "30°: H = 5 m" },
            { x: 34.64, y: 0, text: "same range" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-cricket-shot",
        title: "Worked example: a lofted cricket shot",
        problem: md`A batter lofts a cricket ball from (nearly) ground level with a speed of $20\ \text{m/s}$ at $30^\circ$ above the horizontal. Neglecting air resistance and taking $g = 10\ \text{m/s}^2$, find (a) the time of flight, (b) the maximum height, (c) the horizontal range, and (d) the speed and direction of the ball $1.5\ \text{s}$ after it is hit.`,
        solution: md`Components: $u_x = 20\cos 30^\circ = 10\sqrt{3} \approx 17.32\ \text{m/s}$ and $u_y = 20\sin 30^\circ = 10\ \text{m/s}$.

**(a)** $T = \dfrac{2u_y}{g} = \dfrac{2(10)}{10} = 2\ \text{s}$.

**(b)** $H = \dfrac{u_y^2}{2g} = \dfrac{100}{20} = 5\ \text{m}$.

**(c)** $R = u_x T = 10\sqrt{3} \times 2 = 20\sqrt{3} \approx 34.6\ \text{m}$. (Check: $u^2\sin 60^\circ/g = 400 \times 0.866/10 = 34.6\ \text{m}$.)

**(d)** At $t = 1.5\ \text{s}$:

$$v_x = 17.32\ \text{m/s}, \qquad v_y = 10 - 10(1.5) = -5\ \text{m/s}.$$

$$v = \sqrt{17.32^2 + 5^2} = \sqrt{325} \approx 18.0\ \text{m/s}, \qquad \tan\phi = \frac{-5}{17.32} \Rightarrow \phi \approx -16.1^\circ.$$

The ball is coming down, moving at about $18.0\ \text{m/s}$ at $16.1^\circ$ below the horizontal. Its height then is $10(1.5) - 5(1.5)^2 = 3.75\ \text{m}$, and indeed $v^2 = u^2 - 2gy = 400 - 75 = 325$.`,
      },
      {
        kind: "concept",
        id: "trajectory-and-complementary-angles",
        title: "The trajectory and complementary angles",
        markdown: md`**Equation of the path.** From $x = (u\cos\theta)t$, $t = x/(u\cos\theta)$. Substituting into $y(t)$:

$$y = x\tan\theta - \frac{g\,x^2}{2u^2\cos^2\theta}.$$

This is a parabola, $y = bx - cx^2$, opening downward. Factorising with the range $R$ gives a compact form:

$$y = x\tan\theta\left(1 - \frac{x}{R}\right).$$

If a path is given as $y = bx - cx^2$, then $\tan\theta = b$, the range is $b/c$, and $u$ follows from $c = g/(2u^2\cos^2\theta)$.

**Complementary angles.** Because $\sin 2\theta = \sin(180^\circ - 2\theta) = \sin 2(90^\circ - \theta)$, the angles $\theta$ and $90^\circ - \theta$ give the **same range** for the same speed. So any range less than $u^2/g$ can be reached at two angles, one flat and one steep. For such a pair:

- $T_1 T_2 = \dfrac{2u\sin\theta}{g}\cdot\dfrac{2u\cos\theta}{g} = \dfrac{2R}{g}$,
- $H_1 + H_2 = \dfrac{u^2(\sin^2\theta + \cos^2\theta)}{2g} = \dfrac{u^2}{2g}$,
- $H_1 H_2 = \dfrac{R^2}{16}$, i.e. $R = 4\sqrt{H_1 H_2}$.

**Range and height together.** Dividing, $\dfrac{H}{R} = \dfrac{\tan\theta}{4}$, i.e. $R = 4H\cot\theta$. When $R = 4H$, the launch angle is $45^\circ$.`,
      },
      {
        kind: "concept",
        id: "projection-from-a-height",
        title: "Projection from a height",
        markdown: md`When the launch and landing points are at different heights, $T = 2u\sin\theta/g$ and $R = u^2\sin 2\theta/g$ are **wrong**. Go back to the equations of motion.

**Horizontal projection** from height $h$ with speed $u$ (take the origin at the launch point, $y$ up, so the ground is at $y = -h$):

$$-h = -\tfrac12 gt^2 \quad\Rightarrow\quad t = \sqrt{\frac{2h}{g}}, \qquad x = ut = u\sqrt{\frac{2h}{g}}.$$

On landing, $v_x = u$ and $v_y = -gt = -\sqrt{2gh}$, so $v = \sqrt{u^2 + 2gh}$ at $\tan^{-1}\!\left(\sqrt{2gh}/u\right)$ below the horizontal. The path is $y = -\dfrac{g x^2}{2u^2}$.

**Angled projection** from height $h$: with the same origin,

$$-h = (u\sin\theta)\,t - \tfrac12 gt^2.$$

Solve this quadratic for $t$, take the **positive** root, then $x = (u\cos\theta)\,t$. Keep one origin and one sign convention for the whole flight; do not stitch together "up to the top" and "down from the top" unless you must.`,
      },
      {
        kind: "example",
        id: "example-horizontal-throw",
        title: "Worked example: a stone thrown off a cliff",
        problem: md`A stone is thrown horizontally at $15\ \text{m/s}$ from the top of a cliff $45\ \text{m}$ above a flat beach. Taking $g = 10\ \text{m/s}^2$, find (a) how long it takes to reach the beach, (b) how far from the foot of the cliff it lands, and (c) its velocity just before landing.`,
        solution: md`Origin at the launch point, $x$ in the direction of throw, $y$ up. Initially $u_x = 15\ \text{m/s}$, $u_y = 0$.

**(a)** Vertical motion: $-45 = -\tfrac12(10)t^2$, so $t^2 = 9$ and $t = 3\ \text{s}$. (A stone simply dropped from the cliff would take the same $3\ \text{s}$.)

**(b)** Horizontal motion: $x = 15 \times 3 = 45\ \text{m}$ from the foot of the cliff.

**(c)** $v_x = 15\ \text{m/s}$ and $v_y = -10 \times 3 = -30\ \text{m/s}$:

$$v = \sqrt{15^2 + 30^2} = \sqrt{1125} = 15\sqrt{5} \approx 33.5\ \text{m/s},$$

at $\tan^{-1}(30/15) = \tan^{-1} 2 \approx 63.4^\circ$ below the horizontal. Check with the speed–height relation: $v^2 = u^2 + 2gh = 225 + 900 = 1125$. ✓`,
      },
      {
        kind: "check",
        id: "check-top-of-flight",
        title: "Quick check",
        prompt: md`A projectile is launched from level ground with speed $u$ at angle $\theta$ above the horizontal (no air resistance). At the highest point of its path:`,
        options: [
          { id: "A", text: "its velocity and its acceleration are both zero" },
          { id: "B", text: md`its velocity is zero and its acceleration is $g$ downward` },
          { id: "C", text: md`its velocity is $u\cos\theta$, horizontal, and its acceleration is $g$ downward` },
          { id: "D", text: md`its velocity is $u\cos\theta$, horizontal, and its acceleration is zero` },
        ],
        correctOptionId: "C",
        explanation: md`At the top only the vertical component of velocity is zero; the horizontal component $u\cos\theta$ is unchanged throughout. The acceleration is $g$ downward at every point, including the top. Here the velocity and acceleration are perpendicular, so the speed is at its minimum, $u\cos\theta$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A projectile has $a_x = 0$ and $a_y = -g$: uniform horizontal motion plus uniformly accelerated vertical motion, linked only by time.
- $v_x = u\cos\theta$ always; $v_y = u\sin\theta - gt$; speed at height $y$: $v^2 = u^2 - 2gy$.
- Level ground: $T = \dfrac{2u\sin\theta}{g}$, $\ H = \dfrac{u^2\sin^2\theta}{2g}$, $\ R = \dfrac{u^2\sin 2\theta}{g}$; $R_{\max} = u^2/g$ at $45^\circ$.
- Path: $y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta} = x\tan\theta\,(1 - x/R)$, a parabola.
- $\theta$ and $90^\circ - \theta$ give equal ranges; $R = 4H\cot\theta$; $R = 4\sqrt{H_1H_2}$.
- Launched from a height: solve $y(t)$ with one origin, take the positive root; the level-ground formulas do not apply.`,
      },
    ],
  },
  notes: md`## Projectile motion

### Set-up
Origin at launch, $x$ horizontal, $y$ up; neglect air resistance.
$$u_x = u\cos\theta, \quad u_y = u\sin\theta, \quad a_x = 0, \quad a_y = -g$$
$$x = (u\cos\theta)\,t, \qquad y = (u\sin\theta)\,t - \tfrac12 gt^2$$
$$v_x = u\cos\theta, \qquad v_y = u\sin\theta - gt, \qquad v^2 = u^2 - 2gy$$

### Level ground (lands at launch height)
| Quantity | Formula |
|---|---|
| Time of flight | $T = \dfrac{2u\sin\theta}{g}$ |
| Time to the top | $\dfrac{u\sin\theta}{g} = \dfrac{T}{2}$ |
| Maximum height | $H = \dfrac{u^2\sin^2\theta}{2g}$ |
| Range | $R = \dfrac{u^2\sin 2\theta}{g}$ |
| Greatest range | $R_{\max} = \dfrac{u^2}{g}$ at $45^\circ$ |

- At the top: speed $u\cos\theta$ (horizontal), acceleration still $g$ downward.
- Landing velocity: same speed $u$, at $\theta$ below the horizontal.

### Trajectory
$$y = x\tan\theta - \frac{g x^2}{2u^2\cos^2\theta} = x\tan\theta\left(1 - \frac{x}{R}\right)$$
From $y = bx - cx^2$: $\tan\theta = b$, $R = b/c$, $c = g/(2u^2\cos^2\theta)$.

### Useful relations
- $\theta$ and $90^\circ - \theta$: equal ranges; $T_1T_2 = 2R/g$; $H_1 + H_2 = u^2/(2g)$; $R = 4\sqrt{H_1H_2}$.
- $R = 4H\cot\theta$; $R = 4H$ at $45^\circ$.

### Launched from a height h
- Horizontal throw: $t = \sqrt{2h/g}$, $x = u\sqrt{2h/g}$, landing speed $\sqrt{u^2 + 2gh}$.
- Angled throw: solve $-h = (u\sin\theta)t - \tfrac12 gt^2$; take the positive root.

### Common mistakes
- Saying the velocity is zero at the top.
- Using level-ground $T$ and $R$ for a launch from a height.
- Using $\sin\theta$ instead of $\sin^2\theta$ in $H$, or $\sin\theta$ instead of $\sin 2\theta$ in $R$.
- Mixing $g = 9.8$ and $g = 10\ \text{m/s}^2$; use the value the problem states.`,
  practice: [
    {
      key: "motion-in-a-plane-projectile-p1",
      subtopic: "time-height-range",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two balls are thrown from level ground with the same speed, one at $30^\circ$ and the other at $60^\circ$ above the horizontal. Neglecting air resistance, the ratio of their maximum heights, $H_{30} : H_{60}$, is:`,
      options: [
        { id: "A", text: md`$1 : 1$` },
        { id: "B", text: md`$1 : \sqrt{3}$` },
        { id: "C", text: md`$1 : 3$` },
        { id: "D", text: md`$3 : 1$` },
      ],
      correct: "C",
      hints: [
        md`$H = \dfrac{u^2\sin^2\theta}{2g}$, so with the same $u$, $H \propto \sin^2\theta$.`,
        md`$\sin^2 30^\circ = \tfrac14$ and $\sin^2 60^\circ = \tfrac34$.`,
      ],
      solution: md`$$\frac{H_{30}}{H_{60}} = \frac{\sin^2 30^\circ}{\sin^2 60^\circ} = \frac{1/4}{3/4} = \frac13.$$

So $H_{30} : H_{60} = 1 : 3$. Their **ranges** are equal, because $30^\circ$ and $60^\circ$ are complementary.`,
      commonMistakes: [
        md`Choosing $1 : 1$: that is the ratio of the ranges, not the heights.`,
        md`Choosing $1 : \sqrt{3}$: using $\sin\theta$ instead of $\sin^2\theta$ (that is the ratio of the times of flight).`,
      ],
    },
    {
      key: "motion-in-a-plane-projectile-p2",
      subtopic: "projection-from-height",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A marble rolls off the edge of a horizontal table $1.25\ \text{m}$ high with a speed of $3\ \text{m/s}$. How far from the foot of the table does it land on the floor? (Take $g = 10\ \text{m/s}^2$ and neglect air resistance.)`,
      options: [
        { id: "A", text: md`$0.75\ \text{m}$` },
        { id: "B", text: md`$1.06\ \text{m}$` },
        { id: "C", text: md`$3.0\ \text{m}$` },
        { id: "D", text: md`$1.5\ \text{m}$` },
      ],
      correct: "D",
      hints: [
        "The marble leaves horizontally, so its vertical motion is that of a body dropped from rest.",
        md`Fall time $t = \sqrt{2h/g}$; horizontal distance $= ut$.`,
      ],
      solution: md`Vertical motion from rest: $1.25 = \tfrac12(10)t^2$, so $t^2 = 0.25$ and $t = 0.5\ \text{s}$.

Horizontal motion at constant speed: $x = 3 \times 0.5 = 1.5\ \text{m}$.`,
      commonMistakes: [
        md`Choosing $0.75\ \text{m}$: using $t = 2h/g$ without the square root.`,
        md`Choosing $1.06\ \text{m}$: dropping the factor 2, $t = \sqrt{h/g}$.`,
        md`Choosing $3.0\ \text{m}$: doubling the fall time as if the marble went up and came down.`,
      ],
    },
    {
      key: "motion-in-a-plane-projectile-p3",
      subtopic: "independence-of-motions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 14.14,
      tolerance: 0.07,
      unit: "m/s",
      stem: md`A football is kicked from the ground with a speed of $20\ \text{m/s}$ at $60^\circ$ above the horizontal. Find its speed, in m/s, when it is $10\ \text{m}$ above the ground. Take $g = 10\ \text{m/s}^2$, neglect air resistance, and give your answer correct to two decimal places.`,
      hints: [
        md`The horizontal component stays $u\cos 60^\circ$. Find the vertical component at $y = 10\ \text{m}$ from $v_y^2 = u_y^2 - 2gy$.`,
        md`Or use $v^2 = u^2 - 2gy$ directly.`,
      ],
      solution: md`$u_x = 20\cos 60^\circ = 10\ \text{m/s}$ (constant) and $u_y = 20\sin 60^\circ = 10\sqrt{3}\ \text{m/s}$.

At $y = 10\ \text{m}$:

$$v_y^2 = u_y^2 - 2gy = 300 - 200 = 100 \quad\Rightarrow\quad v_y = \pm 10\ \text{m/s}.$$

(The ball is at this height twice, once going up and once coming down, with the same speed.)

$$v = \sqrt{v_x^2 + v_y^2} = \sqrt{100 + 100} = 10\sqrt{2} \approx 14.14\ \text{m/s}.$$

Shortcut: $v^2 = u^2 - 2gy = 400 - 200 = 200$. The angle of launch does not matter.`,
      commonMistakes: [
        md`Reporting only the vertical component, $10\ \text{m/s}$.`,
        md`Treating the horizontal component as changing, or using $u\sin 60^\circ$ for it.`,
      ],
    },
    {
      key: "motion-in-a-plane-projectile-p4",
      subtopic: "trajectory",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The path of a projectile launched from the origin is $y = \sqrt{3}\,x - \dfrac{x^2}{20}$, with $x$ and $y$ in metres, $y$ vertically up. Taking $g = 10\ \text{m/s}^2$, the speed and angle of projection are:`,
      options: [
        { id: "A", text: md`$20\ \text{m/s}$ at $60^\circ$ above the horizontal` },
        { id: "B", text: md`$10\ \text{m/s}$ at $60^\circ$ above the horizontal` },
        { id: "C", text: md`$20\ \text{m/s}$ at $30^\circ$ above the horizontal` },
        { id: "D", text: md`$20\sqrt{2}\ \text{m/s}$ at $60^\circ$ above the horizontal` },
      ],
      correct: "A",
      hints: [
        md`Compare with $y = x\tan\theta - \dfrac{g x^2}{2u^2\cos^2\theta}$.`,
        md`$\tan\theta = \sqrt{3}$ gives $\theta$; then solve $\dfrac{g}{2u^2\cos^2\theta} = \dfrac{1}{20}$ for $u$.`,
      ],
      solution: md`Matching the linear term: $\tan\theta = \sqrt{3}$, so $\theta = 60^\circ$ and $\cos^2\theta = \tfrac14$.

Matching the quadratic term:

$$\frac{g}{2u^2\cos^2\theta} = \frac{10}{2u^2 \times \tfrac14} = \frac{20}{u^2} = \frac{1}{20} \quad\Rightarrow\quad u^2 = 400, \quad u = 20\ \text{m/s}.$$

Check: the range is $b/c = \sqrt{3} \times 20 \approx 34.6\ \text{m}$, and $u^2\sin 120^\circ/g = 400 \times 0.866/10 = 34.6\ \text{m}$. ✓`,
      commonMistakes: [
        md`Choosing $10\ \text{m/s}$: leaving out $\cos^2\theta$, i.e. solving $g/(2u^2) = 1/20$.`,
        md`Choosing $20\sqrt{2}\ \text{m/s}$: leaving out the factor 2 in the denominator.`,
        md`Choosing $30^\circ$: $\tan\theta$ equals the coefficient of $x$, which is $\sqrt{3}$, not $1/\sqrt{3}$.`,
      ],
    },
    {
      key: "motion-in-a-plane-projectile-p5",
      subtopic: "projection-from-height",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 30,
      unit: "m",
      stem: md`A ball is thrown from the edge of the flat roof of a building $15\ \text{m}$ high with a speed of $10\sqrt{2}\ \text{m/s}$ at $45^\circ$ above the horizontal. It lands on the level ground below. How far from the foot of the building does it land, in metres? (Take $g = 10\ \text{m/s}^2$ and neglect air resistance.)`,
      hints: [
        md`The ball lands $15\ \text{m}$ below the launch point, so $R = u^2\sin 2\theta/g$ does not apply. Write $y(t)$ with the origin at the launch point.`,
        md`$u_x = u_y = 10\ \text{m/s}$. Solve $-15 = 10t - 5t^2$ and keep the positive root.`,
      ],
      solution: md`Origin at the launch point, $y$ up. $u_x = 10\sqrt{2}\cos 45^\circ = 10\ \text{m/s}$, $u_y = 10\ \text{m/s}$.

The ground is at $y = -15\ \text{m}$:

$$-15 = 10t - 5t^2 \quad\Rightarrow\quad t^2 - 2t - 3 = 0 \quad\Rightarrow\quad (t - 3)(t + 1) = 0.$$

The physical root is $t = 3\ \text{s}$ ($t = -1\ \text{s}$ is before the throw).

$$x = u_x t = 10 \times 3 = 30\ \text{m}.$$`,
      commonMistakes: [
        md`Using the level-ground range $u^2\sin 2\theta/g = 200/10 = 20\ \text{m}$; that is only where the ball passes back through roof level.`,
        md`Taking $y = +15\ \text{m}$ for the ground, which gives $t^2 - 2t + 3 = 0$ with no real roots.`,
      ],
    },
  ],
};
