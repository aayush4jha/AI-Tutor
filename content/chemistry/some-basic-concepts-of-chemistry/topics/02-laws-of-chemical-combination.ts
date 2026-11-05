import { md, type TopicContent } from "../../../types";

export const lawsOfChemicalCombination: TopicContent = {
  slug: "laws-of-chemical-combination",
  name: "Laws of chemical combination",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main"],
  officialText: {
    jee_main: "Laws of chemical combination",
  },
  prerequisites: ["matter-atoms-and-daltons-theory"],
  subtopics: [
    { slug: "conservation-and-definite-proportions", name: "Conservation of mass and definite proportions" },
    { slug: "multiple-proportions", name: "Law of multiple proportions" },
    { slug: "gaseous-volumes", name: "Gay-Lussac's law and Avogadro's law" },
  ],
  objectives: [
    "State the five laws of chemical combination and give an example of each.",
    "Verify the law of conservation of mass or of definite proportions from experimental mass data.",
    "Calculate the ratio of masses of one element combining with a fixed mass of another, from percentage compositions, to test the law of multiple proportions.",
    "Apply Gay-Lussac's law to find the volumes of gases that react or are produced at the same temperature and pressure.",
  ],
  misconceptions: [
    "Thinking that mass is lost when magnesium ribbon burns or wood burns: the mass of the gases taken up or given off must be counted.",
    "Comparing percentages of an element directly to test multiple proportions: you must first fix the mass of one element (for example, 1 g) in every compound.",
    "Applying Gay-Lussac's law to solids or liquids: it relates volumes of gases only, measured at the same temperature and pressure.",
    "Expecting the total volume of gases to be conserved: volume is not conserved (1 volume of N₂ and 3 of H₂ give only 2 of NH₃), but mass is.",
  ],
  keyFormulas: [
    { latex: String.raw`\textstyle\sum m_{\text{reactants}} = \sum m_{\text{products}}`, description: "Law of conservation of mass (closed system)" },
    { latex: String.raw`\frac{m_{\text{O}}}{m_{\text{X}}}\bigg|_{\text{oxide 1}} : \frac{m_{\text{O}}}{m_{\text{X}}}\bigg|_{\text{oxide 2}} = \text{small whole-number ratio}`, description: "Law of multiple proportions: oxygen per unit mass of X in two oxides" },
    { latex: String.raw`V_A : V_B : V_C = a : b : c`, description: "Gay-Lussac: volumes of gases (same T, P) in a reaction aA + bB → cC are in the ratio of the coefficients" },
  ],
  lesson: {
    title: "Laws of Chemical Combination",
    overview: md`Long before anyone could see an atom, chemists weighed reactants and products and measured gas volumes with great care. Five simple patterns came out of these measurements, and they are the experimental foundation of atomic theory. In this lesson you will learn the laws of conservation of mass, definite proportions and multiple proportions, Gay-Lussac's law of gaseous volumes and Avogadro's law, see how each follows from the existence of atoms and molecules, and use them on real data.`,
    sections: [
      {
        kind: "concept",
        id: "conservation-of-mass",
        title: "Law of conservation of mass",
        markdown: md`**Statement (Lavoisier, 1789).** Matter can be neither created nor destroyed in a chemical reaction. The total mass of the products equals the total mass of the reactants.

$$\sum m_{\text{reactants}} = \sum m_{\text{products}}$$

Lavoisier showed this by heating tin and mercury in **sealed** vessels: the vessel weighed the same before and after, although the metals turned into their oxides.

**Why it can seem to fail.** When a magnesium ribbon burns in an open dish, the white ash weighs **more** than the ribbon, because oxygen from the air has combined with it:

$$\ce{2Mg + O2 -> 2MgO}.$$

When a candle burns, the remaining wax weighs **less**, because carbon dioxide and water vapour escape. In both cases the law holds once every reactant and product (including gases) is counted, which is why the experiment must be done in a closed system.

**Atomic explanation.** A chemical reaction only rearranges atoms, so the number of atoms of each element, and hence the total mass, is unchanged. (The mass equivalent of the energy released, $E = mc^2$, is far too small to detect in a chemical reaction.)

**Example.** Heating $10.0\ \text{g}$ of calcium carbonate completely gives $5.6\ \text{g}$ of calcium oxide. The mass of carbon dioxide released must be $10.0 - 5.6 = 4.4\ \text{g}$:

$$\ce{CaCO3 -> CaO + CO2}.$$`,
      },
      {
        kind: "concept",
        id: "definite-proportions",
        title: "Law of definite proportions",
        markdown: md`**Statement (Proust, 1799).** A given compound always contains exactly the same elements combined in the **same proportion by mass**, whatever its source or method of preparation.

Proust found that copper carbonate from a mineral and copper carbonate made in the laboratory had the same composition. Similarly, water from the Ganga, from rain or from burning hydrogen always has

$$m_{\text{H}} : m_{\text{O}} = 2 : 16 = 1 : 8,$$

so it is always $\tfrac{1}{9} \times 100 = 11.1\%$ hydrogen by mass.

**Atomic explanation.** Every molecule of water has 2 H atoms and 1 O atom, each of fixed mass, so every sample has the same mass ratio.

**Testing the law with data.** Work out the percentage of one element in each sample; if the percentages agree within experimental error, the law is obeyed.

*Copper oxide made two ways.* Reducing $1.375\ \text{g}$ of oxide gave $1.098\ \text{g}$ of copper; heating copper nitrate made from $1.179\ \text{g}$ of copper gave $1.476\ \text{g}$ of oxide.

$$\frac{1.098}{1.375} \times 100 = 79.9\% \text{ Cu}, \qquad \frac{1.179}{1.476} \times 100 = 79.9\% \text{ Cu}.$$

The composition is the same, as the law requires.

**Limitations.** The law fails for compounds of an element with different isotopic composition (for example $\ce{H2O}$ and $\ce{D2O}$ have different mass ratios) and for **non-stoichiometric** solids such as $\ce{Fe_{0.95}O}$, whose composition varies slightly.`,
      },
      {
        kind: "concept",
        id: "multiple-proportions",
        title: "Law of multiple proportions",
        markdown: md`**Statement (Dalton, 1803).** When two elements combine to form **more than one compound**, the masses of one element that combine with a **fixed mass** of the other are in a ratio of small whole numbers.

**Carbon and oxygen.** In carbon monoxide, $12\ \text{g}$ of carbon combines with $16\ \text{g}$ of oxygen; in carbon dioxide, $12\ \text{g}$ of carbon combines with $32\ \text{g}$ of oxygen. With carbon fixed at $12\ \text{g}$, the oxygen masses are

$$16 : 32 = 1 : 2.$$

**Hydrogen and oxygen.** In water, $2\ \text{g}$ of hydrogen combines with $16\ \text{g}$ of oxygen; in hydrogen peroxide, $2\ \text{g}$ of hydrogen combines with $32\ \text{g}$ of oxygen. Ratio $1 : 2$ again.

**Atomic explanation.** If one compound has 1 O atom per C atom and another has 2, then for the same number of C atoms the second contains exactly twice as many O atoms, and so twice the mass of oxygen.

**Method when you are given percentages.**

1. For each compound, find the mass of element B combined with **1 g** of element A: $\dfrac{\%\text{B}}{\%\text{A}}$.
2. Divide each result by the smallest.
3. Check that the ratio is one of small whole numbers.

Do not compare the percentages directly. In $\ce{SO2}$ and $\ce{SO3}$ the oxygen percentages are 50% and 60%, a ratio of $5 : 6$, but the oxygen combined with a **fixed mass of sulphur** is in the ratio $2 : 3$, as the next example shows.`,
      },
      {
        kind: "example",
        id: "example-oxides-of-sulphur",
        title: "Worked example: two oxides of sulphur",
        problem: md`Sulphur forms two oxides. Oxide I contains 50.0% sulphur by mass and oxide II contains 40.0% sulphur by mass. Show that these data illustrate the law of multiple proportions.`,
        solution: md`**Step 1: oxygen per gram of sulphur.** In each oxide, the rest of the mass is oxygen.

| | % S | % O | Mass of O per 1 g of S |
|---|---|---|---|
| Oxide I | 50.0 | 50.0 | $\dfrac{50.0}{50.0} = 1.00\ \text{g}$ |
| Oxide II | 40.0 | 60.0 | $\dfrac{60.0}{40.0} = 1.50\ \text{g}$ |

**Step 2: ratio.**

$$1.00 : 1.50 = 2 : 3.$$

This is a ratio of small whole numbers, so the law of multiple proportions holds. (The oxides are $\ce{SO2}$ and $\ce{SO3}$: 2 and 3 oxygen atoms per sulphur atom.)

Notice that the ratio of the oxygen percentages, $50 : 60 = 5 : 6$, is **not** the answer; the mass of sulphur must be fixed first.`,
      },
      {
        kind: "concept",
        id: "gay-lussac-and-avogadro",
        title: "Gay-Lussac's law and Avogadro's law",
        markdown: md`**Gay-Lussac's law of gaseous volumes (1808).** When gases react together or are produced in a reaction, their volumes, measured at the **same temperature and pressure**, are in a ratio of small whole numbers.

$$\underset{100\ \text{mL}}{\ce{H2}} + \underset{100\ \text{mL}}{\ce{Cl2}} \ce{->} \underset{200\ \text{mL}}{\ce{2HCl}} \qquad (1 : 1 : 2)$$

$$\underset{100\ \text{mL}}{\ce{N2}} + \underset{300\ \text{mL}}{\ce{3H2}} \ce{->} \underset{200\ \text{mL}}{\ce{2NH3}} \qquad (1 : 3 : 2)$$

Notice that **volume is not conserved**: 400 mL of reactants give 200 mL of ammonia. Mass is conserved; volume need not be.

Gay-Lussac's law is the gas-volume version of definite proportions: it applies only to **gases**, and only at the same T and P. Water formed as a liquid (below $100^\circ\text{C}$) has a negligible volume and is left out of the gas-volume count.

**Avogadro's law (1811).** Equal volumes of all gases at the same temperature and pressure contain **equal numbers of molecules**. So for gases,

$$\text{volume ratio} = \text{molecule ratio} = \text{mole ratio} = \text{ratio of coefficients in the balanced equation.}$$

This is why Gay-Lussac's whole-number ratios are simply the coefficients of the balanced equation.

**Using the law.** To burn propane completely,

$$\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}.$$

At the same T and P, $10\ \text{mL}$ of propane needs $50\ \text{mL}$ of oxygen and gives $30\ \text{mL}$ of carbon dioxide (and, if the water stays as vapour, $40\ \text{mL}$ of steam).`,
      },
      {
        kind: "check",
        id: "check-which-pair",
        title: "Quick check",
        prompt: md`Which pair of compounds can be used to illustrate the law of multiple proportions?`,
        options: [
          { id: "A", text: md`$\ce{H2O}$ and $\ce{H2O2}$` },
          { id: "B", text: md`$\ce{NaCl}$ and $\ce{NaBr}$` },
          { id: "C", text: md`$\ce{H2O}$ and $\ce{H2S}$` },
          { id: "D", text: md`$\ce{CO2}$ and $\ce{SiO2}$` },
        ],
        correctOptionId: "A",
        explanation: md`The law needs **the same two elements** forming two different compounds. Only $\ce{H2O}$ and $\ce{H2O2}$ qualify: with 2 g of hydrogen fixed, the oxygen masses are 16 g and 32 g, a ratio of $1 : 2$. Each of the other pairs contains three different elements.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`| Law | Statement | Example |
|---|---|---|
| Conservation of mass | Total mass is unchanged in a reaction (closed system) | $10.0\ \text{g}\ \ce{CaCO3} \to 5.6\ \text{g}\ \ce{CaO} + 4.4\ \text{g}\ \ce{CO2}$ |
| Definite proportions | A compound always has the same mass ratio of elements | Water: H : O $= 1 : 8$ |
| Multiple proportions | Masses of B per fixed mass of A in two compounds are in a small whole-number ratio | $\ce{CO}$, $\ce{CO2}$: $16 : 32 = 1 : 2$ |
| Gay-Lussac | Volumes of reacting and product gases (same T, P) are in small whole-number ratios | $\ce{N2} : \ce{H2} : \ce{NH3} = 1 : 3 : 2$ |
| Avogadro | Equal volumes of gases (same T, P) contain equal numbers of molecules | Volume ratio = mole ratio |

- For multiple proportions, **fix the mass of one element** before comparing.
- Volume is not conserved in gas reactions; mass always is.
- Each law follows from the idea that matter is made of atoms that combine in whole-number ratios and are only rearranged in reactions.`,
      },
    ],
  },
  notes: md`## Laws of chemical combination

### 1. Conservation of mass (Lavoisier)
Total mass of reactants $=$ total mass of products. Valid for a **closed** system; count gases taken up or released.
Example: $\ce{CaCO3 -> CaO + CO2}$: $10.0\ \text{g} \to 5.6\ \text{g} + 4.4\ \text{g}$.

### 2. Definite proportions (Proust)
A compound always contains the same elements in the same mass ratio, whatever its source.
Water: H : O $= 1 : 8$ (11.1% H). $\ce{CO2}$: C : O $= 3 : 8$.
**Test:** compute % of an element in each sample; they should agree.
**Exceptions:** different isotopes ($\ce{H2O}$ vs $\ce{D2O}$), non-stoichiometric solids ($\ce{Fe_{0.95}O}$).

### 3. Multiple proportions (Dalton)
If A and B form several compounds, the masses of B combining with a **fixed mass** of A are in a small whole-number ratio.

Method from percentages:
$$\text{mass of B per g of A} = \frac{\%\text{B}}{\%\text{A}}$$
then divide by the smallest value.

Examples: $\ce{CO}$ and $\ce{CO2}$ ($1 : 2$); $\ce{H2O}$ and $\ce{H2O2}$ ($1 : 2$); $\ce{SO2}$ and $\ce{SO3}$ ($2 : 3$); $\ce{N2O}$, $\ce{NO}$, $\ce{N2O3}$ ($1 : 2 : 3$).

### 4. Gay-Lussac's law of gaseous volumes
Volumes of gases that react or are produced, at the **same T and P**, are in small whole-number ratios: $\ce{N2 + 3H2 -> 2NH3}$ gives $1 : 3 : 2$ by volume. Volumes are not conserved.

### 5. Avogadro's law
Equal volumes of gases at the same T and P contain equal numbers of molecules. Hence, for gases,
$$\text{volume ratio} = \text{mole ratio} = \text{ratio of coefficients}.$$

### Common mistakes
- Comparing percentages directly instead of fixing the mass of one element.
- Forgetting the oxygen absorbed (or gas released) when checking conservation of mass.
- Including liquid water in a gas-volume calculation.
- Assuming the total gas volume stays the same.`,
  practice: [
    {
      key: "some-basic-concepts-of-chemistry-laws-p1",
      subtopic: "conservation-and-definite-proportions",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A student collects rain water in Cherrapunji, distils sea water in Chennai and also makes water by burning hydrogen in the laboratory. Every sample contains 11.1% hydrogen by mass. Which law does this illustrate?`,
      options: [
        { id: "A", text: "Law of conservation of mass" },
        { id: "B", text: "Law of definite proportions" },
        { id: "C", text: "Law of multiple proportions" },
        { id: "D", text: "Gay-Lussac's law of gaseous volumes" },
      ],
      correct: "B",
      hints: [
        "The samples come from different sources but have the same composition.",
        "Which law is about one compound always having the same mass ratio of elements?",
      ],
      solution: md`The same compound (water), obtained from different sources and by different methods, always has the same composition by mass (H : O $= 1 : 8$, i.e. 11.1% H). This is the **law of definite proportions**.

Multiple proportions would need two **different** compounds of hydrogen and oxygen; conservation of mass compares reactants with products; Gay-Lussac's law concerns gas volumes.

**Answer: (B).**`,
      commonMistakes: [
        "Choosing multiple proportions because several samples are involved: that law compares different compounds of the same two elements.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-laws-p2",
      subtopic: "multiple-proportions",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`An element X forms two oxides. In oxide I, $1.00\ \text{g}$ of X is combined with $0.50\ \text{g}$ of oxygen. Oxide II contains 60.0% X by mass. The masses of oxygen that combine with a fixed mass of X in oxides I and II are in the ratio:`,
      options: [
        { id: "A", text: md`$5 : 4$` },
        { id: "B", text: md`$4 : 3$` },
        { id: "C", text: md`$3 : 4$` },
        { id: "D", text: md`$1 : 2$` },
      ],
      correct: "C",
      hints: [
        "Convert the data for oxide II to the mass of oxygen per 1.00 g of X.",
        md`Oxide II: 60.0 g X and 40.0 g O in every 100 g. Oxygen per gram of X $= 40.0/60.0$.`,
      ],
      solution: md`**Oxide I:** oxygen per gram of X $= 0.50\ \text{g}$.

**Oxide II:** in 100 g there are 60.0 g of X and 40.0 g of O, so oxygen per gram of X $= \dfrac{40.0}{60.0} = 0.667\ \text{g}$.

**Ratio:**

$$0.50 : 0.667 = 0.75 : 1 = 3 : 4.$$

A ratio of small whole numbers, as the law of multiple proportions requires.

**Answer: (C).**`,
      commonMistakes: [
        md`Comparing $0.50\ \text{g}$ with $0.40\ \text{g}$ (oxygen per gram of **oxide**, not per gram of X) and getting $5 : 4$.`,
        md`Inverting the ratio and getting $4 : 3$.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-laws-p3",
      subtopic: "gaseous-volumes",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 52.5,
      tolerance: 0.3,
      unit: "mL",
      stem: md`Ethane burns completely in oxygen to give carbon dioxide and water. What volume of oxygen, in mL, is needed to burn $15.0\ \text{mL}$ of ethane, both volumes measured at the same temperature and pressure? Give your answer to one decimal place.`,
      hints: [
        md`Write and balance the equation for the combustion of $\ce{C2H6}$.`,
        "By Gay-Lussac's law, volumes of gases at the same T and P are in the ratio of the coefficients.",
      ],
      solution: md`The balanced equation is

$$\ce{2C2H6 + 7O2 -> 4CO2 + 6H2O}.$$

Check: C $4 = 4$; H $12 = 12$; O $14 = 8 + 6$.

By Gay-Lussac's law, $V(\ce{O2}) : V(\ce{C2H6}) = 7 : 2$, so

$$V(\ce{O2}) = 15.0 \times \frac{7}{2} = 52.5\ \text{mL}.$$`,
      commonMistakes: [
        md`Using an unbalanced equation such as $\ce{C2H6 + 3O2}$ and getting $45.0\ \text{mL}$.`,
        md`Writing the ratio upside down, $15.0 \times \tfrac{2}{7} = 4.3\ \text{mL}$.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-laws-p4",
      subtopic: "multiple-proportions",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Three oxides of nitrogen contain 63.6%, 46.7% and 36.8% nitrogen by mass respectively. The masses of oxygen that combine with a fixed mass of nitrogen in these three oxides are in the ratio:`,
      options: [
        { id: "A", text: md`$1 : 2 : 3$` },
        { id: "B", text: md`$3 : 2 : 1$` },
        { id: "C", text: md`$1 : 2 : 4$` },
        { id: "D", text: md`$2 : 3 : 4$` },
      ],
      correct: "A",
      hints: [
        "For each oxide, the percentage of oxygen is 100 minus the percentage of nitrogen.",
        md`Mass of oxygen per gram of nitrogen $= \%\text{O} / \%\text{N}$. Then divide all three by the smallest.`,
      ],
      solution: md`| Oxide | % N | % O | O per 1 g N |
|---|---|---|---|
| I | 63.6 | 36.4 | $36.4/63.6 = 0.572$ |
| II | 46.7 | 53.3 | $53.3/46.7 = 1.141$ |
| III | 36.8 | 63.2 | $63.2/36.8 = 1.717$ |

Dividing by the smallest value, 0.572:

$$1 : 1.99 : 3.00 \approx 1 : 2 : 3.$$

(The oxides are $\ce{N2O}$, $\ce{NO}$ and $\ce{N2O3}$, with 0.5, 1 and 1.5 oxygen atoms per nitrogen atom.)

**Answer: (A).**`,
      commonMistakes: [
        "Using the nitrogen percentages instead of the oxygen per gram of nitrogen, which gives a decreasing ratio such as 3 : 2 : 1.",
        "Comparing the oxygen percentages 36.4 : 53.3 : 63.2 directly; the mass of nitrogen must be fixed first.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-laws-p5",
      subtopic: "conservation-and-definite-proportions",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A $2.40\ \text{g}$ magnesium ribbon is burnt completely in air in an open crucible, and the white ash (magnesium oxide) is collected without loss. The ash weighs $4.00\ \text{g}$. Which statement is correct?`,
      options: [
        { id: "A", text: "The law of conservation of mass is violated, because the mass increased." },
        { id: "B", text: md`$1.60\ \text{g}$ of oxygen from the air combined with the magnesium, and mass is conserved.` },
        { id: "C", text: md`$1.60\ \text{g}$ of magnesium was converted into oxygen.` },
        { id: "D", text: "The extra mass comes from the energy released as light and heat." },
      ],
      correct: "B",
      hints: [
        "Where can the extra mass come from in an open crucible?",
        md`$\ce{2Mg + O2 -> 2MgO}$: include the oxygen on the reactant side.`,
      ],
      solution: md`$$\ce{2Mg + O2 -> 2MgO}$$

The mass of the product includes the oxygen taken from the air:

$$m(\ce{O2}) = 4.00 - 2.40 = 1.60\ \text{g}.$$

Reactants: $2.40 + 1.60 = 4.00\ \text{g}$; product: $4.00\ \text{g}$. Mass is conserved once the oxygen is counted. (Energy released in a chemical reaction corresponds to a mass change far too small to measure, and elements are not converted into one another.)

**Answer: (B).**`,
      commonMistakes: [
        "Ignoring the oxygen from the air and concluding that mass was created.",
      ],
    },
  ],
};
