import { md, type TopicContent } from "../../../types";

export const streamlineFlow: TopicContent = {
  slug: "streamline-flow",
  name: "Streamline flow",
  difficulty: 2,
  estimatedMinutes: 40,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "streamline ... flow",
    jee_advanced: "Streamline flow",
  },
  prerequisites: [],
  subtopics: [
    { slug: "steady-flow", name: "Steady and unsteady flow" },
    { slug: "streamlines", name: "Streamlines and tubes of flow" },
    { slug: "laminar-flow", name: "Laminar flow, ideal fluids and flow rate" },
  ],
  objectives: [
    "Distinguish steady from unsteady flow in terms of the velocity at fixed points in the fluid.",
    "Explain what a streamline and a tube of flow are, and why two streamlines can never cross.",
    "Describe laminar flow and the velocity profile across a pipe, and list the assumptions of an ideal fluid.",
    "Calculate volume and mass flow rates, and the acceleration of a fluid particle moving along a streamline in steady flow.",
  ],
  misconceptions: [
    "Believing that in steady flow every fluid particle moves with constant velocity: steady means the velocity at each fixed point is constant, but a particle can speed up as it moves into a narrower region.",
    "Thinking streamlines can cross or branch at a point: that would give the fluid two velocities at the same point at the same time.",
    "Assuming the liquid in a pipe moves at the same speed everywhere across the cross-section: in a real (viscous) laminar flow it is at rest at the walls and fastest on the axis.",
    "Confusing the volume flow rate (m³/s) with the flow speed (m/s): the flow rate is the speed times the cross-sectional area.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{v} = \vec{v}(x, y, z) \ \text{(steady)}, \quad \vec{v} = \vec{v}(x, y, z, t) \ \text{(unsteady)}`, description: "Steady flow: the velocity at each fixed point does not depend on time" },
    { latex: String.raw`Q = A v`, description: "Volume flow rate through a cross-section of area A with uniform speed v (m³/s)" },
    { latex: String.raw`Q = \bar{v} A, \quad \dot{m} = \rho Q`, description: "Volume flow rate with a non-uniform profile (average speed), and mass flow rate" },
    { latex: String.raw`a = v \frac{dv}{dx}`, description: "Acceleration of a particle moving along a straight streamline in steady flow" },
  ],
  lesson: {
    title: "Streamline Flow",
    overview: md`Before we can apply Newton's laws to moving fluids, we need a way to describe the motion of something that has no fixed shape and contains countless particles. This lesson gives you that language: steady and unsteady flow, streamlines and tubes of flow, laminar flow, the idealised fluid used in the rest of this chapter, and the volume flow rate. These ideas are the foundation for the equation of continuity and Bernoulli's principle.`,
    sections: [
      {
        kind: "concept",
        id: "describing-flow",
        title: "Describing a flow: steady and unsteady",
        markdown: md`Following every particle of a fluid is hopeless. Instead, we stand at a fixed point in space and record the velocity of whichever bit of fluid happens to be passing through that point. Doing this for every point gives the **velocity field** $\vec{v}(x, y, z, t)$.

- The flow is **steady** if the velocity at every fixed point does not change with time: $\vec{v} = \vec{v}(x, y, z)$ only. Every particle that passes through a given point has the same velocity there. A river flowing smoothly past a bridge pillar, at constant discharge, is close to steady.
- The flow is **unsteady** if the velocity at a fixed point changes with time: water draining from a basin as the level drops, a gusty wind, water sloshing in a bucket.

**Steady does not mean unaccelerated.** In steady flow the velocity *at a fixed point* is constant, but a particle moves from point to point, and the velocity can be different at different points. Water flowing steadily into the narrow end of a nozzle speeds up as it goes.

For a particle moving along a straight streamline (the $x$-axis) in steady flow, its speed is $v(x)$, so by the chain rule its acceleration is

$$a = \frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt} = v\frac{dv}{dx}.$$

For example, if the speed along the axis of a nozzle is $v = 2(1 + x)\ \text{m/s}$ ($x$ in metres), a particle at $x = 0.5\ \text{m}$ has $v = 3\ \text{m/s}$ and $dv/dx = 2\ \text{s}^{-1}$, so $a = 6\ \text{m/s}^2$, even though the flow is perfectly steady.`,
      },
      {
        kind: "concept",
        id: "streamlines",
        title: "Streamlines and tubes of flow",
        markdown: md`A **streamline** is a curve drawn in the fluid such that the tangent to it at every point gives the direction of the fluid velocity at that point.

- In **steady** flow, the pattern of streamlines is fixed in time, and each streamline is also the actual path followed by fluid particles. Every particle that starts on a streamline stays on it.
- **Two streamlines can never cross.** At a crossing point the tangents would point in two different directions, so the fluid would have two different velocities at the same point at the same time, which is impossible.

A **tube of flow** is a bundle of streamlines through a small closed loop. Because the velocity is everywhere tangent to its wall, no fluid crosses the wall: fluid enters only at one end and leaves only at the other, just as if the tube were a real pipe. This picture is what lets us apply conservation of mass and energy to a moving fluid (the equation of continuity and Bernoulli's principle, later in this chapter).

**Reading a streamline picture.** Where streamlines crowd together, the tube of flow is narrower, and (for an incompressible fluid) the fluid must move faster there to carry the same volume per second. Where they spread out, the fluid is slower. So the spacing of streamlines shows the speed as well as the direction.

**Streamline flow** is flow in which the fluid moves smoothly along such a fixed pattern of streamlines. It happens at low enough speeds; at high speeds the flow becomes irregular and the streamline picture breaks down (turbulent flow, a later topic).`,
      },
      {
        kind: "concept",
        id: "laminar-and-ideal",
        title: "Laminar flow and the ideal fluid",
        markdown: md`**Laminar flow** is streamline flow in which the fluid moves in layers (laminae) that slide smoothly over one another without mixing.

**Velocity profile in a pipe.** A real fluid has viscosity and does not slip at a solid wall: the layer touching the wall is at rest. Each layer is dragged forward by the faster layer inside it, so the speed increases from **zero at the wall** to a **maximum on the axis** of the pipe. Seen from the side, the tips of the velocity arrows across a diameter form a curve bulging forward at the centre. (For flow between a fixed plate and a moving plate, the profile is instead a straight line from $0$ to the plate's speed.)

**The ideal fluid.** To get simple, useful laws, the rest of this chapter's flow topics assume an **ideal fluid**:

| Assumption | Meaning |
|---|---|
| Incompressible | The density is the same everywhere and at all times |
| Non-viscous | No internal friction, so no energy is lost to heat and the speed is uniform across a pipe |
| Steady | The velocity at each point is constant in time |
| Irrotational | Fluid elements have no net spin about their own centres |

Liquids are very nearly incompressible. Even air can be treated as incompressible when its speed is well below the speed of sound, which is why the same laws explain both a garden hose and the lift on an aeroplane wing.`,
      },
      {
        kind: "concept",
        id: "volume-flow-rate",
        title: "Volume flow rate",
        markdown: md`The **volume flow rate** (or discharge) $Q$ through a cross-section is the volume of fluid passing through it per second. If the fluid crosses an area $A$ perpendicularly with uniform speed $v$, then in a time $\Delta t$ it carries through a cylinder of length $v\,\Delta t$, of volume $A v\,\Delta t$. So

$$Q = A v \qquad (\text{unit: m}^3/\text{s}; \ 1\ \text{L/s} = 10^{-3}\ \text{m}^3/\text{s}).$$

The **mass flow rate** is $\dot{m} = \rho Q = \rho A v$ (in kg/s).

If the speed varies across the section, as in a real pipe, add up the contributions of thin strips: $Q = \int v\, dA$. It is convenient to write this as $Q = \bar{v} A$, where $\bar{v}$ is the **average** speed over the cross-section; the "speed of flow in a pipe" quoted in problems means this average.`,
      },
      {
        kind: "example",
        id: "example-bucket",
        title: "Worked example: filling a bucket",
        problem: md`Water comes out of a tap of internal diameter $1.2\ \text{cm}$ with an average speed of $1.5\ \text{m/s}$. How long does it take to fill a $15$-litre bucket?`,
        solution: md`Cross-sectional area of the tap: $A = \pi r^2 = \pi (0.006)^2 \approx 1.131 \times 10^{-4}\ \text{m}^2$.

Volume flow rate:

$$Q = A v = 1.131 \times 10^{-4} \times 1.5 \approx 1.70 \times 10^{-4}\ \text{m}^3/\text{s} = 0.170\ \text{L/s}.$$

Time to fill $15\ \text{L} = 1.5 \times 10^{-2}\ \text{m}^3$:

$$t = \frac{V}{Q} = \frac{1.5 \times 10^{-2}}{1.70 \times 10^{-4}} \approx 88\ \text{s},$$

about one and a half minutes. Remember to use the radius, not the diameter, in $\pi r^2$.`,
      },
      {
        kind: "example",
        id: "example-channel",
        title: "Worked example: a channel with layered flow",
        problem: md`Water flows in laminar layers along a wide irrigation channel with a rectangular cross-section $2.0\ \text{m}$ wide and $0.50\ \text{m}$ deep. The speed is zero at the bed and increases linearly with height to $0.80\ \text{m/s}$ at the free surface (neglect the effect of the side walls). Find the volume flow rate and the average speed over the cross-section.`,
        solution: md`Let $y$ be the height above the bed, so $v(y) = 0.80\, \dfrac{y}{0.50} = 1.6\, y$ (in m/s, with $y$ in m). A horizontal strip of height $dy$ and width $2.0\ \text{m}$ carries $v\, (2.0\, dy)$ per second:

$$Q = \int_0^{0.50} 1.6\, y \times 2.0\, dy = 3.2 \times \frac{(0.50)^2}{2} = 0.40\ \text{m}^3/\text{s}.$$

The average speed is

$$\bar{v} = \frac{Q}{A} = \frac{0.40}{2.0 \times 0.50} = 0.40\ \text{m/s},$$

exactly half the surface speed, as expected for a linear profile. Using the surface speed for the whole section would have doubled the answer to $0.80\ \text{m}^3/\text{s}$.`,
      },
      {
        kind: "check",
        id: "check-steady-flow",
        title: "Quick check",
        prompt: md`Which of the following is the best example of a **steady** flow?`,
        options: [
          { id: "A", text: "Water draining out of a wash-basin through the plug hole while the water level falls" },
          { id: "B", text: "Water flowing smoothly through a garden hose fed from an overhead tank whose level is kept constant" },
          { id: "C", text: "Smoke billowing irregularly from a factory chimney" },
          { id: "D", text: "Water in a bucket being stirred back and forth with a stick" },
        ],
        correctOptionId: "B",
        explanation: md`Steady flow means the velocity at each fixed point does not change with time. With the tank level constant and the flow smooth, the velocity at every point inside the hose stays the same: steady. In A the outflow speed falls as the level drops; in C the motion is irregular (turbulent); in D the velocity at each point keeps reversing. All three are unsteady.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Steady flow:** the velocity at each fixed point is constant in time. Particles can still accelerate as they move between points: along a streamline, $a = v\, dv/dx$.
- **Streamline:** a curve whose tangent gives the velocity direction. In steady flow it is the path of the particles. Streamlines never cross.
- **Tube of flow:** a bundle of streamlines; no fluid crosses its wall. Crowded streamlines mean faster flow.
- **Laminar flow:** fluid moves in layers. In a real pipe the speed is zero at the wall and maximum on the axis.
- **Ideal fluid:** incompressible, non-viscous, steady, irrotational.
- **Flow rate:** $Q = Av$ (or $\bar{v}A$), in m³/s; mass flow rate $\rho Q$.`,
      },
    ],
  },
  notes: md`## Streamline flow

### Describing a flow
The **velocity field** gives the velocity of the fluid at each fixed point in space.
- **Steady flow:** the velocity (and pressure and density) at each fixed point does not change with time.
- **Unsteady flow:** it does (draining tanks, gusts, sloshing).
- Steady flow can still accelerate particles: along a straight streamline, $a = v\,\dfrac{dv}{dx}$, which is non-zero wherever the speed changes from point to point.

### Streamlines
- A **streamline** is a curve whose tangent at every point is along the local velocity.
- In steady flow streamlines are fixed and coincide with particle paths.
- **Two streamlines cannot intersect**: the fluid would have two velocities at one point.
- **Tube of flow:** a bundle of streamlines; fluid does not cross its walls, so it behaves like a pipe.
- Closer streamlines indicate higher speed (made quantitative by the equation of continuity).

### Laminar flow
- Fluid moves in smooth layers that do not mix.
- Real (viscous) fluid in a pipe: speed is **zero at the wall** (no slip), **maximum on the axis**.
- Between a fixed and a moving plate: linear profile.
- Streamline flow occurs at low speeds; at high speeds it becomes turbulent.

### Ideal fluid (assumed for continuity and Bernoulli)
1. Incompressible (constant density).
2. Non-viscous (no energy loss; uniform speed across a pipe).
3. Steady.
4. Irrotational.

### Flow rate
$$Q = A v \ \ (\text{m}^3/\text{s}), \qquad \dot{m} = \rho A v \ \ (\text{kg/s})$$
For a non-uniform profile, $Q = \int v\, dA = \bar{v} A$. For a linear profile from $0$ to $v_{\max}$, $\bar{v} = v_{\max}/2$.

Unit conversions: $1\ \text{L} = 10^{-3}\ \text{m}^3$; $1\ \text{L/min} = \tfrac{1}{60} \times 10^{-3}\ \text{m}^3/\text{s}$.

### Common mistakes
- Saying particles have zero acceleration in steady flow.
- Using the diameter instead of the radius in $A = \pi r^2$.
- Using the maximum speed instead of the average speed for the flow rate.
- Drawing crossing streamlines.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-streamline-p1",
      subtopic: "streamlines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two streamlines in a flowing fluid can never cross each other because:`,
      options: [
        { id: "A", text: "at the crossing point the fluid would have two different velocities at the same instant" },
        { id: "B", text: "the fluid is incompressible" },
        { id: "C", text: "viscosity keeps neighbouring layers of fluid apart" },
        { id: "D", text: "streamlines are always parallel straight lines" },
      ],
      correct: "A",
      hints: [
        "What does the tangent to a streamline at a point tell you?",
        "At a crossing point there would be two tangents.",
      ],
      solution: md`The tangent to a streamline at any point gives the direction of the fluid velocity there. If two streamlines crossed, there would be two tangents at the crossing point, so the fluid there would have two different velocities at the same time, which is impossible. This holds for compressible and viscous fluids too, and streamlines are often curved, so B, C and D are not the reason. The correct option is **A**.`,
      commonMistakes: ["Giving a property of the fluid (incompressibility, viscosity) instead of the definition of a streamline."],
    },
    {
      key: "mechanical-properties-of-fluids-streamline-p2",
      subtopic: "laminar-flow",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      unit: "L/min",
      stem: md`Water flows through a pipe of cross-sectional area $4.0\ \text{cm}^2$ with an average speed of $2.5\ \text{m/s}$. How many litres of water flow through the pipe per minute?`,
      answer: 60,
      hints: [
        md`Volume flow rate $Q = A v$. Convert the area to $\text{m}^2$ first.`,
        md`$1\ \text{L} = 10^{-3}\ \text{m}^3$, and there are 60 seconds in a minute.`,
      ],
      solution: md`$A = 4.0\ \text{cm}^2 = 4.0 \times 10^{-4}\ \text{m}^2$, so

$$Q = A v = 4.0 \times 10^{-4} \times 2.5 = 1.0 \times 10^{-3}\ \text{m}^3/\text{s} = 1.0\ \text{L/s}.$$

Per minute: $1.0 \times 60 = 60\ \text{L}$.`,
      commonMistakes: [
        md`Converting $\text{cm}^2$ to $\text{m}^2$ with a factor $10^{-2}$ instead of $10^{-4}$.`,
        "Giving the flow per second (1 L) instead of per minute.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-streamline-p3",
      subtopic: "laminar-flow",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Glycerine flows slowly and steadily (laminar flow) through a long horizontal glass tube. Across a cross-section of the tube, how does the speed of the glycerine vary?`,
      options: [
        { id: "A", text: "It is the same at every point of the cross-section." },
        { id: "B", text: "It is greatest next to the wall and zero on the axis." },
        { id: "C", text: "It is zero next to the wall and greatest on the axis." },
        { id: "D", text: "It is zero both on the axis and at the wall, and greatest midway between them." },
      ],
      correct: "C",
      hints: [
        "A real, viscous fluid does not slip at a solid surface. What is the speed of the layer touching the wall?",
        "Each layer is dragged forward by the faster layer inside it and held back by the slower layer outside it.",
      ],
      solution: md`Glycerine is very viscous. The layer touching the wall sticks to it and is at rest (the no-slip condition). Moving inward, each layer slides over the slower one outside it, so the speed increases steadily towards the centre, where it is greatest. The profile is symmetric about the axis, with its maximum there. A uniform speed (option A) would hold only for an ideal, non-viscous fluid. The correct option is **C**.`,
      commonMistakes: ["Assuming the ideal-fluid picture of a uniform speed for a real, viscous liquid."],
    },
    {
      key: "mechanical-properties-of-fluids-streamline-p4",
      subtopic: "steady-flow",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Water flows steadily through a horizontal pipe that narrows smoothly from a wide section to a narrow section. Consider a small parcel of water moving along the axis of the pipe. Which statement is correct?`,
      options: [
        { id: "A", text: "The parcel has zero acceleration throughout, because the flow is steady." },
        { id: "B", text: "The parcel speeds up as it enters the narrow section, although the velocity at each fixed point of the pipe does not change with time." },
        { id: "C", text: "The velocity at each fixed point in the narrow section increases with time." },
        { id: "D", text: "The parcel crosses from one streamline to another as the pipe narrows." },
      ],
      correct: "B",
      hints: [
        "Steady flow is a statement about fixed points in space, not about individual parcels.",
        "The same volume per second passes through the wide and the narrow sections. Where must the water move faster?",
      ],
      solution: md`In steady flow the velocity at each **fixed point** is constant in time (so C is wrong). But the velocity differs from point to point: the narrow section must carry the same volume per second through a smaller area, so the water moves faster there. A parcel moving from the wide part into the narrow part therefore speeds up, so it **does** accelerate (A is wrong), with $a = v\, dv/dx$. In steady flow, parcels move along streamlines and never cross them (D is wrong). The correct option is **B**.`,
      commonMistakes: ["Reading steady flow as unaccelerated flow."],
    },
    {
      key: "mechanical-properties-of-fluids-streamline-p5",
      subtopic: "steady-flow",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      unit: "m/s²",
      stem: md`Water flows steadily along the axis of a horizontal nozzle $0.30\ \text{m}$ long. Along the axis, the speed of the water increases linearly with distance, from $2.0\ \text{m/s}$ at the inlet to $8.0\ \text{m/s}$ at the outlet. Find the magnitude of the acceleration of a water particle at the instant it passes the midpoint of the nozzle, in $\text{m/s}^2$.`,
      answer: 100,
      hints: [
        "The flow is steady, but a particle's speed changes as it moves along the axis.",
        md`For motion along the axis with speed $v(x)$: $a = \dfrac{dv}{dt} = v\dfrac{dv}{dx}$.`,
      ],
      solution: md`The speed along the axis is linear in $x$:

$$\frac{dv}{dx} = \frac{8.0 - 2.0}{0.30} = 20\ \text{s}^{-1}, \qquad v = 2.0 + 20x.$$

At the midpoint, $x = 0.15\ \text{m}$, so $v = 2.0 + 3.0 = 5.0\ \text{m/s}$. The particle's acceleration is

$$a = v\frac{dv}{dx} = 5.0 \times 20 = 100\ \text{m/s}^2.$$

The acceleration is not uniform: it is $40\ \text{m/s}^2$ at the inlet and $160\ \text{m/s}^2$ at the outlet. It is large because the particle crosses the nozzle in only about $0.07\ \text{s}$.`,
      commonMistakes: [
        "Answering zero because the flow is steady.",
        md`Quoting $dv/dx = 20\ \text{s}^{-1}$ as the acceleration: it is a velocity gradient, and must be multiplied by $v$.`,
      ],
    },
  ],
};
