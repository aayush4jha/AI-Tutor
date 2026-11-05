import { md, type TopicContent } from "../../../types";

export const enthalpiesOfReactionsAndTransitions: TopicContent = {
  slug: "enthalpies-of-reactions-and-transitions",
  name: "Enthalpies of reaction, formation, combustion, phase change",
  difficulty: 3,
  estimatedMinutes: 90,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Enthalpies of bond dissociation, combustion, formation, atomization, sublimation, phase transition, hydration, ionization and solution",
    jee_advanced: "Enthalpy of reaction, fusion and vaporization, and lattice enthalpy",
  },
  prerequisites: ["hess-law"],
  subtopics: [
    { slug: "formation-combustion", name: "Standard enthalpies of formation and combustion" },
    { slug: "phase-transitions", name: "Fusion, vaporisation and sublimation" },
    { slug: "bond-enthalpy", name: "Bond dissociation and atomisation enthalpies" },
    { slug: "lattice-solution", name: "Lattice, ionisation, hydration and solution enthalpies" },
  ],
  objectives: [
    "Define the standard enthalpies of formation, combustion, atomisation, fusion, vaporisation and sublimation, and write the equation each refers to.",
    "Calculate a standard reaction enthalpy from enthalpies of formation.",
    "Estimate reaction enthalpies for gas-phase reactions from bond enthalpies.",
    "Construct a Born–Haber cycle to find a lattice enthalpy, and relate lattice, hydration and solution enthalpies.",
  ],
  misconceptions: [
    "Assigning ΔfH° = 0 to any element: it is zero only for the element in its reference (most stable) form, such as C(graphite), O₂(g) and Br₂(l), not C(diamond), O₃ or Br₂(g).",
    "Using bond enthalpies the wrong way round: ΔrH ≈ Σ(bonds broken) − Σ(bonds formed), which is reactants minus products.",
    "Forgetting to halve the bond enthalpy of Cl₂ (or F₂, O₂) in a Born–Haber cycle when only one atom is needed.",
    "Applying bond enthalpies to reactions involving liquids or solids without first converting them to gases.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta_\text{r}H^\circ = \sum \nu\,\Delta_\text{f}H^\circ(\text{products}) - \sum \nu\,\Delta_\text{f}H^\circ(\text{reactants})`, description: "Reaction enthalpy from formation enthalpies (ν = stoichiometric coefficients)" },
    { latex: String.raw`\Delta_\text{r}H \approx \sum \text{BE}(\text{bonds broken}) - \sum \text{BE}(\text{bonds formed})`, description: "Estimate for gas-phase reactions from mean bond enthalpies" },
    { latex: String.raw`\Delta_\text{sub}H = \Delta_\text{fus}H + \Delta_\text{vap}H`, description: "At the same temperature (Hess's law)" },
    { latex: String.raw`\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H`, description: "Lattice enthalpy taken as the positive dissociation enthalpy of the solid" },
    { latex: String.raw`\Delta_\text{f}H = \Delta_\text{sub}H + \Delta_\text{i}H + \tfrac12\Delta_\text{bond}H + \Delta_\text{eg}H - \Delta_\text{lattice}H`, description: "Born–Haber cycle for an MX solid such as NaCl" },
  ],
  lesson: {
    title: "Enthalpies of Reaction, Formation, Combustion and Phase Change",
    overview: md`Chemists have given names to the enthalpy changes of the most useful reactions: forming a compound from its elements, burning a fuel, melting, boiling, breaking a bond, pulling an ionic crystal apart, and dissolving a salt. Each one is defined by a specific equation, and getting that equation right is half of every problem. In this lesson you will learn the definitions, use formation enthalpies to compute any reaction enthalpy, estimate enthalpies from bond enthalpies, and build a Born–Haber cycle for an ionic solid.`,
    sections: [
      {
        kind: "concept",
        id: "formation-and-combustion",
        title: "Enthalpies of formation and combustion",
        markdown: md`**Standard enthalpy of formation** $\Delta_\text{f}H^\circ$: the enthalpy change when **one mole** of a compound is formed from its elements, each in its **reference state** (the most stable form at $1\ \text{bar}$ and the stated temperature).

$$\ce{C(graphite) + 2H2(g) -> CH4(g)} \qquad \Delta_\text{f}H^\circ = -74.8\ \text{kJ mol}^{-1}$$

By definition $\Delta_\text{f}H^\circ = 0$ for an element in its reference state: $\ce{C(graphite)}$, $\ce{O2(g)}$, $\ce{N2(g)}$, $\ce{Br2(l)}$, $\ce{Hg(l)}$, $\ce{Na(s)}$. It is **not** zero for $\ce{C(diamond)}$ ($+1.9$), $\ce{O3(g)}$ ($+142.7$) or $\ce{Br2(g)}$.

**Reaction enthalpy from formation enthalpies.** Imagine breaking the reactants down to their elements (the reverse of formation) and then building the products. By Hess's law:

$$\Delta_\text{r}H^\circ = \sum \nu\,\Delta_\text{f}H^\circ(\text{products}) - \sum \nu\,\Delta_\text{f}H^\circ(\text{reactants}).$$

**Standard enthalpy of combustion** $\Delta_\text{c}H^\circ$: the enthalpy change when one mole of a substance burns completely in oxygen, all reactants and products in their standard states. Carbon goes to $\ce{CO2(g)}$ and hydrogen to $\ce{H2O(l)}$. It is always negative. The **calorific value** is the heat per gram: for methane, $890.3/16 = 55.6\ \text{kJ g}^{-1}$, which is why LPG and CNG are such good fuels.`,
      },
      {
        kind: "concept",
        id: "phase-transitions",
        title: "Enthalpies of phase transitions",
        markdown: md`A phase transition at constant temperature and pressure absorbs or releases heat without changing the temperature.

| Transition | Symbol | Water |
|---|---|---|
| Fusion: solid → liquid | $\Delta_\text{fus}H^\circ$ | $6.01\ \text{kJ mol}^{-1}$ at $273\ \text{K}$ |
| Vaporisation: liquid → gas | $\Delta_\text{vap}H^\circ$ | $40.79\ \text{kJ mol}^{-1}$ at $373\ \text{K}$; $44.0$ at $298\ \text{K}$ |
| Sublimation: solid → gas | $\Delta_\text{sub}H^\circ$ | $\approx 51\ \text{kJ mol}^{-1}$ near $273\ \text{K}$ |

All three are positive: energy is needed to overcome intermolecular attractions. Vaporisation needs much more than fusion because the molecules must be pulled completely apart, not merely loosened. The reverse transitions (freezing, condensation, deposition) have the same magnitudes with a negative sign.

Since solid → gas can be done as solid → liquid → gas, Hess's law gives, at the same temperature,

$$\Delta_\text{sub}H = \Delta_\text{fus}H + \Delta_\text{vap}H.$$

The large value of $\Delta_\text{vap}H$ for water (strong hydrogen bonding) is why sweating cools us so effectively.`,
      },
      {
        kind: "concept",
        id: "bond-enthalpies",
        title: "Bond and atomisation enthalpies",
        markdown: md`**Bond dissociation enthalpy** $\Delta_\text{bond}H^\circ$: the enthalpy needed to break one mole of a particular bond in the gas phase, giving gaseous atoms or fragments. It is always positive.

$$\ce{H2(g) -> 2H(g)} \qquad \Delta_\text{bond}H^\circ = +435\ \text{kJ mol}^{-1}$$

**Enthalpy of atomisation** $\Delta_\text{a}H^\circ$: the enthalpy to break one mole of a substance completely into gaseous atoms. For $\ce{CH4(g) -> C(g) + 4H(g)}$, $\Delta_\text{a}H^\circ = 1665\ \text{kJ mol}^{-1}$. The four C–H bonds break with different energies one after another, so we use the **mean bond enthalpy**, $1665/4 = 416\ \text{kJ mol}^{-1}$. For a solid element such as graphite, the atomisation enthalpy ($\approx 717\ \text{kJ mol}^{-1}$) equals its sublimation enthalpy to atoms.

**Estimating a reaction enthalpy.** Picture every reactant bond breaking (energy in) and every product bond forming (energy out). For a reaction in which **all species are gases**:

$$\Delta_\text{r}H \approx \sum \text{BE}(\text{bonds broken}) - \sum \text{BE}(\text{bonds formed}).$$

Example: $\ce{CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)}$ with BE(C–H) $= 414$, BE(Cl–Cl) $= 243$, BE(C–Cl) $= 330$, BE(H–Cl) $= 431\ \text{kJ mol}^{-1}$. Only one C–H and one Cl–Cl break; one C–Cl and one H–Cl form:

$$\Delta_\text{r}H \approx (414 + 243) - (330 + 431) = -104\ \text{kJ mol}^{-1}.$$

The result is only an estimate, because a mean bond enthalpy is an average over many molecules.`,
      },
      {
        kind: "concept",
        id: "ionic-enthalpies",
        title: "Lattice, hydration and solution enthalpies",
        markdown: md`**Ionisation enthalpy** $\Delta_\text{i}H$: the enthalpy to remove an electron from one mole of gaseous atoms, $\ce{Na(g) -> Na+(g) + e-}$ ($+496\ \text{kJ mol}^{-1}$). **Electron gain enthalpy** $\Delta_\text{eg}H$: the enthalpy when one mole of gaseous atoms gains an electron, $\ce{Cl(g) + e- -> Cl-(g)}$ ($-348.6\ \text{kJ mol}^{-1}$).

**Lattice enthalpy** (NCERT convention): the enthalpy to separate one mole of an ionic solid into its gaseous ions. It is positive:

$$\ce{NaCl(s) -> Na+(g) + Cl-(g)} \qquad \Delta_\text{lattice}H^\circ = +788\ \text{kJ mol}^{-1}$$

It cannot be measured directly, so we find it from a **Born–Haber cycle**: the formation of the solid from its elements equals the sum of steps through gaseous atoms and ions (see the worked example).

**Hydration enthalpy** $\Delta_\text{hyd}H$: the enthalpy when one mole of gaseous ions dissolves in water to give hydrated ions. It is negative, larger for small, highly charged ions.

**Enthalpy of solution** $\Delta_\text{sol}H$: the enthalpy when one mole of a substance dissolves in a large amount of solvent. Dissolving an ionic solid can be pictured as first separating the lattice, then hydrating the ions:

$$\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H.$$

For NaCl, $\Delta_\text{sol}H = +3.9\ \text{kJ mol}^{-1}$, so $\Delta_\text{hyd}H(\ce{Na+} + \ce{Cl-}) = 3.9 - 788 = -784.1\ \text{kJ mol}^{-1}$. The two large terms nearly cancel, which is why dissolving salt barely changes the temperature of water.`,
      },
      {
        kind: "example",
        id: "example-propane",
        title: "Worked example: combustion enthalpy from formation data",
        problem: md`Find $\Delta_\text{c}H^\circ$ of propane at $298\ \text{K}$ given $\Delta_\text{f}H^\circ$: $\ce{C3H8(g)}$ $-103.8$, $\ce{CO2(g)}$ $-393.5$, $\ce{H2O(l)}$ $-285.8\ \text{kJ mol}^{-1}$.`,
        solution: md`Balanced combustion equation (one mole of propane):

$$\ce{C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(l)}$$

$\Delta_\text{f}H^\circ(\ce{O2}) = 0$.

$$\Delta_\text{c}H^\circ = \left[3(-393.5) + 4(-285.8)\right] - \left[(-103.8) + 5(0)\right]$$

$$= (-1180.5 - 1143.2) + 103.8 = -2219.9\ \text{kJ mol}^{-1}.$$

About $2220\ \text{kJ}$ is released per mole ($44\ \text{g}$) of propane, the main component of LPG.`,
      },
      {
        kind: "example",
        id: "example-born-haber",
        title: "Worked example: Born–Haber cycle for NaCl",
        problem: md`Use the data below ($\text{kJ mol}^{-1}$) to find the lattice enthalpy of NaCl, defined as $\ce{NaCl(s) -> Na+(g) + Cl-(g)}$.

- Sublimation of sodium, $\ce{Na(s) -> Na(g)}$: $+108.4$
- Ionisation enthalpy of sodium: $+496$
- Bond dissociation enthalpy of $\ce{Cl2}$: $+242$
- Electron gain enthalpy of chlorine: $-348.6$
- $\Delta_\text{f}H^\circ(\ce{NaCl, s})$: $-411.2$`,
        solution: md`Route from the elements to gaseous ions:

| Step | Equation | $\Delta H$ (kJ) |
|---|---|---|
| sublimation | $\ce{Na(s) -> Na(g)}$ | $+108.4$ |
| ionisation | $\ce{Na(g) -> Na+(g) + e-}$ | $+496$ |
| half bond dissociation | $\ce{1/2 Cl2(g) -> Cl(g)}$ | $\tfrac12(242) = +121$ |
| electron gain | $\ce{Cl(g) + e- -> Cl-(g)}$ | $-348.6$ |

Total for $\ce{Na(s) + 1/2 Cl2(g) -> Na+(g) + Cl-(g)}$: $108.4 + 496 + 121 - 348.6 = +376.8\ \text{kJ}$.

The direct route goes from the elements to $\ce{NaCl(s)}$ ($-411.2$) and then to the ions ($+\Delta_\text{lattice}H$). Hess's law:

$$-411.2 + \Delta_\text{lattice}H = 376.8 \quad\Rightarrow\quad \Delta_\text{lattice}H = +788.0\ \text{kJ mol}^{-1}.$$

The huge lattice enthalpy is what makes the overall formation exothermic even though forming the gaseous ions costs energy.`,
      },
      {
        kind: "check",
        id: "check-formation",
        title: "Quick check",
        prompt: md`For which reaction is $\Delta_\text{r}H^\circ$ equal to the standard enthalpy of formation of the product?`,
        options: [
          { id: "A", text: md`$\ce{C(graphite) + O2(g) -> CO2(g)}$` },
          { id: "B", text: md`$\ce{C(diamond) + O2(g) -> CO2(g)}$` },
          { id: "C", text: md`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$` },
          { id: "D", text: md`$\ce{CO(g) + 1/2 O2(g) -> CO2(g)}$` },
        ],
        correctOptionId: "A",
        explanation: md`A formation reaction makes **one mole** of the compound from its elements in their **reference states**. A fits. B uses diamond, not the reference form graphite. C makes two moles. D starts from a compound, CO.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\Delta_\text{f}H^\circ$: one mole of compound from elements in reference states; zero for elements in their reference states.
- $\Delta_\text{r}H^\circ = \sum\nu\Delta_\text{f}H^\circ(\text{products}) - \sum\nu\Delta_\text{f}H^\circ(\text{reactants})$.
- $\Delta_\text{c}H^\circ$: one mole burnt completely, to $\ce{CO2(g)}$ and $\ce{H2O(l)}$; always negative.
- $\Delta_\text{fus}H$, $\Delta_\text{vap}H$, $\Delta_\text{sub}H > 0$; $\Delta_\text{sub}H = \Delta_\text{fus}H + \Delta_\text{vap}H$.
- Gas-phase estimate: $\Delta_\text{r}H \approx \sum\text{BE}(\text{broken}) - \sum\text{BE}(\text{formed})$.
- Lattice enthalpy (dissociation, positive) from a Born–Haber cycle; $\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H$.`,
      },
    ],
  },
  notes: md`## Named enthalpy changes

### Formation and combustion
- $\Delta_\text{f}H^\circ$: 1 mol compound from elements in their reference states. $\Delta_\text{f}H^\circ = 0$ for $\ce{C(graphite)}$, $\ce{H2(g)}$, $\ce{O2(g)}$, $\ce{Br2(l)}$, $\ce{Hg(l)}$, metals in their usual solid form.
$$\Delta_\text{r}H^\circ = \sum\nu\,\Delta_\text{f}H^\circ(\text{P}) - \sum\nu\,\Delta_\text{f}H^\circ(\text{R})$$
- $\Delta_\text{c}H^\circ$: 1 mol burnt completely in $\ce{O2}$; products $\ce{CO2(g)}$, $\ce{H2O(l)}$. Always negative. Calorific value = $\lvert\Delta_\text{c}H\rvert / M$.

### Phase transitions (all positive in the forward direction)
| Transition | Water |
|---|---|
| $\Delta_\text{fus}H$ | $6.01\ \text{kJ mol}^{-1}$ (273 K) |
| $\Delta_\text{vap}H$ | $40.79$ (373 K), $44.0$ (298 K) |
| $\Delta_\text{sub}H = \Delta_\text{fus}H + \Delta_\text{vap}H$ | same temperature |

### Bond enthalpies
- Bond dissociation enthalpy: break one mole of a specific bond, gas phase, always positive.
- Mean bond enthalpy: average over equivalent bonds, e.g. C–H in $\ce{CH4}$ $= 1665/4 = 416\ \text{kJ mol}^{-1}$.
- Atomisation enthalpy: substance → gaseous atoms. For graphite $\approx 717\ \text{kJ mol}^{-1}$.
$$\Delta_\text{r}H \approx \sum\text{BE}(\text{broken}) - \sum\text{BE}(\text{formed}) \quad (\text{all gases})$$
- If a reactant is solid or liquid, first add its atomisation or vaporisation enthalpy.

### Ionic solids
- Ionisation enthalpy $\Delta_\text{i}H > 0$; electron gain enthalpy $\Delta_\text{eg}H$ usually $< 0$ for the first electron.
- Lattice enthalpy: $\ce{MX(s) -> M+(g) + X-(g)}$, positive (NCERT convention).
- Born–Haber (MX): $\Delta_\text{f}H = \Delta_\text{sub}H(\text{M}) + \Delta_\text{i}H(\text{M}) + \tfrac12\Delta_\text{bond}H(\ce{X2}) + \Delta_\text{eg}H(\text{X}) - \Delta_\text{lattice}H$.
- NaCl: $108.4 + 496 + 121 - 348.6 - 788 = -411.2\ \text{kJ mol}^{-1}$.
- $\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H$; $\Delta_\text{hyd}H < 0$.

### Common mistakes
- $\Delta_\text{f}H^\circ \ne 0$ for diamond, ozone, $\ce{Br2(g)}$, atoms such as $\ce{H(g)}$.
- Products minus reactants for bond enthalpies (it is reactants minus products).
- Forgetting coefficients, or the factor $\tfrac12$ for $\ce{Cl2}$.
- Mixing the sign conventions for lattice enthalpy; always check the equation it refers to.`,
  practice: [
    {
      key: "chemical-thermodynamics-rxn-enthalpy-p1",
      subtopic: "formation-combustion",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For which of the following is the standard enthalpy of formation zero at $298\ \text{K}$?`,
      options: [
        { id: "A", text: md`$\ce{O3(g)}$` },
        { id: "B", text: md`$\ce{C(diamond)}$` },
        { id: "C", text: md`$\ce{Br2(l)}$` },
        { id: "D", text: md`$\ce{H(g)}$` },
      ],
      correct: "C",
      hints: [
        "ΔfH° is zero only for an element in its reference (most stable) state at 1 bar and 298 K.",
        "What is the physical state of bromine at room temperature?",
      ],
      solution: md`Bromine is a liquid at $298\ \text{K}$ and $1\ \text{bar}$, so $\ce{Br2(l)}$ is its reference state and $\Delta_\text{f}H^\circ = 0$.

- $\ce{O3}$ is not the reference form of oxygen ($\ce{O2}$ is): $\Delta_\text{f}H^\circ = +142.7\ \text{kJ mol}^{-1}$.
- Diamond is not the reference form of carbon (graphite is): $+1.9\ \text{kJ mol}^{-1}$.
- Atomic hydrogen requires breaking H–H bonds: $+218\ \text{kJ mol}^{-1}$.

Answer: **C**.`,
    },
    {
      key: "chemical-thermodynamics-rxn-enthalpy-p2",
      subtopic: "bond-enthalpy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Using the bond enthalpies H–H $= 436$, Cl–Cl $= 243$ and H–Cl $= 432\ \text{kJ mol}^{-1}$, estimate $\Delta_\text{r}H$ for $\ce{H2(g) + Cl2(g) -> 2HCl(g)}$.`,
      options: [
        { id: "A", text: md`$-185\ \text{kJ}$` },
        { id: "B", text: md`$+185\ \text{kJ}$` },
        { id: "C", text: md`$+247\ \text{kJ}$` },
        { id: "D", text: md`$-247\ \text{kJ}$` },
      ],
      correct: "A",
      hints: [
        md`$\Delta_\text{r}H \approx \sum\text{BE}(\text{broken}) - \sum\text{BE}(\text{formed})$.`,
        "Two H–Cl bonds are formed.",
      ],
      solution: md`Bonds broken: one H–H and one Cl–Cl, $436 + 243 = 679\ \text{kJ}$.

Bonds formed: two H–Cl, $2 \times 432 = 864\ \text{kJ}$.

$$\Delta_\text{r}H \approx 679 - 864 = -185\ \text{kJ}.$$`,
      commonMistakes: [
        "Choosing B: products minus reactants.",
        "Choosing C or D: counting only one H–Cl bond formed.",
      ],
    },
    {
      key: "chemical-thermodynamics-rxn-enthalpy-p3",
      subtopic: "formation-combustion",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: -24.8,
      tolerance: 0.15,
      unit: "kJ",
      stem: md`Iron is extracted in a blast furnace by $\ce{Fe2O3(s) + 3CO(g) -> 2Fe(s) + 3CO2(g)}$. Using $\Delta_\text{f}H^\circ$ values (kJ mol⁻¹) $\ce{Fe2O3(s)}$ $-824.2$, $\ce{CO(g)}$ $-110.5$ and $\ce{CO2(g)}$ $-393.5$, find $\Delta_\text{r}H^\circ$ in kJ, correct to one decimal place.`,
      hints: [
        md`$\Delta_\text{f}H^\circ(\ce{Fe, s}) = 0$.`,
        md`$\Delta_\text{r}H^\circ = 3(-393.5) - \left[(-824.2) + 3(-110.5)\right]$.`,
      ],
      solution: md`$$\Delta_\text{r}H^\circ = \left[2(0) + 3(-393.5)\right] - \left[(-824.2) + 3(-110.5)\right]$$

$$= -1180.5 - (-824.2 - 331.5) = -1180.5 + 1155.7 = -24.8\ \text{kJ}.$$

The reduction is only mildly exothermic.`,
      commonMistakes: [
        "Forgetting the coefficient 3 on CO, which gives −245.8 kJ.",
        "Subtracting products from reactants, which gives +24.8 kJ.",
      ],
    },
    {
      key: "chemical-thermodynamics-rxn-enthalpy-p4",
      subtopic: "lattice-solution",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Use the following data ($\text{kJ mol}^{-1}$) to find the lattice enthalpy of KCl, defined for $\ce{KCl(s) -> K+(g) + Cl-(g)}$:

$\Delta_\text{f}H^\circ(\ce{KCl, s}) = -437$; sublimation of K $= +89$; ionisation enthalpy of K $= +419$; bond dissociation enthalpy of $\ce{Cl2} = +243$; electron gain enthalpy of Cl $= -349$.`,
      options: [
        { id: "A", text: md`$+717.5\ \text{kJ mol}^{-1}$` },
        { id: "B", text: md`$+839\ \text{kJ mol}^{-1}$` },
        { id: "C", text: md`$-717.5\ \text{kJ mol}^{-1}$` },
        { id: "D", text: md`$+1415.5\ \text{kJ mol}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`Go from $\ce{K(s) + 1/2 Cl2(g)}$ to $\ce{K+(g) + Cl-(g)}$ by two routes.`,
        md`Only half a mole of $\ce{Cl2}$ is needed, so use $\tfrac12(243)$. The electron gain enthalpy is negative.`,
      ],
      solution: md`Route via gaseous atoms:

$$89 + 419 + \tfrac12(243) + (-349) = 89 + 419 + 121.5 - 349 = +280.5\ \text{kJ}.$$

Route via the solid: $-437 + \Delta_\text{lattice}H$.

Equating (Hess's law):

$$\Delta_\text{lattice}H = 280.5 + 437 = +717.5\ \text{kJ mol}^{-1}.$$

It is positive because separating the solid into gaseous ions requires energy.`,
      commonMistakes: [
        "Choosing B: using the full Cl–Cl bond enthalpy instead of half of it.",
        "Choosing C: reporting the enthalpy of forming the lattice from the ions, not the dissociation enthalpy defined in the question.",
        "Choosing D: treating the electron gain enthalpy as +349.",
      ],
    },
    {
      key: "chemical-thermodynamics-rxn-enthalpy-p5",
      subtopic: "bond-enthalpy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "kJ/mol",
      stem: md`Estimate the standard enthalpy of formation of ethane, $\ce{2C(graphite) + 3H2(g) -> C2H6(g)}$, in $\text{kJ mol}^{-1}$ (include the sign), using: enthalpy of atomisation of graphite $= 717$; bond enthalpies H–H $= 436$, C–H $= 414$, C–C $= 347\ \text{kJ mol}^{-1}$.`,
      answer: -89,
      hints: [
        "Graphite is a solid, so bond enthalpies cannot be applied to it directly. First convert it to gaseous carbon atoms.",
        md`Energy in: $2(717) + 3(436)$. Energy out: $6(\text{C–H}) + 1(\text{C–C})$.`,
      ],
      solution: md`Break everything on the left into gaseous atoms:

- $\ce{2C(graphite) -> 2C(g)}$: $2 \times 717 = 1434\ \text{kJ}$
- $\ce{3H2(g) -> 6H(g)}$: $3 \times 436 = 1308\ \text{kJ}$

Form the bonds of ethane from the atoms: six C–H and one C–C,

$$6(414) + 347 = 2484 + 347 = 2831\ \text{kJ released}.$$

$$\Delta_\text{f}H \approx (1434 + 1308) - 2831 = -89\ \text{kJ mol}^{-1}.$$

The experimental value is $-84\ \text{kJ mol}^{-1}$; mean bond enthalpies give only an estimate.`,
      commonMistakes: [
        "Leaving out the atomisation of graphite, which gives −1523 kJ/mol.",
        "Counting only three C–H bonds (one per H₂ molecule) instead of six.",
      ],
    },
  ],
};
