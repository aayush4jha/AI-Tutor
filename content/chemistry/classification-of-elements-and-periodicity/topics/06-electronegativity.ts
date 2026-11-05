import { md, type TopicContent } from "../../../types";

export const electronegativity: TopicContent = {
  slug: "electronegativity",
  name: "Electronegativity",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Concept of electronegativity (Unit 3)",
    jee_advanced: "electronegativity",
  },
  prerequisites: ["electron-gain-enthalpy"],
  subtopics: [
    { slug: "definition", name: "What electronegativity means" },
    { slug: "scales", name: "Pauling and Mulliken scales" },
    { slug: "trends-and-uses", name: "Trends, factors and uses" },
  ],
  objectives: [
    "Distinguish electronegativity, a property of a bonded atom, from electron gain enthalpy, a property of an isolated atom.",
    "Calculate an electronegativity difference from bond enthalpies using Pauling's relation, and a Mulliken electronegativity from ionisation enthalpy and electron affinity.",
    "Explain the periodic trends in electronegativity and use them to predict bond polarity and metallic or non-metallic character.",
    "Explain how hybridisation and oxidation state change the electronegativity of an atom.",
  ],
  misconceptions: [
    "Treating electronegativity as an energy measured in kJ/mol: it is a dimensionless relative number, assigned on a scale.",
    "Assuming the element with the most negative electron gain enthalpy is the most electronegative: Cl has the more negative ΔegH, but F is the most electronegative element.",
    "Treating an element's electronegativity as a fixed constant: it rises with oxidation state and with the s-character of the bonding orbital.",
    "Using a fixed cut-off (such as Δχ = 1.7) as a sharp boundary between ionic and covalent bonds: bond character changes continuously.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}`, description: "Pauling's extra bond enthalpy (all in kJ/mol)" },
    { latex: String.raw`|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}`, description: "Pauling electronegativity difference (Δ in kJ/mol)" },
    { latex: String.raw`\chi_{\text{M}} = \frac{\text{IE} + \text{EA}}{2}`, description: "Mulliken electronegativity (IE and EA in eV)" },
  ],
  lesson: {
    title: "Electronegativity",
    overview: md`When two different atoms share a pair of electrons, the pair is rarely shared equally. Electronegativity is the number we use to say which atom pulls harder. It cannot be measured directly like an ionisation enthalpy, but it can be put on a consistent scale, and it predicts bond polarity, the metallic or non-metallic character of elements and the acid–base nature of their oxides. In this lesson you will see how Pauling and Mulliken defined their scales, compute electronegativity differences from bond enthalpies, and learn the trends and the factors that change an atom's electronegativity.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "What electronegativity is, and what it is not",
        markdown: md`**Electronegativity** ($\chi$) is the ability of an atom **in a chemical compound** to attract the shared electron pair of a bond towards itself.

Compare it with electron gain enthalpy:

| | Electron gain enthalpy | Electronegativity |
|---|---|---|
| Refers to | an isolated gaseous atom | an atom bonded in a molecule |
| What it measures | energy change on adding a whole electron | pull on a shared pair |
| Measured directly? | yes, in $\text{kJ mol}^{-1}$ | no; assigned on a relative scale |
| Units | $\text{kJ mol}^{-1}$ or eV | none (dimensionless) |

Because electronegativity describes a bonded atom, it depends on the bonding situation, as you will see below. The scales assign one typical value to each element for comparison.

The two properties usually run in parallel, but not always. Chlorine has the more negative electron gain enthalpy, yet fluorine is the most electronegative element (Pauling value 4.0 against 3.0). In a bond, fluorine's small size lets the shared pair come very close to its nucleus, whereas its electron gain enthalpy is weakened by repulsion within the compact $2p$ subshell when a whole extra electron is added.`,
      },
      {
        kind: "concept",
        id: "scales",
        title: "The Pauling and Mulliken scales",
        markdown: md`**Pauling scale (from bond enthalpies).** If the A–B bond were purely covalent, Pauling argued, its bond enthalpy would be the geometric mean of the A–A and B–B bond enthalpies. Real polar bonds are **stronger** than this, because the partial charges $\delta+$ and $\delta-$ add an ionic attraction. The excess

$$\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}$$

grows with the difference in electronegativity:

$$|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta} \qquad (\Delta \text{ in kJ mol}^{-1}).$$

(The constant is $0.208$ when $\Delta$ is in kcal $\text{mol}^{-1}$.) The relation gives only **differences**, so one value is fixed by choice: originally $\chi(\text{H}) = 2.1$, which makes $\chi(\text{F}) = 4.0$.

**Mulliken scale (from atomic properties).** An atom that holds its own electrons tightly (high ionisation energy) and attracts an extra one strongly (high electron affinity) should pull on a shared pair strongly. Mulliken took the average:

$$\chi_{\text{M}} = \frac{\text{IE} + \text{EA}}{2} \qquad (\text{both in eV}).$$

For fluorine, $\text{IE} = 17.42\ \text{eV}$ and $\text{EA} = 3.40\ \text{eV}$ give $\chi_{\text{M}} = 10.41\ \text{eV}$. Mulliken values are on a different numerical scale from Pauling's, but they rank the elements in nearly the same order. JEE questions use the Pauling scale unless they say otherwise.`,
      },
      {
        kind: "example",
        id: "example-pauling",
        title: "Worked example: the electronegativity of chlorine from bond enthalpies",
        problem: md`The bond enthalpies are $E(\text{H–H}) = 436$, $E(\text{Cl–Cl}) = 242$ and $E(\text{H–Cl}) = 431\ \text{kJ mol}^{-1}$. Using Pauling's relation with the geometric mean, and taking $\chi(\text{H}) = 2.1$, estimate the electronegativity of chlorine.`,
        solution: md`**Expected covalent bond enthalpy:**

$$\sqrt{E_{\text{H–H}}\,E_{\text{Cl–Cl}}} = \sqrt{436 \times 242} = \sqrt{105\,512} = 324.8\ \text{kJ mol}^{-1}.$$

**Extra ionic stabilisation:**

$$\Delta = 431 - 324.8 = 106.2\ \text{kJ mol}^{-1}.$$

**Electronegativity difference:**

$$|\chi_{\text{Cl}} - \chi_{\text{H}}| = 0.102\sqrt{106.2} = 0.102 \times 10.31 = 1.05.$$

Chlorine is the more electronegative atom (H–Cl is polarised $\ce{H^{\delta+}-Cl^{\delta-}}$), so

$$\chi_{\text{Cl}} = 2.1 + 1.05 \approx 3.15.$$

This agrees well with the modern Pauling value of 3.16. (The rounded value 3.0 appears in older tables.) Notice that the H–Cl bond is about $106\ \text{kJ mol}^{-1}$ stronger than a purely covalent bond would be: polarity strengthens bonds.`,
      },
      {
        kind: "concept",
        id: "trends",
        title: "Trends across the table",
        markdown: md`Electronegativity follows effective nuclear charge and size, like ionisation enthalpy.

- **Across a period** it **increases**: $Z_{\text{eff}}$ rises and atoms shrink, so the shared pair is held closer to a more strongly attracting nucleus.
- **Down a group** it **decreases**: the bonding electrons are farther from the nucleus and better shielded.

Pauling values:

| Period 2 | Li 1.0 | Be 1.5 | B 2.0 | C 2.5 | N 3.0 | O 3.5 | F 4.0 |
|---|---|---|---|---|---|---|---|
| **Period 3** | **Na 0.9** | **Mg 1.2** | **Al 1.5** | **Si 1.8** | **P 2.1** | **S 2.5** | **Cl 3.0** |

Group 17: F 4.0, Cl 3.0, Br 2.8, I 2.5. Group 1: Li 1.0, Na 0.9, K 0.8, Rb 0.8, Cs 0.7.

Fluorine is the most electronegative element and caesium (with francium) the least. Noble gases are usually left out, because the lighter ones form no compounds.

**What electronegativity predicts.**

- **Metallic and non-metallic character.** Low electronegativity goes with metals, which lose electrons; high electronegativity goes with non-metals. Non-metallic character increases across a period and decreases down a group.
- **Bond polarity.** $\Delta\chi = 0$ gives a non-polar bond (as in $\ce{Cl2}$). The larger $\Delta\chi$, the more polar the bond, and when it is large (roughly above 1.7, as in NaCl or CsF) the bond is predominantly ionic. Bond character changes continuously, so 1.7 is a guide, not a sharp boundary.
- **Nature of oxides.** Oxides of low-electronegativity elements are basic ($\ce{Na2O}$); those of high-electronegativity elements are acidic ($\ce{Cl2O7}$); elements in between often form amphoteric oxides ($\ce{Al2O3}$).`,
      },
      {
        kind: "concept",
        id: "factors",
        title: "Electronegativity is not a fixed number",
        markdown: md`Because electronegativity describes an atom in a particular bond, it changes with the atom's situation.

**Hybridisation.** An $s$ orbital holds its electrons closer to the nucleus than a $p$ orbital. The more $s$-character in the hybrid orbital used for bonding, the more electronegative the atom:

$$\text{C}(sp,\ 50\%\ s) > \text{C}(sp^2,\ 33\%\ s) > \text{C}(sp^3,\ 25\%\ s).$$

This is why the C–H hydrogen of ethyne is weakly acidic (it reacts with sodium) while those of ethene and ethane are not.

**Oxidation state.** An atom in a higher oxidation state carries more positive charge and attracts electrons more strongly. Manganese in $\ce{Mn2O7}$ (+7) is more electronegative than in MnO (+2). That is why $\ce{Mn2O7}$ is an acidic oxide while MnO is basic, and why $\ce{HClO4}$ is a stronger acid than HClO.

**Substituents.** Atoms attached to an atom change its pull on electrons. The carbon of $\ce{CF3}$ is more electronegative than the carbon of $\ce{CH3}$, which is why trifluoroacetic acid is far stronger than acetic acid.`,
      },
      {
        kind: "check",
        id: "check-hybridisation",
        title: "Quick check",
        prompt: md`In which hydrocarbon is the carbon atom bonded to hydrogen the most electronegative?`,
        options: [
          { id: "A", text: md`Ethane, $\ce{CH3-CH3}$` },
          { id: "B", text: md`Ethene, $\ce{CH2=CH2}$` },
          { id: "C", text: md`Ethyne, $\ce{HC#CH}$` },
          { id: "D", text: "All three carbons are equally electronegative, since they are the same element." },
        ],
        correctOptionId: "C",
        explanation: md`The carbons of ethyne are $sp$ hybridised, with 50% $s$-character, compared with 33% in ethene ($sp^2$) and 25% in ethane ($sp^3$). More $s$-character holds the bonding electrons closer to the nucleus, so the $sp$ carbon is the most electronegative. Option D ignores the fact that electronegativity depends on the bonding situation.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Electronegativity: an atom's pull on a **shared** pair in a bond. Dimensionless and relative; not the same as electron gain enthalpy.
- Pauling: $\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}E_{\text{B–B}}}$ and $|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}$ ($\Delta$ in $\text{kJ mol}^{-1}$), with $\chi(\text{H}) = 2.1$.
- Mulliken: $\chi_{\text{M}} = (\text{IE} + \text{EA})/2$, in eV.
- Increases across a period, decreases down a group. F (4.0) highest; Cs (0.7) lowest.
- Uses: bond polarity, metallic versus non-metallic character, basic versus acidic oxides.
- Increases with $s$-character ($sp > sp^2 > sp^3$) and with oxidation state.
- F is the most electronegative element, but Cl has the most negative electron gain enthalpy.`,
      },
    ],
  },
  notes: md`## Electronegativity

### Definition
The ability of an atom **in a compound** to attract the shared electron pair towards itself. Dimensionless and relative. It is not the same as electron gain enthalpy, which refers to an isolated atom gaining a whole electron.

### Pauling scale
$$\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}$$
$$|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}\quad(\Delta\ \text{in kJ mol}^{-1});\qquad 0.208\sqrt{\Delta}\quad(\Delta\ \text{in kcal mol}^{-1})$$
Reference: $\chi(\text{H}) = 2.1$. Polar bonds are stronger than the geometric mean predicts.
Example: H–Cl gives $\Delta = 431 - \sqrt{436 \times 242} = 106\ \text{kJ mol}^{-1}$, $\Delta\chi = 1.05$, $\chi(\text{Cl}) \approx 3.15$.

### Mulliken scale
$$\chi_{\text{M}} = \frac{\text{IE} + \text{EA}}{2}\quad(\text{eV})$$
Same order as Pauling's, different numbers.

### Pauling values
- Period 2: Li 1.0, Be 1.5, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0
- Period 3: Na 0.9, Mg 1.2, Al 1.5, Si 1.8, P 2.1, S 2.5, Cl 3.0
- Group 17: F 4.0, Cl 3.0, Br 2.8, I 2.5; Group 1: Li 1.0 down to Cs 0.7
- H 2.1

### Trends
Increases across a period; decreases down a group. Most electronegative: F. Least: Cs (and Fr).

### Factors
- Hybridisation: $sp > sp^2 > sp^3$ (more $s$-character).
- Oxidation state: higher oxidation state, higher electronegativity ($\ce{Mn2O7}$ acidic, MnO basic).
- Electron-withdrawing substituents raise it ($\ce{CF3}$ carbon vs $\ce{CH3}$ carbon).

### Uses
- Bond polarity: $\Delta\chi = 0$ non-polar; larger $\Delta\chi$ more polar; $\Delta\chi \gtrsim 1.7$ mainly ionic (a guide only).
- Metallic character falls and non-metallic character rises with electronegativity.
- Oxides: basic (low $\chi$) → amphoteric → acidic (high $\chi$).

### Common mistakes
- Giving electronegativity units.
- Saying Cl is the most electronegative element because it has the most negative $\Delta_{eg}H$.
- Using the arithmetic mean in Pauling's relation when the question specifies the geometric mean (or vice versa).
- Forgetting the square root: $\Delta\chi$ varies as $\sqrt{\Delta}$.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-en-p1",
      subtopic: "trends-and-uses",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following orders of electronegativity is correct?`,
      options: [
        { id: "A", text: "F > O > N > C" },
        { id: "B", text: "Cl > F > Br > I" },
        { id: "C", text: "C > N > O > F" },
        { id: "D", text: "I > Br > Cl > F" },
      ],
      correct: "A",
      hints: [
        "Electronegativity increases across a period and decreases down a group.",
        "Do not confuse electronegativity with electron gain enthalpy, whose order among the halogens is different.",
      ],
      solution: md`Across period 2, $Z_{\text{eff}}$ rises and the atoms shrink, so electronegativity increases: C 2.5, N 3.0, O 3.5, F 4.0. Hence $\text{F} > \text{O} > \text{N} > \text{C}$.

Option B is the order of electron gain enthalpy (most negative first), not of electronegativity. For electronegativity, F is highest among the halogens: F 4.0 > Cl 3.0 > Br 2.8 > I 2.5. Options C and D reverse the trends.`,
      commonMistakes: ["Choosing B by carrying over the electron gain enthalpy order, in which Cl comes before F."],
    },
    {
      key: "classification-of-elements-and-periodicity-en-p2",
      subtopic: "scales",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 0.89,
      tolerance: 0.01,
      stem: md`The bond enthalpies of H–H, Br–Br and H–Br are $436$, $193$ and $366\ \text{kJ mol}^{-1}$ respectively. Using Pauling's relation $|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}$, where $\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}$ in $\text{kJ mol}^{-1}$, calculate the electronegativity difference between Br and H, to two decimal places.`,
      hints: [
        md`First find the geometric mean $\sqrt{436 \times 193}$.`,
        md`$\Delta = 366 - 290.1$. Then take its square root and multiply by $0.102$.`,
      ],
      solution: md`$$\sqrt{E_{\text{H–H}}\,E_{\text{Br–Br}}} = \sqrt{436 \times 193} = \sqrt{84\,148} = 290.1\ \text{kJ mol}^{-1}.$$

$$\Delta = 366 - 290.1 = 75.9\ \text{kJ mol}^{-1}.$$

$$|\chi_{\text{Br}} - \chi_{\text{H}}| = 0.102 \times \sqrt{75.9} = 0.102 \times 8.71 = 0.89.$$

With $\chi(\text{H}) = 2.1$, this puts $\chi(\text{Br})$ near 3.0, a little above the tabulated 2.8 (or 2.96 on the revised scale). Pauling's method gives estimates, not exact values.`,
      commonMistakes: [
        md`Using the arithmetic mean $(436 + 193)/2 = 314.5$, which gives $\Delta = 51.5$ and $\Delta\chi = 0.73$. The question specifies the geometric mean.`,
        md`Forgetting the square root: $0.102 \times 75.9 = 7.7$, an impossible electronegativity difference.`,
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-en-p3",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which of the following statements about electronegativity is correct?`,
      options: [
        { id: "A", text: "Electronegativity is the energy released when an isolated gaseous atom gains an electron, so it is measured in kJ/mol." },
        { id: "B", text: md`The electronegativity of an element increases as its oxidation state increases, so Mn is more electronegative in $\ce{Mn2O7}$ than in MnO.` },
        { id: "C", text: md`An $sp^3$-hybridised carbon is more electronegative than an $sp$-hybridised carbon.` },
        { id: "D", text: "Electronegativity increases down a group because the atoms have more protons." },
      ],
      correct: "B",
      hints: [
        "Electronegativity refers to an atom in a bond. What happens to an atom's pull on electrons when it already carries a large positive charge?",
        "More s-character holds bonding electrons closer to the nucleus.",
      ],
      solution: md`- **A — incorrect.** That describes electron gain enthalpy (or electron affinity). Electronegativity describes a bonded atom's pull on a shared pair and has no units.
- **B — correct.** An atom in a higher oxidation state is more positively charged and attracts bonding electrons more strongly. This is why $\ce{Mn2O7}$ (Mn +7) is acidic while MnO (Mn +2) is basic.
- **C — incorrect.** The order is $sp > sp^2 > sp^3$, because $s$-character rises from 25% to 50%.
- **D — incorrect.** Electronegativity **decreases** down a group: the extra protons are shielded by extra inner shells, and the bonding electrons are farther away.`,
      commonMistakes: ["Choosing A by treating electronegativity and electron gain enthalpy as the same property."],
    },
    {
      key: "classification-of-elements-and-periodicity-en-p4",
      subtopic: "trends-and-uses",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following statements is **incorrect**?`,
      options: [
        { id: "A", text: "Across a period, metallic character decreases as electronegativity increases." },
        { id: "B", text: md`A bond between two identical atoms, as in $\ce{Cl2}$, is non-polar because $\Delta\chi = 0$.` },
        { id: "C", text: "The element with the most negative electron gain enthalpy is also the most electronegative element." },
        { id: "D", text: md`An $sp$-hybridised carbon atom is more electronegative than an $sp^2$-hybridised carbon atom.` },
      ],
      correct: "C",
      hints: [
        "Which element has the most negative electron gain enthalpy, and which is the most electronegative?",
        "Recall the F versus Cl comparison.",
      ],
      solution: md`- **A — correct.** Moving right, atoms hold electrons more strongly, so they lose them less readily: metallic character falls as electronegativity rises.
- **B — correct.** Identical atoms pull equally on the shared pair.
- **C — incorrect.** Chlorine has the most negative electron gain enthalpy ($-349$ against $-328\ \text{kJ mol}^{-1}$ for F), but **fluorine** is the most electronegative element (4.0 against 3.0). Electron gain enthalpy concerns adding a whole electron to an isolated atom, where repulsion in fluorine's compact $2p$ subshell matters; electronegativity concerns a shared pair in a bond, where fluorine's small size wins.
- **D — correct.** $sp$ (50% $s$) is more electronegative than $sp^2$ (33% $s$).

So the incorrect statement is C.`,
      commonMistakes: ["Picking D because hybridisation seems unrelated to electronegativity. It is one of the main factors that change it."],
    },
    {
      key: "classification-of-elements-and-periodicity-en-p5",
      subtopic: "scales",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 609,
      tolerance: 3,
      unit: "kJ/mol",
      stem: md`The Pauling electronegativities of fluorine and hydrogen are $4.0$ and $2.1$. The bond enthalpies of H–H and F–F are $436$ and $158\ \text{kJ mol}^{-1}$. Using Pauling's relation $|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}$ with $\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}$ (in $\text{kJ mol}^{-1}$), estimate the H–F bond enthalpy, in $\text{kJ mol}^{-1}$, to the nearest integer.`,
      hints: [
        md`Work backwards: from $\Delta\chi = 1.9$, find $\Delta = (1.9/0.102)^2$.`,
        md`Then $E_{\text{H–F}} = \Delta + \sqrt{436 \times 158}$.`,
      ],
      solution: md`**Extra ionic term:**

$$\sqrt{\Delta} = \frac{4.0 - 2.1}{0.102} = \frac{1.9}{0.102} = 18.63 \quad\Rightarrow\quad \Delta = 347.0\ \text{kJ mol}^{-1}.$$

**Covalent (geometric-mean) term:**

$$\sqrt{436 \times 158} = \sqrt{68\,888} = 262.5\ \text{kJ mol}^{-1}.$$

**Estimate:**

$$E_{\text{H–F}} = 262.5 + 347.0 \approx 609\ \text{kJ mol}^{-1}.$$

The measured value is about $568\ \text{kJ mol}^{-1}$. The estimate is rough, but it correctly shows that H–F is far stronger than either H–H or F–F: most of its strength comes from its polarity.`,
      commonMistakes: [
        md`Forgetting to square: $E = 262.5 + 18.63 \approx 281\ \text{kJ mol}^{-1}$.`,
        md`Using the arithmetic mean $(436 + 158)/2 = 297$, which gives $644\ \text{kJ mol}^{-1}$.`,
      ],
    },
  ],
};
