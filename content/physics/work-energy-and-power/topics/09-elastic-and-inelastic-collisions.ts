import { md, type TopicContent } from "../../../types";

export const elasticAndInelasticCollisions: TopicContent = {
  slug: "elastic-and-inelastic-collisions",
  name: "Elastic and inelastic collisions in 1D and 2D",
  difficulty: 4,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Elastic and inelastic collisions in one and two dimensions",
    jee_advanced: "Elastic and inelastic collisions",
  },
  prerequisites: ["kinetic-and-potential-energy", "conservation-of-mechanical-energy"],
  subtopics: [
    { slug: "types-of-collisions", name: "Elastic, inelastic and perfectly inelastic" },
    { slug: "coefficient-of-restitution", name: "Coefficient of restitution" },
    { slug: "one-dimensional", name: "Head-on collisions in one dimension" },
    { slug: "two-dimensional", name: "Oblique collisions in two dimensions" },
  ],
  objectives: [
    "Classify collisions as elastic, inelastic or perfectly inelastic using kinetic energy and the coefficient of restitution.",
    "Derive the final velocities in a one-dimensional collision and apply the special cases: equal masses, a very heavy target and a very light target.",
    "Calculate the kinetic energy lost in inelastic and perfectly inelastic collisions.",
    "Solve two-dimensional collisions by conserving momentum along two axes and applying restitution along the line of impact.",
  ],
  misconceptions: [
    "Believing kinetic energy is conserved in every collision: it is conserved only in elastic collisions.",
    "Believing momentum is not conserved in an inelastic collision: total momentum is conserved in every collision whenever external impulses are negligible.",
    "Defining the coefficient of restitution with speeds instead of signed velocities, which produces sign errors.",
    "Applying restitution along the original direction of motion in an oblique collision: it applies only along the line of impact (the common normal).",
  ],
  keyFormulas: [
    { latex: String.raw`m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2`, description: "Momentum conservation along the line of impact" },
    { latex: String.raw`e = \frac{v_2 - v_1}{u_1 - u_2}`, description: "Coefficient of restitution: relative speed of separation over relative speed of approach" },
    { latex: String.raw`v_1 = \frac{(m_1 - em_2)u_1 + (1 + e)m_2u_2}{m_1 + m_2}`, description: "Velocity of body 1 after a head-on collision" },
    { latex: String.raw`v_2 = \frac{(m_2 - em_1)u_2 + (1 + e)m_1u_1}{m_1 + m_2}`, description: "Velocity of body 2 after a head-on collision" },
    { latex: String.raw`\Delta K_{\text{lost}} = \frac{1}{2}\,\frac{m_1m_2}{m_1 + m_2}\,(1 - e^2)(u_1 - u_2)^2`, description: "Kinetic energy lost in a head-on collision" },
    { latex: String.raw`h_n = e^{2n}h_0`, description: "Height after the nth bounce of a ball dropped from height h₀" },
  ],
  lesson: {
    title: "Elastic and Inelastic Collisions",
    overview: md`A collision is a short, intense interaction: a bat meets a ball, two carrom coins strike, a truck rear-ends a car. The forces during contact are complicated, but two conservation ideas cut through them. Momentum is conserved because the collision forces are internal and the impact is brief. Kinetic energy may or may not survive, and the coefficient of restitution measures how much. This lesson builds the theory for head-on collisions, works out the important special cases, and extends it to glancing collisions in two dimensions.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-conserved",
        title: "What is conserved in a collision",
        markdown: md`During a collision the two bodies push on each other with large, equal and opposite forces for a very short time. External forces such as gravity or friction are present, but over the brief contact time their impulse is negligible compared with the huge internal impulse. So, for the pair of bodies,

$$m_1\vec{u}_1 + m_2\vec{u}_2 = m_1\vec{v}_1 + m_2\vec{v}_2.$$

**Total momentum is conserved in every collision** (with negligible external impulse).

Kinetic energy is another matter. During contact the bodies deform (the *compression* phase, ending when they move with a common velocity) and then spring back (the *restitution* phase). Some energy may go into heat, sound or permanent deformation.

| Type | Kinetic energy | After the collision |
|---|---|---|
| **Elastic** | conserved | bodies separate; e.g. ideal billiard balls, atomic collisions |
| **Inelastic** | partly lost | bodies separate, more slowly than they approached |
| **Perfectly inelastic** | maximum possible loss | bodies stick together and move with a common velocity |

Even in a perfectly inelastic collision the kinetic energy usually does not become zero: momentum must be conserved, so the combined body keeps moving unless the total momentum was zero.`,
      },
      {
        kind: "concept",
        id: "coefficient-of-restitution",
        title: "The coefficient of restitution",
        markdown: md`Newton found experimentally that for two given bodies, the ratio of the relative speed of separation to the relative speed of approach (measured along the line of impact) is roughly constant. This ratio is the **coefficient of restitution**:

$$e = \frac{\text{velocity of separation}}{\text{velocity of approach}} = \frac{v_2 - v_1}{u_1 - u_2}.$$

Here all velocities are **signed** components along the line of impact, with body 1 initially behind body 2 (so $u_1 > u_2$ for them to collide).

- $e = 1$: elastic (kinetic energy conserved).
- $0 < e < 1$: inelastic.
- $e = 0$: perfectly inelastic ($v_1 = v_2$, they move together).

**A ball bouncing on the floor.** The floor does not move, so a ball hitting it at speed $v$ rebounds at $ev$. Dropped from height $h_0$, it rises after the first bounce to $h_1 = e^2h_0$, and after $n$ bounces to $h_n = e^{2n}h_0$. Measuring the first rebound height is the standard way to find $e$: $e = \sqrt{h_1/h_0}$.`,
      },
      {
        kind: "concept",
        id: "one-dimensional",
        title: "Head-on collisions: the general solution",
        markdown: md`For a head-on collision, solve the two equations

$$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2, \qquad v_2 - v_1 = e(u_1 - u_2)$$

for $v_1$ and $v_2$:

$$v_1 = \frac{(m_1 - em_2)u_1 + (1 + e)m_2u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - em_1)u_2 + (1 + e)m_1u_1}{m_1 + m_2}.$$

