import { md, type TopicContent } from "../../../types";

export const variableAcceleration: TopicContent = {
  slug: "variable-acceleration",
  name: "Non-uniform Acceleration (Calculus Methods)",
  difficulty: 4,
  estimatedMinutes: 65,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Uniform and non-uniform motion, average speed and instantaneous velocity",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["equations-of-motion", "motion-graphs"],
  subtopics: [
    { slug: "differentiating-position", name: "Velocity and acceleration from x(t)" },
    { slug: "integrating-acceleration", name: "Velocity and position from a(t)" },
    { slug: "acceleration-of-v-or-x", name: "Acceleration as a function of v or x" },
    { slug: "turning-points", name: "Turning points and distance" },
  ],
  objectives: [
    "Differentiate a given position function to obtain velocity and acceleration at any instant.",
    "Integrate a time-dependent acceleration, using initial conditions to fix the constants.",
    "Choose between the forms $a = dv/dt$ and $a = v\\,dv/dx$ when acceleration depends on velocity or position, and integrate them.",
    "Find turning points from $v = 0$ and compute the distance travelled when the velocity changes sign.",
  ],
  misconceptions: [
    "Applying $v = u + at$ or $s = ut + \\tfrac12 at^2$ when the acceleration is not constant.",
    "Dropping the constant of integration, which silently assumes the body starts from rest at the origin.",
    "Computing distance as $x(t_2) - x(t_1)$ even when the velocity changes sign in between.",
    "Believing that a body whose acceleration is proportional to $-v$ stops after a finite time: its speed only approaches zero.",
  ],
  keyFormulas: [
    { latex: String.raw`v = \frac{dx}{dt},\qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}`, description: "Velocity and acceleration from position" },
    { latex: String.raw`v(t) = v_0 + \int_0^t a\,dt,\qquad x(t) = x_0 + \int_0^t v\,dt`, description: "Integrating acceleration with initial conditions" },
    { latex: String.raw`a = v\,\frac{dv}{dx}`, description: "Use when acceleration depends on position, or when distance (not time) is asked" },
    { latex: String.raw`s = \int_{t_1}^{t_2} |v|\,dt`, description: "Distance: split the interval at every zero of v" },
  ],
  lesson: {
    title: "Non-uniform Acceleration",
    overview: md`The equations $v = u + at$ and $s = ut + \tfrac12 at^2$ only work when the acceleration is constant. Real motion — a car easing off the accelerator, a boat coasting against water resistance, a particle in a varying force field — rarely is. In this lesson you will use calculus to handle **any** acceleration: differentiate to go from position to acceleration, integrate (with initial conditions) to go back, and use the clever form $a = v\,dv/dx$ when acceleration depends on velocity or position. These are favourite JEE Advanced tools.`,
    sections: [
      {
        kind: "concept",
        id: "differentiating-position",
        title: "From position to velocity and acceleration",
        markdown: md`If the position of a particle is known as a function of time, differentiate:

$$
v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^2 x}{dt^2}.
$$

For polynomial positions you only need the power rule, $\dfrac{d}{dt}\left(t^n\right) = n t^{n-1}$.

Useful facts:

- The particle is **momentarily at rest** where $v = 0$. If $v$ changes sign there, it is a **turning point**.
- The velocity is extreme (maximum or minimum) where $a = 0$.
- If $a$ depends on $t$, the motion is not uniformly accelerated, and the constant-acceleration equations must not be used.`,
      },
      {
        kind: "example",
        id: "example-cubic-position",
        title: "Worked example: a cubic position function",
        problem: md`The position of a particle is $x = 2t^3 - 9t^2 + 12t + 1$, with $x$ in metres and $t$ in seconds. Find (a) its velocity and acceleration as functions of time, (b) the instants and positions at which it is momentarily at rest, and (c) the instant at which its acceleration is zero.`,
        solution: md`**(a)**

$$v = \frac{dx}{dt} = 6t^2 - 18t + 12 = 6(t - 1)(t - 2),$$

$$a = \frac{dv}{dt} = 12t - 18.$$

**(b)** $v = 0$ at $t = 1\ \text{s}$ and $t = 2\ \text{s}$. Positions: $x(1) = 2 - 9 + 12 + 1 = 6\ \text{m}$ and $x(2) = 16 - 36 + 24 + 1 = 5\ \text{m}$. The sign of $v$ changes at both instants, so both are turning points: the particle moves forward to $x = 6\ \text{m}$, back to $x = 5\ \text{m}$, and then forward again.

**(c)** $a = 0$ at $t = 1.5\ \text{s}$ — exactly where the velocity is most negative ($v = -1.5\ \text{m/s}$).`,
      },
      {
        kind: "concept",
        id: "integrating-acceleration",
        title: "From acceleration back to velocity and position",
        markdown: md`If the acceleration is given as a function of time, integrate — and use the **initial conditions** to fix the constants:

$$
v(t) = v_0 + \int_0^t a(t')\,dt', \qquad x(t) = x_0 + \int_0^t v(t')\,dt'.
$$

Writing the integrals with limits like this builds the initial values in automatically, so you cannot forget the constant of integration.

The constant-acceleration equations are just the special case $a = \text{constant}$: then $v = v_0 + at$ and $x = x_0 + v_0 t + \tfrac12 a t^2$.`,
      },
      {
        kind: "example",
        id: "example-integrate-acceleration",
        title: "Worked example: acceleration that decreases with time",
        problem: md`A particle starts from rest at the origin. Its acceleration is $a = (4 - 2t)\ \text{m/s}^2$. Find (a) its maximum velocity, and (b) its position when it next comes to rest.`,
        solution: md`Integrate with $v(0) = 0$ and $x(0) = 0$:

$$v = \int_0^t (4 - 2t')\,dt' = 4t - t^2, \qquad x = \int_0^t (4t' - t'^2)\,dt' = 2t^2 - \frac{t^3}{3}.$$

**(a)** The velocity is maximum when $a = 0$, i.e. at $t = 2\ \text{s}$: $v_{\max} = 8 - 4 = 4\ \text{m/s}$.

**(b)** $v = t(4 - t) = 0$ again at $t = 4\ \text{s}$:

$$x(4) = 2(16) - \frac{64}{3} = \frac{32}{3} \approx 10.67\ \text{m}.$$

Using $s = ut + \tfrac12 at^2$ here would be wrong, because $a$ is not constant.`,
      },
      {
        kind: "check",
        id: "check-acceleration-instant",
        title: "Quick check",
        prompt: md`The position of a particle is $x = 3t^2 - t^3$ (SI units). What is its acceleration at $t = 1\ \text{s}$?`,
        options: [
          { id: "A", text: md`$0$` },
          { id: "B", text: md`$3\ \text{m/s}^2$` },
          { id: "C", text: md`$6\ \text{m/s}^2$` },
          { id: "D", text: md`$-6\ \text{m/s}^2$` },
        ],
        correctOptionId: "A",
        explanation: md`$v = 6t - 3t^2$ and $a = 6 - 6t$, so $a(1) = 0$. (The value $3$ is the velocity at $t = 1\ \text{s}$, and $6\ \text{m/s}^2$ is the acceleration at $t = 0$.)`,
      },
      {
        kind: "concept",
        id: "acceleration-of-v-or-x",
        title: "When acceleration depends on velocity or position",
        markdown: md`Sometimes the acceleration is given as a function of **velocity** (for example, a resistive force) or of **position** (for example, a spring). Separate the variables using one of two forms:

$$
a = \frac{dv}{dt} \quad\Longrightarrow\quad dt = \frac{dv}{a(v)},
$$

$$
a = \frac{dv}{dt} = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx} \quad\Longrightarrow\quad v\,dv = a\,dx .
$$

How to choose:

- The question asks about **time**, and $a$ depends on $v$: use $a = dv/dt$.
- The question asks about **distance or position**, or $a$ depends on $x$: use $a = v\,dv/dx$.`,
      },
      {
        kind: "example",
        id: "example-resistive-motion",
        title: "Worked example: coasting against resistance",
        problem: md`A motorboat moving at $10\ \text{m/s}$ switches off its engine. The water then gives it an acceleration $a = -2v$ (SI units). Find (a) its speed as a function of time, (b) the total distance it travels after the engine is switched off, and (c) its speed after it has travelled $3\ \text{m}$.`,
        solution: md`**(a)** Time is involved, so use $a = dv/dt$:

$$\frac{dv}{dt} = -2v \;\Rightarrow\; \int_{10}^{v} \frac{dv}{v} = -2\int_0^t dt \;\Rightarrow\; v = 10\,e^{-2t}.$$

The speed approaches zero but never reaches it in finite time.

**(b), (c)** Distance is involved, so use $a = v\,dv/dx$:

$$v\,\frac{dv}{dx} = -2v \;\Rightarrow\; \frac{dv}{dx} = -2 \;\Rightarrow\; v = 10 - 2x.$$

The speed falls to zero as $x \to 5\ \text{m}$, so the boat travels a total of $5\ \text{m}$. After $3\ \text{m}$: $v = 10 - 6 = 4\ \text{m/s}$.

A finite distance covered in an infinite time is perfectly consistent: the boat gets ever slower as it approaches $x = 5\ \text{m}$.`,
        plot: {
          title: "Speed of the coasting boat: v = 10 e^(−2t)",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 3],
          yDomain: [0, 10],
          series: [{ label: "v(t)", expr: "10*exp(-2*x)" }],
        },
      },
      {
        kind: "concept",
        id: "turning-points",
        title: "Turning points and distance travelled",
        markdown: md`Distance is $s = \int |v|\,dt$. In practice:

1. Solve $v = 0$ to find the turning points in the interval.
2. Evaluate $x$ at the start, at each turning point and at the end.
3. Add the magnitudes of the changes in $x$ between consecutive points.

Take $x = 6t - t^2$. Then $v = 6 - 2t$, which is zero at $t = 3\ \text{s}$, where $x = 9\ \text{m}$. From $t = 0$ to $t = 5\ \text{s}$ the particle moves out to $9\ \text{m}$ and back to $x(5) = 5\ \text{m}$:

$$s = |9 - 0| + |5 - 9| = 13\ \text{m}, \qquad \Delta x = 5\ \text{m}.$$`,
        plot: {
          title: "x = 6t − t²: the particle turns back at t = 3 s",
          xLabel: "t (s)",
          yLabel: "x (m)",
          xDomain: [0, 6],
          yDomain: [0, 10],
          series: [{ label: "x(t)", expr: "6*x - x^2" }],
          annotations: [
            { x: 3, y: 9, text: "turning point, v = 0" },
            { x: 5, y: 5, text: "x(5) = 5 m" },
          ],
        },
      },
      {
        kind: "check",
        id: "check-distance",
        title: "Concept check",
        prompt: md`A particle moves with $x = 6t - t^2$ (SI units). What distance does it travel from $t = 0$ to $t = 5\ \text{s}$?`,
        options: [
          { id: "A", text: md`$5\ \text{m}$` },
          { id: "B", text: md`$9\ \text{m}$` },
          { id: "C", text: md`$13\ \text{m}$` },
          { id: "D", text: md`$18\ \text{m}$` },
        ],
        correctOptionId: "C",
        explanation: md`The particle turns at $t = 3\ \text{s}$ ($x = 9\ \text{m}$), then comes back to $x = 5\ \text{m}$. Distance $= 9 + 4 = 13\ \text{m}$. The value $5\ \text{m}$ is the displacement.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Differentiate position to get velocity and acceleration: $v = dx/dt$, $a = dv/dt$.
- Integrate acceleration with limits so the initial conditions are built in.
- If $a$ depends on $v$ and time is asked, use $a = dv/dt$; if distance is asked or $a$ depends on $x$, use $a = v\,dv/dx$.
- For distance, split the interval at every zero of $v$ and add magnitudes.
- Never use the constant-acceleration equations when the acceleration varies.`,
      },
    ],
  },
  notes: md`## Non-uniform acceleration

### Differentiation
$$v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$$
- $v = 0$: momentarily at rest; a turning point if $v$ changes sign.
- $a = 0$: velocity is at an extreme value.

### Integration with initial conditions
$$v(t) = v_0 + \int_0^t a\,dt, \qquad x(t) = x_0 + \int_0^t v\,dt$$
Constant acceleration is the special case giving $v = v_0 + at$ and $x = x_0 + v_0 t + \tfrac12 at^2$.

### Acceleration depending on velocity or position
- $a = \dfrac{dv}{dt}$ gives $dt = \dfrac{dv}{a(v)}$ — use for time.
- $a = v\dfrac{dv}{dx}$ gives $v\,dv = a\,dx$ — use for distance, or when $a = a(x)$.

### Standard results
- $a = -kv$ with initial speed $v_0$: $v = v_0 e^{-kt}$, $v = v_0 - kx$, total distance $v_0/k$ (approached as $t \to \infty$).
- $a = -kv^2$: $v = v_0 e^{-kx}$ and $\dfrac{1}{v} = \dfrac{1}{v_0} + kt$.

### Distance when the velocity changes sign
Find all zeros of $v$ in the interval, evaluate $x$ there, and add the magnitudes of the successive changes in $x$.

### Common mistakes
- Using the constant-acceleration equations when $a$ varies.
- Forgetting the constant of integration (initial velocity or position).
- Taking $x(t_2) - x(t_1)$ as the distance when the particle turns back in between.
- Using $a = dv/dt$ when $a$ depends on $x$ — the variables cannot be separated that way.`,
  practice: [
    {
      key: "phy-msl-var-p1",
      subtopic: "differentiating-position",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The position of a particle moving along the $x$-axis is $x = 4t^2 - t^3$, where $x$ is in metres and $t$ in seconds. What is its acceleration at $t = 2\ \text{s}$?`,
      options: [
        { id: "A", text: md`$-4\ \text{m/s}^2$` },
        { id: "B", text: md`$4\ \text{m/s}^2$` },
        { id: "C", text: md`$8\ \text{m/s}^2$` },
        { id: "D", text: md`$0$` },
      ],
      correct: "A",
      hints: [
        "Differentiate twice with respect to time.",
        md`$v = 8t - 3t^2$, so $a = 8 - 6t$.`,
      ],
      solution: md`$$v = \frac{dx}{dt} = 8t - 3t^2, \qquad a = \frac{dv}{dt} = 8 - 6t.$$

At $t = 2\ \text{s}$: $a = 8 - 12 = -4\ \text{m/s}^2$.`,
      commonMistakes: [
        md`Reporting the velocity at $t = 2\ \text{s}$, which is $4\ \text{m/s}$.`,
        md`Reporting the acceleration at $t = 0$, which is $8\ \text{m/s}^2$.`,
      ],
    },
    {
      key: "phy-msl-var-p2",
      subtopic: "turning-points",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      unit: "m",
      stem: md`A particle moves along the $x$-axis with $x = t^3 - 6t^2 + 9t$, where $x$ is in metres and $t$ in seconds. Find the total distance it travels from $t = 0$ to $t = 4\ \text{s}$, in metres.`,
      answer: 12,
      hints: [
        md`Find when the velocity $v = 3t^2 - 12t + 9$ is zero.`,
        md`Evaluate $x$ at $t = 0, 1, 3, 4\ \text{s}$ and add the magnitudes of the changes.`,
      ],
      solution: md`$$v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3),$$

so the particle turns at $t = 1\ \text{s}$ and $t = 3\ \text{s}$. Positions:

$$x(0) = 0,\quad x(1) = 4,\quad x(3) = 0,\quad x(4) = 4\ \text{m}.$$

$$s = |4 - 0| + |0 - 4| + |4 - 0| = 12\ \text{m}.$$

The displacement is only $4\ \text{m}$.`,
      commonMistakes: [md`Computing $x(4) - x(0) = 4\ \text{m}$ and missing both turning points.`],
    },
    {
      key: "phy-msl-var-p3",
      subtopic: "integrating-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 8.125,
      tolerance: 0.01,
      unit: "m",
      stem: md`A particle is at the origin at $t = 0$ with a velocity of $2\ \text{m/s}$ along $+x$. Its acceleration is $a = (6t - 4)\ \text{m/s}^2$. Find its position at $t = 2.5\ \text{s}$, in metres, correct to two decimal places.`,
      hints: [
        md`Integrate $a$ to get $v$, using $v(0) = 2\ \text{m/s}$.`,
        md`$v = 2 + 3t^2 - 4t$. Integrate again with $x(0) = 0$.`,
      ],
      solution: md`$$v = 2 + \int_0^t (6t' - 4)\,dt' = 2 + 3t^2 - 4t,$$

$$x = \int_0^t (2 + 3t'^2 - 4t')\,dt' = 2t + t^3 - 2t^2.$$

At $t = 2.5\ \text{s}$:

$$x = 5 + 15.625 - 12.5 = 8.125\ \text{m} \approx 8.13\ \text{m}.$$

(Note that $v = 3t^2 - 4t + 2$ has no real zeros, so the particle never turns back.)`,
      commonMistakes: [
        "Forgetting the initial velocity of 2 m/s when integrating.",
        md`Using $x = ut + \tfrac12 at^2$ with some "average" acceleration.`,
      ],
    },
    {
      key: "phy-msl-var-p4",
      subtopic: "acceleration-of-v-or-x",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`A particle moving along a straight line with initial speed $v_0$ experiences an acceleration $a = -kv$, where $v$ is its velocity and $k$ is a positive constant. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: "Its speed decreases exponentially with time." },
        { id: "B", text: md`It comes to rest at time $t = 1/k$.` },
        { id: "C", text: md`The total distance it covers is $v_0/k$.` },
        { id: "D", text: "Its speed decreases linearly with the distance it covers." },
      ],
      correct: ["A", "C", "D"],
      hints: [
        md`For time dependence, separate $dv/dt = -kv$.`,
        md`For distance dependence, use $v\,dv/dx = -kv$, which gives $dv/dx = -k$.`,
      ],
      solution: md`- **A — correct.** $\dfrac{dv}{dt} = -kv$ gives $v = v_0 e^{-kt}$.
- **B — incorrect.** $v = v_0 e^{-kt}$ is never zero for finite $t$; at $t = 1/k$ the speed is $v_0/e$.
- **C — correct.** $v\,\dfrac{dv}{dx} = -kv$ gives $v = v_0 - kx$, which reaches zero at $x = v_0/k$.
- **D — correct.** $v = v_0 - kx$ is linear in $x$.`,
      commonMistakes: [md`Choosing B: $1/k$ is the time constant (speed falls to $v_0/e$), not the stopping time.`],
    },
    {
      key: "phy-msl-var-p5",
      subtopic: "acceleration-of-v-or-x",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 13.86,
      tolerance: 0.01,
      unit: "m",
      stem: md`A body enters a viscous medium with a speed of $20\ \text{m/s}$. Inside the medium its acceleration is $a = -0.1\,v^2$, with $a$ in m/s² and $v$ in m/s. Find the distance it travels in the medium before its speed falls to $5\ \text{m/s}$, in metres, correct to two decimal places.`,
      hints: [
        md`Distance is asked, so use $a = v\,\dfrac{dv}{dx}$.`,
        md`$v\,\dfrac{dv}{dx} = -0.1v^2$ gives $\dfrac{dv}{v} = -0.1\,dx$. Integrate from $v = 20$ to $v = 5$.`,
      ],
      solution: md`$$v\frac{dv}{dx} = -0.1v^2 \;\Rightarrow\; \int_{20}^{5} \frac{dv}{v} = -0.1\int_0^x dx \;\Rightarrow\; \ln\frac{5}{20} = -0.1x.$$

$$x = \frac{\ln 4}{0.1} = 10\ln 4 \approx 13.86\ \text{m}.$$`,
      commonMistakes: [
        md`Using $a = dv/dt$, which gives time, not distance.`,
        md`Treating the acceleration as constant at its initial value $-40\ \text{m/s}^2$.`,
      ],
    },
    {
      key: "phy-msl-var-p6",
      subtopic: "acceleration-of-v-or-x",
      exams: ["jee_advanced"],
      difficulty: 5,
      estimatedSeconds: 240,
      type: "numerical",
      answer: 1.1,
      tolerance: 0.01,
      unit: "s",
      stem: md`A particle starts at $x = 0$ with a velocity of $1\ \text{m/s}$ along $+x$. Its acceleration depends on its position as $a = (4x + 2)\ \text{m/s}^2$, with $x$ in metres. Find the time it takes to reach $x = 4\ \text{m}$, in seconds, correct to two decimal places.`,
      hints: [
        md`The acceleration depends on $x$, so first use $v\,dv = a\,dx$ to find $v$ as a function of $x$.`,
        md`You should find $v^2 = (2x + 1)^2$. Then write $v = dx/dt$ and separate variables.`,
      ],
      solution: md`**Velocity as a function of position:**

$$\int_1^{v} v\,dv = \int_0^x (4x + 2)\,dx \;\Rightarrow\; \frac{v^2 - 1}{2} = 2x^2 + 2x \;\Rightarrow\; v^2 = (2x + 1)^2.$$

The particle starts moving along $+x$ with $a > 0$, so $v = 2x + 1$.

**Time:**

$$\frac{dx}{dt} = 2x + 1 \;\Rightarrow\; \int_0^4 \frac{dx}{2x + 1} = \int_0^t dt \;\Rightarrow\; t = \tfrac12 \ln 9 = \ln 3 \approx 1.10\ \text{s}.$$

(At $x = 4\ \text{m}$ the speed is $9\ \text{m/s}$.)`,
      commonMistakes: [
        md`Treating the acceleration as constant at some value, for example $a(4) = 18\ \text{m/s}^2$.`,
        md`Using $a = dv/dt$ directly, which cannot be integrated because $a$ depends on $x$.`,
      ],
    },
  ],
};
