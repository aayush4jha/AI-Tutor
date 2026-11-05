import { md, type TopicContent } from "../../../types";

export const bulkModulusOfGases: TopicContent = {
  slug: "bulk-modulus-of-gases",
  name: "Bulk modulus of gases",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "bulk modulus of gases",
  },
  prerequisites: ["isothermal-and-adiabatic-processes"],
  subtopics: [
    { slug: "definition", name: "Bulk modulus and compressibility" },
    { slug: "isothermal-adiabatic", name: "Isothermal and adiabatic bulk moduli" },
    { slug: "speed-of-sound", name: "Speed of sound: Newton and Laplace" },
  ],
  objectives: [
    "Define bulk modulus as B = −V dP/dV and compressibility as its reciprocal, and explain the minus sign.",
    "Derive the isothermal bulk modulus B = P, the adiabatic bulk modulus B = γP and the polytropic result B = xP for an ideal gas.",
    "Calculate the pressure change for a small fractional change in the volume of a gas under given thermal conditions.",
    "Explain Laplace's correction to Newton's formula for the speed of sound and use v = √(γP/ρ).",
  ],
  misconceptions: [
    "Thinking a gas has one fixed bulk modulus, like a material constant. For a gas, B depends on the pressure and on whether the compression is isothermal or adiabatic.",
    "Believing the adiabatic bulk modulus is smaller because no heat flows. A gas compressed adiabatically heats up, its pressure rises faster, and it is stiffer: B = γP > P.",
    "Concluding from v = √(γP/ρ) that sound travels faster at higher pressure. At fixed temperature, P/ρ = RT/M is constant, so the speed does not change.",
    "Dropping the minus sign in B = −V dP/dV and getting a negative bulk modulus.",
  ],
  keyFormulas: [
    { latex: String.raw`B = -V\frac{dP}{dV} = -\frac{\Delta P}{\Delta V / V}`, description: "Bulk modulus (positive, in Pa)" },
    { latex: String.raw`k = \frac{1}{B}`, description: "Compressibility (in Pa^-1)" },
    { latex: String.raw`B_{\text{iso}} = P`, description: "Isothermal bulk modulus of an ideal gas" },
    { latex: String.raw`B_{\text{adia}} = \gamma P`, description: "Adiabatic bulk modulus of an ideal gas" },
    { latex: String.raw`B = xP \ \text{ for } PV^x = \text{constant}`, description: "Bulk modulus along a polytropic process" },
    { latex: String.raw`v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma RT}{M}}`, description: "Speed of sound in an ideal gas (Laplace)" },
  ],
  lesson: {
    title: "Bulk Modulus of Gases",
    overview: md`Squeeze a balloon and it yields easily; try to squeeze a bottle full of water and it barely gives. The bulk modulus measures this resistance to compression. For solids and liquids it is a property of the material, but a gas is different: how much its pressure rises when you compress it depends on whether its temperature is allowed to change. In this lesson you will derive the isothermal and adiabatic bulk moduli of an ideal gas, see why they differ by the factor $\gamma$, and use the result to understand Laplace's famous correction to Newton's value for the speed of sound.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "Bulk modulus and compressibility",
        markdown: md`When the pressure on a body increases by $\Delta P$, its volume $V$ decreases by some amount, a change $\Delta V < 0$. The **bulk modulus** is the ratio of the pressure change to the fractional change in volume it produces:

$$B = -\frac{\Delta P}{\Delta V / V}.$$

The minus sign makes $B$ positive, because $\Delta P$ and $\Delta V$ always have opposite signs. For a gas, whose bulk modulus changes as it is compressed, we use the limit of small changes:

$$B = -V\frac{dP}{dV}.$$

- $B$ has the unit of pressure, pascal ($\text{Pa} = \text{N/m}^2$), because $\Delta V/V$ is a pure number.
- A large $B$ means the substance is hard to compress (stiff).
- The **compressibility** is the reciprocal, $k = 1/B$, in $\text{Pa}^{-1}$. A large $k$ means easy to compress.

**For a small compression** the definition gives the pressure rise directly:

$$\Delta P \approx B \times \left|\frac{\Delta V}{V}\right|.$$

**Gases versus liquids.** Water has $B \approx 2.2 \times 10^9\ \text{Pa}$. Air at atmospheric pressure has $B$ of order $10^5\ \text{Pa}$, so air is roughly twenty thousand times more compressible than water. That is why hydraulic brakes use oil, while bicycle pumps and air-cushioned shoes use air.

**Why a gas needs more care.** For a liquid, $B$ hardly changes with pressure or temperature. For a gas, $dP/dV$ depends on the path: if you compress a gas slowly in a metal cylinder, heat leaks out and the temperature stays fixed; if you compress it suddenly, it heats up and its pressure rises faster. So a gas has different bulk moduli for different processes, and each depends on the current pressure.`,
      },
      {
        kind: "concept",
        id: "isothermal-adiabatic",
        title: "Isothermal and adiabatic bulk moduli",
        markdown: md`**Isothermal.** For an ideal gas at constant temperature, $PV = \text{constant}$. Differentiating,

$$P\,dV + V\,dP = 0 \quad\Rightarrow\quad \frac{dP}{dV} = -\frac{P}{V},$$

so

$$B_{\text{iso}} = -V\frac{dP}{dV} = P.$$

The isothermal bulk modulus of an ideal gas equals its pressure. A gas at $2\ \text{atm}$ is twice as stiff as the same gas at $1\ \text{atm}$.

**Adiabatic.** For a reversible adiabatic process, $PV^\gamma = \text{constant}$. Differentiating,

$$\gamma PV^{\gamma - 1}\,dV + V^\gamma\,dP = 0 \quad\Rightarrow\quad \frac{dP}{dV} = -\frac{\gamma P}{V},$$

so

$$B_{\text{adia}} = \gamma P.$$

**Comparison.** At the same pressure,

$$\frac{B_{\text{adia}}}{B_{\text{iso}}} = \gamma > 1.$$

The gas is stiffer under adiabatic compression. The reason is physical: the work done in compressing it raises its temperature, and the hotter gas pushes back harder than it would at the original temperature. On a P–V diagram this is the statement that an adiabat is steeper than an isotherm through the same point, by the factor $\gamma$. Correspondingly, the adiabatic compressibility $1/(\gamma P)$ is **smaller** than the isothermal compressibility $1/P$.

**Any polytropic process.** For $PV^x = \text{constant}$, the same differentiation gives

$$B = xP.$$

This includes both results above ($x = 1$ and $x = \gamma$). For an isobaric process ($x = 0$), $B = 0$: the volume changes with no change in pressure.`,
      },
      {
        kind: "example",
        id: "example-small-compression",
        title: "Worked example: a small compression",
        problem: md`Air ($\gamma = 1.4$) at a pressure of $2.0 \times 10^5\ \text{Pa}$ is compressed so that its volume decreases by $0.5\%$. Estimate the increase in pressure (a) if the compression is slow and isothermal, and (b) if it is sudden and adiabatic.`,
        solution: md`The fractional change in volume is $\left|\Delta V/V\right| = 0.005$. For a small change, $\Delta P \approx B\left|\Delta V/V\right|$.

**(a) Isothermal:** $B = P = 2.0 \times 10^5\ \text{Pa}$, so

$$\Delta P \approx 2.0 \times 10^5 \times 0.005 = 1000\ \text{Pa}.$$

**(b) Adiabatic:** $B = \gamma P = 1.4 \times 2.0 \times 10^5 = 2.8 \times 10^5\ \text{Pa}$, so

$$\Delta P \approx 2.8 \times 10^5 \times 0.005 = 1400\ \text{Pa}.$$

The same squeeze raises the pressure 1.4 times as much when it is done suddenly. (The exact adiabatic result, $2.0 \times 10^5\left[(1/0.995)^{1.4} - 1\right] \approx 1408\ \text{Pa}$, confirms that the linear estimate is good for small changes.)`,
      },
      {
        kind: "concept",
        id: "speed-of-sound",
        title: "Application: the speed of sound",
        markdown: md`A sound wave in a gas is a travelling pattern of compressions and rarefactions. Its speed depends on how stiff the gas is and how much inertia it has:

$$v = \sqrt{\frac{B}{\rho}},$$

where $\rho$ is the density.

**Newton's formula.** Newton assumed the compressions are isothermal, so $B = P$ and

$$v_{\text{Newton}} = \sqrt{\frac{P}{\rho}}.$$

For air at STP, $P = 1.013 \times 10^5\ \text{Pa}$ and $\rho = 1.293\ \text{kg/m}^3$, giving $v \approx 280\ \text{m/s}$. The measured value is about $331\ \text{m/s}$, roughly 15% higher.

**Laplace's correction.** Laplace pointed out that the compressions and rarefactions follow each other so quickly, and air conducts heat so poorly, that there is no time for heat to flow out of a compressed region and into a rarefied one. The process is **adiabatic**, so $B = \gamma P$:

$$v_{\text{Laplace}} = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{1.4} \times 280 \approx 331\ \text{m/s},$$

in excellent agreement with experiment.

**Consequences.** For an ideal gas of molar mass $M$, $P/\rho = RT/M$, so

$$v = \sqrt{\frac{\gamma RT}{M}}.$$

- At a fixed temperature, changing the pressure does **not** change the speed of sound: $P$ and $\rho$ change in proportion.
- $v \propto \sqrt{T}$: sound travels faster on a hot afternoon in Rajasthan than on a winter night.
- Lighter gases carry sound faster: $v$ in hydrogen is nearly four times that in air.`,
      },
      {
        kind: "example",
        id: "example-sound-speed",
        title: "Worked example: speed of sound on a warm day",
        problem: md`Find the speed of sound in air at $27^\circ\text{C}$, treating air as an ideal diatomic gas with $\gamma = 1.4$ and molar mass $0.029\ \text{kg/mol}$. Take $R = 8.31\ \text{J mol}^{-1}\text{K}^{-1}$. What value would Newton's isothermal formula have given?`,
        solution: md`Use the temperature in kelvin: $T = 300\ \text{K}$.

**Laplace (adiabatic):**

$$v = \sqrt{\frac{\gamma RT}{M}} = \sqrt{\frac{1.4 \times 8.31 \times 300}{0.029}} = \sqrt{1.204 \times 10^5} \approx 347\ \text{m/s}.$$

**Newton (isothermal):** drop the factor $\gamma$,

$$v_{\text{N}} = \frac{v}{\sqrt{\gamma}} = \frac{347}{\sqrt{1.4}} \approx 293\ \text{m/s}.$$

At $0^\circ\text{C}$ the Laplace formula gives $331\ \text{m/s}$, so the speed rises by about $0.6\ \text{m/s}$ per degree near room temperature. Notice that no pressure was needed: at a given temperature the speed of sound in an ideal gas does not depend on the pressure.`,
      },
      {
        kind: "check",
        id: "check-ratio",
        title: "Quick check",
        prompt: md`For a monatomic ideal gas at a given pressure, what is the ratio of its adiabatic bulk modulus to its isothermal bulk modulus?`,
        options: [
          { id: "A", text: md`$\tfrac{5}{3}$` },
          { id: "B", text: md`$\tfrac{3}{5}$` },
          { id: "C", text: md`$1$` },
          { id: "D", text: md`$\tfrac{7}{5}$` },
        ],
        correctOptionId: "A",
        explanation: md`$B_{\text{adia}} = \gamma P$ and $B_{\text{iso}} = P$, so the ratio is $\gamma$, which is $\tfrac53$ for a monatomic gas. The ratio is greater than 1 because adiabatic compression heats the gas, making it stiffer. ($\tfrac75$ is $\gamma$ for a diatomic gas, and $\tfrac35$ is the ratio of the compressibilities, the other way round.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $B = -V\,dP/dV$, positive, in pascals; compressibility $k = 1/B$.
- Small changes: $\Delta P \approx B\,\left|\Delta V/V\right|$.
- Ideal gas: $B_{\text{iso}} = P$, $B_{\text{adia}} = \gamma P$; along $PV^x = \text{constant}$, $B = xP$.
- At the same pressure a gas is $\gamma$ times stiffer adiabatically, because compression heats it.
- Speed of sound $v = \sqrt{B/\rho}$. Newton's isothermal value $\sqrt{P/\rho}$ is too low; Laplace's adiabatic value $\sqrt{\gamma P/\rho} = \sqrt{\gamma RT/M}$ matches experiment.
- At fixed temperature, the speed of sound in an ideal gas is independent of pressure; it grows as $\sqrt{T}$.`,
      },
    ],
  },
  notes: md`## Bulk modulus of gases

### Definitions
$$B = -\frac{\Delta P}{\Delta V/V} \quad\to\quad B = -V\frac{dP}{dV}$$
- The minus sign makes $B$ positive (volume falls as pressure rises).
- Unit: pascal. Compressibility $k = 1/B$, unit $\text{Pa}^{-1}$.
- Small changes: $\Delta P \approx B\,|\Delta V/V|$.

### Ideal gas results
| Process | Relation | Bulk modulus |
|---|---|---|
| Isothermal | $PV = \text{const}$ | $B = P$ |
| Adiabatic | $PV^\gamma = \text{const}$ | $B = \gamma P$ |
| Polytropic | $PV^x = \text{const}$ | $B = xP$ |
| Isobaric | $P = \text{const}$ | $B = 0$ |

Derivation: differentiate the process relation, e.g. $\gamma PV^{\gamma-1}dV + V^\gamma dP = 0$ gives $dP/dV = -\gamma P/V$.

**Key ratio:** $B_{\text{adia}}/B_{\text{iso}} = \gamma$ at the same pressure. The adiabat is steeper than the isotherm by the same factor.

A gas does not have a single bulk modulus: $B$ depends on its present pressure and on the thermal conditions of the compression.

### Speed of sound
$$v = \sqrt{\frac{B}{\rho}}$$
- Newton (isothermal): $v = \sqrt{P/\rho} \approx 280\ \text{m/s}$ for air at STP, too low.
- Laplace (adiabatic, since compressions are too fast for heat to flow): $v = \sqrt{\gamma P/\rho} \approx 331\ \text{m/s}$, correct.
- Ideal gas: $v = \sqrt{\gamma RT/M}$, so $v \propto \sqrt{T}$ and $v \propto 1/\sqrt{M}$; independent of pressure at fixed $T$.
- $v_{\text{Laplace}}/v_{\text{Newton}} = \sqrt{\gamma}$.

### Comparison with liquids
Water: $B \approx 2.2 \times 10^9\ \text{Pa}$. Air at 1 atm: $B \sim 10^5\ \text{Pa}$. Gases are far more compressible.

### Common mistakes
- Using $B = P$ for a sudden (adiabatic) compression, or $\gamma P$ for a slow isothermal one.
- Forgetting that $B$ for a gas changes as the gas is compressed (it is the current pressure that counts).
- Saying sound speeds up with pressure at constant temperature.
- Using the temperature in degrees Celsius in $v = \sqrt{\gamma RT/M}$.
- Reading "volume decreases by 0.2%" as $\Delta V/V = 0.02$ instead of $0.002$.`,
  practice: [
    {
      key: "thermodynamics-bulk-modulus-p1",
      subtopic: "isothermal-adiabatic",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`An ideal gas at pressure $P$ is held in a cylinder with thin metal walls, kept in a large water bath. It is compressed very slowly, so that its temperature stays constant. What is its bulk modulus for this compression? ($\gamma$ is the ratio of its specific heats.)`,
      options: [
        { id: "A", text: md`$P$` },
        { id: "B", text: md`$\gamma P$` },
        { id: "C", text: md`$P/\gamma$` },
        { id: "D", text: md`$1/P$` },
      ],
      correct: "A",
      hints: [
        md`Slow compression with good thermal contact is isothermal: $PV = \text{constant}$.`,
        md`Differentiate: $P\,dV + V\,dP = 0$, then use $B = -V\,dP/dV$.`,
      ],
      solution: md`For an isothermal process, $PV = \text{constant}$, so $P\,dV + V\,dP = 0$ and $dP/dV = -P/V$. Then

$$B = -V\frac{dP}{dV} = -V\left(-\frac{P}{V}\right) = P.$$`,
      commonMistakes: [
        md`Choosing $\gamma P$: that is the adiabatic bulk modulus, for a sudden compression with no heat exchange.`,
        md`Choosing $1/P$: that is the isothermal compressibility, the reciprocal of the bulk modulus.`,
      ],
    },
    {
      key: "thermodynamics-bulk-modulus-p2",
      subtopic: "isothermal-adiabatic",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Air ($\gamma = 1.4$) at a pressure of $1.0 \times 10^5\ \text{Pa}$ is compressed suddenly, so that its volume decreases by $0.2\%$. By approximately how much does its pressure increase?`,
      options: [
        { id: "A", text: md`$280\ \text{Pa}$` },
        { id: "B", text: md`$200\ \text{Pa}$` },
        { id: "C", text: md`$143\ \text{Pa}$` },
        { id: "D", text: md`$2800\ \text{Pa}$` },
      ],
      correct: "A",
      hints: [
        "A sudden compression allows no time for heat to flow: it is adiabatic.",
        md`Use $\Delta P \approx B\,|\Delta V/V|$ with $B = \gamma P$ and $|\Delta V/V| = 0.002$.`,
      ],
      solution: md`The compression is sudden, so adiabatic: $B = \gamma P = 1.4 \times 1.0 \times 10^5 = 1.4 \times 10^5\ \text{Pa}$.

For a small change,

$$\Delta P \approx B\left|\frac{\Delta V}{V}\right| = 1.4 \times 10^5 \times 0.002 = 280\ \text{Pa}.$$`,
      commonMistakes: [
        md`Choosing $200\ \text{Pa}$: using the isothermal bulk modulus $B = P$.`,
        md`Choosing $143\ \text{Pa}$: dividing by $\gamma$ instead of multiplying.`,
        md`Choosing $2800\ \text{Pa}$: converting $0.2\%$ to $0.02$ instead of $0.002$.`,
      ],
    },
    {
      key: "thermodynamics-bulk-modulus-p3",
      subtopic: "speed-of-sound",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 346,
      tolerance: 2,
      unit: "m/s",
      stem: md`A diatomic ideal gas ($\gamma = 1.4$) is at a pressure of $1.2 \times 10^5\ \text{Pa}$ and has a density of $1.4\ \text{kg/m}^3$. Find the speed of sound in the gas, in m/s, to the nearest integer.`,
      hints: [
        "Sound compressions are too fast for heat to flow, so the relevant bulk modulus is the adiabatic one.",
        md`$v = \sqrt{\gamma P/\rho}$.`,
      ],
      solution: md`The compressions in a sound wave are adiabatic, so $B = \gamma P$ and

$$v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{1.4 \times 1.2 \times 10^5}{1.4}} = \sqrt{1.2 \times 10^5} \approx 346.4\ \text{m/s}.$$

To the nearest integer, $v = 346\ \text{m/s}$.`,
      commonMistakes: [
        md`Using Newton's isothermal formula $\sqrt{P/\rho}$, which gives about $293\ \text{m/s}$.`,
        md`Writing $\sqrt{\gamma P \rho}$ or forgetting the square root.`,
      ],
    },
    {
      key: "thermodynamics-bulk-modulus-p4",
      subtopic: "isothermal-adiabatic",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A gas is compressed in a process that follows $PV^{1.2} = \text{constant}$. At the instant its pressure is $2.0 \times 10^5\ \text{Pa}$, what is its bulk modulus for this process?`,
      options: [
        { id: "A", text: md`$2.4 \times 10^5\ \text{Pa}$` },
        { id: "B", text: md`$2.0 \times 10^5\ \text{Pa}$` },
        { id: "C", text: md`$2.8 \times 10^5\ \text{Pa}$` },
        { id: "D", text: md`$1.67 \times 10^5\ \text{Pa}$` },
      ],
      correct: "A",
      hints: [
        md`Differentiate $PV^{x} = \text{constant}$ with $x = 1.2$.`,
        md`$xPV^{x-1}\,dV + V^x\,dP = 0$ gives $dP/dV = -xP/V$, so $B = xP$.`,
      ],
      solution: md`For $PV^x = \text{constant}$,

$$xPV^{x-1}\,dV + V^x\,dP = 0 \quad\Rightarrow\quad \frac{dP}{dV} = -\frac{xP}{V},$$

so

$$B = -V\frac{dP}{dV} = xP = 1.2 \times 2.0 \times 10^5 = 2.4 \times 10^5\ \text{Pa}.$$`,
      commonMistakes: [
        md`Choosing $2.0 \times 10^5\ \text{Pa}$: assuming the isothermal result $B = P$.`,
        md`Choosing $2.8 \times 10^5\ \text{Pa}$: assuming an adiabatic process with $\gamma = 1.4$, although the process is stated.`,
        md`Choosing $1.67 \times 10^5\ \text{Pa}$: dividing $P$ by the index instead of multiplying.`,
      ],
    },
    {
      key: "thermodynamics-bulk-modulus-p5",
      subtopic: "speed-of-sound",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`For a fixed mass of an ideal gas, which of the following statements is/are correct?`,
      options: [
        { id: "A", text: md`At a given pressure, the adiabatic bulk modulus is $\gamma$ times the isothermal bulk modulus.` },
        { id: "B", text: "If the gas is compressed isothermally to half its volume, its isothermal bulk modulus doubles." },
        { id: "C", text: "At a given pressure, the adiabatic compressibility of the gas is larger than its isothermal compressibility." },
        { id: "D", text: "At a fixed temperature, the speed of sound in the gas increases when the gas is compressed to a higher pressure." },
      ],
      correct: ["A", "B"],
      hints: [
        md`Recall $B_{\text{iso}} = P$ and $B_{\text{adia}} = \gamma P$; compressibility is $1/B$.`,
        md`For the speed of sound, write $v = \sqrt{\gamma P/\rho}$ and ask how $P/\rho$ changes at fixed temperature.`,
      ],
      solution: md`- **A — correct.** $B_{\text{adia}}/B_{\text{iso}} = \gamma P / P = \gamma$.
- **B — correct.** $B_{\text{iso}} = P$. Halving the volume at constant temperature doubles the pressure ($PV = \text{constant}$), so $B_{\text{iso}}$ doubles.
- **C — incorrect.** Compressibility is $1/B$. Since $B_{\text{adia}} = \gamma P > P = B_{\text{iso}}$, the adiabatic compressibility $1/(\gamma P)$ is **smaller**.
- **D — incorrect.** $v = \sqrt{\gamma P/\rho}$ and $P/\rho = RT/M$. At fixed temperature, $P$ and $\rho$ rise in the same proportion, so $v = \sqrt{\gamma RT/M}$ is unchanged.`,
      commonMistakes: [
        "Marking C: mixing up bulk modulus (stiffness) with compressibility (its reciprocal).",
        md`Marking D: reading $v = \sqrt{\gamma P/\rho}$ without noticing that the density changes with the pressure.`,
      ],
    },
  ],
};
