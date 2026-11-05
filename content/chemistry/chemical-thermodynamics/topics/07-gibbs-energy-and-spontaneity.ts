import { md, type TopicContent } from "../../../types";

export const gibbsEnergyAndSpontaneity: TopicContent = {
  slug: "gibbs-energy-and-spontaneity",
  name: "Gibbs energy and spontaneity criteria",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Spontaneity of processes, ΔS of the universe and ΔG of the system as criteria for spontaneity",
    jee_advanced: "Gibbs energy; Criteria of equilibrium and spontaneity",
  },
  prerequisites: ["entropy-and-second-law", "enthalpy-and-heat-capacity"],
  subtopics: [
    { slug: "gibbs-definition", name: "Gibbs energy and its link to ΔS of the universe" },
    { slug: "sign-analysis", name: "Effect of ΔH, ΔS and temperature" },
    { slug: "crossover-temperature", name: "Temperature at which spontaneity changes" },
    { slug: "useful-work", name: "ΔG as maximum non-expansion work" },
  ],
  objectives: [
    "Derive ΔG_sys = −TΔS_univ at constant temperature and pressure, and state the criteria ΔG < 0, ΔG = 0 and ΔG > 0.",
    "Predict how the spontaneity of a process depends on temperature from the signs of ΔH and ΔS.",
    "Calculate ΔG = ΔH − TΔS and the temperature at which a process becomes spontaneous, keeping units consistent.",
    "Interpret −ΔG as the maximum non-expansion work a process can deliver.",
  ],
  misconceptions: [
    "Mixing units in ΔG = ΔH − TΔS: ΔH is usually in kJ and ΔS in J K⁻¹, so one must be converted.",
    "Believing a spontaneous reaction must be fast: ΔG says whether a reaction can occur, not how quickly (diamond turning into graphite is spontaneous but immeasurably slow).",
    "Applying ΔG < 0 as a criterion when temperature and pressure are not constant: the criterion ΔG_sys < 0 is derived for constant T and p; ΔS_univ > 0 is the general one.",
    "Thinking every endothermic reaction is non-spontaneous: if ΔS > 0, it becomes spontaneous above T = ΔH/ΔS.",
  ],
  keyFormulas: [
    { latex: String.raw`G = H - TS`, description: "Definition of Gibbs energy (extensive state function)" },
    { latex: String.raw`\Delta G = \Delta H - T\Delta S`, description: "At constant temperature" },
    { latex: String.raw`\Delta G_\text{sys} = -T\Delta S_\text{univ}`, description: "At constant T and p" },
    { latex: String.raw`\Delta G < 0:\ \text{spontaneous};\quad \Delta G = 0:\ \text{equilibrium};\quad \Delta G > 0:\ \text{non-spontaneous}`, description: "Criteria at constant T and p" },
    { latex: String.raw`T^{*} = \frac{\Delta H}{\Delta S}`, description: "Temperature at which ΔG = 0 (ΔH, ΔS assumed constant)" },
    { latex: String.raw`-\Delta G = w_\text{non-pV,\,max}`, description: "Maximum useful (non-expansion) work, e.g. electrical work" },
  ],
  lesson: {
    title: "Gibbs Energy and Spontaneity",
    overview: md`The second law gives a universal test for spontaneity, ΔS of the universe > 0, but it forces us to track the surroundings as well as the system. For the conditions of most chemistry, constant temperature and pressure, J. Willard Gibbs found a way to fold both into a single property of the system. In this lesson you will derive the Gibbs energy criterion, see how the balance between ΔH and TΔS decides the direction of change, find the temperature at which a reaction switches from non-spontaneous to spontaneous, and learn what ΔG means as useful work.`,
    sections: [
      {
        kind: "concept",
        id: "from-universe-to-system",
        title: "From the universe to the system",
        markdown: md`At constant temperature and pressure, the second law says a process is spontaneous when

$$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} > 0.$$

We showed that $\Delta S_\text{surr} = -\Delta H_\text{sys}/T$. Substituting and multiplying by $-T$ (which reverses the inequality):

$$-T\Delta S_\text{univ} = \Delta H_\text{sys} - T\Delta S_\text{sys}.$$

The right-hand side contains **only system properties**. Define the **Gibbs energy**

$$G = H - TS,$$

an extensive state function. At constant $T$, $\Delta G = \Delta H - T\Delta S$, so

$$\Delta G_\text{sys} = -T\Delta S_\text{univ}.$$

Since $T > 0$, the sign of $\Delta G$ is opposite to the sign of $\Delta S_\text{univ}$:

| $\Delta G_\text{sys}$ (constant $T$, $p$) | $\Delta S_\text{univ}$ | Process |
|---|---|---|
| $< 0$ | $> 0$ | spontaneous |
| $= 0$ | $= 0$ | at equilibrium |
| $> 0$ | $< 0$ | non-spontaneous (reverse is spontaneous) |

The two criteria are the same statement; $\Delta G$ is simply more convenient because we never have to look at the surroundings.`,
      },
      {
        kind: "concept",
        id: "four-cases",
        title: "The tug-of-war between ΔH and TΔS",
        markdown: md`$\Delta G = \Delta H - T\Delta S$ is a contest between an **energy** term and an **entropy** term weighted by temperature. A negative $\Delta H$ helps; a positive $\Delta S$ helps, and helps more at high temperature.

| $\Delta H$ | $\Delta S$ | $\Delta G$ | Spontaneous | Example |
|---|---|---|---|---|
| $-$ | $+$ | always $-$ | at all $T$ | $\ce{2O3(g) -> 3O2(g)}$ |
| $+$ | $-$ | always $+$ | at no $T$ | $\ce{3O2(g) -> 2O3(g)}$ |
| $-$ | $-$ | $-$ at low $T$ | below $T^{*}$ | $\ce{H2O(l) -> H2O(s)}$, $\ce{N2 + 3H2 -> 2NH3}$ |
| $+$ | $+$ | $-$ at high $T$ | above $T^{*}$ | $\ce{H2O(s) -> H2O(l)}$, $\ce{CaCO3 -> CaO + CO2}$ |

Here $T^{*} = \Delta H/\Delta S$ is the temperature at which $\Delta G = 0$.

The graph shows $\Delta G^\circ$ for the decomposition of limestone, $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, with $\Delta H^\circ = +178\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = +161\ \text{J K}^{-1}\text{mol}^{-1}$, treated as constant. The line has intercept $\Delta H^\circ$ and slope $-\Delta S^\circ$; it crosses zero near $1106\ \text{K}$, which is why lime kilns run at around $900\ ^\circ\text{C}$ and above.`,
        plot: {
          title: "ΔG° = ΔH° − TΔS° for CaCO₃ → CaO + CO₂",
          xLabel: "T (K)",
          yLabel: "ΔG° (kJ/mol)",
          xDomain: [0, 1600],
          yDomain: [-100, 200],
          series: [
            { label: "ΔG° = 178 − 0.161 T", expr: "178 - 0.161 * x" },
            { label: "ΔG° = 0", points: [[0, 0], [1600, 0]], dashed: true },
          ],
          annotations: [
            { x: 298, y: 130, text: "298 K: +130 kJ/mol" },
            { x: 1106, y: 0, text: "T* ≈ 1106 K" },
          ],
        },
      },
      {
        kind: "concept",
        id: "crossover-and-units",
        title: "Finding the crossover temperature, and units",
        markdown: md`Setting $\Delta G = 0$ gives the temperature at which the process is at equilibrium under the stated conditions:

$$T^{*} = \frac{\Delta H}{\Delta S}.$$

This assumes $\Delta H$ and $\Delta S$ do not change much with temperature, which is a good approximation over moderate ranges.

For a **phase change** at $1\ \text{bar}$, $T^{*}$ is the normal melting or boiling point. For ice, $6010/22.0 = 273.2\ \text{K}$.

**Units.** Tables give $\Delta H$ in $\text{kJ mol}^{-1}$ and $\Delta S$ in $\text{J K}^{-1}\text{mol}^{-1}$. Convert one of them first:

$$\Delta G = -92.4\ \text{kJ} - (298\ \text{K})(-0.1983\ \text{kJ K}^{-1}) = -92.4 + 59.1 = -33.3\ \text{kJ}.$$

Forgetting the conversion gives absurd answers such as $+59\,000\ \text{kJ}$.

**Spontaneous does not mean fast.** $\Delta G$ tells us whether a process can occur, not its rate. Diamond turning into graphite has $\Delta G^\circ = -2.9\ \text{kJ mol}^{-1}$ at $298\ \text{K}$, yet diamonds last for ever on any human timescale. Rate is the subject of chemical kinetics.`,
      },
      {
        kind: "concept",
        id: "gibbs-and-work",
        title: "Gibbs energy as useful work",
        markdown: md`Why "free" energy? Of the total energy change $\Delta H$ of a reaction at constant $T$ and $p$, the part $T\Delta S$ is tied up in the entropy change and must be exchanged as heat. The remainder, $\Delta G$, is available to do **useful work other than expansion work**, such as electrical work or driving a non-spontaneous reaction:

$$-\Delta G = w_\text{non-pV,\,max}.$$

The maximum is reached only if the process is carried out reversibly. In a galvanic cell this useful work is electrical, and $\Delta G = -nFE_\text{cell}$ (you will use this in electrochemistry).

**Coupling.** A reaction with $\Delta G > 0$ can be driven by coupling it to one with a larger negative $\Delta G$, so that the total is negative. In living cells, the hydrolysis of ATP ($\Delta G^\circ \approx -30\ \text{kJ mol}^{-1}$) drives reactions that would not occur on their own.`,
      },
      {
        kind: "example",
        id: "example-limestone",
        title: "Worked example: decomposing limestone",
        problem: md`For $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\Delta H^\circ = +178\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = +161\ \text{J K}^{-1}\text{mol}^{-1}$, both taken as independent of temperature. (a) Is the decomposition spontaneous at $298\ \text{K}$ under standard conditions? (b) Above what temperature does it become spontaneous?`,
        solution: md`**(a)** Convert $\Delta S^\circ$ to kJ: $0.161\ \text{kJ K}^{-1}\text{mol}^{-1}$.

$$\Delta G^\circ_{298} = 178 - (298)(0.161) = 178 - 48.0 = +130\ \text{kJ mol}^{-1}.$$

Positive, so it is **not** spontaneous at room temperature (limestone buildings survive).

**(b)** The reaction has $\Delta H > 0$ and $\Delta S > 0$, so it becomes spontaneous above

$$T^{*} = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{178\,000}{161} = 1106\ \text{K} \;(\approx 832\ ^\circ\text{C}).$$

Above about $1106\ \text{K}$ the $T\Delta S$ term outweighs $\Delta H$ and $\Delta G^\circ < 0$.`,
      },
      {
        kind: "example",
        id: "example-ice",
        title: "Worked example: ice above and below 0 °C",
        problem: md`For the melting of ice, $\Delta_\text{fus}H = 6.01\ \text{kJ mol}^{-1}$ and $\Delta_\text{fus}S = 22.0\ \text{J K}^{-1}\text{mol}^{-1}$. Find $\Delta G$ for melting at $-10\ ^\circ\text{C}$ and at $+10\ ^\circ\text{C}$ (at $1\ \text{bar}$), and interpret the results.`,
        solution: md`Work in joules: $\Delta G = 6010 - T(22.0)$.

- At $263.15\ \text{K}$: $\Delta G = 6010 - 5789 = +221\ \text{J mol}^{-1}$. Positive: ice does not melt; the reverse, freezing, is spontaneous.
- At $283.15\ \text{K}$: $\Delta G = 6010 - 6229 = -219\ \text{J mol}^{-1}$. Negative: ice melts spontaneously.

$\Delta G = 0$ at $T = 6010/22.0 = 273.2\ \text{K}$, the melting point, where ice and water coexist in equilibrium.`,
      },
      {
        kind: "check",
        id: "check-temperature-range",
        title: "Quick check",
        prompt: md`A reaction has $\Delta H = -40\ \text{kJ mol}^{-1}$ and $\Delta S = -100\ \text{J K}^{-1}\text{mol}^{-1}$, both independent of temperature. The reaction is spontaneous:`,
        options: [
          { id: "A", text: "at all temperatures" },
          { id: "B", text: md`only below $400\ \text{K}$` },
          { id: "C", text: md`only above $400\ \text{K}$` },
          { id: "D", text: "at no temperature" },
        ],
        correctOptionId: "B",
        explanation: md`Both terms are negative, so $\Delta G = \Delta H - T\Delta S$ is negative only while $\lvert\Delta H\rvert > T\lvert\Delta S\rvert$, i.e. below $T^{*} = \dfrac{40\,000}{100} = 400\ \text{K}$. Above that, the unfavourable entropy term wins.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $G = H - TS$; at constant $T$, $\Delta G = \Delta H - T\Delta S$.
- At constant $T$ and $p$: $\Delta G_\text{sys} = -T\Delta S_\text{univ}$. $\Delta G < 0$ spontaneous, $= 0$ equilibrium, $> 0$ non-spontaneous.
- Signs: ($-$, $+$) always; ($+$, $-$) never; ($-$, $-$) below $T^{*}$; ($+$, $+$) above $T^{*}$, where $T^{*} = \Delta H/\Delta S$.
- Convert kJ and J consistently before combining $\Delta H$ and $T\Delta S$.
- $-\Delta G$ is the maximum non-expansion work; spontaneity says nothing about rate.`,
      },
    ],
  },
  notes: md`## Gibbs energy and spontaneity

### Definition and criterion
$$G = H - TS \qquad \Delta G = \Delta H - T\Delta S \ (\text{constant } T)$$
At constant $T$ and $p$:
$$\Delta G_\text{sys} = -T\Delta S_\text{univ}$$
| $\Delta G$ | Meaning |
|---|---|
| $< 0$ | spontaneous (forward) |
| $= 0$ | equilibrium |
| $> 0$ | non-spontaneous; reverse is spontaneous |

$\Delta S_\text{univ} > 0$ is the general criterion; $\Delta G < 0$ is its form for constant $T$ and $p$.

### Effect of signs and temperature
| $\Delta H$ | $\Delta S$ | Spontaneous |
|---|---|---|
| $-$ | $+$ | all $T$ |
| $+$ | $-$ | no $T$ |
| $-$ | $-$ | $T < \Delta H/\Delta S$ (low $T$) |
| $+$ | $+$ | $T > \Delta H/\Delta S$ (high $T$) |

### Crossover temperature
$$T^{*} = \frac{\Delta H}{\Delta S}$$
- Assumes $\Delta H$ and $\Delta S$ independent of $T$.
- For a phase change at 1 bar, $T^{*}$ is the normal melting or boiling point.
- Given $\Delta G$ at one temperature: $\Delta S = (\Delta H - \Delta G)/T$, then use $\Delta G = \Delta H - T\Delta S$ at the new temperature. $\Delta G$ is **not** proportional to $T$.

### Units
$\Delta H$ in kJ mol⁻¹, $\Delta S$ in J K⁻¹ mol⁻¹: convert before combining.

### Useful work
- $-\Delta G = $ maximum non-expansion work (reversible process).
- Cell: $\Delta G = -nFE$.
- Coupled reactions: total $\Delta G$ is the sum; a favourable step can drive an unfavourable one.

### Spontaneity versus rate
Thermodynamics predicts direction and extent, not speed. Diamond → graphite: $\Delta G^\circ < 0$ but extremely slow.

### Common mistakes
- kJ/J mismatch.
- Using °C for $T$.
- Assuming $\Delta G < 0$ means a fast reaction.
- Assuming all endothermic reactions are non-spontaneous.
- Scaling $\Delta G$ linearly with temperature.`,
  practice: [
    {
      key: "chemical-thermodynamics-gibbs-p1",
      subtopic: "sign-analysis",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A process has $\Delta H > 0$ and $\Delta S < 0$. Assuming both are independent of temperature, the process is:`,
      options: [
        { id: "A", text: "spontaneous at all temperatures" },
        { id: "B", text: "spontaneous only at high temperatures" },
        { id: "C", text: "spontaneous only at low temperatures" },
        { id: "D", text: "non-spontaneous at all temperatures" },
      ],
      correct: "D",
      hints: [
        md`Look at each term of $\Delta G = \Delta H - T\Delta S$.`,
        md`With $\Delta S < 0$, the term $-T\Delta S$ is positive.`,
      ],
      solution: md`$\Delta H > 0$, and $-T\Delta S > 0$ because $\Delta S < 0$. Both terms are positive, so $\Delta G > 0$ at every temperature: the process is never spontaneous (its reverse always is). Answer: **D**.`,
    },
    {
      key: "chemical-thermodynamics-gibbs-p2",
      subtopic: "gibbs-definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`For $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ at $298\ \text{K}$, $\Delta H^\circ = -92.4\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = -198.3\ \text{J K}^{-1}\text{mol}^{-1}$. What is $\Delta G^\circ$?`,
      options: [
        { id: "A", text: md`$-33.3\ \text{kJ mol}^{-1}$` },
        { id: "B", text: md`$+5.90 \times 10^{4}\ \text{kJ mol}^{-1}$` },
        { id: "C", text: md`$-151.5\ \text{kJ mol}^{-1}$` },
        { id: "D", text: md`$-92.2\ \text{kJ mol}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`Convert $\Delta S^\circ$ to $\text{kJ K}^{-1}\text{mol}^{-1}$ first.`,
        md`$\Delta G^\circ = -92.4 - (298)(-0.1983)$.`,
      ],
      solution: md`$$\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = -92.4 - (298)(-0.1983) = -92.4 + 59.1 = -33.3\ \text{kJ mol}^{-1}.$$

The reaction is spontaneous under standard conditions at $298\ \text{K}$ because the favourable enthalpy outweighs the unfavourable entropy term.`,
      commonMistakes: [
        "Choosing B: not converting J to kJ, so the entropy term becomes 59 000.",
        md`Choosing C: a sign error, $-T\Delta S$ taken as $-59.1$.`,
        "Choosing D: forgetting to multiply ΔS by T.",
      ],
    },
    {
      key: "chemical-thermodynamics-gibbs-p3",
      subtopic: "crossover-temperature",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "K",
      stem: md`For $\ce{Br2(l) -> Br2(g)}$ at $1\ \text{bar}$, $\Delta H^\circ = 30.9\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = 93.0\ \text{J K}^{-1}\text{mol}^{-1}$, both assumed independent of temperature. Above what temperature, in kelvin, is the vaporisation spontaneous under standard conditions? Give the nearest integer.`,
      answer: 332,
      hints: [
        md`Both $\Delta H$ and $\Delta S$ are positive, so the process becomes spontaneous above $T^{*} = \Delta H/\Delta S$.`,
        "Convert ΔH to J before dividing.",
      ],
      solution: md`$$T^{*} = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{30\,900}{93.0} = 332.3\ \text{K} \approx 332\ \text{K}.$$

Above this temperature $\Delta G^\circ < 0$. This is the estimated normal boiling point of bromine (the measured value is $332\ \text{K}$, about $59\ ^\circ\text{C}$).`,
      commonMistakes: ["Dividing 30.9 by 93.0 without converting kJ to J, giving 0.33 K."],
    },
    {
      key: "chemical-thermodynamics-gibbs-p4",
      subtopic: "gibbs-definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which statement is correct?`,
      options: [
        { id: "A", text: md`A reaction with $\Delta G < 0$ always proceeds rapidly.` },
        { id: "B", text: md`At constant temperature and pressure, $\Delta G_\text{sys} = -T\Delta S_\text{univ}$, so $\Delta G_\text{sys} < 0$ exactly when $\Delta S_\text{univ} > 0$.` },
        { id: "C", text: "An endothermic reaction can never be spontaneous." },
        { id: "D", text: md`At equilibrium, $\Delta G^\circ = 0$ for every reaction.` },
      ],
      correct: "B",
      hints: [
        "Recall how ΔG was derived from the second law.",
        "Distinguish ΔG (actual conditions) from ΔG° (standard conditions).",
      ],
      solution: md`- **A — false.** Thermodynamics gives direction, not rate (diamond → graphite).
- **B — true.** Substituting $\Delta S_\text{surr} = -\Delta H/T$ into $\Delta S_\text{univ}$ gives $-T\Delta S_\text{univ} = \Delta H - T\Delta S = \Delta G$. Since $T > 0$, the signs are opposite.
- **C — false.** If $\Delta S > 0$, an endothermic reaction becomes spontaneous above $\Delta H/\Delta S$ (ice melting, $\ce{CaCO3}$ decomposing).
- **D — false.** At equilibrium $\Delta G = 0$; $\Delta G^\circ = -RT\ln K$, which is zero only if $K = 1$.

Answer: **B**.`,
      commonMistakes: ["Confusing ΔG = 0 at equilibrium with ΔG° = 0."],
    },
    {
      key: "chemical-thermodynamics-gibbs-p5",
      subtopic: "crossover-temperature",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: -69.7,
      tolerance: 0.35,
      unit: "kJ/mol",
      stem: md`For a reaction, $\Delta H^\circ = -120\ \text{kJ mol}^{-1}$ and $\Delta G^\circ = -90\ \text{kJ mol}^{-1}$ at $298\ \text{K}$. Assuming $\Delta H^\circ$ and $\Delta S^\circ$ are independent of temperature, find $\Delta G^\circ$ at $500\ \text{K}$, in $\text{kJ mol}^{-1}$, correct to one decimal place.`,
      hints: [
        md`First find $\Delta S^\circ$ from $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ at $298\ \text{K}$.`,
        md`$\Delta S^\circ = \dfrac{\Delta H^\circ - \Delta G^\circ}{T} = \dfrac{-30}{298}\ \text{kJ K}^{-1}\text{mol}^{-1}$. Then apply the same equation at $500\ \text{K}$.`,
      ],
      solution: md`**Entropy change** (from the $298\ \text{K}$ data):

$$\Delta S^\circ = \frac{\Delta H^\circ - \Delta G^\circ}{T} = \frac{-120 - (-90)}{298} = -0.10067\ \text{kJ K}^{-1}\text{mol}^{-1}\ (= -100.7\ \text{J K}^{-1}\text{mol}^{-1}).$$

**At $500\ \text{K}$:**

$$\Delta G^\circ_{500} = -120 - (500)(-0.10067) = -120 + 50.3 = -69.7\ \text{kJ mol}^{-1}.$$

Because $\Delta S^\circ < 0$, raising the temperature makes $\Delta G^\circ$ less negative.`,
      commonMistakes: [
        md`Scaling $\Delta G^\circ$ in proportion to $T$: $-90 \times 500/298 = -151\ \text{kJ mol}^{-1}$. Only the $T\Delta S$ term depends on $T$.`,
        md`A sign error in $\Delta S^\circ$, which gives $-170.3\ \text{kJ mol}^{-1}$.`,
      ],
    },
  ],
};
