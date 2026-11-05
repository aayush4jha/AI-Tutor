import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "phy-msl-chapter-test-1",
  title: "Chapter Test: Motion in a Straight Line",
  description: md`A 50-minute timed test covering all eight topics of the chapter, in the JEE Main format with a short JEE Advanced-style section at the end.`,
  durationMinutes: 50,
  instructions: md`### Before you begin

- The test has **17 questions** in three sections and lasts **50 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Take $g = 10\ \text{m/s}^2$ wherever needed and neglect air resistance unless stated otherwise.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 4 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-1$ | $0$ |

**Section B.** Enter a number. Where a question asks for two decimal places, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−1** in every other case (for example, if you choose any incorrect option).

This follows the JEE Advanced 2026 papers. The organising IIT announces the scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section — skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "phy-msl-ct-q1",
          topic: "position-and-displacement",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A particle moves along the $x$-axis from $x = +3\ \text{m}$ to $x = -5\ \text{m}$ and then to $x = +2\ \text{m}$, without reversing direction within either stretch. What are the path length $s$ and the displacement $\Delta x$ for the whole motion?`,
          options: [
            { id: "A", text: md`$s = 15\ \text{m}$, $\Delta x = -1\ \text{m}$` },
            { id: "B", text: md`$s = 15\ \text{m}$, $\Delta x = +1\ \text{m}$` },
            { id: "C", text: md`$s = 1\ \text{m}$, $\Delta x = -15\ \text{m}$` },
            { id: "D", text: md`$s = 10\ \text{m}$, $\Delta x = -1\ \text{m}$` },
          ],
          correct: "A",
          hints: [
            "Path length adds the lengths of the two stretches; displacement uses only the start and end positions.",
            md`The stretches are $3 \to -5$ and $-5 \to 2$.`,
          ],
          solution: md`**Path length:** the motion reverses at $x = -5\ \text{m}$, so add the two stretches:

$$s = |-5 - 3| + |2 - (-5)| = 8 + 7 = 15\ \text{m}.$$

**Displacement:** $\Delta x = x_f - x_i = 2 - 3 = -1\ \text{m}$.`,
          commonMistakes: [
            md`Adding the magnitudes of the positions, $3 + 5 + 2 = 10\ \text{m}$, instead of the lengths of the stretches.`,
            md`Computing $x_i - x_f$ and getting the sign of the displacement wrong.`,
          ],
        },
        {
          key: "phy-msl-ct-q2",
          topic: "speed-and-velocity",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A cyclist covers the first one-third of a straight route at a constant $30\ \text{km/h}$ and the remaining two-thirds at a constant $60\ \text{km/h}$. What is the average speed for the whole route?`,
          options: [
            { id: "A", text: md`$50\ \text{km/h}$` },
            { id: "B", text: md`$45\ \text{km/h}$` },
            { id: "C", text: md`$40\ \text{km/h}$` },
            { id: "D", text: md`$48\ \text{km/h}$` },
          ],
          correct: "B",
          hints: [
            "Average speed is total distance divided by total time — not the average of the two speeds.",
            md`Let the route be $3d$. Find the time for each part.`,
          ],
          solution: md`Let the total distance be $3d$.

$$t_1 = \frac{d}{30}, \qquad t_2 = \frac{2d}{60} = \frac{d}{30}.$$

$$\bar v = \frac{3d}{t_1 + t_2} = \frac{3d}{2d/30} = 45\ \text{km/h}.$$

Note that the cyclist spends equal *times* on the two parts here, so the answer equals the mean of 30 and 60 weighted by time, not by distance.`,
          commonMistakes: [
            md`Weighting the speeds by distance: $\tfrac{1}{3}(30) + \tfrac{2}{3}(60) = 50\ \text{km/h}$.`,
            md`Using the equal-halves formula $\dfrac{2v_1v_2}{v_1 + v_2} = 40\ \text{km/h}$, which does not apply here.`,
          ],
        },
        {
          key: "phy-msl-ct-q3",
          topic: "acceleration",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Along a straight line, the velocity of a particle changes from $+12\ \text{m/s}$ to $-8\ \text{m/s}$ in $4.0\ \text{s}$. What is its average acceleration over this interval?`,
          options: [
            { id: "A", text: md`$-1\ \text{m/s}^2$` },
            { id: "B", text: md`$+5\ \text{m/s}^2$` },
            { id: "C", text: md`$-5\ \text{m/s}^2$` },
            { id: "D", text: md`$-20\ \text{m/s}^2$` },
          ],
          correct: "C",
          hints: [
            md`Average acceleration is $\Delta v / \Delta t$, and velocity is signed.`,
            md`$\Delta v = v_f - v_i = (-8) - (+12)$.`,
          ],
          solution: md`$$\bar a = \frac{v_f - v_i}{\Delta t} = \frac{-8 - 12}{4.0} = \frac{-20}{4.0} = -5\ \text{m/s}^2.$$`,
          commonMistakes: [
            md`Subtracting speeds instead of velocities: $(8 - 12)/4 = -1\ \text{m/s}^2$.`,
            md`Forgetting to divide by the time interval ($-20$).`,
          ],
        },
        {
          key: "phy-msl-ct-q4",
          topic: "equations-of-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A body starts from rest and moves along a straight line with uniform acceleration. It covers $14\ \text{m}$ during the 4th second of its motion. How far does it travel in the first $6\ \text{s}$?`,
          options: [
            { id: "A", text: md`$84\ \text{m}$` },
            { id: "B", text: md`$36\ \text{m}$` },
            { id: "C", text: md`$22\ \text{m}$` },
            { id: "D", text: md`$72\ \text{m}$` },
          ],
          correct: "D",
          hints: [
            md`Use the distance in the $n$th second: $s_n = u + \dfrac{a}{2}(2n - 1)$.`,
            md`With $u = 0$ and $n = 4$: $14 = \dfrac{7a}{2}$.`,
          ],
          solution: md`With $u = 0$, the distance covered in the 4th second is

$$s_4 = \frac{a}{2}(2 \times 4 - 1) = \frac{7a}{2} = 14\ \text{m} \;\Rightarrow\; a = 4\ \text{m/s}^2.$$

Distance in the first 6 s:

$$s = \tfrac{1}{2}at^2 = \tfrac{1}{2}(4)(6)^2 = 72\ \text{m}.$$`,
          commonMistakes: [
            md`Assuming the body covers $14\ \text{m}$ every second ($6 \times 14 = 84\ \text{m}$).`,
            md`Finding the distance covered *in the 6th second* ($22\ \text{m}$) instead of *in the first 6 seconds*.`,
          ],
        },
        {
          key: "phy-msl-ct-q5",
          topic: "equations-of-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A car travelling at $72\ \text{km/h}$ needs a **braking** distance of $40\ \text{m}$ to stop with uniform deceleration once the brakes are applied. The driver's reaction time (between seeing an obstacle and applying the brakes) is $0.5\ \text{s}$. With the same reaction time and the same deceleration, what is the total stopping distance from the moment the driver sees an obstacle when the car travels at $108\ \text{km/h}$?`,
          options: [
            { id: "A", text: md`$90\ \text{m}$` },
            { id: "B", text: md`$105\ \text{m}$` },
            { id: "C", text: md`$75\ \text{m}$` },
            { id: "D", text: md`$100\ \text{m}$` },
          ],
          correct: "B",
          hints: [
            md`Convert to m/s: $72\ \text{km/h} = 20\ \text{m/s}$ and $108\ \text{km/h} = 30\ \text{m/s}$.`,
            md`Braking distance is proportional to $u^2$. During the reaction time the car still moves at its full speed.`,
          ],
          solution: md`At $20\ \text{m/s}$: $v^2 = u^2 - 2ad \Rightarrow 0 = 400 - 2a(40) \Rightarrow a = 5\ \text{m/s}^2$.

At $30\ \text{m/s}$:

- reaction distance $= 30 \times 0.5 = 15\ \text{m}$;
- braking distance $= \dfrac{u^2}{2a} = \dfrac{900}{10} = 90\ \text{m}$.

Total stopping distance $= 15 + 90 = 105\ \text{m}$.`,
          commonMistakes: [
            md`Ignoring the reaction distance ($90\ \text{m}$).`,
            md`Scaling the braking distance linearly with speed instead of with $u^2$ ($15 + 60 = 75\ \text{m}$).`,
            md`Using the reaction distance at the old speed ($10 + 90 = 100\ \text{m}$).`,
          ],
        },
        {
          key: "phy-msl-ct-q6",
          topic: "motion-graphs",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The velocity–time graph of a car moving along a straight road has three parts: the velocity rises uniformly from $0$ to $20\ \text{m/s}$ in the first $4\ \text{s}$, stays at $20\ \text{m/s}$ for the next $6\ \text{s}$, and then falls uniformly to $0$ in the next $5\ \text{s}$. What is the average speed of the car over the whole $15\ \text{s}$?`,
          options: [
            { id: "A", text: md`$10\ \text{m/s}$` },
            { id: "B", text: md`$20\ \text{m/s}$` },
            { id: "C", text: md`$14\ \text{m/s}$` },
            { id: "D", text: md`$16\ \text{m/s}$` },
          ],
          correct: "C",
          hints: [
            "The distance travelled is the area under the velocity–time graph.",
            "Split the area into a triangle, a rectangle and another triangle.",
          ],
          solution: md`The velocity never becomes negative, so the distance equals the area under the graph:

$$s = \tfrac{1}{2}(4)(20) + (6)(20) + \tfrac{1}{2}(5)(20) = 40 + 120 + 50 = 210\ \text{m}.$$

$$\bar v = \frac{210}{15} = 14\ \text{m/s}.$$`,
          commonMistakes: [
            md`Averaging the initial and final velocities, $(0 + 20)/2 = 10\ \text{m/s}$, which is valid only for uniform acceleration throughout.`,
            "Treating the two sloping parts as rectangles instead of triangles.",
          ],
        },
        {
          key: "phy-msl-ct-q7",
          topic: "acceleration",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 45,
          type: "single_correct",
          stem: md`At a certain instant, a particle moving along the $x$-axis has velocity $v = -6\ \text{m/s}$ and acceleration $a = +2\ \text{m/s}^2$. At that instant the particle is`,
          options: [
            { id: "A", text: md`moving in the $-x$ direction and slowing down` },
            { id: "B", text: md`moving in the $-x$ direction and speeding up` },
            { id: "C", text: md`moving in the $+x$ direction and slowing down` },
            { id: "D", text: md`moving in the $+x$ direction and speeding up` },
          ],
          correct: "A",
          hints: [
            "The sign of the velocity gives the direction of motion.",
            "A particle speeds up only when its velocity and acceleration have the same sign.",
          ],
          solution: md`The velocity is negative, so the particle moves in the $-x$ direction. The acceleration has the opposite sign to the velocity, so the speed is decreasing: the particle is **slowing down**. (If the acceleration stays constant it will stop after $6/2 = 3\ \text{s}$ and then move in the $+x$ direction.)`,
          commonMistakes: ["Concluding that a positive acceleration always means speeding up."],
        },
        {
          key: "phy-msl-ct-q8",
          topic: "free-fall",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`A ball is thrown vertically upward with a speed of $10\ \text{m/s}$ from the edge of the roof of a building $40\ \text{m}$ high, so that on its way down it falls past the building to the ground. How long after being thrown does it hit the ground? (Take $g = 10\ \text{m/s}^2$.)`,
          options: [
            { id: "A", text: md`$2.0\ \text{s}$` },
            { id: "B", text: md`$2\sqrt{2}\ \text{s}$` },
            { id: "C", text: md`$3.0\ \text{s}$` },
            { id: "D", text: md`$4.0\ \text{s}$` },
          ],
          correct: "D",
          hints: [
            md`Take the point of projection as origin and upward as positive. The ground is then at $y = -40\ \text{m}$.`,
            md`Solve $-40 = 10t - 5t^2$ and keep the positive root.`,
          ],
          solution: md`With the origin at the roof and upward positive, $u = +10\ \text{m/s}$, $a = -10\ \text{m/s}^2$ and the final displacement is $-40\ \text{m}$:

$$-40 = 10t - 5t^2 \;\Rightarrow\; t^2 - 2t - 8 = 0 \;\Rightarrow\; (t - 4)(t + 2) = 0.$$

Rejecting the negative root, $t = 4.0\ \text{s}$.`,
          commonMistakes: [
            md`Treating the ball as dropped from rest: $\sqrt{2h/g} = 2\sqrt{2}\ \text{s}$.`,
            md`Giving the time to return to the roof level, $2u/g = 2.0\ \text{s}$.`,
          ],
        },
        {
          key: "phy-msl-ct-q9",
          topic: "free-fall",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "single_correct",
          stem: md`A ball thrown vertically upward passes a point $25\ \text{m}$ above the point of projection twice — once on the way up and once on the way down — with a time interval of $4\ \text{s}$ between the two passes. What was the speed of projection? (Take $g = 10\ \text{m/s}^2$.)`,
          options: [
            { id: "A", text: md`$30\ \text{m/s}$` },
            { id: "B", text: md`$25\ \text{m/s}$` },
            { id: "C", text: md`$20\sqrt{2}\ \text{m/s}$` },
            { id: "D", text: md`$10\sqrt{5}\ \text{m/s}$` },
          ],
          correct: "A",
          hints: [
            md`The two instants $t_1$ and $t_2$ are the roots of $25 = ut - 5t^2$.`,
            md`For a quadratic, $(t_2 - t_1)^2 = (t_1 + t_2)^2 - 4t_1t_2$. Use the sum and product of roots.`,
          ],
          solution: md`The ball is at height $25\ \text{m}$ when

$$5t^2 - ut + 25 = 0.$$

The roots satisfy $t_1 + t_2 = \dfrac{u}{5}$ and $t_1t_2 = 5$, so

$$(t_2 - t_1)^2 = \frac{u^2}{25} - 20 = 16 \;\Rightarrow\; u^2 = 900 \;\Rightarrow\; u = 30\ \text{m/s}.$$

**Check:** with $u = 30\ \text{m/s}$ the equation becomes $t^2 - 6t + 5 = 0$, giving $t = 1\ \text{s}$ and $t = 5\ \text{s}$ — an interval of $4\ \text{s}$.`,
          alternativeSolution: md`By symmetry the top of the flight is $2\ \text{s}$ after the first pass. The ball falls from the top to the $25\ \text{m}$ level in $2\ \text{s}$, a drop of $\tfrac{1}{2}(10)(2)^2 = 20\ \text{m}$. So the maximum height is $45\ \text{m}$ and $u = \sqrt{2gH} = \sqrt{900} = 30\ \text{m/s}$.`,
          commonMistakes: [
            md`Taking $u = \sqrt{2gh}$ with $h = 25\ \text{m}$, which gives $10\sqrt{5}\ \text{m/s}$: at that speed the ball would only just reach the point, passing it once.`,
          ],
        },
        {
          key: "phy-msl-ct-q10",
          topic: "relative-velocity",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Two trains of lengths $150\ \text{m}$ and $100\ \text{m}$ run on parallel straight tracks **in the same direction** at $54\ \text{km/h}$ and $36\ \text{km/h}$ respectively. How long does the faster train take to completely overtake the slower one, from the moment its front reaches the rear of the slower train?`,
          options: [
            { id: "A", text: md`$10\ \text{s}$` },
            { id: "B", text: md`$50\ \text{s}$` },
            { id: "C", text: md`$25\ \text{s}$` },
            { id: "D", text: md`$16.7\ \text{s}$` },
          ],
          correct: "B",
          hints: [
            "Work in the frame of the slower train. How fast does the faster train move in that frame?",
            "To overtake completely, the faster train must cover the sum of both lengths relative to the slower one.",
          ],
          solution: md`Speeds: $54\ \text{km/h} = 15\ \text{m/s}$ and $36\ \text{km/h} = 10\ \text{m/s}$.

Relative speed (same direction) $= 15 - 10 = 5\ \text{m/s}$. Relative distance to be covered $= 150 + 100 = 250\ \text{m}$.

$$t = \frac{250}{5} = 50\ \text{s}.$$`,
          commonMistakes: [
            md`Adding the speeds ($10\ \text{s}$) — that is the crossing time for trains moving in opposite directions.`,
            md`Using only one train's length or only one train's speed.`,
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
          key: "phy-msl-ct-q11",
          topic: "equations-of-motion",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 8.94,
          tolerance: 0.01,
          unit: "m/s",
          stem: md`A particle moving along a straight line with uniform acceleration passes point $P$ with speed $4\ \text{m/s}$ and point $Q$ with speed $12\ \text{m/s}$, without reversing direction. Find its speed, in m/s, at the midpoint of $PQ$. Give your answer correct to two decimal places.`,
          hints: [
            md`Apply $v^2 = u^2 + 2as$ to the whole of $PQ$ and to the first half separately.`,
            md`If $PQ = 2d$, then $144 = 16 + 2a(2d)$ and $v_{\text{mid}}^2 = 16 + 2ad$.`,
          ],
          solution: md`Let $PQ = 2d$. Over the whole length:

$$12^2 = 4^2 + 2a(2d) \;\Rightarrow\; 2ad = \frac{144 - 16}{2} = 64.$$

Over the first half:

$$v_{\text{mid}}^2 = 4^2 + 2ad = 16 + 64 = 80 \;\Rightarrow\; v_{\text{mid}} = \sqrt{80} \approx 8.94\ \text{m/s}.$$

This is the general result $v_{\text{mid}} = \sqrt{\dfrac{u^2 + v^2}{2}}$.`,
          commonMistakes: [
            md`Answering $(4 + 12)/2 = 8\ \text{m/s}$, which is the speed at the *mid-instant*, not the midpoint.`,
          ],
        },
        {
          key: "phy-msl-ct-q12",
          topic: "free-fall",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 80,
          unit: "m",
          stem: md`A stone is released from rest at the top of a tower and falls freely. It covers $35\ \text{m}$ during the last second before it hits the ground. Find the height of the tower in metres. (Take $g = 10\ \text{m/s}^2$.)`,
          hints: [
            md`Let the total time of fall be $n$ seconds. The distance in the $n$th second is $\dfrac{g}{2}(2n - 1)$.`,
            md`Solve $5(2n - 1) = 35$, then use $H = \tfrac{1}{2}gn^2$.`,
          ],
          solution: md`If the stone falls for $n$ seconds, the distance covered in the last ($n$th) second is

$$s_n = \frac{g}{2}(2n - 1) = 5(2n - 1) = 35 \;\Rightarrow\; n = 4\ \text{s}.$$

$$H = \tfrac{1}{2}gn^2 = \tfrac{1}{2}(10)(4)^2 = 80\ \text{m}.$$

**Check:** in 3 s it falls $45\ \text{m}$, so the last second covers $80 - 45 = 35\ \text{m}$.`,
          alternativeSolution: md`Average velocity in the last second $= 35\ \text{m/s}$, which equals the velocity at the middle of that second. So $g(n - \tfrac{1}{2}) = 35$, giving $n = 4\ \text{s}$ and $H = 80\ \text{m}$.`,
        },
        {
          key: "phy-msl-ct-q13",
          topic: "variable-acceleration",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 64,
          unit: "m",
          stem: md`The velocity of a particle moving along the $x$-axis is $v = 3t^2 - 12t$, where $v$ is in m/s and $t$ in seconds. Find the distance (path length), in metres, travelled by the particle between $t = 0$ and $t = 6\ \text{s}$.`,
          hints: [
            md`Find when $v = 0$; the particle reverses direction there.`,
            md`$x(t) - x(0) = t^3 - 6t^2$. Compute the displacement on each side of the turning point and add magnitudes.`,
          ],
          solution: md`$v = 3t(t - 4)$ vanishes at $t = 4\ \text{s}$; $v < 0$ for $0 < t < 4$ and $v > 0$ for $t > 4$.

Taking $x(0) = 0$: $x(t) = t^3 - 6t^2$, so $x(4) = 64 - 96 = -32\ \text{m}$ and $x(6) = 216 - 216 = 0$.

$$s = |x(4) - x(0)| + |x(6) - x(4)| = 32 + 32 = 64\ \text{m}.$$

The displacement over the 6 s is zero, but the distance is $64\ \text{m}$.`,
          commonMistakes: [
            md`Reporting the displacement $x(6) - x(0) = 0$ instead of the distance.`,
            md`Integrating $v$ (not $|v|$) over the whole interval.`,
          ],
        },
        {
          key: "phy-msl-ct-q14",
          topic: "variable-acceleration",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 6.93,
          tolerance: 0.01,
          unit: "m/s",
          stem: md`A particle starts from rest at $x = 1\ \text{m}$ and moves along the $x$-axis with acceleration $a = 6x$, where $a$ is in $\text{m/s}^2$ and $x$ in metres. Find its speed, in m/s, when it reaches $x = 3\ \text{m}$. Give your answer correct to two decimal places.`,
          hints: [
            md`The acceleration depends on position, so write $a = v\dfrac{dv}{dx}$.`,
            md`Integrate $v\,dv = 6x\,dx$ from $(x = 1, v = 0)$ to $(x = 3, v)$.`,
          ],
          solution: md`Since $a$ is given as a function of $x$, use $a = v\,\dfrac{dv}{dx}$:

$$\int_0^v v\,dv = \int_1^3 6x\,dx \;\Rightarrow\; \frac{v^2}{2} = 3\left(3^2 - 1^2\right) = 24.$$

$$v^2 = 48 \;\Rightarrow\; v = 4\sqrt{3} \approx 6.93\ \text{m/s}.$$`,
          commonMistakes: [
            md`Using $v^2 = u^2 + 2as$ with a single value of $a$: the acceleration is not constant.`,
            md`Integrating from $x = 0$ instead of from the starting position $x = 1\ \text{m}$.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-1$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "phy-msl-ct-q15",
          topic: "motion-graphs",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`The velocity–time graph of a particle moving along the $x$-axis is a straight line from $v = 10\ \text{m/s}$ at $t = 0$ to $v = -6\ \text{m/s}$ at $t = 8\ \text{s}$. For the interval $0 \le t \le 8\ \text{s}$, which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The particle reverses its direction of motion at $t = 5\ \text{s}$.` },
            { id: "B", text: md`The displacement of the particle is $16\ \text{m}$.` },
            { id: "C", text: md`The distance travelled by the particle is $16\ \text{m}$.` },
            { id: "D", text: md`The average velocity of the particle is $2\ \text{m/s}$.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`Write the equation of the line: $v = 10 - 2t$. Where does it cross the time axis?`,
            "Displacement is the signed area under the graph; distance counts the area below the axis as positive.",
          ],
          solution: md`The slope is $\dfrac{-6 - 10}{8} = -2\ \text{m/s}^2$, so $v = 10 - 2t$.

- **A — correct.** $v = 0$ at $t = 5\ \text{s}$, where $v$ changes sign.
- **B — correct.** Signed area $= \tfrac{1}{2}(5)(10) - \tfrac{1}{2}(3)(6) = 25 - 9 = 16\ \text{m}$.
- **C — incorrect.** Distance $= 25 + 9 = 34\ \text{m}$.
- **D — correct.** Average velocity $= \dfrac{16}{8} = 2\ \text{m/s}$.`,
          commonMistakes: ["Treating the area below the time axis as positive when computing displacement."],
        },
        {
          key: "phy-msl-ct-q16",
          topic: "relative-velocity",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`Ball $A$ is released from rest at the top of a building $40\ \text{m}$ high. At the same instant, ball $B$ is thrown vertically upward with a speed of $20\ \text{m/s}$ from the ground directly below. Both move along the same vertical line. Which of the following is/are correct? (Take $g = 10\ \text{m/s}^2$.)`,
          options: [
            { id: "A", text: md`At the instant they meet, the speed of $A$ relative to $B$ is $10\ \text{m/s}$.` },
            { id: "B", text: md`They meet $2\ \text{s}$ after the release.` },
            { id: "C", text: md`They meet at a height of $20\ \text{m}$ above the ground.` },
            { id: "D", text: md`At the instant they meet, ball $B$ is momentarily at rest.` },
          ],
          correct: ["B", "C", "D"],
          hints: [
            "Both balls have the same acceleration, so their relative acceleration is zero.",
            md`In $B$'s frame, $A$ approaches at a constant $20\ \text{m/s}$ across a gap of $40\ \text{m}$.`,
          ],
          solution: md`Take upward as positive. Relative acceleration $a_{AB} = (-g) - (-g) = 0$, so the relative velocity stays at its initial value $v_{AB} = 0 - 20 = -20\ \text{m/s}$.

- **B — correct.** The $40\ \text{m}$ gap closes at $20\ \text{m/s}$: $t = 2\ \text{s}$.
- **C — correct.** Height of $B$: $20(2) - \tfrac{1}{2}(10)(2)^2 = 20\ \text{m}$; height of $A$: $40 - \tfrac{1}{2}(10)(2)^2 = 20\ \text{m}$.
- **D — correct.** $v_B = 20 - 10(2) = 0$.
- **A — incorrect.** The relative speed is $20\ \text{m/s}$ throughout ($v_A = -20\ \text{m/s}$, $v_B = 0$ at the meeting instant).`,
          commonMistakes: [
            "Solving two separate quadratics instead of using the constant relative velocity.",
            "Assuming the relative velocity changes because each ball accelerates.",
          ],
        },
        {
          key: "phy-msl-ct-q17",
          topic: "variable-acceleration",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`The position of a particle moving along the $x$-axis is $x = t^3 - 6t^2 + 9t$, where $x$ is in metres and $t \ge 0$ in seconds. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The particle is momentarily at rest at $t = 1\ \text{s}$ and at $t = 3\ \text{s}$.` },
            { id: "B", text: md`The acceleration of the particle is zero at $t = 2\ \text{s}$.` },
            { id: "C", text: md`The distance travelled between $t = 0$ and $t = 3\ \text{s}$ is $8\ \text{m}$.` },
            { id: "D", text: md`Between $t = 2\ \text{s}$ and $t = 3\ \text{s}$ the particle is speeding up.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Differentiate: $v = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)$ and $a = 6t - 12$.`,
            "A particle speeds up only when v and a have the same sign. Check the signs on 2 < t < 3.",
          ],
          solution: md`$$v = \frac{dx}{dt} = 3(t - 1)(t - 3), \qquad a = \frac{dv}{dt} = 6t - 12.$$

- **A — correct.** $v = 0$ at $t = 1\ \text{s}$ and $t = 3\ \text{s}$.
- **B — correct.** $a = 0$ at $t = 2\ \text{s}$.
- **C — correct.** $x(0) = 0$, $x(1) = 4\ \text{m}$, $x(3) = 0$. The particle reverses at $t = 1\ \text{s}$, so the distance is $4 + 4 = 8\ \text{m}$ (the displacement is zero).
- **D — incorrect.** For $2 < t < 3$: $v < 0$ but $a > 0$, so the particle is slowing down. (It speeds up for $1 < t < 2$, where both are negative.)`,
          commonMistakes: [
            "Reporting the displacement (zero) as the distance for option C.",
            "Judging speeding up from the sign of the acceleration alone.",
          ],
        },
      ],
    },
  ],
};
