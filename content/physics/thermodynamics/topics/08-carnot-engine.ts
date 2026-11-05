import { md, type TopicContent } from "../../../types";

export const carnotEngine: TopicContent = {
  slug: "carnot-engine",
  name: "Carnot engine and its efficiency",
  difficulty: 4,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Carnot engine and its efficiency",
  },
  prerequisites: ["isothermal-and-adiabatic-processes", "second-law-reversible-irreversible"],
  subtopics: [
    { slug: "cycle", name: "The four steps of the Carnot cycle" },
    { slug: "efficiency", name: "Deriving the Carnot efficiency" },
    { slug: "carnot-theorem", name: "Carnot's theorem and its consequences" },
    { slug: "refrigerator-and-series", name: "Carnot refrigerators and engines in series" },
  ],
  objectives: [
    "Describe the four reversible steps of the Carnot cycle for an ideal gas and the heat and work in each step.",
    "Derive the Carnot efficiency η = 1 − T_C/T_H by showing that Q_C/Q_H = T_C/T_H using the adiabatic volume ratios.",
    "State Carnot's theorem and use it to explain why no engine between two reservoirs can beat a reversible one.",
    "Calculate the coefficient of performance of a Carnot refrigerator and analyse Carnot engines operating in series.",
  ],
  misconceptions: [
    "Using Celsius temperatures in η = 1 − T_C/T_H. The formula needs absolute (kelvin) temperatures.",
    "Believing a Carnot engine with a better working substance (a larger γ, say) can be more efficient. Its efficiency depends only on the two reservoir temperatures.",
    "Thinking the adiabatic steps do no work because no heat flows. They do work, but the work in the adiabatic expansion and compression cancel over the cycle.",
    "Expecting raising the source temperature by some amount to help as much as lowering the sink by the same amount. Lowering the sink always helps more.",
  ],
  keyFormulas: [
    { latex: String.raw`\frac{Q_C}{Q_H} = \frac{T_C}{T_H}`, description: "Heat ratio for any reversible engine (temperatures in kelvin)" },
    { latex: String.raw`\eta_{\text{Carnot}} = 1 - \frac{T_C}{T_H}`, description: "Efficiency of a Carnot (reversible) engine" },
    { latex: String.raw`\beta_{\text{Carnot}} = \frac{T_C}{T_H - T_C}`, description: "Coefficient of performance of a Carnot refrigerator" },
    { latex: String.raw`Q_H = nRT_H\ln\frac{V_2}{V_1}`, description: "Heat absorbed in the isothermal expansion of an ideal gas" },
    { latex: String.raw`T_2 = \sqrt{T_1T_3}\ \ (\text{equal }\eta), \quad T_2 = \frac{T_1 + T_3}{2}\ \ (\text{equal } W)`, description: "Intermediate temperature for two Carnot engines in series" },
  ],
  lesson: {
    title: "The Carnot Engine",
    overview: md`In 1824 the French engineer Sadi Carnot asked a practical question: what is the best possible efficiency of an engine running between a furnace and its surroundings? His answer did not depend on the fuel, the working substance or the cleverness of the design, only on the two temperatures. In this lesson you will build the Carnot cycle from two isotherms and two adiabats, derive its efficiency $1 - T_C/T_H$, prove that no engine can beat it, and use the same ideas for refrigerators and for engines working in series.`,
    sections: [
      {
        kind: "concept",
        id: "the-cycle",
        title: "Building a reversible cycle",
        markdown: md`The second law says the most efficient engine between two reservoirs is a **reversible** one. For an engine to be reversible, it must avoid all irreversibility, including heat flow across a finite temperature difference. So:

- the working substance may exchange heat with the hot reservoir only while it is at $T_H$, and with the cold reservoir only while it is at $T_C$: these steps must be **isothermal**;
- the substance must change between $T_H$ and $T_C$ without exchanging heat at all: these steps must be **adiabatic**;
- every step is quasi-static and frictionless.

Two isotherms and two adiabats make the **Carnot cycle**. With $n$ moles of an ideal gas, and the states labelled 1, 2, 3, 4:

| Step | Process | Heat | Work done by gas |
|---|---|---|---|
| $1 \to 2$ | isothermal expansion at $T_H$, $V_1 \to V_2$ | absorbs $Q_H = nRT_H\ln\dfrac{V_2}{V_1}$ | $+nRT_H\ln\dfrac{V_2}{V_1}$ |
| $2 \to 3$ | adiabatic expansion, $T_H \to T_C$ | $0$ | $+nC_v(T_H - T_C)$ |
| $3 \to 4$ | isothermal compression at $T_C$, $V_3 \to V_4$ | rejects $Q_C = nRT_C\ln\dfrac{V_3}{V_4}$ | $-nRT_C\ln\dfrac{V_3}{V_4}$ |
| $4 \to 1$ | adiabatic compression, $T_C \to T_H$ | $0$ | $-nC_v(T_H - T_C)$ |

The two adiabatic works are equal and opposite, so they cancel. The net work is

$$W = Q_H - Q_C,$$

which is the area enclosed by the loop. The loop is traversed clockwise on the P–V diagram, as an engine should be.`,
        plot: {
          title: "Carnot cycle of a monatomic gas (T_H = 2T_C, V2 = 2V1)",
          xLabel: "V (arbitrary units)",
          yLabel: "P (arbitrary units)",
          xDomain: [0, 6.5],
          yDomain: [0, 2.4],
          series: [
            { label: "1→2 isothermal at T_H", expr: "2/x", from: 1, to: 2 },
            { label: "2→3 adiabatic", expr: "(2/x)^(5/3)", from: 2, to: 5.657, dashed: true },
            { label: "3→4 isothermal at T_C", expr: "1/x", from: 2.828, to: 5.657 },
            { label: "4→1 adiabatic", expr: "2*x^(-5/3)", from: 1, to: 2.828, dashed: true },
          ],
          annotations: [
            { x: 1, y: 2, text: "1" },
            { x: 2, y: 1, text: "2" },
            { x: 5.657, y: 0.177, text: "3" },
            { x: 2.828, y: 0.354, text: "4" },
          ],
        },
      },
      {
        kind: "concept",
        id: "efficiency",
        title: "Deriving the Carnot efficiency",
        markdown: md`From the table, the ratio of the heat rejected to the heat absorbed is

$$\frac{Q_C}{Q_H} = \frac{T_C\ln(V_3/V_4)}{T_H\ln(V_2/V_1)}.$$

The volumes are linked by the adiabatic steps. For a reversible adiabatic process of an ideal gas, $TV^{\gamma - 1} = \text{constant}$:

- step $2 \to 3$: $\ T_H V_2^{\gamma - 1} = T_C V_3^{\gamma - 1}$;
- step $4 \to 1$: $\ T_H V_1^{\gamma - 1} = T_C V_4^{\gamma - 1}$.

Dividing the first equation by the second,

$$\left(\frac{V_2}{V_1}\right)^{\gamma - 1} = \left(\frac{V_3}{V_4}\right)^{\gamma - 1} \quad\Rightarrow\quad \frac{V_2}{V_1} = \frac{V_3}{V_4}.$$

The logarithms cancel, leaving

$$\frac{Q_C}{Q_H} = \frac{T_C}{T_H}.$$

So the efficiency of a Carnot engine is

$$\eta = 1 - \frac{Q_C}{Q_H} = 1 - \frac{T_C}{T_H}.$$

**Points to notice.**

- $T_C$ and $T_H$ must be **absolute** temperatures, in kelvin.
- The efficiency depends only on the two temperatures. $\gamma$, $n$ and the volumes have all dropped out.
- $\eta = 1$ would need $T_C = 0\ \text{K}$, which cannot be reached. Even a perfect engine must reject heat, in line with the Kelvin–Planck statement.
- Between a furnace at $800\ \text{K}$ and the air at $300\ \text{K}$, no engine can do better than $1 - 300/800 = 62.5\%$. Real engines reach perhaps half of their Carnot limit, because of friction, heat leaks and fast, non-quasi-static strokes.`,
      },
      {
        kind: "example",
        id: "example-carnot-gas",
        title: "Worked example: heat, work and how to improve a Carnot engine",
        problem: md`One mole of an ideal gas works in a Carnot engine between $527^\circ\text{C}$ and $127^\circ\text{C}$. During the isothermal expansion its volume doubles. Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$ and $\ln 2 = 0.693$.

(a) Find the efficiency, the heat absorbed per cycle, the work done per cycle and the heat rejected per cycle.

(b) Which raises the efficiency more: raising the source temperature by $100\ \text{K}$, or lowering the sink temperature by $100\ \text{K}$?`,
        solution: md`Convert to kelvin: $T_H = 800\ \text{K}$, $T_C = 400\ \text{K}$.

**(a)** Efficiency:

$$\eta = 1 - \frac{400}{800} = 0.5 = 50\%.$$

Heat absorbed in the isothermal expansion:

$$Q_H = nRT_H\ln 2 = 8.31 \times 800 \times 0.693 \approx 4607\ \text{J}.$$

Work: $W = \eta Q_H \approx 2304\ \text{J}$. Heat rejected: $Q_C = Q_H - W \approx 2304\ \text{J}$.

Check directly: $V_3/V_4 = V_2/V_1 = 2$, so $Q_C = nRT_C\ln 2 = 8.31 \times 400 \times 0.693 \approx 2304\ \text{J}$. ✓

**(b)**

- Source raised to $900\ \text{K}$: $\eta = 1 - 400/900 \approx 0.556$.
- Sink lowered to $300\ \text{K}$: $\eta = 1 - 300/800 = 0.625$.

Lowering the sink by the same amount helps more. In general, lowering $T_C$ by $\Delta T$ raises $\eta$ by $\Delta T/T_H$, while raising $T_H$ by $\Delta T$ raises it by only $T_C\,\Delta T/[T_H(T_H + \Delta T)]$, which is smaller because $T_C < T_H$.`,
      },
      {
        kind: "concept",
        id: "carnot-theorem",
        title: "Carnot's theorem",
        markdown: md`**Carnot's theorem.**

1. No engine working between two given reservoirs can be more efficient than a reversible (Carnot) engine working between the same reservoirs.
2. All reversible engines working between the same two reservoirs have the same efficiency, whatever their working substance.

**Proof of part 1 (from the second law).** Suppose some engine I had a higher efficiency than a reversible engine R between the same reservoirs. Let both absorb the same heat $Q_H$ per cycle; then $W_I > W_R$. Because R is reversible, we can run it backwards as a refrigerator: supplied with work $W_R$, it takes $Q_H - W_R$ from the cold reservoir and delivers $Q_H$ to the hot one. Let engine I drive it.

- The hot reservoir gives $Q_H$ to I and receives $Q_H$ back from R: no net change.
- The combination delivers net work $W_I - W_R > 0$.
- The cold reservoir receives $Q_H - W_I$ from I and gives $Q_H - W_R$ to R: it loses $W_I - W_R$ net.

The only result is that heat from a single reservoir (the cold one) has been turned completely into work, which the Kelvin–Planck statement forbids. So engine I cannot exist.

**Part 2** follows by applying part 1 twice: if both engines are reversible, neither can beat the other, so their efficiencies are equal. That is why the ideal-gas result $1 - T_C/T_H$ holds for every reversible engine, whatever it uses.

**Consequences.**

- For **any** reversible engine, $Q_C/Q_H = T_C/T_H$. Kelvin used this to define an absolute temperature scale that does not depend on any substance.
- For an irreversible engine between the same reservoirs, $\eta < 1 - T_C/T_H$, so $Q_C/Q_H > T_C/T_H$.
- A claimed engine with $\eta > 1 - T_C/T_H$ is impossible, even if it conserves energy.`,
      },
      {
        kind: "concept",
        id: "refrigerator-and-series",
        title: "Carnot refrigerators and engines in series",
        markdown: md`**Carnot refrigerator.** Every step of the Carnot cycle is reversible, so the whole cycle can be run backwards: the gas absorbs $Q_C$ at $T_C$, work $W$ is done on it, and it rejects $Q_H$ at $T_H$, with $Q_C/Q_H = T_C/T_H$ still. Its coefficient of performance is

$$\beta = \frac{Q_C}{W} = \frac{Q_C}{Q_H - Q_C} = \frac{T_C}{T_H - T_C}.$$

This is the largest possible COP of any refrigerator between those temperatures. It gets large when the two temperatures are close, and falls towards zero as $T_C \to 0$: cooling things near absolute zero is very expensive. The heating COP of a Carnot heat pump is $T_H/(T_H - T_C) = 1 + \beta$.

**Engines in series.** Let engine A work between $T_1$ and $T_2$, and engine B take all the heat A rejects at $T_2$ and work between $T_2$ and $T_3$ (with $T_1 > T_2 > T_3$). Using $Q \propto T$ for reversible engines:

- **Overall efficiency** $= 1 - T_3/T_1$, the same as a single Carnot engine between $T_1$ and $T_3$.
- **Equal efficiencies:** $1 - T_2/T_1 = 1 - T_3/T_2$ gives $T_2 = \sqrt{T_1T_3}$ (geometric mean).
- **Equal work outputs:** $W_A = Q_1(T_1 - T_2)/T_1$ and $W_B = Q_1(T_2 - T_3)/T_1$, so $T_2 = (T_1 + T_3)/2$ (arithmetic mean).`,
      },
      {
        kind: "example",
        id: "example-carnot-refrigerator",
        title: "Worked example: the best possible freezer",
        problem: md`A freezer compartment is kept at $-13^\circ\text{C}$ in a kitchen at $39^\circ\text{C}$ on a summer afternoon. (a) What is the largest possible coefficient of performance of the freezer? (b) At this COP, how much electrical work is needed to remove $1000\ \text{J}$ of heat from the compartment, and how much heat reaches the kitchen?`,
        solution: md`Convert to kelvin: $T_C = 273 - 13 = 260\ \text{K}$ and $T_H = 273 + 39 = 312\ \text{K}$.

**(a)** The best possible refrigerator is a Carnot refrigerator:

$$\beta = \frac{T_C}{T_H - T_C} = \frac{260}{312 - 260} = \frac{260}{52} = 5.$$

**(b)** Work: $W = Q_C/\beta = 1000/5 = 200\ \text{J}$. Heat to the kitchen: $Q_H = Q_C + W = 1200\ \text{J}$.

Check: $Q_C/Q_H = 1000/1200 = 260/312$. ✓

A real freezer has a COP well below 5. On a hotter day, $T_H - T_C$ is larger, so even the ideal COP falls and the compressor runs longer.`,
      },
      {
        kind: "check",
        id: "check-kelvin",
        title: "Quick check",
        prompt: md`What is the efficiency of a Carnot engine working between $100^\circ\text{C}$ and $0^\circ\text{C}$?`,
        options: [
          { id: "A", text: md`$26.8\%$` },
          { id: "B", text: md`$100\%$` },
          { id: "C", text: md`$73.2\%$` },
          { id: "D", text: md`$36.6\%$` },
        ],
        correctOptionId: "A",
        explanation: md`Use kelvin: $T_H = 373\ \text{K}$, $T_C = 273\ \text{K}$, so $\eta = 1 - 273/373 = 100/373 \approx 26.8\%$. Putting Celsius values into the formula gives $1 - 0/100 = 100\%$, which is impossible. $73.2\%$ is $T_C/T_H$, and $36.6\%$ is $(T_H - T_C)/T_C$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Carnot cycle: isothermal expansion at $T_H$, adiabatic expansion, isothermal compression at $T_C$, adiabatic compression. All steps reversible.
- The adiabats give $V_2/V_1 = V_3/V_4$, so $Q_C/Q_H = T_C/T_H$ and $\eta = 1 - T_C/T_H$ (kelvin only).
- The adiabatic works cancel; net work $= Q_H - Q_C =$ enclosed area.
- Carnot's theorem: no engine beats a reversible one between the same reservoirs, and all reversible engines share the same efficiency, independent of the working substance.
- Lowering $T_C$ improves $\eta$ more than raising $T_H$ by the same amount.
- Carnot refrigerator: $\beta = T_C/(T_H - T_C)$. Engines in series: overall $1 - T_3/T_1$; equal efficiencies at $\sqrt{T_1T_3}$, equal work at $(T_1 + T_3)/2$.`,
      },
    ],
  },
  notes: md`## Carnot engine

### The cycle (n moles of ideal gas)
1. $1 \to 2$: isothermal expansion at $T_H$; absorbs $Q_H = nRT_H\ln(V_2/V_1)$.
2. $2 \to 3$: adiabatic expansion $T_H \to T_C$; work by gas $nC_v(T_H - T_C)$.
3. $3 \to 4$: isothermal compression at $T_C$; rejects $Q_C = nRT_C\ln(V_3/V_4)$.
4. $4 \to 1$: adiabatic compression $T_C \to T_H$; work by gas $-nC_v(T_H - T_C)$.

Heat is exchanged only at the reservoir temperatures, so there is no heat flow across a finite temperature difference: the cycle is reversible.

### Efficiency
Adiabats: $T_HV_2^{\gamma-1} = T_CV_3^{\gamma-1}$ and $T_HV_1^{\gamma-1} = T_CV_4^{\gamma-1}$, so $V_2/V_1 = V_3/V_4$. Hence
$$\frac{Q_C}{Q_H} = \frac{T_C}{T_H}, \qquad \eta = 1 - \frac{T_C}{T_H}$$
- Kelvin temperatures only.
- Independent of the working substance, $\gamma$ and the volumes.
- $\eta = 1$ only if $T_C = 0\ \text{K}$ (unattainable).
- Lowering $T_C$ by $\Delta T$ increases $\eta$ by $\Delta T/T_H$; raising $T_H$ by $\Delta T$ increases it by less.

### Carnot's theorem
1. No engine between two reservoirs is more efficient than a reversible engine between them.
2. All reversible engines between the same reservoirs have equal efficiency.

Proof: a "better" engine driving a reversed Carnot engine would turn heat from one reservoir entirely into work, violating Kelvin–Planck. For an irreversible engine, $Q_C/Q_H > T_C/T_H$.

### Carnot refrigerator and heat pump
$$\beta = \frac{T_C}{T_H - T_C}, \qquad \text{COP}_{\text{hp}} = \frac{T_H}{T_H - T_C} = 1 + \beta$$

### Engines in series ($T_1 > T_2 > T_3$)
- Overall efficiency: $1 - T_3/T_1$.
- Equal efficiencies: $T_2 = \sqrt{T_1T_3}$.
- Equal work: $T_2 = (T_1 + T_3)/2$.

### Common mistakes
- Using degrees Celsius in $1 - T_C/T_H$.
- Writing $\eta = T_C/T_H$ or $\beta = T_H/(T_H - T_C)$ for a refrigerator.
- Forgetting that the adiabatic steps do work (they cancel only over the full cycle).
- Mixing up the two series conditions (geometric mean for equal efficiency, arithmetic mean for equal work).
- Accepting a claimed efficiency above the Carnot limit.`,
  practice: [
    {
      key: "thermodynamics-carnot-p1",
      subtopic: "efficiency",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A Carnot engine has an efficiency of $40\%$ and its sink is at $27^\circ\text{C}$. What is the temperature of its source?`,
      options: [
        { id: "A", text: md`$500\ \text{K}$` },
        { id: "B", text: md`$750\ \text{K}$` },
        { id: "C", text: md`$420\ \text{K}$` },
        { id: "D", text: md`$318\ \text{K}$` },
      ],
      correct: "A",
      hints: [
        md`Convert the sink temperature to kelvin first.`,
        md`$\eta = 1 - T_C/T_H$, so $T_H = T_C/(1 - \eta)$.`,
      ],
      solution: md`$T_C = 27 + 273 = 300\ \text{K}$. From $\eta = 1 - T_C/T_H$,

$$T_H = \frac{T_C}{1 - \eta} = \frac{300}{1 - 0.40} = \frac{300}{0.60} = 500\ \text{K}\ (= 227^\circ\text{C}).$$`,
      commonMistakes: [
        md`Choosing $750\ \text{K}$: using $T_H = T_C/\eta$.`,
        md`Choosing $420\ \text{K}$: using $T_H = T_C(1 + \eta)$.`,
        md`Choosing $318\ \text{K}$: working in Celsius ($27/0.6 = 45^\circ\text{C}$) and converting at the end.`,
      ],
    },
    {
      key: "thermodynamics-carnot-p2",
      subtopic: "refrigerator-and-series",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A Carnot refrigerator keeps its cold space at $-23^\circ\text{C}$ in surroundings at $27^\circ\text{C}$. What is its coefficient of performance $\beta = Q_C/W$?`,
      options: [
        { id: "A", text: md`$5$` },
        { id: "B", text: md`$6$` },
        { id: "C", text: md`$0.83$` },
        { id: "D", text: md`$0.17$` },
      ],
      correct: "A",
      hints: [
        md`Convert both temperatures to kelvin: $250\ \text{K}$ and $300\ \text{K}$.`,
        md`For a Carnot refrigerator, $\beta = T_C/(T_H - T_C)$.`,
      ],
      solution: md`$T_C = 250\ \text{K}$ and $T_H = 300\ \text{K}$. For a Carnot refrigerator, $Q_C/Q_H = T_C/T_H$, so

$$\beta = \frac{Q_C}{Q_H - Q_C} = \frac{T_C}{T_H - T_C} = \frac{250}{50} = 5.$$`,
      commonMistakes: [
        md`Choosing $6$: that is $T_H/(T_H - T_C)$, the heating COP of a Carnot heat pump.`,
        md`Choosing $0.83$: that is $T_C/T_H$, not a coefficient of performance.`,
        md`Choosing $0.17$: that is the efficiency of a Carnot engine between the same temperatures.`,
      ],
    },
    {
      key: "thermodynamics-carnot-p3",
      subtopic: "refrigerator-and-series",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 600,
      unit: "K",
      stem: md`Two Carnot engines A and B work in series. Engine A absorbs heat from a reservoir at $900\ \text{K}$ and rejects heat to a reservoir at temperature $T$. Engine B absorbs all the heat rejected by A, from that same reservoir, and rejects heat to a reservoir at $400\ \text{K}$. If the two engines have **equal efficiencies**, find $T$ in kelvin.`,
      hints: [
        md`Write the two efficiencies: $1 - T/900$ and $1 - 400/T$.`,
        md`Setting them equal gives $T^2 = 900 \times 400$.`,
      ],
      solution: md`Equal efficiencies:

$$1 - \frac{T}{900} = 1 - \frac{400}{T} \quad\Rightarrow\quad T^2 = 900 \times 400 = 360\,000 \quad\Rightarrow\quad T = 600\ \text{K}.$$

Check: $\eta_A = 1 - 600/900 = \tfrac13$ and $\eta_B = 1 - 400/600 = \tfrac13$. ✓ The overall efficiency is $1 - 400/900 = \tfrac59$, the same as a single Carnot engine between $900\ \text{K}$ and $400\ \text{K}$.`,
      commonMistakes: [
        md`Answering $650\ \text{K}$: that is the arithmetic mean, which gives equal **work**, not equal efficiency.`,
        md`Setting $T/900 = T/400$ or otherwise mixing up which temperature is the source of each engine.`,
      ],
    },
    {
      key: "thermodynamics-carnot-p4",
      subtopic: "cycle",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`One mole of a monatomic ideal gas is the working substance of a Carnot engine operating between $500\ \text{K}$ and $300\ \text{K}$. In each cycle the gas absorbs $2.0\ \text{kJ}$ of heat during the isothermal expansion. How much work does the gas do during the **adiabatic expansion** step? Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$.`,
      options: [
        { id: "A", text: md`$2493\ \text{J}$` },
        { id: "B", text: md`$800\ \text{J}$` },
        { id: "C", text: md`$1662\ \text{J}$` },
        { id: "D", text: md`$4155\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`No heat flows in an adiabatic step, so the work done by the gas equals the fall in its internal energy.`,
        md`$W = nC_v(T_H - T_C)$ with $C_v = \tfrac32 R$. The $2.0\ \text{kJ}$ is not needed.`,
      ],
      solution: md`In the adiabatic expansion $Q = 0$, so by the first law $W = -\Delta U = nC_v(T_H - T_C)$:

$$W = 1 \times \tfrac32 \times 8.31 \times (500 - 300) = 2493\ \text{J}.$$

This is larger than the net work per cycle, $W_{\text{net}} = \eta Q_H = (1 - 300/500)(2000) = 800\ \text{J}$. The adiabatic compression takes back exactly $2493\ \text{J}$, so the two adiabatic steps cancel over the cycle.`,
      commonMistakes: [
        md`Choosing $800\ \text{J}$: that is the net work of the whole cycle, not the work in one step.`,
        md`Choosing $1662\ \text{J}$: using $nR\,\Delta T$ instead of $nC_v\,\Delta T$.`,
        md`Choosing $4155\ \text{J}$: using $C_p = \tfrac52 R$ instead of $C_v$.`,
      ],
    },
    {
      key: "thermodynamics-carnot-p5",
      subtopic: "carnot-theorem",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`Which of the following statements about Carnot engines is/are correct?`,
      options: [
        { id: "A", text: "The efficiency of a Carnot engine does not depend on the working substance." },
        { id: "B", text: "For fixed source and sink temperatures, lowering the sink temperature by a given amount raises the efficiency more than raising the source temperature by the same amount." },
        { id: "C", text: "The work done by the gas in the adiabatic expansion equals, in magnitude, the work done on the gas in the adiabatic compression." },
        { id: "D", text: md`A Carnot engine working between $400\ \text{K}$ and $300\ \text{K}$ can reach $30\%$ efficiency if a gas with a larger $\gamma$ is used as the working substance.` },
      ],
      correct: ["A", "B", "C"],
      hints: [
        md`In the derivation of $\eta = 1 - T_C/T_H$, $\gamma$ cancels out. What does that tell you about A and D?`,
        md`For B, compare $\Delta\eta = \Delta T/T_H$ (lowering the sink) with $\Delta\eta = T_C\,\Delta T/[T_H(T_H + \Delta T)]$ (raising the source).`,
      ],
      solution: md`- **A — correct.** $\eta = 1 - T_C/T_H$ depends only on the reservoir temperatures (Carnot's theorem, part 2).
- **B — correct.** Lowering the sink by $\Delta T$: $\Delta\eta = \Delta T/T_H$. Raising the source by $\Delta T$: $\Delta\eta = \dfrac{T_C}{T_H} - \dfrac{T_C}{T_H + \Delta T} = \dfrac{T_C\,\Delta T}{T_H(T_H + \Delta T)}$, which is smaller because $T_C < T_H + \Delta T$.
- **C — correct.** Both adiabatic steps run between the same two temperatures, so the work in each has magnitude $nC_v(T_H - T_C)$; they cancel over the cycle.
- **D — incorrect.** The maximum efficiency between $400\ \text{K}$ and $300\ \text{K}$ is $1 - 300/400 = 25\%$, for any working substance. $30\%$ would violate the second law.`,
      commonMistakes: [
        "Marking D: thinking the working substance can raise the efficiency of a reversible engine.",
        "Leaving out C: assuming adiabatic steps do no work because no heat flows.",
      ],
    },
  ],
};
