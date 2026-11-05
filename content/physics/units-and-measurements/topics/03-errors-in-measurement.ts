import { md, type TopicContent } from "../../../types";

export const errorsInMeasurement: TopicContent = {
  slug: "errors-in-measurement",
  name: "Errors in measurement and error analysis",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Errors in measurements",
    jee_advanced: "Methods of measurement and error analysis for physical quantities",
  },
  prerequisites: ["least-count-significant-figures"],
  subtopics: [
    { slug: "accuracy-and-precision", name: "Accuracy, precision and types of error" },
    { slug: "absolute-and-relative-error", name: "Absolute, relative and percentage error" },
    { slug: "combination-of-errors", name: "Combination of errors" },
    { slug: "errors-in-experiments", name: "Error analysis in experiments" },
  ],
  objectives: [
    "Distinguish accuracy from precision, and systematic errors from random errors.",
    "Calculate the mean value, mean absolute error, relative error and percentage error from a set of repeated readings.",
    "Derive and apply the rules for the maximum error in a sum, difference, product, quotient and power of measured quantities.",
    "Analyse the maximum percentage error in experiments such as the simple pendulum and Young's modulus, and identify which measurement limits the accuracy.",
  ],
  misconceptions: [
    "Subtracting errors when quantities are subtracted or divided. Maximum errors always add: absolute errors for sums and differences, relative errors for products and quotients.",
    "Thinking that a precise set of readings must be accurate. Readings can agree closely with one another and still all be wrong because of a systematic error such as a zero error.",
    md`Forgetting the power when a quantity is raised to it: in $g = 4\pi^2 L/T^2$ the error in $T$ counts twice.`,
    "Expecting repeated readings to remove a systematic error. Averaging reduces random error only; systematic error must be found and corrected.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta a_{\text{mean}} = \frac{1}{n}\sum_{i=1}^{n} \lvert a_{\text{mean}} - a_i \rvert`, description: "Mean absolute error of n readings" },
    { latex: String.raw`\delta a = \frac{\Delta a_{\text{mean}}}{a_{\text{mean}}}`, description: "Relative error (multiply by 100 for percentage error)" },
    { latex: String.raw`Z = A \pm B \;\Rightarrow\; \Delta Z = \Delta A + \Delta B`, description: "Sum or difference: absolute errors add" },
    { latex: String.raw`Z = AB \text{ or } \frac{A}{B} \;\Rightarrow\; \frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}`, description: "Product or quotient: relative errors add" },
    { latex: String.raw`Z = \frac{A^p B^q}{C^r} \;\Rightarrow\; \frac{\Delta Z}{Z} = p\frac{\Delta A}{A} + q\frac{\Delta B}{B} + r\frac{\Delta C}{C}`, description: "General power law: each relative error times the magnitude of its power" },
  ],
  lesson: {
    title: "Errors in Measurement and Error Analysis",
    overview: md`Every measurement carries some uncertainty, and a result is incomplete until it states how large that uncertainty is. In this lesson you will separate accuracy from precision, see where systematic and random errors come from, compute the mean absolute error and percentage error of repeated readings, derive the rules by which errors combine in sums, products and powers, and apply them to real laboratory experiments to find which measurement limits the final result.`,
    sections: [
      {
        kind: "concept",
        id: "accuracy-precision-and-error-types",
        title: "Accuracy, precision and the types of error",
        markdown: md`The **error** in a measurement is the difference between the measured value and the true value. Two different ideas describe how good a measurement is:

- **Accuracy** is how close the measured value is to the true value.
- **Precision** is how close repeated measurements are to one another, which also shows how finely the instrument resolves (its least count).

A thermometer that reads $37.82^\circ\text{C}$, $37.83^\circ\text{C}$ and $37.82^\circ\text{C}$ for water at exactly $37.00^\circ\text{C}$ is **precise but not accurate**. A stopwatch read by hand that gives $9.8$, $10.3$ and $9.9\ \text{s}$ for a true $10.0\ \text{s}$ is roughly accurate on average but not precise.

**Systematic errors** push every reading the same way, all too high or all too low.

- *Instrumental:* zero error, a wrongly calibrated scale, a stretched tape.
- *Technique:* measuring body temperature under the tongue for too short a time, or ignoring air resistance.
- *Personal:* consistent parallax from viewing a scale at an angle.

Systematic errors are reduced only by better instruments, better technique, or a correction such as subtracting the zero error. Repeating the measurement does not help, because every repetition carries the same bias.

**Random errors** vary unpredictably from one reading to the next, for example from small fluctuations in conditions or in reaction time. They are equally likely to be positive or negative, so **averaging many readings reduces them**.

**Least count error** is the uncertainty set by the resolution of the instrument. A finer instrument reduces it.

Mistakes such as misreading a scale are not errors in this sense. Repeat any reading that is far from the rest.`,
      },
      {
        kind: "concept",
        id: "absolute-relative-percentage",
        title: "Absolute, relative and percentage error",
        markdown: md`Suppose a quantity is measured $n$ times, giving $a_1, a_2, \dots, a_n$.

**Best estimate:** the arithmetic mean,

$$a_{\text{mean}} = \frac{a_1 + a_2 + \dots + a_n}{n}.$$

**Absolute error of each reading:** $\Delta a_i = a_{\text{mean}} - a_i$. Only its magnitude matters.

**Mean absolute error:** the average of the magnitudes,

$$\Delta a_{\text{mean}} = \frac{\lvert \Delta a_1 \rvert + \lvert \Delta a_2 \rvert + \dots + \lvert \Delta a_n \rvert}{n}.$$

The result is reported as $a = a_{\text{mean}} \pm \Delta a_{\text{mean}}$: the true value probably lies in that range.

**Relative error** and **percentage error** compare the error with the size of the quantity:

$$\delta a = \frac{\Delta a_{\text{mean}}}{a_{\text{mean}}}, \qquad \text{percentage error} = \frac{\Delta a_{\text{mean}}}{a_{\text{mean}}} \times 100\%.$$

An error of $1\ \text{mm}$ is huge in the thickness of a coin but negligible in the length of a cricket pitch. The relative error is what tells you how good a measurement is.

**Reporting.** Round the error to one (or at most two) significant figures, and round the mean to the same decimal place as the error. For example, $2.6247 \pm 0.034$ is written $2.62 \pm 0.03$.

If only a single reading is taken, its absolute error is taken as the least count of the instrument. This is the convention in most JEE problems; some books use half the least count, and a problem will say so if it means that.`,
      },
      {
        kind: "example",
        id: "example-mean-absolute-error",
        title: "Worked example: repeated readings",
        problem: md`The diameter of a wire is measured five times with a screw gauge: $1.21$, $1.24$, $1.18$, $1.23$ and $1.19\ \text{mm}$. Find the mean diameter, the mean absolute error, and the percentage error, and state the result.`,
        solution: md`**Mean:**

$$d_{\text{mean}} = \frac{1.21 + 1.24 + 1.18 + 1.23 + 1.19}{5} = \frac{6.05}{5} = 1.21\ \text{mm}.$$

**Absolute errors** $\lvert d_{\text{mean}} - d_i \rvert$: $0.00$, $0.03$, $0.03$, $0.02$, $0.02\ \text{mm}$.

**Mean absolute error:**

$$\Delta d_{\text{mean}} = \frac{0.00 + 0.03 + 0.03 + 0.02 + 0.02}{5} = \frac{0.10}{5} = 0.02\ \text{mm}.$$

**Percentage error:**

$$\frac{0.02}{1.21} \times 100\% \approx 1.7\%.$$

**Result:** $d = (1.21 \pm 0.02)\ \text{mm}$, a percentage error of about $1.7\%$.`,
      },
      {
        kind: "concept",
        id: "combination-of-errors",
        title: "How errors combine",
        markdown: md`When a result $Z$ is calculated from measured quantities $A \pm \Delta A$ and $B \pm \Delta B$, we want the **maximum possible error** in $Z$, the worst case in which every error pushes the same way.

**Sum and difference.** For $Z = A + B$,

$$Z \pm \Delta Z = (A \pm \Delta A) + (B \pm \Delta B),$$

and the largest possible deviation is $\Delta Z = \Delta A + \Delta B$. For $Z = A - B$ the worst case is $A$ too high while $B$ is too low, so again

$$\Delta Z = \Delta A + \Delta B.$$

Absolute errors **add** even in a subtraction. This makes the difference of two nearly equal quantities very unreliable: $(50.0 \pm 0.5) - (48.0 \pm 0.3) = 2.0 \pm 0.8$, a 40% error from inputs good to about 1%.

**Product.** For $Z = AB$,

$$Z \pm \Delta Z = (A \pm \Delta A)(B \pm \Delta B) = AB \pm B\,\Delta A \pm A\,\Delta B \pm \Delta A\,\Delta B.$$

Dividing by $Z = AB$ and dropping the tiny second-order term $\Delta A\,\Delta B / AB$:

$$\frac{\Delta Z}{Z} = \frac{\Delta A}{A} + \frac{\Delta B}{B}.$$

**Quotient.** For $Z = A/B$ the same algebra (worst case: numerator high, denominator low) gives the same rule: **relative errors add**.

**Powers.** $A^2 = A \times A$, so its relative error is $2\,\Delta A / A$. In general,

$$Z = \frac{A^p B^q}{C^r} \quad\Rightarrow\quad \frac{\Delta Z}{Z} = p\,\frac{\Delta A}{A} + q\,\frac{\Delta B}{B} + r\,\frac{\Delta C}{C}.$$

Every term is added, whether the quantity is in the numerator or the denominator, and a square root contributes half its relative error.

**Quick derivation by logarithms.** Take $\ln Z = p\ln A + q\ln B - r\ln C$ and differentiate: $\dfrac{dZ}{Z} = p\dfrac{dA}{A} + q\dfrac{dB}{B} - r\dfrac{dC}{C}$. For the maximum error, replace each term by its magnitude, which turns the minus sign into a plus.

Constants such as $\pi$, $4$ or $\tfrac12$ carry no error.`,
      },
      {
        kind: "check",
        id: "check-power-law",
        title: "Quick check",
        prompt: md`A quantity is calculated as $Z = \dfrac{A^2 B}{\sqrt{C}}$. The percentage errors in $A$, $B$ and $C$ are $1\%$, $2\%$ and $4\%$. What is the maximum percentage error in $Z$?`,
        options: [
          { id: "A", text: md`$2\%$` },
          { id: "B", text: md`$6\%$` },
          { id: "C", text: md`$7\%$` },
          { id: "D", text: md`$8\%$` },
        ],
        correctOptionId: "B",
        explanation: md`$$\frac{\Delta Z}{Z} = 2(1\%) + 1(2\%) + \tfrac12(4\%) = 2\% + 2\% + 2\% = 6\%.$$

Option A subtracts the contribution of $C$ because it is in the denominator; errors always add. Option C ignores the powers, and option D forgets the $\tfrac12$ from the square root.`,
      },
      {
        kind: "concept",
        id: "errors-in-experiments",
        title: "Error analysis in laboratory experiments",
        markdown: md`In practical work (and in JEE Advanced), you are often told the least counts of the instruments and asked for the maximum error in a result. The method is always the same.

1. Write the formula for the result.
2. Take the absolute error in each directly measured quantity as the least count of the instrument used, unless the problem says otherwise.
3. Convert each to a relative error, multiply by the power it appears with, and add.

**Simple pendulum.** $g = 4\pi^2 \dfrac{L}{T^2}$, so

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta T}{T}.$$

If $n$ oscillations take time $t$, then $T = t/n$ and $\dfrac{\Delta T}{T} = \dfrac{\Delta t}{t}$. Timing **many** oscillations makes $t$ large while $\Delta t$ (the stopwatch's least count, or your reaction time) stays the same. That is why you time 20 or 50 oscillations instead of one.

**Young's modulus (Searle's method).** A wire of length $L$ and diameter $d$ stretches by $\ell$ under a load $Mg$:

$$Y = \frac{4MgL}{\pi d^2 \ell} \quad\Rightarrow\quad \frac{\Delta Y}{Y} = \frac{\Delta L}{L} + 2\,\frac{\Delta d}{d} + \frac{\Delta \ell}{\ell}.$$

The diameter (a fraction of a millimetre, and squared) and the extension (a fraction of a millimetre) dominate the error, which is why they are measured with a screw gauge and a micrometer. The length, measured with a metre scale, contributes very little.

**General lesson.** A quantity that appears with a high power, or that is small compared with the least count of its instrument, should be measured most carefully. Improving a measurement that already contributes little hardly changes the final error.

Other standard experiments are analysed in the same way: the resistivity of a wire $\rho = \dfrac{\pi d^2 R}{4L}$, the density of a solid $\rho = \dfrac{m}{V}$, and the specific heat from $Q = mc\,\Delta T$.`,
      },
      {
        kind: "example",
        id: "example-pendulum",
        title: "Worked example: the error in g",
        problem: md`In a simple pendulum experiment, the length of the pendulum is measured as $64.0\ \text{cm}$ with a metre scale of least count $1\ \text{mm}$. The time for $40$ oscillations is $64.0\ \text{s}$, measured with a stopwatch of least count $0.1\ \text{s}$. Find $g$ and its maximum absolute error.`,
        solution: md`**Period:** $T = \dfrac{64.0}{40} = 1.60\ \text{s}$.

**Value of g:**

$$g = \frac{4\pi^2 L}{T^2} = \frac{4\pi^2 (0.640)}{(1.60)^2} = \frac{25.27}{2.56} \approx 9.87\ \text{m/s}^2.$$

**Relative errors:**

$$\frac{\Delta L}{L} = \frac{0.1\ \text{cm}}{64.0\ \text{cm}} = 0.156\%, \qquad \frac{\Delta T}{T} = \frac{\Delta t}{t} = \frac{0.1\ \text{s}}{64.0\ \text{s}} = 0.156\%.$$

$$\frac{\Delta g}{g} = 0.156\% + 2(0.156\%) \approx 0.47\%.$$

**Absolute error:** $\Delta g = 0.0047 \times 9.87 \approx 0.05\ \text{m/s}^2$.

**Result:** $g = (9.87 \pm 0.05)\ \text{m/s}^2$.

Timing only one oscillation ($1.60 \pm 0.1\ \text{s}$) would have made $\Delta T/T \approx 6\%$ and the error in $g$ about 13%.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Accuracy is closeness to the true value; precision is closeness of repeated readings and the fineness of the instrument.
- Systematic errors bias every reading the same way and are removed by correction; random errors scatter and are reduced by averaging.
- Mean absolute error $\Delta a_{\text{mean}} = \frac{1}{n}\sum \lvert a_{\text{mean}} - a_i \rvert$; percentage error $= \dfrac{\Delta a_{\text{mean}}}{a_{\text{mean}}} \times 100\%$.
- Sums and differences: absolute errors add. Products and quotients: relative errors add.
- $Z = A^p B^q / C^r$: $\dfrac{\Delta Z}{Z} = p\dfrac{\Delta A}{A} + q\dfrac{\Delta B}{B} + r\dfrac{\Delta C}{C}$, always with plus signs.
- Single reading: absolute error $=$ least count. Timing $n$ oscillations: $\Delta T / T = \Delta t / t$.
- Measure most carefully the quantity with the highest power or the largest relative error.`,
      },
    ],
  },
  notes: md`## Errors in measurement

### Accuracy and precision
- **Accuracy:** closeness to the true value.
- **Precision:** closeness of repeated readings to each other (and the resolution of the instrument).

### Types of error
| Type | Behaviour | Remedy |
|---|---|---|
| Systematic (instrumental, technique, personal) | Same sign every time | Correct it (e.g. zero correction); better method |
| Random | Varies in sign and size | Repeat and average |
| Least count | Set by resolution | Use a finer instrument |

### From repeated readings
$$a_{\text{mean}} = \frac{1}{n}\sum a_i, \qquad \Delta a_{\text{mean}} = \frac{1}{n}\sum \lvert a_{\text{mean}} - a_i \rvert$$

$$\text{relative error} = \frac{\Delta a_{\text{mean}}}{a_{\text{mean}}}, \qquad \text{percentage error} = \frac{\Delta a_{\text{mean}}}{a_{\text{mean}}} \times 100\%$$

Report $a = a_{\text{mean}} \pm \Delta a_{\text{mean}}$, with the error to one significant figure. A single reading has absolute error equal to the least count.

### Combination of errors (maximum error)
| Result | Error |
|---|---|
| $Z = A + B$ or $A - B$ | $\Delta Z = \Delta A + \Delta B$ |
| $Z = AB$ or $A/B$ | $\dfrac{\Delta Z}{Z} = \dfrac{\Delta A}{A} + \dfrac{\Delta B}{B}$ |
| $Z = A^n$ | $\dfrac{\Delta Z}{Z} = n\dfrac{\Delta A}{A}$ |
| $Z = \dfrac{A^p B^q}{C^r}$ | $\dfrac{\Delta Z}{Z} = p\dfrac{\Delta A}{A} + q\dfrac{\Delta B}{B} + r\dfrac{\Delta C}{C}$ |

Shortcut: take logarithms, differentiate, and make every term positive. Exact constants have no error.

### Standard experiments
- Pendulum: $\dfrac{\Delta g}{g} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta T}{T}$, with $\dfrac{\Delta T}{T} = \dfrac{\Delta t}{t}$ for $n$ oscillations timed together.
- Young's modulus: $\dfrac{\Delta Y}{Y} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta d}{d} + \dfrac{\Delta \ell}{\ell}$.
- Resistivity $\rho = \dfrac{\pi d^2 R}{4L}$: $\dfrac{\Delta\rho}{\rho} = 2\dfrac{\Delta d}{d} + \dfrac{\Delta R}{R} + \dfrac{\Delta L}{L}$.

### Common mistakes
- Subtracting errors for a difference or a quotient.
- Forgetting the power (squares count twice, square roots count half).
- Taking $\Delta T$ for one oscillation when $n$ were timed together.
- Calling precise readings accurate.
- Expecting averaging to remove a zero error.`,
  practice: [
    {
      key: "units-and-measurements-errors-p1",
      subtopic: "accuracy-and-precision",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A standard mass of exactly $5.00\ \text{g}$ is weighed four times on a balance, giving $5.21\ \text{g}$, $5.22\ \text{g}$, $5.21\ \text{g}$ and $5.22\ \text{g}$. Which description fits these measurements?`,
      options: [
        { id: "A", text: "Accurate and precise" },
        { id: "B", text: "Precise but not accurate, probably because of a systematic error" },
        { id: "C", text: "Accurate but not precise, because of random errors" },
        { id: "D", text: "Neither accurate nor precise" },
      ],
      correct: "B",
      hints: [
        "How close are the readings to one another? How close are they to the true value?",
        "Every reading is about 0.2 g too high. What kind of error shifts all readings the same way?",
      ],
      solution: md`The readings agree with one another to within $0.01\ \text{g}$, so they are **precise**. But all of them are about $0.21\ \text{g}$ above the true value of $5.00\ \text{g}$, so they are **not accurate**. An error that shifts every reading the same way is **systematic**, for example a zero error in the balance. Averaging more readings would not remove it; a zero correction would. The answer is B.`,
      commonMistakes: [
        "Choosing A: close agreement between readings shows precision, not accuracy.",
      ],
    },
    {
      key: "units-and-measurements-errors-p2",
      subtopic: "combination-of-errors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The radius of a sphere is measured with a percentage error of $1.5\%$. What is the maximum percentage error in its calculated volume?`,
      options: [
        { id: "A", text: md`$1.5\%$` },
        { id: "B", text: md`$3.375\%$` },
        { id: "C", text: md`$4.5\%$` },
        { id: "D", text: md`$6.0\%$` },
      ],
      correct: "C",
      hints: [
        md`$V = \tfrac43 \pi r^3$. Which factors carry an error?`,
        md`For $Z = A^n$, $\dfrac{\Delta Z}{Z} = n\,\dfrac{\Delta A}{A}$.`,
      ],
      solution: md`$\tfrac43$ and $\pi$ are exact, so only $r^3$ contributes:

$$\frac{\Delta V}{V} = 3\,\frac{\Delta r}{r} = 3 \times 1.5\% = 4.5\%.$$`,
      commonMistakes: [
        md`Choosing B: cubing the percentage error, $(1.5)^3 = 3.375$. The power multiplies the relative error; it does not raise it to that power.`,
        md`Choosing D: multiplying by 4 from the factor $\tfrac43$, which is exact.`,
      ],
    },
    {
      key: "units-and-measurements-errors-p3",
      subtopic: "absolute-and-relative-error",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 0.036,
      tolerance: 0.001,
      unit: "s",
      stem: md`The time period of a pendulum is measured five times: $1.92\ \text{s}$, $1.98\ \text{s}$, $2.04\ \text{s}$, $1.95\ \text{s}$ and $2.01\ \text{s}$. Find the mean absolute error, in seconds, correct to three decimal places.`,
      hints: [
        "Find the mean first, then the magnitude of each reading's deviation from the mean.",
        md`The mean is $1.98\ \text{s}$. Average the five values of $\lvert 1.98 - T_i \rvert$.`,
      ],
      solution: md`**Mean:**

$$T_{\text{mean}} = \frac{1.92 + 1.98 + 2.04 + 1.95 + 2.01}{5} = \frac{9.90}{5} = 1.98\ \text{s}.$$

**Absolute errors** $\lvert T_{\text{mean}} - T_i \rvert$: $0.06$, $0.00$, $0.06$, $0.03$, $0.03\ \text{s}$.

**Mean absolute error:**

$$\Delta T_{\text{mean}} = \frac{0.06 + 0.00 + 0.06 + 0.03 + 0.03}{5} = \frac{0.18}{5} = 0.036\ \text{s}.$$

(The result would be reported as $T = 1.98 \pm 0.04\ \text{s}$, a percentage error of about $1.8\%$.)`,
      commonMistakes: [
        "Adding the signed deviations, which always sum to zero.",
        "Dividing the sum of deviations by 4 instead of by the number of readings, 5.",
      ],
    },
    {
      key: "units-and-measurements-errors-p4",
      subtopic: "combination-of-errors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two lengths are measured as $A = (50.0 \pm 0.5)\ \text{cm}$ and $B = (48.0 \pm 0.3)\ \text{cm}$. What is the maximum percentage error in $Z = A - B$?`,
      options: [
        { id: "A", text: md`$0.82\%$` },
        { id: "B", text: md`$1.6\%$` },
        { id: "C", text: md`$10\%$` },
        { id: "D", text: md`$40\%$` },
      ],
      correct: "D",
      hints: [
        md`For a difference, the absolute errors add: $\Delta Z = \Delta A + \Delta B$.`,
        md`$Z = 2.0\ \text{cm}$ and $\Delta Z = 0.8\ \text{cm}$. Now find $\Delta Z / Z$.`,
      ],
      solution: md`$$Z = 50.0 - 48.0 = 2.0\ \text{cm}, \qquad \Delta Z = 0.5 + 0.3 = 0.8\ \text{cm}.$$

$$\frac{\Delta Z}{Z} \times 100\% = \frac{0.8}{2.0} \times 100\% = 40\%.$$

Each length is known to about 1%, but their difference is small, so its relative error is large. Avoid designing an experiment that subtracts two nearly equal quantities.`,
      commonMistakes: [
        md`Choosing C: subtracting the errors, $\Delta Z = 0.5 - 0.3 = 0.2\ \text{cm}$.`,
        "Choosing B: adding the relative errors (1% + 0.625%), the rule for a product, not a difference.",
        md`Choosing A: dividing $0.8$ by $A + B = 98$ instead of by $Z$.`,
      ],
    },
    {
      key: "units-and-measurements-errors-p5",
      subtopic: "errors-in-experiments",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 6.3,
      tolerance: 0.03,
      unit: "%",
      stem: md`In Searle's experiment, Young's modulus is found from $Y = \dfrac{4MgL}{\pi d^2 \ell}$. The length of the wire is $L = 200.0\ \text{cm}$, measured with a metre scale of least count $0.1\ \text{cm}$. Its diameter is $d = 0.40\ \text{mm}$, measured with a screw gauge of least count $0.01\ \text{mm}$. The extension is $\ell = 0.80\ \text{mm}$, measured with a micrometer of least count $0.01\ \text{mm}$. The load $M$ and $g$ are known exactly. Taking the absolute error in each measured quantity equal to the least count of the instrument used, find the maximum percentage error in $Y$, correct to two decimal places.`,
      hints: [
        md`$\dfrac{\Delta Y}{Y} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta d}{d} + \dfrac{\Delta \ell}{\ell}$.`,
        md`The three relative errors are $0.1/200.0$, $0.01/0.40$ and $0.01/0.80$. Remember to double the second one.`,
      ],
      solution: md`$4$, $\pi$, $M$ and $g$ carry no error, so

$$\frac{\Delta Y}{Y} = \frac{\Delta L}{L} + 2\,\frac{\Delta d}{d} + \frac{\Delta \ell}{\ell}.$$

- Length: $\dfrac{0.1}{200.0} = 0.05\%$.
- Diameter: $2 \times \dfrac{0.01}{0.40} = 2 \times 2.5\% = 5.0\%$.
- Extension: $\dfrac{0.01}{0.80} = 1.25\%$.

$$\frac{\Delta Y}{Y} = 0.05\% + 5.0\% + 1.25\% = 6.30\%.$$

The diameter alone contributes 5% of the 6.3%, so a more precise measurement of $d$ would improve the result most.`,
      commonMistakes: [
        md`Forgetting the square on $d$, which gives $3.80\%$.`,
        "Subtracting the errors of quantities in the denominator.",
      ],
    },
  ],
};
