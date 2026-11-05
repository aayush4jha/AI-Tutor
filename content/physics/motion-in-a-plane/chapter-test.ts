import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "motion-in-a-plane-chapter-test",
  title: "Chapter Test: Motion in a Plane",
  description: md`A 60-minute timed test covering all five topics of the chapter (vectors, kinematics in two dimensions, projectiles, uniform circular motion and relative velocity), in the JEE Main format with a short JEE Advanced-style section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Take $g = 10\ \text{m/s}^2$ wherever needed and neglect air resistance unless stated otherwise.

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

Guessing is penalised in every section — skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "motion-in-a-plane-ct-q1",
          topic: "vectors-for-motion-in-a-plane",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`A vector $\vec A$ of magnitude $10$ units makes an angle of $150^\circ$ with the $+x$-axis, measured anticlockwise. What are its components $(A_x, A_y)$?`,
          options: [
            { id: "A", text: md`$(5\sqrt{3},\ 5)$` },
            { id: "B", text: md`$(-5,\ 5\sqrt{3})$` },
            { id: "C", text: md`$(-5\sqrt{3},\ 5)$` },
            { id: "D", text: md`$(5\sqrt{3},\ -5)$` },
          ],
          correct: "C",
          hints: [
            md`$A_x = A\cos\theta$ and $A_y = A\sin\theta$ with $\theta = 150^\circ$.`,
            md`$\cos 150^\circ = -\tfrac{\sqrt{3}}{2}$ and $\sin 150^\circ = \tfrac12$.`,
          ],
          solution: md`$$A_x = 10\cos 150^\circ = 10\left(-\frac{\sqrt{3}}{2}\right) = -5\sqrt{3}, \qquad A_y = 10\sin 150^\circ = 10\left(\frac12\right) = 5.$$

The vector points into the second quadrant (left and up), consistent with $A_x < 0$, $A_y > 0$.`,
          commonMistakes: [
            md`Choosing A: losing the minus sign of $\cos 150^\circ$.`,
            md`Choosing B: swapping sine and cosine.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q2",
          topic: "vectors-for-motion-in-a-plane",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Two vectors $\vec A$ and $\vec B$ have equal magnitudes, and $\lvert \vec A + \vec B \rvert = \sqrt{3}\,\lvert \vec A - \vec B \rvert$. What is the angle between them?`,
          options: [
            { id: "A", text: md`$30^\circ$` },
            { id: "B", text: md`$60^\circ$` },
            { id: "C", text: md`$90^\circ$` },
            { id: "D", text: md`$120^\circ$` },
          ],
          correct: "B",
          hints: [
            md`For equal magnitudes $A$: $\lvert \vec A + \vec B \rvert = 2A\cos(\theta/2)$ and $\lvert \vec A - \vec B \rvert = 2A\sin(\theta/2)$.`,
            md`So $\cot(\theta/2) = \sqrt{3}$.`,
          ],
          solution: md`With equal magnitudes $A$ and angle $\theta$:

$$\frac{\lvert \vec A + \vec B \rvert}{\lvert \vec A - \vec B \rvert} = \frac{2A\cos(\theta/2)}{2A\sin(\theta/2)} = \cot\frac{\theta}{2} = \sqrt{3}.$$

So $\theta/2 = 30^\circ$ and $\theta = 60^\circ$.

