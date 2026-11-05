import { md, type TopicContent } from "../../../types";

export const forceInertiaFirstLaw: TopicContent = {
  slug: "force-inertia-first-law",
  name: "Force, inertia and Newton's first law",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Force and inertia, Newton's first law of motion",
    jee_advanced: "Newton's laws of motion",
  },
  prerequisites: [],
  subtopics: [
    { slug: "kinds-of-force", name: "Contact and field forces" },
    { slug: "inertia", name: "Inertia and mass" },
    { slug: "first-law", name: "Newton's first law" },
  ],
  objectives: [
    "Distinguish contact forces from field forces and list every force acting on a given body.",
    "Explain inertia and identify mass as its quantitative measure.",
    "State Newton's first law and use it to conclude that a body moving with constant velocity has zero net force on it.",
    "Calculate an unknown force from the condition that the vector sum of all forces is zero.",
  ],
  misconceptions: [
    "Believing that a moving body needs a net force to keep it moving. A net force is needed only to change the velocity.",
    "Thinking that a faster body has more inertia. Inertia depends on mass alone, not on speed.",
    "Saying that passengers are thrown forward by a force when a bus brakes. In the ground frame no forward force acts; their bodies simply keep moving while the bus slows.",
    "Concluding that zero net force means the body is at rest. It means the velocity is constant, and that includes uniform motion in a straight line.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec F_{\text{net}} = \sum_i \vec F_i`, description: "Net force is the vector sum of all forces on the body" },
    { latex: String.raw`\vec F_{\text{net}} = 0 \iff \vec v = \text{constant}`, description: "Newton's first law (in an inertial frame)" },
    { latex: String.raw`\sum F_x = 0,\ \sum F_y = 0`, description: "First law in component form" },
    { latex: String.raw`W = mg`, description: "Weight: the gravitational force on a body of mass m near the Earth" },
  ],
  lesson: {
    title: "Force, Inertia and Newton's First Law",
    overview: md`Why does a hockey puck glide so far on ice, and why do you lurch forward when a bus brakes? For two thousand years people believed that motion needs a push to keep it going. Galileo and Newton showed the opposite: a body keeps moving at constant velocity unless a force changes that. In this lesson you will learn what a force is, what inertia means and why mass measures it, and how Newton's first law lets you find an unknown force from the simple fact that a body is moving steadily.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-a-force",
        title: "What is a force?",
        markdown: md`A **force** is a push or a pull that one body exerts on another. Every force is an **interaction**: there is always a body that exerts it and a body that feels it. If you cannot name the body exerting a force, the force is not real (we will meet the one exception, pseudo forces, later in the chapter).

Forces come in two broad kinds.

| Kind | Needs contact? | Everyday examples |
|---|---|---|
| **Contact forces** | Yes | normal force from a floor, friction, tension in a string, the push of a spring, air or water drag, buoyancy |
| **Field (non-contact) forces** | No | gravity (weight), electric and magnetic forces |

At the deepest level, all contact forces are electromagnetic: the atoms of two surfaces repel when pushed close together. For mechanics, though, the table above is the working list.

A force has a magnitude and a direction, so it is a **vector**. Its SI unit is the **newton** ($\text{N}$); $1\ \text{N}$ is roughly the weight of a small apple. When several forces act on one body, what matters is their vector sum, the **net force**:

$$\vec F_{\text{net}} = \vec F_1 + \vec F_2 + \vec F_3 + \dots$$

Two forces of $5\ \text{N}$ acting on a box in opposite directions give a net force of zero, while the same two forces at right angles give a net force of $5\sqrt2 \approx 7.1\ \text{N}$. Always add forces as vectors, usually by components.

**Weight.** Near the Earth's surface every body of mass $m$ is pulled down by a force $W = mg$, where $g \approx 9.8\ \text{m/s}^2$ (often rounded to $10\ \text{m/s}^2$ in problems). Weight is a force, measured in newtons; mass is measured in kilograms. They are different quantities.`,
      },
      {
        kind: "concept",
        id: "inertia",
        title: "Inertia: Galileo's insight",
        markdown: md`Aristotle taught that the natural state of a body is rest, and that a force is needed to keep it moving. Everyday experience seems to agree: a cricket ball rolled along the outfield slows and stops.

Galileo saw the hidden force. He rolled balls down one smooth incline and up another. The ball always climbed back to nearly its starting height. As he made the second incline less steep, the ball travelled farther to reach that height. With the second incline flat, he argued, the ball would never reach its starting height, so it would roll on forever. The ball in the outfield stops because **friction and air resistance** act on it, not because motion naturally dies away.

This tendency of a body to keep its state of rest or of uniform motion in a straight line is called **inertia**. It shows up in three familiar ways:

- **Inertia of rest.** Flick a card from under a coin placed on a glass; the coin drops straight into the glass instead of moving with the card.
- **Inertia of motion.** When a moving bus brakes suddenly, a standing passenger's upper body continues forward while the feet are slowed by friction with the floor.
- **Inertia of direction.** Mud flies off a spinning bicycle wheel along the tangent, the direction it was already moving in.

**Mass measures inertia.** It is far harder to start, stop or turn a loaded truck than a bicycle. The quantity that measures how strongly a body resists a change in its velocity is its **mass** (more precisely, its inertial mass). Inertia does not depend on speed: a $2\ \text{kg}$ ball has the same inertia whether it is at rest or moving at $30\ \text{m/s}$.`,
      },
      {
        kind: "concept",
        id: "first-law",
        title: "Newton's first law",
        markdown: md`Newton put Galileo's idea into a law.

> **Newton's first law.** Every body continues in its state of rest, or of uniform motion in a straight line, unless it is compelled by an external net force to change that state.

In symbols, for a body in an inertial frame of reference:

$$\vec F_{\text{net}} = 0 \quad\iff\quad \vec v = \text{constant} \quad\iff\quad \vec a = 0.$$

Three points are worth making carefully.

1. **Rest is a special case of uniform motion** ($\vec v = 0$). Both mean zero acceleration, and both mean zero net force. A book lying on a table and a car cruising at a steady $72\ \text{km/h}$ on a straight road are in the same mechanical condition: the forces on each add up to zero.
2. **Constant velocity means constant speed *and* constant direction.** A car going round a bend at a steady $40\ \text{km/h}$ is accelerating (its direction changes), so the net force on it is **not** zero.
3. **The law tells us what force does.** Force is not what keeps a body moving; force is what *changes* the velocity. The first law defines force qualitatively; the second law (next topic) makes it quantitative.

**Frames of reference.** The first law holds only in **inertial frames**: frames that are not themselves accelerating. The ground is a good inertial frame for almost every JEE problem. Inside a bus that is braking, a ball on the floor starts rolling forward with no horizontal force on it, so the braking bus is not an inertial frame. Accelerated frames are treated in a later topic of this chapter.`,
      },
      {
        kind: "concept",
        id: "using-the-first-law",
        title: "Using the first law: balanced forces",
        markdown: md`The first law gives you a powerful tool. Whenever a problem says a body is **at rest** or **moving with constant velocity**, you may write

$$\sum F_x = 0, \qquad \sum F_y = 0$$

and solve for any unknown force. The procedure:

1. **Isolate the body** and list every force on it: its weight, then one force for each thing touching it (floor, string, air, your hand).
2. **Choose axes**, usually along and perpendicular to the motion.
3. **Set the sum of components to zero** along each axis.

Some standard results that follow:

- A car moving at constant velocity on a level road: the forward driving force from the road equals the total resistance (rolling friction plus air drag). The engine is not "winning"; the forces are balanced.
- A raindrop or a parachutist falling at a steady (terminal) speed: air drag upward equals weight downward.
- A lift moving up or down at constant speed: the cable tension equals the total weight, whatever the direction of motion.

Notice what is *not* needed: the speed itself. A truck at $10\ \text{m/s}$ and the same truck at $25\ \text{m/s}$ both need zero net force, as long as each speed is steady (the resistances, and so the driving force, may differ, but in each case they balance).`,
      },
      {
        kind: "example",
        id: "example-steady-motion",
        title: "Worked example: steady motion means balanced forces",
        problem: md`Take $g = 9.8\ \text{m/s}^2$.

(a) A lift cage and its passengers have a total mass of $1200\ \text{kg}$. Find the tension in the supporting cable when the lift moves (i) upward at a constant $3\ \text{m/s}$ and (ii) downward at a constant $3\ \text{m/s}$.

(b) A parachutist of total mass $90\ \text{kg}$ (including the parachute) descends at a steady $5\ \text{m/s}$. Find the force of air resistance on the parachutist.`,
        solution: md`**(a)** Two forces act on the cage: the tension $T$ upward and the weight $mg$ downward. In both cases the velocity is constant, so the acceleration is zero and, by the first law, the net force is zero:

$$T - mg = 0 \quad\Rightarrow\quad T = mg = 1200 \times 9.8 = 11\,760\ \text{N}.$$

The answer is the **same** for (i) and (ii): $T = 11\,760\ \text{N} \approx 1.18 \times 10^4\ \text{N}$. The direction of a constant velocity does not matter; only a change in velocity would need an unbalanced force.

**(b)** The forces are the weight $mg$ downward and air resistance $R$ upward. The velocity is constant, so

$$R = mg = 90 \times 9.8 = 882\ \text{N}.$$

The parachutist is not "slowly losing" to gravity; the two forces are exactly balanced, which is why the speed stays at $5\ \text{m/s}$.`,
      },
      {
        kind: "example",
        id: "example-three-forces",
        title: "Worked example: finding a missing force",
        problem: md`A puck slides across a horizontal sheet of ice at constant velocity while three horizontal forces act on it. Two of them are $\vec F_1 = (4\hat i - 2\hat j)\ \text{N}$ and $\vec F_2 = (-\hat i + 6\hat j)\ \text{N}$. Find the third force $\vec F_3$ and its magnitude. (The vertical forces, weight and the normal force from the ice, balance separately.)`,
        solution: md`Constant velocity means zero net force, so

$$\vec F_1 + \vec F_2 + \vec F_3 = 0 \quad\Rightarrow\quad \vec F_3 = -(\vec F_1 + \vec F_2).$$

Add the known forces component by component:

$$\vec F_1 + \vec F_2 = (4 - 1)\hat i + (-2 + 6)\hat j = (3\hat i + 4\hat j)\ \text{N}.$$

Therefore

$$\vec F_3 = (-3\hat i - 4\hat j)\ \text{N}, \qquad |\vec F_3| = \sqrt{3^2 + 4^2} = 5\ \text{N}.$$

$\vec F_3$ points exactly opposite to the resultant of the other two. If $\vec F_3$ were suddenly removed, the net force would become $(3\hat i + 4\hat j)\ \text{N}$ and the puck would start to accelerate in that direction.`,
      },
      {
        kind: "check",
        id: "check-bus-braking",
        title: "Quick check",
        prompt: md`A passenger is standing in a bus moving along a straight road. The driver brakes suddenly and the passenger falls forward. Viewed from the road, which statement best explains this?`,
        options: [
          { id: "A", text: "Braking produces a forward force on the passenger." },
          { id: "B", text: "The passenger's body tends to keep moving forward at its original velocity, while friction from the floor slows the feet along with the bus." },
          { id: "C", text: "The floor of the bus pushes the passenger forward." },
          { id: "D", text: "The passenger's inertia increases when the bus slows down." },
        ],
        correctOptionId: "B",
        explanation: md`From the road, no forward force acts on the passenger. The bus and the passenger's feet (gripped by friction) slow down, but the upper body, which has no such force on it, continues at its original velocity because of inertia. So the body tips forward relative to the feet. Inertia depends only on mass, so it does not change during braking.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A force is an interaction between two bodies: contact forces (normal, friction, tension, spring, drag) or field forces (gravity, electric, magnetic). Unit: newton.
- Forces are vectors; only the **net force** $\vec F_{\text{net}} = \sum \vec F_i$ decides the motion.
- **Inertia** is the tendency to keep the present velocity; **mass** measures it and does not depend on speed.
- **First law:** $\vec F_{\text{net}} = 0 \iff \vec v$ constant (in an inertial frame). Rest is the special case $\vec v = 0$.
- Constant velocity requires constant direction too; motion on a curve always needs a net force.
- Whenever a body is at rest or moves steadily in a straight line, set $\sum F_x = 0$ and $\sum F_y = 0$ to find unknown forces.`,
      },
    ],
  },
  notes: md`## Force, inertia and Newton's first law

### Force
A force is a push or pull exerted by one body on another; it is always an interaction between two named bodies. It is a vector, measured in newtons ($1\ \text{N} = 1\ \text{kg m/s}^2$).

- **Contact forces:** normal reaction, friction, tension, spring force, drag, buoyancy.
- **Field forces:** gravity, electric and magnetic forces.
- **Net force:** $\vec F_{\text{net}} = \sum_i \vec F_i$, added as vectors (by components).
- **Weight:** $W = mg$, directed vertically down; mass (kg) and weight (N) are different quantities.

### Inertia
Inertia is the tendency of a body to stay at rest or keep moving uniformly in a straight line. Its measure is the **mass** of the body. It does not depend on speed.

- Inertia of rest: a coin drops into the glass when the card under it is flicked away.
- Inertia of motion: passengers lurch forward when a bus brakes.
- Inertia of direction: mud leaves a spinning wheel along the tangent.

### Newton's first law
A body remains at rest or in uniform motion in a straight line unless an external net force acts on it:

$$\vec F_{\text{net}} = 0 \iff \vec v = \text{constant} \iff \vec a = 0.$$

- It holds in **inertial frames** (non-accelerating frames; the ground is one, to a good approximation).
- It tells us force changes motion; it does not maintain it.
- Component form: $\sum F_x = 0$, $\sum F_y = 0$, $\sum F_z = 0$.

### Standard balanced-force situations
| Situation | Balance |
|---|---|
| Lift at constant velocity (up or down) | $T = mg$ |
| Terminal velocity (raindrop, parachutist) | drag $= mg$ |
| Car at constant velocity, level road | driving force $=$ total resistance |
| Body at rest on a level floor | $N = mg$ |

### Common mistakes
- Saying a body moving at constant velocity has a net forward force on it.
- Treating uniform circular motion as "constant velocity": the direction changes, so a net force acts.
- Thinking a faster body has more inertia.
- Inventing a forward force on passengers in a braking bus (no such force exists in the ground frame).
- Adding forces as plain numbers instead of as vectors.`,
  practice: [
    {
      key: "laws-of-motion-first-law-p1",
      subtopic: "first-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A book is given a push across a horizontal table. After the push stops, the book slides a short distance and comes to rest. Which statement correctly explains why it stops?`,
      options: [
        { id: "A", text: "The force of the push gradually runs out after the hand leaves the book." },
        { id: "B", text: "A moving body naturally comes to rest when no force acts on it." },
        { id: "C", text: "Friction from the table acts opposite to the motion and changes the book's velocity to zero." },
        { id: "D", text: "The book's inertia is used up as it moves." },
      ],
      correct: "C",
      hints: [
        "After the hand leaves the book, list the forces that still act on it.",
        "By the first law, a change in velocity needs a net force. Which force acts along the table?",
      ],
      solution: md`Once the hand leaves, the push no longer acts at all: a force exists only while the interaction lasts. The forces on the sliding book are its weight, the normal force from the table (these two balance) and **kinetic friction**, which acts opposite to the motion. Friction is the unbalanced force that reduces the velocity to zero. On a frictionless table the book would keep sliding at constant velocity, as the first law says.`,
      commonMistakes: [
        "Choosing A: a force is not stored in a body; the push stops acting the moment contact ends.",
        "Choosing B: this is Aristotle's idea, which the first law contradicts.",
      ],
    },
    {
      key: "laws-of-motion-first-law-p2",
      subtopic: "inertia",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following bodies has the greatest inertia?`,
      options: [
        { id: "A", text: md`A $2\ \text{kg}$ ball moving at $10\ \text{m/s}$` },
        { id: "B", text: md`A $5\ \text{kg}$ stone at rest` },
        { id: "C", text: md`A $1\ \text{kg}$ ball moving at $30\ \text{m/s}$` },
        { id: "D", text: md`A $4\ \text{kg}$ ball moving at $5\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "What quantity measures inertia?",
        "Inertia does not depend on speed. Compare the masses only.",
      ],
      solution: md`Inertia is measured by **mass** alone. The masses are $2$, $5$, $1$ and $4\ \text{kg}$, so the $5\ \text{kg}$ stone has the greatest inertia, even though it is at rest.

(The $1\ \text{kg}$ ball has the largest momentum, $30\ \text{kg m/s}$, but momentum is not inertia.)`,
      commonMistakes: [
        "Choosing C by confusing inertia with momentum or with speed.",
        "Thinking a body at rest has no inertia.",
      ],
    },
    {
      key: "laws-of-motion-first-law-p3",
      subtopic: "first-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "integer",
      unit: "N",
      stem: md`A truck of mass $4000\ \text{kg}$ moves along a straight, level road at a constant $54\ \text{km/h}$. The total resistive force on it (rolling friction plus air drag) is $0.05$ times its weight. Find the driving force on the truck from the road, in newtons. (Take $g = 10\ \text{m/s}^2$.)`,
      answer: 2000,
      hints: [
        "The velocity is constant. What does the first law say about the net force?",
        md`The driving force must balance the resistance $0.05\,mg$. The speed is not needed.`,
      ],
      solution: md`The truck moves with constant velocity, so the net force on it is zero. Horizontally, the forward driving force $F$ balances the total resistance:

$$F = 0.05\,mg = 0.05 \times 4000 \times 10 = 2000\ \text{N}.$$

Vertically, the normal forces from the road balance the weight. The speed of $54\ \text{km/h}$ is not needed, because any constant velocity requires zero net force.`,
      commonMistakes: [
        "Trying to use the speed (for example via F = mv): a constant velocity needs no net force.",
        md`Using the mass instead of the weight: $0.05 \times 4000 = 200$ is not a force in newtons.`,
      ],
    },
    {
      key: "laws-of-motion-first-law-p4",
      subtopic: "first-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A lamp of mass $2\ \text{kg}$ hangs from the ceiling of a train compartment by a light string. The train moves along a straight, level track at a constant $20\ \text{m/s}$. Which statement about the string is correct? (Take $g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`The string hangs vertically and its tension is $20\ \text{N}$.` },
        { id: "B", text: md`The string tilts towards the rear of the train and its tension is more than $20\ \text{N}$.` },
        { id: "C", text: md`The string tilts towards the front of the train and its tension is $20\ \text{N}$.` },
        { id: "D", text: md`The string hangs vertically and its tension is $40\ \text{N}$.` },
      ],
      correct: "A",
      hints: [
        "Is the lamp accelerating? It moves with the train.",
        "With zero acceleration, the tension must balance the weight on its own. What direction must it have?",
      ],
      solution: md`The train, and the lamp with it, moves with **constant velocity**, so the lamp's acceleration is zero and the net force on it is zero. Only two forces act: the weight $mg = 20\ \text{N}$ downward and the tension $T$ along the string. For them to cancel, the tension must be vertical and equal to the weight:

$$T = mg = 2 \times 10 = 20\ \text{N}, \text{ with the string vertical.}$$

A uniformly moving train is an inertial frame, so everything inside behaves exactly as it would in a stationary room. The string would tilt only if the train were accelerating or braking.`,
      commonMistakes: [
        "Choosing B: a backward tilt happens only while the train accelerates forward, not while it moves steadily.",
        md`Choosing D: doubling the weight has no basis; the tension equals $mg$ at zero acceleration.`,
      ],
    },
    {
      key: "laws-of-motion-first-law-p5",
      subtopic: "kinds-of-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A body of mass $2\ \text{kg}$ moves with constant velocity on a smooth horizontal surface under three horizontal forces. Two of them are $\vec F_1 = (3\hat i + 4\hat j)\ \text{N}$ and $\vec F_2 = (-5\hat i + 2\hat j)\ \text{N}$. If the third force is suddenly removed, what is the acceleration of the body just afterwards?`,
      options: [
        { id: "A", text: md`$(-\hat i + 3\hat j)\ \text{m/s}^2$` },
        { id: "B", text: md`$(\hat i - 3\hat j)\ \text{m/s}^2$` },
        { id: "C", text: md`$(-2\hat i + 6\hat j)\ \text{m/s}^2$` },
        { id: "D", text: "Zero, because the body continues with its constant velocity" },
      ],
      correct: "A",
      hints: [
        md`Constant velocity means $\vec F_1 + \vec F_2 + \vec F_3 = 0$. After $\vec F_3$ is removed, what is the net force?`,
        md`The net force after removal is $\vec F_1 + \vec F_2$. Divide by the mass to get the acceleration.`,
      ],
      solution: md`Before removal the net force is zero, so $\vec F_3 = -(\vec F_1 + \vec F_2)$.

After $\vec F_3$ is removed, the net force is simply

$$\vec F_1 + \vec F_2 = (3 - 5)\hat i + (4 + 2)\hat j = (-2\hat i + 6\hat j)\ \text{N}.$$

The acceleration is

$$\vec a = \frac{\vec F_{\text{net}}}{m} = \frac{-2\hat i + 6\hat j}{2} = (-\hat i + 3\hat j)\ \text{m/s}^2,$$

of magnitude $\sqrt{10} \approx 3.16\ \text{m/s}^2$. Removing a force from a balanced set leaves a net force equal and opposite to the removed one.`,
      commonMistakes: [
        md`Choosing B: that is the direction of $\vec F_3$ itself, not of the remaining net force.`,
        "Choosing C: the net force was found but not divided by the mass.",
        "Choosing D: the first law applies only while the net force is zero.",
      ],
    },
  ],
};
