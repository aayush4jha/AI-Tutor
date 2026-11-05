import { md, type TopicContent } from "../../../types";

export const conservativeAndNonConservativeForces: TopicContent = {
  slug: "conservative-and-non-conservative-forces",
  name: "Conservative and non-conservative forces",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "conservative and non- conservative forces",
    jee_advanced: "(implied by) Conservation of ... mechanical energy",
  },
  prerequisites: ["work-by-constant-and-variable-force", "kinetic-and-potential-energy"],
  subtopics: [
    { slug: "path-independence", name: "Path independence and closed loops" },
    { slug: "force-from-potential", name: "Force from potential energy" },
    { slug: "equilibrium", name: "Equilibrium and stability from U(x)" },
    { slug: "non-conservative", name: "Non-conservative forces and dissipation" },
  ],
  objectives: [
    "Distinguish conservative from non-conservative forces using path independence and zero work around a closed path.",
    "Derive the force from a potential energy function using F = −dU/dx, and its components in two or three dimensions.",
    "Identify points of stable, unstable and neutral equilibrium from the shape of a potential energy curve.",
    "Explain why no potential energy can be defined for friction and other dissipative forces.",
  ],
  misconceptions: [
    "Calling a force conservative because its magnitude is constant: kinetic friction has a constant magnitude but its direction follows the velocity, so its work depends on the path.",
    "Thinking the force points toward higher potential energy: F = −dU/dx points downhill on the U(x) curve.",
    "Placing equilibrium where U = 0: equilibrium is where dU/dx = 0, whatever the value of U there.",
    "Believing work done by friction around a closed path is zero because the displacement is zero: friction does negative work on every part of the path.",
  ],
  keyFormulas: [
    { latex: String.raw`\oint \vec{F}\cdot d\vec{r} = 0`, description: "A conservative force does zero work around any closed path" },
    { latex: String.raw`\Delta U = -W_c = -\int_{x_1}^{x_2} F\,dx`, description: "Potential energy change from the conservative force" },
    { latex: String.raw`F = -\frac{dU}{dx}`, description: "Force from potential energy in one dimension" },
    { latex: String.raw`\vec{F} = -\left(\frac{\partial U}{\partial x}\hat{i} + \frac{\partial U}{\partial y}\hat{j} + \frac{\partial U}{\partial z}\hat{k}\right)`, description: "Force from potential energy in three dimensions" },
    { latex: String.raw`\frac{dU}{dx} = 0,\ \ \frac{d^2U}{dx^2} > 0`, description: "Condition for stable equilibrium (minimum of U)" },
  ],
  lesson: {
    title: "Conservative and Non-conservative Forces",
    overview: md`Lift a bag onto a shelf by any route you like, and gravity does the same work on it. Drag a box across a rough floor by a longer route, and friction does more negative work. This difference splits forces into two families. For conservative forces we can define a potential energy, read off the force as a slope, and find the equilibrium points from a graph. Non-conservative forces have no potential energy and convert mechanical energy into heat. This lesson makes the distinction precise and shows how to use it.`,
    sections: [
      {
        kind: "concept",
        id: "path-independence",
        title: "What makes a force conservative",
        markdown: md`A force is **conservative** if the work it does on a body moving between two points depends only on those two points, not on the path taken. Equivalently, the work it does around **any closed path** is zero:

$$\oint \vec{F}\cdot d\vec{r} = 0.$$

(The two statements are the same: going from A to B by path 1 and returning by path 2 gives zero total work exactly when the two paths give the same work from A to B.)

**Gravity is conservative.** Carry a bag from the ground to a shelf $1.5\ \text{m}$ up, by the stairs, the lift or a ramp: gravity always does $-mg(1.5\ \text{m})$, because only vertical displacement counts against a vertical constant force. Bring it back down and gravity does $+mg(1.5\ \text{m})$; the round trip totals zero.

**Spring forces and electrostatic forces are conservative** too: their work depends only on the end positions.

**Kinetic friction is non-conservative.** Its magnitude may be constant, but its direction always opposes the velocity, so it does negative work on every stretch of the path: $W_f = -f \times (\text{path length})$. A longer route means more negative work, and a closed loop gives a negative total, never zero. Air drag and viscous forces behave the same way.

| Conservative | Non-conservative |
|---|---|
| gravity, spring force, electrostatic force | kinetic friction, air drag, viscous force |
| work depends only on end points | work depends on the path |
| zero work round any closed path | non-zero work round a closed path |
| potential energy can be defined | no potential energy |
| mechanical energy is recoverable | mechanical energy is dissipated as heat and sound |

Forces that depend on time or on velocity (like friction) are generally non-conservative.`,
      },
      {
        kind: "check",
        id: "check-identify",
        title: "Quick check",
        prompt: md`Which one of these forces is non-conservative?`,
        options: [
          { id: "A", text: "The gravitational force of the Earth on a satellite" },
          { id: "B", text: "The force exerted by an ideal spring" },
          { id: "C", text: "The kinetic friction force on a block sliding on a floor" },
          { id: "D", text: "The electrostatic force between two fixed charges and a third, moving charge" },
        ],
        correctOptionId: "C",
        explanation: md`Kinetic friction always opposes the velocity, so it does negative work along every part of a path, and its total work depends on the path length. Gravitational, spring and electrostatic forces depend only on position, and their work depends only on the end points.`,
      },
      {
        kind: "concept",
        id: "force-from-potential",
        title: "Potential energy and force are two views of one thing",
        markdown: md`Because a conservative force's work depends only on the end points, we can assign a number $U$ to every position so that

$$\Delta U = U(x_2) - U(x_1) = -W_c = -\int_{x_1}^{x_2} F\,dx.$$

Differentiating gives the force back from the potential energy:

$$F = -\frac{dU}{dx}.$$

**Read it on a graph.** $F$ is minus the slope of the $U$–$x$ curve. Where $U$ rises with $x$ the force points in $-x$; where $U$ falls, the force points in $+x$. **The force always pushes the body downhill on the potential energy curve**, like a marble rolling in a valley.

Quick checks: for a spring, $U = \tfrac12 kx^2$ gives $F = -kx$; for gravity near the Earth, $U = mgy$ gives $F_y = -mg$. ✓

**In two or three dimensions** each component is minus the partial derivative (differentiate with respect to one variable, holding the others fixed):

$$F_x = -\frac{\partial U}{\partial x}, \qquad F_y = -\frac{\partial U}{\partial y}, \qquad F_z = -\frac{\partial U}{\partial z}.$$

For example, $U = 3x + 4y$ (in joules, with $x$, $y$ in metres) gives $\vec{F} = (-3\hat{i} - 4\hat{j})\ \text{N}$, of magnitude $5\ \text{N}$ everywhere.

**Using $U$ to shortcut work.** If a force is known to be conservative with potential $U$, the work it does between two points is just $W = U_{\text{initial}} - U_{\text{final}}$; no path integral is needed. For $\vec{F} = (2xy\,\hat{i} + x^2\,\hat{j})\ \text{N}$ one can check that $U = -x^2y$ gives exactly these components, so the work from $(0, 0)$ to $(1\ \text{m}, 2\ \text{m})$ along any path is $0 - (-1 \times 2) = 2\ \text{J}$.`,
      },
      {
        kind: "example",
        id: "example-force-from-u",
        title: "Worked example: reading force and equilibrium from U(x)",
        problem: md`A particle moving along the $x$-axis has potential energy $U(x) = (x^2 - 4x)\ \text{J}$, with $x$ in metres. Find (a) the force on the particle at $x = 1\ \text{m}$, (b) the equilibrium position, and (c) whether that equilibrium is stable.`,
        solution: md`**(a)** $F = -\dfrac{dU}{dx} = -(2x - 4) = (4 - 2x)\ \text{N}$. At $x = 1\ \text{m}$: $F = 2\ \text{N}$, in the $+x$ direction. The particle is pushed toward larger $x$, where $U$ is lower.

**(b)** Equilibrium needs $F = 0$: $4 - 2x = 0$, so $x = 2\ \text{m}$. (There $U = 4 - 8 = -4\ \text{J}$; the value of $U$ itself does not matter.)

**(c)** $\dfrac{d^2U}{dx^2} = 2 > 0$, so $U$ has a minimum at $x = 2\ \text{m}$: the equilibrium is **stable**. Displace the particle to $x = 2.1\ \text{m}$ and $F = -0.2\ \text{N}$ pushes it back; displace it to $x = 1.9\ \text{m}$ and $F = +0.2\ \text{N}$ pushes it back.`,
      },
      {
        kind: "concept",
        id: "equilibrium-and-stability",
        title: "Equilibrium and stability on a U(x) curve",
        markdown: md`At an **equilibrium** point the force vanishes, so $\dfrac{dU}{dx} = 0$: the $U$–$x$ curve is flat there. The second derivative tells you what happens after a small push:

| Shape of $U$ | Condition | Equilibrium | After a small displacement |
|---|---|---|---|
| minimum (valley) | $\dfrac{d^2U}{dx^2} > 0$ | stable | force pushes it back; it oscillates |
| maximum (hilltop) | $\dfrac{d^2U}{dx^2} < 0$ | unstable | force pushes it further away |
| flat over a region | $U$ constant | neutral | no force; it stays in the new place |

The graph shows $U(x) = x^3 - 3x$ (in joules). Its slope $3x^2 - 3$ is zero at $x = \pm 1\ \text{m}$. At $x = 1\ \text{m}$, $U'' = 6 > 0$: a valley, stable. At $x = -1\ \text{m}$, $U'' = -6 < 0$: a hilltop, unstable.

**Turning points.** If only conservative forces act, the total energy $E = K + U$ is fixed. Since $K \ge 0$, the particle can only be where $U(x) \le E$. Draw a horizontal line at height $E$: the particle moves between the points where that line meets the curve, stopping and turning back at each. Where the gap $E - U$ is largest, the particle is fastest.

On a ball-shaped toy (a "roly-poly" doll), the centre of mass sits lowest when upright, so upright is a minimum of gravitational $U$: a stable equilibrium. A pencil balanced on its tip is at a maximum: unstable.`,
        plot: {
          title: "U(x) = x³ − 3x: a valley and a hilltop",
          xLabel: "x (m)",
          yLabel: "U (J)",
          xDomain: [-2.5, 2.5],
          yDomain: [-9, 9],
          series: [{ label: "U(x)", expr: "x^3 - 3*x" }],
          annotations: [
            { x: 1, y: -2, text: "stable (minimum)" },
            { x: -1, y: 2, text: "unstable (maximum)" },
          ],
        },
      },
      {
        kind: "concept",
        id: "non-conservative-forces",
        title: "Non-conservative forces and the energy budget",
        markdown: md`Split the net work in the work-energy theorem into conservative and non-conservative parts:

$$W_c + W_{nc} = \Delta K.$$

Since $W_c = -\Delta U$,

$$W_{nc} = \Delta K + \Delta U = \Delta E_{\text{mech}}.$$

So **the work of non-conservative forces equals the change in mechanical energy**. Friction and drag make $W_{nc}$ negative, and the "lost" mechanical energy appears as thermal energy (the surfaces warm up) and sound. Total energy is still conserved; it is only *mechanical* energy that is not.

No potential energy can be defined for friction: if we tried, the "potential energy" at a point would depend on how the body got there, which makes no sense for a function of position.

The next topic, conservation of mechanical energy, is the special case $W_{nc} = 0$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Conservative force: work independent of path, zero round any closed loop (gravity, spring, electrostatic).
- Non-conservative force: work depends on path (friction, drag); no potential energy.
- $\Delta U = -W_c$; $F = -\dfrac{dU}{dx}$; in 3D, $F_x = -\partial U/\partial x$, and so on.
- The force pushes downhill on the $U$–$x$ curve.
- Equilibrium: $dU/dx = 0$. Minimum: stable. Maximum: unstable. Flat region: neutral.
- With total energy $E$, motion is confined to $U(x) \le E$; turning points are where $U = E$.
- $W_{nc} = \Delta K + \Delta U = \Delta E_{\text{mech}}$.`,
      },
    ],
  },
  notes: md`## Conservative and non-conservative forces

### Definitions
**Conservative:** work between two points is independent of path; equivalently
$$\oint \vec{F}\cdot d\vec{r} = 0$$
Examples: gravity, ideal spring force, electrostatic force.

**Non-conservative:** work depends on the path; non-zero round a closed loop. Examples: kinetic friction ($W = -f \times$ path length), air drag, viscous forces.

### Potential energy (conservative forces only)
$$\Delta U = -W_c = -\int_{x_1}^{x_2} F\,dx$$
$$F = -\frac{dU}{dx}, \qquad F_x = -\frac{\partial U}{\partial x},\ F_y = -\frac{\partial U}{\partial y},\ F_z = -\frac{\partial U}{\partial z}$$
- Force = minus the slope of the $U$–$x$ graph; it points toward lower $U$.
- Work by a conservative force: $W = U_i - U_f$ (any path).

### Equilibrium
At equilibrium $dU/dx = 0$ (not $U = 0$).
| $U$ near the point | Type |
|---|---|
| minimum, $U'' > 0$ | stable |
| maximum, $U'' < 0$ | unstable |
| constant | neutral |

### Energy diagrams
With only conservative forces, $E = K + U$ is constant. Allowed region: $U(x) \le E$. Turning points: $U(x) = E$. Speed is largest where $U$ is smallest.

### Non-conservative work
$$W_{nc} = \Delta K + \Delta U = \Delta E_{\text{mech}}$$
Friction makes $W_{nc} < 0$; the lost mechanical energy becomes heat.

### Common mistakes
- Thinking constant magnitude means conservative.
- Writing $F = +dU/dx$.
- Calling a point with $U = 0$ an equilibrium.
- Claiming friction does zero work round a closed path.
- Mixing up stable (minimum of $U$) and unstable (maximum).`,
  practice: [
    {
      key: "work-energy-and-power-cons-forces-p1",
      subtopic: "path-independence",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A block is pushed once around a closed rectangular path on a rough horizontal table and returns to its starting point. Which statement about the work done on the block over the complete round trip is correct?`,
      options: [
        { id: "A", text: "Gravity and friction both do zero work, because the net displacement is zero." },
        { id: "B", text: "Gravity does zero work; friction does negative work." },
        { id: "C", text: "Gravity does negative work; friction does zero work." },
        { id: "D", text: "Gravity and friction both do negative work." },
      ],
      correct: "B",
      hints: [
        "Gravity is conservative. What is its work round any closed path?",
        "Kinetic friction opposes the velocity on every side of the rectangle.",
      ],
      solution: md`**Gravity** is conservative and the path is closed (and horizontal), so its work is zero.

**Friction** acts opposite to the velocity along every side, so it does negative work on each side: $W_f = -f \times (\text{perimeter}) < 0$. A zero net displacement does not make friction's work zero, because friction is non-conservative.`,
      commonMistakes: [
        "Choosing A: using W = F · (net displacement), which is valid only for a constant force; friction changes direction as the block turns the corners.",
      ],
    },
    {
      key: "work-energy-and-power-cons-forces-p2",
      subtopic: "force-from-potential",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The potential energy of a particle moving along the $x$-axis is $U(x) = (5x^2 - 10x)\ \text{J}$, where $x$ is in metres. What is the force on the particle at $x = 3\ \text{m}$?`,
      options: [
        { id: "A", text: md`$+20\ \text{N}$` },
        { id: "B", text: md`$-20\ \text{N}$` },
        { id: "C", text: md`$+15\ \text{N}$` },
        { id: "D", text: md`$-10\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        md`Use $F = -\dfrac{dU}{dx}$.`,
        md`$\dfrac{dU}{dx} = 10x - 10$. Evaluate at $x = 3$ and remember the minus sign.`,
      ],
      solution: md`$$F = -\frac{dU}{dx} = -(10x - 10).$$

At $x = 3\ \text{m}$: $F = -(30 - 10) = -20\ \text{N}$, that is, $20\ \text{N}$ in the $-x$ direction, toward the minimum of $U$ at $x = 1\ \text{m}$.`,
      commonMistakes: [
        md`Choosing +20 N: the minus sign in $F = -dU/dx$ was dropped.`,
        md`Choosing +15 N: that is the value of $U(3)$, not a force.`,
        md`Choosing −10 N: the second derivative was used instead of the first.`,
      ],
    },
    {
      key: "work-energy-and-power-cons-forces-p3",
      subtopic: "equilibrium",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A particle moves along the $x$-axis with potential energy $U(x) = (x^3 - 6x^2 + 9x)\ \text{J}$, where $x$ is in metres. Which statement about its equilibrium positions is correct?`,
      options: [
        { id: "A", text: md`Stable equilibrium at $x = 1\ \text{m}$ and unstable equilibrium at $x = 3\ \text{m}$` },
        { id: "B", text: md`Unstable equilibrium at $x = 1\ \text{m}$ and stable equilibrium at $x = 3\ \text{m}$` },
        { id: "C", text: md`Stable equilibrium at both $x = 1\ \text{m}$ and $x = 3\ \text{m}$` },
        { id: "D", text: md`Stable equilibrium at $x = 0$, where $U = 0$` },
      ],
      correct: "B",
      hints: [
        md`Equilibrium requires $dU/dx = 0$. Factorise $3x^2 - 12x + 9$.`,
        md`Then check the sign of $d^2U/dx^2 = 6x - 12$ at each point.`,
      ],
      solution: md`$$\frac{dU}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3),$$

