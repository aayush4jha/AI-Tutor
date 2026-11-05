import { md, type TopicContent } from "../../../types";

export const acceleration: TopicContent = {
  slug: "acceleration",
  name: "Acceleration",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Uniform and non-uniform motion, ... uniformly accelerated motion, velocity-time, position-time graph",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["speed-and-velocity"],
  subtopics: [
    { slug: "average-acceleration", name: "Average acceleration" },
    { slug: "instantaneous-acceleration", name: "Instantaneous acceleration and the v–t graph" },
    { slug: "speeding-up-or-slowing-down", name: "Speeding up or slowing down" },
  ],
  objectives: [
    "Compute average acceleration from velocity data, with the correct sign and units.",
    "Interpret instantaneous acceleration as dv/dt and as the slope of the velocity–time graph.",
    "Decide whether an object is speeding up or slowing down from the signs of its velocity and acceleration.",
    "Explain why zero velocity at an instant does not imply zero acceleration, and vice versa.",
  ],
  misconceptions: [
    "Believing negative acceleration always means slowing down: an object moving in the negative direction with negative acceleration is speeding up.",
    "Assuming an object with zero velocity has zero acceleration: a ball at the top of its flight has zero velocity but is still accelerating downward.",
    "Thinking acceleration always points along the direction of motion: during braking it points opposite to the velocity.",
    "Equating a large velocity with a large acceleration: a car cruising at a steady 100 km/h has zero acceleration.",
  ],
  keyFormulas: [
    { latex: String.raw`a_{\text{avg}} = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{t_f - t_i}`, description: "Average acceleration over an interval" },
    { latex: String.raw`a = \frac{dv}{dt} = \frac{d^2x}{dt^2}`, description: "Instantaneous acceleration: slope of the v–t graph" },
    { latex: String.raw`a\,v > 0`, description: "Speeding up (velocity and acceleration have the same sign)" },
    { latex: String.raw`a\,v < 0`, description: "Slowing down (velocity and acceleration have opposite signs)" },
  ],
  lesson: {
    title: "Acceleration",
    overview: md`Velocity tells you how fast position changes; **acceleration** tells you how fast *velocity* changes. In this lesson you will compute average and instantaneous acceleration, read acceleration off a velocity–time graph, and learn the one rule that settles every "is it speeding up or slowing down?" question: compare the signs of $v$ and $a$.`,
    sections: [
      {
        kind: "concept",
        id: "average-acceleration",
        title: "Average acceleration",
        markdown: md`If the velocity changes from $v_i$ to $v_f$ during a time interval $\Delta t$, the **average acceleration** over that interval is

$$
a_{\text{avg}} = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{t_f - t_i}.
$$

- Its SI unit is $\text{m/s}^2$ (metres per second, per second).
- It is **signed**: in one dimension the sign gives its direction along the chosen axis.
- Always convert velocities to consistent units first. A change from $18\ \text{km/h}$ to $54\ \text{km/h}$ is a change from $5\ \text{m/s}$ to $15\ \text{m/s}$.

Velocity is signed, so a change of *direction* is also a change of velocity. A ball hitting a wall at $12\ \text{m/s}$ and rebounding at $8\ \text{m/s}$ has $\Delta v = (-8) - (+12) = -20\ \text{m/s}$, not $-4\ \text{m/s}$.`,
      },
      {
        kind: "concept",
        id: "instantaneous-acceleration",
        title: "Instantaneous acceleration: the slope of the v–t graph",
        markdown: md`Shrinking the interval gives the **instantaneous acceleration**:

$$
a = \lim_{\Delta t \to 0}\frac{\Delta v}{\Delta t} = \frac{dv}{dt} = \frac{d^2 x}{dt^2}.
$$

Just as velocity is the slope of the x–t graph, **acceleration is the slope of the v–t graph**:

- a rising v–t graph means $a > 0$, a falling one means $a < 0$;
- a horizontal v–t graph means $a = 0$ (constant velocity);
- a straight-line v–t graph means **constant acceleration** — the case studied in the next lesson.

On an x–t graph, acceleration shows up as **curvature**: the graph bends upward (concave up) where $a > 0$ and downward where $a < 0$.`,
      },
      {
        kind: "example",
        id: "example-vt-graph",
        title: "Worked example: reading acceleration from a v–t graph",
        problem: md`A metro train moves along a straight track. Its velocity–time graph is shown: it starts from rest, reaches $12\ \text{m/s}$ at $t = 4\ \text{s}$, runs at that speed until $t = 10\ \text{s}$, and then brakes uniformly to rest at $t = 14\ \text{s}$. Find the acceleration in each of the three stages.`,
        solution: md`Each stage is a straight segment, so its slope is the (constant) acceleration in that stage.

**0 to 4 s:** $a = \dfrac{12 - 0}{4 - 0} = +3\ \text{m/s}^2$ (speeding up).

**4 to 10 s:** $a = \dfrac{12 - 12}{10 - 4} = 0$ (constant velocity).

**10 to 14 s:** $a = \dfrac{0 - 12}{14 - 10} = -3\ \text{m/s}^2$ (slowing down; velocity positive, acceleration negative).

The average acceleration over the whole 14 s is $\dfrac{0 - 0}{14} = 0$, even though the train accelerated and decelerated — another reminder that averages hide detail.`,
        plot: {
          title: "Velocity of the metro train",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 14],
          yDomain: [0, 15],
          series: [{ label: "v(t)", points: [[0, 0], [4, 12], [10, 12], [14, 0]] }],
          annotations: [
            { x: 2, y: 6, text: "slope +3" },
            { x: 7, y: 12, text: "slope 0" },
            { x: 12, y: 6, text: "slope −3" },
          ],
        },
      },
      {
        kind: "concept",
        id: "speeding-up-slowing-down",
        title: "Speeding up or slowing down? Compare signs",
        markdown: md`The sign of $a$ alone does **not** tell you whether an object is speeding up. What matters is whether $a$ points *with* or *against* the velocity:

| Velocity $v$ | Acceleration $a$ | Speed is… |
|---|---|---|
| $+$ | $+$ | increasing |
| $-$ | $-$ | increasing |
| $+$ | $-$ | decreasing |
| $-$ | $+$ | decreasing |

In short:

$$
a\,v > 0 \ \Rightarrow\ \text{speeding up}, \qquad a\,v < 0 \ \Rightarrow\ \text{slowing down}.
$$

The word "deceleration" in everyday language means slowing down; in physics, prefer to state the sign of $a$ relative to $v$.`,
      },
      {
        kind: "check",
        id: "check-sign-rule",
        title: "Quick check",
        prompt: md`A car is moving in the $-x$ direction, and its acceleration is $+2\ \text{m/s}^2$. At this instant the car is:`,
        options: [
          { id: "A", text: "speeding up" },
          { id: "B", text: "slowing down" },
          { id: "C", text: "moving at constant speed" },
          { id: "D", text: "cannot be determined from this information" },
        ],
        correctOptionId: "B",
        explanation: md`The velocity is negative and the acceleration is positive, so $a\,v < 0$: the acceleration opposes the motion and the car is slowing down.`,
      },
      {
        kind: "concept",
        id: "zero-velocity-zero-acceleration",
        title: "Zero velocity does not mean zero acceleration",
        markdown: md`Velocity and acceleration are **independent** at any instant:

- **$v = 0$, $a \neq 0$.** A ball thrown straight up stops for an instant at the top, yet gravity keeps accelerating it downward at $g$. If $a$ were zero there, the ball would stay at the top forever.
- **$v \neq 0$, $a = 0$.** A car cruising at a steady $72\ \text{km/h}$ on a straight road has a large velocity and zero acceleration.

A velocity that passes through zero while $a \neq 0$ means the object **reverses direction** at that instant.`,
      },
      {
        kind: "example",
        id: "example-velocity-table",
        title: "Worked example: velocity data and a reversal",
        problem: md`A particle moves along the $x$-axis. Its velocity is measured at three instants:

| $t$ (s) | 0 | 2 | 5 |
|---|---|---|---|
| $v$ (m/s) | 8 | 2 | $-7$ |

(a) Find the average acceleration from $t = 0$ to $t = 5\ \text{s}$. (b) Given that the acceleration is constant, find when the particle momentarily stops, and describe its motion before and after.`,
        solution: md`**(a)** $$a_{\text{avg}} = \frac{-7 - 8}{5 - 0} = -3\ \text{m/s}^2.$$

Check consistency with constant acceleration: from 0 to 2 s, $\dfrac{2 - 8}{2} = -3\ \text{m/s}^2$; from 2 to 5 s, $\dfrac{-7 - 2}{3} = -3\ \text{m/s}^2$. ✓

**(b)** With constant $a = -3\ \text{m/s}^2$, $v = 8 - 3t$. Setting $v = 0$:

$$t = \frac{8}{3} \approx 2.67\ \text{s}.$$

- For $t < 8/3\ \text{s}$: $v > 0$, $a < 0$, so the particle moves in $+x$ and **slows down**.
- For $t > 8/3\ \text{s}$: $v < 0$, $a < 0$, so it moves in $-x$ and **speeds up**.

The acceleration never changed, yet the particle went from slowing down to speeding up — because the *velocity* changed sign.`,
      },
      {
        kind: "check",
        id: "check-vt-slope",
        title: "Concept check",
        prompt: md`Which feature of a velocity–time graph gives the instantaneous acceleration?`,
        options: [
          { id: "A", text: "The area under the graph" },
          { id: "B", text: "The slope of the tangent to the graph" },
          { id: "C", text: "The intercept on the velocity axis" },
          { id: "D", text: "The length of the curve" },
        ],
        correctOptionId: "B",
        explanation: md`Acceleration is $dv/dt$, which is the slope of the tangent to the v–t graph. The area under a v–t graph gives the displacement (you will use this in the graphs lesson), and the velocity-axis intercept is the initial velocity.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Average acceleration** $a_{\text{avg}} = \Delta v / \Delta t$; remember that a reversal of direction changes the sign of $v$.
- **Instantaneous acceleration** $a = dv/dt = d^2x/dt^2$ is the slope of the v–t graph (and the curvature of the x–t graph).
- **Speeding up** when $a\,v > 0$, **slowing down** when $a\,v < 0$ — the sign of $a$ alone is not enough.
- $v = 0$ does not imply $a = 0$, and $a = 0$ does not imply $v = 0$.
- If $v$ passes through zero while $a \neq 0$, the object reverses direction.`,
      },
    ],
  },
  notes: md`## Acceleration

### Definitions
$$a_{\text{avg}} = \frac{\Delta v}{\Delta t}, \qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$$
- SI unit: $\text{m/s}^2$. Acceleration is signed in one dimension.
- A change of direction is a change of velocity: rebounding from $+u$ to $-u'$ gives $\Delta v = -(u + u')$.

### Graphs
- Slope of the **v–t** graph $=$ acceleration.
- Straight v–t line $\Rightarrow$ constant acceleration; horizontal v–t line $\Rightarrow$ $a = 0$.
- On the **x–t** graph, $a > 0$ shows as upward curvature (concave up) and $a < 0$ as downward curvature.

### Speeding up or slowing down
| $v$ | $a$ | Speed |
|---|---|---|
| $+$ | $+$ | increases |
| $-$ | $-$ | increases |
| $+$ | $-$ | decreases |
| $-$ | $+$ | decreases |

Rule: $a\,v > 0$ means speeding up; $a\,v < 0$ means slowing down.

### Independence of v and a
- $v = 0$ with $a \neq 0$: momentary rest at a turning point (top of a vertical throw).
- $v \neq 0$ with $a = 0$: uniform motion.

### Common mistakes
- Saying "negative acceleration means slowing down" without checking the sign of $v$.
- Forgetting the sign change on rebound: $\Delta v$ is the *sum* of the speeds, not their difference.
- Mixing km/h with seconds; convert to m/s first ($1\ \text{km/h} = \tfrac{5}{18}\ \text{m/s}$).
- Setting $a = 0$ at a turning point.`,
  practice: [
    {
      key: "phy-msl-acc-p1",
      subtopic: "average-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 1,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A scooter moving along a straight road speeds up from $18\ \text{km/h}$ to $54\ \text{km/h}$ in $5\ \text{s}$. What is its average acceleration?`,
      options: [
        { id: "A", text: md`$2\ \text{m/s}^2$` },
        { id: "B", text: md`$7.2\ \text{m/s}^2$` },
        { id: "C", text: md`$0.5\ \text{m/s}^2$` },
        { id: "D", text: md`$10\ \text{m/s}^2$` },
      ],
      correct: "A",
      hints: [
        md`Convert both speeds to m/s first: multiply km/h by $\tfrac{5}{18}$.`,
        md`$18\ \text{km/h} = 5\ \text{m/s}$ and $54\ \text{km/h} = 15\ \text{m/s}$.`,
      ],
      solution: md`$$a_{\text{avg}} = \frac{15 - 5}{5} = 2\ \text{m/s}^2.$$`,
      commonMistakes: [
        md`Choosing 7.2: that is $(54 - 18)/5$ in km/h per second — the units were never converted.`,
        "Choosing 10: that is the change in velocity in m/s, not divided by the time.",
      ],
    },
    {
      key: "phy-msl-acc-p2",
      subtopic: "speeding-up-or-slowing-down",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`At a certain instant a particle moving along the $x$-axis has velocity $-4\ \text{m/s}$ and acceleration $-2\ \text{m/s}^2$. At that instant the particle is:`,
      options: [
        { id: "A", text: md`slowing down and moving in the $-x$ direction` },
        { id: "B", text: md`speeding up and moving in the $-x$ direction` },
        { id: "C", text: md`speeding up and moving in the $+x$ direction` },
        { id: "D", text: "momentarily at rest" },
      ],
      correct: "B",
      hints: [
        "The sign of the velocity gives the direction of motion.",
        md`Compare the signs of $v$ and $a$: is $a\,v$ positive or negative?`,
      ],
      solution: md`The velocity is negative, so the particle moves in the $-x$ direction. Since $a\,v = (-2)(-4) > 0$, the acceleration points along the motion and the particle is **speeding up**.`,
      commonMistakes: ["Choosing A because the acceleration is negative: the acceleration has the same sign as the velocity, so the speed increases."],
    },
    {
      key: "phy-msl-acc-p3",
      subtopic: "average-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      unit: "m/s²",
      stem: md`A ball travelling at $12\ \text{m/s}$ strikes a wall head-on and rebounds along the same line at $8\ \text{m/s}$. The ball is in contact with the wall for $0.05\ \text{s}$. Find the magnitude of its average acceleration during the contact, in $\text{m/s}^2$.`,
      answer: 400,
      hints: [
        "Choose the direction towards the wall as positive. What are the initial and final velocities?",
        md`$\Delta v = (-8) - (+12)$. Divide by the contact time.`,
      ],
      solution: md`Take the direction towards the wall as positive: $v_i = +12\ \text{m/s}$, $v_f = -8\ \text{m/s}$.

$$a_{\text{avg}} = \frac{-8 - 12}{0.05} = \frac{-20}{0.05} = -400\ \text{m/s}^2.$$

The magnitude is $400\ \text{m/s}^2$, directed away from the wall.`,
      commonMistakes: [
        md`Using the difference of speeds, $12 - 8 = 4\ \text{m/s}$, which gives 80 m/s² — the reversal of direction was ignored.`,
      ],
    },
    {
      key: "phy-msl-acc-p4",
      subtopic: "instantaneous-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "m/s",
      stem: md`The velocity of a particle moving along a straight line is $v = 3t^2 - 12t + 5$, where $v$ is in m/s and $t$ in s. Find the **speed** of the particle at the instant its acceleration is zero, in m/s.`,
      answer: 7,
      hints: [
        md`Acceleration is $a = dv/dt$. Find when it is zero.`,
        md`$a = 6t - 12 = 0$ at $t = 2\ \text{s}$. Evaluate $v(2)$ and take its magnitude.`,
      ],
      solution: md`$$a = \frac{dv}{dt} = 6t - 12.$$

Setting $a = 0$ gives $t = 2\ \text{s}$. Then

$$v(2) = 3(4) - 12(2) + 5 = -7\ \text{m/s}.$$

The speed is $|v| = 7\ \text{m/s}$. (At this instant the velocity is at its minimum value, $-7\ \text{m/s}$.)`,
      commonMistakes: [
        "Reporting −7: speed is the magnitude of velocity.",
        md`Setting $v = 0$ instead of $a = 0$.`,
      ],
    },
    {
      key: "phy-msl-acc-p5",
      subtopic: "speeding-up-or-slowing-down",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "multiple_correct",
      stem: md`For a particle moving along the $x$-axis, which of the following statements is/are **always** true?`,
      options: [
        { id: "A", text: "If the velocity and acceleration have opposite signs, the speed is decreasing." },
        { id: "B", text: "If the acceleration is negative, the particle is slowing down." },
        { id: "C", text: "The particle can have zero velocity and non-zero acceleration at the same instant." },
        { id: "D", text: "If the acceleration is zero at an instant, the velocity is zero at that instant." },
      ],
      correct: ["A", "C"],
      hints: [
        md`Use the rule: speeding up when $a\,v > 0$, slowing down when $a\,v < 0$.`,
        "Think of a ball at the top of a vertical throw, and of a car cruising at constant speed.",
      ],
      solution: md`- **A — true.** Opposite signs mean $a\,v < 0$: the acceleration opposes the motion, so the speed decreases.
- **B — false.** A particle moving in the $-x$ direction with negative acceleration is speeding up.
- **C — true.** At the top of a vertical throw, $v = 0$ but $a = -g$.
- **D — false.** A car moving at a steady velocity has $a = 0$ but $v \neq 0$.`,
      commonMistakes: ["Marking B: the sign of the acceleration alone cannot tell you whether the speed increases."],
    },
    {
      key: "phy-msl-acc-p6",
      subtopic: "speeding-up-or-slowing-down",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 3.5,
      tolerance: 0.01,
      unit: "s",
      stem: md`A particle moves along the $x$-axis with a constant acceleration of $-4\ \text{m/s}^2$. At $t = 0$ its velocity is $+10\ \text{m/s}$. For how many seconds during the interval $0 \le t \le 6\ \text{s}$ is the particle **speeding up**?`,
      hints: [
        md`Write $v(t)$ and find when it changes sign.`,
        md`The particle speeds up when $v$ and $a$ have the same sign, i.e. when $v < 0$.`,
      ],
      solution: md`With constant acceleration, $v = 10 - 4t$, which is zero at $t = 2.5\ \text{s}$.

- For $0 \le t < 2.5\ \text{s}$: $v > 0$, $a < 0$, so $a\,v < 0$ — **slowing down**.
- For $2.5 < t \le 6\ \text{s}$: $v < 0$, $a < 0$, so $a\,v > 0$ — **speeding up**.

The particle speeds up for $6 - 2.5 = 3.5\ \text{s}$.`,
      commonMistakes: [
        "Answering 0 s because the acceleration is negative throughout.",
        "Answering 2.5 s: that is the duration of the slowing-down phase.",
      ],
    },
  ],
};
