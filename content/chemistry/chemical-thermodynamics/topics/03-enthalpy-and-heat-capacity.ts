import { md, type TopicContent } from "../../../types";

export const enthalpyAndHeatCapacity: TopicContent = {
  slug: "enthalpy-and-heat-capacity",
  name: "Enthalpy and heat capacity",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "enthalpy, heat capacity, molar heat capacity",
    jee_advanced: "Enthalpy, heat capacity, standard state",
  },
  prerequisites: ["first-law-work-heat-internal-energy"],
  subtopics: [
    { slug: "enthalpy", name: "Enthalpy and heat at constant pressure" },
    { slug: "dh-du", name: "Relation between ΔH and ΔU" },
    { slug: "heat-capacity", name: "Heat capacity, Cp and Cv" },
    { slug: "standard-state", name: "Standard state and calorimetry" },
  ],
  objectives: [
    "Derive ΔH = q_p from the first law and the definition H = U + pV.",
    "Calculate ΔH from ΔU (or the reverse) using ΔH = ΔU + Δn_g RT.",
    "Distinguish heat capacity, molar heat capacity and specific heat capacity, and use Cp,m − Cv,m = R for an ideal gas.",
    "Interpret bomb-calorimeter and constant-pressure calorimeter data, and state the meaning of the standard state.",
  ],
  misconceptions: [
    "Counting liquids and solids in Δn_g: only gaseous species contribute to ΔH − ΔU.",
    "Thinking ΔH has meaning only at constant pressure: H is a state function and ΔH exists for any process; it equals the heat only at constant pressure.",
    "Mixing J and kJ when adding Δn_g RT (about 2.48 kJ per mole of gas at 298 K) to a ΔU given in kJ.",
    "Believing that the standard state requires 298 K: it fixes the pressure at 1 bar, while the temperature must be stated (298 K is merely the usual choice).",
  ],
  keyFormulas: [
    { latex: String.raw`H = U + pV`, description: "Definition of enthalpy (an extensive state function)" },
    { latex: String.raw`\Delta H = q_p, \qquad \Delta U = q_V`, description: "Heat at constant pressure and at constant volume (pV work only)" },
    { latex: String.raw`\Delta H = \Delta U + \Delta n_\text{g} RT`, description: "Δn_g = moles of gaseous products − moles of gaseous reactants" },
    { latex: String.raw`q = C\,\Delta T = nC_\text{m}\,\Delta T = mc\,\Delta T`, description: "Heat capacity, molar and specific heat capacity" },
    { latex: String.raw`C_{p,\text{m}} - C_{V,\text{m}} = R`, description: "Ideal gas" },
    { latex: String.raw`\Delta H = nC_{p,\text{m}}\Delta T, \qquad \Delta U = nC_{V,\text{m}}\Delta T`, description: "Ideal gas, any process" },
  ],
  lesson: {
    title: "Enthalpy and Heat Capacity",
    overview: md`Most chemistry happens in open beakers at atmospheric pressure, where the system is free to expand or contract. The heat exchanged then is not $\Delta U$ but a new state function, the enthalpy change $\Delta H$. In this lesson you will define enthalpy, connect it to $\Delta U$ through the change in moles of gas, measure both with calorimeters, and learn how heat capacity links heat to temperature change. You will also meet the standard state, the reference conditions behind every tabulated thermochemical value.`,
    sections: [
      {
        kind: "concept",
        id: "why-enthalpy",
        title: "Why we need enthalpy",
        markdown: md`**At constant volume** no pressure–volume work is done ($w = 0$), so the first law gives

$$\Delta U = q_V.$$

**At constant pressure** the system may expand, doing work $w = -p\Delta V$ on the surroundings. Then

$$q_p = \Delta U - w = \Delta U + p\Delta V.$$

Since $p$ is constant, $p\Delta V = \Delta(pV)$, and

$$q_p = \Delta U + \Delta(pV) = \Delta(U + pV).$$

This motivates defining the **enthalpy**

$$H = U + pV.$$

Because $U$, $p$ and $V$ are state functions, so is $H$, and it is extensive. We have shown that

$$\Delta H = q_p \qquad (\text{constant pressure, only } pV \text{ work}).$$

- $\Delta H < 0$: heat is released at constant pressure, an **exothermic** process.
- $\Delta H > 0$: heat is absorbed, an **endothermic** process.

$\Delta H$ is defined for any process because $H$ is a state function; it is only *equal to the heat* when the pressure is constant.`,
      },
      {
        kind: "concept",
        id: "dh-and-du",
        title: "Relating ΔH and ΔU",
        markdown: md`From $H = U + pV$, any change obeys $\Delta H = \Delta U + \Delta(pV)$.

- For **solids and liquids**, volumes are tiny and change little, so $\Delta(pV)$ is negligible and $\Delta H \approx \Delta U$.
- For **ideal gases** at constant temperature, $pV = n_\text{g}RT$, so $\Delta(pV) = \Delta n_\text{g}RT$:

$$\Delta H = \Delta U + \Delta n_\text{g}RT, \qquad \Delta n_\text{g} = \sum n_\text{gaseous products} - \sum n_\text{gaseous reactants}.$$

| Reaction | $\Delta n_\text{g}$ | Result |
|---|---|---|
| $\ce{H2(g) + Cl2(g) -> 2HCl(g)}$ | $0$ | $\Delta H = \Delta U$ |
| $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ | $-2$ | $\Delta H < \Delta U$ |
| $\ce{PCl5(g) -> PCl3(g) + Cl2(g)}$ | $+1$ | $\Delta H > \Delta U$ |
| $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$ | $1 - 3 = -2$ | $\Delta H < \Delta U$ |

**Sizes.** At $298\ \text{K}$, $RT = 8.314 \times 298 = 2478\ \text{J mol}^{-1} \approx 2.48\ \text{kJ mol}^{-1}$. Convert to kJ before adding to a $\Delta U$ in kJ, and count **only gaseous** species: water as $\ce{H2O(l)}$ does not count, $\ce{H2O(g)}$ does.`,
      },
      {
        kind: "concept",
        id: "heat-capacity",
        title: "Heat capacity",
        markdown: md`The **heat capacity** of a body is the heat needed to raise its temperature by one kelvin:

$$C = \frac{q}{\Delta T} \quad (\text{J K}^{-1}).$$

$C$ is extensive. Dividing by the amount or mass gives intensive versions:

- **Molar heat capacity** $C_\text{m} = C/n$ (J K⁻¹ mol⁻¹), so $q = nC_\text{m}\Delta T$.
- **Specific heat capacity** $c = C/m$ (J K⁻¹ g⁻¹), so $q = mc\Delta T$. For liquid water $c = 4.18\ \text{J K}^{-1}\text{g}^{-1}$, i.e. $C_\text{m} = 75.3\ \text{J K}^{-1}\text{mol}^{-1}$.

The heat needed depends on the conditions, so we define two molar heat capacities:

$$C_{V,\text{m}} = \frac{q_V}{n\Delta T} = \frac{\Delta U}{n\Delta T}, \qquad C_{p,\text{m}} = \frac{q_p}{n\Delta T} = \frac{\Delta H}{n\Delta T}.$$

**For an ideal gas,** $\Delta H = \Delta U + \Delta(pV) = \Delta U + nR\Delta T$. Dividing by $n\Delta T$:

$$C_{p,\text{m}} - C_{V,\text{m}} = R.$$

At constant pressure part of the heat goes into expansion work, so more heat is needed for the same temperature rise.

| Ideal gas (near room temperature) | $C_{V,\text{m}}$ | $C_{p,\text{m}}$ |
|---|---|---|
| Monatomic (He, Ar) | $\tfrac32 R$ | $\tfrac52 R$ |
| Diatomic (N₂, O₂), vibrations not excited | $\tfrac52 R$ | $\tfrac72 R$ |

Because $U$ and $H$ of an ideal gas depend only on $T$, $\Delta U = nC_{V,\text{m}}\Delta T$ and $\Delta H = nC_{p,\text{m}}\Delta T$ hold for **any** process, not only at constant volume or pressure.`,
      },
      {
        kind: "concept",
        id: "standard-state-and-calorimetry",
        title: "Standard state and calorimetry",
        markdown: md`Enthalpy changes depend on the conditions, so tables quote **standard** values, marked with a superscript $\circ$ (or ⊖).

**Standard state** of a substance at a given temperature:

- pure gas: the (ideal) gas at a pressure of $1\ \text{bar}$;
- pure liquid or solid: the pure substance at $1\ \text{bar}$;
- solute: unit concentration ($1\ \text{mol kg}^{-1}$, taken as about $1\ \text{mol L}^{-1}$ in dilute solution).

Temperature is **not** part of the definition; it must be stated. Data are usually tabulated at $298\ \text{K}$, for example $\Delta_\text{r}H^\circ_{298}$.

**Calorimetry** measures heat from a temperature change: $q_\text{cal} = C_\text{cal}\Delta T$, and the reaction's heat is the negative of what the calorimeter absorbs.

| Calorimeter | Condition | Measures |
|---|---|---|
| Bomb calorimeter (sealed steel vessel in water) | constant volume | $\Delta U$ |
| Coffee-cup calorimeter (open, insulated) | constant pressure | $\Delta H$ |

A bomb calorimeter therefore gives $\Delta_\text{c}U$; convert to $\Delta_\text{c}H$ with $\Delta H = \Delta U + \Delta n_\text{g}RT$.`,
      },
      {
        kind: "example",
        id: "example-bomb",
        title: "Worked example: from bomb calorimeter to ΔH",
        problem: md`$0.460\ \text{g}$ of ethanol ($M = 46\ \text{g mol}^{-1}$) is burnt completely in excess oxygen in a bomb calorimeter of heat capacity $10.0\ \text{kJ K}^{-1}$. The temperature rises by $1.366\ \text{K}$, starting near $298\ \text{K}$. Find $\Delta_\text{c}U$ and $\Delta_\text{c}H$ of ethanol at $298\ \text{K}$. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
        solution: md`**Heat released:** $q = C_\text{cal}\Delta T = (10.0)(1.366) = 13.66\ \text{kJ}$.

**Amount burnt:** $n = 0.460/46 = 0.0100\ \text{mol}$.

The bomb is at constant volume, so this heat gives $\Delta U$ (negative, since heat is released):

$$\Delta_\text{c}U = -\frac{13.66}{0.0100} = -1366\ \text{kJ mol}^{-1}.$$

**Convert to $\Delta H$:**

$$\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}, \qquad \Delta n_\text{g} = 2 - 3 = -1.$$

$$\Delta_\text{c}H = \Delta_\text{c}U + \Delta n_\text{g}RT = -1366 + (-1)\frac{(8.314)(298)}{1000} = -1366 - 2.48 = -1368.5\ \text{kJ mol}^{-1}.$$

Ethanol (liquid) and water (liquid) are not counted in $\Delta n_\text{g}$.`,
      },
      {
        kind: "example",
        id: "example-heating-gas",
        title: "Worked example: heating a gas at constant pressure",
        problem: md`$2.0\ \text{mol}$ of $\ce{N2}$ (ideal, $C_{V,\text{m}} = \tfrac52 R$) is heated at constant pressure from $300\ \text{K}$ to $400\ \text{K}$. Find $q$, $\Delta H$, $\Delta U$ and $w$. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
        solution: md`$C_{p,\text{m}} = C_{V,\text{m}} + R = \tfrac72 R$.

$$q = \Delta H = nC_{p,\text{m}}\Delta T = (2.0)\left(\tfrac72\right)(8.314)(100) = 5820\ \text{J}.$$

$$\Delta U = nC_{V,\text{m}}\Delta T = (2.0)\left(\tfrac52\right)(8.314)(100) = 4157\ \text{J}.$$

$$w = \Delta U - q = 4157 - 5820 = -1663\ \text{J}.$$

Check: $w = -p\Delta V = -nR\Delta T = -(2.0)(8.314)(100) = -1663\ \text{J}$. ✓ Of the heat supplied, $4157\ \text{J}$ raised the internal energy and $1663\ \text{J}$ was spent pushing back the atmosphere.`,
      },
      {
        kind: "check",
        id: "check-dh-equals-du",
        title: "Quick check",
        prompt: md`For which reaction is $\Delta H = \Delta U$ at constant temperature?`,
        options: [
          { id: "A", text: md`$\ce{H2(g) + Cl2(g) -> 2HCl(g)}$` },
          { id: "B", text: md`$\ce{N2(g) + 3H2(g) -> 2NH3(g)}$` },
          { id: "C", text: md`$\ce{PCl5(g) -> PCl3(g) + Cl2(g)}$` },
          { id: "D", text: md`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$` },
        ],
        correctOptionId: "A",
        explanation: md`$\Delta H - \Delta U = \Delta n_\text{g}RT$. For A, $\Delta n_\text{g} = 2 - 2 = 0$. For B it is $-2$, for C $+1$, and for D $0 - 3 = -3$ (liquid water does not count).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $H = U + pV$ is an extensive state function; $\Delta H = q_p$ and $\Delta U = q_V$ (only $pV$ work).
- $\Delta H = \Delta U + \Delta n_\text{g}RT$; count gaseous species only; $RT \approx 2.48\ \text{kJ mol}^{-1}$ at $298\ \text{K}$.
- $C = q/\Delta T$ (extensive); $C_\text{m}$ and $c$ are intensive.
- Ideal gas: $C_{p,\text{m}} - C_{V,\text{m}} = R$; $\Delta U = nC_{V,\text{m}}\Delta T$ and $\Delta H = nC_{p,\text{m}}\Delta T$ for any process.
- Standard state: pure substance at $1\ \text{bar}$ (solutes at unit concentration), at a stated temperature.
- Bomb calorimeter → $\Delta U$; constant-pressure calorimeter → $\Delta H$.`,
      },
    ],
  },
  notes: md`## Enthalpy and heat capacity

### Enthalpy
$$H = U + pV \qquad \Delta H = \Delta U + \Delta(pV)$$
- Extensive state function.
- Constant pressure, $pV$ work only: $\Delta H = q_p$. Constant volume: $\Delta U = q_V$.
- $\Delta H < 0$ exothermic; $\Delta H > 0$ endothermic.

### ΔH and ΔU for reactions
$$\Delta H = \Delta U + \Delta n_\text{g}RT$$
- $\Delta n_\text{g}$ = moles of gaseous products − moles of gaseous reactants (from the balanced equation).
- Solids and liquids: $\Delta H \approx \Delta U$.
- $RT = 2.478\ \text{kJ mol}^{-1}$ at $298\ \text{K}$; convert J → kJ.

### Heat capacity
| Quantity | Definition | Type |
|---|---|---|
| Heat capacity $C$ | $q/\Delta T$ | extensive |
| Molar $C_\text{m}$ | $C/n$ | intensive |
| Specific $c$ | $C/m$ | intensive |

- $C_{V,\text{m}} = \dfrac{\Delta U}{n\Delta T}$, $\ C_{p,\text{m}} = \dfrac{\Delta H}{n\Delta T}$.
- Ideal gas: $C_{p,\text{m}} - C_{V,\text{m}} = R$. Monatomic $\tfrac32R$, $\tfrac52R$; diatomic $\tfrac52R$, $\tfrac72R$.
- Ideal gas, any process: $\Delta U = nC_{V,\text{m}}\Delta T$, $\Delta H = nC_{p,\text{m}}\Delta T$.
- Mixture of ideal gases: add the contributions, $\Delta H = \sum n_iC_{p,\text{m},i}\Delta T$.
- Water: $c = 4.18\ \text{J K}^{-1}\text{g}^{-1}$, $C_\text{m} = 75.3\ \text{J K}^{-1}\text{mol}^{-1}$.

### Standard state
Pure substance at $1\ \text{bar}$ (gas behaving ideally); solute at unit concentration. Temperature must be specified; tables usually use $298\ \text{K}$.

### Calorimetry
- $q_\text{cal} = C_\text{cal}\Delta T$; $q_\text{reaction} = -q_\text{cal}$.
- Bomb (constant $V$) → $\Delta U$. Coffee cup (constant $p$) → $\Delta H$.
- Per mole: divide by the moles burnt.

### Common mistakes
- Counting $\ce{H2O(l)}$ or solids in $\Delta n_\text{g}$.
- Adding $\Delta n_\text{g}RT$ in J to $\Delta U$ in kJ.
- Using $T$ in °C in $\Delta n_\text{g}RT$.
- Forgetting the sign: a temperature rise in the calorimeter means the reaction released heat ($\Delta U < 0$).
- Confusing molar and specific heat capacities.`,
  practice: [
    {
      key: "chemical-thermodynamics-enthalpy-p1",
      subtopic: "standard-state",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which statement correctly describes the **standard state** of a pure substance used for thermochemical data?`,
      options: [
        { id: "A", text: md`The substance at $298\ \text{K}$ and $1\ \text{atm}$` },
        { id: "B", text: md`The pure substance at a pressure of $1\ \text{bar}$, at the temperature of interest (often, but not necessarily, $298\ \text{K}$)` },
        { id: "C", text: md`The substance at $273.15\ \text{K}$ and $1\ \text{bar}$` },
        { id: "D", text: md`One mole of the substance at $298\ \text{K}$, in any physical state` },
      ],
      correct: "B",
      hints: [
        "The standard state fixes the pressure. Does it fix the temperature?",
        "Think about why tables can list standard enthalpies at 500 K or 1000 K.",
      ],
      solution: md`The standard state is the **pure substance at $1\ \text{bar}$**. Temperature is not part of the definition: standard values can be quoted at any temperature, which must be stated. $298\ \text{K}$ is just the most common choice.

- A uses the old $1\ \text{atm}$ convention and wrongly fixes the temperature.
- C confuses the standard state with STP.
- D ignores both pressure and the specified phase.

Answer: **B**.`,
      commonMistakes: ["Equating the standard state with 298 K, or with STP."],
    },
    {
      key: "chemical-thermodynamics-enthalpy-p2",
      subtopic: "heat-capacity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For an ideal gas, $C_{p,\text{m}}$ is greater than $C_{V,\text{m}}$ because:`,
      options: [
        { id: "A", text: "at constant pressure, part of the heat supplied is used to do expansion work on the surroundings" },
        { id: "B", text: "at constant pressure, intermolecular attractions must be overcome as the gas expands" },
        { id: "C", text: "for the same temperature rise, the molecules gain more kinetic energy at constant pressure" },
        { id: "D", text: "at constant volume, part of the heat supplied is stored as potential energy of the walls" },
      ],
      correct: "A",
      hints: [
        "Apply the first law at constant pressure and at constant volume for the same ΔT.",
        "An ideal gas has no intermolecular forces, and its internal energy depends only on T.",
      ],
      solution: md`For the same $\Delta T$, $\Delta U = nC_{V,\text{m}}\Delta T$ is the same either way, because $U$ of an ideal gas depends only on $T$. At constant volume all the heat goes into $\Delta U$. At constant pressure the gas also expands and does work $p\Delta V = nR\Delta T$ on the surroundings, so extra heat is needed:

$$nC_{p,\text{m}}\Delta T = nC_{V,\text{m}}\Delta T + nR\Delta T \;\Rightarrow\; C_{p,\text{m}} - C_{V,\text{m}} = R.$$

B is wrong because an ideal gas has no intermolecular attractions; C is wrong because the kinetic energy gained depends only on $\Delta T$. Answer: **A**.`,
    },
    {
      key: "chemical-thermodynamics-enthalpy-p3",
      subtopic: "standard-state",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      tolerance: 3,
      unit: "kJ/mol",
      stem: md`$1.50\ \text{g}$ of glucose, $\ce{C6H12O6(s)}$ ($M = 180\ \text{g mol}^{-1}$), is burnt completely in a bomb calorimeter of heat capacity $9.20\ \text{kJ K}^{-1}$. The temperature rises by $2.53\ \text{K}$ near $298\ \text{K}$. The products are $\ce{CO2(g)}$ and $\ce{H2O(l)}$. Find $\Delta_\text{c}H$ of glucose in $\text{kJ mol}^{-1}$, to the nearest integer (include the sign).`,
      answer: -2793,
      hints: [
        md`The heat released is $C_\text{cal}\Delta T$; divide by the moles of glucose to get $\Delta_\text{c}U$.`,
        md`Write the balanced combustion equation and find $\Delta n_\text{g}$ before converting to $\Delta H$.`,
      ],
      solution: md`**Heat released:** $q = (9.20)(2.53) = 23.276\ \text{kJ}$.

**Moles:** $n = 1.50/180 = 0.008333\ \text{mol}$.

$$\Delta_\text{c}U = -\frac{23.276}{0.008333} = -2793\ \text{kJ mol}^{-1}.$$

**Convert to $\Delta H$:**

$$\ce{C6H12O6(s) + 6O2(g) -> 6CO2(g) + 6H2O(l)}, \qquad \Delta n_\text{g} = 6 - 6 = 0.$$

So $\Delta_\text{c}H = \Delta_\text{c}U = -2793\ \text{kJ mol}^{-1}$.`,
      commonMistakes: [
        "Counting the six H₂O as gas, giving Δn_g = +6 and an answer of about −2778 kJ/mol.",
        "Reporting a positive value: a temperature rise means heat was released.",
      ],
    },
    {
      key: "chemical-thermodynamics-enthalpy-p4",
      subtopic: "dh-du",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For the reaction $\ce{C(graphite) + 1/2 O2(g) -> CO(g)}$ at $298\ \text{K}$, $\Delta U = -111.7\ \text{kJ mol}^{-1}$. What is $\Delta H$? ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$-110.5\ \text{kJ mol}^{-1}$` },
        { id: "B", text: md`$-112.9\ \text{kJ mol}^{-1}$` },
        { id: "C", text: md`$-109.2\ \text{kJ mol}^{-1}$` },
        { id: "D", text: md`$-111.7\ \text{kJ mol}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`Graphite is a solid and does not count in $\Delta n_\text{g}$.`,
        md`$\Delta n_\text{g} = 1 - \tfrac12 = +\tfrac12$. Then $\Delta H = \Delta U + \Delta n_\text{g}RT$.`,
      ],
      solution: md`$$\Delta n_\text{g} = 1 - \tfrac12 = +\tfrac12.$$

$$\Delta H = \Delta U + \Delta n_\text{g}RT = -111.7 + \tfrac12\left(\frac{8.314 \times 298}{1000}\right) = -111.7 + 1.24 = -110.5\ \text{kJ mol}^{-1}.$$

Since gas is produced overall, $\Delta H$ is less negative than $\Delta U$.`,
      commonMistakes: [
        "Choosing B: subtracting Δn_g RT instead of adding it.",
        "Choosing C: taking Δn_g = 1 by ignoring the half mole of O₂ consumed.",
        "Choosing D: assuming ΔH = ΔU whenever a solid is involved.",
      ],
    },
    {
      key: "chemical-thermodynamics-enthalpy-p5",
      subtopic: "heat-capacity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 4.99,
      tolerance: 0.02,
      unit: "kJ",
      stem: md`A rigid, sealed vessel contains $1.0\ \text{mol}$ of helium and $1.0\ \text{mol}$ of nitrogen, both behaving ideally ($C_{V,\text{m}} = \tfrac32 R$ for He and $\tfrac52 R$ for $\ce{N2}$). The mixture is heated from $300\ \text{K}$ to $400\ \text{K}$. Find $\Delta H$ of the gas mixture, in kJ, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      hints: [
        md`$H$ is a state function. For an ideal gas $\Delta H = nC_{p,\text{m}}\Delta T$ for any process, even at constant volume.`,
        md`$C_{p,\text{m}}$ is $\tfrac52 R$ for He and $\tfrac72 R$ for $\ce{N2}$. Add the two contributions.`,
      ],
      solution: md`The heat absorbed at constant volume is $\Delta U$, not $\Delta H$. But because $H$ of an ideal gas depends only on $T$, we can still write $\Delta H = \sum n_iC_{p,\text{m},i}\Delta T$:

$$\Delta H = \left[(1.0)\left(\tfrac52 R\right) + (1.0)\left(\tfrac72 R\right)\right](100) = 6R(100) = 6(8.314)(100) = 4988\ \text{J} \approx 4.99\ \text{kJ}.$$

Check with $H = U + pV$: $\Delta U = (\tfrac32 + \tfrac52)R(100) = 3326\ \text{J}$ and $\Delta(pV) = n_\text{total}R\Delta T = (2.0)(8.314)(100) = 1663\ \text{J}$, so $\Delta H = 3326 + 1663 = 4988\ \text{J}$. ✓`,
      commonMistakes: [
        md`Answering $3.33\ \text{kJ}$: that is $q_V = \Delta U$. At constant volume the heat is not equal to $\Delta H$.`,
        "Using C_p for only one of the two gases.",
      ],
    },
  ],
};
