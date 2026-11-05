import { md, type TopicContent } from "../../../types";

export const impulse: TopicContent = {
  slug: "impulse",
  name: "Impulse",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "impulse",
    jee_advanced: "Impulse",
  },
  prerequisites: ["momentum-and-second-law"],
  subtopics: [
    { slug: "impulse-momentum", name: "Impulse–momentum theorem" },
    { slug: "force-time-graphs", name: "Force–time graphs" },
    { slug: "impulsive-forces", name: "Impulsive forces and cushioning" },
  ],
  objectives: [
    "Define impulse and derive the impulse–momentum theorem from Newton's second law.",
    "Calculate impulse as the area under a force–time graph and use it to find a change in velocity.",
    "Compute the average force during a short collision, treating momentum change as a vector.",
    "Explain why increasing the time of impact reduces the force in catching, cushioning and airbags.",
  ],
  misconceptions: [
    "Subtracting speeds instead of velocities, so a ball that bounces back at the same speed seems to have zero change in momentum.",
    "Believing that cushioning reduces the impulse. For a body brought to rest, the impulse is fixed by its momentum; cushioning only spreads it over a longer time.",
    "Forgetting the weight when finding the force a floor exerts during a bounce. The momentum change equals the impulse of the net force, not of the normal force alone.",
    "Adding the magnitudes of momenta when the direction changes by an angle, instead of subtracting the vectors.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec J = \int_{t_1}^{t_2} \vec F\,dt`, description: "Impulse of a force (N s)" },
    { latex: String.raw`\vec J_{\text{net}} = \Delta \vec p = m\vec v - m\vec u`, description: "Impulse–momentum theorem" },
    { latex: String.raw`\vec F_{\text{avg}} = \frac{\Delta \vec p}{\Delta t}`, description: "Average force over the interval of contact" },
    { latex: String.raw`|\Delta \vec p| = 2mv\cos\theta`, description: "Elastic bounce off a smooth wall at angle theta to the normal (same speed)" },
  ],
  lesson: {
    title: "Impulse",
    overview: md`When a bat strikes a cricket ball, the force is huge but lasts only a millisecond or so, and it rises and falls in a way nobody can measure in detail. We can still predict the result exactly, because what matters is the force multiplied by the time it acts: the impulse. In this lesson you will meet the impulse–momentum theorem, read impulse from force–time graphs, find average forces in collisions, and see why a fielder draws the hands back while taking a catch.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-impulse",
        title: "Impulse of a force",
        markdown: md`For a **constant** force $\vec F$ acting for a time $\Delta t$, the **impulse** is

$$\vec J = \vec F\,\Delta t.$$

For a force that varies with time, add up the contributions $\vec F\,dt$ from each small interval:

$$\vec J = \int_{t_1}^{t_2} \vec F\,dt.$$

- Impulse is a **vector**, in the direction of the force (or of its average, if the direction varies).
- Its SI unit is the newton second, $\text{N s}$, which equals $\text{kg m/s}$, the unit of momentum.
- A large force for a short time and a small force for a long time can have the **same** impulse: $1000\ \text{N}$ for $2\ \text{ms}$ and $1\ \text{N}$ for $2\ \text{s}$ both give $2\ \text{N s}$.

**Average force.** Even when $F(t)$ is unknown, we can define the constant force that would deliver the same impulse in the same time:

$$\vec F_{\text{avg}} = \frac{\vec J}{\Delta t}.$$`,
      },
      {
        kind: "concept",
        id: "impulse-momentum-theorem",
        title: "The impulse–momentum theorem",
        markdown: md`Start from the second law, $\vec F_{\text{net}} = \dfrac{d\vec p}{dt}$, and integrate over the time of interest:

$$\int_{t_1}^{t_2} \vec F_{\text{net}}\,dt = \int_{\vec p_1}^{\vec p_2} d\vec p \quad\Rightarrow\quad \vec J_{\text{net}} = \vec p_2 - \vec p_1 = \Delta \vec p.$$

> **The impulse of the net force on a body equals the change in its momentum.**

This is exact, whatever the shape of $F(t)$. Three consequences matter in problems.

**1. Momentum change is a vector subtraction.** A ball of mass $m$ hits a wall at speed $v$ and rebounds straight back at speed $v$. With the initial direction positive:

$$\Delta p = m(-v) - m(+v) = -2mv.$$

The magnitude is $2mv$, not zero. If it rebounds at a smaller speed $v'$, the magnitude is $m(v + v')$.

