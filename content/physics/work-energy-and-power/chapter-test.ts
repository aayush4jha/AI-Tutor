import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "work-energy-and-power-chapter-test",
  title: "Chapter Test: Work, Energy and Power",
  description: md`A 60-minute timed test covering all nine topics of the chapter, in the JEE Main format with a JEE Advanced-style multiple-correct section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Take $g = 10\ \text{m/s}^2$ wherever needed and neglect air resistance unless a question says otherwise.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Where a question asks for a rounded answer, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the exact scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section — skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "work-energy-and-power-ct-q1",
          topic: "work-by-constant-and-variable-force",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A box is dragged at constant velocity through $5\ \text{m}$ across a rough horizontal floor by a rope that makes an angle of $60^\circ$ with the horizontal. The tension in the rope is $40\ \text{N}$. What is the work done by friction on the box?`,
          options: [
            { id: "A", text: md`$-100\ \text{J}$` },
            { id: "B", text: md`$-173\ \text{J}$` },
            { id: "C", text: md`$+100\ \text{J}$` },
            { id: "D", text: md`$-200\ \text{J}$` },
          ],
          correct: "A",
          hints: [
            "At constant velocity the net horizontal force is zero.",
            md`Friction balances the horizontal component of the tension, $40\cos 60^\circ$.`,
          ],
          solution: md`At constant velocity, friction balances the horizontal pull:

$$f = T\cos 60^\circ = 40 \times 0.5 = 20\ \text{N}.$$

Friction acts opposite to the displacement, so

$$W_f = -f\,d = -20 \times 5 = -100\ \text{J}.$$

As a check, the rope does $+100\ \text{J}$, and the net work is zero, consistent with constant kinetic energy.`,
          commonMistakes: [
            md`Choosing −173 J: using $\sin 60^\circ$ for the horizontal component.`,
            "Choosing −200 J: using the full tension as the friction force.",
            "Choosing +100 J: friction on a body sliding over a fixed floor does negative work.",
          ],
        },
        {
          key: "work-energy-and-power-ct-q2",
          topic: "kinetic-and-potential-energy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A uniform rod of mass $2\ \text{kg}$ and length $3\ \text{m}$ lies on a horizontal floor, hinged at one end. It is slowly rotated about the hinge in a vertical plane until it makes an angle of $60^\circ$ with the floor. How much work is done against gravity?`,
          options: [
            { id: "A", text: md`$15\ \text{J}$` },
            { id: "B", text: md`$26\ \text{J}$` },
            { id: "C", text: md`$30\ \text{J}$` },
            { id: "D", text: md`$52\ \text{J}$` },
          ],
          correct: "B",
          hints: [
            "For an extended body, track the height of its centre of mass.",
            md`The centre of mass is $L/2 = 1.5\ \text{m}$ from the hinge, so it rises to $1.5\sin 60^\circ$.`,
          ],
          solution: md`The centre of mass of the rod is $1.5\ \text{m}$ from the hinge. When the rod makes $60^\circ$ with the floor, the centre of mass is at height

$$h_{\text{cm}} = 1.5\sin 60^\circ = 1.5 \times 0.866 \approx 1.30\ \text{m}.$$

$$W = Mg\,h_{\text{cm}} = 2 \times 10 \times 1.30 \approx 26\ \text{J}.$$`,
          commonMistakes: [
            md`Choosing 30 J: that is the work to raise the rod fully vertical ($\sin 90^\circ = 1$).`,
            md`Choosing 15 J: using $\cos 60^\circ$ instead of $\sin 60^\circ$ for the height.`,
            md`Choosing 52 J: using the full length $L$ instead of $L/2$ for the centre of mass.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q3",
          topic: "work-energy-theorem",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A ball of mass $0.5\ \text{kg}$ is thrown vertically upward with a speed of $20\ \text{m/s}$. Because of air resistance it rises only to a maximum height of $16\ \text{m}$. What is the work done by air resistance during the ascent?`,
          options: [
            { id: "A", text: md`$-20\ \text{J}$` },
            { id: "B", text: md`$-80\ \text{J}$` },
            { id: "C", text: md`$-100\ \text{J}$` },
            { id: "D", text: md`$+20\ \text{J}$` },
          ],
          correct: "A",
          hints: [
            "Apply the work-energy theorem from launch to the highest point, including both gravity and air resistance.",
            md`$\Delta K = -100\ \text{J}$ and $W_g = -mgh = -80\ \text{J}$.`,
          ],
          solution: md`From launch to the top: $\Delta K = 0 - \tfrac12 (0.5)(20)^2 = -100\ \text{J}$.

Work by gravity: $W_g = -mgh = -0.5 \times 10 \times 16 = -80\ \text{J}$.

Work-energy theorem:

$$W_g + W_{\text{air}} = \Delta K \quad\Rightarrow\quad W_{\text{air}} = -100 - (-80) = -20\ \text{J}.$$

(Without air resistance the ball would have risen $u^2/2g = 20\ \text{m}$.)`,
          commonMistakes: [
            "Choosing −100 J: that is the total change in kinetic energy, not the part due to air.",
            "Choosing −80 J: that is the work done by gravity.",
            "Choosing +20 J: air resistance opposes the motion and removes energy.",
          ],
        },
        {
          key: "work-energy-and-power-ct-q4",
          topic: "power",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A body of mass $2\ \text{kg}$ starts from rest and is acted on by a constant net force of $4\ \text{N}$. What is the instantaneous power delivered by the force at $t = 3\ \text{s}$?`,
          options: [
            { id: "A", text: md`$12\ \text{W}$` },
            { id: "B", text: md`$24\ \text{W}$` },
            { id: "C", text: md`$36\ \text{W}$` },
            { id: "D", text: md`$8\ \text{W}$` },
          ],
          correct: "B",
          hints: [
            md`Find the velocity at $t = 3\ \text{s}$ first, then use $P = Fv$.`,
            md`$a = 2\ \text{m/s}^2$, so $v = 6\ \text{m/s}$ at $3\ \text{s}$.`,
          ],
          solution: md`$a = F/m = 2\ \text{m/s}^2$, so at $t = 3\ \text{s}$, $v = at = 6\ \text{m/s}$.

$$P = Fv = 4 \times 6 = 24\ \text{W}.$$

The average power over the first $3\ \text{s}$ is only half this ($12\ \text{W}$), because $P$ grows linearly with time.`,
          commonMistakes: [
            "Choosing 12 W: that is the average power over the first 3 s.",
            md`Choosing 36 W: that is the work done in 3 s ($F \times 9\ \text{m} = 36\ \text{J}$), not a power.`,
            md`Choosing 8 W: multiplying the force by the acceleration instead of the velocity.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q5",
          topic: "potential-energy-of-a-spring",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`When a spring is stretched by $x$ from its natural length, the energy stored in it is $U$. How much additional work must be done to stretch it further, from an extension $x$ to an extension $2x$?`,
          options: [
            { id: "A", text: md`$U$` },
            { id: "B", text: md`$2U$` },
            { id: "C", text: md`$3U$` },
            { id: "D", text: md`$4U$` },
          ],
          correct: "C",
          hints: [
            md`Stored energy is $\tfrac12 kx^2$. What is it at extension $2x$?`,
            "The extra work is the difference between the two stored energies.",
          ],
          solution: md`$U = \tfrac12 kx^2$. At extension $2x$, the stored energy is $\tfrac12 k(2x)^2 = 4U$.

Additional work $= 4U - U = 3U$.`,
          commonMistakes: [
            md`Choosing 4U: that is the total energy stored at $2x$, not the additional work.`,
            md`Choosing U: using $\tfrac12 k(2x - x)^2$.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q6",
          topic: "conservative-and-non-conservative-forces",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A particle moves in the $xy$-plane under a force $\vec{F} = (y\,\hat{i} + x\,\hat{j})\ \text{N}$, with $x$ and $y$ in metres. It moves from the origin to the point $(2\ \text{m}, 3\ \text{m})$ along a path that is not specified. What is the work done by this force?`,
          options: [
            { id: "A", text: md`$6\ \text{J}$` },
            { id: "B", text: md`$12\ \text{J}$` },
            { id: "C", text: md`$0$` },
            { id: "D", text: md`It cannot be found without knowing the path.` },
          ],
          correct: "A",
          hints: [
            md`Is there a function $U(x, y)$ with $-\partial U/\partial x = y$ and $-\partial U/\partial y = x$?`,
            md`Try $U = -xy$. If the force is conservative, $W = U_{\text{initial}} - U_{\text{final}}$.`,
          ],
          solution: md`The function $U = -xy$ gives $F_x = -\dfrac{\partial U}{\partial x} = y$ and $F_y = -\dfrac{\partial U}{\partial y} = x$, exactly the given force. So the force is conservative and its work depends only on the end points:

$$W = U(0, 0) - U(2, 3) = 0 - (-6) = 6\ \text{J}.$$

Check along the path "first along $x$ to $(2, 0)$, then up to $(2, 3)$": on the first leg $y = 0$ so $F_x = 0$ and $W = 0$; on the second leg $F_y = x = 2\ \text{N}$ over $3\ \text{m}$, giving $6\ \text{J}$. ✓`,
          commonMistakes: [
            md`Choosing 12 J: computing $\vec{F}(2, 3)\cdot\vec{r} = 3 \times 2 + 2 \times 3$, as though the force were constant at its final value.`,
            "Choosing D: the work of a conservative force does not depend on the path.",
          ],
        },
        {
          key: "work-energy-and-power-ct-q7",
          topic: "conservation-of-mechanical-energy",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A uniform chain of length $2\ \text{m}$ is held on a smooth horizontal table with half its length hanging vertically over the edge. It is released from rest. With what speed does the chain leave the table?`,
          options: [
            { id: "A", text: md`$3.2\ \text{m/s}$` },
            { id: "B", text: md`$3.9\ \text{m/s}$` },
            { id: "C", text: md`$4.5\ \text{m/s}$` },
            { id: "D", text: md`$5.5\ \text{m/s}$` },
          ],
          correct: "B",
          hints: [
            "The table is smooth, so mechanical energy is conserved. Take the table top as the reference level.",
            md`Initially the hanging half (mass $m/2$) has its centre of mass $0.5\ \text{m}$ below the table; finally the whole chain hangs with its centre of mass $1\ \text{m}$ below.`,
          ],
          solution: md`Let the chain's mass be $m$. Take $U = 0$ at the table top.

- Initially: the table part has $U = 0$; the hanging half has $U = -\dfrac{m}{2}\,g\,(0.5) = -0.25\,mg$.
- Finally (just leaving the table): the whole chain hangs with its centre of mass $1\ \text{m}$ below, $U = -mg(1) = -mg$.

Energy conservation:

$$\tfrac12 mv^2 = -0.25\,mg - (-mg) = 0.75\,mg \quad\Rightarrow\quad v^2 = 1.5\,g = 15, \quad v \approx 3.9\ \text{m/s}.$$

This matches the general result $v = \sqrt{g(L^2 - l^2)/L} = \sqrt{10 \times 3/2}$.`,
          commonMistakes: [
            md`Choosing 4.5 m/s: assuming the whole chain's centre of mass falls by $L/2 = 1\ \text{m}$ from the table level, ignoring that half was already hanging.`,
            md`Choosing 5.5 m/s: using $g(L^2 - l^2)$ without dividing by $L$.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q8",
          topic: "motion-in-a-vertical-circle",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A fixed smooth hemisphere of radius $0.9\ \text{m}$ rests with its flat face on the ground. A small block placed at its top is given a very gentle push and slides down the curved surface. At what height above the ground does the block leave the surface?`,
          options: [
            { id: "A", text: md`$0.90\ \text{m}$` },
            { id: "B", text: md`$0.60\ \text{m}$` },
            { id: "C", text: md`$0.45\ \text{m}$` },
            { id: "D", text: md`$0.30\ \text{m}$` },
          ],
          correct: "B",
          hints: [
            md`At angle $\theta$ from the vertical, the radial equation is $mg\cos\theta - N = mv^2/R$. The block leaves when $N = 0$.`,
            md`Energy: $v^2 = 2gR(1 - \cos\theta)$. Combine to find $\cos\theta$.`,
          ],
          solution: md`Let $\theta$ be the angle of the radius to the block, measured from the vertical. The centre of the hemisphere is on the ground.

Energy (starting from rest at the top): $v^2 = 2gR(1 - \cos\theta)$.

Radial equation: $mg\cos\theta - N = \dfrac{mv^2}{R}$. At the point of leaving, $N = 0$:

$$g\cos\theta = 2g(1 - \cos\theta) \quad\Rightarrow\quad \cos\theta = \frac{2}{3}.$$

Height above the ground (the centre): $R\cos\theta = \tfrac23 \times 0.9 = 0.60\ \text{m}$.`,
          commonMistakes: [
            md`Choosing 0.90 m: requiring $g = v^2/R$ at the very top, where the block starts essentially at rest and does not leave.`,
            md`Choosing 0.30 m: that is the height *fallen* ($R/3$), not the height above the ground.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q9",
          topic: "elastic-and-inelastic-collisions",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A tennis ball moving horizontally at $10\ \text{m/s}$ hits a massive wall that is moving toward the ball at $2\ \text{m/s}$. The collision is elastic. What is the speed of the ball after the collision, relative to the ground?`,
          options: [
            { id: "A", text: md`$8\ \text{m/s}$` },
            { id: "B", text: md`$10\ \text{m/s}$` },
            { id: "C", text: md`$12\ \text{m/s}$` },
            { id: "D", text: md`$14\ \text{m/s}$` },
          ],
          correct: "D",
          hints: [
            "Work in the frame of the wall, where the wall is at rest.",
            md`In the wall's frame the ball approaches at $10 + 2 = 12\ \text{m/s}$ and rebounds at $12\ \text{m/s}$.`,
          ],
          solution: md`In the wall's frame, the ball approaches at $10 + 2 = 12\ \text{m/s}$. A very massive wall is unaffected, and in an elastic collision the ball rebounds at $12\ \text{m/s}$ relative to the wall.

Back in the ground frame, the rebounding ball moves in the same direction as the wall, so its speed is $12 + 2 = 14\ \text{m/s}$, i.e. $u + 2V$.

Check with restitution: separation speed $= 14 - 2 = 12 = $ approach speed. ✓`,
          commonMistakes: [
            "Choosing 10 m/s: ignoring the wall's motion.",
            "Choosing 12 m/s: forgetting to transform back to the ground frame.",
            "Choosing 8 m/s: subtracting the wall's speed instead of adding it.",
          ],
        },
        {
          key: "work-energy-and-power-ct-q10",
          topic: "elastic-and-inelastic-collisions",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A bullet of mass $10\ \text{g}$ is fired horizontally into a wooden block of mass $990\ \text{g}$ hanging from long light strings. The bullet embeds itself in the block, and the block rises through a vertical height of $20\ \text{cm}$. What was the speed of the bullet?`,
          options: [
            { id: "A", text: md`$20\ \text{m/s}$` },
            { id: "B", text: md`$198\ \text{m/s}$` },
            { id: "C", text: md`$200\ \text{m/s}$` },
            { id: "D", text: md`$2\ \text{m/s}$` },
          ],
          correct: "C",
          hints: [
            "Treat the problem in two stages: the collision, then the swing.",
            md`After the collision: $V = \sqrt{2gh}$. During the collision: momentum is conserved, but kinetic energy is not.`,
          ],
          solution: md`**Swing** (energy conserved): the block and bullet rise $0.2\ \text{m}$, so just after the collision

$$V = \sqrt{2gh} = \sqrt{2 \times 10 \times 0.2} = 2\ \text{m/s}.$$

**Collision** (perfectly inelastic, momentum conserved):

$$mv = (m + M)V \quad\Rightarrow\quad v = \frac{1.0 \times 2}{0.01} = 200\ \text{m/s}.$$

Exactly $\dfrac{M}{m + M} = 99\%$ of the bullet's kinetic energy is lost in the impact, which is why energy conservation cannot be used across it.`,
          commonMistakes: [
            md`Choosing 20 m/s: equating the bullet's kinetic energy to $(m + M)gh$, i.e. using energy conservation through the inelastic impact.`,
            md`Choosing 198 m/s: using $M$ instead of $m + M$ for the moving mass after impact.`,
            "Choosing 2 m/s: that is the velocity of the block just after the impact.",
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter a numerical answer. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "work-energy-and-power-ct-q11",
          topic: "work-by-constant-and-variable-force",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 13.5,
          tolerance: 0.07,
          unit: "J",
          stem: md`A particle moves in the $xy$-plane along the straight line $y = x$ from the origin to the point $(3\ \text{m}, 3\ \text{m})$, under a force $\vec{F} = (x\,\hat{i} + 2y\,\hat{j})\ \text{N}$, with $x$ and $y$ in metres. Find the work done by the force, in joules, correct to one decimal place.`,
          hints: [
            md`$W = \displaystyle\int F_x\,dx + \int F_y\,dy$.`,
            md`$F_x$ depends only on $x$ and $F_y$ only on $y$, so each integral can be done separately from $0$ to $3$.`,
          ],
          solution: md`$$W = \int_0^3 x\,dx + \int_0^3 2y\,dy = \frac{9}{2} + 9 = 13.5\ \text{J}.$$

Because $F_x$ depends only on $x$ and $F_y$ only on $y$, this force is conservative (with $U = -\tfrac12 x^2 - y^2$), so the result is the same for any path between these points.`,
          commonMistakes: [
            md`Computing $\vec{F}(3, 3)\cdot\vec{d} = 3 \times 3 + 6 \times 3 = 27\ \text{J}$, treating the force as constant at its final value.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q12",
          topic: "power",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 800,
          unit: "W",
          stem: md`A fire-engine pump ejects water horizontally through a nozzle of cross-sectional area $2\ \text{cm}^2$ at a speed of $20\ \text{m/s}$. Ignoring any change in height and all losses, find the minimum power, in watts, that the pump must deliver to the water. (Density of water $= 1000\ \text{kg/m}^3$.)`,
          hints: [
            md`In one second the nozzle ejects a column of water of length $v$ and area $A$. What mass is that?`,
            md`Mass per second $= \rho Av$. Power $= \tfrac12 (\rho Av) v^2$.`,
          ],
          solution: md`Mass ejected per second:

$$\frac{dm}{dt} = \rho A v = 1000 \times (2 \times 10^{-4}) \times 20 = 4\ \text{kg/s}.$$

Each kilogram gains kinetic energy $\tfrac12 v^2 = 200\ \text{J}$, so

$$P = \frac{dm}{dt}\cdot\tfrac12 v^2 = 4 \times 200 = 800\ \text{W}.$$

In compact form, $P = \tfrac12\rho Av^3$, so doubling the jet speed would need eight times the power.`,
          commonMistakes: [
            md`Converting $2\ \text{cm}^2$ as $2 \times 10^{-2}\ \text{m}^2$; the correct conversion is $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$.`,
            md`Writing the power as $\tfrac12\rho Av^2$, forgetting that the mass flow rate itself is proportional to $v$.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q13",
          topic: "motion-in-a-vertical-circle",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 5,
          unit: "cm",
          stem: md`A small block of mass $0.1\ \text{kg}$ is pressed against a light horizontal spring of spring constant $1000\ \text{N/m}$ on a smooth horizontal track. When released, it leaves the spring and enters a smooth vertical loop of radius $0.5\ \text{m}$ at the bottom of the track. Find the minimum compression of the spring, in centimetres, for the block to go round the loop without losing contact. Take $g = 10\ \text{m/s}^2$.`,
          hints: [
            md`To go round the loop, the speed at its bottom must be at least $\sqrt{5gR}$.`,
            md`The spring energy $\tfrac12 kx^2$ becomes the kinetic energy at the bottom of the loop: $\tfrac12 kx^2 = \tfrac12 m(5gR)$.`,
          ],
          solution: md`The track is smooth, so the spring energy becomes the kinetic energy at the bottom of the loop. The minimum speed there is $\sqrt{5gR}$, so

$$\tfrac12 kx^2 = \tfrac12 m(5gR) \quad\Rightarrow\quad x^2 = \frac{5mgR}{k} = \frac{5 \times 0.1 \times 10 \times 0.5}{1000} = 2.5 \times 10^{-3}\ \text{m}^2.$$

$$x = 0.05\ \text{m} = 5\ \text{cm}.$$`,
          commonMistakes: [
            md`Using $\sqrt{4gR}$ (the rod condition), which gives about $4.5\ \text{cm}$.`,
            md`Requiring the block merely to reach the top, $\tfrac12 kx^2 = mg(2R)$, which also gives about $4.5\ \text{cm}$ and ignores the speed needed at the top.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q14",
          topic: "elastic-and-inelastic-collisions",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 2,
          stem: md`A sphere of mass $m$ collides head-on and elastically with a stationary sphere of mass $M$. After the collision the first sphere moves back along its original line (it rebounds) with one-ninth of its initial kinetic energy. Find the ratio $M/m$.`,
          hints: [
            md`For an elastic collision with a target at rest, $v_1 = \dfrac{m - M}{m + M}u$.`,
            md`The kinetic energy ratio is $\left(\dfrac{m - M}{m + M}\right)^2 = \dfrac19$. Rebounding means $v_1 < 0$, so $M > m$.`,
          ],
          solution: md`$$v_1 = \frac{m - M}{m + M}\,u, \qquad \frac{K_1'}{K_1} = \left(\frac{m - M}{m + M}\right)^2 = \frac19.$$

So $\dfrac{|m - M|}{m + M} = \dfrac13$. Since the first sphere rebounds, $v_1 < 0$, which requires $M > m$:

$$\frac{M - m}{M + m} = \frac13 \quad\Rightarrow\quad 3M - 3m = M + m \quad\Rightarrow\quad M = 2m.$$

$M/m = 2$. (The other root, $M/m = \tfrac12$, would leave the first sphere moving forward, not rebounding.)`,
          commonMistakes: [
            md`Taking the ratio of speeds as $\tfrac19$ instead of $\tfrac13$.`,
            md`Choosing the root $M/m = 0.5$, which contradicts the statement that the sphere rebounds.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q15",
          topic: "conservation-of-mechanical-energy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 3.75,
          tolerance: 0.02,
          unit: "J",
          stem: md`A $0.5\ \text{kg}$ block is released from rest at the top of a rough quarter-circular track of radius $2\ \text{m}$ lying in a vertical plane, and reaches the bottom of the track with a speed of $5\ \text{m/s}$. Find the heat generated by friction during the descent, in joules, correct to two decimal places. Take $g = 10\ \text{m/s}^2$.`,
          hints: [
            md`The block descends through a height equal to the radius, $2\ \text{m}$.`,
            md`Heat $=$ loss of mechanical energy $= mgR - \tfrac12 mv^2$.`,
          ],
          solution: md`Loss of potential energy: $mgR = 0.5 \times 10 \times 2 = 10\ \text{J}$.

Gain of kinetic energy: $\tfrac12 mv^2 = \tfrac12 \times 0.5 \times 25 = 6.25\ \text{J}$.

Using $W_{nc} = \Delta K + \Delta U = 6.25 - 10 = -3.75\ \text{J}$, friction removes $3.75\ \text{J}$ of mechanical energy, which appears as heat:

$$Q = 3.75\ \text{J}.$$`,
          commonMistakes: [
            md`Using the arc length $\tfrac{\pi R}{2}$ as the height fallen.`,
            md`Reporting $6.25\ \text{J}$, the final kinetic energy, as the heat.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-2$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "work-energy-and-power-ct-q16",
          topic: "power",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`A body of mass $m$ starts from rest on a smooth horizontal surface and is driven by an engine that delivers a constant power $P$ to it. There is no resistance to the motion. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`The speed of the body is proportional to $t^{1/2}$.` },
            { id: "B", text: md`The distance covered is proportional to $t^{3/2}$.` },
            { id: "C", text: md`The speed of the body is proportional to $x^{1/2}$, where $x$ is the distance covered.` },
            { id: "D", text: "The force exerted on the body by the engine decreases as the body speeds up." },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`The work done in time $t$ is $Pt$, so $\tfrac12 mv^2 = Pt$.`,
            md`For the dependence on distance, write $P = Fv = mv^2\dfrac{dv}{dx}$ and integrate.`,
          ],
          solution: md`- **A — correct.** $\tfrac12 mv^2 = Pt$ gives $v = \sqrt{2Pt/m} \propto t^{1/2}$.
- **B — correct.** $x = \displaystyle\int_0^t v\,dt = \sqrt{\frac{2P}{m}}\cdot\frac23 t^{3/2} \propto t^{3/2}$.
- **C — incorrect.** $P = mv^2\dfrac{dv}{dx}$ gives $\tfrac13 mv^3 = Px$, so $v \propto x^{1/3}$, not $x^{1/2}$. (Also from A and B: $v \propto t^{1/2} \propto x^{1/3}$.)
- **D — correct.** $F = P/v$, which decreases as $v$ increases.`,
          commonMistakes: [
            md`Marking C by analogy with constant acceleration, where $v \propto x^{1/2}$.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q17",
          topic: "motion-in-a-vertical-circle",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`A small bob of mass $m$ hangs at rest from a light inextensible string of length $L$. It is given a horizontal speed $u = \sqrt{3gL}$ at the lowest point. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: "The bob completes the vertical circle." },
            { id: "B", text: md`The string becomes slack when the bob is at a height $\tfrac{4L}{3}$ above the lowest point.` },
            { id: "C", text: md`The speed of the bob at the moment the string becomes slack is $\sqrt{gL/3}$.` },
            { id: "D", text: md`The tension in the string just after the bob is given its speed is $4mg$.` },
          ],
          correct: ["B", "C", "D"],
          hints: [
            md`Compare $u^2 = 3gL$ with $2gL$ and $5gL$.`,
            md`With $\theta$ from the lowest point, the string slackens where $\cos\theta = \dfrac{2gL - u^2}{3gL}$.`,
          ],
          solution: md`Since $2gL < u^2 = 3gL < 5gL$, the bob rises above the centre but the string slackens before the top.

- **A — incorrect.** Completing the circle needs $u^2 \ge 5gL$.
- **B — correct.** $\cos\theta = \dfrac{2gL - 3gL}{3gL} = -\dfrac13$, so the height above the lowest point is $L(1 - \cos\theta) = \dfrac{4L}{3}$. (Also $h = \dfrac{u^2 + gL}{3g} = \dfrac{4L}{3}$.)
- **C — correct.** At slackening $v^2 = -gL\cos\theta = \dfrac{gL}{3}$. Check by energy: $v^2 = 3gL - 2g\cdot\dfrac{4L}{3} = \dfrac{gL}{3}$. ✓
- **D — correct.** At the lowest point, $T = mg + \dfrac{mu^2}{L} = mg + 3mg = 4mg$.`,
          commonMistakes: [
            "Assuming the bob stops when the string slackens; it still has speed √(gL/3) and moves on as a projectile.",
            md`Forgetting the weight in the tension at the bottom and getting $3mg$.`,
          ],
        },
        {
          key: "work-energy-and-power-ct-q18",
          topic: "elastic-and-inelastic-collisions",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`A smooth sphere moving with speed $u$ collides elastically with an identical smooth sphere at rest. The collision is **not** head-on. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`After the collision the two spheres move at right angles to each other.` },
            { id: "B", text: md`After the collision each sphere moves with speed $u/\sqrt{2}$.` },
            { id: "C", text: md`The sphere that was at rest moves off along the line joining the centres at the instant of impact.` },
            { id: "D", text: md`The incident sphere comes to rest after the collision.` },
          ],
          correct: ["A", "C"],
          hints: [
            md`Write momentum as a vector equation and kinetic energy as a scalar one; square the momentum equation.`,
            "For smooth spheres, in which direction does the contact force act?",
          ],
          solution: md`- **A — correct.** Momentum: $\vec{u} = \vec{v}_1 + \vec{v}_2$. Energy: $u^2 = v_1^2 + v_2^2$. Squaring the first gives $u^2 = v_1^2 + v_2^2 + 2\vec{v}_1\cdot\vec{v}_2$, so $\vec{v}_1\cdot\vec{v}_2 = 0$: the velocities are perpendicular.
- **B — incorrect.** The speeds are $u\cos\phi$ and $u\sin\phi$, where $\phi$ depends on how off-centre the impact is. They equal $u/\sqrt{2}$ only for the special case $\phi = 45^\circ$.
- **C — correct.** For smooth spheres the contact force acts along the line of centres, so the sphere at rest receives its whole impulse, and hence its velocity, in that direction.
- **D — incorrect.** The incident sphere stops only in a head-on collision; here it keeps its velocity component perpendicular to the line of centres.`,
          commonMistakes: [
            "Marking D by carrying over the head-on result for equal masses.",
            "Marking B: equal sharing of speed happens only for one particular impact geometry.",
          ],
        },
      ],
    },
  ],
};
