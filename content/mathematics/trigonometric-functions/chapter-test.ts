import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "trigonometric-functions-chapter-test",
  title: "Chapter Test: Trigonometric Functions",
  description: md`A 60-minute timed test covering all five topics of the chapter: graphs and periodicity, identities, addition formulae, multiple angles and trigonometric equations. Sections A and B follow the JEE Main format; Section C is in the JEE Advanced one-or-more-correct style.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Angles marked with $^\circ$ are in degrees; all other angles are in radians. $n$ denotes an arbitrary integer.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Where a question asks for two decimal places, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section, so skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "trigonometric-functions-ct-q1",
          topic: "trigonometric-functions-and-graphs",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`What is the fundamental period of $f(x) = \sin^4 x + \cos^4 x$?`,
          options: [
            { id: "A", text: md`$\dfrac{\pi}{2}$` },
            { id: "B", text: md`$\pi$` },
            { id: "C", text: md`$\dfrac{\pi}{4}$` },
            { id: "D", text: md`$2\pi$` },
          ],
          correct: "A",
          hints: [
            md`Each term has period $\pi$, but the sum may repeat sooner. Try the shift $x \to x + \tfrac{\pi}{2}$.`,
            md`Rewrite $f$ as $1 - 2\sin^2 x\cos^2 x = 1 - \tfrac12\sin^2 2x$, then as a cosine of a multiple of $x$.`,
          ],
          solution: md`$$f(x) = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x = 1 - \tfrac12\sin^2 2x = 1 - \tfrac14(1 - \cos 4x) = \tfrac34 + \tfrac14\cos 4x.$$

The period of $\cos 4x$ is $\tfrac{2\pi}{4} = \tfrac{\pi}{2}$, so the fundamental period of $f$ is $\tfrac{\pi}{2}$.

