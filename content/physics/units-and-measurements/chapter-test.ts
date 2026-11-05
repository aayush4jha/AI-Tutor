import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "units-and-measurements-chapter-test",
  title: "Chapter Test: Units and Measurements",
  description: md`A 60-minute timed test covering all five topics of the chapter (SI units, least count and significant figures, errors, dimensions and dimensional analysis), in the JEE Main format with a short JEE Advanced-style section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Unless a question says otherwise, take the absolute error in a single reading equal to the least count of the instrument, and treat "error" as the maximum possible error.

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
          key: "units-and-measurements-ct-q1",
          topic: "si-units-fundamental-derived",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`The electricity meter of a house in Chennai records a consumption of 250 units in a month, where $1\ \text{unit} = 1\ \text{kWh}$. How much energy is this in joules?`,
          options: [
            { id: "A", text: md`$2.5 \times 10^{5}\ \text{J}$` },
            { id: "B", text: md`$9.0 \times 10^{5}\ \text{J}$` },
            { id: "C", text: md`$1.5 \times 10^{7}\ \text{J}$` },
            { id: "D", text: md`$9.0 \times 10^{8}\ \text{J}$` },
          ],
          correct: "D",
          hints: [
            "A kilowatt-hour is a power multiplied by a time. Convert both to SI.",
            md`$1\ \text{kWh} = (1000\ \text{W})(3600\ \text{s})$.`,
          ],
          solution: md`$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3.6 \times 10^{6}\ \text{J}.$$

