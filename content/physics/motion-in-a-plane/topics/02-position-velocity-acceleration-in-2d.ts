import { md, type TopicContent } from "../../../types";

export const positionVelocityAccelerationIn2d: TopicContent = {
  slug: "position-velocity-acceleration-in-2d",
  name: "Position, velocity and acceleration in 2D",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Motion in a plane",
    jee_advanced: "Kinematics in ... two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["vectors-for-motion-in-a-plane"],
  subtopics: [
    { slug: "position-and-displacement", name: "Position and displacement vectors" },
    { slug: "velocity-and-acceleration", name: "Velocity and acceleration vectors" },
    { slug: "constant-acceleration", name: "Motion with constant acceleration in a plane" },
  ],
  objectives: [
    "Express the position, displacement, velocity and acceleration of a particle in a plane in Cartesian components.",
    "Calculate velocity and acceleration by differentiating position components, and position by integrating velocity components.",
    "Apply the constant-acceleration equations independently along two perpendicular axes, and eliminate time to find the equation of the path.",
    "Separate the acceleration into a part along the velocity (which changes the speed) and a part perpendicular to it (which changes the direction).",
  ],
  misconceptions: [
    "Thinking the velocity points along the position vector: it is tangent to the path, whatever the position vector does.",
    "Thinking the acceleration points along the velocity: in a plane it can make any angle with the velocity, and its perpendicular part turns the motion.",
    "Taking the magnitude of the average velocity to be the average speed: on a curved path the displacement is shorter than the path length.",
    "Applying one-dimensional equations to the speed along a curved path instead of applying them separately to the x and y components.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec r = x\,\hat i + y\,\hat j`, description: "Position vector" },
    { latex: String.raw`\vec v = \frac{d\vec r}{dt} = \frac{dx}{dt}\,\hat i + \frac{dy}{dt}\,\hat j`, description: "Velocity, tangent to the path" },
    { latex: String.raw`\vec a = \frac{d\vec v}{dt} = \frac{dv_x}{dt}\,\hat i + \frac{dv_y}{dt}\,\hat j`, description: "Acceleration" },
    { latex: String.raw`\vec v = \vec u + \vec a\,t`, description: "Velocity under constant acceleration" },
    { latex: String.raw`\vec r = \vec r_0 + \vec u\,t + \tfrac12 \vec a\,t^2`, description: "Position under constant acceleration" },
    { latex: String.raw`\frac{d\lvert\vec v\rvert}{dt} = \frac{\vec a \cdot \vec v}{\lvert\vec v\rvert}`, description: "Rate of change of speed (component of a along v)" },
  ],
  lesson: {
    title: "Position, Velocity and Acceleration in Two Dimensions",
    overview: md`A cricket ball in flight, a car on a curving ghat road, a kite drifting in the wind: each moves in a plane, and its position needs two numbers. This lesson extends the definitions of displacement, velocity and acceleration from a line to a plane by writing each as a vector with $x$ and $y$ components. The central idea is that **motion in a plane is two straight-line motions happening at once**, one along each axis, sharing only the clock. You will also see why the velocity is always tangent to the path, and how the acceleration splits into a part that changes the speed and a part that turns the motion.`,
    sections: [
      {
        kind: "concept",
        id: "position-and-displacement",
        title: "Position and displacement vectors",
        markdown: md`Fix an origin $O$ and perpendicular $x$ and $y$ axes. A particle at the point $(x, y)$ has **position vector**

$$\vec r = x\,\hat i + y\,\hat j, \qquad r = \sqrt{x^2 + y^2}.$$

If the particle moves from $\vec r_1 = (x_1, y_1)$ to $\vec r_2 = (x_2, y_2)$, its **displacement** is

$$\Delta\vec r = \vec r_2 - \vec r_1 = (x_2 - x_1)\,\hat i + (y_2 - y_1)\,\hat j.$$

The displacement depends only on the end points. It is the same for every path between them and does not depend on where the origin is.

**Average velocity** over a time interval $\Delta t$ is

$$\vec v_{\text{avg}} = \frac{\Delta\vec r}{\Delta t} = \frac{\Delta x}{\Delta t}\,\hat i + \frac{\Delta y}{\Delta t}\,\hat j,$$

which points along $\Delta\vec r$. **Average speed** is path length divided by time. On a curved path the path length is longer than $\lvert\Delta\vec r\rvert$, so average speed $> \lvert\vec v_{\text{avg}}\rvert$. Only for straight-line motion without reversal are they equal.`,
      },
      {
        kind: "concept",
        id: "velocity-and-acceleration",
        title: "Instantaneous velocity and acceleration",
        markdown: md`Shrink the interval: as $\Delta t \to 0$, the chord $\Delta\vec r$ turns into the tangent to the path. So the **instantaneous velocity**

$$\vec v = \lim_{\Delta t \to 0}\frac{\Delta\vec r}{\Delta t} = \frac{d\vec r}{dt} = v_x\,\hat i + v_y\,\hat j, \qquad v_x = \frac{dx}{dt},\quad v_y = \frac{dy}{dt}$$

is **tangent to the path**, pointing in the direction of motion. Its magnitude is the speed $v = \sqrt{v_x^2 + v_y^2}$, and its direction makes $\tan^{-1}(v_y/v_x)$ with the $x$-axis (check the quadrant).

The **acceleration** is the rate of change of the velocity vector:

$$\vec a = \frac{d\vec v}{dt} = a_x\,\hat i + a_y\,\hat j, \qquad a_x = \frac{dv_x}{dt} = \frac{d^2x}{dt^2}, \quad a_y = \frac{dv_y}{dt} = \frac{d^2y}{dt^2}.$$

A velocity can change in two ways: in magnitude (speed) and in direction. Accordingly, split $\vec a$ into two perpendicular parts:

- **Along $\vec v$ (tangential):** $a_t = \dfrac{\vec a \cdot \vec v}{v}$. This is the rate of change of the speed, $dv/dt$. Positive means speeding up, negative means slowing down.
- **Perpendicular to $\vec v$ (normal):** $a_n = \sqrt{a^2 - a_t^2}$. This turns the velocity towards the inside of the curve without changing the speed.

Two consequences:

1. If $\vec a$ is always perpendicular to $\vec v$, the speed never changes (uniform circular motion is the main example).
2. Whenever the path curves, $a_n \neq 0$, so a particle moving on a curve **at constant speed is still accelerating**.

**Going backwards.** Given $\vec a(t)$, integrate each component: $v_x = u_x + \int_0^t a_x\,dt$, and so on. Given $\vec v(t)$, integrate again for $x(t)$ and $y(t)$. The $x$ and $y$ calculations never mix.`,
      },
      {
        kind: "example",
        id: "example-position-function",
        title: "Worked example: from position to velocity and acceleration",
        problem: md`The position of a particle is $\vec r = 3t\,\hat i + (8t - 2t^2)\,\hat j$, with $\vec r$ in metres and $t$ in seconds. Find (a) its velocity and acceleration at $t = 1\ \text{s}$, (b) its speed and direction of motion then, (c) the rate at which its speed is changing at $t = 1\ \text{s}$, (d) the instant when its velocity is perpendicular to its acceleration, and (e) the equation of its path.`,
        solution: md`**(a)** Differentiate each component:

$$\vec v = \frac{d\vec r}{dt} = 3\,\hat i + (8 - 4t)\,\hat j, \qquad \vec a = \frac{d\vec v}{dt} = -4\,\hat j\ \text{m/s}^2.$$

At $t = 1\ \text{s}$: $\vec v = (3\,\hat i + 4\,\hat j)\ \text{m/s}$ and $\vec a = -4\,\hat j\ \text{m/s}^2$ (constant).

**(b)** Speed $= \sqrt{3^2 + 4^2} = 5\ \text{m/s}$, directed at $\tan^{-1}(4/3) \approx 53.1^\circ$ above the $+x$-axis.

**(c)** The tangential acceleration is

$$a_t = \frac{\vec a \cdot \vec v}{v} = \frac{(0)(3) + (-4)(4)}{5} = -3.2\ \text{m/s}^2,$$

so the speed is **decreasing** at $3.2\ \text{m/s}^2$. The normal part is $a_n = \sqrt{4^2 - 3.2^2} = 2.4\ \text{m/s}^2$, which is bending the path downward.

**(d)** $\vec v \cdot \vec a = -4(8 - 4t) = 0$ gives $t = 2\ \text{s}$. Then $\vec v = 3\,\hat i\ \text{m/s}$ (speed $3\ \text{m/s}$, the smallest it ever gets) and the particle is at $(6\ \text{m}, 8\ \text{m})$, the highest point of its path.

**(e)** From $x = 3t$, $t = x/3$. Substituting,

$$y = 8\left(\frac{x}{3}\right) - 2\left(\frac{x}{3}\right)^2 = \frac{8x}{3} - \frac{2x^2}{9},$$

a downward-opening parabola. This is exactly a projectile with $\vec a$ along $-\hat j$, as you will study next.`,
      },
      {
        kind: "concept",
        id: "constant-acceleration",
        title: "Constant acceleration in a plane",
        markdown: md`If $\vec a$ is constant (in magnitude **and** direction), each component is constant, and the one-dimensional equations apply to each axis separately:

| Along $x$ | Along $y$ |
|---|---|
| $v_x = u_x + a_x t$ | $v_y = u_y + a_y t$ |
| $x = x_0 + u_x t + \tfrac12 a_x t^2$ | $y = y_0 + u_y t + \tfrac12 a_y t^2$ |
| $v_x^2 = u_x^2 + 2a_x(x - x_0)$ | $v_y^2 = u_y^2 + 2a_y(y - y_0)$ |

In vector form these are

$$\vec v = \vec u + \vec a\,t, \qquad \vec r = \vec r_0 + \vec u\,t + \tfrac12\vec a\,t^2.$$

**Why this works:** the $x$-equations contain only $x$-quantities, and the $y$-equations only $y$-quantities. The motions along perpendicular axes are **independent**; the only link between them is the common time $t$. A typical problem uses one axis to find $t$ and the other axis to use it.

**Equation of the path.** Eliminating $t$ between $x(t)$ and $y(t)$ gives $y$ as a function of $x$, the trajectory. With constant acceleration the path is a straight line (if $\vec u$ is parallel to $\vec a$ or zero) or a parabola (otherwise).

**A warning.** The vector equation $v^2 = u^2 + 2\vec a \cdot (\vec r - \vec r_0)$ is true, but the scalar form $v^2 = u^2 + 2as$ with $s$ as the path length along a curve is **not**. Work with components.`,
      },
      {
        kind: "example",
        id: "example-constant-acceleration",
        title: "Worked example: constant acceleration with two components",
        problem: md`A particle leaves the origin at $t = 0$ with velocity $\vec u = (2\,\hat i + 4\,\hat j)\ \text{m/s}$ and moves with constant acceleration $\vec a = (0.5\,\hat i - 1.0\,\hat j)\ \text{m/s}^2$. Find (a) when it next crosses the $x$-axis, (b) its $x$-coordinate then, and (c) its velocity and speed at that instant.`,
        solution: md`**(a)** Use the $y$-motion to find the time. $y = u_y t + \tfrac12 a_y t^2 = 4t - 0.5t^2 = t(4 - 0.5t)$, which is zero again at

$$t = \frac{4}{0.5} = 8\ \text{s}.$$

**(b)** Use that time in the $x$-motion:

$$x = u_x t + \tfrac12 a_x t^2 = 2(8) + \tfrac12(0.5)(64) = 16 + 16 = 32\ \text{m}.$$

**(c)** $v_x = 2 + 0.5(8) = 6\ \text{m/s}$ and $v_y = 4 - 1.0(8) = -4\ \text{m/s}$, so

$$\vec v = (6\,\hat i - 4\,\hat j)\ \text{m/s}, \qquad v = \sqrt{36 + 16} = \sqrt{52} \approx 7.21\ \text{m/s},$$

directed $\tan^{-1}(4/6) \approx 33.7^\circ$ below the $+x$-axis.

The initial speed was $\sqrt{20} \approx 4.47\ \text{m/s}$, so the particle does **not** return to the $x$-axis with its initial speed. That symmetry holds only when the acceleration has no component along $x$, as for a projectile.`,
      },
      {
        kind: "check",
        id: "check-velocity-direction",
        title: "Quick check",
        prompt: md`A particle moves along a curved path in a plane. At every instant its velocity is directed:`,
        options: [
          { id: "A", text: "along its position vector, away from the origin" },
          { id: "B", text: "along its acceleration" },
          { id: "C", text: "along the tangent to the path, in the direction of motion" },
          { id: "D", text: "towards the centre of curvature of the path" },
        ],
        correctOptionId: "C",
        explanation: md`$\vec v$ is the limit of $\Delta\vec r/\Delta t$, and as $\Delta t \to 0$ the chord $\Delta\vec r$ lines up with the tangent. The position vector depends on the choice of origin, so it cannot fix the velocity's direction. The acceleration generally makes an angle with $\vec v$, and the part of $\vec a$ perpendicular to $\vec v$ (not $\vec v$ itself) points towards the centre of curvature.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec r = x\,\hat i + y\,\hat j$; displacement $\Delta\vec r = \vec r_2 - \vec r_1$ depends only on the end points.
- $\vec v = d\vec r/dt$ is tangent to the path; $\vec a = d\vec v/dt$. Differentiate (or integrate) each component separately.
- Average speed $\ge \lvert\vec v_{\text{avg}}\rvert$, with equality only for straight-line motion without reversal.
- The part of $\vec a$ along $\vec v$, $a_t = \vec a \cdot \vec v / v$, changes the speed; the perpendicular part turns the velocity.
- Constant $\vec a$: $\vec v = \vec u + \vec a t$, $\ \vec r = \vec r_0 + \vec u t + \tfrac12\vec a t^2$, applied axis by axis. The axes share only time.
- Eliminate $t$ to get the path $y(x)$; constant acceleration gives a line or a parabola.`,
      },
    ],
  },
  notes: md`## Position, velocity and acceleration in 2D

### Definitions
- Position: $\vec r = x\,\hat i + y\,\hat j$.
- Displacement: $\Delta\vec r = \Delta x\,\hat i + \Delta y\,\hat j$, independent of path and origin.
- Average velocity: $\vec v_{\text{avg}} = \Delta\vec r/\Delta t$, along $\Delta\vec r$.
- Average speed $=$ path length $/\ \Delta t$; it is $\ge \lvert\vec v_{\text{avg}}\rvert$.

### Instantaneous quantities
$$\vec v = \frac{dx}{dt}\,\hat i + \frac{dy}{dt}\,\hat j, \qquad \vec a = \frac{d^2x}{dt^2}\,\hat i + \frac{d^2y}{dt^2}\,\hat j$$
- $\vec v$ is tangent to the path; speed $v = \sqrt{v_x^2 + v_y^2}$.
- Direction: $\tan^{-1}(v_y/v_x)$, with the quadrant set by the signs.

### Tangential and normal acceleration
$$a_t = \frac{dv}{dt} = \frac{\vec a \cdot \vec v}{v}, \qquad a_n = \sqrt{a^2 - a_t^2}$$
- $a_t > 0$: speeding up; $a_t < 0$: slowing down.
- $\vec a \perp \vec v$ at an instant: the speed is momentarily stationary (often a minimum or maximum).
- $\vec a \perp \vec v$ always: constant speed.

### Constant acceleration
$$\vec v = \vec u + \vec a\,t, \qquad \vec r = \vec r_0 + \vec u\,t + \tfrac12\vec a\,t^2$$
Apply to $x$ and $y$ separately; the two motions share only $t$. Eliminate $t$ for the path: a straight line if $\vec u \parallel \vec a$, otherwise a parabola.

### Variable acceleration
Integrate each component: $v_x = u_x + \int a_x\,dt$, $x = x_0 + \int v_x\,dt$, and the same for $y$.

### Minimum speed under constant acceleration
$v^2(t) = \lvert\vec u + \vec a t\rvert^2$ is a quadratic in $t$; its minimum occurs where $\vec v \cdot \vec a = 0$, i.e. $t = -\dfrac{\vec u \cdot \vec a}{a^2}$ (if this is positive).

### Common mistakes
- Forgetting the chain-rule factor when differentiating ($\tfrac{d}{dt}4t^2 = 8t$).
- Assuming the speed returns to its initial value when the particle comes back to the same line; this needs $\vec a$ perpendicular to that line.
- Treating the magnitude of the average velocity as the average speed.
- Using $v^2 = u^2 + 2as$ along a curved path.`,
  practice: [
    {
      key: "motion-in-a-plane-kinematics-2d-p1",
      subtopic: "velocity-and-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The position of a particle is $\vec r = 6t\,\hat i + 4t^2\,\hat j$, where $\vec r$ is in metres and $t$ in seconds. What is its speed at $t = 1\ \text{s}$?`,
      options: [
        { id: "A", text: md`$14\ \text{m/s}$` },
        { id: "B", text: md`$2\sqrt{13}\ \text{m/s}$` },
        { id: "C", text: md`$10\ \text{m/s}$` },
        { id: "D", text: md`$8\ \text{m/s}$` },
      ],
      correct: "C",
      hints: [
        "Differentiate each component of the position with respect to time.",
        md`$\vec v = 6\,\hat i + 8t\,\hat j$. Find its magnitude at $t = 1\ \text{s}$.`,
      ],
      solution: md`$$\vec v = \frac{d\vec r}{dt} = 6\,\hat i + 8t\,\hat j \quad\Rightarrow\quad \vec v(1) = 6\,\hat i + 8\,\hat j\ \text{m/s}.$$

$$v = \sqrt{6^2 + 8^2} = 10\ \text{m/s}.$$`,
      commonMistakes: [
        md`Choosing $2\sqrt{13}$: that is $\lvert\vec r(1)\rvert = \sqrt{36 + 16}$, a distance from the origin, not a speed. It is also what you get if you forget the factor 2 in $\tfrac{d}{dt}(4t^2)$.`,
        md`Choosing $14$: adding the components $6 + 8$ instead of combining them with Pythagoras.`,
        md`Choosing $8$: reporting only the $y$-component.`,
      ],
    },
    {
      key: "motion-in-a-plane-kinematics-2d-p2",
      subtopic: "position-and-displacement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A particle moves along a curved path in the $xy$-plane from the point $(2\ \text{m}, 3\ \text{m})$ to the point $(8\ \text{m}, -5\ \text{m})$ in $2\ \text{s}$. What is the magnitude of its average velocity over this interval?`,
      options: [
        { id: "A", text: md`$5\ \text{m/s}$` },
        { id: "B", text: md`$10\ \text{m/s}$` },
        { id: "C", text: md`$\sqrt{10}\ \text{m/s}$` },
        { id: "D", text: md`$7\ \text{m/s}$` },
      ],
      correct: "A",
      hints: [
        "Average velocity depends only on the displacement, not on the shape of the path.",
        md`$\Delta\vec r = (8 - 2)\,\hat i + (-5 - 3)\,\hat j$.`,
      ],
      solution: md`$$\Delta\vec r = (8 - 2)\,\hat i + (-5 - 3)\,\hat j = 6\,\hat i - 8\,\hat j\ \text{m}, \qquad \lvert\Delta\vec r\rvert = 10\ \text{m}.$$

$$\lvert\vec v_{\text{avg}}\rvert = \frac{10\ \text{m}}{2\ \text{s}} = 5\ \text{m/s}.$$

The path is curved, so the average **speed** is more than $5\ \text{m/s}$, but it cannot be found without the path length.`,
      commonMistakes: [
        md`Choosing $10\ \text{m/s}$: the displacement was not divided by the time.`,
        md`Choosing $\sqrt{10}$: writing $-5 - 3 = -2$ gives $\Delta\vec r = 6\,\hat i - 2\,\hat j$.`,
        md`Choosing $7$: adding the magnitudes of the components, $(6 + 8)/2$.`,
      ],
    },
    {
      key: "motion-in-a-plane-kinematics-2d-p3",
      subtopic: "constant-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 17.89,
      tolerance: 0.09,
      unit: "m",
      stem: md`A particle leaves the origin at $t = 0$ with velocity $8\,\hat i\ \text{m/s}$ and moves with a constant acceleration $(-2\,\hat i + \hat j)\ \text{m/s}^2$. Find its distance from the origin, in metres, at the instant its $x$-coordinate is greatest. Give your answer correct to two decimal places.`,
      hints: [
        md`The $x$-coordinate is greatest when $v_x = 0$.`,
        md`$v_x = 8 - 2t = 0$ at $t = 4\ \text{s}$. Find $x$ and $y$ at that time.`,
      ],
      solution: md`The $x$-coordinate stops increasing when $v_x = 8 - 2t = 0$, i.e. at $t = 4\ \text{s}$.

$$x = 8(4) - \tfrac12(2)(4)^2 = 32 - 16 = 16\ \text{m}, \qquad y = 0 + \tfrac12(1)(4)^2 = 8\ \text{m}.$$

$$r = \sqrt{16^2 + 8^2} = \sqrt{320} \approx 17.89\ \text{m}.$$`,
      commonMistakes: [
        md`Reporting $x = 16\ \text{m}$ and forgetting that the particle has also moved $8\ \text{m}$ along $y$ in the same time.`,
        md`Dropping the $\tfrac12$ in $\tfrac12 a t^2$, which gives $x = 0$ and $y = 16\ \text{m}$.`,
      ],
    },
    {
      key: "motion-in-a-plane-kinematics-2d-p4",
      subtopic: "velocity-and-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`At a certain instant, a particle moving in a plane has velocity $\vec v = (3\,\hat i + 4\,\hat j)\ \text{m/s}$ and acceleration $\vec a = (2\,\hat i - \hat j)\ \text{m/s}^2$. At that instant its speed is:`,
      options: [
        { id: "A", text: md`decreasing at $0.4\ \text{m/s}^2$` },
        { id: "B", text: md`increasing at $\sqrt{5}\ \text{m/s}^2$` },
        { id: "C", text: md`increasing at $0.4\ \text{m/s}^2$` },
        { id: "D", text: "not changing, because the acceleration is perpendicular to the velocity" },
      ],
      correct: "C",
      hints: [
        "Only the component of the acceleration along the velocity changes the speed.",
        md`Compute $\vec a \cdot \vec v$ and divide by $v = 5\ \text{m/s}$.`,
      ],
      solution: md`The rate of change of speed is the component of $\vec a$ along $\vec v$:

$$\frac{dv}{dt} = \frac{\vec a \cdot \vec v}{v} = \frac{(2)(3) + (-1)(4)}{5} = \frac{2}{5} = 0.4\ \text{m/s}^2.$$

It is positive, so the speed is increasing at $0.4\ \text{m/s}^2$. The rest of the acceleration, $\sqrt{5 - 0.16} \approx 2.2\ \text{m/s}^2$, is perpendicular to $\vec v$ and turns the velocity.`,
      commonMistakes: [
        md`Choosing $\sqrt{5}$: that is the full magnitude of $\vec a$, most of which is turning the velocity rather than changing the speed.`,
        md`Choosing D: $\vec a \cdot \vec v = 2 \neq 0$, so they are not perpendicular.`,
        md`Choosing A: a sign slip in the dot product, $(2)(3) - (-1)(4)$ or similar.`,
      ],
    },
    {
      key: "motion-in-a-plane-kinematics-2d-p5",
      subtopic: "constant-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 4.24,
      tolerance: 0.02,
      unit: "m/s",
      stem: md`At $t = 0$ a particle has velocity $(7\,\hat i + \hat j)\ \text{m/s}$, and it moves with a constant acceleration $(-\hat i - \hat j)\ \text{m/s}^2$. Find the minimum speed of the particle during its motion, in m/s, correct to two decimal places.`,
      hints: [
        md`Write $\vec v(t) = (7 - t)\,\hat i + (1 - t)\,\hat j$ and form $v^2(t)$.`,
        md`$v^2$ is a quadratic in $t$; find its minimum (equivalently, where $\vec v \cdot \vec a = 0$).`,
      ],
      solution: md`$$\vec v(t) = (7 - t)\,\hat i + (1 - t)\,\hat j$$

$$v^2 = (7 - t)^2 + (1 - t)^2 = 2t^2 - 16t + 50.$$

This is least at $t = \dfrac{16}{2 \times 2} = 4\ \text{s}$, where

$$v^2 = 2(16) - 64 + 50 = 18 \quad\Rightarrow\quad v_{\min} = \sqrt{18} = 3\sqrt{2} \approx 4.24\ \text{m/s}.$$

**Check:** at $t = 4\ \text{s}$, $\vec v = 3\,\hat i - 3\,\hat j$ and $\vec v \cdot \vec a = -3 + 3 = 0$. The speed is momentarily stationary exactly when the acceleration has no component along the velocity.`,
      alternativeSolution: md`Split $\vec u$ into parts along and perpendicular to $\vec a$. The part along $\vec a$ is cancelled in time; the perpendicular part never changes and is the minimum velocity. With $\hat a = -(\hat i + \hat j)/\sqrt{2}$: $\ \vec u \cdot \hat a = -8/\sqrt{2}$, so $\lvert\vec u_\parallel\rvert^2 = 32$ and $v_{\min} = \sqrt{u^2 - 32} = \sqrt{50 - 32} = \sqrt{18} \approx 4.24\ \text{m/s}$.`,
      commonMistakes: [
        md`Answering $0$: the velocity can vanish only if $\vec u$ is antiparallel to $\vec a$, which it is not here.`,
        md`Setting one component to zero (for example $v_y = 0$ at $t = 1\ \text{s}$, giving $6\ \text{m/s}$) instead of minimising the full speed.`,
      ],
    },
  ],
};
