import { md, type TopicContent } from "../../../types";

export const positionAndDisplacement: TopicContent = {
  slug: "position-and-displacement",
  name: "Position, Path Length and Displacement",
  difficulty: 1,
  estimatedMinutes: 40,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The frame of reference, motion in a straight line",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: [],
  subtopics: [
    { slug: "frame-of-reference", name: "Frame of reference" },
    { slug: "position", name: "Position and sign convention" },
    { slug: "distance-vs-displacement", name: "Path length vs displacement" },
  ],
  objectives: [
    "Describe the position of an object on a line using a chosen origin and positive direction.",
    "Distinguish path length (distance travelled) from displacement, including the sign of displacement.",
    "Compute displacement and path length for motion that reverses direction.",
    "Explain why the magnitude of displacement can never exceed the path length.",
  ],
  misconceptions: [
    "Treating distance and displacement as the same quantity: distance is never negative, displacement carries a direction (a sign in one dimension).",
    "Reading a negative displacement as \"moved less\": the sign only says the net change is along the negative axis.",
    "Concluding that zero displacement means the object did not move: a round trip has zero displacement but non-zero path length.",
    "Believing position and displacement both depend on the origin: position does, displacement does not.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta x = x_f - x_i`, description: "Displacement: final position minus initial position" },
    {
      latex: String.raw`s = \sum_k |\Delta x_k|`,
      description: "Path length: add the magnitudes of displacements over stretches with no reversal",
    },
    { latex: String.raw`|\Delta x| \le s`, description: "Equality holds only if the motion never reverses" },
  ],
  lesson: {
    title: "Position, Path Length and Displacement",
    overview: md`Every kinematics problem in JEE starts the same way: *where is the object, and how far has it moved?* In this lesson you will set up a frame of reference, describe position with a sign, and learn the difference between **path length** and **displacement** — a distinction that quietly decides the answer to many "easy" questions.`,
    sections: [
      {
        kind: "concept",
        id: "frame-of-reference",
        title: "Setting up a frame of reference",
        markdown: md`Motion only makes sense *relative to something*. A passenger sitting in a moving train is at rest relative to the train but moving relative to the platform.

To describe motion along a straight line we choose a **frame of reference**:

1. an **origin** $O$ — the point we call $x = 0$,
2. a **positive direction** along the line,
3. a **clock** to measure time $t$.

Once these are fixed, the position of the object at any instant is a single signed number $x$. For example, with east as positive and the origin at a bus stop, a shop 200 m west of the stop is at $x = -200\ \text{m}$.

> The choice of origin and positive direction is yours. Choose whatever makes the arithmetic simplest — but state it, and never change it midway through a problem.`,
      },
      {
        kind: "concept",
        id: "displacement",
        title: "Displacement: the net change in position",
        markdown: md`If an object moves from position $x_i$ to position $x_f$, its **displacement** is

$$
\Delta x = x_f - x_i .
$$

- $\Delta x > 0$: the net change is along the positive direction.
- $\Delta x < 0$: the net change is along the negative direction.
- $\Delta x = 0$: the object ended where it started (it may still have moved!).

Displacement depends only on the **end points**, not on the route. It is also **independent of the origin**: shifting the origin by $a$ changes both $x_i$ and $x_f$ by $a$, and the difference is unchanged. In two and three dimensions displacement becomes a vector; in one dimension the sign plays the role of direction.`,
      },
      {
        kind: "concept",
        id: "path-length",
        title: "Path length: the total ground covered",
        markdown: md`**Path length** (also called *distance travelled*) is the total length of the route actually followed. It is a scalar and is **never negative**.

If the object never reverses direction, path length equals $|\Delta x|$. If it reverses, split the motion into stretches with no reversal and add the magnitudes:

$$
s = |\Delta x_1| + |\Delta x_2| + \dots
$$

In the graph below, a car starts at the origin, drives to $x = 360\ \text{m}$, then turns back and stops at $x = 240\ \text{m}$. The final position is 240 m from the start, but the car covered $360 + 120 = 480\ \text{m}$ of road.`,
        plot: {
          title: "Position of the car against time",
          xLabel: "t (s)",
          yLabel: "x (m)",
          xDomain: [0, 30],
          yDomain: [0, 400],
          series: [{ label: "x(t)", points: [[0, 0], [18, 360], [30, 240]] }],
          annotations: [
            { x: 18, y: 360, text: "turns back at P" },
            { x: 30, y: 240, text: "stops at Q" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-car-round-trip",
        title: "Worked example: a car that turns back",
        problem: md`A car starts at $O$ ($x = 0$), moves along a straight road to $P$ at $x = +360\ \text{m}$, then returns to $Q$ at $x = +240\ \text{m}$. Find the displacement and the path length for (a) $O \to P$ and (b) $O \to P \to Q$.`,
        solution: md`**(a) $O \to P$:** there is no reversal.

$$\Delta x = 360 - 0 = +360\ \text{m}, \qquad s = 360\ \text{m}.$$

**(b) $O \to P \to Q$:** displacement uses only the end points:

$$\Delta x = x_Q - x_O = 240 - 0 = +240\ \text{m}.$$

The motion reverses at $P$, so split it:

$$s = |360 - 0| + |240 - 360| = 360 + 120 = 480\ \text{m}.$$

Notice $|\Delta x| = 240\ \text{m} < s = 480\ \text{m}$ because the car reversed.`,
      },
      {
        kind: "check",
        id: "check-walk",
        title: "Quick check",
        prompt: md`Taking east as positive, a student walks 4 m east and then 7 m west along a straight corridor. What is the student's displacement?`,
        options: [
          { id: "A", text: md`$+3\ \text{m}$` },
          { id: "B", text: md`$-3\ \text{m}$` },
          { id: "C", text: md`$11\ \text{m}$` },
          { id: "D", text: md`$-11\ \text{m}$` },
        ],
        correctOptionId: "B",
        explanation: md`Net change in position: $\Delta x = (+4) + (-7) = -3\ \text{m}$, i.e. 3 m west. The 11 m is the path length, not the displacement.`,
      },
      {
        kind: "example",
        id: "example-tabulated-positions",
        title: "Worked example: positions read from a table",
        problem: md`A particle moves along the $x$-axis. Its positions at successive instants are

| $t$ (s) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $x$ (m) | 2 | 6 | 4 | $-1$ |

Assume the particle does not reverse direction *within* any one-second interval. Find the displacement and the path length from $t = 0$ to $t = 3\ \text{s}$.`,
        solution: md`**Displacement** needs only the end points:

$$\Delta x = x(3) - x(0) = -1 - 2 = -3\ \text{m}.$$

**Path length:** add the magnitude of the displacement in each interval (allowed because there is no reversal inside an interval):

$$s = |6 - 2| + |4 - 6| + |-1 - 4| = 4 + 2 + 5 = 11\ \text{m}.$$

Without the "no reversal within an interval" condition the table would *not* determine the path length — the particle could have wandered between readings. JEE questions state such conditions carefully; read them.`,
      },
      {
        kind: "check",
        id: "check-inequality",
        title: "Concept check",
        prompt: md`Can the magnitude of the displacement of a particle ever be greater than the path length it covers in the same time interval?`,
        options: [
          { id: "A", text: "Yes, whenever the particle reverses direction" },
          { id: "B", text: "Yes, if the particle moves along a curved path" },
          { id: "C", text: "No, never" },
          { id: "D", text: "Only when the acceleration is negative" },
        ],
        correctOptionId: "C",
        explanation: md`The straight line joining two points is the shortest route between them, so $|\Delta x| \le s$ always. Equality holds only if the particle moves in one direction without reversing.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Fix an **origin**, a **positive direction** and a **clock** before you write any equation.
- **Position** $x$ is a signed number and depends on the origin.
- **Displacement** $\Delta x = x_f - x_i$ depends only on the end points and not on the origin.
- **Path length** adds magnitudes over stretches with no reversal; it is never negative.
- $|\Delta x| \le s$, with equality only when the motion never reverses.`,
      },
    ],
  },
  notes: md`## Position, path length and displacement

### Frame of reference
A frame of reference for straight-line motion is an **origin**, a **positive direction** and a **clock**. Position $x$ is a signed number measured from the origin.

### Displacement
$$\Delta x = x_f - x_i$$
- Signed: the sign gives the direction of the net change.
- Depends only on the initial and final positions — not on the route, and not on where the origin is.

### Path length (distance travelled)
- Total length of the route actually followed; a scalar, never negative.
- With reversals, split the motion at each turning point and add magnitudes: $s = \sum_k |\Delta x_k|$.

### Key inequality
$$|\Delta x| \le s$$
Equality holds **only** for motion without reversal of direction.

### Common mistakes
- Adding signed displacements to get path length (this gives displacement, not distance).
- Forgetting that a round trip has $\Delta x = 0$ but $s > 0$.
- Changing the positive direction halfway through a problem.
- Assuming tabulated positions determine path length when the problem has not ruled out reversals between readings.`,
  practice: [
    {
      key: "phy-msl-pos-p1",
      subtopic: "distance-vs-displacement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 1,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A ball is released from rest at a height of 5 m above the floor. It bounces, rises to a height of 3 m and is caught there. Taking upward as positive and the origin on the floor, what is the displacement of the ball from release to catch?`,
      options: [
        { id: "A", text: md`$+2\ \text{m}$` },
        { id: "B", text: md`$-2\ \text{m}$` },
        { id: "C", text: md`$8\ \text{m}$` },
        { id: "D", text: md`$-8\ \text{m}$` },
      ],
      correct: "B",
      hints: [
        "Displacement depends only on where the ball starts and where it ends.",
        md`Write the initial and final positions: $y_i = 5\ \text{m}$, $y_f = 3\ \text{m}$.`,
      ],
      solution: md`Displacement $= y_f - y_i = 3 - 5 = -2\ \text{m}$ (2 m downward). The bounce does not matter for displacement.

For comparison, the path length is $5 + 3 = 8\ \text{m}$.`,
      commonMistakes: [
        "Choosing 8 m: that is the path length, not the displacement.",
        "Choosing +2 m: the ball ends lower than it started, so with upward positive the sign is negative.",
      ],
    },
    {
      key: "phy-msl-pos-p2",
      subtopic: "distance-vs-displacement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m",
      stem: md`A particle moves along the $x$-axis from $x = -4\ \text{m}$ to $x = +6\ \text{m}$, then to $x = +1\ \text{m}$, and finally to $x = +9\ \text{m}$, without reversing direction within any of these three stretches. Find the total path length in metres.`,
      answer: 23,
      hints: [
        "Split the motion at each turning point and find the length of each stretch.",
        md`The stretches are $-4 \to 6$, $6 \to 1$ and $1 \to 9$.`,
      ],
      solution: md`$$s = |6 - (-4)| + |1 - 6| + |9 - 1| = 10 + 5 + 8 = 23\ \text{m}.$$

(The displacement is only $9 - (-4) = 13\ \text{m}$.)`,
      commonMistakes: ["Adding signed changes: $10 - 5 + 8 = 13$ m is the displacement, not the path length."],
    },
    {
      key: "phy-msl-pos-p3",
      subtopic: "frame-of-reference",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Student A places the origin at a school gate; student B places it 50 m east of the gate. Both take east as positive. A cyclist rides along a straight road from 20 m east of the gate to 80 m east of the gate. Which statement is correct?`,
      options: [
        { id: "A", text: "Both students report the same positions and the same displacement." },
        { id: "B", text: md`They report different positions but the same displacement, $+60\ \text{m}$.` },
        { id: "C", text: "They report the same positions but different displacements." },
        { id: "D", text: md`They report different displacements: $+60\ \text{m}$ for A and $+10\ \text{m}$ for B.` },
      ],
      correct: "B",
      hints: [
        "Write the initial and final positions in each student's frame.",
        md`For B every position is 50 m smaller than for A. What happens to the difference $x_f - x_i$?`,
      ],
      solution: md`Student A: $x_i = 20\ \text{m}$, $x_f = 80\ \text{m}$, so $\Delta x = +60\ \text{m}$.

Student B: $x_i = 20 - 50 = -30\ \text{m}$, $x_f = 80 - 50 = 30\ \text{m}$, so $\Delta x = 30 - (-30) = +60\ \text{m}$.

Positions depend on the origin; displacement does not.`,
    },
    {
      key: "phy-msl-pos-p4",
      subtopic: "distance-vs-displacement",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "multiple_correct",
      stem: md`A particle moves along a straight line during some time interval. Which of the following statements is/are **always** true?`,
      options: [
        { id: "A", text: "The path length is greater than or equal to the magnitude of the displacement." },
        { id: "B", text: "If the displacement is zero, the path length is zero." },
        { id: "C", text: "If the particle never reverses its direction of motion, the path length equals the magnitude of the displacement." },
        { id: "D", text: md`The path length is negative if the particle moves along the $-x$ direction.` },
      ],
      correct: ["A", "C"],
      hints: [
        "Test each statement against a round trip: go 5 m forward and 5 m back.",
        "Path length is a scalar that only ever increases as the particle moves.",
      ],
      solution: md`- **A — true.** The straight-line separation of the end points can never exceed the length of the route: $|\Delta x| \le s$.
- **B — false.** A round trip of 5 m out and 5 m back has $\Delta x = 0$ but $s = 10\ \text{m}$.
- **C — true.** With no reversal, every stretch adds in the same direction, so $s = |\Delta x|$.
- **D — false.** Path length is never negative; only displacement carries a sign.`,
      commonMistakes: ["Marking B: zero displacement only means the particle returned to its starting point."],
    },
    {
      key: "phy-msl-pos-p5",
      subtopic: "distance-vs-displacement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m",
      stem: md`A lift starts at the ground floor, goes up to the 8th floor, comes down to the 3rd floor and then goes up to the 5th floor, where it stops. Adjacent floors are 3 m apart and the lift does not reverse except at the floors mentioned. What is the total path length of the lift, in metres?`,
      answer: 45,
      hints: [
        "Convert each floor number into a height above the ground floor.",
        md`The heights are $0 \to 24 \to 9 \to 15$ m. Add the length of each stretch.`,
      ],
      solution: md`Heights above the ground floor: ground $= 0$, 8th floor $= 24\ \text{m}$, 3rd floor $= 9\ \text{m}$, 5th floor $= 15\ \text{m}$.

$$s = |24 - 0| + |9 - 24| + |15 - 9| = 24 + 15 + 6 = 45\ \text{m}.$$

The displacement is $15 - 0 = +15\ \text{m}$ (upward).`,
    },
    {
      key: "phy-msl-pos-p6",
      subtopic: "distance-vs-displacement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 2.33,
      tolerance: 0.01,
      stem: md`An athlete runs 100 m east along a straight track, then turns and runs 40 m west. Find the ratio of the path length to the magnitude of the displacement. Give your answer correct to two decimal places.`,
      hints: [
        "Find the path length and the displacement separately.",
        md`Path length adds magnitudes; displacement is $(+100) + (-40)$ m with east positive.`,
      ],
      solution: md`Path length: $s = 100 + 40 = 140\ \text{m}$.

Displacement (east positive): $\Delta x = 100 - 40 = +60\ \text{m}$.

$$\frac{s}{|\Delta x|} = \frac{140}{60} = \frac{7}{3} \approx 2.33.$$`,
      commonMistakes: ["Inverting the ratio (0.43)."],
    },
  ],
};
