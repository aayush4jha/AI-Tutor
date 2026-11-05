import { md, type TopicContent } from "../../../types";

export const workDoneInThermodynamicProcesses: TopicContent = {
  slug: "work-done-in-thermodynamic-processes",
  name: "Work done in thermodynamic processes",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "work done on compressing a gas (Unit 9)",
    jee_advanced: "(implied by) First law of thermodynamics and its applications (only for ideal gases)",
  },
  prerequisites: ["first-law-of-thermodynamics", "isothermal-and-adiabatic-processes"],
  subtopics: [
    { slug: "work-as-area", name: "Work as the area under the P–V curve" },
    { slug: "standard-processes", name: "Isobaric, isochoric, isothermal and adiabatic work" },
    { slug: "polytropic", name: "Polytropic processes" },
    { slug: "cyclic", name: "Cyclic processes" },
  ],
  objectives: [
    "Derive W = ∫P dV for a quasi-static process and interpret it as the signed area under the P–V curve.",
    "Calculate the work done by or on an ideal gas in isochoric, isobaric, isothermal, adiabatic and polytropic processes.",
    "Compute the molar heat capacity of an ideal gas in a polytropic process and explain why it can be negative.",
    "Find the net work and net heat in a cyclic process from the enclosed area and the sense in which the cycle is traversed.",
  ],
  misconceptions: [
    "Treating work as a property of the state. Work depends on the path: two processes between the same end states can do very different amounts of work.",
    "Using the clockwise-is-positive rule on a V–P, P–T or V–T diagram. The rule holds only on a P–V diagram with V on the horizontal axis.",
    "Using W = nRT ln(V2/V1) for an adiabatic process, or W = PΔV when the pressure changes. Each formula holds only for its own process.",
    "Mixing up work done by the gas and work done on the gas. In a compression the gas does negative work; the agent compressing it does positive work of the same size.",
  ],
  keyFormulas: [
    { latex: String.raw`W = \int_{V_1}^{V_2} P\,dV`, description: "Work done by the gas in a quasi-static process (area under the P–V curve)" },
    { latex: String.raw`W_{\text{iso}} = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{P_1}{P_2}`, description: "Isothermal process, ideal gas" },
    { latex: String.raw`W_{\text{adia}} = \frac{P_1V_1 - P_2V_2}{\gamma - 1} = \frac{nR(T_1 - T_2)}{\gamma - 1}`, description: "Reversible adiabatic process, ideal gas" },
    { latex: String.raw`W = P\,\Delta V = nR\,\Delta T`, description: "Isobaric process (ideal gas for the second form)" },
    { latex: String.raw`W = \frac{nR(T_1 - T_2)}{x - 1}, \quad C = C_v + \frac{R}{1 - x}`, description: "Polytropic process PV^x = constant: work and molar heat capacity" },
    { latex: String.raw`W_{\text{cycle}} = Q_{\text{net}} = \pm\,\text{(enclosed area)}`, description: "Cyclic process: + for clockwise on a P–V diagram" },
  ],
  lesson: {
    title: "Work Done in Thermodynamic Processes",
    overview: md`Every heat engine, from the steam locomotive to the diesel engine of a truck on a national highway, turns heat into work by letting a gas push a piston. To use the first law, $\Delta Q = \Delta U + \Delta W$, we must be able to calculate that work. In this lesson you will derive $W = \int P\,dV$, see why it is the area under the P–V curve, work out the standard results for isobaric, isochoric, isothermal, adiabatic and polytropic processes, and learn to read the net work of a cycle straight off its diagram.`,
    sections: [
      {
        kind: "concept",
        id: "work-as-area",
        title: "Work as the area under the P–V curve",
        markdown: md`Consider a gas in a cylinder closed by a piston of area $A$. If the gas pressure is $P$, it pushes on the piston with force $F = PA$. When the piston moves out by a small distance $dx$, the gas does work

$$dW = F\,dx = PA\,dx = P\,dV,$$

since $A\,dx = dV$ is the small increase in volume. Adding up these small pieces,

$$W = \int_{V_1}^{V_2} P\,dV.$$

**Conditions.** The gas must have a single, well-defined pressure at every instant, so the process must be **quasi-static** (slow enough that the gas passes through equilibrium states). For a sudden process against a constant external pressure, use the external pressure instead: $W = P_{\text{ext}}(V_2 - V_1)$.

**Sign convention** (used throughout this chapter): $W$ is the work done **by** the gas.

- Expansion ($dV > 0$): $W > 0$, the gas does work on the surroundings.
- Compression ($dV < 0$): $W < 0$. The work done **on** the gas by the agent compressing it is $-W > 0$.
- No volume change: $W = 0$, whatever happens to the pressure.

**Geometric meaning.** On a P–V diagram (volume on the horizontal axis), $\int P\,dV$ is the **area under the curve** between $V_1$ and $V_2$, counted positive for a process moving to the right and negative for one moving to the left.

**Work depends on the path.** Take a gas from state 1 $(P_1, V_1)$ to state 2 $(P_2, V_2)$ with $P_1 > P_2$ and $V_2 > V_1$. Path (i): expand at constant pressure $P_1$, then cool at constant volume. Path (ii): cool at constant volume first, then expand at constant pressure $P_2$. The areas are $P_1(V_2 - V_1)$ and $P_2(V_2 - V_1)$, which differ. The change in internal energy is the same for both paths (it depends only on the end states), so by the first law the heat absorbed differs too. Work and heat are **path functions**; internal energy is a **state function**.`,
      },
      {
        kind: "concept",
        id: "standard-processes",
        title: "Work in the standard processes",
        markdown: md`For $n$ moles of an ideal gas, $PV = nRT$. Evaluating $\int P\,dV$ for each standard process:

**Isochoric** ($V$ constant): $dV = 0$, so $W = 0$. All heat supplied goes into internal energy.

**Isobaric** ($P$ constant): the pressure comes out of the integral,

$$W = P(V_2 - V_1) = nR(T_2 - T_1).$$

**Isothermal** ($T$ constant, ideal gas): $P = nRT/V$, so

$$W = nRT\int_{V_1}^{V_2}\frac{dV}{V} = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{P_1}{P_2}.$$

The second form uses $P_1V_1 = P_2V_2$. Since $\Delta U = 0$, the heat absorbed equals this work.

**Reversible adiabatic** ($PV^\gamma = K$): $P = KV^{-\gamma}$, so

$$W = K\int_{V_1}^{V_2} V^{-\gamma}\,dV = \frac{K V_2^{1-\gamma} - K V_1^{1-\gamma}}{1 - \gamma} = \frac{P_1V_1 - P_2V_2}{\gamma - 1} = \frac{nR(T_1 - T_2)}{\gamma - 1}.$$

Here we used $KV^{1-\gamma} = PV^\gamma V^{1-\gamma} = PV$. No heat flows, so $W = -\Delta U = nC_v(T_1 - T_2)$; the two forms agree because $C_v = R/(\gamma - 1)$.

**Free expansion** into a vacuum: nothing resists the gas, so $W = 0$ even though the volume grows.

**Work done on compressing a gas.** To compress a gas, an external agent must do work $W_{\text{on}} = -W = -\int P\,dV$ on it. Compressing the same gas between the same two volumes takes **more** work adiabatically than isothermally: the gas heats up as it is squeezed, so its pressure rises faster ($P \propto V^{-\gamma}$ instead of $V^{-1}$) and the area under the curve is larger.

| Process | Work done by the gas |
|---|---|
| Isochoric | $0$ |
| Isobaric | $P\,\Delta V = nR\,\Delta T$ |
| Isothermal | $nRT\ln(V_2/V_1)$ |
| Adiabatic | $(P_1V_1 - P_2V_2)/(\gamma - 1)$ |
| Against constant $P_{\text{ext}}$ | $P_{\text{ext}}\,\Delta V$ |`,
      },
      {
        kind: "example",
        id: "example-compression",
        title: "Worked example: isothermal versus adiabatic compression",
        problem: md`One mole of a diatomic ideal gas ($\gamma = 1.4$) at $300\ \text{K}$ is compressed slowly to half its volume. Find the work done **on** the gas (a) if the compression is isothermal and (b) if it is adiabatic. Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$, $\ln 2 = 0.693$ and $2^{0.4} = 1.32$.`,
        solution: md`**(a) Isothermal.** The work done by the gas is

$$W = nRT\ln\frac{V_2}{V_1} = (1)(8.31)(300)\ln\frac{1}{2} = -8.31 \times 300 \times 0.693 \approx -1728\ \text{J}.$$

The work done on the gas is $+1728\ \text{J} \approx 1.73\ \text{kJ}$.

**(b) Adiabatic.** First find the final temperature from $TV^{\gamma - 1} = \text{constant}$:

$$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1} = 300 \times 2^{0.4} = 300 \times 1.32 = 396\ \text{K}.$$

The work done by the gas is

$$W = \frac{nR(T_1 - T_2)}{\gamma - 1} = \frac{8.31 \times (300 - 396)}{0.4} \approx -1994\ \text{J},$$

so the work done on the gas is about $1.99\ \text{kJ}$. (Check: $W_{\text{on}} = \Delta U = nC_v\Delta T = 2.5 \times 8.31 \times 96 \approx 1994\ \text{J}$.)

The adiabatic compression needs about 15% more work. In the graph below (pressure and volume as fractions of their starting values), the adiabat rises more steeply than the isotherm as the volume falls, so the area beneath it is larger.`,
        plot: {
          title: "Compression from V1 to V1/2: isotherm and adiabat (γ = 1.4)",
          xLabel: "V / V1",
          yLabel: "P / P1",
          xDomain: [0.4, 1.1],
          yDomain: [0, 3],
          series: [
            { label: "isothermal: P ∝ 1/V", expr: "1/x", from: 0.5, to: 1 },
            { label: "adiabatic: P ∝ V^(-1.4)", expr: "x^(-1.4)", from: 0.5, to: 1, dashed: true },
          ],
          annotations: [
            { x: 0.5, y: 2, text: "isothermal end: 2P1" },
            { x: 0.5, y: 2.64, text: "adiabatic end: 2.64P1" },
          ],
        },
      },
      {
        kind: "concept",
        id: "polytropic",
        title: "Polytropic processes",
        markdown: md`Many real compressions and expansions lie between isothermal and adiabatic. They are modelled by a **polytropic process**

$$PV^x = \text{constant},$$

where the index $x$ is a constant. (Books often call it $n$; we use $x$ to avoid confusion with the number of moles $n$.) The standard processes are special cases: $x = 0$ isobaric, $x = 1$ isothermal, $x = \gamma$ adiabatic, and $x \to \infty$ isochoric.

**Work.** Exactly as for the adiabatic case, with $\gamma$ replaced by $x$ (for $x \neq 1$):

$$W = \frac{P_1V_1 - P_2V_2}{x - 1} = \frac{nR(T_1 - T_2)}{x - 1} = \frac{nR\,\Delta T}{1 - x}.$$

**Molar heat capacity.** By the first law, $Q = \Delta U + W = nC_v\,\Delta T + \dfrac{nR\,\Delta T}{1 - x}$. Dividing by $n\,\Delta T$,

$$C = \frac{Q}{n\,\Delta T} = C_v + \frac{R}{1 - x}.$$

Check the special cases: $x = 0$ gives $C_v + R = C_p$; $x = \gamma$ gives $C_v - C_v = 0$ (no heat, as an adiabatic process should); $x \to \infty$ gives $C_v$; and $x \to 1$ makes $C$ infinite (heat flows with no temperature change).

**Negative heat capacity.** For $1 < x < \gamma$, the term $R/(1 - x)$ is negative and larger in size than $C_v$, so $C < 0$. In such an expansion the gas absorbs heat and yet cools, because it does more work than the heat it takes in. This is allowed by the first law: the extra work comes out of the internal energy.

**Temperature along the process.** Using $PV = nRT$, $PV^x = \text{constant}$ is the same as $TV^{x - 1} = \text{constant}$. For $x > 1$, compression heats the gas; for $x < 1$, compression cools it.`,
      },
      {
        kind: "concept",
        id: "cyclic",
        title: "Cyclic processes",
        markdown: md`In a **cyclic process** the gas returns to its initial state. Internal energy is a state function, so over a complete cycle

$$\Delta U = 0 \quad\Rightarrow\quad Q_{\text{net}} = W_{\text{net}}.$$

On a P–V diagram (volume on the horizontal axis), the net work is the **area enclosed by the loop**:

- On the expansion part of the loop the gas does positive work equal to the area under that branch; on the compression part it does negative work equal to the area under the other branch. The difference is the enclosed area.
- **Clockwise** loop: the expansion happens at the higher pressure, so $W_{\text{net}} > 0$. The gas absorbs net heat and delivers net work. This is how a **heat engine** runs.
- **Anticlockwise** loop: $W_{\text{net}} < 0$. Net work is done on the gas and it rejects net heat. This is how a **refrigerator** runs.

**Warning about other diagrams.** The clockwise rule is tied to the P–V axes. On a V–P diagram (axes swapped) the rule reverses, and on P–T or V–T diagrams the enclosed area is not the work at all. In those cases, identify each leg (isobaric, isochoric, isothermal and so on), compute its work with the formulas above, and add.

**Strategy for any cycle.**

1. Find the pressure, volume and temperature at every corner, using $PV = nRT$.
2. Compute $W$ and $\Delta U = nC_v\,\Delta T$ for each leg; then $Q = \Delta U + W$ for each leg.
3. Check: the $\Delta U$ values add to zero, and the $Q$ values add to the net work.`,
      },
      {
        kind: "example",
        id: "example-triangle-cycle",
        title: "Worked example: a triangular cycle",
        problem: md`An ideal gas is taken around the cycle $A \to B \to C \to A$, where on a P–V diagram $A = (2 \times 10^{-3}\ \text{m}^3,\ 1 \times 10^5\ \text{Pa})$, $B = (6 \times 10^{-3}\ \text{m}^3,\ 1 \times 10^5\ \text{Pa})$ and $C = (2 \times 10^{-3}\ \text{m}^3,\ 3 \times 10^5\ \text{Pa})$. Leg $BC$ is a straight line on the P–V diagram. Find the work done by the gas in each leg and in the whole cycle, and the net heat absorbed.`,
        solution: md`**Leg AB** (isobaric expansion at $1 \times 10^5\ \text{Pa}$):

$$W_{AB} = P\,\Delta V = (1 \times 10^5)(6 - 2) \times 10^{-3} = +400\ \text{J}.$$

**Leg BC** (straight line, volume falls from $6$ to $2 \times 10^{-3}\ \text{m}^3$ while pressure rises from $1$ to $3 \times 10^5\ \text{Pa}$). The area under a straight line is a trapezium, average pressure times change in volume:

$$W_{BC} = \frac{(1 + 3) \times 10^5}{2} \times (2 - 6) \times 10^{-3} = 2 \times 10^5 \times (-4 \times 10^{-3}) = -800\ \text{J}.$$

**Leg CA** (isochoric at $2 \times 10^{-3}\ \text{m}^3$): $W_{CA} = 0$.

**Whole cycle:**

$$W_{\text{net}} = 400 - 800 + 0 = -400\ \text{J}.$$

Check with the enclosed area: the triangle has base $4 \times 10^{-3}\ \text{m}^3$ and height $2 \times 10^5\ \text{Pa}$, so its area is $\tfrac12 \times 4 \times 10^{-3} \times 2 \times 10^5 = 400\ \text{J}$. The path runs right along the bottom, then up and to the left, then down: **anticlockwise**, so the net work is negative. ✓

Since $\Delta U = 0$ over the cycle, the net heat absorbed is $Q_{\text{net}} = W_{\text{net}} = -400\ \text{J}$: the gas **rejects** $400\ \text{J}$ of heat per cycle, and $400\ \text{J}$ of net work is done on it.`,
      },
      {
        kind: "check",
        id: "check-path-dependence",
        title: "Quick check",
        prompt: md`An ideal gas goes from state 1 $(P_1, V_1)$ to state 2 $(P_2, V_2)$, where $P_1 > P_2$ and $V_2 > V_1$. Path (i): expand at constant pressure $P_1$ to $V_2$, then cool at constant volume to $P_2$. Path (ii): cool at constant volume to $P_2$, then expand at constant pressure $P_2$ to $V_2$. Which statement is correct?`,
        options: [
          { id: "A", text: "Both paths involve the same work and the same heat, because the end states are the same." },
          { id: "B", text: "Path (i) involves more work and more heat absorbed; the change in internal energy is the same for both." },
          { id: "C", text: "Path (ii) involves more work, because the gas expands at the lower pressure." },
          { id: "D", text: "Path (i) involves more work, but less heat absorbed, so that the totals balance." },
        ],
        correctOptionId: "B",
        explanation: md`The work is the area under each path: $P_1(V_2 - V_1)$ for path (i) and $P_2(V_2 - V_1)$ for path (ii). Since $P_1 > P_2$, path (i) does more work. $\Delta U$ depends only on the end states, so it is the same for both, and $Q = \Delta U + W$ is larger for path (i) by exactly the extra work. Work and heat are path functions; only $\Delta U$ is fixed by the end states.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $W = \int P\,dV$ is the work done **by** the gas: the signed area under the P–V curve. Work done **on** the gas is $-W$.
- Work and heat depend on the path; $\Delta U$ depends only on the end states.
- Isochoric $0$; isobaric $P\,\Delta V = nR\,\Delta T$; isothermal $nRT\ln(V_2/V_1)$; adiabatic $(P_1V_1 - P_2V_2)/(\gamma - 1)$; free expansion $0$.
- Compressing a gas to a given volume takes more work adiabatically than isothermally.
- Polytropic $PV^x = \text{constant}$: $W = nR(T_1 - T_2)/(x - 1)$ and $C = C_v + R/(1 - x)$, negative for $1 < x < \gamma$.
- Cycle: $\Delta U = 0$, $Q_{\text{net}} = W_{\text{net}} =$ enclosed area, positive for a clockwise loop on a P–V diagram. On other diagrams, add the work leg by leg.`,
      },
    ],
  },
  notes: md`## Work done in thermodynamic processes

### Definition and sign
For a quasi-static process,
$$W = \int_{V_1}^{V_2} P\,dV$$
is the work done **by** the gas (positive in expansion, negative in compression). The work done **on** the gas is $-W$. On a P–V diagram, $W$ is the area under the curve, positive when moving to larger volume. Against a constant external pressure, $W = P_{\text{ext}}\,\Delta V$.

### Standard results (n moles of ideal gas)
| Process | $W$ (by gas) | $Q$ |
|---|---|---|
| Isochoric | $0$ | $nC_v\,\Delta T$ |
| Isobaric | $P\,\Delta V = nR\,\Delta T$ | $nC_p\,\Delta T$ |
| Isothermal | $nRT\ln(V_2/V_1)$ | $= W$ |
| Adiabatic | $\dfrac{P_1V_1 - P_2V_2}{\gamma - 1} = \dfrac{nR(T_1 - T_2)}{\gamma - 1}$ | $0$ |
| Free expansion | $0$ | $0$ |

For an isothermal process, $\ln(V_2/V_1) = \ln(P_1/P_2)$.

### Polytropic process $PV^x = \text{constant}$
$$W = \frac{nR(T_1 - T_2)}{x - 1}, \qquad C = C_v + \frac{R}{1 - x}$$
Special cases: $x = 0$ gives $C_p$, $x = 1$ isothermal ($C$ infinite), $x = \gamma$ gives $0$, $x \to \infty$ gives $C_v$. For $1 < x < \gamma$, $C < 0$: the gas absorbs heat but cools. Also $TV^{x-1} = \text{constant}$.

### Compressing a gas
Work needed to compress between the same two volumes: adiabatic > isothermal, because the adiabat $P \propto V^{-\gamma}$ is steeper than the isotherm $P \propto V^{-1}$.

### Cyclic processes
$\Delta U = 0$, so $Q_{\text{net}} = W_{\text{net}} =$ area enclosed on the P–V diagram.
- Clockwise (V horizontal, P vertical): $W > 0$, heat engine.
- Anticlockwise: $W < 0$, refrigerator.
- On P–T, V–T or V–P diagrams the rule does not apply directly: compute each leg.

### Common mistakes
- Using $P\,\Delta V$ when the pressure is changing.
- Using the isothermal formula for an adiabatic process.
- Forgetting the minus sign for compression, or answering "work by gas" when "work on gas" was asked.
- Applying the clockwise rule to a V–T or P–T diagram.
- Taking $\ln(V_1/V_2)$ instead of $\ln(V_2/V_1)$.`,
  practice: [
    {
      key: "thermodynamics-work-done-p1",
      subtopic: "standard-processes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Half a mole of a monatomic ideal gas is heated at constant pressure from $27^\circ\text{C}$ to $127^\circ\text{C}$. How much work does the gas do? Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$.`,
      options: [
        { id: "A", text: md`$415.5\ \text{J}$` },
        { id: "B", text: md`$623.3\ \text{J}$` },
        { id: "C", text: md`$1038.8\ \text{J}$` },
        { id: "D", text: md`$1662\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`At constant pressure, $W = P\,\Delta V$. Rewrite it using $PV = nRT$.`,
        md`$W = nR\,\Delta T$, and a temperature change of $100^\circ\text{C}$ is a change of $100\ \text{K}$.`,
      ],
      solution: md`At constant pressure,

$$W = P(V_2 - V_1) = nR(T_2 - T_1) = 0.5 \times 8.31 \times 100 = 415.5\ \text{J}.$$

(For comparison, $\Delta U = nC_v\,\Delta T = 0.5 \times \tfrac32 \times 8.31 \times 100 \approx 623.3\ \text{J}$ and $Q = nC_p\,\Delta T \approx 1038.8\ \text{J}$; indeed $Q = \Delta U + W$.)`,
      commonMistakes: [
        md`Choosing $623.3\ \text{J}$: that is the change in internal energy, $nC_v\,\Delta T$.`,
        md`Choosing $1038.8\ \text{J}$: that is the heat supplied, $nC_p\,\Delta T$.`,
        md`Choosing $1662\ \text{J}$: that uses $nRT_2$ with $T_2 = 400\ \text{K}$ instead of $nR\,\Delta T$.`,
      ],
    },
    {
      key: "thermodynamics-work-done-p2",
      subtopic: "cyclic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`An ideal gas is taken around a rectangular cycle on a P–V diagram (volume on the horizontal axis). The pressure alternates between $1 \times 10^5\ \text{Pa}$ and $3 \times 10^5\ \text{Pa}$ and the volume between $1\ \text{L}$ and $4\ \text{L}$, and the cycle is traversed **clockwise**. What is the net heat absorbed by the gas in one cycle?`,
      options: [
        { id: "A", text: md`$600\ \text{J}$` },
        { id: "B", text: md`$-600\ \text{J}$` },
        { id: "C", text: md`$900\ \text{J}$` },
        { id: "D", text: "Zero, because the gas returns to its initial state" },
      ],
      correct: "A",
      hints: [
        md`Over a full cycle $\Delta U = 0$, so the net heat equals the net work.`,
        md`Net work $=$ enclosed area $=$ (pressure difference) $\times$ (volume difference), with $1\ \text{L} = 10^{-3}\ \text{m}^3$. Clockwise means positive.`,
      ],
      solution: md`The enclosed area is

$$(3 - 1) \times 10^5\ \text{Pa} \times (4 - 1) \times 10^{-3}\ \text{m}^3 = 2 \times 10^5 \times 3 \times 10^{-3} = 600\ \text{J}.$$

A clockwise loop on a P–V diagram means the gas expands at the higher pressure and is compressed at the lower pressure, so $W_{\text{net}} = +600\ \text{J}$. Over the cycle $\Delta U = 0$, so $Q_{\text{net}} = W_{\text{net}} = +600\ \text{J}$: the gas absorbs $600\ \text{J}$ net.`,
      commonMistakes: [
        "Choosing −600 J: reversing the sign rule (clockwise on a P–V diagram gives positive work).",
        md`Choosing $900\ \text{J}$: counting only the work in the expansion at $3 \times 10^5\ \text{Pa}$ and forgetting the negative work in the compression.`,
        md`Choosing zero: $\Delta U$ is zero over a cycle, but $Q$ and $W$ need not be.`,
      ],
    },
    {
      key: "thermodynamics-work-done-p3",
      subtopic: "standard-processes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 16.04,
      tolerance: 0.08,
      unit: "kJ",
      stem: md`Three moles of an ideal gas at $400\ \text{K}$ are compressed slowly and isothermally from a pressure of $1 \times 10^5\ \text{Pa}$ to $5 \times 10^5\ \text{Pa}$. Find the work done **on** the gas, in kJ, to two decimal places. Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$ and $\ln 5 = 1.609$.`,
      hints: [
        md`For an isothermal process, $W_{\text{by}} = nRT\ln(V_2/V_1) = nRT\ln(P_1/P_2)$.`,
        md`The work done on the gas is $-W_{\text{by}} = nRT\ln(P_2/P_1)$.`,
      ],
      solution: md`For an isothermal process of an ideal gas, $P_1V_1 = P_2V_2$, so $V_2/V_1 = P_1/P_2 = 1/5$. The work done by the gas is

$$W_{\text{by}} = nRT\ln\frac{V_2}{V_1} = 3 \times 8.31 \times 400 \times \ln\frac{1}{5} = -9972 \times 1.609 \approx -16045\ \text{J}.$$

The work done on the gas is therefore

$$W_{\text{on}} = +16045\ \text{J} \approx 16.04\ \text{kJ}.$$`,
      commonMistakes: [
        md`Using $\ln(P_2/P_1)$ in the formula for work done **by** the gas and then reporting a negative answer for work done on it.`,
        md`Using $P\,\Delta V$ with one of the two pressures: the pressure is not constant in an isothermal compression.`,
      ],
    },
    {
      key: "thermodynamics-work-done-p4",
      subtopic: "polytropic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`One mole of a monatomic ideal gas ($C_v = \tfrac32 R$) undergoes a quasi-static process in which $PV^2 = \text{constant}$. What is the molar heat capacity of the gas in this process?`,
      options: [
        { id: "A", text: md`$\tfrac12 R$` },
        { id: "B", text: md`$\tfrac52 R$` },
        { id: "C", text: md`$\tfrac32 R$` },
        { id: "D", text: md`$-R$` },
      ],
      correct: "A",
      hints: [
        md`For $PV^x = \text{constant}$, the work done by $n$ moles is $W = nR\,\Delta T/(1 - x)$.`,
        md`Then $Q = nC_v\,\Delta T + W$, so $C = C_v + R/(1 - x)$ with $x = 2$.`,
      ],
      solution: md`For a polytropic process with index $x$, the work done by the gas is $W = \dfrac{nR\,\Delta T}{1 - x}$. With $x = 2$, $W = -nR\,\Delta T$.

By the first law,

$$Q = \Delta U + W = nC_v\,\Delta T - nR\,\Delta T,$$

so the molar heat capacity is

$$C = \frac{Q}{n\,\Delta T} = C_v + \frac{R}{1 - x} = \tfrac32 R - R = \tfrac12 R.$$

(Physically: along $PV^2 = \text{constant}$, $T \propto 1/V$, so heating the gas means compressing it. The work done on it supplies part of the rise in internal energy, so less heat is needed than at constant volume.)`,
      commonMistakes: [
        md`Choosing $\tfrac52 R$: using $C_v + R/(x - 1)$, a sign error in the work.`,
        md`Choosing $\tfrac32 R$: ignoring the work and treating the heat capacity as $C_v$.`,
        md`Choosing $-R$: taking $Q = W$ and forgetting the change in internal energy.`,
      ],
    },
    {
      key: "thermodynamics-work-done-p5",
      subtopic: "cyclic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 765,
      tolerance: 4,
      unit: "J",
      stem: md`One mole of an ideal gas is taken around a cycle that, on a **V–T** diagram, consists of: $A \to B$, a straight line through the origin from $(V_0, T_0)$ to $(2V_0, 2T_0)$; $B \to C$, at constant volume $2V_0$ down to temperature $T_0$; and $C \to A$, at constant temperature $T_0$ back to $V_0$. With $T_0 = 300\ \text{K}$, find the net work done by the gas in one cycle, in joules, to the nearest integer. Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$ and $\ln 2 = 0.693$.`,
      hints: [
        md`A straight line through the origin on a V–T diagram means $V \propto T$. What kind of process is that?`,
        md`$AB$ is isobaric ($W = R\,\Delta T$), $BC$ is isochoric ($W = 0$), $CA$ is an isothermal compression ($W = RT_0\ln\tfrac12$). Add them.`,
      ],
      solution: md`The clockwise rule does not apply on a V–T diagram, so compute each leg.

**A → B.** $V/T$ is constant, so by $PV = nRT$ the pressure is constant: an isobaric expansion.

$$W_{AB} = nR\,\Delta T = 8.31 \times (600 - 300) = 2493\ \text{J}.$$

**B → C.** Constant volume: $W_{BC} = 0$.

**C → A.** Isothermal compression at $T_0$ from $2V_0$ to $V_0$:

$$W_{CA} = nRT_0\ln\frac{V_0}{2V_0} = -8.31 \times 300 \times 0.693 \approx -1727.6\ \text{J}.$$

**Net work:**

$$W_{\text{net}} = RT_0(1 - \ln 2) = 2493 \times 0.307 \approx 765.4\ \text{J} \approx 765\ \text{J}.$$

The net work is positive: the gas expands at the higher pressure (leg $AB$, at $P = RT_0/V_0$) and is compressed at lower pressures (leg $CA$, from $RT_0/(2V_0)$ up to $RT_0/V_0$).`,
      commonMistakes: [
        md`Answering $2493\ \text{J}$: forgetting the negative work in the isothermal compression.`,
        md`Adding the isothermal work instead of subtracting it ($\approx 4221\ \text{J}$): in $C \to A$ the volume decreases, so the gas does negative work.`,
        "Trying to use the enclosed area on the V–T diagram as the work: area on a V–T diagram is not work.",
      ],
    },
  ],
};
