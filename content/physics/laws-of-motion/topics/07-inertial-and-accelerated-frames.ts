import { md, type TopicContent } from "../../../types";

export const inertialAndAcceleratedFrames: TopicContent = {
  slug: "inertial-and-accelerated-frames",
  name: "Inertial and accelerated frames; pseudo forces",
  difficulty: 4,
  estimatedMinutes: 75,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Inertial and uniformly accelerated frames of reference",
  },
  prerequisites: ["force-inertia-first-law", "momentum-and-second-law"],
  subtopics: [
    { slug: "inertial-frames", name: "Inertial and non-inertial frames" },
    { slug: "pseudo-force", name: "Pseudo force in a uniformly accelerated frame" },
    { slug: "effective-gravity", name: "Effective gravity: lifts, vehicles and wedges" },
  ],
  objectives: [
    "Distinguish inertial from non-inertial frames and explain why Newton's laws fail in an accelerating frame without correction.",
    "Apply Newton's laws in a uniformly accelerated frame by adding a pseudo force of magnitude ma opposite to the frame's acceleration.",
    "Calculate the tilt of a hanging bob and the tension in its string in an accelerating vehicle.",
    "Use the effective gravity g − a to solve motion inside accelerating lifts, trains and wedges.",
  ],
  misconceptions: [
    "Directing the pseudo force along the frame's acceleration. It always acts opposite to the frame's acceleration.",
    "Adding a pseudo force while working in the ground frame. Pseudo forces belong only in the accelerated frame's free-body diagram.",
    "Looking for the reaction to a pseudo force. It is not exerted by any body, so it has no third-law partner.",
    "Thinking a uniformly moving train is a non-inertial frame. Only acceleration (or rotation) of the frame makes it non-inertial.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec F_{\text{pseudo}} = -m\vec a_0`, description: "Pseudo force on mass m in a frame with acceleration a0" },
    { latex: String.raw`\sum \vec F_{\text{real}} - m\vec a_0 = m\vec a_{\text{rel}}`, description: "Second law in a uniformly accelerated frame" },
    { latex: String.raw`\vec g_{\text{eff}} = \vec g - \vec a_0`, description: "Effective gravity inside an accelerating frame" },
    { latex: String.raw`\tan\theta = \frac{a_0}{g},\quad T = m\sqrt{g^2 + a_0^2}`, description: "Bob hanging in a vehicle with horizontal acceleration a0" },
    { latex: String.raw`a_0 = g\tan\theta`, description: "Wedge acceleration that keeps a block at rest on its smooth face" },
  ],
  lesson: {
    title: "Inertial and Accelerated Frames; Pseudo Forces",
    overview: md`Newton's laws were stated for observers who are not accelerating. Yet many problems are far easier from inside the accelerating object: the lift, the braking bus, the wedge sliding on a table. In this lesson you will see exactly why Newton's laws fail in an accelerating frame, how a single correction term, the pseudo force, repairs them, and how the idea of effective gravity turns hard problems in lifts and vehicles into familiar ones.`,
    sections: [
      {
        kind: "concept",
        id: "inertial-frames",
        title: "Inertial frames",
        markdown: md`A **frame of reference** is a body (a room, a train, the Earth) with a set of axes and clocks attached, from which positions and velocities are measured.

An **inertial frame** is one in which Newton's first law holds: a body with no net force on it moves with constant velocity. In an inertial frame, all three of Newton's laws hold as stated.

- If frame S is inertial, then any frame S′ moving with **constant velocity** relative to S is also inertial. Accelerations are the same in both frames, because a constant relative velocity contributes nothing when differentiated: $\vec a' = \vec a$.
- The ground is very nearly inertial. The Earth's rotation gives points on its surface a centripetal acceleration of at most about $0.034\ \text{m/s}^2$, which we ignore in JEE problems unless told otherwise.
- A train moving at a steady $25\ \text{m/s}$ on a straight track is just as good an inertial frame as the platform. No experiment inside it, done with the windows closed, can reveal its uniform motion.

A frame that **accelerates** relative to an inertial frame is a **non-inertial frame**. In this topic we deal with frames in **uniform** (constant) translational acceleration $\vec a_0$, such as an accelerating lift, car or wedge. (Rotating frames, with centrifugal force, are treated with circular motion.)`,
      },
      {
        kind: "concept",
        id: "laws-fail",
        title: "What goes wrong in an accelerating frame",
        markdown: md`Imagine a ball resting on the smooth floor of a train. The train starts to accelerate forward with $a_0$.

- **On the platform (inertial):** no horizontal force acts on the ball (the floor is smooth), so the ball stays where it is while the train moves forward under it. Newton's laws work.
- **Inside the train (non-inertial):** the passenger sees the ball accelerate **backward** at $a_0$, although no body pushes it. The first law appears to fail: an acceleration without any force.

In general, if a body has acceleration $\vec a$ relative to the ground and the frame has acceleration $\vec a_0$, the body's acceleration relative to the frame is

$$\vec a_{\text{rel}} = \vec a - \vec a_0.$$

The real forces satisfy $\sum \vec F_{\text{real}} = m\vec a$ (ground frame). Substituting $\vec a = \vec a_{\text{rel}} + \vec a_0$:

$$\sum \vec F_{\text{real}} + (-m\vec a_0) = m\vec a_{\text{rel}}.$$

This is the second law in the accelerated frame, **provided** we include one extra term, $-m\vec a_0$, as though it were a force.`,
      },
      {
        kind: "concept",
        id: "pseudo-force",
        title: "The pseudo force",
        markdown: md`The extra term is called the **pseudo force** (or inertial force):

$$\vec F_{\text{pseudo}} = -m\vec a_0.$$

**Rules for using it.**

1. **Magnitude** $ma_0$, where $m$ is the mass of the body being analysed and $a_0$ the acceleration of the **frame**.
2. **Direction:** always **opposite** to the frame's acceleration.
3. It acts on **every** body analysed in that frame, as if at its centre of mass.
4. It is **not an interaction**: no body exerts it, so it has **no third-law partner**.
5. **Use it only in the accelerated frame.** In the ground frame, never add it.

With the pseudo force included, you treat the accelerated frame exactly like an inertial one: draw the free-body diagram (real forces plus $-m\vec a_0$), then write $\sum F = m a_{\text{rel}}$. If the body is at rest relative to the frame, the forces, pseudo force included, simply balance, so an acceleration problem becomes an **equilibrium** problem.

**Why bother?** The answer is always the same in both frames; pseudo forces are a convenience, not new physics. They pay off when a body is at rest relative to the accelerating object (a bob in a car, a block on a wedge), or when you need motion *relative to* the accelerating object (a ball dropped in a lift).`,
      },
      {
        kind: "concept",
        id: "effective-gravity",
        title: "Effective gravity",
        markdown: md`In a frame with acceleration $\vec a_0$, every body of mass $m$ feels its weight $m\vec g$ and the pseudo force $-m\vec a_0$. Both are proportional to $m$ and act on everything, so together they behave like a modified gravity:

$$\vec g_{\text{eff}} = \vec g - \vec a_0.$$

Inside the frame, everything happens as if gravity had this value and direction. Standard results follow immediately.

| Frame | $g_{\text{eff}}$ | Consequence |
|---|---|---|
| Lift accelerating **up** at $a_0$ | $g + a_0$, down | apparent weight $m(g + a_0)$; dropped objects fall faster relative to the floor |
| Lift accelerating **down** at $a_0 < g$ | $g - a_0$, down | apparent weight $m(g - a_0)$ |
| Lift in free fall ($a_0 = g$ down) | $0$ | weightlessness; spring balances read zero |
| Vehicle accelerating horizontally at $a_0$ | $\sqrt{g^2 + a_0^2}$, tilted back by $\tan^{-1}(a_0/g)$ | hanging bobs tilt back; water surface tilts |

**Bob in an accelerating car.** In the car's frame the bob is at rest under $T$, $mg$ and the pseudo force $ma_0$ (backward). The string lines up with $\vec g_{\text{eff}}$:

$$\tan\theta = \frac{a_0}{g}, \qquad T = m\sqrt{g^2 + a_0^2}.$$

**Block at rest on a smooth wedge.** If a wedge of angle $\theta$ accelerates horizontally so that a block on its smooth face stays at rest relative to it, $\vec g_{\text{eff}}$ must be perpendicular to that face, so $a_0 = g\tan\theta$ and $N = mg/\cos\theta$.`,
      },
      {
        kind: "example",
        id: "example-bob-in-car",
        title: "Worked example: a bob in an accelerating car",
        problem: md`A bob of mass $0.2\ \text{kg}$ hangs by a light string from the roof of a car. The car accelerates along a straight level road at $5\ \text{m/s}^2$. Find the angle the string makes with the vertical when the bob hangs steadily, and the tension in the string. Solve it (a) in the car's frame and (b) in the ground frame. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a) Car frame.** The bob is at rest relative to the car. Forces: tension $T$ along the string, weight $mg = 2\ \text{N}$ down, and the pseudo force $ma_0 = 0.2 \times 5 = 1\ \text{N}$ **backward** (opposite to the car's acceleration). Equilibrium:

$$T\cos\theta = mg = 2\ \text{N}, \qquad T\sin\theta = ma_0 = 1\ \text{N}.$$

So $\tan\theta = \dfrac{1}{2}$, giving $\theta \approx 26.6^\circ$, with the bob displaced **towards the rear**, and

$$T = \sqrt{2^2 + 1^2} = \sqrt5 \approx 2.24\ \text{N}.$$

**(b) Ground frame.** No pseudo force. The bob accelerates forward at $5\ \text{m/s}^2$ along with the car, so the net force on it must be $ma_0 = 1\ \text{N}$ forward:

$$T\sin\theta = ma_0 = 1\ \text{N} \ (\text{forward}), \qquad T\cos\theta - mg = 0.$$

The same equations, the same answer. In the ground frame the string tilts so that its horizontal pull supplies the bob's forward acceleration; in the car's frame the string balances weight plus pseudo force. A passenger can measure the car's acceleration from the tilt: $a_0 = g\tan\theta$.`,
      },
      {
        kind: "example",
        id: "example-drop-in-train",
        title: "Worked example: a ball released in an accelerating train",
        problem: md`A train accelerates along a straight level track at $2\ \text{m/s}^2$. A passenger holds a ball $1.25\ \text{m}$ above the floor and releases it (from rest relative to the train). Find the time the ball takes to reach the floor and where it lands relative to the point directly below the release point. Neglect air resistance and take $g = 10\ \text{m/s}^2$.`,
        solution: md`Work in the **train's frame**. After release the ball has the weight $mg$ down and the pseudo force $ma_0$ backward. It starts from rest in this frame, so it moves in a straight line along $\vec g_{\text{eff}}$, with constant acceleration components:

- vertical: $g = 10\ \text{m/s}^2$ down;
- horizontal: $a_0 = 2\ \text{m/s}^2$ backward (towards the rear).

**Time to land** (vertical motion only):

$$1.25 = \tfrac{1}{2}(10)t^2 \quad\Rightarrow\quad t = 0.5\ \text{s}.$$

**Horizontal shift** relative to the train:

$$x = \tfrac{1}{2}a_0t^2 = \tfrac{1}{2}(2)(0.5)^2 = 0.25\ \text{m} \ \text{towards the rear}.$$

So the ball lands $25\ \text{cm}$ behind the point directly below where it was released, having fallen along a straight line at $\tan^{-1}(2/10) \approx 11.3^\circ$ to the vertical.

**Ground check:** the ball keeps the train's velocity at the instant of release and has no horizontal force on it, while the train gains an extra $\tfrac12 a_0t^2 = 0.25\ \text{m}$ in $0.5\ \text{s}$. Same answer.`,
      },
      {
        kind: "check",
        id: "check-free-fall-lift",
        title: "Quick check",
        prompt: md`A $2\ \text{kg}$ mass hangs from a spring balance fixed to the ceiling of a lift. The lift's cable breaks and the lift falls freely. While it falls, the balance reads (take $g = 10\ \text{m/s}^2$)`,
        options: [
          { id: "A", text: md`$20\ \text{N}$` },
          { id: "B", text: md`$0$` },
          { id: "C", text: md`$40\ \text{N}$` },
          { id: "D", text: md`$10\ \text{N}$` },
        ],
        correctOptionId: "B",
        explanation: md`In the lift's frame, $a_0 = g$ downward, so the pseudo force $mg$ acts upward and cancels the weight: $g_{\text{eff}} = 0$. The mass needs no support, so the spring is unstretched and reads zero. In the ground frame: the mass falls with acceleration $g$, so $mg - T = mg$, giving $T = 0$. Gravity still acts; only the apparent weight vanishes.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Inertial frame: the first law holds. Frames moving at constant velocity relative to an inertial frame are inertial; the ground is very nearly inertial.
- In a frame with acceleration $\vec a_0$, add the **pseudo force** $-m\vec a_0$ to each body: magnitude $ma_0$, opposite to the frame's acceleration, no reaction partner.
- Then $\sum \vec F_{\text{real}} - m\vec a_0 = m\vec a_{\text{rel}}$; a body at rest in the frame is in equilibrium under real plus pseudo forces.
- Effective gravity: $\vec g_{\text{eff}} = \vec g - \vec a_0$. Lift up: $g + a_0$; lift down: $g - a_0$; free fall: $0$.
- Bob in a car accelerating at $a_0$: $\tan\theta = a_0/g$ (tilted back), $T = m\sqrt{g^2 + a_0^2}$.
- Block at rest on a smooth wedge: $a_0 = g\tan\theta$, $N = mg/\cos\theta$.
- Never mix frames: pseudo forces only in the accelerated frame.`,
      },
    ],
  },
  notes: md`## Inertial and accelerated frames; pseudo forces

### Inertial frames
- Frames in which Newton's first law holds.
- Any frame moving with constant velocity relative to an inertial frame is inertial (accelerations are the same in both).
- The ground is treated as inertial (Earth's rotation is neglected).

### Non-inertial (accelerated) frames
Relative acceleration: $\vec a_{\text{rel}} = \vec a - \vec a_0$. Newton's laws fail here unless corrected.

### Pseudo force
$$\vec F_{\text{pseudo}} = -m\vec a_0$$
- Magnitude $ma_0$; direction **opposite** to the frame's acceleration.
- Not exerted by any body; no third-law partner.
- Second law in the frame: $\sum \vec F_{\text{real}} - m\vec a_0 = m\vec a_{\text{rel}}$.
- Use only when working in the accelerated frame.

### Effective gravity
$$\vec g_{\text{eff}} = \vec g - \vec a_0$$
| Situation | Result |
|---|---|
| Lift, acceleration $a_0$ up | $g_{\text{eff}} = g + a_0$; apparent weight $m(g + a_0)$ |
| Lift, acceleration $a_0$ down | $g_{\text{eff}} = g - a_0$; apparent weight $m(g - a_0)$ |
| Free fall | $g_{\text{eff}} = 0$; weightless |
| Vehicle, horizontal $a_0$ | $g_{\text{eff}} = \sqrt{g^2 + a_0^2}$, tilted back by $\tan^{-1}(a_0/g)$ |

### Standard results
- Bob hanging in a vehicle: $\tan\theta = a_0/g$, $T = m\sqrt{g^2 + a_0^2}$; bob displaced opposite to $\vec a_0$.
- Block at rest on a smooth wedge of angle $\theta$: $a_0 = g\tan\theta$, $N = mg/\cos\theta$.
- Block on a smooth incline inside a lift accelerating up at $a_0$: acceleration along the incline relative to it is $(g + a_0)\sin\theta$.
- Object released from height $h$ in a lift accelerating up: time to reach the floor $\sqrt{2h/(g + a_0)}$.
- Box on a truck floor (friction $\mu_s$): no slipping while $a_0 \le \mu_s g$.

### Common mistakes
- Pseudo force pointing along $\vec a_0$.
- Adding a pseudo force in the ground frame.
- Using $mg\cos\theta$ for the normal force on an accelerating wedge.
- Forgetting that $g_{\text{eff}}$ changes times of flight and apparent weights inside lifts.`,
  practice: [
    {
      key: "laws-of-motion-frames-p1",
      subtopic: "inertial-frames",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A ball rests on the smooth, horizontal floor of a train compartment. The train starts to accelerate forward with acceleration $a$. As seen by a passenger seated in the train, the ball`,
      options: [
        { id: "A", text: "remains at rest, because no horizontal force acts on it" },
        { id: "B", text: md`accelerates towards the rear at $a$, although no real horizontal force acts on it` },
        { id: "C", text: md`accelerates towards the rear at $a$ because the floor exerts a backward real force $ma$ on it` },
        { id: "D", text: md`accelerates forward at $a$ along with the train` },
      ],
      correct: "B",
      hints: [
        "In the ground frame, does any horizontal force act on the ball?",
        md`The ball's acceleration relative to the train is $\vec a_{\text{ball}} - \vec a_{\text{train}}$.`,
      ],
      solution: md`The floor is smooth, so in the ground frame no horizontal force acts on the ball and it stays at rest relative to the ground. The train accelerates forward under it, so relative to the train the ball has acceleration $0 - a = -a$: it accelerates towards the rear at $a$.

No body exerts a backward force on the ball. To explain the motion with Newton's laws, the passenger must add a pseudo force $ma$ towards the rear, which is the signature of a non-inertial frame.`,
      commonMistakes: [
        "Choosing A: that is the ground observer's description, not the passenger's.",
        "Choosing C: no real force acts horizontally on a ball on a smooth floor.",
      ],
    },
    {
      key: "laws-of-motion-frames-p2",
      subtopic: "effective-gravity",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A bob hangs by a light string from the roof of a car moving on a straight level road. The string stays steady at $37^\circ$ to the vertical, with the bob displaced towards the rear of the car. What is the acceleration of the car? (Take $g = 10\ \text{m/s}^2$, $\tan37^\circ = 0.75$.)`,
      options: [
        { id: "A", text: md`$7.5\ \text{m/s}^2$, directed forward` },
        { id: "B", text: md`$7.5\ \text{m/s}^2$, directed backward` },
        { id: "C", text: md`$6\ \text{m/s}^2$, directed forward` },
        { id: "D", text: md`$13.3\ \text{m/s}^2$, directed forward` },
      ],
      correct: "A",
      hints: [
        "In the car's frame, the bob is in equilibrium under T, mg and a pseudo force opposite to the car's acceleration.",
        md`The bob is pushed towards the rear, so the pseudo force points backward. Then $\tan\theta = a/g$.`,
      ],
      solution: md`In the car's frame the bob is at rest under $T$, $mg$ and the pseudo force $ma$ opposite to the car's acceleration. Since the bob is displaced towards the rear, the pseudo force points backward, so the car's acceleration is **forward**. Balancing:

$$T\sin\theta = ma, \quad T\cos\theta = mg \quad\Rightarrow\quad a = g\tan37^\circ = 10 \times 0.75 = 7.5\ \text{m/s}^2.$$

(The car could be speeding up while moving forward, or slowing down while reversing; either way its acceleration points forward.)`,
      commonMistakes: [
        "Choosing B: the pseudo force is opposite to the frame's acceleration, so a backward tilt means a forward acceleration.",
        md`Choosing C: using $g\sin37^\circ$.`,
        md`Choosing D: using $g/\tan37^\circ$.`,
      ],
    },
    {
      key: "laws-of-motion-frames-p3",
      subtopic: "effective-gravity",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 5.9,
      tolerance: 0.03,
      unit: "m/s²",
      stem: md`A smooth incline of angle $30^\circ$ is fixed to the floor of a lift. The lift moves upward with a constant acceleration of $2\ \text{m/s}^2$. A small block is released from rest on the incline. Find the acceleration of the block relative to the incline, in $\text{m/s}^2$, correct to two decimal places. (Take $g = 9.8\ \text{m/s}^2$.)`,
      hints: [
        md`In the lift's frame, the pseudo force $ma_0$ acts downward, so the effective gravity is $g + a_0$.`,
        md`On a smooth incline the acceleration along it is $g_{\text{eff}}\sin\theta$.`,
      ],
      solution: md`In the lift's frame, the block feels its weight $mg$ and the pseudo force $ma_0$, both downward, so the effective gravity is

$$g_{\text{eff}} = g + a_0 = 9.8 + 2 = 11.8\ \text{m/s}^2 \ (\text{downward}).$$

The incline is smooth, so along it (relative to the incline):

$$a_{\text{rel}} = g_{\text{eff}}\sin30^\circ = 11.8 \times 0.5 = 5.90\ \text{m/s}^2.$$

The normal force is $m g_{\text{eff}}\cos30^\circ$, larger than it would be in a stationary lift.`,
      commonMistakes: [
        md`Using $g - a_0$ (pseudo force taken upward): $3.90\ \text{m/s}^2$.`,
        md`Ignoring the lift's acceleration: $g\sin30^\circ = 4.90\ \text{m/s}^2$.`,
      ],
    },
    {
      key: "laws-of-motion-frames-p4",
      subtopic: "pseudo-force",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A box of mass $20\ \text{kg}$ lies on the flat floor of a truck. The coefficients of static and kinetic friction between the box and the floor are $0.4$ and $0.3$. The truck, initially at rest, starts with a constant acceleration of $5\ \text{m/s}^2$ on a straight level road. What is the acceleration of the box relative to the truck? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$2\ \text{m/s}^2$ towards the rear of the truck` },
        { id: "B", text: md`$1\ \text{m/s}^2$ towards the rear of the truck` },
        { id: "C", text: md`$5\ \text{m/s}^2$ towards the rear of the truck` },
        { id: "D", text: "Zero; the box moves with the truck" },
      ],
      correct: "A",
      hints: [
        md`In the truck's frame, a pseudo force $ma_0$ acts on the box towards the rear. Can static friction (at most $\mu_s mg$) balance it?`,
        md`If the box slips, kinetic friction $\mu_k mg$ acts towards the front. Then $ma_0 - \mu_k mg = ma_{\text{rel}}$.`,
      ],
      solution: md`Work in the truck's frame. The pseudo force on the box is $ma_0 = 20 \times 5 = 100\ \text{N}$ towards the rear.

**Does it slip?** The largest static friction is $\mu_s mg = 0.4 \times 200 = 80\ \text{N} < 100\ \text{N}$, so the box slips towards the rear.

**While slipping,** kinetic friction $\mu_k mg = 0.3 \times 200 = 60\ \text{N}$ acts towards the front (opposing the relative motion):

$$ma_{\text{rel}} = 100 - 60 = 40\ \text{N} \quad\Rightarrow\quad a_{\text{rel}} = \frac{40}{20} = 2\ \text{m/s}^2 \ \text{towards the rear}.$$

**Ground check:** the only horizontal real force is friction, $60\ \text{N}$ forward, so the box accelerates at $3\ \text{m/s}^2$ forward; relative to the truck, $3 - 5 = -2\ \text{m/s}^2$. ✓`,
      commonMistakes: [
        md`Choosing B: using static instead of kinetic friction once the box slips ($5 - 4 = 1$).`,
        "Choosing C: ignoring friction altogether.",
        md`Choosing D: assuming static friction can always hold the box; it can only up to $\mu_s g = 4\ \text{m/s}^2$.`,
      ],
    },
    {
      key: "laws-of-motion-frames-p5",
      subtopic: "effective-gravity",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`A lift moves with a constant **upward** acceleration $a$ (with $a < g$). A person of mass $m$ stands on a weighing scale on its floor. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: md`The scale reads $m(g + a)$.` },
        { id: "B", text: md`A coin released from rest (relative to the lift) at a height $h$ above the floor reaches the floor after a time $\sqrt{\dfrac{2h}{g + a}}$.` },
        { id: "C", text: md`In the lift's frame, the pseudo force on the person has magnitude $ma$ and is directed upward.` },
        { id: "D", text: "If the cable snaps and the lift falls freely, the scale reads zero." },
      ],
      correct: ["A", "B", "D"],
      hints: [
        md`In the lift's frame the pseudo force is opposite to the lift's acceleration, so the effective gravity is $g + a$.`,
        md`In free fall the lift's acceleration is $g$ downward; what is $g_{\text{eff}}$ then?`,
      ],
      solution: md`In the lift's frame the pseudo force is $ma$ **downward** (opposite to the upward acceleration), so $g_{\text{eff}} = g + a$.

- **A — correct.** The person is at rest in the lift: $N = mg + ma = m(g + a)$.
- **B — correct.** Relative to the lift, the coin starts from rest and falls with $g + a$: $h = \tfrac12(g + a)t^2$, so $t = \sqrt{2h/(g + a)}$.
- **C — incorrect.** The pseudo force points opposite to the frame's acceleration, i.e. downward.
- **D — correct.** In free fall the lift's acceleration is $g$ downward, so $g_{\text{eff}} = 0$; the person needs no support and the scale reads zero.`,
      commonMistakes: [
        "Marking C: the pseudo force is always opposite to the frame's acceleration.",
        md`Rejecting B by using $g$ alone: relative to an upward-accelerating floor, the coin falls faster.`,
      ],
    },
  ],
};
