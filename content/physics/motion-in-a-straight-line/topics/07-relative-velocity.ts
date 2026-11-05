import { md, type TopicContent } from "../../../types";

export const relativeVelocity: TopicContent = {
  slug: "relative-velocity",
  name: "Relative Velocity in One Dimension",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Relative Velocity",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only); Relative velocity",
  },
  prerequisites: ["speed-and-velocity", "equations-of-motion"],
  subtopics: [
    { slug: "relative-velocity-basics", name: "Relative position and velocity" },
    { slug: "overtaking-and-crossing", name: "Overtaking and crossing" },
    { slug: "meeting-problems", name: "Meeting and chase problems" },
    { slug: "relative-acceleration", name: "Relative acceleration" },
  ],
  objectives: [
    "Define the position, velocity and acceleration of one body relative to another along a line.",
    "Compute relative velocity for bodies moving in the same and in opposite directions, with signs.",
    "Solve overtaking, crossing and meeting problems by working in the frame of one body.",
    "Use relative acceleration to show that the relative motion of two freely falling bodies is uniform.",
  ],
  misconceptions: [
    "Always subtracting speeds: for bodies moving in opposite directions the relative speed is the sum of the speeds.",
    "Forgetting the lengths of both trains in overtaking and crossing problems.",
    "Thinking relative velocity changes when both bodies are in free fall: their accelerations are equal, so the relative velocity stays constant.",
    "Mixing up $v_{AB}$ and $v_{BA}$: they are equal in magnitude and opposite in sign.",
  ],
  keyFormulas: [
    { latex: String.raw`x_{AB} = x_A - x_B`, description: "Position of A relative to B" },
    { latex: String.raw`v_{AB} = v_A - v_B = -v_{BA}`, description: "Velocity of A relative to B" },
    { latex: String.raw`a_{AB} = a_A - a_B`, description: "Acceleration of A relative to B" },
    { latex: String.raw`t = \frac{\text{relative separation to close}}{\text{relative speed}}`, description: "Meeting or overtaking time when the relative velocity is constant" },
  ],
  lesson: {
    title: "Relative Velocity in One Dimension",
    overview: md`How fast does an overtaking train appear to move to a passenger in the slower train? When will a police car catch a speeding truck? Questions like these become simple once you stop describing both bodies from the ground and instead **sit on one of them**. In this lesson you will learn relative position, velocity and acceleration, and use them to solve chase, crossing and free-fall problems in a few lines.`,
    sections: [
      {
        kind: "concept",
        id: "relative-definitions",
        title: "Relative position, velocity and acceleration",
        markdown: md`Let two bodies $A$ and $B$ move along the same line, with positions $x_A$ and $x_B$ measured in the ground frame. The **position of $A$ relative to $B$** is

$$
x_{AB} = x_A - x_B ,
$$

which is what an observer riding on $B$ would measure. Differentiating with respect to time:

$$
v_{AB} = v_A - v_B, \qquad a_{AB} = a_A - a_B .
$$

Note that $v_{BA} = v_B - v_A = -v_{AB}$: the two observers see each other moving with equal speed in opposite directions.

All these quantities carry **signs**. Fix a positive direction first, write every velocity with its sign, and only then subtract.`,
      },
      {
        kind: "concept",
        id: "same-and-opposite",
        title: "Same direction versus opposite directions",
        markdown: md`Take the positive direction to the right.

- **Same direction:** $v_A = +20\ \text{m/s}$, $v_B = +15\ \text{m/s}$ gives $v_{AB} = +5\ \text{m/s}$. Seen from $B$, $A$ creeps ahead slowly — the relative speed is the **difference** of the speeds.
- **Opposite directions:** $v_A = +20\ \text{m/s}$, $v_B = -15\ \text{m/s}$ gives $v_{AB} = +35\ \text{m/s}$. Seen from $B$, $A$ rushes past — the relative speed is the **sum** of the speeds.

The formula $v_{AB} = v_A - v_B$ handles both cases automatically if you keep the signs.`,
      },
      {
        kind: "example",
        id: "example-trains",
        title: "Worked example: overtaking and crossing trains",
        problem: md`Train $A$ is $200\ \text{m}$ long and moves at $20\ \text{m/s}$. Train $B$ is $300\ \text{m}$ long and moves at $15\ \text{m/s}$ on a parallel track. Find the time taken for $A$ to pass $B$ completely (from the moment the front of $A$ reaches the rear of $B$ until the rear of $A$ clears the front of $B$) when (a) both move in the same direction and (b) they move in opposite directions.`,
        solution: md`Work in the frame of $B$, where $B$ is at rest. For $A$ to pass completely, it must move a relative distance equal to the **sum of the lengths**: $200 + 300 = 500\ \text{m}$.

**(a) Same direction:** $v_{AB} = 20 - 15 = 5\ \text{m/s}$, so

$$t = \frac{500}{5} = 100\ \text{s}.$$

**(b) Opposite directions:** $v_{AB} = 20 - (-15) = 35\ \text{m/s}$, so

$$t = \frac{500}{35} \approx 14.3\ \text{s}.$$`,
      },
      {
        kind: "check",
        id: "check-car-truck",
        title: "Quick check",
        prompt: md`Taking east as positive, a car moves east at $60\ \text{km/h}$ and a truck moves west at $40\ \text{km/h}$ on the same straight road. What is the velocity of the car relative to the truck?`,
        options: [
          { id: "A", text: md`$+20\ \text{km/h}$` },
          { id: "B", text: md`$-20\ \text{km/h}$` },
          { id: "C", text: md`$+100\ \text{km/h}$` },
          { id: "D", text: md`$-100\ \text{km/h}$` },
        ],
        correctOptionId: "C",
        explanation: md`$v_{\text{car,truck}} = v_{\text{car}} - v_{\text{truck}} = (+60) - (-40) = +100\ \text{km/h}$: the truck driver sees the car approaching at $100\ \text{km/h}$, moving east.`,
      },
      {
        kind: "concept",
        id: "meeting",
        title: "Meeting and chase problems",
        markdown: md`When two bodies approach each other, the gap between them closes at the **relative speed**. If the relative velocity is constant,

$$
t_{\text{meet}} = \frac{\text{initial separation}}{\text{relative speed of approach}} .
$$

The graph shows two cyclists $300\ \text{m}$ apart riding towards each other at $20\ \text{m/s}$ and $10\ \text{m/s}$. Their relative speed is $30\ \text{m/s}$, so they meet after $300/30 = 10\ \text{s}$, at $x = 200\ \text{m}$ — where the two $x$–$t$ lines cross.

When accelerations are involved, write the **relative position** $x_{AB}(t)$ using relative velocity and relative acceleration, then solve $x_{AB} = 0$ (or whatever separation the question asks for).`,
        plot: {
          title: "x–t graphs of two cyclists approaching each other",
          xLabel: "t (s)",
          yLabel: "x (m)",
          xDomain: [0, 15],
          yDomain: [0, 300],
          series: [
            { label: "A: x = 20t", expr: "20*x" },
            { label: "B: x = 300 − 10t", expr: "300 - 10*x", dashed: true },
          ],
          annotations: [{ x: 10, y: 200, text: "they meet at t = 10 s" }],
        },
      },
      {
        kind: "example",
        id: "example-chase",
        title: "Worked example: a chase from rest",
        problem: md`Car $A$ starts from rest with a constant acceleration of $2\ \text{m/s}^2$ at the instant car $B$, moving at a constant $10\ \text{m/s}$ in the same direction, passes it. (a) When does $A$ catch up with $B$? (b) What is the maximum separation between them before that?`,
        solution: md`Work with the position of $A$ relative to $B$. Initially $x_{AB} = 0$, $u_{AB} = 0 - 10 = -10\ \text{m/s}$ and $a_{AB} = 2 - 0 = 2\ \text{m/s}^2$:

$$x_{AB} = -10t + \tfrac12 (2) t^2 = t^2 - 10t.$$

**(a)** $A$ catches $B$ when $x_{AB} = 0$ again: $t(t - 10) = 0$, so $t = 10\ \text{s}$.

**(b)** The separation is greatest when the relative velocity is zero, i.e. when the two cars have equal velocities: $v_{AB} = -10 + 2t = 0$ gives $t = 5\ \text{s}$, and

$$|x_{AB}| = |25 - 50| = 25\ \text{m}.$$

Before $t = 5\ \text{s}$, $B$ is faster and the gap grows; after it, $A$ is faster and the gap shrinks.`,
      },
      {
        kind: "concept",
        id: "relative-acceleration",
        title: "Relative motion of two freely falling bodies",
        markdown: md`If two bodies are both in free fall, each has acceleration $g$ downward, so

$$
a_{AB} = a_A - a_B = (-g) - (-g) = 0 .
$$

Their **relative velocity is constant** and their relative motion is uniform — as seen from one stone, the other moves in a straight line at constant speed, as if gravity were switched off. This turns many "two-stone" problems into simple distance ÷ speed calculations (valid while both are in the air).`,
      },
      {
        kind: "example",
        id: "example-two-stones",
        title: "Worked example: one stone dropped, one thrown up",
        problem: md`A stone is dropped from the top of a tower $60\ \text{m}$ high. At the same instant, another stone is thrown vertically upward from the foot of the tower with a speed of $30\ \text{m/s}$. When and where do they meet? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`The relative acceleration is zero, so the relative velocity stays at its initial value: the lower stone approaches the upper one at $30 - 0 = 30\ \text{m/s}$. The initial separation is $60\ \text{m}$, so

$$t = \frac{60}{30} = 2\ \text{s}.$$

In $2\ \text{s}$ the dropped stone falls $\tfrac12 (10)(2)^2 = 20\ \text{m}$, so they meet $60 - 20 = 40\ \text{m}$ above the ground.

Check with the thrown stone: $30(2) - \tfrac12 (10)(2)^2 = 60 - 20 = 40\ \text{m}$. ✓ (The thrown stone is still rising, since it would reach its top only at $t = 3\ \text{s}$.)`,
      },
      {
        kind: "check",
        id: "check-two-balls",
        title: "Concept check",
        prompt: md`Two balls are thrown vertically upward at the same instant from the same point with different speeds. While both are in the air, how does the distance between them change with time?`,
        options: [
          { id: "A", text: "It stays constant" },
          { id: "B", text: "It increases linearly with time" },
          { id: "C", text: "It increases in proportion to the square of time" },
          { id: "D", text: "It first increases and then decreases" },
        ],
        correctOptionId: "B",
        explanation: md`Both have acceleration $g$ downward, so their relative acceleration is zero and their relative velocity $u_1 - u_2$ is constant. The separation is $(u_1 - u_2)t$, which grows linearly.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $x_{AB} = x_A - x_B$, $v_{AB} = v_A - v_B$, $a_{AB} = a_A - a_B$; always keep signs.
- Same direction: relative speed is the difference of speeds; opposite directions: the sum.
- Overtaking or crossing trains must close a relative distance equal to the sum of their lengths.
- With constant relative velocity, time = separation ÷ relative speed. With relative acceleration, solve $x_{AB}(t)$.
- Two bodies in free fall have zero relative acceleration, so their relative motion is uniform.`,
      },
    ],
  },
  notes: md`## Relative velocity in one dimension

### Definitions
With positions $x_A$, $x_B$ measured in the same frame:
$$x_{AB} = x_A - x_B, \qquad v_{AB} = v_A - v_B, \qquad a_{AB} = a_A - a_B$$
- $v_{BA} = -v_{AB}$.
- $x_{AB}$ is what an observer riding on $B$ measures for the position of $A$.

### Quick rules
- Same direction: relative speed $= |v_A - v_B|$.
- Opposite directions: relative speed $= |v_A| + |v_B|$.
- Overtaking or crossing completely: relative distance $= L_A + L_B$.
- Constant relative velocity: $t = \dfrac{\text{separation}}{\text{relative speed}}$.

### Chase problems with acceleration
- Write $x_{AB}(t) = x_{AB}(0) + u_{AB} t + \tfrac12 a_{AB} t^2$.
- Catching up: solve $x_{AB} = 0$.
- Maximum (or minimum) separation: occurs when $v_{AB} = 0$, i.e. when the velocities are equal.

### Bodies in free fall
Two bodies in free fall have $a_{AB} = 0$, so their relative velocity is constant and their separation changes linearly with time (while both are in the air).

### Common mistakes
- Subtracting speeds for bodies moving in opposite directions.
- Using only one train's length in overtaking or crossing problems.
- Forgetting that the relative velocity is constant for two freely falling bodies.
- Confusing $v_{AB}$ with $v_{BA}$.`,
  practice: [
    {
      key: "phy-msl-rel-p1",
      subtopic: "relative-velocity-basics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two cars move east along a straight highway: car $A$ at $72\ \text{km/h}$ and car $B$ at $54\ \text{km/h}$. What is the velocity of $B$ relative to $A$?`,
      options: [
        { id: "A", text: md`$5\ \text{m/s}$ east` },
        { id: "B", text: md`$5\ \text{m/s}$ west` },
        { id: "C", text: md`$35\ \text{m/s}$ west` },
        { id: "D", text: md`$35\ \text{m/s}$ east` },
      ],
      correct: "B",
      hints: [
        md`Convert to m/s: multiply km/h by $\tfrac{5}{18}$.`,
        md`$v_{BA} = v_B - v_A$, with east positive.`,
      ],
      solution: md`$v_A = 72 \times \tfrac{5}{18} = 20\ \text{m/s}$ and $v_B = 54 \times \tfrac{5}{18} = 15\ \text{m/s}$, both east (positive).

$$v_{BA} = v_B - v_A = 15 - 20 = -5\ \text{m/s},$$

i.e. $5\ \text{m/s}$ west. A passenger in $A$ sees $B$ drifting backwards.`,
      commonMistakes: [
        md`Computing $v_{AB}$ instead of $v_{BA}$ (gives $5\ \text{m/s}$ east).`,
        "Adding the speeds even though the cars move in the same direction.",
      ],
    },
    {
      key: "phy-msl-rel-p2",
      subtopic: "overtaking-and-crossing",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "integer",
      unit: "s",
      stem: md`Two trains, $120\ \text{m}$ and $180\ \text{m}$ long, move in opposite directions on parallel tracks at $36\ \text{km/h}$ and $54\ \text{km/h}$ respectively. How many seconds do they take to cross each other completely, from the moment their fronts meet until their rears separate?`,
      answer: 12,
      hints: [
        "In the frame of one train, the other must travel a distance equal to the sum of the two lengths.",
        md`For opposite directions the relative speed is $10 + 15\ \text{m/s}$.`,
      ],
      solution: md`Speeds: $36\ \text{km/h} = 10\ \text{m/s}$ and $54\ \text{km/h} = 15\ \text{m/s}$. Moving in opposite directions, the relative speed is $10 + 15 = 25\ \text{m/s}$.

Relative distance to cover: $120 + 180 = 300\ \text{m}$.

$$t = \frac{300}{25} = 12\ \text{s}.$$`,
      commonMistakes: [
        md`Using the difference of speeds ($5\ \text{m/s}$), giving $60\ \text{s}$.`,
        "Using only one train's length.",
      ],
    },
    {
      key: "phy-msl-rel-p3",
      subtopic: "relative-velocity-basics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 25.71,
      tolerance: 0.01,
      unit: "s",
      stem: md`A student takes $60\ \text{s}$ to walk up a stationary escalator. When the student stands still on the moving escalator, it carries them up in $45\ \text{s}$. How long, in seconds, does the student take to walk up the escalator while it is moving? Give the answer correct to two decimal places.`,
      hints: [
        md`Let the length of the escalator be $L$. Write the student's speed relative to the escalator and the escalator's speed relative to the ground.`,
        "The student's speed relative to the ground is the sum of the two speeds.",
      ],
      solution: md`Let the escalator length be $L$. Walking speed relative to the escalator: $L/60$. Escalator speed relative to the ground: $L/45$.

Velocity of the student relative to the ground = velocity relative to the escalator + velocity of the escalator:

$$v = \frac{L}{60} + \frac{L}{45} = L\left(\frac{3 + 4}{180}\right) = \frac{7L}{180}.$$

$$t = \frac{L}{v} = \frac{180}{7} \approx 25.71\ \text{s}.$$`,
      commonMistakes: [
        md`Adding the times ($105\ \text{s}$) or averaging them ($52.5\ \text{s}$): it is the speeds that add, not the times.`,
      ],
    },
    {
      key: "phy-msl-rel-p4",
      subtopic: "relative-acceleration",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`Two balls $A$ and $B$ are projected vertically upward from the same point at the same instant with speeds $20\ \text{m/s}$ and $30\ \text{m/s}$ respectively. Take $g = 10\ \text{m/s}^2$ and neglect air resistance. Considering only the interval during which **both** balls are in the air, which of the following is/are correct?`,
      options: [
        { id: "A", text: md`The acceleration of $B$ relative to $A$ is zero.` },
        { id: "B", text: md`The velocity of $B$ relative to $A$ is $10\ \text{m/s}$ upward throughout.` },
        { id: "C", text: "The separation between the balls increases at a constant rate." },
        { id: "D", text: md`The separation between the balls is maximum when $A$ reaches its highest point.` },
      ],
      correct: ["A", "B", "C"],
      hints: [
        "Both balls have the same acceleration while they are in the air.",
        md`Ball $A$ is in the air until $t = 2u_A/g = 4\ \text{s}$. Write the separation as a function of $t$ on $0 \le t \le 4\ \text{s}$.`,
      ],
      solution: md`While both are in the air, $a_A = a_B = -g$, so:

- **A — correct.** $a_{BA} = (-g) - (-g) = 0$.
- **B — correct.** $v_{BA} = (30 - gt) - (20 - gt) = 10\ \text{m/s}$, constant and upward.
- **C — correct.** The separation is $y_B - y_A = 10t$, increasing at $10\ \text{m/s}$.
- **D — incorrect.** $A$ is at its top at $t = 2\ \text{s}$ (separation $20\ \text{m}$), but the separation keeps growing until $A$ lands at $t = 4\ \text{s}$ (separation $40\ \text{m}$).`,
      commonMistakes: ["Choosing D by assuming the separation stops growing when one ball turns around."],
    },
    {
      key: "phy-msl-rel-p5",
      subtopic: "meeting-problems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      unit: "m",
      stem: md`A scooter starts from rest at a traffic signal with a constant acceleration of $2\ \text{m/s}^2$ just as a truck moving at a constant $12\ \text{m/s}$ passes it in the same direction. What is the maximum distance, in metres, by which the truck leads the scooter before the scooter catches up?`,
      answer: 36,
      hints: [
        "While the truck is faster, the gap grows; once the scooter is faster, the gap shrinks.",
        md`The gap is largest when the two velocities are equal, i.e. at $2t = 12$.`,
      ],
      solution: md`Position of the truck relative to the scooter: $u_{rel} = 12 - 0 = 12\ \text{m/s}$, $a_{rel} = 0 - 2 = -2\ \text{m/s}^2$, so

$$x_{\text{rel}} = 12t - t^2.$$

It is maximum when $v_{\text{rel}} = 12 - 2t = 0$, i.e. at $t = 6\ \text{s}$:

$$x_{\text{rel,max}} = 12(6) - 36 = 36\ \text{m}.$$

(The scooter catches up when $x_{\text{rel}} = 0$ again, at $t = 12\ \text{s}$.)`,
      commonMistakes: [
        "Evaluating the gap at the catching time (where it is zero) or at an arbitrary time instead of when the velocities are equal.",
      ],
    },
    {
      key: "phy-msl-rel-p6",
      subtopic: "relative-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 0.63,
      tolerance: 0.01,
      unit: "s",
      stem: md`A lift is accelerating upward at $2\ \text{m/s}^2$. A loose bolt falls from its ceiling, which is $2.4\ \text{m}$ above the floor of the lift. How long, in seconds, does the bolt take to hit the floor? Take $g = 10\ \text{m/s}^2$ and give the answer correct to two decimal places.`,
      hints: [
        "At the instant it comes loose, the bolt has the same velocity as the lift, so its initial velocity relative to the lift is zero.",
        md`After release the bolt accelerates at $g$ downward while the floor accelerates at $2\ \text{m/s}^2$ upward. What is the bolt's acceleration relative to the floor?`,
      ],
      solution: md`Work in the frame of the lift. Initial relative velocity: $0$. Relative acceleration (downward positive):

$$a_{\text{rel}} = g - (-2) = 10 + 2 = 12\ \text{m/s}^2.$$

$$2.4 = \tfrac12 (12) t^2 \;\Rightarrow\; t^2 = 0.4 \;\Rightarrow\; t \approx 0.63\ \text{s}.$$

The lift's velocity at the moment of release does not matter — only the relative acceleration does.`,
      commonMistakes: [
        md`Using $g$ alone ($t \approx 0.69\ \text{s}$), ignoring the floor's upward acceleration.`,
        md`Using $g - 2 = 8\ \text{m/s}^2$ (gives $t \approx 0.77\ \text{s}$).`,
      ],
    },
  ],
};