**2. Angled bounces.** If the ball strikes a smooth wall at angle $\theta$ to the normal and leaves at the same speed and angle, the velocity component along the wall is unchanged and the normal component reverses:

$$|\Delta \vec p| = 2mv\cos\theta, \quad \text{directed along the normal, away from the wall.}$$

**3. The net force includes gravity.** During a bounce the floor's normal force $N$ and the weight $mg$ both act. The theorem gives the impulse of $N - mg$. For very short contacts $N \gg mg$, so the weight is often negligible, but when the contact lasts a noticeable time it must be included.`,
      },
      {
        kind: "concept",
        id: "force-time-graphs",
        title: "Force–time graphs",
        markdown: md`Since $J = \int F\,dt$, the impulse is the **area under the force–time graph**. Areas above the time axis count as positive, areas below as negative.

The graph below shows a typical impact, idealised as a triangle: the force rises to $600\ \text{N}$ and falls back to zero in $0.02\ \text{s}$. The impulse is the triangle's area,

$$J = \tfrac{1}{2} \times 0.02 \times 600 = 6\ \text{N s},$$

and the average force over the contact is $6 / 0.02 = 300\ \text{N}$, half the peak. A real impact curve is smoother, but the area is all the momentum change depends on.

To use a force–time graph:

1. Find the area (split it into triangles, rectangles and trapeziums).
2. Equate it to $\Delta p = m(v - u)$ and solve for the unknown velocity.`,
        plot: {
          title: "Force on a ball during a 0.02 s impact",
          xLabel: "t (s)",
          yLabel: "F (N)",
          xDomain: [0, 0.03],
          yDomain: [0, 700],
          series: [{ label: "F(t)", points: [[0, 0], [0.01, 600], [0.02, 0], [0.03, 0]] }],
          annotations: [{ x: 0.01, y: 250, text: "area = 6 N s" }],
        },
      },
      {
        kind: "concept",
        id: "impulsive-forces",
        title: "Impulsive forces and cushioning",
        markdown: md`Forces that are very large but act for a very short time (a bat hitting a ball, a hammer on a nail, a collision) are called **impulsive forces**. We rarely know them in detail, but the theorem gives their average:

$$F_{\text{avg}} = \frac{\Delta p}{\Delta t}.$$

For a fixed change in momentum, **the longer the time of impact, the smaller the average force.** This one idea explains a lot:

- A fielder catching a fast ball **draws the hands back**. The ball's momentum must still be reduced to zero, but over a longer time, so the force on the hands is smaller and the catch does not sting.
- A high jumper lands on a **foam mattress** or sand pit; a glass falling on a carpet does not break where it would on a tiled floor.
- **Airbags and crumple zones** in cars stretch the stopping time of the passengers from a few milliseconds to tens of milliseconds.
- Conversely, a hammer is made **hard** so that the nail is stopped in a very short time and receives a large force.

Note carefully: cushioning does **not** reduce the impulse when the body is brought to rest; that is fixed at $mv$. It reduces the **force** by increasing $\Delta t$.`,
      },
      {
        kind: "example",
        id: "example-cricket-bat",
        title: "Worked example: a ball hit back by a bat",
        problem: md`A cricket ball of mass $0.15\ \text{kg}$ moving horizontally at $30\ \text{m/s}$ is hit straight back towards the bowler at $40\ \text{m/s}$. The ball is in contact with the bat for $5\ \text{ms}$. Find (a) the impulse on the ball and (b) the average force exerted by the bat.`,
        solution: md`Take the ball's initial direction (towards the batter) as positive.

**(a)** $u = +30\ \text{m/s}$, $v = -40\ \text{m/s}$:

$$J = m(v - u) = 0.15(-40 - 30) = -10.5\ \text{N s}.$$

The impulse has magnitude $10.5\ \text{N s}$, directed back towards the bowler.

**(b)** With $\Delta t = 5\ \text{ms} = 5 \times 10^{-3}\ \text{s}$:

$$F_{\text{avg}} = \frac{|J|}{\Delta t} = \frac{10.5}{5 \times 10^{-3}} = 2100\ \text{N}.$$

That is about $1400$ times the ball's weight, which is why we may ignore gravity during the hit. Had we subtracted the speeds ($40 - 30$) we would have got an impulse of only $1.5\ \text{N s}$, seven times too small.`,
      },
      {
        kind: "example",
        id: "example-force-time",
        title: "Worked example: velocity from a force–time graph",
        problem: md`A ball of mass $0.2\ \text{kg}$ lies at rest on a smooth floor. It is struck horizontally by a force that rises uniformly from $0$ to $600\ \text{N}$ in $0.01\ \text{s}$ and then falls uniformly back to $0$ in the next $0.01\ \text{s}$ (the graph in the section above). Find the speed of the ball after the impact and the average force on it.`,
        solution: md`The impulse is the area of the triangle:

$$J = \tfrac{1}{2} \times 0.02 \times 600 = 6\ \text{N s}.$$

By the impulse–momentum theorem, with $u = 0$:

$$mv - 0 = J \quad\Rightarrow\quad v = \frac{6}{0.2} = 30\ \text{m/s}.$$

The average force is $F_{\text{avg}} = \dfrac{6}{0.02} = 300\ \text{N}$, half the peak force, as expected for a triangular pulse.`,
      },
      {
        kind: "check",
        id: "check-catching",
        title: "Quick check",
        prompt: md`A fielder pulls the hands back while catching a fast-moving cricket ball. This helps because it`,
        options: [
          { id: "A", text: "reduces the change in momentum of the ball" },
          { id: "B", text: "increases the time over which the ball is stopped, so the average force on the hands is smaller" },
          { id: "C", text: "increases the impulse delivered to the ball" },
          { id: "D", text: "reduces the inertia of the ball" },
        ],
        correctOptionId: "B",
        explanation: md`The ball arrives with momentum $mv$ and must be brought to rest whatever the fielder does, so $\Delta p$ and the impulse are both fixed at $mv$. Pulling the hands back increases the stopping time $\Delta t$, and since $F_{\text{avg}} = \Delta p/\Delta t$, the force on the hands falls. Inertia depends only on mass and does not change.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Impulse $\vec J = \int \vec F\,dt$ (constant force: $\vec F\,\Delta t$), unit $\text{N s} = \text{kg m/s}$.
- **Impulse–momentum theorem:** $\vec J_{\text{net}} = \Delta \vec p$, exact for any $F(t)$.
- $\Delta \vec p$ is a vector difference: a straight rebound at the same speed gives $2mv$; an angled rebound off a smooth wall gives $2mv\cos\theta$ along the normal.
- Impulse $=$ area under the $F$–$t$ graph; $F_{\text{avg}} = J/\Delta t$.
- The momentum change equals the impulse of the **net** force; include the weight when the contact time is not negligible.
- Same $\Delta p$ over a longer $\Delta t$ means a smaller force: catching, cushions, airbags.`,
      },
    ],
  },
  notes: md`## Impulse

### Definitions
- Constant force: $\vec J = \vec F\,\Delta t$.
- Variable force: $\vec J = \displaystyle\int_{t_1}^{t_2} \vec F\,dt$ $=$ area under the $F$–$t$ graph.
- Unit: $\text{N s}$, the same as $\text{kg m/s}$.
- Average force: $\vec F_{\text{avg}} = \vec J / \Delta t$.

### Impulse–momentum theorem
Integrating $\vec F_{\text{net}} = d\vec p/dt$ over time:
$$\vec J_{\text{net}} = \Delta \vec p = m\vec v - m\vec u.$$
It holds for any shape of $F(t)$, which is why it is used for collisions where the force is unknown.

### Momentum change in standard cases
| Situation | $\lvert\Delta \vec p\rvert$ |
|---|---|
| Brought to rest from speed $v$ | $mv$ |
| Rebounds straight back at the same speed | $2mv$ |
| Rebounds straight back at speed $v'$ | $m(v + v')$ |
| Bounces off a smooth wall at angle $\theta$ to the normal, same speed | $2mv\cos\theta$ (along the normal) |
| Velocity turned through $90^\circ$, same speed | $\sqrt2\,mv$ |

### Bounce on a floor with contact time $\Delta t$
Net impulse $= (N_{\text{avg}} - mg)\,\Delta t = m(v_{\text{up}} + v_{\text{down}})$, so
$$N_{\text{avg}} = \frac{m(v_{\text{up}} + v_{\text{down}})}{\Delta t} + mg.$$
Speed after falling from height $h$: $\sqrt{2gh}$.

### Continuous streams
Bullets fired at $n$ per second, each of mass $m$ and speed $v$: average force on the gun $= nmv$.

### Cushioning
For a fixed $\Delta p$, $F_{\text{avg}} \propto 1/\Delta t$. Catching with hands drawn back, sand pits, airbags and crumple zones all lengthen $\Delta t$; the impulse stays the same.

### Common mistakes
- Subtracting speeds, not velocities (getting zero for a rebound).
- Adding magnitudes instead of vectors for angled deflections.
- Forgetting $mg$ when the contact time is long.
- Saying cushioning reduces impulse rather than force.
- Leaving time in milliseconds when dividing.`,
  practice: [
    {
      key: "laws-of-motion-impulse-p1",
      subtopic: "impulse-momentum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A ball of mass $0.5\ \text{kg}$ moving at $4\ \text{m/s}$ strikes a wall normally and rebounds straight back with the same speed. What is the magnitude of the impulse on the ball?`,
      options: [
        { id: "A", text: md`$0$` },
        { id: "B", text: md`$2\ \text{N s}$` },
        { id: "C", text: md`$4\ \text{N s}$` },
        { id: "D", text: md`$8\ \text{N s}$` },
      ],
      correct: "C",
      hints: [
        "Impulse equals the change in momentum, and momentum is a vector.",
        md`With the initial direction positive, $u = +4\ \text{m/s}$ and $v = -4\ \text{m/s}$.`,
      ],
      solution: md`$$J = m(v - u) = 0.5\,(-4 - 4) = -4\ \text{N s}.$$

The magnitude is $2mv = 4\ \text{N s}$, directed away from the wall.`,
      commonMistakes: [
        "Choosing A: subtracting the speeds instead of the velocities.",
        md`Choosing B: using $mv$, which is the change only if the ball stops.`,
        md`Choosing D: using $mv^2$, which is not a momentum.`,
      ],
    },
    {
      key: "laws-of-motion-impulse-p2",
      subtopic: "impulsive-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A glass tumbler dropped from a table onto a thick carpet does not break, but the same tumbler dropped from the same height onto a stone floor does. Assume it comes to rest without bouncing in both cases. The best explanation is that, on the carpet,`,
      options: [
        { id: "A", text: "the impulse on the tumbler is smaller" },
        { id: "B", text: "the change in momentum of the tumbler is smaller" },
        { id: "C", text: "the tumbler takes longer to stop, so the average force on it is smaller" },
        { id: "D", text: "the tumbler reaches the floor with a smaller speed" },
      ],
      correct: "C",
      hints: [
        "Compare the momentum just before impact and just after in the two cases.",
        md`If $\Delta p$ is the same, what decides the average force $\Delta p/\Delta t$?`,
      ],
      solution: md`From the same height, the tumbler arrives with the same speed and momentum in both cases, and in both cases it ends at rest. So $\Delta p$, and therefore the impulse, is the **same**. The soft carpet deforms and stops the tumbler over a longer time $\Delta t$, so the average force $F_{\text{avg}} = \Delta p / \Delta t$ is smaller, too small to break the glass.`,
      commonMistakes: [
        "Choosing A or B: the impulse and the momentum change are fixed by the arrival speed, which is the same.",
        "Choosing D: the fall height, and so the arrival speed, is the same.",
      ],
    },
    {
      key: "laws-of-motion-impulse-p3",
      subtopic: "force-time-graphs",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 43.75,
      tolerance: 0.22,
      unit: "m/s",
      stem: md`A body of mass $4\ \text{kg}$ is at rest on a smooth horizontal surface. A horizontal force acts on it whose magnitude rises uniformly from $0$ to $50\ \text{N}$ in the first $2\ \text{s}$, stays at $50\ \text{N}$ for the next $2\ \text{s}$, and then falls uniformly to $0$ in the next $1\ \text{s}$. The direction of the force does not change. Find the speed of the body, in m/s, at the end of the $5\ \text{s}$, correct to two decimal places.`,
      hints: [
        "The impulse is the area under the force–time graph: a triangle, a rectangle and another triangle.",
        md`Area $= \tfrac12(2)(50) + (2)(50) + \tfrac12(1)(50)$. Then $v = J/m$.`,
      ],
      solution: md`The impulse is the area under the $F$–$t$ graph:

$$J = \tfrac{1}{2}(2)(50) + (2)(50) + \tfrac{1}{2}(1)(50) = 50 + 100 + 25 = 175\ \text{N s}.$$

Starting from rest, $mv = J$:

$$v = \frac{175}{4} = 43.75\ \text{m/s}.$$`,
      commonMistakes: [
        md`Treating the sloping parts as rectangles: $250\ \text{N s}$ gives $62.5\ \text{m/s}$.`,
        md`Using the peak force for the whole $5\ \text{s}$.`,
      ],
    },
    {
      key: "laws-of-motion-impulse-p4",
      subtopic: "impulse-momentum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A ball of mass $0.2\ \text{kg}$ moving along the $+x$ direction at $10\ \text{m/s}$ is struck by a bat. Immediately afterwards it moves along the $+y$ direction at $10\ \text{m/s}$. What is the magnitude of the impulse given to the ball by the bat? (Neglect gravity during the brief contact.)`,
      options: [
        { id: "A", text: "Zero" },
        { id: "B", text: md`$2.83\ \text{N s}$` },
        { id: "C", text: md`$4\ \text{N s}$` },
        { id: "D", text: md`$2\ \text{N s}$` },
      ],
      correct: "B",
      hints: [
        md`Write the initial and final momenta as vectors: $\vec p_1 = 2\hat i$, $\vec p_2 = 2\hat j$ (in kg m/s).`,
        md`$\vec J = \vec p_2 - \vec p_1$. Find its magnitude.`,
      ],
      solution: md`$\vec p_1 = 0.2 \times 10\,\hat i = 2\hat i\ \text{kg m/s}$ and $\vec p_2 = 2\hat j\ \text{kg m/s}$.

$$\vec J = \vec p_2 - \vec p_1 = (-2\hat i + 2\hat j)\ \text{N s}, \qquad |\vec J| = \sqrt{2^2 + 2^2} = 2\sqrt2 \approx 2.83\ \text{N s}.$$

The impulse points at $135^\circ$ to the $+x$ axis: it has to cancel the original $x$-momentum and supply new $y$-momentum.`,
      commonMistakes: [
        "Choosing A: the speed is unchanged, but the direction, and so the momentum, has changed.",
        md`Choosing C: $2mv$ applies only to a straight reversal.`,
        md`Choosing D: $mv$ accounts for only one component of the change.`,
      ],
    },
    {
      key: "laws-of-motion-impulse-p5",
      subtopic: "impulse-momentum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "N",
      stem: md`A ball of mass $0.2\ \text{kg}$ is dropped from rest from a height of $5\ \text{m}$ onto a hard floor. It rebounds and rises to a height of $1.25\ \text{m}$. The ball is in contact with the floor for $0.1\ \text{s}$. Find the average force, in newtons, exerted by the floor on the ball during the contact. (Take $g = 10\ \text{m/s}^2$ and neglect air resistance.)`,
      answer: 32,
      hints: [
        md`Speed just before impact: $\sqrt{2gh_1}$. Speed just after: $\sqrt{2gh_2}$, upward.`,
        md`The momentum change equals the impulse of the **net** force $(N - mg)$ over $0.1\ \text{s}$.`,
      ],
      solution: md`Speed on arrival (downward): $v_1 = \sqrt{2 \times 10 \times 5} = 10\ \text{m/s}$.
Speed on leaving (upward): $v_2 = \sqrt{2 \times 10 \times 1.25} = 5\ \text{m/s}$.

Take upward as positive. The change in momentum is

$$\Delta p = m(v_2 - (-v_1)) = 0.2(5 + 10) = 3\ \text{N s}.$$

During contact, the floor's force $N$ acts up and the weight $mg = 2\ \text{N}$ acts down:

$$(N - mg)\,\Delta t = \Delta p \quad\Rightarrow\quad N - 2 = \frac{3}{0.1} = 30 \quad\Rightarrow\quad N = 32\ \text{N}.$$`,
      commonMistakes: [
        md`Answering $30\ \text{N}$: that is the average **net** force; the floor must also support the weight.`,
        md`Subtracting the speeds ($10 - 5$), which gives $\Delta p = 1\ \text{N s}$ and $N = 12\ \text{N}$.`,
      ],
    },
  ],
};
