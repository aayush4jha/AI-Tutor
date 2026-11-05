import { md, type TopicContent } from "../../../types";

export const firstLawOfThermodynamics: TopicContent = {
  slug: "first-law-of-thermodynamics",
  name: "First law of thermodynamics",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The first law of thermodynamics",
    jee_advanced: "First law of thermodynamics and its applications (only for ideal gases)",
  },
  prerequisites: ["heat-work-and-internal-energy"],
  subtopics: [
    { slug: "statement", name: "Statement and sign convention" },
    { slug: "heat-capacities", name: "Molar heat capacities and Mayer's relation" },
    { slug: "applications", name: "Isochoric, isobaric, cyclic and phase-change processes" },
  ],
  objectives: [
    md`State the first law as $\Delta Q = \Delta U + \Delta W$ and apply its sign convention consistently.`,
    md`Derive Mayer's relation $C_p - C_v = R$ for an ideal gas and calculate $\gamma$ for monatomic, diatomic and mixed gases.`,
    "Calculate the heat, work and change in internal energy in isochoric, isobaric and cyclic processes of an ideal gas.",
    "Apply the first law to a change of phase, such as water boiling at constant pressure.",
  ],
  misconceptions: [
    md`Mixing sign conventions, for example writing $\Delta U = Q + W$ while taking $W$ as the work done by the gas.`,
    md`Writing $\Delta U = nC_p\,\Delta T$ for a constant-pressure process. For an ideal gas $\Delta U = nC_v\,\Delta T$ in every process; $nC_p\,\Delta T$ is the heat absorbed at constant pressure.`,
    "Thinking that the net heat absorbed in a cyclic process is zero. Only ΔU is zero; the net heat equals the net work, which is the area enclosed by the cycle.",
    "Assuming that heat supplied always raises the temperature. During boiling or an isothermal expansion the temperature stays constant while heat is absorbed.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta Q = \Delta U + \Delta W`, description: "First law: Q absorbed by the system, W done by the system" },
    { latex: String.raw`C_p - C_v = R`, description: "Mayer's relation for an ideal gas (molar heat capacities)" },
    { latex: String.raw`\gamma = \frac{C_p}{C_v} = 1 + \frac{2}{f}`, description: "Ratio of heat capacities for f degrees of freedom" },
    { latex: String.raw`Q_V = nC_v\,\Delta T, \qquad Q_P = nC_p\,\Delta T`, description: "Heat absorbed at constant volume and at constant pressure" },
    { latex: String.raw`C_{v,\text{mix}} = \frac{n_1C_{v1} + n_2C_{v2}}{n_1 + n_2}`, description: "Molar heat capacity of a mixture of ideal gases" },
    { latex: String.raw`\Delta U_{\text{cycle}} = 0, \quad Q_{\text{net}} = W_{\text{net}}`, description: "Cyclic process" },
  ],
  lesson: {
    title: "The First Law of Thermodynamics",
    overview: md`Heat and work both change the internal energy of a system, and the first law of thermodynamics says exactly how: the heat put in equals the increase in internal energy plus the work the system does. It is the law of conservation of energy, extended to include heat. In this lesson you will learn the law and its sign convention, use it to derive the relation between the two molar heat capacities of an ideal gas, and apply it to heating at constant volume, heating at constant pressure, cycles, and the boiling of water.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "The law and its sign convention",
        markdown: md`Suppose a system absorbs heat $\Delta Q$ and does work $\Delta W$ on its surroundings. Energy is conserved, so whatever is not given away as work stays in the system as internal energy:

$$\Delta Q = \Delta U + \Delta W.$$

This is the **first law of thermodynamics**. For a small step of a quasi-static process of a gas, $dW = P\,dV$ and

$$dQ = dU + P\,dV.$$

**Sign convention used throughout this course (NCERT physics):**

| Quantity | Positive when | Negative when |
|---|---|---|
| $\Delta Q$ | heat is **absorbed** by the system | heat is **released** by the system |
| $\Delta W$ | work is done **by** the system (expansion) | work is done **on** the system (compression) |
| $\Delta U$ | internal energy increases (ideal gas: $T$ rises) | internal energy decreases |

Chemistry textbooks write the same law as $\Delta U = q + w$, where $w$ is the work done **on** the system, so $w = -\Delta W$. Both forms say the same thing; the mistakes come from mixing them. Pick one and translate every given value into it before writing an equation.

$\Delta Q$ and $\Delta W$ each depend on the path, but their difference $\Delta Q - \Delta W = \Delta U$ does not. That path-independence is the real content of the law: it is what makes internal energy a state function. And since a machine cannot do work without drawing energy from somewhere, the first law rules out a **perpetual motion machine of the first kind**.`,
      },
      {
        kind: "concept",
        id: "heat-capacities",
        title: "Molar heat capacities and Mayer's relation",
        markdown: md`The **molar heat capacity** of a gas is the heat needed per mole per kelvin of temperature rise, $C = \dfrac{1}{n}\dfrac{dQ}{dT}$. For a gas its value depends on the process, because some of the heat may go into work. Two are standard.

**At constant volume** no work is done, so all the heat goes into internal energy: $dQ = dU = nC_v\,dT$. For an ideal gas with $f$ degrees of freedom, $U = \tfrac{f}{2}nRT$, so

$$C_v = \frac{f}{2}R.$$

**At constant pressure** the gas expands as it warms. From $PV = nRT$ at constant $P$, $P\,dV = nR\,dT$. The first law gives

$$nC_p\,dT = dU + P\,dV = nC_v\,dT + nR\,dT \quad\Rightarrow\quad C_p - C_v = R.$$

This is **Mayer's relation**. $C_p$ exceeds $C_v$ because, at constant pressure, part of the heat is spent on the work of expansion. The ratio of the two is

$$\gamma = \frac{C_p}{C_v} = 1 + \frac{2}{f}.$$

| Gas | $f$ | $C_v$ | $C_p$ | $\gamma$ |
|---|---|---|---|---|
| Monatomic | $3$ | $\tfrac32 R$ | $\tfrac52 R$ | $\tfrac53 \approx 1.67$ |
| Diatomic (room temperature) | $5$ | $\tfrac52 R$ | $\tfrac72 R$ | $\tfrac75 = 1.4$ |

**Mixtures.** Internal energies add, so the mixture's $C_v$ is the mole-weighted average of the components' $C_v$ values; then $C_p = C_v + R$ and $\gamma = C_p/C_v$. Never average the $\gamma$ values themselves.`,
      },
      {
        kind: "concept",
        id: "processes",
        title: "Applying the law to standard processes",
        markdown: md`For an ideal gas, $\Delta U = nC_v\,\Delta T$ in every process. With that, the first law handles each process in one line.

**Isochoric (constant volume).** $\Delta W = 0$, so $\Delta Q = \Delta U = nC_v\,\Delta T$. All the heat raises the temperature.

**Isobaric (constant pressure).** $\Delta W = P\,\Delta V = nR\,\Delta T$ and $\Delta Q = nC_p\,\Delta T$. The heat divides in a fixed ratio:

$$\frac{\Delta W}{\Delta Q} = \frac{R}{C_p} = 1 - \frac{1}{\gamma}, \qquad \frac{\Delta U}{\Delta Q} = \frac{C_v}{C_p} = \frac{1}{\gamma}.$$

For a monatomic gas, $\tfrac25$ of the heat becomes work and $\tfrac35$ stays as internal energy; for a diatomic gas, $\tfrac27$ and $\tfrac57$.

**Cyclic.** The gas returns to its initial state, so $\Delta U = 0$ over the cycle and

$$Q_{\text{net}} = W_{\text{net}} = \text{area enclosed on the P–V diagram},$$

positive if the cycle runs clockwise (with $V$ on the horizontal axis). Heat is absorbed in some parts of the cycle and released in others; only the totals balance.

**Isothermal and adiabatic.** In an isothermal process of an ideal gas $\Delta U = 0$, so $\Delta Q = \Delta W$; in an adiabatic process $\Delta Q = 0$, so $\Delta W = -\Delta U$. These are developed in the next topic.

**A strategy that always works:** (1) find $\Delta U$ from the temperatures, (2) find $\Delta W$ from the area under the P–V path, (3) get $\Delta Q$ from the first law. Of the three, $\Delta Q$ is the one you should almost never try to compute directly.`,
      },
      {
        kind: "example",
        id: "example-isobaric",
        title: "Worked example: heating at constant pressure",
        problem: md`Two moles of an ideal diatomic gas are heated at constant pressure from $300\ \text{K}$ to $350\ \text{K}$. Find the heat absorbed, the work done by the gas and the increase in its internal energy. Take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$.`,
        solution: md`For a diatomic gas, $C_v = \tfrac52 R$ and $C_p = \tfrac72 R$. Here $n = 2$ and $\Delta T = 50\ \text{K}$.

**Heat absorbed:**

$$\Delta Q = nC_p\,\Delta T = 2 \times \tfrac72 \times 8.31 \times 50 = 2908.5\ \text{J}.$$

**Work done by the gas:** at constant pressure, $P\,\Delta V = nR\,\Delta T$:

$$\Delta W = 2 \times 8.31 \times 50 = 831\ \text{J}.$$

**Increase in internal energy:**

$$\Delta U = nC_v\,\Delta T = 2 \times \tfrac52 \times 8.31 \times 50 = 2077.5\ \text{J}.$$

Check with the first law: $\Delta U + \Delta W = 2077.5 + 831 = 2908.5\ \text{J} = \Delta Q$. ✓ The work is $\tfrac27$ of the heat, as expected for a diatomic gas.`,
      },
      {
        kind: "example",
        id: "example-boiling",
        title: "Worked example: boiling water",
        problem: md`$1.00\ \text{g}$ of water at $100\ ^\circ\text{C}$ occupies $1.00\ \text{cm}^3$. At a constant pressure of $1.013 \times 10^5\ \text{Pa}$ it boils completely and becomes $1671\ \text{cm}^3$ of steam at $100\ ^\circ\text{C}$. The latent heat of vaporisation of water is $2256\ \text{J/g}$. Find the work done by the water and the increase in its internal energy.`,
        solution: md`**Heat absorbed:** $\Delta Q = mL = 1.00 \times 2256 = 2256\ \text{J}$.

**Work done** against the constant pressure of the atmosphere:

$$\Delta W = P\,\Delta V = 1.013 \times 10^5 \times (1671 - 1.00) \times 10^{-6} = 169.2\ \text{J}.$$

**Increase in internal energy**, from the first law:

$$\Delta U = \Delta Q - \Delta W = 2256 - 169.2 = 2086.8\ \text{J} \approx 2087\ \text{J}.$$

The temperature does not change, yet the internal energy rises by more than $2\ \text{kJ}$. Water and steam are not ideal gases: most of the latent heat goes into pulling the molecules apart against their mutual attraction, which raises their potential energy. Only about $7.5\%$ of it is spent pushing back the atmosphere.`,
      },
      {
        kind: "check",
        id: "check-isobaric-fraction",
        title: "Quick check",
        prompt: md`A monatomic ideal gas is heated at constant pressure. What fraction of the heat supplied is converted into work done by the gas?`,
        options: [
          { id: "A", text: md`$\tfrac25$` },
          { id: "B", text: md`$\tfrac35$` },
          { id: "C", text: md`$\tfrac23$` },
          { id: "D", text: md`$1$` },
        ],
        correctOptionId: "A",
        explanation: md`At constant pressure, $\Delta W = nR\,\Delta T$ and $\Delta Q = nC_p\,\Delta T = \tfrac52 nR\,\Delta T$. So $\Delta W / \Delta Q = R/C_p = \tfrac25$. The remaining $\tfrac35$ raises the internal energy. Option B is that remaining fraction; option D would require $\Delta U = 0$, which happens only if the temperature does not change.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **First law:** $\Delta Q = \Delta U + \Delta W$, with $\Delta Q$ absorbed **by** the system and $\Delta W$ done **by** the system. Chemistry's $\Delta U = q + w$ uses $w = -\Delta W$.
- $\Delta Q$ and $\Delta W$ depend on the path; $\Delta U$ does not.
- Ideal gas: $\Delta U = nC_v\,\Delta T$ for every process.
- $C_v = \tfrac{f}{2}R$; **Mayer:** $C_p - C_v = R$; $\gamma = 1 + \tfrac{2}{f}$ ($\tfrac53$ monatomic, $\tfrac75$ diatomic).
- Mixture: average the $C_v$ values weighted by moles, then $C_p = C_v + R$. Never average $\gamma$.
- Isochoric: $\Delta Q = nC_v\,\Delta T$. Isobaric: $\Delta Q = nC_p\,\Delta T$, $\Delta W = nR\,\Delta T$, $\Delta W/\Delta Q = 1 - 1/\gamma$.
- Cycle: $\Delta U = 0$, $Q_{\text{net}} = W_{\text{net}} =$ enclosed area.
- Phase change at constant $P$: $\Delta U = mL - P\,\Delta V$.`,
      },
    ],
  },
  notes: md`## First law of thermodynamics

### Statement
$$\Delta Q = \Delta U + \Delta W, \qquad dQ = dU + P\,dV$$
- $\Delta Q > 0$: heat absorbed by the system; $\Delta Q < 0$: heat released.
- $\Delta W > 0$: work done by the system (expansion); $\Delta W < 0$: work done on it (compression).
- Chemistry form: $\Delta U = q + w$ with $w = -\Delta W$ (work done on the system).
- $\Delta Q$ and $\Delta W$ are path functions; $\Delta U$ is a state function.

### Heat capacities of an ideal gas
- $C_v = \dfrac{1}{n}\left(\dfrac{dQ}{dT}\right)_V = \dfrac{f}{2}R$.
- Mayer's relation: $C_p - C_v = R$ (from $P\,dV = nR\,dT$ at constant $P$).
- $\gamma = \dfrac{C_p}{C_v} = 1 + \dfrac{2}{f}$.

| Gas | $C_v$ | $C_p$ | $\gamma$ |
|---|---|---|---|
| Monatomic | $\tfrac32 R$ | $\tfrac52 R$ | $\tfrac53$ |
| Diatomic | $\tfrac52 R$ | $\tfrac72 R$ | $\tfrac75$ |

Mixture: $C_{v,\text{mix}} = \dfrac{n_1C_{v1} + n_2C_{v2}}{n_1 + n_2}$, then $C_{p,\text{mix}} = C_{v,\text{mix}} + R$.

### Standard processes (ideal gas)
| Process | $\Delta W$ | $\Delta U$ | $\Delta Q$ |
|---|---|---|---|
| Isochoric | $0$ | $nC_v\Delta T$ | $nC_v\Delta T$ |
| Isobaric | $nR\Delta T$ | $nC_v\Delta T$ | $nC_p\Delta T$ |
| Isothermal | $\Delta Q$ | $0$ | $\Delta W$ |
| Adiabatic | $-\Delta U$ | $nC_v\Delta T$ | $0$ |
| Cyclic | enclosed area | $0$ | $= \Delta W$ |

Isobaric split: $\Delta W : \Delta U : \Delta Q = R : C_v : C_p$ (monatomic $2 : 3 : 5$, diatomic $2 : 5 : 7$).

### Phase change at constant pressure
$\Delta Q = mL$, $\Delta W = P(V_{\text{vapour}} - V_{\text{liquid}})$, $\Delta U = mL - P\,\Delta V$; the temperature stays constant.

### Method
Find $\Delta U$ from temperatures, $\Delta W$ from the P–V area, then $\Delta Q = \Delta U + \Delta W$.

### Common mistakes
- Mixing the physics and chemistry sign conventions.
- Using $nC_p\Delta T$ for $\Delta U$.
- Averaging $\gamma$ for a gas mixture.
- Taking the net heat of a cycle as zero.`,
  practice: [
    {
      key: "thermodynamics-first-law-p1",
      subtopic: "statement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A gas in a cylinder is compressed by a piston, which does $300\ \text{J}$ of work on it. During the compression the gas gives out $120\ \text{J}$ of heat to the surroundings. What is the change in the internal energy of the gas?`,
      options: [
        { id: "A", text: md`$+180\ \text{J}$` },
        { id: "B", text: md`$-420\ \text{J}$` },
        { id: "C", text: md`$+420\ \text{J}$` },
        { id: "D", text: md`$-180\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`In $\Delta Q = \Delta U + \Delta W$, heat given out is negative, and work done **on** the gas is negative.`,
        md`$\Delta Q = -120\ \text{J}$ and $\Delta W = -300\ \text{J}$.`,
      ],
      solution: md`With heat absorbed and work done by the gas taken as positive: $\Delta Q = -120\ \text{J}$ (heat released) and $\Delta W = -300\ \text{J}$ (work done on the gas). Then

$$\Delta U = \Delta Q - \Delta W = -120 - (-300) = +180\ \text{J}.$$

The internal energy rises: the gas received $300\ \text{J}$ as work and lost only $120\ \text{J}$ as heat.`,
      commonMistakes: [
        md`Choosing B: writing $\Delta U = \Delta Q + \Delta W$ while still taking $\Delta W$ as the work done by the gas.`,
        md`Choosing C: treating the heat given out as heat absorbed.`,
        md`Choosing D: subtracting the wrong way round, $\Delta W - \Delta Q$.`,
      ],
    },
    {
      key: "thermodynamics-first-law-p2",
      subtopic: "applications",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Three moles of a monatomic ideal gas are held in a rigid, sealed steel container. How much heat must be supplied to raise the temperature of the gas by $20\ \text{K}$? Take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$.`,
      options: [
        { id: "A", text: md`$748\ \text{J}$` },
        { id: "B", text: md`$1247\ \text{J}$` },
        { id: "C", text: md`$499\ \text{J}$` },
        { id: "D", text: md`$249\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        "A rigid container keeps the volume constant. How much work does the gas do?",
        md`With $\Delta W = 0$, $\Delta Q = \Delta U = nC_v\,\Delta T$ with $C_v = \tfrac32 R$.`,
      ],
      solution: md`The volume is constant, so $\Delta W = 0$ and the first law gives $\Delta Q = \Delta U$:

$$\Delta Q = nC_v\,\Delta T = 3 \times \tfrac32 \times 8.31 \times 20 = 747.9\ \text{J} \approx 748\ \text{J}.$$`,
      commonMistakes: [
        md`Choosing B: using $C_p = \tfrac52 R$, which applies at constant pressure.`,
        md`Choosing C: using $nR\,\Delta T$, which is the work in an isobaric process, not the heat here.`,
        md`Choosing D: forgetting to multiply by the number of moles.`,
      ],
    },
    {
      key: "thermodynamics-first-law-p3",
      subtopic: "heat-capacities",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`One mole of helium (monatomic) is mixed with one mole of oxygen (diatomic). Treating both as ideal gases, what is the ratio $\gamma = C_p/C_v$ for the mixture?`,
      options: [
        { id: "A", text: md`$1.50$` },
        { id: "B", text: md`$1.53$` },
        { id: "C", text: md`$1.40$` },
        { id: "D", text: md`$1.67$` },
      ],
      correct: "A",
      hints: [
        md`Internal energies add. Find $C_v$ for the mixture as the mole-weighted average of $\tfrac32 R$ and $\tfrac52 R$.`,
        md`Then $C_p = C_v + R$ for the mixture.`,
      ],
      solution: md`The internal energy of the mixture is the sum of the components' internal energies, so

$$C_{v,\text{mix}} = \frac{1 \times \tfrac32 R + 1 \times \tfrac52 R}{1 + 1} = 2R.$$

Mayer's relation holds for the mixture: $C_{p,\text{mix}} = 2R + R = 3R$. Hence

$$\gamma_{\text{mix}} = \frac{3R}{2R} = 1.50.$$`,
      commonMistakes: [
        md`Choosing B: averaging the two $\gamma$ values, $\tfrac12\left(\tfrac53 + \tfrac75\right) \approx 1.53$. Heat capacities add, ratios do not.`,
        "Choosing C or D: using the value for only one of the gases.",
      ],
    },
    {
      key: "thermodynamics-first-law-p4",
      subtopic: "applications",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 285.7,
      tolerance: 1.4,
      unit: "J",
      stem: md`An ideal diatomic gas in a cylinder fitted with a freely moving piston is supplied with $1000\ \text{J}$ of heat. The pressure stays constant throughout. How much work does the gas do on the piston? Give your answer in joules, correct to one decimal place.`,
      hints: [
        md`At constant pressure, $\Delta Q = nC_p\,\Delta T$ and $\Delta W = nR\,\Delta T$.`,
        md`So $\Delta W = \Delta Q \times \dfrac{R}{C_p}$, with $C_p = \tfrac72 R$.`,
      ],
      solution: md`At constant pressure, $\Delta Q = nC_p\,\Delta T$ and $\Delta W = P\,\Delta V = nR\,\Delta T$. Dividing,

$$\frac{\Delta W}{\Delta Q} = \frac{R}{C_p} = \frac{R}{\tfrac72 R} = \frac{2}{7}.$$

$$\Delta W = \frac{2}{7} \times 1000 = 285.7\ \text{J}.$$

The rest, $714.3\ \text{J}$, raises the internal energy of the gas.`,
      commonMistakes: [
        md`Using the monatomic fraction $\tfrac25$, which gives $400\ \text{J}$.`,
        md`Answering $714.3\ \text{J}$: that is the increase in internal energy, not the work.`,
      ],
    },
    {
      key: "thermodynamics-first-law-p5",
      subtopic: "applications",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "J",
      stem: md`A monatomic ideal gas is taken around the rectangular cycle $A \to B \to C \to D \to A$ on a P–V diagram, where $A = (V_0, P_0)$, $B = (V_0, 2P_0)$, $C = (2V_0, 2P_0)$ and $D = (2V_0, P_0)$, with volume written first. Given $P_0V_0 = 200\ \text{J}$, find the heat absorbed by the gas, in joules, as it goes from $A$ to $C$ via $B$.`,
      answer: 1300,
      hints: [
        md`$A \to B$ is at constant volume and $B \to C$ is at constant pressure. Use $nC_v\,\Delta T$ and $nC_p\,\Delta T$, writing $nR\,\Delta T$ as $\Delta(PV)$.`,
        md`$Q_{AB} = \tfrac32\,\Delta(PV)$ and $Q_{BC} = \tfrac52\,\Delta(PV)$.`,
      ],
      solution: md`For an ideal gas $nRT = PV$, so $nR\,\Delta T = \Delta(PV)$ and the number of moles is not needed.

**A → B (isochoric):** $PV$ goes from $P_0V_0$ to $2P_0V_0$.

$$Q_{AB} = nC_v\,\Delta T = \tfrac32\,\Delta(PV) = \tfrac32 \times P_0V_0 = 300\ \text{J}.$$

**B → C (isobaric at $2P_0$):** $PV$ goes from $2P_0V_0$ to $4P_0V_0$.

$$Q_{BC} = nC_p\,\Delta T = \tfrac52\,\Delta(PV) = \tfrac52 \times 2P_0V_0 = 1000\ \text{J}.$$

Total heat absorbed from $A$ to $C$ via $B$: $300 + 1000 = 1300\ \text{J}$.

As a check on the whole cycle: it runs clockwise, so the net heat absorbed equals the enclosed area, $P_0V_0 = 200\ \text{J}$; the gas must release $1100\ \text{J}$ along $C \to D \to A$.`,
      commonMistakes: [
        md`Using $C_v$ for both steps: $300 + 600 = 900\ \text{J}$.`,
        md`Using $C_p$ for both steps: $500 + 1000 = 1500\ \text{J}$.`,
        md`Counting only the work done, $2P_0V_0 = 400\ \text{J}$, and forgetting the rise in internal energy.`,
      ],
    },
  ],
};
