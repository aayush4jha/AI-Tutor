import { md, type TopicContent } from "../../../types";

export const workByConstantAndVariableForce: TopicContent = {
  slug: "work-by-constant-and-variable-force",
  name: "Work by constant and variable forces",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Work done by a constant force and a variable force",
    jee_advanced: "Work and power",
  },
  prerequisites: [],
  subtopics: [
    { slug: "constant-force", name: "Work done by a constant force" },
    { slug: "sign-of-work", name: "Positive, negative and zero work" },
    { slug: "variable-force", name: "Work done by a variable force" },
    { slug: "force-displacement-graphs", name: "Work from force–displacement graphs" },
  ],
  objectives: [
    "Calculate the work done by a constant force using the dot product, W = F·d = Fd cos θ.",
    "Determine the sign of the work done by each force (applied, gravity, normal, friction, tension) in a given motion.",
    "Evaluate the work done by a variable force by integration, including along a curved path in two dimensions.",
    "Interpret the signed area under a force–displacement graph as the work done.",
  ],
  misconceptions: [
    "Taking work as force × distance whatever the direction: only the component of force along the displacement does work, so a force perpendicular to the motion does none.",
    "Believing friction always does negative work: static friction on a box resting in an accelerating truck points forward and does positive work in the ground frame.",
    "Thinking that holding a heavy bag still is work in the physics sense: the muscles tire, but the bag does not move, so the force on it does zero work.",
    "Counting the area below the displacement axis of an F–x graph as positive: a negative force over a positive displacement does negative work.",
  ],
  keyFormulas: [
    { latex: String.raw`W = \vec{F}\cdot\vec{d} = Fd\cos\theta`, description: "Work by a constant force; θ is the angle between force and displacement" },
    { latex: String.raw`W = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z`, description: "Constant force, component form" },
    { latex: String.raw`W = \int_{x_1}^{x_2} F(x)\,dx`, description: "Variable force along a line: signed area under the F–x graph" },
    { latex: String.raw`W = \int \left(F_x\,dx + F_y\,dy + F_z\,dz\right)`, description: "Variable force along a path in space" },
    { latex: String.raw`W_{\text{net}} = \sum_i W_i`, description: "Net work is the sum of the works done by the individual forces" },
  ],
  lesson: {
    title: "Work Done by Constant and Variable Forces",
    overview: md`In physics, a force does work only when its point of application moves and the force has a component along that motion. This lesson builds the definition $W = \vec{F}\cdot\vec{d}$ from scratch, shows how to decide whether a force does positive, negative or zero work, and extends the idea to forces that change from point to point, where work becomes an integral and the area under a force–displacement graph. Work is the bridge to every energy idea in the rest of this chapter.`,
    sections: [
      {
        kind: "concept",
        id: "definition-of-work",
        title: "What work means in physics",
        markdown: md`Suppose a constant force $\vec{F}$ acts on a body while the body undergoes a displacement $\vec{d}$. The **work done by that force** is

$$W = \vec{F}\cdot\vec{d} = Fd\cos\theta,$$

where $\theta$ is the angle between $\vec{F}$ and $\vec{d}$. Two ways of reading $Fd\cos\theta$ give the same number:

- $(F\cos\theta)\,d$: the component of the force along the displacement, times the displacement;
- $F\,(d\cos\theta)$: the force, times the component of the displacement along the force.

Some facts follow straight from the definition.

- **Work is a scalar.** It has a sign but no direction.
- **Units.** $1\ \text{J} = 1\ \text{N m} = 1\ \text{kg m}^2/\text{s}^2$. Other units you will meet: $1\ \text{erg} = 10^{-7}\ \text{J}$, $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, $1\ \text{kWh} = 3.6 \times 10^{6}\ \text{J}$. Dimensions: $[ML^2T^{-2}]$.
- **No displacement, no work.** A porter standing still on a railway platform with a 20 kg suitcase on his head is tired, but the force he exerts on the suitcase does no work, because the suitcase does not move.
- **Work is done by a particular force.** Always say *which* force: "the work done by gravity", "the work done by friction". The **net work** is the sum of the works done by all the forces, which for a particle also equals $\vec{F}_{\text{net}}\cdot\vec{d}$ when every force is constant.

In component form, with $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$ and $\vec{d} = \Delta x\,\hat{i} + \Delta y\,\hat{j} + \Delta z\,\hat{k}$,

$$W = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z.$$

For a constant force only the **net displacement** matters, not the path: the work is the same whether the body goes straight or wanders, as long as it starts and ends at the same points.`,
      },
      {
        kind: "concept",
        id: "sign-of-work",
        title: "Positive, negative and zero work",
        markdown: md`The sign of $W = Fd\cos\theta$ is the sign of $\cos\theta$.

| Angle between $\vec{F}$ and $\vec{d}$ | Work | Example |
|---|---|---|
| $0 \le \theta < 90^\circ$ | positive | gravity on a falling mango; your pull on a trolley you drag forward |
| $\theta = 90^\circ$ | zero | normal force on a block sliding on a fixed floor; tension in a string whirling a stone in a horizontal circle |
| $90^\circ < \theta \le 180^\circ$ | negative | gravity on a ball thrown upward; kinetic friction on a block sliding across a fixed floor |

Positive work by a force feeds energy *into* the body; negative work takes energy *out*. We will make this precise with the work-energy theorem.

Three cases trap students:

1. **Friction is not always negative.** A box resting on the floor of a truck that accelerates forward is pushed forward by static friction, and the box moves forward relative to the ground. Here friction does **positive** work on the box.
2. **The normal force is not always zero-work.** On a fixed surface it is perpendicular to the motion, so it does no work. But the floor of a lift accelerating upward pushes a passenger upward while the passenger moves upward: positive work.
3. **Centripetal forces do no work.** Whenever a force stays perpendicular to the velocity at every instant, for example the tension in a string keeping a stone in uniform circular motion, it does zero work, so it cannot change the speed.`,
      },
      {
        kind: "example",
        id: "example-incline",
        title: "Worked example: every force on an incline",
        problem: md`A $5\ \text{kg}$ block is pulled $4\ \text{m}$ up a rough incline of angle $30^\circ$ by a force of $50\ \text{N}$ acting parallel to the incline. The coefficient of kinetic friction is $0.2$. Taking $g = 10\ \text{m/s}^2$, find the work done by (a) the applied force, (b) gravity, (c) the normal force, (d) friction, and (e) the net work.`,
        solution: md`The displacement is $d = 4\ \text{m}$ up the incline.

**(a) Applied force.** It is parallel to the displacement ($\theta = 0$):

$$W_F = 50 \times 4 = 200\ \text{J}.$$

**(b) Gravity.** The component of $mg$ along the incline is $mg\sin 30^\circ = 5 \times 10 \times 0.5 = 25\ \text{N}$, pointing down the slope, opposite to the motion:

$$W_g = -25 \times 4 = -100\ \text{J}.$$

Check: the block rises $h = 4\sin 30^\circ = 2\ \text{m}$, and $-mgh = -5 \times 10 \times 2 = -100\ \text{J}$. ✓

**(c) Normal force.** It is perpendicular to the incline, so $W_N = 0$.

**(d) Friction.** $N = mg\cos 30^\circ = 50 \times 0.866 = 43.3\ \text{N}$, so kinetic friction is $f = 0.2 \times 43.3 = 8.66\ \text{N}$, down the slope:

$$W_f = -8.66 \times 4 \approx -34.6\ \text{J}.$$

**(e) Net work.**

$$W_{\text{net}} = 200 - 100 + 0 - 34.6 \approx 65.4\ \text{J}.$$

Equivalently, the net force along the incline is $50 - 25 - 8.66 = 16.34\ \text{N}$, and $16.34 \times 4 \approx 65.4\ \text{J}$. This positive net work means the block speeds up.`,
      },
      {
        kind: "check",
        id: "check-zero-work",
        title: "Quick check",
        prompt: md`A stone tied to a string is whirled in a horizontal circle at constant speed. Over one complete revolution, the work done by the tension in the string is:`,
        options: [
          { id: "A", text: md`positive, because the tension pulls the stone round the circle` },
          { id: "B", text: md`negative, because the tension points inward while the stone moves outward` },
          { id: "C", text: md`zero, because the tension is always perpendicular to the velocity` },
          { id: "D", text: md`$T \times 2\pi r$, the tension times the circumference` },
        ],
        correctOptionId: "C",
        explanation: md`At every instant the tension points toward the centre while the velocity is tangent to the circle, so $\vec{T}\cdot d\vec{r} = 0$ for every small step. Adding up zero contributions gives zero work, which is why the tension cannot change the stone's speed. Option D multiplies a force by a path length without the $\cos\theta$ factor.`,
      },
      {
        kind: "concept",
        id: "variable-force",
        title: "Work done by a variable force",
        markdown: md`When the force changes with position, $W = Fd$ no longer works, because there is no single value of $F$. The fix is to cut the displacement into tiny steps $dx$, so small that the force is effectively constant over each one. The work in one step is $F(x)\,dx$, and the total is the sum of all these pieces, which becomes an integral:

$$W = \int_{x_1}^{x_2} F(x)\,dx.$$

**Graphically**, $F(x)\,dx$ is the area of a thin strip under the $F$–$x$ graph, so the work equals the **signed area** under the graph between $x_1$ and $x_2$:

- area above the $x$-axis (force along $+x$, motion along $+x$) counts as **positive** work;
- area below the axis counts as **negative** work.

The graph below shows a force that rises from $0$ to $10\ \text{N}$ over the first $2\ \text{m}$, stays at $10\ \text{N}$ until $x = 5\ \text{m}$, then falls steadily, crossing zero at $x = 7\ \text{m}$ and reaching $-5\ \text{N}$ at $x = 8\ \text{m}$. The work from $x = 0$ to $x = 8\ \text{m}$ is

$$W = \underbrace{\tfrac12(2)(10)}_{10} + \underbrace{(3)(10)}_{30} + \underbrace{\tfrac12(2)(10)}_{10} - \underbrace{\tfrac12(1)(5)}_{2.5} = 47.5\ \text{J}.$$

**In two or three dimensions**, the small step is a vector $d\vec{r} = dx\,\hat{i} + dy\,\hat{j} + dz\,\hat{k}$, and

$$W = \int \vec{F}\cdot d\vec{r} = \int \left(F_x\,dx + F_y\,dy + F_z\,dz\right),$$

evaluated along the actual path. If the path is given as $y = f(x)$, replace $y$ by $f(x)$ and $dy$ by $f'(x)\,dx$, so the whole integral is in terms of $x$.`,
        plot: {
          title: "Force–displacement graph: work = signed area",
          xLabel: "x (m)",
          yLabel: "F (N)",
          xDomain: [0, 8],
          yDomain: [-6, 12],
          series: [
            { label: "F(x)", points: [[0, 0], [2, 10], [5, 10], [7, 0], [8, -5]] },
            { label: "F = 0", points: [[0, 0], [8, 0]], dashed: true },
          ],
          annotations: [
            { x: 3.5, y: 5, text: "positive work" },
            { x: 7.5, y: -3.5, text: "negative work" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-variable-force",
        title: "Worked example: integrating a position-dependent force",
        problem: md`A particle moves along the $x$-axis under a force $F = (2 + 3x^2)\ \text{N}$, where $x$ is in metres. Find the work done by this force as the particle moves from $x = 1\ \text{m}$ to $x = 3\ \text{m}$.`,
        solution: md`The force changes with $x$, so integrate:

$$W = \int_{1}^{3} (2 + 3x^2)\,dx = \Big[\,2x + x^3\,\Big]_{1}^{3} = (6 + 27) - (2 + 1) = 30\ \text{J}.$$

A tempting shortcut fails here: the force at the midpoint $x = 2$ is $14\ \text{N}$, and $14 \times 2 = 28\ \text{J}$, which is wrong. The midpoint value gives the average force only when $F$ varies linearly with $x$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Constant force: $W = \vec{F}\cdot\vec{d} = Fd\cos\theta = F_x\Delta x + F_y\Delta y + F_z\Delta z$. Unit: joule.
- Sign: positive for $\theta < 90^\circ$, zero for $\theta = 90^\circ$, negative for $\theta > 90^\circ$. Always name the force whose work you compute.
- A force perpendicular to the velocity at every instant does no work and cannot change the speed.
- Friction and normal forces can do positive, negative or zero work, depending on the motion.
- Variable force: $W = \displaystyle\int_{x_1}^{x_2} F\,dx$, the signed area under the $F$–$x$ graph; in 2D or 3D, $W = \displaystyle\int (F_x\,dx + F_y\,dy + F_z\,dz)$ along the path.
- Net work $=$ sum of the works done by all the forces.`,
      },
    ],
  },
  notes: md`## Work by constant and variable forces

### Definition
Work done by a constant force $\vec{F}$ during a displacement $\vec{d}$:
$$W = \vec{F}\cdot\vec{d} = Fd\cos\theta = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z$$
Scalar; SI unit joule ($1\ \text{J} = 1\ \text{N m}$); dimensions $[ML^2T^{-2}]$. Also $1\ \text{erg} = 10^{-7}\ \text{J}$, $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$.

### Sign of work
| $\theta$ | Work | Typical case |
|---|---|---|
| $< 90^\circ$ | $+$ | gravity on a falling body |
| $= 90^\circ$ | $0$ | normal force on a fixed surface; centripetal tension |
| $> 90^\circ$ | $-$ | kinetic friction on a block sliding over a fixed floor |

- Zero work also when the point of application does not move.
- Static friction on a box in an accelerating truck does **positive** work (ground frame).
- A force always perpendicular to the velocity does no work.

### Constant force: path does not matter
Only the net displacement enters $W = \vec{F}\cdot\vec{d}$. Gravity on a body that rises by $h$ along any path does $W_g = -mgh$.

### Variable force
$$W = \int_{x_1}^{x_2} F(x)\,dx \qquad W = \int \left(F_x\,dx + F_y\,dy + F_z\,dz\right)$$
- One dimension: work $=$ signed area under the $F$–$x$ graph; area below the axis is negative.
- Along a curve $y = f(x)$: substitute $y = f(x)$ and $dy = f'(x)\,dx$.
- The force at the midpoint gives the average force only if $F$ is linear in $x$.

### Net work
$$W_{\text{net}} = \sum W_i = \left(\sum \vec{F}_i\right)\cdot\vec{d}\ \ \text{(constant forces on a particle)}$$

### Common mistakes
- Multiplying force by distance without the $\cos\theta$ factor.
- Using the final position vector instead of the displacement in $\vec{F}\cdot\vec{d}$.
- Assuming friction always does negative work.
- Adding magnitudes of areas on an $F$–$x$ graph instead of signed areas.`,
  practice: [
    {
      key: "work-energy-and-power-work-p1",
      subtopic: "constant-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A constant force $\vec{F} = (3\hat{i} + 4\hat{j})\ \text{N}$ acts on a particle as it moves from the point $(1\ \text{m}, 2\ \text{m})$ to the point $(4\ \text{m}, -1\ \text{m})$. What is the work done by this force?`,
      options: [
        { id: "A", text: md`$8\ \text{J}$` },
        { id: "B", text: md`$-3\ \text{J}$` },
        { id: "C", text: md`$3\ \text{J}$` },
        { id: "D", text: md`$21\ \text{J}$` },
      ],
      correct: "B",
      hints: [
        "Work by a constant force depends on the displacement vector, not on the final position.",
        md`Find $\vec{d} = \vec{r}_2 - \vec{r}_1$, then compute $F_x\,\Delta x + F_y\,\Delta y$.`,
      ],
      solution: md`The displacement is

$$\vec{d} = (4 - 1)\hat{i} + (-1 - 2)\hat{j} = (3\hat{i} - 3\hat{j})\ \text{m}.$$

$$W = \vec{F}\cdot\vec{d} = (3)(3) + (4)(-3) = 9 - 12 = -3\ \text{J}.$$

The work is negative because the force has a larger component opposite to the displacement ($+y$ force, $-y$ motion) than along it.`,
      commonMistakes: [
        md`Choosing 8 J: that is $\vec{F}\cdot\vec{r}_2$, using the final position instead of the displacement.`,
        md`Choosing 21 J: that adds $9$ and $12$, ignoring the sign of the $y$-displacement.`,
      ],
    },
    {
      key: "work-energy-and-power-work-p2",
      subtopic: "sign-of-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A wooden crate rests on the flat floor of a truck. The truck accelerates forward along a straight level road, and the crate moves with the truck without slipping. In the frame of the ground, the work done by the friction force on the crate is:`,
      options: [
        { id: "A", text: "zero, because static friction never does work" },
        { id: "B", text: "negative, because friction always opposes motion" },
        { id: "C", text: "positive, because friction acts forward and the crate moves forward" },
        { id: "D", text: "zero, because the crate does not move relative to the truck" },
      ],
      correct: "C",
      hints: [
        "What horizontal force makes the crate speed up along with the truck?",
        "Friction opposes relative slipping, not motion itself. Which way would the crate slip relative to the truck floor if the floor were smooth?",
      ],
      solution: md`The only horizontal force on the crate is friction from the floor. The crate accelerates forward, so by Newton's second law this friction must point **forward**. (Without it, the crate would slide backward relative to the floor; friction opposes that tendency.)

In the ground frame the crate moves forward, in the same direction as the friction force, so $\theta = 0$ and the work done by friction is **positive**. This positive work is what increases the crate's kinetic energy.`,
      commonMistakes: [
        "Choosing B: friction opposes relative sliding between surfaces, not the motion of the body.",
        "Choosing D: work is computed from the displacement in the chosen frame (here the ground), not relative to the truck.",
      ],
    },
    {
      key: "work-energy-and-power-work-p3",
      subtopic: "variable-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 16,
      unit: "J",
      stem: md`A particle moves along the $x$-axis from $x = 0$ to $x = 8\ \text{m}$ under the action of a force $F = (10 - 2x)\ \text{N}$ directed along the $x$-axis, where $x$ is in metres. Find the work done by this force, in joules.`,
      hints: [
        "The force changes with position, so integrate F dx.",
        md`Note that $F$ becomes negative for $x > 5\ \text{m}$; the integral takes care of the sign automatically.`,
      ],
      solution: md`$$W = \int_0^8 (10 - 2x)\,dx = \Big[\,10x - x^2\,\Big]_0^8 = 80 - 64 = 16\ \text{J}.$$

**Check with areas.** From $x = 0$ to $5\ \text{m}$ the force is positive: triangle of area $\tfrac12(5)(10) = 25\ \text{J}$. From $5$ to $8\ \text{m}$ it is negative, reaching $-6\ \text{N}$: triangle of area $\tfrac12(3)(6) = 9\ \text{J}$, counted negative. Net work $= 25 - 9 = 16\ \text{J}$.`,
      commonMistakes: [
        "Adding the two areas as 25 + 9 = 34 J instead of treating the area below the axis as negative.",
        md`Multiplying the force at the end, $F(8) = -6\ \text{N}$, by $8\ \text{m}$.`,
      ],
    },
    {
      key: "work-energy-and-power-work-p4",
      subtopic: "force-displacement-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A force acting on a particle along the $x$-axis varies with position as follows: it increases uniformly from $0$ at $x = 0$ to $12\ \text{N}$ at $x = 3\ \text{m}$, stays at $12\ \text{N}$ up to $x = 6\ \text{m}$, and then decreases uniformly to $-6\ \text{N}$ at $x = 9\ \text{m}$. What is the work done by the force as the particle moves from $x = 0$ to $x = 9\ \text{m}$?`,
      options: [
        { id: "A", text: md`$69\ \text{J}$` },
        { id: "B", text: md`$54\ \text{J}$` },
        { id: "C", text: md`$63\ \text{J}$` },
        { id: "D", text: md`$72\ \text{J}$` },
      ],
      correct: "C",
      hints: [
        "Sketch the graph and split the area into a triangle, a rectangle and the final sloping part.",
        md`On the last part the force falls by $18\ \text{N}$ over $3\ \text{m}$, so it crosses zero at $x = 8\ \text{m}$.`,
      ],
      solution: md`Split the signed area under the $F$–$x$ graph.

- $0$ to $3\ \text{m}$ (triangle): $\tfrac12(3)(12) = 18\ \text{J}$.
- $3$ to $6\ \text{m}$ (rectangle): $(3)(12) = 36\ \text{J}$.
- $6$ to $9\ \text{m}$: the force falls at $6\ \text{N/m}$, so it is zero at $x = 8\ \text{m}$. Triangle above the axis from $6$ to $8$: $\tfrac12(2)(12) = 12\ \text{J}$. Triangle below the axis from $8$ to $9$: $-\tfrac12(1)(6) = -3\ \text{J}$.

$$W = 18 + 36 + 12 - 3 = 63\ \text{J}.$$`,
      commonMistakes: [
        "Choosing 69 J: the area below the axis was added as +3 J instead of −3 J.",
        "Choosing 54 J: the final sloping part was left out.",
        "Choosing 72 J: the last part was taken as a triangle of base 3 m and height 12 N, ignoring that the force becomes negative.",
      ],
    },
    {
      key: "work-energy-and-power-work-p5",
      subtopic: "variable-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 18.67,
      tolerance: 0.09,
      unit: "J",
      stem: md`A particle moves in the $xy$-plane along the parabola $y = x^2$ (with $x$ and $y$ in metres) from the origin to the point $(2\ \text{m}, 4\ \text{m})$. A force $\vec{F} = (3y\,\hat{i} + 2x\,\hat{j})\ \text{N}$ acts on it throughout. Find the work done by this force, in joules, correct to two decimal places.`,
      hints: [
        md`Write $W = \displaystyle\int (F_x\,dx + F_y\,dy)$ along the path.`,
        md`On the path, $y = x^2$ and $dy = 2x\,dx$. Express everything in terms of $x$ and integrate from $0$ to $2$.`,
      ],
      solution: md`Along the path, $y = x^2$ and $dy = 2x\,dx$, so

$$F_x\,dx = 3y\,dx = 3x^2\,dx, \qquad F_y\,dy = 2x \cdot 2x\,dx = 4x^2\,dx.$$

$$W = \int_0^2 (3x^2 + 4x^2)\,dx = \int_0^2 7x^2\,dx = \frac{7 \times 8}{3} = \frac{56}{3} \approx 18.67\ \text{J}.$$

This force depends on position in such a way that the work depends on the path taken: along the straight line $y = 2x$ the same integral gives $\int_0^2 (6x + 4x)\,dx = 20\ \text{J}$. That is the signature of a non-conservative force, which you will meet later in this chapter.`,
      commonMistakes: [
        md`Treating $y$ as a constant while integrating $3y\,dx$, instead of substituting $y = x^2$.`,
        md`Forgetting to convert $dy$ into $2x\,dx$ and integrating $2x\,dy$ as $2x \cdot 4$.`,
        "Computing F · r at the end point as if the force were constant.",
      ],
    },
  ],
};