(Directly: $\sin^4\left(x + \tfrac{\pi}{2}\right) + \cos^4\left(x + \tfrac{\pi}{2}\right) = \cos^4 x + \sin^4 x$.)`,
          commonMistakes: [
            md`Answering $\pi$, the LCM of the periods of $\sin^4 x$ and $\cos^4 x$, without checking a smaller shift.`,
            md`Answering $\tfrac{\pi}{4}$ by halving once too often.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q2",
          topic: "trigonometric-functions-and-graphs",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`What is the smaller angle, in radians, between the hour hand and the minute hand of a clock at 4:20?`,
          options: [
            { id: "A", text: md`$\dfrac{\pi}{18}$` },
            { id: "B", text: md`$0$` },
            { id: "C", text: md`$\dfrac{\pi}{9}$` },
            { id: "D", text: md`$\dfrac{\pi}{36}$` },
          ],
          correct: "A",
          hints: [
            md`The minute hand turns $6^\circ$ per minute; the hour hand turns $30^\circ$ per hour, i.e. $0.5^\circ$ per minute.`,
            md`Measure both hands from the 12 o'clock position at 4:20, then convert the difference to radians.`,
          ],
          solution: md`Measured clockwise from 12:

- Minute hand: $20 \times 6^\circ = 120^\circ$.
- Hour hand: $4 \times 30^\circ + 20 \times 0.5^\circ = 130^\circ$.

The angle between them is $10^\circ = 10 \times \dfrac{\pi}{180} = \dfrac{\pi}{18}$ rad.`,
          commonMistakes: [
            md`Placing the hour hand exactly on the 4, which gives $0$.`,
            md`Taking the hour hand's speed as $1^\circ$ per minute, giving $20^\circ = \tfrac{\pi}{9}$.`,
            md`Taking it as $0.25^\circ$ per minute, giving $5^\circ = \tfrac{\pi}{36}$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q3",
          topic: "trigonometric-identities",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`If $\sin\theta + \cos\theta = \dfrac15$ and $0 < \theta < \pi$, find $\tan\theta$.`,
          options: [
            { id: "A", text: md`$-\dfrac43$` },
            { id: "B", text: md`$-\dfrac34$` },
            { id: "C", text: md`$\dfrac43$` },
            { id: "D", text: md`$\dfrac34$` },
          ],
          correct: "A",
          hints: [
            md`Square the given equation to find $\sin\theta\cos\theta$.`,
            md`Then find $(\sin\theta - \cos\theta)^2$. In $(0, \pi)$, $\sin\theta > 0$; with a negative product, $\cos\theta < 0$, which fixes the sign of $\sin\theta - \cos\theta$.`,
          ],
          solution: md`Squaring: $1 + 2\sin\theta\cos\theta = \tfrac{1}{25}$, so $2\sin\theta\cos\theta = -\tfrac{24}{25}$.

Then $(\sin\theta - \cos\theta)^2 = 1 + \tfrac{24}{25} = \tfrac{49}{25}$. For $0 < \theta < \pi$, $\sin\theta > 0$, and since the product is negative, $\cos\theta < 0$. Hence $\sin\theta - \cos\theta > 0$:

$$\sin\theta - \cos\theta = \frac75.$$

Adding and subtracting with $\sin\theta + \cos\theta = \tfrac15$:

$$\sin\theta = \frac45, \qquad \cos\theta = -\frac35, \qquad \tan\theta = -\frac43.$$`,
          commonMistakes: [
            md`Taking $\sin\theta - \cos\theta = -\tfrac75$, which gives $\sin\theta = -\tfrac35$, $\cos\theta = \tfrac45$ and $\tan\theta = -\tfrac34$; that angle lies in quadrant IV, outside $(0, \pi)$.`,
            md`Losing the sign of $\cos\theta$ and getting $\tfrac43$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q4",
          topic: "trigonometric-identities",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`What is the minimum value of $\sin^6 x + \cos^6 x$ over all real $x$?`,
          options: [
            { id: "A", text: md`$\dfrac14$` },
            { id: "B", text: md`$\dfrac12$` },
            { id: "C", text: md`$0$` },
            { id: "D", text: md`$\dfrac18$` },
          ],
          correct: "A",
          hints: [
            md`Use $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$ with $a = \sin^2 x$, $b = \cos^2 x$.`,
            md`The expression becomes $1 - 3\sin^2 x\cos^2 x$. What is the largest value of $\sin^2 x\cos^2 x$?`,
          ],
          solution: md`With $a = \sin^2 x$, $b = \cos^2 x$, $a + b = 1$:

$$\sin^6 x + \cos^6 x = (a + b)^3 - 3ab(a + b) = 1 - 3\sin^2 x\cos^2 x = 1 - \tfrac34\sin^2 2x.$$

Since $\sin^2 2x \le 1$, the minimum is $1 - \tfrac34 = \tfrac14$, attained at $x = \tfrac{\pi}{4}$ (where $\sin^6 x + \cos^6 x = 2\cdot\tfrac18 = \tfrac14$).`,
          commonMistakes: [
            md`Giving $\tfrac12$, which is the minimum of $\sin^4 x + \cos^4 x$.`,
            md`Taking $\sin^2 x\cos^2 x \le 1$ instead of $\le \tfrac14$, which leads to an impossible negative bound.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q5",
          topic: "addition-and-subtraction-formulae",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`Find the value of $\tan 75^\circ + \tan 15^\circ$.`,
          options: [
            { id: "A", text: md`$4$` },
            { id: "B", text: md`$2\sqrt3$` },
            { id: "C", text: md`$1$` },
            { id: "D", text: md`$2$` },
          ],
          correct: "A",
          hints: [
            md`Find $\tan 15^\circ = \tan(45^\circ - 30^\circ)$ and $\tan 75^\circ = \tan(45^\circ + 30^\circ)$.`,
            md`Alternatively, $\tan 75^\circ + \tan 15^\circ = \dfrac{\sin 90^\circ}{\cos 75^\circ\cos 15^\circ}$; use $2\cos A\cos B = \cos(A + B) + \cos(A - B)$.`,
          ],
          solution: md`$$\tan 15^\circ = \frac{1 - \frac{1}{\sqrt3}}{1 + \frac{1}{\sqrt3}} = \frac{\sqrt3 - 1}{\sqrt3 + 1} = 2 - \sqrt3, \qquad \tan 75^\circ = \frac{\sqrt3 + 1}{\sqrt3 - 1} = 2 + \sqrt3.$$

So $\tan 75^\circ + \tan 15^\circ = 4$.`,
          alternativeSolution: md`$\tan A + \tan B = \dfrac{\sin(A + B)}{\cos A\cos B}$, so $\tan 75^\circ + \tan 15^\circ = \dfrac{1}{\cos 75^\circ\cos 15^\circ} = \dfrac{2}{\cos 90^\circ + \cos 60^\circ} = \dfrac{2}{1/2} = 4$.`,
          commonMistakes: [
            md`Computing the difference $\tan 75^\circ - \tan 15^\circ = 2\sqrt3$.`,
            md`Computing the product $\tan 75^\circ\tan 15^\circ = 1$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q6",
          topic: "addition-and-subtraction-formulae",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Find the value of $(1 - \cot 23^\circ)(1 - \cot 22^\circ)$.`,
          options: [
            { id: "A", text: md`$2$` },
            { id: "B", text: md`$0$` },
            { id: "C", text: md`$-2$` },
            { id: "D", text: md`$1$` },
          ],
          correct: "A",
          hints: [
            md`$23^\circ + 22^\circ = 45^\circ$, so $\cot(23^\circ + 22^\circ) = 1$.`,
            md`Use $\cot(A + B) = \dfrac{\cot A\cot B - 1}{\cot A + \cot B}$ and expand the product.`,
          ],
          solution: md`Let $A = 23^\circ$, $B = 22^\circ$. Since $A + B = 45^\circ$,

$$\cot(A + B) = \frac{\cot A\cot B - 1}{\cot A + \cot B} = 1 \;\Rightarrow\; \cot A + \cot B = \cot A\cot B - 1.$$

Then

$$(1 - \cot A)(1 - \cot B) = 1 - (\cot A + \cot B) + \cot A\cot B = 1 - (\cot A\cot B - 1) + \cot A\cot B = 2.$$`,
          commonMistakes: [
            md`Writing the numerator of $\cot(A + B)$ as $\cot A\cot B + 1$ instead of $\cot A\cot B - 1$, which leads to $0$.`,
            md`Assuming the result for $(1 + \tan A)(1 + \tan B)$ changes sign for cotangents.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q7",
          topic: "addition-and-subtraction-formulae",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The expression $\dfrac{\cos 20^\circ - \cos 80^\circ}{\sin 80^\circ - \sin 20^\circ}$ equals:`,
          options: [
            { id: "A", text: md`$\tan 50^\circ$` },
            { id: "B", text: md`$\cot 50^\circ$` },
            { id: "C", text: md`$-\tan 50^\circ$` },
            { id: "D", text: md`$\tan 30^\circ$` },
          ],
          correct: "A",
          hints: [
            md`Convert the numerator and denominator to products with the sum-to-product formulae.`,
            md`$\cos C - \cos D = -2\sin\tfrac{C + D}{2}\sin\tfrac{C - D}{2}$ and $\sin C - \sin D = 2\cos\tfrac{C + D}{2}\sin\tfrac{C - D}{2}$.`,
          ],
          solution: md`**Numerator** ($C = 20^\circ$, $D = 80^\circ$):

$$\cos 20^\circ - \cos 80^\circ = -2\sin 50^\circ\sin(-30^\circ) = 2\sin 50^\circ\cdot\tfrac12 = \sin 50^\circ.$$

**Denominator** ($C = 80^\circ$, $D = 20^\circ$):

$$\sin 80^\circ - \sin 20^\circ = 2\cos 50^\circ\sin 30^\circ = \cos 50^\circ.$$

So the expression equals $\dfrac{\sin 50^\circ}{\cos 50^\circ} = \tan 50^\circ \approx 1.192$.`,
          commonMistakes: [
            md`Dropping the minus sign in the formula for $\cos C - \cos D$, giving $-\tan 50^\circ$.`,
            md`Swapping $\sin$ and $\cos$ in one of the product formulae, giving $\cot 50^\circ$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q8",
          topic: "multiple-and-sub-multiple-angles",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Let $x$ and $y$ be acute angles with $\tan x = \dfrac17$ and $\tan y = \dfrac13$. Then $x + 2y$ equals:`,
          options: [
            { id: "A", text: md`$\dfrac{\pi}{4}$` },
            { id: "B", text: md`$\dfrac{\pi}{3}$` },
            { id: "C", text: md`$\dfrac{\pi}{2}$` },
            { id: "D", text: md`$\dfrac{\pi}{6}$` },
          ],
          correct: "A",
          hints: [
            md`First find $\tan 2y$ from the double-angle formula.`,
            md`$\tan 2y = \tfrac34$. Now compute $\tan(x + 2y)$, and use the sizes of the angles to fix $x + 2y$.`,
          ],
          solution: md`$$\tan 2y = \frac{2\cdot\frac13}{1 - \frac19} = \frac{2/3}{8/9} = \frac34.$$

$$\tan(x + 2y) = \frac{\frac17 + \frac34}{1 - \frac17\cdot\frac34} = \frac{25/28}{25/28} = 1.$$

Since $\tan y = \tfrac13 < 1$, $y < \tfrac{\pi}{4}$, so $2y < \tfrac{\pi}{2}$; and $x < \tfrac{\pi}{4}$. Thus $0 < x + 2y < \tfrac{3\pi}{4}$, and the only angle there with tangent $1$ is $\tfrac{\pi}{4}$.`,
          commonMistakes: [
            md`Writing $\tan 2y = 2\tan y = \tfrac23$, which does not give a standard angle.`,
            md`Not checking the range of $x + 2y$ before concluding from $\tan(x + 2y) = 1$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q9",
          topic: "multiple-and-sub-multiple-angles",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`Find the value of $\cos\dfrac{2\pi}{15}\cos\dfrac{4\pi}{15}\cos\dfrac{8\pi}{15}\cos\dfrac{16\pi}{15}$.`,
          options: [
            { id: "A", text: md`$\dfrac{1}{16}$` },
            { id: "B", text: md`$-\dfrac{1}{16}$` },
            { id: "C", text: md`$\dfrac18$` },
            { id: "D", text: md`$-\dfrac18$` },
          ],
          correct: "A",
          hints: [
            md`The angles double each time: use $\cos A\cos 2A\cos 4A\cos 8A = \dfrac{\sin 16A}{16\sin A}$ with $A = \tfrac{2\pi}{15}$.`,
            md`Reduce $\sin\tfrac{32\pi}{15}$ carefully: $\tfrac{32\pi}{15} = 2\pi + \tfrac{2\pi}{15}$.`,
          ],
          solution: md`With $A = \tfrac{2\pi}{15}$ the product is $\cos A\cos 2A\cos 4A\cos 8A$. Multiplying and dividing by $2\sin A$ four times,

$$\cos A\cos 2A\cos 4A\cos 8A = \frac{\sin 16A}{16\sin A} = \frac{\sin(32\pi/15)}{16\sin(2\pi/15)}.$$

Since $\tfrac{32\pi}{15} = 2\pi + \tfrac{2\pi}{15}$, $\sin\tfrac{32\pi}{15} = \sin\tfrac{2\pi}{15}$. Hence the product is $\dfrac{1}{16}$.

**Sign check:** $\cos\tfrac{8\pi}{15} < 0$ (angle just over $\tfrac{\pi}{2}$) and $\cos\tfrac{16\pi}{15} < 0$ (angle just over $\pi$); the other two factors are positive. Two negative factors give a positive product. ✓`,
          commonMistakes: [
            md`Reducing $\sin\tfrac{32\pi}{15}$ as $-\sin\tfrac{2\pi}{15}$ (as if $\tfrac{32\pi}{15} = \pi + \tfrac{2\pi}{15}$), giving $-\tfrac{1}{16}$.`,
            md`Using $2^3 = 8$ in the denominator for a product of four factors.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q10",
          topic: "trigonometric-equations",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The general solution of $\tan 3x = \cot x$ is (with $n \in \mathbb{Z}$):`,
          options: [
            { id: "A", text: md`$x = (2n + 1)\dfrac{\pi}{8}$` },
            { id: "B", text: md`$x = (2n + 1)\dfrac{\pi}{4}$` },
            { id: "C", text: md`$x = \dfrac{n\pi}{3} + \dfrac{\pi}{8}$` },
            { id: "D", text: md`$x = \dfrac{n\pi}{4}$` },
          ],
          correct: "A",
          hints: [
            md`Write $\cot x = \tan\left(\tfrac{\pi}{2} - x\right)$ and use $\tan\theta = \tan\alpha \iff \theta = n\pi + \alpha$.`,
            md`You get $4x = n\pi + \tfrac{\pi}{2}$. Then check that $\tan 3x$ and $\cot x$ are defined at these points.`,
          ],
          solution: md`$\cot x = \tan\left(\tfrac{\pi}{2} - x\right)$, so

$$3x = n\pi + \frac{\pi}{2} - x \;\Rightarrow\; 4x = (2n + 1)\frac{\pi}{2} \;\Rightarrow\; x = (2n + 1)\frac{\pi}{8}.$$

**Domain check.** At $x = (2n + 1)\tfrac{\pi}{8}$, $x$ is an odd multiple of $\tfrac{\pi}{8}$, so $\sin x \ne 0$ (that needs a multiple of $\pi$, i.e. of $\tfrac{8\pi}{8}$). And $3x = (6n + 3)\tfrac{\pi}{8}$ is an odd multiple of $\tfrac{\pi}{8}$, never an odd multiple of $\tfrac{\pi}{2} = \tfrac{4\pi}{8}$. So both sides are defined and no root is lost.

The other options contain non-solutions: at $x = \tfrac{\pi}{4}$ (B), $\tan\tfrac{3\pi}{4} = -1 \ne 1 = \cot\tfrac{\pi}{4}$; at $x = \tfrac{11\pi}{24}$ (C, $n = 1$), $\tan\tfrac{11\pi}{8} \approx 2.41$ but $\cot\tfrac{11\pi}{24} \approx 0.13$; at $x = 0$ (D), $\cot x$ is undefined.`,
          commonMistakes: [
            md`Solving $3x = n\pi + x$ (treating $\cot x$ as $\tan x$).`,
            md`Writing $3x = \tfrac{\pi}{2} - x$ only, which gives $x = \tfrac{\pi}{8}$ without the general family.`,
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
          key: "trigonometric-functions-ct-q11",
          topic: "trigonometric-functions-and-graphs",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          stem: md`The function $f(x) = \sin\dfrac{\pi x}{2} + \cos\dfrac{\pi x}{3}$ is periodic. Find its fundamental period.`,
          answer: 12,
          hints: [
            md`The period of $\sin(ax)$ is $\tfrac{2\pi}{\lvert a\rvert}$.`,
            md`The two periods are $4$ and $6$. Find the smallest positive number that is a multiple of both.`,
          ],
          solution: md`$$T\left(\sin\frac{\pi x}{2}\right) = \frac{2\pi}{\pi/2} = 4, \qquad T\left(\cos\frac{\pi x}{3}\right) = \frac{2\pi}{\pi/3} = 6.$$

The two terms have different frequencies, so a period of the sum must be a period of each term. The smallest common multiple is $\operatorname{LCM}(4, 6) = 12$.

Check that $6$ fails: $\sin\tfrac{\pi(x + 6)}{2} = \sin\left(\tfrac{\pi x}{2} + 3\pi\right) = -\sin\tfrac{\pi x}{2}$.`,
          commonMistakes: [
            md`Multiplying the periods ($24$) instead of taking their LCM.`,
            md`Using $\pi/a$ instead of $2\pi/a$ for the period of $\sin(ax)$, which gives $\operatorname{LCM}(2, 3) = 6$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q12",
          topic: "trigonometric-identities",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "integer",
          stem: md`If $0 < \theta < \dfrac{\pi}{2}$ and $3\sin\theta + 5\cos\theta = 5$, find the value of $5\sin\theta - 3\cos\theta$.`,
          answer: 3,
          hints: [
            md`Compute $(3\sin\theta + 5\cos\theta)^2 + (5\sin\theta - 3\cos\theta)^2$; the cross terms cancel.`,
            md`The sum of squares is $34$, so $(5\sin\theta - 3\cos\theta)^2 = 9$. The interval decides the sign.`,
          ],
          solution: md`$$(3\sin\theta + 5\cos\theta)^2 + (5\sin\theta - 3\cos\theta)^2 = 34(\sin^2\theta + \cos^2\theta) = 34,$$

because the cross terms $30\sin\theta\cos\theta$ and $-30\sin\theta\cos\theta$ cancel. So $(5\sin\theta - 3\cos\theta)^2 = 34 - 25 = 9$, i.e. $5\sin\theta - 3\cos\theta = \pm 3$.

**Fixing the sign.** From $3\sin\theta = 5(1 - \cos\theta)$ and $\sin^2\theta + \cos^2\theta = 1$:

$$\frac{25(1 - \cos\theta)^2}{9} + \cos^2\theta = 1 \;\Rightarrow\; 17\cos^2\theta - 25\cos\theta + 8 = 0 \;\Rightarrow\; \cos\theta = 1 \text{ or } \frac{8}{17}.$$

$\cos\theta = 1$ means $\theta = 0$, which is excluded. So $\cos\theta = \tfrac{8}{17}$, $\sin\theta = \tfrac{15}{17}$, and

$$5\sin\theta - 3\cos\theta = \frac{75 - 24}{17} = 3.$$`,
          commonMistakes: [
            md`Stopping at $\pm 3$; the root $-3$ belongs to $\theta = 0$, which is outside the interval.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q13",
          topic: "addition-and-subtraction-formulae",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 6.08,
          tolerance: 0.03,
          stem: md`Find the maximum value of $f(x) = 3\cos x + 4\sin\left(x + \dfrac{\pi}{6}\right)$ over all real $x$. Give your answer correct to two decimal places.`,
          hints: [
            md`Expand $\sin\left(x + \tfrac{\pi}{6}\right)$ and collect the $\sin x$ and $\cos x$ terms.`,
            md`You should get $2\sqrt3\sin x + 5\cos x$. The maximum of $a\sin x + b\cos x$ is $\sqrt{a^2 + b^2}$.`,
          ],
          solution: md`$$4\sin\left(x + \frac{\pi}{6}\right) = 4\left(\frac{\sqrt3}{2}\sin x + \frac12\cos x\right) = 2\sqrt3\sin x + 2\cos x.$$

So $f(x) = 2\sqrt3\sin x + 5\cos x$, and its maximum is

$$\sqrt{(2\sqrt3)^2 + 5^2} = \sqrt{12 + 25} = \sqrt{37} \approx 6.08.$$`,
          commonMistakes: [
            md`Adding the amplitudes: $3 + 4 = 7$.`,
            md`Using $\sqrt{3^2 + 4^2} = 5$, ignoring the phase shift of the second term.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q14",
          topic: "multiple-and-sub-multiple-angles",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          stem: md`Find the value of $\tan^2 20^\circ\,\tan^2 40^\circ\,\tan^2 80^\circ$.`,
          answer: 3,
          hints: [
            md`$40^\circ = 60^\circ - 20^\circ$ and $80^\circ = 60^\circ + 20^\circ$.`,
            md`Use $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$.`,
          ],
          solution: md`**The identity.** With $t = \tan\theta$,

$$\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \frac{\sqrt3 - t}{1 + \sqrt3 t}\cdot\frac{\sqrt3 + t}{1 - \sqrt3 t} = \frac{3 - t^2}{1 - 3t^2},$$

so $\tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \dfrac{3t - t^3}{1 - 3t^2} = \tan 3\theta$.

**Apply it** with $\theta = 20^\circ$:

$$\tan 20^\circ\tan 40^\circ\tan 80^\circ = \tan 60^\circ = \sqrt3.$$

Squaring, the required value is $3$.`,
          commonMistakes: [
            md`Answering $\sqrt3$ (forgetting to square) or $1$ (confusing with $\tan\theta\tan(90^\circ - \theta) = 1$).`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q15",
          topic: "trigonometric-equations",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          stem: md`Find the number of solutions of $\sin x + \sin 2x + \sin 3x = 0$ in the closed interval $[0, 2\pi]$.`,
          answer: 7,
          hints: [
            md`Pair $\sin x + \sin 3x$ using sum-to-product; a common factor $\sin 2x$ appears.`,
            md`$\sin 2x\,(2\cos x + 1) = 0$. List the solutions of each factor in $[0, 2\pi]$, including the endpoints.`,
          ],
          solution: md`$\sin x + \sin 3x = 2\sin 2x\cos x$, so the equation becomes

$$\sin 2x\,(2\cos x + 1) = 0.$$

- $\sin 2x = 0$: $2x = n\pi$, so $x = 0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}, 2\pi$ (5 values).
- $\cos x = -\tfrac12$: $x = \tfrac{2\pi}{3}, \tfrac{4\pi}{3}$ (2 values).

No value appears in both lists (at $x = \tfrac{2\pi}{3}$, $\sin 2x = \sin\tfrac{4\pi}{3} \ne 0$). Total: $5 + 2 = 7$.`,
          commonMistakes: [
            md`Forgetting the endpoints $0$ and $2\pi$ of the closed interval (answer $5$).`,
            md`Cancelling $\sin 2x$ and keeping only $\cos x = -\tfrac12$ (answer $2$).`,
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
          key: "trigonometric-functions-ct-q16",
          topic: "trigonometric-functions-and-graphs",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Let $f(x) = \lvert\sin x\rvert + \lvert\cos x\rvert$ for real $x$. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`The fundamental period of $f$ is $\dfrac{\pi}{2}$.` },
            { id: "B", text: md`The range of $f$ is $[1, \sqrt2]$.` },
            { id: "C", text: md`The equation $f(x) = 1$ has exactly $5$ solutions in $[0, 2\pi]$.` },
            { id: "D", text: md`$f$ attains its maximum value only at the points $x = n\pi + \dfrac{\pi}{4}$, $n \in \mathbb{Z}$.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Square $f$: $f(x)^2 = 1 + 2\lvert\sin x\cos x\rvert = 1 + \lvert\sin 2x\rvert$.`,
            md`$f$ is positive, so $f = \sqrt{1 + \lvert\sin 2x\rvert}$. Find the period, range and the points where $\lvert\sin 2x\rvert$ is $0$ or $1$.`,
          ],
          solution: md`Since $f \ge 0$ and $f(x)^2 = \sin^2 x + \cos^2 x + 2\lvert\sin x\cos x\rvert = 1 + \lvert\sin 2x\rvert$,

$$f(x) = \sqrt{1 + \lvert\sin 2x\rvert}.$$

- **A — correct.** $\lvert\sin 2x\rvert$ has period $\tfrac{\pi}{2}$ (half the period $\pi$ of $\sin 2x$), so $f$ has period $\tfrac{\pi}{2}$, and no smaller one: $f = 1$ only where $\sin 2x = 0$, which happens every $\tfrac{\pi}{2}$.
- **B — correct.** $\lvert\sin 2x\rvert$ takes every value in $[0, 1]$, so $f$ takes every value in $[1, \sqrt2]$.
- **C — correct.** $f = 1 \iff \sin 2x = 0 \iff x = \tfrac{n\pi}{2}$. In $[0, 2\pi]$: $0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}, 2\pi$, which is $5$ values.
- **D — incorrect.** The maximum $\sqrt2$ occurs where $\lvert\sin 2x\rvert = 1$, i.e. $x = \tfrac{n\pi}{2} + \tfrac{\pi}{4}$. This includes $x = \tfrac{3\pi}{4}$, where $f = \tfrac{1}{\sqrt2} + \tfrac{1}{\sqrt2} = \sqrt2$, which is not of the form $n\pi + \tfrac{\pi}{4}$.`,
          commonMistakes: [
            md`Taking the period as $\pi$ (the period of each term).`,
            md`Forgetting the endpoints $0$ and $2\pi$ when counting solutions of $f(x) = 1$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q17",
          topic: "multiple-and-sub-multiple-angles",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`$\sin 18^\circ$ is a root of $4t^2 + 2t - 1 = 0$.` },
            { id: "B", text: md`$\cos 36^\circ - \cos 72^\circ = \dfrac12$` },
            { id: "C", text: md`$\cos 72^\circ = \dfrac{\sqrt5 + 1}{4}$` },
            { id: "D", text: md`$\sin 18^\circ\cos 36^\circ = \dfrac14$` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`With $\theta = 18^\circ$, $2\theta = 90^\circ - 3\theta$, so $\sin 2\theta = \cos 3\theta$.`,
            md`$\sin 18^\circ = \tfrac{\sqrt5 - 1}{4}$, $\cos 36^\circ = 1 - 2\sin^2 18^\circ = \tfrac{\sqrt5 + 1}{4}$, and $\cos 72^\circ = \sin 18^\circ$.`,
          ],
          solution: md`Let $s = \sin 18^\circ$. From $\sin 36^\circ = \cos 54^\circ$: $2s\cos 18^\circ = 4\cos^3 18^\circ - 3\cos 18^\circ$. Dividing by $\cos 18^\circ \ne 0$: $2s = 4(1 - s^2) - 3$, i.e. $4s^2 + 2s - 1 = 0$.

- **A — correct**, as just shown. The positive root gives $s = \tfrac{\sqrt5 - 1}{4}$.
- $\cos 36^\circ = 1 - 2s^2 = 1 - \tfrac{6 - 2\sqrt5}{8} = \tfrac{\sqrt5 + 1}{4}$, and $\cos 72^\circ = \sin 18^\circ = \tfrac{\sqrt5 - 1}{4}$.
- **B — correct:** $\tfrac{\sqrt5 + 1}{4} - \tfrac{\sqrt5 - 1}{4} = \tfrac{2}{4} = \tfrac12$.
- **C — incorrect:** $\tfrac{\sqrt5 + 1}{4}$ is $\cos 36^\circ$; $\cos 72^\circ = \tfrac{\sqrt5 - 1}{4} \approx 0.309$.
- **D — correct:** $\tfrac{\sqrt5 - 1}{4}\cdot\tfrac{\sqrt5 + 1}{4} = \tfrac{5 - 1}{16} = \tfrac14$.`,
          commonMistakes: [
            md`Swapping the values of $\cos 36^\circ$ and $\cos 72^\circ$ (option C).`,
            md`Choosing the negative root of the quadratic for $\sin 18^\circ$.`,
          ],
        },
        {
          key: "trigonometric-functions-ct-q18",
          topic: "trigonometric-equations",
          exams: ["jee_advanced"],
          difficulty: 5,
          estimatedSeconds: 240,
          type: "multiple_correct",
          stem: md`Consider the equation $\tan x + \tan 2x + \tan x\tan 2x = 1$, with $n \in \mathbb{Z}$. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`$x = \dfrac{\pi}{12}$ is a solution.` },
            { id: "B", text: md`Every solution is of the form $x = \dfrac{n\pi}{3} + \dfrac{\pi}{12}$.` },
            { id: "C", text: md`Every $x$ of the form $x = \dfrac{n\pi}{3} + \dfrac{\pi}{12}$ is a solution.` },
            { id: "D", text: md`The equation has exactly $2$ solutions in $[0, \pi]$.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`Rearrange to $\tan x + \tan 2x = 1 - \tan x\tan 2x$ and compare with the formula for $\tan(x + 2x)$.`,
            md`You get $\tan 3x = 1$, but the original equation also needs $\tan x$ and $\tan 2x$ to be defined. Test $n = 2$, i.e. $x = \tfrac{3\pi}{4}$.`,
          ],
          solution: md`Rearranging, $\tan x + \tan 2x = 1 - \tan x\tan 2x$. The right side cannot be $0$: if $\tan x\tan 2x = 1$, then $\tan x + \tan 2x = 0$ as well, so $\tan 2x = -\tan x$ and $-\tan^2 x = 1$, which is impossible. Dividing,

$$\tan 3x = \frac{\tan x + \tan 2x}{1 - \tan x\tan 2x} = 1 \;\Rightarrow\; 3x = n\pi + \frac{\pi}{4} \;\Rightarrow\; x = \frac{n\pi}{3} + \frac{\pi}{12}.$$

So every solution has this form (**B correct**). But a candidate is a solution only if $\tan x$ and $\tan 2x$ are both defined.

- $n = 0$: $x = \tfrac{\pi}{12}$. Here $\tan x = 2 - \sqrt3$ and $\tan 2x = \tfrac{1}{\sqrt3}$, and $\tan x + \tan 2x + \tan x\tan 2x = 2 - \sqrt3 + \tfrac{1}{\sqrt3} + \tfrac{2 - \sqrt3}{\sqrt3} = 2 - \sqrt3 + \tfrac{3}{\sqrt3} - 1 = 1$. **A correct.**
- $n = 1$: $x = \tfrac{5\pi}{12}$, $2x = \tfrac{5\pi}{6}$: both tangents defined, so it is a solution.
- $n = 2$: $x = \tfrac{3\pi}{4}$, $2x = \tfrac{3\pi}{2}$: $\tan 2x$ is **undefined**, so this is not a solution. **C incorrect.**

In general $2x = \tfrac{2n\pi}{3} + \tfrac{\pi}{6}$ is an odd multiple of $\tfrac{\pi}{2}$ exactly when $n \equiv 2 \pmod 3$, so the solutions are $x = m\pi + \tfrac{\pi}{12}$ and $x = m\pi + \tfrac{5\pi}{12}$.

In $[0, \pi]$ the solutions are $\tfrac{\pi}{12}$ and $\tfrac{5\pi}{12}$ only. **D correct.**`,
          commonMistakes: [
            md`Accepting $x = \tfrac{3\pi}{4}$ because $\tan 3x = 1$ there, although $\tan 2x$ in the original equation is undefined (statement C).`,
            md`Counting $3$ solutions in $[0, \pi]$ for the same reason.`,
          ],
        },
      ],
    },
  ],
};
