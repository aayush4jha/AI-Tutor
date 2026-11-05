import { md, type TopicContent } from "../../../types";

export const uniformCircularMotion: TopicContent = {
  slug: "uniform-circular-motion",
  name: "Uniform circular motion",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "uniform circular motion",
    jee_advanced: "Uniform circular motion",
  },
  prerequisites: ["vectors-for-motion-in-a-plane", "position-velocity-acceleration-in-2d"],
  subtopics: [
    { slug: "angular-variables", name: "Angular displacement, angular velocity, period and frequency" },
    { slug: "centripetal-acceleration", name: "Centripetal acceleration" },
    { slug: "change-in-velocity", name: "Change in velocity and average acceleration over an arc" },
  ],
  objectives: [
    "Define angular displacement, angular velocity, time period and frequency, and use v = ωr.",
    "Derive the centripetal acceleration a = v²/r = ω²r and state its direction at every point.",
    "Calculate the change in velocity and the average acceleration of a particle over part of a circle.",
    "Explain why uniform circular motion is accelerated motion even though the speed is constant.",
  ],
  misconceptions: [
    "Thinking a body moving in a circle at constant speed has zero acceleration: its velocity keeps changing direction, so it is accelerating.",
    "Thinking the centripetal acceleration points outward or along the velocity: it points from the particle towards the centre, perpendicular to the velocity.",
    md`Taking the average acceleration over part of a circle to be $v^2/r$: the average over an arc is always smaller, for example $2v^2/(\pi r)$ over half a circle.`,
    md`Using revolutions per minute directly as an angular velocity: convert with $\omega = 2\pi N/60$ rad/s.`,
  ],
  keyFormulas: [
    { latex: String.raw`\omega = \frac{d\theta}{dt} = \frac{2\pi}{T} = 2\pi\nu`, description: "Angular velocity (rad/s) from period T or frequency ν" },
    { latex: String.raw`v = \omega r`, description: "Speed of a particle on a circle of radius r" },
    { latex: String.raw`a_c = \frac{v^2}{r} = \omega^2 r = \frac{4\pi^2 r}{T^2}`, description: "Centripetal acceleration, directed towards the centre" },
    { latex: String.raw`\vec a = -\omega^2\,\vec r`, description: "Vector form, with r measured from the centre" },
    { latex: String.raw`\lvert\Delta\vec v\rvert = 2v\sin\frac{\Delta\theta}{2}`, description: "Change in velocity when the radius turns through Δθ" },
  ],
  lesson: {
    title: "Uniform Circular Motion",
    overview: md`The tip of a ceiling fan blade, a stone whirled on a string, a satellite in a circular orbit: each moves round a circle at constant speed. That is **uniform circular motion**. The speed is constant but the direction of the velocity changes continuously, so the particle accelerates all the time. In this lesson you will describe the motion with angular quantities, derive the size and direction of the acceleration in two ways, and compute the change in velocity and the average acceleration over part of a revolution, where students most often slip.`,
    sections: [
      {
        kind: "concept",
        id: "angular-variables",
        title: "Describing motion on a circle",
        markdown: md`Take a circle of radius $r$ centred at the origin. The particle's position is fixed by the angle $\theta$ its radius vector makes with the $+x$-axis.

**Angular displacement** $\Delta\theta$ is measured in **radians**. An arc of length $s$ subtends $\theta = s/r$ (a full circle is $2\pi$ rad $= 360^\circ$).

**Angular velocity** is the rate at which the angle changes:

$$\omega = \frac{d\theta}{dt}\quad (\text{rad/s}).$$

In uniform circular motion $\omega$ is constant. One revolution ($2\pi$ rad) takes the **time period** $T$, and the **frequency** $\nu$ is the number of revolutions per second:

$$\omega = \frac{2\pi}{T} = 2\pi\nu, \qquad \nu = \frac{1}{T}.$$

A rotation rate $N$ in revolutions per minute (rpm) gives $\omega = \dfrac{2\pi N}{60}$ rad/s. For example, $300$ rpm is $10\pi \approx 31.4$ rad/s.

**Linear speed.** Differentiating $s = r\theta$ at fixed $r$:

$$v = \frac{ds}{dt} = r\omega.$$

All points of a rigid rotating body share the same $\omega$, but points farther from the axis move faster: the tip of a fan blade moves faster than a point near the hub.`,
      },
      {
        kind: "concept",
        id: "centripetal-acceleration",
        title: "Centripetal acceleration",
        markdown: md`**Geometric derivation.** Let the particle move from $P_1$ to $P_2$ in a short time $\Delta t$ while its radius vector turns through $\Delta\theta$. The velocities $\vec v_1$ and $\vec v_2$ have the same magnitude $v$ and are each perpendicular to their radius vectors, so the angle between $\vec v_1$ and $\vec v_2$ is also $\Delta\theta$. The triangle formed by $\vec r_1, \vec r_2, \Delta\vec r$ is therefore similar to the triangle formed by $\vec v_1, \vec v_2, \Delta\vec v$ (both are isosceles with apex angle $\Delta\theta$):

$$\frac{\lvert\Delta\vec v\rvert}{v} = \frac{\lvert\Delta\vec r\rvert}{r}.$$

Divide by $\Delta t$ and let $\Delta t \to 0$. Then $\lvert\Delta\vec r\rvert/\Delta t \to v$, so

$$a_c = \lim_{\Delta t \to 0}\frac{\lvert\Delta\vec v\rvert}{\Delta t} = \frac{v}{r}\cdot v = \frac{v^2}{r}.$$

As $\Delta\theta \to 0$, $\Delta\vec v$ becomes perpendicular to $\vec v$, pointing **towards the centre**. Hence the name *centripetal* ("centre-seeking").

**Derivation with components.** With $\theta = \omega t$:

$$\vec r = r\cos\omega t\,\hat i + r\sin\omega t\,\hat j,$$

$$\vec v = \frac{d\vec r}{dt} = -r\omega\sin\omega t\,\hat i + r\omega\cos\omega t\,\hat j \quad (\text{magnitude } r\omega,\ \vec v \cdot \vec r = 0),$$

$$\vec a = \frac{d\vec v}{dt} = -r\omega^2\cos\omega t\,\hat i - r\omega^2\sin\omega t\,\hat j = -\omega^2\,\vec r.$$

So $\vec a$ has magnitude $\omega^2 r$ and points opposite to $\vec r$, towards the centre. In all equivalent forms:

$$a_c = \frac{v^2}{r} = \omega^2 r = v\omega = \frac{4\pi^2 r}{T^2}.$$

**What stays constant?** The speed, $\omega$, the magnitude of the acceleration and the radius. The velocity and the acceleration vectors both rotate with the particle, so **neither is constant**. Because $\vec a \perp \vec v$ at every instant, the tangential acceleration is zero and the speed never changes.

**Beyond circles.** For a particle on any curved path, the part of the acceleration perpendicular to the velocity is $a_n = v^2/\rho$, where $\rho$ is the radius of the circle that best fits the path at that point (the radius of curvature).`,
      },
      {
        kind: "example",
        id: "example-ceiling-fan",
        title: "Worked example: the tip of a ceiling fan",
        problem: md`A ceiling fan rotates steadily at $300$ rpm. The tip of a blade is $0.60\ \text{m}$ from the axis. Find (a) the angular velocity of the fan, (b) the speed of the blade tip, (c) the centripetal acceleration of the tip, and compare it with $g = 9.8\ \text{m/s}^2$.`,
        solution: md`**(a)** $\omega = \dfrac{2\pi N}{60} = \dfrac{2\pi \times 300}{60} = 10\pi \approx 31.4\ \text{rad/s}$.

**(b)** $v = \omega r = 10\pi \times 0.60 = 6\pi \approx 18.8\ \text{m/s}$ (about $68\ \text{km/h}$).

**(c)** $a_c = \omega^2 r = (10\pi)^2 \times 0.60 = 60\pi^2 \approx 592\ \text{m/s}^2$.

Check with the other form: $v^2/r = (6\pi)^2/0.60 = 60\pi^2$. ✓

This is about $592/9.8 \approx 60$ times $g$. The blade must pull hard on its tip to keep it on the circle, which is why fan blades are firmly bolted to the hub.`,
      },
      {
        kind: "concept",
        id: "change-in-velocity",
        title: "Change in velocity and average acceleration over an arc",
        markdown: md`When the radius vector turns through an angle $\Delta\theta$ (not small), the velocity turns through the same angle. The two velocity vectors have equal magnitude $v$, so by the result for the difference of equal vectors,

$$\lvert\Delta\vec v\rvert = 2v\sin\frac{\Delta\theta}{2}.$$

| Turned through | $\lvert\Delta\vec v\rvert$ |
|---|---|
| $60^\circ$ | $v$ |
| $90^\circ$ (quarter circle) | $\sqrt{2}\,v$ |
| $180^\circ$ (half circle) | $2v$ |
| $360^\circ$ (full circle) | $0$ |

The **average acceleration** over the arc is $\Delta\vec v/\Delta t$, with $\Delta t = r\Delta\theta/v$:

$$\lvert\vec a_{\text{avg}}\rvert = \frac{2v\sin(\Delta\theta/2)}{r\Delta\theta/v} = \frac{v^2}{r}\cdot\frac{\sin(\Delta\theta/2)}{\Delta\theta/2}.$$

Since $\sin x < x$ for $x > 0$, the average acceleration over any finite arc is **less than** $v^2/r$. It approaches $v^2/r$ only for a very short arc. Over a half circle it is $\dfrac{2v^2}{\pi r} \approx 0.64\,\dfrac{v^2}{r}$; over a full circle it is zero.

Notice the difference between "average of the magnitude of acceleration" (which is $v^2/r$, since the magnitude never changes) and "magnitude of the average acceleration" (which is $\lvert\Delta\vec v\rvert/\Delta t$). JEE questions almost always mean the second.`,
      },
      {
        kind: "example",
        id: "example-quarter-lap",
        title: "Worked example: a quarter lap of a track",
        problem: md`A car moves at a constant speed of $10\ \text{m/s}$ round a circular track of radius $50\ \text{m}$. For a quarter of a lap, find (a) the magnitude of the change in velocity, (b) the time taken, (c) the magnitude of the average acceleration, and compare it with the instantaneous acceleration.`,
        solution: md`**(a)** The velocity turns through $90^\circ$, so

$$\lvert\Delta\vec v\rvert = 2v\sin 45^\circ = \sqrt{2}\,v = 10\sqrt{2} \approx 14.1\ \text{m/s}.$$

(With axes: from $10\,\hat i$ to $10\,\hat j$, $\Delta\vec v = -10\,\hat i + 10\,\hat j$, of magnitude $10\sqrt{2}$.)

**(b)** Arc length $= \tfrac14(2\pi r) = 25\pi\ \text{m}$, so $\Delta t = \dfrac{25\pi}{10} = 2.5\pi \approx 7.85\ \text{s}$.

**(c)** $$\lvert\vec a_{\text{avg}}\rvert = \frac{10\sqrt{2}}{2.5\pi} \approx 1.80\ \text{m/s}^2.$$

The instantaneous acceleration has the constant magnitude $v^2/r = 100/50 = 2.0\ \text{m/s}^2$. The average is smaller because the instantaneous acceleration vectors point in different directions around the arc and partly cancel.`,
      },
      {
        kind: "check",
        id: "check-what-is-constant",
        title: "Quick check",
        prompt: md`For a particle in uniform circular motion, which of the following stays constant?`,
        options: [
          { id: "A", text: "Its velocity" },
          { id: "B", text: "Its acceleration" },
          { id: "C", text: "Its speed and the magnitude of its acceleration" },
          { id: "D", text: "Its velocity and the magnitude of its acceleration" },
        ],
        correctOptionId: "C",
        explanation: md`The speed $v$ and the magnitude $v^2/r$ are constant. The velocity is always tangent and the acceleration always points to the centre, so as the particle goes round, both vectors change direction. A vector with a changing direction is not constant.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\theta = s/r$ in radians; $\omega = d\theta/dt = 2\pi/T = 2\pi\nu$; $N$ rpm gives $\omega = 2\pi N/60$.
- $v = \omega r$; velocity is tangent to the circle.
- Centripetal acceleration $a_c = v^2/r = \omega^2 r = 4\pi^2 r/T^2$, always towards the centre: $\vec a = -\omega^2\vec r$.
- Speed and $\lvert\vec a\rvert$ are constant; $\vec v$ and $\vec a$ are not.
- Over an arc $\Delta\theta$: $\lvert\Delta\vec v\rvert = 2v\sin(\Delta\theta/2)$ and $\lvert\vec a_{\text{avg}}\rvert = \lvert\Delta\vec v\rvert/\Delta t < v^2/r$.
- For any curved path, the normal acceleration is $v^2/\rho$, with $\rho$ the radius of curvature.`,
      },
    ],
  },
  notes: md`## Uniform circular motion

### Angular quantities
- Angle in radians: $\theta = s/r$; $2\pi\ \text{rad} = 360^\circ$.
- Angular velocity: $\omega = \dfrac{d\theta}{dt}$, constant in uniform circular motion.
- Period and frequency: $\omega = \dfrac{2\pi}{T} = 2\pi\nu$.
- From rpm: $\omega = \dfrac{2\pi N}{60}$ rad/s.
- Linear speed: $v = \omega r$.

### Centripetal acceleration
$$a_c = \frac{v^2}{r} = \omega^2 r = v\omega = \frac{4\pi^2 r}{T^2}, \qquad \vec a = -\omega^2\vec r$$
Directed from the particle towards the centre, perpendicular to $\vec v$.

**Derivation idea:** the triangle of position vectors and the triangle of velocity vectors are similar, so $\lvert\Delta\vec v\rvert/v = \lvert\Delta\vec r\rvert/r$; divide by $\Delta t$.

**Component check:** $\vec r = r(\cos\omega t\,\hat i + \sin\omega t\,\hat j)$, differentiate twice to get $\vec a = -\omega^2\vec r$.

### What is constant
| Quantity | Constant? |
|---|---|
| Speed, $\omega$, radius | yes |
| Magnitude of acceleration | yes |
| Velocity vector | no (direction changes) |
| Acceleration vector | no (always points to the centre) |

### Change in velocity over an arc
$$\lvert\Delta\vec v\rvert = 2v\sin\frac{\Delta\theta}{2}$$
- Quarter circle: $\sqrt{2}\,v$; half circle: $2v$; full circle: $0$.
- Average acceleration $= \lvert\Delta\vec v\rvert / \Delta t$, with $\Delta t = r\Delta\theta / v$.
- Half circle: $\lvert\vec a_{\text{avg}}\rvert = 2v^2/(\pi r)$. Always less than $v^2/r$ for a finite arc.

### Radius of curvature
On any curved path, $a_n = v^2/\rho$, so $\rho = v^2/a_n$, where $a_n$ is the part of $\vec a$ perpendicular to $\vec v$.

### Common mistakes
- Saying the acceleration is zero because the speed is constant.
- Using rpm or rev/s directly as $\omega$ without the factor $2\pi$ (and 60).
- Confusing the average acceleration over an arc with the instantaneous $v^2/r$.
- Drawing the acceleration outward (there is no outward acceleration in an inertial frame).`,
  practice: [
    {
      key: "motion-in-a-plane-circular-p1",
      subtopic: "centripetal-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A stone tied to a string $0.50\ \text{m}$ long is whirled in a horizontal circle at a steady $120$ revolutions per minute. What is the magnitude of its centripetal acceleration?`,
      options: [
        { id: "A", text: md`$2\pi^2\ \text{m/s}^2$` },
        { id: "B", text: md`$8\pi^2\ \text{m/s}^2$` },
        { id: "C", text: md`$2\pi\ \text{m/s}^2$` },
        { id: "D", text: md`$7200\ \text{m/s}^2$` },
      ],
      correct: "B",
      hints: [
        md`Convert to rad/s: $\omega = 2\pi N/60$.`,
        md`$\omega = 4\pi\ \text{rad/s}$; then $a = \omega^2 r$.`,
      ],
      solution: md`$$\omega = \frac{2\pi \times 120}{60} = 4\pi\ \text{rad/s}.$$

$$a_c = \omega^2 r = (4\pi)^2 \times 0.50 = 8\pi^2 \approx 79\ \text{m/s}^2.$$

(Equivalently $v = \omega r = 2\pi\ \text{m/s}$ and $v^2/r = 4\pi^2/0.5 = 8\pi^2$.)`,
      commonMistakes: [
        md`Choosing $7200$: using $\omega = 120$ without converting rpm to rad/s.`,
        md`Choosing $2\pi^2$: computing $v^2 r$ instead of $v^2/r$.`,
        md`Choosing $2\pi$: that is the speed $v = \omega r$ in m/s, not the acceleration.`,
      ],
    },
    {
      key: "motion-in-a-plane-circular-p2",
      subtopic: "centripetal-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A particle moves in uniform circular motion with centripetal acceleration $a$. If its speed is doubled and the radius of the circle is halved, its centripetal acceleration becomes:`,
      options: [
        { id: "A", text: md`$2a$` },
        { id: "B", text: md`$4a$` },
        { id: "C", text: md`$a/2$` },
        { id: "D", text: md`$8a$` },
      ],
      correct: "D",
      hints: [
        md`Use $a = v^2/r$.`,
        md`Doubling $v$ multiplies $v^2$ by 4; halving $r$ doubles $1/r$.`,
      ],
      solution: md`$$a' = \frac{(2v)^2}{r/2} = \frac{4v^2}{r/2} = 8\,\frac{v^2}{r} = 8a.$$`,
      commonMistakes: [
        md`Choosing $4a$: accounting for $v^2$ but forgetting that halving $r$ doubles the acceleration.`,
        md`Choosing $2a$: treating $a$ as proportional to $v$ rather than $v^2$ and ignoring the radius.`,
      ],
    },
    {
      key: "motion-in-a-plane-circular-p3",
      subtopic: "change-in-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 7.64,
      tolerance: 0.04,
      unit: "m/s²",
      stem: md`A particle moves at a constant speed of $6\ \text{m/s}$ on a circle of radius $3\ \text{m}$. Find the magnitude of its average acceleration, in $\text{m/s}^2$, while it goes half way round the circle. Give your answer correct to two decimal places.`,
      hints: [
        md`Over half a circle the velocity reverses, so $\lvert\Delta\vec v\rvert = 2v$.`,
        md`The time is half the arc length divided by the speed: $\Delta t = \pi r / v$.`,
      ],
      solution: md`After half a revolution the velocity has reversed: $\lvert\Delta\vec v\rvert = 2v = 12\ \text{m/s}$.

Time taken: $\Delta t = \dfrac{\pi r}{v} = \dfrac{3\pi}{6} = \dfrac{\pi}{2} \approx 1.571\ \text{s}$.

$$\lvert\vec a_{\text{avg}}\rvert = \frac{12}{\pi/2} = \frac{24}{\pi} \approx 7.64\ \text{m/s}^2.$$

Compare the instantaneous value $v^2/r = 36/3 = 12\ \text{m/s}^2$; the ratio is $2/\pi$.`,
      commonMistakes: [
        md`Answering $12$: that is the instantaneous centripetal acceleration, not the average over the half circle.`,
        md`Taking $\lvert\Delta\vec v\rvert = 0$ because the speed is unchanged; the velocity has reversed direction.`,
      ],
    },
    {
      key: "motion-in-a-plane-circular-p4",
      subtopic: "change-in-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A particle moves on a circle at a constant speed of $5\ \text{m/s}$. What is the magnitude of the change in its velocity while its radius vector turns through $120^\circ$?`,
      options: [
        { id: "A", text: md`$5\ \text{m/s}$` },
        { id: "B", text: md`$5\sqrt{3}\ \text{m/s}$` },
        { id: "C", text: md`$10\ \text{m/s}$` },
        { id: "D", text: md`$5\sqrt{2}\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "The velocity turns through the same angle as the radius vector.",
        md`For two vectors of equal magnitude $v$ at angle $\theta$, $\lvert\vec v_2 - \vec v_1\rvert = 2v\sin(\theta/2)$.`,
      ],
      solution: md`The velocity turns through $120^\circ$, and its magnitude stays $5\ \text{m/s}$:

$$\lvert\Delta\vec v\rvert = 2v\sin\frac{120^\circ}{2} = 2(5)\sin 60^\circ = 5\sqrt{3} \approx 8.66\ \text{m/s}.$$

Check with the cosine law: $\sqrt{25 + 25 - 2(25)\cos 120^\circ} = \sqrt{75} = 5\sqrt{3}$. ✓`,
      commonMistakes: [
        md`Choosing $5\ \text{m/s}$: using $2v\cos(\theta/2)$, which is the magnitude of the **sum** of the two velocities.`,
        md`Choosing $10\ \text{m/s}$: that would need the velocity to reverse, a turn of $180^\circ$.`,
        md`Choosing $5\sqrt{2}$: that is the result for a $90^\circ$ turn.`,
      ],
    },
    {
      key: "motion-in-a-plane-circular-p5",
      subtopic: "centripetal-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 4,
      unit: "m",
      stem: md`A particle is in uniform circular motion in the $xy$-plane. At one instant it is at the point $(2\ \text{m}, 1\ \text{m})$, its velocity is $(3\,\hat i + 4\,\hat j)\ \text{m/s}$ and its acceleration is $(-4\,\hat i + 3\,\hat j)\ \text{m/s}^2$. Find the $y$-coordinate of the centre of the circle, in metres.`,
      hints: [
        md`Find the radius from $a = v^2/r$, using the magnitudes of $\vec v$ and $\vec a$.`,
        md`The centre lies at distance $r$ from the particle, in the direction of the acceleration: $\vec r_{\text{centre}} = \vec r + r\,\hat a$.`,
      ],
      solution: md`First confirm the data are consistent: $\vec a \cdot \vec v = (-4)(3) + (3)(4) = 0$, so $\vec a \perp \vec v$, as it must be for uniform circular motion.

Magnitudes: $v = 5\ \text{m/s}$, $a = 5\ \text{m/s}^2$. Radius:

$$r = \frac{v^2}{a} = \frac{25}{5} = 5\ \text{m}.$$

The acceleration points from the particle to the centre, along $\hat a = -0.8\,\hat i + 0.6\,\hat j$:

$$\vec r_{\text{centre}} = (2\,\hat i + \hat j) + 5(-0.8\,\hat i + 0.6\,\hat j) = -2\,\hat i + 4\,\hat j.$$

The centre is at $(-2\ \text{m}, 4\ \text{m})$, so its $y$-coordinate is $4\ \text{m}$.`,
      commonMistakes: [
        md`Stepping from the particle in the direction **opposite** to $\vec a$, which gives $(6, -2)$ and a $y$-coordinate of $-2$.`,
        md`Using $r = v/a = 1\ \text{m}$ instead of $r = v^2/a$.`,
      ],
    },
  ],
};
