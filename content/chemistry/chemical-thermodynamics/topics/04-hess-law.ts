import { md, type TopicContent } from "../../../types";

export const hessLaw: TopicContent = {
  slug: "hess-law",
  name: "Hess's law of constant heat summation",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Hess's law of constant heat summation",
    jee_advanced: "Hess's law",
  },
  prerequisites: ["enthalpy-and-heat-capacity"],
  subtopics: [
    { slug: "thermochemical-equations", name: "Thermochemical equations" },
    { slug: "statement", name: "Statement and basis of Hess's law" },
    { slug: "combining-equations", name: "Combining equations to reach a target" },
  ],
  objectives: [
    "Write thermochemical equations with physical states and apply the rules for reversing and scaling them.",
    "Explain Hess's law as a consequence of enthalpy being a state function.",
    "Calculate an unknown reaction enthalpy by combining given thermochemical equations.",
  ],
  misconceptions: [
    "Forgetting to change the sign of ΔH when an equation is reversed.",
    "Scaling an equation by a factor but leaving its ΔH unchanged.",
    "Ignoring physical states: ΔH for forming H₂O(l) and H₂O(g) differ by the enthalpy of vaporisation (about 44 kJ per mole at 298 K).",
    "Adding all the given ΔH values without checking that the intermediate species cancel.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta_\text{r}H = \Delta H_1 + \Delta H_2 + \cdots`, description: "Hess's law: ΔH of a route equals the sum of ΔH of its steps" },
    { latex: String.raw`\Delta H_{\text{reverse}} = -\Delta H_{\text{forward}}`, description: "Reversing an equation changes the sign of ΔH" },
    { latex: String.raw`\Delta H(k \times \text{equation}) = k\,\Delta H`, description: "Multiplying an equation by k multiplies ΔH by k" },
  ],
  lesson: {
    title: "Hess's Law of Constant Heat Summation",
    overview: md`Some reaction enthalpies cannot be measured directly. You cannot burn graphite to carbon monoxide without some carbon dioxide forming, and you cannot make methane from carbon and hydrogen in a calorimeter. Hess's law gets round this: because enthalpy is a state function, ΔH for a reaction is the same however we imagine carrying it out. In this lesson you will learn to treat thermochemical equations like algebraic equations, reversing, scaling and adding them to reach any target reaction.`,
    sections: [
      {
        kind: "concept",
        id: "thermochemical-equations",
        title: "Thermochemical equations",
        markdown: md`A **thermochemical equation** is a balanced equation with the physical state of every species and the enthalpy change for the reaction *as written*:

$$\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)} \qquad \Delta_\text{r}H^\circ = -890.3\ \text{kJ mol}^{-1}$$

The "per mole" means per mole of reaction as written: here, per mole of $\ce{CH4}$ burnt and per 2 mol of water formed.

Three rules follow from $H$ being an extensive state function:

1. **States matter.** $\ce{H2(g) + 1/2 O2(g) -> H2O(l)}$ has $\Delta H = -285.8\ \text{kJ}$, but forming $\ce{H2O(g)}$ releases only $-241.8\ \text{kJ}$; the difference is the enthalpy of vaporisation, $44.0\ \text{kJ}$ at $298\ \text{K}$.
2. **Reversing** an equation changes the sign of $\Delta H$. If burning methane releases $890.3\ \text{kJ}$, regenerating it from the products would absorb $890.3\ \text{kJ}$.
3. **Scaling** an equation by a factor $k$ scales $\Delta H$ by $k$, because enthalpy is extensive. Fractional coefficients such as $\tfrac12\ce{O2}$ are allowed, since they mean moles, not molecules.`,
      },
      {
        kind: "concept",
        id: "statement",
        title: "Hess's law and why it works",
        markdown: md`**Hess's law:** if a reaction takes place in several steps, its standard enthalpy change is the sum of the standard enthalpy changes of the steps, at the same temperature.

The reason is that $H$ is a **state function**. Picture the reactants as one state and the products as another. Going directly, or through any set of intermediates, the system starts and ends at the same two states, so the enthalpy change is identical.

For carbon burning:

- Direct route: $\ce{C(graphite) + O2(g) -> CO2(g)}$, $\ \Delta H = -393.5\ \text{kJ}$.
- Two-step route: $\ce{C(graphite) + 1/2 O2(g) -> CO(g)}$, $\ \Delta H_1$, then $\ce{CO(g) + 1/2 O2(g) -> CO2(g)}$, $\ \Delta H_2 = -283.0\ \text{kJ}$.

Hess's law requires $\Delta H_1 + \Delta H_2 = -393.5\ \text{kJ}$, so $\Delta H_1 = -110.5\ \text{kJ}$, an enthalpy that cannot be measured directly because some $\ce{CO2}$ always forms.

If Hess's law failed, we could go forward by one route and back by another and gain energy from nothing, contradicting the first law.`,
      },
      {
        kind: "concept",
        id: "algebra-method",
        title: "Combining equations: a step-by-step method",
        markdown: md`To find $\Delta H$ for a **target** equation from a set of given equations:

1. **Write the target** clearly, with states.
2. **Pick a species that appears in only one given equation.** That equation must be used so that the species ends up on the correct side with the correct coefficient. Reverse it if necessary (change the sign of $\Delta H$) and scale it (multiply $\Delta H$).
3. **Repeat** for the remaining species.
4. **Add** the adjusted equations. Every species not in the target must cancel. Add the adjusted $\Delta H$ values.
5. **Check** that the sum reproduces the target exactly, including states.

A useful shortcut when all data are **combustion** enthalpies: reactants burn and products "un-burn", so

$$\Delta_\text{r}H = \sum \Delta_\text{c}H(\text{reactants}) - \sum \Delta_\text{c}H(\text{products}).$$

Notice the order: reactants minus products, the opposite of the formation-enthalpy rule you will meet in the next topic.`,
      },
      {
        kind: "example",
        id: "example-methane",
        title: "Worked example: enthalpy of formation of methane",
        problem: md`Use the following data at $298\ \text{K}$ to find $\Delta H$ for $\ce{C(graphite) + 2H2(g) -> CH4(g)}$.

1. $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$, $\ \Delta H_1 = -890.3\ \text{kJ}$
2. $\ce{C(graphite) + O2(g) -> CO2(g)}$, $\ \Delta H_2 = -393.5\ \text{kJ}$
3. $\ce{H2(g) + 1/2 O2(g) -> H2O(l)}$, $\ \Delta H_3 = -285.8\ \text{kJ}$`,
        solution: md`**Carbon** appears only in (2), on the left as in the target: use (2) as it is.

**Hydrogen** appears only in (3); we need $2\ce{H2}$ on the left: use $2 \times (3)$.

**Methane** appears only in (1), on the left; we need it on the right: reverse (1).

| Step | Equation | $\Delta H$ (kJ) |
|---|---|---|
| (2) | $\ce{C + O2 -> CO2}$ | $-393.5$ |
| $2 \times$ (3) | $\ce{2H2 + O2 -> 2H2O(l)}$ | $-571.6$ |
| reverse (1) | $\ce{CO2 + 2H2O(l) -> CH4 + 2O2}$ | $+890.3$ |

Adding: $\ce{CO2}$, $\ce{2H2O}$ and $\ce{2O2}$ cancel, leaving $\ce{C(graphite) + 2H2(g) -> CH4(g)}$.

$$\Delta H = -393.5 - 571.6 + 890.3 = -74.8\ \text{kJ mol}^{-1}.$$`,
      },
      {
        kind: "example",
        id: "example-hydrogenation",
        title: "Worked example: the combustion shortcut",
        problem: md`The standard enthalpies of combustion at $298\ \text{K}$ are $-1411\ \text{kJ mol}^{-1}$ for ethene, $-286\ \text{kJ mol}^{-1}$ for hydrogen and $-1560\ \text{kJ mol}^{-1}$ for ethane. Find $\Delta H$ for the hydrogenation $\ce{C2H4(g) + H2(g) -> C2H6(g)}$.`,
        solution: md`Burn the reactants (forward combustion equations) and "un-burn" the product (reversed combustion of ethane):

$$\Delta H = \Delta_\text{c}H(\ce{C2H4}) + \Delta_\text{c}H(\ce{H2}) - \Delta_\text{c}H(\ce{C2H6})$$

$$\Delta H = (-1411) + (-286) - (-1560) = -137\ \text{kJ mol}^{-1}.$$

Check by adding the equations: $\ce{C2H4 + 3O2 -> 2CO2 + 2H2O}$ and $\ce{H2 + 1/2 O2 -> H2O}$ plus $\ce{2CO2 + 3H2O -> C2H6 + 7/2 O2}$ give exactly $\ce{C2H4 + H2 -> C2H6}$, with the $\ce{O2}$, $\ce{CO2}$ and $\ce{H2O}$ cancelling.`,
      },
      {
        kind: "check",
        id: "check-reverse-scale",
        title: "Quick check",
        prompt: md`Given $\ce{A -> B}$, $\Delta H_1$ and $\ce{2B -> C}$, $\Delta H_2$. What is $\Delta H$ for $\ce{C -> 2A}$?`,
        options: [
          { id: "A", text: md`$-2\Delta H_1 - \Delta H_2$` },
          { id: "B", text: md`$2\Delta H_1 + \Delta H_2$` },
          { id: "C", text: md`$-\Delta H_1 - \Delta H_2$` },
          { id: "D", text: md`$\Delta H_2 - 2\Delta H_1$` },
        ],
        correctOptionId: "A",
        explanation: md`Doubling the first equation gives $\ce{2A -> 2B}$ with $2\Delta H_1$; adding the second gives $\ce{2A -> C}$ with $2\Delta H_1 + \Delta H_2$. The target is the reverse, so $\Delta H = -(2\Delta H_1 + \Delta H_2) = -2\Delta H_1 - \Delta H_2$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A thermochemical equation gives $\Delta H$ for the reaction as written, with states.
- Reverse an equation: change the sign of $\Delta H$. Multiply by $k$: multiply $\Delta H$ by $k$.
- Hess's law: $\Delta H$ is the same for every route between the same reactants and products, because $H$ is a state function.
- Method: place each species using the one equation that contains it, adjust, add, and check that intermediates cancel.
- With combustion data: $\Delta_\text{r}H = \sum\Delta_\text{c}H(\text{reactants}) - \sum\Delta_\text{c}H(\text{products})$.
- Watch physical states: $\ce{H2O(l)}$ and $\ce{H2O(g)}$ differ by $44.0\ \text{kJ mol}^{-1}$ at $298\ \text{K}$.`,
      },
    ],
  },
  notes: md`## Hess's law

### Thermochemical equations
- Balanced equation + physical states + $\Delta_\text{r}H$ for the reaction **as written**.
- Fractional coefficients are allowed ($\tfrac12\ce{O2}$ means half a mole).
- States change $\Delta H$: $\ce{H2O(l)}$ vs $\ce{H2O(g)}$ differ by $\Delta_\text{vap}H = 44.0\ \text{kJ mol}^{-1}$ at $298\ \text{K}$; graphite vs diamond differ by $1.9\ \text{kJ mol}^{-1}$.

### Rules
| Operation on the equation | Effect on $\Delta H$ |
|---|---|
| Reverse | change sign |
| Multiply by $k$ | multiply by $k$ |
| Add equations | add $\Delta H$ values |

### Hess's law
The enthalpy change of a reaction is the same whether it occurs in one step or many, provided the initial and final states (and temperature) are the same:
$$\Delta_\text{r}H = \Delta H_1 + \Delta H_2 + \cdots$$
Basis: $H$ is a state function. A violation would allow energy to be created in a cycle.

### Method for combining equations
1. Write the target with states.
2. Use each species that appears in only one given equation to fix that equation's direction and multiplier.
3. Add; confirm all intermediates cancel; add the $\Delta H$ values.

### Shortcut with combustion data
$$\Delta_\text{r}H = \sum\Delta_\text{c}H(\text{reactants}) - \sum\Delta_\text{c}H(\text{products})$$
(Reactants minus products: the reverse of the formation rule.)

### Classic applications
- $\Delta_\text{f}H(\ce{CO}) = \Delta_\text{c}H(\text{C}) - \Delta_\text{c}H(\ce{CO}) = -393.5 - (-283.0) = -110.5\ \text{kJ mol}^{-1}$.
- $\Delta_\text{f}H$ of hydrocarbons from combustion data.
- Allotropic change: $\ce{C(graphite) -> C(diamond)}$, $\Delta H = \Delta_\text{c}H(\text{graphite}) - \Delta_\text{c}H(\text{diamond})$.

### Common mistakes
- Not flipping the sign when reversing.
- Scaling the equation but not $\Delta H$.
- Mixing $\ce{H2O(l)}$ and $\ce{H2O(g)}$ data.
- Subtracting in the wrong order with combustion data.`,
  practice: [
    {
      key: "chemical-thermodynamics-hess-p1",
      subtopic: "combining-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The standard enthalpies of combustion of graphite and diamond at $298\ \text{K}$ are $-393.5\ \text{kJ mol}^{-1}$ and $-395.4\ \text{kJ mol}^{-1}$. What is $\Delta H$ for $\ce{C(graphite) -> C(diamond)}$?`,
      options: [
        { id: "A", text: md`$+1.9\ \text{kJ mol}^{-1}$` },
        { id: "B", text: md`$-1.9\ \text{kJ mol}^{-1}$` },
        { id: "C", text: md`$-788.9\ \text{kJ mol}^{-1}$` },
        { id: "D", text: md`$+788.9\ \text{kJ mol}^{-1}$` },
      ],
      correct: "A",
      hints: [
        "Burn the graphite, then reverse the combustion of diamond.",
        md`$\Delta H = \Delta_\text{c}H(\text{graphite}) - \Delta_\text{c}H(\text{diamond})$.`,
      ],
      solution: md`$$\ce{C(graphite) + O2 -> CO2} \qquad -393.5\ \text{kJ}$$
$$\ce{CO2 -> C(diamond) + O2} \qquad +395.4\ \text{kJ}$$

Adding: $\ce{C(graphite) -> C(diamond)}$, $\ \Delta H = -393.5 + 395.4 = +1.9\ \text{kJ mol}^{-1}$.

Diamond has the higher enthalpy, which is why it releases more heat on burning.`,
      commonMistakes: [
        "Subtracting in the wrong order and getting −1.9 kJ/mol.",
        "Adding the two combustion enthalpies without reversing one of them.",
      ],
    },
    {
      key: "chemical-thermodynamics-hess-p2",
      subtopic: "thermochemical-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Given $\ce{2SO2(g) + O2(g) -> 2SO3(g)}$, $\ \Delta H = -198\ \text{kJ}$. What is $\Delta H$ for $\ce{SO3(g) -> SO2(g) + 1/2 O2(g)}$?`,
      options: [
        { id: "A", text: md`$+99\ \text{kJ}$` },
        { id: "B", text: md`$-99\ \text{kJ}$` },
        { id: "C", text: md`$+198\ \text{kJ}$` },
        { id: "D", text: md`$-198\ \text{kJ}$` },
      ],
      correct: "A",
      hints: [
        "The target is the given equation reversed and halved.",
        "Reversing changes the sign; halving halves the magnitude.",
      ],
      solution: md`The target equation is the given one **reversed** and **multiplied by $\tfrac12$**:

$$\Delta H = -\tfrac12(-198) = +99\ \text{kJ}.$$`,
      commonMistakes: ["Reversing without halving (+198 kJ), or halving without reversing (−99 kJ)."],
    },
    {
      key: "chemical-thermodynamics-hess-p3",
      subtopic: "combining-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "kJ/mol",
      stem: md`At $298\ \text{K}$ the standard enthalpies of combustion are: ethyne $\ce{C2H2(g)}$, $-1300\ \text{kJ mol}^{-1}$; graphite, $-394\ \text{kJ mol}^{-1}$; hydrogen, $-286\ \text{kJ mol}^{-1}$ (water formed as liquid). Find the standard enthalpy of formation of ethyne, in $\text{kJ mol}^{-1}$ (include the sign).`,
      answer: 226,
      hints: [
        md`Target: $\ce{2C(graphite) + H2(g) -> C2H2(g)}$.`,
        md`Use $\Delta_\text{r}H = \sum\Delta_\text{c}H(\text{reactants}) - \sum\Delta_\text{c}H(\text{products})$.`,
      ],
      solution: md`Target: $\ce{2C(graphite) + H2(g) -> C2H2(g)}$.

$$\Delta_\text{f}H = 2\Delta_\text{c}H(\text{C}) + \Delta_\text{c}H(\ce{H2}) - \Delta_\text{c}H(\ce{C2H2})$$

$$\Delta_\text{f}H = 2(-394) + (-286) - (-1300) = -788 - 286 + 1300 = +226\ \text{kJ mol}^{-1}.$$

Ethyne is an endothermic compound: it has a higher enthalpy than the elements it is made from.`,
      commonMistakes: [
        "Using one mole of graphite instead of two.",
        "Subtracting reactants from products with combustion data, which flips the sign.",
      ],
    },
    {
      key: "chemical-thermodynamics-hess-p4",
      subtopic: "combining-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Given at $298\ \text{K}$:

1. $\ce{N2(g) + 2O2(g) -> 2NO2(g)}$, $\ \Delta H_1 = +66.4\ \text{kJ}$
2. $\ce{2NO(g) + O2(g) -> 2NO2(g)}$, $\ \Delta H_2 = -114.1\ \text{kJ}$

What is $\Delta H$ for $\ce{N2(g) + O2(g) -> 2NO(g)}$?`,
      options: [
        { id: "A", text: md`$+180.5\ \text{kJ}$` },
        { id: "B", text: md`$-47.7\ \text{kJ}$` },
        { id: "C", text: md`$+90.3\ \text{kJ}$` },
        { id: "D", text: md`$-180.5\ \text{kJ}$` },
      ],
      correct: "A",
      hints: [
        md`$\ce{NO}$ appears only in equation (2), on the wrong side.`,
        md`Use (1) as written and reverse (2). Check that $\ce{2NO2}$ and one $\ce{O2}$ cancel.`,
      ],
      solution: md`Reverse (2): $\ce{2NO2 -> 2NO + O2}$, $\ +114.1\ \text{kJ}$. Add (1):

$$\ce{N2 + 2O2 + 2NO2 -> 2NO2 + 2NO + O2}$$

which simplifies to $\ce{N2 + O2 -> 2NO}$.

$$\Delta H = +66.4 + 114.1 = +180.5\ \text{kJ}.$$

(Per mole of NO this is $+90.3\ \text{kJ}$, the enthalpy of formation of NO; but the question asks for the reaction as written, which forms 2 mol.)`,
      commonMistakes: [
        "Choosing B: adding the two ΔH values without reversing equation (2).",
        "Choosing C: halving to get the value per mole of NO, which is not the reaction asked for.",
      ],
    },
    {
      key: "chemical-thermodynamics-hess-p5",
      subtopic: "thermochemical-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: -84.4,
      tolerance: 0.4,
      unit: "kJ/mol",
      stem: md`At $298\ \text{K}$:

- $\ce{C2H6(g) + 7/2 O2(g) -> 2CO2(g) + 3H2O(g)}$, $\ \Delta H = -1428.0\ \text{kJ}$
- $\Delta_\text{f}H^\circ(\ce{CO2, g}) = -393.5\ \text{kJ mol}^{-1}$
- $\Delta_\text{f}H^\circ(\ce{H2O, l}) = -285.8\ \text{kJ mol}^{-1}$
- $\Delta_\text{vap}H^\circ(\ce{H2O}) = +44.0\ \text{kJ mol}^{-1}$

Find $\Delta_\text{f}H^\circ$ of $\ce{C2H6(g)}$ in $\text{kJ mol}^{-1}$, correct to one decimal place.`,
      hints: [
        md`The combustion equation produces water **vapour**. First find $\Delta_\text{f}H^\circ$ of $\ce{H2O(g)}$.`,
        md`$\Delta_\text{f}H^\circ(\ce{H2O, g}) = -285.8 + 44.0$. Then build $\ce{2C + 3H2 -> C2H6}$ from formation of $2\ce{CO2}$, formation of $3\ce{H2O(g)}$ and the reversed combustion.`,
      ],
      solution: md`**Step 1: water vapour.** $\ce{H2 + 1/2 O2 -> H2O(l)}$ followed by $\ce{H2O(l) -> H2O(g)}$:

$$\Delta_\text{f}H^\circ(\ce{H2O, g}) = -285.8 + 44.0 = -241.8\ \text{kJ mol}^{-1}.$$

**Step 2: combine.** Target $\ce{2C(graphite) + 3H2(g) -> C2H6(g)}$:

| Step | $\Delta H$ (kJ) |
|---|---|
| $\ce{2C + 2O2 -> 2CO2}$ | $2(-393.5) = -787.0$ |
| $\ce{3H2 + 3/2 O2 -> 3H2O(g)}$ | $3(-241.8) = -725.4$ |
| $\ce{2CO2 + 3H2O(g) -> C2H6 + 7/2 O2}$ | $+1428.0$ |

The $\ce{CO2}$, $\ce{H2O(g)}$ and $\ce{7/2 O2}$ cancel, so

$$\Delta_\text{f}H^\circ(\ce{C2H6}) = -787.0 - 725.4 + 1428.0 = -84.4\ \text{kJ mol}^{-1}.$$`,
      commonMistakes: [
        md`Using $\Delta_\text{f}H^\circ(\ce{H2O, l})$ directly, which gives $-216.4\ \text{kJ mol}^{-1}$: the combustion data are for water vapour.`,
        md`Subtracting the enthalpy of vaporisation instead of adding it, which gives $-348.4\ \text{kJ mol}^{-1}$.`,
      ],
    },
  ],
};
