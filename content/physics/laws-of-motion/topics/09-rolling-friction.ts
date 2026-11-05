import { md, type TopicContent } from "../../../types";

export const rollingFriction: TopicContent = {
  slug: "rolling-friction",
  name: "Rolling friction",
  difficulty: 2,
  estimatedMinutes: 40,
  exams: ["jee_main"],
  officialText: {
    jee_main: "rolling friction",
  },
  prerequisites: ["static-and-kinetic-friction"],
  subtopics: [
    { slug: "origin", name: "Why rolling meets resistance" },
    { slug: "coefficient", name: "Coefficient of rolling friction" },
    { slug: "reducing-friction", name: "Comparing and reducing friction" },
  ],
  objectives: [
    "Explain how deformation at the contact makes the normal force act slightly ahead of the wheel and resist rolling.",
    "Calculate rolling resistance using f = μr N, and relate μr to the offset of the normal force and the wheel radius.",
    "Compare the sizes of rolling, kinetic and limiting static friction for the same surfaces and load.",
    "Describe how wheels, ball bearings and lubricants reduce friction in machines.",
  ],
  misconceptions: [
    "Thinking rolling friction is kinetic friction at the contact point. In rolling without slipping the contact point is momentarily at rest; the resistance comes from deformation.",
    "Expecting rolling friction to be comparable to sliding friction. It is typically tens to hundreds of times smaller.",
    "Assuming a wheel on a perfectly rigid road would still lose energy to rolling friction. With no deformation there is no rolling resistance.",
    "Believing that the wheel size does not matter. For the same deformation, a larger wheel has smaller rolling resistance.",
  ],
  keyFormulas: [
    { latex: String.raw`f_r = \mu_r N`, description: "Rolling friction (resistance) for normal force N" },
    { latex: String.raw`\mu_r = \frac{d}{R}`, description: "Coefficient from the forward offset d of the normal force on a wheel of radius R" },
    { latex: String.raw`f_r < f_k < f_{s,\max}`, description: "Usual order for the same surfaces and normal force" },
  ],
  lesson: {
    title: "Rolling Friction",
    overview: md`The wheel is one of humanity's oldest inventions, and the reason it works so well is that rolling meets far less resistance than sliding. Rolling is not entirely free, though: a bicycle left to coast on a level road eventually stops even with no air resistance. In this lesson you will see where rolling friction comes from, how to calculate it, how it compares with static and kinetic friction, and why railways, ball bearings and well-inflated tyres save so much energy.`,
    sections: [
      {
        kind: "concept",
        id: "origin",
        title: "Where rolling friction comes from",
        markdown: md`When a wheel rolls **without slipping**, the point of the wheel touching the ground is momentarily at rest relative to the ground. There is no sliding at the contact, so there is no kinetic friction. Why, then, does a rolling ball slow down?

The answer is **deformation**. No real wheel or road is perfectly rigid.

- The wheel flattens slightly where it presses on the road, and the road is pressed into a shallow dip, with a small bulge just ahead of the wheel.
- As the wheel rolls on, material at the front is continually being compressed and material at the back is being released. The material does not spring back fully (some energy turns into heat, an effect called **hysteresis**), so the push of the road on the wheel is a little stronger in front of the lowest point than behind it.
- The net effect is that the **normal force acts at a point a small distance $d$ ahead of the point directly below the axle**.

A normal force shifted ahead of the centre produces a torque that opposes the rolling. To keep the wheel rolling at constant speed, a forward force must act on it, for example a pull on the axle. This required force is the **rolling friction** (or rolling resistance).

If the wheel and road were perfectly rigid, $d$ would be zero and there would be no rolling friction at all. Soft tyres, under-inflated tyres and sandy or muddy ground all increase the deformation, and so increase rolling resistance.`,
      },
      {
        kind: "concept",
        id: "coefficient",
        title: "The coefficient of rolling friction",
        markdown: md`Like sliding friction, rolling friction is found to be roughly proportional to the normal force:

$$f_r = \mu_r N,$$

where $\mu_r$ is the **coefficient of rolling friction**, a pure number for given surfaces.

**Connecting $\mu_r$ to the deformation.** Take a wheel of radius $R$ carrying a load $N$, pulled at its axle by a horizontal force $F$ so that it rolls at constant speed. The road's force on the wheel acts at a point a distance $d$ ahead of the lowest point, and this force has a vertical part $N$ and a horizontal part $f_r$ pointing backward. For constant velocity:

- horizontally, $F = f_r$;
- for no change in the rate of rotation, the torques about the axle balance: the normal force, acting at distance $d$ ahead of the axle line, gives torque $Nd$, which must be balanced by the torque of the backward force at the ground, $f_rR$ (taking the contact point to be about $R$ below the axle).

So $f_rR = Nd$, giving

$$f_r = \frac{d}{R}\,N, \qquad \mu_r = \frac{d}{R}.$$

Two consequences:

1. **Bigger wheels roll more easily.** For the same deformation $d$, doubling $R$ halves the rolling resistance. This is why bullock carts on rough village roads have large wheels, and why tiny trolley castors get stuck on uneven floors.
2. **Harder surfaces roll more easily.** Steel wheels on steel rails deform very little, so $d$ is tiny.

**Typical values of $\mu_r$.**

| Surfaces | $\mu_r$ (approx.) |
|---|---|
| Steel wheel on steel rail | $0.001$ |
| Bicycle tyre on smooth road | $0.002$–$0.01$ |
| Car tyre on concrete | $0.01$–$0.02$ |
| Car tyre on sand | $0.2$–$0.3$ |

Compare these with kinetic friction coefficients of $0.3$–$0.8$ for rubber or wood sliding on concrete.`,
      },
      {
        kind: "concept",
        id: "comparison",
        title: "Comparing rolling, kinetic and static friction",
        markdown: md`For the **same pair of surfaces and the same normal force**, the usual order is

$$f_r \ll f_k < f_{s,\max}.$$

- Starting a box sliding needs the most force (limiting static friction).
- Keeping it sliding needs a little less (kinetic friction).
- Rolling it on wheels needs far less (rolling friction).

**Do not confuse rolling friction with the static friction that acts on a rolling wheel.** When a car accelerates, brakes or turns, the road exerts **static friction** on the tyres at the contact patch, because the tyre does not slip relative to the road. That static friction can be large (it is what accelerates the car) and obeys $f_s \le \mu_s N$. Rolling friction is the separate, small resistance from deformation, present even when a wheel rolls steadily on a level road.

**Reducing friction in machines.**

- **Wheels** replace sliding by rolling.
- **Ball and roller bearings** put hard steel balls between a rotating axle and its housing, so that sliding at the axle is replaced by rolling of the balls. Bicycles, ceiling fans and motors all use them.
- **Lubricants** (oil, grease) form a thin layer that separates sliding surfaces, replacing dry friction with the much smaller internal friction of a fluid.
- **Polishing** reduces surface roughness, but over-polished surfaces can stick more strongly because the true contact area increases.
- **Correct tyre pressure** limits tyre deformation and cuts rolling resistance, saving fuel.`,
      },
      {
        kind: "example",
        id: "example-trolley",
        title: "Worked example: wheels versus sliding",
        problem: md`A loaded trolley of total mass $200\ \text{kg}$ is pushed along a level warehouse floor at constant speed. (a) Find the horizontal force needed if it rolls on its wheels with $\mu_r = 0.02$. (b) Find the force needed to drag the same load at constant speed on its base, with $\mu_k = 0.4$. Neglect air resistance and take $g = 10\ \text{m/s}^2$.`,
        solution: md`The normal force from the floor equals the weight: $N = mg = 2000\ \text{N}$.

**(a) Rolling.** At constant speed the push balances rolling friction:

$$F = \mu_r N = 0.02 \times 2000 = 40\ \text{N}.$$

**(b) Sliding.** At constant speed the pull balances kinetic friction:

$$F = \mu_k N = 0.4 \times 2000 = 800\ \text{N}.$$

The wheels reduce the required force by a factor of $800/40 = 20$: one person can push the trolley easily, but dragging the load would need several.`,
      },
      {
        kind: "example",
        id: "example-railway",
        title: "Worked example: why railways are efficient",
        problem: md`A loaded goods wagon of mass $20$ tonnes runs on steel rails. Each steel wheel has radius $0.5\ \text{m}$, and the normal force from the rail acts $0.5\ \text{mm}$ ahead of the point directly below the axle. (a) Find the coefficient of rolling friction. (b) Find the force needed to keep the wagon rolling at constant speed on a level track (neglect air resistance and bearing friction). (c) Compare with a road vehicle of the same mass on tyres with $\mu_r = 0.015$. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** With $d = 0.5\ \text{mm} = 5 \times 10^{-4}\ \text{m}$ and $R = 0.5\ \text{m}$:

$$\mu_r = \frac{d}{R} = \frac{5 \times 10^{-4}}{0.5} = 0.001.$$

**(b)** The total normal force on all wheels is the weight: $N = 20\,000 \times 10 = 2 \times 10^5\ \text{N}$. So

$$f_r = \mu_r N = 0.001 \times 2 \times 10^5 = 200\ \text{N}.$$

**(c)** On tyres: $f_r = 0.015 \times 2 \times 10^5 = 3000\ \text{N}$, fifteen times more. Hard steel wheels on hard steel rails deform very little, which is a big part of why a railway can haul heavy freight with far less energy per tonne than road transport.`,
      },
      {
        kind: "check",
        id: "check-origin",
        title: "Quick check",
        prompt: md`A ball rolls without slipping on a level carpet and gradually slows down, even though air resistance is negligible. The main cause is that`,
        options: [
          { id: "A", text: "the contact point slides on the carpet, producing kinetic friction" },
          { id: "B", text: "the ball and carpet deform at the contact, so the carpet's push on the ball acts slightly ahead of the lowest point and opposes the rolling" },
          { id: "C", text: "static friction at the contact always acts backward on a rolling ball" },
          { id: "D", text: "the weight of the ball acts slightly behind the point of contact" },
        ],
        correctOptionId: "B",
        explanation: md`In rolling without slipping the contact point is momentarily at rest, so there is no kinetic friction (A is wrong). The weight acts at the centre, directly above the lowest point (D is wrong). The resistance comes from deformation: the soft carpet is compressed ahead of the ball and does not push back fully behind it, so the normal force shifts forward and produces a torque against the rolling. A soft carpet deforms more than a hard floor, which is why the ball stops sooner on it.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Rolling friction comes from **deformation** of the wheel and the surface, not from sliding at the contact.
- The normal force acts a distance $d$ ahead of the point below the axle, opposing the rolling.
- $f_r = \mu_r N$ with $\mu_r = d/R$: larger wheels and harder surfaces roll more easily.
- Usual order for the same surfaces and load: $f_r \ll f_k < f_{s,\max}$; $\mu_r$ is typically $0.001$–$0.02$ on hard surfaces.
- Static friction on a tyre (for accelerating, braking, turning) is a different force from rolling resistance.
- Wheels, ball bearings, lubricants and correct tyre pressure reduce friction.`,
      },
    ],
  },
  notes: md`## Rolling friction

### Origin
- In rolling without slipping, the contact point is momentarily at rest: no sliding, so no kinetic friction.
- Real wheels and surfaces **deform**. Material compressed in front does not fully spring back behind (energy lost as heat: hysteresis).
- Result: the normal force acts a small distance $d$ **ahead** of the point directly below the axle, producing a torque that opposes rolling.
- A perfectly rigid wheel on a perfectly rigid surface would have no rolling friction.

### Formula
$$f_r = \mu_r N$$

For a wheel of radius $R$ pulled at its axle at constant speed, balancing torques about the axle gives $f_r R = N d$, so
$$\mu_r = \frac{d}{R}.$$
Here $d$ has the dimension of length, and $\mu_r$ is dimensionless.

### Consequences
- Larger wheels roll more easily (same $d$, larger $R$).
- Harder surfaces (steel on steel) give tiny $d$, so tiny $\mu_r \approx 0.001$.
- Soft or under-inflated tyres and sandy ground give large rolling resistance.

### Comparison
For the same surfaces and the same normal force:
$$f_r \ll f_k < f_{s,\max}.$$
Typical values: $\mu_r \approx 0.001$ (rail), $0.01$–$0.02$ (car tyre on road); $\mu_k \approx 0.3$–$0.8$ for many sliding pairs.

### Motion with rolling friction (light wheels, level road, no drag)
- Force to keep rolling at constant speed: $F = \mu_r mg$.
- Coasting deceleration: $a = \mu_r g$; stopping distance $\dfrac{u^2}{2\mu_r g}$.
- Pushed with force $F$: $a = \dfrac{F - \mu_r mg}{m}$.

### Static friction is different
When a car accelerates, brakes or turns, the road's **static** friction on the tyres provides the force ($f_s \le \mu_s N$). Rolling resistance is the separate, small loss from deformation.

### Reducing friction
Wheels, ball and roller bearings (sliding replaced by rolling), lubricants, correct tyre pressure.

### Common mistakes
- Treating rolling friction as kinetic friction at the contact point.
- Using $\mu_k$ in place of $\mu_r$ for a rolling vehicle.
- Forgetting that a bigger radius reduces $\mu_r$ for the same deformation.`,
  practice: [
    {
      key: "laws-of-motion-rolling-p1",
      subtopic: "origin",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following is the main cause of rolling friction for a wheel rolling without slipping on a road?`,
      options: [
        { id: "A", text: "Sliding of the wheel's lowest point over the road" },
        { id: "B", text: "Deformation of the wheel and the road at the contact, which shifts the normal force slightly ahead of the point below the axle" },
        { id: "C", text: "Air resistance acting on the front of the wheel" },
        { id: "D", text: "The weight of the wheel acting behind the point of contact" },
      ],
      correct: "B",
      hints: [
        "In rolling without slipping, what is the velocity of the contact point relative to the road?",
        "If nothing slides, the resistance must come from the surfaces changing shape.",
      ],
      solution: md`In rolling without slipping the contact point is momentarily at rest relative to the road, so there is no sliding (A is wrong). Air resistance is a separate effect (C), and the weight acts at the centre, directly above the contact point (D). Rolling friction arises because the wheel and road **deform**: material ahead of the contact is compressed and does not fully recover behind it, so the road's normal force acts slightly ahead of the point below the axle and opposes the rolling.`,
      commonMistakes: ["Choosing A: confusing rolling friction with kinetic (sliding) friction."],
    },
    {
      key: "laws-of-motion-rolling-p2",
      subtopic: "reducing-friction",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For the same pair of surfaces and the same normal force, which ordering of rolling friction $f_r$, kinetic friction $f_k$ and limiting static friction $f_{s,\max}$ is usually correct?`,
      options: [
        { id: "A", text: md`$f_{s,\max} < f_k < f_r$` },
        { id: "B", text: md`$f_k < f_r < f_{s,\max}$` },
        { id: "C", text: md`$f_r < f_k < f_{s,\max}$` },
        { id: "D", text: md`$f_r = f_k < f_{s,\max}$` },
      ],
      correct: "C",
      hints: [
        "Starting a body sliding needs more force than keeping it sliding.",
        "Why are wheels used for heavy loads?",
      ],
      solution: md`Limiting static friction is larger than kinetic friction (it is harder to start sliding than to keep sliding), and rolling friction is much smaller than either (which is why wheels make heavy loads easy to move). So

$$f_r < f_k < f_{s,\max}.$$`,
      commonMistakes: ["Choosing D: rolling is not sliding, so rolling friction is not the kinetic friction of the surfaces."],
    },
    {
      key: "laws-of-motion-rolling-p3",
      subtopic: "coefficient",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m",
      stem: md`A cart of total mass $120\ \text{kg}$, on light wheels, stands at rest on a level road. It is pushed with a constant horizontal force of $60\ \text{N}$. The coefficient of rolling friction is $0.025$; neglect air resistance and the rotational inertia of the wheels. How far, in metres, does the cart travel in the first $20\ \text{s}$? (Take $g = 10\ \text{m/s}^2$.)`,
      answer: 50,
      hints: [
        md`Rolling friction $= \mu_r mg$. Net force $= 60\ \text{N} - $ rolling friction.`,
        md`Find $a$ from the net force, then use $s = \tfrac12 at^2$.`,
      ],
      solution: md`Rolling friction:

$$f_r = \mu_r mg = 0.025 \times 120 \times 10 = 30\ \text{N}.$$

Net force $= 60 - 30 = 30\ \text{N}$, so

$$a = \frac{30}{120} = 0.25\ \text{m/s}^2, \qquad s = \tfrac12 at^2 = \tfrac12(0.25)(20)^2 = 50\ \text{m}.$$`,
      commonMistakes: [
        md`Ignoring rolling friction: $a = 0.5\ \text{m/s}^2$ and $s = 100\ \text{m}$.`,
        md`Forgetting the $\tfrac12$ in $s = \tfrac12 at^2$: $100\ \text{m}$.`,
      ],
    },
    {
      key: "laws-of-motion-rolling-p4",
      subtopic: "coefficient",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A cyclist stops pedalling while moving at $5\ \text{m/s}$ on a level road and coasts to rest. The coefficient of rolling friction is $0.01$. Neglecting air resistance and the rotational inertia of the wheels, how far does the bicycle coast? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$125\ \text{m}$` },
        { id: "B", text: md`$250\ \text{m}$` },
        { id: "C", text: md`$12.5\ \text{m}$` },
        { id: "D", text: md`$25\ \text{m}$` },
      ],
      correct: "A",
      hints: [
        md`The only horizontal force is rolling friction $\mu_r mg$, so the deceleration is $\mu_r g$.`,
        md`Use $0 = u^2 - 2as$.`,
      ],
      solution: md`The deceleration is

$$a = \frac{\mu_r mg}{m} = \mu_r g = 0.01 \times 10 = 0.1\ \text{m/s}^2.$$

From $0 = u^2 - 2as$:

$$s = \frac{u^2}{2a} = \frac{25}{0.2} = 125\ \text{m}.$$

With a sliding coefficient of $0.4$ instead, the distance would be only about $3\ \text{m}$.`,
      commonMistakes: [
        md`Choosing B: dropping the factor 2 in $v^2 = u^2 - 2as$.`,
        md`Choosing C: slipping a decimal place and using $\mu_r = 0.1$.`,
        md`Choosing D: using $u$ instead of $u^2$.`,
      ],
    },
    {
      key: "laws-of-motion-rolling-p5",
      subtopic: "coefficient",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1.25,
      tolerance: 0.01,
      unit: "m",
      stem: md`A trolley of total mass $80\ \text{kg}$ runs on four light wheels, each of radius $0.1\ \text{m}$. At each wheel, deformation makes the floor's normal force act $0.5\ \text{mm}$ ahead of the point directly below the axle. Starting from rest, the trolley is pushed with a constant horizontal force of $12\ \text{N}$ along a level floor. Neglecting air resistance and the rotational inertia of the wheels, find the distance it moves in the first $5\ \text{s}$, in metres, correct to two decimal places. (Take $g = 10\ \text{m/s}^2$.)`,
      hints: [
        md`The coefficient of rolling friction is $\mu_r = d/R$. It is the same for every wheel.`,
        md`Total rolling friction $= \mu_r \times$ (total normal force) $= \mu_r mg$. Then $a = (F - f_r)/m$.`,
      ],
      solution: md`**Coefficient of rolling friction:**

$$\mu_r = \frac{d}{R} = \frac{0.5 \times 10^{-3}}{0.1} = 0.005.$$

**Total rolling friction.** The four normal forces add up to the weight $mg = 800\ \text{N}$, so

$$f_r = \mu_r mg = 0.005 \times 800 = 4\ \text{N}.$$

**Motion:**

$$a = \frac{12 - 4}{80} = 0.1\ \text{m/s}^2, \qquad s = \tfrac12 at^2 = \tfrac12(0.1)(5)^2 = 1.25\ \text{m}.$$`,
      commonMistakes: [
        md`Using the load on one wheel only ($200\ \text{N}$), which gives $f_r = 1\ \text{N}$ and $s \approx 1.72\ \text{m}$.`,
        md`Using $d$ in millimetres without converting, which makes $\mu_r$ a thousand times too large.`,
        md`Ignoring rolling friction: $s = 1.875\ \text{m}$.`,
      ],
    },
  ],
};
