import { md, type TopicContent } from "../../../types";

export const systemSurroundingsAndStateFunctions: TopicContent = {
  slug: "system-surroundings-and-state-functions",
  name: "System, surroundings, properties and state functions",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "System and surroundings, extensive and intensive properties, state functions ... types of processes",
    jee_advanced: "Intensive and extensive properties, state functions",
  },
  prerequisites: [],
  subtopics: [
    { slug: "system-types", name: "Open, closed and isolated systems" },
    { slug: "properties", name: "Intensive and extensive properties" },
    { slug: "state-functions", name: "State functions and path functions" },
    { slug: "processes", name: "Types of processes" },
  ],
  objectives: [
    "Classify a system as open, closed or isolated from what can cross its boundary.",
    "Distinguish intensive from extensive properties, including ratios of extensive properties.",
    "Identify state functions and path functions, and explain why the change in a state function depends only on the initial and final states.",
    "Distinguish isothermal, adiabatic, isobaric, isochoric, cyclic, reversible and irreversible processes.",
  ],
  misconceptions: [
    "Treating an adiabatic process as an isothermal one: no heat crosses the boundary in an adiabatic process, yet the temperature usually changes (an adiabatic expansion cools a gas).",
    "Calling molar or specific quantities (molar volume, molar heat capacity, density) extensive: the ratio of two extensive properties is intensive.",
    "Thinking a system 'contains' heat or work: both are energy in transit across the boundary, and their values depend on the path.",
    "Believing that heat and work are each zero in a cyclic process: only the changes in state functions are zero; the net heat and net work can be non-zero.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta X = X_{\text{final}} - X_{\text{initial}}`, description: "Change in any state function X; independent of the path" },
    { latex: String.raw`\oint dX = 0`, description: "A state function returns to its starting value over any cycle" },
    { latex: String.raw`\text{intensive} = \dfrac{\text{extensive}}{\text{extensive}}`, description: "A ratio of two extensive properties is intensive (e.g. density, molar volume)" },
  ],
  lesson: {
    title: "System, Surroundings, Properties and State Functions",
    overview: md`Thermodynamics is the bookkeeping of energy. Before we can count energy we must say exactly *what* we are studying (the system), *what is outside it* (the surroundings), and *how we describe it* (its properties). This lesson builds that vocabulary: the three kinds of systems, the intensive–extensive test, the crucial idea of a state function, and the names of the processes you will meet in every later topic of this chapter.`,
    sections: [
      {
        kind: "concept",
        id: "system-and-surroundings",
        title: "System, surroundings and boundary",
        markdown: md`The **system** is the part of the universe we choose to study: the gas in a cylinder, the reactants and products in a beaker, a cup of chai. Everything else that can exchange energy or matter with it is the **surroundings**. The two are separated by a **boundary**, real (the walls of a flask) or imaginary.

$$\text{system} + \text{surroundings} = \text{universe}$$

What may cross the boundary defines the type of system:

| System | Matter exchanged? | Energy exchanged? | Example |
|---|---|---|---|
| Open | yes | yes | water boiling in an open pan |
| Closed | no | yes | a reaction in a stoppered flask |
| Isolated | no | no | an ideal sealed thermos flask |

A real thermos is only approximately isolated: it loses heat slowly. A bomb calorimeter (rigid, sealed, well insulated) is the laboratory's best approximation to an isolated system for the short time of a measurement.

Most of chemical thermodynamics deals with **closed** systems: the amount of matter is fixed, while energy flows in or out as heat and work.`,
      },
      {
        kind: "concept",
        id: "intensive-and-extensive",
        title: "Intensive and extensive properties",
        markdown: md`A **property** is any measurable feature of the system's state: pressure, volume, temperature, mass, internal energy and so on.

**The splitting test.** Imagine dividing a uniform system into two identical halves.

- A property that is *halved* depends on the amount of matter: it is **extensive**. Examples: mass, volume, amount (moles), internal energy $U$, enthalpy $H$, entropy $S$, Gibbs energy $G$, heat capacity $C$.
- A property that is *unchanged* is **intensive**. Examples: temperature, pressure, density, concentration, refractive index, viscosity, surface tension, boiling point, molar heat capacity, emf of a cell.

**The ratio rule.** Dividing one extensive property by another cancels the dependence on amount, so the result is intensive:

$$\text{density} = \frac{m}{V}, \qquad V_\text{m} = \frac{V}{n}, \qquad C_\text{m} = \frac{C}{n}, \qquad c = \frac{C}{m}.$$

So "heat capacity" is extensive, but "molar heat capacity" and "specific heat capacity" are intensive. The word *molar* or *specific* in front of a property is the signal.

Two systems at the same temperature, brought together, stay at that temperature: intensive properties do not add. Their volumes, masses and energies do add.`,
      },
      {
        kind: "concept",
        id: "state-functions",
        title: "State functions and path functions",
        markdown: md`For a fixed amount of a pure substance, fixing a few properties (for a gas, any two of $p$, $V$, $T$) fixes the **state** completely: every other property then has a definite value. A property that depends only on the state, and not on how the system got there, is a **state function**.

State functions: $p$, $V$, $T$, $U$, $H$, $S$, $G$.

Think of climbing from Kathgodam to Nainital. The **gain in altitude** depends only on where you start and finish: it is like a state function. The **distance you walk** depends on the road you take: it is like a path function.

Two consequences matter throughout the chapter:

1. The change in a state function between two states is the same for every path:
$$\Delta U = U_\text{final} - U_\text{initial}.$$
2. Around a complete cycle the system returns to its initial state, so every state function returns to its starting value:
$$\oint dU = 0, \qquad \oint dH = 0.$$

**Heat ($q$) and work ($w$) are not state functions.** They describe energy transferred *during* a process, so they are **path functions**. We never write $\Delta q$ or $\Delta w$; a system does not "have" a certain amount of heat. Remarkably, as the next topic shows, their sum $q + w$ equals $\Delta U$ and is path-independent even though each part is not.`,
      },
      {
        kind: "concept",
        id: "types-of-processes",
        title: "Types of processes",
        markdown: md`A **process** is the route by which a system goes from one state to another. Each name below fixes one feature of the route.

| Process | What is held fixed or forbidden |
|---|---|
| Isothermal | temperature constant ($dT = 0$), heat exchanged with a reservoir |
| Adiabatic | no heat exchange ($q = 0$), e.g. an insulated vessel or a very fast change |
| Isobaric | pressure constant ($dp = 0$) |
| Isochoric | volume constant ($dV = 0$), e.g. a rigid sealed vessel |
| Cyclic | final state equals initial state |

**Reversible and irreversible.** A **reversible** process is carried out through a continuous sequence of equilibrium states: the driving force (pressure difference, temperature difference) is kept infinitesimally small, so an infinitesimal change in the conditions would reverse it. It would take infinite time and is an idealisation, but it is the reference against which real processes are compared, and it gives the maximum work in an expansion.

An **irreversible** process happens in finite time with a finite driving force: a gas rushing out of a burst tyre, a reaction taking place in a beaker. All natural processes are irreversible.

Note that "adiabatic" and "isothermal" are different conditions. In an adiabatic expansion the gas does work using its own internal energy, so its temperature falls; in an isothermal expansion heat flows in to keep the temperature constant.`,
      },
      {
        kind: "example",
        id: "example-splitting",
        title: "Worked example: splitting a solution",
        problem: md`A $2.0\ \text{L}$ sample of $0.50\ \text{mol/L}$ aqueous NaCl at $298\ \text{K}$ has a density of $1.02\ \text{g/mL}$. It is poured into two identical flasks, $1.0\ \text{L}$ in each. For **one** flask, give (a) the volume, (b) the amount of NaCl, (c) the molarity, (d) the density, (e) the mass of solution and (f) the temperature. Classify each property as intensive or extensive.`,
        solution: md`First find the totals for the original sample.

- Amount of NaCl: $n = cV = 0.50 \times 2.0 = 1.0\ \text{mol}$.
- Mass of solution: $m = \rho V = 1.02\ \text{g/mL} \times 2000\ \text{mL} = 2040\ \text{g}$.

Now one flask holds half the sample.

| Property | Whole sample | One flask | Type |
|---|---|---|---|
| (a) Volume | $2.0\ \text{L}$ | $1.0\ \text{L}$ | extensive |
| (b) Amount of NaCl | $1.0\ \text{mol}$ | $0.50\ \text{mol}$ | extensive |
| (c) Molarity | $0.50\ \text{mol/L}$ | $0.50\ \text{mol/L}$ | intensive |
| (d) Density | $1.02\ \text{g/mL}$ | $1.02\ \text{g/mL}$ | intensive |
| (e) Mass | $2040\ \text{g}$ | $1020\ \text{g}$ | extensive |
| (f) Temperature | $298\ \text{K}$ | $298\ \text{K}$ | intensive |

Molarity $= n/V$ and density $= m/V$ are ratios of two extensive properties, so they are intensive, exactly as the ratio rule predicts.`,
      },
      {
        kind: "check",
        id: "check-intensive",
        title: "Quick check",
        prompt: md`Which of the following is an **intensive** property?`,
        options: [
          { id: "A", text: "Enthalpy" },
          { id: "B", text: "Heat capacity" },
          { id: "C", text: "Molar heat capacity" },
          { id: "D", text: "Internal energy" },
        ],
        correctOptionId: "C",
        explanation: md`Enthalpy, heat capacity and internal energy all double when the amount of substance doubles, so they are extensive. Molar heat capacity $C_\text{m} = C/n$ is a ratio of two extensive quantities, so it does not depend on the amount: it is intensive.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- System + surroundings = universe. Open systems exchange matter and energy, closed systems only energy, isolated systems neither.
- Extensive properties scale with the amount ($m$, $V$, $n$, $U$, $H$, $S$, $G$, $C$); intensive ones do not ($T$, $p$, $\rho$, concentration, molar and specific quantities).
- A ratio of two extensive properties is intensive.
- State functions ($p$, $V$, $T$, $U$, $H$, $S$, $G$) depend only on the state; their changes are path-independent and vanish over a cycle.
- Heat and work are path functions: energy in transit, never "contained" in a system.
- Isothermal ($T$ fixed), adiabatic ($q = 0$), isobaric ($p$ fixed), isochoric ($V$ fixed), cyclic (returns to start). Reversible processes pass through equilibrium states with an infinitesimal driving force; natural processes are irreversible.`,
      },
    ],
  },
  notes: md`## System, surroundings and state functions

### System and surroundings
- **System:** the part of the universe under study. **Surroundings:** everything else that can interact with it. **Boundary:** the real or imaginary surface between them.
- **Open:** exchanges matter and energy. **Closed:** exchanges energy only. **Isolated:** exchanges neither.
- Chemical thermodynamics mostly studies closed systems.

### Intensive and extensive properties
- **Extensive** (depends on amount): mass, volume, moles, $U$, $H$, $S$, $G$, heat capacity $C$.
- **Intensive** (independent of amount): $T$, $p$, density, concentration, viscosity, surface tension, refractive index, boiling point, emf, molar and specific quantities.
- Test: split the system into two halves; extensive properties halve, intensive ones do not.
- Ratio rule: extensive ÷ extensive = intensive. So $C$ is extensive but $C_\text{m} = C/n$ and $c = C/m$ are intensive.

### State functions and path functions
- A **state function** depends only on the current state: $p$, $V$, $T$, $U$, $H$, $S$, $G$.
- $\Delta X = X_\text{final} - X_\text{initial}$ for every path; $\oint dX = 0$ over any cycle.
- **Path functions:** heat $q$ and work $w$. Their values depend on the route. Never write $\Delta q$ or $\Delta w$.
- The sum $q + w = \Delta U$ is path-independent even though $q$ and $w$ separately are not.

### Types of processes
| Process | Condition |
|---|---|
| Isothermal | $T$ constant |
| Adiabatic | $q = 0$ |
| Isobaric | $p$ constant |
| Isochoric | $V$ constant |
| Cyclic | returns to the initial state; $\Delta U = \Delta H = 0$ |

- **Reversible:** passes through equilibrium states; driving force infinitesimal; infinitely slow; can be reversed by an infinitesimal change.
- **Irreversible:** finite driving force, finite time. All real processes.

### Common mistakes
- Treating adiabatic as isothermal. Adiabatic means no heat flow; the temperature usually changes.
- Calling molar volume, density or molar heat capacity extensive.
- Assuming $q = 0$ and $w = 0$ for a cyclic process. Only $\Delta U$, $\Delta H$ and the other state-function changes are zero; in a cycle $q = -w$.
- Writing "the heat of the system". Heat is a transfer, not a property.`,
  practice: [
    {
      key: "chemical-thermodynamics-sys-p1",
      subtopic: "properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which set contains **only** intensive properties?`,
      options: [
        { id: "A", text: "Temperature, pressure, molar volume, density" },
        { id: "B", text: "Temperature, volume, density, mass" },
        { id: "C", text: "Internal energy, enthalpy, refractive index, viscosity" },
        { id: "D", text: "Heat capacity, molar heat capacity, surface tension, boiling point" },
      ],
      correct: "A",
      hints: [
        "Use the splitting test: which of these are halved when the sample is halved?",
        "Molar volume and density are ratios of two extensive properties.",
      ],
      solution: md`Halve the sample and see what changes.

- **A:** $T$ and $p$ are unchanged; molar volume $V/n$ and density $m/V$ are ratios of extensive properties, so also unchanged. All intensive. ✓
- **B:** volume and mass are halved: extensive.
- **C:** internal energy and enthalpy are halved: extensive.
- **D:** heat capacity $C$ is halved: extensive (though molar heat capacity is intensive).

Answer: **A**.`,
      commonMistakes: [
        "Choosing D because 'molar heat capacity' is intensive, without noticing that plain heat capacity in the same set is extensive.",
      ],
    },
    {
      key: "chemical-thermodynamics-sys-p2",
      subtopic: "state-functions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A closed system is taken from a fixed initial state to a fixed final state by several different paths. Which of the following can have **different values** for different paths?`,
      options: [
        { id: "A", text: md`$q + w$` },
        { id: "B", text: md`$w$` },
        { id: "C", text: md`$\Delta H - \Delta(pV)$` },
        { id: "D", text: md`$\Delta G$` },
      ],
      correct: "B",
      hints: [
        "Ask whether each quantity is the change in a state function.",
        md`$q + w = \Delta U$ and $\Delta H - \Delta(pV) = \Delta U$.`,
      ],
      solution: md`- **A:** by the first law, $q + w = \Delta U$, a change in a state function: same for all paths.
- **B:** work is a path function; for example, an expansion against vacuum does no work while a reversible expansion between the same states does. ✓
- **C:** since $H = U + pV$, $\Delta H - \Delta(pV) = \Delta U$: path-independent.
- **D:** $G$ is a state function, so $\Delta G$ is path-independent.

Answer: **B**.`,
      commonMistakes: [
        md`Thinking that a combination of path functions must itself depend on the path: $q + w$ does not.`,
      ],
    },
    {
      key: "chemical-thermodynamics-sys-p3",
      subtopic: "properties",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For a pure substance, which of the following quantities is **extensive**?`,
      options: [
        { id: "A", text: "Gibbs energy divided by the amount of substance" },
        { id: "B", text: "Density multiplied by volume" },
        { id: "C", text: "Heat capacity divided by mass" },
        { id: "D", text: md`Pressure multiplied by molar volume, $pV_\text{m}$` },
      ],
      correct: "B",
      hints: [
        "Write each combination in terms of the properties it contains, and count how many extensive properties appear on top and bottom.",
        md`Density $\times$ volume $= (m/V) \times V$.`,
      ],
      solution: md`- **A:** $G/n$ is the molar Gibbs energy: extensive ÷ extensive = intensive.
- **B:** $\rho V = \dfrac{m}{V} \times V = m$, the mass, which is extensive. ✓
- **C:** $C/m$ is the specific heat capacity: intensive.
- **D:** $p$ and $V_\text{m}$ are both intensive, so their product is intensive (for an ideal gas it equals $RT$).

Answer: **B**.`,
      commonMistakes: [
        "Assuming any product involving volume must be extensive; pressure times molar volume is intensive.",
      ],
    },
    {
      key: "chemical-thermodynamics-sys-p4",
      subtopic: "state-functions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "J",
      stem: md`A gas is taken around the cycle $A \to B \to C \to A$. In step $A \to B$ it absorbs $400\ \text{J}$ of heat and does $150\ \text{J}$ of work on the surroundings. In step $B \to C$ its internal energy decreases by $420\ \text{J}$. Find $\Delta U$, in joules, for step $C \to A$. (Use $\Delta U = q + w$, where $w$ is the work done **on** the gas.)`,
      answer: 170,
      hints: [
        md`Over a complete cycle, $\Delta U_{AB} + \Delta U_{BC} + \Delta U_{CA} = 0$ because $U$ is a state function.`,
        md`For $A \to B$: $q = +400\ \text{J}$ and $w = -150\ \text{J}$.`,
      ],
      solution: md`**Step $A \to B$:** heat absorbed, so $q = +400\ \text{J}$; work done *by* the gas, so $w = -150\ \text{J}$.

$$\Delta U_{AB} = q + w = 400 - 150 = +250\ \text{J}.$$

**Step $B \to C$:** $\Delta U_{BC} = -420\ \text{J}$.

**Whole cycle:** the gas returns to state $A$, so the total change in the state function $U$ is zero:

$$250 + (-420) + \Delta U_{CA} = 0 \quad\Rightarrow\quad \Delta U_{CA} = +170\ \text{J}.$$`,
      commonMistakes: [
        md`Taking $w = +150\ \text{J}$ (work done by the gas counted as positive), which gives $\Delta U_{AB} = 550\ \text{J}$ and $\Delta U_{CA} = -130\ \text{J}$.`,
        "Assuming the heat and work over the cycle must also add to zero separately.",
      ],
    },
    {
      key: "chemical-thermodynamics-sys-p5",
      subtopic: "state-functions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`One mole of an ideal gas is taken from state $X$ ($300\ \text{K}$, $1.0\ \text{bar}$) to state $Y$ ($600\ \text{K}$, $2.0\ \text{bar}$) by two routes.

- **Route I:** heated at constant volume.
- **Route II:** heated at a constant pressure of $1.0\ \text{bar}$ to $600\ \text{K}$, then compressed reversibly and isothermally at $600\ \text{K}$ to $2.0\ \text{bar}$.

Which statement is correct?`,
      options: [
        { id: "A", text: "The change in internal energy and the heat absorbed are both the same for the two routes." },
        { id: "B", text: "The change in internal energy is the same for both routes, but the heat absorbed is different." },
        { id: "C", text: "The volume at Y is larger than at X, so the gas does net work on the surroundings along both routes." },
        { id: "D", text: "Route II has two steps, so its change in internal energy is larger than that of Route I." },
      ],
      correct: "B",
      hints: [
        md`Compare the volumes: $V = nRT/p$ at $X$ and at $Y$.`,
        md`$\Delta U$ depends only on the end states; $q = \Delta U - w$. Is the net work zero on Route II?`,
      ],
      solution: md`**Volumes.** $V_X = \dfrac{RT}{p} = \dfrac{(0.08314)(300)}{1.0} = 24.9\ \text{L}$ and $V_Y = \dfrac{(0.08314)(600)}{2.0} = 24.9\ \text{L}$. The volumes are equal, so C is wrong.

**Internal energy.** $U$ is a state function, so $\Delta U$ is the same for both routes. D is wrong.

**Work.** Route I is at constant volume, so $w_\text{I} = 0$. On Route II:

- isobaric heating: $w = -p\Delta V = -nR\Delta T = -(8.314)(300) = -2494\ \text{J}$;
- reversible isothermal compression from $1.0$ to $2.0\ \text{bar}$: $w = nRT\ln\dfrac{p_2}{p_1} = (8.314)(600)\ln 2 = +3458\ \text{J}$.

Net $w_\text{II} \approx +964\ \text{J} \ne 0$.

**Heat.** Since $q = \Delta U - w$, the same $\Delta U$ with different $w$ means different $q$. A is wrong, **B** is correct.`,
      commonMistakes: [
        "Assuming the heat absorbed is a state function because the end states are the same.",
        "Assuming the volume must increase because the temperature doubled, without noticing that the pressure doubled too.",
      ],
    },
  ],
};
