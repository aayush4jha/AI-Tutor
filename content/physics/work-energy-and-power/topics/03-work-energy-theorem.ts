import { md, type TopicContent } from "../../../types";

export const workEnergyTheorem: TopicContent = {
  slug: "work-energy-theorem",
  name: "Work-energy theorem",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "work-energy theorem",
    jee_advanced: "(implied by) Kinetic and potential energy; Work and power",
  },
  prerequisites: ["work-by-constant-and-variable-force", "kinetic-and-potential-energy"],
  subtopics: [
    { slug: "statement-and-proof", name: "Statement and derivation" },
    { slug: "net-work", name: "Adding the work of every force" },
    { slug: "variable-forces", name: "Variable forces and position-dependent friction" },
    { slug: "stopping-problems", name: "Stopping distances and resistive forces" },
  ],
  objectives: [
    "Derive the work-energy theorem W_net = ΔK from Newton's second law, for constant and for variable forces.",
    "Apply the theorem by adding the work done by every force acting on the body, including gravity, normal force and friction.",
    "Solve problems with position-dependent forces, where the constant-acceleration equations fail.",
    "Calculate average resistive forces and stopping distances from changes in kinetic energy.",
  ],
  misconceptions: [
    "Putting only the work of the applied force into W = ΔK and forgetting gravity or friction: the theorem uses the net work of all forces.",
    "Believing the theorem holds only for constant forces or only for conservative forces: it holds for any forces on a particle.",
    "Thinking zero net work means no forces act: it means only that the speed at the end equals the speed at the start.",
    "Writing ΔK = ½m(v − u)² instead of ½m(v² − u²).",
  ],
  keyFormulas: [
    { latex: String.raw`W_{\text{net}} = K_f - K_i = \tfrac12 mv^2 - \tfrac12 mu^2`, description: "Work-energy theorem" },
    { latex: String.raw`W_{\text{net}} = \int F_{\text{net}}\,dx`, description: "Net work by a variable net force along a line" },
    { latex: String.raw`F_{\text{avg}}\,d = \tfrac12 mu^2`, description: "Average resistive force that stops a body of speed u over distance d" },
    { latex: String.raw`d = \frac{u^2}{2\mu g}`, description: "Sliding distance on a rough level floor before stopping" },
  ],
  lesson: {
    title: "The Work-Energy Theorem",
    overview: md`Newton's second law connects force to acceleration at each instant. The work-energy theorem connects the total work done on a body over a whole journey to the change in its speed, without needing the time taken or the shape of the path. It is often the fastest route through a mechanics problem, and it works even when the forces change from point to point. In this lesson you will derive it, learn to account for every force, and apply it to stopping distances, bullets and variable friction.`,
    sections: [
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving the theorem",
        markdown: md`**Constant force.** A constant net force $F$ gives constant acceleration $a = F/m$. Over a displacement $s$, the kinematic equation $v^2 = u^2 + 2as$ becomes, after multiplying by $\tfrac{m}{2}$,

$$\tfrac12 mv^2 - \tfrac12 mu^2 = mas = Fs.$$

The right side is the net work; the left side is the change in kinetic energy.

**Any force.** For a net force that varies, write $a = v\,\dfrac{dv}{dx}$:

$$W_{\text{net}} = \int_{x_i}^{x_f} F_{\text{net}}\,dx = \int_{x_i}^{x_f} m v \frac{dv}{dx}\,dx = \int_u^v m v\,dv = \tfrac12 mv^2 - \tfrac12 mu^2.$$

So, for a particle, in all cases,

$$\boxed{\,W_{\text{net}} = \Delta K\,}$$

The **net work done by all the forces** on a body equals the **change in its kinetic energy**. The same derivation works in three dimensions using $\vec{F}\cdot d\vec{r}$.

What the theorem tells you:

- positive net work speeds the body up, negative net work slows it down;
- zero net work means the final speed equals the initial speed (forces may still act, as for a crate pushed at constant velocity);
- it is a **scalar** equation, so it gives the speed but not the direction of motion.`,
      },
      {
        kind: "concept",
        id: "using-the-theorem",
        title: "Using the theorem: account for every force",
        markdown: md`A reliable routine:

1. **Choose the body and the two instants** (start and end) you care about.
2. **List every force** acting on the body: applied forces, gravity, normal force, tension, friction, spring force, air resistance.
3. **Find the work done by each** over the motion. Gravity: $-mg\,\Delta h$. Normal force on a fixed surface: zero. Kinetic friction of constant size $f$ over a path length $s$: $-fs$.
4. **Add them** and set the total equal to $\tfrac12 mv^2 - \tfrac12 mu^2$.

**When to prefer it over Newton's laws:**

- the question asks for a speed or a distance, not a time;
- the path is curved (a smooth slide, a ramp of unknown shape), so tracking the acceleration is hard but the work done by gravity is simply $mgh$;
- the force varies with position, $F(x)$, so the constant-acceleration equations fail but $\int F\,dx$ is easy.

**Sliding to a stop.** On a rough level floor the only force doing work is kinetic friction $\mu mg$, so $-\mu mg\,d = 0 - \tfrac12 mu^2$, which gives

$$d = \frac{u^2}{2\mu g}.$$

The stopping distance grows as $u^2$ and does not depend on the mass.`,
      },
      {
        kind: "example",
        id: "example-bullet",
        title: "Worked example: a bullet entering a block",
        problem: md`A bullet of mass $20\ \text{g}$ moving at $300\ \text{m/s}$ strikes a fixed wooden block and comes to rest after penetrating $6\ \text{cm}$ into it. Find the average resistive force exerted by the wood on the bullet.`,
        solution: md`Take the bullet as the body. During penetration the only significant force doing work is the resistance of the wood (the bullet's weight is negligible in comparison).

Initial kinetic energy:

$$K_i = \tfrac12 (0.02)(300)^2 = 0.01 \times 90000 = 900\ \text{J}.$$

The bullet stops, so $K_f = 0$. By the work-energy theorem, the work done by the average resistive force $F$ over $d = 0.06\ \text{m}$ is

$$-F d = 0 - 900 \quad\Rightarrow\quad F = \frac{900}{0.06} = 1.5 \times 10^4\ \text{N}.$$

That is about $75\,000$ times the bullet's weight, which is why its weight could be ignored. Note that this is an *average over distance*; the actual force may vary as the bullet slows.`,
      },
      {
        kind: "check",
        id: "check-constant-velocity",
        title: "Quick check",
        prompt: md`A worker pushes a heavy carton at constant velocity across a rough horizontal floor. Over a displacement of $5\ \text{m}$, the net work done on the carton is:`,
        options: [
          { id: "A", text: "positive, equal to the work done by the worker" },
          { id: "B", text: "negative, equal to the work done by friction" },
          { id: "C", text: "zero" },
          { id: "D", text: "impossible to find without knowing the coefficient of friction" },
        ],
        correctOptionId: "C",
        explanation: md`The velocity is constant, so the kinetic energy does not change and $W_{\text{net}} = \Delta K = 0$. The worker does positive work and friction does an equal amount of negative work; they cancel. Neither value is needed to answer the question.`,
      },
      {
        kind: "concept",
        id: "variable-forces",
        title: "When the force depends on position",
        markdown: md`Suppose friction is not uniform: a floor gets rougher further from a door, so that $\mu = kx$. Then the friction force $kx\,mg$ grows with distance, the deceleration is not constant, and $v^2 = u^2 + 2as$ cannot be used. The work-energy theorem handles this without fuss:

$$W_f = -\int_0^d k x\,mg\,dx = -\tfrac12 k mg\,d^2.$$

Setting $W_f = 0 - \tfrac12 mu^2$ gives $d = u\big/\sqrt{kg}$.

The same idea applies to any $F(x)$: integrate to get the work, and equate it to $\Delta K$. A useful corollary: **the speed is greatest where the net force becomes zero**, because before that point the net work is still increasing the kinetic energy and after it the net work starts reducing it.`,
      },
      {
        kind: "example",
        id: "example-variable-friction",
        title: "Worked example: a floor that gets rougher",
        problem: md`A block is sent sliding along a horizontal floor with an initial speed of $4\ \text{m/s}$. The coefficient of kinetic friction increases with distance as $\mu = 0.1x$, where $x$ is the distance (in metres) from the starting point. How far does the block slide before it stops? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`The friction force at position $x$ is $\mu mg = 0.1x\,mg$, opposite to the motion. Its work over a distance $d$ is

$$W_f = -\int_0^d 0.1x\,mg\,dx = -0.05\,mg\,d^2.$$

Gravity and the normal force do no work on a horizontal floor. The work-energy theorem gives

$$-0.05\,mg\,d^2 = 0 - \tfrac12 m u^2 \quad\Rightarrow\quad d^2 = \frac{u^2}{0.1\,g} = \frac{16}{1} = 16.$$

$$d = 4\ \text{m}.$$

The mass cancels. Using the constant-$\mu$ formula $u^2/(2\mu g)$ with some "average" $\mu$ would need a guess for that average; the integral removes the guesswork.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $W_{\text{net}} = \Delta K = \tfrac12 mv^2 - \tfrac12 mu^2$ for any forces, constant or variable.
- Include the work of **every** force: gravity ($-mg\,\Delta h$), friction ($-fs$), normal force (zero on a fixed surface), applied forces, springs.
- Zero net work means unchanged speed, not absence of forces.
- Average resistive force over a distance $d$: $F = \Delta K / d$.
- Sliding on a rough level floor: $d = u^2/(2\mu g)$, independent of mass.
- For $F(x)$, integrate; the speed is maximum where the net force is zero.`,
      },
    ],
  },
  notes: md`## Work-energy theorem

### Statement
$$W_{\text{net}} = K_f - K_i = \tfrac12 mv^2 - \tfrac12 mu^2$$
The net work done by **all** forces on a particle equals the change in its kinetic energy. Valid for constant and variable forces, conservative or not.

### Derivation
Constant force: multiply $v^2 = u^2 + 2as$ by $\tfrac{m}{2}$ to get $\tfrac12 mv^2 - \tfrac12 mu^2 = Fs$.
Variable force: with $a = v\,dv/dx$,
$$\int F\,dx = \int mv\,dv = \Delta K$$

### Method
1. Choose the body and the initial and final instants.
2. List every force.
3. Work of each: gravity $-mg\,\Delta h$; kinetic friction $-fs$ ($s$ = path length); normal force on a fixed surface $0$; variable force $\int F\,dx$.
4. Sum and equate to $\Delta K$.

### Standard results
- Sliding to rest on a rough level floor: $d = \dfrac{u^2}{2\mu g}$ (independent of mass, proportional to $u^2$).
- Average resistive force stopping a body over distance $d$: $F = \dfrac{mu^2}{2d}$.
- Identical planks, each removing the same energy $\Delta K$: the number of planks a bullet can pierce is $K_i / \Delta K$ (round up for the plank it stops in).
- Under a variable force, the speed is maximum where $F_{\text{net}} = 0$.

### When to use it
- Speeds and distances asked, time not needed.
- Curved or unknown paths.
- Position-dependent forces.
Use Newton's laws instead when the time or the acceleration at an instant is asked.

### Common mistakes
- Omitting the work of gravity or friction.
- Writing $\tfrac12 m(v - u)^2$ for $\Delta K$.
- Assuming the speed falls linearly with distance through a resistive medium; it is the kinetic energy that falls linearly (for a constant force).
- Using the work-energy theorem to find a direction: it is a scalar equation.`,
  practice: [
    {
      key: "work-energy-and-power-wet-p1",
      subtopic: "statement-and-proof",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ block at rest on a smooth horizontal surface is pushed by a constant horizontal force of $10\ \text{N}$ through $5\ \text{m}$. What is its speed at the end of this displacement?`,
      options: [
        { id: "A", text: md`$5.0\ \text{m/s}$` },
        { id: "B", text: md`$7.1\ \text{m/s}$` },
        { id: "C", text: md`$10\ \text{m/s}$` },
        { id: "D", text: md`$25\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "The surface is smooth, so the only force doing work is the push.",
        md`$W = 10 \times 5 = 50\ \text{J} = \tfrac12 (2) v^2$.`,
      ],
      solution: md`The normal force and gravity are perpendicular to the motion and do no work; there is no friction. So

$$W_{\text{net}} = 10 \times 5 = 50\ \text{J} = \tfrac12 (2) v^2 - 0 \quad\Rightarrow\quad v^2 = 50,\ \ v = \sqrt{50} \approx 7.1\ \text{m/s}.$$`,
      commonMistakes: [
        md`Choosing 5.0 m/s: the factor $\tfrac12$ in the kinetic energy was dropped ($50 = 2v^2$).`,
        md`Choosing 10 m/s: the mass was left out ($v^2 = 2W$).`,
      ],
    },
    {
      key: "work-energy-and-power-wet-p2",
      subtopic: "stopping-problems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A carrom striker slides across a rough horizontal board with an initial speed of $5\ \text{m/s}$. The coefficient of kinetic friction between the striker and the board is $0.25$. How far does it slide before stopping? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$1.25\ \text{m}$` },
        { id: "B", text: md`$2\ \text{m}$` },
        { id: "C", text: md`$5\ \text{m}$` },
        { id: "D", text: md`$10\ \text{m}$` },
      ],
      correct: "C",
      hints: [
        "Only friction does work. Its size is μmg and it acts over the whole sliding distance.",
        md`Set $-\mu mg\,d = 0 - \tfrac12 mu^2$.`,
      ],
      solution: md`$$-\mu mg\,d = -\tfrac12 mu^2 \quad\Rightarrow\quad d = \frac{u^2}{2\mu g} = \frac{25}{2 \times 0.25 \times 10} = \frac{25}{5} = 5\ \text{m}.$$

The mass of the striker cancels.`,
      commonMistakes: [
        md`Choosing 10 m: the factor $\tfrac12$ in the kinetic energy was dropped.`,
        md`Choosing 2 m: that is the stopping *time* in seconds, $u/(\mu g)$, read as a distance.`,
        md`Choosing 1.25 m: that is $u^2/(2g)$, with $\mu$ left out.`,
      ],
    },
    {
      key: "work-energy-and-power-wet-p3",
      subtopic: "stopping-problems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 264.6,
      tolerance: 1.3,
      unit: "m/s",
      stem: md`A bullet moving at $500\ \text{m/s}$ passes through a fixed wooden plank and emerges at $400\ \text{m/s}$. It then passes through a second, identical plank. Assuming the plank exerts the same constant resistive force each time, find the speed of the bullet, in m/s, as it emerges from the second plank. Give your answer to one decimal place.`,
      hints: [
        "Each identical plank does the same (negative) work on the bullet, so each removes the same kinetic energy.",
        md`Energy removed per plank $\propto 500^2 - 400^2$. Subtract this again from $400^2$.`,
      ],
      solution: md`Each plank does work $-Fd$, the same for both, so each removes the same kinetic energy:

$$\tfrac12 m(500^2 - 400^2) = \tfrac12 m (90\,000).$$

After the second plank:

$$\tfrac12 m v^2 = \tfrac12 m (400^2) - \tfrac12 m (90\,000) \quad\Rightarrow\quad v^2 = 160\,000 - 90\,000 = 70\,000.$$

$$v = \sqrt{70\,000} \approx 264.6\ \text{m/s}.$$

The speed drops by $100\ \text{m/s}$ in the first plank but by about $135\ \text{m/s}$ in the second: it is the kinetic energy, not the speed, that falls by equal amounts.`,
      commonMistakes: [
        "Answering 300 m/s: assuming each plank reduces the speed by the same amount.",
        "Answering 320 m/s: assuming each plank reduces the speed by the same fraction (to 80%).",
      ],
    },
    {
      key: "work-energy-and-power-wet-p4",
      subtopic: "net-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ block is released from rest at the top of a rough incline of length $5\ \text{m}$ inclined at $37^\circ$ to the horizontal. The coefficient of kinetic friction is $0.5$. What is its speed at the bottom? Take $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0.6$ and $\cos 37^\circ = 0.8$.`,
      options: [
        { id: "A", text: md`$\sqrt{20}\ \text{m/s} \approx 4.5\ \text{m/s}$` },
        { id: "B", text: md`$\sqrt{30}\ \text{m/s} \approx 5.5\ \text{m/s}$` },
        { id: "C", text: md`$\sqrt{60}\ \text{m/s} \approx 7.7\ \text{m/s}$` },
        { id: "D", text: md`$10\ \text{m/s}$` },
      ],
      correct: "A",
      hints: [
        "Three forces act: gravity, the normal force and friction. Which of them do work?",
        md`$W_g = mg\sin 37^\circ \times 5$ and $W_f = -\mu mg\cos 37^\circ \times 5$.`,
      ],
      solution: md`Over the $5\ \text{m}$ slide:

- gravity: $W_g = mg\sin 37^\circ \times 5 = 2 \times 10 \times 0.6 \times 5 = 60\ \text{J}$;
- normal force: perpendicular to the incline, $W_N = 0$;
- friction: $f = \mu mg\cos 37^\circ = 0.5 \times 2 \times 10 \times 0.8 = 8\ \text{N}$, so $W_f = -8 \times 5 = -40\ \text{J}$.

$$W_{\text{net}} = 60 - 40 = 20\ \text{J} = \tfrac12 (2) v^2 \quad\Rightarrow\quad v = \sqrt{20} \approx 4.5\ \text{m/s}.$$`,
      commonMistakes: [
        md`Choosing $\sqrt{60}$: friction was ignored.`,
        md`Choosing $\sqrt{30}$: the normal force was taken as $mg\sin 37^\circ$ instead of $mg\cos 37^\circ$.`,
        md`Choosing 10 m/s: the work of friction was added instead of subtracted.`,
      ],
    },
    {
      key: "work-energy-and-power-wet-p5",
      subtopic: "variable-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      answer: 8,
      unit: "m/s",
      stem: md`A particle of mass $0.5\ \text{kg}$ starts from rest at $x = 0$ and moves along the $x$-axis under a single force $F = (8 - 2x)\ \text{N}$, where $x$ is in metres. Find the maximum speed of the particle, in m/s.`,
      hints: [
        "While the force is positive it keeps speeding the particle up. Where does it stop doing so?",
        md`The speed is maximum where $F = 0$, at $x = 4\ \text{m}$. Find the work done from $0$ to $4\ \text{m}$.`,
      ],
      solution: md`The force is positive for $x < 4\ \text{m}$ and negative beyond, so the particle speeds up until $x = 4\ \text{m}$ and slows down after it. The maximum speed is at $x = 4\ \text{m}$.

Work done from $x = 0$ to $x = 4\ \text{m}$:

$$W = \int_0^4 (8 - 2x)\,dx = \Big[\,8x - x^2\,\Big]_0^4 = 32 - 16 = 16\ \text{J}.$$

Work-energy theorem:

$$16 = \tfrac12 (0.5) v_{\max}^2 \quad\Rightarrow\quad v_{\max}^2 = 64,\ \ v_{\max} = 8\ \text{m/s}.$$

(The particle comes momentarily to rest at $x = 8\ \text{m}$, where the total work is again zero, and then returns.)`,
      commonMistakes: [
        md`Integrating up to $x = 8\ \text{m}$, where the total work is zero, and concluding the speed there is the maximum.`,
        md`Using $F(0) = 8\ \text{N}$ as a constant force over the whole $4\ \text{m}$ (gives $32\ \text{J}$ and $v \approx 11.3\ \text{m/s}$).`,
      ],
    },
  ],
};
