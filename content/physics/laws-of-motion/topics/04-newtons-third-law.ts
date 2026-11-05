import { md, type TopicContent } from "../../../types";

export const newtonsThirdLaw: TopicContent = {
  slug: "newtons-third-law",
  name: "Newton's third law",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Newton's third Law of motion",
    jee_advanced: "Newton's laws of motion",
  },
  prerequisites: ["momentum-and-second-law"],
  subtopics: [
    { slug: "action-reaction", name: "Action–reaction pairs" },
    { slug: "internal-external", name: "Internal and external forces" },
    { slug: "contact-forces", name: "Contact forces between bodies" },
  ],
  objectives: [
    "State Newton's third law and identify the action–reaction partner of any force.",
    "Explain why action and reaction never cancel, using the fact that they act on different bodies.",
    "Distinguish internal from external forces and treat several bodies as one system.",
    "Calculate contact forces and tensions between bodies that accelerate together.",
  ],
  misconceptions: [
    "Pairing the weight of a book with the normal force from the table. They act on the same body; the weight's partner is the book's pull on the Earth.",
    "Believing the heavier or faster body exerts the larger force in a collision. The forces are always equal in magnitude.",
    "Thinking action and reaction cancel, so nothing could ever accelerate. They act on different bodies and appear on different free-body diagrams.",
    "Assuming the reaction comes slightly after the action. The two forces exist at the same instant.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec F_{AB} = -\vec F_{BA}`, description: "Third law: force on A by B is equal and opposite to force on B by A" },
    { latex: String.raw`\vec F_{\text{ext}} = M\vec a`, description: "System of bodies moving together: internal forces cancel" },
    { latex: String.raw`N_{12} = \frac{m_2 F}{m_1 + m_2}`, description: "Contact force between two blocks pushed by F applied to block 1 (smooth floor)" },
  ],
  lesson: {
    title: "Newton's Third Law",
    overview: md`Push on a wall and the wall pushes back on you; a rocket pushes gas backward and the gas pushes the rocket forward. Forces always come in pairs. In this lesson you will learn to identify the partner of any force correctly, see why the pair never cancels, and use the idea of internal and external forces to solve problems with several bodies: blocks pushing on each other, and a person hauling themselves up with a rope.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "Statement and meaning",
        markdown: md`> **Newton's third law.** To every action there is an equal and opposite reaction.

More precisely: if body A exerts a force $\vec F_{BA}$ on body B, then B exerts a force $\vec F_{AB}$ on A with

$$\vec F_{AB} = -\vec F_{BA}.$$

(Read $\vec F_{AB}$ as "force on A by B".) Every third-law pair has these properties:

1. **Equal in magnitude, opposite in direction**, along the same line.
2. **Act on different bodies**: one on A, one on B.
3. **Same type of force**: both gravitational, both normal (contact) forces, both frictional, and so on.
4. **Simultaneous**: neither is the cause of the other; "action" and "reaction" are just labels and can be swapped.
5. **Hold at all times**, whether the bodies are at rest, moving steadily or accelerating.

**How to find the partner.** Describe the force as "the ___ force on X by Y". Its partner is "the ___ force on Y by X", with the same word in the blank.

| Force | Its third-law partner |
|---|---|
| Gravitational force on a book by the Earth (its weight) | Gravitational force on the Earth by the book |
| Normal force on the book by the table | Normal force on the table by the book |
| Friction on a shoe by the ground (forward, when walking) | Friction on the ground by the shoe (backward) |
| Tension on a block by a string | Pull on the string by the block |

A book resting on a table feels its weight and the normal force. These two are equal and opposite, but they are **not** a third-law pair: both act on the book, and they are different types of force. They are equal only because the book is in equilibrium (first law). In a lift accelerating upward they are no longer equal, but each still has its own third-law partner of exactly equal size.`,
      },
      {
        kind: "concept",
        id: "why-no-cancel",
        title: "Why action and reaction never cancel",
        markdown: md`A classic puzzle: a horse pulls a cart, and by the third law the cart pulls back on the horse with an equal force. How can they ever move?

The answer is that forces cancel only when they act on the **same** body. To decide whether the cart accelerates, look only at forces **on the cart**: the horse's forward pull and the backward friction from the road. If the pull is larger, the cart accelerates. To decide whether the horse accelerates, look only at forces **on the horse**: the cart's backward pull and the forward friction from the ground on the horse's hooves (the partner of the hooves pushing the ground backward). The horse moves forward when the ground's push exceeds the cart's pull.

The same reasoning explains:

- **Walking**: your foot pushes the ground backward; the ground pushes you forward.
- **Rockets**: the engine pushes exhaust gas backward; the gas pushes the rocket forward. No air is needed to push against.
- **Swimming and rowing**: hands or oars push water back; water pushes the swimmer or boat forward.

**Equal forces, unequal effects.** When a truck and a car collide, the forces on them are equal in size at every instant. The car suffers the larger change in velocity simply because it has less mass: $a = F/m$.`,
      },
      {
        kind: "concept",
        id: "internal-external",
        title: "Internal and external forces: the system approach",
        markdown: md`Group several bodies into a **system**. Forces between bodies inside the system are **internal**; forces from outside are **external**.

By the third law, internal forces come in equal and opposite pairs, so they **add to zero** for the system as a whole. If all the bodies move together with a common acceleration $\vec a$, adding the second-law equations of the individual bodies gives

$$\vec F_{\text{ext}} = (m_1 + m_2 + \dots)\,\vec a = M\vec a.$$

This gives a two-step method for connected bodies:

1. **Whole system:** find the common acceleration from the external forces alone, $a = F_{\text{ext}}/M$. Contact forces and tensions between the bodies do not appear.
2. **One body:** isolate a single body and apply $\sum F = ma$ to it. Now the internal force becomes external to that body and can be found.

**Two blocks in contact.** Blocks $m_1$ and $m_2$ on a smooth floor are pushed by a force $F$ applied to $m_1$. Then $a = F/(m_1 + m_2)$. The only horizontal force on $m_2$ is the push $N$ from $m_1$, so

$$N = m_2 a = \frac{m_2 F}{m_1 + m_2}.$$

By the third law $m_2$ pushes back on $m_1$ with the same $N$; that is why the net force on $m_1$ is $F - N = m_1 a$. The contact force depends on **which** block is pushed: it equals the mass *ahead of* the contact times $a$.`,
      },
      {
        kind: "example",
        id: "example-contact-blocks",
        title: "Worked example: blocks pushed from either side",
        problem: md`Two blocks of mass $4\ \text{kg}$ and $2\ \text{kg}$ are placed in contact on a smooth horizontal floor. A horizontal force of $30\ \text{N}$ is applied (a) to the $4\ \text{kg}$ block, pushing it into the $2\ \text{kg}$ block, and (b) instead to the $2\ \text{kg}$ block, pushing it into the $4\ \text{kg}$ block. Find the acceleration and the contact force between the blocks in each case.`,
        solution: md`In both cases the external horizontal force on the two-block system is $30\ \text{N}$ and the total mass is $6\ \text{kg}$, so

$$a = \frac{30}{6} = 5\ \text{m/s}^2.$$

**(a)** The $2\ \text{kg}$ block is ahead. The only horizontal force on it is the contact force $N$:

$$N = 2 \times 5 = 10\ \text{N}.$$

Check on the $4\ \text{kg}$ block: $30 - 10 = 20 = 4 \times 5$. ✓

**(b)** Now the $4\ \text{kg}$ block is ahead:

$$N = 4 \times 5 = 20\ \text{N}.$$

Check on the $2\ \text{kg}$ block: $30 - 20 = 10 = 2 \times 5$. ✓

Same acceleration, different contact forces: the force needed to accelerate the block in front is larger when that block is heavier.`,
      },
      {
        kind: "example",
        id: "example-bosun-chair",
        title: "Worked example: hauling yourself up",
        problem: md`A painter of mass $60\ \text{kg}$ sits on a light-framed platform of mass $20\ \text{kg}$. A rope tied to the platform passes over a fixed, light, frictionless pulley above, and the painter holds the free end and pulls down on it. Find (a) the force with which the painter must pull to rise at constant speed and (b) the force between the painter and the platform. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Let $T$ be the tension in the rope (the same throughout, since the rope and pulley are ideal).

**(a)** Take the painter and the platform together as the system. Two rope segments pull it up: the segment tied to the platform, and the segment in the painter's hands (the painter pulls the rope down with $T$, so by the third law the rope pulls the painter up with $T$). The pull of the painter on the platform and its reaction are internal. At constant speed:

$$2T - (60 + 20)(10) = 0 \quad\Rightarrow\quad T = 400\ \text{N}.$$

So the painter pulls with $400\ \text{N}$, only half of the total weight of $800\ \text{N}$.

**(b)** Isolate the painter. Forces: weight $600\ \text{N}$ down, rope $T = 400\ \text{N}$ up, normal force $N$ from the platform up:

$$T + N - 600 = 0 \quad\Rightarrow\quad N = 200\ \text{N}.$$

By the third law the painter presses down on the platform with $200\ \text{N}$. Check on the platform: $T - N - 20(10) = 400 - 200 - 200 = 0$. ✓`,
      },
      {
        kind: "check",
        id: "check-reaction-pair",
        title: "Quick check",
        prompt: md`A book rests on a table. Which force is the third-law reaction to the weight of the book?`,
        options: [
          { id: "A", text: "The normal force exerted by the table on the book" },
          { id: "B", text: "The gravitational force exerted by the book on the Earth" },
          { id: "C", text: "The force exerted by the book on the table" },
          { id: "D", text: "The normal force exerted by the floor on the table" },
        ],
        correctOptionId: "B",
        explanation: md`The weight is the gravitational force **on the book by the Earth**. Its partner is the same type of force with the bodies swapped: the gravitational force **on the Earth by the book**, pulling the Earth upward. The normal force on the book (A) is equal and opposite to the weight only because the book is in equilibrium; it acts on the same body and is a different type of force. Option C is the partner of the normal force, not of the weight.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Third law: $\vec F_{AB} = -\vec F_{BA}$, always and instantly.
- A third-law pair acts on **two different bodies**, has the same type, and lies along the same line; such forces never cancel each other.
- Find a partner by swapping the bodies in "force on X by Y".
- Weight and normal force on a resting body are equal by the first law, not the third, and they stop being equal when the body accelerates.
- Internal forces cancel in a system: $\vec F_{\text{ext}} = M\vec a$ for bodies moving together. Then isolate one body to find an internal force.
- Contact force on the block ahead $=$ (mass ahead) $\times a$.`,
      },
    ],
  },
  notes: md`## Newton's third law

### Statement
If A exerts a force on B, then B exerts an equal and opposite force on A:
$$\vec F_{AB} = -\vec F_{BA}.$$

### Properties of a third-law pair
- Equal magnitude, opposite direction, same line of action.
- Act on **different** bodies, so they never cancel.
- Same type of force (gravitational with gravitational, normal with normal, friction with friction).
- Simultaneous; true whether the bodies are at rest or accelerating.

### Identifying the partner
Write the force as "the ___ force on X by Y"; the partner is "the ___ force on Y by X".
- Weight of a book (Earth on book) ↔ book's gravitational pull on Earth.
- Normal force on book by table ↔ normal force on table by book.

The weight and the normal force on a resting book are **not** a pair.

### Internal and external forces
- Internal forces (between parts of a system) cancel in pairs.
- For bodies sharing one acceleration: $\vec F_{\text{ext}} = M\vec a$.
- Method: system first for $a$, then one body for an internal force.

### Standard results (smooth floor, force $F$ applied to the first block)
- Two blocks: $a = \dfrac{F}{m_1 + m_2}$, contact force $N = \dfrac{m_2F}{m_1 + m_2}$.
- Three blocks $m_1, m_2, m_3$ in a row: contact force between 2 and 3 $= m_3a$; between 1 and 2 $= (m_2 + m_3)a$.
- Rope of mass $m_r$ pulling a block $M$ with force $F$ at its far end: tension falls linearly from $F$ at the pulled end to $Ma$ at the block, where $a = F/(M + m_r)$.

### Person hauling up their own platform (ideal rope over a fixed pulley)
$$2T - (M + m)g = (M + m)a, \qquad \text{force on person by platform } N = m(g + a) - T.$$

### Common mistakes
- Pairing weight with the normal force.
- Thinking the larger body exerts the larger force in a collision.
- Drawing both forces of a pair on one free-body diagram.
- Counting the rope only once when a person pulls on a rope tied to their own platform.`,
  practice: [
    {
      key: "laws-of-motion-third-law-p1",
      subtopic: "action-reaction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A loaded truck and a small car collide head-on. During the collision, how does the force exerted on the car by the truck compare with the force exerted on the truck by the car?`,
      options: [
        { id: "A", text: "The truck exerts the larger force because it has more mass." },
        { id: "B", text: "The two forces are equal in magnitude at every instant." },
        { id: "C", text: "The car exerts the larger force because it suffers the greater damage." },
        { id: "D", text: "It depends on which vehicle was moving faster." },
      ],
      correct: "B",
      hints: [
        "The two forces are an action–reaction pair.",
        "What does the third law say about the magnitudes of such a pair, whatever the masses and speeds?",
      ],
      solution: md`The force on the car by the truck and the force on the truck by the car form a third-law pair, so they are **equal in magnitude and opposite in direction at every instant** of the collision, regardless of the masses or speeds. The car is damaged more, and its velocity changes more, because the same force produces a larger acceleration $a = F/m$ on the smaller mass.`,
      commonMistakes: [
        "Choosing A or C: confusing the force with its effect (acceleration or damage).",
        "Choosing D: the speeds affect how large the force is, but not which side's force is larger.",
      ],
    },
    {
      key: "laws-of-motion-third-law-p2",
      subtopic: "action-reaction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A box rests on a horizontal floor. Which of the following is a Newton's third-law action–reaction pair?`,
      options: [
        { id: "A", text: "The weight of the box and the normal force on the box by the floor" },
        { id: "B", text: "The normal force on the box by the floor and the normal force on the floor by the box" },
        { id: "C", text: "The weight of the box and the normal force on the floor by the box" },
        { id: "D", text: "The normal force on the box by the floor and the gravitational pull of the box on the Earth" },
      ],
      correct: "B",
      hints: [
        "A third-law pair acts on two different bodies and is the same type of force.",
        "Swap the bodies: the partner of the force on the box by the floor is the force on the floor by the box.",
      ],
      solution: md`A third-law pair involves the **same two bodies, swapped**, and the **same type** of force. The normal force on the box by the floor has as its partner the normal force on the floor by the box: option B.

- A: both forces act on the box, so they cannot be a pair (they balance by the first law).
- C: different types of force (gravitational and normal), and the weight's partner is on the Earth, not the floor.
- D: different types of force and different pairs of bodies.`,
      commonMistakes: ["Choosing A: equal and opposite forces on the same body are balanced forces, not an action–reaction pair."],
    },
    {
      key: "laws-of-motion-third-law-p3",
      subtopic: "contact-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "N",
      stem: md`Three blocks of masses $1\ \text{kg}$, $2\ \text{kg}$ and $3\ \text{kg}$ are placed in contact in that order on a smooth horizontal floor. A horizontal force of $24\ \text{N}$ pushes the $1\ \text{kg}$ block towards the others. Find the contact force, in newtons, between the $2\ \text{kg}$ and $3\ \text{kg}$ blocks.`,
      answer: 12,
      hints: [
        "Treat all three blocks as one system to find the common acceleration.",
        md`The only horizontal force on the $3\ \text{kg}$ block is the push from the $2\ \text{kg}$ block.`,
      ],
      solution: md`Whole system: $a = \dfrac{24}{1 + 2 + 3} = 4\ \text{m/s}^2$.

The $3\ \text{kg}$ block is pushed only by the $2\ \text{kg}$ block, so

$$N_{23} = 3 \times 4 = 12\ \text{N}.$$

(For comparison, the contact force between the $1\ \text{kg}$ and $2\ \text{kg}$ blocks is $(2 + 3) \times 4 = 20\ \text{N}$. Check on the middle block: $20 - 12 = 8 = 2 \times 4$. ✓)`,
      commonMistakes: [
        md`Giving $20\ \text{N}$, the contact force between the first two blocks.`,
        md`Assuming the full $24\ \text{N}$ is passed on unchanged to every block.`,
      ],
    },
    {
      key: "laws-of-motion-third-law-p4",
      subtopic: "internal-external",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A uniform rope of mass $1\ \text{kg}$ is tied to a block of mass $3\ \text{kg}$ resting on a smooth horizontal floor. The free end of the rope is pulled horizontally with a force of $12\ \text{N}$, and the rope stays horizontal. What is the tension at the midpoint of the rope?`,
      options: [
        { id: "A", text: md`$12\ \text{N}$` },
        { id: "B", text: md`$10.5\ \text{N}$` },
        { id: "C", text: md`$9\ \text{N}$` },
        { id: "D", text: md`$6\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        md`Rope and block move together: $a = \dfrac{12}{1 + 3}$.`,
        "The tension at the midpoint has to accelerate everything behind that point: the block plus half the rope.",
      ],
      solution: md`The system (rope plus block) has acceleration

$$a = \frac{12}{3 + 1} = 3\ \text{m/s}^2.$$

Cut the rope at its midpoint and consider everything behind the cut: the block ($3\ \text{kg}$) and half the rope ($0.5\ \text{kg}$). The only horizontal force on this part is the tension $T_{\text{mid}}$ from the front half:

$$T_{\text{mid}} = (3 + 0.5) \times 3 = 10.5\ \text{N}.$$

The tension is $12\ \text{N}$ at the pulled end and falls to $3 \times 3 = 9\ \text{N}$ where the rope meets the block. A rope with mass does **not** have the same tension throughout when it accelerates.`,
      commonMistakes: [
        "Choosing A: equal tension throughout holds only for a massless rope.",
        md`Choosing C: $9\ \text{N}$ is the tension at the block's end of the rope.`,
        "Choosing D: halving the applied force has no physical basis.",
      ],
    },
    {
      key: "laws-of-motion-third-law-p5",
      subtopic: "internal-external",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 412.5,
      tolerance: 2,
      unit: "N",
      stem: md`A worker of mass $50\ \text{kg}$ stands on a platform of mass $25\ \text{kg}$. A light rope tied to the platform passes over a light frictionless pulley fixed above, and the worker pulls down on the free end so that the worker and the platform rise together with an acceleration of $1\ \text{m/s}^2$. Find the force, in newtons, with which the worker must pull the rope. Give your answer to one decimal place. (Take $g = 10\ \text{m/s}^2$.)`,
      hints: [
        "Take the worker and the platform as one system. How many rope segments pull this system upward?",
        md`Both segments carry tension $T$: $2T - (50 + 25)g = (50 + 25)a$.`,
      ],
      solution: md`The rope tension $T$ is the same throughout. The worker pulls the rope down with $T$, so by the third law the rope pulls the worker up with $T$; the other end pulls the platform up with $T$. The forces between the worker and the platform are internal to the system.

For the system of mass $75\ \text{kg}$:

$$2T - 75 \times 10 = 75 \times 1 \quad\Rightarrow\quad T = \frac{75 \times 11}{2} = 412.5\ \text{N}.$$

Check by isolating the worker: $T + N - 500 = 50 \times 1$ gives $N = 137.5\ \text{N}$ (the platform's push on the worker); for the platform, $T - N - 250 = 412.5 - 137.5 - 250 = 25 = 25 \times 1$. ✓`,
      commonMistakes: [
        md`Counting only one rope segment: $T = 75 \times 11 = 825\ \text{N}$.`,
        md`Leaving out the acceleration: $T = 375\ \text{N}$ is the value for constant speed.`,
      ],
    },
  ],
};
