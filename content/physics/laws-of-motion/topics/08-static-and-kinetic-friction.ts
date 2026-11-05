import { md, type TopicContent } from "../../../types";

export const staticAndKineticFriction: TopicContent = {
  slug: "static-and-kinetic-friction",
  name: "Static and kinetic friction; laws of friction",
  difficulty: 4,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Static and Kinetic friction, laws of friction",
    jee_advanced: "Static and dynamic friction",
  },
  prerequisites: ["momentum-and-second-law", "equilibrium-of-concurrent-forces"],
  subtopics: [
    { slug: "static-friction", name: "Static friction and limiting friction" },
    { slug: "kinetic-friction", name: "Kinetic friction and the laws of friction" },
    { slug: "angle-of-repose", name: "Angle of friction and angle of repose" },
    { slug: "friction-problems", name: "Inclines and stacked blocks" },
  ],
  objectives: [
    "Explain why static friction is self-adjusting and calculate it from the condition of no slipping.",
    "State the laws of friction and distinguish limiting static friction from kinetic friction.",
    "Relate the coefficient of static friction to the angle of repose, and calculate accelerations on rough inclines.",
    "Decide whether stacked or connected blocks slip relative to each other, and find their accelerations.",
  ],
  misconceptions: [
    "Writing static friction as μs N in every case. μs N is only the maximum; the actual static friction is whatever is needed to prevent slipping.",
    "Thinking friction always opposes the motion of a body. It opposes relative motion (or its tendency) between the surfaces in contact, and often drives motion, as in walking or a block carried along on an accelerating plank.",
    "Assuming the normal force always equals mg. A pull at an angle, an incline or a vertical acceleration changes it.",
    "Believing that friction depends on the area of contact or on speed. To a good approximation it depends on neither.",
  ],
  keyFormulas: [
    { latex: String.raw`f_s \le \mu_s N`, description: "Static friction: self-adjusting, up to the limiting value" },
    { latex: String.raw`f_k = \mu_k N`, description: "Kinetic friction, while sliding (mu_k < mu_s)" },
    { latex: String.raw`\tan\theta_r = \mu_s`, description: "Angle of repose (equals the angle of friction)" },
    { latex: String.raw`a = g(\sin\theta - \mu_k\cos\theta)`, description: "Block sliding down a rough incline" },
    { latex: String.raw`a = g(\sin\theta + \mu_k\cos\theta)`, description: "Deceleration of a block sliding up a rough incline" },
    { latex: String.raw`F_{\min} = \frac{\mu mg}{\sqrt{1 + \mu^2}}`, description: "Least pull to slide a block on a level floor, applied at tan^-1(mu) above the horizontal" },
  ],
  lesson: {
    title: "Static and Kinetic Friction",
    overview: md`Friction is the force that lets you walk, lets a car turn and lets a nail hold a picture, and it is also the force that wears out machines and wastes fuel. It has a peculiar character: when nothing slides, friction adjusts itself to whatever is needed, up to a limit; once sliding starts, it takes a fixed value. In this lesson you will learn the laws of friction, the difference between static and kinetic friction, the angle of repose, and a reliable strategy for deciding whether blocks slip.`,
    sections: [
      {
        kind: "concept",
        id: "nature-of-friction",
        title: "What friction is",
        markdown: md`When two surfaces are pressed together, the contact force between them has two components: the **normal force** $N$, perpendicular to the surfaces, and **friction** $f$, parallel to them.

**Origin.** Even polished surfaces are rough on the microscopic scale. They touch only at tiny high points, where the pressure is enormous and the atoms bond (a kind of cold welding). Friction is the force needed to shear these junctions. Pressing harder enlarges the true contact area, which is why friction grows with $N$, but **not** with the apparent area of the surfaces.

**Direction.** Friction always opposes **relative motion** between the surfaces in contact (kinetic friction) or the **tendency** of relative motion (static friction). That is not the same as opposing the body's motion:

- When you walk, your foot pushes back on the ground; static friction on your foot acts **forward** and propels you.
- A box on the floor of an accelerating truck is carried forward by friction acting **forward**.
- The driven wheels of a car push back on the road; friction from the road pushes the car forward.

To find the direction, ask: *in which direction would this surface slide relative to the other if there were no friction?* Friction on it points the opposite way.`,
      },
      {
        kind: "concept",
        id: "static-friction",
        title: "Static friction is self-adjusting",
        markdown: md`Push gently on a heavy almirah: it does not move. Static friction exactly balances your push. Push harder: friction grows to match. This continues until friction reaches its maximum, the **limiting friction**; beyond that, the almirah starts to slide.

$$f_s \le f_{s,\max} = \mu_s N.$$

Here $\mu_s$ is the **coefficient of static friction**, a pure number depending on the two surfaces. The actual static friction is **whatever is needed** to keep the surfaces from slipping, so you find it from the equations of motion (or equilibrium), never from $\mu_s N$ directly, unless slipping is just about to start.

**Kinetic friction.** Once sliding starts, the friction force is

$$f_k = \mu_k N,$$

with $\mu_k$ the **coefficient of kinetic friction**. For most surfaces $\mu_k < \mu_s$, which is why it takes more force to start a heavy box moving than to keep it moving.

The graph shows the friction on a $5\ \text{kg}$ block on a floor with $\mu_s = 0.5$ and $\mu_k = 0.4$ ($g = 10\ \text{m/s}^2$) as a horizontal pull $F$ is slowly increased. Friction equals $F$ up to $25\ \text{N}$ (static region, slope 1), then drops to the kinetic value $20\ \text{N}$ and stays there.`,
        plot: {
          title: "Friction on a 5 kg block versus applied horizontal force",
          xLabel: "applied force F (N)",
          yLabel: "friction f (N)",
          xDomain: [0, 40],
          yDomain: [0, 30],
          series: [
            { label: "friction", points: [[0, 0], [25, 25], [25, 20], [40, 20]] },
            { label: "limiting friction 25 N", points: [[0, 25], [40, 25]], dashed: true },
          ],
          annotations: [
            { x: 12, y: 15, text: "static: f = F" },
            { x: 33, y: 18, text: "kinetic: 20 N" },
          ],
        },
      },
      {
        kind: "concept",
        id: "laws-of-friction",
        title: "The laws of friction",
        markdown: md`Experiments (by Amontons and Coulomb) give the following approximate laws for dry surfaces.

1. Limiting static friction is proportional to the normal force: $f_{s,\max} = \mu_s N$.
2. Kinetic friction is proportional to the normal force: $f_k = \mu_k N$.
3. Both are (nearly) **independent of the apparent area** of contact.
4. Kinetic friction is (nearly) **independent of the sliding speed**, for ordinary speeds.
5. $\mu_k$ is usually less than $\mu_s$.
6. The coefficients depend on the nature of both surfaces (materials, roughness, cleanliness), not on the body's mass.

Typical values: wood on wood $\mu_s \approx 0.25$–$0.5$; rubber tyre on dry concrete $\mu_s \approx 0.7$–$1$; ice on ice $\mu_k \approx 0.03$.

**The normal force is not always $mg$.** It is whatever the perpendicular equation of motion says. Pulling a box with a rope inclined at $\theta$ above the horizontal **reduces** $N$ to $mg - F\sin\theta$ and so reduces friction; pushing down at an angle **increases** it. On an incline, $N = mg\cos\theta$ only if no other force has a component perpendicular to the surface.

**Least force to start sliding.** For a pull $F$ at angle $\theta$ above the horizontal, sliding starts when $F\cos\theta = \mu_s(mg - F\sin\theta)$, i.e. $F = \dfrac{\mu_s mg}{\cos\theta + \mu_s\sin\theta}$. This is smallest when $\tan\theta = \mu_s$, giving $F_{\min} = \dfrac{\mu_s mg}{\sqrt{1 + \mu_s^2}}$.`,
      },
      {
        kind: "concept",
        id: "angle-of-repose",
        title: "Angle of friction and angle of repose",
        markdown: md`**Angle of friction.** At limiting friction, the total contact force (resultant of $N$ and $f_{s,\max}$) makes an angle $\lambda$ with the normal, where

$$\tan\lambda = \frac{\mu_s N}{N} = \mu_s.$$

**Angle of repose.** Place a block on a plank and slowly raise one end. Along the incline, static friction must balance $mg\sin\theta$, while $N = mg\cos\theta$. The block stays put as long as

$$mg\sin\theta \le \mu_s\,mg\cos\theta \quad\iff\quad \tan\theta \le \mu_s.$$

The angle at which it just begins to slide is the **angle of repose** $\theta_r$, with $\tan\theta_r = \mu_s$; it equals the angle of friction. Heaps of sand or grain settle at their angle of repose, whatever their size.

**On a rough incline**, with $\theta > \theta_r$ so the block slides:

- sliding **down**: friction acts up the slope, $a = g(\sin\theta - \mu_k\cos\theta)$;
- sliding **up** (after being projected): friction acts down the slope, deceleration $= g(\sin\theta + \mu_k\cos\theta)$;
- sliding down at **constant speed** means $\tan\theta = \mu_k$.

**Strategy for any friction problem.**

1. Assume **no slipping** and find the friction needed, $f_{\text{needed}}$.
2. Compare with $\mu_s N$. If $f_{\text{needed}} \le \mu_s N$, the assumption holds and friction equals $f_{\text{needed}}$.
3. If not, the surfaces slip: use $f = \mu_k N$, directed against the relative motion, and solve again.`,
      },
      {
        kind: "example",
        id: "example-pulling-a-block",
        title: "Worked example: static or kinetic?",
        problem: md`A block of mass $5\ \text{kg}$ rests on a horizontal floor with $\mu_s = 0.5$ and $\mu_k = 0.4$. Find the friction force and the acceleration of the block when a horizontal force of (a) $20\ \text{N}$ and (b) $30\ \text{N}$ is applied to it. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`$N = mg = 50\ \text{N}$, so limiting static friction is $\mu_s N = 25\ \text{N}$ and kinetic friction is $\mu_k N = 20\ \text{N}$.

**(a) $F = 20\ \text{N}$.** Assume no slipping: friction needed $= 20\ \text{N} \le 25\ \text{N}$. The assumption holds. Friction is $20\ \text{N}$ (not $25\ \text{N}$) and the acceleration is zero.

**(b) $F = 30\ \text{N}$.** Friction needed to prevent slipping would be $30\ \text{N} > 25\ \text{N}$, so the block slides. Now friction is kinetic, $20\ \text{N}$:

$$a = \frac{30 - 20}{5} = 2\ \text{m/s}^2.$$

Using $\mu_s N = 25\ \text{N}$ for the moving block would give the wrong answer $1\ \text{m/s}^2$.`,
      },
      {
        kind: "example",
        id: "example-stacked-blocks",
        title: "Worked example: do the blocks slip?",
        problem: md`A $2\ \text{kg}$ block rests on top of a $4\ \text{kg}$ block, which lies on a smooth horizontal floor. Between the blocks $\mu_s = 0.3$ and $\mu_k = 0.2$. A horizontal force $F$ is applied to the **lower** block. Find (a) the largest $F$ for which the blocks move together and (b) the acceleration of each block when $F = 30\ \text{N}$. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** The upper block is accelerated only by friction from the lower block, and that friction can be at most $\mu_s m_1g = 0.3 \times 2 \times 10 = 6\ \text{N}$. So the upper block's acceleration can be at most

$$a_{\max} = \frac{6}{2} = 3\ \text{m/s}^2 \ (= \mu_s g).$$

Moving together, the whole $6\ \text{kg}$ has this acceleration, so

$$F_{\max} = (2 + 4) \times 3 = 18\ \text{N}.$$

**(b)** $30\ \text{N} > 18\ \text{N}$, so the blocks slip. Kinetic friction $\mu_k m_1g = 0.2 \times 20 = 4\ \text{N}$ acts **forward** on the upper block (the lower block slides forward under it) and **backward** on the lower block (third law):

$$a_{\text{upper}} = \frac{4}{2} = 2\ \text{m/s}^2, \qquad a_{\text{lower}} = \frac{30 - 4}{4} = 6.5\ \text{m/s}^2.$$

Both move forward, the lower one faster, so the upper block slides towards the back of the lower block at a relative acceleration of $4.5\ \text{m/s}^2$.`,
      },
      {
        kind: "check",
        id: "check-static-value",
        title: "Quick check",
        prompt: md`A $2\ \text{kg}$ box rests on a level floor with $\mu_s = 0.5$. A child pushes it horizontally with a force of $4\ \text{N}$, and it does not move. What is the friction force on the box? (Take $g = 10\ \text{m/s}^2$.)`,
        options: [
          { id: "A", text: md`$10\ \text{N}$` },
          { id: "B", text: md`$4\ \text{N}$` },
          { id: "C", text: "Zero" },
          { id: "D", text: md`$6\ \text{N}$` },
        ],
        correctOptionId: "B",
        explanation: md`The box is in equilibrium, so static friction exactly balances the push: $f = 4\ \text{N}$, opposite to it. The value $\mu_s N = 10\ \text{N}$ is only the **maximum** static friction; if friction were $10\ \text{N}$ against a $4\ \text{N}$ push, the box would accelerate backward, which is absurd.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Friction is the component of the contact force parallel to the surfaces; it opposes relative motion or its tendency, and can drive motion.
- **Static:** $f_s \le \mu_s N$, self-adjusting; find it from the equations, not from $\mu_s N$.
- **Kinetic:** $f_k = \mu_k N$ while sliding; $\mu_k < \mu_s$; nearly independent of area and speed.
- $N$ comes from the perpendicular equation; it is $mg$ only on a level surface with no other vertical forces.
- Angle of repose: $\tan\theta_r = \mu_s$. Rough incline: down $a = g(\sin\theta - \mu_k\cos\theta)$; up, deceleration $g(\sin\theta + \mu_k\cos\theta)$.
- Least pull on a level floor: $F_{\min} = \mu mg/\sqrt{1 + \mu^2}$ at $\tan^{-1}\mu$ above the horizontal.
- Strategy: assume no slip, compute the friction needed, compare with $\mu_s N$, then redo with $\mu_k N$ if it slips.
- Stacked blocks, force on the lower block: together while $F \le (m_1 + m_2)\mu_s g$.`,
      },
    ],
  },
  notes: md`## Static and kinetic friction

### Definitions
- Friction: component of the contact force parallel to the surfaces.
- Opposes **relative** motion (kinetic) or the tendency of relative motion (static).
- Origin: bonding at microscopic contact points; true contact area grows with $N$.

### Static friction
$$0 \le f_s \le \mu_s N$$
Self-adjusting: equals whatever keeps the surfaces from slipping. Reaches $\mu_s N$ (limiting friction) only when slipping is about to start.

### Kinetic friction
$$f_k = \mu_k N, \qquad \mu_k < \mu_s \ (\text{usually})$$

### Laws of friction
1. $f_{s,\max} \propto N$ and $f_k \propto N$.
2. Independent of apparent area of contact.
3. $f_k$ nearly independent of speed.
4. Coefficients depend on both surfaces, not on mass.

### Normal force
From the perpendicular equation. Pull at $\theta$ above horizontal: $N = mg - F\sin\theta$. Push at $\theta$ below horizontal: $N = mg + F\sin\theta$. Incline: $N = mg\cos\theta$ only if no other force has a perpendicular component.

### Angles
- Angle of friction: $\tan\lambda = \mu_s$.
- Angle of repose: $\tan\theta_r = \mu_s$ (block just about to slide).
- Constant-speed slide down an incline: $\tan\theta = \mu_k$.

### Rough incline
| Motion | Acceleration magnitude |
|---|---|
| Sliding down | $g(\sin\theta - \mu_k\cos\theta)$ |
| Sliding up (decelerating) | $g(\sin\theta + \mu_k\cos\theta)$ |
| At rest ($\tan\theta \le \mu_s$) | 0; friction $= mg\sin\theta$ |

### Least pulling force
$F = \dfrac{\mu mg}{\cos\theta + \mu\sin\theta}$, minimum $\dfrac{\mu mg}{\sqrt{1 + \mu^2}}$ at $\tan\theta = \mu$.

### Stacked blocks ($m_1$ on $m_2$, smooth floor)
- Force on lower block: move together while $F \le (m_1 + m_2)\mu_s g$.
- Force on upper block: move together while $F \le \mu_s m_1 g\,\dfrac{m_1 + m_2}{m_2}$.

### Common mistakes
- Using $\mu_s N$ for static friction that is below its limit.
- Using $\mu_s$ instead of $\mu_k$ once sliding.
- Taking $N = mg$ by habit.
- Wrong friction direction on a block carried by another.`,
  practice: [
    {
      key: "laws-of-motion-friction-p1",
      subtopic: "static-friction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A block of mass $10\ \text{kg}$ rests on a horizontal floor. The coefficients of static and kinetic friction are $0.4$ and $0.3$. A horizontal force of $35\ \text{N}$ is applied to the block. What is the friction force on it? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$30\ \text{N}$` },
        { id: "B", text: md`$35\ \text{N}$` },
        { id: "C", text: md`$40\ \text{N}$` },
        { id: "D", text: md`$5\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        md`First find the limiting static friction $\mu_s N$. Does the block slide?`,
        "If it does not slide, static friction balances the applied force exactly.",
      ],
      solution: md`$N = mg = 100\ \text{N}$, so the limiting static friction is $\mu_s N = 40\ \text{N}$. The applied force $35\ \text{N}$ is less than this, so the block does not slide. Static friction balances the push:

$$f = 35\ \text{N}.$$`,
      commonMistakes: [
        md`Choosing A: kinetic friction applies only once the block slides.`,
        md`Choosing C: $40\ \text{N}$ is the maximum static friction, not its actual value here.`,
        md`Choosing D: $40 - 35$ has no physical meaning.`,
      ],
    },
    {
      key: "laws-of-motion-friction-p2",
      subtopic: "angle-of-repose",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A coin is placed on a plank, and one end of the plank is raised slowly. The coin just begins to slide when the plank makes an angle of $30^\circ$ with the horizontal. What is the coefficient of static friction between the coin and the plank?`,
      options: [
        { id: "A", text: md`$\dfrac{1}{\sqrt3}$` },
        { id: "B", text: md`$\sqrt3$` },
        { id: "C", text: md`$\dfrac{1}{2}$` },
        { id: "D", text: md`$\dfrac{\sqrt3}{2}$` },
      ],
      correct: "A",
      hints: [
        md`At the point of slipping, $mg\sin\theta = \mu_s mg\cos\theta$.`,
        md`So $\mu_s = \tan\theta$.`,
      ],
      solution: md`When the coin is just about to slide, friction is limiting:

$$mg\sin30^\circ = \mu_s\,mg\cos30^\circ \quad\Rightarrow\quad \mu_s = \tan30^\circ = \frac{1}{\sqrt3} \approx 0.577.$$

$30^\circ$ is the angle of repose for these surfaces.`,
      commonMistakes: [
        md`Choosing B: $\cot30^\circ$, from resolving with the angle measured from the wrong line.`,
        md`Choosing C or D: $\sin30^\circ$ or $\cos30^\circ$ instead of $\tan30^\circ$.`,
      ],
    },
    {
      key: "laws-of-motion-friction-p3",
      subtopic: "kinetic-friction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 7.92,
      tolerance: 0.04,
      unit: "m/s",
      stem: md`A block is released from rest on a rough plane inclined at $37^\circ$ to the horizontal, and it slides down. The coefficient of kinetic friction is $0.25$. Find the speed of the block, in m/s, after it has slid $8\ \text{m}$ along the incline, correct to two decimal places. (Take $g = 9.8\ \text{m/s}^2$, $\sin37^\circ = 0.6$, $\cos37^\circ = 0.8$.)`,
      hints: [
        md`Along the incline: $mg\sin\theta$ down the slope, kinetic friction $\mu_k mg\cos\theta$ up the slope.`,
        md`$a = g(\sin\theta - \mu_k\cos\theta)$; then $v^2 = 2as$.`,
      ],
      solution: md`Along the incline (down the slope positive):

$$a = g(\sin37^\circ - \mu_k\cos37^\circ) = 9.8(0.6 - 0.25 \times 0.8) = 9.8 \times 0.4 = 3.92\ \text{m/s}^2.$$

Starting from rest:

$$v = \sqrt{2as} = \sqrt{2 \times 3.92 \times 8} = \sqrt{62.72} \approx 7.92\ \text{m/s}.$$`,
      commonMistakes: [
        md`Using $\mu_k mg$ for friction instead of $\mu_k mg\cos\theta$: $a = 9.8(0.6 - 0.25) = 3.43\ \text{m/s}^2$ and $v \approx 7.41\ \text{m/s}$.`,
        md`Ignoring friction: $v \approx 9.70\ \text{m/s}$.`,
      ],
    },
    {
      key: "laws-of-motion-friction-p4",
      subtopic: "friction-problems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A block is projected up a rough plane inclined at $30^\circ$ to the horizontal with an initial speed of $15\ \text{m/s}$. The coefficient of kinetic friction is $\dfrac{1}{2\sqrt3}$. How far up the incline does the block travel before it momentarily stops? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$15\ \text{m}$` },
        { id: "B", text: md`$22.5\ \text{m}$` },
        { id: "C", text: md`$45\ \text{m}$` },
        { id: "D", text: md`$30\ \text{m}$` },
      ],
      correct: "A",
      hints: [
        "Going up, both the gravity component and friction act down the slope.",
        md`Deceleration $= g(\sin30^\circ + \mu_k\cos30^\circ)$. Then use $0 = u^2 - 2as$.`,
      ],
      solution: md`While the block moves up, friction acts down the slope, along with $mg\sin\theta$:

$$a = g(\sin30^\circ + \mu_k\cos30^\circ) = 10\left(\frac12 + \frac{1}{2\sqrt3}\cdot\frac{\sqrt3}{2}\right) = 10\left(\frac12 + \frac14\right) = 7.5\ \text{m/s}^2.$$

From $0 = u^2 - 2as$:

$$s = \frac{u^2}{2a} = \frac{225}{15} = 15\ \text{m}.$$`,
      commonMistakes: [
        md`Choosing B: ignoring friction ($a = g\sin30^\circ = 5\ \text{m/s}^2$).`,
        md`Choosing C: keeping friction but forgetting the gravity component ($a = 2.5\ \text{m/s}^2$).`,
        md`Choosing D: dropping the factor 2 in $v^2 = u^2 - 2as$.`,
      ],
    },
    {
      key: "laws-of-motion-friction-p5",
      subtopic: "friction-problems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "N",
      stem: md`A block of mass $2\ \text{kg}$ rests on top of a block of mass $4\ \text{kg}$, which lies on a smooth horizontal floor. The coefficient of static friction between the two blocks is $0.3$. A horizontal force $F$ is applied to the **upper** block. Find the largest value of $F$, in newtons, for which the two blocks move together. (Take $g = 10\ \text{m/s}^2$.)`,
      answer: 9,
      hints: [
        md`The lower block is driven only by friction from the upper block, at most $\mu_s m_{\text{upper}} g$.`,
        md`That fixes the largest common acceleration $a_{\max} = \dfrac{\mu_s m_{\text{upper}} g}{m_{\text{lower}}}$. Then $F = (m_1 + m_2)a_{\max}$.`,
      ],
      solution: md`The only horizontal force on the lower ($4\ \text{kg}$) block is friction from the upper block, which is at most

$$\mu_s m_1 g = 0.3 \times 2 \times 10 = 6\ \text{N}.$$

So the largest acceleration the lower block can have is $a_{\max} = 6/4 = 1.5\ \text{m/s}^2$. Moving together, the whole system has this acceleration:

$$F_{\max} = (2 + 4) \times 1.5 = 9\ \text{N}.$$

Check on the upper block: $F - f = m_1a \Rightarrow 9 - 6 = 2 \times 1.5$. ✓`,
      commonMistakes: [
        md`Answering $18\ \text{N}$: using $a_{\max} = \mu_s g$, which applies when the force acts on the **lower** block.`,
        md`Answering $6\ \text{N}$: equating $F$ to the limiting friction.`,
      ],
    },
  ],
};
