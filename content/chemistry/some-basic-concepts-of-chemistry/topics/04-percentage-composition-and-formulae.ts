import { md, type TopicContent } from "../../../types";

export const percentageCompositionAndFormulae: TopicContent = {
  slug: "percentage-composition-and-formulae",
  name: "Percentage composition, empirical and molecular formulae",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "percentage composition, empirical and molecular formulae",
    jee_advanced: "Chemical formulae",
  },
  prerequisites: ["atomic-molecular-masses-and-mole-concept"],
  subtopics: [
    { slug: "percentage-composition", name: "Percentage composition by mass" },
    { slug: "empirical-formula", name: "Empirical formula from composition" },
    { slug: "molecular-formula", name: "Molecular formula from molar mass" },
    { slug: "combustion-and-hydrates", name: "Combustion analysis and hydrated salts" },
  ],
  objectives: [
    "Calculate the percentage by mass of each element (or of water of crystallisation) in a compound from its formula.",
    "Determine the empirical formula of a compound from its percentage composition or from combustion data.",
    "Deduce the molecular formula from the empirical formula and the molar mass or vapour density.",
    "Find the number of molecules of water of crystallisation in a hydrated salt from heating data.",
  ],
  misconceptions: [
    "Dividing the percentages by each other instead of first dividing each by its atomic mass: the formula is a ratio of moles of atoms, not of masses.",
    "Rounding a mole ratio such as 1.5 or 1.33 to the nearest integer: multiply the whole ratio by 2 or 3 instead.",
    "Taking the vapour density as the molar mass: M = 2 × vapour density.",
    "Forgetting oxygen in combustion analysis: oxygen is never measured directly; its mass is found by difference.",
  ],
  keyFormulas: [
    { latex: String.raw`\%\,\text{X} = \frac{(\text{number of X atoms}) \times A_{\text{X}}}{M} \times 100`, description: "Mass percentage of element X in a compound of molar mass M" },
    { latex: String.raw`n = \frac{M}{M_{\text{EF}}}, \qquad \text{MF} = (\text{EF})_n`, description: "Molecular formula is a whole-number multiple n of the empirical formula" },
    { latex: String.raw`M = 2 \times \text{VD}`, description: "Molar mass from vapour density (relative to hydrogen)" },
    { latex: String.raw`m_{\text{C}} = \frac{12}{44}\, m_{\ce{CO2}}, \qquad m_{\text{H}} = \frac{2}{18}\, m_{\ce{H2O}}`, description: "Masses of carbon and hydrogen from combustion products" },
  ],
  lesson: {
    title: "Percentage Composition, Empirical and Molecular Formulae",
    overview: md`When a chemist makes a new compound, the first question is: what is its formula? The answer is built from two measurements. Analysis gives the percentage by mass of each element, which leads to the **empirical formula** (the simplest whole-number ratio of atoms). A molar mass measurement then tells you how many empirical units make up one molecule, giving the **molecular formula**. In this lesson you will calculate percentage compositions, work backwards from them to formulae, analyse combustion data for organic compounds, and find the water of crystallisation in hydrated salts.`,
    sections: [
      {
        kind: "concept",
        id: "percentage-composition",
        title: "Percentage composition",
        markdown: md`The **mass percentage** of an element in a compound is the mass of that element in one mole of the compound, as a percentage of the molar mass:

$$\%\,\text{X} = \frac{(\text{number of X atoms in the formula}) \times A_{\text{X}}}{M} \times 100.$$

**Example: ethanol, $\ce{C2H5OH}$** (C = 12, H = 1, O = 16). $M = 2(12) + 6(1) + 16 = 46\ \text{g mol}^{-1}$.

| Element | Mass in 1 mol | % by mass |
|---|---|---|
| C | $24$ | $\dfrac{24}{46} \times 100 = 52.2$ |
| H | $6$ | $\dfrac{6}{46} \times 100 = 13.0$ |
| O | $16$ | $\dfrac{16}{46} \times 100 = 34.8$ |

The percentages must add up to 100 (within rounding); this is a useful check.

**Water of crystallisation** is treated the same way. In $\ce{CuSO4.5H2O}$ ($M = 249.5\ \text{g mol}^{-1}$), the five water molecules contribute $90\ \text{g}$, so

$$\%\,\ce{H2O} = \frac{90}{249.5} \times 100 = 36.1\%.$$

Percentage composition is also used to compare the **purity** or the **value** of substances, for example to find which fertiliser, urea or ammonium sulphate, supplies more nitrogen per kilogram.`,
      },
      {
        kind: "concept",
        id: "empirical-formula",
        title: "From percentages to the empirical formula",
        markdown: md`The **empirical formula** (EF) gives the simplest whole-number ratio of the atoms of each element in a compound. A formula is a ratio of **numbers of atoms**, so masses must first be converted to moles.

**Procedure.**

1. Take $100\ \text{g}$ of compound, so each percentage becomes a mass in grams.
2. Divide each mass by the atomic mass to get **moles of atoms**.
3. Divide every mole value by the **smallest** of them.
4. If the results are not all close to whole numbers, multiply them all by the smallest factor that makes them whole.

| Decimal part in step 3 | Multiply by |
|---|---|
| about 0.5 (e.g. 1.5, 2.5) | 2 |
| about 0.33 or 0.67 | 3 |
| about 0.25 or 0.75 | 4 |
| about 0.2, 0.4, 0.6, 0.8 | 5 |

Round only values that are within about 0.1 of an integer (for example, $1.98 \to 2$). Rounding 1.5 to 2, or 1.33 to 1, gives the wrong formula.

**Example.** A compound of iron and oxygen contains 70.0% Fe (Fe = 56, O = 16).

- Fe: $70.0/56 = 1.25$; O: $30.0/16 = 1.875$.
- Divide by 1.25: Fe $= 1$, O $= 1.5$.
- Multiply by 2: Fe $= 2$, O $= 3$.

The empirical formula is $\ce{Fe2O3}$.`,
      },
      {
        kind: "concept",
        id: "molecular-formula",
        title: "From the empirical formula to the molecular formula",
        markdown: md`The **molecular formula** (MF) gives the actual number of atoms of each element in one molecule. It is always a whole-number multiple of the empirical formula:

$$\text{MF} = (\text{EF})_n, \qquad n = \frac{\text{molar mass}}{\text{empirical formula mass}}.$$

| Compound | Empirical formula | Molecular formula | $n$ |
|---|---|---|---|
| Ethyne | $\ce{CH}$ | $\ce{C2H2}$ | 2 |
| Benzene | $\ce{CH}$ | $\ce{C6H6}$ | 6 |
| Glucose | $\ce{CH2O}$ | $\ce{C6H12O6}$ | 6 |
| Water | $\ce{H2O}$ | $\ce{H2O}$ | 1 |

Compounds with the same empirical formula have the same percentage composition, so analysis alone cannot tell ethyne from benzene; the molar mass is needed.

**Getting the molar mass.** It may be given directly, or as the **vapour density** (VD), the density of the vapour relative to hydrogen gas at the same temperature and pressure. Since equal volumes contain equal numbers of molecules,

$$\text{VD} = \frac{\text{mass of a molecule of the substance}}{\text{mass of a molecule of } \ce{H2}} = \frac{M}{2} \quad\Rightarrow\quad M = 2 \times \text{VD}.$$

The molar mass of a gas can also come from its density at STP: $M = \rho \times 22.4\ \text{L mol}^{-1}$.`,
      },
      {
        kind: "example",
        id: "example-glucose",
        title: "Worked example: empirical and molecular formula",
        problem: md`An organic compound contains 40.0% carbon, 6.67% hydrogen and the rest oxygen. Its vapour density is 90. Find its empirical formula and molecular formula. (H = 1, C = 12, O = 16)`,
        solution: md`**Oxygen by difference:** $100 - 40.0 - 6.67 = 53.33\%$.

**Moles of atoms in 100 g:**

| Element | Mass (g) | Moles | ÷ smallest |
|---|---|---|---|
| C | 40.0 | $40.0/12 = 3.33$ | 1 |
| H | 6.67 | $6.67/1 = 6.67$ | 2 |
| O | 53.33 | $53.33/16 = 3.33$ | 1 |

Empirical formula: $\ce{CH2O}$, with empirical formula mass $12 + 2 + 16 = 30$.

**Molar mass:** $M = 2 \times \text{VD} = 2 \times 90 = 180\ \text{g mol}^{-1}$.

**Multiplier:** $n = \dfrac{180}{30} = 6$.

**Molecular formula:** $(\ce{CH2O})_6 = \ce{C6H12O6}$ (glucose).`,
      },
      {
        kind: "concept",
        id: "combustion-and-hydrates",
        title: "Combustion analysis and hydrated salts",
        markdown: md`**Combustion analysis.** An organic compound containing C, H and possibly O is burnt in excess oxygen. All the carbon ends up in $\ce{CO2}$ and all the hydrogen in $\ce{H2O}$, which are absorbed and weighed. By conservation of atoms:

$$m_{\text{C}} = \frac{12}{44} \times m(\ce{CO2}), \qquad m_{\text{H}} = \frac{2}{18} \times m(\ce{H2O}).$$

The 2 in $\tfrac{2}{18}$ is there because each $\ce{H2O}$ (18 g/mol) contains **two** hydrogen atoms. If the compound contains only C, H and O, oxygen is found **by difference**:

$$m_{\text{O}} = m_{\text{sample}} - m_{\text{C}} - m_{\text{H}}.$$

The oxygen in the $\ce{CO2}$ and water came partly from the supply of oxygen gas, so it cannot be used to find the oxygen in the compound.

**Hydrated salts.** Many salts crystallise with a fixed number of water molecules, written $\ce{MX.xH2O}$. Heating drives off the water. From the mass of hydrate and of anhydrous salt:

$$x = \frac{\text{moles of water lost}}{\text{moles of anhydrous salt}} = \frac{(m_{\text{hydrate}} - m_{\text{anhydrous}})/18}{m_{\text{anhydrous}}/M_{\text{anhydrous}}}.$$

For example, $2.86\ \text{g}$ of washing soda, $\ce{Na2CO3.xH2O}$, gives $1.06\ \text{g}$ of anhydrous $\ce{Na2CO3}$ ($M = 106$): $1.06/106 = 0.0100\ \text{mol}$ of salt and $1.80/18 = 0.100\ \text{mol}$ of water, so $x = 10$.`,
      },
      {
        kind: "example",
        id: "example-combustion",
        title: "Worked example: combustion analysis",
        problem: md`On complete combustion, $0.30\ \text{g}$ of an organic compound containing only C, H and O gives $0.44\ \text{g}$ of $\ce{CO2}$ and $0.18\ \text{g}$ of $\ce{H2O}$. Its molar mass is $60\ \text{g mol}^{-1}$. Find its empirical and molecular formulae. (H = 1, C = 12, O = 16)`,
        solution: md`**Carbon:** $m_{\text{C}} = \dfrac{12}{44} \times 0.44 = 0.12\ \text{g}$, i.e. $0.12/12 = 0.010\ \text{mol}$.

**Hydrogen:** $m_{\text{H}} = \dfrac{2}{18} \times 0.18 = 0.020\ \text{g}$, i.e. $0.020\ \text{mol}$.

**Oxygen by difference:** $m_{\text{O}} = 0.30 - 0.12 - 0.020 = 0.16\ \text{g}$, i.e. $0.16/16 = 0.010\ \text{mol}$.

**Ratio:** C : H : O $= 0.010 : 0.020 : 0.010 = 1 : 2 : 1$, so the empirical formula is $\ce{CH2O}$ (mass 30).

**Molecular formula:** $n = 60/30 = 2$, so the molecular formula is $\ce{C2H4O2}$ (for example, acetic acid).

Percentage composition, if asked: C 40.0%, H 6.7%, O 53.3%, the same as glucose, because both have the empirical formula $\ce{CH2O}$.`,
      },
      {
        kind: "check",
        id: "check-same-empirical",
        title: "Quick check",
        prompt: md`Which pair of compounds has the same empirical formula, and therefore the same percentage composition by mass?`,
        options: [
          { id: "A", text: md`$\ce{C2H2}$ and $\ce{C6H6}$` },
          { id: "B", text: md`$\ce{C2H4}$ and $\ce{C2H6}$` },
          { id: "C", text: md`$\ce{CH4}$ and $\ce{C2H6}$` },
          { id: "D", text: md`$\ce{H2O}$ and $\ce{H2O2}$` },
        ],
        correctOptionId: "A",
        explanation: md`Divide each subscript by the highest common factor. $\ce{C2H2} \to \ce{CH}$ and $\ce{C6H6} \to \ce{CH}$: the same. The others give $\ce{CH2}$ and $\ce{CH3}$; $\ce{CH4}$ and $\ce{CH3}$; $\ce{H2O}$ and $\ce{HO}$, which all differ.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\%\,\text{X} = \dfrac{(\text{atoms of X}) \times A_{\text{X}}}{M} \times 100$; percentages add up to 100.
- **Empirical formula:** % $\to$ grams in 100 g $\to$ moles (divide by atomic mass) $\to$ divide by smallest $\to$ multiply to whole numbers (×2 for 0.5, ×3 for 0.33, ×4 for 0.25).
- **Molecular formula:** $(\text{EF})_n$ with $n = M / M_{\text{EF}}$; $M = 2 \times \text{VD}$ or $M = \rho \times 22.4\ \text{L mol}^{-1}$ at STP.
- Same EF means same % composition ($\ce{C2H2}$, $\ce{C6H6}$).
- **Combustion:** $m_{\text{C}} = \tfrac{12}{44} m_{\ce{CO2}}$, $m_{\text{H}} = \tfrac{2}{18} m_{\ce{H2O}}$, oxygen by difference.
- **Hydrates:** $x = \dfrac{\text{mol of water lost}}{\text{mol of anhydrous salt}}$.`,
      },
    ],
  },
  notes: md`## Percentage composition, empirical and molecular formulae

### Percentage composition
$$\%\,\text{X} = \frac{(\text{number of X atoms}) \times A_{\text{X}}}{M} \times 100$$
Examples: urea $\ce{CO(NH2)2}$ ($M = 60$): N $= 28/60 = 46.7\%$. Water of crystallisation in $\ce{CuSO4.5H2O}$: $90/249.5 = 36.1\%$.

### Empirical formula (EF)
Simplest whole-number ratio of atoms.
1. Assume 100 g: % becomes grams.
2. Moles of atoms $=$ mass $/$ atomic mass.
3. Divide by the smallest.
4. Make whole: ×2 for x.5, ×3 for x.33 or x.67, ×4 for x.25 or x.75.

### Molecular formula (MF)
$$\text{MF} = (\text{EF})_n, \qquad n = \frac{M}{M_{\text{EF}}}$$
Molar mass from: vapour density, $M = 2 \times \text{VD}$; gas density at STP, $M = 22.4\rho$ (g/L); or given directly.
Same EF $\Rightarrow$ same % composition: $\ce{CH2O}$ for formaldehyde, acetic acid and glucose.

### Combustion analysis (C, H, O compounds)
$$m_{\text{C}} = \frac{12}{44}\, m(\ce{CO2}), \qquad m_{\text{H}} = \frac{2}{18}\, m(\ce{H2O}), \qquad m_{\text{O}} = m_{\text{sample}} - m_{\text{C}} - m_{\text{H}}$$

### Hydrated salts
$$x = \frac{(m_{\text{hydrate}} - m_{\text{anhydrous}})/18}{m_{\text{anhydrous}} / M_{\text{anhydrous}}}$$
Common hydrates: $\ce{CuSO4.5H2O}$, $\ce{Na2CO3.10H2O}$, $\ce{FeSO4.7H2O}$, $\ce{MgSO4.7H2O}$, $\ce{CaSO4.2H2O}$.

### Common mistakes
- Using mass ratios directly as atom ratios.
- Rounding 1.5 to 2 or 1.33 to 1; multiply instead.
- Using VD as the molar mass.
- Using $\tfrac{1}{18}$ instead of $\tfrac{2}{18}$ for hydrogen from water.
- Forgetting to find oxygen by difference.
- Leaving out water of crystallisation from the formula mass of a hydrate.`,
  practice: [
    {
      key: "some-basic-concepts-of-chemistry-formulae-p1",
      subtopic: "percentage-composition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Urea, $\ce{CO(NH2)2}$, is the most widely used nitrogen fertiliser in India. What is the percentage of nitrogen in urea by mass? (H = 1, C = 12, N = 14, O = 16)`,
      options: [
        { id: "A", text: "23.3%" },
        { id: "B", text: "26.7%" },
        { id: "C", text: "46.7%" },
        { id: "D", text: "6.7%" },
      ],
      correct: "C",
      hints: [
        md`Find the molar mass of $\ce{CO(NH2)2}$. How many N atoms does one molecule contain?`,
        md`$M = 12 + 16 + 2(14 + 2) = 60\ \text{g mol}^{-1}$.`,
      ],
      solution: md`$$M = 12 + 16 + 2(14) + 4(1) = 60\ \text{g mol}^{-1}$$

There are **two** N atoms per molecule:

$$\%\,\text{N} = \frac{2 \times 14}{60} \times 100 = 46.7\%.$$

**Answer: (C).**`,
      commonMistakes: [
        md`Counting only one N atom (the subscript 2 applies to the whole $\ce{NH2}$ group): 23.3%.`,
        "Choosing 26.7% or 6.7%: those are the percentages of oxygen and hydrogen.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-formulae-p2",
      subtopic: "molecular-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A hydrocarbon contains 85.7% carbon and 14.3% hydrogen by mass. Its vapour density is 28. What is its molecular formula? (H = 1, C = 12)`,
      options: [
        { id: "A", text: md`$\ce{CH2}$` },
        { id: "B", text: md`$\ce{C2H4}$` },
        { id: "C", text: md`$\ce{C4H8}$` },
        { id: "D", text: md`$\ce{C8H16}$` },
      ],
      correct: "C",
      hints: [
        "Find the empirical formula first: divide each percentage by its atomic mass.",
        md`Molar mass $= 2 \times$ vapour density.`,
      ],
      solution: md`**Empirical formula:** C: $85.7/12 = 7.14$; H: $14.3/1 = 14.3$. Ratio $= 1 : 2.00$, so the EF is $\ce{CH2}$ (mass 14).

**Molar mass:** $M = 2 \times 28 = 56\ \text{g mol}^{-1}$.

**Multiplier:** $n = 56/14 = 4$, so the molecular formula is $\ce{C4H8}$.

**Answer: (C).**`,
      commonMistakes: [
        md`Taking the vapour density (28) as the molar mass and getting $\ce{C2H4}$.`,
        md`Stopping at the empirical formula $\ce{CH2}$.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-formulae-p3",
      subtopic: "combustion-and-hydrates",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 53.3,
      tolerance: 0.3,
      unit: "%",
      stem: md`An organic compound contains only carbon, hydrogen and oxygen. Complete combustion of $0.450\ \text{g}$ of it gives $0.660\ \text{g}$ of $\ce{CO2}$ and $0.270\ \text{g}$ of $\ce{H2O}$. Find the percentage of oxygen in the compound by mass, to one decimal place. (H = 1, C = 12, O = 16)`,
      hints: [
        md`Mass of C $= \tfrac{12}{44} \times m(\ce{CO2})$; mass of H $= \tfrac{2}{18} \times m(\ce{H2O})$.`,
        "Oxygen is found by difference from the mass of the sample.",
      ],
      solution: md`$$m_{\text{C}} = \frac{12}{44} \times 0.660 = 0.180\ \text{g}$$

$$m_{\text{H}} = \frac{2}{18} \times 0.270 = 0.030\ \text{g}$$

$$m_{\text{O}} = 0.450 - 0.180 - 0.030 = 0.240\ \text{g}$$

$$\%\,\text{O} = \frac{0.240}{0.450} \times 100 = 53.3\%.$$

(C is 40.0% and H 6.7%; the empirical formula is $\ce{CH2O}$.)`,
      commonMistakes: [
        md`Using $\tfrac{1}{18}$ for hydrogen, which gives $m_{\text{H}} = 0.015\ \text{g}$ and 56.7% O.`,
        md`Trying to get oxygen from the $\ce{CO2}$ and water: part of that oxygen came from the oxygen gas used for burning.`,
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-formulae-p4",
      subtopic: "combustion-and-hydrates",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`On strong heating, $2.86\ \text{g}$ of crystalline washing soda, $\ce{Na2CO3.xH2O}$, loses all its water and leaves $1.06\ \text{g}$ of anhydrous sodium carbonate. Find $x$. (H = 1, C = 12, O = 16, Na = 23)`,
      answer: 10,
      hints: [
        md`Find the moles of anhydrous $\ce{Na2CO3}$ ($M = 106$) and the moles of water lost.`,
        "x is the ratio of moles of water to moles of salt.",
      ],
      solution: md`**Anhydrous salt:** $M(\ce{Na2CO3}) = 2(23) + 12 + 3(16) = 106$, so

$$n(\ce{Na2CO3}) = \frac{1.06}{106} = 0.0100\ \text{mol}.$$

**Water lost:** $2.86 - 1.06 = 1.80\ \text{g}$, so

$$n(\ce{H2O}) = \frac{1.80}{18} = 0.100\ \text{mol}.$$

$$x = \frac{0.100}{0.0100} = 10.$$

The formula is $\ce{Na2CO3.10H2O}$ (check: $M = 106 + 180 = 286$, and $2.86\ \text{g}$ is exactly $0.0100\ \text{mol}$).`,
      commonMistakes: [
        "Dividing the mass of water by the mass of salt (1.80/1.06) instead of comparing moles.",
        "Using the mass of the hydrate instead of the anhydrous salt to find the moles of salt.",
      ],
    },
    {
      key: "some-basic-concepts-of-chemistry-formulae-p5",
      subtopic: "empirical-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A dicarboxylic acid used to make nylon contains 49.32% C, 6.85% H and 43.83% O by mass. Its molar mass is $146\ \text{g mol}^{-1}$. What is its molecular formula? (H = 1, C = 12, O = 16)`,
      options: [
        { id: "A", text: md`$\ce{C3H5O2}$` },
        { id: "B", text: md`$\ce{C6H10O4}$` },
        { id: "C", text: md`$\ce{C5H10O5}$` },
        { id: "D", text: md`$\ce{C7H14O3}$` },
      ],
      correct: "B",
      hints: [
        "Divide each percentage by its atomic mass, then by the smallest value.",
        md`You should get C : H : O $= 1.5 : 2.5 : 1$. Do not round; multiply by 2.`,
      ],
      solution: md`**Moles in 100 g:**

| Element | Moles | ÷ smallest (2.739) | × 2 |
|---|---|---|---|
| C | $49.32/12 = 4.110$ | 1.50 | 3 |
| H | $6.85/1 = 6.85$ | 2.50 | 5 |
| O | $43.83/16 = 2.739$ | 1.00 | 2 |

Empirical formula $\ce{C3H5O2}$, mass $36 + 5 + 32 = 73$.

**Multiplier:** $n = 146/73 = 2$, so the molecular formula is $\ce{C6H10O4}$ (adipic acid).

**Check:** $\%\,\text{C} = 72/146 \times 100 = 49.32\%$.

- (A) is only the empirical formula.
- (C) comes from rounding 1.5 and 2.5 down to get $\ce{CH2O}$ (mass 30) and taking $n \approx 5$; its molar mass is 150, not 146.
- (D) has molar mass 146 but 57.5% C, so it does not fit the analysis.

**Answer: (B).**`,
      commonMistakes: [
        md`Rounding 1.5 to 1 (or 2) instead of multiplying the whole ratio by 2.`,
        "Stopping at the empirical formula without using the molar mass.",
      ],
    },
  ],
};
