import { md, type TopicContent } from "../../../types";

export const momentumOfSystemOfParticles: TopicContent = {
  slug: "momentum-of-system-of-particles",
  name: "Linear momentum of a system of particles",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Law of conservation of linear momentum and its applications",
    jee_advanced: "Systems of particles ... Conservation of linear momentum",
  },
  prerequisites: ["motion-of-centre-of-mass"],
  subtopics: [
    { slug: "conservation", name: "Conservation of linear momentum" },
    { slug: "impulse", name: "Impulse and average force" },
    { slug: "recoil-and-explosions", name: "Recoil, explosions and relative velocity" },
    { slug: "variable-mass", name: "Variable mass: conveyor belts and rockets" },
  ],
  objectives: [
    "Derive dP/dt = F_ext for a system and state when linear momentum is conserved, including conservation along a single direction.",
    "Solve recoil and explosion problems, including how kinetic energy is shared between fragments.",
    "Apply the impulse–momentum theorem to find average forces in short impacts.",
    "Calculate the extra force and power needed for variable-mass systems such as conveyor belts, and the thrust of a rocket.",
  ],
  misconceptions: [
    "Thinking momentum is conserved only when no forces act at all: internal forces never change the total momentum; only the net external force matters, and momentum can be conserved along one direction alone.",
    "Expecting the heavier fragment of an explosion to carry more kinetic energy: with equal and opposite momenta, the lighter fragment gets more, in the ratio of the masses inverted.",
    "Treating a speed given 'relative to the cart' as a ground-frame velocity in the momentum equation.",
    "Assuming the power needed to drive a conveyor belt that receives sand equals the rate of increase of kinetic energy: it is twice that, because half the energy is lost while the sand is brought up to speed.",
  ],
  keyFormulas: [
    { latex: String.raw`\frac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}`, description: "Newton's second law for a system; P is conserved when F_ext = 0" },
    { latex: String.raw`\vec{J} = \int \vec{F}\,dt = \Delta\vec{p} = \vec{F}_{\text{avg}}\,\Delta t`, description: "Impulse–momentum theorem" },
    { latex: String.raw`\frac{K_1}{K_2} = \frac{m_2}{m_1}`, description: "Kinetic energies of two fragments from a body at rest (equal and opposite momenta)" },
    { latex: String.raw`F = v\,\frac{dm}{dt}`, description: "Extra force to keep a belt at speed v while mass lands on it at rate dm/dt" },
    { latex: String.raw`F_{\text{thrust}} = u\,\frac{dm}{dt}`, description: "Rocket thrust; u is the exhaust speed relative to the rocket" },
    { latex: String.raw`v = u\ln\frac{m_0}{m}`, description: "Rocket speed from rest in free space after its mass falls from m₀ to m" },
  ],
  lesson: {
    title: "Linear Momentum of a System of Particles",
    overview: md`A rifle kicks back when fired, a boat drifts away as you jump ashore, and a rocket accelerates in empty space with nothing to push against. Each is explained by one law: the total momentum of a system changes only when a net external force acts on it. This lesson develops that law from the motion of the centre of mass, connects it to impulse, applies it to recoil and explosions, and extends it to systems whose mass changes, such as conveyor belts and rockets.`,
    sections: [
      {
        kind: "concept",
        id: "conservation",
        title: "The momentum of a system and when it is conserved",
        markdown: md`The total linear momentum of a system is the vector sum of the momenta of its particles, and it equals the total mass times the velocity of the centre of mass:

$$\vec{P} = \sum m_i\vec{v}_i = M\vec{v}_{\text{cm}}.$$

Differentiating and using $\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}$:

$$\frac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}.$$

Internal forces come in equal and opposite pairs and cancel, so they cannot change the total momentum. This gives the **law of conservation of linear momentum**:

> If the net external force on a system is zero, its total linear momentum stays constant.

Points that matter in problems:

- **Component-wise.** If the external force has no component along some direction, momentum along that direction is conserved even if it is not conserved in other directions. A person jumping horizontally off a boat: gravity and buoyancy are vertical, so horizontal momentum is conserved.
- **Short impacts.** During a collision or explosion lasting a very short time, ordinary external forces such as gravity or friction deliver negligible impulse, so momentum is conserved across the event to a very good approximation.
- **Choose the system** to include every body that pushes on another (gun and bullet; person and boat), so that those forces are internal.`,
      },
      {
        kind: "concept",
        id: "impulse",
        title: "Impulse and average force",
        markdown: md`Integrating $\dfrac{d\vec{p}}{dt} = \vec{F}$ over a time interval gives the **impulse–momentum theorem** for a body:

$$\vec{J} = \int_{t_1}^{t_2} \vec{F}\,dt = \vec{p}_2 - \vec{p}_1.$$

The impulse $\vec{J}$ is the area under the force–time graph; its unit is $\text{N s} = \text{kg m/s}$. If the impact lasts $\Delta t$, the **average force** is

$$\vec{F}_{\text{avg}} = \frac{\Delta\vec{p}}{\Delta t}.$$

**Direction matters.** A cricket ball of mass $0.15\ \text{kg}$ arriving at $20\ \text{m/s}$ and hit straight back at $30\ \text{m/s}$ has $|\Delta p| = 0.15 \times (30 + 20) = 7.5\ \text{N s}$, not $0.15 \times 10$.

**Why fielders draw their hands back.** For a given change in momentum, a longer contact time means a smaller average force. Catching a ball while moving the hands backward, landing on sand rather than concrete, crumple zones and airbags in cars: all spread the same impulse over a longer time.

**Impulsive forces.** Forces that are very large for a very short time (a bat on a ball, a string jerked taut) are called impulsive. During such an event, finite forces like gravity contribute negligible impulse and can be ignored.`,
      },
      {
        kind: "concept",
        id: "recoil-and-explosions",
        title: "Recoil and explosions",
        markdown: md`A system **at rest** that splits into two parts, with no external force, must keep zero total momentum:

$$m_1\vec{v}_1 + m_2\vec{v}_2 = 0 \quad\Rightarrow\quad \vec{v}_2 = -\frac{m_1}{m_2}\vec{v}_1.$$

The parts fly apart in opposite directions with **equal magnitudes of momentum** $p$. Their kinetic energies are $K = p^2/2m$, so

$$\frac{K_1}{K_2} = \frac{m_2}{m_1}:$$

**the lighter part carries more kinetic energy.** That is why a bullet is deadly while the rifle's recoil is only a push on the shoulder.

**Three fragments.** If a body at rest bursts into three pieces, their momenta must add to zero, so the three momentum vectors form a closed triangle and lie in one plane. Given two of the momenta, the third is minus their vector sum.

**Relative velocities.** Many problems give a speed relative to a moving part ("a man jumps off with $3\ \text{m/s}$ relative to the cart"). Convert to ground-frame velocities before writing momentum conservation: if the cart's final velocity is $V$, a velocity $u$ relative to the cart is $V + u$ relative to the ground.`,
      },
      {
        kind: "example",
        id: "example-rifle",
        title: "Worked example: rifle recoil",
        problem: md`A $4\ \text{kg}$ rifle fires a $20\ \text{g}$ bullet horizontally with a muzzle speed of $400\ \text{m/s}$. Find (a) the recoil speed of the rifle and (b) the kinetic energies of the bullet and the rifle. Treat the rifle as free to recoil.`,
        solution: md`**(a)** Rifle and bullet start at rest, and the explosion forces are internal:

$$0 = (0.02)(400) + 4V \quad\Rightarrow\quad V = -\frac{8}{4} = -2\ \text{m/s}.$$

The rifle recoils at $2\ \text{m/s}$ opposite to the bullet.

**(b)**

$$K_{\text{bullet}} = \tfrac12 (0.02)(400)^2 = 1600\ \text{J}, \qquad K_{\text{rifle}} = \tfrac12 (4)(2)^2 = 8\ \text{J}.$$

The ratio $1600 : 8 = 200 : 1$ equals the inverse mass ratio $4 : 0.02$. Both have the same magnitude of momentum, $8\ \text{kg m/s}$, but the light bullet takes almost all the energy.`,
      },
      {
        kind: "check",
        id: "check-explosion-ke",
        title: "Quick check",
        prompt: md`A stationary bomb explodes into two fragments of masses $1\ \text{kg}$ and $2\ \text{kg}$. What is the ratio of their kinetic energies, $K_{1\,\text{kg}} : K_{2\,\text{kg}}$?`,
        options: [
          { id: "A", text: md`$1 : 2$` },
          { id: "B", text: md`$2 : 1$` },
          { id: "C", text: md`$1 : 4$` },
          { id: "D", text: md`$1 : 1$` },
        ],
        correctOptionId: "B",
        explanation: md`The fragments have equal and opposite momenta. With $K = p^2/2m$ and the same $p$, $K \propto 1/m$, so $K_{1\,\text{kg}} : K_{2\,\text{kg}} = 2 : 1$. The lighter fragment moves twice as fast and carries twice the kinetic energy.`,
      },
      {
        kind: "example",
        id: "example-jump-off-cart",
        title: "Worked example: jumping off a cart",
        problem: md`A $60\ \text{kg}$ boy stands on a $120\ \text{kg}$ cart at rest on a smooth horizontal track. He runs along the cart and jumps off the front end horizontally with a speed of $3\ \text{m/s}$ relative to the cart. Find the velocities of the boy and the cart relative to the ground just after he leaves.`,
        solution: md`Take the boy's direction of jump as positive. Let the cart's velocity after the jump be $V$ and the boy's be $v$ (both relative to the ground). The relative speed gives

$$v - V = 3.$$

No horizontal external force acts on boy + cart, and the system starts at rest:

$$60v + 120V = 0 \quad\Rightarrow\quad v = -2V.$$

Substituting: $-2V - V = 3$, so $V = -1\ \text{m/s}$ and $v = 2\ \text{m/s}$.

The boy moves forward at $2\ \text{m/s}$ and the cart moves backward at $1\ \text{m/s}$. Writing $60 \times 3 + 120V = 0$, as if $3\ \text{m/s}$ were the boy's ground velocity, would wrongly give $V = -1.5\ \text{m/s}$.`,
      },
      {
        kind: "concept",
        id: "variable-mass",
        title: "Systems that gain or lose mass",
        markdown: md`**Conveyor belt.** Sand falls vertically at a steady rate $\dfrac{dm}{dt}$ onto a belt moving horizontally at constant speed $v$. Each second, mass $\dfrac{dm}{dt}$ must be given horizontal momentum $v\,\dfrac{dm}{dt}$, so the motor must apply an extra force

$$F = v\,\frac{dm}{dt}.$$

The power needed is $P = Fv = v^2\dfrac{dm}{dt}$, but the sand's kinetic energy increases only at the rate $\tfrac12 v^2\dfrac{dm}{dt}$. **Half the power is dissipated** as heat by friction while each grain slips before it reaches the belt's speed.

**Rocket.** A rocket ejects exhaust gas at speed $u$ relative to itself, at a mass rate $\left|\dfrac{dm}{dt}\right|$. The gas gains backward momentum, so the rocket gets a forward **thrust**

$$F_{\text{thrust}} = u\left|\frac{dm}{dt}\right|.$$

To lift off vertically, the thrust must exceed the weight: $u\left|\dfrac{dm}{dt}\right| - mg = ma$. In free space, integrating $m\,dv = -u\,dm$ from mass $m_0$ to $m$ gives the rocket equation

$$v = u\ln\frac{m_0}{m}.$$

**Leaking cart.** If sand leaks **vertically downward relative to a cart** moving on a smooth track, each grain leaves with the cart's own horizontal velocity, carrying away its own momentum. No horizontal force acts on the remaining cart, so its speed does not change.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec{P} = M\vec{v}_{\text{cm}}$ and $\dfrac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}$; momentum is conserved (in any direction) when the external force (in that direction) is zero.
- Impulse $\vec{J} = \int\vec{F}\,dt = \Delta\vec{p}$; average force $= \Delta p / \Delta t$; reversing direction adds the speeds.
- A body at rest splitting in two: equal and opposite momenta; $K_1/K_2 = m_2/m_1$.
- Convert relative speeds to ground-frame velocities before conserving momentum.
- Conveyor: $F = v\,dm/dt$, $P = v^2\,dm/dt$ (half lost as heat).
- Rocket: thrust $u\,|dm/dt|$; in free space $v = u\ln(m_0/m)$.`,
      },
    ],
  },
  notes: md`## Linear momentum of a system of particles

### Law
$$\vec{P} = \sum m_i\vec{v}_i = M\vec{v}_{\text{cm}}, \qquad \frac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}$$
- $\vec{F}_{\text{ext}} = 0 \Rightarrow \vec{P}$ constant. Internal forces never change $\vec{P}$.
- Holds component-wise: no external force along $x$ means $P_x$ is conserved.
- Across short impacts and explosions, finite external forces (gravity, friction) are negligible.

### Impulse
$$\vec{J} = \int \vec{F}\,dt = \Delta\vec{p}, \qquad F_{\text{avg}} = \frac{\Delta p}{\Delta t}$$
Unit N s. Area under the $F$–$t$ graph. Rebound: $|\Delta p| = m(v_1 + v_2)$.

### Recoil and explosions (from rest)
- Two parts: $m_1\vec{v}_1 = -m_2\vec{v}_2$; $\dfrac{K_1}{K_2} = \dfrac{m_2}{m_1}$.
- Gun of mass $M$, bullet $m$ at $v$: recoil $V = mv/M$.
- Three fragments: momenta form a closed triangle (coplanar).
- Machine gun firing $n$ bullets per second: force to hold it $= nmv$.

### Relative velocity
Velocity $u$ relative to a body moving at $V$ (just after separation) is $V + u$ relative to the ground. Write momentum in the ground frame.

### Variable mass
- Conveyor receiving mass at rate $\mu$: $F = \mu v$, $P = \mu v^2$, rate of KE gain $\tfrac12\mu v^2$.
- Rocket thrust: $F = u\,|dm/dt|$. Vertical launch: $u\,|dm/dt| - mg = ma$.
- Free space: $v = u\ln(m_0/m)$.
- Sand leaking vertically (relative to the cart) from a cart on a smooth track: cart speed unchanged.

### Common mistakes
- Using speeds instead of velocities (signs) in momentum sums.
- Using relative velocities directly in the momentum equation.
- Assuming fragments share kinetic energy equally.
- Forgetting the change of direction when computing impulse.`,
  practice: [
    {
      key: "centre-of-mass-and-system-of-particles-momentum-p1",
      subtopic: "recoil-and-explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A bomb at rest explodes into two fragments of masses $1\ \text{kg}$ and $3\ \text{kg}$. The $1\ \text{kg}$ fragment moves off at $12\ \text{m/s}$. What is the kinetic energy of the $3\ \text{kg}$ fragment?`,
      options: [
        { id: "A", text: md`$24\ \text{J}$` },
        { id: "B", text: md`$48\ \text{J}$` },
        { id: "C", text: md`$72\ \text{J}$` },
        { id: "D", text: md`$216\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        "The total momentum is zero before and after the explosion.",
        md`$3v = 1 \times 12$, so $v = 4\ \text{m/s}$.`,
      ],
      solution: md`Momentum conservation: $1 \times 12 = 3v$, so the $3\ \text{kg}$ fragment moves at $4\ \text{m/s}$ in the opposite direction.

$$K = \tfrac12 (3)(4)^2 = 24\ \text{J}.$$

Check with $K_1/K_2 = m_2/m_1$: the $1\ \text{kg}$ fragment has $\tfrac12(1)(144) = 72\ \text{J}$, which is $3$ times $24\ \text{J}$. ✓`,
      commonMistakes: [
        "Choosing 72 J: assuming the fragments share the energy equally.",
        "Choosing 216 J: assuming both fragments move at 12 m/s.",
        md`Choosing 48 J: forgetting the factor $\tfrac12$.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-momentum-p2",
      subtopic: "impulse",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A cricket ball of mass $150\ \text{g}$ moving horizontally at $20\ \text{m/s}$ is hit straight back along its path at $30\ \text{m/s}$. The bat is in contact with the ball for $5\ \text{ms}$. What is the average force exerted by the bat on the ball?`,
      options: [
        { id: "A", text: md`$1500\ \text{N}$` },
        { id: "B", text: md`$300\ \text{N}$` },
        { id: "C", text: md`$750\ \text{N}$` },
        { id: "D", text: md`$7.5\ \text{N}$` },
      ],
      correct: "A",
      hints: [
        "The ball reverses direction, so the change in velocity is the sum of the two speeds.",
        md`$\Delta p = 0.15 \times (30 + 20)$; divide by $\Delta t = 0.005\ \text{s}$.`,
      ],
      solution: md`Taking the direction of the hit as positive, $\Delta p = 0.15 \times 30 - 0.15 \times (-20) = 7.5\ \text{N s}$.

$$F_{\text{avg}} = \frac{\Delta p}{\Delta t} = \frac{7.5}{0.005} = 1500\ \text{N}.$$

That is about a thousand times the ball's weight.`,
      commonMistakes: [
        md`Choosing 300 N: subtracting the speeds ($30 - 20$), ignoring the reversal of direction.`,
        "Choosing 7.5 N: that is the impulse in N s, not divided by the contact time.",
        md`Choosing 750 N: taking the contact time as $10\ \text{ms}$, i.e. a slip in converting milliseconds.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-momentum-p3",
      subtopic: "recoil-and-explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 11,
      unit: "m/s",
      stem: md`A $50\ \text{kg}$ man stands on a $200\ \text{kg}$ trolley that moves at $10\ \text{m/s}$ along a smooth straight track. He runs toward the rear of the trolley and jumps off the rear end with a horizontal velocity of $5\ \text{m/s}$ backward relative to the trolley. Find the speed of the trolley, in m/s, just after he jumps off.`,
      hints: [
        "Horizontal momentum of man + trolley is conserved (the track is smooth).",
        md`If the trolley's final velocity is $V$, the man's ground velocity is $V - 5$. Then $250 \times 10 = 200V + 50(V - 5)$.`,
      ],
      solution: md`Take the direction of motion as positive. Let the trolley's velocity just after the jump be $V$; the man's velocity relative to the ground is then $V - 5$.

$$250 \times 10 = 200V + 50(V - 5) \quad\Rightarrow\quad 2500 = 250V - 250 \quad\Rightarrow\quad V = 11\ \text{m/s}.$$

The man leaves with ground velocity $11 - 5 = 6\ \text{m/s}$, still moving forward. Check: $200 \times 11 + 50 \times 6 = 2500$. ✓`,
      commonMistakes: [
        md`Using $-5\ \text{m/s}$ as the man's ground velocity: $2500 = 200V - 250$, giving $V = 13.75\ \text{m/s}$.`,
        md`Using $10 - 5 = 5\ \text{m/s}$ (relative to the trolley's *initial* velocity), giving $V = 11.25\ \text{m/s}$.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-momentum-p4",
      subtopic: "variable-mass",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Sand falls vertically at a steady rate of $2\ \text{kg/s}$ onto a horizontal conveyor belt that is kept moving at a constant $3\ \text{m/s}$. What extra force and what extra power must the motor supply to keep the belt moving at constant speed?`,
      options: [
        { id: "A", text: md`$6\ \text{N}$ and $9\ \text{W}$` },
        { id: "B", text: md`$6\ \text{N}$ and $18\ \text{W}$` },
        { id: "C", text: md`$3\ \text{N}$ and $9\ \text{W}$` },
        { id: "D", text: md`$12\ \text{N}$ and $36\ \text{W}$` },
      ],
      correct: "B",
      hints: [
        md`Each second, $2\ \text{kg}$ of sand must be given horizontal momentum $2 \times 3\ \text{kg m/s}$.`,
        md`Force $F = v\,\dfrac{dm}{dt}$; power $P = Fv$.`,
      ],
      solution: md`The sand arrives with no horizontal velocity and must be brought to $3\ \text{m/s}$:

$$F = v\,\frac{dm}{dt} = 3 \times 2 = 6\ \text{N}, \qquad P = Fv = 6 \times 3 = 18\ \text{W}.$$

The sand's kinetic energy grows at only $\tfrac12 v^2\dfrac{dm}{dt} = \tfrac12 \times 9 \times 2 = 9\ \text{W}$; the other $9\ \text{W}$ is dissipated as heat by friction while the sand slips on the belt.`,
      commonMistakes: [
        md`Choosing A: equating the power to the rate of gain of kinetic energy, $\tfrac12 v^2\,dm/dt$.`,
        md`Choosing D: using $2v\,dm/dt$ for the force.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-momentum-p5",
      subtopic: "recoil-and-explosions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 236,
      unit: "J",
      stem: md`A body of mass $5\ \text{kg}$ at rest in free space explodes into three pieces. A $1\ \text{kg}$ piece moves along the $+x$ direction at $12\ \text{m/s}$, and a $2\ \text{kg}$ piece moves along the $+y$ direction at $8\ \text{m/s}$. Find the total kinetic energy released in the explosion, in joules.`,
      hints: [
        "The total momentum is zero, so the third piece's momentum is minus the vector sum of the other two.",
        md`The third piece has mass $2\ \text{kg}$ and momentum $(-12, -16)\ \text{kg m/s}$.`,
      ],
      solution: md`The third piece has mass $5 - 1 - 2 = 2\ \text{kg}$. Momentum conservation:

$$\vec{p}_3 = -(\vec{p}_1 + \vec{p}_2) = -(12\,\hat{i} + 16\,\hat{j})\ \text{kg m/s}, \qquad |\vec{p}_3| = 20\ \text{kg m/s}.$$

Its speed is $20/2 = 10\ \text{m/s}$. Total kinetic energy (all of it released by the explosion, since the body was at rest):

$$K = \tfrac12(1)(12)^2 + \tfrac12(2)(8)^2 + \tfrac12(2)(10)^2 = 72 + 64 + 100 = 236\ \text{J}.$$`,
      commonMistakes: [
        md`Adding the momentum magnitudes $12 + 16 = 28$ instead of combining them as vectors, giving $14\ \text{m/s}$ and $196\ \text{J}$ for the third piece.`,
        "Forgetting the kinetic energy of the third piece.",
      ],
    },
  ],
};
