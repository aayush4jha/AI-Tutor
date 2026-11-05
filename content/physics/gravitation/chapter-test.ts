import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;
const ADV = ["jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "gravitation-chapter-test",
  title: "Chapter Test: Gravitation",
  description: md`A 60-minute timed test covering all eight topics of Gravitation: two sections in the JEE Main format and a final JEE Advanced-style section with one or more correct options.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Use the data given in each question. Where a value is not given, take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, $g = 9.8\ \text{m/s}^2$ at the Earth's surface and $R = 6400\ \text{km}$ for the Earth's radius. Treat the Earth as a uniform sphere and ignore its rotation and air resistance unless a question says otherwise.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Answers within the stated tolerance of the correct value are accepted, so round as the question asks.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the exact scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section, so skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "gravitation-ct-q1",
          topic: "universal-law-of-gravitation",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Point masses $4m$ and $m$ are fixed a distance $d$ apart. A third point mass $m_0$ is placed on the line through them, **outside** the segment joining them, on the side of $m$, at a distance $d$ from $m$. What is the magnitude of the net gravitational force on $m_0$?`,
          options: [
            { id: "A", text: md`$\dfrac{2Gmm_0}{d^2}$` },
            { id: "B", text: "Zero" },
            { id: "C", text: md`$\dfrac{5Gmm_0}{d^2}$` },
            { id: "D", text: md`$\dfrac{3Gmm_0}{d^2}$` },
          ],
          correct: "A",
          hints: [
            "Outside the segment, both masses pull m₀ in the same direction.",
            md`The distance from $4m$ to $m_0$ is $2d$.`,
          ],
          solution: md`Both pulls point towards the two masses, i.e. in the same direction, so they add.

- From $m$ at distance $d$: $\dfrac{Gmm_0}{d^2}$.
- From $4m$ at distance $2d$: $\dfrac{G(4m)m_0}{(2d)^2} = \dfrac{Gmm_0}{d^2}$.

$$F = \frac{Gmm_0}{d^2} + \frac{Gmm_0}{d^2} = \frac{2Gmm_0}{d^2}.$$`,
          commonMistakes: [
            "Subtracting the two forces as if they pointed in opposite directions (zero): that happens only between the masses.",
            md`Using distance $d$ for both masses: $5Gmm_0/d^2$.`,
            md`Not squaring $2d$: $\dfrac{4}{2} + 1 = 3$.`,
          ],
        },
        {
          key: "gravitation-ct-q2",
          topic: "acceleration-due-to-gravity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 100,
          type: "single_correct",
          stem: md`At what height above the Earth's surface does the weight of a body become $64\%$ of its weight on the surface? Take $R = 6400\ \text{km}$.`,
          options: [
            { id: "A", text: md`$1152\ \text{km}$` },
            { id: "B", text: md`$1600\ \text{km}$` },
            { id: "C", text: md`$2304\ \text{km}$` },
            { id: "D", text: md`$3600\ \text{km}$` },
          ],
          correct: "B",
          hints: [
            "A 36% reduction is not small, so use the exact inverse-square formula.",
            md`$\left(\dfrac{R}{R + h}\right)^2 = 0.64$, so $\dfrac{R}{R + h} = 0.8$.`,
          ],
          solution: md`$$\left(\frac{R}{R + h}\right)^2 = 0.64 \;\Rightarrow\; \frac{R}{R + h} = 0.8 \;\Rightarrow\; R + h = 1.25R \;\Rightarrow\; h = \frac{R}{4} = 1600\ \text{km}.$$`,
          commonMistakes: [
            md`Using $g(1 - 2h/R)$, which gives $h = 0.18R = 1152\ \text{km}$: the approximation is poor here.`,
            md`Using the depth formula $g(1 - h/R)$: $2304\ \text{km}$.`,
            md`Forgetting the square root, $\dfrac{R}{R + h} = 0.64$: $3600\ \text{km}$.`,
          ],
        },
        {
          key: "gravitation-ct-q3",
          topic: "acceleration-due-to-gravity",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A planet has half the mass and half the radius of the Earth. An athlete can raise her centre of mass by $1.0\ \text{m}$ in a vertical jump on the Earth. Assuming she leaves the ground with the same speed, by how much can she raise it on the planet?`,
          options: [
            { id: "A", text: md`$2.0\ \text{m}$` },
            { id: "B", text: md`$0.5\ \text{m}$` },
            { id: "C", text: md`$1.0\ \text{m}$` },
            { id: "D", text: md`$0.25\ \text{m}$` },
          ],
          correct: "B",
          hints: [
            md`$g \propto M/R^2$. Find $g$ on the planet in terms of $g$ on the Earth.`,
            md`For the same take-off speed, jump height $= u^2/(2g) \propto 1/g$.`,
          ],
          solution: md`$$\frac{g_p}{g_E} = \frac{M_p/M_E}{(R_p/R_E)^2} = \frac{1/2}{1/4} = 2.$$

Jump height $h = \dfrac{u^2}{2g}$, so with the same $u$, $h_p = \dfrac{h_E}{2} = 0.5\ \text{m}$.`,
          commonMistakes: [
            md`Thinking a smaller planet has weaker gravity and choosing $2.0\ \text{m}$: halving the radius more than compensates for halving the mass.`,
            md`Ignoring the change in mass: $g_p = 4g_E$, giving $0.25\ \text{m}$.`,
          ],
        },
        {
          key: "gravitation-ct-q4",
          topic: "keplers-laws",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 100,
          type: "single_correct",
          stem: md`Two moons revolve around a planet in circular orbits with periods of $1$ day and $8$ days. What are the ratio of the outer orbit's radius to the inner orbit's radius, $r_2/r_1$, and the ratio of the inner moon's speed to the outer moon's speed, $v_1/v_2$?`,
          options: [
            { id: "A", text: md`$r_2/r_1 = 4$, $\ v_1/v_2 = 2$` },
            { id: "B", text: md`$r_2/r_1 = 4$, $\ v_1/v_2 = \tfrac12$` },
            { id: "C", text: md`$r_2/r_1 = 2$, $\ v_1/v_2 = \sqrt2$` },
            { id: "D", text: md`$r_2/r_1 = 64$, $\ v_1/v_2 = 8$` },
          ],
          correct: "A",
          hints: [
            md`$T^2 \propto r^3$, so $r \propto T^{2/3}$.`,
            md`For a circular orbit $v = \sqrt{GM/r}$, so $v \propto 1/\sqrt r$.`,
          ],
          solution: md`$$\frac{r_2}{r_1} = \left(\frac{T_2}{T_1}\right)^{2/3} = 8^{2/3} = 4.$$

$$\frac{v_1}{v_2} = \sqrt{\frac{r_2}{r_1}} = \sqrt4 = 2.$$

Check with $v = 2\pi r/T$: $\dfrac{v_1}{v_2} = \dfrac{r_1}{r_2}\cdot\dfrac{T_2}{T_1} = \dfrac14 \times 8 = 2$. ✓`,
          commonMistakes: [
            "Thinking the outer moon is faster because it covers a larger circle (option B).",
            md`Using $r \propto T^{1/3}$ (option C) or $r \propto T^2$ (option D).`,
          ],
        },
        {
          key: "gravitation-ct-q5",
          topic: "gravitational-field-and-potential",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A point mass $M$ is placed at the centre of a thin uniform spherical shell of mass $2M$ and radius $R$. What is the ratio of the gravitational field strength at a distance $R/2$ from the centre to that at a distance $2R$ from the centre?`,
          options: [
            { id: "A", text: md`$16$` },
            { id: "B", text: md`$\dfrac{16}{3}$` },
            { id: "C", text: md`$\dfrac43$` },
            { id: "D", text: md`$\dfrac{3}{16}$` },
          ],
          correct: "B",
          hints: [
            "Inside the shell, the shell contributes no field. Outside, it acts like a point mass at the centre.",
            md`At $R/2$ only $M$ counts; at $2R$ the total $3M$ counts.`,
          ],
          solution: md`At $r = R/2$ (inside the shell), only the point mass contributes:

$$E_1 = \frac{GM}{(R/2)^2} = \frac{4GM}{R^2}.$$

At $r = 2R$ (outside), shell and point mass together act like $3M$ at the centre:

$$E_2 = \frac{G(3M)}{(2R)^2} = \frac{3GM}{4R^2}.$$

$$\frac{E_1}{E_2} = \frac{4}{3/4} = \frac{16}{3}.$$`,
          commonMistakes: [
            md`Ignoring the shell at $2R$ as well: $\dfrac{4}{1/4} = 16$.`,
            md`Using $1/r$ (as for potential) instead of $1/r^2$: $\dfrac43$.`,
            "Inverting the ratio.",
          ],
        },
        {
          key: "gravitation-ct-q6",
          topic: "gravitational-potential-energy",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 80,
          type: "single_correct",
          stem: md`What is the minimum work needed to raise a body of mass $m$ from the Earth's surface to a height $2R$ above it, where $R$ is the Earth's radius and $g$ the acceleration due to gravity at the surface?`,
          options: [
            { id: "A", text: md`$2mgR$` },
            { id: "B", text: md`$\dfrac{2mgR}{3}$` },
            { id: "C", text: md`$\dfrac{mgR}{2}$` },
            { id: "D", text: md`$\dfrac{mgR}{3}$` },
          ],
          correct: "B",
          hints: [
            "At height 2R the body is 3R from the centre.",
            md`$W = \Delta U = GMm\left(\dfrac1R - \dfrac{1}{3R}\right)$ with $GM = gR^2$.`,
          ],
          solution: md`$$W = \Delta U = GMm\left(\frac1R - \frac{1}{3R}\right) = \frac{2GMm}{3R} = \frac{2mgR}{3}.$$`,
          commonMistakes: [
            md`Using $mgh$ with $h = 2R$: $2mgR$.`,
            md`Taking the final distance from the centre as $2R$: $\dfrac{mgR}{2}$.`,
            md`Giving $|U|$ at the final position, $\dfrac{GMm}{3R} = \dfrac{mgR}{3}$, instead of the change.`,
          ],
        },
        {
          key: "gravitation-ct-q7",
          topic: "escape-velocity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A planet has twice the radius of the Earth, and the acceleration due to gravity at its surface is three times that at the Earth's surface. If the escape speed from the Earth is $11.2\ \text{km/s}$, what is the escape speed from the planet?`,
          options: [
            { id: "A", text: md`$27.4\ \text{km/s}$` },
            { id: "B", text: md`$67.2\ \text{km/s}$` },
            { id: "C", text: md`$19.4\ \text{km/s}$` },
            { id: "D", text: md`$38.8\ \text{km/s}$` },
          ],
          correct: "A",
          hints: [
            md`Write the escape speed in terms of surface gravity: $v_e = \sqrt{2gR}$.`,
            md`$v_p/v_E = \sqrt{3 \times 2}$.`,
          ],
          solution: md`$$\frac{v_p}{v_E} = \sqrt{\frac{g_pR_p}{g_ER_E}} = \sqrt{3 \times 2} = \sqrt6 \;\Rightarrow\; v_p = 11.2\sqrt6 \approx 27.4\ \text{km/s}.$$`,
          commonMistakes: [
            "Forgetting the square root (67.2 km/s).",
            md`Using only the change in $g$: $11.2\sqrt3 \approx 19.4\ \text{km/s}$.`,
            md`Squaring the radius ratio: $11.2\sqrt{12} \approx 38.8\ \text{km/s}$.`,
          ],
        },
        {
          key: "gravitation-ct-q8",
          topic: "satellite-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 80,
          type: "single_correct",
          stem: md`A satellite moves in a circular orbit around the Earth with kinetic energy $K$. What is the minimum additional energy that must be given to it so that it escapes from the Earth's gravitational field?`,
          options: [
            { id: "A", text: md`$K$` },
            { id: "B", text: md`$2K$` },
            { id: "C", text: md`$\dfrac{K}{2}$` },
            { id: "D", text: md`$(\sqrt2 - 1)K$` },
          ],
          correct: "A",
          hints: [
            "To escape, the total energy must be raised to zero.",
            md`In a circular orbit, $E = -K$.`,
          ],
          solution: md`In a circular orbit, $K = \dfrac{GMm}{2r}$ and $E = -\dfrac{GMm}{2r} = -K$. To escape, the total energy must become zero, so the energy to be supplied is

$$\Delta E = 0 - (-K) = K.$$

Equivalently, the speed must rise by a factor $\sqrt2$, which doubles the kinetic energy from $K$ to $2K$.`,
          commonMistakes: [
            md`Supplying $|U| = 2K$, forgetting the satellite already has kinetic energy $K$.`,
            md`Assuming energy scales with speed, so a factor $\sqrt2$ in speed adds $(\sqrt2 - 1)K$.`,
          ],
        },
        {
          key: "gravitation-ct-q9",
          topic: "satellite-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The radius of a satellite's circular orbit is decreased by $1\%$. Approximately how does its period change?`,
          options: [
            { id: "A", text: md`It decreases by $1.5\%$.` },
            { id: "B", text: md`It increases by $1.5\%$.` },
            { id: "C", text: md`It decreases by $3\%$.` },
            { id: "D", text: md`It decreases by $0.5\%$.` },
          ],
          correct: "A",
          hints: [
            md`$T \propto r^{3/2}$.`,
            md`For small changes, $\dfrac{\Delta T}{T} \approx \dfrac32\,\dfrac{\Delta r}{r}$.`,
          ],
          solution: md`From $T \propto r^{3/2}$, taking logarithms and differentiating:

$$\frac{\Delta T}{T} \approx \frac32\cdot\frac{\Delta r}{r} = \frac32 \times (-1\%) = -1.5\%.$$

(Exactly: $0.99^{3/2} = 0.985$, a decrease of $1.5\%$.) A smaller orbit is completed in less time.`,
          commonMistakes: [
            "Getting the sign wrong: smaller orbits have shorter periods.",
            md`Using $T \propto r^3$ ($3\%$) or $T \propto r^{1/2}$ ($0.5\%$).`,
          ],
        },
        {
          key: "gravitation-ct-q10",
          topic: "geostationary-orbits",
          exams: [...ADV],
          difficulty: 3,
          estimatedSeconds: 100,
          type: "single_correct",
          stem: md`Take the geostationary orbit to have a radius of $42\,200\ \text{km}$ and a period of $24\ \text{h}$. What is the radius of the circular orbit of an Earth satellite whose period is $3\ \text{h}$?`,
          options: [
            { id: "A", text: md`$10\,550\ \text{km}$` },
            { id: "B", text: md`$5275\ \text{km}$` },
            { id: "C", text: md`$21\,100\ \text{km}$` },
            { id: "D", text: md`$14\,920\ \text{km}$` },
          ],
          correct: "A",
          hints: [
            md`Both orbit the Earth, so $r \propto T^{2/3}$.`,
            md`$\left(\dfrac{3}{24}\right)^{2/3} = \left(\dfrac18\right)^{2/3} = \dfrac14$.`,
          ],
          solution: md`$$\frac{r}{r_{\text{geo}}} = \left(\frac{T}{T_{\text{geo}}}\right)^{2/3} = \left(\frac18\right)^{2/3} = \frac14 \;\Rightarrow\; r = \frac{42\,200}{4} = 10\,550\ \text{km}.$$

That is about $4150\ \text{km}$ above the surface, a reasonable orbit (it lies outside the Earth).`,
          commonMistakes: [
            md`Taking $r \propto T$: $5275\ \text{km}$, which is less than the Earth's radius and therefore impossible.`,
            md`Taking $r \propto T^{1/3}$ ($21\,100\ \text{km}$) or $r \propto T^{1/2}$ ($14\,920\ \text{km}$).`,
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter a numerical answer, rounded as the question asks. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "gravitation-ct-q11",
          topic: "keplers-laws",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "numerical",
          answer: 3.09,
          tolerance: 0.02,
          unit: "km/s",
          stem: md`A satellite moves around the Earth in an elliptical orbit. Its closest distance from the Earth's centre is $7000\ \text{km}$ and its farthest is $21\,000\ \text{km}$. Taking $GM = 4.0 \times 10^{14}\ \text{m}^3/\text{s}^2$ for the Earth, find the satellite's speed at its farthest point, in km/s, correct to two decimal places.`,
          hints: [
            md`Two conservation laws: angular momentum gives $v_p r_p = v_a r_a$; energy gives $\tfrac12 v_p^2 - \dfrac{GM}{r_p} = \tfrac12 v_a^2 - \dfrac{GM}{r_a}$.`,
            md`Eliminating $v_p$: $v_a = \sqrt{\dfrac{2GM\,r_p}{r_a(r_p + r_a)}}$.`,
          ],
          solution: md`With $r_p = 7.0 \times 10^6\ \text{m}$ and $r_a = 2.1 \times 10^7\ \text{m}$, angular momentum gives $v_p = 3v_a$. Energy conservation:

$$\tfrac12 (3v_a)^2 - \frac{GM}{r_p} = \tfrac12 v_a^2 - \frac{GM}{r_a} \;\Rightarrow\; 4v_a^2 = GM\left(\frac{1}{r_p} - \frac{1}{r_a}\right).$$

$$\frac{1}{r_p} - \frac{1}{r_a} = \frac{1}{7.0 \times 10^6} - \frac{1}{2.1 \times 10^7} = \frac{3 - 1}{2.1 \times 10^7} = 9.524 \times 10^{-8}\ \text{m}^{-1}.$$

$$v_a^2 = \frac{4.0 \times 10^{14} \times 9.524 \times 10^{-8}}{4} = 9.524 \times 10^6\ \text{m}^2/\text{s}^2 \;\Rightarrow\; v_a \approx 3.086 \times 10^3\ \text{m/s}.$$

So $v_a \approx 3.09\ \text{km/s}$ (and $v_p = 3v_a \approx 9.26\ \text{km/s}$).`,
          commonMistakes: [
            md`Using the circular-orbit formula $\sqrt{GM/r_a} \approx 4.36\ \text{km/s}$: the orbit is not circular.`,
            md`Using $\sqrt{GM/a}$ with $a = 14\,000\ \text{km}$ (about $5.35\ \text{km/s}$), the speed of a circular orbit of the same period.`,
          ],
        },
        {
          key: "gravitation-ct-q12",
          topic: "acceleration-due-to-gravity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 2651,
          tolerance: 13,
          unit: "km",
          stem: md`Treat the Earth as a uniform sphere of radius $6400\ \text{km}$. At what height above the surface is the acceleration due to gravity equal to its value at a depth of $3200\ \text{km}$ below the surface? Give your answer in kilometres, rounded to the nearest kilometre.`,
          hints: [
            md`At a depth of $R/2$, $g_d = g\left(1 - \tfrac12\right) = g/2$.`,
            md`Solve $\left(\dfrac{R}{R + h}\right)^2 = \dfrac12$ exactly.`,
          ],
          solution: md`At depth $d = 3200\ \text{km} = R/2$: $g_d = g\left(1 - \dfrac{d}{R}\right) = \dfrac{g}{2}$.

At height $h$ we need $g\left(\dfrac{R}{R + h}\right)^2 = \dfrac{g}{2}$:

$$\frac{R + h}{R} = \sqrt2 \;\Rightarrow\; h = (\sqrt2 - 1)R = 0.4142 \times 6400 \approx 2651\ \text{km}.$$`,
          commonMistakes: [
            md`Using $g(1 - 2h/R)$, which gives $h = R/4 = 1600\ \text{km}$: the height is far too large for the approximation.`,
            md`Assuming the same distance up and down gives the same $g$ ($3200\ \text{km}$).`,
          ],
        },
        {
          key: "gravitation-ct-q13",
          topic: "gravitational-potential-energy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 6.47,
          tolerance: 0.03,
          unit: "km/s",
          stem: md`A meteoroid is at rest relative to the Earth at a height of $3200\ \text{km}$ above the surface when it starts to fall. Ignoring air resistance and the Earth's rotation, find its speed just before it hits the surface, in km/s, correct to two decimal places. Take $g = 9.8\ \text{m/s}^2$ and $R = 6400\ \text{km}$.`,
          hints: [
            md`The height is $R/2$, so the start is at $1.5R$ from the centre. Use $-\dfrac{GMm}{1.5R} = \tfrac12 mv^2 - \dfrac{GMm}{R}$.`,
            md`This gives $v^2 = 2gR\left(1 - \dfrac{1}{1.5}\right) = \dfrac{2gR}{3}$.`,
          ],
          solution: md`Energy conservation from $r = 1.5R$ (at rest) to $r = R$:

$$-\frac{GMm}{1.5R} = \tfrac12 mv^2 - \frac{GMm}{R} \;\Rightarrow\; v^2 = \frac{2GM}{R}\left(1 - \frac{2}{3}\right) = \frac{2gR}{3}.$$

$$v = \sqrt{\frac{2 \times 9.8 \times 6.4 \times 10^6}{3}} = \sqrt{4.181 \times 10^7} \approx 6.47 \times 10^3\ \text{m/s} = 6.47\ \text{km/s}.$$`,
          commonMistakes: [
            md`Using $v = \sqrt{2gh}$ with constant $g$: $\sqrt{2 \times 9.8 \times 3.2 \times 10^6} \approx 7.92\ \text{km/s}$.`,
            md`Taking the starting distance from the centre as $R/2$ instead of $1.5R$.`,
          ],
        },
        {
          key: "gravitation-ct-q14",
          topic: "satellite-motion",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 4.18,
          tolerance: 0.02,
          unit: "× 10¹⁰ J",
          stem: md`A $1000\ \text{kg}$ satellite is to be placed in a circular orbit at a height of $3200\ \text{km}$ above the Earth's surface. Ignoring air resistance and the Earth's rotation, find the minimum energy that must be supplied to it, starting from rest on the surface. Take $g = 9.8\ \text{m/s}^2$ and $R = 6400\ \text{km}$, and give the answer in units of $10^{10}\ \text{J}$, correct to two decimal places.`,
          hints: [
            md`Energy on the ground: $-\dfrac{GMm}{R}$. Total energy in a circular orbit of radius $r$: $-\dfrac{GMm}{2r}$.`,
            md`Here $r = 1.5R$, so $\Delta E = \dfrac{GMm}{R}\left(1 - \dfrac{1}{3}\right) = \dfrac23 mgR$.`,
          ],
          solution: md`$r = R + R/2 = 1.5R$.

$$\Delta E = -\frac{GMm}{2(1.5R)} - \left(-\frac{GMm}{R}\right) = \frac{GMm}{R}\left(1 - \frac13\right) = \frac23\,mgR.$$

$$\Delta E = \frac23 \times 1000 \times 9.8 \times 6.4 \times 10^6 = 4.18 \times 10^{10}\ \text{J}.$$

Of this, $\tfrac13 mgR$ raises the satellite and $\tfrac13 mgR$ is its orbital kinetic energy.`,
          commonMistakes: [
            md`Supplying only the potential energy difference $\tfrac13 mgR$ ($2.09 \times 10^{10}\ \text{J}$), forgetting the orbital kinetic energy.`,
            md`Using $mgh$ for the lift: $mg(R/2) + \tfrac13 mgR \approx 5.23 \times 10^{10}\ \text{J}$.`,
          ],
        },
        {
          key: "gravitation-ct-q15",
          topic: "geostationary-orbits",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          answer: 36,
          unit: "× 1000 km",
          stem: md`Using $GM = 4.0 \times 10^{14}\ \text{m}^3/\text{s}^2$ for the Earth, $R = 6400\ \text{km}$, and a rotation period of $24\ \text{h}$, the height of a geostationary satellite above the Earth's surface is $n \times 1000\ \text{km}$. Find $n$, rounded to the nearest integer. (Using the sidereal day of $23\ \text{h}\ 56\ \text{min}$ instead does not change the answer.)`,
          hints: [
            md`$r^3 = \dfrac{GMT^2}{4\pi^2}$ with $T = 86\,400\ \text{s}$.`,
            md`Find $r$ (about $4.2 \times 10^7\ \text{m}$), then subtract $R$.`,
          ],
          solution: md`$$r^3 = \frac{GMT^2}{4\pi^2} = \frac{4.0 \times 10^{14} \times (86\,400)^2}{39.48} = \frac{2.986 \times 10^{24}}{39.48} = 7.564 \times 10^{22}\ \text{m}^3.$$

$$r = \sqrt[3]{7.564 \times 10^{22}} \approx 4.228 \times 10^7\ \text{m} = 42\,280\ \text{km}.$$

$$h = r - R \approx 42\,280 - 6400 = 35\,880\ \text{km} \approx 36 \times 1000\ \text{km}.$$

So $n = 36$. (With $T = 86\,164\ \text{s}$, $h \approx 35\,810\ \text{km}$, which also rounds to $36$.)`,
          commonMistakes: [
            md`Reporting the radius ($n = 42$) instead of the height above the surface.`,
            md`Using the period in hours, or $2\pi$ instead of $4\pi^2$.`,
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
          key: "gravitation-ct-q16",
          topic: "gravitational-field-and-potential",
          exams: [...ADV],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`For a uniform solid sphere of mass $M$ and radius $R$, which of the following statements about its gravitational field and potential is/are correct? (Potential is taken as zero at infinity.)`,
          options: [
            { id: "A", text: "The field strength is greatest at the surface of the sphere." },
            { id: "B", text: "The potential at the centre is twice the potential at the surface." },
            { id: "C", text: "Inside the sphere, the field strength is directly proportional to the distance from the centre." },
            { id: "D", text: "The potential at the centre is zero, because the field there is zero." },
          ],
          correct: ["A", "C"],
          hints: [
            md`Inside: $E = \dfrac{GMr}{R^3}$. Outside: $E = \dfrac{GM}{r^2}$.`,
            md`Inside: $V = -\dfrac{GM}{2R^3}(3R^2 - r^2)$.`,
          ],
          solution: md`- **A — correct.** $E$ rises linearly from $0$ at the centre to $GM/R^2$ at the surface, then falls as $1/r^2$.
- **B — incorrect.** $V_{\text{centre}} = -\dfrac{3GM}{2R}$ and $V_{\text{surface}} = -\dfrac{GM}{R}$: the ratio is $1.5$, not $2$.
- **C — correct.** $E = \dfrac{GM}{R^3}\,r$ inside.
- **D — incorrect.** Zero field means the potential has zero slope there, not zero value. The potential at the centre is $-\dfrac{3GM}{2R}$, its lowest value anywhere.`,
          commonMistakes: [
            "Marking D: confusing a zero field (zero slope of V) with a zero potential.",
            md`Marking B: misremembering the factor $\tfrac32$ in $V_{\text{centre}} = -\tfrac{3GM}{2R}$.`,
          ],
        },
        {
          key: "gravitation-ct-q17",
          topic: "satellite-motion",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`A satellite moves in a circular orbit of radius $r$ around a planet with speed $v$, period $T$, angular momentum $L$ about the planet's centre and total mechanical energy $E$ (which is negative). It is moved to a circular orbit of radius $2r$. Which of the following is/are correct for the new orbit?`,
          options: [
            { id: "A", text: md`Its speed is $\dfrac{v}{\sqrt2}$.` },
            { id: "B", text: md`Its period is $2\sqrt2\,T$.` },
            { id: "C", text: md`Its angular momentum is $2L$.` },
            { id: "D", text: md`Its total mechanical energy is $\dfrac{E}{2}$.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`$v = \sqrt{GM/r}$, $T \propto r^{3/2}$.`,
            md`$L = mvr = m\sqrt{GMr}$ and $E = -\dfrac{GMm}{2r}$.`,
          ],
          solution: md`- **A — correct.** $v \propto r^{-1/2}$: $v' = v/\sqrt2$.
- **B — correct.** $T \propto r^{3/2}$: $T' = 2^{3/2}T = 2\sqrt2\,T$.
- **C — incorrect.** $L = m\sqrt{GMr} \propto \sqrt r$: $L' = \sqrt2\,L$.
- **D — correct.** $E = -\dfrac{GMm}{2r} \propto 1/r$: $E' = E/2$. Since $E$ is negative, $E/2$ is larger (less negative), consistent with having to supply energy to raise the orbit.`,
          commonMistakes: [
            md`Marking C by taking $L = mvr$ with $v$ unchanged: the speed also drops, so $L$ grows only by $\sqrt2$.`,
            md`Rejecting D because "energy must increase": $E/2$ **is** an increase when $E < 0$.`,
          ],
        },
        {
          key: "gravitation-ct-q18",
          topic: "escape-velocity",
          exams: [...ADV],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`A body is projected vertically upward from the Earth's surface with speed $\dfrac{v_e}{\sqrt2}$, where $v_e$ is the escape speed from the surface. $R$ is the Earth's radius and $g$ the acceleration due to gravity at the surface. Ignore air resistance and the Earth's rotation. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The body rises to a maximum height $R$ above the surface.` },
            { id: "B", text: md`Its speed at a height $R/2$ above the surface is $\dfrac{\sqrt{gR}}{2}$.` },
            { id: "C", text: md`At its highest point, its acceleration is $\dfrac{g}{4}$.` },
            { id: "D", text: md`If it were instead launched horizontally with the same speed, it would move in a circular orbit just above the surface.` },
          ],
          correct: ["A", "C", "D"],
          hints: [
            md`The launch speed is $\dfrac{v_e}{\sqrt2} = \sqrt{gR}$, so the launch kinetic energy per kilogram is $\tfrac12 gR$.`,
            md`Use $\tfrac12 v^2 - \dfrac{gR^2}{r} = \text{constant}$. What is the speed of a circular orbit at $r = R$?`,
          ],
          solution: md`The launch speed is $u = \dfrac{v_e}{\sqrt2} = \dfrac{\sqrt{2gR}}{\sqrt2} = \sqrt{gR}$. Per unit mass, energy conservation reads $\tfrac12 v^2 - \dfrac{gR^2}{r} = \tfrac12 gR - gR = -\tfrac12 gR$.

- **A — correct.** At the top $v = 0$: $\dfrac{gR^2}{r} = \tfrac12 gR \Rightarrow r = 2R$, so $h = R$.
- **B — incorrect.** At $r = 1.5R$: $\tfrac12 v^2 = \dfrac{gR}{1.5} - \tfrac12 gR = \dfrac{gR}{6}$, so $v = \sqrt{gR/3} \approx 0.577\sqrt{gR}$, not $0.5\sqrt{gR}$.
- **C — correct.** At $r = 2R$, $g' = g\left(\dfrac{R}{2R}\right)^2 = \dfrac{g}{4}$ (the body is momentarily at rest, but its acceleration is not zero).
- **D — correct.** The orbital speed just above the surface is $\sqrt{GM/R} = \sqrt{gR}$, exactly the launch speed. Launched horizontally, the body would circle the Earth at the surface (with no air and no obstacles).`,
          commonMistakes: [
            md`Rejecting A by using $h = u^2/(2g) = R/2$, which assumes constant $g$.`,
            "Thinking the acceleration is zero at the highest point because the velocity is zero there.",
            "Rejecting D because the speed is below escape speed: being bound does not stop a body from orbiting.",
          ],
        },
      ],
    },
  ],
};