$$250\ \text{kWh} = 250 \times 3.6 \times 10^{6} = 9.0 \times 10^{8}\ \text{J}.$$`,
          commonMistakes: [
            md`Choosing B: forgetting the "kilo" ($250 \times 3600$).`,
            md`Choosing C: converting the hour to 60 s instead of 3600 s.`,
            "Choosing A: multiplying by 1000 for the kilo but forgetting to convert the hour.",
          ],
        },
        {
          key: "units-and-measurements-ct-q2",
          topic: "si-units-fundamental-derived",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The coefficient of viscosity $\eta$ is defined by $F = \eta A\,\dfrac{dv}{dx}$, where $F$ is the viscous force on a layer of area $A$ and $\dfrac{dv}{dx}$ is the velocity gradient. The SI unit of $\eta$, in base units, is:`,
          options: [
            { id: "A", text: md`$\text{kg m}^{-1}\,\text{s}^{-2}$` },
            { id: "B", text: md`$\text{kg m}^{-1}\,\text{s}^{-1}$` },
            { id: "C", text: md`$\text{kg m s}^{-1}$` },
            { id: "D", text: md`$\text{kg m}^{-2}\,\text{s}^{-1}$` },
          ],
          correct: "B",
          hints: [
            md`Rearrange: $\eta = \dfrac{F}{A\,(dv/dx)}$. What is the unit of a velocity gradient?`,
            md`$\dfrac{dv}{dx}$ has unit $\dfrac{\text{m/s}}{\text{m}} = \text{s}^{-1}$.`,
          ],
          solution: md`$$\eta = \frac{F}{A\,(dv/dx)} \quad\Rightarrow\quad \text{unit} = \frac{\text{kg m s}^{-2}}{\text{m}^2 \times \text{s}^{-1}} = \text{kg m}^{-1}\,\text{s}^{-1}.$$

This is the same as $\text{N s m}^{-2} = \text{Pa s}$.`,
          commonMistakes: [
            md`Choosing A: forgetting the $\text{s}^{-1}$ of the velocity gradient, which leaves the unit of pressure.`,
            md`Choosing D: taking the velocity gradient as a velocity ($\text{m s}^{-1}$).`,
            "Choosing C: forgetting to divide by the area.",
          ],
        },
        {
          key: "units-and-measurements-ct-q3",
          topic: "least-count-significant-figures",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which of the following measured values has exactly **three** significant figures?`,
          options: [
            { id: "A", text: md`$0.00405\ \text{m}$` },
            { id: "B", text: md`$4.050\ \text{m}$` },
            { id: "C", text: md`$0.4050\ \text{m}$` },
            { id: "D", text: md`$405.0\ \text{m}$` },
          ],
          correct: "A",
          hints: [
            "Leading zeros are not significant; trailing zeros after a decimal point are.",
            "Write each value in scientific notation and count the digits of the coefficient.",
          ],
          solution: md`- A: $0.00405 = 4.05 \times 10^{-3}$: **3** significant figures.
- B: $4.050$: 4 (the trailing zero after the decimal point counts).
- C: $0.4050 = 4.050 \times 10^{-1}$: 4.
- D: $405.0 = 4.050 \times 10^{2}$: 4.

Only A has three.`,
          commonMistakes: [
            "Counting the leading zeros of A as significant, or ignoring the trailing zeros in B, C and D.",
          ],
        },
        {
          key: "units-and-measurements-ct-q4",
          topic: "least-count-significant-figures",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`The spindle of a screw gauge advances by $2.5\ \text{mm}$ in $5$ complete rotations, and its circular scale has $50$ divisions. With the faces closed, the zero of the main scale is just visible and the 4th circular division lies on the reference line. When a ball bearing is placed between the faces, the main-scale reading is $4.5\ \text{mm}$ and the 23rd circular division lies on the reference line. What is the diameter of the ball bearing?`,
          options: [
            { id: "A", text: md`$4.73\ \text{mm}$` },
            { id: "B", text: md`$4.69\ \text{mm}$` },
            { id: "C", text: md`$4.77\ \text{mm}$` },
            { id: "D", text: md`$5.45\ \text{mm}$` },
          ],
          correct: "B",
          hints: [
            md`Pitch $=$ distance advanced / number of rotations. Least count $=$ pitch / number of circular divisions.`,
            md`With the faces closed the gauge reads $+4$ divisions, so the zero error is positive. True reading $=$ observed $-$ zero error.`,
          ],
          solution: md`**Pitch:** $\dfrac{2.5\ \text{mm}}{5} = 0.5\ \text{mm}$. **Least count:** $\dfrac{0.5}{50} = 0.01\ \text{mm}$.

**Zero error:** the gauge reads $4$ divisions with nothing between the faces, so the zero error is $+4 \times 0.01 = +0.04\ \text{mm}$.

**Observed reading:** $4.5 + 23 \times 0.01 = 4.73\ \text{mm}$.

**True diameter:** $4.73 - 0.04 = 4.69\ \text{mm}$.`,
          commonMistakes: [
            "Choosing A: ignoring the zero error.",
            "Choosing C: adding the zero error instead of subtracting it.",
            md`Choosing D: taking the pitch as $2.5\ \text{mm}$ (forgetting the 5 rotations), so the least count becomes $0.05\ \text{mm}$.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q5",
          topic: "errors-in-measurement",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The momentum of a body is measured with a maximum error of $2\%$ and its mass with a maximum error of $1\%$. Its kinetic energy is calculated from $K = \dfrac{p^2}{2m}$. What is the maximum percentage error in $K$?`,
          options: [
            { id: "A", text: md`$2\%$` },
            { id: "B", text: md`$3\%$` },
            { id: "C", text: md`$4\%$` },
            { id: "D", text: md`$5\%$` },
          ],
          correct: "D",
          hints: [
            "Relative errors add for products and quotients, each multiplied by its power.",
            md`$\dfrac{\Delta K}{K} = 2\dfrac{\Delta p}{p} + \dfrac{\Delta m}{m}$.`,
          ],
          solution: md`The factor $\tfrac12$ is exact. For $K = p^2 m^{-1}/2$:

$$\frac{\Delta K}{K} = 2\,\frac{\Delta p}{p} + 1 \times \frac{\Delta m}{m} = 2(2\%) + 1\% = 5\%.$$`,
          commonMistakes: [
            "Choosing B: ignoring the square on p, or doubling it and then subtracting the mass error because m is in the denominator.",
            "Choosing C: forgetting the error in the mass.",
          ],
        },
        {
          key: "units-and-measurements-ct-q6",
          topic: "errors-in-measurement",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A physical quantity is calculated as $P = \dfrac{a^3 b^2}{c\sqrt{d}}$. The percentage errors in measuring $a$, $b$, $c$ and $d$ are $1\%$, $2\%$, $3\%$ and $4\%$ respectively. What is the maximum percentage error in $P$?`,
          options: [
            { id: "A", text: md`$2\%$` },
            { id: "B", text: md`$10\%$` },
            { id: "C", text: md`$12\%$` },
            { id: "D", text: md`$14\%$` },
          ],
          correct: "C",
          hints: [
            "Multiply each relative error by the magnitude of its power, then add them all.",
            md`The power of $d$ is $\tfrac12$.`,
          ],
          solution: md`$$\frac{\Delta P}{P} = 3(1\%) + 2(2\%) + 1(3\%) + \tfrac12(4\%) = 3\% + 4\% + 3\% + 2\% = 12\%.$$`,
          commonMistakes: [
            md`Choosing A: subtracting the contributions of $c$ and $d$ because they are in the denominator ($3 + 4 - 3 - 2$).`,
            "Choosing B: ignoring the powers and adding 1 + 2 + 3 + 4.",
            md`Choosing D: forgetting the $\tfrac12$ on $d$.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q7",
          topic: "errors-in-measurement",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`The resistivity of the material of a wire is found from $\rho = \dfrac{\pi d^2 R}{4L}$. The diameter is $d = 0.50\ \text{mm}$, measured with a screw gauge of least count $0.01\ \text{mm}$. The length is $L = 100.0\ \text{cm}$, measured with a scale of least count $0.1\ \text{cm}$. The resistance $R$ is measured with a maximum error of $1\%$. What is the maximum percentage error in $\rho$?`,
          options: [
            { id: "A", text: md`$3.1\%$` },
            { id: "B", text: md`$4.1\%$` },
            { id: "C", text: md`$5.1\%$` },
            { id: "D", text: md`$7.1\%$` },
          ],
          correct: "C",
          hints: [
            md`$\dfrac{\Delta\rho}{\rho} = 2\dfrac{\Delta d}{d} + \dfrac{\Delta R}{R} + \dfrac{\Delta L}{L}$.`,
            md`$\dfrac{\Delta d}{d} = \dfrac{0.01}{0.50} = 2\%$ and $\dfrac{\Delta L}{L} = \dfrac{0.1}{100.0} = 0.1\%$.`,
          ],
          solution: md`$\pi$ and $4$ are exact.

- Diameter (squared): $2 \times \dfrac{0.01}{0.50} = 2 \times 2\% = 4\%$.
- Resistance: $1\%$.
- Length: $\dfrac{0.1}{100.0} = 0.1\%$.

$$\frac{\Delta\rho}{\rho} = 4\% + 1\% + 0.1\% = 5.1\%.$$`,
          commonMistakes: [
            md`Choosing A: forgetting the square on $d$.`,
            "Choosing B: leaving out the 1% error in R.",
            md`Choosing D: using the power 3 for $d$, as for a volume.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q8",
          topic: "dimensions-of-physical-quantities",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which of the following has the same dimensions as pressure?`,
          options: [
            { id: "A", text: "Energy per unit volume" },
            { id: "B", text: "Force per unit length" },
            { id: "C", text: "Momentum per unit area" },
            { id: "D", text: "Power per unit area" },
          ],
          correct: "A",
          hints: [
            md`$[p] = [F/A] = [\mathrm{M L^{-1} T^{-2}}]$.`,
            md`Energy is force times length; divide by a volume, $[\mathrm{L^3}]$.`,
          ],
          solution: md`- A: $\dfrac{[\mathrm{M L^2 T^{-2}}]}{[\mathrm{L^3}]} = [\mathrm{M L^{-1} T^{-2}}]$. **Same as pressure.**
- B: $\dfrac{[\mathrm{M L T^{-2}}]}{[\mathrm{L}]} = [\mathrm{M T^{-2}}]$ (surface tension).
- C: $\dfrac{[\mathrm{M L T^{-1}}]}{[\mathrm{L^2}]} = [\mathrm{M L^{-1} T^{-1}}]$ (viscosity).
- D: $\dfrac{[\mathrm{M L^2 T^{-3}}]}{[\mathrm{L^2}]} = [\mathrm{M T^{-3}}]$ (intensity).`,
          commonMistakes: ["Choosing B because force appears in both definitions; pressure is force per unit area, not per unit length."],
        },
        {
          key: "units-and-measurements-ct-q9",
          topic: "dimensions-of-physical-quantities",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The energy $E$ of a particle depends on its position $x$ and on time $t$ as $E = \dfrac{\alpha - x^2}{\beta t}$, where $\alpha$ and $\beta$ are constants. The quantity $\alpha/\beta$ has the same dimensions as:`,
          options: [
            { id: "A", text: "linear momentum" },
            { id: "B", text: "energy" },
            { id: "C", text: "power" },
            { id: "D", text: "angular momentum" },
          ],
          correct: "D",
          hints: [
            md`$\alpha$ is added to $x^2$, so $[\alpha] = [\mathrm{L^2}]$.`,
            md`From $E = \dfrac{[\mathrm{L^2}]}{[\beta][\mathrm{T}]}$, find $[\beta]$, then form $\alpha/\beta$.`,
          ],
          solution: md`**Step 1.** $\alpha$ is subtracted from $x^2$: $[\alpha] = [\mathrm{L^2}]$.

**Step 2.** $[E] = \dfrac{[\mathrm{L^2}]}{[\beta][\mathrm{T}]}$, so

$$[\beta] = \frac{[\mathrm{L^2}]}{[\mathrm{M L^2 T^{-2}}][\mathrm{T}]} = [\mathrm{M^{-1} T}].$$

**Step 3.**

$$\left[\frac{\alpha}{\beta}\right] = \frac{[\mathrm{L^2}]}{[\mathrm{M^{-1} T}]} = [\mathrm{M L^2 T^{-1}}],$$

the dimensions of angular momentum (and of the Planck constant).

Shortcut: $\alpha/\beta$ has the dimensions of $Et$, energy times time.`,
          commonMistakes: [
            md`Choosing B: forgetting the factor $t$ in the denominator.`,
            md`Choosing A: confusing $[\mathrm{M L^2 T^{-1}}]$ with $[\mathrm{M L T^{-1}}]$.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q10",
          topic: "dimensional-analysis-applications",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Suppose force $[F]$, velocity $[V]$ and time $[T]$ are chosen as the base quantities instead of mass, length and time. What is the dimensional formula of **pressure** in this system?`,
          options: [
            { id: "A", text: md`$[F V^{-2} T^{-2}]$` },
            { id: "B", text: md`$[F V^{-1} T^{-1}]$` },
            { id: "C", text: md`$[F V^{2} T^{2}]$` },
            { id: "D", text: md`$[F V^{-2} T^{2}]$` },
          ],
          correct: "A",
          hints: [
            md`First express length in the new base quantities: a length is a velocity multiplied by a time.`,
            md`Pressure $= F/L^2$ with $L = VT$.`,
          ],
          solution: md`Length in the new base quantities: $[L] = [V][T]$. Pressure is force per unit area:

$$[p] = \frac{[F]}{[L]^2} = \frac{[F]}{[V]^2[T]^2} = [F V^{-2} T^{-2}].$$`,
          commonMistakes: [
            md`Choosing B: dividing by a length instead of an area.`,
            "Choosing C: multiplying by the area instead of dividing.",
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
          key: "units-and-measurements-ct-q11",
          topic: "si-units-fundamental-derived",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "integer",
          answer: 21,
          stem: md`During a monsoon cloudburst, $6.0\ \text{cm}$ of rain falls uniformly over a town of area $3.5\ \text{km}^2$. Taking the density of water as $1000\ \text{kg/m}^3$, the mass of water that falls on the town is $N \times 10^{7}\ \text{kg}$. Find $N$.`,
          hints: [
            md`Volume $=$ depth $\times$ area. Convert both to SI first: $1\ \text{km}^2 = 10^6\ \text{m}^2$.`,
            md`$V = 0.060 \times 3.5 \times 10^6\ \text{m}^3$; then $m = \rho V$.`,
          ],
          solution: md`$$V = (0.060\ \text{m})(3.5 \times 10^{6}\ \text{m}^2) = 2.1 \times 10^{5}\ \text{m}^3.$$

$$m = \rho V = 1000 \times 2.1 \times 10^{5} = 2.1 \times 10^{8}\ \text{kg} = 21 \times 10^{7}\ \text{kg}.$$

So $N = 21$.`,
          commonMistakes: [
            md`Taking $1\ \text{km}^2 = 10^3\ \text{m}^2$; the factor 1000 must be squared.`,
            md`Using $6.0\ \text{cm} = 0.6\ \text{m}$.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q12",
          topic: "least-count-significant-figures",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 23.45,
          tolerance: 0.1,
          unit: "mm",
          stem: md`A vernier calipers has $1\ \text{MSD} = 1\ \text{mm}$, and $20$ divisions of its vernier scale coincide with $19$ main-scale divisions. With the jaws closed, the vernier zero lies to the **right** of the main-scale zero and the 3rd vernier division coincides with a main-scale line. When a rod is held between the jaws, the vernier zero lies just past the $23\ \text{mm}$ mark and the 12th vernier division coincides with a main-scale line. Find the true length of the rod in mm, correct to two decimal places.`,
          hints: [
            md`Least count $= 1\ \text{mm}/20$. The zero error is positive: $+3 \times \text{LC}$.`,
            md`Observed reading $= 23 + 12 \times \text{LC}$. True $=$ observed $-$ zero error.`,
          ],
          solution: md`**Least count:** $\text{LC} = \dfrac{1\ \text{mm}}{20} = 0.05\ \text{mm}$.

**Zero error:** vernier zero to the right of the main zero, 3rd division coinciding:

$$\text{zero error} = +3 \times 0.05 = +0.15\ \text{mm}.$$

**Observed reading:** $23 + 12 \times 0.05 = 23.60\ \text{mm}$.

**True length:**

$$23.60 - 0.15 = 23.45\ \text{mm}.$$`,
          commonMistakes: [
            md`Adding the zero error, giving $23.75\ \text{mm}$.`,
            md`Using the usual least count of $0.1\ \text{mm}$ instead of computing it.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q13",
          topic: "errors-in-measurement",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          answer: 23,
          stem: md`A student measures $g$ with a simple pendulum of length $100.0\ \text{cm}$, measured with a metre scale of least count $0.1\ \text{cm}$. The period of the pendulum is $2.0\ \text{s}$. She times $n$ complete oscillations together with a stopwatch of least count $0.2\ \text{s}$. Taking the absolute error of each reading equal to the least count of the instrument, find the minimum number of oscillations $n$ she must time so that the maximum percentage error in $g$ does not exceed $1\%$.`,
          hints: [
            md`$\dfrac{\Delta g}{g} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta T}{T}$, and for $n$ oscillations timed together $\dfrac{\Delta T}{T} = \dfrac{\Delta t}{t}$ with $t = 2.0n\ \text{s}$.`,
            md`Solve $0.001 + 2 \times \dfrac{0.2}{2.0n} \le 0.01$ and round $n$ up to a whole number.`,
          ],
          solution: md`**Length:** $\dfrac{\Delta L}{L} = \dfrac{0.1}{100.0} = 0.001$.

**Time:** the total time is $t = 2.0n\ \text{s}$ with $\Delta t = 0.2\ \text{s}$, so $\dfrac{\Delta T}{T} = \dfrac{0.2}{2.0n} = \dfrac{0.1}{n}$.

**Condition:**

$$0.001 + 2 \times \frac{0.1}{n} \le 0.01 \quad\Rightarrow\quad \frac{0.2}{n} \le 0.009 \quad\Rightarrow\quad n \ge 22.2.$$

The number of oscillations is a whole number, so $n = 23$.

**Check:** $n = 22$ gives $0.1\% + 0.909\% = 1.009\% > 1\%$; $n = 23$ gives $0.1\% + 0.870\% = 0.970\%$.`,
          commonMistakes: [
            md`Forgetting the factor 2 from $T^2$, which gives $n \ge 11.1$, so $n = 12$.`,
            "Rounding 22.2 down to 22, which leaves the error just above 1%.",
          ],
        },
        {
          key: "units-and-measurements-ct-q14",
          topic: "dimensional-analysis-applications",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 17.68,
          tolerance: 0.09,
          unit: "Hz",
          stem: md`The frequency $f$ of oscillation of a small liquid drop is assumed to depend only on its radius $r$, the density $\rho$ of the liquid and the surface tension $S$. A drop of radius $2.0\ \text{mm}$ oscillates at $50\ \text{Hz}$. Using dimensional analysis, find the frequency, in Hz, of a drop of the same liquid with radius $4.0\ \text{mm}$, correct to two decimal places.`,
          hints: [
            md`Write $f = k\,r^a \rho^b S^c$ with $[S] = [\mathrm{M T^{-2}}]$, and equate the powers of M, L and T.`,
            md`You should find $f = k\sqrt{\dfrac{S}{\rho r^3}}$, so $f \propto r^{-3/2}$ for the same liquid.`,
          ],
          solution: md`Let $f = k\,r^a \rho^b S^c$:

$$[\mathrm{T^{-1}}] = [\mathrm{L}]^a [\mathrm{M L^{-3}}]^b [\mathrm{M T^{-2}}]^c = [\mathrm{M^{b + c} L^{a - 3b} T^{-2c}}].$$

- T: $-2c = -1$, so $c = \tfrac12$.
- M: $b + c = 0$, so $b = -\tfrac12$.
- L: $a - 3b = 0$, so $a = -\tfrac32$.

$$f = k\sqrt{\frac{S}{\rho r^3}} \quad\Rightarrow\quad f \propto r^{-3/2}.$$

$$f_2 = 50 \times \left(\frac{2.0}{4.0}\right)^{3/2} = \frac{50}{2\sqrt{2}} \approx 17.68\ \text{Hz}.$$`,
          commonMistakes: [
            md`Using $f \propto 1/r$, which gives $25\ \text{Hz}$.`,
            md`Getting the sign of $a$ wrong and finding that the larger drop oscillates faster.`,
          ],
        },
        {
          key: "units-and-measurements-ct-q15",
          topic: "dimensional-analysis-applications",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 25,
          stem: md`A cricket ball of mass $160\ \text{g}$ is bowled at $90\ \text{km/h}$. In a system of units in which the unit of mass is $0.5\ \text{kg}$, the unit of length is $50\ \text{cm}$ and the unit of time is $0.25\ \text{s}$, what is the numerical value of the kinetic energy of the ball?`,
          hints: [
            md`First find the kinetic energy in joules, using $90\ \text{km/h} = 25\ \text{m/s}$.`,
            md`The new unit of energy is $(0.5\ \text{kg})(0.5\ \text{m})^2/(0.25\ \text{s})^2$ in joules.`,
          ],
          solution: md`**In SI:** $v = 90 \times \tfrac{5}{18} = 25\ \text{m/s}$, so

$$K = \tfrac12 (0.160)(25)^2 = 50\ \text{J}.$$

**Conversion** (energy has dimensions $[\mathrm{M L^2 T^{-2}}]$):

$$n_2 = 50 \left[\frac{1\ \text{kg}}{0.5\ \text{kg}}\right]^1 \left[\frac{1\ \text{m}}{0.5\ \text{m}}\right]^2 \left[\frac{1\ \text{s}}{0.25\ \text{s}}\right]^{-2} = 50 \times 2 \times 4 \times \frac{1}{16} = 25.$$

Equivalently, the new unit of energy is $\dfrac{0.5 \times 0.25}{0.0625} = 2\ \text{J}$, and $50/2 = 25$.`,
          commonMistakes: [
            md`Using $+2$ as the power of the time ratio, which gives $50 \times 2 \times 4 \times 16 = 6400$.`,
            md`Forgetting to convert $90\ \text{km/h}$ to m/s.`,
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
          key: "units-and-measurements-ct-q16",
          topic: "errors-in-measurement",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`A quantity is calculated as $X = \dfrac{a^2}{b}$, where $a = (2.00 \pm 0.02)\ \text{cm}$ and $b = (4.0 \pm 0.1)\ \text{cm}$. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`The maximum percentage error in $X$ is $4.5\%$.` },
            { id: "B", text: md`The maximum absolute error in $X$ is $0.045\ \text{cm}$.` },
            { id: "C", text: md`If the absolute error in $b$ were halved, the maximum percentage error in $X$ would be halved.` },
            { id: "D", text: md`The measurement of $b$ contributes more to the percentage error in $X$ than the measurement of $a$ does.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`$\dfrac{\Delta X}{X} = 2\dfrac{\Delta a}{a} + \dfrac{\Delta b}{b}$. Compute each contribution separately.`,
            md`$X = \dfrac{(2.00)^2}{4.0} = 1.0\ \text{cm}$; the absolute error is $X$ times the relative error.`,
          ],
          solution: md`**Contributions:** from $a$: $2 \times \dfrac{0.02}{2.00} = 2\%$; from $b$: $\dfrac{0.1}{4.0} = 2.5\%$.

- **A — correct.** $\dfrac{\Delta X}{X} = 2\% + 2.5\% = 4.5\%$.
- **B — correct.** $X = \dfrac{4.00}{4.0} = 1.0\ \text{cm}$, so $\Delta X = 0.045 \times 1.0 = 0.045\ \text{cm}$.
- **C — incorrect.** Halving $\Delta b$ to $0.05\ \text{cm}$ makes its contribution $1.25\%$, so the total becomes $2\% + 1.25\% = 3.25\%$, not $2.25\%$. The contribution from $a$ is unchanged.
- **D — correct.** $2.5\% > 2\%$, even though $a$ is squared.`,
          commonMistakes: [
            "Marking C: only the part of the error that comes from b is halved.",
            "Rejecting D because a appears squared: what matters is the size of each contribution, power included.",
          ],
        },
        {
          key: "units-and-measurements-ct-q17",
          topic: "dimensions-of-physical-quantities",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`Which of the following pairs of quantities have the same dimensions?`,
          options: [
            { id: "A", text: "Surface tension and spring constant" },
            { id: "B", text: "Gravitational potential and latent heat" },
            { id: "C", text: "Coefficient of viscosity and momentum per unit area" },
            { id: "D", text: "Angular momentum and torque" },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Use defining equations: $S = F/l$, $F = kx$, $V = -GM/r$, $Q = mL$, $F = \eta A\,dv/dx$.`,
            md`Angular momentum is $mvr$; torque is $rF$.`,
          ],
          solution: md`- **A — correct.** $[S] = [F/l] = [\mathrm{M T^{-2}}]$ and $[k] = [F/x] = [\mathrm{M T^{-2}}]$.
- **B — correct.** Gravitational potential is energy per unit mass, $[\mathrm{L^2 T^{-2}}]$; latent heat $Q/m$ is also energy per unit mass, $[\mathrm{L^2 T^{-2}}]$.
- **C — correct.** $[\eta] = [\mathrm{M L^{-1} T^{-1}}]$, and momentum per unit area is $\dfrac{[\mathrm{M L T^{-1}}]}{[\mathrm{L^2}]} = [\mathrm{M L^{-1} T^{-1}}]$.
- **D — incorrect.** $[mvr] = [\mathrm{M L^2 T^{-1}}]$ but $[rF] = [\mathrm{M L^2 T^{-2}}]$. Angular momentum matches the Planck constant, and torque matches energy.`,
          commonMistakes: [
            "Marking D because both are rotational quantities involving r.",
            "Missing C: the viscosity coefficient is easiest to see as pressure multiplied by time, which is also momentum per unit area.",
          ],
        },
        {
          key: "units-and-measurements-ct-q18",
          topic: "dimensional-analysis-applications",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`The speed $v$ of short ripples on the surface of a liquid is assumed to depend only on the wavelength $\lambda$, the density $\rho$ of the liquid and its surface tension $S$. Using dimensional analysis, which of the following is/are correct?`,
          options: [
            { id: "A", text: md`$v \propto \lambda^{-1/2}$` },
            { id: "B", text: md`$v$ does not depend on $\rho$.` },
            { id: "C", text: md`$v \propto S^{1/2}$` },
            { id: "D", text: md`If both $S$ and $\lambda$ are doubled, $v$ is unchanged.` },
          ],
          correct: ["A", "C", "D"],
          hints: [
            md`Write $v = k\,\lambda^a \rho^b S^c$ with $[S] = [\mathrm{M T^{-2}}]$.`,
            md`Equate powers: M: $b + c = 0$; L: $a - 3b = 1$; T: $-2c = -1$.`,
          ],
          solution: md`Let $v = k\,\lambda^a \rho^b S^c$:

$$[\mathrm{L T^{-1}}] = [\mathrm{L}]^a [\mathrm{M L^{-3}}]^b [\mathrm{M T^{-2}}]^c = [\mathrm{M^{b + c} L^{a - 3b} T^{-2c}}].$$

- T: $-2c = -1$, so $c = \tfrac12$.
- M: $b = -c = -\tfrac12$.
- L: $a - 3b = 1$, so $a = 1 - \tfrac32 = -\tfrac12$.

$$v = k\sqrt{\frac{S}{\rho\lambda}}.$$

- **A — correct.** $a = -\tfrac12$.
- **B — incorrect.** $v \propto \rho^{-1/2}$.
- **C — correct.** $c = \tfrac12$.
- **D — correct.** $S/\lambda$ is unchanged when both double, so $v$ is unchanged.`,
          commonMistakes: [
            "Marking B: in a pendulum the mass drops out, but here density is needed to cancel the mass in the surface tension.",
            md`Getting $a = +\tfrac12$ by guessing that longer waves travel faster. That is true for gravity waves on deep water, not for ripples controlled by surface tension.`,
          ],
        },
      ],
    },
  ],
};
