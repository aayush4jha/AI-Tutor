import { md, type TopicContent } from "../../../types";

export const potentialEnergyOfASpring: TopicContent = {
  slug: "potential-energy-of-a-spring",
  name: "Potential energy of a spring",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The potential energy of a spring",
    jee_advanced: "(implied by) Kinetic and potential energy; Hooke's law",
  },
  prerequisites: ["work-by-constant-and-variable-force", "kinetic-and-potential-energy"],
  subtopics: [
    { slug: "hookes-law", name: "Hooke's law and the spring force" },
    { slug: "spring-pe", name: "Spring potential energy" },
    { slug: "block-spring", name: "Block–spring energy problems" },
    { slug: "combinations", name: "Series, parallel and cut springs" },
  ],
  objectives: [
    "Derive U = ½kx² from the work done against the spring force F = −kx.",
    "Calculate the work done by or against a spring between any two deformations, with the correct sign.",
    "Solve block–spring problems such as maximum compression and speed at a given compression, with and without friction.",
    "Find the effective spring constant of springs in series and in parallel, and of a piece cut from a spring.",
  ],
  misconceptions: [
    "Computing the work to stretch a spring from x₁ to x₂ as ½k(x₂ − x₁)²: the correct value is ½k(x₂² − x₁²).",
    "Thinking spring potential energy is negative for compression: U = ½kx² is positive whether the spring is stretched or compressed.",
    "Assuming a piece cut from a spring has the same spring constant: k is inversely proportional to the length, so a shorter piece is stiffer.",
    "Taking the maximum extension of a suddenly released hanging mass as mg/k: that is the equilibrium extension; the mass overshoots to 2mg/k.",
  ],
  keyFormulas: [
    { latex: String.raw`F = -kx`, description: "Hooke's law: restoring force of an ideal spring at deformation x" },
    { latex: String.raw`U = \tfrac12 kx^2`, description: "Potential energy stored in a spring deformed by x from its natural length" },
    { latex: String.raw`W_{\text{spring}} = \tfrac12 k\left(x_1^2 - x_2^2\right)`, description: "Work done by the spring as the deformation changes from x₁ to x₂" },
    { latex: String.raw`x_{\max} = v\sqrt{\frac{m}{k}}`, description: "Maximum compression when a block of speed v hits a spring on a smooth floor" },
    { latex: String.raw`k_{\text{series}} = \frac{k_1 k_2}{k_1 + k_2}, \quad k_{\text{parallel}} = k_1 + k_2`, description: "Combinations of two springs" },
    { latex: String.raw`k_{\text{piece}} = k\,\frac{L}{l}`, description: "Spring constant of a length l cut from a spring of length L and constant k" },
  ],
  lesson: {
    title: "Potential Energy of a Spring",
    overview: md`A spring stores energy when you stretch or compress it, and gives it back when released: the principle behind a door closer, a shock absorber and a toy dart gun. Because the spring force changes with deformation, the stored energy has to be found by integration. In this lesson you will derive $U = \tfrac12 kx^2$, use it to solve block–spring problems, and learn how springs combine and how cutting a spring changes its stiffness.`,
    sections: [
      {
        kind: "concept",
        id: "hookes-law",
        title: "Hooke's law",
        markdown: md`An **ideal spring** is massless and obeys **Hooke's law**: when it is stretched or compressed by $x$ from its natural length, it pulls or pushes back with a force proportional to $x$,

$$F = -kx.$$

- $k$ is the **spring constant** (or stiffness), in $\text{N/m}$. A stiff car suspension spring has $k$ of the order of $10^4\ \text{N/m}$; a ball-point pen spring, a few hundred $\text{N/m}$.
- The minus sign says the force is **restoring**: it always points back toward the natural length. Stretch the spring ($x > 0$) and it pulls inward; compress it ($x < 0$) and it pushes outward.
- $x$ is measured from the **natural length**, not from wherever the spring happens to start.

Real springs follow Hooke's law only for small deformations, but in JEE problems a spring is ideal unless stated otherwise.`,
      },
      {
        kind: "concept",
        id: "deriving-spring-pe",
        title: "Deriving the stored energy",
        markdown: md`To stretch a spring slowly from its natural length to an extension $x$, you must apply a force $+kx'$ at each intermediate extension $x'$ (just balancing the spring). The work you do is

$$W_{\text{you}} = \int_0^x kx'\,dx' = \tfrac12 kx^2.$$

On an $F$–$x$ graph this is the area of a triangle with base $x$ and height $kx$. Because the spring force is conservative (it depends only on the deformation), this work is stored as **elastic potential energy**:

$$U = \tfrac12 kx^2,$$

taking $U = 0$ at the natural length. $U$ depends on $x^2$, so it is the same for an extension and a compression of the same size. The graph of $U$ against $x$ is a parabola with its minimum at the natural length.

**Between two deformations.** As the deformation changes from $x_1$ to $x_2$, the work done **by the spring** is

$$W_{\text{spring}} = -\Delta U = \tfrac12 k\left(x_1^2 - x_2^2\right),$$

and the work done **by an external agent** moving it slowly is $\tfrac12 k(x_2^2 - x_1^2)$. Stretching from $2\ \text{cm}$ to $4\ \text{cm}$ takes three times the work of stretching from $0$ to $2\ \text{cm}$, because $4^2 - 2^2 = 12 = 3 \times 2^2$.

Another useful form: a spring held under tension $F$ has $x = F/k$, so $U = \dfrac{F^2}{2k}$. Under the **same force**, the softer spring stores more energy.`,
        plot: {
          title: "Spring potential energy for k = 200 N/m",
          xLabel: "x (m)",
          yLabel: "U (J)",
          xDomain: [-0.2, 0.2],
          yDomain: [0, 4.5],
          series: [{ label: "U = ½kx²", expr: "100*x^2" }],
          annotations: [
            { x: -0.15, y: 2.25, text: "compressed: U > 0" },
            { x: 0.15, y: 2.25, text: "stretched: U > 0" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-block-hits-spring",
        title: "Worked example: a block compresses a spring",
        problem: md`A block of mass $0.5\ \text{kg}$ slides on a smooth horizontal floor at $2\ \text{m/s}$ and runs into a light spring of spring constant $200\ \text{N/m}$ fixed to a wall. Find (a) the maximum compression of the spring and (b) the speed of the block when the compression is $6\ \text{cm}$.`,
        solution: md`The floor is smooth, so the only force doing work on the block is the spring force, and the mechanical energy $\tfrac12 mv^2 + \tfrac12 kx^2$ stays constant.

**(a)** At maximum compression the block is momentarily at rest:

$$\tfrac12 mu^2 = \tfrac12 kx_{\max}^2 \quad\Rightarrow\quad x_{\max} = u\sqrt{\frac{m}{k}} = 2\sqrt{\frac{0.5}{200}} = 2 \times 0.05 = 0.1\ \text{m} = 10\ \text{cm}.$$

**(b)** At $x = 0.06\ \text{m}$:

$$\tfrac12 (0.5)v^2 + \tfrac12 (200)(0.06)^2 = \tfrac12 (0.5)(2)^2$$

$$0.25\,v^2 + 0.36 = 1 \quad\Rightarrow\quad v^2 = 2.56, \quad v = 1.6\ \text{m/s}.$$

At $60\%$ of the maximum compression the block still has $64\%$ of its kinetic energy: the spring stores energy slowly at first and quickly near the end.`,
      },
      {
        kind: "example",
        id: "example-sudden-release",
        title: "Worked example: hanging a mass suddenly",
        problem: md`A $2\ \text{kg}$ block is attached to the lower end of a light vertical spring of spring constant $400\ \text{N/m}$, with the spring at its natural length, and released from rest. Find (a) the extension at which the block would hang in equilibrium and (b) the maximum extension of the spring. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** In equilibrium the spring force balances the weight:

$$kx_0 = mg \quad\Rightarrow\quad x_0 = \frac{20}{400} = 0.05\ \text{m} = 5\ \text{cm}.$$

**(b)** Released from rest, the block accelerates down, passes the equilibrium point with some speed, and stops at the maximum extension $x_m$. Between release and that lowest point the kinetic energy is zero at both ends, so the loss in gravitational PE equals the gain in spring PE:

$$mg\,x_m = \tfrac12 kx_m^2 \quad\Rightarrow\quad x_m = \frac{2mg}{k} = 0.10\ \text{m} = 10\ \text{cm}.$$

The maximum extension is **twice** the equilibrium extension. If instead the block were lowered slowly by hand to equilibrium, the hand would absorb half of the gravitational energy released: $mg x_0 = 1\ \text{J}$ is lost by gravity, but only $\tfrac12 kx_0^2 = 0.5\ \text{J}$ is stored in the spring.`,
      },
      {
        kind: "concept",
        id: "combinations",
        title: "Combining and cutting springs",
        markdown: md`**Parallel** (side by side, sharing the same extension $x$): the forces add, $F = k_1x + k_2x$, so

$$k_p = k_1 + k_2.$$

**Series** (end to end, carrying the same force $F$): the extensions add, $x = F/k_1 + F/k_2$, so

$$\frac{1}{k_s} = \frac{1}{k_1} + \frac{1}{k_2}, \qquad k_s = \frac{k_1 k_2}{k_1 + k_2}.$$

A series combination is softer than either spring; a parallel one is stiffer than either.

**Cutting a spring.** Think of a spring of length $L$ as many identical short pieces in series. Under a force $F$, each piece stretches in proportion to its length, so a piece of length $l$ stretches by the fraction $l/L$ of the total. Hence

$$k_{\text{piece}} = k\,\frac{L}{l}, \quad\text{i.e. } kL = \text{constant}.$$

Cut a spring into two halves and each half has constant $2k$; joined back in parallel they give $4k$.`,
      },
      {
        kind: "check",
        id: "check-cut-spring",
        title: "Quick check",
        prompt: md`A spring of spring constant $k$ is cut into two pieces whose lengths are in the ratio $1 : 2$. What is the spring constant of the shorter piece?`,
        options: [
          { id: "A", text: md`$k/3$` },
          { id: "B", text: md`$2k/3$` },
          { id: "C", text: md`$3k/2$` },
          { id: "D", text: md`$3k$` },
        ],
        correctOptionId: "D",
        explanation: md`The shorter piece has length $L/3$. Since $kL$ is constant, $k_{\text{short}} = k \cdot \dfrac{L}{L/3} = 3k$. (The longer piece, of length $2L/3$, has $3k/2$.) Check: the two pieces in series give $\dfrac{3k \cdot 1.5k}{4.5k} = k$, the original spring.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Hooke's law: $F = -kx$, with $x$ measured from the natural length.
- Stored energy $U = \tfrac12 kx^2 = \dfrac{F^2}{2k}$, positive for stretch and compression.
- Work by the spring from $x_1$ to $x_2$: $\tfrac12 k(x_1^2 - x_2^2)$; work by an agent: the negative of this.
- Block of speed $v$ into a spring (smooth floor): $x_{\max} = v\sqrt{m/k}$.
- Mass released on a vertical spring at natural length: maximum extension $2mg/k$, twice the equilibrium value.
- Parallel: $k_1 + k_2$; series: $k_1k_2/(k_1 + k_2)$; cut spring: $kL$ is constant.`,
      },
    ],
  },
  notes: md`## Potential energy of a spring

### Hooke's law
$$F = -kx$$
$x$ is the deformation from the **natural length** (stretch or compression). $k$ in N/m. The force always points back toward the natural length.

### Stored energy
$$U = \int_0^x kx\,dx = \tfrac12 kx^2 = \frac{F^2}{2k}$$
- $U \ge 0$; same for stretch and compression of equal size.
- Area under the $F$–$x$ line (a triangle).
- Under the same force, the softer spring stores more energy ($U \propto 1/k$); for the same extension, the stiffer one stores more ($U \propto k$).

### Work between two deformations
$$W_{\text{by spring}} = \tfrac12 k(x_1^2 - x_2^2), \qquad W_{\text{by agent}} = \tfrac12 k(x_2^2 - x_1^2)$$
Never $\tfrac12 k(x_2 - x_1)^2$.

### Standard block–spring results
- Block of speed $v$ hitting a spring on a smooth floor: $x_{\max} = v\sqrt{m/k}$.
- With kinetic friction $\mu$ on the floor: $\tfrac12 mv^2 = \tfrac12 kx^2 + \mu mg\,x$ (solve the quadratic, take the positive root).
- Mass released from rest on a vertical spring at natural length: equilibrium extension $mg/k$, maximum extension $2mg/k$.
- Mass dropped from height $h$ onto a vertical spring: $mg(h + x) = \tfrac12 kx^2$.

### Combinations
| Arrangement | Effective constant |
|---|---|
| Parallel | $k_1 + k_2$ |
| Series | $\dfrac{k_1k_2}{k_1 + k_2}$ |
| Piece of length $l$ cut from length $L$ | $k\,L/l$ |

### Common mistakes
- Measuring $x$ from the initial position rather than from the natural length.
- Treating compression energy as negative.
- Forgetting the change in gravitational PE in vertical spring problems.
- Assuming cut pieces keep the original $k$.`,
  practice: [
    {
      key: "work-energy-and-power-spring-p1",
      subtopic: "spring-pe",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A spring of spring constant $800\ \text{N/m}$ is already stretched by $2\ \text{cm}$ from its natural length. How much work must an external agent do to stretch it slowly from an extension of $2\ \text{cm}$ to an extension of $5\ \text{cm}$?`,
      options: [
        { id: "A", text: md`$0.36\ \text{J}$` },
        { id: "B", text: md`$0.84\ \text{J}$` },
        { id: "C", text: md`$1.0\ \text{J}$` },
        { id: "D", text: md`$-0.84\ \text{J}$` },
      ],
      correct: "B",
      hints: [
        md`The work equals the increase in stored energy, $\tfrac12 kx_2^2 - \tfrac12 kx_1^2$.`,
        md`Use $x_1 = 0.02\ \text{m}$ and $x_2 = 0.05\ \text{m}$.`,
      ],
      solution: md`Moving slowly, the agent's work equals the increase in spring PE:

$$W = \tfrac12 k\left(x_2^2 - x_1^2\right) = \tfrac12 (800)\left(0.05^2 - 0.02^2\right) = 400 \times (0.0025 - 0.0004) = 400 \times 0.0021 = 0.84\ \text{J}.$$`,
      commonMistakes: [
        md`Choosing 0.36 J: $\tfrac12 k(x_2 - x_1)^2$ was used, which ignores that the spring force is already $16\ \text{N}$ at the start.`,
        md`Choosing 1.0 J: that is the total energy stored at $5\ \text{cm}$, $\tfrac12 kx_2^2$, ignoring the energy already stored at $2\ \text{cm}$.`,
        md`Choosing −0.84 J: that is the work done *by the spring*, not by the agent.`,
      ],
    },
    {
      key: "work-energy-and-power-spring-p2",
      subtopic: "spring-pe",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two light springs A and B have spring constants $k_A = 300\ \text{N/m}$ and $k_B = 600\ \text{N/m}$. Each is stretched by hanging the **same** load from it. What is the ratio of the energies stored, $U_A : U_B$?`,
      options: [
        { id: "A", text: md`$1 : 2$` },
        { id: "B", text: md`$2 : 1$` },
        { id: "C", text: md`$1 : 4$` },
        { id: "D", text: md`$4 : 1$` },
      ],
      correct: "B",
      hints: [
        "The same load means the same force, not the same extension.",
        md`Write $U$ in terms of the force: $U = \dfrac{F^2}{2k}$.`,
      ],
      solution: md`With the same force $F$, each extension is $x = F/k$, so

$$U = \tfrac12 kx^2 = \frac{F^2}{2k} \propto \frac{1}{k}.$$

$$\frac{U_A}{U_B} = \frac{k_B}{k_A} = \frac{600}{300} = 2, \qquad U_A : U_B = 2 : 1.$$

The softer spring stretches twice as much, and $\tfrac12 kx^2$ then comes out twice as large.`,
      commonMistakes: [
        md`Choosing 1 : 2: using $U \propto k$, which holds for equal extensions, not equal forces.`,
        "Choosing 4 : 1 or 1 : 4: squaring the ratio of spring constants.",
      ],
    },
    {
      key: "work-energy-and-power-spring-p3",
      subtopic: "block-spring",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 20,
      unit: "cm",
      stem: md`A block of mass $0.5\ \text{kg}$ is attached to the lower end of a light vertical spring of spring constant $50\ \text{N/m}$ whose upper end is fixed. The block is held so that the spring is at its natural length, and then released from rest. Find the maximum extension of the spring, in centimetres. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        "At the lowest point the block is momentarily at rest, just as it was at release.",
        md`Equate the loss in gravitational PE, $mgx$, to the gain in spring PE, $\tfrac12 kx^2$.`,
      ],
      solution: md`Between release and the lowest point the kinetic energy is zero at both ends, so

$$mg\,x_m = \tfrac12 kx_m^2 \quad\Rightarrow\quad x_m = \frac{2mg}{k} = \frac{2 \times 0.5 \times 10}{50} = 0.2\ \text{m} = 20\ \text{cm}.$$

The equilibrium extension is $mg/k = 10\ \text{cm}$; the block overshoots it by the same amount and oscillates between $0$ and $20\ \text{cm}$.`,
      commonMistakes: [
        md`Answering 10 cm: that is the equilibrium extension $mg/k$, where the block moves fastest, not where it stops.`,
      ],
    },
    {
      key: "work-energy-and-power-spring-p4",
      subtopic: "combinations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A uniform spring of natural length $30\ \text{cm}$ has spring constant $600\ \text{N/m}$. It is cut into two pieces of natural lengths $10\ \text{cm}$ and $20\ \text{cm}$, and the two pieces are connected in parallel. What is the spring constant of the combination?`,
      options: [
        { id: "A", text: md`$2700\ \text{N/m}$` },
        { id: "B", text: md`$1200\ \text{N/m}$` },
        { id: "C", text: md`$600\ \text{N/m}$` },
        { id: "D", text: md`$133\ \text{N/m}$` },
      ],
      correct: "A",
      hints: [
        md`For pieces cut from one spring, $k \times (\text{length})$ is the same for every piece.`,
        md`$k_{10} = 600 \times \tfrac{30}{10}$ and $k_{20} = 600 \times \tfrac{30}{20}$; in parallel, add them.`,
      ],
      solution: md`For pieces of one spring, $k \times (\text{length})$ is constant, so $k_{\text{piece}} = k\,\dfrac{L}{l}$:

$$k_{10} = 600 \times \frac{30}{10} = 1800\ \text{N/m}, \qquad k_{20} = 600 \times \frac{30}{20} = 900\ \text{N/m}.$$

In parallel the constants add:

$$k_p = 1800 + 900 = 2700\ \text{N/m}.$$`,
      commonMistakes: [
        md`Choosing 1200 N/m: assuming each piece keeps the original $600\ \text{N/m}$.`,
        md`Choosing 600 N/m: taking $k \propto L$ (pieces of $200$ and $400\ \text{N/m}$) and adding them.`,
        md`Choosing 133 N/m: taking $k \propto L$ and combining in series.`,
      ],
    },
    {
      key: "work-energy-and-power-spring-p5",
      subtopic: "block-spring",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 13.02,
      tolerance: 0.07,
      unit: "cm",
      stem: md`A block of mass $2\ \text{kg}$ slides on a rough horizontal floor and strikes a light horizontal spring of spring constant $1000\ \text{N/m}$, fixed to a wall, with a speed of $3\ \text{m/s}$. The coefficient of kinetic friction between the block and the floor is $0.2$. Find the maximum compression of the spring, in centimetres, correct to two decimal places. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        "While the spring is being compressed, both the spring and friction take energy from the block.",
        md`$\tfrac12 mv^2 = \tfrac12 kx^2 + \mu mg\,x$. Solve the quadratic for $x$ and keep the positive root.`,
      ],
      solution: md`From the moment of contact to maximum compression $x$, the block's kinetic energy goes into the spring and into work against friction (friction force $\mu mg = 0.2 \times 2 \times 10 = 4\ \text{N}$, acting over distance $x$):

$$\tfrac12 (2)(3)^2 = \tfrac12 (1000)x^2 + 4x \quad\Rightarrow\quad 500x^2 + 4x - 9 = 0.$$

$$x = \frac{-4 + \sqrt{16 + 4 \times 500 \times 9}}{2 \times 500} = \frac{-4 + \sqrt{18\,016}}{1000} = \frac{-4 + 134.22}{1000} \approx 0.1302\ \text{m}.$$

The maximum compression is about $13.02\ \text{cm}$. Without friction it would be $3\sqrt{2/1000}\ \text{m} \approx 13.42\ \text{cm}$; friction takes a small but noticeable share.`,
      commonMistakes: [
        "Ignoring friction and getting 13.42 cm.",
        md`Adding the work of friction to the kinetic energy (sign error), which gives a larger compression.`,
        "Leaving the answer in metres when centimetres are asked.",
      ],
    },
  ],
};