**Elastic collision with a target at rest** ($e = 1$, $u_2 = 0$):

$$v_1 = \frac{m_1 - m_2}{m_1 + m_2}\,u_1, \qquad v_2 = \frac{2m_1}{m_1 + m_2}\,u_1.$$

Special cases worth knowing by heart:

| Case | Result |
|---|---|
| $m_1 = m_2$ (elastic) | velocities are **exchanged**: the striker stops, the target moves off with $u_1$ (as with carrom coins or Newton's cradle) |
| $m_2 \gg m_1$ (elastic) | the light body bounces back with $-u_1$; the heavy one hardly moves (a ball on a wall) |
| $m_1 \gg m_2$ (elastic) | the heavy body continues at $u_1$; the light one shoots off at $2u_1$ |

The fraction of kinetic energy transferred to a stationary target in an elastic head-on collision is $\dfrac{4m_1m_2}{(m_1 + m_2)^2}$, which is 1 only for equal masses. This is why neutrons in a nuclear reactor are slowed by light nuclei such as those in heavy water or graphite.

**A moving wall.** If a ball moving at $u$ hits a massive wall approaching it at speed $V$ elastically, work in the wall's frame: the ball approaches at $u + V$ and rebounds at $u + V$; back in the ground frame its speed is $u + 2V$.`,
      },
      {
        kind: "example",
        id: "example-elastic-1d",
        title: "Worked example: an elastic head-on collision",
        problem: md`A $2\ \text{kg}$ ball moving at $6\ \text{m/s}$ collides head-on and elastically with a $4\ \text{kg}$ ball at rest. Find the velocities of both balls after the collision, and check that kinetic energy is conserved.`,
        solution: md`With $e = 1$, $u_2 = 0$:

$$v_1 = \frac{m_1 - m_2}{m_1 + m_2}\,u_1 = \frac{2 - 4}{6} \times 6 = -2\ \text{m/s}, \qquad v_2 = \frac{2m_1}{m_1 + m_2}\,u_1 = \frac{4}{6} \times 6 = 4\ \text{m/s}.$$

The lighter ball bounces back at $2\ \text{m/s}$; the heavier one moves forward at $4\ \text{m/s}$.

**Checks.**

- Momentum: before $2 \times 6 = 12$; after $2(-2) + 4(4) = 12\ \text{kg m/s}$. ✓
- Restitution: separation $4 - (-2) = 6 = $ approach. ✓
- Kinetic energy: before $\tfrac12 (2)(36) = 36\ \text{J}$; after $\tfrac12(2)(4) + \tfrac12(4)(16) = 4 + 32 = 36\ \text{J}$. ✓`,
      },
      {
        kind: "concept",
        id: "energy-loss",
        title: "How much kinetic energy is lost",
        markdown: md`In the frame of the centre of mass the total momentum is zero, and only the *relative* motion carries kinetic energy that can be lost. Working this out gives a compact result for a head-on collision:

$$\Delta K_{\text{lost}} = \frac12\,\mu\,(1 - e^2)(u_1 - u_2)^2, \qquad \mu = \frac{m_1m_2}{m_1 + m_2}.$$

($\mu$ is called the *reduced mass*.)

- $e = 1$: no loss.
- $e = 0$ (perfectly inelastic): the loss is greatest, $\tfrac12\mu(u_1 - u_2)^2$.

**Perfectly inelastic, target at rest.** The common velocity is $V = \dfrac{m_1u_1}{m_1 + m_2}$, and the fraction of the initial kinetic energy lost is $\dfrac{m_2}{m_1 + m_2}$. A bullet embedding itself in a heavy block loses almost all its kinetic energy.

**Ballistic pendulum.** A bullet of mass $m$ embeds in a hanging block of mass $M$, which swings up to height $h$. Use momentum for the collision and energy for the swing, never energy across the collision:

$$mv = (m + M)V, \qquad V = \sqrt{2gh} \quad\Rightarrow\quad v = \frac{m + M}{m}\sqrt{2gh}.$$`,
      },
      {
        kind: "check",
        id: "check-bounce",
        title: "Quick check",
        prompt: md`A ball is dropped from a height of $8\ \text{m}$ onto a hard floor. The coefficient of restitution between the ball and the floor is $0.5$. To what height does it rise after the first bounce?`,
        options: [
          { id: "A", text: md`$1\ \text{m}$` },
          { id: "B", text: md`$2\ \text{m}$` },
          { id: "C", text: md`$4\ \text{m}$` },
          { id: "D", text: md`$6\ \text{m}$` },
        ],
        correctOptionId: "B",
        explanation: md`The ball hits the floor at $v = \sqrt{2gh_0}$ and rebounds at $ev$. The rebound height is $\dfrac{(ev)^2}{2g} = e^2h_0 = 0.25 \times 8 = 2\ \text{m}$. Choosing 4 m multiplies the height by $e$ instead of $e^2$.`,
      },
      {
        kind: "concept",
        id: "two-dimensional",
        title: "Collisions in two dimensions",
        markdown: md`In a glancing (oblique) collision, momentum is conserved as a **vector**, so write two component equations:

$$m_1u_{1x} + m_2u_{2x} = m_1v_{1x} + m_2v_{2x}, \qquad m_1u_{1y} + m_2u_{2y} = m_1v_{1y} + m_2v_{2y}.$$

These alone are not enough to find four unknown velocity components; you need either more data (an angle or a final speed) or a model of the impact.

**Smooth spheres.** When two smooth spheres collide, the contact force acts only along the **line of impact**: the line joining their centres at the instant of contact. Choose axes along and perpendicular to this line.

- **Perpendicular to the line of impact:** no force acts, so each sphere keeps its own velocity component.
- **Along the line of impact:** apply momentum conservation and restitution exactly as in one dimension.

**The right-angle rule.** In an elastic, non-head-on collision between **equal masses**, one of which is at rest, the two bodies move off at $90^\circ$ to each other. Proof: momentum gives $\vec{u} = \vec{v}_1 + \vec{v}_2$; energy gives $u^2 = v_1^2 + v_2^2$. Squaring the first, $u^2 = v_1^2 + v_2^2 + 2\vec{v}_1\cdot\vec{v}_2$, so $\vec{v}_1\cdot\vec{v}_2 = 0$. Snooker and carrom players use this every day.

**Perfectly inelastic in 2D.** If the bodies stick together, the combined velocity is simply $\vec{V} = \dfrac{m_1\vec{u}_1 + m_2\vec{u}_2}{m_1 + m_2}$.`,
      },
      {
        kind: "example",
        id: "example-intersection",
        title: "Worked example: a collision at a crossing",
        problem: md`A $1000\ \text{kg}$ car travelling east at $20\ \text{m/s}$ collides at a crossing with a $1500\ \text{kg}$ van travelling north at $10\ \text{m/s}$. They lock together. Find (a) the speed and direction of the wreckage just after the collision and (b) the kinetic energy lost.`,
        solution: md`**(a)** Momentum components (perfectly inelastic, total mass $2500\ \text{kg}$):

- east: $1000 \times 20 = 20\,000\ \text{kg m/s}$;
- north: $1500 \times 10 = 15\,000\ \text{kg m/s}$.

Total momentum magnitude $= \sqrt{20\,000^2 + 15\,000^2} = 25\,000\ \text{kg m/s}$, so

$$V = \frac{25\,000}{2500} = 10\ \text{m/s}, \qquad \tan\phi = \frac{15\,000}{20\,000} = 0.75 \Rightarrow \phi \approx 36.9^\circ \text{ north of east}.$$

**(b)**

$$K_i = \tfrac12 (1000)(20)^2 + \tfrac12 (1500)(10)^2 = 200\,000 + 75\,000 = 275\,000\ \text{J},$$

$$K_f = \tfrac12 (2500)(10)^2 = 125\,000\ \text{J}.$$

Kinetic energy lost $= 150\,000\ \text{J} = 150\ \text{kJ}$, more than half the original, spent on crumpling metal, heat and sound.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Momentum is conserved in every collision (negligible external impulse); kinetic energy only in elastic ones.
- $e = \dfrac{v_2 - v_1}{u_1 - u_2}$ along the line of impact; $e = 1$ elastic, $e = 0$ perfectly inelastic.
- Elastic, target at rest: $v_1 = \dfrac{m_1 - m_2}{m_1 + m_2}u_1$, $v_2 = \dfrac{2m_1}{m_1 + m_2}u_1$; equal masses exchange velocities.
- Energy lost: $\tfrac12\mu(1 - e^2)(u_1 - u_2)^2$.
- Bouncing: rebound speed $ev$, height $e^2h$.
- 2D: conserve each momentum component; for smooth spheres, components perpendicular to the line of impact are unchanged and restitution applies along it.
- Elastic, equal masses, one at rest, glancing: the bodies move off at $90^\circ$.`,
      },
    ],
  },
  notes: md`## Elastic and inelastic collisions

### Conservation
- Momentum: always conserved (external impulse negligible during the brief impact).
- Kinetic energy: conserved only if elastic.

### Coefficient of restitution
$$e = \frac{v_2 - v_1}{u_1 - u_2} \quad\text{(signed components along the line of impact)}$$
$e = 1$ elastic; $0 < e < 1$ inelastic; $e = 0$ perfectly inelastic (bodies stick).

### Head-on (1D)
$$v_1 = \frac{(m_1 - em_2)u_1 + (1 + e)m_2u_2}{m_1 + m_2}, \qquad v_2 = \frac{(m_2 - em_1)u_2 + (1 + e)m_1u_1}{m_1 + m_2}$$
Elastic, $u_2 = 0$: $v_1 = \dfrac{m_1 - m_2}{m_1 + m_2}u_1$, $v_2 = \dfrac{2m_1}{m_1 + m_2}u_1$.
- Equal masses, elastic: velocities exchange.
- Light body on a heavy wall: rebounds with the same speed; on a wall approaching at $V$: rebound speed $u + 2V$.
- Fraction of KE transferred to a stationary target (elastic): $\dfrac{4m_1m_2}{(m_1 + m_2)^2}$.

### Energy loss
$$\Delta K = \frac12\,\frac{m_1m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2$$
Perfectly inelastic with $u_2 = 0$: fraction lost $= \dfrac{m_2}{m_1 + m_2}$.

### Bouncing ball (dropped from $h_0$)
- Height after $n$ bounces: $h_n = e^{2n}h_0$.
- Total distance before rest: $h_0\,\dfrac{1 + e^2}{1 - e^2}$.
- Total time: $\sqrt{\dfrac{2h_0}{g}}\;\dfrac{1 + e}{1 - e}$.

### Ballistic pendulum
Momentum for the impact, energy for the swing: $v = \dfrac{m + M}{m}\sqrt{2gh}$.

### Two dimensions
- Conserve $p_x$ and $p_y$ separately.
- Smooth spheres: perpendicular to the line of centres, each velocity component is unchanged; along it, use 1D momentum and $e$.
- Elastic, equal masses, one at rest, not head-on: final velocities at $90^\circ$.

### Common mistakes
- Conserving KE in an inelastic collision (or across a ballistic-pendulum impact).
- Using speeds instead of signed velocities in $e$.
- Applying $e$ along the wrong direction in 2D.`,
  practice: [
    {
      key: "work-energy-and-power-collisions-p1",
      subtopic: "types-of-collisions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A $3\ \text{kg}$ trolley moving at $4\ \text{m/s}$ on a smooth track collides with a stationary $1\ \text{kg}$ trolley, and they couple together. How much kinetic energy is lost in the collision?`,
      options: [
        { id: "A", text: md`$0\ \text{J}$` },
        { id: "B", text: md`$6\ \text{J}$` },
        { id: "C", text: md`$18\ \text{J}$` },
        { id: "D", text: md`$24\ \text{J}$` },
      ],
      correct: "B",
      hints: [
        "Find the common velocity from momentum conservation.",
        md`$V = \dfrac{3 \times 4}{4} = 3\ \text{m/s}$. Compare kinetic energies before and after.`,
      ],
      solution: md`Momentum: $3 \times 4 = (3 + 1)V$, so $V = 3\ \text{m/s}$.

$$K_i = \tfrac12 (3)(4)^2 = 24\ \text{J}, \qquad K_f = \tfrac12 (4)(3)^2 = 18\ \text{J}.$$

Loss $= 24 - 18 = 6\ \text{J}$. Check with the formula: fraction lost $= \dfrac{m_2}{m_1 + m_2} = \dfrac14$, and $\tfrac14 \times 24 = 6\ \text{J}$. ✓`,
      commonMistakes: [
        "Choosing 0 J: assuming kinetic energy is conserved because momentum is.",
        "Choosing 18 J: that is the kinetic energy remaining, not the loss.",
        "Choosing 24 J: assuming all kinetic energy is lost when bodies stick together.",
      ],
    },
    {
      key: "work-energy-and-power-collisions-p2",
      subtopic: "one-dimensional",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two identical carrom coins A and B move along the same straight line toward each other: A with velocity $+5\ \text{m/s}$ and B with velocity $-3\ \text{m/s}$. They collide head-on elastically. What are their velocities just after the collision?`,
      options: [
        { id: "A", text: md`$v_A = -3\ \text{m/s}$, $v_B = +5\ \text{m/s}$` },
        { id: "B", text: md`$v_A = -5\ \text{m/s}$, $v_B = +3\ \text{m/s}$` },
        { id: "C", text: md`$v_A = +1\ \text{m/s}$, $v_B = +1\ \text{m/s}$` },
        { id: "D", text: md`$v_A = 0$, $v_B = +2\ \text{m/s}$` },
      ],
      correct: "A",
      hints: [
        "What happens to the velocities when equal masses collide elastically head-on?",
        md`Check your answer with momentum ($m \times 2$ before) and restitution ($e = 1$).`,
      ],
      solution: md`For equal masses in an elastic head-on collision, the velocities are **exchanged**: $v_A = -3\ \text{m/s}$, $v_B = +5\ \text{m/s}$.

**Check.** Momentum: before $m(5 - 3) = 2m$; after $m(-3 + 5) = 2m$. ✓ Restitution: separation $5 - (-3) = 8$, approach $5 - (-3) = 8$, so $e = 1$. ✓`,
      commonMistakes: [
        "Choosing B: each coin simply reverses its own velocity; this conserves kinetic energy but not momentum (−5 + 3 = −2, not +2).",
        "Choosing C: that is the perfectly inelastic result (common velocity).",
        "Choosing D: assuming the striker always stops, which is true only when the target is initially at rest.",
      ],
    },
    {
      key: "work-energy-and-power-collisions-p3",
      subtopic: "coefficient-of-restitution",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 8.33,
      tolerance: 0.04,
      unit: "m",
      stem: md`A ball is dropped from a height of $5\ \text{m}$ onto a horizontal floor. The coefficient of restitution between the ball and the floor is $0.5$. Find the total distance, in metres, that the ball travels before it comes to rest, correct to two decimal places. Neglect air resistance.`,
      hints: [
        md`After each bounce the ball rises to $e^2$ times its previous height, and travels that height twice (up and down).`,
        md`Total $= h_0 + 2(e^2h_0 + e^4h_0 + \dots)$, a geometric series.`,
      ],
      solution: md`The ball falls $h_0 = 5\ \text{m}$, then rises and falls $e^2h_0$, then $e^4h_0$, and so on:

$$D = h_0 + 2h_0\left(e^2 + e^4 + \dots\right) = h_0 + 2h_0\,\frac{e^2}{1 - e^2} = h_0\,\frac{1 + e^2}{1 - e^2}.$$

With $e^2 = 0.25$:

$$D = 5 \times \frac{1.25}{0.75} = \frac{25}{3} \approx 8.33\ \text{m}.$$`,
      commonMistakes: [
        md`Counting each rebound height only once, giving $5/(1 - 0.25) \approx 6.67\ \text{m}$.`,
        md`Using $e$ instead of $e^2$ for the height ratio, giving $5 \times 1.5/0.5 = 15\ \text{m}$.`,
      ],
    },
    {
      key: "work-energy-and-power-collisions-p4",
      subtopic: "one-dimensional",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ block moving at $6\ \text{m/s}$ on a smooth horizontal surface collides head-on with a stationary $1\ \text{kg}$ block. The coefficient of restitution is $0.5$. What are the velocities of the $2\ \text{kg}$ and $1\ \text{kg}$ blocks after the collision?`,
      options: [
        { id: "A", text: md`$2\ \text{m/s}$ and $8\ \text{m/s}$` },
        { id: "B", text: md`$3\ \text{m/s}$ and $6\ \text{m/s}$` },
        { id: "C", text: md`$4\ \text{m/s}$ and $4\ \text{m/s}$` },
        { id: "D", text: md`$0$ and $12\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        md`Write momentum conservation: $2(6) = 2v_1 + 1v_2$.`,
        md`Restitution: $v_2 - v_1 = 0.5 \times (6 - 0) = 3$.`,
      ],
      solution: md`Momentum: $12 = 2v_1 + v_2$. Restitution: $v_2 - v_1 = e(u_1 - u_2) = 0.5 \times 6 = 3$.

Subtracting: $12 - 3 = 3v_1$, so $v_1 = 3\ \text{m/s}$ and $v_2 = 6\ \text{m/s}$.

**Check:** KE before $= 36\ \text{J}$; after $= \tfrac12(2)(9) + \tfrac12(1)(36) = 9 + 18 = 27\ \text{J}$. Some energy is lost, as expected for $e < 1$.`,
      commonMistakes: [
        "Choosing A: that is the elastic result (e = 1).",
        "Choosing C: that is the perfectly inelastic result (e = 0).",
        md`Choosing D: writing the restitution equation upside down, $v_2 - v_1 = (u_1 - u_2)/e = 12$; this would create kinetic energy.`,
      ],
    },
    {
      key: "work-energy-and-power-collisions-p5",
      subtopic: "two-dimensional",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "numerical",
      answer: 8.75,
      tolerance: 0.05,
      unit: "m/s",
      stem: md`A smooth sphere A moving at $10\ \text{m/s}$ strikes an identical smooth sphere B at rest. At the instant of impact, the line joining their centres makes an angle of $60^\circ$ with the velocity of A. The coefficient of restitution is $0.5$. Find the speed of A just after the collision, in m/s, correct to two decimal places.`,
      hints: [
        md`Resolve A's velocity along the line of centres ($10\cos 60^\circ$) and perpendicular to it ($10\sin 60^\circ$). Only the first component takes part in the collision.`,
        md`Along the line of centres, use 1D momentum and restitution for equal masses: $v_A = \tfrac{1 - e}{2}u$ and $v_B = \tfrac{1 + e}{2}u$.`,
      ],
      solution: md`The spheres are smooth, so the impulse acts only along the line of centres.

**Components of A's initial velocity:**

- along the line of centres: $u_n = 10\cos 60^\circ = 5\ \text{m/s}$;
- perpendicular to it: $u_t = 10\sin 60^\circ = 5\sqrt{3} \approx 8.66\ \text{m/s}$ (unchanged by the collision).

**Along the line of centres** (equal masses, B at rest): momentum $5 = v_{An} + v_{Bn}$ and restitution $v_{Bn} - v_{An} = 0.5 \times 5 = 2.5$, giving

$$v_{An} = 1.25\ \text{m/s}, \qquad v_{Bn} = 3.75\ \text{m/s}.$$

**Speed of A after the collision:**

$$v_A = \sqrt{1.25^2 + (5\sqrt{3})^2} = \sqrt{1.5625 + 75} = \sqrt{76.5625} = 8.75\ \text{m/s}.$$

B moves off along the line of centres at $3.75\ \text{m/s}$.`,
      commonMistakes: [
        md`Applying restitution to the full $10\ \text{m/s}$ instead of its component along the line of centres.`,
        md`Changing the perpendicular component as well; it is unchanged for smooth spheres.`,
        md`Using the elastic right-angle rule, which needs $e = 1$.`,
      ],
    },
  ],
};
