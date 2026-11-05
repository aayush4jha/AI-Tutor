import { md, type TopicContent } from "../../../types";

export const motionGraphs: TopicContent = {
  slug: "motion-graphs",
  name: "Graphs of Motion (x–t, v–t, a–t)",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Position-time graph, speed and velocity; ... velocity-time, position-time graph",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["speed-and-velocity", "acceleration"],
  subtopics: [
    { slug: "x-t-graphs", name: "Position–time graphs" },
    { slug: "v-t-graphs", name: "Velocity–time graphs" },
    { slug: "a-t-graphs", name: "Acceleration–time graphs" },
    { slug: "graph-validity", name: "Converting and checking graphs" },
  ],
  objectives: [
    "Read velocity from the slope of an x–t graph and acceleration from the slope of a v–t graph.",
    "Compute displacement as the signed area under a v–t graph and distance as the total unsigned area.",
    "Compute the change in velocity from the area under an a–t graph.",
    "Sketch the x–t, v–t and a–t graphs of uniformly accelerated motion and convert one graph into another.",
    "Identify graphs that cannot represent any real motion and explain why.",
  ],
  misconceptions: [
    "Reading the height of an x–t graph as the speed: velocity is the slope, not the value of $x$.",
    "Adding all areas under a v–t graph as positive to get displacement: areas below the time axis are negative displacements.",
    "Assuming a particle moves backwards whenever its velocity graph slopes downwards: a falling v–t graph means decreasing velocity, and the particle still moves forwards while $v > 0$.",
    "Believing an x–t graph must look like the path of the particle: for straight-line motion the path is a line, but the x–t graph can be any curve.",
  ],
  keyFormulas: [
    { latex: String.raw`v = \text{slope of } x\text{–}t = \frac{dx}{dt}`, description: "Velocity is the slope of the position–time graph" },
    { latex: String.raw`a = \text{slope of } v\text{–}t = \frac{dv}{dt}`, description: "Acceleration is the slope of the velocity–time graph" },
    { latex: String.raw`\Delta x = \int_{t_1}^{t_2} v\,dt`, description: "Displacement is the signed area under the v–t graph" },
    { latex: String.raw`s = \int_{t_1}^{t_2} |v|\,dt`, description: "Distance is the total unsigned area under the v–t graph" },
    { latex: String.raw`\Delta v = \int_{t_1}^{t_2} a\,dt`, description: "Change in velocity is the area under the a–t graph" },
  ],
  lesson: {
    title: "Graphs of Motion",
    overview: md`A single graph can hold an entire motion. JEE uses graphs constantly — sometimes as the question, sometimes as the fastest route to an answer. In this lesson you will learn the two operations that unlock every motion graph: **slope** (gives the next quantity down the chain) and **area** (gives the change in the previous quantity), and you will learn to spot graphs that no real particle could produce.`,
    sections: [
      {
        kind: "concept",
        id: "x-t-slope",
        title: "Position–time graphs: velocity is the slope",
        markdown: md`On an $x$–$t$ graph the **slope at any instant is the instantaneous velocity**:

$$
v = \frac{dx}{dt}.
$$

- A straight line means constant velocity. A steeper line means a larger speed.
- A line sloping downward means negative velocity (motion along $-x$).
- A horizontal line means the particle is at rest.
- A **curved** graph means the velocity is changing: if the curve bends upward (slope increasing) the acceleration is positive; if it bends downward the acceleration is negative.

The slope of the **chord** joining two points gives the *average* velocity over that interval.

In the graph below, the straight line shows a particle moving uniformly at $+5\ \text{m/s}$, while the parabola shows a particle starting from rest with constant positive acceleration — its slope keeps increasing.`,
        plot: {
          title: "Uniform velocity (line) and uniform acceleration from rest (parabola)",
          xLabel: "t (s)",
          yLabel: "x (m)",
          xDomain: [0, 6],
          yDomain: [0, 40],
          series: [
            { label: "x = 5t", expr: "5*x" },
            { label: "x = t²", expr: "x^2", dashed: true },
          ],
        },
      },
      {
        kind: "concept",
        id: "v-t-slope-area",
        title: "Velocity–time graphs: slope and signed area",
        markdown: md`A $v$–$t$ graph carries two pieces of information.

1. **Slope = acceleration**, $a = dv/dt$.
2. **Area under the graph = displacement**, $\Delta x = \int v\,dt$.

The area is **signed**: area above the time axis ($v > 0$) counts as positive displacement, area below it ($v < 0$) as negative displacement. To get the **distance travelled**, add the magnitudes of all the areas.

The graph below shows $v = 10 - 5t$ for $0 \le t \le 4\ \text{s}$. The particle moves forwards until $t = 2\ \text{s}$, momentarily stops, and then moves backwards. The two triangles have equal areas of $10\ \text{m}$ each — one positive, one negative.`,
        plot: {
          title: "v = 10 − 5t: positive and negative areas",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 4],
          yDomain: [-12, 12],
          series: [{ label: "v(t)", expr: "10 - 5*x" }],
          annotations: [
            { x: 2, y: 0, text: "v = 0, particle turns back" },
            { x: 0, y: 10, text: "u = 10 m/s" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-signed-area",
        title: "Worked example: displacement versus distance from a v–t graph",
        problem: md`A particle moves along the $x$-axis with velocity $v = 10 - 5t$ (in m/s) for $0 \le t \le 4\ \text{s}$, as in the graph above. Find (a) its acceleration, (b) its displacement and (c) the distance it travels in these 4 s.`,
        solution: md`**(a)** The graph is a straight line with slope

$$a = \frac{\Delta v}{\Delta t} = \frac{-10 - 10}{4 - 0} = -5\ \text{m/s}^2.$$

**(b)** The velocity is zero at $t = 2\ \text{s}$. Signed areas:

$$\Delta x = \underbrace{\tfrac12 (2)(10)}_{0 \text{ to } 2\ \text{s}} + \underbrace{\tfrac12 (2)(-10)}_{2 \text{ to } 4\ \text{s}} = 10 - 10 = 0.$$

The particle is back where it started.

**(c)** Distance adds magnitudes:

$$s = 10 + 10 = 20\ \text{m}.$$

Always find where the $v$–$t$ graph crosses the time axis before computing a distance.`,
      },
      {
        kind: "concept",
        id: "a-t-area",
        title: "Acceleration–time graphs: area is the change in velocity",
        markdown: md`On an $a$–$t$ graph the **area under the graph equals the change in velocity**:

$$
\Delta v = \int_{t_1}^{t_2} a\,dt.
$$

An $a$–$t$ graph cannot tell you the velocity itself — only how much it changed. You need the **initial velocity** as well. Similarly a $v$–$t$ graph gives displacement but not position, unless you know the initial position.

This gives a chain you can move along in either direction:

| From | Slope gives | Area gives |
|---|---|---|
| $x$–$t$ graph | velocity | — |
| $v$–$t$ graph | acceleration | displacement |
| $a$–$t$ graph | — | change in velocity |`,
      },
      {
        kind: "check",
        id: "check-uniform-shapes",
        title: "Quick check",
        prompt: md`A car starts from rest and moves with constant positive acceleration. Which set of graph shapes describes its motion?`,
        options: [
          { id: "A", text: md`$x$–$t$: straight line; $v$–$t$: horizontal line; $a$–$t$: zero` },
          { id: "B", text: md`$x$–$t$: parabola bending upward; $v$–$t$: straight line through the origin; $a$–$t$: horizontal line` },
          { id: "C", text: md`$x$–$t$: straight line through the origin; $v$–$t$: parabola; $a$–$t$: straight line` },
          { id: "D", text: md`$x$–$t$: parabola bending downward; $v$–$t$: straight line with negative slope; $a$–$t$: horizontal line` },
        ],
        correctOptionId: "B",
        explanation: md`With constant $a$ and $u = 0$: $a$ is constant (horizontal line), $v = at$ is a straight line through the origin, and $x = \tfrac12 at^2$ is a parabola whose slope increases — it bends upward.`,
      },
      {
        kind: "example",
        id: "example-car-journey",
        title: "Worked example: from a v–t graph to an a–t graph",
        problem: md`A car starts from rest, accelerates uniformly to $20\ \text{m/s}$ in $5\ \text{s}$, moves at this speed for $10\ \text{s}$, and then brakes uniformly to rest in $4\ \text{s}$. Draw the $a$–$t$ graph and find the total distance travelled.`,
        solution: md`**Accelerations (slopes of the $v$–$t$ graph):**

- $0$–$5\ \text{s}$: $a = 20/5 = 4\ \text{m/s}^2$
- $5$–$15\ \text{s}$: $a = 0$
- $15$–$19\ \text{s}$: $a = -20/4 = -5\ \text{m/s}^2$

So the $a$–$t$ graph is a step at $+4$, then zero, then a step at $-5$. Check: the net area under the $a$–$t$ graph is $4(5) + 0 - 5(4) = 0$, matching $\Delta v = 0 - 0$.

**Distance (area under the $v$–$t$ graph — all above the axis):**

$$s = \tfrac12 (5)(20) + (10)(20) + \tfrac12 (4)(20) = 50 + 200 + 40 = 290\ \text{m}.$$`,
        plot: {
          title: "v–t graph of the car",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 20],
          yDomain: [0, 25],
          series: [{ label: "v(t)", points: [[0, 0], [5, 20], [15, 20], [19, 0]] }],
        },
      },
      {
        kind: "concept",
        id: "impossible-graphs",
        title: "Graphs that no real particle can produce",
        markdown: md`Some graphs look harmless but describe impossible motion. Watch for these:

- **Two positions at one instant.** An $x$–$t$ graph that curves back on itself (a loop or a circle) puts the particle in two places at once.
- **A vertical segment on an $x$–$t$ graph** means a finite displacement in zero time — infinite velocity.
- **A vertical jump on a $v$–$t$ graph** means a finite change of velocity in zero time — infinite acceleration. (Collisions are sometimes idealised this way, but for continuous motion it is unphysical.)
- **Negative values on a speed–time or distance–time graph.** Speed and distance are never negative.
- **A distance–time graph that decreases.** Distance travelled can only stay the same or grow.
- **Time running backwards** — a graph that moves to the left along the time axis.

A *velocity*–time graph, on the other hand, may freely cross the time axis: that simply means the particle reverses direction.`,
      },
      {
        kind: "check",
        id: "check-impossible",
        title: "Concept check",
        prompt: md`Which of these graphs can represent a real motion along a straight line?`,
        options: [
          { id: "A", text: "A speed–time graph that dips below the time axis" },
          { id: "B", text: "A distance–time graph that slopes downward for a while" },
          { id: "C", text: "A velocity–time graph that crosses the time axis" },
          { id: "D", text: "A position–time graph shaped like a circle" },
        ],
        correctOptionId: "C",
        explanation: md`Velocity can change sign — the particle simply turns around. Speed is never negative (A), distance travelled never decreases (B), and a circle on an $x$–$t$ graph puts the particle at two positions at the same instant (D).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Slope** moves you down the chain: slope of $x$–$t$ is $v$, slope of $v$–$t$ is $a$.
- **Area** moves you up the chain: area under $v$–$t$ is $\Delta x$, area under $a$–$t$ is $\Delta v$.
- Areas below the time axis are **negative** displacements; distance adds magnitudes. Find where $v = 0$ first.
- Uniform acceleration: $a$–$t$ horizontal, $v$–$t$ straight line, $x$–$t$ parabola.
- Reject graphs with two positions at one time, vertical jumps in $x$ or $v$, negative speed or distance, or decreasing distance.`,
      },
    ],
  },
  notes: md`## Graphs of motion

### The slope–area chain
| Graph | Slope gives | Area under it gives |
|---|---|---|
| $x$–$t$ | velocity $v$ | — |
| $v$–$t$ | acceleration $a$ | displacement $\Delta x$ |
| $a$–$t$ | — | change in velocity $\Delta v$ |

- Slope of a **tangent** gives an instantaneous value; slope of a **chord** gives an average value.
- Areas give **changes** only — add the initial value to get the actual position or velocity.

### Signed area
- Area above the time axis is positive, below is negative.
- Displacement $\Delta x = \int v\,dt$ (signed sum); distance $s = \int |v|\,dt$ (sum of magnitudes).
- Split the time interval wherever $v = 0$.

### Shapes for uniform acceleration
- $a$–$t$: horizontal line.
- $v$–$t$: straight line with slope $a$ and intercept $u$.
- $x$–$t$: parabola, bending upward if $a > 0$ and downward if $a < 0$; its vertex is where $v = 0$.

### Curvature of an x–t graph
- Bending upward (concave up) means $a > 0$; bending downward (concave down) means $a < 0$; straight means $a = 0$.

### Impossible graphs
- Two values of $x$ (or $v$) at the same $t$.
- Vertical segments on $x$–$t$ or $v$–$t$ graphs for continuous motion.
- Negative speed or distance; a distance–time graph that decreases.

### Common mistakes
- Treating the height of an $x$–$t$ graph as velocity.
- Adding areas below the axis as positive when asked for displacement — or as negative when asked for distance.
- Forgetting the initial velocity when integrating an $a$–$t$ graph.
- Assuming a downward-sloping $v$–$t$ graph means backward motion.`,
  practice: [
    {
      key: "phy-msl-gra-p1",
      subtopic: "x-t-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The position–time graph of a particle moving along the $x$-axis is a straight line passing through the points $(t = 0,\ x = 4\ \text{m})$ and $(t = 5\ \text{s},\ x = -6\ \text{m})$. What is the velocity of the particle?`,
      options: [
        { id: "A", text: md`$+2\ \text{m/s}$` },
        { id: "B", text: md`$-2\ \text{m/s}$` },
        { id: "C", text: md`$-1.2\ \text{m/s}$` },
        { id: "D", text: md`$-10\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "For a straight-line x–t graph, the velocity is constant and equals the slope.",
        md`Slope $= \dfrac{x_2 - x_1}{t_2 - t_1}$.`,
      ],
      solution: md`$$v = \frac{\Delta x}{\Delta t} = \frac{-6 - 4}{5 - 0} = -2\ \text{m/s}.$$

The negative sign means the particle moves along $-x$.`,
      commonMistakes: [
        md`Dividing the final position by time ($-6/5 = -1.2$): velocity uses the change in position.`,
        md`Reporting the displacement $-10\ \text{m}$ as the velocity.`,
      ],
    },
    {
      key: "phy-msl-gra-p2",
      subtopic: "v-t-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m",
      stem: md`The velocity of a scooter increases uniformly from $0$ to $12\ \text{m/s}$ in $4\ \text{s}$, stays constant for the next $6\ \text{s}$, and then decreases uniformly to zero in $2\ \text{s}$. Using the velocity–time graph, find the total displacement of the scooter in metres.`,
      answer: 108,
      hints: [
        "Sketch the v–t graph: a trapezium made of a triangle, a rectangle and another triangle.",
        md`Displacement is the area: $\tfrac12(4)(12) + (6)(12) + \tfrac12(2)(12)$.`,
      ],
      solution: md`The velocity is never negative, so the displacement is the total area under the graph:

$$\Delta x = \tfrac12 (4)(12) + (6)(12) + \tfrac12 (2)(12) = 24 + 72 + 12 = 108\ \text{m}.$$`,
      commonMistakes: ["Using the rectangle 12 × 12 for the whole 12 s, which ignores the slower start and finish."],
    },
    {
      key: "phy-msl-gra-p3",
      subtopic: "v-t-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 5.2,
      tolerance: 0.01,
      unit: "m/s",
      stem: md`The velocity–time graph of a particle is a straight line from $(t = 0,\ v = 8\ \text{m/s})$ to $(t = 5\ \text{s},\ v = -12\ \text{m/s})$. Find the average speed of the particle over these 5 s, in m/s.`,
      hints: [
        "Average speed = total distance ÷ time. Distance is not the same as the magnitude of displacement here.",
        md`The line is $v = 8 - 4t$. It crosses the time axis at $t = 2\ \text{s}$; find the area of each triangle separately.`,
      ],
      solution: md`The line has slope $(-12 - 8)/5 = -4\ \text{m/s}^2$, so $v = 8 - 4t$, which is zero at $t = 2\ \text{s}$.

Area above the axis ($0$–$2\ \text{s}$): $\tfrac12 (2)(8) = 8\ \text{m}$.

Area below the axis ($2$–$5\ \text{s}$): $\tfrac12 (3)(12) = 18\ \text{m}$ in magnitude.

Distance $= 8 + 18 = 26\ \text{m}$, so

$$\text{average speed} = \frac{26}{5} = 5.2\ \text{m/s}.$$

(The displacement is $8 - 18 = -10\ \text{m}$, giving an average *velocity* of $-2\ \text{m/s}$.)`,
      commonMistakes: [
        md`Using $|\Delta x| = 10\ \text{m}$ and getting $2\ \text{m/s}$.`,
        md`Averaging the end velocities: $(8 + 12)/2 = 10\ \text{m/s}$.`,
      ],
    },
    {
      key: "phy-msl-gra-p4",
      subtopic: "graph-validity",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "multiple_correct",
      stem: md`Which of the following graphs can represent a physically possible motion of a particle along a straight line?`,
      options: [
        { id: "A", text: md`A position–time graph that is a complete circle` },
        { id: "B", text: md`A velocity–time graph that crosses the time axis at $t = 3\ \text{s}$` },
        { id: "C", text: md`A speed–time graph that takes negative values for $t > 2\ \text{s}$` },
        { id: "D", text: md`A position–time graph that is a straight line parallel to the time axis` },
      ],
      correct: ["B", "D"],
      hints: [
        "For each graph ask: could a particle be at two places at once, or have a negative speed?",
        "Velocity can change sign; speed and distance cannot be negative.",
      ],
      solution: md`- **A — impossible.** A circle gives two values of $x$ at the same $t$ (and runs backwards in time).
- **B — possible.** The velocity changes sign: the particle stops at $t = 3\ \text{s}$ and reverses.
- **C — impossible.** Speed is the magnitude of velocity and is never negative.
- **D — possible.** Constant $x$ means the particle is at rest.`,
      commonMistakes: ["Rejecting B: a velocity graph crossing the axis only means a change of direction."],
    },
    {
      key: "phy-msl-gra-p5",
      subtopic: "a-t-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A particle moving along a straight line has velocity $1\ \text{m/s}$ at $t = 0$. Its acceleration is $+2\ \text{m/s}^2$ from $t = 0$ to $t = 3\ \text{s}$ and $-1\ \text{m/s}^2$ from $t = 3\ \text{s}$ to $t = 7\ \text{s}$. What is its velocity at $t = 7\ \text{s}$?`,
      options: [
        { id: "A", text: md`$2\ \text{m/s}$` },
        { id: "B", text: md`$3\ \text{m/s}$` },
        { id: "C", text: md`$7\ \text{m/s}$` },
        { id: "D", text: md`$11\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "The area under the a–t graph gives the change in velocity, not the velocity itself.",
        md`Net area $= (2)(3) + (-1)(4)$. Add this to the initial velocity.`,
      ],
      solution: md`Change in velocity = signed area under the $a$–$t$ graph:

$$\Delta v = (2)(3) + (-1)(4) = 6 - 4 = 2\ \text{m/s}.$$

So $v(7) = 1 + 2 = 3\ \text{m/s}$.`,
      commonMistakes: [
        md`Forgetting the initial velocity (gives $2\ \text{m/s}$).`,
        md`Ignoring the deceleration phase (gives $7\ \text{m/s}$) or adding all areas as positive (gives $11\ \text{m/s}$).`,
      ],
    },
    {
      key: "phy-msl-gra-p6",
      subtopic: "x-t-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 6.67,
      tolerance: 0.01,
      unit: "m/s",
      stem: md`A particle moves along the $x$-axis with constant acceleration. Its position–time graph is a parabola that passes through the origin and has its vertex at $(t = 4\ \text{s},\ x = 32\ \text{m})$. Find the average speed of the particle from $t = 0$ to $t = 6\ \text{s}$, in m/s, correct to two decimal places.`,
      hints: [
        md`At the vertex the slope is zero, so the particle is momentarily at rest at $t = 4\ \text{s}$. Write $x = 32 - k(t - 4)^2$.`,
        md`Use $x(0) = 0$ to find $k$, then find $x(6)$. The particle turns back at $x = 32\ \text{m}$.`,
      ],
      solution: md`Write the parabola as $x = 32 - k(t - 4)^2$. Since $x(0) = 0$: $32 - 16k = 0$, so $k = 2$ and

$$x = 32 - 2(t - 4)^2 \quad (\text{acceleration } a = -4\ \text{m/s}^2).$$

The particle moves forward to $x = 32\ \text{m}$ at $t = 4\ \text{s}$, then turns back. At $t = 6\ \text{s}$: $x = 32 - 2(2)^2 = 24\ \text{m}$.

Distance $= 32 + (32 - 24) = 40\ \text{m}$, so

$$\text{average speed} = \frac{40}{6} \approx 6.67\ \text{m/s}.$$`,
      commonMistakes: [
        md`Using the displacement $24\ \text{m}$ instead of the distance $40\ \text{m}$ (gives $4\ \text{m/s}$).`,
        "Missing the turning point at the vertex of the parabola.",
      ],
    },
  ],
};
