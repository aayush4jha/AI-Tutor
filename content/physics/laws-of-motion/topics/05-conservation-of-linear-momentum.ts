import { md, type TopicContent } from "../../../types";

export const conservationOfLinearMomentum: TopicContent = {
  slug: "conservation-of-linear-momentum",
  name: "Conservation of linear momentum",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Law of conservation of linear momentum and its applications",
    jee_advanced: "Conservation of linear momentum",
  },
  prerequisites: ["impulse", "newtons-third-law"],
  subtopics: [
    { slug: "principle", name: "The principle and its derivation" },
    { slug: "recoil-and-explosions", name: "Recoil and explosions" },
    { slug: "sticking-collisions", name: "Bodies that stick together" },
    { slug: "one-direction", name: "Conservation along one direction" },
  ],
  objectives: [
    "Derive the conservation of linear momentum from Newton's second and third laws.",
    "Calculate recoil velocities and fragment velocities in explosions, in one and two dimensions.",
    "Find the common velocity and the loss of kinetic energy when bodies stick together.",
    "Identify when momentum is conserved along only one direction and apply it, for example to a person walking on a boat.",
  ],
  misconceptions: [
    "Assuming kinetic energy is conserved whenever momentum is. In explosions kinetic energy increases and in sticking collisions it decreases, while momentum is conserved in both.",
    "Adding momenta as plain numbers, ignoring signs or directions.",
    "Applying conservation when an external force acts along the direction considered, such as friction during a slow push.",
    "Measuring a velocity relative to the moving body (for example a cart) and substituting it as if it were relative to the ground.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec F_{\text{ext}} = \frac{d\vec P}{dt}`, description: "Rate of change of total momentum equals net external force" },
    { latex: String.raw`\vec F_{\text{ext}} = 0 \Rightarrow \sum_i m_i\vec v_i = \text{constant}`, description: "Conservation of linear momentum" },
    { latex: String.raw`v_{\text{recoil}} = -\frac{m v}{M}`, description: "Recoil of a gun of mass M firing a bullet of mass m at velocity v" },
    { latex: String.raw`v = \frac{m_1u_1 + m_2u_2}{m_1 + m_2}`, description: "Common velocity when two bodies stick together (one dimension)" },
    { latex: String.raw`\frac{K_1}{K_2} = \frac{m_2}{m_1}`, description: "Kinetic energies of two fragments of a body exploding from rest" },
  ],
  lesson: {
    title: "Conservation of Linear Momentum",
    overview: md`When a rifle fires, it kicks back; when a shell bursts, its fragments fly apart in a pattern that is not random at all. Behind both is one of the most powerful laws in physics: if no external force acts on a system, its total momentum never changes. In this lesson you will derive this law from Newton's laws, apply it to recoil, explosions and bodies that stick together, and learn to use it along a single direction when external forces act only at right angles to that direction.`,
    sections: [
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving the law",
        markdown: md`Consider two bodies A and B that interact (collide, push apart, pull on each other through a spring) with no external force on them. During the interaction, A exerts $\vec F_{BA}$ on B and B exerts $\vec F_{AB}$ on A. By the second law,

$$\frac{d\vec p_A}{dt} = \vec F_{AB}, \qquad \frac{d\vec p_B}{dt} = \vec F_{BA}.$$

Adding, and using the third law $\vec F_{AB} = -\vec F_{BA}$:

$$\frac{d}{dt}(\vec p_A + \vec p_B) = \vec F_{AB} + \vec F_{BA} = 0.$$

So the total momentum $\vec P = \vec p_A + \vec p_B$ is constant. The argument extends to any number of bodies, because internal forces always cancel in pairs. In general,

$$\vec F_{\text{ext}} = \frac{d\vec P}{dt},$$

and so:

> **Conservation of linear momentum.** If the net external force on a system is zero, the total linear momentum of the system remains constant.

Some points to hold on to:

- It is a **vector** law: each component of $\vec P$ is conserved separately.
- It holds **however complicated** the internal forces are; we never need to know them.
- **Kinetic energy need not be conserved.** Internal forces can convert chemical energy into kinetic energy (explosions) or kinetic energy into heat and deformation (sticking collisions). Momentum is conserved in both.`,
      },
      {
        kind: "concept",
        id: "recoil-and-explosions",
        title: "Recoil and explosions",
        markdown: md`**Recoil of a gun.** A gun of mass $M$ and a bullet of mass $m$ are at rest, so the initial momentum is zero. The forces of the exploding powder are internal. If the bullet leaves with velocity $v$, the gun's velocity $V$ satisfies

$$0 = mv + MV \quad\Rightarrow\quad V = -\frac{m}{M}\,v.$$

The minus sign says the gun moves backward. Because $M \gg m$, the recoil speed is small.

**Explosion from rest into two pieces.** The fragments have equal and opposite momenta, $m_1v_1 = m_2v_2$ in magnitude. Their kinetic energies are then

$$K = \frac{p^2}{2m} \quad\Rightarrow\quad \frac{K_1}{K_2} = \frac{m_2}{m_1}:$$

the **lighter** fragment carries most of the kinetic energy. For a rifle, almost all the energy goes to the bullet, which is why the kick is bearable.

**Explosion of a moving body.** The total momentum after equals the momentum before: $(m_1 + m_2)\vec u = m_1\vec v_1 + m_2\vec v_2$.

**Explosion into three or more pieces from rest.** The momentum vectors of the fragments add to zero. If two pieces fly off at right angles, the third must carry momentum equal and opposite to their resultant.`,
      },
      {
        kind: "concept",
        id: "sticking-collisions",
        title: "Bodies that stick together",
        markdown: md`When two bodies collide and move off together (a bullet embedding in a block, two railway wagons coupling, a person jumping onto a cart), the collision is called **perfectly inelastic**. Momentum is conserved during the brief collision, so the common velocity is

$$v = \frac{m_1u_1 + m_2u_2}{m_1 + m_2},$$

with signs attached to $u_1$ and $u_2$ in one dimension, or as vectors in two dimensions.

Kinetic energy is **lost** (to heat, sound and deformation). For a body of mass $m_1$ moving at $u$ hitting a body $m_2$ at rest:

$$\frac{\text{KE after}}{\text{KE before}} = \frac{m_1}{m_1 + m_2}.$$

A bullet of $10\ \text{g}$ embedding in a $2\ \text{kg}$ block keeps only $\dfrac{0.01}{2.01} \approx 0.5\%$ of its kinetic energy as kinetic energy of the block.

**Why momentum works even with external forces present.** During a collision lasting a few milliseconds, external forces such as gravity or friction deliver negligible impulse compared with the huge internal forces. So we may use conservation of momentum **across the collision**, then let gravity or friction act afterwards.`,
      },
      {
        kind: "concept",
        id: "one-direction",
        title: "Conservation along one direction",
        markdown: md`Often external forces act, but only in one direction, for example gravity and the normal force, which are both vertical. Then $\vec F_{\text{ext}}$ has **no horizontal component**, so the **horizontal component of momentum is conserved** even though the vertical one is not.

**Person walking on a boat.** A person of mass $m$ stands at one end of a boat of mass $M$ and length $L$, both at rest on still water (water resistance neglected). The person walks to the other end. Horizontally there is no external force, so the total horizontal momentum stays zero at every instant:

$$m v_{\text{person}} + M v_{\text{boat}} = 0.$$

Multiplying by a small time and adding up, the displacements (relative to the ground) obey $m\,x_{\text{person}} + M\,x_{\text{boat}} = 0$. The person moves forward by $x_p$ and the boat backward by $x_b$, with $x_p + x_b = L$ (the person covers the full length of the boat relative to the boat). Solving,

$$x_b = \frac{mL}{m + M}, \qquad x_p = \frac{ML}{m + M}.$$

Whenever a velocity is given **relative to a moving body**, convert it to the ground frame before using conservation: $v_{\text{ground}} = v_{\text{relative}} + v_{\text{body}}$, with the body's velocity measured just after the event.`,
      },
      {
        kind: "example",
        id: "example-rifle",
        title: "Worked example: the kick of a rifle",
        problem: md`A rifle of mass $4\ \text{kg}$ fires a bullet of mass $20\ \text{g}$ with a muzzle speed of $400\ \text{m/s}$. Find (a) the recoil speed of the rifle and (b) the kinetic energies of the bullet and the rifle just after firing.`,
        solution: md`**(a)** Initially both are at rest, so the total momentum is zero. With the bullet's direction positive and $m = 0.020\ \text{kg}$:

$$0 = (0.020)(400) + 4V \quad\Rightarrow\quad V = -\frac{8}{4} = -2\ \text{m/s}.$$

The rifle recoils at $2\ \text{m/s}$.

**(b)**

$$K_{\text{bullet}} = \tfrac{1}{2}(0.020)(400)^2 = 1600\ \text{J}, \qquad K_{\text{rifle}} = \tfrac{1}{2}(4)(2)^2 = 8\ \text{J}.$$

The ratio $1600 : 8 = 200 : 1$ equals the inverse ratio of masses $4 : 0.02$, as the formula $K_1/K_2 = m_2/m_1$ predicts. Momentum is shared equally (and oppositely); energy is not. Both kinetic energies come from the chemical energy of the propellant, so kinetic energy is not conserved, but momentum is.`,
      },
      {
        kind: "example",
        id: "example-shell",
        title: "Worked example: a shell bursts in flight",
        problem: md`A shell of mass $3\ \text{kg}$ is moving horizontally at $20\ \text{m/s}$ when it explodes into two fragments of $1\ \text{kg}$ and $2\ \text{kg}$. Just after the explosion the $1\ \text{kg}$ fragment moves horizontally backward at $10\ \text{m/s}$. Find the velocity of the $2\ \text{kg}$ fragment and the kinetic energy released by the explosion.`,
        solution: md`The explosion is so brief that gravity's impulse during it is negligible, so horizontal momentum is conserved across it. Take the shell's original direction as positive:

$$3(20) = 1(-10) + 2v \quad\Rightarrow\quad 2v = 70 \quad\Rightarrow\quad v = +35\ \text{m/s}.$$

The $2\ \text{kg}$ fragment moves **forward** at $35\ \text{m/s}$.

Kinetic energy:

- before: $\tfrac{1}{2}(3)(20)^2 = 600\ \text{J}$;
- after: $\tfrac{1}{2}(1)(10)^2 + \tfrac{1}{2}(2)(35)^2 = 50 + 1225 = 1275\ \text{J}$.

The explosion released $1275 - 600 = 675\ \text{J}$ of chemical energy as kinetic energy. Writing the backward velocity as $+10$ would give $v = 25\ \text{m/s}$, a typical sign error.`,
      },
      {
        kind: "check",
        id: "check-explosion",
        title: "Quick check",
        prompt: md`A firecracker at rest on a smooth floor explodes into several pieces. For the system of pieces, during the explosion,`,
        options: [
          { id: "A", text: "both the total momentum and the total kinetic energy are conserved" },
          { id: "B", text: "the total momentum is conserved, but the total kinetic energy increases" },
          { id: "C", text: "the total kinetic energy is conserved, but the total momentum increases" },
          { id: "D", text: "neither the total momentum nor the total kinetic energy is conserved" },
        ],
        correctOptionId: "B",
        explanation: md`The explosive forces are internal, and horizontally no external force acts, so the total momentum stays zero (the pieces' momenta add to zero). The kinetic energy starts at zero and ends positive: it comes from the chemical energy of the explosive. So momentum is conserved while kinetic energy increases.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec F_{\text{ext}} = d\vec P/dt$; if $\vec F_{\text{ext}} = 0$, the total momentum $\vec P$ is constant. It follows from the second and third laws.
- Conservation holds component by component; if external forces have no component along a direction, momentum along that direction is conserved.
- Recoil: $V = -mv/M$. Explosion from rest into two: equal and opposite momenta, $K_1/K_2 = m_2/m_1$.
- Sticking bodies: $v = \dfrac{m_1u_1 + m_2u_2}{m_1 + m_2}$; kinetic energy is lost.
- Kinetic energy increases in explosions and decreases in sticking collisions; momentum is conserved in both.
- Person walking a length $L$ on a boat: boat moves $\dfrac{mL}{m + M}$ backward.
- Convert relative velocities to the ground frame before applying conservation.`,
      },
    ],
  },
  notes: md`## Conservation of linear momentum

### The law
$$\vec F_{\text{ext}} = \frac{d\vec P}{dt}, \qquad \vec P = \sum_i m_i\vec v_i.$$
If $\vec F_{\text{ext}} = 0$, then $\vec P$ is constant. Derivation: internal forces cancel in pairs by the third law.

### Conditions
- Zero **external** force on the chosen system (internal forces never matter).
- Holds per component: if $F_{\text{ext},x} = 0$, then $P_x$ is conserved even if $P_y$ is not.
- During very short events (collisions, explosions), external forces like gravity and friction give negligible impulse, so momentum is conserved **across** the event.

### Recoil and explosions
- Gun of mass $M$, bullet $m$ at velocity $v$: $V = -\dfrac{mv}{M}$.
- Body at rest splitting into two: $m_1v_1 = m_2v_2$ (opposite directions) and $\dfrac{K_1}{K_2} = \dfrac{m_2}{m_1}$.
- Moving body splitting: $(m_1 + m_2)\vec u = m_1\vec v_1 + m_2\vec v_2$.
- Three fragments from rest: momentum vectors add to zero.
- Kinetic energy **increases** (chemical energy released).

### Bodies sticking together (perfectly inelastic)
$$v = \frac{m_1u_1 + m_2u_2}{m_1 + m_2}$$
For $m_2$ initially at rest: $\dfrac{K_{\text{after}}}{K_{\text{before}}} = \dfrac{m_1}{m_1 + m_2}$. Kinetic energy is lost.

### Person and boat (no water resistance)
Person $m$ walks the length $L$ of a boat $M$: boat moves $\dfrac{mL}{m + M}$ backward, person moves $\dfrac{ML}{m + M}$ forward (both relative to the ground).

### Relative velocities
If a velocity is given relative to a body that itself moves, convert it: $v_{\text{ground}} = v_{\text{rel}} + v_{\text{body}}$, using the body's velocity after the event.

### Common mistakes
- Assuming kinetic energy is conserved too.
- Dropping signs for velocities in opposite directions.
- Using grams without converting to kilograms (only harmless when every mass is in grams).
- Treating a relative velocity as a ground velocity.
- Applying conservation along a direction in which an external force acts.`,
  practice: [
    {
      key: "laws-of-motion-conservation-p1",
      subtopic: "recoil-and-explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A bomb at rest explodes into two fragments of masses $2\ \text{kg}$ and $3\ \text{kg}$. The $3\ \text{kg}$ fragment moves off at $8\ \text{m/s}$. What is the speed of the $2\ \text{kg}$ fragment?`,
      options: [
        { id: "A", text: md`$12\ \text{m/s}$` },
        { id: "B", text: md`$8\ \text{m/s}$` },
        { id: "C", text: md`$5.33\ \text{m/s}$` },
        { id: "D", text: md`$4.8\ \text{m/s}$` },
      ],
      correct: "A",
      hints: [
        "The initial momentum is zero, so the two fragments must have equal and opposite momenta.",
        md`$2v = 3 \times 8$.`,
      ],
      solution: md`The total momentum stays zero:

$$0 = 3(8) + 2v \quad\Rightarrow\quad v = -12\ \text{m/s}.$$

The $2\ \text{kg}$ fragment moves at $12\ \text{m/s}$ in the opposite direction. The lighter fragment is faster.`,
      commonMistakes: [
        "Choosing B: equal momenta, not equal speeds.",
        md`Choosing C: the mass ratio inverted, $2 \times 8/3$.`,
        md`Choosing D: dividing by the total mass $5\ \text{kg}$ instead of the fragment's mass.`,
      ],
    },
    {
      key: "laws-of-motion-conservation-p2",
      subtopic: "principle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two trolleys on a smooth horizontal track are held together with a compressed spring between them, at rest. When released, they fly apart. For the system of the two trolleys and the spring, which statement is correct?`,
      options: [
        { id: "A", text: "The total momentum after release is zero, so both trolleys must have the same speed." },
        { id: "B", text: "The total momentum after release is zero, and the lighter trolley moves faster." },
        { id: "C", text: "The total momentum increases, because the spring pushes both trolleys." },
        { id: "D", text: "Momentum is not conserved, because the spring force acts during the release." },
      ],
      correct: "B",
      hints: [
        "Is the spring force internal or external to the system?",
        md`With zero total momentum, $m_1v_1 = m_2v_2$ in magnitude. Which trolley then has the larger speed?`,
      ],
      solution: md`The spring force is **internal** to the system, and horizontally there is no external force, so the total momentum stays at its initial value, zero. The trolleys move in opposite directions with $m_1v_1 = m_2v_2$, so the **lighter trolley moves faster**. The speeds are equal only if the masses are equal, which is not given.`,
      commonMistakes: [
        "Choosing A: equal momenta give equal speeds only for equal masses.",
        "Choosing C or D: internal forces, however large, cannot change the total momentum.",
      ],
    },
    {
      key: "laws-of-motion-conservation-p3",
      subtopic: "sticking-collisions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 5.88,
      tolerance: 0.03,
      unit: "m/s",
      stem: md`A bullet of mass $20\ \text{g}$ travelling horizontally at $300\ \text{m/s}$ strikes a wooden block of mass $1\ \text{kg}$ resting on a smooth horizontal floor, and embeds itself in the block. Find the speed of the block just after the impact, in m/s, correct to two decimal places.`,
      hints: [
        "Horizontal momentum is conserved during the impact. Bullet and block move off together.",
        md`$(0.020)(300) = (0.020 + 1)v$.`,
      ],
      solution: md`Momentum before $=$ momentum after, with $m = 0.020\ \text{kg}$:

$$0.020 \times 300 = (1 + 0.020)\,v \quad\Rightarrow\quad v = \frac{6}{1.020} \approx 5.882\ \text{m/s} \approx 5.88\ \text{m/s}.$$

Only $\dfrac{0.02}{1.02} \approx 2\%$ of the bullet's kinetic energy survives as kinetic energy of the block and bullet; the rest becomes heat and deformation.`,
      commonMistakes: [
        md`Forgetting to add the bullet's mass to the block: $6/1 = 6.00\ \text{m/s}$.`,
        "Equating kinetic energies before and after: kinetic energy is not conserved when bodies stick.",
      ],
    },
    {
      key: "laws-of-motion-conservation-p4",
      subtopic: "one-direction",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A man of mass $60\ \text{kg}$ stands at one end of a boat of mass $140\ \text{kg}$ and length $5\ \text{m}$. The boat is at rest on still water. The man walks to the other end of the boat and stops. Neglecting water resistance, how far does the boat move relative to the water?`,
      options: [
        { id: "A", text: md`$1.5\ \text{m}$` },
        { id: "B", text: md`$2.14\ \text{m}$` },
        { id: "C", text: md`$3.5\ \text{m}$` },
        { id: "D", text: md`$5\ \text{m}$` },
      ],
      correct: "A",
      hints: [
        "There is no horizontal external force, so the total horizontal momentum stays zero at every instant.",
        md`$60\,x_{\text{man}} = 140\,x_{\text{boat}}$ (opposite directions) and $x_{\text{man}} + x_{\text{boat}} = 5\ \text{m}$.`,
      ],
      solution: md`Horizontally there is no external force, so the total momentum is zero throughout. Hence the ground displacements satisfy

$$60\,x_m = 140\,x_b \quad (\text{opposite directions}).$$

The man moves $5\ \text{m}$ relative to the boat, so $x_m + x_b = 5\ \text{m}$. Then

$$x_b = \frac{mL}{m + M} = \frac{60 \times 5}{200} = 1.5\ \text{m}, \qquad x_m = 3.5\ \text{m}.$$

The boat moves $1.5\ \text{m}$ backward while the man moves $3.5\ \text{m}$ forward relative to the water.`,
      commonMistakes: [
        md`Choosing B: using $mL/M$, i.e. assuming the man moves the full $5\ \text{m}$ relative to the water.`,
        "Choosing C: that is the man's displacement relative to the water, not the boat's.",
        "Choosing D: assuming the boat moves the whole length.",
      ],
    },
    {
      key: "laws-of-motion-conservation-p5",
      subtopic: "recoil-and-explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "m/s",
      stem: md`A body of mass $5\ \text{kg}$ at rest explodes into three fragments. A $1\ \text{kg}$ fragment moves along the $+x$ axis at $6\ \text{m/s}$ and a $2\ \text{kg}$ fragment moves along the $+y$ axis at $4\ \text{m/s}$. Find the speed of the third fragment, in m/s.`,
      answer: 5,
      hints: [
        "The momentum vectors of the three fragments must add to zero.",
        md`The first two momenta are $6\hat i$ and $8\hat j$ (kg m/s). The third fragment's mass is $5 - 1 - 2 = 2\ \text{kg}$.`,
      ],
      solution: md`Total momentum is zero before and after. The first two fragments have momenta

$$\vec p_1 = 1 \times 6\,\hat i = 6\hat i, \qquad \vec p_2 = 2 \times 4\,\hat j = 8\hat j \quad (\text{kg m/s}).$$

So $\vec p_3 = -(6\hat i + 8\hat j)$, with magnitude $\sqrt{6^2 + 8^2} = 10\ \text{kg m/s}$. The third fragment has mass $5 - 3 = 2\ \text{kg}$, so its speed is

$$v_3 = \frac{10}{2} = 5\ \text{m/s},$$

directed opposite to the resultant of the other two momenta.`,
      commonMistakes: [
        md`Adding the momentum magnitudes ($6 + 8 = 14$) instead of combining them as perpendicular vectors.`,
        "Using the total mass 5 kg for the third fragment instead of the remaining 2 kg.",
      ],
    },
  ],
};
