import { md, type TopicContent } from "../../../types";

export const momentumAndSecondLaw: TopicContent = {
  slug: "momentum-and-second-law",
  name: "Momentum and Newton's second law",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "momentum, Newton's second Law of motion",
    jee_advanced: "Newton's laws of motion",
  },
  prerequisites: ["force-inertia-first-law"],
  subtopics: [
    { slug: "linear-momentum", name: "Linear momentum" },
    { slug: "second-law", name: "F = dp/dt and F = ma" },
    { slug: "free-body-diagrams", name: "Free-body diagrams" },
    { slug: "connected-bodies", name: "Connected bodies: strings and pulleys" },
  ],
  objectives: [
    "Define linear momentum and state Newton's second law as F = dp/dt.",
    "Apply F = ma in component form to a single body using a free-body diagram.",
    "Calculate the apparent weight of a person in an accelerating lift.",
    "Solve for the acceleration and string tensions in systems of blocks connected by light strings over pulleys.",
  ],
  misconceptions: [
    "Putting ma on the free-body diagram as if it were an extra force. ma is the result of the forces, not one of them.",
    "Assuming the tension in a string always equals the weight of the hanging block. That is true only when the block is not accelerating.",
    "Using the force applied to one block as the net force on another block of the same system.",
    "Thinking the direction of motion decides the direction of acceleration. A lift moving up but slowing down has a downward acceleration.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec p = m\vec v`, description: "Linear momentum (kg m/s)" },
    { latex: String.raw`\vec F_{\text{net}} = \frac{d\vec p}{dt}`, description: "Newton's second law, general form" },
    { latex: String.raw`\vec F_{\text{net}} = m\vec a`, description: "Second law for constant mass" },
    { latex: String.raw`N = m(g + a)`, description: "Apparent weight in a lift with upward acceleration a (a < 0 for downward)" },
    { latex: String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2},\quad T = \frac{2m_1m_2 g}{m_1 + m_2}`, description: "Atwood machine (ideal string and pulley)" },
  ],
  lesson: {
    title: "Momentum and Newton's Second Law",
    overview: md`The first law says a net force changes a body's velocity; the second law says by how much. In this lesson you will define momentum, state the second law as "net force equals rate of change of momentum", reduce it to $F = ma$, and learn the method that solves almost every problem in this chapter: the free-body diagram. You will then apply it to a person standing on a scale in a lift and to blocks joined by strings over pulleys.`,
    sections: [
      {
        kind: "concept",
        id: "linear-momentum",
        title: "Linear momentum",
        markdown: md`Stopping a cricket ball at $30\ \text{m/s}$ is easy; stopping a slow-moving loaded truck is not. The difficulty depends on both mass and velocity. Newton combined them into one quantity, the **linear momentum**:

$$\vec p = m\vec v.$$

- It is a **vector**, in the direction of the velocity.
- Its SI unit is $\text{kg m/s}$ (equivalently $\text{N s}$).
- A $0.16\ \text{kg}$ ball at $25\ \text{m/s}$ has $p = 4\ \text{kg m/s}$; a $10\,000\ \text{kg}$ truck at $1\ \text{m/s}$ has $p = 10\,000\ \text{kg m/s}$.

Because momentum is a vector, it changes when the **direction** of motion changes, even if the speed does not. A ball of mass $m$ hitting a wall at speed $v$ and bouncing straight back with the same speed has $\Delta \vec p$ of magnitude $2mv$, not zero.`,
      },
      {
        kind: "concept",
        id: "second-law",
        title: "Newton's second law",
        markdown: md`> **Newton's second law.** The rate of change of momentum of a body equals the net external force on it, and takes place in the direction of that force.

$$\vec F_{\text{net}} = \frac{d\vec p}{dt}.$$

When the mass is constant, $\dfrac{d\vec p}{dt} = m\dfrac{d\vec v}{dt}$, giving the familiar form

$$\vec F_{\text{net}} = m\vec a.$$

**What the law says.**

- **It is a vector equation.** It holds separately along each axis: $\sum F_x = ma_x$, $\sum F_y = ma_y$. A force along $x$ cannot change the velocity along $y$.
- **It is about the net force.** $\vec F_{\text{net}}$ is the vector sum of *all* external forces. The acceleration is always along the net force, though not necessarily along the velocity.
- **It is instantaneous.** The acceleration at an instant is set by the forces at that instant. The moment a string is cut, its force vanishes and the acceleration changes at once (the velocity does not jump).
- **It defines the newton.** $1\ \text{N}$ is the net force that gives a $1\ \text{kg}$ mass an acceleration of $1\ \text{m/s}^2$: $1\ \text{N} = 1\ \text{kg m/s}^2$.
- **The first law is the special case** $\vec F_{\text{net}} = 0 \Rightarrow \vec a = 0$.

**When the mass changes.** If mass is added to a moving system at a steady rate, for example sand dropped onto a conveyor belt running at constant speed $v$, then $\dfrac{dp}{dt} = v\dfrac{dm}{dt}$, so a force $F = v\dfrac{dm}{dt}$ is needed even though the belt does not accelerate.`,
      },
      {
        kind: "concept",
        id: "free-body-diagrams",
        title: "The free-body diagram method",
        markdown: md`Almost every problem in this chapter is solved with the same five steps.

1. **Choose the body** (or system of bodies) to study, and imagine it cut free from everything else.
2. **Draw every external force on it.** Start with the weight $mg$. Then go round the boundary: each string gives a tension along the string, pulling away from the body; each surface gives a normal force perpendicular to the surface, pushing on the body (and friction along it, if rough). Nothing else acts unless the problem says so.
3. **Choose axes**, one along the expected acceleration.
4. **Write $\sum F = ma$ along each axis.** Forces along the positive axis are positive.
5. **Add constraint equations** (for example, "the string does not stretch, so both blocks have the same acceleration") and solve.

Two rules prevent most errors:

- **$m\vec a$ is not a force.** Never draw it on the diagram. It goes on the right-hand side of the equation.
- **Only forces *on* the chosen body appear.** The force the block exerts on the floor belongs on the floor's diagram, not the block's.

**Example: a person in a lift.** A person of mass $m$ stands on a weighing scale in a lift whose acceleration is $a$ upward. Forces on the person: weight $mg$ down, normal force $N$ from the scale up. Taking up as positive,

$$N - mg = ma \quad\Rightarrow\quad N = m(g + a).$$

The scale reads $N$, the **apparent weight**. It is more than $mg$ when the acceleration is upward (starting up, or slowing while going down) and less when it is downward. In free fall ($a = -g$) the scale reads zero: the person is weightless.`,
      },
      {
        kind: "concept",
        id: "connected-bodies",
        title: "Connected bodies: strings and pulleys",
        markdown: md`An **ideal string** is light (massless) and inextensible; an **ideal pulley** is light and frictionless. With these idealisations:

- the **tension is the same all along the string**, even where it passes over the pulley (a massless piece of string with unequal forces on its ends would have infinite acceleration);
- bodies joined by the string have **accelerations of the same magnitude** along the string.

**The Atwood machine.** Masses $m_1 > m_2$ hang on either side of a fixed pulley. Let $a$ be the magnitude of the acceleration ($m_1$ down, $m_2$ up) and $T$ the tension. Write one equation for each block, taking each block's direction of motion as positive:

$$m_1 g - T = m_1 a, \qquad T - m_2 g = m_2 a.$$

Adding eliminates $T$:

$$a = \frac{(m_1 - m_2)\,g}{m_1 + m_2}, \qquad T = m_2(g + a) = \frac{2m_1m_2\,g}{m_1 + m_2}.$$

Two sanity checks: if $m_1 = m_2$, then $a = 0$ and $T = mg$; and $T$ always lies between $m_2g$ and $m_1g$.

**System shortcut.** For bodies that move together with the same magnitude of acceleration, the acceleration is (net driving force along the string)/(total mass). For the Atwood machine: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$ directly. To find a tension you still need the free-body diagram of one block.`,
      },
      {
        kind: "example",
        id: "example-atwood",
        title: "Worked example: an Atwood machine",
        problem: md`Blocks of mass $5\ \text{kg}$ and $3\ \text{kg}$ hang from the two ends of a light inextensible string passing over a light frictionless pulley. The system is released from rest. Find (a) the acceleration of the blocks, (b) the tension in the string and (c) the force on the pulley's support. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** For the $5\ \text{kg}$ block (moving down) and the $3\ \text{kg}$ block (moving up):

$$50 - T = 5a, \qquad T - 30 = 3a.$$

Adding: $20 = 8a$, so $a = 2.5\ \text{m/s}^2$.

**(b)** From the second equation: $T = 30 + 3(2.5) = 37.5\ \text{N}$. Check with the first: $50 - 37.5 = 12.5 = 5 \times 2.5$. ✓

Note that $T$ lies between the two weights ($30\ \text{N}$ and $50\ \text{N}$): it is *not* equal to either, because both blocks accelerate.

**(c)** The light pulley is pulled down by the string on both sides, so the support must hold it up with

$$2T = 75\ \text{N},$$

which is **less** than the total weight $80\ \text{N}$, because the system's centre of mass is accelerating downward.`,
      },
      {
        kind: "example",
        id: "example-lift",
        title: "Worked example: apparent weight in a lift",
        problem: md`A person of mass $60\ \text{kg}$ stands on a weighing scale (calibrated in newtons) in a lift. Find the scale reading when the lift (a) accelerates upward at $2\ \text{m/s}^2$, (b) moves upward at a constant speed, (c) moves upward but slows down at $2\ \text{m/s}^2$, and (d) falls freely after its cable snaps. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`The forces on the person are $mg = 600\ \text{N}$ down and the scale's normal force $N$ up. Taking up as positive, $N - mg = ma$, so $N = m(g + a)$.

**(a)** $a = +2\ \text{m/s}^2$: $\ N = 60(10 + 2) = 720\ \text{N}$.

**(b)** $a = 0$: $\ N = 600\ \text{N}$ (constant velocity changes nothing).

**(c)** Moving up but slowing down means the acceleration is **downward**: $a = -2\ \text{m/s}^2$, so $N = 60(10 - 2) = 480\ \text{N}$.

**(d)** Free fall: $a = -10\ \text{m/s}^2$, so $N = 0$. The person feels weightless, though gravity still pulls with $600\ \text{N}$.

The reading depends on the **acceleration**, not on the direction of motion.`,
      },
      {
        kind: "check",
        id: "check-tension",
        title: "Quick check",
        prompt: md`Blocks of mass $2\ \text{kg}$ and $3\ \text{kg}$ lie on a smooth horizontal floor, joined by a light horizontal string. A horizontal force of $20\ \text{N}$ pulls the $3\ \text{kg}$ block away from the $2\ \text{kg}$ block. What is the tension in the string?`,
        options: [
          { id: "A", text: md`$20\ \text{N}$` },
          { id: "B", text: md`$12\ \text{N}$` },
          { id: "C", text: md`$8\ \text{N}$` },
          { id: "D", text: md`$10\ \text{N}$` },
        ],
        correctOptionId: "C",
        explanation: md`Both blocks share the acceleration $a = \dfrac{20}{2 + 3} = 4\ \text{m/s}^2$. The only horizontal force on the $2\ \text{kg}$ block is the tension, so $T = 2 \times 4 = 8\ \text{N}$. (Check on the $3\ \text{kg}$ block: $20 - 8 = 12 = 3 \times 4$. ✓) The value $12\ \text{N}$ would be the tension if the force pulled the $2\ \text{kg}$ block instead.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Momentum $\vec p = m\vec v$ is a vector; reversing the direction at the same speed changes it by $2mv$.
- Second law: $\vec F_{\text{net}} = d\vec p/dt$; for constant mass $\vec F_{\text{net}} = m\vec a$, applied axis by axis.
- Free-body diagram: isolate the body, draw weight plus one force per contact, choose axes, write $\sum F = ma$. Never draw $ma$ as a force.
- Apparent weight in a lift: $N = m(g + a)$, with $a$ positive upward; zero in free fall.
- Ideal string: same tension throughout, same magnitude of acceleration at both ends.
- Atwood machine: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$, $T = \dfrac{2m_1m_2g}{m_1 + m_2}$; the tension is never equal to either weight while the blocks accelerate.`,
      },
    ],
  },
  notes: md`## Momentum and Newton's second law

### Linear momentum
$$\vec p = m\vec v \qquad (\text{unit: kg m/s} = \text{N s})$$
A vector along the velocity. A body bouncing straight back at the same speed has $|\Delta \vec p| = 2mv$.

### Second law
$$\vec F_{\text{net}} = \frac{d\vec p}{dt}; \qquad \text{constant mass: } \vec F_{\text{net}} = m\vec a$$

- Vector law: $\sum F_x = ma_x$, $\sum F_y = ma_y$.
- $\vec a$ is along the net force at every instant (not necessarily along $\vec v$).
- $1\ \text{N} = 1\ \text{kg m/s}^2$.
- Mass added at rate $dm/dt$ to a system moving at constant $v$: $F = v\,\dfrac{dm}{dt}$.

### Free-body diagram (FBD) steps
1. Isolate one body. 2. Draw weight, then a force for every contact (tension along the string, normal perpendicular to the surface). 3. Choose axes. 4. Write $\sum F = ma$ per axis. 5. Add constraints and solve.

### Lift results (take up as positive)
| Motion of lift | Acceleration | Scale reading $N$ |
|---|---|---|
| Rest or constant velocity | $0$ | $mg$ |
| Speeding up going up, or slowing going down | $a$ up | $m(g + a)$ |
| Speeding up going down, or slowing going up | $a$ down | $m(g - a)$ |
| Free fall | $g$ down | $0$ |

### Connected bodies (ideal string and pulley)
- Tension is the same throughout one string; connected bodies share the magnitude of acceleration.
- Atwood machine:
$$a = \frac{(m_1 - m_2)g}{m_1 + m_2}, \qquad T = \frac{2m_1m_2g}{m_1 + m_2}.$$
- Block $m_1$ on a smooth table pulled by hanging $m_2$: $a = \dfrac{m_2 g}{m_1 + m_2}$, $T = \dfrac{m_1m_2g}{m_1 + m_2}$.
- System shortcut: $a = \dfrac{\text{net driving force}}{\text{total mass}}$; then use one block's FBD for the tension.

### Common mistakes
- Drawing $ma$ as a force on the FBD.
- Setting the tension equal to the hanging weight while the blocks accelerate.
- Including forces exerted *by* the body on others.
- Taking the direction of velocity as the direction of acceleration in lift problems.
- Using the total applied force as the net force on just one block of a system.`,
  practice: [
    {
      key: "laws-of-motion-second-law-p1",
      subtopic: "second-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A constant net force acts on a body of mass $5\ \text{kg}$ for $4\ \text{s}$ and increases its velocity from $3\ \text{m/s}$ to $7\ \text{m/s}$ in the same direction. What is the magnitude of the force?`,
      options: [
        { id: "A", text: md`$5\ \text{N}$` },
        { id: "B", text: md`$20\ \text{N}$` },
        { id: "C", text: md`$8.75\ \text{N}$` },
        { id: "D", text: md`$1\ \text{N}$` },
      ],
      correct: "A",
      hints: [
        "The force equals the rate of change of momentum.",
        md`$\Delta p = m(v - u)$; divide by the time taken.`,
      ],
      solution: md`$$F = \frac{\Delta p}{\Delta t} = \frac{m(v - u)}{t} = \frac{5(7 - 3)}{4} = \frac{20}{4} = 5\ \text{N}.$$

Equivalently, $a = (7 - 3)/4 = 1\ \text{m/s}^2$ and $F = ma = 5\ \text{N}$.`,
      commonMistakes: [
        md`Choosing B: $20\ \text{kg m/s}$ is the change in momentum, not the force.`,
        md`Choosing C: using the final momentum $mv = 35$ instead of the change in momentum.`,
        "Choosing D: that is the acceleration; it still has to be multiplied by the mass.",
      ],
    },
    {
      key: "laws-of-motion-second-law-p2",
      subtopic: "free-body-diagrams",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A person of mass $50\ \text{kg}$ stands on a weighing scale in a lift. The scale reads $400\ \text{N}$. Which statement about the lift must be true? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`It is accelerating upward at $2\ \text{m/s}^2$.` },
        { id: "B", text: md`It is moving downward at a constant speed of $2\ \text{m/s}$.` },
        { id: "C", text: md`Its acceleration is $2\ \text{m/s}^2$ directed downward.` },
        { id: "D", text: md`Its acceleration is $8\ \text{m/s}^2$ directed downward.` },
      ],
      correct: "C",
      hints: [
        md`Draw the person's free-body diagram: $mg$ down, $N$ up.`,
        md`Use $N - mg = ma$ with up as positive, and interpret the sign of $a$.`,
      ],
      solution: md`Taking up as positive, the forces on the person give

$$N - mg = ma \quad\Rightarrow\quad 400 - 500 = 50a \quad\Rightarrow\quad a = -2\ \text{m/s}^2.$$

The acceleration is $2\ \text{m/s}^2$ **downward**. The lift could be moving down and speeding up, or moving up and slowing down; the reading alone cannot tell these apart, which is why only C must be true.`,
      commonMistakes: [
        "Choosing B: at constant speed the scale would read the full weight, 500 N.",
        md`Choosing D: dividing the reading by the mass gives $8\ \text{m/s}^2$, which is $g - a$, not $a$.`,
      ],
    },
    {
      key: "laws-of-motion-second-law-p3",
      subtopic: "connected-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 11.76,
      tolerance: 0.06,
      unit: "N",
      stem: md`A block of mass $3\ \text{kg}$ rests on a smooth horizontal table. A light string tied to it runs horizontally over a light frictionless pulley at the edge of the table and supports a hanging block of mass $2\ \text{kg}$. The system is released from rest. Find the tension in the string, in newtons, correct to two decimal places. (Take $g = 9.8\ \text{m/s}^2$.)`,
      hints: [
        md`Write one equation for each block. Table block: $T = 3a$. Hanging block: $2g - T = 2a$.`,
        md`Adding gives $a = \dfrac{2g}{5}$.`,
      ],
      solution: md`Let $a$ be the common magnitude of acceleration.

- Block on the table (horizontal forces): $T = 3a$.
- Hanging block (taking down as positive): $2g - T = 2a$.

Adding: $2g = 5a$, so

$$a = \frac{2 \times 9.8}{5} = 3.92\ \text{m/s}^2, \qquad T = 3a = 11.76\ \text{N}.$$

Check: $2(9.8) - 11.76 = 7.84 = 2 \times 3.92$. ✓ The tension is less than the hanging weight ($19.6\ \text{N}$) because the hanging block accelerates downward.`,
      commonMistakes: [
        md`Taking the tension as the hanging weight, $2g = 19.6\ \text{N}$.`,
        md`Dividing the driving force by the hanging mass only, getting $a = g$.`,
      ],
    },
    {
      key: "laws-of-motion-second-law-p4",
      subtopic: "second-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The momentum of a particle moving along a straight line varies with time as $p = 2t^2 + 3t$, where $p$ is in $\text{kg m/s}$ and $t$ in seconds. What is the net force on the particle at $t = 2\ \text{s}$?`,
      options: [
        { id: "A", text: md`$11\ \text{N}$` },
        { id: "B", text: md`$14\ \text{N}$` },
        { id: "C", text: md`$7\ \text{N}$` },
        { id: "D", text: md`$8\ \text{N}$` },
      ],
      correct: "A",
      hints: [
        md`The second law in its general form is $F = \dfrac{dp}{dt}$.`,
        md`Differentiate: $\dfrac{dp}{dt} = 4t + 3$.`,
      ],
      solution: md`$$F = \frac{dp}{dt} = \frac{d}{dt}\left(2t^2 + 3t\right) = 4t + 3.$$

At $t = 2\ \text{s}$: $F = 4(2) + 3 = 11\ \text{N}$.`,
      commonMistakes: [
        md`Choosing B: $14\ \text{kg m/s}$ is the momentum at $t = 2\ \text{s}$, not its rate of change.`,
        md`Choosing C: dividing the momentum by the time gives the average force from $t = 0$, not the force at $t = 2\ \text{s}$.`,
        md`Choosing D: dropping the derivative of the $3t$ term.`,
      ],
    },
    {
      key: "laws-of-motion-second-law-p5",
      subtopic: "connected-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "N",
      stem: md`A block A of mass $2\ \text{kg}$ lies on a smooth horizontal table. Two light strings are tied to opposite sides of A; each runs horizontally over a light frictionless pulley at an edge of the table. Block B of mass $3\ \text{kg}$ hangs from one string and block C of mass $1\ \text{kg}$ from the other. The system is released from rest. Find the tension, in newtons, in the string attached to B. (Take $g = 10\ \text{m/s}^2$.)`,
      answer: 20,
      hints: [
        md`All three blocks move with the same magnitude of acceleration. B moves down, C moves up. The net driving force on the system is $(3 - 1)g$.`,
        md`$a = \dfrac{(3 - 1)g}{2 + 3 + 1}$. Then write B's free-body equation: $3g - T_B = 3a$.`,
      ],
      solution: md`Let $a$ be the common magnitude of acceleration (B down, A towards B's side, C up), and let $T_B$, $T_C$ be the two tensions.

- B: $\ 3g - T_B = 3a$
- A: $\ T_B - T_C = 2a$
- C: $\ T_C - 1g = 1a$

Adding all three: $2g = 6a$, so $a = \dfrac{g}{3} = \dfrac{10}{3}\ \text{m/s}^2$.

Then

$$T_B = 3(g - a) = 3\left(10 - \frac{10}{3}\right) = 20\ \text{N}, \qquad T_C = 1(g + a) = \frac{40}{3} \approx 13.3\ \text{N}.$$

Check on A: $T_B - T_C = 20 - 13.33 = 6.67 = 2 \times \tfrac{10}{3}$. ✓`,
      commonMistakes: [
        md`Taking $T_B$ as B's weight, $30\ \text{N}$.`,
        md`Leaving A's mass out of the total, which gives $a = 5\ \text{m/s}^2$ and $T_B = 15\ \text{N}$.`,
        "Assuming the two tensions are equal: they are different strings, and A accelerates.",
      ],
    },
  ],
};
