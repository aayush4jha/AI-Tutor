import { md, type TopicContent } from "../../../types";

export const conservationOfMechanicalEnergy: TopicContent = {
  slug: "conservation-of-mechanical-energy",
  name: "Conservation of mechanical energy",
  difficulty: 3,
  estimatedMinutes: 65,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "conservation of mechanical energy",
    jee_advanced: "Conservation of linear momentum and mechanical energy",
  },
  prerequisites: ["work-energy-theorem", "potential-energy-of-a-spring", "conservative-and-non-conservative-forces"],
  subtopics: [
    { slug: "statement", name: "Statement and conditions" },
    { slug: "gravity-applications", name: "Falling, sliding and swinging" },
    { slug: "with-friction", name: "Including non-conservative work" },
    { slug: "springs-and-gravity", name: "Systems with springs and gravity" },
  ],
  objectives: [
    "State the conditions under which mechanical energy is conserved, and derive the principle from the work-energy theorem.",
    "Apply K + U = constant to bodies moving under gravity and spring forces, including on smooth curved tracks and pendulums.",
    "Account for friction and other non-conservative forces using W_nc = ΔK + ΔU.",
    "Solve combined gravity–spring problems with a consistent choice of reference levels.",
  ],
  misconceptions: [
    "Thinking the speed at the bottom of a smooth track depends on its shape: it depends only on the vertical drop.",
    "Applying conservation of mechanical energy when friction, air drag or an applied push does work on the body.",
    "Forgetting the extra fall through the spring's compression when a block is dropped onto a vertical spring.",
    "Expecting a ball thrown straight down to hit the ground faster than one thrown straight up with the same speed from the same point.",
  ],
  keyFormulas: [
    { latex: String.raw`K_i + U_i = K_f + U_f`, description: "Conservation of mechanical energy (only conservative forces do work)" },
    { latex: String.raw`W_{nc} = (K_f + U_f) - (K_i + U_i)`, description: "Work of non-conservative forces changes the mechanical energy" },
    { latex: String.raw`v = \sqrt{u^2 + 2gh}`, description: "Speed after a vertical drop h on any smooth path or in free flight" },
    { latex: String.raw`mg(h + x) = \tfrac12 kx^2`, description: "Block dropped from height h onto a vertical spring: maximum compression x" },
    { latex: String.raw`v = \sqrt{2gL(1 - \cos\theta_0)}`, description: "Pendulum released from angle θ₀: speed at the lowest point" },
  ],
  lesson: {
    title: "Conservation of Mechanical Energy",
    overview: md`When only conservative forces do work, kinetic energy and potential energy trade places but their sum never changes. This principle turns many hard dynamics problems, such as a roller-coaster on a curved track or a block falling onto a spring, into a single line of algebra. In this lesson you will derive the principle, learn exactly when it applies, extend it to include friction, and use it on problems that mix gravity and springs.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "The principle and where it comes from",
        markdown: md`Start from the work-energy theorem and split the work into the parts done by conservative and non-conservative forces:

$$W_c + W_{nc} = \Delta K.$$

For conservative forces $W_c = -\Delta U$, so

$$W_{nc} = \Delta K + \Delta U.$$

If **non-conservative forces do no work** ($W_{nc} = 0$), then $\Delta K + \Delta U = 0$, which means

$$K_i + U_i = K_f + U_f, \qquad E_{\text{mech}} = K + U = \text{constant}.$$

**The conditions, carefully.** Mechanical energy is conserved when every force that does work is conservative. Other forces may act as long as they do no work:

- the normal force from a **fixed** smooth surface (always perpendicular to the motion);
- the tension in a pendulum string (perpendicular to the bob's velocity).

It is **not** conserved when kinetic friction acts on a sliding body, when air resistance matters, or when someone pushes or pulls the body.

**Choosing reference levels.** You may put $U_{\text{gravity}} = 0$ at any height, and $U_{\text{spring}} = 0$ must be at the spring's natural length. Use the same choice at the start and the end.`,
      },
      {
        kind: "concept",
        id: "gravity-applications",
        title: "Speed depends on the drop, not on the path",
        markdown: md`For a body moving under gravity on a smooth fixed surface or in free flight, conservation of energy gives, after a vertical drop $h$,

$$\tfrac12 mv^2 = \tfrac12 mu^2 + mgh \quad\Rightarrow\quad v = \sqrt{u^2 + 2gh}.$$

The shape of the path does not appear. This has striking consequences.

- **Smooth slides.** Children sliding from the same height on a straight slide and on a curvy water slide reach the bottom with the same speed, if friction is negligible. (They take different times, which energy cannot tell you.)
- **Throwing from a cliff.** Three stones thrown from the same cliff with the same speed, one straight up, one straight down and one horizontally, all hit the ground with the same speed.
- **Pendulum.** A bob released from rest at angle $\theta_0$ to the vertical has dropped $h = L(1 - \cos\theta_0)$ when it reaches the bottom, so $v = \sqrt{2gL(1 - \cos\theta_0)}$. The tension did no work.

**Chains and extended bodies.** Track the centre of mass. A uniform chain of length $L$ held on a smooth table with length $l$ hanging, and then released, leaves the table with speed

$$v = \sqrt{\frac{g\,(L^2 - l^2)}{L}},$$

found by comparing the potential energy of the hanging part at the start with that of the fully hanging chain.`,
      },
      {
        kind: "check",
        id: "check-three-stones",
        title: "Quick check",
        prompt: md`From the top of a building, three identical balls are thrown with the same speed: P straight up, Q straight down and R horizontally. Ignoring air resistance, which hits the ground with the greatest speed?`,
        options: [
          { id: "A", text: "P, because it falls from the greatest height" },
          { id: "B", text: "Q, because it starts moving toward the ground" },
          { id: "C", text: "R, because it has both horizontal and vertical velocity" },
          { id: "D", text: "All three hit the ground with the same speed" },
        ],
        correctOptionId: "D",
        explanation: md`Each ball starts with the same kinetic energy and drops through the same height, and only gravity does work. So each has $v = \sqrt{u^2 + 2gh}$ on landing. Their directions of motion and flight times differ, but their speeds are equal.`,
      },
      {
        kind: "example",
        id: "example-track-then-rough-floor",
        title: "Worked example: a smooth slope and a rough floor",
        problem: md`A small block is released from rest at a height of $2\ \text{m}$ on a smooth curved track. At the bottom the track becomes a rough horizontal floor with coefficient of kinetic friction $0.2$. (a) What is the block's speed at the bottom of the curve? (b) How far along the rough floor does it slide before stopping? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** On the smooth curve only gravity does work (the normal force is perpendicular to the track):

$$mgh = \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{2gh} = \sqrt{2 \times 10 \times 2} = \sqrt{40} \approx 6.3\ \text{m/s}.$$

**(b)** On the floor, friction does work $-\mu mg\,d$ and mechanical energy is not conserved. Using $W_{nc} = \Delta K + \Delta U$ for the whole trip (from release to rest):

$$-\mu mg\,d = (0 + 0) - (0 + mgh) \quad\Rightarrow\quad d = \frac{h}{\mu} = \frac{2}{0.2} = 10\ \text{m}.$$

The mass cancels, and the shape of the curve never matters. All $mgh = 20\ \text{J}$ per kilogram ends up as heat in the floor and the block.`,
      },
      {
        kind: "concept",
        id: "with-friction",
        title: "When non-conservative forces act",
        markdown: md`When friction or another non-conservative force does work, write the energy budget instead:

$$\underbrace{K_i + U_i}_{\text{start}} + W_{nc} = \underbrace{K_f + U_f}_{\text{end}}.$$

With friction $W_{nc} < 0$; the magnitude $|W_{nc}|$ is the **heat generated**. Kinetic friction of constant size $f$ acting over a path length $s$ gives $W_{nc} = -fs$.

For a block on an incline of angle $\theta$, $f = \mu mg\cos\theta$, and $s$ is the distance measured **along** the incline.

**Strategy for multi-stage problems.** Apply the energy equation directly between the two states you care about, even across several stages, as long as you include the friction work on every stage. You do not need intermediate speeds unless they are asked for.`,
      },
      {
        kind: "concept",
        id: "springs-and-gravity",
        title: "Gravity and springs together",
        markdown: md`When a spring is vertical or on an incline, both gravitational and elastic potential energy change. Write

$$K + mgy + \tfrac12 kx^2 = \text{constant},$$

with $y$ the height (any reference) and $x$ the deformation from the spring's **natural length**.

**Block dropped onto a vertical spring.** A block of mass $m$ falls from height $h$ above the top of a vertical spring and compresses it by $x$ at most. At the lowest point the block is momentarily at rest, and it has fallen a total height $h + x$, not just $h$:

$$mg(h + x) = \tfrac12 kx^2.$$

This is a quadratic in $x$; take the positive root. Forgetting the extra $x$ in the drop is the most common mistake in this kind of problem.

**Spring on an incline.** A compressed spring launching a block up a smooth incline gives $\tfrac12 kx^2 = mg\,d\sin\theta$, where $d$ is the distance travelled along the incline from the release point.`,
      },
      {
        kind: "example",
        id: "example-drop-on-spring",
        title: "Worked example: a block dropped onto a spring",
        problem: md`A $2\ \text{kg}$ block is dropped from rest from a height of $0.3\ \text{m}$ above the top of a light vertical spring of spring constant $800\ \text{N/m}$ standing on the floor. Find the maximum compression of the spring. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Only gravity and the spring force do work, so mechanical energy is conserved. Compare the instant of release with the lowest point, where the block is momentarily at rest. Taking the lowest point as the reference for gravity, the block has fallen $0.3 + x$:

$$mg(0.3 + x) = \tfrac12 kx^2 \quad\Rightarrow\quad 20(0.3 + x) = 400x^2.$$

$$400x^2 - 20x - 6 = 0 \quad\Rightarrow\quad 200x^2 - 10x - 3 = 0.$$

$$x = \frac{10 + \sqrt{100 + 2400}}{400} = \frac{10 + 50}{400} = 0.15\ \text{m}.$$

**Check:** gravitational energy released $= 20 \times 0.45 = 9\ \text{J}$; spring energy stored $= \tfrac12 \times 800 \times 0.15^2 = 9\ \text{J}$. ✓

Ignoring the extra $0.15\ \text{m}$ fall would give $20 \times 0.3 = 400x^2$, so $x \approx 0.12\ \text{m}$, which is too small.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $K + U = \text{constant}$ when only conservative forces do work. Normal forces from fixed surfaces and pendulum tensions do no work and are allowed.
- Otherwise use $K_i + U_i + W_{nc} = K_f + U_f$; with friction, $|W_{nc}|$ is the heat produced.
- After a vertical drop $h$, on any smooth path: $v = \sqrt{u^2 + 2gh}$, independent of path and direction of launch.
- Pendulum from angle $\theta_0$: $v_{\text{bottom}} = \sqrt{2gL(1 - \cos\theta_0)}$.
- Vertical spring: include both $mgy$ and $\tfrac12 kx^2$; dropped block falls $h + x$.
- Energy gives speeds and positions, not times or directions.`,
      },
    ],
  },
  notes: md`## Conservation of mechanical energy

### Principle
From $W_c + W_{nc} = \Delta K$ and $W_c = -\Delta U$:
$$W_{nc} = \Delta K + \Delta U$$
If $W_{nc} = 0$:
$$K_i + U_i = K_f + U_f$$

### Conditions
- Every force that does work is conservative (gravity, springs, electrostatic).
- Forces doing no work are allowed: normal force from a fixed smooth surface, pendulum string tension.
- Not conserved with kinetic friction, drag, or external pushes and pulls.

### Standard results (g constant, smooth surfaces)
- After a vertical drop $h$: $v = \sqrt{u^2 + 2gh}$, any path, any launch direction.
- Smooth track from height $h$, starting at rest: $v_{\text{bottom}} = \sqrt{2gh}$.
- Pendulum from angle $\theta_0$: $v = \sqrt{2gL(1 - \cos\theta_0)}$; at angle $\theta$: $v^2 = 2gL(\cos\theta - \cos\theta_0)$.
- Chain of length $L$ with $l$ hanging, released on a smooth table: $v = \sqrt{g(L^2 - l^2)/L}$ as it leaves.

### Springs with gravity
$$K + mgy + \tfrac12 kx^2 = \text{constant}$$
- Dropped from height $h$ onto a vertical spring: $mg(h + x) = \tfrac12 kx^2$.
- Launched up a smooth incline: $\tfrac12 kx^2 = mg\,d\sin\theta$ ($d$ along the incline).
- $x$ is always measured from the natural length.

### With friction
$$K_i + U_i - f\,s = K_f + U_f$$
- On an incline, $f = \mu mg\cos\theta$ and $s$ is along the incline.
- Smooth slope from height $h$ onto a rough floor: stopping distance $d = h/\mu$.
- Heat produced $= f\,s$.

### Common mistakes
- Using conservation when friction acts.
- Mixing reference levels between start and end.
- Forgetting the drop through the compression $x$.
- Measuring spring deformation from the equilibrium position instead of the natural length.`,
  practice: [
    {
      key: "work-energy-and-power-mech-energy-p1",
      subtopic: "gravity-applications",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A stone is thrown from the edge of a cliff $20\ \text{m}$ high with a speed of $10\ \text{m/s}$ at some angle above the horizontal. Ignoring air resistance, with what speed does it hit the ground at the foot of the cliff? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$17.3\ \text{m/s}$` },
        { id: "B", text: md`$20\ \text{m/s}$` },
        { id: "C", text: md`$22.4\ \text{m/s}$` },
        { id: "D", text: md`$30\ \text{m/s}$` },
      ],
      correct: "C",
      hints: [
        "The angle is not given. Does the landing speed depend on it?",
        md`Use $v^2 = u^2 + 2gh$.`,
      ],
      solution: md`Only gravity does work, so

$$\tfrac12 mv^2 = \tfrac12 mu^2 + mgh \quad\Rightarrow\quad v = \sqrt{u^2 + 2gh} = \sqrt{100 + 400} = \sqrt{500} \approx 22.4\ \text{m/s}.$$

The angle of projection does not matter for the landing speed.`,
      commonMistakes: [
        md`Choosing 30 m/s: adding the speeds $10 + 20$ instead of adding kinetic energies.`,
        md`Choosing 20 m/s: using $\sqrt{2gh}$ and ignoring the initial speed.`,
        md`Choosing 17.3 m/s: subtracting $u^2$ instead of adding it.`,
      ],
    },
    {
      key: "work-energy-and-power-mech-energy-p2",
      subtopic: "gravity-applications",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The bob of a simple pendulum of length $1.6\ \text{m}$ is pulled aside until the string makes an angle of $60^\circ$ with the vertical, and is released from rest. What is the speed of the bob at the lowest point? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$2.1\ \text{m/s}$` },
        { id: "B", text: md`$4.0\ \text{m/s}$` },
        { id: "C", text: md`$5.3\ \text{m/s}$` },
        { id: "D", text: md`$5.7\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        md`How high is the bob above the lowest point when the string is at $60^\circ$? It is $L - L\cos 60^\circ$.`,
        md`$h = 1.6(1 - 0.5) = 0.8\ \text{m}$; then $v = \sqrt{2gh}$.`,
      ],
      solution: md`At angle $\theta_0$ the bob is $L\cos\theta_0$ below the point of suspension, so it is

$$h = L(1 - \cos 60^\circ) = 1.6 \times 0.5 = 0.8\ \text{m}$$

above the lowest point. The tension does no work, so

$$v = \sqrt{2gh} = \sqrt{2 \times 10 \times 0.8} = \sqrt{16} = 4.0\ \text{m/s}.$$`,
      commonMistakes: [
        md`Choosing 5.7 m/s: taking the drop as the full length $L$.`,
        md`Choosing 5.3 m/s: taking the drop as $L\sin 60^\circ$, the horizontal displacement.`,
        md`Choosing 2.1 m/s: taking the drop as $L(1 - \sin 60^\circ)$.`,
      ],
    },
    {
      key: "work-energy-and-power-mech-energy-p3",
      subtopic: "springs-and-gravity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      answer: 10,
      unit: "cm",
      stem: md`A $1\ \text{kg}$ block is dropped from rest from a height of $0.4\ \text{m}$ above the top of a light vertical spring of spring constant $1000\ \text{N/m}$ fixed to the floor. Find the maximum compression of the spring, in centimetres. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        md`At maximum compression $x$ the block is momentarily at rest, and it has fallen a total height of $0.4 + x$.`,
        md`$mg(0.4 + x) = \tfrac12 kx^2$ gives $500x^2 - 10x - 4 = 0$.`,
      ],
      solution: md`Only gravity and the spring do work. Between release and the lowest point:

$$mg(0.4 + x) = \tfrac12 kx^2 \quad\Rightarrow\quad 10(0.4 + x) = 500x^2 \quad\Rightarrow\quad 500x^2 - 10x - 4 = 0.$$

Dividing by 10: $50x^2 - x - 0.4 = 0$, so

$$x = \frac{1 + \sqrt{1 + 80}}{100} = \frac{1 + 9}{100} = 0.10\ \text{m} = 10\ \text{cm}.$$

**Check:** gravity releases $10 \times 0.5 = 5\ \text{J}$; the spring stores $\tfrac12 \times 1000 \times 0.01 = 5\ \text{J}$. ✓`,
      commonMistakes: [
        md`Using $mgh = \tfrac12 kx^2$ with $h = 0.4\ \text{m}$ only, which gives about $8.9\ \text{cm}$.`,
        "Taking the negative root of the quadratic.",
      ],
    },
    {
      key: "work-energy-and-power-mech-energy-p4",
      subtopic: "with-friction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ block is released from rest at a height of $5\ \text{m}$ on a rough curved track and reaches the bottom with a speed of $8\ \text{m/s}$. What is the work done by friction on the block during this descent? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$-36\ \text{J}$` },
        { id: "B", text: md`$+36\ \text{J}$` },
        { id: "C", text: md`$-64\ \text{J}$` },
        { id: "D", text: md`$-100\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`Use $W_{nc} = \Delta K + \Delta U$, taking the bottom as the reference level.`,
        md`$\Delta K = +64\ \text{J}$ and $\Delta U = -100\ \text{J}$.`,
      ],
      solution: md`The normal force does no work; gravity is conservative; friction is the only non-conservative force doing work.

$$W_f = \Delta K + \Delta U = \left(\tfrac12 \times 2 \times 8^2 - 0\right) + (0 - 2 \times 10 \times 5) = 64 - 100 = -36\ \text{J}.$$

So $36\ \text{J}$ of mechanical energy became heat.`,
      commonMistakes: [
        "Choosing +36 J: friction removes mechanical energy, so its work is negative.",
        "Choosing −64 J or −100 J: these are the final kinetic energy and the change in potential energy taken separately, not their sum.",
      ],
    },
    {
      key: "work-energy-and-power-mech-energy-p5",
      subtopic: "with-friction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "numerical",
      answer: 1.19,
      tolerance: 0.01,
      unit: "m",
      stem: md`A light spring of spring constant $400\ \text{N/m}$ lies along a rough incline of angle $30^\circ$, with its lower end fixed. A $1\ \text{kg}$ block (not attached to the spring) is pressed against its upper end, compressing it by $0.2\ \text{m}$, and released from rest. The coefficient of kinetic friction between the block and the incline is $0.2$. Find the distance, in metres, that the block travels up the incline from the point of release to the point where it first comes to rest. Give your answer correct to two decimal places. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        md`The spring energy $\tfrac12 kx^2$ goes into gravitational PE and work against friction over the whole distance $d$ along the incline.`,
        md`$\tfrac12 (400)(0.2)^2 = mg\,d\sin 30^\circ + \mu mg\cos 30^\circ\,d$.`,
      ],
      solution: md`The spring force at release, $400 \times 0.2 = 80\ \text{N}$, far exceeds the opposing $mg\sin 30^\circ + \mu mg\cos 30^\circ \approx 6.7\ \text{N}$, so the block does move up. It leaves the spring at the natural length and continues until it stops, having travelled $d$ along the incline in total.

Energy budget from release to rest:

$$\tfrac12 kx^2 = mg\,d\sin 30^\circ + \mu mg\cos 30^\circ\,d.$$

$$\tfrac12 (400)(0.04) = 8\ \text{J}, \qquad mg\sin 30^\circ = 5\ \text{N}, \qquad \mu mg\cos 30^\circ = 0.2 \times 10 \times 0.866 = 1.732\ \text{N}.$$

$$8 = (5 + 1.732)\,d \quad\Rightarrow\quad d = \frac{8}{6.732} \approx 1.19\ \text{m}.$$

Without friction it would have gone $8/5 = 1.6\ \text{m}$.`,
      commonMistakes: [
        "Ignoring friction and answering 1.60 m.",
        md`Measuring the distance from the spring's natural length instead of from the release point, and subtracting $0.2\ \text{m}$.`,
        md`Using $\mu mg\sin 30^\circ$ for the friction force.`,
      ],
    },
  ],
};
