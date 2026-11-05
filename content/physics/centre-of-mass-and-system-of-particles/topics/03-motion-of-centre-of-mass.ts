import { md, type TopicContent } from "../../../types";

export const motionOfCentreOfMass: TopicContent = {
  slug: "motion-of-centre-of-mass",
  name: "Motion of the centre of mass",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Centre of mass of a two-particle system, centre of mass of a rigid body",
    jee_advanced: "Centre of mass and its motion",
  },
  prerequisites: ["centre-of-mass-of-two-particle-system"],
  subtopics: [
    { slug: "velocity-and-acceleration", name: "Velocity and acceleration of the centre of mass" },
    { slug: "newtons-law-for-systems", name: "Newton's second law for a system" },
    { slug: "isolated-systems", name: "Isolated systems: the centre of mass stays put" },
    { slug: "explosions", name: "Explosions in flight" },
  ],
  objectives: [
    "Differentiate the position of the centre of mass to obtain v_cm and a_cm, and express the total momentum as P = Mv_cm.",
    "Prove that internal forces cancel in pairs, so that F_ext = Ma_cm for any system of particles.",
    "Apply the result that the centre of mass of an isolated system at rest stays at rest to man-on-boat and similar problems.",
    "Predict the motion of the centre of mass of a projectile that explodes in flight, and use it to locate the fragments.",
  ],
  misconceptions: [
    "Believing internal forces can accelerate the centre of mass: a person standing on perfectly smooth ice cannot move their centre of mass by any internal effort.",
    "Thinking the centre of mass of an exploding shell changes its path: until a fragment hits the ground or is otherwise acted on, the centre of mass continues on the original parabola.",
    "Using the man's displacement relative to the boat as his displacement relative to the ground.",
    "Assuming that if the net external force is zero, every particle moves with constant velocity: only the centre of mass does.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{v}_{\text{cm}} = \frac{\sum m_i\vec{v}_i}{M},\quad \vec{a}_{\text{cm}} = \frac{\sum m_i\vec{a}_i}{M}`, description: "Velocity and acceleration of the centre of mass" },
    { latex: String.raw`\vec{P} = \sum m_i\vec{v}_i = M\vec{v}_{\text{cm}}`, description: "Total momentum of a system" },
    { latex: String.raw`\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}`, description: "Newton's second law for a system: internal forces drop out" },
    { latex: String.raw`\sum m_i\,\Delta\vec{r}_i = 0`, description: "Isolated system initially at rest: its centre of mass does not move" },
    { latex: String.raw`d_{\text{boat}} = \frac{mL}{M + m}`, description: "Boat displacement when a person of mass m walks a length L along a boat of mass M" },
  ],
  lesson: {
    title: "Motion of the Centre of Mass",
    overview: md`The real power of the centre of mass is dynamical: however complicated the internal motions of a system, its centre of mass moves as if all the mass were concentrated there and all the external forces acted there. A diver somersaulting off a board, a shell bursting in mid-air, a person walking on a boat: in each case the centre of mass obeys a simple law. This lesson derives that law, shows why internal forces cannot move the centre of mass, and applies it to boats, explosions and pairs of bodies pulling on each other.`,
    sections: [
      {
        kind: "concept",
        id: "velocity-and-acceleration",
        title: "Velocity and acceleration of the centre of mass",
        markdown: md`For a system of particles with fixed masses, differentiate $M\vec{r}_{\text{cm}} = \sum m_i\vec{r}_i$ with respect to time:

$$M\vec{v}_{\text{cm}} = \sum m_i\vec{v}_i, \qquad M\vec{a}_{\text{cm}} = \sum m_i\vec{a}_i.$$

So $\vec{v}_{\text{cm}}$ and $\vec{a}_{\text{cm}}$ are mass-weighted averages of the velocities and accelerations, just as $\vec{r}_{\text{cm}}$ is of the positions.

The first equation has a striking reading:

$$\vec{P} = \sum m_i\vec{v}_i = M\vec{v}_{\text{cm}}.$$

**The total momentum of a system equals its total mass times the velocity of its centre of mass.** A system whose total momentum is zero has a stationary centre of mass, even if all its parts are moving.

For example, a $2\ \text{kg}$ trolley moving east at $3\ \text{m/s}$ and a $3\ \text{kg}$ trolley moving west at $2\ \text{m/s}$ have total momentum $6 - 6 = 0$: their centre of mass is at rest, and they will collide exactly there.`,
      },
      {
        kind: "concept",
        id: "newtons-law-for-systems",
        title: "Newton's second law for a system",
        markdown: md`Each particle feels external forces (from outside the system) and internal forces (from the other particles). Write Newton's second law for particle $i$ and add over all particles:

$$\sum_i m_i\vec{a}_i = \sum_i \vec{F}_{i,\text{ext}} + \sum_i \sum_{j \ne i} \vec{F}_{ij},$$

where $\vec{F}_{ij}$ is the force on particle $i$ due to particle $j$. By Newton's third law $\vec{F}_{ij} = -\vec{F}_{ji}$, so the internal forces cancel in pairs and the double sum is zero. Hence

$$\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}.$$

**The centre of mass moves like a single particle of mass $M$ acted on by the net external force.** The internal forces, however large, shape how the parts move relative to each other but cannot accelerate the centre of mass.

Consequences:

- A diver's centre of mass follows a parabola after leaving the board, whatever twists and somersaults the diver performs.
- Two blocks joined by a spring and pulled by an external force $F$ on a smooth floor have $a_{\text{cm}} = F/(m_1 + m_2)$, regardless of how the spring oscillates.
- You cannot lift yourself by pulling on your own hair, and a car cannot accelerate on perfectly smooth ice: the engine force is internal; it is the external friction from the road that accelerates the car.`,
      },
      {
        kind: "check",
        id: "check-spring-release",
        title: "Quick check",
        prompt: md`Two blocks of different masses rest on a smooth horizontal floor, pressed together against a compressed light spring and tied with a thread. The thread is burnt and the blocks fly apart. What happens to the centre of mass of the two-block system?`,
        options: [
          { id: "A", text: "It moves toward the heavier block." },
          { id: "B", text: "It moves toward the lighter block." },
          { id: "C", text: "It stays at rest." },
          { id: "D", text: "It oscillates, because the spring force varies." },
        ],
        correctOptionId: "C",
        explanation: md`The spring force is internal and the floor is smooth, so the net horizontal external force is zero. The centre of mass was initially at rest, so it remains at rest: the blocks move off in opposite directions with equal and opposite momenta.`,
      },
      {
        kind: "concept",
        id: "isolated-systems",
        title: "When the centre of mass stays put",
        markdown: md`If the net external force on a system is zero, $\vec{a}_{\text{cm}} = 0$, so $\vec{v}_{\text{cm}}$ is constant. If the system starts at rest, its centre of mass **never moves**, so

$$\sum m_i\,\Delta\vec{r}_i = 0$$

for the displacements of all its parts relative to the ground. This applies along any direction in which there is no external force, even if there are external forces in other directions (gravity and normal forces are vertical in a boat problem, so horizontal motion of the centre of mass is still fixed).

**Person walking on a boat.** A person of mass $m$ walks a distance $L$ along a boat of mass $M$ floating on still water (water resistance neglected). Let the boat move $d$ backward. The person moves $L - d$ forward relative to the ground. Keeping the centre of mass fixed:

$$m(L - d) = Md \quad\Rightarrow\quad d = \frac{mL}{M + m}.$$

**Two bodies attracting each other.** Two bodies released from rest that pull on each other (by gravity, a stretched string, or magnetism) on a smooth surface always meet **at their centre of mass**, since that point cannot move.`,
      },
      {
        kind: "example",
        id: "example-boat",
        title: "Worked example: walking on a boat",
        problem: md`A $60\ \text{kg}$ fisherman stands at one end of a $140\ \text{kg}$ boat that floats at rest on a still lake. He walks $4\ \text{m}$ toward the other end of the boat. Neglecting water resistance, how far does the boat move, and how far does the fisherman move relative to the shore?`,
        solution: md`No horizontal external force acts on the fisherman-plus-boat system, and it starts at rest, so its centre of mass stays fixed horizontally.

Let the boat move $d$ backward. Then the fisherman moves $4 - d$ forward relative to the shore. Mass-weighted displacements cancel:

$$60(4 - d) = 140\,d \quad\Rightarrow\quad 240 = 200\,d \quad\Rightarrow\quad d = 1.2\ \text{m}.$$

The boat moves $1.2\ \text{m}$ backward, and the fisherman moves $4 - 1.2 = 2.8\ \text{m}$ forward relative to the shore.

Check: $60 \times 2.8 = 168 = 140 \times 1.2$. ✓ The result does not depend on how fast or unevenly he walks; when he stops, the boat stops too.`,
      },
      {
        kind: "concept",
        id: "explosions",
        title: "Explosions in flight",
        markdown: md`When a shell bursts in mid-air, the forces of the explosion are internal. The only external force is gravity, the same as before. So **the centre of mass of the fragments continues along the original parabola**, as if nothing had happened, until some fragment hits the ground or meets another external force.

This gives a quick way to locate fragments. Suppose the fragments all land at the same time (true, for example, if the shell bursts at the top of its path and every fragment starts with zero vertical velocity). Then at the moment of landing the centre of mass is at the point where the unexploded shell would have landed:

$$m_1x_1 + m_2x_2 + \dots = M\,x_{\text{landing}}.$$

If the fragments land at different times, this simple rule does not apply once the first one strikes the ground, because the ground then exerts an external force on it.`,
      },
      {
        kind: "example",
        id: "example-explosion",
        title: "Worked example: a shell that splits at the top",
        problem: md`A shell fired from a gun on level ground would land $120\ \text{m}$ away. At the highest point of its path it explodes into two equal fragments. One fragment is left momentarily at rest and falls vertically. Where does the other fragment land? Neglect air resistance.`,
        solution: md`The highest point is at half the range, $x = 60\ \text{m}$. The fragment left at rest falls vertically and lands at $x_1 = 60\ \text{m}$.

At the top the shell's velocity is horizontal, so both fragments start with zero vertical velocity from the same height, and they land at the same instant. At that instant the centre of mass is where the shell would have landed, $x = 120\ \text{m}$:

$$\frac{m(60) + m(x_2)}{2m} = 120 \quad\Rightarrow\quad x_2 = 180\ \text{m}.$$

Check with momentum: just before the explosion the shell has horizontal velocity $v$; afterwards one half is at rest, so the other half moves at $2v$ and covers twice the remaining horizontal distance, $2 \times 60 = 120\ \text{m}$, landing at $60 + 120 = 180\ \text{m}$. ✓`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec{v}_{\text{cm}} = \sum m_i\vec{v}_i / M$, $\vec{a}_{\text{cm}} = \sum m_i\vec{a}_i / M$, and $\vec{P} = M\vec{v}_{\text{cm}}$.
- Internal forces cancel in pairs: $\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}$.
- No external force (in some direction) means $v_{\text{cm}}$ is constant (in that direction); a system at rest keeps its centre of mass fixed: $\sum m_i\Delta\vec{r}_i = 0$.
- Person walking $L$ on a boat: boat moves $\dfrac{mL}{M + m}$ backward.
- Bodies pulling on each other from rest meet at their centre of mass.
- An exploding projectile's centre of mass stays on the original parabola until a fragment lands.`,
      },
    ],
  },
  notes: md`## Motion of the centre of mass

### Kinematics
$$\vec{v}_{\text{cm}} = \frac{\sum m_i\vec{v}_i}{M}, \qquad \vec{a}_{\text{cm}} = \frac{\sum m_i\vec{a}_i}{M}$$
$$\vec{P}_{\text{total}} = M\vec{v}_{\text{cm}}$$

### Dynamics
$$\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}$$
Internal forces cancel by Newton's third law. The centre of mass moves like a particle of mass $M$ under the net external force.

### Isolated systems
- $\vec{F}_{\text{ext}} = 0 \Rightarrow \vec{v}_{\text{cm}}$ constant.
- Initially at rest $\Rightarrow \sum m_i\,\Delta\vec{r}_i = 0$ (ground-frame displacements).
- Applies component-wise: no horizontal external force means horizontal $x_{\text{cm}}$ fixed, even with vertical forces present.

### Standard results
- Person of mass $m$ walks length $L$ on a boat of mass $M$: boat moves $\dfrac{mL}{M + m}$ backward; person moves $\dfrac{ML}{M + m}$ forward (ground frame).
- Two bodies attracting each other from rest meet at their centre of mass.
- Spring-connected blocks pulled by $F$ on a smooth floor: $a_{\text{cm}} = F/(m_1 + m_2)$ whatever the spring does.

### Explosions
- The centre of mass keeps following the original trajectory until a fragment is acted on by a new external force (e.g. hits the ground).
- Burst at the top, fragments landing together: $\sum m_ix_i = M\times$(original range).
- Equal halves, one falling vertically from rest: the other lands at $\tfrac32$ of the original range.

### Common mistakes
- Using displacement relative to the boat in $\sum m_i\Delta x_i = 0$.
- Thinking internal forces (engine, muscles, explosions) move the centre of mass.
- Applying the landing rule when fragments land at different times.
- Assuming each particle moves uniformly when only the centre of mass does.`,
  practice: [
    {
      key: "centre-of-mass-and-system-of-particles-cm-motion-p1",
      subtopic: "velocity-and-acceleration",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`On a straight track, a $2\ \text{kg}$ trolley moves east at $3\ \text{m/s}$ and a $3\ \text{kg}$ trolley moves west at $2\ \text{m/s}$. What is the velocity of their centre of mass?`,
      options: [
        { id: "A", text: "zero" },
        { id: "B", text: md`$2.4\ \text{m/s}$ east` },
        { id: "C", text: md`$2.5\ \text{m/s}$ east` },
        { id: "D", text: md`$0.5\ \text{m/s}$ east` },
      ],
      correct: "A",
      hints: [
        "Velocity is signed. Take east as positive.",
        md`$v_{\text{cm}} = \dfrac{2(+3) + 3(-2)}{5}$.`,
      ],
      solution: md`Taking east as positive:

$$v_{\text{cm}} = \frac{2(3) + 3(-2)}{2 + 3} = \frac{6 - 6}{5} = 0.$$

The total momentum is zero, so the centre of mass is at rest.`,
      commonMistakes: [
        "Choosing 2.4 m/s: adding the momenta as magnitudes, ignoring direction.",
        "Choosing 2.5 m/s: taking a plain average of the speeds.",
        "Choosing 0.5 m/s: taking a plain (unweighted) average of the velocities.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-cm-motion-p2",
      subtopic: "explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A firework shell moving along a parabolic path explodes in mid-air into many fragments that fly off in different directions. Neglecting air resistance, the centre of mass of the fragments, until the first fragment hits the ground,`,
      options: [
        { id: "A", text: "stops at the point of explosion and falls vertically" },
        { id: "B", text: "continues along the original parabolic path" },
        { id: "C", text: "moves in a straight line at constant velocity" },
        { id: "D", text: "follows the path of the heaviest fragment" },
      ],
      correct: "B",
      hints: [
        "Are the explosion forces internal or external to the system of fragments?",
        md`The only external force is gravity, so $\vec{a}_{\text{cm}} = \vec{g}$ before and after the explosion.`,
      ],
      solution: md`The explosion forces are internal and cancel in pairs. The only external force on the system is the total weight $M\vec{g}$, exactly as before the explosion. So $\vec{a}_{\text{cm}} = \vec{g}$ throughout, with the same position and velocity at the instant of explosion: the centre of mass continues along the original parabola.`,
      commonMistakes: [
        "Choosing C: forgetting that gravity still acts on the fragments.",
        "Choosing D: the centre of mass depends on all the fragments, weighted by mass.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-cm-motion-p3",
      subtopic: "isolated-systems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 1.4,
      tolerance: 0.01,
      unit: "m",
      stem: md`A $70\ \text{kg}$ boatman stands at one end of a $5\ \text{m}$ long boat of mass $180\ \text{kg}$ floating at rest in still water. He walks to the other end of the boat. Neglecting water resistance, how far does the boat move relative to the water, in metres? Give your answer correct to two decimal places.`,
      hints: [
        "The horizontal position of the centre of mass of boatman + boat cannot change.",
        md`If the boat moves $d$ backward, the man moves $5 - d$ forward relative to the water. Set $70(5 - d) = 180d$.`,
      ],
      solution: md`No horizontal external force acts, and the system starts at rest, so its centre of mass stays fixed horizontally.

$$70(5 - d) = 180\,d \quad\Rightarrow\quad 350 = 250\,d \quad\Rightarrow\quad d = 1.40\ \text{m}.$$

The boat moves $1.40\ \text{m}$ backward; the boatman moves $3.60\ \text{m}$ forward relative to the water. This is $d = \dfrac{mL}{M + m} = \dfrac{70 \times 5}{250}$.`,
      commonMistakes: [
        md`Using $70 \times 5 = 180\,d$, i.e. taking the man's displacement relative to the boat as his displacement relative to the water, which gives about $1.94\ \text{m}$.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-cm-motion-p4",
      subtopic: "newtons-law-for-systems",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Two blocks of masses $2\ \text{kg}$ and $3\ \text{kg}$, connected by a light spring, rest on a smooth horizontal floor. A constant horizontal force of $10\ \text{N}$ is applied to the $2\ \text{kg}$ block, directed away from the other block. While the spring stretches and oscillates, what is the acceleration of the centre of mass of the two-block system?`,
      options: [
        { id: "A", text: md`$2\ \text{m/s}^2$ throughout` },
        { id: "B", text: md`$5\ \text{m/s}^2$ at first, decreasing as the spring stretches` },
        { id: "C", text: "It depends on the spring constant." },
        { id: "D", text: "zero, until the spring is fully stretched" },
      ],
      correct: "A",
      hints: [
        "Which forces on the two-block system are external?",
        md`Use $F_{\text{ext}} = (m_1 + m_2)a_{\text{cm}}$; the spring force is internal.`,
      ],
      solution: md`The spring force is internal to the system. Vertically, weights and normal forces balance. The only horizontal external force is $10\ \text{N}$, so

$$a_{\text{cm}} = \frac{F_{\text{ext}}}{m_1 + m_2} = \frac{10}{5} = 2\ \text{m/s}^2,$$

constant at every instant. The individual blocks have varying accelerations (the $2\ \text{kg}$ block starts at $5\ \text{m/s}^2$, the $3\ \text{kg}$ block at zero), but their mass-weighted average is always $2\ \text{m/s}^2$.`,
      commonMistakes: [
        "Choosing B: that is the initial acceleration of the 2 kg block alone, not of the centre of mass.",
        "Choosing C: the spring constant affects the relative motion of the blocks, not the motion of the centre of mass.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-cm-motion-p5",
      subtopic: "explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 250,
      unit: "m",
      stem: md`A shell fired from a gun on level ground would land $200\ \text{m}$ from the gun. At the highest point of its path it explodes into two fragments whose masses are in the ratio $1 : 4$. The lighter fragment exactly retraces its path back to the gun. How far from the gun, in metres, does the heavier fragment land? Neglect air resistance.`,
      hints: [
        md`Retracing its path means the lighter fragment's velocity just after the explosion is equal and opposite to the shell's velocity $v$ at the top.`,
        md`Both fragments start from the top with zero vertical velocity, so they land together. Use $m_1x_1 + m_2x_2 = Mx_{\text{landing}}$ with $x_1 = 0$.`,
      ],
      solution: md`Both fragments leave the top with purely horizontal velocities, so they land at the same instant, when the centre of mass is at the shell's original landing point, $200\ \text{m}$.

The lighter fragment retraces its path and lands at the gun, $x_1 = 0$. With masses $m$ and $4m$:

$$m(0) + 4m\,x_2 = 5m(200) \quad\Rightarrow\quad x_2 = 250\ \text{m}.$$

**Check with momentum.** At the top the shell (mass $5m$) moves horizontally at $v$. After the explosion the light fragment moves at $-v$, so $5mv = m(-v) + 4m\,v_2$, giving $v_2 = 1.5v$. The top is at $100\ \text{m}$; from there the heavy fragment covers $1.5 \times 100 = 150\ \text{m}$, landing at $250\ \text{m}$. ✓`,
      commonMistakes: [
        md`Assuming the lighter fragment falls vertically, which would give $\tfrac{1000 - 100}{4} = 225\ \text{m}$.`,
        md`Swapping the masses, so that the heavier fragment retraces its path.`,
      ],
    },
  ],
};
