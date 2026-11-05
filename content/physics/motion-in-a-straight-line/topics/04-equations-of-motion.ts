import { md, type TopicContent } from "../../../types";

export const equationsOfMotion: TopicContent = {
  slug: "equations-of-motion",
  name: "Equations of Uniformly Accelerated Motion",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "uniformly accelerated motion, velocity-time, position-time graph, relations for uniformly accelerated motion",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["acceleration"],
  subtopics: [
    { slug: "derivation", name: "Deriving the equations" },
    { slug: "sign-convention", name: "Choosing equations and signs" },
    { slug: "stopping-distance", name: "Braking and stopping distance" },
    { slug: "nth-second", name: "Displacement in the nth second" },
  ],
  objectives: [
    "Derive the equations of uniformly accelerated motion from the definitions of velocity and acceleration, or from the v–t graph.",
    "Choose the right equation for a problem by identifying which quantity is neither given nor asked for.",
    "Apply a single consistent sign convention, including to motion in which the velocity reverses.",
    "Calculate stopping distances (including reaction time) and the displacement in the nth second.",
  ],
  misconceptions: [
    "Using the equations of motion when the acceleration is not constant: they hold only for constant acceleration.",
    "Reading the s in the equations as distance travelled: it is displacement, which differs from path length whenever the velocity reverses.",
    "Writing a deceleration as a positive number while also taking the velocity as positive: if the object slows down, a and v must have opposite signs.",
    "Expecting the stopping distance to double when the speed doubles: braking distance grows as the square of the initial speed.",
  ],
  keyFormulas: [
    { latex: String.raw`v = u + at`, description: "Velocity after time t" },
    { latex: String.raw`s = ut + \tfrac{1}{2}at^2`, description: "Displacement after time t" },
    { latex: String.raw`v^2 = u^2 + 2as`, description: "Velocity–displacement relation (no t)" },
    { latex: String.raw`s = \frac{(u + v)\,t}{2}`, description: "Displacement from average of initial and final velocity (no a)" },
    { latex: String.raw`s_n = u + \frac{a}{2}(2n - 1)`, description: "Displacement during the nth second" },
  ],
  lesson: {
    title: "Equations of Uniformly Accelerated Motion",
    overview: md`When the acceleration is constant, five quantities — initial velocity $u$, final velocity $v$, acceleration $a$, displacement $s$ and time $t$ — are tied together by a handful of equations. In this lesson you will derive them (so you never have to trust memory), learn to pick the right one in seconds, and apply them to braking, the distance covered in a particular second, and motion that turns back.`,
    sections: [
      {
        kind: "concept",
        id: "when-they-apply",
        title: "When the equations apply",
        markdown: md`The equations in this lesson are valid **only when the acceleration is constant** (in magnitude *and* direction) throughout the interval considered. If the acceleration changes partway, apply them separately to each stage.

We use the standard symbols, all measured along one chosen positive direction:

| Symbol | Meaning |
|---|---|
| $u$ | velocity at the start ($t = 0$) |
| $v$ | velocity at time $t$ |
| $a$ | constant acceleration |
| $s$ | **displacement** from $t = 0$ to time $t$ |
| $t$ | time elapsed |

Every one of $u$, $v$, $a$ and $s$ is **signed**. Before writing an equation, fix the positive direction and attach the correct sign to every given value.`,
      },
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving the equations from the v–t graph",
        markdown: md`With constant acceleration the v–t graph is a straight line of slope $a$ starting at $u$.

**1. Velocity.** Slope $=$ rise / run, so $a = \dfrac{v - u}{t}$, giving

$$v = u + at.$$

**2. Displacement from the area.** The area under a v–t graph equals the displacement. The region under the line is a trapezium with parallel sides $u$ and $v$ and width $t$:

$$s = \frac{(u + v)\,t}{2}.$$

**3. Eliminate $v$.** Substitute $v = u + at$:

$$s = \frac{(u + u + at)\,t}{2} = ut + \tfrac{1}{2}at^2.$$

The two pieces are visible in the graph: the rectangle of height $u$ contributes $ut$, and the triangle on top contributes $\tfrac{1}{2}(at)(t)$.

**4. Eliminate $t$.** From step 1, $t = (v - u)/a$; put this into step 2:

$$s = \frac{(u + v)(v - u)}{2a} \quad\Rightarrow\quad v^2 = u^2 + 2as.$$

(Using calculus: integrating $dv/dt = a$ gives $v = u + at$, and integrating $dx/dt = u + at$ gives $s = ut + \tfrac12 at^2$.)`,
        plot: {
          title: "v–t graph for u = 4 m/s, a = 2 m/s²",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 6],
          yDomain: [0, 18],
          series: [
            { label: "v = u + at", points: [[0, 4], [6, 16]] },
            { label: "v = u", points: [[0, 4], [6, 4]], dashed: true },
          ],
          annotations: [
            { x: 3, y: 2, text: "rectangle: ut" },
            { x: 4.5, y: 8, text: "triangle: ½at²" },
          ],
        },
      },
      {
        kind: "concept",
        id: "choosing-an-equation",
        title: "Choosing the right equation",
        markdown: md`Each equation leaves out exactly one of the five quantities. List what is given and what is asked; the quantity that is **neither** tells you which equation to use.

| Equation | Quantity it does not contain |
|---|---|
| $v = u + at$ | $s$ |
| $s = ut + \tfrac{1}{2}at^2$ | $v$ |
| $v^2 = u^2 + 2as$ | $t$ |
| $s = \tfrac{1}{2}(u + v)\,t$ | $a$ |
| $s = vt - \tfrac{1}{2}at^2$ | $u$ |

For example, "a car stops from 20 m/s in 40 m; find the deceleration" involves $u$, $v$, $s$ and $a$ but not $t$ — so use $v^2 = u^2 + 2as$ directly.`,
      },
      {
        kind: "example",
        id: "example-braking",
        title: "Worked example: stopping a car",
        problem: md`A car is moving at $72\ \text{km/h}$ when the driver sees an obstacle. The driver's reaction time is $0.5\ \text{s}$, after which the brakes produce a constant deceleration of $5\ \text{m/s}^2$. Find (a) the braking time, (b) the braking distance and (c) the total stopping distance.`,
        solution: md`Take the direction of motion as positive. Convert: $u = 72 \times \tfrac{5}{18} = 20\ \text{m/s}$. While braking, $a = -5\ \text{m/s}^2$ and the final velocity is $v = 0$.

**(a)** From $v = u + at$: $0 = 20 - 5t$, so $t = 4\ \text{s}$.

**(b)** From $v^2 = u^2 + 2as$ (no $t$ needed):

$$0 = 20^2 + 2(-5)s \quad\Rightarrow\quad s = \frac{400}{10} = 40\ \text{m}.$$

**(c)** During the reaction time the car still moves at constant speed: $20 \times 0.5 = 10\ \text{m}$. Total stopping distance $= 10 + 40 = 50\ \text{m}$.

Notice that the braking distance $u^2/(2|a|)$ grows as the **square** of the speed — at 144 km/h the same brakes would need 160 m.`,
      },
      {
        kind: "check",
        id: "check-doubling-speed",
        title: "Quick check",
        prompt: md`A car brakes with the same constant deceleration from two different initial speeds. If the initial speed is doubled, the braking distance (ignoring reaction time) becomes:`,
        options: [
          { id: "A", text: "the same" },
          { id: "B", text: "twice as large" },
          { id: "C", text: "four times as large" },
          { id: "D", text: "half as large" },
        ],
        correctOptionId: "C",
        explanation: md`From $0 = u^2 - 2|a|s$, the braking distance is $s = \dfrac{u^2}{2|a|}$, which is proportional to $u^2$. Doubling $u$ multiplies $s$ by $2^2 = 4$.`,
      },
      {
        kind: "concept",
        id: "nth-second",
        title: "Displacement in the nth second",
        markdown: md`"The nth second" means the interval from $t = n - 1$ to $t = n$. Its displacement is the difference of two displacements measured from $t = 0$:

$$
s_n = s(n) - s(n-1) = \left[un + \tfrac12 a n^2\right] - \left[u(n-1) + \tfrac12 a (n-1)^2\right].
$$

Simplifying,

$$
s_n = u + \frac{a}{2}(2n - 1).
$$

This looks dimensionally wrong (a velocity equated to a displacement) only because a hidden factor "$\times\, 1\ \text{s}$" multiplies the right-hand side. Like every $s$ in this lesson, $s_n$ is a **displacement**; if the velocity reverses during that second, the path length is different.`,
      },
      {
        kind: "example",
        id: "example-nth-second",
        title: "Worked example: the odd-number rule",
        problem: md`A body starts from rest and moves with a constant acceleration of $4\ \text{m/s}^2$. Find the distance it covers in the 3rd second, and show that the distances covered in successive seconds are in the ratio $1 : 3 : 5 : \dots$`,
        solution: md`With $u = 0$, $a = 4\ \text{m/s}^2$, $n = 3$:

$$s_3 = 0 + \frac{4}{2}(2 \times 3 - 1) = 2 \times 5 = 10\ \text{m}.$$

Check: $s(3) - s(2) = \tfrac12 (4)(9) - \tfrac12 (4)(4) = 18 - 8 = 10\ \text{m}$. ✓

In general, starting from rest, $s_n = \tfrac{a}{2}(2n - 1)$, so

$$s_1 : s_2 : s_3 : \dots = 1 : 3 : 5 : \dots$$

the odd numbers. (Galileo discovered this pattern experimentally with balls rolling down inclines.)`,
      },
      {
        kind: "example",
        id: "example-reversal",
        title: "Worked example: when the velocity reverses",
        problem: md`A particle moves along the $x$-axis with initial velocity $+12\ \text{m/s}$ and constant acceleration $-4\ \text{m/s}^2$. Find its displacement and the path length it covers in the first $5\ \text{s}$.`,
        solution: md`**Displacement** — the equation handles signs automatically:

$$s = ut + \tfrac12 at^2 = 12(5) + \tfrac12(-4)(25) = 60 - 50 = +10\ \text{m}.$$

**Path length** — the velocity reverses when $v = 12 - 4t = 0$, i.e. at $t = 3\ \text{s}$. Split the motion there.

- $0$ to $3\ \text{s}$: $s(3) = 12(3) - 2(9) = 18\ \text{m}$ (moving in $+x$).
- $3$ to $5\ \text{s}$: the particle comes back from $x = 18\ \text{m}$ to $x = 10\ \text{m}$, covering $8\ \text{m}$.

$$\text{path length} = 18 + 8 = 26\ \text{m}.$$

Plugging $t = 5$ into $s = ut + \tfrac12 at^2$ gives only the displacement. Whenever $u$ and $a$ have opposite signs, check whether the particle turns around within the time asked.`,
      },
      {
        kind: "check",
        id: "check-displacement-not-distance",
        title: "Concept check",
        prompt: md`For a particle with $u = +12\ \text{m/s}$ and $a = -4\ \text{m/s}^2$, the formula $s = ut + \tfrac12 at^2$ with $t = 5\ \text{s}$ gives $s = +10\ \text{m}$. This $10\ \text{m}$ is:`,
        options: [
          { id: "A", text: "the path length covered in 5 s" },
          { id: "B", text: "the displacement in 5 s" },
          { id: "C", text: "both, because the motion is along a straight line" },
          { id: "D", text: "neither; the formula does not apply after the particle turns around" },
        ],
        correctOptionId: "B",
        explanation: md`The equations of motion always give **displacement**, and they remain valid after the turn-around because the acceleration is still constant. The path length (26 m) is larger because the particle reversed at $t = 3\ \text{s}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Valid **only for constant acceleration**; split the motion into stages if $a$ changes.
- $v = u + at$, $\ s = ut + \tfrac12 at^2$, $\ v^2 = u^2 + 2as$, $\ s = \tfrac12 (u + v)t$, $\ s_n = u + \tfrac{a}{2}(2n - 1)$.
- Pick the equation that omits the quantity you neither know nor need.
- All of $u$, $v$, $a$, $s$ are signed; $s$ is displacement, not path length.
- Braking distance $= u^2 / (2|a|)$, so it scales with $u^2$; add $u \times$ (reaction time) for the total stopping distance.
- If $u$ and $a$ have opposite signs, find the turn-around time $t = -u/a$ before computing a path length.`,
      },
    ],
  },
  notes: md`## Equations of uniformly accelerated motion

### Conditions
Constant acceleration $a$ throughout the interval. Fix a positive direction; $u$, $v$, $a$, $s$ are all signed.

### The equations
$$v = u + at$$
$$s = ut + \tfrac12 at^2$$
$$v^2 = u^2 + 2as$$
$$s = \tfrac12 (u + v)\,t$$
$$s = vt - \tfrac12 at^2$$

| Equation | Omits |
|---|---|
| $v = u + at$ | $s$ |
| $s = ut + \tfrac12 at^2$ | $v$ |
| $v^2 = u^2 + 2as$ | $t$ |
| $s = \tfrac12(u + v)t$ | $a$ |
| $s = vt - \tfrac12 at^2$ | $u$ |

### Derivation in one line
The v–t graph is a straight line; its slope gives $v = u + at$ and the trapezium area under it gives $s = \tfrac12 (u + v)t$. The other equations follow by eliminating $v$ or $t$.

### Displacement in the nth second
$$s_n = u + \frac{a}{2}(2n - 1)$$
From rest: $s_1 : s_2 : s_3 : \dots = 1 : 3 : 5 : \dots$

### Stopping distance
- Braking distance from speed $u$ with deceleration magnitude $a$: $\dfrac{u^2}{2a}$ (proportional to $u^2$).
- Braking time: $\dfrac{u}{a}$.
- Total stopping distance $=$ $u \times t_{\text{reaction}} + \dfrac{u^2}{2a}$.

### Useful results
- Average velocity over any interval $=$ velocity at the **midpoint in time** of that interval.
- If $u$ and $a$ have opposite signs, the particle turns around at $t = -u/a$.

### Common mistakes
- Applying these equations when the acceleration changes.
- Treating $s$ as path length after the particle has turned around.
- Taking a deceleration as $+a$ while the velocity is also positive.
- Forgetting the reaction-time distance, which is covered at constant speed.
- Forgetting to convert km/h to m/s.`,
  practice: [
    {
      key: "phy-msl-eqm-p1",
      subtopic: "derivation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 1,
      estimatedSeconds: 45,
      type: "single_correct",
      stem: md`A train starts from rest and moves along a straight track with a uniform acceleration of $0.5\ \text{m/s}^2$. What is its speed after $40\ \text{s}$?`,
      options: [
        { id: "A", text: md`$20\ \text{m/s}$` },
        { id: "B", text: md`$80\ \text{m/s}$` },
        { id: "C", text: md`$10\ \text{m/s}$` },
        { id: "D", text: md`$400\ \text{m/s}$` },
      ],
      correct: "A",
      hints: [
        "Which equation links u, v, a and t?",
        md`Use $v = u + at$ with $u = 0$.`,
      ],
      solution: md`$$v = u + at = 0 + 0.5 \times 40 = 20\ \text{m/s}\ (= 72\ \text{km/h}).$$`,
      commonMistakes: [
        md`Choosing 400: that is the displacement $\tfrac12 at^2$ in metres, not the speed.`,
        md`Choosing 10: that halves the correct value, as if using the average velocity $\tfrac12 at$.`,
      ],
    },
    {
      key: "phy-msl-eqm-p2",
      subtopic: "stopping-distance",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      unit: "m/s²",
      stem: md`A car moving at $30\ \text{m/s}$ applies its brakes and comes to rest after travelling $75\ \text{m}$ with uniform deceleration. Find the magnitude of the deceleration, in $\text{m/s}^2$.`,
      answer: 6,
      hints: [
        "Time is neither given nor asked for. Which equation does not contain t?",
        md`Use $v^2 = u^2 + 2as$ with $v = 0$, $u = 30\ \text{m/s}$, $s = 75\ \text{m}$.`,
      ],
      solution: md`Take the direction of motion as positive:

$$0 = 30^2 + 2a(75) \quad\Rightarrow\quad a = -\frac{900}{150} = -6\ \text{m/s}^2.$$

The magnitude of the deceleration is $6\ \text{m/s}^2$. (The car stops in $t = 30/6 = 5\ \text{s}$.)`,
      commonMistakes: [md`Dropping the factor 2 in $2as$ and getting $12\ \text{m/s}^2$.`],
    },
    {
      key: "phy-msl-eqm-p3",
      subtopic: "nth-second",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 7.75,
      tolerance: 0.01,
      unit: "m",
      stem: md`A particle moving along a straight line has an initial velocity of $2.5\ \text{m/s}$ and a constant acceleration of $1.5\ \text{m/s}^2$ in the same direction. Find the distance it covers during the 4th second of its motion, in metres.`,
      hints: [
        "The 4th second is the interval from t = 3 s to t = 4 s.",
        md`Use $s_n = u + \tfrac{a}{2}(2n - 1)$ with $n = 4$, or compute $s(4) - s(3)$.`,
      ],
      solution: md`$$s_4 = u + \frac{a}{2}(2n - 1) = 2.5 + \frac{1.5}{2}(7) = 2.5 + 5.25 = 7.75\ \text{m}.$$

Check: $s(4) = 2.5(4) + \tfrac12(1.5)(16) = 22\ \text{m}$ and $s(3) = 2.5(3) + \tfrac12(1.5)(9) = 14.25\ \text{m}$, so $s_4 = 22 - 14.25 = 7.75\ \text{m}$. Since $u$ and $a$ have the same sign there is no reversal, so this displacement is also the distance.`,
      commonMistakes: [
        "Computing the distance covered in 4 seconds (22 m) instead of during the 4th second.",
        md`Using $(2n + 1)$ instead of $(2n - 1)$.`,
      ],
    },
    {
      key: "phy-msl-eqm-p4",
      subtopic: "stopping-distance",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A driver travelling at $108\ \text{km/h}$ on a straight highway spots a stalled truck ahead. Her reaction time is $0.6\ \text{s}$, and once applied, her brakes produce a constant deceleration of $6\ \text{m/s}^2$. What is the minimum distance from the truck at which she must spot it to avoid a collision?`,
      options: [
        { id: "A", text: md`$75\ \text{m}$` },
        { id: "B", text: md`$93\ \text{m}$` },
        { id: "C", text: md`$168\ \text{m}$` },
        { id: "D", text: md`$150\ \text{m}$` },
      ],
      correct: "B",
      hints: [
        md`Convert $108\ \text{km/h}$ to m/s, then split the motion into the reaction phase and the braking phase.`,
        md`Reaction phase: constant speed for $0.6\ \text{s}$. Braking phase: $s = \dfrac{u^2}{2|a|}$.`,
      ],
      solution: md`$u = 108 \times \tfrac{5}{18} = 30\ \text{m/s}$.

- Reaction distance (constant speed): $30 \times 0.6 = 18\ \text{m}$.
- Braking distance: $\dfrac{u^2}{2|a|} = \dfrac{900}{12} = 75\ \text{m}$.

Minimum distance $= 18 + 75 = 93\ \text{m}$.`,
      commonMistakes: [
        "Choosing 75 m: the distance covered during the reaction time was forgotten.",
        md`Choosing 150 m or 168 m: these use $u^2/|a|$, dropping the factor 2 in $v^2 = u^2 + 2as$.`,
      ],
    },
    {
      key: "phy-msl-eqm-p5",
      subtopic: "derivation",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`A particle moves along a straight line with a constant non-zero acceleration. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: "Its displacements in successive equal intervals of time form an arithmetic progression." },
        { id: "B", text: "If it starts from rest, its displacements in the 1st, 2nd and 3rd seconds are in the ratio 1 : 3 : 5." },
        { id: "C", text: "Its average velocity over any time interval equals its instantaneous velocity at the midpoint (in time) of that interval." },
        { id: "D", text: "Its average velocity over any time interval equals its instantaneous velocity when it is halfway (in position) between the start and end points of that interval." },
      ],
      correct: ["A", "B", "C"],
      hints: [
        md`For an interval of length $T$ starting with velocity $v_k$, the displacement is $v_k T + \tfrac12 aT^2$. How much does $v_k$ grow from one interval to the next?`,
        md`Compare $\tfrac12(v_1 + v_2)$ with the velocity at the halfway position, found from $v^2 = u^2 + 2as$.`,
      ],
      solution: md`- **A — correct.** The displacement in an interval of length $T$ starting at velocity $v_k$ is $v_k T + \tfrac12 aT^2$. The next interval starts with $v_k + aT$, so each displacement exceeds the previous one by the constant $aT^2$: an arithmetic progression.
- **B — correct.** From rest, $s_n = \tfrac{a}{2}(2n - 1)$, giving $1 : 3 : 5$.
- **C — correct.** Over an interval with end velocities $v_1$ and $v_2$, the average velocity is $\tfrac12(v_1 + v_2)$, and since $v$ changes linearly with time this is exactly the velocity at the middle instant.
- **D — incorrect.** At the halfway position, $v_{\text{mid}}^2 = \tfrac12(v_1^2 + v_2^2)$ (from $v^2 = u^2 + 2as$ applied to each half). This equals $\left[\tfrac12(v_1 + v_2)\right]^2$ only if $v_1 = v_2$, which would mean zero acceleration. For example, from rest to $10\ \text{m/s}$: average velocity $5\ \text{m/s}$, but velocity at the halfway point $\sqrt{50} \approx 7.07\ \text{m/s}$.`,
      commonMistakes: [
        "Marking D: the particle passes the halfway position after the halfway instant (when speeding up), so its velocity there is larger than the average.",
      ],
    },
    {
      key: "phy-msl-eqm-p6",
      subtopic: "sign-convention",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 240,
      type: "numerical",
      answer: 1.67,
      tolerance: 0.01,
      unit: "m/s²",
      stem: md`A car moving along a straight road with constant acceleration passes three marker posts A, B and C in that order, with $AB = BC = 50\ \text{m}$. It takes $5\ \text{s}$ to go from A to B and $3\ \text{s}$ to go from B to C. Find its acceleration in $\text{m/s}^2$, correct to two decimal places.`,
      hints: [
        md`Let $u$ be the velocity at A. Write $s = ut + \tfrac12 at^2$ for A to B, and again for A to C.`,
        md`A to B: $50 = 5u + 12.5a$. A to C: $100 = 8u + 32a$. Solve the two equations simultaneously.`,
      ],
      solution: md`Let the velocity at A be $u$ and the acceleration $a$. Measuring everything from A:

- A to B ($s = 50\ \text{m}$, $t = 5\ \text{s}$): $\ 50 = 5u + \tfrac12 a(25) = 5u + 12.5a$.
- A to C ($s = 100\ \text{m}$, $t = 8\ \text{s}$): $\ 100 = 8u + \tfrac12 a(64) = 8u + 32a$.

From the first equation, $u = 10 - 2.5a$. Substituting into the second:

$$100 = 8(10 - 2.5a) + 32a = 80 + 12a \quad\Rightarrow\quad a = \frac{20}{12} = \frac{5}{3} \approx 1.67\ \text{m/s}^2.$$

Then $u = 10 - 2.5 \times \tfrac53 \approx 5.83\ \text{m/s}$.

**Shortcut:** average velocity over an interval equals the velocity at its middle instant. So the velocity at $t = 2.5\ \text{s}$ is $50/5 = 10\ \text{m/s}$ and at $t = 6.5\ \text{s}$ is $50/3\ \text{m/s}$. Hence

$$a = \frac{50/3 - 10}{6.5 - 2.5} = \frac{20/3}{4} = \frac{5}{3}\ \text{m/s}^2.$$`,
      alternativeSolution: md`Use the mean-velocity property: the average velocity on AB ($10\ \text{m/s}$) is the instantaneous velocity at $t = 2.5\ \text{s}$, and the average on BC ($\tfrac{50}{3}\ \text{m/s}$) is the velocity at $t = 5 + 1.5 = 6.5\ \text{s}$. The acceleration is the change in velocity over these $4\ \text{s}$: $a = \dfrac{50/3 - 10}{4} = \dfrac{5}{3} \approx 1.67\ \text{m/s}^2$.`,
      commonMistakes: [
        md`Writing the B to C equation with $u$ (the velocity at A) as its initial velocity; the car is moving faster at B.`,
        md`Dividing the change in average velocities by the full $8\ \text{s}$ instead of the $4\ \text{s}$ between the midpoints of the two intervals.`,
      ],
    },
  ],
};
