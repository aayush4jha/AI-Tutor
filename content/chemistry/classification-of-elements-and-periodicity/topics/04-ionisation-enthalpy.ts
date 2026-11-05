import { md, type TopicContent } from "../../../types";

export const ionisationEnthalpy: TopicContent = {
  slug: "ionisation-enthalpy",
  name: "Ionisation enthalpy",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "ionization enthalpy",
    jee_advanced: "ionization enthalpy",
  },
  prerequisites: ["atomic-and-ionic-radii"],
  subtopics: [
    { slug: "definition", name: "Definition, units and successive ionisation enthalpies" },
    { slug: "factors", name: "Factors that control ionisation enthalpy" },
    { slug: "trends", name: "Trends and anomalies across periods and down groups" },
  ],
  objectives: [
    "Define first and successive ionisation enthalpies and convert between eV per atom and kJ per mole.",
    "Explain the general increase across a period and decrease down a group in terms of effective nuclear charge, size and shielding.",
    "Explain the anomalies Be > B, N > O and the irregular trend in group 13 from electronic configurations.",
    "Identify an element's group from a large jump in its successive ionisation enthalpies, and calculate the energy needed to ionise a given amount of atoms.",
  ],
  misconceptions: [
    "Thinking that ionisation enthalpy can be negative for very reactive metals: removing an electron from a gaseous atom always needs energy, so ΔiH is always positive.",
    "Expecting IE1 to rise smoothly across a period: it dips from Be to B and from N to O.",
    "Reading the second ionisation enthalpy of an element from the first ionisation enthalpy of the next element: IE2 of Na concerns Na⁺ ([Ne]), which is very different from neutral Mg.",
    "Assuming ionisation enthalpy always decreases down a group: in group 13 Ga is slightly above Al and Tl is above In, because d and f electrons shield poorly.",
  ],
  keyFormulas: [
    { latex: String.raw`\ce{X(g) -> X+(g) + e-}\quad \Delta_i H_1 > 0`, description: "First ionisation enthalpy: gaseous atom in its ground state" },
    { latex: String.raw`\ce{X+(g) -> X^2+(g) + e-}\quad \Delta_i H_2 > \Delta_i H_1`, description: "Second ionisation enthalpy is always larger" },
    { latex: String.raw`1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}`, description: "Unit conversion (1.6022 × 10⁻¹⁹ J/eV × 6.0221 × 10²³ mol⁻¹)" },
    { latex: String.raw`E = n\,(\Delta_i H_1 + \Delta_i H_2 + \dots)`, description: "Energy to ionise n moles of gaseous atoms to the required charge" },
  ],
  lesson: {
    title: "Ionisation Enthalpy",
    overview: md`How tightly does an atom hold its outermost electron? The ionisation enthalpy answers that with a number, and it explains a great deal of chemistry: why sodium forms $\ce{Na+}$ but never $\ce{Na^2+}$, why the noble gases are inert, and why metallic character fades across a period. In this lesson you will define ionisation enthalpy, learn the four factors that control it, read its trends and their famous anomalies from a graph, and use successive ionisation enthalpies to identify an element's group.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "Definition, sign and units",
        markdown: md`The **first ionisation enthalpy** $\Delta_i H_1$ is the enthalpy change when one mole of **isolated gaseous atoms** in their ground state each lose their most loosely held electron:

$$\ce{X(g) -> X+(g) + e-} \qquad \Delta_i H_1.$$

The atoms must be gaseous so that we measure the property of a single atom, with no bonds to neighbours. The electron is always attracted to the nucleus, so pulling it away always **costs** energy: ionisation enthalpies are **positive**.

**Units.** Values are given in $\text{kJ mol}^{-1}$. Physicists often quote the ionisation energy per atom in electronvolts; the two are linked by

$$1\ \text{eV per atom} \times (1.6022 \times 10^{-19}\ \text{J/eV}) \times (6.0221 \times 10^{23}\ \text{mol}^{-1}) = 96.49\ \text{kJ mol}^{-1}.$$

For hydrogen, $13.6\ \text{eV} \times 96.49 = 1312\ \text{kJ mol}^{-1}$.

**Successive ionisation enthalpies.** Removing further electrons one at a time gives $\Delta_i H_2$, $\Delta_i H_3$, and so on:

$$\ce{X+(g) -> X^2+(g) + e-} \quad \Delta_i H_2, \qquad \ce{X^2+(g) -> X^3+(g) + e-} \quad \Delta_i H_3.$$

Each is larger than the one before, because the electron is removed from an ion that is already positive. The same nuclear charge now holds fewer electrons, so each one is held more tightly.`,
      },
      {
        kind: "concept",
        id: "factors",
        title: "What controls ionisation enthalpy",
        markdown: md`Four factors decide how strongly the outermost electron is held.

1. **Nuclear charge.** More protons attract the electron more strongly, so ionisation enthalpy rises.
2. **Atomic size.** An electron farther from the nucleus is attracted less, so ionisation enthalpy falls as size increases.
3. **Shielding by inner electrons.** Inner electrons screen the outer electron from the nucleus. The effective nuclear charge $Z_{\text{eff}} = Z - \sigma$ is what the outer electron actually feels. More shielding means a lower ionisation enthalpy.
4. **Penetration and configuration.** An $s$ electron penetrates closer to the nucleus than a $p$ electron of the same shell, so it is held more firmly: removing a $2p$ electron is easier than removing a $2s$ electron. Half-filled and completely filled subshells ($p^3$, $p^6$, $s^2$, $d^5$, $d^{10}$) are especially stable, so removing an electron from them costs extra.

The first three combine into one idea: **ionisation enthalpy rises with $Z_{\text{eff}}$ and falls with distance**. The fourth explains the exceptions.`,
      },
      {
        kind: "concept",
        id: "trends-across-period",
        title: "Across a period: the zig-zag and its causes",
        markdown: md`The graph shows $\Delta_i H_1$ for the first twenty elements. Three features stand out.

- **Peaks at the noble gases** (He, Ne, Ar) and **troughs at the alkali metals** (Li, Na, K). A noble gas has a complete shell and the highest $Z_{\text{eff}}$ in its period. The next element starts a new shell, with one electron well shielded by a full inner core.
- **A general rise across each period**, as $Z_{\text{eff}}$ increases and the atoms shrink.
- **Two dips in each period** that break the rise:

| Dip | Configurations | Reason |
|---|---|---|
| Be (899) > B (801) | $2s^2$ versus $2s^2 2p^1$ | B loses a $2p$ electron, which penetrates less and is shielded by the $2s$ pair. |
| N (1402) > O (1314) | $2p^3$ versus $2p^4$ | In O, two electrons share one $2p$ orbital and repel each other. Removing one of them is easier, and it leaves the stable half-filled $2p^3$. |

Period 3 repeats the pattern: Mg (737) > Al (577) and P (1012) > S (1000). Values are in $\text{kJ mol}^{-1}$.`,
        plot: {
          title: "First ionisation enthalpy of elements 1 to 20",
          xLabel: "Atomic number Z",
          yLabel: "First ionisation enthalpy (kJ/mol)",
          xDomain: [0, 21],
          yDomain: [0, 2600],
          series: [
            {
              label: "ΔiH₁",
              points: [
                [1, 1312], [2, 2372], [3, 520], [4, 899], [5, 801], [6, 1086], [7, 1402], [8, 1314], [9, 1681], [10, 2080],
                [11, 496], [12, 737], [13, 577], [14, 786], [15, 1012], [16, 1000], [17, 1256], [18, 1520], [19, 419], [20, 590],
              ],
            },
          ],
          annotations: [
            { x: 2, y: 2372, text: "He" },
            { x: 10, y: 2080, text: "Ne" },
            { x: 18, y: 1520, text: "Ar" },
            { x: 5, y: 801, text: "B dips below Be" },
            { x: 8, y: 1314, text: "O dips below N" },
            { x: 11, y: 496, text: "Na" },
          ],
        },
      },
      {
        kind: "concept",
        id: "trends-down-group",
        title: "Down a group, and what successive values reveal",
        markdown: md`**Down a group** ionisation enthalpy usually **decreases**. Each element has one more shell, so the valence electron is farther away and better shielded, and the extra nuclear charge is mostly cancelled by the extra inner electrons. Group 1: Li 520, Na 496, K 419, Rb 403, Cs 374 $\text{kJ mol}^{-1}$. This is why reactivity of the alkali metals increases down the group.

**Group 13 is irregular:** B 801, Al 577, Ga 579, In 558, Tl 589. Ga has ten poorly shielding $3d$ electrons, and Tl has fourteen $4f$ and ten $5d$ electrons, so their outer electrons feel a larger $Z_{\text{eff}}$ than the simple trend predicts.

**Successive ionisation enthalpies identify the group.** Successive values rise gradually while valence electrons are being removed, then jump enormously when the next electron must come from the noble-gas core underneath. For magnesium ($[\text{Ne}]\,3s^2$):

| | $\Delta_i H_1$ | $\Delta_i H_2$ | $\Delta_i H_3$ |
|---|---|---|---|
| Mg ($\text{kJ mol}^{-1}$) | 738 | 1451 | 7733 |

The jump comes after the **second** electron, so Mg has two valence electrons and is in group 2. This is why Mg forms $\ce{Mg^2+}$ and never $\ce{Mg^3+}$: the energy needed for the third electron cannot be repaid by lattice or hydration energy.

The same logic explains why $\Delta_i H_2$ of sodium (4562) is so large: $\ce{Na+}$ has the neon configuration.`,
      },
      {
        kind: "example",
        id: "example-successive",
        title: "Worked example: identifying an element from successive ionisation enthalpies",
        problem: md`A period-2 element has the following successive ionisation enthalpies (in $\text{kJ mol}^{-1}$): $801,\ 2427,\ 3660,\ 25026,\ 32827$. Identify the element, its group, and the formula of its oxide.`,
        solution: md`Look at the ratio of each value to the one before it:

$$\frac{2427}{801} \approx 3.0, \qquad \frac{3660}{2427} \approx 1.5, \qquad \frac{25026}{3660} \approx 6.8, \qquad \frac{32827}{25026} \approx 1.3.$$

The big jump comes between the **third and fourth** values. So three electrons are removed relatively easily, and the fourth comes from the inner $1s^2$ core. The element has **three valence electrons**: group 13.

In period 2, group 13 is **boron**, $1s^2 2s^2 2p^1$. Its usual oxidation state is $+3$ and its oxide is $\ce{B2O3}$.

Note the smaller step between $\Delta_i H_1$ and $\Delta_i H_2$: the first electron comes from $2p$ and the second from $2s$, which penetrates more. The pattern of steps reflects the subshell structure as well as the shells.`,
      },
      {
        kind: "example",
        id: "example-energy",
        title: "Worked example: energy to ionise a sample",
        problem: md`The first ionisation enthalpy of sodium is $496\ \text{kJ mol}^{-1}$. How much energy is needed to convert $2.3\ \text{g}$ of gaseous sodium atoms into gaseous $\ce{Na+}$ ions? Express the ionisation enthalpy also in eV per atom. (Molar mass of Na $= 23\ \text{g mol}^{-1}$.)`,
        solution: md`**Amount of sodium:**

$$n = \frac{2.3\ \text{g}}{23\ \text{g mol}^{-1}} = 0.10\ \text{mol}.$$

**Energy:**

$$E = n\,\Delta_i H_1 = 0.10 \times 496 = 49.6\ \text{kJ}.$$

**Per atom in eV:**

$$\frac{496\ \text{kJ mol}^{-1}}{96.49\ \text{kJ mol}^{-1}\ \text{per eV}} = 5.14\ \text{eV per atom}.$$

The answer applies only to **gaseous** atoms. Starting from solid sodium, you would also have to supply the enthalpy of atomisation (about $108\ \text{kJ mol}^{-1}$).`,
      },
      {
        kind: "check",
        id: "check-n-vs-o",
        title: "Quick check",
        prompt: md`The first ionisation enthalpy of oxygen ($1314\ \text{kJ mol}^{-1}$) is lower than that of nitrogen ($1402\ \text{kJ mol}^{-1}$), even though oxygen has the larger nuclear charge. Why?`,
        options: [
          { id: "A", text: "The oxygen atom is larger than the nitrogen atom." },
          { id: "B", text: "Oxygen loses an electron from a 2s orbital, which penetrates less than 2p." },
          { id: "C", text: "In oxygen, one 2p orbital holds a pair of electrons that repel each other, and removing one gives the stable half-filled 2p³ configuration." },
          { id: "D", text: "Oxygen's 2p electrons are shielded by an extra inner shell." },
        ],
        correctOptionId: "C",
        explanation: md`N is $2p^3$, one electron in each p orbital. O is $2p^4$, so one orbital is doubly occupied, and the repulsion within that pair makes one electron easier to remove. The ion $\ce{O+}$ is $2p^3$, a stable half-filled subshell. Option A is false (O is smaller), B is false (the electron comes from $2p$), and D is false (N and O have the same inner core, $1s^2$).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\Delta_i H_1$: $\ce{X(g) -> X+(g) + e-}$, always positive. $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$.
- Successive values always increase: $\Delta_i H_1 < \Delta_i H_2 < \Delta_i H_3 < \dots$. A huge jump marks the start of the noble-gas core and gives the number of valence electrons.
- Ionisation enthalpy rises with $Z_{\text{eff}}$ and falls with size and shielding. s electrons are held more firmly than p electrons of the same shell.
- Across a period: general increase, maxima at noble gases, minima at alkali metals. Dips: Be > B, N > O (and Mg > Al, P > S).
- Down a group: general decrease. Group 13 exception: B > Tl > Ga > Al > In.
- Energy for a sample $= n \times$ (sum of the required ionisation enthalpies), for gaseous atoms.`,
      },
    ],
  },
  notes: md`## Ionisation enthalpy

### Definition
$$\ce{X(g) -> X+(g) + e-} \qquad \Delta_i H_1 > 0$$
Gaseous, isolated, ground-state atoms. Successive values: $\Delta_i H_1 < \Delta_i H_2 < \Delta_i H_3 < \dots$ (the electron is removed from an increasingly positive ion).

Units: $\text{kJ mol}^{-1}$; $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$. Hydrogen: $13.6\ \text{eV} = 1312\ \text{kJ mol}^{-1}$.

### Factors
- Nuclear charge ↑ ⇒ $\Delta_i H$ ↑
- Atomic size ↑ ⇒ $\Delta_i H$ ↓
- Shielding ↑ ⇒ $\Delta_i H$ ↓
- Penetration: $s > p > d > f$; half-filled and filled subshells are extra stable.

### Trends ($\text{kJ mol}^{-1}$)
- **Across a period:** general increase; maxima at noble gases, minima at alkali metals.
  - Period 2: Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2080.
  - Anomalies: Be > B ($2s$ vs $2p$ electron); N > O (paired $2p$ electron in O; $\ce{O+}$ is half-filled). Similarly Mg > Al and P > S.
- **Down a group:** general decrease. Group 1: Li 520, Na 496, K 419, Rb 403, Cs 374.
  - Group 13: B 801, Al 577, Ga 579, In 558, Tl 589 (poor shielding by $3d$, $4f$, $5d$).

### Successive ionisation enthalpies
The largest jump occurs when the first core electron is removed. Number of values before the jump $=$ number of valence electrons $=$ group (s-block) or group $- 10$ (p-block).
Mg: 738, 1451, 7733 ⇒ group 2.

### Second ionisation enthalpies
$\Delta_i H_2$ follows the configuration of the **cation**. Alkali metals have very high $\Delta_i H_2$ (Na 4562) because $\ce{M+}$ has a noble-gas core. In period 2, $\Delta_i H_2$ of O exceeds that of F, because $\ce{O+}$ is half-filled $2p^3$.

### Energy for a sample
$E = n\,(\Delta_i H_1 + \Delta_i H_2 + \dots)$ for $n$ moles of gaseous atoms; add the atomisation enthalpy if the element starts as a solid.

### Common mistakes
- Giving ionisation enthalpy a negative sign.
- Forgetting the Be/B and N/O dips.
- Treating $\Delta_i H_2$ of an element as $\Delta_i H_1$ of the next one.
- Forgetting to add $\Delta_i H_1$ when asked for the energy to form a $2+$ ion.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-ie-p1",
      subtopic: "trends",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following elements has the highest first ionisation enthalpy?`,
      options: [
        { id: "A", text: "Boron" },
        { id: "B", text: "Carbon" },
        { id: "C", text: "Nitrogen" },
        { id: "D", text: "Oxygen" },
      ],
      correct: "C",
      hints: [
        "Ionisation enthalpy generally rises across period 2, but there is a dip somewhere between these elements.",
        md`Compare the $2p^3$ and $2p^4$ configurations.`,
      ],
      solution: md`Across period 2, $\Delta_i H_1$ rises in general: B 801, C 1086, N 1402, O 1314 $\text{kJ mol}^{-1}$. Oxygen breaks the trend: in $2p^4$ one orbital holds a pair of electrons whose mutual repulsion makes one of them easier to remove, and losing it leaves the stable half-filled $2p^3$. Nitrogen, with its half-filled $2p^3$ subshell, has the highest value of the four.`,
      commonMistakes: ["Choosing oxygen by applying the general trend without the half-filled-subshell exception."],
    },
    {
      key: "classification-of-elements-and-periodicity-ie-p2",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The first four ionisation enthalpies of an element X are $738$, $1451$, $7733$ and $10540\ \text{kJ mol}^{-1}$. To which group does X belong?`,
      options: [
        { id: "A", text: "Group 1" },
        { id: "B", text: "Group 2" },
        { id: "C", text: "Group 13" },
        { id: "D", text: "Group 14" },
      ],
      correct: "B",
      hints: [
        "Look for the step where the value suddenly increases many times over.",
        "The electrons before the big jump are the valence electrons.",
      ],
      solution: md`Compare consecutive values:

$$\frac{1451}{738} \approx 2.0, \qquad \frac{7733}{1451} \approx 5.3, \qquad \frac{10540}{7733} \approx 1.4.$$

The large jump is between the 2nd and 3rd ionisations, so the third electron comes from a noble-gas core. X has **two** valence electrons and belongs to **group 2**. (The data are those of magnesium.)`,
      commonMistakes: [
        "Choosing group 1 because the second value is about twice the first. A doubling is a normal step; the jump to look for is many times larger.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-ie-p3",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 43.78,
      tolerance: 0.22,
      unit: "kJ",
      stem: md`The first and second ionisation enthalpies of magnesium are $738$ and $1451\ \text{kJ mol}^{-1}$. Calculate the energy, in kJ, required to convert $0.48\ \text{g}$ of gaseous magnesium atoms completely into gaseous $\ce{Mg^2+}$ ions. Take the molar mass of Mg as $24\ \text{g mol}^{-1}$ and give your answer to two decimal places.`,
      hints: [
        md`Forming $\ce{Mg^2+}$ from Mg means removing two electrons, one after the other.`,
        md`Energy per mole $= \Delta_i H_1 + \Delta_i H_2$. Multiply by the number of moles, $0.48/24$.`,
      ],
      solution: md`$$n = \frac{0.48}{24} = 0.020\ \text{mol}.$$

Each atom must lose two electrons:

$$\ce{Mg(g) -> Mg+(g) + e-} \quad (738), \qquad \ce{Mg+(g) -> Mg^2+(g) + e-} \quad (1451).$$

$$E = n(\Delta_i H_1 + \Delta_i H_2) = 0.020 \times (738 + 1451) = 0.020 \times 2189 = 43.78\ \text{kJ}.$$`,
      commonMistakes: [
        md`Using only $\Delta_i H_2$: $0.020 \times 1451 = 29.02\ \text{kJ}$. The first electron must be removed before the second.`,
        md`Using only $\Delta_i H_1$: $0.020 \times 738 = 14.76\ \text{kJ}$, which forms only $\ce{Mg+}$.`,
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-ie-p4",
      subtopic: "trends",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following is the correct order of first ionisation enthalpy for the group 13 elements?`,
      options: [
        { id: "A", text: "B > Al > Ga > In > Tl" },
        { id: "B", text: "B > Tl > Ga > Al > In" },
        { id: "C", text: "B > Ga > Tl > Al > In" },
        { id: "D", text: "Tl > B > Ga > Al > In" },
      ],
      correct: "B",
      hints: [
        "The simple down-the-group decrease fails in group 13. Which elements have just added a full d or f subshell?",
        md`Ga follows the $3d$ series; Tl follows both the $4f$ and $5d$ series. Both feel an unexpectedly high $Z_{\text{eff}}$.`,
      ],
      solution: md`The values ($\text{kJ mol}^{-1}$) are B 801, Al 577, Ga 579, In 558, Tl 589.

- **B** is far above the rest: it is much smaller, with only the $1s^2$ core.
- **Ga ≥ Al:** the ten $3d$ electrons of Ga shield poorly, so its $4p$ electron feels a larger $Z_{\text{eff}}$, which offsets the larger size.
- **In** follows the normal decrease.
- **Tl > In** (and even above Ga): the $4f$ and $5d$ electrons shield very poorly, and the effect is large.

$$\text{B} > \text{Tl} > \text{Ga} > \text{Al} > \text{In}.$$`,
      commonMistakes: [
        "Choosing A, the simple group trend.",
        "Choosing C: Tl is raised above Al and In by poor shielding, but its value (589) is also above that of Ga (579).",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-ie-p5",
      subtopic: "factors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Which is the correct order of **second** ionisation enthalpy, $\Delta_i H_2$, for the elements C, N, O and F?`,
      options: [
        { id: "A", text: "F > O > N > C" },
        { id: "B", text: "O > F > N > C" },
        { id: "C", text: "N > O > F > C" },
        { id: "D", text: "O > N > F > C" },
      ],
      correct: "B",
      hints: [
        md`$\Delta_i H_2$ removes an electron from the cation $\ce{X+}$. Write the configurations of $\ce{C+}$, $\ce{N+}$, $\ce{O+}$ and $\ce{F+}$.`,
        md`$\ce{O+}$ is $2p^3$ and $\ce{F+}$ is $2p^4$. Apply the same reasoning as for N and O in the first ionisation.`,
      ],
      solution: md`The second ionisation removes an electron from $\ce{X+}$:

| Cation | Configuration |
|---|---|
| $\ce{C+}$ | $2s^2 2p^1$ |
| $\ce{N+}$ | $2s^2 2p^2$ |
| $\ce{O+}$ | $2s^2 2p^3$ (half-filled) |
| $\ce{F+}$ | $2s^2 2p^4$ |

The cations follow the same pattern as the neutral atoms B, C, N, O, but with one more unit of nuclear charge. The general increase gives $\ce{C+} < \ce{N+} < \ce{O+}$. Then $\ce{F+}$ ($2p^4$) has a paired electron, which is easier to remove, just as O is easier to ionise than N. So $\Delta_i H_2(\text{O}) > \Delta_i H_2(\text{F})$.

Measured values ($\text{kJ mol}^{-1}$): C 2353, N 2856, O 3388, F 3374.

$$\text{O} > \text{F} > \text{N} > \text{C}.$$`,
      commonMistakes: [
        "Choosing A by applying the first-ionisation trend without looking at the cation configurations.",
        "Choosing D by reusing the neutral-atom result (N > O) for the cations, which shifts the half-filled configuration one place along.",
      ],
    },
  ],
};
