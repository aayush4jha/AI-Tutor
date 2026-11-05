import { md, type TopicContent } from "../../../types";

export const dynamicsOfCircularMotion: TopicContent = {
  slug: "dynamics-of-circular-motion",
  name: "Centripetal force; level and banked roads",
  difficulty: 4,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "Dynamics of uniform circular motion, centripetal force and its applications: vehicle on a level circular road, vehicle on a banked road",
    jee_advanced: "(implied by) Uniform circular motion; Newton's laws of motion",
  },
  prerequisites: ["momentum-and-second-law", "static-and-kinetic-friction"],
  subtopics: [
    { slug: "centripetal-force", name: "Centripetal force" },
    { slug: "level-road", name: "Vehicle on a level circular road" },
    { slug: "banked-road", name: "Vehicle on a banked road" },
  ],
  objectives: [
    "Identify which real force or combination of forces supplies the centripetal force in a given situation.",
    "Derive the maximum safe speed of a vehicle on a level circular road from the limiting friction.",
    "Derive the design speed of a banked road, and the maximum and minimum speeds when friction is present.",
    "Calculate tensions and periods for a conical pendulum and similar horizontal-circle problems.",
  ],
  misconceptions: [
    "Drawing the centripetal force as an extra force on the free-body diagram. It is the name for the net inward force that real forces provide.",
    "Believing a heavier vehicle can take a level curve faster (or must go slower). The maximum safe speed does not depend on mass.",
    "Assuming friction on a banked road always acts up the slope. Above the design speed it acts down the slope.",
    "Explaining skidding by an outward centrifugal force in the ground frame. In the ground frame the car skids outward because friction cannot supply enough inward force.",
  ],
  keyFormulas: [
    { latex: String.raw`F_c = \frac{mv^2}{r} = m\omega^2 r`, description: "Net inward force needed for uniform circular motion" },
    { latex: String.raw`v_{\max} = \sqrt{\mu_s r g}`, description: "Maximum speed on a level circular road" },
    { latex: String.raw`\tan\theta = \frac{v_0^2}{rg}`, description: "Banking angle for design speed v0 (no friction needed)" },
    { latex: String.raw`v_{\max}^2 = rg\,\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}`, description: "Maximum speed on a banked road with friction" },
    { latex: String.raw`v_{\min}^2 = rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}`, description: "Minimum speed on a banked road with friction (zero if mu_s >= tan theta)" },
    { latex: String.raw`T_{\text{period}} = 2\pi\sqrt{\frac{L\cos\theta}{g}}`, description: "Period of a conical pendulum of length L at angle theta to the vertical" },
  ],
  lesson: {
    title: "Centripetal Force; Level and Banked Roads",
    overview: md`A body moving in a circle at constant speed is accelerating towards the centre, so by the second law something must pull or push it inward. In this lesson you will learn to identify that inward force in different situations, and then apply the idea to two problems every road engineer faces: how fast a car can safely take a flat curve, and how steeply a curve should be banked. Along the way you will solve the conical pendulum and see why friction on a banked road can point either up or down the slope.`,
    sections: [
      {
        kind: "concept",
        id: "centripetal-force",
        title: "Centripetal force is a role, not a new force",
        markdown: md`From kinematics, a body moving in a circle of radius $r$ with constant speed $v$ has an acceleration directed towards the centre (the **centripetal acceleration**):

$$a_c = \frac{v^2}{r} = \omega^2 r,$$

where $\omega = v/r$ is the angular speed. By the second law, the **net force** on the body must also point towards the centre, with magnitude

$$F_c = \frac{mv^2}{r} = m\omega^2 r.$$

This net inward force is called the **centripetal force**. It is not a new kind of force; it is a job that real forces do. To solve any circular-motion problem:

1. Draw the free-body diagram with **real forces only** (weight, tension, normal force, friction).
2. Take one axis towards the centre of the circle and one perpendicular to the plane of the circle.
3. Write $\sum F_{\text{towards centre}} = \dfrac{mv^2}{r}$ and $\sum F_{\perp} = 0$.

| Situation | What supplies the centripetal force |
|---|---|
| Stone whirled on a string on a smooth table | tension |
| Moon orbiting the Earth | gravity |
| Car on a level curve | static friction from the road |
| Car on a banked curve | horizontal component of the normal force (plus friction) |
| Conical pendulum | horizontal component of the tension |

If the inward force suddenly disappears (the string snaps), the body flies off along the **tangent**, in the direction it was moving, by the first law. It does not fly radially outward.

**Conical pendulum.** A bob on a string of length $L$ moves in a horizontal circle with the string at angle $\theta$ to the vertical; the radius is $r = L\sin\theta$. Vertically $T\cos\theta = mg$; horizontally $T\sin\theta = m\omega^2 r = m\omega^2 L\sin\theta$. Hence

$$T = m\omega^2 L, \qquad \cos\theta = \frac{g}{\omega^2 L}, \qquad \text{period} = 2\pi\sqrt{\frac{L\cos\theta}{g}}.$$`,
      },
      {
        kind: "concept",
        id: "level-road",
        title: "Vehicle on a level circular road",
        markdown: md`On a flat curve of radius $r$, the forces on a car are its weight $mg$, the normal force $N$ (both vertical) and friction from the road on the tyres (horizontal). Only friction can point towards the centre, so friction supplies the centripetal force:

$$N = mg, \qquad f = \frac{mv^2}{r}.$$

The tyres roll without slipping sideways, so this is **static** friction, and it cannot exceed $\mu_s N = \mu_s mg$:

$$\frac{mv^2}{r} \le \mu_s mg \quad\Rightarrow\quad v \le v_{\max} = \sqrt{\mu_s r g}.$$

Key points:

- $v_{\max}$ is **independent of the mass**: a loaded truck and a small car on the same curve and surface have the same limit (assuming equal $\mu_s$).
- $v_{\max}$ grows only as $\sqrt r$: a curve of four times the radius allows only twice the speed.
- On a wet or oily road $\mu_s$ falls, and so does the safe speed. A monsoon-soaked road with $\mu_s = 0.2$ allows only about two-thirds of the speed possible on a dry road with $\mu_s = 0.45$.
- If $v > v_{\max}$, friction cannot provide enough inward force; the car moves in a larger circle than the road and skids outward.

The inward friction on the tyres has a third-law partner: the tyres push the road outward. That is why gravel is thrown outward at sharp bends.`,
      },
      {
        kind: "concept",
        id: "banked-road",
        title: "Banked roads",
        markdown: md`To reduce reliance on friction, curves are **banked**: the outer edge is raised so the road surface makes an angle $\theta$ with the horizontal. The normal force is then tilted towards the centre, and its horizontal component helps supply the centripetal force.

**Without friction: the design speed.** Forces: $mg$ down and $N$ perpendicular to the road. Resolving vertically and horizontally (towards the centre):

$$N\cos\theta = mg, \qquad N\sin\theta = \frac{mv^2}{r}.$$

Dividing,

$$\tan\theta = \frac{v_0^2}{rg}, \qquad v_0 = \sqrt{rg\tan\theta}.$$

At this **design (optimum) speed** $v_0$ no friction at all is needed, so even an icy road is safe. The tyres wear least at this speed.

**With friction: a range of safe speeds.**

- **Above $v_0$**, the car tends to slide **up and outward**, so friction acts **down the slope**, adding to the inward force. At the maximum speed friction is limiting:

$$N\cos\theta - f\sin\theta = mg, \qquad N\sin\theta + f\cos\theta = \frac{mv^2}{r}, \qquad f = \mu_s N,$$

$$v_{\max}^2 = rg\,\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}.$$

- **Below $v_0$**, the car tends to slide **down and inward**, so friction acts **up the slope**. Reversing the sign of $f$:

$$v_{\min}^2 = rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}.$$

If $\mu_s \ge \tan\theta$, then $v_{\min} = 0$: the car can even stand still on the curve without sliding down.

Setting $\theta = 0$ in $v_{\max}$ recovers the level-road result $\sqrt{\mu_s rg}$, a useful check.

**Railway curves** are banked too, by raising the outer rail (the "cant"). At the design speed the wheel flanges press on neither rail.`,
      },
      {
        kind: "example",
        id: "example-level-road",
        title: "Worked example: the safe speed on a flat curve",
        problem: md`A car takes an unbanked circular turn of radius $50\ \text{m}$. The coefficient of static friction between the tyres and the road is $0.5$. (a) Find the maximum speed at which the car can take the turn without skidding, in m/s and in km/h. (b) After rain, $\mu_s$ falls to $0.2$. Find the new maximum speed. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Static friction supplies the centripetal force, so $\dfrac{mv^2}{r} \le \mu_s mg$, giving $v_{\max} = \sqrt{\mu_s r g}$.

**(a)**

$$v_{\max} = \sqrt{0.5 \times 50 \times 10} = \sqrt{250} \approx 15.8\ \text{m/s} \approx 56.9\ \text{km/h}.$$

**(b)**

$$v_{\max} = \sqrt{0.2 \times 50 \times 10} = 10\ \text{m/s} = 36\ \text{km/h}.$$

The mass of the car never entered the calculation. The safe speed scales as $\sqrt{\mu_s}$: reducing $\mu_s$ to $0.4$ times its value cuts the safe speed to $\sqrt{0.4} \approx 0.63$ times, which is why speed limits matter most on wet roads.`,
      },
      {
        kind: "example",
        id: "example-banked-road",
        title: "Worked example: designing a banked curve",
        problem: md`A highway curve of radius $100\ \text{m}$ is to be banked so that vehicles moving at $72\ \text{km/h}$ need no friction. (a) Find the banking angle. (b) If the coefficient of static friction is $0.2$, find the maximum and minimum speeds at which a car can take this banked curve without skidding. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** $v_0 = 72 \times \tfrac{5}{18} = 20\ \text{m/s}$.

$$\tan\theta = \frac{v_0^2}{rg} = \frac{400}{100 \times 10} = 0.4 \quad\Rightarrow\quad \theta = \tan^{-1}(0.4) \approx 21.8^\circ.$$

**(b)** With $rg = 1000\ \text{m}^2/\text{s}^2$, $\mu_s = 0.2$ and $\tan\theta = 0.4$:

$$v_{\max}^2 = 1000 \times \frac{0.2 + 0.4}{1 - 0.2 \times 0.4} = 1000 \times \frac{0.6}{0.92} \approx 652 \quad\Rightarrow\quad v_{\max} \approx 25.5\ \text{m/s} \approx 92\ \text{km/h},$$

$$v_{\min}^2 = 1000 \times \frac{0.4 - 0.2}{1 + 0.2 \times 0.4} = 1000 \times \frac{0.2}{1.08} \approx 185 \quad\Rightarrow\quad v_{\min} \approx 13.6\ \text{m/s} \approx 49\ \text{km/h}.$$

Between about $49$ and $92\ \text{km/h}$ the car is safe. At exactly $72\ \text{km/h}$ friction is zero; above it friction acts down the slope, below it up the slope. Below $49\ \text{km/h}$ the car would slide down towards the inner edge.`,
      },
      {
        kind: "check",
        id: "check-mass-independence",
        title: "Quick check",
        prompt: md`A loaded truck and a small car take the same unbanked curve, and the coefficient of static friction is the same for both. Compared with the car, the truck's maximum safe speed on the curve is`,
        options: [
          { id: "A", text: "higher, because its larger weight increases the friction" },
          { id: "B", text: "lower, because it needs a larger centripetal force" },
          { id: "C", text: "the same, because both the available friction and the required centripetal force are proportional to mass" },
          { id: "D", text: "higher, because it has more inertia" },
        ],
        correctOptionId: "C",
        explanation: md`The truck does need a larger centripetal force, $mv^2/r$, but its greater weight also gives a proportionally larger maximum friction, $\mu_s mg$. The mass cancels: $v_{\max} = \sqrt{\mu_s rg}$ for every vehicle. Options A and B each look at only one side of the balance.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Uniform circular motion needs a net inward force $mv^2/r = m\omega^2 r$, supplied by real forces (tension, gravity, friction, normal force). Never draw it as an extra force.
- If the inward force vanishes, the body moves off along the tangent.
- Conical pendulum: $T\cos\theta = mg$, $T\sin\theta = m\omega^2 L\sin\theta$, period $2\pi\sqrt{L\cos\theta/g}$.
- Level road: static friction provides the inward force; $v_{\max} = \sqrt{\mu_s rg}$, independent of mass.
- Banked road, no friction: $\tan\theta = v_0^2/(rg)$.
- Banked road with friction: $v_{\max}^2 = rg\dfrac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}$, $v_{\min}^2 = rg\dfrac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}$ (zero if $\mu_s \ge \tan\theta$).
- Friction acts down the slope above the design speed and up the slope below it.`,
      },
    ],
  },
  notes: md`## Centripetal force; level and banked roads

### Centripetal force
Uniform circular motion (radius $r$, speed $v$, angular speed $\omega = v/r$) needs a net inward force
$$F_c = \frac{mv^2}{r} = m\omega^2 r = m\left(\frac{2\pi}{T}\right)^2 r.$$
It is supplied by real forces; it is never an extra force on the free-body diagram. Without it, the body moves off along the tangent.

### Method
Real forces only; axes towards the centre and perpendicular to the plane of the circle; $\sum F_{\text{in}} = mv^2/r$, $\sum F_{\perp} = 0$.

### Conical pendulum (length $L$, angle $\theta$ to the vertical)
$$T\cos\theta = mg, \quad T\sin\theta = m\omega^2 L\sin\theta \;\Rightarrow\; T = m\omega^2L, \quad \text{period} = 2\pi\sqrt{\frac{L\cos\theta}{g}}.$$

### Level circular road
Static friction provides the inward force:
$$v_{\max} = \sqrt{\mu_s r g}$$
independent of mass; skids outward if exceeded.

### Banked road (angle $\theta$)
- No friction (design speed): $\tan\theta = \dfrac{v_0^2}{rg}$.
- With friction:
$$v_{\max}^2 = rg\,\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}, \qquad v_{\min}^2 = rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}.$$
- $v > v_0$: friction down the slope; $v < v_0$: friction up the slope; $v = v_0$: no friction.
- If $\mu_s \ge \tan\theta$, $v_{\min} = 0$ (a parked car does not slide down).
- Normal force at design speed: $N = mg/\cos\theta$.

### Checks
- $\theta = 0$ in $v_{\max}$ gives $\sqrt{\mu_s rg}$.
- $\mu_s = 0$ gives $v_{\max} = v_{\min} = v_0$.

### Common mistakes
- Forgetting to convert km/h to m/s (multiply by $5/18$).
- Using $mv/r$ or $mv^2r$ instead of $mv^2/r$.
- Taking $r = L$ for a conical pendulum; it is $L\sin\theta$.
- Writing $N = mg\cos\theta$ on a banked road; for a car going round the curve, $N\cos\theta = mg \pm f\sin\theta$.
- Putting friction up the slope at every speed.`,
  practice: [
    {
      key: "laws-of-motion-circular-p1",
      subtopic: "level-road",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A car of mass $1000\ \text{kg}$ takes a level circular turn of radius $50\ \text{m}$ at a steady $36\ \text{km/h}$. What friction force must the road exert on the car towards the centre of the turn? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$2000\ \text{N}$` },
        { id: "B", text: md`$25\,920\ \text{N}$` },
        { id: "C", text: md`$200\ \text{N}$` },
        { id: "D", text: md`$10\,000\ \text{N}$` },
      ],
      correct: "A",
      hints: [
        md`Convert the speed: $36\ \text{km/h} = 10\ \text{m/s}$.`,
        md`Friction supplies the centripetal force $mv^2/r$.`,
      ],
      solution: md`$v = 36 \times \tfrac{5}{18} = 10\ \text{m/s}$. On a level road, friction alone provides the inward force:

$$f = \frac{mv^2}{r} = \frac{1000 \times 10^2}{50} = 2000\ \text{N}.$$`,
      commonMistakes: [
        md`Choosing B: using $36$ (km/h) directly without converting to m/s.`,
        md`Choosing C: using $mv/r$ instead of $mv^2/r$.`,
        "Choosing D: that is the car's weight, which acts vertically.",
      ],
    },
    {
      key: "laws-of-motion-circular-p2",
      subtopic: "level-road",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`On a level circular road of fixed radius and fixed coefficient of static friction, a car can safely take the turn at speeds up to $v$. If the radius of the turn were four times as large, with the same road surface, the maximum safe speed would be`,
      options: [
        { id: "A", text: md`$v$` },
        { id: "B", text: md`$2v$` },
        { id: "C", text: md`$4v$` },
        { id: "D", text: md`$16v$` },
      ],
      correct: "B",
      hints: [
        md`Set the required centripetal force equal to the maximum friction: $mv^2/r = \mu_s mg$.`,
        md`$v_{\max} = \sqrt{\mu_s rg}$, so $v_{\max} \propto \sqrt r$.`,
      ],
      solution: md`From $\dfrac{mv_{\max}^2}{r} = \mu_s mg$:

$$v_{\max} = \sqrt{\mu_s rg} \propto \sqrt r.$$

Multiplying $r$ by 4 multiplies $v_{\max}$ by $\sqrt4 = 2$, so the new maximum speed is $2v$.`,
      commonMistakes: [
        md`Choosing C: assuming $v_{\max} \propto r$.`,
        md`Choosing D: assuming $v_{\max} \propto r^2$.`,
      ],
    },
    {
      key: "laws-of-motion-circular-p3",
      subtopic: "banked-road",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 6.55,
      tolerance: 0.03,
      unit: "degree",
      stem: md`A curve on a highway has a radius of $200\ \text{m}$. At what angle should it be banked so that vehicles travelling at $54\ \text{km/h}$ need no friction to take the curve? Give the angle in degrees, correct to two decimal places. (Take $g = 9.8\ \text{m/s}^2$.)`,
      hints: [
        md`Without friction, $N\cos\theta = mg$ and $N\sin\theta = mv^2/r$.`,
        md`$\tan\theta = \dfrac{v^2}{rg}$ with $v = 15\ \text{m/s}$.`,
      ],
      solution: md`$v = 54 \times \tfrac{5}{18} = 15\ \text{m/s}$. With no friction, the horizontal component of the normal force supplies the centripetal force:

$$N\sin\theta = \frac{mv^2}{r}, \quad N\cos\theta = mg \quad\Rightarrow\quad \tan\theta = \frac{v^2}{rg} = \frac{225}{200 \times 9.8} = \frac{225}{1960} \approx 0.1148.$$

$$\theta = \tan^{-1}(0.1148) \approx 6.55^\circ.$$`,
      commonMistakes: [
        md`Using $\sin\theta = v^2/(rg)$, which gives $6.59^\circ$; the correct relation involves $\tan\theta$.`,
        "Forgetting to convert 54 km/h to 15 m/s.",
      ],
    },
    {
      key: "laws-of-motion-circular-p4",
      subtopic: "centripetal-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A small bob tied to a light string of length $1\ \text{m}$ moves in a horizontal circle, with the string making a constant angle of $60^\circ$ with the vertical (a conical pendulum). What is the time taken for one revolution? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$1.40\ \text{s}$` },
        { id: "B", text: md`$1.99\ \text{s}$` },
        { id: "C", text: md`$1.85\ \text{s}$` },
        { id: "D", text: md`$0.70\ \text{s}$` },
      ],
      correct: "A",
      hints: [
        md`Vertical: $T\cos\theta = mg$. Horizontal: $T\sin\theta = m\omega^2 r$ with $r = L\sin\theta$.`,
        md`Dividing gives $\omega^2 = \dfrac{g}{L\cos\theta}$; the period is $2\pi/\omega$.`,
      ],
      solution: md`With $r = L\sin\theta$:

$$T\cos\theta = mg, \qquad T\sin\theta = m\omega^2 L\sin\theta \quad\Rightarrow\quad \omega^2 = \frac{g}{L\cos\theta} = \frac{10}{1 \times 0.5} = 20\ \text{s}^{-2}.$$

$$\text{Period} = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{L\cos\theta}{g}} = 2\pi\sqrt{0.05} \approx 1.40\ \text{s}.$$`,
      commonMistakes: [
        md`Choosing B: using $L$ in place of $L\cos\theta$ (the formula for a simple pendulum).`,
        md`Choosing C: using $L\sin\theta$ in place of $L\cos\theta$.`,
        md`Choosing D: dropping the 2 in $2\pi$.`,
      ],
    },
    {
      key: "laws-of-motion-circular-p5",
      subtopic: "banked-road",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "m/s",
      stem: md`A cycle-racing track (velodrome) has a curved section of radius $30\ \text{m}$ banked at $45^\circ$. The coefficient of static friction between the tyres and the track is $0.5$. Treating the cycle and rider as a particle, find the minimum speed, in m/s, at which a cyclist can ride round this section without slipping down the banking. (Take $g = 10\ \text{m/s}^2$.)`,
      answer: 10,
      hints: [
        md`At the minimum speed the cycle tends to slide down, so limiting friction acts **up** the slope.`,
        md`$v_{\min}^2 = rg\,\dfrac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}$, with $\tan45^\circ = 1$.`,
      ],
      solution: md`At the minimum speed the rider tends to slip down and inward, so limiting friction $f = \mu_s N$ acts up the slope. Resolving vertically and horizontally (towards the centre):

$$N\cos\theta + \mu_s N\sin\theta = mg, \qquad N\sin\theta - \mu_s N\cos\theta = \frac{mv^2}{r}.$$

Dividing,

$$v_{\min}^2 = rg\,\frac{\sin\theta - \mu_s\cos\theta}{\cos\theta + \mu_s\sin\theta} = rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta} = 300 \times \frac{1 - 0.5}{1 + 0.5} = 100.$$

So $v_{\min} = 10\ \text{m/s}$ ($36\ \text{km/h}$). (The maximum speed is $\sqrt{300 \times 1.5/0.5} = 30\ \text{m/s}$, so the safe range is $10$ to $30\ \text{m/s}$.)`,
      commonMistakes: [
        md`Putting friction down the slope, which gives the maximum speed, $30\ \text{m/s}$.`,
        md`Ignoring friction, which gives the design speed $\sqrt{300} \approx 17.3\ \text{m/s}$.`,
      ],
    },
  ],
};
