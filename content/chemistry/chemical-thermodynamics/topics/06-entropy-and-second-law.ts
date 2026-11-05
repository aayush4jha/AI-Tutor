import { md, type TopicContent } from "../../../types";

export const entropyAndSecondLaw: TopicContent = {
  slug: "entropy-and-second-law",
  name: "Entropy and the second law",
  difficulty: 4,
  estimatedMinutes: 80,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "entropy ... The second law of thermodynamics",
    jee_advanced: "Second law of thermodynamics; Entropy",
  },
  prerequisites: ["first-law-work-heat-internal-energy", "enthalpies-of-reactions-and-transitions"],
  subtopics: [
    { slug: "spontaneity-and-disorder", name: "Spontaneity and the meaning of entropy" },
    { slug: "entropy-change", name: "Calculating entropy changes" },
    { slug: "phase-transition-entropy", name: "Entropy of phase transitions" },
    { slug: "second-law", name: "Second law and entropy of the universe" },
  ],
  objectives: [
    "Explain why a negative ΔH alone cannot predict spontaneity, and predict the sign of ΔS for physical and chemical changes.",
    "Calculate ΔS from q_rev/T for isothermal ideal-gas processes, heating, and phase transitions.",
    "Calculate ΔrS° from standard molar entropies, using the third law as the basis for absolute entropies.",
    "Apply the second law, ΔS_univ = ΔS_sys + ΔS_surr > 0, to decide whether a process is spontaneous.",
  ],
  misconceptions: [
    "Computing ΔS of the system for an irreversible process as q_actual/T: entropy is a state function, so ΔS must be found along a reversible path between the same states.",
    "Concluding that a process with ΔS_sys < 0 cannot be spontaneous: the surroundings may gain more entropy than the system loses (water freezing below 0 °C).",
    "Thinking ΔS = 0 for an isothermal process: an isothermal expansion of a gas increases its entropy by nR ln(V₂/V₁).",
    "Using degrees Celsius in ΔS = ΔH/T or ln(T₂/T₁): temperatures must be in kelvin.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta S = \int \frac{dq_\text{rev}}{T} \quad\left(= \frac{q_\text{rev}}{T}\ \text{at constant } T\right)`, description: "Definition of entropy change" },
    { latex: String.raw`\Delta S = nR\ln\frac{V_2}{V_1} = nR\ln\frac{p_1}{p_2}`, description: "Isothermal change of an ideal gas" },
    { latex: String.raw`\Delta S = nC_{p,\text{m}}\ln\frac{T_2}{T_1}`, description: "Heating at constant pressure (use C_V,m at constant volume)" },
    { latex: String.raw`\Delta_\text{trs}S = \frac{\Delta_\text{trs}H}{T_\text{trs}}`, description: "Phase transition at its equilibrium temperature" },
    { latex: String.raw`\Delta_\text{r}S^\circ = \sum\nu S^\circ(\text{products}) - \sum\nu S^\circ(\text{reactants})`, description: "From standard molar entropies" },
    { latex: String.raw`\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} > 0, \qquad \Delta S_\text{surr} = -\frac{\Delta H_\text{sys}}{T}`, description: "Second law; surroundings at constant T and p" },
  ],
  lesson: {
    title: "Entropy and the Second Law",
    overview: md`The first law tells us energy is conserved; it does not tell us which way things go. Ice melts in a warm room, salt dissolves in water and a perfume spreads through a hall, yet none of these happens in reverse on its own, and some of them even absorb heat. The quantity that decides the direction of natural change is entropy. In this lesson you will build an intuition for entropy, learn to calculate entropy changes for gases, heating and phase changes, and use the second law to test whether a process is spontaneous.`,
    sections: [
      {
        kind: "concept",
        id: "why-entropy",
        title: "Why energy alone cannot predict spontaneity",
        markdown: md`A **spontaneous** process is one that, once started, proceeds on its own without continuous outside help. Many spontaneous processes are exothermic, which tempts us to think that "lower energy" is the rule. But several are endothermic:

- ice melting at $25\ ^\circ\text{C}$ ($\Delta H > 0$);
- $\ce{NH4NO3}$ dissolving in water (the solution turns cold);
- water evaporating from a matka, cooling the water inside.

Something other than enthalpy must drive these. That something is **entropy** $S$: a measure of how widely energy and matter are dispersed among the available arrangements (microstates) of a system. More ways of arranging the particles and sharing out the energy means higher entropy.

Rules of thumb for the sign of $\Delta S$:

| Change | $\Delta S_\text{sys}$ |
|---|---|
| solid → liquid → gas | increases (gas $\gg$ liquid $>$ solid) |
| heating a substance | increases |
| increase in moles of gas, $\Delta n_\text{g} > 0$ | increases |
| a solid or liquid dissolving | usually increases |
| gases mixing, a gas expanding | increases |
| larger, more complex molecules (same phase) | higher $S$ |

For example, $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$ has $\Delta S > 0$ because a gas is produced, and $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ has $\Delta S < 0$ because four moles of gas become two.`,
      },
      {
        kind: "concept",
        id: "defining-entropy",
        title: "Defining and calculating entropy changes",
        markdown: md`The thermodynamic definition of an entropy change is

$$\Delta S = \int \frac{dq_\text{rev}}{T}, \qquad \Delta S = \frac{q_\text{rev}}{T}\ \text{at constant } T.$$

Unit: $\text{J K}^{-1}$ (molar entropy: $\text{J K}^{-1}\text{mol}^{-1}$).

Two features matter:

1. **Only reversible heat counts.** Heat is a path function, but $q_\text{rev}/T$ is not: it gives the same value for every reversible path between two states, so $S$ is a **state function**. For an *irreversible* process, compute $\Delta S_\text{sys}$ along any convenient reversible path between the same end states.
2. **Dividing by $T$.** The same heat causes a bigger entropy change at a low temperature than at a high one, just as a rupee coin dropped into a quiet room is more noticeable than in a busy market.

**Isothermal change of an ideal gas.** $\Delta U = 0$, so $q_\text{rev} = -w_\text{rev} = nRT\ln(V_2/V_1)$, and

$$\Delta S = nR\ln\frac{V_2}{V_1} = nR\ln\frac{p_1}{p_2}.$$

**Heating at constant pressure.** $dq_\text{rev} = nC_{p,\text{m}}\,dT$, so

$$\Delta S = \int_{T_1}^{T_2}\frac{nC_{p,\text{m}}\,dT}{T} = nC_{p,\text{m}}\ln\frac{T_2}{T_1}$$

(use $C_{V,\text{m}}$ at constant volume). Temperatures must be in kelvin.`,
      },
      {
        kind: "concept",
        id: "phase-transitions",
        title: "Entropy of phase transitions and the third law",
        markdown: md`At its normal transition temperature a substance changes phase **reversibly**: solid and liquid (or liquid and vapour) are in equilibrium, so the heat absorbed is $q_\text{rev} = \Delta_\text{trs}H$ at constant $T$:

$$\Delta_\text{trs}S = \frac{\Delta_\text{trs}H}{T_\text{trs}}.$$

For water,

$$\Delta_\text{fus}S = \frac{6010}{273.15} = 22.0\ \text{J K}^{-1}\text{mol}^{-1}, \qquad \Delta_\text{vap}S = \frac{40\,790}{373.15} = 109.3\ \text{J K}^{-1}\text{mol}^{-1}.$$

Vaporisation produces a much bigger entropy increase than fusion, because a gas is far more dispersed than a liquid. **Trouton's rule:** many liquids have $\Delta_\text{vap}S \approx 85$–$88\ \text{J K}^{-1}\text{mol}^{-1}$. Water lies well above this because hydrogen bonding makes the liquid unusually ordered.

**Third law.** The entropy of a perfect crystal at $0\ \text{K}$ is zero (only one arrangement). Measuring heat capacities and transition enthalpies from $0\ \text{K}$ upward gives **absolute** standard molar entropies $S^\circ$ (unlike $H$, which has no absolute zero point). Then

$$\Delta_\text{r}S^\circ = \sum\nu S^\circ(\text{products}) - \sum\nu S^\circ(\text{reactants}).$$

Note that $S^\circ$ of an element is **not** zero at $298\ \text{K}$: for example, $S^\circ(\ce{H2, g}) = 130.7\ \text{J K}^{-1}\text{mol}^{-1}$.`,
      },
      {
        kind: "concept",
        id: "second-law",
        title: "The second law and the entropy of the universe",
        markdown: md`**Second law:** in any spontaneous process, the total entropy of the system and its surroundings (the universe, an isolated system) increases:

$$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} > 0 \quad (\text{spontaneous}),$$

$$\Delta S_\text{univ} = 0 \quad (\text{reversible process, equilibrium}).$$

$\Delta S_\text{univ} < 0$ never happens on its own; such a process is non-spontaneous (its reverse is spontaneous).

**Entropy change of the surroundings.** The surroundings are a huge reservoir at temperature $T$, so whatever heat they receive, they receive reversibly. At constant pressure the heat they receive is $-q_\text{sys} = -\Delta H_\text{sys}$:

$$\Delta S_\text{surr} = -\frac{\Delta H_\text{sys}}{T}.$$

An exothermic reaction warms the surroundings and raises their entropy; an endothermic one lowers it.

This explains water freezing at $-10\ ^\circ\text{C}$: the water loses entropy, but the heat it releases raises the entropy of the cold surroundings by more, so $\Delta S_\text{univ} > 0$. At $+10\ ^\circ\text{C}$ the same heat would raise the warmer surroundings' entropy by less than the water loses, so freezing does not occur.`,
      },
      {
        kind: "example",
        id: "example-vaporisation",
        title: "Worked example: boiling water at 100 °C",
        problem: md`One mole of water vaporises at $373.15\ \text{K}$ and $1\ \text{bar}$, absorbing $\Delta_\text{vap}H = 40.79\ \text{kJ mol}^{-1}$ from surroundings at the same temperature. Find $\Delta S_\text{sys}$, $\Delta S_\text{surr}$ and $\Delta S_\text{univ}$.`,
        solution: md`At the boiling point the transition is reversible:

$$\Delta S_\text{sys} = \frac{\Delta_\text{vap}H}{T} = \frac{40\,790}{373.15} = +109.3\ \text{J K}^{-1}.$$

The surroundings supply the heat at the same temperature:

$$\Delta S_\text{surr} = -\frac{\Delta H_\text{sys}}{T} = -109.3\ \text{J K}^{-1}.$$

$$\Delta S_\text{univ} = 109.3 - 109.3 = 0.$$

Zero, as it must be for a reversible change: liquid water and steam are in equilibrium at $100\ ^\circ\text{C}$ and $1\ \text{bar}$.`,
      },
      {
        kind: "example",
        id: "example-ammonia",
        title: "Worked example: is ammonia synthesis spontaneous at 298 K?",
        problem: md`For $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ at $298\ \text{K}$, $\Delta_\text{r}H^\circ = -92.4\ \text{kJ mol}^{-1}$. Standard molar entropies ($\text{J K}^{-1}\text{mol}^{-1}$): $\ce{N2}$ $191.6$, $\ce{H2}$ $130.7$, $\ce{NH3}$ $192.5$. Find $\Delta_\text{r}S^\circ$, $\Delta S_\text{surr}$ and $\Delta S_\text{univ}$, and decide whether the reaction is spontaneous under standard conditions.`,
        solution: md`**System:**

$$\Delta_\text{r}S^\circ = 2(192.5) - \left[191.6 + 3(130.7)\right] = 385.0 - 583.7 = -198.7\ \text{J K}^{-1}\text{mol}^{-1}.$$

Negative, as expected when four moles of gas become two.

**Surroundings** (convert kJ to J):

$$\Delta S_\text{surr} = -\frac{\Delta H}{T} = -\frac{-92\,400}{298} = +310.1\ \text{J K}^{-1}\text{mol}^{-1}.$$

**Universe:**

$$\Delta S_\text{univ} = -198.7 + 310.1 = +111.4\ \text{J K}^{-1}\text{mol}^{-1} > 0.$$

The reaction is spontaneous at $298\ \text{K}$ under standard conditions, even though the system's entropy falls. (It is slow at room temperature, which is why the Haber process needs a catalyst; thermodynamics says nothing about rate.)`,
      },
      {
        kind: "check",
        id: "check-sign",
        title: "Quick check",
        prompt: md`For which process is $\Delta S$ of the system negative?`,
        options: [
          { id: "A", text: md`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$` },
          { id: "B", text: md`$\ce{CaCO3(s) -> CaO(s) + CO2(g)}$` },
          { id: "C", text: md`$\ce{I2(s) -> I2(g)}$` },
          { id: "D", text: md`Two different ideal gases mixing at constant temperature and total pressure` },
        ],
        correctOptionId: "A",
        explanation: md`In A three moles of gas become liquid, so the system becomes far more ordered: $\Delta S < 0$. B and C produce gas from solids, and mixing two gases increases the volume available to each, so all three have $\Delta S > 0$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Entropy measures the dispersal of energy and matter; $S(\text{g}) \gg S(\text{l}) > S(\text{s})$.
- $\Delta S = q_\text{rev}/T$; $S$ is a state function, so use a reversible path even for irreversible processes.
- Ideal gas, isothermal: $\Delta S = nR\ln(V_2/V_1)$. Heating: $\Delta S = nC\ln(T_2/T_1)$.
- Phase change at $T_\text{trs}$: $\Delta S = \Delta_\text{trs}H/T_\text{trs}$; Trouton's rule $\Delta_\text{vap}S \approx 85$–$88\ \text{J K}^{-1}\text{mol}^{-1}$.
- Third law: $S = 0$ for a perfect crystal at $0\ \text{K}$; $\Delta_\text{r}S^\circ = \sum\nu S^\circ(\text{P}) - \sum\nu S^\circ(\text{R})$.
- Second law: $\Delta S_\text{univ} > 0$ for spontaneous change, $= 0$ at equilibrium; $\Delta S_\text{surr} = -\Delta H_\text{sys}/T$.`,
      },
    ],
  },
  notes: md`## Entropy and the second law

### Spontaneity
A spontaneous process proceeds on its own once started. Exothermicity is not enough: ice melting, $\ce{NH4NO3}$ dissolving and evaporation are endothermic yet spontaneous.

### Entropy
- Measure of dispersal of energy and matter (number of microstates). Extensive state function, unit J K⁻¹.
- $\Delta S > 0$ for: melting, boiling, sublimation, heating, $\Delta n_\text{g} > 0$, dissolution (usually), mixing, expansion.

### Calculating ΔS
$$\Delta S = \int\frac{dq_\text{rev}}{T}$$
| Process | $\Delta S_\text{sys}$ |
|---|---|
| Ideal gas, isothermal | $nR\ln(V_2/V_1) = nR\ln(p_1/p_2)$ |
| Heating at constant $p$ | $nC_{p,\text{m}}\ln(T_2/T_1)$ |
| Heating at constant $V$ | $nC_{V,\text{m}}\ln(T_2/T_1)$ |
| Phase change at $T_\text{trs}$ | $\Delta_\text{trs}H/T_\text{trs}$ |
| Reaction | $\sum\nu S^\circ(\text{P}) - \sum\nu S^\circ(\text{R})$ |

- Irreversible process: same $\Delta S_\text{sys}$ as any reversible path between the same states (e.g. free expansion of an ideal gas: $\Delta S_\text{sys} = nR\ln(V_2/V_1)$ even though $q = 0$).
- Water: $\Delta_\text{fus}S = 22.0$, $\Delta_\text{vap}S = 109.3\ \text{J K}^{-1}\text{mol}^{-1}$.
- Trouton's rule: $\Delta_\text{vap}S \approx 85$–$88\ \text{J K}^{-1}\text{mol}^{-1}$ (not for H-bonded liquids).

### Third law
$S = 0$ for a perfect crystal at $0\ \text{K}$. Gives absolute $S^\circ$; elements have non-zero $S^\circ$ at $298\ \text{K}$.

### Second law
$$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr}$$
- $> 0$: spontaneous; $= 0$: reversible / equilibrium; $< 0$: non-spontaneous.
- Surroundings at constant $T$, $p$: $\Delta S_\text{surr} = -\Delta H_\text{sys}/T$.
- Isolated system: $\Delta S \ge 0$ for any process.
- Reversible isothermal gas expansion: $\Delta S_\text{surr} = -\Delta S_\text{sys}$, so $\Delta S_\text{univ} = 0$. Free expansion: $\Delta S_\text{surr} = 0$, so $\Delta S_\text{univ} = \Delta S_\text{sys} > 0$.

### Common mistakes
- Using $q_\text{actual}/T$ for an irreversible process.
- Using °C instead of K.
- Mixing kJ ($\Delta H$) and J K⁻¹ ($\Delta S$).
- Treating $\Delta S_\text{sys} < 0$ as proof of non-spontaneity.
- Writing $\ln$ as $\log$ without the factor 2.303.`,
  practice: [
    {
      key: "chemical-thermodynamics-entropy-p1",
      subtopic: "spontaneity-and-disorder",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which change is accompanied by an **increase** in the entropy of the system?`,
      options: [
        { id: "A", text: md`$\ce{H2O(g) -> H2O(l)}$` },
        { id: "B", text: md`$\ce{N2(g) + 3H2(g) -> 2NH3(g)}$` },
        { id: "C", text: md`$\ce{NH4Cl(s) -> NH3(g) + HCl(g)}$` },
        { id: "D", text: "Crystallisation of sugar from its saturated solution" },
      ],
      correct: "C",
      hints: [
        "Look at the change in the number of moles of gas and in the physical state.",
        "Gases have far higher entropy than solids or liquids.",
      ],
      solution: md`- A: condensation, gas → liquid: $\Delta S < 0$.
- B: 4 mol gas → 2 mol gas: $\Delta S < 0$.
- C: a solid gives 2 mol of gas: $\Delta S > 0$. ✓
- D: dissolved molecules become ordered in a crystal: $\Delta S < 0$.

Answer: **C**.`,
    },
    {
      key: "chemical-thermodynamics-entropy-p2",
      subtopic: "phase-transition-entropy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      unit: "J K⁻¹ mol⁻¹",
      stem: md`Benzene boils at $353\ \text{K}$ at $1\ \text{bar}$, with an enthalpy of vaporisation of $30.8\ \text{kJ mol}^{-1}$. Find its molar entropy of vaporisation, in $\text{J K}^{-1}\text{mol}^{-1}$, to the nearest integer.`,
      answer: 87,
      hints: [
        md`At the boiling point the transition is reversible: $\Delta_\text{vap}S = \Delta_\text{vap}H / T_\text{b}$.`,
        "Convert kJ to J before dividing.",
      ],
      solution: md`$$\Delta_\text{vap}S = \frac{\Delta_\text{vap}H}{T_\text{b}} = \frac{30\,800}{353} = 87.3\ \text{J K}^{-1}\text{mol}^{-1} \approx 87.$$

This agrees with Trouton's rule ($85$–$88$), as expected for a liquid without hydrogen bonding.`,
      commonMistakes: [
        "Leaving ΔH in kJ and getting 0.087.",
        "Using the boiling point in °C (80 °C), which gives 385.",
      ],
    },
    {
      key: "chemical-thermodynamics-entropy-p3",
      subtopic: "entropy-change",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two moles of an ideal gas expand **reversibly and isothermally** at $300\ \text{K}$ from $10\ \text{L}$ to $100\ \text{L}$. What is the entropy change of the gas? ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$+38.3\ \text{J K}^{-1}$` },
        { id: "B", text: md`$+16.6\ \text{J K}^{-1}$` },
        { id: "C", text: md`$0$, because the temperature is constant` },
        { id: "D", text: md`$-38.3\ \text{J K}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`For an isothermal ideal-gas process, $q_\text{rev} = nRT\ln(V_2/V_1)$.`,
        md`$\Delta S = q_\text{rev}/T = nR\ln(V_2/V_1)$; $\ln 10 = 2.303$.`,
      ],
      solution: md`$$\Delta S = nR\ln\frac{V_2}{V_1} = (2)(8.314)\ln 10 = (16.63)(2.303) = +38.3\ \text{J K}^{-1}.$$

The gas spreads into ten times the volume, so its entropy rises even though $T$ is constant. (The surroundings supply the heat reversibly and lose exactly $38.3\ \text{J K}^{-1}$, so $\Delta S_\text{univ} = 0$.)`,
      commonMistakes: [
        "Choosing B: using log₁₀ 10 = 1 without the factor 2.303.",
        "Choosing C: confusing constant temperature with constant entropy.",
      ],
    },
    {
      key: "chemical-thermodynamics-entropy-p4",
      subtopic: "second-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Two moles of an ideal gas at $300\ \text{K}$, in a thermally insulated container, expand freely into vacuum from $10\ \text{L}$ to $100\ \text{L}$. Which set of values is correct? ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$\Delta S_\text{sys} = 0$ because $q = 0$; $\ \Delta S_\text{surr} = 0$; $\ \Delta S_\text{univ} = 0$` },
        { id: "B", text: md`$\Delta S_\text{sys} = +38.3\ \text{J K}^{-1}$; $\ \Delta S_\text{surr} = 0$; $\ \Delta S_\text{univ} = +38.3\ \text{J K}^{-1}$` },
        { id: "C", text: md`$\Delta S_\text{sys} = +38.3\ \text{J K}^{-1}$; $\ \Delta S_\text{surr} = -38.3\ \text{J K}^{-1}$; $\ \Delta S_\text{univ} = 0$` },
        { id: "D", text: md`$\Delta S_\text{sys} = 0$; $\ \Delta S_\text{surr} = +38.3\ \text{J K}^{-1}$; $\ \Delta S_\text{univ} = +38.3\ \text{J K}^{-1}$` },
      ],
      correct: "B",
      hints: [
        md`For an ideal gas in free expansion, $q = 0$, $w = 0$, $\Delta U = 0$, so $T$ stays at $300\ \text{K}$.`,
        md`Entropy is a state function: find $\Delta S_\text{sys}$ along a reversible isothermal path between the same states. What do the surroundings exchange?`,
      ],
      solution: md`**System.** The end states ($300\ \text{K}$, $10\ \text{L}$ → $300\ \text{K}$, $100\ \text{L}$) are the same as for a reversible isothermal expansion, and $S$ is a state function:

$$\Delta S_\text{sys} = nR\ln\frac{V_2}{V_1} = (2)(8.314)\ln 10 = +38.3\ \text{J K}^{-1}.$$

The actual heat is zero, but $\Delta S \ne q_\text{actual}/T$ for an irreversible process.

**Surroundings.** Nothing is exchanged with them (no heat, no work), so $\Delta S_\text{surr} = 0$.

**Universe.** $\Delta S_\text{univ} = +38.3\ \text{J K}^{-1} > 0$, as expected for a spontaneous, irreversible process. Answer: **B**.`,
      commonMistakes: [
        "Choosing A: using ΔS = q_actual/T for an irreversible process.",
        "Choosing C: these are the values for the reversible expansion, where the surroundings supply heat.",
      ],
    },
    {
      key: "chemical-thermodynamics-entropy-p5",
      subtopic: "entropy-change",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 11.67,
      tolerance: 0.06,
      unit: "J K⁻¹",
      stem: md`One mole of liquid water is heated at constant pressure from $25\ ^\circ\text{C}$ to $75\ ^\circ\text{C}$. Taking $C_{p,\text{m}} = 75.3\ \text{J K}^{-1}\text{mol}^{-1}$ as constant, find the entropy change of the water in $\text{J K}^{-1}$, correct to two decimal places.`,
      hints: [
        md`$\Delta S = nC_{p,\text{m}}\ln(T_2/T_1)$ with temperatures in kelvin.`,
        md`$T_1 = 298.15\ \text{K}$ and $T_2 = 348.15\ \text{K}$.`,
      ],
      solution: md`$$\Delta S = nC_{p,\text{m}}\ln\frac{T_2}{T_1} = (1)(75.3)\ln\frac{348.15}{298.15} = (75.3)(0.1550) = 11.67\ \text{J K}^{-1}.$$`,
      commonMistakes: [
        "Using Celsius temperatures: 75.3 ln 3 = 82.7 J/K.",
        md`Using $\Delta S = q/T$ with a single temperature; the temperature changes during heating, so the expression must be integrated.`,
      ],
    },
  ],
};
