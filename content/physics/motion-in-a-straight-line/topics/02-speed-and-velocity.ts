import { md, type TopicContent } from "../../../types";

export const speedAndVelocity: TopicContent = {
  slug: "speed-and-velocity",
  name: "Speed and Velocity (Average and Instantaneous)",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "Position-time graph, speed and velocity; Uniform and non-uniform motion, average speed and instantaneous velocity",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["position-and-displacement"],
  subtopics: [
    { slug: "average-speed-and-velocity", name: "Average speed and average velocity" },
    { slug: "instantaneous-velocity", name: "Instantaneous velocity and the x–t graph" },
    { slug: "uniform-and-non-uniform-motion", name: "Uniform and non-uniform motion" },
    { slug: "average-over-two-parts", name: "Averages over two parts of a journey" },
  ],
  objectives: [
    "Calculate average speed and average velocity over a time interval and explain when they differ.",
    "Interpret instantaneous velocity as the limit of average velocity and as the slope of the position–time graph.",
    "Distinguish uniform from non-uniform motion using position–time data or graphs.",
    "Derive and apply the average-speed results for a journey split into equal distances or equal times.",
  ],
  misconceptions: [
    "Assuming average speed always equals the magnitude of average velocity: they are equal only if the motion never reverses.",
    "Taking the plain arithmetic mean of two speeds for a journey split into two equal distances: the correct result is the harmonic mean.",
    "Reading the steepness of an x–t graph as acceleration: the slope of an x–t graph is velocity.",
    "Believing zero velocity at an instant means the object stays at rest for a while: a ball at the top of its flight has zero velocity for only an instant.",
  ],
  keyFormulas: [
    { latex: String.raw`v_{\text{avg}} = \frac{\Delta x}{\Delta t}`, description: "Average velocity: displacement divided by time taken" },
    { latex: String.raw`\text{average speed} = \frac{s}{\Delta t}`, description: "Average speed: path length divided by time taken" },
    { latex: String.raw`v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}`, description: "Instantaneous velocity: slope of the x–t graph" },
    {
      latex: String.raw`\bar{v} = \frac{2 v_1 v_2}{v_1 + v_2}`,
      description: "Average speed when two equal distances are covered at speeds v1 and v2",
    },
    {
      latex: String.raw`\bar{v} = \frac{v_1 + v_2}{2}`,
      description: "Average speed when equal times are spent at speeds v1 and v2",
    },
  ],
  lesson: {
    title: "Speed and Velocity (Average and Instantaneous)",
    overview: md`Knowing *where* an object is tells you nothing about *how fast* it is getting there. In this lesson you will define average velocity and average speed, see why they can differ, sharpen "average" into **instantaneous** velocity using the slope of the position–time graph, and derive the averaging results that JEE loves to test with journeys split into two parts.`,
    sections: [
      {
        kind: "concept",
        id: "average-velocity",
        title: "Average velocity",
        markdown: md`If an object's position changes by $\Delta x = x_f - x_i$ during a time interval $\Delta t = t_f - t_i$, its **average velocity** over that interval is

$$
v_{\text{avg}} = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}.
$$

- Its SI unit is $\text{m/s}$ (1 km/h $= \tfrac{5}{18}$ m/s).
- It carries the **sign of the displacement**: a negative average velocity means the net change in position was along the negative axis.
- Like displacement, it depends only on the end points of the interval, not on what happened in between.`,
      },
      {
        kind: "concept",
        id: "average-speed",
        title: "Average speed",
        markdown: md`**Average speed** uses the path length $s$ instead of the displacement:

$$
\text{average speed} = \frac{s}{\Delta t}.
$$

It is never negative. Because $s \ge |\Delta x|$ (from the previous lesson),

$$
\text{average speed} \ \ge\ |v_{\text{avg}}|,
$$

with equality **only** if the object never reverses direction during the interval. For a round trip the average velocity is zero, but the average speed is not.`,
      },
      {
        kind: "example",
        id: "example-cyclist",
        title: "Worked example: a cyclist who turns back",
        problem: md`A cyclist rides 3 km east along a straight road in 10 minutes, then turns and rides 1 km west in 5 minutes. Taking east as positive, find (a) the average velocity and (b) the average speed for the whole 15 minutes, in km/h.`,
        solution: md`Total time: $\Delta t = 15\ \text{min} = 0.25\ \text{h}$.

**(a) Average velocity.** Net displacement $\Delta x = (+3) + (-1) = +2\ \text{km}$, so

$$v_{\text{avg}} = \frac{2\ \text{km}}{0.25\ \text{h}} = +8\ \text{km/h}\ \text{(east)}.$$

**(b) Average speed.** Path length $s = 3 + 1 = 4\ \text{km}$, so

$$\text{average speed} = \frac{4\ \text{km}}{0.25\ \text{h}} = 16\ \text{km/h}.$$

The average speed is double the magnitude of the average velocity because the cyclist reversed.`,
      },
      {
        kind: "concept",
        id: "instantaneous-velocity",
        title: "Instantaneous velocity: the slope of the x–t graph",
        markdown: md`A speedometer does not report an average over a whole trip; it reports how fast you are going *right now*. To capture this, shrink the interval:

$$
v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}.
$$

Geometrically, $\Delta x / \Delta t$ is the slope of the **chord** joining two points on the position–time graph. As $\Delta t \to 0$ the chord turns into the **tangent**, so

> **Instantaneous velocity = slope of the tangent to the x–t graph at that instant.**

The graph below shows $x = t^2$ (in metres, with $t$ in seconds). The dashed tangent at $t = 2\ \text{s}$ has slope $4\ \text{m/s}$, which is exactly $dx/dt = 2t$ evaluated at $t = 2$. A steeper tangent means a larger speed; a downward-sloping tangent means negative velocity; a horizontal tangent means the object is momentarily at rest. The **instantaneous speed** is simply $|v|$.`,
        plot: {
          title: "Position x = t² and its tangent at t = 2 s",
          xLabel: "t (s)",
          yLabel: "x (m)",
          xDomain: [0, 4],
          yDomain: [0, 16],
          series: [
            { label: "x(t) = t²", expr: "x^2" },
            { label: "tangent at t = 2 s", expr: "4*x - 4", from: 1, to: 3, dashed: true },
          ],
          annotations: [{ x: 2, y: 4, text: "slope = 4 m/s" }],
        },
      },
      {
        kind: "check",
        id: "check-negative-slope",
        title: "Quick check",
        prompt: md`The position–time graph of a particle is a straight line with a negative slope. What does this tell you about its motion?`,
        options: [
          { id: "A", text: "It is slowing down." },
          { id: "B", text: md`It moves with constant velocity in the $-x$ direction.` },
          { id: "C", text: "It has a constant negative acceleration." },
          { id: "D", text: "It is at rest." },
        ],
        correctOptionId: "B",
        explanation: md`A straight x–t line has the same slope everywhere, so the velocity is constant (zero acceleration). The negative slope means that constant velocity points along $-x$. Slowing down would need the slope's magnitude to decrease — a curve, not a straight line.`,
      },
      {
        kind: "concept",
        id: "uniform-and-non-uniform",
        title: "Uniform and non-uniform motion",
        markdown: md`- **Uniform motion:** the object covers equal displacements in *every* pair of equal time intervals, however small. Its velocity is constant, and its x–t graph is a **straight line**. For uniform motion, average velocity over any interval equals the instantaneous velocity.
- **Non-uniform motion:** the velocity changes. The x–t graph is **curved**, and the average velocity depends on which interval you choose.

Be careful with the phrase "equal distances in equal intervals": a car covering 10 m in each whole second might still be speeding up and slowing down *within* each second. Uniform motion requires equal displacements in all equal intervals, not just in selected ones.`,
      },
      {
        kind: "concept",
        id: "two-part-journeys",
        title: "Averages over a journey in two parts",
        markdown: md`**Equal distances.** Suppose a distance $d$ is covered at speed $v_1$ and a further equal distance $d$ at speed $v_2$. The times are $d/v_1$ and $d/v_2$, so

$$
\bar{v} = \frac{2d}{\dfrac{d}{v_1} + \dfrac{d}{v_2}} = \frac{2 v_1 v_2}{v_1 + v_2}.
$$

This is the **harmonic mean** of the two speeds.

**Equal times.** If time $T$ is spent at $v_1$ and another $T$ at $v_2$,

$$
\bar{v} = \frac{v_1 T + v_2 T}{2T} = \frac{v_1 + v_2}{2},
$$

the **arithmetic mean**.

The harmonic mean is never larger than the arithmetic mean — you spend *more time* at the slower speed when the distances are equal, so the slower speed dominates. Never memorise "average of speeds"; always go back to total distance over total time.`,
      },
      {
        kind: "example",
        id: "example-two-halves",
        title: "Worked example: equal distances vs equal times",
        problem: md`A car covers the first half of a straight journey at $40\ \text{km/h}$ and the second half at $60\ \text{km/h}$. Find its average speed. What would the average speed be if, instead, it had driven for equal *times* at these two speeds?`,
        solution: md`**Equal distances (halves of the journey):**

$$\bar{v} = \frac{2 \times 40 \times 60}{40 + 60} = \frac{4800}{100} = 48\ \text{km/h}.$$

Check from first principles with a 120 km trip: times $60/40 = 1.5\ \text{h}$ and $60/60 = 1\ \text{h}$, so $\bar{v} = 120/2.5 = 48\ \text{km/h}$.

**Equal times:**

$$\bar{v} = \frac{40 + 60}{2} = 50\ \text{km/h}.$$

The equal-distance average is lower because the car spends longer at 40 km/h.`,
      },
      {
        kind: "check",
        id: "check-round-trip",
        title: "Concept check",
        prompt: md`A bus travels from town A to town B along a straight road at $30\ \text{km/h}$ and returns along the same road at $20\ \text{km/h}$. What is its average speed for the round trip?`,
        options: [
          { id: "A", text: md`$25\ \text{km/h}$` },
          { id: "B", text: md`$24\ \text{km/h}$` },
          { id: "C", text: md`$0\ \text{km/h}$` },
          { id: "D", text: md`$50\ \text{km/h}$` },
        ],
        correctOptionId: "B",
        explanation: md`The two legs are equal distances, so use the harmonic mean: $\bar{v} = \dfrac{2 \times 30 \times 20}{30 + 20} = 24\ \text{km/h}$. Zero is the average *velocity* of the round trip, and 25 km/h wrongly assumes equal times.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Average velocity** $= \Delta x / \Delta t$ (signed); **average speed** $= s / \Delta t$ (never negative).
- Average speed $\ge |v_{\text{avg}}|$, with equality only when the motion never reverses.
- **Instantaneous velocity** $v = dx/dt$ is the slope of the tangent to the x–t graph; instantaneous speed is $|v|$.
- **Uniform motion** has constant velocity and a straight-line x–t graph; curved graphs mean non-uniform motion.
- Equal distances at $v_1, v_2$: $\bar{v} = \dfrac{2v_1v_2}{v_1+v_2}$. Equal times: $\bar{v} = \dfrac{v_1+v_2}{2}$. When in doubt, use total distance over total time.`,
      },
    ],
  },
  notes: md`## Speed and velocity

### Average quantities
$$v_{\text{avg}} = \frac{\Delta x}{\Delta t}, \qquad \text{average speed} = \frac{s}{\Delta t}$$
- Average velocity is signed and depends only on the end points.
- Average speed uses path length and is never negative.
- $\text{average speed} \ge |v_{\text{avg}}|$; equal only if there is no reversal.

### Instantaneous velocity
$$v = \lim_{\Delta t \to 0}\frac{\Delta x}{\Delta t} = \frac{dx}{dt}$$
- Slope of the tangent to the x–t graph at that instant.
- Instantaneous speed $= |v|$.
- A horizontal tangent means the object is momentarily at rest (it may still be accelerating).

### Uniform vs non-uniform motion
| Motion | Velocity | x–t graph |
|---|---|---|
| Uniform | constant | straight line |
| Non-uniform | changing | curve |

### Journeys in two parts
- Equal **distances** at $v_1$ and $v_2$: $\bar{v} = \dfrac{2v_1v_2}{v_1 + v_2}$ (harmonic mean).
- Equal **times** at $v_1$ and $v_2$: $\bar{v} = \dfrac{v_1 + v_2}{2}$ (arithmetic mean).
- For three or more parts, compute total distance divided by total time directly.

### Unit conversion
$1\ \text{km/h} = \dfrac{5}{18}\ \text{m/s}$, so $36\ \text{km/h} = 10\ \text{m/s}$ and $72\ \text{km/h} = 20\ \text{m/s}$.

### Common mistakes
- Averaging two speeds arithmetically when the journey is split into equal *distances*.
- Reporting zero average speed for a round trip (that is the average velocity).
- Treating the slope of an x–t graph as acceleration.
- Mixing km/h and m/s in the same calculation.`,
  practice: [
    {
      key: "phy-msl-vel-p1",
      subtopic: "average-speed-and-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 1,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A goods train travels 120 km along a straight track from station A to station B in 2 h, and immediately returns to A along the same track in 3 h. What are its average speed and the magnitude of its average velocity for the whole trip?`,
      options: [
        { id: "A", text: md`$48\ \text{km/h}$ and $0$` },
        { id: "B", text: md`$48\ \text{km/h}$ and $48\ \text{km/h}$` },
        { id: "C", text: md`$50\ \text{km/h}$ and $0$` },
        { id: "D", text: md`$0$ and $48\ \text{km/h}$` },
      ],
      correct: "A",
      hints: [
        "Average speed uses the total path length; average velocity uses the net displacement.",
        md`Total path length is $240\ \text{km}$ and total time is $5\ \text{h}$. Where does the train finish?`,
      ],
      solution: md`Average speed $= \dfrac{120 + 120}{2 + 3} = \dfrac{240}{5} = 48\ \text{km/h}$.

The train ends where it started, so the displacement is zero and the average velocity is $0$.`,
      commonMistakes: [
        "Choosing 50 km/h: that is the arithmetic mean of 60 km/h and 40 km/h, but the train spends unequal times at these speeds.",
      ],
    },
    {
      key: "phy-msl-vel-p2",
      subtopic: "average-over-two-parts",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m/s",
      stem: md`A car travels along a straight road. It covers the first third of the total distance at $20\ \text{m/s}$, the next third at $30\ \text{m/s}$ and the last third at $60\ \text{m/s}$. Find its average speed for the whole journey, in m/s.`,
      answer: 30,
      hints: [
        md`Let each third be $L$. Write the time taken for each third.`,
        md`Total time is $\dfrac{L}{20} + \dfrac{L}{30} + \dfrac{L}{60}$; divide the total distance $3L$ by it.`,
      ],
      solution: md`Let each third have length $L$. The times are $L/20$, $L/30$ and $L/60$:

$$t_{\text{total}} = L\left(\frac{3 + 2 + 1}{60}\right) = \frac{L}{10}.$$

$$\bar{v} = \frac{3L}{L/10} = 30\ \text{m/s}.$$`,
      commonMistakes: [
        "Averaging the three speeds: (20 + 30 + 60)/3 ≈ 36.7 m/s assumes equal times, not equal distances.",
      ],
    },
    {
      key: "phy-msl-vel-p3",
      subtopic: "instantaneous-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m/s",
      stem: md`The position of a particle moving along the $x$-axis is $x = 4t^2 - 3t + 2$, where $x$ is in metres and $t$ in seconds. Find its average velocity between $t = 1\ \text{s}$ and $t = 3\ \text{s}$, in m/s.`,
      answer: 13,
      hints: [
        "Average velocity needs only the positions at the two instants.",
        md`Compute $x(1)$ and $x(3)$, then divide the change by $2\ \text{s}$.`,
      ],
      solution: md`$x(1) = 4 - 3 + 2 = 3\ \text{m}$ and $x(3) = 36 - 9 + 2 = 29\ \text{m}$.

$$v_{\text{avg}} = \frac{29 - 3}{3 - 1} = \frac{26}{2} = 13\ \text{m/s}.$$

Notice that the instantaneous velocity $v = dx/dt = 8t - 3$ at the midpoint $t = 2\ \text{s}$ is also $13\ \text{m/s}$. This is no coincidence: for a position that is quadratic in time (constant acceleration), the average velocity over an interval equals the instantaneous velocity at the middle of that interval.`,
      commonMistakes: [
        md`Dividing $x(3)$ alone by $3\ \text{s}$, which ignores the starting position.`,
        md`Computing $v(3) = 21\ \text{m/s}$ instead of the average over the interval.`,
      ],
    },
    {
      key: "phy-msl-vel-p4",
      subtopic: "uniform-and-non-uniform-motion",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The position–time graph of a particle is a straight line passing through the points $(t = 0,\ x = 10\ \text{m})$ and $(t = 5\ \text{s},\ x = -15\ \text{m})$. Which statement about the particle during this interval is correct?`,
      options: [
        { id: "A", text: md`Its velocity is $-5\ \text{m/s}$ and it is speeding up.` },
        { id: "B", text: md`Its velocity is constant and equal to $-5\ \text{m/s}$.` },
        { id: "C", text: md`Its velocity is constant and equal to $+5\ \text{m/s}$.` },
        { id: "D", text: md`It momentarily stops when it crosses $x = 0$.` },
      ],
      correct: "B",
      hints: [
        "What does a straight x–t graph say about the velocity?",
        md`The slope is $\dfrac{-15 - 10}{5 - 0}$.`,
      ],
      solution: md`A straight-line x–t graph has a constant slope, so the velocity is constant:

$$v = \frac{-15 - 10}{5 - 0} = -5\ \text{m/s}.$$

The particle moves uniformly in the $-x$ direction. It neither speeds up nor stops — passing through $x = 0$ is just passing the origin.`,
      commonMistakes: ["Dropping the sign of the slope and choosing +5 m/s."],
    },
    {
      key: "phy-msl-vel-p5",
      subtopic: "instantaneous-velocity",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`A particle moves along a straight line, and its velocity changes continuously with time. Which of the following statements is/are **always** true for any time interval?`,
      options: [
        { id: "A", text: "The average speed is greater than or equal to the magnitude of the average velocity." },
        { id: "B", text: "If the instantaneous velocity is zero at some instant, the particle stays at rest for some finite time around that instant." },
        { id: "C", text: "If the average velocity over the interval is zero, the instantaneous velocity is zero at some instant within the interval." },
        { id: "D", text: "If the average speed equals the magnitude of the average velocity, the velocity must have been constant throughout the interval." },
      ],
      correct: ["A", "C"],
      hints: [
        "Think of a ball thrown straight up, and of a car that speeds up without ever reversing.",
        md`If the velocity never becomes zero, it keeps one sign throughout (it changes continuously). What does that imply for $\Delta x$?`,
      ],
      solution: md`- **A — true.** Path length is at least the magnitude of displacement, and both are divided by the same $\Delta t$.
- **B — false.** A ball at the top of its flight has zero velocity for only an instant; it is accelerating the whole time.
- **C — true.** If the velocity were never zero, then (being continuous) it would keep a single sign, so the particle would move in one direction only and $\Delta x \neq 0$. Hence a zero average velocity forces $v = 0$ at some instant — the particle must turn around.
- **D — false.** Equality only means the particle never reversed. A car speeding up from 10 m/s to 30 m/s in one direction has average speed equal to $|v_{\text{avg}}|$, yet its velocity is not constant.`,
      commonMistakes: [
        "Marking D: no reversal is enough for equality; constant velocity is not required.",
        "Marking B: zero velocity is not the same as being at rest over an interval.",
      ],
    },
    {
      key: "phy-msl-vel-p6",
      subtopic: "average-over-two-parts",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 9.6,
      tolerance: 0.01,
      unit: "m/s",
      stem: md`A delivery rider travels along a straight road. She covers the first half of the total distance at $12\ \text{m/s}$. For the second half of the distance she rides at $10\ \text{m/s}$ for the first half of the *time* spent on that part, and at $6\ \text{m/s}$ for the rest of that time. Find her average speed for the whole journey, in m/s.`,
      hints: [
        "Deal with the second half of the distance first: within it, equal times are spent at 10 m/s and 6 m/s.",
        md`The second half therefore has an average speed of $\dfrac{10 + 6}{2} = 8\ \text{m/s}$. Now combine two equal distances covered at $12$ and $8\ \text{m/s}$.`,
      ],
      solution: md`**Second half of the distance.** Equal times at $10$ and $6\ \text{m/s}$ give an average speed

$$v_2 = \frac{10 + 6}{2} = 8\ \text{m/s}.$$

**Whole journey.** Two equal distances at $v_1 = 12\ \text{m/s}$ and $v_2 = 8\ \text{m/s}$:

$$\bar{v} = \frac{2 v_1 v_2}{v_1 + v_2} = \frac{2 \times 12 \times 8}{20} = \frac{192}{20} = 9.6\ \text{m/s}.$$

Check with a 240 m journey: the first 120 m take $10\ \text{s}$. In the second part, time $T$ at each speed gives $10T + 6T = 120$, so $T = 7.5\ \text{s}$ and that part takes $15\ \text{s}$. Total time $25\ \text{s}$, so $\bar{v} = 240/25 = 9.6\ \text{m/s}$.`,
      commonMistakes: [
        "Using the harmonic mean inside the second half: its two speeds are held for equal times, not equal distances (this gives about 9.23 m/s).",
        "Averaging the two halves arithmetically, (12 + 8)/2 = 10 m/s: the halves are equal distances, so the harmonic mean applies.",
        "Averaging all three speeds, (12 + 10 + 6)/3 ≈ 9.33 m/s.",
      ],
    },
  ],
};
