import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "centre-of-mass-and-system-of-particles-chapter-test",
  title: "Chapter Test: Centre of Mass and System of Particles",
  description: md`A 60-minute timed test covering all four topics of the chapter, in the JEE Main format with a JEE Advanced-style multiple-correct section at the end.`,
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
          key: "centre-of-mass-and-system-of-particles-ct-q1",
          topic: "centre-of-mass-of-two-particle-system",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`A $2\ \text{kg}$ particle is at $(-1\ \text{m}, 3\ \text{m})$ and a $3\ \text{kg}$ particle is at $(4\ \text{m}, -2\ \text{m})$. What are the coordinates of their centre of mass?`,
          options: [
            { id: "A", text: md`$(2\ \text{m}, 0)$` },
            { id: "B", text: md`$(1.5\ \text{m}, 0.5\ \text{m})$` },
            { id: "C", text: md`$(1\ \text{m}, 1\ \text{m})$` },
            { id: "D", text: md`$(10\ \text{m}, 0)$` },
          ],
          correct: "A",
          hints: [
            "Work out each coordinate as a mass-weighted average.",
            md`$x_{\text{cm}} = \dfrac{2(-1) + 3(4)}{5}$ and $y_{\text{cm}} = \dfrac{2(3) + 3(-2)}{5}$.`,
          ],
          solution: md`$$x_{\text{cm}} = \frac{2(-1) + 3(4)}{5} = \frac{10}{5} = 2\ \text{m}, \qquad y_{\text{cm}} = \frac{2(3) + 3(-2)}{5} = 0.$$

The centre of mass is at $(2\ \text{m}, 0)$, three-fifths of the way from the $2\ \text{kg}$ particle to the $3\ \text{kg}$ particle.`,
          commonMistakes: [
            "Choosing B: the midpoint, ignoring the unequal masses.",
            "Choosing C: the masses were swapped.",
            "Choosing D: forgetting to divide by the total mass.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q2",
          topic: "centre-of-mass-of-two-particle-system",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`The Sun is about $3.3 \times 10^5$ times as massive as the Earth, and the distance between their centres is about $1.5 \times 10^8\ \text{km}$. Treating both as particles, where is the centre of mass of the Sun–Earth system?`,
          options: [
            { id: "A", text: md`About $455\ \text{km}$ from the centre of the Sun` },
            { id: "B", text: md`About $455\ \text{km}$ from the centre of the Earth` },
            { id: "C", text: md`About $7.5 \times 10^7\ \text{km}$ from the centre of the Sun` },
            { id: "D", text: md`About $4550\ \text{km}$ from the centre of the Sun` },
          ],
          correct: "A",
          hints: [
            "The centre of mass is nearer the heavier body.",
            md`Distance from the Sun $= \dfrac{m_E\,d}{m_S + m_E} = \dfrac{d}{3.3 \times 10^5 + 1}$.`,
          ],
          solution: md`With $m_S = 3.3 \times 10^5\,m_E$:

$$r_{\text{Sun}} = \frac{m_E\,d}{m_S + m_E} = \frac{1.5 \times 10^8}{3.3 \times 10^5 + 1}\ \text{km} \approx 455\ \text{km}.$$

This is far less than the Sun's radius (about $7 \times 10^5\ \text{km}$), so the centre of mass lies deep inside the Sun.`,
          commonMistakes: [
            "Choosing B: the inverse-ratio rule was applied the wrong way round.",
            "Choosing C: taking the midpoint.",
            "Choosing D: a slip of a power of ten in the division.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q3",
          topic: "centre-of-mass-of-rigid-body",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`A uniform thin plate is cut in the shape of a semicircle of radius $30\ \text{cm}$. How far is its centre of mass from the centre of the straight edge?`,
          options: [
            { id: "A", text: md`$12.7\ \text{cm}$` },
            { id: "B", text: md`$19.1\ \text{cm}$` },
            { id: "C", text: md`$15.0\ \text{cm}$` },
            { id: "D", text: md`$11.25\ \text{cm}$` },
          ],
          correct: "A",
          hints: [
            "Is this a ring (wire) or a disc (plate)? The results differ.",
            md`For a semicircular disc, $y_{\text{cm}} = \dfrac{4R}{3\pi}$.`,
          ],
          solution: md`For a uniform semicircular disc,

$$y_{\text{cm}} = \frac{4R}{3\pi} = \frac{4 \times 30}{3\pi} = \frac{40}{\pi} \approx 12.7\ \text{cm}$$

from the centre, along the axis of symmetry.`,
          commonMistakes: [
            md`Choosing 19.1 cm: that is $2R/\pi$, the result for a semicircular **wire**.`,
            "Choosing 15.0 cm: assuming the centre of mass is at half the radius.",
            md`Choosing 11.25 cm: that is $3R/8$, the result for a solid hemisphere.`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q4",
          topic: "centre-of-mass-of-rigid-body",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`From a uniform solid sphere of radius $R$, a spherical cavity of radius $R/2$ is scooped out, so that the cavity touches the outer surface of the sphere from inside. Where is the centre of mass of the remaining body?`,
          options: [
            { id: "A", text: md`At $R/14$ from the centre of the sphere, on the side away from the cavity` },
            { id: "B", text: md`At $R/14$ from the centre of the sphere, on the side of the cavity` },
            { id: "C", text: md`At $R/16$ from the centre of the sphere, on the side away from the cavity` },
            { id: "D", text: md`At $R/6$ from the centre of the sphere, on the side away from the cavity` },
          ],
          correct: "A",
          hints: [
            md`The removed sphere has $(1/2)^3 = 1/8$ of the volume, hence $M/8$ of the mass, centred $R/2$ from the centre.`,
            md`Use $x_{\text{cm}} = -\dfrac{M_2x_2}{M_1 - M_2}$ with the origin at the sphere's centre.`,
          ],
          solution: md`Origin at the centre of the full sphere (mass $M$); the cavity's centre is at $x = R/2$. The removed mass is $M/8$ (volume scales as radius cubed). Treating the cavity as negative mass:

$$x_{\text{cm}} = \frac{M(0) - \frac{M}{8}\cdot\frac{R}{2}}{M - \frac{M}{8}} = \frac{-MR/16}{7M/8} = -\frac{R}{14}.$$

The centre of mass is $R/14$ from the centre, on the side opposite the cavity.`,
          commonMistakes: [
            "Choosing B: the centre of mass shifts away from a hole, not toward it.",
            md`Choosing C: dividing by the full mass $M$ instead of the remaining $7M/8$.`,
            md`Choosing D: taking the removed mass as $M/4$ (scaling with area, as for a disc) instead of $M/8$.`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q5",
          topic: "motion-of-centre-of-mass",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Two small magnets of masses $1\ \text{kg}$ and $2\ \text{kg}$ are held $1.2\ \text{m}$ apart on a smooth horizontal surface and released from rest. They move toward each other under their mutual attraction alone. Where do they meet?`,
          options: [
            { id: "A", text: md`$0.8\ \text{m}$ from the initial position of the $1\ \text{kg}$ magnet` },
            { id: "B", text: md`$0.4\ \text{m}$ from the initial position of the $1\ \text{kg}$ magnet` },
            { id: "C", text: md`$0.6\ \text{m}$ from each initial position` },
            { id: "D", text: md`$0.8\ \text{m}$ from the initial position of the $2\ \text{kg}$ magnet` },
          ],
          correct: "A",
          hints: [
            "The forces between the magnets are internal; what does that mean for their centre of mass?",
            "They meet at their centre of mass, which never moves.",
          ],
          solution: md`The attraction is internal and there is no horizontal external force, so the centre of mass, initially at rest, stays put. The magnets must meet there. Its distance from the $1\ \text{kg}$ magnet is

$$r_1 = \frac{m_2\,d}{m_1 + m_2} = \frac{2 \times 1.2}{3} = 0.8\ \text{m}.$$

The lighter magnet moves $0.8\ \text{m}$ and the heavier one $0.4\ \text{m}$.`,
          commonMistakes: [
            "Choosing B or D: the inverse-ratio rule was reversed.",
            "Choosing C: assuming equal displacements for unequal masses.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q6",
          topic: "motion-of-centre-of-mass",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A $2\ \text{kg}$ particle has an acceleration of $3\ \text{m/s}^2$ due east, and a $4\ \text{kg}$ particle has an acceleration of $3\ \text{m/s}^2$ due north. What is the magnitude of the acceleration of their centre of mass?`,
          options: [
            { id: "A", text: md`$2.24\ \text{m/s}^2$` },
            { id: "B", text: md`$3.0\ \text{m/s}^2$` },
            { id: "C", text: md`$2.0\ \text{m/s}^2$` },
            { id: "D", text: md`$4.24\ \text{m/s}^2$` },
          ],
          correct: "A",
          hints: [
            md`$\vec{a}_{\text{cm}} = \dfrac{m_1\vec{a}_1 + m_2\vec{a}_2}{m_1 + m_2}$; work with east and north components.`,
            md`East component $\dfrac{2 \times 3}{6}$, north component $\dfrac{4 \times 3}{6}$.`,
          ],
          solution: md`Taking east as $x$ and north as $y$:

$$a_x = \frac{2 \times 3}{6} = 1\ \text{m/s}^2, \qquad a_y = \frac{4 \times 3}{6} = 2\ \text{m/s}^2.$$

$$|\vec{a}_{\text{cm}}| = \sqrt{1^2 + 2^2} = \sqrt{5} \approx 2.24\ \text{m/s}^2.$$`,
          commonMistakes: [
            "Choosing B: assuming that equal magnitudes give the same magnitude for the centre of mass.",
            "Choosing C: keeping only the north component.",
            md`Choosing D: adding the accelerations as vectors without weighting by mass ($3\sqrt{2}$).`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q7",
          topic: "motion-of-centre-of-mass",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A $10\ \text{kg}$ dog stands on a $40\ \text{kg}$ flat-bottomed boat floating at rest in still water. The dog is $20\ \text{m}$ from the shore. It walks $8\ \text{m}$ along the boat toward the shore and stops. Neglecting water resistance, how far is the dog from the shore now?`,
          options: [
            { id: "A", text: md`$12.0\ \text{m}$` },
            { id: "B", text: md`$13.6\ \text{m}$` },
            { id: "C", text: md`$14.0\ \text{m}$` },
            { id: "D", text: md`$10.4\ \text{m}$` },
          ],
          correct: "B",
          hints: [
            "As the dog walks toward the shore, the boat moves away from it. The horizontal centre of mass stays fixed.",
            md`If the boat moves $d$ away from the shore, the dog moves $8 - d$ toward it: $10(8 - d) = 40d$.`,
          ],
          solution: md`No horizontal external force acts on dog + boat, which start at rest, so their centre of mass stays fixed.

$$10(8 - d) = 40\,d \quad\Rightarrow\quad d = 1.6\ \text{m}.$$

The boat moves $1.6\ \text{m}$ away from the shore and the dog moves $8 - 1.6 = 6.4\ \text{m}$ toward it. New distance from the shore: $20 - 6.4 = 13.6\ \text{m}$.`,
          commonMistakes: [
            "Choosing A: ignoring the motion of the boat.",
            md`Choosing C: using $10 \times 8 = 40d$ (dog's displacement relative to the boat), so $d = 2\ \text{m}$.`,
            "Choosing D: moving the boat toward the shore instead of away from it.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q8",
          topic: "momentum-of-system-of-particles",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A machine gun fires $10$ bullets per second, each of mass $20\ \text{g}$, with a speed of $500\ \text{m/s}$. What average force must the gunner apply to hold the gun stationary?`,
          options: [
            { id: "A", text: md`$100\ \text{N}$` },
            { id: "B", text: md`$10\ \text{N}$` },
            { id: "C", text: md`$1000\ \text{N}$` },
            { id: "D", text: md`$5000\ \text{N}$` },
          ],
          correct: "A",
          hints: [
            "Force equals the rate at which momentum is given to the bullets.",
            md`Momentum per second $= n \times mv$.`,
          ],
          solution: md`Each bullet receives momentum $mv = 0.02 \times 500 = 10\ \text{kg m/s}$. Ten bullets per second means momentum is delivered at $100\ \text{kg m/s}$ per second, so the gun is pushed back with an average force of $100\ \text{N}$, which the gunner must balance:

$$F = n\,mv = 10 \times 0.02 \times 500 = 100\ \text{N}.$$`,
          commonMistakes: [
            "Choosing B: that is the momentum of a single bullet, not the rate.",
            "Choosing C: taking the mass as 200 g (a unit slip).",
            "Choosing D: leaving out the mass of the bullet.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q9",
          topic: "momentum-of-system-of-particles",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`A $2\ \text{kg}$ ball falling vertically hits the floor at $10\ \text{m/s}$ and rebounds vertically at $6\ \text{m/s}$. What impulse does the floor exert on the ball?`,
          options: [
            { id: "A", text: md`$32\ \text{N s}$ upward` },
            { id: "B", text: md`$8\ \text{N s}$ upward` },
            { id: "C", text: md`$32\ \text{N s}$ downward` },
            { id: "D", text: md`$20\ \text{N s}$ upward` },
          ],
          correct: "A",
          hints: [
            "Impulse equals the change in momentum, as a vector.",
            md`Take upward as positive: $p_i = -20\ \text{kg m/s}$, $p_f = +12\ \text{kg m/s}$.`,
          ],
          solution: md`Taking upward as positive:

$$J = p_f - p_i = 2(6) - 2(-10) = 12 + 20 = 32\ \text{N s}, \text{ upward}.$$

(The impulse of gravity during the brief contact is negligible.)`,
          commonMistakes: [
            "Choosing B: subtracting the speeds, ignoring the reversal of direction.",
            "Choosing C: the floor pushes upward, so its impulse is upward.",
            "Choosing D: counting only the impulse needed to stop the ball.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q10",
          topic: "momentum-of-system-of-particles",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A cart full of sand moves at constant speed along a smooth horizontal track. Sand leaks out through a small hole in the floor of the cart, falling vertically downward relative to the cart. As the sand leaks out, the speed of the cart:`,
          options: [
            { id: "A", text: "increases, because the cart becomes lighter" },
            { id: "B", text: "decreases, because the sand carries away momentum" },
            { id: "C", text: "remains the same" },
            { id: "D", text: "first increases and then decreases" },
          ],
          correct: "C",
          hints: [
            "What is the horizontal velocity of a grain of sand just after it leaves the cart?",
            "Does the leaking sand push the cart horizontally?",
          ],
          solution: md`Each grain leaves with zero velocity relative to the cart in the horizontal direction, so it leaves with the cart's own horizontal velocity and carries away exactly its own share of momentum. There is no horizontal force between the sand and the cart, and the track is smooth, so the remaining cart has no horizontal force on it: its speed stays the same.

(Writing $Mv = \text{constant}$ for the cart alone, which would make $v$ increase, is wrong: the sand that has left still carries its momentum.)`,
          commonMistakes: [
            md`Choosing A: applying $Mv = \text{constant}$ to the cart alone while ignoring the momentum carried by the sand.`,
            "Choosing B: the sand carries away momentum, but also mass, in the same proportion.",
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
          key: "centre-of-mass-and-system-of-particles-ct-q11",
          topic: "centre-of-mass-of-two-particle-system",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 0.73,
          tolerance: 0.01,
          unit: "m",
          stem: md`Particles of masses $1\ \text{kg}$, $2\ \text{kg}$ and $3\ \text{kg}$ are placed at the vertices A, B and C respectively of an equilateral triangle of side $1\ \text{m}$. Find the distance of the centre of mass of the system from A, in metres, correct to two decimal places.`,
          hints: [
            md`Put A at the origin and B at $(1, 0)$; then C is at $\left(\tfrac12, \tfrac{\sqrt{3}}{2}\right)$.`,
            md`$x_{\text{cm}} = \dfrac{2(1) + 3(0.5)}{6}$, $y_{\text{cm}} = \dfrac{3(\sqrt{3}/2)}{6}$.`,
          ],
          solution: md`With A at $(0, 0)$, B at $(1, 0)$ and C at $(0.5, \sqrt{3}/2)$, total mass $6\ \text{kg}$:

$$x_{\text{cm}} = \frac{1(0) + 2(1) + 3(0.5)}{6} = \frac{3.5}{6} \approx 0.583\ \text{m}, \qquad y_{\text{cm}} = \frac{3 \times 0.866}{6} \approx 0.433\ \text{m}.$$

$$d = \sqrt{0.583^2 + 0.433^2} = \sqrt{0.340 + 0.1875} \approx \sqrt{0.528} \approx 0.73\ \text{m}.$$`,
          commonMistakes: [
            md`Taking the centroid, $\tfrac{1}{\sqrt{3}} \approx 0.58\ \text{m}$ from A, which is correct only for equal masses.`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q12",
          topic: "centre-of-mass-of-rigid-body",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 70,
          unit: "cm",
          stem: md`A rod of length $L = 1.2\ \text{m}$ lies along the $x$-axis from $x = 0$ to $x = L$. Its linear mass density varies as $\lambda = \lambda_0\left(1 + \dfrac{2x}{L}\right)$. Find the $x$-coordinate of its centre of mass, in centimetres.`,
          hints: [
            md`$M = \displaystyle\int_0^L \lambda\,dx$ and $\displaystyle\int_0^L x\lambda\,dx$; their ratio is $x_{\text{cm}}$.`,
            md`$M = 2\lambda_0L$ and $\int x\lambda\,dx = \tfrac76\lambda_0L^2$.`,
          ],
          solution: md`$$M = \int_0^L \lambda_0\left(1 + \frac{2x}{L}\right)dx = \lambda_0(L + L) = 2\lambda_0L.$$

$$\int_0^L x\,\lambda_0\left(1 + \frac{2x}{L}\right)dx = \lambda_0\left(\frac{L^2}{2} + \frac{2L^2}{3}\right) = \frac{7}{6}\lambda_0L^2.$$

$$x_{\text{cm}} = \frac{\tfrac76\lambda_0L^2}{2\lambda_0L} = \frac{7L}{12} = \frac{7 \times 1.2}{12} = 0.7\ \text{m} = 70\ \text{cm}.$$`,
          commonMistakes: [
            md`Answering 60 cm: placing the centre of mass at the midpoint as for a uniform rod.`,
            md`Taking $M = \lambda_0L$, as if the density were uniform at its minimum value.`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q13",
          topic: "motion-of-centre-of-mass",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 80,
          unit: "m",
          stem: md`A shell is fired from level ground with a speed of $20\ \text{m/s}$ at $45^\circ$ to the horizontal. At the highest point of its path it explodes into two fragments whose masses are in the ratio $2 : 1$. The heavier fragment is left momentarily at rest and falls vertically. How far from the gun, in metres, does the lighter fragment land? Take $g = 10\ \text{m/s}^2$ and neglect air resistance.`,
          hints: [
            md`The range of the unexploded shell is $R = \dfrac{u^2\sin 2\theta}{g}$. The highest point is at $R/2$.`,
            md`Both fragments start from the top with zero vertical velocity and land together, so $2m\left(\tfrac{R}{2}\right) + m\,x = 3m\,R$.`,
          ],
          solution: md`The unexploded shell's range is

$$R = \frac{u^2\sin 90^\circ}{g} = \frac{400}{10} = 40\ \text{m},$$

and the highest point is at $x = 20\ \text{m}$. The heavier fragment (mass $2m$) falls vertically and lands at $x = 20\ \text{m}$.

Both fragments leave the top with zero vertical velocity, so they land together, when the centre of mass is at $x = 40\ \text{m}$:

$$2m(20) + m\,x = 3m(40) \quad\Rightarrow\quad x = 80\ \text{m}.$$

Check: at the top the shell moves at $u\cos 45^\circ$; after the explosion the light fragment has $3u\cos 45^\circ$ and covers $3 \times 20 = 60\ \text{m}$ beyond the top. ✓`,
          commonMistakes: [
            md`Swapping the fragments (letting the lighter one fall vertically): $m(20) + 2m\,x = 3m(40)$ gives $50\ \text{m}$.`,
            md`Assuming the light fragment lands at the original range, $40\ \text{m}$.`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q14",
          topic: "momentum-of-system-of-particles",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 120,
          unit: "kg/s",
          stem: md`A rocket of total mass $2000\ \text{kg}$ is set for vertical launch. Its exhaust gases leave at $500\ \text{m/s}$ relative to the rocket. At what rate, in kg/s, must it burn fuel to give the rocket an initial upward acceleration of $20\ \text{m/s}^2$? Take $g = 10\ \text{m/s}^2$.`,
          hints: [
            md`Thrust $= u\,\left|\dfrac{dm}{dt}\right|$. The net upward force is thrust minus weight.`,
            md`$u\left|\dfrac{dm}{dt}\right| - mg = ma$.`,
          ],
          solution: md`Newton's second law for the rocket at launch:

$$u\left|\frac{dm}{dt}\right| - mg = ma \quad\Rightarrow\quad \left|\frac{dm}{dt}\right| = \frac{m(g + a)}{u} = \frac{2000 \times (10 + 20)}{500} = 120\ \text{kg/s}.$$`,
          commonMistakes: [
            md`Answering 80 kg/s: forgetting that the thrust must also support the weight.`,
            md`Answering 40 kg/s: using $g$ alone (thrust just equal to the weight).`,
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q15",
          topic: "momentum-of-system-of-particles",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 28.28,
          tolerance: 0.14,
          unit: "m/s",
          stem: md`A bomb moving at $10\ \text{m/s}$ along the $+x$ direction in gravity-free space explodes into two fragments of equal mass. One fragment moves off along the $+y$ direction at $20\ \text{m/s}$. Find the speed of the other fragment, in m/s, correct to two decimal places.`,
          hints: [
            md`Momentum before $= M(10\,\hat{i})$. After $= \tfrac{M}{2}(20\,\hat{j}) + \tfrac{M}{2}\vec{v}$.`,
            md`Solve for $\vec{v}$: its components are $(20, -20)\ \text{m/s}$.`,
          ],
          solution: md`Momentum conservation:

$$M(10\,\hat{i}) = \frac{M}{2}(20\,\hat{j}) + \frac{M}{2}\vec{v} \quad\Rightarrow\quad \vec{v} = 20\,\hat{i} - 20\,\hat{j}\ \text{m/s}.$$

$$|\vec{v}| = \sqrt{20^2 + 20^2} = 20\sqrt{2} \approx 28.28\ \text{m/s},$$

at $45^\circ$ below the $+x$ axis.`,
          commonMistakes: [
            md`Ignoring the bomb's initial momentum and answering $20\ \text{m/s}$ along $-y$.`,
            md`Forgetting that each fragment has only half the mass, which gives $\vec{v} = 10\,\hat{i} - 20\,\hat{j}$ and $22.36\ \text{m/s}$.`,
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
          key: "centre-of-mass-and-system-of-particles-ct-q16",
          topic: "centre-of-mass-of-rigid-body",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "multiple_correct",
          stem: md`For uniform bodies, which of the following statements about the position of the centre of mass is/are correct? ($R$ is a radius and $h$ a height.)`,
          options: [
            { id: "A", text: md`A semicircular wire: at $\dfrac{2R}{\pi}$ from the centre.` },
            { id: "B", text: md`A solid hemisphere: at $\dfrac{3R}{8}$ from the centre of its flat face.` },
            { id: "C", text: md`A hollow cone (curved surface only): at $\dfrac{h}{3}$ above its base.` },
            { id: "D", text: md`A solid cone: at $\dfrac{h}{4}$ from its apex.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            "Recall the standard results, and be careful about which point each distance is measured from.",
            md`For a solid cone, slice into discs: mass at height $y$ is proportional to $(h - y)^2$.`,
          ],
          solution: md`- **A — correct.** $y_{\text{cm}} = \dfrac{1}{\pi R}\displaystyle\int_0^\pi R\sin\theta\,R\,d\theta = \dfrac{2R}{\pi}$.
- **B — correct.** Slicing into discs gives $\dfrac{3R}{8}$ from the flat face.
- **C — correct.** The curved surface is like a triangle rolled up: its area at height $y$ is proportional to $(h - y)$, giving $\dfrac{h}{3}$ above the base.
- **D — incorrect.** A solid cone's centre of mass is $\dfrac{h}{4}$ above the **base**, i.e. $\dfrac{3h}{4}$ from the apex.`,
          commonMistakes: ["Marking D: measuring the solid cone's h/4 from the apex instead of from the base."],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q17",
          topic: "motion-of-centre-of-mass",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`Block A of mass $1\ \text{kg}$ moves at $6\ \text{m/s}$ on a smooth horizontal floor toward block B of mass $2\ \text{kg}$, which is at rest with a light spring attached to its front face. A strikes the spring, compresses it, and the blocks later separate. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`The velocity of the centre of mass of the two blocks is $2\ \text{m/s}$ throughout.` },
            { id: "B", text: md`At maximum compression of the spring, both blocks move with velocity $2\ \text{m/s}$.` },
            { id: "C", text: md`The maximum elastic potential energy stored in the spring is $18\ \text{J}$.` },
            { id: "D", text: md`The total linear momentum of the two blocks remains $6\ \text{kg m/s}$ throughout.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            "The spring force is internal; the floor is smooth.",
            md`At maximum compression the blocks have the same velocity. Energy stored $= K_{\text{initial}} - K$ at that instant.`,
          ],
          solution: md`The spring forces are internal and the floor is smooth, so momentum is conserved.

- **D — correct.** $P = 1 \times 6 = 6\ \text{kg m/s}$ at all times.
- **A — correct.** $v_{\text{cm}} = \dfrac{P}{M} = \dfrac{6}{3} = 2\ \text{m/s}$, constant.
- **B — correct.** At maximum compression the spring length is momentarily not changing, so the blocks have the same velocity, which must be $v_{\text{cm}} = 2\ \text{m/s}$.
- **C — incorrect.** At maximum compression the kinetic energy is $\tfrac12(3)(2)^2 = 6\ \text{J}$, so the stored energy is $18 - 6 = 12\ \text{J}$, not the full $18\ \text{J}$.`,
          commonMistakes: [
            "Marking C: assuming all the kinetic energy goes into the spring; the kinetic energy of the centre-of-mass motion (6 J) cannot be converted, because momentum must be conserved.",
          ],
        },
        {
          key: "centre-of-mass-and-system-of-particles-ct-q18",
          topic: "momentum-of-system-of-particles",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`A shell at rest in gravity-free space bursts into three fragments that fly off in different directions. Which of the following statements is/are necessarily correct?`,
          options: [
            { id: "A", text: "The velocities of the three fragments lie in one plane." },
            { id: "B", text: "The centre of mass of the fragments remains at rest." },
            { id: "C", text: "The total kinetic energy of the fragments is zero." },
            { id: "D", text: "Two of the fragments move in exactly opposite directions." },
          ],
          correct: ["A", "B"],
          hints: [
            "The total momentum is zero before and after the burst.",
            "Three vectors that add up to zero form a closed triangle.",
          ],
          solution: md`No external force acts, so the total momentum stays zero.

- **A — correct.** $\vec{p}_1 + \vec{p}_2 + \vec{p}_3 = 0$, so $\vec{p}_3 = -(\vec{p}_1 + \vec{p}_2)$ lies in the plane of $\vec{p}_1$ and $\vec{p}_2$. Each velocity is parallel to its momentum, so the velocities are coplanar.
- **B — correct.** $\vec{v}_{\text{cm}} = \vec{P}/M = 0$, and the centre of mass started at rest.
- **C — incorrect.** Kinetic energy is never negative, so moving fragments have positive total kinetic energy; it comes from the chemical energy of the explosive.
- **D — incorrect.** The three momenta form a closed triangle, which in general has no two sides along the same line. Exactly opposite directions are required only when there are two fragments.`,
          commonMistakes: [
            "Marking C: confusing zero total momentum (a vector sum) with zero total kinetic energy (a sum of non-negative terms).",
            "Marking D: carrying over the two-fragment result.",
          ],
        },
      ],
    },
  ],
};