Check with the cosine law: $\lvert \vec A + \vec B \rvert^2 = 2A^2(1 + \cos 60^\circ) = 3A^2$ and $\lvert \vec A - \vec B \rvert^2 = 2A^2(1 - \cos 60^\circ) = A^2$; the ratio of magnitudes is $\sqrt{3}$. ✓`,
          commonMistakes: [
            md`Choosing $30^\circ$: stopping at $\theta/2$.`,
            md`Choosing $120^\circ$: interchanging the sum and the difference, which gives $\tan(\theta/2) = \sqrt{3}$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q3",
          topic: "position-velocity-acceleration-in-2d",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A particle moves in the $xy$-plane along a curved path at a constant speed of $10\ \text{m/s}$. At one instant its velocity is $10\,\hat i\ \text{m/s}$; $5\ \text{s}$ later its velocity is $10\,\hat j\ \text{m/s}$. Its average acceleration over these $5\ \text{s}$ is:`,
          options: [
            { id: "A", text: md`$2\sqrt{2}\ \text{m/s}^2$, directed along $\dfrac{-\hat i + \hat j}{\sqrt{2}}$` },
            { id: "B", text: md`$2\sqrt{2}\ \text{m/s}^2$, directed along $\dfrac{\hat i + \hat j}{\sqrt{2}}$` },
            { id: "C", text: "zero, because the speed does not change" },
            { id: "D", text: md`$4\ \text{m/s}^2$, directed along $\dfrac{-\hat i + \hat j}{\sqrt{2}}$` },
          ],
          correct: "A",
          hints: [
            md`Average acceleration is $\Delta\vec v/\Delta t$, a vector difference divided by the time.`,
            md`$\Delta\vec v = 10\,\hat j - 10\,\hat i$.`,
          ],
          solution: md`$$\Delta\vec v = \vec v_2 - \vec v_1 = -10\,\hat i + 10\,\hat j, \qquad \lvert\Delta\vec v\rvert = 10\sqrt{2}\ \text{m/s}.$$

$$\vec a_{\text{avg}} = \frac{\Delta\vec v}{\Delta t} = \frac{-10\,\hat i + 10\,\hat j}{5} = -2\,\hat i + 2\,\hat j\ \text{m/s}^2,$$

of magnitude $2\sqrt{2} \approx 2.83\ \text{m/s}^2$, directed along $(-\hat i + \hat j)/\sqrt{2}$.`,
          commonMistakes: [
            md`Choosing B: adding $\vec v_1$ and $\vec v_2$ instead of subtracting.`,
            "Choosing C: the speed is constant but the direction of the velocity changed, so the velocity changed.",
            md`Choosing D: subtracting magnitudes as if the velocities were opposite, $(10 + 10)/5$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q4",
          topic: "position-velocity-acceleration-in-2d",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A particle leaves the origin at $t = 0$ with velocity $8\,\hat j\ \text{m/s}$ and moves with a constant acceleration $(2\,\hat i - 4\,\hat j)\ \text{m/s}^2$. What is its speed when it next crosses the $x$-axis?`,
          options: [
            { id: "A", text: md`$8\ \text{m/s}$` },
            { id: "B", text: md`$16\ \text{m/s}$` },
            { id: "C", text: md`$4\ \text{m/s}$` },
            { id: "D", text: md`$8\sqrt{2}\ \text{m/s}$` },
          ],
          correct: "D",
          hints: [
            md`Use the $y$-motion to find when $y = 0$ again: $y = 8t - 2t^2$.`,
            md`At that time find both $v_x = 2t$ and $v_y = 8 - 4t$.`,
          ],
          solution: md`$y = 8t - \tfrac12(4)t^2 = 8t - 2t^2 = 0$ again at $t = 4\ \text{s}$.

At $t = 4\ \text{s}$: $v_x = 0 + 2(4) = 8\ \text{m/s}$ and $v_y = 8 - 4(4) = -8\ \text{m/s}$.

$$v = \sqrt{8^2 + 8^2} = 8\sqrt{2} \approx 11.3\ \text{m/s}.$$

