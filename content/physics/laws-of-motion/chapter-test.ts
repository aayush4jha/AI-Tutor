import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "laws-of-motion-chapter-test",
  title: "Chapter Test: Laws of Motion",
  description: md`A 60-minute timed test covering all ten topics of the chapter: Newton's laws, momentum and impulse, equilibrium, pseudo forces, friction and circular motion. It follows the JEE Main format, with a JEE Advanced-style section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out, the test is submitted with the answers saved so far.
- Take $g = 10\ \text{m/s}^2$ unless a question states otherwise. Strings and pulleys are light and ideal, and air resistance is neglected, unless stated otherwise.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Where a question asks for a given number of decimal places, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the marking scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section: skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "laws-of-motion-ct-q1",
          topic: "force-inertia-first-law",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A block of mass $4\ \text{kg}$ is pulled along a rough horizontal floor by a horizontal force of $12\ \text{N}$ and moves with constant velocity. The pull is then increased to $20\ \text{N}$. What is the acceleration of the block now?`,
          options: [
            { id: "A", text: md`$2\ \text{m/s}^2$` },
            { id: "B", text: md`$5\ \text{m/s}^2$` },
            { id: "C", text: md`$3\ \text{m/s}^2$` },
            { id: "D", text: "Zero" },
          ],
          correct: "A",
          hints: [
            "Constant velocity under a 12 N pull tells you the size of the kinetic friction.",
            "Kinetic friction does not change when the pull increases.",
          ],
          solution: md`While the block moves with constant velocity the net force is zero (first law), so kinetic friction is $12\ \text{N}$. Kinetic friction depends on the normal force, not on the pull, so it stays $12\ \text{N}$ when the pull becomes $20\ \text{N}$:

$$a = \frac{20 - 12}{4} = 2\ \text{m/s}^2.$$`,
          commonMistakes: [
            md`Ignoring friction: $20/4 = 5\ \text{m/s}^2$.`,
            md`Dividing the original pull by the mass: $12/4 = 3\ \text{m/s}^2$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q2",
          topic: "momentum-and-second-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The position of a particle of mass $2\ \text{kg}$ is $\vec r = (t^3\,\hat i + 4t^2\,\hat j)\ \text{m}$, where $t$ is in seconds. What is the magnitude of the net force on the particle at $t = 1\ \text{s}$?`,
          options: [
            { id: "A", text: md`$20\ \text{N}$` },
            { id: "B", text: md`$28\ \text{N}$` },
            { id: "C", text: md`$10\ \text{N}$` },
            { id: "D", text: md`$17.1\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            md`Differentiate twice: $\vec a = \dfrac{d^2\vec r}{dt^2}$.`,
            md`$\vec a = 6t\,\hat i + 8\,\hat j$. Multiply by the mass and take the magnitude.`,
          ],
          solution: md`$$\vec v = \frac{d\vec r}{dt} = 3t^2\,\hat i + 8t\,\hat j, \qquad \vec a = \frac{d\vec v}{dt} = 6t\,\hat i + 8\,\hat j.$$

At $t = 1\ \text{s}$: $\vec a = (6\hat i + 8\hat j)\ \text{m/s}^2$, so

$$\vec F = m\vec a = (12\hat i + 16\hat j)\ \text{N}, \qquad |\vec F| = \sqrt{12^2 + 16^2} = 20\ \text{N}.$$`,
          commonMistakes: [
            md`Adding the components as numbers: $12 + 16 = 28\ \text{N}$.`,
            md`Forgetting the mass: $|\vec a| = 10$.`,
            md`Using the velocity instead of the acceleration: $m|\vec v| = 2\sqrt{73} \approx 17.1$ is a momentum, not a force.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q3",
          topic: "momentum-and-second-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A block of mass $2\ \text{kg}$ rests on a smooth plane inclined at $30^\circ$ to the horizontal. A light string tied to it runs parallel to the incline, over a light frictionless pulley at the top, to a hanging block of mass $3\ \text{kg}$. The system is released from rest. What is the tension in the string?`,
          options: [
            { id: "A", text: md`$18\ \text{N}$` },
            { id: "B", text: md`$24\ \text{N}$` },
            { id: "C", text: md`$30\ \text{N}$` },
            { id: "D", text: md`$12\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            md`The force driving the system is $3g - 2g\sin30^\circ$; the total mass is $5\ \text{kg}$.`,
            md`Then use the hanging block: $3g - T = 3a$.`,
          ],
          solution: md`The hanging weight ($30\ \text{N}$) exceeds the component of the other block's weight down the incline ($2 \times 10 \times \sin30^\circ = 10\ \text{N}$), so the hanging block descends.

$$a = \frac{30 - 10}{2 + 3} = 4\ \text{m/s}^2.$$

Hanging block: $30 - T = 3 \times 4$, so $T = 18\ \text{N}$.

Check on the block on the incline: $T - 10 = 18 - 10 = 8 = 2 \times 4$. ✓`,
          commonMistakes: [
            md`Using the full weight $2g$ instead of $2g\sin30^\circ$: $a = 2\ \text{m/s}^2$ and $T = 24\ \text{N}$.`,
            "Taking the tension as the hanging weight, 30 N.",
            md`Writing $T = 3a$, forgetting the hanging block's weight.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q4",
          topic: "impulse",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A ball of mass $0.1\ \text{kg}$ strikes a smooth vertical wall with a speed of $10\ \text{m/s}$, its velocity making an angle of $60^\circ$ with the normal to the wall. It rebounds with the same speed, at $60^\circ$ to the normal on the other side. What is the magnitude of the impulse given to the ball by the wall?`,
          options: [
            { id: "A", text: md`$1\ \text{N s}$` },
            { id: "B", text: md`$1.73\ \text{N s}$` },
            { id: "C", text: md`$2\ \text{N s}$` },
            { id: "D", text: "Zero" },
          ],
          correct: "A",
          hints: [
            "Split the velocity into components along the wall and along the normal. Which one changes?",
            md`Only the normal component, $v\cos60^\circ$, reverses.`,
          ],
          solution: md`The wall is smooth, so it exerts force only along the normal; the component of velocity along the wall is unchanged. The normal component, $v\cos60^\circ = 5\ \text{m/s}$, reverses:

$$|\Delta \vec p| = m\left[v\cos60^\circ - (-v\cos60^\circ)\right] = 2mv\cos60^\circ = 2 \times 0.1 \times 10 \times 0.5 = 1\ \text{N s},$$

directed along the normal, away from the wall.`,
          commonMistakes: [
            md`Using $\sin60^\circ$ (the angle measured from the wall instead of the normal): $1.73\ \text{N s}$.`,
            md`Using $2mv$ as for a head-on rebound: $2\ \text{N s}$.`,
            "Answering zero because the speed is unchanged.",
          ],
        },
        {
          key: "laws-of-motion-ct-q5",
          topic: "newtons-third-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Blocks of mass $3\ \text{kg}$ and $2\ \text{kg}$ are placed in contact on a smooth horizontal floor. A horizontal force of $20\ \text{N}$ pushes the $3\ \text{kg}$ block towards the $2\ \text{kg}$ block, while a horizontal force of $5\ \text{N}$ pushes the $2\ \text{kg}$ block in the opposite direction. What is the contact force between the blocks?`,
          options: [
            { id: "A", text: md`$11\ \text{N}$` },
            { id: "B", text: md`$6\ \text{N}$` },
            { id: "C", text: md`$15\ \text{N}$` },
            { id: "D", text: md`$12.5\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            md`System: net external force $20 - 5 = 15\ \text{N}$ on $5\ \text{kg}$.`,
            md`For the $2\ \text{kg}$ block: $N - 5 = 2a$.`,
          ],
          solution: md`For the two blocks together:

$$a = \frac{20 - 5}{3 + 2} = 3\ \text{m/s}^2 \ (\text{in the direction of the } 20\ \text{N force}).$$

For the $2\ \text{kg}$ block, the contact force $N$ acts forward and the $5\ \text{N}$ force backward:

$$N - 5 = 2 \times 3 \quad\Rightarrow\quad N = 11\ \text{N}.$$

Check on the $3\ \text{kg}$ block: $20 - 11 = 9 = 3 \times 3$. ✓`,
          commonMistakes: [
            md`Forgetting the $5\ \text{N}$ force on the $2\ \text{kg}$ block: $N = 2 \times 3 = 6\ \text{N}$.`,
            "Taking the net external force (15 N) as the contact force.",
            "Averaging the two applied forces.",
          ],
        },
        {
          key: "laws-of-motion-ct-q6",
          topic: "conservation-of-linear-momentum",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A boy of mass $50\ \text{kg}$ stands on a trolley of mass $100\ \text{kg}$ moving at $3\ \text{m/s}$ along smooth horizontal rails. He jumps off the back of the trolley so that, just after the jump, his horizontal velocity relative to the ground is $2\ \text{m/s}$ opposite to the trolley's original direction. What is the speed of the trolley just after the jump?`,
          options: [
            { id: "A", text: md`$5.5\ \text{m/s}$` },
            { id: "B", text: md`$3.5\ \text{m/s}$` },
            { id: "C", text: md`$4.5\ \text{m/s}$` },
            { id: "D", text: md`$3.67\ \text{m/s}$` },
          ],
          correct: "A",
          hints: [
            "No horizontal external force acts, so horizontal momentum is conserved.",
            md`$150 \times 3 = 100v + 50 \times (-2)$.`,
          ],
          solution: md`Take the trolley's original direction as positive. Horizontal momentum is conserved:

$$(50 + 100)(3) = 100v + 50(-2) \quad\Rightarrow\quad 450 + 100 = 100v \quad\Rightarrow\quad v = 5.5\ \text{m/s}.$$

The trolley speeds up: as the boy pushes himself backward off the trolley, the trolley is pushed forward by an equal and opposite force (third law).`,
          commonMistakes: [
            md`Taking the boy's velocity as $+2\ \text{m/s}$ (sign error): $3.5\ \text{m/s}$.`,
            md`Ignoring the boy's momentum after the jump: $450/100 = 4.5\ \text{m/s}$.`,
            md`Treating the $2\ \text{m/s}$ as relative to the trolley: $3.67\ \text{m/s}$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q7",
          topic: "equilibrium-of-concurrent-forces",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A uniform sphere of mass $3\ \text{kg}$ hangs by a light string attached to a smooth vertical wall and rests against the wall. The string makes an angle of $37^\circ$ with the wall. What is the force exerted by the wall on the sphere? (Take $\sin37^\circ = 0.6$, $\cos37^\circ = 0.8$.)`,
          options: [
            { id: "A", text: md`$22.5\ \text{N}$` },
            { id: "B", text: md`$18\ \text{N}$` },
            { id: "C", text: md`$24\ \text{N}$` },
            { id: "D", text: md`$40\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            "Three forces act through the centre: weight, tension along the string, and the wall's horizontal normal force.",
            md`Vertical: $T\cos37^\circ = mg$. Horizontal: $N = T\sin37^\circ$.`,
          ],
          solution: md`The smooth wall pushes horizontally. The string, at $37^\circ$ to the vertical wall, makes $37^\circ$ with the vertical:

$$T\cos37^\circ = mg = 30\ \text{N} \quad\Rightarrow\quad T = 37.5\ \text{N},$$

$$N = T\sin37^\circ = mg\tan37^\circ = 30 \times 0.75 = 22.5\ \text{N}.$$`,
          commonMistakes: [
            md`Using $mg\sin37^\circ = 18\ \text{N}$ or $mg\cos37^\circ = 24\ \text{N}$.`,
            md`Using $mg/\tan37^\circ = 40\ \text{N}$, with the angle taken from the wrong line.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q8",
          topic: "inertial-and-accelerated-frames",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A train moves along a straight level track with a constant acceleration of $2\ \text{m/s}^2$. A passenger throws a ball vertically upward, relative to the train, with a speed of $5\ \text{m/s}$, and later catches it at the same height. Relative to the train, where does the ball return to that height?`,
          options: [
            { id: "A", text: md`$1\ \text{m}$ behind the point of throwing` },
            { id: "B", text: md`$1\ \text{m}$ ahead of the point of throwing` },
            { id: "C", text: "At the point of throwing" },
            { id: "D", text: md`$2\ \text{m}$ behind the point of throwing` },
          ],
          correct: "A",
          hints: [
            md`In the train's frame, the ball has $g$ downward and a pseudo acceleration $2\ \text{m/s}^2$ towards the rear.`,
            md`Time of flight $= 2u/g = 1\ \text{s}$; horizontal shift $= \tfrac12 a_0 t^2$.`,
          ],
          solution: md`In the train's frame the ball starts with $5\ \text{m/s}$ upward and zero horizontal velocity. It accelerates at $g$ downward and, because of the pseudo force, at $a_0 = 2\ \text{m/s}^2$ towards the rear.

Time to return to the same height: $t = \dfrac{2u}{g} = \dfrac{2 \times 5}{10} = 1\ \text{s}$.

Horizontal shift relative to the train:

$$x = \tfrac12 a_0 t^2 = \tfrac12 (2)(1)^2 = 1\ \text{m} \ \text{towards the rear}.$$

Ground check: the ball keeps the train's velocity at the instant of release, while the train gains an extra $\tfrac12 a_0 t^2 = 1\ \text{m}$.`,
          commonMistakes: [
            "Choosing C: true only if the train moved with constant velocity.",
            "Choosing B: the pseudo force points opposite to the train's acceleration.",
            md`Choosing D: dropping the $\tfrac12$ in $\tfrac12 a_0t^2$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q9",
          topic: "static-and-kinetic-friction",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A box of mass $10\ \text{kg}$ rests on a horizontal floor; the coefficient of static friction is $0.75$. A rope can pull the box at any angle above the horizontal. What is the least pulling force that will just start the box moving?`,
          options: [
            { id: "A", text: md`$60\ \text{N}$` },
            { id: "B", text: md`$75\ \text{N}$` },
            { id: "C", text: md`$48\ \text{N}$` },
            { id: "D", text: md`$93.75\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            md`For a pull $F$ at angle $\theta$: $N = mg - F\sin\theta$, and sliding starts when $F\cos\theta = \mu_s N$.`,
            md`$F = \dfrac{\mu_s mg}{\cos\theta + \mu_s\sin\theta}$ is least when $\tan\theta = \mu_s$.`,
          ],
          solution: md`With the rope at angle $\theta$ above the horizontal, the normal force is $N = mg - F\sin\theta$. The box just starts to move when

$$F\cos\theta = \mu_s(mg - F\sin\theta) \quad\Rightarrow\quad F = \frac{\mu_s mg}{\cos\theta + \mu_s\sin\theta}.$$

The denominator has its greatest value, $\sqrt{1 + \mu_s^2}$, when $\tan\theta = \mu_s = 0.75$, i.e. $\theta = 37^\circ$. So

$$F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}} = \frac{0.75 \times 100}{1.25} = 60\ \text{N}.$$

Check at $37^\circ$: $N = 100 - 60(0.6) = 64\ \text{N}$ and $F\cos37^\circ = 48\ \text{N} = 0.75 \times 64$. ✓`,
          commonMistakes: [
            md`Choosing B: a horizontal pull, $\mu_s mg = 75\ \text{N}$, is not the least force.`,
            md`Choosing C: dropping the square root, $\mu_s mg/(1 + \mu_s^2)$.`,
            md`Choosing D: pulling at $37^\circ$ but forgetting that the rope reduces the normal force.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q10",
          topic: "dynamics-of-circular-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A road curve of radius $100\ \text{m}$ is banked at an angle $\theta$ with $\tan\theta = 0.4$. At what speed can a car take the curve without needing any friction?`,
          options: [
            { id: "A", text: md`$72\ \text{km/h}$` },
            { id: "B", text: md`$20\ \text{km/h}$` },
            { id: "C", text: md`$180\ \text{km/h}$` },
            { id: "D", text: md`$69.4\ \text{km/h}$` },
          ],
          correct: "A",
          hints: [
            md`With no friction: $N\cos\theta = mg$ and $N\sin\theta = mv^2/r$.`,
            md`$v^2 = rg\tan\theta$. Convert m/s to km/h at the end.`,
          ],
          solution: md`Dividing the two equations gives $\tan\theta = \dfrac{v^2}{rg}$, so

$$v = \sqrt{rg\tan\theta} = \sqrt{100 \times 10 \times 0.4} = 20\ \text{m/s} = 20 \times \frac{18}{5} = 72\ \text{km/h}.$$`,
          commonMistakes: [
            "Choosing B: leaving the answer in m/s but labelling it km/h.",
            md`Choosing C: inverting the relation, $v^2 = rg/\tan\theta$.`,
            md`Choosing D: using $\sin\theta$ instead of $\tan\theta$.`,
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
          key: "laws-of-motion-ct-q11",
          topic: "impulse",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          stem: md`A machine gun fires bullets of mass $20\ \text{g}$ each with a speed of $500\ \text{m/s}$. The person holding the gun can exert an average backward force of at most $150\ \text{N}$ on it. What is the largest number of bullets that can be fired per second while keeping the gun steady?`,
          answer: 15,
          hints: [
            "Each bullet carries away momentum mv. The average force on the gun equals the momentum given to bullets per second.",
            md`$F = n\,mv$, so $n = \dfrac{F}{mv}$.`,
          ],
          solution: md`Each bullet receives momentum $mv = 0.020 \times 500 = 10\ \text{kg m/s}$, and by the third law the gun receives an equal backward impulse. Firing $n$ bullets per second, the average backward force on the gun is

$$F = n\,mv = 10n\ \text{N}.$$

To hold the gun steady, $10n \le 150$, so $n \le 15$ bullets per second.`,
          commonMistakes: [
            md`Leaving the mass in grams: $150/(20 \times 500) = 0.015$.`,
            md`Using $2mv$ per bullet, as if the bullet bounced, which gives $7.5$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q12",
          topic: "conservation-of-linear-momentum",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 1.7,
          tolerance: 0.01,
          unit: "m/s",
          stem: md`A ball of mass $2\ \text{kg}$ moving at $3\ \text{m/s}$ along the $+x$ axis collides on a smooth horizontal surface with a ball of mass $3\ \text{kg}$ moving at $2\ \text{m/s}$ along the $+y$ axis. The balls stick together. Find the speed of the combined body just after the collision, in m/s, correct to two decimal places.`,
          hints: [
            "Momentum is conserved as a vector. Find the total momentum components.",
            md`$\vec P = 6\hat i + 6\hat j$ (kg m/s); the combined mass is $5\ \text{kg}$.`,
          ],
          solution: md`The total momentum before the collision is

$$\vec P = 2(3)\,\hat i + 3(2)\,\hat j = (6\hat i + 6\hat j)\ \text{kg m/s}, \qquad |\vec P| = 6\sqrt2 \approx 8.485\ \text{kg m/s}.$$

After sticking, the $5\ \text{kg}$ body carries the same momentum:

$$v = \frac{6\sqrt2}{5} \approx 1.697\ \text{m/s} \approx 1.70\ \text{m/s},$$

directed at $45^\circ$ between the $+x$ and $+y$ axes.`,
          commonMistakes: [
            md`Adding the momentum magnitudes: $12/5 = 2.40\ \text{m/s}$.`,
            md`Averaging the speeds: $2.5\ \text{m/s}$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q13",
          topic: "rolling-friction",
          exams: ["jee_main"],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          unit: "m",
          stem: md`A car moving at $15\ \text{m/s}$ on a level road is put in neutral and allowed to coast. The coefficient of rolling friction is $0.015$. Neglecting air resistance and the rotational inertia of the wheels, how far, in metres, does the car coast before stopping?`,
          answer: 750,
          hints: [
            md`The decelerating force is $\mu_r mg$, so the deceleration is $\mu_r g$.`,
            md`$s = \dfrac{u^2}{2\mu_r g}$.`,
          ],
          solution: md`The only horizontal force is rolling friction, $\mu_r mg$, so

$$a = \mu_r g = 0.015 \times 10 = 0.15\ \text{m/s}^2, \qquad s = \frac{u^2}{2a} = \frac{225}{0.3} = 750\ \text{m}.$$

In practice air resistance would stop the car much sooner from this speed.`,
          commonMistakes: [md`Dropping the factor 2: $1500\ \text{m}$.`],
        },
        {
          key: "laws-of-motion-ct-q14",
          topic: "static-and-kinetic-friction",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 16.67,
          tolerance: 0.08,
          unit: "N",
          stem: md`A block A of mass $4\ \text{kg}$ lies on a rough horizontal table ($\mu_s = 0.3$, $\mu_k = 0.25$). A light string tied to A passes horizontally over a light frictionless pulley at the edge of the table and supports a hanging block B of mass $2\ \text{kg}$. The system is released from rest. Find the tension in the string, in newtons, correct to two decimal places.`,
          hints: [
            md`First check that the blocks move: is $m_Bg$ larger than $\mu_s m_Ag$?`,
            md`While moving, friction on A is $\mu_k m_A g = 10\ \text{N}$. Then $a = \dfrac{20 - 10}{6}$ and $T = m_B(g - a)$.`,
          ],
          solution: md`**Does it move?** The pull available is B's weight, $20\ \text{N}$; the largest static friction on A is $0.3 \times 40 = 12\ \text{N}$. Since $20 > 12$, the blocks move.

**While moving,** kinetic friction on A is $\mu_k m_A g = 0.25 \times 40 = 10\ \text{N}$:

$$a = \frac{20 - 10}{4 + 2} = \frac{5}{3}\ \text{m/s}^2.$$

For B: $20 - T = 2a$, so

$$T = 20 - \frac{10}{3} = \frac{50}{3} \approx 16.67\ \text{N}.$$

Check on A: $T - 10 = \tfrac{20}{3} = 4 \times \tfrac53$. ✓`,
          commonMistakes: [
            md`Using static friction ($12\ \text{N}$) for the moving block: $a = \tfrac43\ \text{m/s}^2$, $T \approx 17.33\ \text{N}$.`,
            md`Taking the tension as B's weight, $20\ \text{N}$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q15",
          topic: "newtons-third-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          unit: "m/s²",
          stem: md`A child of mass $25\ \text{kg}$ climbs a vertical rope hanging from a ceiling hook. The rope can withstand a tension of at most $350\ \text{N}$, and its mass is negligible. What is the greatest upward acceleration, in $\text{m/s}^2$, with which the child can climb without breaking the rope?`,
          answer: 4,
          hints: [
            "The child pulls down on the rope; by the third law the rope pulls the child up with the same force, equal to the tension.",
            md`For the child: $T - mg = ma$, with $T \le 350\ \text{N}$.`,
          ],
          solution: md`To climb, the child grips the rope and pulls down on it. By the third law the rope pulls the child **up** with an equal force, and for a light rope this equals the tension $T$. For the child:

$$T - mg = ma \quad\Rightarrow\quad a = \frac{T - mg}{m}.$$

With $T_{\max} = 350\ \text{N}$ and $mg = 250\ \text{N}$:

$$a_{\max} = \frac{350 - 250}{25} = 4\ \text{m/s}^2.$$`,
          commonMistakes: [
            md`Dividing the full tension by the mass: $350/25 = 14\ \text{m/s}^2$.`,
            "Assuming the rope pulls the child down because the child pulls the rope down.",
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
          key: "laws-of-motion-ct-q16",
          topic: "inertial-and-accelerated-frames",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`A wedge with a smooth sloping face inclined at $37^\circ$ to the horizontal rests on a smooth horizontal floor. A block of mass $1\ \text{kg}$ is placed on the sloping face. A horizontal force applied to the wedge's vertical face gives the wedge a constant acceleration $a$ in the direction from its vertical face towards its sloping face, and the block stays at rest relative to the wedge. Which of the following is/are correct? (Take $\tan37^\circ = 0.75$, $\cos37^\circ = 0.8$.)`,
          options: [
            { id: "A", text: md`$a = 7.5\ \text{m/s}^2$` },
            { id: "B", text: md`The normal force exerted by the wedge on the block is $12.5\ \text{N}$.` },
            { id: "C", text: md`In the wedge's frame, the pseudo force on the block is $7.5\ \text{N}$, directed along the wedge's acceleration.` },
            { id: "D", text: "If the wedge's acceleration is increased slightly, the block starts to move up the sloping face relative to the wedge." },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`In the wedge's frame, the block is in equilibrium under $mg$, $N$ and the pseudo force $ma$ opposite to the wedge's acceleration.`,
            md`Vertical: $N\cos37^\circ = mg$. Horizontal: $N\sin37^\circ = ma$.`,
          ],
          solution: md`The normal force on the block is perpendicular to the sloping face; its horizontal component points in the direction of the wedge's acceleration, and it is the only horizontal real force on the block.

**Ground frame:** $N\cos37^\circ = mg$ and $N\sin37^\circ = ma$.

- **A — correct.** Dividing: $a = g\tan37^\circ = 10 \times 0.75 = 7.5\ \text{m/s}^2$.
- **B — correct.** $N = \dfrac{mg}{\cos37^\circ} = \dfrac{10}{0.8} = 12.5\ \text{N}$.
- **C — incorrect.** The pseudo force has magnitude $ma = 7.5\ \text{N}$ but points **opposite** to the wedge's acceleration.
- **D — correct.** In the wedge's frame, a larger pseudo force pushes the block into and up the slope: the component of the pseudo force up the slope, $ma\cos37^\circ$, then exceeds the component of the weight down the slope, $mg\sin37^\circ$, so the block slides up the face relative to the wedge.`,
          commonMistakes: [
            "Marking C: pseudo forces always point opposite to the frame's acceleration.",
            md`Rejecting B by using $N = mg\cos37^\circ = 8\ \text{N}$, which ignores the block's horizontal acceleration.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q17",
          topic: "static-and-kinetic-friction",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`A block P of mass $2\ \text{kg}$ rests on top of a block Q of mass $3\ \text{kg}$, which lies on a smooth horizontal floor. Between P and Q, $\mu_s = 0.5$ and $\mu_k = 0.4$. A horizontal force $F = 30\ \text{N}$ is applied to Q. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The blocks move together with an acceleration of $6\ \text{m/s}^2$.` },
            { id: "B", text: md`The acceleration of P is $4\ \text{m/s}^2$.` },
            { id: "C", text: md`The acceleration of Q is approximately $7.33\ \text{m/s}^2$.` },
            { id: "D", text: md`The largest force on Q for which the two blocks move together is $25\ \text{N}$.` },
          ],
          correct: ["B", "C", "D"],
          hints: [
            md`P is accelerated only by friction from Q, so its acceleration can be at most $\mu_s g$.`,
            md`If $F$ exceeds $(m_P + m_Q)\mu_s g$, the blocks slip; then kinetic friction $\mu_k m_P g$ acts on each.`,
          ],
          solution: md`**Largest force for moving together.** P's acceleration is at most $\mu_s g = 5\ \text{m/s}^2$, so the largest common acceleration is $5\ \text{m/s}^2$ and

$$F_{\max} = (2 + 3) \times 5 = 25\ \text{N}. \quad (\text{D correct})$$

**At $F = 30\ \text{N} > 25\ \text{N}$** the blocks slip (A is wrong). Kinetic friction $\mu_k m_P g = 0.4 \times 20 = 8\ \text{N}$ acts forward on P and backward on Q:

$$a_P = \frac{8}{2} = 4\ \text{m/s}^2 \ (\text{B correct}), \qquad a_Q = \frac{30 - 8}{3} = \frac{22}{3} \approx 7.33\ \text{m/s}^2 \ (\text{C correct}).$$

Assuming the blocks move together would give $30/5 = 6\ \text{m/s}^2$, which needs friction $2 \times 6 = 12\ \text{N}$ on P, more than the limit $10\ \text{N}$; so that assumption fails.`,
          commonMistakes: [
            "Marking A without checking whether the friction needed exceeds the limiting value.",
            md`Using $\mu_s$ instead of $\mu_k$ once the blocks slip, which gives $a_P = 5\ \text{m/s}^2$.`,
          ],
        },
        {
          key: "laws-of-motion-ct-q18",
          topic: "dynamics-of-circular-motion",
          exams: ["jee_advanced"],
          difficulty: 5,
          estimatedSeconds: 240,
          type: "multiple_correct",
          stem: md`A road curve of radius $100\ \text{m}$ is banked at an angle $\theta$ with $\tan\theta = 0.2$. The coefficient of static friction between the tyres and the road is $0.3$. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The speed at which no friction is needed is about $14.1\ \text{m/s}$.` },
            { id: "B", text: "A car can stand parked on this curve without sliding down the banking." },
            { id: "C", text: md`The maximum speed at which a car can take the curve without skidding is about $23.1\ \text{m/s}$.` },
            { id: "D", text: "When a car takes the curve faster than the no-friction speed, friction on its tyres acts up the slope." },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`No-friction speed: $v_0^2 = rg\tan\theta$. Maximum speed: $v_{\max}^2 = rg\dfrac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}$.`,
            md`A parked car stays put if $\tan\theta \le \mu_s$. Above $v_0$, which way does the car tend to slide?`,
          ],
          solution: md`Here $rg = 1000\ \text{m}^2/\text{s}^2$.

- **A — correct.** $v_0 = \sqrt{rg\tan\theta} = \sqrt{200} \approx 14.1\ \text{m/s}$.
- **B — correct.** A parked car is a block on an incline; it stays at rest if $\tan\theta \le \mu_s$, and $0.2 \le 0.3$. (Equivalently, $v_{\min}^2 = rg\dfrac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}$ is negative, so $v_{\min} = 0$.)
- **C — correct.** $v_{\max}^2 = 1000 \times \dfrac{0.3 + 0.2}{1 - 0.06} = \dfrac{500}{0.94} \approx 531.9$, so $v_{\max} \approx 23.1\ \text{m/s}$.
- **D — incorrect.** Above $v_0$ the car tends to slide up and outward, so friction acts **down** the slope, adding to the inward force.`,
          commonMistakes: [
            "Marking D: friction acts up the slope only below the no-friction speed.",
            md`Rejecting B by assuming a banked road always needs a minimum speed: that is true only if $\tan\theta > \mu_s$.`,
          ],
        },
      ],
    },
  ],
};
