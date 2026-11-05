import { md, type TopicContent } from "../../../types";

export const basicConceptsOfRotation: TopicContent = {
  slug: "basic-concepts-of-rotation",
  name: "Basic concepts of rotational motion",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Basic concepts of rotational motion ... comparison of linear and rotational motions",
    jee_advanced: "Rigid body",
  },
  prerequisites: [],
  subtopics: [
    { slug: "rigid-body", name: "Rigid bodies and their kinds of motion" },
    { slug: "angular-variables", name: "Angular displacement, velocity and acceleration" },
    { slug: "linear-angular-relations", name: "Linking linear and angular quantities" },
    { slug: "rotational-kinematics", name: "Rotation with constant angular acceleration" },
  ],
  objectives: [
    "Distinguish pure translation, rotation about a fixed axis and the combined motion of a rigid body.",
    "Define angular displacement, angular velocity and angular acceleration, and give the direction of the angular velocity by the right-hand rule.",
    "Relate the linear speed, tangential acceleration and centripetal acceleration of a point to the angular quantities of the body.",
    "Apply the equations of rotation with constant angular acceleration, using the analogy with linear motion.",
  ],
  misconceptions: [
    "Believing every point of a rotating body has the same linear speed: all points share the same angular velocity, but the speed is $v = \\omega r$, so it grows with the distance from the axis.",
    "Substituting revolutions per minute directly into formulas such as $v = \\omega r$: angular quantities must be in radians (rad/s, rad/s²).",
    "Thinking the angular velocity vector points along the direction in which the points move: it lies along the axis, given by the right-hand rule.",
    "Taking the acceleration of a point on a speeding-up wheel to be only $\\omega^2 r$: when $\\omega$ changes there is also a tangential part $\\alpha r$.",
  ],
  keyFormulas: [
    { latex: String.raw`\omega = \frac{d\theta}{dt},\quad \alpha = \frac{d\omega}{dt}`, description: "Angular velocity and angular acceleration" },
    { latex: String.raw`\omega = \omega_0 + \alpha t`, description: "Angular velocity after time t (constant α)" },
    { latex: String.raw`\theta = \omega_0 t + \tfrac{1}{2}\alpha t^2`, description: "Angular displacement after time t (constant α)" },
    { latex: String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`, description: "Angular velocity–displacement relation (constant α)" },
    { latex: String.raw`v = \omega r,\quad a_t = \alpha r,\quad a_c = \omega^2 r`, description: "Speed, tangential and centripetal acceleration of a point at distance r from the axis" },
  ],
  lesson: {
    title: "Basic Concepts of Rotational Motion",
    overview: md`A ceiling fan, a spinning top, a door swinging on its hinges and a cricket ball spinning off the pitch are all rigid bodies that rotate. In this lesson you will see what makes a body "rigid", how its motion splits into translation and rotation, and how three angular quantities ($\theta$, $\omega$, $\alpha$) describe rotation about a fixed axis. You will connect them to the linear speed and acceleration of each point, and find that the equations of rotation with constant angular acceleration are the equations of uniformly accelerated motion in new symbols. The comparison table at the end is the map for the rest of the chapter.`,
    sections: [
      {
        kind: "concept",
        id: "rigid-body-and-motion",
        title: "Rigid bodies and their kinds of motion",
        markdown: md`A **rigid body** is one in which the distance between every pair of particles stays fixed, whatever forces act on it. No real body is perfectly rigid, but a steel wheel, a wooden door or a cricket bat deforms so little that the model works very well.

Because its shape cannot change, a rigid body can move in only a few ways.

1. **Pure translation.** Every particle has the same velocity at every instant. A line drawn on the body stays parallel to itself. Example: a box sliding down a smooth incline without turning.
2. **Rotation about a fixed axis.** One line of particles (the axis) stays at rest. Every other particle moves in a circle in a plane perpendicular to the axis, centred on the axis. Example: a ceiling fan, a door, a potter's wheel.
3. **General (combined) motion.** The body translates and rotates at the same time. Example: a wheel of a moving bicycle, a ball rolling down a slope.

A powerful result (used later, in rolling) is that **any** motion of a rigid body can be described as the translation of one chosen point (usually the centre of mass) plus a rotation about an axis through that point.

Why does a rigid body need only one angle to describe rotation about a fixed axis? Pick any particle P and draw the perpendicular from the axis to P. As the body turns, this line sweeps out an angle $\theta$. Because the body is rigid, **every** such line, for every particle, sweeps out the same angle in the same time. So one number, $\theta(t)$, describes the whole body.`,
      },
      {
        kind: "concept",
        id: "angular-variables",
        title: "Angular displacement, velocity and acceleration",
        markdown: md`**Angular displacement** $\theta$ is the angle (in radians) through which the body turns. The radian is defined so that an arc of length $s$ on a circle of radius $r$ subtends

$$\theta = \frac{s}{r}.$$

One revolution is $2\pi$ rad, so $1\ \text{rev} = 360^\circ = 2\pi\ \text{rad}$.

**Angular velocity** is the rate of change of angular position:

$$\omega = \frac{d\theta}{dt}\quad (\text{unit: rad/s}).$$

A speed given in revolutions per minute converts as $\omega = \dfrac{2\pi N}{60}$, where $N$ is in rpm. For example $300\ \text{rpm} = 10\pi \approx 31.4\ \text{rad/s}$. Frequency $f$ (rev/s) gives $\omega = 2\pi f$, and the time period is $T = 2\pi/\omega$.

**Angular acceleration** is the rate of change of angular velocity:

$$\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2}\quad (\text{unit: rad/s}^2).$$

**Direction.** For rotation about a fixed axis, $\vec{\omega}$ is a vector **along the axis**. Curl the fingers of your right hand in the sense of rotation; your thumb points along $\vec{\omega}$. A wall clock's hands turn clockwise as you face it, so their $\vec{\omega}$ points into the wall. The vector $\vec{\alpha}$ is along the axis too: parallel to $\vec{\omega}$ if the body is speeding up, opposite if it is slowing down.

Every particle of a rigid body has the **same** $\theta$, $\omega$ and $\alpha$. These are properties of the body, not of a particular point. Finite angular displacements do not add like vectors (two 90° turns about different axes give different results in different orders), but $\vec{\omega}$ and $\vec{\alpha}$ do.`,
      },
      {
        kind: "concept",
        id: "linear-and-angular",
        title: "Linking linear and angular quantities",
        markdown: md`A particle at perpendicular distance $r$ from the axis moves on a circle of radius $r$. Differentiating the arc length $s = r\theta$ (with $r$ fixed):

$$v = \frac{ds}{dt} = r\frac{d\theta}{dt} = \omega r.$$

So points farther from the axis move faster, though all have the same $\omega$. The tip of a fan blade moves faster than a point near the hub.

The acceleration of the particle has two perpendicular parts.

- **Tangential acceleration** (along the velocity), due to the change in speed:
$$a_t = \frac{dv}{dt} = r\frac{d\omega}{dt} = \alpha r.$$
- **Centripetal (radial) acceleration** (towards the axis), due to the change in direction:
$$a_c = \frac{v^2}{r} = \omega^2 r.$$

The magnitude of the total linear acceleration is

$$a = \sqrt{a_t^2 + a_c^2} = r\sqrt{\alpha^2 + \omega^4}.$$

If $\omega$ is constant, $a_t = 0$ but $a_c$ is still present: uniform rotation is accelerated motion for every particle off the axis.

In vector form, with the origin on the axis, $\vec{v} = \vec{\omega} \times \vec{r}$. You can check the direction for a wheel turning anticlockwise in the $xy$-plane: $\vec{\omega} = \omega\hat{k}$, and at $\vec{r} = r\hat{i}$, $\vec{v} = \omega r(\hat{k} \times \hat{i}) = \omega r\,\hat{j}$, which is tangential and in the sense of rotation.`,
      },
      {
        kind: "concept",
        id: "constant-angular-acceleration",
        title: "Rotation with constant angular acceleration",
        markdown: md`The definitions $\omega = d\theta/dt$ and $\alpha = d\omega/dt$ have exactly the same form as $v = dx/dt$ and $a = dv/dt$. So if $\alpha$ is constant, the same integration that gave the equations of motion gives

$$\omega = \omega_0 + \alpha t,$$

$$\theta = \omega_0 t + \tfrac{1}{2}\alpha t^2,$$

$$\omega^2 = \omega_0^2 + 2\alpha\theta,$$

$$\theta = \tfrac{1}{2}(\omega_0 + \omega)\,t.$$

Here $\theta$ is the angular displacement from $t = 0$. The angle turned in the $n$th second is $\theta_n = \omega_0 + \dfrac{\alpha}{2}(2n - 1)$. As in linear motion, pick the equation that leaves out the quantity you neither know nor need.

**The linear–rotational dictionary.** Almost every result in this chapter has a linear twin:

| Linear motion | Rotation about a fixed axis |
|---|---|
| Position $x$ | Angular position $\theta$ |
| Velocity $v = dx/dt$ | Angular velocity $\omega = d\theta/dt$ |
| Acceleration $a = dv/dt$ | Angular acceleration $\alpha = d\omega/dt$ |
| Mass $m$ | Moment of inertia $I$ |
| Force $F$ | Torque $\tau$ |
| Momentum $p = mv$ | Angular momentum $L = I\omega$ |
| Newton's second law $F = ma$ | $\tau = I\alpha$ |
| Kinetic energy $\tfrac12 mv^2$ | Rotational kinetic energy $\tfrac12 I\omega^2$ |
| Work $\int F\,dx$ | Work $\int \tau\,d\theta$ |
| Power $Fv$ | Power $\tau\omega$ |

You will meet torque, moment of inertia and angular momentum in the next topics. When you are stuck on a rotational problem, ask what you would do in the linear case and translate.`,
        plot: {
          title: "Fan switched off at 240 rpm, stopping uniformly in 40 s",
          xLabel: "t (s)",
          yLabel: "ω (rad/s)",
          xDomain: [0, 45],
          yDomain: [0, 30],
          series: [{ label: "ω = 8π − 0.2πt", points: [[0, 25.13], [40, 0]] }],
          annotations: [{ x: 13, y: 7, text: "area = θ = 160π rad" }],
        },
      },
      {
        kind: "example",
        id: "example-ceiling-fan",
        title: "Worked example: a ceiling fan switched off",
        problem: md`A ceiling fan is rotating at $240\ \text{rpm}$ when it is switched off. It slows down with constant angular deceleration and stops in $40\ \text{s}$. The blades are $0.60\ \text{m}$ long (measured from the axis to the tip).

(a) Find the angular deceleration. (b) How many revolutions does the fan make before stopping? (c) Find the tangential and centripetal accelerations of a blade tip $10\ \text{s}$ after switching off.`,
        solution: md`Convert to rad/s: $\omega_0 = 240 \times \dfrac{2\pi}{60} = 8\pi \approx 25.1\ \text{rad/s}$. The final angular velocity is $\omega = 0$.

**(a)** From $\omega = \omega_0 + \alpha t$:

$$0 = 8\pi + 40\alpha \quad\Rightarrow\quad \alpha = -\frac{8\pi}{40} = -0.2\pi \approx -0.628\ \text{rad/s}^2.$$

The deceleration is $0.628\ \text{rad/s}^2$.

**(b)** Using $\theta = \tfrac{1}{2}(\omega_0 + \omega)t$:

$$\theta = \tfrac{1}{2}(8\pi + 0)(40) = 160\pi\ \text{rad} = \frac{160\pi}{2\pi} = 80\ \text{revolutions}.$$

Check: the average rate is $120\ \text{rpm}$ for $\tfrac{40}{60}\ \text{min}$, which gives $80$ revolutions.

**(c)** At $t = 10\ \text{s}$: $\omega = 8\pi - 0.2\pi(10) = 6\pi \approx 18.85\ \text{rad/s}$. For the tip, $r = 0.60\ \text{m}$:

$$a_t = |\alpha| r = 0.2\pi \times 0.60 \approx 0.377\ \text{m/s}^2,$$

$$a_c = \omega^2 r = (6\pi)^2 \times 0.60 = 21.6\pi^2 \approx 213\ \text{m/s}^2.$$

The tangential part is tiny. The total acceleration, $\sqrt{0.377^2 + 213^2} \approx 213\ \text{m/s}^2$, points almost exactly towards the axis. This is why a loose object on a fan blade flies off even when the fan is slowing gently.`,
      },
      {
        kind: "check",
        id: "check-same-for-all-points",
        title: "Quick check",
        prompt: md`A disc rotates about a fixed axis through its centre, perpendicular to its face. Point P is at distance $r$ from the axis and point Q at distance $2r$. Which quantity is the **same** for P and Q at every instant?`,
        options: [
          { id: "A", text: "Linear speed" },
          { id: "B", text: "Angular velocity" },
          { id: "C", text: "Centripetal acceleration" },
          { id: "D", text: "Distance travelled in one revolution" },
        ],
        correctOptionId: "B",
        explanation: md`All particles of a rigid body turn through the same angle in the same time, so $\omega$ is common to P and Q. Linear speed $\omega r$, centripetal acceleration $\omega^2 r$ and the path length per revolution $2\pi r$ all double from P to Q.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A rigid body keeps all inter-particle distances fixed. Its motion is translation, rotation about a fixed axis, or a combination.
- In rotation about a fixed axis, every particle moves in a circle about the axis, and one angle $\theta(t)$ describes the whole body.
- $\omega = d\theta/dt$, $\alpha = d\omega/dt$; $\vec{\omega}$ and $\vec{\alpha}$ lie along the axis (right-hand rule). Convert rpm with $\omega = 2\pi N/60$.
- Point at distance $r$: $v = \omega r$, $a_t = \alpha r$, $a_c = \omega^2 r$, $a = \sqrt{a_t^2 + a_c^2}$.
- Constant $\alpha$: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$.
- Linear-to-rotational dictionary: $x \to \theta$, $v \to \omega$, $a \to \alpha$, $m \to I$, $F \to \tau$, $p \to L$.`,
      },
    ],
  },
  notes: md`## Basic concepts of rotational motion

### Rigid body
Distances between all pairs of particles stay fixed. Possible motions: **pure translation** (all particles have the same velocity), **rotation about a fixed axis** (each particle moves in a circle centred on the axis, in a plane perpendicular to it), and **combined motion** (translation of the centre of mass plus rotation about it).

### Angular variables
- Angular displacement: $\theta = s/r$ (radians). $1\ \text{rev} = 2\pi\ \text{rad}$.
- Angular velocity: $\omega = d\theta/dt$ (rad/s). $\omega = 2\pi f = 2\pi/T$; from rpm, $\omega = 2\pi N/60$.
- Angular acceleration: $\alpha = d\omega/dt$ (rad/s²).
- $\vec{\omega}$ is along the axis by the right-hand rule. $\vec{\alpha}$ is parallel to $\vec{\omega}$ when speeding up, antiparallel when slowing down.
- All particles of a rigid body share $\theta$, $\omega$ and $\alpha$.

### Linear and angular quantities (point at distance $r$ from the axis)
$$v = \omega r,\qquad a_t = \alpha r,\qquad a_c = \omega^2 r = \frac{v^2}{r}$$
$$a = \sqrt{a_t^2 + a_c^2},\qquad \vec{v} = \vec{\omega} \times \vec{r}$$

### Constant angular acceleration
$$\omega = \omega_0 + \alpha t,\qquad \theta = \omega_0 t + \tfrac12 \alpha t^2$$
$$\omega^2 = \omega_0^2 + 2\alpha\theta,\qquad \theta = \tfrac12(\omega_0 + \omega)t$$
$$\theta_n = \omega_0 + \frac{\alpha}{2}(2n - 1)\quad(\text{angle turned in the } n\text{th second})$$
Number of revolutions $= \theta / 2\pi$.

### Linear–rotational analogy
| Linear | Rotational |
|---|---|
| $x, v, a$ | $\theta, \omega, \alpha$ |
| $m$ | $I$ |
| $F = ma$ | $\tau = I\alpha$ |
| $p = mv$ | $L = I\omega$ |
| $\tfrac12 mv^2$ | $\tfrac12 I\omega^2$ |
| $P = Fv$ | $P = \tau\omega$ |

### Common mistakes
- Using rpm or rev/s in $v = \omega r$ without converting to rad/s.
- Forgetting the centripetal acceleration of a uniformly rotating body, or the tangential part when $\omega$ changes.
- Giving $\vec{\omega}$ a tangential direction; it lies along the axis.
- Reporting radians when the question asks for revolutions (divide by $2\pi$).`,
  practice: [
    {
      key: "rotational-motion-of-rigid-bodies-basics-p1",
      subtopic: "rotational-kinematics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A grinding wheel starts from rest and accelerates uniformly to $1200\ \text{rpm}$ in $10\ \text{s}$. How many revolutions does it make in these $10\ \text{s}$?`,
      options: [
        { id: "A", text: "100" },
        { id: "B", text: "200" },
        { id: "C", text: "628" },
        { id: "D", text: "6000" },
      ],
      correct: "A",
      hints: [
        "Convert the final speed to rad/s, or work directly in revolutions per second.",
        md`Use $\theta = \tfrac{1}{2}(\omega_0 + \omega)t$ with $\omega_0 = 0$.`,
      ],
      solution: md`$\omega = 1200 \times \dfrac{2\pi}{60} = 40\pi\ \text{rad/s}$, so $\alpha = \dfrac{40\pi}{10} = 4\pi\ \text{rad/s}^2$.

$$\theta = \tfrac{1}{2}\alpha t^2 = \tfrac{1}{2}(4\pi)(10)^2 = 200\pi\ \text{rad}.$$

Number of revolutions $= \dfrac{200\pi}{2\pi} = 100$.

Quicker: the average rate is $600\ \text{rpm} = 10\ \text{rev/s}$, and $10 \times 10 = 100$ revolutions.`,
      commonMistakes: [
        md`Choosing 200: using the final rate of 20 rev/s for the whole 10 s (or dropping the $\tfrac12$ in $\tfrac12\alpha t^2$).`,
        md`Choosing 628: this is the angle $200\pi$ in radians, not the number of revolutions.`,
        "Choosing 6000: treating 1200 rpm as 1200 rev per second.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-basics-p2",
      subtopic: "linear-angular-relations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A wheel of radius $0.50\ \text{m}$ rotates about a fixed axis through its centre. At a certain instant its angular velocity is $4.0\ \text{rad/s}$ and its angular acceleration is $6.0\ \text{rad/s}^2$. What is the magnitude of the linear acceleration of a point on its rim at that instant?`,
      options: [
        { id: "A", text: md`$8.0\ \text{m/s}^2$` },
        { id: "B", text: md`$11.0\ \text{m/s}^2$` },
        { id: "C", text: md`$8.5\ \text{m/s}^2$` },
        { id: "D", text: md`$3.6\ \text{m/s}^2$` },
      ],
      correct: "C",
      hints: [
        "The rim point has a tangential and a centripetal acceleration, perpendicular to each other.",
        md`$a_t = \alpha r$ and $a_c = \omega^2 r$; combine them with Pythagoras.`,
      ],
      solution: md`$$a_t = \alpha r = 6.0 \times 0.50 = 3.0\ \text{m/s}^2,\qquad a_c = \omega^2 r = 16 \times 0.50 = 8.0\ \text{m/s}^2.$$

The two are perpendicular, so

$$a = \sqrt{3.0^2 + 8.0^2} = \sqrt{73} \approx 8.5\ \text{m/s}^2.$$`,
      commonMistakes: [
        "Choosing 8.0: ignoring the tangential acceleration.",
        "Choosing 11.0: adding the two components as if they were parallel.",
        md`Choosing 3.6: using $v = \omega r = 2.0\ \text{m/s}$ in place of the centripetal acceleration.`,
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-basics-p3",
      subtopic: "rotational-kinematics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "rad",
      stem: md`A flywheel starts from rest and rotates with constant angular acceleration. During the 3rd second of its motion it turns through $12\ \text{rad}$. Through what angle, in radians, does it turn in the first $5\ \text{s}$?`,
      answer: 60,
      hints: [
        "The 3rd second is the interval from t = 2 s to t = 3 s.",
        md`Use $\theta_n = \omega_0 + \dfrac{\alpha}{2}(2n - 1)$ with $\omega_0 = 0$ and $n = 3$ to find $\alpha$.`,
      ],
      solution: md`With $\omega_0 = 0$ and $n = 3$:

$$\theta_3 = \frac{\alpha}{2}(2 \times 3 - 1) = \frac{5\alpha}{2} = 12 \quad\Rightarrow\quad \alpha = 4.8\ \text{rad/s}^2.$$

Angle turned in the first 5 s:

$$\theta = \tfrac{1}{2}\alpha t^2 = \tfrac{1}{2}(4.8)(25) = 60\ \text{rad}.$$

Check: $\theta(3) - \theta(2) = 2.4(9 - 4) = 12\ \text{rad}$.`,
      commonMistakes: [
        "Treating 12 rad as the angle turned in the first 3 seconds.",
        "Multiplying 12 rad by 5, as if the wheel turned through the same angle every second.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-basics-p4",
      subtopic: "angular-variables",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A wall clock keeps correct time and you face it from the front. Which of the following gives the magnitude and direction of the angular velocity of its **minute** hand?`,
      options: [
        { id: "A", text: md`$1.75 \times 10^{-3}\ \text{rad/s}$, perpendicular to the dial, pointing into the wall` },
        { id: "B", text: md`$1.75 \times 10^{-3}\ \text{rad/s}$, perpendicular to the dial, pointing out of the wall towards you` },
        { id: "C", text: md`$0.105\ \text{rad/s}$, perpendicular to the dial, pointing into the wall` },
        { id: "D", text: md`$1.45 \times 10^{-4}\ \text{rad/s}$, perpendicular to the dial, pointing into the wall` },
      ],
      correct: "A",
      hints: [
        "The minute hand makes one revolution in 60 minutes.",
        "The hand turns clockwise as you see it. Curl the fingers of your right hand clockwise; where does your thumb point?",
      ],
      solution: md`**Magnitude:** $T = 60\ \text{min} = 3600\ \text{s}$, so

$$\omega = \frac{2\pi}{3600} \approx 1.75 \times 10^{-3}\ \text{rad/s}.$$

**Direction:** seen from the front the hand turns clockwise. Curling the right-hand fingers clockwise (as seen by you) makes the thumb point away from you, into the wall. So $\vec{\omega}$ is perpendicular to the dial, into the wall.`,
      commonMistakes: [
        "Choosing B: applying the right-hand rule to anticlockwise rotation.",
        md`Choosing C: $2\pi/60$ is the second hand's angular speed.`,
        md`Choosing D: $2\pi/43200$ is the hour hand's angular speed.`,
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-basics-p5",
      subtopic: "linear-angular-relations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 1.41,
      tolerance: 0.01,
      unit: "s",
      stem: md`A wheel of radius $0.40\ \text{m}$ starts from rest and rotates about a fixed axis with a constant angular acceleration of $0.50\ \text{rad/s}^2$. After how many seconds does the total linear acceleration of a point on its rim make an angle of $45^\circ$ with the point's velocity? Give your answer correct to two decimal places.`,
      hints: [
        "The velocity is tangential. The angle between the total acceleration and the velocity depends on the ratio of the centripetal to the tangential acceleration.",
        md`The angle is $45^\circ$ when $a_c = a_t$, i.e. $\omega^2 r = \alpha r$ with $\omega = \alpha t$.`,
      ],
      solution: md`The velocity is along the tangent, and so is $a_t$. The angle $\phi$ between the total acceleration and the velocity satisfies

$$\tan\phi = \frac{a_c}{a_t} = \frac{\omega^2 r}{\alpha r} = \frac{\omega^2}{\alpha}.$$

With $\omega = \alpha t$ (starting from rest), $\tan\phi = \alpha t^2$. Setting $\phi = 45^\circ$:

$$\alpha t^2 = 1 \quad\Rightarrow\quad t = \frac{1}{\sqrt{\alpha}} = \frac{1}{\sqrt{0.50}} = \sqrt{2} \approx 1.41\ \text{s}.$$

The radius does not matter: every point of the wheel reaches $45^\circ$ at the same instant. (At that moment the wheel has turned through $\tfrac12\alpha t^2 = 0.5\ \text{rad}$, whatever the value of $\alpha$.)`,
      commonMistakes: [
        md`Setting $\omega r = \alpha r$ (comparing the speed with the tangential acceleration) instead of comparing $a_c$ with $a_t$.`,
        "Assuming the radius is needed and getting a different time for different points.",
      ],
    },
  ],
};