Unlike a projectile, the particle does not return with its initial speed, because the acceleration has an $x$-component that keeps adding to $v_x$.`,
          commonMistakes: [
            md`Choosing $8\ \text{m/s}$: assuming the speed on return equals the launch speed, which is true only when $\vec a$ is perpendicular to the $x$-axis.`,
            md`Choosing $16\ \text{m/s}$: adding the components, $8 + 8$.`,
            md`Choosing $4\ \text{m/s}$: that is the speed at $t = 2\ \text{s}$, when $y$ is greatest.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q5",
          topic: "projectile-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A projectile is launched from level ground. Its horizontal range is $4\sqrt{3}$ times its maximum height. What is the angle of projection above the horizontal?`,
          options: [
            { id: "A", text: md`$30^\circ$` },
            { id: "B", text: md`$60^\circ$` },
            { id: "C", text: md`$45^\circ$` },
            { id: "D", text: md`$\tan^{-1}\left(\dfrac{1}{4\sqrt{3}}\right)$` },
          ],
          correct: "A",
          hints: [
            md`Divide $H = \dfrac{u^2\sin^2\theta}{2g}$ by $R = \dfrac{2u^2\sin\theta\cos\theta}{g}$.`,
            md`You should find $R = 4H\cot\theta$.`,
          ],
          solution: md`$$\frac{H}{R} = \frac{u^2\sin^2\theta/(2g)}{2u^2\sin\theta\cos\theta/g} = \frac{\tan\theta}{4} \quad\Rightarrow\quad R = 4H\cot\theta.$$

With $R = 4\sqrt{3}\,H$: $\cot\theta = \sqrt{3}$, so $\theta = 30^\circ$.`,
          commonMistakes: [
            md`Choosing $60^\circ$: writing $R = 4H\tan\theta$ instead of $4H\cot\theta$.`,
            md`Choosing $45^\circ$: that is the angle for $R = 4H$.`,
            md`Choosing D: dropping the factor 4, i.e. using $R = H\cot\theta$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q6",
          topic: "projectile-motion",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`During flood relief, a helicopter flying horizontally at $50\ \text{m/s}$ at a height of $180\ \text{m}$ releases a food packet. With what speed does the packet reach the ground? (Take $g = 10\ \text{m/s}^2$ and neglect air resistance.)`,
          options: [
            { id: "A", text: md`$60\ \text{m/s}$` },
            { id: "B", text: md`$10\sqrt{61}\ \text{m/s}$` },
            { id: "C", text: md`$110\ \text{m/s}$` },
            { id: "D", text: md`$50\ \text{m/s}$` },
          ],
          correct: "B",
          hints: [
            "The packet keeps the helicopter's horizontal velocity and starts with zero vertical velocity.",
            md`Find the fall time from $180 = \tfrac12 g t^2$, then $v_y = gt$.`,
          ],
          solution: md`Fall time: $180 = \tfrac12(10)t^2 \Rightarrow t = 6\ \text{s}$. Then $v_y = 10 \times 6 = 60\ \text{m/s}$ downward, and $v_x = 50\ \text{m/s}$.

$$v = \sqrt{50^2 + 60^2} = \sqrt{6100} = 10\sqrt{61} \approx 78.1\ \text{m/s}.$$

Check: $v^2 = u^2 + 2gh = 2500 + 3600 = 6100$. ✓`,
          commonMistakes: [
            md`Choosing $60\ \text{m/s}$: giving only the vertical component.`,
            md`Choosing $110\ \text{m/s}$: adding the components as numbers.`,
            md`Choosing $50\ \text{m/s}$: assuming the packet keeps only the helicopter's speed.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q7",
          topic: "uniform-circular-motion",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`The blades of a wind turbine are $40\ \text{m}$ long and turn steadily at $15$ revolutions per minute. What is the centripetal acceleration of a blade tip?`,
          options: [
            { id: "A", text: md`$20\pi\ \text{m/s}^2$` },
            { id: "B", text: md`$9000\ \text{m/s}^2$` },
            { id: "C", text: md`$10\pi^2\ \text{m/s}^2$` },
            { id: "D", text: md`$\dfrac{\pi^2}{4}\ \text{m/s}^2$` },
          ],
          correct: "C",
          hints: [
            md`$\omega = 2\pi N/60$ with $N = 15$.`,
            md`$\omega = \pi/2\ \text{rad/s}$; then $a = \omega^2 r$.`,
          ],
          solution: md`$$\omega = \frac{2\pi \times 15}{60} = \frac{\pi}{2}\ \text{rad/s}, \qquad a_c = \omega^2 r = \frac{\pi^2}{4} \times 40 = 10\pi^2 \approx 98.7\ \text{m/s}^2.$$

That is about $10g$. The tip speed is $v = \omega r = 20\pi \approx 62.8\ \text{m/s}$.`,
          commonMistakes: [
            md`Choosing $20\pi$: that is the tip speed in m/s, $\omega r$, not the acceleration.`,
            md`Choosing $9000$: using $\omega = 15$ without converting rpm to rad/s.`,
            md`Choosing $\pi^2/4$: computing $\omega^2$ and forgetting to multiply by $r$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q8",
          topic: "uniform-circular-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A particle is in uniform circular motion. What is the ratio of the magnitude of its **average** acceleration over half a revolution to the magnitude of its **instantaneous** acceleration?`,
          options: [
            { id: "A", text: md`$\dfrac{\pi}{2}$` },
            { id: "B", text: md`$1$` },
            { id: "C", text: md`$0$` },
            { id: "D", text: md`$\dfrac{2}{\pi}$` },
          ],
          correct: "D",
          hints: [
            md`Over half a revolution the velocity reverses: $\lvert\Delta\vec v\rvert = 2v$.`,
            md`The time taken is $\pi r/v$.`,
          ],
          solution: md`$$\lvert\vec a_{\text{avg}}\rvert = \frac{2v}{\pi r/v} = \frac{2v^2}{\pi r}, \qquad \lvert\vec a\rvert = \frac{v^2}{r}.$$

$$\frac{\lvert\vec a_{\text{avg}}\rvert}{\lvert\vec a\rvert} = \frac{2}{\pi} \approx 0.64.$$`,
          commonMistakes: [
            md`Choosing $\pi/2$: inverting the ratio.`,
            "Choosing 1: assuming the average acceleration equals the constant magnitude of the instantaneous acceleration.",
            "Choosing 0: the speed is the same at the start and end, but the velocity has reversed, so Δv is not zero.",
          ],
        },
        {
          key: "motion-in-a-plane-ct-q9",
          topic: "relative-velocity-in-two-dimensions",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A motorboat moves at $13\ \text{km/h}$ relative to the water of a river that is $2.6\ \text{km}$ wide and flows at $5\ \text{km/h}$. What are (i) the least time in which it can cross the river, and (ii) the time it takes to cross along the shortest path (landing directly opposite)?`,
          options: [
            { id: "A", text: md`(i) $12\ \text{min}$, (ii) $13\ \text{min}$` },
            { id: "B", text: md`(i) $13\ \text{min}$, (ii) $12\ \text{min}$` },
            { id: "C", text: md`(i) $12\ \text{min}$, (ii) about $8.7\ \text{min}$` },
            { id: "D", text: md`(i) $12\ \text{min}$, (ii) $19.5\ \text{min}$` },
          ],
          correct: "A",
          hints: [
            "Least time: head straight across, so the full boat speed carries it across.",
            md`Shortest path: head upstream so that the across-river speed is $\sqrt{13^2 - 5^2}$.`,
          ],
          solution: md`**(i)** Heading straight across: $t = \dfrac{2.6}{13}\ \text{h} = 0.2\ \text{h} = 12\ \text{min}$.

**(ii)** To land directly opposite, the boat heads upstream with $\sin\alpha = 5/13$; its across-river speed is $\sqrt{13^2 - 5^2} = 12\ \text{km/h}$:

$$t = \frac{2.6}{12}\ \text{h} \approx 0.2167\ \text{h} = 13\ \text{min}.$$

The shortest path always takes longer than the shortest time.`,
          commonMistakes: [
            "Choosing B: interchanging the two crossings; heading straight across gives the least time, not the shortest path.",
            md`Choosing C: adding the speeds, $2.6/(13 + 5)$ h.`,
            md`Choosing D: subtracting the speeds, $2.6/(13 - 5)$ h, as if the current were directly opposed to the boat.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q10",
          topic: "relative-velocity-in-two-dimensions",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "single_correct",
          stem: md`A girl cycling due east at $4\ \text{m/s}$ finds that the rain appears to fall vertically. When she speeds up to $7\ \text{m/s}$ (still due east), the rain appears to fall at an angle $\tan^{-1}(3/4)$ with the vertical, slanting towards her from the front. The actual velocity of the rain is:`,
          options: [
            { id: "A", text: md`$4\sqrt{2}\ \text{m/s}$ at $45^\circ$ to the vertical, with its horizontal component towards the west` },
            { id: "B", text: md`$5\ \text{m/s}$, vertically downward` },
            { id: "C", text: md`$4\sqrt{2}\ \text{m/s}$ at $45^\circ$ to the vertical, with its horizontal component towards the east` },
            { id: "D", text: md`$4\ \text{m/s}$, vertically downward` },
          ],
          correct: "C",
          hints: [
            md`Let the rain's velocity be $a\,\hat i - b\,\hat j$ ($\hat i$ east, $\hat j$ up). Its velocity relative to the girl is $(a - v_{\text{girl}})\,\hat i - b\,\hat j$.`,
            md`The first observation gives $a = 4$. The second gives $\tan^{-1}\!\left(\dfrac{\lvert a - 7 \rvert}{b}\right) = \tan^{-1}(3/4)$.`,
          ],
          solution: md`Let $\vec v_{\text{rain}} = a\,\hat i - b\,\hat j$ with $b > 0$.

**At $4\ \text{m/s}$:** $\vec v_{\text{rain}} - 4\,\hat i = (a - 4)\,\hat i - b\,\hat j$ is vertical, so $a = 4\ \text{m/s}$.

**At $7\ \text{m/s}$:** $\vec v_{\text{rain}} - 7\,\hat i = -3\,\hat i - b\,\hat j$. Its angle with the vertical satisfies $\tan\phi = 3/b = 3/4$, so $b = 4\ \text{m/s}$. (The horizontal part points west, so the rain does come at her from the front, as stated.)

$$\vec v_{\text{rain}} = 4\,\hat i - 4\,\hat j, \qquad \lvert\vec v_{\text{rain}}\rvert = 4\sqrt{2} \approx 5.66\ \text{m/s},$$

at $45^\circ$ to the vertical, with the horizontal component towards the east.`,
          commonMistakes: [
            md`Choosing B: $5\ \text{m/s}$ is the **apparent** speed at $7\ \text{m/s}$, $\sqrt{3^2 + 4^2}$, not the actual speed.`,
            "Choosing D: concluding from the first observation that the rain really falls vertically; it only looks vertical to a moving observer.",
            md`Choosing A: getting the sign of the horizontal component wrong; rain that looks vertical to someone moving east must itself be moving east.`,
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
          key: "motion-in-a-plane-ct-q11",
          topic: "vectors-for-motion-in-a-plane",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "integer",
          answer: 50,
          unit: "m",
          stem: md`A survey drone flies $80\ \text{m}$ due east, then $50\sqrt{2}\ \text{m}$ towards the north-west, and finally $10\ \text{m}$ due south. Find the magnitude of its net displacement, in metres.`,
          hints: [
            md`Take $\hat i$ east and $\hat j$ north. North-west is $45^\circ$ north of west.`,
            md`The north-west leg has components $(-50, +50)$.`,
          ],
          solution: md`Components ($\hat i$ east, $\hat j$ north):

| Leg | $x$ (m) | $y$ (m) |
|---|---|---|
| $80\ \text{m}$ east | $80$ | $0$ |
| $50\sqrt{2}\ \text{m}$ north-west | $-50$ | $50$ |
| $10\ \text{m}$ south | $0$ | $-10$ |
| **Sum** | $30$ | $40$ |

$$R = \sqrt{30^2 + 40^2} = 50\ \text{m}.$$`,
          commonMistakes: [
            md`Taking the north-west leg's $x$-component as positive, which gives $(130, 40)$.`,
            md`Using $50\sqrt{2}$ for each component instead of $50\sqrt{2}\cos 45^\circ = 50$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q12",
          topic: "position-velocity-acceleration-in-2d",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 28.46,
          tolerance: 0.14,
          unit: "m",
          stem: md`A particle starts from rest at the origin at $t = 0$. Its acceleration is $\vec a = (2t\,\hat i + 6\,\hat j)\ \text{m/s}^2$, with $t$ in seconds. Find its distance from the origin at $t = 3\ \text{s}$, in metres, correct to two decimal places.`,
          hints: [
            "The acceleration is not constant, so integrate each component twice, using the initial conditions.",
            md`$\vec v = t^2\,\hat i + 6t\,\hat j$ and $\vec r = \tfrac{t^3}{3}\,\hat i + 3t^2\,\hat j$.`,
          ],
          solution: md`Integrate component by component, with $\vec v(0) = \vec 0$ and $\vec r(0) = \vec 0$:

$$\vec v = \int_0^t \vec a\,dt = t^2\,\hat i + 6t\,\hat j, \qquad \vec r = \int_0^t \vec v\,dt = \frac{t^3}{3}\,\hat i + 3t^2\,\hat j.$$

At $t = 3\ \text{s}$: $\vec r = 9\,\hat i + 27\,\hat j\ \text{m}$.

$$r = \sqrt{9^2 + 27^2} = \sqrt{810} \approx 28.46\ \text{m}.$$`,
          commonMistakes: [
            md`Using $\vec r = \tfrac12\vec a t^2$ with $\vec a$ evaluated at $t = 3\ \text{s}$; that formula needs constant acceleration.`,
            md`Integrating $2t$ to $2t^2$ instead of $t^2$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q13",
          topic: "projectile-motion",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 20,
          unit: "m",
          stem: md`A ball thrown from level ground with a fixed speed can hit a target on the ground $40\ \text{m}$ away using either of two angles of projection. With the flatter of the two angles, the ball rises to a maximum height of $5\ \text{m}$. Find the maximum height, in metres, that it reaches with the steeper angle.`,
          hints: [
            md`The two angles are complementary, $\theta$ and $90^\circ - \theta$.`,
            md`For such a pair, $H_1 H_2 = R^2/16$.`,
          ],
          solution: md`The same range at the same speed means the angles are $\theta$ and $90^\circ - \theta$. Then

$$H_1 H_2 = \frac{u^2\sin^2\theta}{2g}\cdot\frac{u^2\cos^2\theta}{2g} = \frac{1}{16}\left(\frac{u^2\sin 2\theta}{g}\right)^2 = \frac{R^2}{16}.$$

$$H_2 = \frac{R^2}{16 H_1} = \frac{1600}{16 \times 5} = 20\ \text{m}.$$

**Check:** with the flatter angle, $R = 4H_1\cot\theta$ gives $\cot\theta = 2$. For the steeper angle $\cot(90^\circ - \theta) = \tfrac12$, so $H_2 = \dfrac{R}{4\cot(90^\circ - \theta)} = \dfrac{40}{4 \times 0.5} = 20\ \text{m}$. ✓`,
          commonMistakes: [
            md`Assuming the two heights are equal because the ranges are equal.`,
            md`Using $H_1 + H_2 = R/2$ or similar invented relations; the correct pair of relations is $H_1 H_2 = R^2/16$ and $H_1 + H_2 = u^2/(2g)$.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q14",
          topic: "uniform-circular-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 1.97,
          tolerance: 0.01,
          unit: "m/s²",
          stem: md`A cyclist rides at constant speed round a circular track of radius $20\ \text{m}$. Her velocity turns through $90^\circ$ every $5\ \text{s}$. Find the magnitude of her centripetal acceleration, in $\text{m/s}^2$, correct to two decimal places.`,
          hints: [
            md`The velocity turns through the same angle as the radius vector, so $\omega = \dfrac{\pi/2}{5}$ rad/s.`,
            md`$a_c = \omega^2 r$.`,
          ],
          solution: md`$$\omega = \frac{\pi/2}{5} = \frac{\pi}{10}\ \text{rad/s}.$$

$$a_c = \omega^2 r = \frac{\pi^2}{100} \times 20 = \frac{\pi^2}{5} \approx 1.97\ \text{m/s}^2.$$

(Her speed is $\omega r = 2\pi \approx 6.28\ \text{m/s}$, and $v^2/r = 4\pi^2/20$ gives the same result.)`,
          commonMistakes: [
            md`Using $\omega = 90/5 = 18$, i.e. degrees per second instead of radians per second.`,
            md`Computing the average acceleration over the quarter turn, $\sqrt{2}\,v/5 \approx 1.78\ \text{m/s}^2$, instead of the instantaneous centripetal acceleration.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q15",
          topic: "relative-velocity-in-two-dimensions",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          answer: 140,
          unit: "m",
          stem: md`Two straight roads cross at right angles. At $t = 0$, car $A$ is $400\ \text{m}$ east of the crossing, moving due west at a constant $15\ \text{m/s}$, and car $B$ is $300\ \text{m}$ north of the crossing, moving due south at a constant $20\ \text{m/s}$. Find the minimum distance between the two cars, in metres.`,
          hints: [
            md`Put the crossing at the origin with $\hat i$ east and $\hat j$ north. Work in $B$'s frame: find $\vec r_0 = \vec r_A - \vec r_B$ and $\vec v = \vec v_A - \vec v_B$.`,
            md`$d_{\min} = \dfrac{\lvert x_0 v_y - y_0 v_x \rvert}{\lvert\vec v\rvert}$.`,
          ],
          solution: md`Crossing at the origin, $\hat i$ east, $\hat j$ north.

Relative position and velocity of $A$ with respect to $B$:

$$\vec r_0 = 400\,\hat i - 300\,\hat j\ \text{m}, \qquad \vec v = \vec v_A - \vec v_B = -15\,\hat i + 20\,\hat j\ \text{m/s}, \qquad \lvert\vec v\rvert = 25\ \text{m/s}.$$

$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{\lvert\vec v\rvert} = \frac{\lvert 400(20) - (-300)(-15) \rvert}{25} = \frac{\lvert 8000 - 4500 \rvert}{25} = 140\ \text{m}.$$

It occurs at $t^* = -\dfrac{\vec r_0 \cdot \vec v}{v^2} = -\dfrac{400(-15) + (-300)(20)}{625} = \dfrac{12\,000}{625} = 19.2\ \text{s}$.

**Check:** at $t = 19.2\ \text{s}$, $A$ is at $(400 - 288, 0) = (112, 0)$ and $B$ at $(0, 300 - 384) = (0, -84)$; the distance is $\sqrt{112^2 + 84^2} = \sqrt{19\,600} = 140\ \text{m}$. ✓`,
          commonMistakes: [
            md`Assuming the closest approach is when one car reaches the crossing ($B$ at $t = 15\ \text{s}$, separation $175\ \text{m}$).`,
            md`Adding the velocities instead of subtracting them for the relative velocity.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-2$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "motion-in-a-plane-ct-q16",
          topic: "position-velocity-acceleration-in-2d",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`The coordinates of a particle moving in the $xy$-plane are $x = 3t$ and $y = 2t^2$, with $x, y$ in metres and $t$ in seconds. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`At $t = 1\ \text{s}$ the speed of the particle is $5\ \text{m/s}$.` },
            { id: "B", text: md`At $t = 1\ \text{s}$ the speed of the particle is increasing at $3.2\ \text{m/s}^2$.` },
            { id: "C", text: md`At $t = 1\ \text{s}$ the radius of curvature of the path is $6.25\ \text{m}$.` },
            { id: "D", text: md`The path of the particle is the parabola $y = \dfrac{2x^2}{9}$.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`$\vec v = 3\,\hat i + 4t\,\hat j$ and $\vec a = 4\,\hat j$.`,
            md`Rate of change of speed $= \vec a \cdot \vec v / v$; the radius of curvature uses only the part of $\vec a$ perpendicular to $\vec v$: $\rho = v^2/a_n$.`,
          ],
          solution: md`$\vec v = 3\,\hat i + 4t\,\hat j$ and $\vec a = 4\,\hat j\ \text{m/s}^2$ (constant). At $t = 1\ \text{s}$, $\vec v = 3\,\hat i + 4\,\hat j$.

- **A — correct.** $v = \sqrt{9 + 16} = 5\ \text{m/s}$.
- **B — correct.** $\dfrac{dv}{dt} = \dfrac{\vec a \cdot \vec v}{v} = \dfrac{16}{5} = 3.2\ \text{m/s}^2$, positive.
- **C — incorrect.** The normal acceleration is $a_n = \sqrt{a^2 - a_t^2} = \sqrt{16 - 10.24} = 2.4\ \text{m/s}^2$, so $\rho = v^2/a_n = 25/2.4 \approx 10.4\ \text{m}$. The value $6.25\ \text{m}$ comes from wrongly dividing by the full acceleration, $25/4$.
- **D — correct.** $t = x/3$ gives $y = 2(x/3)^2 = 2x^2/9$.`,
          commonMistakes: [
            md`Marking C: using $\rho = v^2/a$ with the full acceleration; only the component perpendicular to the velocity bends the path.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q17",
          topic: "projectile-motion",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Two balls $P$ and $Q$ are projected at the same instant from the same point on level ground, each with speed $20\ \text{m/s}$: $P$ at $30^\circ$ and $Q$ at $60^\circ$ above the horizontal, in the same vertical plane and the same direction. Taking $g = 10\ \text{m/s}^2$ and neglecting air resistance, which of the following is/are correct?`,
          options: [
            { id: "A", text: "Both balls land at the same point." },
            { id: "B", text: md`The time of flight of $Q$ is $\sqrt{3}$ times that of $P$.` },
            { id: "C", text: md`At the highest point of its path, $Q$ moves with speed $10\ \text{m/s}$.` },
            { id: "D", text: md`At $t = 1\ \text{s}$ the two balls are at the same height.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Complementary angles give equal ranges; $T \propto \sin\theta$.`,
            md`At the top the speed is $u\cos\theta$. For D, compare $y = (u\sin\theta)t - 5t^2$ for the two balls.`,
          ],
          solution: md`- **A — correct.** $R = u^2\sin 2\theta/g$ and $\sin 60^\circ = \sin 120^\circ$, so both ranges are $20\sqrt{3} \approx 34.6\ \text{m}$.
- **B — correct.** $\dfrac{T_Q}{T_P} = \dfrac{\sin 60^\circ}{\sin 30^\circ} = \sqrt{3}$ ($T_P = 2\ \text{s}$, $T_Q = 2\sqrt{3} \approx 3.46\ \text{s}$).
- **C — correct.** At the top only the horizontal component remains: $20\cos 60^\circ = 10\ \text{m/s}$.
- **D — incorrect.** At $t = 1\ \text{s}$: $y_P = 10(1) - 5(1)^2 = 5\ \text{m}$ and $y_Q = 10\sqrt{3}(1) - 5(1)^2 \approx 12.3\ \text{m}$. $Q$ rises faster because its vertical launch speed is larger; equal heights occur only at $t = 0$.`,
          commonMistakes: [
            md`Rejecting C by assuming the speed at the top is zero.`,
            md`Marking D because both balls have the same speed and the same acceleration; their vertical components differ.`,
          ],
        },
        {
          key: "motion-in-a-plane-ct-q18",
          topic: "relative-velocity-in-two-dimensions",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`A river $300\ \text{m}$ wide flows at $4\ \text{m/s}$. A boat moves at $5\ \text{m/s}$ relative to the water. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`During the quickest possible crossing, the boat moves at $9\ \text{m/s}$ relative to the ground.` },
            { id: "B", text: md`The least time in which the boat can cross is $60\ \text{s}$.` },
            { id: "C", text: md`During the quickest crossing, the boat lands $240\ \text{m}$ downstream of the point directly opposite its start.` },
            { id: "D", text: md`To land directly opposite its start, the boat must head upstream at an angle $\alpha$ to the line straight across with $\sin\alpha = 4/5$, and the crossing then takes $100\ \text{s}$.` },
          ],
          correct: ["B", "C", "D"],
          hints: [
            md`Quickest crossing: head straight across; $t = d/v$.`,
            md`Directly opposite: $5\sin\alpha = 4$, and the across speed is $5\cos\alpha$.`,
          ],
          solution: md`- **A — incorrect.** Heading straight across, the ground velocity has components $4$ (downstream) and $5$ (across), so its magnitude is $\sqrt{41} \approx 6.4\ \text{m/s}$, not $4 + 5$.
- **B — correct.** $t_{\min} = 300/5 = 60\ \text{s}$.
- **C — correct.** Drift $= 4 \times 60 = 240\ \text{m}$.
- **D — correct.** Zero drift needs $5\sin\alpha = 4$, so $\sin\alpha = 4/5$ and $\cos\alpha = 3/5$. The across speed is $3\ \text{m/s}$, so $t = 300/3 = 100\ \text{s}$.`,
          commonMistakes: [
            md`Marking A: adding perpendicular speeds as numbers.`,
            md`Rejecting D by taking $\sin\alpha = 3/5$ (mixing up which side of the triangle is the current).`,
          ],
        },
      ],
    },
  ],
};