so the equilibria are at $x = 1\ \text{m}$ and $x = 3\ \text{m}$.

$$\frac{d^2U}{dx^2} = 6x - 12.$$

- At $x = 1$: $6 - 12 = -6 < 0$, a maximum of $U$: **unstable**.
- At $x = 3$: $18 - 12 = 6 > 0$, a minimum of $U$: **stable**.

At $x = 0$, $U = 0$ but $dU/dx = 9 \ne 0$, so it is not an equilibrium at all.`,
      commonMistakes: [
        "Choosing A: confusing a maximum of U with stable equilibrium.",
        "Choosing D: equilibrium needs zero slope of U, not zero U.",
      ],
    },
    {
      key: "work-energy-and-power-cons-forces-p4",
      subtopic: "force-from-potential",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 5,
      unit: "N",
      stem: md`A particle moves in the $xy$-plane in a region where its potential energy is $U = (2x^2 - 3y)\ \text{J}$, with $x$ and $y$ in metres. Find the magnitude of the force on the particle, in newtons, when it is at the point $(1\ \text{m}, 5\ \text{m})$.`,
      hints: [
        md`Each force component is minus a partial derivative: $F_x = -\partial U/\partial x$, $F_y = -\partial U/\partial y$.`,
        md`$F_x = -4x$ and $F_y = +3$. Evaluate at $x = 1$ and combine.`,
      ],
      solution: md`$$F_x = -\frac{\partial U}{\partial x} = -4x, \qquad F_y = -\frac{\partial U}{\partial y} = +3.$$

