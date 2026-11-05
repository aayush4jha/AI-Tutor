import { md, type TopicContent } from "../../../types";

export const gibbsEnergyAndEquilibriumConstant: TopicContent = {
  slug: "gibbs-energy-and-equilibrium-constant",
  name: "Standard Gibbs energy and equilibrium constant",
  difficulty: 4,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "ΔG° (Standard Gibbs energy change) and equilibrium constant; the significance of ΔG and ΔG° in chemical equilibrium (Unit 6)",
    jee_advanced: "Significance of ΔG and ΔG⊖ in chemical equilibrium",
  },
  prerequisites: ["gibbs-energy-and-spontaneity"],
  subtopics: [
    { slug: "dg-versus-dg-standard", name: "ΔG versus ΔG°" },
    { slug: "dg-and-q", name: "ΔG = ΔG° + RT ln Q and the direction of reaction" },
    { slug: "dg-standard-and-k", name: "ΔG° = −RT ln K" },
  ],
  objectives: [
    "Distinguish ΔG (for the actual composition) from ΔG° (all species in their standard states).",
    "Use ΔG = ΔG° + RT ln Q to predict the direction in which a reaction mixture will move.",
    "Derive ΔG° = −RT ln K and convert between ΔG° and K in either direction.",
    "Calculate K at a given temperature from ΔH° and ΔS°.",
  ],
  misconceptions: [
    "Setting ΔG° = 0 at equilibrium: it is ΔG that is zero at equilibrium; ΔG° is a fixed number at a given temperature, equal to −RT ln K.",
    "Concluding that a reaction with ΔG° > 0 cannot occur at all: it simply has K < 1, and it proceeds forward whenever Q < K.",
    "Using R = 8.314 with ΔG° in kJ: the units of ΔG° and RT must match.",
    "Confusing ln and log: ΔG° = −RT ln K = −2.303 RT log K.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta G = \Delta G^\circ + RT\ln Q`, description: "Gibbs energy change for a mixture with reaction quotient Q" },
    { latex: String.raw`\Delta G^\circ = -RT\ln K = -2.303\,RT\log K`, description: "At equilibrium ΔG = 0 and Q = K" },
    { latex: String.raw`K = e^{-\Delta G^\circ/RT}`, description: "Equilibrium constant from ΔG°" },
    { latex: String.raw`\Delta G = RT\ln\frac{Q}{K}`, description: "Sign of ΔG from comparing Q with K" },
    { latex: String.raw`\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}`, description: "Combining ΔG° = ΔH° − TΔS° with ΔG° = −RT ln K" },
  ],
  lesson: {
    title: "Standard Gibbs Energy and the Equilibrium Constant",
    overview: md`A reaction mixture does not run all the way to products, nor stay as pure reactants: it settles at equilibrium. Gibbs energy explains where that equilibrium lies. In this lesson you will separate the standard Gibbs energy change ΔG°, a fixed number for a reaction at a given temperature, from the actual ΔG, which changes as the reaction proceeds. You will derive the central link ΔG° = −RT ln K, use the reaction quotient Q to predict the direction of change, and see why a few tens of kilojoules of ΔG° make the difference between a reaction that barely starts and one that goes essentially to completion.`,
    sections: [
      {
        kind: "concept",
        id: "dg-versus-dg-standard",
        title: "ΔG and ΔG° are different quantities",
        markdown: md`**$\Delta G^\circ$** is the Gibbs energy change when reactants in their **standard states** (gases at $1\ \text{bar}$, solutes at $1\ \text{mol L}^{-1}$, pure solids and liquids) turn completely into products in their standard states. At a given temperature it is a single number, calculated from tables: $\Delta_\text{r}G^\circ = \sum\nu\Delta_\text{f}G^\circ(\text{P}) - \sum\nu\Delta_\text{f}G^\circ(\text{R})$, or from $\Delta H^\circ - T\Delta S^\circ$.

**$\Delta G$** is the Gibbs energy change per mole of reaction for the **actual** mixture present at that moment. It changes as the composition changes.

The graph tracks the Gibbs energy of a simple ideal-gas reaction $\ce{A <=> B}$ (with $\Delta G^\circ = -RT$, total pressure $1\ \text{bar}$) as the fraction $\xi$ of A converted goes from $0$ to $1$. Because mixing A and B lowers the Gibbs energy, the curve has a **minimum** between the ends. The slope at any point is $\Delta G$:

- left of the minimum, the slope is negative ($\Delta G < 0$): the reaction moves forward;
- right of the minimum, the slope is positive ($\Delta G > 0$): it moves backward;
- at the minimum, $\Delta G = 0$: **equilibrium**, here at $\xi = 0.73$.

The drop from pure A to pure B, $-1$ in units of $RT$, is $\Delta G^\circ$. The system never reaches pure B; it stops at the minimum.`,
        plot: {
          title: "Gibbs energy of an A ⇌ B mixture (ΔG° = −RT)",
          xLabel: "fraction converted, ξ",
          yLabel: "G / RT (relative to pure A)",
          xDomain: [0, 1],
          yDomain: [-1.5, 0.2],
          series: [{ label: "G/RT = −ξ + ξ ln ξ + (1 − ξ) ln(1 − ξ)", expr: "-x + x * log(x) + (1 - x) * log(1 - x)", from: 0.01, to: 0.99 }],
          annotations: [
            { x: 0.731, y: -1.313, text: "minimum: equilibrium (ΔG = 0)" },
            { x: 0, y: 0, text: "pure A" },
            { x: 1, y: -1, text: "pure B" },
          ],
        },
      },
      {
        kind: "concept",
        id: "dg-and-q",
        title: "ΔG = ΔG° + RT ln Q and the link to K",
        markdown: md`For a reaction $a\ce{A} + b\ce{B} <=> c\ce{C} + d\ce{D}$, thermodynamics shows that

$$\Delta G = \Delta G^\circ + RT\ln Q, \qquad Q = \frac{a_\text{C}^c\,a_\text{D}^d}{a_\text{A}^a\,a_\text{B}^b},$$

where each activity $a$ is the partial pressure in bar for an ideal gas, the concentration in $\text{mol L}^{-1}$ for an ideal solute, and $1$ for a pure solid or liquid. So $Q$ (and $K$) are **dimensionless**.

**At equilibrium**, $\Delta G = 0$ and $Q = K$:

$$0 = \Delta G^\circ + RT\ln K \quad\Rightarrow\quad \Delta G^\circ = -RT\ln K = -2.303\,RT\log K.$$

Substituting back:

$$\Delta G = RT\ln\frac{Q}{K}.$$

| Comparison | $\Delta G$ | Net reaction |
|---|---|---|
| $Q < K$ | $< 0$ | forward (more products form) |
| $Q = K$ | $0$ | at equilibrium |
| $Q > K$ | $> 0$ | backward (more reactants form) |

This is the thermodynamic basis of Le Chatelier's principle: adding a reactant lowers $Q$ below $K$, making $\Delta G$ negative.`,
      },
      {
        kind: "concept",
        id: "magnitude-of-k",
        title: "What the size of ΔG° tells you",
        markdown: md`Because $K = e^{-\Delta G^\circ/RT}$, a modest change in $\Delta G^\circ$ changes $K$ by powers of ten. At $298\ \text{K}$, $RT = 2.48\ \text{kJ mol}^{-1}$ and $2.303RT = 5.71\ \text{kJ mol}^{-1}$, so every $5.7\ \text{kJ mol}^{-1}$ of $\Delta G^\circ$ changes $K$ by a factor of 10.

| $\Delta G^\circ$ at 298 K | $K$ | Equilibrium mixture |
|---|---|---|
| $-50\ \text{kJ mol}^{-1}$ | $5.8 \times 10^{8}$ | essentially all products |
| $-10\ \text{kJ mol}^{-1}$ | $57$ | mostly products |
| $0$ | $1$ | comparable amounts |
| $+10\ \text{kJ mol}^{-1}$ | $1.8 \times 10^{-2}$ | mostly reactants |
| $+50\ \text{kJ mol}^{-1}$ | $1.7 \times 10^{-9}$ | essentially no reaction |

So a positive $\Delta G^\circ$ does **not** forbid a reaction: it means $K < 1$. A reaction with $\Delta G^\circ > 0$ still proceeds forward from a mixture rich enough in reactants that $Q < K$.

**Effect of temperature.** Combining $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ with $\Delta G^\circ = -RT\ln K$:

$$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}.$$

For an exothermic reaction ($\Delta H^\circ < 0$), $K$ decreases as $T$ rises; for an endothermic one, $K$ increases, as Le Chatelier's principle predicts.`,
      },
      {
        kind: "example",
        id: "example-k-from-dg",
        title: "Worked example: K for ammonia synthesis",
        problem: md`For $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ at $298\ \text{K}$, $\Delta G^\circ = -32.9\ \text{kJ mol}^{-1}$. Find the equilibrium constant $K$ (in terms of partial pressures in bar). ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
        solution: md`Use $\Delta G^\circ = -RT\ln K$, with $\Delta G^\circ$ in joules:

$$\ln K = -\frac{\Delta G^\circ}{RT} = \frac{32\,900}{(8.314)(298)} = \frac{32\,900}{2477.6} = 13.28.$$

$$K = e^{13.28} \approx 5.8 \times 10^{5}.$$

With logarithms to base 10: $\log K = 13.28/2.303 = 5.77$, so $K = 10^{5.77} \approx 5.8 \times 10^{5}$.

A large $K$: at $298\ \text{K}$ the equilibrium lies far to the right (although the reaction is very slow without a catalyst).`,
      },
      {
        kind: "example",
        id: "example-direction",
        title: "Worked example: a reaction with ΔG° > 0 that still goes forward",
        problem: md`For $\ce{N2O4(g) <=> 2NO2(g)}$ at $298\ \text{K}$, $\Delta G^\circ = +4.73\ \text{kJ mol}^{-1}$. (a) Find $K$. (b) A mixture contains $\ce{N2O4}$ at $1.0\ \text{bar}$ and $\ce{NO2}$ at $0.10\ \text{bar}$. Find $\Delta G$ and the direction of net reaction. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
        solution: md`**(a)**

$$\ln K = -\frac{4730}{(8.314)(298)} = -1.909 \quad\Rightarrow\quad K = e^{-1.909} = 0.148.$$

**(b)**

$$Q = \frac{p_{\ce{NO2}}^2}{p_{\ce{N2O4}}} = \frac{(0.10)^2}{1.0} = 0.010.$$

$$\Delta G = \Delta G^\circ + RT\ln Q = 4730 + (2477.6)\ln(0.010) = 4730 - 11\,410 = -6680\ \text{J mol}^{-1}.$$

$\Delta G \approx -6.7\ \text{kJ mol}^{-1} < 0$, so $\ce{N2O4}$ dissociates: the net reaction goes **forward**, even though $\Delta G^\circ$ is positive. Consistently, $Q = 0.010 < K = 0.148$.`,
      },
      {
        kind: "check",
        id: "check-k-less-than-one",
        title: "Quick check",
        prompt: md`At a certain temperature, a reaction has $K < 1$. Which statement is correct?`,
        options: [
          { id: "A", text: md`$\Delta G^\circ > 0$ at that temperature` },
          { id: "B", text: md`$\Delta G^\circ < 0$ at that temperature` },
          { id: "C", text: md`$\Delta G > 0$ for every possible composition of the mixture` },
          { id: "D", text: "The reaction cannot take place in the forward direction at all" },
        ],
        correctOptionId: "A",
        explanation: md`$\Delta G^\circ = -RT\ln K$, and $\ln K < 0$ when $K < 1$, so $\Delta G^\circ > 0$. But $\Delta G = RT\ln(Q/K)$ is negative whenever $Q < K$ (for example, a mixture of pure reactants), so C and D are wrong.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\Delta G^\circ$: fixed value at a given $T$, for standard states. $\Delta G$: actual mixture; changes as the reaction proceeds.
- $\Delta G = \Delta G^\circ + RT\ln Q = RT\ln(Q/K)$; $Q < K$ forward, $Q = K$ equilibrium, $Q > K$ backward.
- At equilibrium: $\Delta G = 0$ and $\Delta G^\circ = -RT\ln K = -2.303RT\log K$.
- $K$ is dimensionless (pressures in bar, concentrations in mol L⁻¹, pure solids and liquids $= 1$).
- About $5.7\ \text{kJ mol}^{-1}$ of $\Delta G^\circ$ per factor of 10 in $K$ at $298\ \text{K}$.
- $\ln K = -\Delta H^\circ/RT + \Delta S^\circ/R$: $K$ falls with $T$ for exothermic reactions and rises for endothermic ones.`,
      },
    ],
  },
  notes: md`## Gibbs energy and the equilibrium constant

### Two different quantities
- $\Delta G^\circ$: all reactants and products in standard states (gases $1\ \text{bar}$, solutes $1\ \text{mol L}^{-1}$, pure solids and liquids). A constant at a given $T$.
- $\Delta G$: for the actual composition; varies during the reaction; zero at equilibrium.
- $\Delta_\text{r}G^\circ = \sum\nu\Delta_\text{f}G^\circ(\text{P}) - \sum\nu\Delta_\text{f}G^\circ(\text{R})$, or $\Delta H^\circ - T\Delta S^\circ$. $\Delta_\text{f}G^\circ = 0$ for elements in reference states.

### Key relations
$$\Delta G = \Delta G^\circ + RT\ln Q$$
$$\Delta G^\circ = -RT\ln K = -2.303\,RT\log K$$
$$\Delta G = RT\ln\frac{Q}{K}$$
$$K = e^{-\Delta G^\circ/RT}, \qquad \ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}$$

### Direction of reaction
| | $\Delta G$ | Net change |
|---|---|---|
| $Q < K$ | $< 0$ | forward |
| $Q = K$ | $0$ | none (equilibrium) |
| $Q > K$ | $> 0$ | backward |

### Size of K
| $\Delta G^\circ$ | $K$ |
|---|---|
| $< 0$ | $> 1$ (products favoured) |
| $0$ | $1$ |
| $> 0$ | $< 1$ (reactants favoured) |

At $298\ \text{K}$: $RT = 2.478\ \text{kJ mol}^{-1}$; $2.303RT = 5.71\ \text{kJ mol}^{-1}$ per decade of $K$.

### Units and conventions
- $K$ is dimensionless: activities are $p/(1\ \text{bar})$ and $c/(1\ \text{mol L}^{-1})$; pure solids and liquids have activity 1.
- Use $\Delta G^\circ$ in J with $R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$.
- $K$ refers to the equation as written: doubling the equation doubles $\Delta G^\circ$ and squares $K$.

### Temperature dependence
Exothermic ($\Delta H^\circ < 0$): $K$ decreases as $T$ rises. Endothermic: $K$ increases.

### Common mistakes
- Writing $\Delta G^\circ = 0$ at equilibrium.
- Concluding that $\Delta G^\circ > 0$ means no reaction at all.
- kJ/J mismatch with $R$.
- Using $\log$ without 2.303.
- Including pure solids or liquids in $Q$.`,
  practice: [
    {
      key: "chemical-thermodynamics-gibbs-k-p1",
      subtopic: "dg-versus-dg-standard",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A reaction has an equilibrium constant $K = 50$ at temperature $T$. For a reaction mixture **at equilibrium** at $T$, which pair of statements is correct?`,
      options: [
        { id: "A", text: md`$\Delta G = 0$ and $\Delta G^\circ = -RT\ln K$` },
        { id: "B", text: md`$\Delta G^\circ = 0$ and $\Delta G = -RT\ln K$` },
        { id: "C", text: md`$\Delta G = \Delta G^\circ$ and $Q = K$` },
        { id: "D", text: md`$\Delta G = 0$ and $\Delta G^\circ = 0$` },
      ],
      correct: "A",
      hints: [
        md`Start from $\Delta G = \Delta G^\circ + RT\ln Q$.`,
        "At equilibrium there is no net tendency to react in either direction.",
      ],
      solution: md`At equilibrium the mixture has no tendency to move, so $\Delta G = 0$ and $Q = K$. Putting these into $\Delta G = \Delta G^\circ + RT\ln Q$:

$$0 = \Delta G^\circ + RT\ln K \quad\Rightarrow\quad \Delta G^\circ = -RT\ln K.$$

Here $\Delta G^\circ = -RT\ln 50 < 0$, not zero, so B, C and D are wrong ($\Delta G^\circ$ would vanish only if $K = 1$). Answer: **A**.`,
    },
    {
      key: "chemical-thermodynamics-gibbs-k-p2",
      subtopic: "dg-standard-and-k",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A reaction has $\Delta G^\circ = -11.4\ \text{kJ mol}^{-1}$ at $298\ \text{K}$. Its equilibrium constant is closest to: ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$100$` },
        { id: "B", text: md`$0.01$` },
        { id: "C", text: md`$1.0$` },
        { id: "D", text: md`$7.4$` },
      ],
      correct: "A",
      hints: [
        md`$\ln K = -\Delta G^\circ/RT$, with $\Delta G^\circ$ in joules.`,
        md`$RT = 2477.6\ \text{J mol}^{-1}$ at $298\ \text{K}$.`,
      ],
      solution: md`$$\ln K = -\frac{\Delta G^\circ}{RT} = \frac{11\,400}{(8.314)(298)} = \frac{11\,400}{2477.6} = 4.60.$$

$$K = e^{4.60} \approx 99.6 \approx 100.$$

Equivalently, $\log K = 4.60/2.303 = 2.00$.`,
      commonMistakes: [
        "Choosing B: a sign error, since a negative ΔG° gives K > 1.",
        "Choosing C: leaving ΔG° in kJ, so the exponent is almost zero.",
        "Choosing D: dividing by 2.303 but then taking e to that power instead of 10.",
      ],
    },
    {
      key: "chemical-thermodynamics-gibbs-k-p3",
      subtopic: "dg-standard-and-k",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 25.83,
      tolerance: 0.13,
      unit: "kJ/mol",
      stem: md`The equilibrium constant of a gas-phase reaction is $K = 2.0 \times 10^{-3}$ at $500\ \text{K}$. Find $\Delta G^\circ$ at this temperature, in $\text{kJ mol}^{-1}$, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      hints: [
        md`$\Delta G^\circ = -RT\ln K$.`,
        md`$\ln(2.0 \times 10^{-3}) = \ln 2 - 3\ln 10 = -6.215$.`,
      ],
      solution: md`$$\Delta G^\circ = -RT\ln K = -(8.314)(500)\ln(2.0 \times 10^{-3}) = -(4157)(-6.2146) = +25\,834\ \text{J mol}^{-1}.$$

$\Delta G^\circ = +25.83\ \text{kJ mol}^{-1}$: positive, as expected since $K < 1$.`,
      commonMistakes: [
        "Dropping the minus sign and reporting −25.83 kJ/mol.",
        md`Using $\log_{10}K$ without the factor 2.303, which gives $+11.22\ \text{kJ mol}^{-1}$.`,
      ],
    },
    {
      key: "chemical-thermodynamics-gibbs-k-p4",
      subtopic: "dg-and-q",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`For $\ce{N2O4(g) <=> 2NO2(g)}$ at $298\ \text{K}$, $\Delta G^\circ = +4.73\ \text{kJ mol}^{-1}$. A mixture at $298\ \text{K}$ contains $\ce{NO2}$ at $0.50\ \text{bar}$ and $\ce{N2O4}$ at $0.50\ \text{bar}$. Which statement is correct? ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      options: [
        { id: "A", text: md`$\Delta G \approx +3.0\ \text{kJ mol}^{-1}$, and the net reaction forms $\ce{N2O4}$` },
        { id: "B", text: md`$\Delta G \approx -3.0\ \text{kJ mol}^{-1}$, and the net reaction forms $\ce{NO2}$` },
        { id: "C", text: md`$\Delta G = \Delta G^\circ = +4.73\ \text{kJ mol}^{-1}$, and no net reaction occurs` },
        { id: "D", text: md`$\Delta G \approx +6.4\ \text{kJ mol}^{-1}$, and the net reaction forms $\ce{N2O4}$` },
      ],
      correct: "A",
      hints: [
        md`$Q = p_{\ce{NO2}}^2 / p_{\ce{N2O4}}$ with pressures in bar.`,
        md`$\Delta G = \Delta G^\circ + RT\ln Q$; $\ln 0.5 = -0.693$.`,
      ],
      solution: md`$$Q = \frac{(0.50)^2}{0.50} = 0.50.$$

$$\Delta G = \Delta G^\circ + RT\ln Q = 4730 + (8.314)(298)\ln 0.50 = 4730 - 1717 = +3013\ \text{J mol}^{-1} \approx +3.0\ \text{kJ mol}^{-1}.$$

$\Delta G > 0$, so the forward reaction is not spontaneous; the reverse is, and $\ce{NO2}$ dimerises to form more $\ce{N2O4}$. Check: $K = e^{-4730/2477.6} = 0.148$, and $Q = 0.50 > K$. Answer: **A**.`,
      commonMistakes: [
        "Choosing C: ΔG equals ΔG° only when Q = 1, and Q here is 0.50.",
        md`Choosing D: subtracting $RT\ln Q$ instead of adding it.`,
        "Choosing B: a sign error in ΔG, which also reverses the predicted direction.",
      ],
    },
    {
      key: "chemical-thermodynamics-gibbs-k-p5",
      subtopic: "dg-standard-and-k",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 3.1,
      tolerance: 0.02,
      stem: md`For the water-gas shift reaction $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$, $\Delta H^\circ = -41.2\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = -42.1\ \text{J K}^{-1}\text{mol}^{-1}$. Assuming both are independent of temperature, find the equilibrium constant $K$ at $800\ \text{K}$, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
      hints: [
        md`First find $\Delta G^\circ_{800} = \Delta H^\circ - T\Delta S^\circ$, in joules.`,
        md`Then $K = e^{-\Delta G^\circ/RT}$ with $T = 800\ \text{K}$.`,
      ],
      solution: md`$$\Delta G^\circ_{800} = \Delta H^\circ - T\Delta S^\circ = -41\,200 - (800)(-42.1) = -41\,200 + 33\,680 = -7520\ \text{J mol}^{-1}.$$

$$\ln K = -\frac{\Delta G^\circ}{RT} = \frac{7520}{(8.314)(800)} = \frac{7520}{6651.2} = 1.1306.$$

$$K = e^{1.1306} = 3.10.$$

Since the reaction is exothermic, $K$ is smaller at $800\ \text{K}$ than at room temperature, but still greater than 1.`,
      commonMistakes: [
        md`Using $T = 298\ \text{K}$ in $RT$ while using $800\ \text{K}$ in $T\Delta S^\circ$.`,
        md`Mixing kJ and J: $-41.2 - 800(-42.1)$ gives a meaningless $\Delta G^\circ$.`,
      ],
    },
  ],
};
