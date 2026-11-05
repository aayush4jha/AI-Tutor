import { md, type TopicContent } from "../../../types";

export const isothermalAndAdiabaticProcesses: TopicContent = {
  slug: "isothermal-and-adiabatic-processes",
  name: "Isothermal and adiabatic processes",
  difficulty: 4,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "isothermal and adiabatic processes",
    jee_advanced: "Isothermal and adiabatic processes",
  },
  prerequisites: ["first-law-of-thermodynamics"],
  subtopics: [
    { slug: "isothermal", name: "Isothermal processes" },
    { slug: "adiabatic", name: "Reversible adiabatic processes" },
    { slug: "pv-curves", name: "Isotherms and adiabats on the P–V diagram" },
    { slug: "free-expansion", name: "Free expansion" },
  ],
  objectives: [
    md`Apply $PV = \text{constant}$ and the first law ($\Delta U = 0$, $\Delta Q = \Delta W$) to an isothermal process of an ideal gas.`,
    md`Derive $PV^{\gamma} = \text{constant}$ for a reversible adiabatic process and use its $T$–$V$ and $P$–$T$ forms.`,
    "Compare the slopes of isotherms and adiabats on a P–V diagram and predict which process gives the larger final pressure or the larger work.",
    md`Distinguish a reversible adiabatic process from a free expansion, in which $\Delta Q = 0$ but $PV^{\gamma}$ is not constant.`,
  ],
  misconceptions: [
    "Thinking that no heat flows in an isothermal process. Heat flows (it equals the work done); it is the adiabatic process that has no heat flow.",
    "Thinking that the temperature stays constant in an adiabatic process. A gas expanding adiabatically cools, because it does work at the expense of its internal energy.",
    md`Applying $PV^{\gamma} = \text{constant}$ to a free expansion or any other sudden, irreversible process.`,
    md`Putting Celsius temperatures into $TV^{\gamma - 1} = \text{constant}$; the relation needs kelvin.`,
  ],
  keyFormulas: [
    { latex: String.raw`PV = \text{constant}, \quad \Delta U = 0, \quad \Delta Q = \Delta W`, description: "Isothermal process of an ideal gas" },
    { latex: String.raw`W_{\text{iso}} = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{P_1}{P_2}`, description: "Work done by an ideal gas in a reversible isothermal process" },
    { latex: String.raw`PV^{\gamma} = \text{constant}`, description: "Reversible adiabatic process of an ideal gas" },
    { latex: String.raw`TV^{\gamma - 1} = \text{constant}, \quad P^{1 - \gamma}T^{\gamma} = \text{constant}`, description: "Equivalent adiabatic relations (T in kelvin)" },
    { latex: String.raw`W_{\text{adia}} = \frac{P_1V_1 - P_2V_2}{\gamma - 1} = nC_v\,(T_1 - T_2)`, description: "Work done by an ideal gas in a reversible adiabatic process" },
    { latex: String.raw`\left(\frac{dP}{dV}\right)_{\text{adia}} = \gamma\left(\frac{dP}{dV}\right)_{\text{iso}} = -\gamma\,\frac{P}{V}`, description: "Adiabats are γ times steeper than isotherms at the same point" },
  ],
  lesson: {
    title: "Isothermal and Adiabatic Processes",
    overview: md`Two idealised processes dominate the thermodynamics of gases. In an **isothermal** process the gas is kept at constant temperature by exchanging heat with its surroundings; in an **adiabatic** process no heat is exchanged at all, so the temperature changes. Real processes often come close to one or the other: slow compression in a metal cylinder dipped in water is nearly isothermal, while the compression stroke of a diesel engine or the bursting of a tyre is nearly adiabatic. In this lesson you will derive the laws $PV = \text{constant}$ and $PV^{\gamma} = \text{constant}$, compare the two kinds of curve on a P–V diagram, and see why a gas rushing into a vacuum obeys neither law in the way you might expect.`,
    sections: [
      {
        kind: "concept",
        id: "isothermal",
        title: "Isothermal processes",
        markdown: md`A process at constant temperature is **isothermal**. To keep $T$ fixed while the gas expands or is compressed, the gas must be in good thermal contact with a large **reservoir** (for example, thin metal walls in a big water bath), and the change must be slow enough for heat to flow in or out as needed.

For an ideal gas, $PV = nRT$ with $T$ fixed gives **Boyle's law**:

$$PV = \text{constant}.$$

On a P–V diagram this curve is a rectangular hyperbola, an **isotherm**; isotherms at higher temperatures lie farther from the axes.

**First law.** For an ideal gas $U$ depends only on $T$, so $\Delta U = 0$ and

$$\Delta Q = \Delta W.$$

All the heat absorbed is converted into work during an isothermal expansion; in an isothermal compression the work done on the gas is all given out as heat. "Isothermal" does **not** mean "no heat": a lot of heat flows, but the temperature does not change.

**Work.** With $P = nRT/V$,

$$W_{\text{iso}} = \int_{V_1}^{V_2} \frac{nRT}{V}\,dV = nRT\ln\frac{V_2}{V_1} = nRT\ln\frac{P_1}{P_2}.$$

This is positive for expansion and negative for compression. (The general methods for finding work in other processes are developed in the next topic.)`,
      },
      {
        kind: "concept",
        id: "adiabatic",
        title: "Reversible adiabatic processes",
        markdown: md`A process with **no heat exchange**, $\Delta Q = 0$, is **adiabatic**. This happens when the gas is thermally insulated, or when the change is so fast that heat has no time to flow, as in the compression and rarefaction of air in a sound wave, the air rushing out of a burst tyre, or the compression stroke of a diesel engine.

**First law.** With $\Delta Q = 0$,

$$\Delta W = -\Delta U.$$

A gas that expands adiabatically does work at the expense of its own internal energy, so it **cools**. A gas that is compressed adiabatically **warms up**; that is why the barrel of a bicycle pump gets hot.

**Deriving the adiabatic law.** For a slow (quasi-static) adiabatic step of an ideal gas, $dQ = 0$ gives

$$nC_v\,dT + P\,dV = 0 \quad\Rightarrow\quad nC_v\,dT + \frac{nRT}{V}\,dV = 0 \quad\Rightarrow\quad \frac{dT}{T} + \frac{R}{C_v}\,\frac{dV}{V} = 0.$$

Since $R/C_v = (C_p - C_v)/C_v = \gamma - 1$, integrating gives $\ln T + (\gamma - 1)\ln V = \text{constant}$:

$$TV^{\gamma - 1} = \text{constant}.$$

Substituting $T = PV/(nR)$ and then $V = nRT/P$ gives the other two forms:

$$PV^{\gamma} = \text{constant}, \qquad P^{1 - \gamma}T^{\gamma} = \text{constant}.$$

**Work.** From $\Delta W = -\Delta U$,

$$W_{\text{adia}} = nC_v\,(T_1 - T_2) = \frac{nR(T_1 - T_2)}{\gamma - 1} = \frac{P_1V_1 - P_2V_2}{\gamma - 1}.$$

These laws hold only for a **reversible** (slow, frictionless) adiabatic process of an ideal gas, with $T$ in kelvin.`,
      },
      {
        kind: "concept",
        id: "pv-curves",
        title: "Isotherms and adiabats on the P–V diagram",
        markdown: md`Differentiate each law to find the slope of its curve on the P–V diagram:

- isotherm, $PV = \text{constant}$: $\ P\,dV + V\,dP = 0$, so $\dfrac{dP}{dV} = -\dfrac{P}{V}$;
- adiabat, $PV^{\gamma} = \text{constant}$: $\ V^{\gamma}\,dP + \gamma PV^{\gamma - 1}\,dV = 0$, so $\dfrac{dP}{dV} = -\gamma\dfrac{P}{V}$.

Through any point, **the adiabat is $\gamma$ times steeper than the isotherm**. The graph shows both curves through the state $(1, 1)$ for a diatomic gas ($\gamma = 1.4$), with volume and pressure in arbitrary units.

The physical reason: when a gas is compressed adiabatically, its pressure rises for two reasons at once, the smaller volume *and* the rise in temperature. In an isothermal compression only the first acts.

Consequences, starting from the same state:

- **Expanding to the same final volume:** the adiabatic expansion ends at a **lower** pressure and temperature, and the gas does **less** work (smaller area under the curve).
- **Compressing to the same final volume:** the adiabatic compression ends at a **higher** pressure and temperature, and **more** work must be done on the gas.`,
        plot: {
          title: "Isotherm and adiabat through the same state (γ = 1.4)",
          xLabel: "V (arbitrary units)",
          yLabel: "P (arbitrary units)",
          xDomain: [0.5, 3],
          yDomain: [0, 3],
          series: [
            { label: "isotherm: PV = constant", expr: "1/x" },
            { label: "adiabat: PV^1.4 = constant", expr: "x^(-1.4)", dashed: true },
          ],
          annotations: [{ x: 1, y: 1, text: "common state" }],
        },
      },
      {
        kind: "concept",
        id: "free-expansion",
        title: "Free expansion: adiabatic but not reversible",
        markdown: md`A rigid, insulated box is divided by a partition. One side holds an ideal gas; the other is a vacuum. The partition is suddenly removed and the gas rushes to fill the whole box. This is a **free expansion**.

- The walls are insulating: $\Delta Q = 0$, so the process is adiabatic.
- The gas pushes against nothing (there is no piston, only vacuum): $\Delta W = 0$.
- By the first law, $\Delta U = 0$, so for an ideal gas **the temperature does not change**.

If the volume doubles, the final state has the same $T$ and half the pressure, exactly as an isothermal expansion would produce. Yet it is **not** an isothermal process (the gas never exchanged heat with a reservoir), and it is certainly **not** described by $PV^{\gamma} = \text{constant}$, which would predict cooling.

The reason is that a free expansion is **irreversible**: while the gas rushes in, it is turbulent and has no single, well-defined pressure, so its intermediate states cannot even be drawn on a P–V diagram. The relations $PV^{\gamma} = \text{constant}$ and $TV^{\gamma - 1} = \text{constant}$ were derived assuming $dW = P\,dV$ at every step, which needs a slow, quasi-static process. So remember: "adiabatic" means only $\Delta Q = 0$; the adiabatic *law* needs the process to be reversible as well.`,
      },
      {
        kind: "example",
        id: "example-isothermal-compression",
        title: "Worked example: slow compression in a water bath",
        problem: md`Two moles of an ideal gas at $300\ \text{K}$ are held in a metal cylinder immersed in a large water bath. The gas is compressed slowly from $20\ \text{L}$ to $5\ \text{L}$. Find (a) the final pressure, (b) the work done by the gas and (c) the heat exchanged with the bath. Take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$ and $\ln 4 = 1.386$.`,
        solution: md`The bath keeps the temperature at $300\ \text{K}$: the process is isothermal.

**(a)** Initial pressure:

$$P_1 = \frac{nRT}{V_1} = \frac{2 \times 8.31 \times 300}{20 \times 10^{-3}} = 2.49 \times 10^5\ \text{Pa}.$$

By Boyle's law, $P_2 = P_1 \dfrac{V_1}{V_2} = 4P_1 = 9.97 \times 10^5\ \text{Pa}$.

**(b)**

$$W = nRT\ln\frac{V_2}{V_1} = 2 \times 8.31 \times 300 \times \ln\frac14 = -4986 \times 1.386 = -6911\ \text{J}.$$

The negative sign means about $6.91\ \text{kJ}$ of work is done **on** the gas.

**(c)** $\Delta U = 0$, so $\Delta Q = \Delta W = -6911\ \text{J}$: the gas gives about $6.91\ \text{kJ}$ of heat to the bath. Every joule of work done on the gas leaves it as heat, which is how its temperature stays constant.`,
      },
      {
        kind: "example",
        id: "example-diesel",
        title: "Worked example: why a diesel engine needs no spark plug",
        problem: md`In a diesel engine, air at $27\ ^\circ\text{C}$ and $1.0 \times 10^5\ \text{Pa}$ is compressed rapidly to $\tfrac{1}{16}$ of its volume. Treating the compression as reversible and adiabatic, with $\gamma = 1.4$ for air, find the final temperature and pressure of the air. (Take $16^{0.4} = 3.03$ and $16^{1.4} = 48.5$.)`,
        solution: md`The compression is fast, so there is little time for heat to escape: treat it as adiabatic. Use kelvin: $T_1 = 300\ \text{K}$.

**Temperature**, from $TV^{\gamma - 1} = \text{constant}$:

$$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1} = 300 \times 16^{0.4} = 300 \times 3.03 = 909\ \text{K} \approx 636\ ^\circ\text{C}.$$

**Pressure**, from $PV^{\gamma} = \text{constant}$:

$$P_2 = P_1\left(\frac{V_1}{V_2}\right)^{\gamma} = 1.0 \times 10^5 \times 16^{1.4} = 4.85 \times 10^6\ \text{Pa}.$$

Check with the gas law: $\dfrac{P_2V_2}{P_1V_1} = \dfrac{48.5}{16} = 3.03 = \dfrac{T_2}{T_1}$. ✓

The air becomes hot enough to ignite diesel fuel the moment it is sprayed in, with no spark needed. An isothermal compression by the same ratio would have raised the pressure only to $16 \times 10^5\ \text{Pa}$ and left the air at $27\ ^\circ\text{C}$.`,
      },
      {
        kind: "check",
        id: "check-iso-vs-adiabatic",
        title: "Quick check",
        prompt: md`Equal amounts of the same ideal gas, starting from the same state, are expanded to the same final volume: one sample isothermally, the other reversibly and adiabatically. Which statement is correct?`,
        options: [
          { id: "A", text: "The adiabatic expansion ends at the lower pressure, and the gas does less work in it." },
          { id: "B", text: "The adiabatic expansion ends at the higher pressure, and the gas does more work in it." },
          { id: "C", text: "Both end at the same pressure, because the final volumes are equal." },
          { id: "D", text: "The adiabatic expansion ends at the higher temperature, because no heat leaves the gas." },
        ],
        correctOptionId: "A",
        explanation: md`The adiabat through the starting point is steeper than the isotherm, so for any larger volume it lies **below** the isotherm: lower final pressure, and a smaller area under the curve, hence less work. Physically, the adiabatically expanding gas cools (it pays for its work out of its internal energy), while the isothermal gas is topped up with heat from the reservoir. Option D has the direction of the temperature change backwards.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Isothermal** (constant $T$, contact with a reservoir, slow): $PV = \text{constant}$, $\Delta U = 0$, $\Delta Q = \Delta W = nRT\ln(V_2/V_1)$.
- **Adiabatic** ($\Delta Q = 0$, insulated or fast): $\Delta W = -\Delta U$; expansion cools, compression heats.
- **Reversible adiabatic law** for an ideal gas: $PV^{\gamma}$, $TV^{\gamma - 1}$ and $P^{1 - \gamma}T^{\gamma}$ are constant ($T$ in kelvin).
- $W_{\text{adia}} = \dfrac{P_1V_1 - P_2V_2}{\gamma - 1} = nC_v(T_1 - T_2)$.
- Slope of an adiabat $= \gamma \times$ slope of the isotherm through the same point.
- From the same state to the same final volume: adiabatic expansion gives lower $P$ and less work; adiabatic compression gives higher $P$ and needs more work.
- **Free expansion:** $\Delta Q = 0$, $\Delta W = 0$, $\Delta U = 0$, $T$ unchanged for an ideal gas; it is irreversible, so $PV^{\gamma} = \text{constant}$ does not apply.`,
      },
    ],
  },
  notes: md`## Isothermal and adiabatic processes

### Isothermal process (constant $T$)
- Needs good thermal contact with a reservoir and a slow change.
- Ideal gas: $PV = \text{constant}$ (Boyle's law); the P–V curve is a rectangular hyperbola.
- $\Delta U = 0$, so $\Delta Q = \Delta W$: heat absorbed equals work done by the gas.
- Work: $W_{\text{iso}} = nRT\ln\dfrac{V_2}{V_1} = nRT\ln\dfrac{P_1}{P_2}$ (positive for expansion).

### Adiabatic process ($\Delta Q = 0$)
- Insulated walls, or a change too fast for heat to flow (sound waves, burst tyre, diesel compression).
- First law: $\Delta W = -\Delta U = nC_v(T_1 - T_2)$. Expansion cools; compression heats.
- Reversible adiabatic process of an ideal gas:
$$PV^{\gamma} = \text{constant}, \quad TV^{\gamma - 1} = \text{constant}, \quad P^{1 - \gamma}T^{\gamma} = \text{constant}$$
- Derivation: $nC_v\,dT = -P\,dV$, with $P = nRT/V$ and $R/C_v = \gamma - 1$.
- Work: $W_{\text{adia}} = \dfrac{P_1V_1 - P_2V_2}{\gamma - 1} = \dfrac{nR(T_1 - T_2)}{\gamma - 1}$.

### Slopes on the P–V diagram
$$\left(\frac{dP}{dV}\right)_{\text{iso}} = -\frac{P}{V}, \qquad \left(\frac{dP}{dV}\right)_{\text{adia}} = -\gamma\frac{P}{V}$$
The adiabat is steeper by the factor $\gamma$. From a common state:

| To the same final volume | Final $P$ | Work magnitude |
|---|---|---|
| Expansion | adiabatic lower | adiabatic smaller |
| Compression | adiabatic higher | adiabatic larger |

### Free expansion into vacuum
$\Delta Q = 0$, $\Delta W = 0$, so $\Delta U = 0$: for an ideal gas $T_f = T_i$ and $P_fV_f = P_iV_i$. It is irreversible; intermediate states are not equilibrium states, and $PV^{\gamma} = \text{constant}$ does **not** apply.

### Useful values
$\gamma = \tfrac53$ (monatomic), $\tfrac75$ (diatomic); $\gamma - 1 = \tfrac23$ and $\tfrac25$.

### Common mistakes
- Saying no heat flows in an isothermal process.
- Using Celsius in $TV^{\gamma - 1} = \text{constant}$.
- Using the exponent $\gamma$ instead of $\gamma - 1$ in the $T$–$V$ relation (or the reverse in the $P$–$V$ relation).
- Applying the adiabatic law to a free expansion.`,
  practice: [
    {
      key: "thermodynamics-iso-adiabatic-p1",
      subtopic: "isothermal",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In which of the following processes does an ideal gas **absorb heat** while its internal energy remains unchanged?`,
      options: [
        { id: "A", text: "Slow isothermal expansion" },
        { id: "B", text: "Reversible adiabatic expansion" },
        { id: "C", text: "Heating at constant volume" },
        { id: "D", text: "Free expansion into a vacuum inside an insulated box" },
      ],
      correct: "A",
      hints: [
        md`For an ideal gas, internal energy unchanged means temperature unchanged. Which processes keep $T$ constant?`,
        md`Of those, in which is $\Delta Q$ positive? Use $\Delta Q = \Delta U + \Delta W$.`,
      ],
      solution: md`For an ideal gas, $\Delta U = 0$ means $\Delta T = 0$.

- **A:** isothermal, so $\Delta U = 0$; the gas expands, so $\Delta W > 0$, and $\Delta Q = \Delta W > 0$. The gas absorbs heat. ✓
- **B:** $\Delta Q = 0$ by definition, and the gas cools.
- **C:** heat is absorbed, but $\Delta U = nC_v\,\Delta T > 0$.
- **D:** $\Delta U = 0$ (the temperature of an ideal gas is unchanged), but $\Delta Q = 0$ because the box is insulated, and $\Delta W = 0$ because the gas pushes against nothing.

Only A fits both conditions.`,
      commonMistakes: [
        "Choosing D: a free expansion does leave U unchanged, but no heat is absorbed.",
        "Choosing B: confusing 'adiabatic' with 'isothermal'.",
      ],
    },
    {
      key: "thermodynamics-iso-adiabatic-p2",
      subtopic: "adiabatic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A monatomic ideal gas is compressed reversibly and adiabatically to half its original volume. By what factor does its pressure increase?`,
      options: [
        { id: "A", text: md`$3.17$` },
        { id: "B", text: md`$2.00$` },
        { id: "C", text: md`$1.59$` },
        { id: "D", text: md`$2.64$` },
      ],
      correct: "A",
      hints: [
        md`Use $PV^{\gamma} = \text{constant}$ with $\gamma = \tfrac53$ for a monatomic gas.`,
        md`$\dfrac{P_2}{P_1} = \left(\dfrac{V_1}{V_2}\right)^{\gamma} = 2^{5/3}$.`,
      ],
      solution: md`For a reversible adiabatic process, $P_1V_1^{\gamma} = P_2V_2^{\gamma}$, so

$$\frac{P_2}{P_1} = \left(\frac{V_1}{V_2}\right)^{\gamma} = 2^{5/3} = 3.17.$$

This is more than the factor of 2 for an isothermal compression, because the gas also heats up: its temperature rises by the factor $2^{2/3} = 1.59$.`,
      commonMistakes: [
        "Choosing B: that is Boyle's law, valid only for an isothermal compression.",
        md`Choosing C: $2^{\gamma - 1} = 1.59$ is the factor by which the **temperature** rises.`,
        md`Choosing D: using $\gamma = 1.4$, the value for a diatomic gas.`,
      ],
    },
    {
      key: "thermodynamics-iso-adiabatic-p3",
      subtopic: "isothermal",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 1826,
      tolerance: 9,
      unit: "J",
      stem: md`Half a mole of an ideal gas at $400\ \text{K}$ expands slowly and isothermally from $10\ \text{L}$ to $30\ \text{L}$. How much heat does the gas absorb? Take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$ and $\ln 3 = 1.0986$, and give your answer in joules, to the nearest integer.`,
      hints: [
        md`Isothermal, so $\Delta U = 0$ and the heat absorbed equals the work done by the gas.`,
        md`$W = nRT\ln(V_2/V_1)$ with $V_2/V_1 = 3$.`,
      ],
      solution: md`For an isothermal process of an ideal gas, $\Delta U = 0$, so $\Delta Q = \Delta W$:

$$\Delta Q = nRT\ln\frac{V_2}{V_1} = 0.5 \times 8.31 \times 400 \times \ln 3 = 1662 \times 1.0986 = 1826\ \text{J}.$$`,
      commonMistakes: [
        md`Using $\log_{10} 3 = 0.477$ instead of the natural logarithm: about $793\ \text{J}$.`,
        "Answering zero on the grounds that the temperature does not change: the heat goes entirely into work.",
      ],
    },
    {
      key: "thermodynamics-iso-adiabatic-p4",
      subtopic: "adiabatic",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A diatomic ideal gas ($\gamma = 1.4$) at $27\ ^\circ\text{C}$ expands reversibly and adiabatically until its volume is $32$ times its initial volume. What is its final temperature?`,
      options: [
        { id: "A", text: md`$75\ \text{K}$` },
        { id: "B", text: md`$2.3\ \text{K}$` },
        { id: "C", text: md`$280\ \text{K}$` },
        { id: "D", text: md`$300\ \text{K}$` },
      ],
      correct: "A",
      hints: [
        md`Use $TV^{\gamma - 1} = \text{constant}$, with $T$ in kelvin.`,
        md`$32^{0.4} = (2^5)^{0.4} = 2^2 = 4$.`,
      ],
      solution: md`From $T_1V_1^{\gamma - 1} = T_2V_2^{\gamma - 1}$ with $T_1 = 300\ \text{K}$:

$$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1} = \frac{300}{32^{0.4}} = \frac{300}{4} = 75\ \text{K}\ (\approx -198\ ^\circ\text{C}).$$

The large drop in temperature is the gas paying for its work of expansion out of its internal energy.`,
      commonMistakes: [
        md`Choosing B: using the exponent $\gamma$ instead of $\gamma - 1$, which gives $300/128 \approx 2.3\ \text{K}$.`,
        md`Choosing C: using $27\ ^\circ\text{C}$ in the formula: $27/4 = 6.75\ ^\circ\text{C} \approx 280\ \text{K}$.`,
        "Choosing D: assuming the temperature stays constant because no heat flows.",
      ],
    },
    {
      key: "thermodynamics-iso-adiabatic-p5",
      subtopic: "pv-curves",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`An ideal gas with $\gamma = 1.5$ is initially at pressure $1.0 \times 10^5\ \text{Pa}$ and volume $V_0$. It is first compressed reversibly and adiabatically to a volume $V_0/9$. It is then allowed to expand slowly and isothermally until its volume is again $V_0$. What is the final pressure of the gas, in units of $10^5\ \text{Pa}$?`,
      answer: 3,
      hints: [
        md`Adiabatic step: $P_1 = P_0 \times 9^{\gamma}$. What happens to the temperature, from $TV^{\gamma - 1} = \text{constant}$?`,
        md`Isothermal step: $P_1 \dfrac{V_0}{9} = P_2V_0$.`,
      ],
      solution: md`**Adiabatic compression** $V_0 \to V_0/9$:

$$P_1 = P_0\left(\frac{V_0}{V_0/9}\right)^{\gamma} = P_0 \times 9^{1.5} = 27P_0, \qquad T_1 = T_0 \times 9^{\gamma - 1} = 3T_0.$$

**Isothermal expansion** $V_0/9 \to V_0$ at $3T_0$:

$$P_2 = P_1 \times \frac{V_0/9}{V_0} = \frac{27P_0}{9} = 3P_0 = 3.0 \times 10^5\ \text{Pa}.$$

Check with the gas law: the gas ends at volume $V_0$ and temperature $3T_0$, so its pressure must be $3P_0$. ✓ The answer is $3$.`,
      commonMistakes: [
        md`Using the exponent $\gamma - 1$ for the pressure in the adiabatic step: $P_1 = 3P_0$ and then $P_2 = P_0/3$.`,
        md`Applying $PV^{\gamma} = \text{constant}$ to the second step as well, which brings the gas back to $P_0$; the second step is isothermal.`,
      ],
    },
  ],
};
