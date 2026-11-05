import { md, type TopicContent } from "../../../types";

export const firstLawWorkHeatInternalEnergy: TopicContent = {
  slug: "first-law-work-heat-internal-energy",
  name: "First law: work, heat and internal energy",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The first law of thermodynamics - Concept of work, heat, internal energy",
    jee_advanced: "First law of thermodynamics; Internal energy, work (pressure-volume only) and heat",
  },
  prerequisites: ["system-surroundings-and-state-functions"],
  subtopics: [
    { slug: "first-law", name: "Internal energy and the first law" },
    { slug: "pv-work", name: "Pressure–volume work against a constant pressure" },
    { slug: "reversible-work", name: "Reversible isothermal work" },
    { slug: "special-cases", name: "Free expansion and adiabatic processes" },
  ],
  objectives: [
    "State the first law as ΔU = q + w and apply the IUPAC sign convention for heat and work.",
    "Derive w = −p_ext ΔV and calculate the work in expansions and compressions against a constant external pressure.",
    "Derive and use w = −nRT ln(V₂/V₁) for reversible isothermal processes of an ideal gas, and compare it with irreversible work.",
    "Calculate q, w and ΔU for isothermal, free and adiabatic expansions of an ideal gas.",
  ],
  misconceptions: [
    "Mixing sign conventions: in chemistry w is the work done on the system, so ΔU = q + w; the physics form ΔU = Q − W uses the work done by the system.",
    "Using the gas pressure instead of the external pressure in w = −p_ext ΔV for an irreversible expansion.",
    "Assuming q = 0 in an isothermal process: for an ideal gas ΔU = 0, so heat must flow in to balance the work done (q = −w).",
    "Using log₁₀ instead of ln in w = −nRT ln(V₂/V₁) without the factor 2.303.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta U = q + w`, description: "First law; q is heat absorbed by, and w is work done on, the system" },
    { latex: String.raw`w = -p_{\text{ext}}\,\Delta V`, description: "Work against a constant external pressure" },
    { latex: String.raw`w_{\text{rev}} = -nRT\ln\dfrac{V_2}{V_1} = -2.303\,nRT\log\dfrac{V_2}{V_1}`, description: "Reversible isothermal work for an ideal gas" },
    { latex: String.raw`w_{\text{rev}} = nRT\ln\dfrac{p_2}{p_1}`, description: "Same result written with pressures (Boyle's law)" },
    { latex: String.raw`\Delta U = nC_{V,\text{m}}\,\Delta T`, description: "Internal energy change of an ideal gas, for any process" },
    { latex: String.raw`1\ \text{L bar} = 100\ \text{J}`, description: "Unit conversion for pV work (1 L atm = 101.3 J)" },
  ],
  lesson: {
    title: "The First Law: Work, Heat and Internal Energy",
    overview: md`Energy cannot be created or destroyed, but it can enter or leave a system in two ways: as heat and as work. The first law of thermodynamics turns this into an equation, $\Delta U = q + w$. In this lesson you will learn what internal energy is, fix the chemist's sign convention once and for all, derive the expression for pressure–volume work, and see why a reversible expansion delivers more work than an irreversible one. You will then apply the first law to the three ideal-gas processes JEE loves: isothermal, free and adiabatic expansion.`,
    sections: [
      {
        kind: "concept",
        id: "internal-energy",
        title: "Internal energy and the first law",
        markdown: md`The **internal energy** $U$ of a system is the total energy of its particles: the kinetic energy of translation, rotation and vibration, plus the potential energy of intermolecular interactions, chemical bonds and electrons. We cannot measure $U$ itself, but we can measure how much it **changes**. $U$ is an extensive state function.

There are only two ways to change $U$ in a closed system:

- **Heat** $q$: energy transferred because of a temperature difference.
- **Work** $w$: energy transferred by any other means, such as a piston pushed against the gas or an electric current.

The **first law** (conservation of energy) says

$$\Delta U = q + w.$$

**IUPAC sign convention** (used by NCERT and JEE chemistry): every quantity is counted from the system's point of view, positive when energy *enters* the system.

| Quantity | Positive when | Negative when |
|---|---|---|
| $q$ | heat is absorbed by the system | heat is released by the system |
| $w$ | work is done **on** the system (compression) | work is done **by** the system (expansion) |

Physics textbooks often write $\Delta U = Q - W$, where $W$ is the work done *by* the gas. It is the same law with $W = -w$. Pick one convention and never mix them; in this course we use $\Delta U = q + w$.

For an isolated system $q = 0$ and $w = 0$, so $\Delta U = 0$: the energy of an isolated system is constant.`,
      },
      {
        kind: "concept",
        id: "pv-work",
        title: "Pressure–volume work",
        markdown: md`Consider a gas in a cylinder fitted with a frictionless piston of area $A$. The surroundings press on the piston with a constant external pressure $p_\text{ext}$, i.e. a force $F = p_\text{ext}A$.

If the piston moves **inward** by a distance $l$, the surroundings do work $F l = p_\text{ext} A l$ on the gas. The volume changes by $\Delta V = -Al$ (a decrease). So the work done on the gas is

$$w = p_\text{ext}\,A\,l = -p_\text{ext}\,\Delta V.$$

The same expression covers expansion: then $\Delta V > 0$ and $w < 0$, because the gas does work on the surroundings.

Key points:

- Use the **external** pressure, not the pressure of the gas. In a sudden (irreversible) expansion the gas pressure is not even uniform.
- **Free expansion** (into vacuum): $p_\text{ext} = 0$, so $w = 0$.
- **Units:** pressure in bar and volume in litres give work in L bar. Since $1\ \text{bar} = 10^5\ \text{Pa}$ and $1\ \text{L} = 10^{-3}\ \text{m}^3$,
$$1\ \text{L bar} = 100\ \text{J}, \qquad 1\ \text{L atm} = 101.3\ \text{J}.$$
- On a $p$–$V$ diagram, the magnitude of the work is the **area under the curve of $p_\text{ext}$ against $V$**.`,
      },
      {
        kind: "concept",
        id: "reversible-work",
        title: "Reversible isothermal work and why it is the maximum",
        markdown: md`In a **reversible** expansion the external pressure is kept only infinitesimally below the gas pressure at every instant, so $p_\text{ext} \approx p$ throughout. The work is then a sum of tiny steps:

$$w_\text{rev} = -\int_{V_1}^{V_2} p\,dV.$$

For an ideal gas at constant temperature, $p = nRT/V$, and $nRT$ is a constant that comes out of the integral:

$$w_\text{rev} = -nRT\int_{V_1}^{V_2} \frac{dV}{V} = -nRT\ln\frac{V_2}{V_1} = -2.303\,nRT\log\frac{V_2}{V_1}.$$

Boyle's law, $p_1V_1 = p_2V_2$, gives the equivalent form $w_\text{rev} = nRT\ln(p_2/p_1)$.

**Why reversible work is the largest.** In an irreversible expansion the gas pushes against a pressure lower than its own, so less work is extracted. In the graph below, $0.401\ \text{mol}$ of an ideal gas at $300\ \text{K}$ ($nRT = 10\ \text{L bar}$) expands from $2.5\ \text{L}$ to $10\ \text{L}$. Reversibly, the work done by the gas is the area under the isotherm, $10\ln 4 = 13.9\ \text{L bar}$. In one step against $p_\text{ext} = 1\ \text{bar}$ it is only the rectangle, $1 \times 7.5 = 7.5\ \text{L bar}$.

For a **compression**, the reverse holds: the reversible path needs the *least* work done on the gas.`,
        plot: {
          title: "Isothermal expansion: reversible versus one-step",
          xLabel: "V (L)",
          yLabel: "p (bar)",
          xDomain: [0, 12],
          yDomain: [0, 5],
          series: [
            { label: "reversible isotherm p = nRT/V", expr: "10 / x", from: 2.5, to: 10 },
            { label: "one-step, p_ext = 1 bar", points: [[2.5, 1], [10, 1]], dashed: true },
          ],
          annotations: [
            { x: 2.5, y: 4, text: "start: 4 bar, 2.5 L" },
            { x: 10, y: 1, text: "end: 1 bar, 10 L" },
          ],
        },
      },
      {
        kind: "concept",
        id: "ideal-gas-cases",
        title: "Applying the first law to an ideal gas",
        markdown: md`For an ideal gas there are no intermolecular forces, so $U$ depends **only on temperature**: $\Delta U = nC_{V,\text{m}}\Delta T$ for *any* process. That one fact settles the common cases.

| Process | $\Delta U$ | $q$ | $w$ |
|---|---|---|---|
| Isothermal, reversible | $0$ | $nRT\ln\dfrac{V_2}{V_1}$ | $-nRT\ln\dfrac{V_2}{V_1}$ |
| Isothermal, against constant $p_\text{ext}$ | $0$ | $p_\text{ext}(V_2 - V_1)$ | $-p_\text{ext}(V_2 - V_1)$ |
| Free expansion into vacuum | $0$ | $0$ | $0$ |
| Adiabatic | $nC_{V,\text{m}}\Delta T$ | $0$ | $nC_{V,\text{m}}\Delta T$ |
| Isochoric | $nC_{V,\text{m}}\Delta T$ | $nC_{V,\text{m}}\Delta T$ | $0$ |

Read the table with the first law in mind:

- **Isothermal:** $\Delta U = 0$, so every joule of work the gas does is supplied as heat from the surroundings: $q = -w$.
- **Free expansion:** nothing pushes back, so $w = 0$; an ideal gas expanding into vacuum in an insulated vessel also has $q = 0$, hence $\Delta U = 0$ and its temperature does not change.
- **Adiabatic:** no heat flows, so the work done by the gas comes out of its internal energy. An adiabatic expansion **cools** the gas; an adiabatic compression (a bicycle pump) warms it.`,
      },
      {
        kind: "example",
        id: "example-isothermal",
        title: "Worked example: reversible versus irreversible expansion",
        problem: md`One mole of an ideal gas at $300\ \text{K}$ expands isothermally from $2.0\ \text{L}$ to $20.0\ \text{L}$. Find $q$, $w$ and $\Delta U$ when the expansion is (a) reversible and (b) carried out in one step against a constant external pressure equal to the final pressure of the gas. Take $R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$ ($= 0.08314\ \text{L bar K}^{-1}\text{mol}^{-1}$).`,
        solution: md`In both cases the temperature is constant, so for an ideal gas $\Delta U = 0$ and $q = -w$.

**(a) Reversible:**

$$w = -nRT\ln\frac{V_2}{V_1} = -(1)(8.314)(300)\ln 10 = -(2494.2)(2.3026) = -5743\ \text{J}.$$

So $w = -5.74\ \text{kJ}$, $q = +5.74\ \text{kJ}$, $\Delta U = 0$.

**(b) One step:** the final pressure is

$$p_2 = \frac{nRT}{V_2} = \frac{(1)(0.08314)(300)}{20.0} = 1.247\ \text{bar}.$$

$$w = -p_\text{ext}(V_2 - V_1) = -(1.247)(20.0 - 2.0) = -22.45\ \text{L bar} = -2245\ \text{J}.$$

So $w = -2.24\ \text{kJ}$, $q = +2.24\ \text{kJ}$, $\Delta U = 0$.

The end states are identical, and so is $\Delta U$. But the reversible path extracts more than twice as much work, and correspondingly absorbs more heat: $q$ and $w$ are path functions.`,
      },
      {
        kind: "example",
        id: "example-compression",
        title: "Worked example: signs in a compression",
        problem: md`A gas is compressed from $10.0\ \text{L}$ to $4.0\ \text{L}$ by a constant external pressure of $3.0\ \text{bar}$. During the compression it releases $1.2\ \text{kJ}$ of heat to the surroundings. Find $\Delta U$ of the gas.`,
        solution: md`**Work:** the volume decreases, so the surroundings do work on the gas and $w$ is positive:

$$w = -p_\text{ext}\Delta V = -(3.0)(4.0 - 10.0) = +18\ \text{L bar} = +1800\ \text{J}.$$

**Heat:** heat leaves the gas, so $q = -1200\ \text{J}$.

**First law:**

$$\Delta U = q + w = -1200 + 1800 = +600\ \text{J}.$$

The internal energy rises by $0.60\ \text{kJ}$: more energy came in as work than left as heat.`,
      },
      {
        kind: "check",
        id: "check-free-expansion",
        title: "Quick check",
        prompt: md`An ideal gas in a thermally insulated container expands into an evacuated chamber (free expansion). Which is correct for the gas?`,
        options: [
          { id: "A", text: md`$q = 0$, $w = 0$, $\Delta U = 0$` },
          { id: "B", text: md`$q = 0$, $w < 0$, $\Delta U < 0$` },
          { id: "C", text: md`$q > 0$, $w < 0$, $\Delta U = 0$` },
          { id: "D", text: md`$q = 0$, $w = 0$, and the temperature falls` },
        ],
        correctOptionId: "A",
        explanation: md`The container is insulated, so $q = 0$. The gas expands against zero external pressure, so $w = -p_\text{ext}\Delta V = 0$. Hence $\Delta U = q + w = 0$, and since $U$ of an ideal gas depends only on $T$, the temperature is unchanged. Option B describes an adiabatic expansion against a non-zero pressure.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- First law: $\Delta U = q + w$, with $q > 0$ for heat absorbed and $w > 0$ for work done **on** the system.
- Work against a constant external pressure: $w = -p_\text{ext}\Delta V$; $1\ \text{L bar} = 100\ \text{J}$.
- Free expansion: $w = 0$.
- Reversible isothermal work (ideal gas): $w = -nRT\ln(V_2/V_1) = nRT\ln(p_2/p_1)$; it is the maximum work obtainable in expansion and the minimum needed for compression.
- Ideal gas: $\Delta U = nC_{V,\text{m}}\Delta T$ for every process; isothermal means $\Delta U = 0$ and $q = -w$.
- Adiabatic: $q = 0$ and $\Delta U = w$; expansion cools the gas.`,
      },
    ],
  },
  notes: md`## First law of thermodynamics

### Internal energy
$U$ = total kinetic + potential energy of the particles. Extensive state function; only $\Delta U$ is measurable. For an ideal gas $U$ depends on $T$ alone, so $\Delta U = nC_{V,\text{m}}\Delta T$ for any process.

### The first law
$$\Delta U = q + w$$

| Sign | $q$ | $w$ |
|---|---|---|
| $+$ | heat absorbed | work done on the system (compression) |
| $-$ | heat released | work done by the system (expansion) |

Physics form: $\Delta U = Q - W$ with $W$ = work done by the gas.

### Pressure–volume work
$$w = -p_\text{ext}\,\Delta V \quad (\text{constant } p_\text{ext})$$
- Use $p_\text{ext}$, not the gas pressure.
- Free expansion: $p_\text{ext} = 0 \Rightarrow w = 0$.
- $1\ \text{L bar} = 100\ \text{J}$; $1\ \text{L atm} = 101.3\ \text{J}$.
- Multi-step irreversible process: add $-p_{\text{ext},i}\Delta V_i$ for each step.

### Reversible isothermal work (ideal gas)
$$w_\text{rev} = -\int_{V_1}^{V_2} p\,dV = -nRT\ln\frac{V_2}{V_1} = -2.303\,nRT\log\frac{V_2}{V_1} = nRT\ln\frac{p_2}{p_1}$$
- Magnitude of work in expansion: reversible > multi-step > single-step.
- Work needed for compression: reversible < multi-step < single-step.

### Ideal-gas cases
| Process | $\Delta U$ | $q$ | $w$ |
|---|---|---|---|
| Isothermal | $0$ | $-w$ | $-nRT\ln(V_2/V_1)$ (rev) or $-p_\text{ext}\Delta V$ |
| Free expansion | $0$ | $0$ | $0$ |
| Adiabatic | $w$ | $0$ | $nC_{V,\text{m}}\Delta T$ |
| Isochoric | $q$ | $nC_{V,\text{m}}\Delta T$ | $0$ |

Adiabatic irreversible expansion against $p_\text{ext}$: solve $nC_{V,\text{m}}(T_2 - T_1) = -p_\text{ext}(V_2 - V_1)$ with $V = nRT/p$.

### Common mistakes
- Mixing the chemistry and physics sign conventions.
- Using the gas pressure in place of $p_\text{ext}$ for a sudden expansion.
- Writing $q = 0$ for an isothermal process.
- Using $\log$ without 2.303, or $T$ in °C.
- Forgetting the L bar → J conversion.`,
  practice: [
    {
      key: "chemical-thermodynamics-first-law-p1",
      subtopic: "first-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A system absorbs $250\ \text{J}$ of heat and does $400\ \text{J}$ of work on its surroundings. What is the change in its internal energy?`,
      options: [
        { id: "A", text: md`$-150\ \text{J}$` },
        { id: "B", text: md`$+650\ \text{J}$` },
        { id: "C", text: md`$+150\ \text{J}$` },
        { id: "D", text: md`$-650\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`Use $\Delta U = q + w$, where $w$ is the work done **on** the system.`,
        md`Heat absorbed: $q = +250\ \text{J}$. Work done by the system: $w = -400\ \text{J}$.`,
      ],
      solution: md`$$\Delta U = q + w = (+250) + (-400) = -150\ \text{J}.$$

The system gives out more energy as work than it takes in as heat, so its internal energy falls.`,
      commonMistakes: [
        md`Taking $w = +400\ \text{J}$ (work done by the system counted as positive) and getting $+650\ \text{J}$.`,
        md`Subtracting the wrong way round and getting $+150\ \text{J}$.`,
      ],
    },
    {
      key: "chemical-thermodynamics-first-law-p2",
      subtopic: "pv-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      unit: "J",
      stem: md`A gas expands from $5.0\ \text{L}$ to $15.0\ \text{L}$ against a constant external pressure of $2.0\ \text{bar}$. Find $w$, the work done **on** the gas, in joules. ($1\ \text{L bar} = 100\ \text{J}$.)`,
      answer: -2000,
      hints: [
        md`Use $w = -p_\text{ext}\Delta V$.`,
        md`$\Delta V = 15.0 - 5.0 = 10.0\ \text{L}$; convert L bar to J at the end.`,
      ],
      solution: md`$$w = -p_\text{ext}\Delta V = -(2.0\ \text{bar})(10.0\ \text{L}) = -20\ \text{L bar} = -2000\ \text{J}.$$

The sign is negative because the gas expands and does work on the surroundings.`,
      commonMistakes: [
        md`Reporting $+2000\ \text{J}$: that is the work done *by* the gas.`,
        md`Forgetting the conversion and answering $-20$.`,
      ],
    },
    {
      key: "chemical-thermodynamics-first-law-p3",
      subtopic: "reversible-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`One mole of an ideal gas at $300\ \text{K}$ is compressed **reversibly and isothermally** from $1.0\ \text{bar}$ to $10.0\ \text{bar}$. What is the work done on the gas? ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$+5.74\ \text{kJ}$` },
        { id: "B", text: md`$-5.74\ \text{kJ}$` },
        { id: "C", text: md`$+2.49\ \text{kJ}$` },
        { id: "D", text: md`$+22.4\ \text{kJ}$` },
      ],
      correct: "A",
      hints: [
        md`For a reversible isothermal process, $w = -nRT\ln(V_2/V_1) = nRT\ln(p_2/p_1)$.`,
        md`$\ln 10 = 2.303$. Compression means work is done on the gas, so $w > 0$.`,
      ],
      solution: md`$$w = nRT\ln\frac{p_2}{p_1} = (1)(8.314)(300)\ln 10 = (2494.2)(2.303) = 5743\ \text{J} \approx +5.74\ \text{kJ}.$$

It is positive because the surroundings do work on the gas.

For comparison, a one-step compression against a constant $10.0\ \text{bar}$ would need $w = -p_\text{ext}\Delta V = -(10.0)(2.49 - 24.9)\ \text{L bar} = +22.4\ \text{kJ}$, much more than the reversible minimum.`,
      commonMistakes: [
        "Choosing B: a compression has work done on the gas, so w is positive.",
        md`Choosing C: using $\log_{10}10 = 1$ without the factor 2.303.`,
        "Choosing D: that is the one-step irreversible compression, not the reversible one.",
      ],
    },
    {
      key: "chemical-thermodynamics-first-law-p4",
      subtopic: "pv-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 3.74,
      tolerance: 0.02,
      unit: "kJ",
      stem: md`Two moles of an ideal gas at $300\ \text{K}$ expand isothermally from $8.0\ \text{bar}$ to $2.0\ \text{bar}$ against a constant external pressure of $2.0\ \text{bar}$. Find the heat absorbed by the gas, in kJ, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      hints: [
        md`Isothermal ideal gas: $\Delta U = 0$, so $q = -w$.`,
        md`$w = -p_\text{ext}(V_2 - V_1)$ with $V = nRT/p$, so $w = -nRT\,p_\text{ext}\left(\dfrac{1}{p_2} - \dfrac{1}{p_1}\right)$.`,
      ],
      solution: md`Write the volumes as $V_1 = nRT/p_1$ and $V_2 = nRT/p_2$:

$$w = -p_\text{ext}(V_2 - V_1) = -nRT\left(\frac{p_\text{ext}}{p_2} - \frac{p_\text{ext}}{p_1}\right) = -nRT\left(1 - \frac{2.0}{8.0}\right) = -0.75\,nRT.$$

$$nRT = (2)(8.314)(300) = 4988.4\ \text{J} \quad\Rightarrow\quad w = -3741\ \text{J}.$$

Since $\Delta U = 0$ for an isothermal ideal-gas process, $q = -w = +3741\ \text{J} \approx 3.74\ \text{kJ}$.`,
      alternativeSolution: md`$V_1 = \dfrac{(2)(0.08314)(300)}{8.0} = 6.236\ \text{L}$ and $V_2 = 24.94\ \text{L}$. Then $w = -(2.0)(24.94 - 6.236) = -37.41\ \text{L bar} = -3741\ \text{J}$, so $q = 3.74\ \text{kJ}$.`,
      commonMistakes: [
        md`Using the reversible formula $nRT\ln(p_1/p_2)$, which gives $6.92\ \text{kJ}$; the expansion is against a constant pressure, not reversible.`,
        "Assuming q = 0 because the process is isothermal.",
      ],
    },
    {
      key: "chemical-thermodynamics-first-law-p5",
      subtopic: "special-cases",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "single_correct",
      stem: md`One mole of a monatomic ideal gas ($C_{V,\text{m}} = \tfrac{3}{2}R$) at $300\ \text{K}$ and $5.0\ \text{bar}$ is in a thermally insulated cylinder. It expands against a constant external pressure of $1.0\ \text{bar}$ until its own pressure falls to $1.0\ \text{bar}$. What is its final temperature?`,
      options: [
        { id: "A", text: md`$204\ \text{K}$` },
        { id: "B", text: md`$300\ \text{K}$` },
        { id: "C", text: md`$158\ \text{K}$` },
        { id: "D", text: md`$231\ \text{K}$` },
      ],
      correct: "A",
      hints: [
        md`Insulated: $q = 0$, so $\Delta U = w$, i.e. $nC_{V,\text{m}}(T_2 - T_1) = -p_\text{ext}(V_2 - V_1)$.`,
        md`Write $V_2 = nRT_2/p_\text{ext}$ and $V_1 = nRT_1/p_1$, then $R$ cancels.`,
      ],
      solution: md`With $q = 0$ the first law gives $\Delta U = w$:

$$nC_{V,\text{m}}(T_2 - T_1) = -p_\text{ext}(V_2 - V_1) = -p_\text{ext}\left(\frac{nRT_2}{p_\text{ext}} - \frac{nRT_1}{p_1}\right).$$

With $n = 1$, $C_{V,\text{m}} = \tfrac32 R$, $p_\text{ext} = 1.0\ \text{bar}$, $p_1 = 5.0\ \text{bar}$, and dividing by $R$:

$$\tfrac32(T_2 - 300) = -T_2 + \frac{300}{5} = -T_2 + 60$$

$$2.5\,T_2 = 510 \quad\Rightarrow\quad T_2 = 204\ \text{K}.$$

The gas cools because it does work with no heat coming in.`,
      commonMistakes: [
        "Choosing B: the temperature is not constant, because no heat can flow in to replace the energy spent as work.",
        md`Choosing C: $300(1/5)^{0.4} = 158\ \text{K}$ is the result for a *reversible* adiabatic expansion, which does more work than an expansion against a constant pressure.`,
        md`Choosing D: using $C_{p,\text{m}} = \tfrac52 R$ in place of $C_{V,\text{m}}$.`,
      ],
    },
  ],
};
