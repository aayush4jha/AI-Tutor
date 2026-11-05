import { md, type TopicContent } from "../../../types";

export const leastCountSignificantFigures: TopicContent = {
  slug: "least-count-significant-figures",
  name: "Least count and significant figures",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "least count, significant figures",
    jee_advanced: "least count, significant figures",
  },
  prerequisites: ["si-units-fundamental-derived"],
  subtopics: [
    { slug: "vernier-calipers", name: "Least count and the vernier calipers" },
    { slug: "screw-gauge", name: "The screw gauge and zero error" },
    { slug: "significant-figures", name: "Counting significant figures" },
    { slug: "rounding-and-arithmetic", name: "Rounding and arithmetic with significant figures" },
  ],
  objectives: [
    "Calculate the least count of a vernier calipers and a screw gauge from their scale divisions.",
    "Read a vernier calipers and a screw gauge, and correct the reading for a positive or negative zero error.",
    "Count the significant figures in a measured value, including values with leading and trailing zeros.",
    "Apply the rules for rounding off and for the significant figures of a sum, difference, product or quotient.",
  ],
  misconceptions: [
    "Adding the zero error to the observed reading. The correction always subtracts the zero error with its sign: true reading = observed reading − zero error.",
    md`Counting leading zeros as significant: $0.0045$ has two significant figures, not four or five.`,
    "Using the significant-figure rule for products when adding: a sum keeps the least number of decimal places, not the least number of significant figures.",
    "Treating exact numbers (counted objects, the 2 in 2πr, the 4/3 in the volume of a sphere) as limiting the significant figures of a result. They are exact and never limit it.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{LC}_{\text{vernier}} = 1\ \text{MSD} - 1\ \text{VSD} = \frac{1\ \text{MSD}}{n}`, description: "Vernier least count when n vernier divisions equal n − 1 main-scale divisions" },
    { latex: String.raw`\text{LC}_{\text{screw}} = \frac{\text{pitch}}{\text{number of circular divisions}}`, description: "Screw gauge least count" },
    { latex: String.raw`\text{reading} = \text{MSR} + (\text{coinciding division}) \times \text{LC}`, description: "Observed reading of a vernier or screw gauge" },
    { latex: String.raw`\text{true reading} = \text{observed reading} - \text{zero error}`, description: "Zero correction (zero error carries its sign)" },
  ],
  lesson: {
    title: "Least Count and Significant Figures",
    overview: md`No instrument can measure more finely than its smallest division, and an honest result should show exactly how finely it was measured. In this lesson you will find the least count of a vernier calipers and a screw gauge, learn to read both and correct for zero error, and then learn the rules of significant figures: how to count them, how to round, and how many to keep when measured values are added, multiplied or divided.`,
    sections: [
      {
        kind: "concept",
        id: "least-count-and-vernier",
        title: "Least count and the vernier calipers",
        markdown: md`The **least count (LC)** of an instrument is the smallest value it can measure directly. A metre scale has $\text{LC} = 1\ \text{mm}$; a typical laboratory stopwatch reads to $0.01\ \text{s}$ or $0.1\ \text{s}$. A reading cannot be trusted beyond its least count, so the least count sets the uncertainty of a single measurement.

**The vernier principle.** A vernier calipers carries a small sliding scale beside the main scale. Typically $n$ vernier scale divisions (VSD) have the same total length as $(n - 1)$ main scale divisions (MSD):

$$n\ \text{VSD} = (n - 1)\ \text{MSD} \quad\Rightarrow\quad 1\ \text{VSD} = \left(1 - \frac{1}{n}\right) \text{MSD}.$$

Each vernier division is shorter than a main-scale division by

$$\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = \frac{1\ \text{MSD}}{n}.$$

With $1\ \text{MSD} = 1\ \text{mm}$ and $10$ VSD $= 9$ MSD, the least count is $0.1\ \text{mm}$. With $20$ VSD $= 19$ MSD it is $0.05\ \text{mm}$.

**Why it works.** If the vernier zero sits a small distance $x$ beyond a main-scale mark, the first vernier line is $x - \text{LC}$ beyond the next main-scale line, the second is $x - 2\,\text{LC}$ beyond, and so on. The vernier line that exactly **coincides** with a main-scale line is the $k$-th, where $x = k \times \text{LC}$. So

$$\text{reading} = \text{MSR} + k \times \text{LC},$$

where MSR (the main scale reading) is the main-scale mark just before the vernier zero.`,
      },
      {
        kind: "concept",
        id: "zero-error",
        title: "Zero error and the screw gauge",
        markdown: md`**Zero error.** Close the jaws with nothing between them. Ideally the vernier zero lines up with the main-scale zero. If it does not, every reading is off by the same amount, the **zero error**, which must be removed:

$$\text{true reading} = \text{observed reading} - \text{zero error}.$$

- **Positive zero error:** the vernier zero lies to the **right** of the main-scale zero. If the $k$-th vernier division coincides, the zero error is $+k \times \text{LC}$; the instrument reads too much.
- **Negative zero error:** the vernier zero lies to the **left** of the main-scale zero. If the $k$-th vernier division coincides, the vernier zero is short of zero by $(n - k)$ divisions' worth, so the zero error is $-(n - k) \times \text{LC}$; the instrument reads too little.

The zero error always goes in with its sign: a negative zero error makes the true reading **larger** than the observed one.

**The screw gauge.** Turning the thimble once moves the spindle forward by one **pitch** $p$ along the main (sleeve) scale. The thimble's circular scale has $N$ divisions, so

$$\text{LC} = \frac{p}{N}.$$

A gauge of pitch $0.5\ \text{mm}$ with $50$ circular divisions has $\text{LC} = 0.01\ \text{mm}$. If the spindle advances $2.5\ \text{mm}$ in $5$ rotations, the pitch is $0.5\ \text{mm}$.

$$\text{reading} = \text{MSR} + (\text{circular-scale division on the reference line}) \times \text{LC}.$$

Zero error works in the same way. With the faces closed:

- If the gauge reads a small positive value (say the 3rd circular division is on the reference line with the main-scale zero just visible), the zero error is $+3\,\text{LC}$.
- If the circular zero has gone **past** the reference line, so that (say) the 47th of 50 divisions is on it, the gauge reads 3 divisions short of zero, and the zero error is $-3\,\text{LC}$.

A screw can also show **backlash**: if the direction of turning is reversed, the spindle does not move at once. Always turn the screw in one direction while taking readings.`,
      },
      {
        kind: "example",
        id: "example-vernier-zero-error",
        title: "Worked example: a vernier reading with zero error",
        problem: md`A vernier calipers has $1\ \text{MSD} = 1\ \text{mm}$, and $10$ vernier divisions coincide with $9$ main-scale divisions. With the jaws closed, the vernier zero lies to the right of the main-scale zero and the 4th vernier division coincides with a main-scale line. A rod placed between the jaws gives a main-scale reading of $24\ \text{mm}$ with the 7th vernier division coinciding. Find the length of the rod.`,
        solution: md`**Least count:** $\text{LC} = \dfrac{1\ \text{mm}}{10} = 0.1\ \text{mm}$.

**Zero error:** the vernier zero is to the right of the main zero, so the error is positive:

$$\text{zero error} = +4 \times 0.1 = +0.4\ \text{mm}.$$

**Observed reading:**

$$24 + 7 \times 0.1 = 24.7\ \text{mm}.$$

**Corrected length:**

$$24.7 - (+0.4) = 24.3\ \text{mm} = 2.43\ \text{cm}.$$

The instrument reads $0.4\ \text{mm}$ too much even with nothing between its jaws, so the true length is smaller than the observed reading.`,
      },
      {
        kind: "concept",
        id: "significant-figures",
        title: "Counting significant figures",
        markdown: md`The **significant figures** of a measured value are the digits known reliably, plus the first uncertain digit. Writing $2.40\ \text{cm}$ claims the length is known to the nearest $0.01\ \text{cm}$; writing $2.4\ \text{cm}$ claims only the nearest $0.1\ \text{cm}$. The number of significant figures shows the precision of the measurement.

**Rules for counting.**

1. All non-zero digits are significant: $2.345$ has 4.
2. Zeros **between** non-zero digits are significant: $2005$ has 4.
3. **Leading** zeros (before the first non-zero digit) are not significant; they only place the decimal point: $0.0045$ has 2.
4. **Trailing** zeros after a decimal point are significant: $4.500$ has 4, and $0.04500$ has 4.
5. Trailing zeros in a number with no decimal point are ambiguous: $4500$ might have 2, 3 or 4. Use scientific notation to say which: $4.5 \times 10^3$ (2), $4.50 \times 10^3$ (3), $4.500 \times 10^3$ (4).

Changing units never changes the number of significant figures: $2.40\ \text{cm} = 0.0240\ \text{m} = 2.40 \times 10^{-2}\ \text{m}$, three significant figures in every form. In scientific notation $a \times 10^b$, every digit of $a$ is significant.

| Value | Significant figures |
|---|---|
| $0.00302$ | 3 |
| $3.020$ | 4 |
| $30.20 \times 10^{4}$ | 4 |
| $6.02 \times 10^{23}$ | 3 |`,
      },
      {
        kind: "concept",
        id: "arithmetic-and-rounding",
        title: "Rounding and arithmetic with significant figures",
        markdown: md`A calculated result cannot be more precise than the data it came from.

**Multiplication and division:** keep as many significant figures as the factor with the **fewest significant figures**.

$$\frac{4.237\ \text{g}}{2.51\ \text{cm}^3} = 1.688\ldots \to 1.69\ \text{g/cm}^3 \quad (3\ \text{s.f.})$$

**Addition and subtraction:** keep as many **decimal places** as the term with the fewest decimal places.

$$12.11 + 18.0 + 1.013 = 31.123 \to 31.1 \quad (\text{one decimal place, set by } 18.0)$$

Subtraction can destroy precision. $5.00 \times 10^3 - 4.987 \times 10^3$: the first value is known only to the tens place, so the difference $13$ must be rounded to the tens place, giving $1 \times 10^1$, a single significant figure.

**Rounding off.**

- If the first dropped digit is less than 5, leave the last kept digit unchanged: $2.743 \to 2.74$.
- If it is more than 5, or is 5 followed by non-zero digits, increase the last kept digit by one: $2.746 \to 2.75$, $2.7451 \to 2.75$.
- If it is exactly 5 (nothing or only zeros after it), leave the last kept digit unchanged if it is even and increase it by one if it is odd: $2.745 \to 2.74$, $2.735 \to 2.74$.

**Exact numbers** do not limit precision: the 2 in $2\pi r$, the $\tfrac{4}{3}$ in $\tfrac{4}{3}\pi r^3$, or "5 oscillations" are exact.

**Intermediate steps.** In a multi-step calculation, carry one extra digit through the intermediate steps and round only the final answer, so rounding errors do not pile up.`,
      },
      {
        kind: "example",
        id: "example-sig-fig-arithmetic",
        title: "Worked example: significant figures in a calculation",
        problem: md`The edge of a cube is measured as $1.20\ \text{cm}$ and its mass as $9.6\ \text{g}$. Find (a) the total surface area, (b) the volume and (c) the density, each with the correct number of significant figures.`,
        solution: md`The edge $1.20\ \text{cm}$ has 3 significant figures, and the mass $9.6\ \text{g}$ has 2. The 6 in the surface-area formula is exact.

**(a) Surface area:**

$$6a^2 = 6 \times (1.20)^2 = 8.64\ \text{cm}^2 \quad (3\ \text{s.f.}).$$

**(b) Volume:**

$$a^3 = (1.20)^3 = 1.728 \to 1.73\ \text{cm}^3 \quad (3\ \text{s.f.}).$$

**(c) Density:** use the unrounded volume in the intermediate step:

$$\rho = \frac{9.6}{1.728} = 5.555\ldots \to 5.6\ \text{g/cm}^3 \quad (2\ \text{s.f.}, \text{set by the mass}).$$

Writing $5.556\ \text{g/cm}^3$ would claim a precision that the mass measurement does not have.`,
      },
      {
        kind: "check",
        id: "check-vernier-least-count",
        title: "Quick check",
        prompt: md`In a vernier calipers, $1\ \text{MSD} = 1\ \text{mm}$ and $10$ vernier divisions coincide with $9$ main-scale divisions. What is the least count?`,
        options: [
          { id: "A", text: md`$0.9\ \text{mm}$` },
          { id: "B", text: md`$0.1\ \text{mm}$` },
          { id: "C", text: md`$0.01\ \text{mm}$` },
          { id: "D", text: md`$1\ \text{mm}$` },
        ],
        correctOptionId: "B",
        explanation: md`$1\ \text{VSD} = \tfrac{9}{10}\ \text{mm} = 0.9\ \text{mm}$, so $\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = 1 - 0.9 = 0.1\ \text{mm}$. Option A is the length of one vernier division, not the least count.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Least count is the smallest value an instrument measures directly; it limits the precision of a single reading.
- Vernier: $\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = \dfrac{1\ \text{MSD}}{n}$; screw gauge: $\text{LC} = \dfrac{\text{pitch}}{N}$.
- Reading $=$ MSR $+$ (coinciding division) $\times$ LC; true reading $=$ observed reading $-$ zero error, with the zero error's sign.
- Vernier zero to the right of the main zero: positive error $+k\,\text{LC}$. To the left: negative error $-(n - k)\,\text{LC}$.
- Leading zeros are never significant; trailing zeros after a decimal point always are; use scientific notation to remove ambiguity.
- Products and quotients: fewest significant figures. Sums and differences: fewest decimal places.
- Exactly 5 dropped: round to make the last kept digit even. Exact numbers never limit precision.`,
      },
    ],
  },
  notes: md`## Least count and significant figures

### Least count
The smallest value an instrument can measure directly. Metre scale: $1\ \text{mm}$.

**Vernier calipers** ($n$ VSD $= (n-1)$ MSD):

$$\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = \frac{1\ \text{MSD}}{n}$$

**Screw gauge** (pitch $p$, $N$ circular divisions):

$$\text{LC} = \frac{p}{N}, \qquad p = \frac{\text{distance advanced}}{\text{number of rotations}}$$

**Reading:** $\text{MSR} + (\text{coinciding division}) \times \text{LC}$.

### Zero error

$$\text{true reading} = \text{observed reading} - \text{zero error}$$

| Vernier, jaws closed | Zero error |
|---|---|
| Vernier zero to the right of main zero, $k$-th division coincides | $+k \times \text{LC}$ |
| Vernier zero to the left of main zero, $k$-th division coincides | $-(n - k) \times \text{LC}$ |

Screw gauge, faces closed: reading of $+k$ divisions gives $+k\,\text{LC}$; circular zero past the reference line with the $(N-k)$-th division on it gives $-k\,\text{LC}$.

### Counting significant figures
- Non-zero digits: significant.
- Zeros between non-zero digits: significant.
- Leading zeros: not significant ($0.0045$ has 2).
- Trailing zeros after a decimal point: significant ($4.500$ has 4).
- Trailing zeros without a decimal point: ambiguous; use scientific notation.
- Changing units does not change the count.

### Arithmetic
- $\times$ and $\div$: result has the **fewest significant figures** of the data.
- $+$ and $-$: result has the **fewest decimal places** of the data.
- Exact numbers ($2$, $\pi$, $\tfrac43$, counts) never limit the result.
- Round only at the end; carry one extra digit in between.

### Rounding
- Dropped digit $< 5$: keep. Dropped digit $> 5$, or 5 followed by non-zero digits: increase by one.
- Dropped digit exactly 5: make the last kept digit even ($2.745 \to 2.74$, $2.735 \to 2.74$).

### Common mistakes
- Adding the zero error instead of subtracting it.
- Using $k\,\text{LC}$ instead of $(n-k)\,\text{LC}$ for a negative vernier zero error.
- Counting leading zeros as significant.
- Keeping all calculator digits in a final answer.
- Applying the product rule to a sum.`,
  practice: [
    {
      key: "units-and-measurements-least-count-p1",
      subtopic: "significant-figures",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`How many significant figures are there in the measured value $0.006050\ \text{kg}$?`,
      options: [
        { id: "A", text: "3" },
        { id: "B", text: "4" },
        { id: "C", text: "6" },
        { id: "D", text: "7" },
      ],
      correct: "B",
      hints: [
        "Leading zeros only locate the decimal point. Where does the first significant digit start?",
        md`Write the value in scientific notation: $6.050 \times 10^{-3}\ \text{kg}$.`,
      ],
      solution: md`The leading zeros in $0.00$ are not significant. Counting from the first non-zero digit: 6, 0 (between non-zero digits), 5, and the final 0 (trailing, after the decimal point). So there are **4** significant figures, as $6.050 \times 10^{-3}\ \text{kg}$ shows.`,
      commonMistakes: [
        "Choosing 3: dropping the trailing zero. A trailing zero after a decimal point is significant; it records that the digit was measured.",
        "Choosing 6 or 7: counting the leading zeros.",
      ],
    },
    {
      key: "units-and-measurements-least-count-p2",
      subtopic: "vernier-calipers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A vernier calipers has $1\ \text{MSD} = 1\ \text{mm}$, and $20$ divisions of its vernier scale coincide with $19$ main-scale divisions. It has no zero error. When the diameter of a cylinder is measured, the vernier zero lies just past the $32\ \text{mm}$ mark, and the 8th vernier division coincides with a main-scale line. What is the diameter?`,
      options: [
        { id: "A", text: md`$3.240\ \text{cm}$` },
        { id: "B", text: md`$3.280\ \text{cm}$` },
        { id: "C", text: md`$3.208\ \text{cm}$` },
        { id: "D", text: md`$3.600\ \text{cm}$` },
      ],
      correct: "A",
      hints: [
        md`Find the least count: $\text{LC} = \dfrac{1\ \text{MSD}}{n}$ with $n = 20$.`,
        md`Reading $= 32\ \text{mm} + 8 \times \text{LC}$.`,
      ],
      solution: md`**Least count:** $\text{LC} = \dfrac{1\ \text{mm}}{20} = 0.05\ \text{mm}$.

**Reading:**

$$32 + 8 \times 0.05 = 32 + 0.40 = 32.40\ \text{mm} = 3.240\ \text{cm}.$$`,
      commonMistakes: [
        md`Choosing B: assuming the usual least count of $0.1\ \text{mm}$ instead of computing it.`,
        md`Choosing D: adding $8 \times 0.05$ as if the least count were in centimetres.`,
      ],
    },
    {
      key: "units-and-measurements-least-count-p3",
      subtopic: "vernier-calipers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 18.7,
      tolerance: 0.1,
      unit: "mm",
      stem: md`A vernier calipers has $1\ \text{MSD} = 1\ \text{mm}$, and $10$ vernier divisions coincide with $9$ main-scale divisions. With the jaws closed, the vernier zero lies to the **left** of the main-scale zero, and the 7th vernier division coincides with a main-scale line. When a steel ball is held between the jaws, the main-scale reading is $18\ \text{mm}$ and the 4th vernier division coincides. Find the true diameter of the ball in mm, correct to one decimal place.`,
      hints: [
        md`The least count is $0.1\ \text{mm}$. For a negative zero error with the $k$-th division coinciding, the error is $-(n - k) \times \text{LC}$.`,
        md`Zero error $= -(10 - 7)(0.1) = -0.3\ \text{mm}$. Then true reading $=$ observed $-$ zero error.`,
      ],
      solution: md`**Least count:** $\text{LC} = \dfrac{1\ \text{mm}}{10} = 0.1\ \text{mm}$.

**Zero error:** the vernier zero is to the left of the main zero, so the error is negative. With the 7th division coinciding, the vernier zero is $(10 - 7) = 3$ divisions short of zero:

$$\text{zero error} = -3 \times 0.1 = -0.3\ \text{mm}.$$

**Observed reading:** $18 + 4 \times 0.1 = 18.4\ \text{mm}$.

**True diameter:**

$$18.4 - (-0.3) = 18.7\ \text{mm}.$$

With a negative zero error the instrument reads too little, so the true value is larger than the observed one.`,
      commonMistakes: [
        md`Taking the zero error as $-7 \times 0.1 = -0.7\ \text{mm}$, giving $19.1\ \text{mm}$.`,
        md`Subtracting $0.3\ \text{mm}$ instead of adding it, giving $18.1\ \text{mm}$.`,
      ],
    },
    {
      key: "units-and-measurements-least-count-p4",
      subtopic: "rounding-and-arithmetic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A student measures the mass of a stone as $7.36\ \text{g}$ and its volume as $2.6\ \text{cm}^3$. Its density, written with the correct number of significant figures, is:`,
      options: [
        { id: "A", text: md`$2.8\ \text{g/cm}^3$` },
        { id: "B", text: md`$2.83\ \text{g/cm}^3$` },
        { id: "C", text: md`$2.831\ \text{g/cm}^3$` },
        { id: "D", text: md`$3\ \text{g/cm}^3$` },
      ],
      correct: "A",
      hints: [
        "In a quotient, the result keeps as many significant figures as the less precise measurement.",
        md`$7.36$ has three significant figures; $2.6$ has two.`,
      ],
      solution: md`$$\rho = \frac{7.36}{2.6} = 2.8307\ldots\ \text{g/cm}^3.$$

The volume $2.6\ \text{cm}^3$ has only two significant figures, so the density must be given to two significant figures:

$$\rho = 2.8\ \text{g/cm}^3.$$`,
      commonMistakes: [
        "Choosing B: keeping three significant figures because the mass has three. The less precise value decides.",
        "Choosing D: rounding to one significant figure, which throws away real information.",
      ],
    },
    {
      key: "units-and-measurements-least-count-p5",
      subtopic: "screw-gauge",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "single_correct",
      stem: md`A screw gauge has a pitch of $0.5\ \text{mm}$ and $50$ divisions on its circular scale. With the faces closed, the zero of the circular scale has moved past the reference line, so that the 46th circular division lies on the reference line. When a wire is placed between the faces, the main-scale reading is $1.0\ \text{mm}$ and the 28th circular division lies on the reference line. The cross-sectional area of the wire, with the correct number of significant figures, is:`,
      options: [
        { id: "A", text: md`$1.37\ \text{mm}^2$` },
        { id: "B", text: md`$1.29\ \text{mm}^2$` },
        { id: "C", text: md`$1.21\ \text{mm}^2$` },
        { id: "D", text: md`$5.47\ \text{mm}^2$` },
      ],
      correct: "A",
      hints: [
        md`Least count $= 0.5/50 = 0.01\ \text{mm}$. The circular zero has gone past the reference line by $50 - 46 = 4$ divisions: what is the sign of the zero error?`,
        md`True diameter $= (1.0 + 28 \times 0.01) - (-0.04)$. Then area $= \pi d^2 / 4$, rounded to as many significant figures as $d$ has.`,
      ],
      solution: md`**Least count:** $\text{LC} = \dfrac{0.5\ \text{mm}}{50} = 0.01\ \text{mm}$.

**Zero error:** with the faces closed the gauge reads 4 divisions short of zero, so

$$\text{zero error} = -4 \times 0.01 = -0.04\ \text{mm}.$$

**Diameter:** observed $= 1.0 + 28 \times 0.01 = 1.28\ \text{mm}$; true

$$d = 1.28 - (-0.04) = 1.32\ \text{mm} \quad (3\ \text{s.f.}).$$

**Area:** $\pi$ and $\tfrac14$ are exact, so the area keeps 3 significant figures:

$$A = \frac{\pi d^2}{4} = \frac{\pi (1.32)^2}{4} = 1.3685\ldots \to 1.37\ \text{mm}^2.$$`,
      commonMistakes: [
        md`Choosing B: ignoring the zero error ($d = 1.28\ \text{mm}$).`,
        md`Choosing C: applying the zero error with the wrong sign ($d = 1.24\ \text{mm}$).`,
        md`Choosing D: using $\pi d^2$, treating the diameter as the radius.`,
      ],
    },
  ],
};
