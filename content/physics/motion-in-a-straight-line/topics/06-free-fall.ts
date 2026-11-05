import { md, type TopicContent } from "../../../types";

export const freeFall: TopicContent = {
  slug: "free-fall",
  name: "Motion Under Gravity",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "uniformly accelerated motion, ... relations for uniformly accelerated motion",
    jee_advanced: "Kinematics in one and two dimensions (Cartesian coordinates only)",
  },
  prerequisites: ["equations-of-motion"],
  subtopics: [
    { slug: "free-fall-from-rest", name: "Free fall from rest" },
    { slug: "vertical-projection", name: "Vertical projection up and down" },
    { slug: "moving-release-point", name: "Release from a moving lift or balloon" },
  ],
  objectives: [
    "Apply the equations of uniformly accelerated motion to vertical motion with a consistent sign convention.",
    "Compute time of flight, maximum height and speeds for a body projected vertically upward or downward.",
    "Use the symmetry of upward and downward motion to shorten calculations.",
    "Explain and use Galileo's law of odd numbers for free fall from rest.",
    "Treat a body released from a moving lift or balloon as starting with the velocity of the carrier.",
  ],
  misconceptions: [
    "Believing the acceleration is zero at the highest point: the velocity is zero there, but the acceleration is still $g$ downward.",
    "Assuming heavier bodies fall faster: without air resistance all bodies near the Earth's surface fall with the same acceleration.",
    "Treating a packet dropped from a rising balloon as starting from rest: it starts with the balloon's upward velocity.",
    "Mixing signs, for example taking upward as positive for velocity but using $+g$ for acceleration.",
  ],
  keyFormulas: [
    { latex: String.raw`v = u - gt,\quad y = ut - \tfrac12 g t^2,\quad v^2 = u^2 - 2gy`, description: "Vertical motion with upward taken as positive" },
    { latex: String.raw`H = \frac{u^2}{2g},\quad t_{\text{up}} = \frac{u}{g},\quad T = \frac{2u}{g}`, description: "Maximum height, time to the top and time of flight (return to launch level)" },
    { latex: String.raw`h = \tfrac12 g t^2,\quad v = \sqrt{2gh}`, description: "Free fall from rest through height h" },
    { latex: String.raw`s_n = \frac{g}{2}(2n - 1)`, description: "Distance fallen from rest in the n-th second" },
  ],
  lesson: {
    title: "Motion Under Gravity",
    overview: md`Throw a ball up, drop a stone from a bridge, release a packet from a rising balloon — every one of these is uniformly accelerated motion with the same acceleration, $g$. In this lesson you will apply the equations of motion to vertical motion, discover the symmetry of a vertical throw, and learn the one sign convention that keeps these problems from going wrong.`,
    sections: [
      {
        kind: "concept",
        id: "acceleration-due-to-gravity",
        title: "One acceleration for every falling body",
        markdown: md`Near the Earth's surface, if air resistance is negligible, **every body falls with the same constant acceleration** $g \approx 9.8\ \text{m/s}^2$, directed vertically downward. JEE problems often say "take $g = 10\ \text{m/s}^2$" — use exactly the value given.

Because $g$ is constant, vertical motion is just uniformly accelerated motion along a vertical line. Choose a sign convention and keep it:

- With **upward positive**: $a = -g$, so $v = u - gt$, $y = ut - \tfrac12 g t^2$ and $v^2 = u^2 - 2gy$.
- With **downward positive** (convenient for objects that only fall): $a = +g$.

> The acceleration is $g$ downward **at every instant** of the flight — on the way up, at the top and on the way down.`,
      },
      {
        kind: "concept",
        id: "free-fall-from-rest",
        title: "Free fall from rest and Galileo's odd numbers",
        markdown: md`For a body released from rest, take downward as positive. After time $t$ it has fallen

$$
h = \tfrac12 g t^2, \qquad v = g t, \qquad v^2 = 2 g h .
$$

Because $h \propto t^2$, the distances fallen in the first 1, 2, 3, … seconds are in the ratio $1 : 4 : 9 : \dots$, and the distances covered **in** successive equal intervals are in the ratio

$$
1 : 3 : 5 : 7 : \dots
$$

This is **Galileo's law of odd numbers**. In the $n$-th second the body covers $s_n = \tfrac{g}{2}(2n - 1)$.`,
      },
      {
        kind: "example",
        id: "example-dropped-stone",
        title: "Worked example: a stone dropped from a cliff",
        problem: md`A stone is released from rest from the top of a cliff $45\ \text{m}$ high. Find the time it takes to reach the ground and its speed just before impact. Take $g = 10\ \text{m/s}^2$ and neglect air resistance.`,
        solution: md`Take downward as positive, $u = 0$, $a = g = 10\ \text{m/s}^2$, $h = 45\ \text{m}$.

$$45 = \tfrac12 (10) t^2 \;\Rightarrow\; t^2 = 9 \;\Rightarrow\; t = 3\ \text{s}.$$

$$v = g t = 10 \times 3 = 30\ \text{m/s} \quad \text{(downward)}.$$

Check with $v^2 = 2gh = 2(10)(45) = 900$, so $v = 30\ \text{m/s}$.`,
      },
      {
        kind: "concept",
        id: "vertical-throw",
        title: "Throwing straight up: symmetry of the flight",
        markdown: md`A ball is thrown vertically upward with speed $u$. With upward positive:

- It rises until $v = 0$: time to the top $t_{\text{up}} = u/g$.
- Maximum height above the launch point: $H = u^2 / 2g$.
- It returns to the launch level after $T = 2u/g$.

The motion is **symmetric**: the time to go up equals the time to come down, and at any height the ball has the **same speed** going up and coming down (only the direction differs). It returns to the launch point with speed $u$.

The graph shows the height of a ball thrown up at $20\ \text{m/s}$ with $g = 10\ \text{m/s}^2$: it peaks at $20\ \text{m}$ after $2\ \text{s}$ and lands after $4\ \text{s}$. Its $v$–$t$ graph would be a straight line falling from $+20$ to $-20\ \text{m/s}$ with slope $-g$.`,
        plot: {
          title: "Height of a ball thrown up at 20 m/s (g = 10 m/s²)",
          xLabel: "t (s)",
          yLabel: "y (m)",
          xDomain: [0, 4],
          yDomain: [0, 25],
          series: [{ label: "y = 20t − 5t²", expr: "20*x - 5*x^2" }],
          annotations: [{ x: 2, y: 20, text: "top: v = 0, a = −g" }],
        },
      },
      {
        kind: "check",
        id: "check-top",
        title: "Quick check",
        prompt: md`A ball is thrown vertically upward. At the highest point of its path, which statement is correct?`,
        options: [
          { id: "A", text: "Velocity is zero and acceleration is zero" },
          { id: "B", text: md`Velocity is zero and acceleration is $g$ downward` },
          { id: "C", text: md`Velocity is $g$ downward and acceleration is zero` },
          { id: "D", text: "Velocity is maximum and acceleration is zero" },
        ],
        correctOptionId: "B",
        explanation: md`The ball is momentarily at rest, but gravity still acts. If the acceleration were zero at the top, the velocity would stay zero and the ball would hang in the air.`,
      },
      {
        kind: "example",
        id: "example-tower-throw",
        title: "Worked example: thrown up from the top of a tower",
        problem: md`A ball is thrown vertically upward with speed $20\ \text{m/s}$ from the top of a tower $25\ \text{m}$ high. Find (a) the maximum height of the ball above the ground, (b) the time it takes to reach the ground and (c) its speed on reaching the ground. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Take upward as positive with the origin at the top of the tower.

**(a)** Height above the tower: $H = u^2/2g = 400/20 = 20\ \text{m}$, so the maximum height above the ground is $25 + 20 = 45\ \text{m}$.

**(b)** The ground is at $y = -25\ \text{m}$:

$$-25 = 20t - 5t^2 \;\Rightarrow\; t^2 - 4t - 5 = 0 \;\Rightarrow\; (t - 5)(t + 1) = 0.$$

The physical root is $t = 5\ \text{s}$.

**(c)** $v = u - gt = 20 - 50 = -30\ \text{m/s}$, i.e. $30\ \text{m/s}$ downward. Check: $v^2 = u^2 - 2gy = 400 + 500 = 900$.

Notice we never split the flight into "up" and "down" parts — one equation with a consistent sign convention covers the whole motion.`,
      },
      {
        kind: "concept",
        id: "moving-release",
        title: "Released from a moving lift or balloon",
        markdown: md`A body released from a moving carrier **starts with the carrier's velocity** at the instant of release. After release, only gravity acts on it, so its acceleration is $g$ downward — regardless of what the carrier does next.

For example, a packet released from a balloon rising at $5\ \text{m/s}$ first moves **upward** at $5\ \text{m/s}$, rises a little, stops, and then falls. With upward positive and the origin at the release point, $u = +5\ \text{m/s}$ and $a = -g$.`,
      },
      {
        kind: "example",
        id: "example-balloon",
        title: "Worked example: a packet from a rising balloon",
        problem: md`A balloon is rising vertically at a constant $5\ \text{m/s}$. When it is $30\ \text{m}$ above the ground, a packet is released from it. How long does the packet take to reach the ground? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`At release the packet moves up at $5\ \text{m/s}$. Upward positive, origin at the release point; the ground is at $y = -30\ \text{m}$:

$$-30 = 5t - 5t^2 \;\Rightarrow\; t^2 - t - 6 = 0 \;\Rightarrow\; (t - 3)(t + 2) = 0.$$

So $t = 3\ \text{s}$. Treating the packet as starting from rest would give $\sqrt{6} \approx 2.45\ \text{s}$ — a common wrong answer.`,
      },
      {
        kind: "check",
        id: "check-galileo",
        title: "Concept check",
        prompt: md`A stone falls freely from rest. What is the ratio of the distance it covers during the 3rd second to the distance it covers during the 1st second?`,
        options: [
          { id: "A", text: md`$3 : 1$` },
          { id: "B", text: md`$9 : 1$` },
          { id: "C", text: md`$5 : 1$` },
          { id: "D", text: md`$2 : 1$` },
        ],
        correctOptionId: "C",
        explanation: md`Distances in successive seconds are in the ratio $1 : 3 : 5 : \dots$, so the 3rd second gives 5 units. The ratio $9 : 1$ compares the **total** distances fallen in 3 s and 1 s.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Vertical motion is uniformly accelerated motion with $a = g$ downward throughout, including at the top.
- Pick a sign convention (usually upward positive, $a = -g$) and use it for the entire flight.
- Thrown up with speed $u$: $t_{\text{up}} = u/g$, $H = u^2/2g$, $T = 2u/g$; the motion is symmetric in time and speed.
- From rest, distances in successive equal intervals are in the ratio $1 : 3 : 5 : \dots$
- A body released from a moving carrier starts with the carrier's velocity.`,
      },
    ],
  },
  notes: md`## Motion under gravity

### Assumptions
Near the Earth's surface, neglecting air resistance, every body has acceleration $g \approx 9.8\ \text{m/s}^2$ vertically downward. Use the value of $g$ given in the problem.

### Equations (upward positive)
$$v = u - gt, \qquad y = ut - \tfrac12 g t^2, \qquad v^2 = u^2 - 2gy$$

### Thrown vertically up with speed $u$
- Time to the top: $t_{\text{up}} = u/g$
- Maximum height: $H = u^2/2g$
- Time of flight back to the launch level: $T = 2u/g$
- Symmetry: time up = time down; the speed at a given height is the same going up and coming down.

### Free fall from rest (downward positive)
- $h = \tfrac12 g t^2$, $v = gt$, $v^2 = 2gh$
- Distances in successive equal intervals: $1 : 3 : 5 : 7 : \dots$ (Galileo)
- Distance in the $n$-th second: $s_n = \tfrac{g}{2}(2n - 1)$

### Release from a moving carrier
The body starts with the carrier's velocity at the instant of release, then moves with acceleration $g$ downward.

### Common mistakes
- Saying the acceleration is zero at the highest point.
- Using $+g$ with upward taken as positive.
- Treating a body released from a rising balloon or lift as starting from rest.
- Taking the negative root of a quadratic for time without checking which root is physical.
- Splitting a flight into up and down parts when one equation with consistent signs suffices.`,
  practice: [
    {
      key: "phy-msl-ff-p1",
      subtopic: "free-fall-from-rest",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A stone is released from rest from a bridge and hits the water $2.5\ \text{s}$ later. Taking $g = 10\ \text{m/s}^2$ and neglecting air resistance, how high is the bridge above the water?`,
      options: [
        { id: "A", text: md`$25\ \text{m}$` },
        { id: "B", text: md`$31.25\ \text{m}$` },
        { id: "C", text: md`$62.5\ \text{m}$` },
        { id: "D", text: md`$12.5\ \text{m}$` },
      ],
      correct: "B",
      hints: [
        "The stone starts from rest and has constant acceleration g.",
        md`Use $h = \tfrac12 g t^2$.`,
      ],
      solution: md`$$h = \tfrac12 g t^2 = \tfrac12 (10)(2.5)^2 = 5 \times 6.25 = 31.25\ \text{m}.$$`,
      commonMistakes: [
        md`Forgetting the factor $\tfrac12$ (gives $62.5\ \text{m}$).`,
        md`Multiplying the final speed by the time (gives $25\ \text{m}$): the speed is not constant.`,
      ],
    },
    {
      key: "phy-msl-ff-p2",
      subtopic: "vertical-projection",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      unit: "m",
      stem: md`A ball is thrown vertically upward with a speed of $30\ \text{m/s}$. Taking $g = 10\ \text{m/s}^2$ and neglecting air resistance, find the maximum height it reaches above the point of projection, in metres.`,
      answer: 45,
      hints: [
        "At the maximum height the velocity is zero.",
        md`Use $v^2 = u^2 - 2gH$ with $v = 0$.`,
      ],
      solution: md`At the top $v = 0$:

$$0 = u^2 - 2gH \;\Rightarrow\; H = \frac{u^2}{2g} = \frac{900}{20} = 45\ \text{m}.$$`,
      commonMistakes: [md`Using $H = u^2/g = 90\ \text{m}$ (missing the factor 2).`],
    },
    {
      key: "phy-msl-ff-p3",
      subtopic: "free-fall-from-rest",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 34.3,
      tolerance: 0.01,
      unit: "m",
      stem: md`A body falls freely from rest. Taking $g = 9.8\ \text{m/s}^2$, find the distance it covers **during** the 4th second of its fall, in metres.`,
      hints: [
        "The distance during the 4th second is the distance fallen in 4 s minus the distance fallen in 3 s.",
        md`Or use $s_n = \tfrac{g}{2}(2n - 1)$ with $n = 4$.`,
      ],
      solution: md`$$s_4 = \tfrac12 g (4)^2 - \tfrac12 g (3)^2 = \tfrac12 (9.8)(16 - 9) = 4.9 \times 7 = 34.3\ \text{m}.$$

Equivalently $s_n = \tfrac{g}{2}(2n - 1) = 4.9 \times 7$.`,
      commonMistakes: [
        md`Giving the total distance fallen in 4 s, $78.4\ \text{m}$.`,
        md`Using $s_n = g(2n - 1)$ without the factor $\tfrac12$.`,
      ],
    },
    {
      key: "phy-msl-ff-p4",
      subtopic: "vertical-projection",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "multiple_correct",
      stem: md`A ball is projected vertically upward with speed $u$ from the ground and returns to the ground. Air resistance is negligible. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: "The time of ascent equals the time of descent." },
        { id: "B", text: md`The ball returns to the ground with speed $u$.` },
        { id: "C", text: "At the highest point, the acceleration of the ball is zero." },
        { id: "D", text: md`With upward taken as positive, the velocity–time graph is a single straight line of slope $-g$ for the whole flight.` },
      ],
      correct: ["A", "B", "D"],
      hints: [
        "Gravity is the only force throughout the flight, so the acceleration never changes.",
        md`Write $y = ut - \tfrac12 g t^2$ and find both times when $y = 0$; compare with the time when $v = 0$.`,
      ],
      solution: md`- **A — correct.** The ball lands at $T = 2u/g$ and reaches the top at $u/g$, exactly half of $T$.
- **B — correct.** At $T = 2u/g$: $v = u - g(2u/g) = -u$, i.e. speed $u$ downward.
- **C — incorrect.** The velocity is zero at the top, but the acceleration is $g$ downward throughout.
- **D — correct.** $v = u - gt$ is linear in $t$ with slope $-g$ from launch to landing.`,
      commonMistakes: ["Marking C: zero velocity does not mean zero acceleration."],
    },
    {
      key: "phy-msl-ff-p5",
      subtopic: "moving-release-point",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      unit: "m",
      stem: md`A balloon rises vertically at a constant speed of $10\ \text{m/s}$. When it is $40\ \text{m}$ above the ground, a packet is released from it. The balloon continues to rise at the same speed. How high is the balloon above the ground at the instant the packet hits the ground? Take $g = 10\ \text{m/s}^2$ and neglect air resistance on the packet.`,
      answer: 80,
      hints: [
        md`At release the packet moves upward at $10\ \text{m/s}$ — it does not start from rest.`,
        md`With upward positive and the origin at the release point, solve $-40 = 10t - 5t^2$ for the packet's flight time.`,
        "The balloon keeps rising at 10 m/s during this time.",
      ],
      solution: md`**Packet:** upward positive, origin at the release point, $u = +10\ \text{m/s}$, $a = -10\ \text{m/s}^2$. The ground is at $y = -40\ \text{m}$:

$$-40 = 10t - 5t^2 \;\Rightarrow\; t^2 - 2t - 8 = 0 \;\Rightarrow\; (t - 4)(t + 2) = 0,$$

so the packet lands after $t = 4\ \text{s}$.

**Balloon:** it rises a further $10 \times 4 = 40\ \text{m}$, so its height is $40 + 40 = 80\ \text{m}$.`,
      commonMistakes: [
        md`Treating the packet as starting from rest ($t = 2\sqrt{2} \approx 2.83\ \text{s}$), which gives about $68\ \text{m}$.`,
        "Giving the balloon's height at the moment of release (40 m).",
      ],
    },
    {
      key: "phy-msl-ff-p6",
      subtopic: "vertical-projection",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "m",
      stem: md`A ball is thrown vertically **downward** with a speed of $5\ \text{m/s}$ from the top of a building. During the last second before it hits the ground it covers $40\ \text{m}$. Find the height of the building in metres. Take $g = 10\ \text{m/s}^2$ and neglect air resistance.`,
      answer: 100,
      hints: [
        md`Let the total time of flight be $T$. Taking downward as positive, the distance fallen in time $t$ is $5t + 5t^2$.`,
        md`The distance in the last second is $[5T + 5T^2] - [5(T - 1) + 5(T - 1)^2]$. Simplify and set it equal to 40 m.`,
      ],
      solution: md`Downward positive: $s(t) = ut + \tfrac12 g t^2 = 5t + 5t^2$. If the total flight time is $T$, the distance covered in the last second is

$$s(T) - s(T - 1) = 5 + 5\,[T^2 - (T - 1)^2] = 5 + 5(2T - 1) = 10T.$$

Setting $10T = 40$ gives $T = 4\ \text{s}$, so the height is

$$h = s(4) = 5(4) + 5(16) = 20 + 80 = 100\ \text{m}.$$

Check: $s(3) = 15 + 45 = 60\ \text{m}$, and $100 - 60 = 40\ \text{m}$. ✓`,
      commonMistakes: [
        md`Ignoring the initial speed and using $s_n = \tfrac{g}{2}(2n - 1)$, which gives $T = 4.5\ \text{s}$ and the wrong height.`,
      ],
    },
  ],
};
