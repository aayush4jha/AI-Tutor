import { md, type TopicContent } from "../../../types";

export const angularMomentumAndConservation: TopicContent = {
  slug: "angular-momentum-and-conservation",
  name: "Angular momentum and its conservation",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "angular momentum, conservation of angular momentum and its applications",
    jee_advanced: "Angular momentum ... Conservation of angular momentum",
  },
  prerequisites: ["basic-concepts-of-rotation", "torque"],
  subtopics: [
    { slug: "particle-angular-momentum", name: "Angular momentum of a particle" },
    { slug: "rigid-body-angular-momentum", name: "Angular momentum of a rotating body" },
    { slug: "torque-and-angular-momentum", name: "Torque as the rate of change of angular momentum" },
    { slug: "conservation", name: "Conservation of angular momentum and its applications" },
  ],
  objectives: [
    "Calculate the angular momentum of a particle about a point using the cross product or the moment arm.",
    "Derive the relation between net external torque and the rate of change of angular momentum for a particle and a system.",
    "Apply conservation of angular momentum to spinning skaters, rotating platforms and bodies that join a rotating system.",
    "Explain why kinetic energy can change when angular momentum is conserved, and calculate the change.",
  ],
  misconceptions: [
    "Believing a particle moving in a straight line has no angular momentum: about any point not on its line, $L = mvr_\\perp$.",
    "Assuming that when angular momentum is conserved, kinetic energy is conserved too: a skater pulling in her arms keeps $L$ but gains kinetic energy.",
    "Thinking angular momentum is conserved whenever the net force is zero: the condition is zero net external torque (a couple has zero force but non-zero torque).",
    "Believing internal forces (a person walking on a turntable) can change the total angular momentum of the system: they only redistribute it.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{L} = \vec{r} \times \vec{p}`, description: "Angular momentum of a particle about the origin of r" },
    { latex: String.raw`L = mvr_\perp = mvr\sin\theta`, description: "Magnitude of a particle's angular momentum (r⊥ = perpendicular distance to the line of motion)" },
    { latex: String.raw`L = I\omega`, description: "Angular momentum of a rigid body about its fixed axis" },
    { latex: String.raw`\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}`, description: "Rotational form of Newton's second law" },
    { latex: String.raw`I_1\omega_1 = I_2\omega_2`, description: "Conservation of angular momentum about a fixed axis when the external torque is zero" },
    { latex: String.raw`K = \frac{L^2}{2I}`, description: "Rotational kinetic energy in terms of angular momentum" },
  ],
  lesson: {
    title: "Angular Momentum and Its Conservation",
    overview: md`Linear momentum tells you how hard it is to stop a moving body; angular momentum plays the same role for turning. A spinning top stays upright, a figure skater spins faster as she pulls her arms in, and a diver tucks to complete somersaults, all because angular momentum is conserved when no external torque acts. In this lesson you will define angular momentum for a particle and for a rigid body, show that torque is its rate of change, and use its conservation to solve problems that would be hopeless with forces alone.`,
    sections: [
      {
        kind: "concept",
        id: "particle-angular-momentum",
        title: "Angular momentum of a particle",
        markdown: md`The **angular momentum** of a particle of momentum $\vec{p} = m\vec{v}$ about a point O is

$$\vec{L} = \vec{r} \times \vec{p},$$

where $\vec{r}$ is the position of the particle measured from O. It is the "moment of momentum", built exactly as torque is the moment of force. Its magnitude is

$$L = rp\sin\theta = mvr_\perp,$$

where $r_\perp$ is the perpendicular distance from O to the **line of motion**. Its SI unit is $\text{kg m}^2/\text{s}$ (equivalently J s). Its direction follows the right-hand rule, perpendicular to both $\vec{r}$ and $\vec{v}$.

Two cases come up again and again.

- **Straight-line motion.** A particle moving with constant velocity along a line at perpendicular distance $d$ from O has $L = mvd$, and this stays **constant** as it moves (both $v$ and $d$ are fixed). A particle has angular momentum even if it does not "go round" O. It is zero only about points on its line of motion.
- **Circular motion.** For a particle moving in a circle of radius $r$ about the centre O, $\vec{v} \perp \vec{r}$, so $L = mvr = mr^2\omega$, directed along the axis of the circle.

Like torque, angular momentum depends on the chosen point. Always say "about which point".`,
      },
      {
        kind: "concept",
        id: "rigid-body-angular-momentum",
        title: "Angular momentum of a rotating rigid body",
        markdown: md`Consider a rigid body rotating with angular velocity $\omega$ about a fixed axis. A particle of mass $m_i$ at perpendicular distance $r_i$ from the axis moves in a circle with speed $v_i = \omega r_i$. Its angular momentum about the axis is $m_i v_i r_i = m_i r_i^2\omega$. Adding over all particles (all have the same $\omega$):

$$L = \left(\sum_i m_i r_i^2\right)\omega = I\omega.$$

The quantity $I = \sum m_i r_i^2$ is the **moment of inertia** of the body about the axis. It is studied in detail in the next topics; for now it is enough that it depends on how far the mass lies from the axis, and that for a single particle at distance $r$, $I = mr^2$.

The rotational kinetic energy follows the same way:

$$K = \sum \tfrac{1}{2}m_i(\omega r_i)^2 = \tfrac{1}{2}I\omega^2 = \frac{L^2}{2I}.$$

Compare $p = mv$ and $K = p^2/2m$: $I$ plays the role of mass, $\omega$ the role of velocity.

(For a body that is symmetric about the axis, $\vec{L} = I\vec{\omega}$ points along the axis. For a lopsided body, $\vec{L}$ can have a component perpendicular to the axis, which the bearings must handle; in JEE problems the component along the axis, $I\omega$, is what matters.)`,
      },
      {
        kind: "concept",
        id: "torque-rate-of-change",
        title: "Torque is the rate of change of angular momentum",
        markdown: md`Differentiate $\vec{L} = \vec{r} \times \vec{p}$ for a particle:

$$\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times \vec{p} + \vec{r} \times \frac{d\vec{p}}{dt} = \vec{v} \times m\vec{v} + \vec{r} \times \vec{F}.$$

The first term is zero because $\vec{v}$ is parallel to itself. So

$$\vec{\tau} = \frac{d\vec{L}}{dt},$$

the rotational form of $\vec{F} = d\vec{p}/dt$, with both sides taken about the same fixed point.

For a **system** of particles, add the equations. The internal forces come in equal and opposite pairs along the line joining the two particles, so their torques cancel in pairs. Only external torques survive:

$$\vec{\tau}_{\text{ext}} = \frac{d\vec{L}_{\text{total}}}{dt}.$$

For a rigid body about a fixed axis with constant $I$, this becomes $\tau = I\,d\omega/dt = I\alpha$, the rotational second law used in later topics. Integrating over time gives the **angular impulse**: $\int \tau\,dt = \Delta L$.`,
      },
      {
        kind: "concept",
        id: "conservation",
        title: "Conservation of angular momentum",
        markdown: md`If the net external torque on a system about a point (or axis) is zero, then $d\vec{L}/dt = 0$:

$$\vec{\tau}_{\text{ext}} = 0 \quad\Rightarrow\quad \vec{L} = \text{constant}.$$

For a body (or system) rotating about a fixed axis whose moment of inertia can change:

$$I_1\omega_1 = I_2\omega_2.$$

**When is the torque zero?** Not just when there are no forces. Gravity on a rotating platform acts parallel to a vertical axis, and the axle's reaction passes through the axis, so neither has torque about it. A central force (always along $\vec{r}$) has zero torque about the centre, which is why a planet's angular momentum about the Sun is conserved.

**Applications.**

- *Skater or ballet dancer.* Pulling the arms in reduces $I$, so $\omega$ increases.
- *Diver or gymnast.* Tucking reduces $I$ for fast somersaults; stretching out before entry slows the spin.
- *Person on a turntable.* Walking inward, or pulling in dumbbells, speeds up the platform.
- *Bodies joining.* A child jumping onto a merry-go-round, or a second disc dropped onto a spinning one: $L$ before equals $L$ after.

**Energy is a separate question.** Since $K = L^2/2I$, with $L$ fixed:

$$\frac{K_2}{K_1} = \frac{I_1}{I_2}.$$

When $I$ decreases, $K$ **increases**; the extra energy comes from the work done by the skater's muscles pulling her arms in. When bodies join and move together (like a perfectly inelastic collision), $K$ decreases and energy is lost to heat. Conservation of $L$ never by itself implies conservation of $K$.`,
      },
      {
        kind: "example",
        id: "example-skater",
        title: "Worked example: a skater pulls her arms in",
        problem: md`A figure skater spins on ice at $2.0\ \text{rev/s}$ with her arms outstretched. Her moment of inertia is then $4.0\ \text{kg m}^2$. She pulls her arms in, reducing her moment of inertia to $1.6\ \text{kg m}^2$. Ignoring friction from the ice, find (a) her new rate of spin, (b) her kinetic energy before and after, and (c) the work she does.`,
        solution: md`The ice exerts a vertical normal force and her weight is vertical; both act along the spin axis, and friction is neglected, so the external torque about the vertical axis is zero and $L$ is conserved.

**(a)** $I_1\omega_1 = I_2\omega_2$. Since $\omega \propto$ rev/s, work in rev/s directly:

$$f_2 = \frac{I_1}{I_2}f_1 = \frac{4.0}{1.6} \times 2.0 = 5.0\ \text{rev/s}.$$

**(b)** In rad/s: $\omega_1 = 2\pi(2.0) = 4\pi\ \text{rad/s}$ and $\omega_2 = 10\pi\ \text{rad/s}$.

$$K_1 = \tfrac{1}{2}(4.0)(4\pi)^2 = 32\pi^2 \approx 316\ \text{J},$$

$$K_2 = \tfrac{1}{2}(1.6)(10\pi)^2 = 80\pi^2 \approx 790\ \text{J}.$$

The ratio $K_2/K_1 = 2.5 = I_1/I_2$, as expected from $K = L^2/2I$.

**(c)** The kinetic energy rose by $48\pi^2 \approx 474\ \text{J}$. This is the work her muscles do pulling her arms inward against their tendency to fly outward.`,
      },
      {
        kind: "example",
        id: "example-merry-go-round",
        title: "Worked example: a child jumps onto a merry-go-round",
        problem: md`A playground merry-go-round is a platform of radius $2.0\ \text{m}$ with moment of inertia $250\ \text{kg m}^2$ about its vertical axle. It is at rest. A child of mass $30\ \text{kg}$ runs at $4.0\ \text{m/s}$ along a line tangent to the rim and jumps on at the edge. Find the angular velocity of the platform and child just afterwards, and the kinetic energy lost.`,
        solution: md`During the brief landing, the forces between child and platform are internal to the (child + platform) system. The axle force passes through the axis and gravity is parallel to it, so the angular momentum about the axle is conserved.

**Before:** the platform has $L = 0$. The child moves along a tangent, at perpendicular distance $R = 2.0\ \text{m}$ from the axle:

$$L = mvR = 30 \times 4.0 \times 2.0 = 240\ \text{kg m}^2/\text{s}.$$

**After:** the child is a point mass at $R$, adding $mR^2 = 30 \times 4 = 120\ \text{kg m}^2$:

$$I_{\text{total}} = 250 + 120 = 370\ \text{kg m}^2,\qquad \omega = \frac{240}{370} \approx 0.65\ \text{rad/s}.$$

**Energy:** before, $\tfrac{1}{2}(30)(4.0)^2 = 240\ \text{J}$; after, $\dfrac{L^2}{2I} = \dfrac{240^2}{2 \times 370} \approx 77.8\ \text{J}$. About $162\ \text{J}$ is lost as heat and sound in the landing, like a perfectly inelastic collision. (Linear momentum is **not** conserved: the axle pushes on the platform during the landing.)`,
      },
      {
        kind: "check",
        id: "check-skater",
        title: "Concept check",
        prompt: md`A skater spinning freely on frictionless ice pulls her arms in. Which statement is correct?`,
        options: [
          { id: "A", text: "Her angular momentum increases and her kinetic energy stays the same." },
          { id: "B", text: "Her angular momentum stays the same and her kinetic energy increases." },
          { id: "C", text: "Both her angular momentum and her kinetic energy stay the same." },
          { id: "D", text: "Her angular momentum decreases and her kinetic energy increases." },
        ],
        correctOptionId: "B",
        explanation: md`No external torque acts about the spin axis, so $L = I\omega$ is constant. Her $I$ falls, so $\omega$ rises, and $K = L^2/2I$ rises. The extra kinetic energy is supplied by the work her muscles do in pulling her arms in.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Particle: $\vec{L} = \vec{r} \times \vec{p}$, $L = mvr_\perp$. Straight-line motion still has $L$ about points off the line, and it is constant if no force acts.
- Rigid body about a fixed axis: $L = I\omega$ with $I = \sum m_i r_i^2$; $K = \tfrac12 I\omega^2 = L^2/2I$.
- $\vec{\tau}_{\text{ext}} = d\vec{L}/dt$; internal torques cancel. Angular impulse $\int\tau\,dt = \Delta L$.
- Zero external torque about an axis means $I_1\omega_1 = I_2\omega_2$. Check which forces have torque about the axis you choose.
- With $L$ conserved, $K_2/K_1 = I_1/I_2$. Kinetic energy rises when $I$ falls (work done internally) and falls when bodies join.`,
      },
    ],
  },
  notes: md`## Angular momentum and its conservation

### Particle
$$\vec{L} = \vec{r} \times \vec{p} = m(\vec{r} \times \vec{v})$$
Magnitude $L = mvr\sin\theta = mvr_\perp$ ($r_\perp$ = perpendicular distance from the point to the line of motion). Unit $\text{kg m}^2/\text{s}$ = J s.
- Uniform straight-line motion: $L = mvd$, constant about any fixed point.
- Circular motion about the centre: $L = mvr = mr^2\omega$.
- In components (in-plane): $L_z = m(xv_y - yv_x)$.

### Rigid body about a fixed axis
$$L = I\omega,\qquad I = \sum m_i r_i^2,\qquad K = \tfrac12 I\omega^2 = \frac{L^2}{2I}$$

### Torque and angular momentum
$$\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}\qquad\Rightarrow\qquad \int \tau\,dt = \Delta L\ (\text{angular impulse})$$
Both sides about the **same fixed point** (or the centre of mass). Internal torques cancel.

### Conservation
If $\tau_{\text{ext}} = 0$ about an axis: $L = I\omega$ is constant, so $I_1\omega_1 = I_2\omega_2$.
- Forces parallel to the axis or passing through it have no torque about it.
- Central forces conserve $L$ about the centre (planets, a ball on a string pulled through a hole).

### Energy with $L$ conserved
$$\frac{K_2}{K_1} = \frac{I_1}{I_2}$$
- $I$ decreases → $K$ increases (internal work, e.g. muscles).
- Bodies join and rotate together → $K$ decreases (inelastic).
- Two coaxial discs coupled: $\omega = \dfrac{I_1\omega_1 + I_2\omega_2}{I_1 + I_2}$ (signs for opposite senses); energy lost $= \dfrac{I_1 I_2}{2(I_1 + I_2)}(\omega_1 - \omega_2)^2$.

### Common mistakes
- Saying a particle moving in a straight line has no angular momentum.
- Assuming $K$ is conserved because $L$ is.
- Conserving linear momentum when an axle or pivot acts on the body.
- Mixing reference points between "before" and "after".`,
  practice: [
    {
      key: "rotational-motion-of-rigid-bodies-angmom-p1",
      subtopic: "particle-angular-momentum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A particle of mass $0.50\ \text{kg}$ moves with a constant velocity of $4.0\ \text{m/s}$ in the $+x$ direction along the line $y = 3.0\ \text{m}$ (in the $xy$-plane). What is the magnitude of its angular momentum about the origin when it is at $x = 5.0\ \text{m}$?`,
      options: [
        { id: "A", text: md`$6.0\ \text{kg m}^2/\text{s}$` },
        { id: "B", text: md`$11.7\ \text{kg m}^2/\text{s}$` },
        { id: "C", text: md`$0$, because the particle moves in a straight line` },
        { id: "D", text: md`$10.0\ \text{kg m}^2/\text{s}$` },
      ],
      correct: "A",
      hints: [
        md`Use $L = mvr_\perp$, where $r_\perp$ is the perpendicular distance from the origin to the line of motion.`,
        md`The line of motion is $y = 3.0\ \text{m}$. How far is it from the origin?`,
      ],
      solution: md`The perpendicular distance from the origin to the line $y = 3.0\ \text{m}$ is $3.0\ \text{m}$, whatever the value of $x$:

$$L = mvr_\perp = 0.50 \times 4.0 \times 3.0 = 6.0\ \text{kg m}^2/\text{s}.$$

In vector form, $\vec{L} = \vec{r} \times m\vec{v} = (5\hat{i} + 3\hat{j}) \times 2\hat{i} = -6\hat{k}$. It stays the same at every $x$, because no force acts.`,
      commonMistakes: [
        md`Choosing 11.7: using the full distance $\sqrt{5^2 + 3^2}$ instead of the perpendicular distance to the line of motion.`,
        md`Choosing 10.0: using $x = 5.0\ \text{m}$ as the moment arm.`,
        "Choosing 0: a particle has angular momentum about any point not on its line of motion.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-angmom-p2",
      subtopic: "conservation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A disc rotates freely with angular velocity $\omega_0$ about a vertical axle through its centre. An identical disc, not rotating, is gently placed on top of it, coaxially. Friction between the discs soon makes them rotate together. What fraction of the initial kinetic energy is lost?`,
      options: [
        { id: "A", text: md`$\tfrac{1}{2}$` },
        { id: "B", text: md`$\tfrac{1}{4}$` },
        { id: "C", text: md`$\tfrac{3}{4}$` },
        { id: "D", text: "None; kinetic energy is conserved" },
      ],
      correct: "A",
      hints: [
        "The friction between the discs is internal to the two-disc system. What is conserved?",
        md`$I\omega_0 = (2I)\omega$; then compare $\tfrac12(2I)\omega^2$ with $\tfrac12 I\omega_0^2$.`,
      ],
      solution: md`No external torque acts about the axle, so angular momentum is conserved:

$$I\omega_0 = 2I\omega \quad\Rightarrow\quad \omega = \frac{\omega_0}{2}.$$

$$K_f = \tfrac{1}{2}(2I)\left(\frac{\omega_0}{2}\right)^2 = \tfrac{1}{4}I\omega_0^2 = \tfrac{1}{2}K_i.$$

Half the initial kinetic energy is lost as heat in the friction between the discs. (Using $K = L^2/2I$: $L$ fixed and $I$ doubled, so $K$ halves.)`,
      commonMistakes: [
        md`Choosing $\tfrac34$: using $\omega_0/2$ but forgetting that the moment of inertia doubles.`,
        "Choosing D: angular momentum is conserved, but this is an inelastic process.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-angmom-p3",
      subtopic: "conservation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "rpm",
      stem: md`A man stands at the centre of a horizontal platform that can rotate freely about a vertical axis. He holds a $5.0\ \text{kg}$ dumbbell in each hand with his arms stretched out, each dumbbell $1.0\ \text{m}$ from the axis, and the system rotates at $30\ \text{rpm}$. The moment of inertia of the man and the platform (without the dumbbells) is $7.6\ \text{kg m}^2$ and does not change. He pulls the dumbbells in until each is $0.20\ \text{m}$ from the axis. Treating the dumbbells as point masses, find the new rate of rotation in rpm.`,
      answer: 66,
      hints: [
        "No external torque acts about the vertical axis, so angular momentum is conserved.",
        md`Each dumbbell contributes $mr^2$. Find $I_1$ and $I_2$, then use $I_1 f_1 = I_2 f_2$.`,
      ],
      solution: md`Moments of inertia:

$$I_1 = 7.6 + 2(5.0)(1.0)^2 = 17.6\ \text{kg m}^2,\qquad I_2 = 7.6 + 2(5.0)(0.20)^2 = 8.0\ \text{kg m}^2.$$

Conservation of angular momentum ($\omega$ is proportional to rpm, so no conversion is needed):

$$f_2 = \frac{I_1}{I_2}f_1 = \frac{17.6}{8.0} \times 30 = 66\ \text{rpm}.$$`,
      commonMistakes: [
        "Counting only one dumbbell.",
        md`Ignoring the man and platform: $30 \times (10/0.4) = 750\ \text{rpm}$.`,
        md`Using $mr$ instead of $mr^2$ for the dumbbells.`,
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-angmom-p4",
      subtopic: "torque-and-angular-momentum",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A particle of mass $m$ is projected from the origin with speed $u$ at an angle $\theta$ above the horizontal. Neglect air resistance. What is the magnitude of its angular momentum about the origin when it is at the highest point of its path?`,
      options: [
        { id: "A", text: md`$\dfrac{mu^3\sin^2\theta\cos\theta}{2g}$` },
        { id: "B", text: md`$\dfrac{mu^3\sin^2\theta\cos\theta}{g}$` },
        { id: "C", text: md`$\dfrac{mu^3\sin\theta\cos^2\theta}{2g}$` },
        { id: "D", text: "Zero, because the angular momentum at launch is zero and it is conserved" },
      ],
      correct: "A",
      hints: [
        md`At the top the velocity is horizontal, $u\cos\theta$. What is the perpendicular distance from the origin to this line of motion?`,
        md`The moment arm is the maximum height $H = \dfrac{u^2\sin^2\theta}{2g}$.`,
      ],
      solution: md`At the highest point the velocity is horizontal with magnitude $u\cos\theta$, and the particle is at height $H = \dfrac{u^2\sin^2\theta}{2g}$. The perpendicular distance from the origin to its (horizontal) line of motion is $H$, so

$$L = m(u\cos\theta)H = \frac{mu^3\sin^2\theta\cos\theta}{2g}.$$

$L$ is zero at launch (the particle is at the origin) but is **not** conserved: gravity exerts a torque $mg \times (\text{horizontal distance})$ about the origin, so $L$ grows steadily, as $\tau = dL/dt$ requires.`,
      commonMistakes: [
        md`Choosing B: dropping the $\tfrac12$ in the maximum height.`,
        md`Choosing C: swapping the vertical and horizontal velocity components.`,
        "Choosing D: angular momentum is conserved only when the external torque is zero, and gravity has a torque about the origin.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-angmom-p5",
      subtopic: "conservation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 2.75,
      tolerance: 0.02,
      unit: "J",
      stem: md`A horizontal turntable has a moment of inertia of $0.50\ \text{kg m}^2$ about its vertical axle and rotates freely. An insect of mass $0.20\ \text{kg}$ sits on its rim, $0.50\ \text{m}$ from the axle, and the turntable rotates at $10\ \text{rad/s}$. The insect then crawls slowly to the centre. Find the work done by the insect, in joules, correct to two decimal places.`,
      hints: [
        "The insect's push on the turntable is internal to the system, so angular momentum about the axle is conserved.",
        md`Find the final $\omega$ from $I_1\omega_1 = I_2\omega_2$. The insect's work equals the increase in kinetic energy of the system.`,
      ],
      solution: md`Initially the insect, a point mass at $0.50\ \text{m}$, adds $0.20 \times 0.25 = 0.05\ \text{kg m}^2$:

$$I_1 = 0.50 + 0.05 = 0.55\ \text{kg m}^2,\qquad I_2 = 0.50\ \text{kg m}^2\ (\text{insect at the axis}).$$

$$L = I_1\omega_1 = 0.55 \times 10 = 5.5\ \text{kg m}^2/\text{s},\qquad \omega_2 = \frac{5.5}{0.50} = 11\ \text{rad/s}.$$

Kinetic energies:

$$K_1 = \tfrac{1}{2}(0.55)(10)^2 = 27.5\ \text{J},\qquad K_2 = \frac{L^2}{2I_2} = \frac{5.5^2}{1.0} = 30.25\ \text{J}.$$

The insect does work $W = K_2 - K_1 = 2.75\ \text{J}$, pulling itself inward against the tendency to be flung outward.`,
      commonMistakes: [
        "Assuming kinetic energy is conserved, so that the insect does no work.",
        md`Forgetting the insect's own contribution $mr^2$ to the initial moment of inertia.`,
      ],
    },
  ],
};