At $(1, 5)$: $F_x = -4\ \text{N}$, $F_y = 3\ \text{N}$, so

$$|\vec{F}| = \sqrt{(-4)^2 + 3^2} = 5\ \text{N}.$$

The $y$-coordinate does not affect the answer, because $U$ is linear in $y$.`,
      commonMistakes: [
        md`Getting $F_y = -3\ \text{N}$ by forgetting the minus sign; the magnitude is unaffected here, but the direction would be wrong.`,
        md`Substituting the point into $U$ instead of into the derivatives.`,
      ],
    },
    {
      key: "work-energy-and-power-cons-forces-p5",
      subtopic: "equilibrium",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 2.25,
      tolerance: 0.02,
      unit: "m/s",
      stem: md`A particle of mass $2\ \text{kg}$ moves along the $x$-axis under a conservative force, with potential energy $U(x) = (x^4 - 8x^2)\ \text{J}$, where $x$ is in metres. It is released from rest at $x = 2.5\ \text{m}$. No other force acts. Find its maximum speed, in m/s, correct to two decimal places.`,
      hints: [
        md`The speed is greatest where $U$ is lowest within the region the particle can reach. Find the minima of $U$ from $dU/dx = 0$.`,
        md`$U$ has minima at $x = \pm 2\ \text{m}$ with $U = -16\ \text{J}$. Does the particle have enough energy to cross the hump at $x = 0$? Compare $E = U(2.5)$ with $U(0)$.`,
      ],
      solution: md`$\dfrac{dU}{dx} = 4x^3 - 16x = 4x(x^2 - 4)$, which vanishes at $x = 0$ (a maximum, $U = 0$) and $x = \pm 2\ \text{m}$ (minima, $U = 16 - 32 = -16\ \text{J}$).

Total energy, fixed at release:

$$E = U(2.5) = 2.5^4 - 8(2.5)^2 = 39.0625 - 50 = -10.9375\ \text{J}.$$

Since $E < U(0) = 0$, the particle cannot cross $x = 0$; it oscillates in the right-hand valley, where the lowest point is $x = 2\ \text{m}$. There

$$K_{\max} = E - U(2) = -10.9375 - (-16) = 5.0625\ \text{J},$$

$$v_{\max} = \sqrt{\frac{2K_{\max}}{m}} = \sqrt{\frac{2 \times 5.0625}{2}} = \sqrt{5.0625} = 2.25\ \text{m/s}.$$

(The other turning point is where $x^4 - 8x^2 = -10.9375$, i.e. $x^2 = 1.75$, $x \approx 1.32\ \text{m}$.)`,
      commonMistakes: [
        md`Using $U(0) = 0$ as the minimum: $x = 0$ is a maximum of $U$, not a minimum.`,
        md`Using $K = |U(2.5)|$, as though the energy were measured from $U = 0$.`,
      ],
    },
  ],
};
