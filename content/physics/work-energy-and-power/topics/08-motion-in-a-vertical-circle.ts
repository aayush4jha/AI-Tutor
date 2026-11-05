import { md, type TopicContent } from "../../../types";

export const motionInAVerticalCircle: TopicContent = {
  slug: "motion-in-a-vertical-circle",
  name: "Motion in a vertical circle",
  difficulty: 4,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "motion in a vertical circle",
    jee_advanced: "(implied by) Uniform circular motion; Conservation of ... mechanical energy",
  },
  prerequisites: ["conservation-of-mechanical-energy"],
  subtopics: [
    { slug: "speed-and-tension", name: "Speed and tension at any point" },
    { slug: "critical-speeds", name: "Critical speeds for completing the circle" },
    { slug: "string-rod-track", name: "String, rod, tube and track" },
    { slug: "leaving-the-circle", name: "Where the string goes slack" },
  ],
  objectives: [
    "Apply energy conservation together with the radial equation T − mg cos θ = mv²/r to find the speed and tension at any point of a vertical circle.",
    "Derive the minimum speed at the lowest point needed to complete the circle: √(5gr) on a string and √(4gr) on a rigid rod.",
    "Show that the tension at the lowest point exceeds that at the highest point by 6mg.",
    "Find where a string goes slack, and predict whether the body completes the circle, oscillates or leaves the circle.",
  ],
  misconceptions: [
    "Assuming the speed is constant in a vertical circle: gravity has a component along the path, so the speed is greatest at the bottom and least at the top.",
    "Taking the minimum speed at the top as zero for a string: the string can only pull, so at the top the speed must be at least √(gr); zero is possible only for a rod or a tube.",
    "Adding a 'centrifugal force' in the ground frame: mv²/r is the net inward force required, not an extra force acting on the body.",
    "Thinking that a stone that fails to complete the circle slackens at the very top: it slackens earlier, somewhere in the upper half, and then follows a parabola.",
  ],
  keyFormulas: [
    { latex: String.raw`v^2 = u^2 - 2gr(1 - \cos\theta)`, description: "Speed at angle θ from the lowest point (u = speed at the bottom)" },
    { latex: String.raw`T = \frac{mv^2}{r} + mg\cos\theta`, description: "Tension at angle θ measured from the lowest point" },
    { latex: String.raw`T_{\text{bottom}} - T_{\text{top}} = 6mg`, description: "Tension difference between the lowest and highest points (string)" },
    { latex: String.raw`u_{\min} = \sqrt{5gr},\quad v_{\text{top,min}} = \sqrt{gr}`, description: "Completing the circle on a string" },
    { latex: String.raw`u_{\min} = \sqrt{4gr}`, description: "Completing the circle on a rigid rod or inside a tube" },
    { latex: String.raw`h_{\text{slack}} = \frac{u^2 + gr}{3g}`, description: "Height above the lowest point where the string slackens, for 2gr < u² < 5gr" },
  ],
  lesson: {
    title: "Motion in a Vertical Circle",
    overview: md`A stone whirled on a string in a vertical plane, a bucket of water swung over your head, a roller-coaster loop: in all of these, gravity speeds the body up on the way down and slows it on the way up, so the circular motion is not uniform. Two tools solve every such problem: conservation of energy gives the speed at any point, and Newton's second law along the radius gives the tension or normal force. In this lesson you will combine them to find the critical speeds, the tensions, and the point where a string goes slack.`,
    sections: [
      {
        kind: "concept",
        id: "two-equations",
        title: "Two equations for every point",
        markdown: md`Consider a small body of mass $m$ on a light string of length $r$, moving in a vertical circle. Measure the angle $\theta$ from the **lowest point**, and let $u$ be the speed at the bottom.

**1. Energy.** Tension is perpendicular to the velocity, so it does no work; only gravity does. At angle $\theta$ the body is $r(1 - \cos\theta)$ above the bottom, so

$$v^2 = u^2 - 2gr(1 - \cos\theta).$$

**2. Radial equation.** Toward the centre act the tension $T$ and the radial component of gravity. At angle $\theta$ the weight has a component $mg\cos\theta$ directed **away** from the centre (in the lower half; in the upper half $\cos\theta < 0$ and it points inward). The net inward force must equal $mv^2/r$:

$$T - mg\cos\theta = \frac{mv^2}{r}, \qquad T = \frac{mv^2}{r} + mg\cos\theta.$$

The tangential component $mg\sin\theta$ changes the speed; this is why the motion is not uniform.

Substituting the energy result,

$$T = \frac{mu^2}{r} - mg(2 - 3\cos\theta).$$

At the bottom ($\theta = 0$): $T_{\text{bottom}} = \dfrac{mu^2}{r} + mg$. At the top ($\theta = 180^\circ$): $T_{\text{top}} = \dfrac{mu^2}{r} - 5mg$. Their difference,

$$T_{\text{bottom}} - T_{\text{top}} = 6mg,$$

does not depend on the speed at all.`,
      },
      {
        kind: "example",
        id: "example-stone",
        title: "Worked example: tensions at the top and bottom",
        problem: md`A $0.2\ \text{kg}$ stone tied to a $0.9\ \text{m}$ string is whirled in a vertical circle. Its speed at the lowest point is $7\ \text{m/s}$. Find (a) its speed at the highest point, and the tension in the string (b) at the highest point and (c) at the lowest point. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** Between bottom and top the stone rises $2r = 1.8\ \text{m}$:

$$v_{\text{top}}^2 = u^2 - 4gr = 49 - 36 = 13 \quad\Rightarrow\quad v_{\text{top}} \approx 3.6\ \text{m/s}.$$

**(b)** At the top both tension and weight point down, toward the centre:

$$T_{\text{top}} + mg = \frac{mv_{\text{top}}^2}{r} \quad\Rightarrow\quad T_{\text{top}} = \frac{0.2 \times 13}{0.9} - 2 \approx 2.89 - 2 = 0.89\ \text{N}.$$

**(c)** At the bottom the tension points up (toward the centre) and the weight down:

$$T_{\text{bottom}} = \frac{mu^2}{r} + mg = \frac{0.2 \times 49}{0.9} + 2 \approx 10.89 + 2 = 12.89\ \text{N}.$$

**Check:** $T_{\text{bottom}} - T_{\text{top}} = 12.89 - 0.89 = 12\ \text{N} = 6mg$. ✓ The tension at the top is positive, so the string stays taut and the stone completes the circle (indeed $7\ \text{m/s}$ exceeds $\sqrt{5gr} = \sqrt{45} \approx 6.7\ \text{m/s}$).`,
      },
      {
        kind: "concept",
        id: "critical-speeds",
        title: "Critical speeds: string versus rod",
        markdown: md`**On a string.** A string can only pull, so $T \ge 0$ everywhere. The tension is smallest at the top, so the circle is completed if $T_{\text{top}} \ge 0$:

$$\frac{mv_{\text{top}}^2}{r} \ge mg \quad\Rightarrow\quad v_{\text{top}} \ge \sqrt{gr}.$$

At the critical speed gravity alone supplies the centripetal force at the top. The corresponding speed at the bottom is $u^2 = gr + 4gr$, so

$$u_{\min} = \sqrt{5gr}.$$

At that critical speed the tension at the bottom is $\dfrac{m(5gr)}{r} + mg = 6mg$.

**On a rigid rod, or a bead on a ring, or a ball inside a smooth tube.** These can push as well as pull, so the only requirement is that the body actually reaches the top, i.e. $v_{\text{top}} \ge 0$:

$$u_{\min} = \sqrt{4gr} = 2\sqrt{gr}.$$

**On the outside of a smooth track** (a car going over a hump), the surface can only push outward. The body loses contact at the top if $v^2/r > g$.

**Inside a loop-the-loop track** the normal force plays the role of tension: the same $\sqrt{5gR}$ condition applies at the bottom. A block released from rest on a smooth track needs a starting height of at least $2.5R$ above the bottom of the loop, since $2gh = 5gR$.`,
      },
      {
        kind: "check",
        id: "check-rod",
        title: "Quick check",
        prompt: md`A small ball is fixed to one end of a light rigid rod of length $L$, which can turn freely in a vertical plane about a horizontal axle at its other end. What is the minimum speed at the lowest point for the ball to complete the circle?`,
        options: [
          { id: "A", text: md`$\sqrt{5gL}$` },
          { id: "B", text: md`$2\sqrt{gL}$` },
          { id: "C", text: md`$\sqrt{2gL}$` },
          { id: "D", text: md`$\sqrt{gL}$` },
        ],
        correctOptionId: "B",
        explanation: md`A rod can push as well as pull, so the ball only has to reach the top with $v_{\text{top}} \ge 0$. Energy: $u^2 = v_{\text{top}}^2 + 4gL \ge 4gL$, so $u_{\min} = 2\sqrt{gL}$. The value $\sqrt{5gL}$ is for a string, which cannot push.`,
      },
      {
        kind: "concept",
        id: "leaving-the-circle",
        title: "Three outcomes on a string",
        markdown: md`Compare the speed $u$ at the bottom with two critical values:

| Speed at the bottom | What happens |
|---|---|
| $u^2 \ge 5gr$ | completes the circle; the string stays taut |
| $2gr < u^2 < 5gr$ | rises above the horizontal diameter, the string goes slack somewhere in the upper half, and the body then moves on a parabola |
| $u^2 \le 2gr$ | never rises above the level of the centre; it swings back and forth like a pendulum, string always taut |

**Where does the string slacken?** Set $T = 0$ in $T = \dfrac{mv^2}{r} + mg\cos\theta$: $v^2 = -gr\cos\theta$, which needs $\cos\theta < 0$ (upper half). Combining with the energy equation,

$$u^2 - 2gr + 2gr\cos\theta = -gr\cos\theta \quad\Rightarrow\quad \cos\theta = \frac{2gr - u^2}{3gr}.$$

The height above the lowest point is $h = r(1 - \cos\theta)$, which simplifies neatly to

$$h = \frac{u^2 + gr}{3g}.$$

At that point the speed is $v = \sqrt{-gr\cos\theta}$, not zero: the body flies off along a parabola, still moving.`,
      },
      {
        kind: "example",
        id: "example-slack",
        title: "Worked example: when the string goes slack",
        problem: md`A small bob on a $1\ \text{m}$ string, hanging at rest, is given a horizontal speed of $\sqrt{40}\ \text{m/s}$ ($\approx 6.32\ \text{m/s}$). Show that it does not complete the circle, and find the height above the lowest point at which the string becomes slack, and the bob's speed there. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Here $u^2 = 40$, $2gr = 20$ and $5gr = 50$. Since $20 < 40 < 50$, the bob rises above the centre but cannot complete the circle.

Setting $T = 0$:

$$\cos\theta = \frac{2gr - u^2}{3gr} = \frac{20 - 40}{30} = -\frac{2}{3}.$$

The height above the lowest point is

$$h = r(1 - \cos\theta) = 1 \times \left(1 + \tfrac23\right) = \tfrac53\ \text{m} \approx 1.67\ \text{m},$$

which agrees with $h = \dfrac{u^2 + gr}{3g} = \dfrac{40 + 10}{30} = \dfrac53\ \text{m}$.

The speed there is

$$v = \sqrt{-gr\cos\theta} = \sqrt{10 \times \tfrac23} \approx 2.58\ \text{m/s}.$$

Energy check: $v^2 = u^2 - 2gh = 40 - 2 \times 10 \times \tfrac53 = \tfrac{20}{3}$. ✓ After this point the bob moves as a projectile.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Energy: $v^2 = u^2 - 2gr(1 - \cos\theta)$, with $\theta$ from the lowest point.
- Radial: $T = \dfrac{mv^2}{r} + mg\cos\theta$; at the top $T + mg = mv^2/r$, at the bottom $T - mg = mv^2/r$.
- $T_{\text{bottom}} - T_{\text{top}} = 6mg$ for any speed.
- String: $u \ge \sqrt{5gr}$, $v_{\text{top}} \ge \sqrt{gr}$; at the critical speed $T_{\text{bottom}} = 6mg$.
- Rod or tube: $u \ge \sqrt{4gr}$.
- $2gr < u^2 < 5gr$: string slackens at $h = (u^2 + gr)/(3g)$ and the body leaves on a parabola; $u^2 \le 2gr$: oscillation.
- Loop-the-loop from rest on a smooth track: start at least $2.5R$ high.`,
      },
    ],
  },
  notes: md`## Motion in a vertical circle

### Setting up
Angle $\theta$ measured from the lowest point; $u$ = speed at the bottom; $r$ = radius.

**Energy** (tension does no work):
$$v^2 = u^2 - 2gr(1 - \cos\theta)$$
**Radial equation:**
$$T - mg\cos\theta = \frac{mv^2}{r}$$
Combined:
$$T = \frac{mu^2}{r} - mg(2 - 3\cos\theta)$$

### Special points
| Point | Tension |
|---|---|
| Bottom | $\dfrac{mu^2}{r} + mg$ |
| Horizontal ($\theta = 90^\circ$) | $\dfrac{mv^2}{r}$ |
| Top | $\dfrac{mv_{\text{top}}^2}{r} - mg$ |

$T_{\text{bottom}} - T_{\text{top}} = 6mg$; $T_{\text{bottom}} - T_{\text{horizontal}} = 3mg$.

### Critical conditions
| System | Condition at top | $u_{\min}$ at bottom |
|---|---|---|
| String, inside of a track | $v_{\text{top}} \ge \sqrt{gr}$ | $\sqrt{5gr}$ |
| Rod, tube, bead on a ring | $v_{\text{top}} \ge 0$ | $\sqrt{4gr}$ |

At $u = \sqrt{5gr}$: $T_{\text{bottom}} = 6mg$, $T_{\text{top}} = 0$.
Loop-the-loop from rest: minimum release height $2.5R$.

### Outcomes on a string
- $u^2 \ge 5gr$: complete circle.
- $2gr < u^2 < 5gr$: string slackens at $\cos\theta = \dfrac{2gr - u^2}{3gr}$, height $h = \dfrac{u^2 + gr}{3g}$, speed $\sqrt{-gr\cos\theta}$; then projectile motion.
- $u^2 \le 2gr$: oscillates below the horizontal diameter.

### Smooth sphere or hemisphere (outside)
A particle sliding from rest at the top leaves the surface where $\cos\theta = 2/3$ ($\theta$ from the vertical), i.e. at height $2R/3$ above the centre.

### Common mistakes
- Assuming uniform speed.
- Using $v_{\text{top}} = 0$ for a string.
- Sign of $mg\cos\theta$ in the upper half.
- Mixing up the angle measured from the top with the angle from the bottom.`,
  practice: [
    {
      key: "work-energy-and-power-vcircle-p1",
      subtopic: "critical-speeds",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A small stone tied to a light string of length $1.6\ \text{m}$ is whirled in a vertical circle. What is the minimum speed it must have at the lowest point to complete the circle? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$4.0\ \text{m/s}$` },
        { id: "B", text: md`$5.7\ \text{m/s}$` },
        { id: "C", text: md`$8.0\ \text{m/s}$` },
        { id: "D", text: md`$8.9\ \text{m/s}$` },
      ],
      correct: "D",
      hints: [
        md`At the top the string must still be taut, so $v_{\text{top}} \ge \sqrt{gr}$.`,
        md`By energy, $u^2 = v_{\text{top}}^2 + 4gr$, so $u_{\min} = \sqrt{5gr}$.`,
      ],
      solution: md`$$u_{\min} = \sqrt{5gr} = \sqrt{5 \times 10 \times 1.6} = \sqrt{80} \approx 8.9\ \text{m/s}.$$`,
      commonMistakes: [
        md`Choosing 8.0 m/s: that is $\sqrt{4gr}$, the condition for a rigid rod.`,
        md`Choosing 4.0 m/s: that is $\sqrt{gr}$, the minimum speed at the top.`,
        md`Choosing 5.7 m/s: that is $\sqrt{2gr}$, enough only to reach the level of the centre.`,
      ],
    },
    {
      key: "work-energy-and-power-vcircle-p2",
      subtopic: "speed-and-tension",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A ball of mass $0.5\ \text{kg}$ tied to a string moves in a complete vertical circle. By how much does the tension at the lowest point exceed the tension at the highest point? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$10\ \text{N}$` },
        { id: "B", text: md`$20\ \text{N}$` },
        { id: "C", text: md`$25\ \text{N}$` },
        { id: "D", text: md`$30\ \text{N}$` },
      ],
      correct: "D",
      hints: [
        md`Write the radial equation at the top and at the bottom and subtract.`,
        md`Use $v_{\text{bottom}}^2 - v_{\text{top}}^2 = 4gr$.`,
      ],
      solution: md`$$T_{\text{bottom}} = \frac{mv_b^2}{r} + mg, \qquad T_{\text{top}} = \frac{mv_t^2}{r} - mg.$$

$$T_{\text{bottom}} - T_{\text{top}} = \frac{m(v_b^2 - v_t^2)}{r} + 2mg = \frac{m(4gr)}{r} + 2mg = 6mg = 6 \times 0.5 \times 10 = 30\ \text{N}.$$

The result does not depend on the speed or the radius.`,
      commonMistakes: [
        md`Choosing 10 N: only the $2mg$ from the weight terms was kept, forgetting that the speed is different at the two points.`,
        md`Choosing 20 N: only the $4mg$ from the speed difference was kept.`,
        md`Choosing 25 N: confusing the result with the $\sqrt{5gr}$ condition ($5mg$).`,
      ],
    },
    {
      key: "work-energy-and-power-vcircle-p3",
      subtopic: "string-rod-track",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 5,
      unit: "N",
      stem: md`A small block of mass $0.5\ \text{kg}$ is released from rest at a height of $12\ \text{m}$ above the lowest point of a smooth vertical loop-the-loop track of radius $4\ \text{m}$, and slides down into the loop. Find the normal force, in newtons, exerted by the track on the block at the top of the loop. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        md`The top of the loop is $2R = 8\ \text{m}$ above the bottom. Use energy conservation to get $v_{\text{top}}^2$.`,
        md`At the top, both the normal force and the weight point down, toward the centre: $N + mg = mv^2/R$.`,
      ],
      solution: md`The block drops $12 - 8 = 4\ \text{m}$ from release to the top of the loop:

$$v_{\text{top}}^2 = 2g(4) = 80\ \text{m}^2/\text{s}^2.$$

At the top the track is above the block, so the normal force points down, like the weight:

$$N + mg = \frac{mv_{\text{top}}^2}{R} \quad\Rightarrow\quad N = \frac{0.5 \times 80}{4} - 0.5 \times 10 = 10 - 5 = 5\ \text{N}.$$

Since $N > 0$, the block stays on the track. (The release height $12\ \text{m}$ exceeds the minimum $2.5R = 10\ \text{m}$.)`,
      commonMistakes: [
        md`Using the full $12\ \text{m}$ drop for the top of the loop instead of $12 - 2R$.`,
        md`Writing $N - mg = mv^2/R$ at the top, which gives 15 N.`,
      ],
    },
    {
      key: "work-energy-and-power-vcircle-p4",
      subtopic: "string-rod-track",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A $0.4\ \text{kg}$ bob is fixed to one end of a light rigid rod of length $0.5\ \text{m}$ that can rotate freely in a vertical plane about its other end. At the lowest point the bob is moving at $5\ \text{m/s}$. At the highest point, the force exerted by the rod on the bob is: (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: "zero" },
        { id: "B", text: md`$4\ \text{N}$, pushing the bob upward` },
        { id: "C", text: md`$4\ \text{N}$, pulling the bob toward the centre` },
        { id: "D", text: md`$8\ \text{N}$, pulling the bob toward the centre` },
      ],
      correct: "A",
      hints: [
        md`Find $v_{\text{top}}^2$ from energy: $v_{\text{top}}^2 = u^2 - 4gL$.`,
        md`Compare the required centripetal force $mv_{\text{top}}^2/L$ with the weight $mg$.`,
      ],
      solution: md`$$v_{\text{top}}^2 = u^2 - 4gL = 25 - 20 = 5\ \text{m}^2/\text{s}^2.$$

Required inward (downward) force at the top:

$$\frac{mv_{\text{top}}^2}{L} = \frac{0.4 \times 5}{0.5} = 4\ \text{N}.$$

The weight $mg = 4\ \text{N}$ points down, toward the centre, and supplies exactly this. So the rod exerts **no force**. (Here $u = 5\ \text{m/s} = \sqrt{5gL}$, the critical speed for a string.)

If the bob were slower at the top, the rod would push it outward (upward); if faster, the rod would pull it inward.`,
      commonMistakes: [
        "Choosing C: taking the required centripetal force as the rod's force, forgetting that the weight also points toward the centre at the top.",
        md`Choosing D: adding the weight to $mv^2/L$ instead of subtracting it.`,
      ],
    },
    {
      key: "work-energy-and-power-vcircle-p5",
      subtopic: "leaving-the-circle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1.53,
      tolerance: 0.01,
      unit: "m",
      stem: md`A small bob hangs at rest from a light inextensible string of length $1\ \text{m}$. It is given a horizontal speed of $6\ \text{m/s}$. Find the height above its initial (lowest) position at which the string becomes slack, in metres, correct to two decimal places. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        md`Check first: $u^2 = 36$ lies between $2gr = 20$ and $5gr = 50$, so the string does slacken in the upper half.`,
        md`Set $T = 0$: $v^2 = -gr\cos\theta$, and combine with $v^2 = u^2 - 2gr(1 - \cos\theta)$.`,
      ],
      solution: md`With $\theta$ measured from the lowest point, the string slackens when $T = \dfrac{mv^2}{r} + mg\cos\theta = 0$, i.e. $v^2 = -gr\cos\theta$. Energy gives $v^2 = u^2 - 2gr(1 - \cos\theta)$. Equating:

$$36 - 20 + 20\cos\theta = -10\cos\theta \quad\Rightarrow\quad \cos\theta = -\frac{16}{30} = -\frac{8}{15}.$$

Height above the lowest point:

$$h = r(1 - \cos\theta) = 1 \times \left(1 + \frac{8}{15}\right) = \frac{23}{15} \approx 1.53\ \text{m}.$$

Check with $h = \dfrac{u^2 + gr}{3g} = \dfrac{36 + 10}{30} = \dfrac{23}{15}\ \text{m}$. ✓ The speed there is $\sqrt{10 \times 8/15} \approx 2.31\ \text{m/s}$, so the bob leaves the circle still moving.`,
      commonMistakes: [
        md`Setting $v = 0$ at the slack point, which gives $h = u^2/(2g) = 1.8\ \text{m}$; the string slackens while the bob is still moving.`,
        md`Using $h = r(1 + \cos\theta)$ by measuring the angle from the wrong end.`,
      ],
    },
  ],
};
