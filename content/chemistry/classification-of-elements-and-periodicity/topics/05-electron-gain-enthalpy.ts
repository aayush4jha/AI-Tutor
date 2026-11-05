import { md, type TopicContent } from "../../../types";

export const electronGainEnthalpy: TopicContent = {
  slug: "electron-gain-enthalpy",
  name: "Electron gain enthalpy",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "electron gain enthalpy",
    jee_advanced: "electron gain enthalpy",
  },
  prerequisites: ["ionisation-enthalpy"],
  subtopics: [
    { slug: "definition", name: "Definition and sign convention" },
    { slug: "trends", name: "Trends across periods and down groups" },
    { slug: "anomalies", name: "Anomalies and positive values" },
  ],
  objectives: [
    "Define electron gain enthalpy, relate it to electron affinity, and interpret its sign.",
    "Explain why electron gain enthalpy generally becomes more negative across a period and less negative down a group.",
    "Explain why Cl has a more negative electron gain enthalpy than F, why O is less negative than S, and why noble gases and the second electron gain of O are positive.",
    "Calculate enthalpy changes for electron transfer between gaseous atoms by combining ionisation and electron gain enthalpies.",
  ],
  misconceptions: [
    "Assuming fluorine has the most negative electron gain enthalpy because it is the most electronegative element: chlorine's value (−349 kJ/mol) is more negative than fluorine's (−328 kJ/mol).",
    "Mixing up the signs of electron gain enthalpy and electron affinity: energy released means a negative ΔegH but a positive electron affinity.",
    "Thinking that forming O²⁻ releases energy because oxides are stable: the second step, O⁻ + e⁻ → O²⁻, absorbs a large amount of energy, which the lattice enthalpy repays.",
    "Thinking that Na(g) + Cl(g) → Na⁺(g) + Cl⁻(g) is exothermic: it absorbs about 147 kJ/mol, because no element's electron gain releases as much energy as sodium's ionisation costs.",
  ],
  keyFormulas: [
    { latex: String.raw`\ce{X(g) + e- -> X-(g)}\quad \Delta_{eg}H`, description: "Electron gain enthalpy (negative when energy is released)" },
    { latex: String.raw`A_e \approx -\Delta_{eg}H`, description: "Electron affinity is the energy released, a positive number when ΔegH is negative" },
    { latex: String.raw`\Delta H = \Delta_i H(\text{M}) + \Delta_{eg}H(\text{X})`, description: "Electron transfer M(g) + X(g) → M⁺(g) + X⁻(g)" },
  ],
  lesson: {
    title: "Electron Gain Enthalpy",
    overview: md`Ionisation enthalpy measures how hard it is to take an electron away. Electron gain enthalpy measures the opposite: how much an atom "wants" an extra electron. Halogens release a lot of energy on gaining one; noble gases have to be forced to accept one. In this lesson you will meet the definition and its sign convention, the trends across periods and down groups, the surprising fact that chlorine beats fluorine, and how to combine electron gain and ionisation enthalpies to follow the energy of electron transfer between atoms.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "Definition and the sign convention",
        markdown: md`The **electron gain enthalpy** $\Delta_{eg}H$ is the enthalpy change when one mole of isolated gaseous atoms each gain one electron to form gaseous anions:

$$\ce{X(g) + e- -> X-(g)} \qquad \Delta_{eg}H.$$

Unlike ionisation enthalpy, it can have **either sign**.

- If the atom attracts the incoming electron strongly, energy is released and $\Delta_{eg}H$ is **negative**. Chlorine: $\Delta_{eg}H = -349\ \text{kJ mol}^{-1}$.
- If the incoming electron must go into a new, poorly attracted shell or subshell, energy must be supplied and $\Delta_{eg}H$ is **positive**. Neon: $\Delta_{eg}H = +116\ \text{kJ mol}^{-1}$.

**Electron affinity.** Many books use the **electron affinity** $A_e$, defined as the energy **released** when the electron is added (strictly at 0 K). So a large positive electron affinity corresponds to a large negative electron gain enthalpy:

$$A_e \approx -\Delta_{eg}H.$$

(The two differ by a small term of about $\tfrac52 RT \approx 6\ \text{kJ mol}^{-1}$ at room temperature, which you can ignore in comparisons.) In this course we use $\Delta_{eg}H$. When a question says "electron affinity of Cl is $3.61\ \text{eV}$", it means $3.61\ \text{eV}$ is released per atom, so $\Delta_{eg}H = -3.61 \times 96.49 = -348\ \text{kJ mol}^{-1}$.

**Successive electron gain.** Adding a second electron to an anion means pushing it onto a species that already carries a negative charge. The repulsion always wins, so a second electron gain enthalpy is always **positive**:

$$\ce{O(g) + e- -> O-(g)} \quad \Delta_{eg}H_1 = -141\ \text{kJ mol}^{-1}, \qquad \ce{O-(g) + e- -> O^2-(g)} \quad \Delta_{eg}H_2 = +780\ \text{kJ mol}^{-1}.$$`,
      },
      {
        kind: "concept",
        id: "trends",
        title: "Trends across periods and down groups",
        markdown: md`The same two influences that control ionisation enthalpy, effective nuclear charge and size, control electron gain enthalpy.

**Across a period** $Z_{\text{eff}}$ rises and the atoms shrink, so an incoming electron is attracted more strongly. Electron gain enthalpy generally becomes **more negative** from left to right, reaching its most negative values in group 17. A halogen needs just one electron to complete its octet, $ns^2np^6$.

**Down a group** the atoms grow, and the added electron sits farther from the nucleus. Electron gain enthalpy generally becomes **less negative**.

Values in $\text{kJ mol}^{-1}$:

| Group 1 | | Group 16 | | Group 17 | | Group 18 | |
|---|---|---|---|---|---|---|---|
| Li | $-60$ | O | $-141$ | F | $-328$ | He | $+48$ |
| Na | $-53$ | S | $-200$ | Cl | $-349$ | Ne | $+116$ |
| K | $-48$ | Se | $-195$ | Br | $-325$ | Ar | $+96$ |
| Rb | $-47$ | Te | $-190$ | I | $-295$ | Kr | $+96$ |
| Cs | $-46$ | | | | | Xe | $+77$ |

Notice that the halogens have the most negative values in each period, and the noble gases have positive values: their next electron must enter a new shell, where it is well shielded and far from the nucleus.`,
      },
      {
        kind: "concept",
        id: "anomalies",
        title: "Anomalies: why chlorine beats fluorine, and why some values are positive",
        markdown: md`**F versus Cl (and O versus S).** Fluorine is smaller than chlorine, so you might expect it to attract an extra electron more strongly. But its $2p$ subshell is very compact: the incoming electron enters a small region already crowded with seven electrons, and the strong **electron–electron repulsion** offsets part of the nuclear attraction. In chlorine the added electron enters the larger $3p$ subshell, where there is more room. So

$$\Delta_{eg}H(\text{Cl}) = -349 \quad\text{is more negative than}\quad \Delta_{eg}H(\text{F}) = -328\ \text{kJ mol}^{-1}.$$

For the same reason oxygen ($-141$) is less negative than sulfur ($-200$). Among all the elements, **chlorine has the most negative electron gain enthalpy**. The rule to remember: in groups 14 to 17 the second-period element always has a less negative value than the element below it.

**Values close to zero or positive.**

| Atoms | Configuration | Why the extra electron is unwelcome |
|---|---|---|
| He, Ne, Ar, ... | $ns^2np^6$ (He $1s^2$) | It must enter the next shell. |
| Be, Mg | $ns^2$ | It must enter the higher-energy $np$ subshell. |
| N | $2s^2 2p^3$ | It must pair up in a half-filled subshell, losing exchange stability. N's value is close to zero. |

Compare carbon ($2p^2$, $-122\ \text{kJ mol}^{-1}$), which gains an electron easily to reach $2p^3$, with nitrogen next door, which does not.`,
      },
      {
        kind: "example",
        id: "example-electron-transfer",
        title: "Worked example: is electron transfer between gaseous atoms favourable?",
        problem: md`Using $\Delta_i H(\text{Na}) = 496\ \text{kJ mol}^{-1}$ and $\Delta_{eg}H(\text{Cl}) = -349\ \text{kJ mol}^{-1}$, find $\Delta H$ for

$$\ce{Na(g) + Cl(g) -> Na+(g) + Cl-(g)}.$$

Comment on what the result means for the formation of sodium chloride.`,
        solution: md`Split the transfer into two steps and add them:

$$\ce{Na(g) -> Na+(g) + e-} \qquad \Delta H = +496\ \text{kJ mol}^{-1}$$

$$\ce{Cl(g) + e- -> Cl-(g)} \qquad \Delta H = -349\ \text{kJ mol}^{-1}$$

$$\Delta H = 496 + (-349) = +147\ \text{kJ mol}^{-1}.$$

Electron transfer between isolated gaseous atoms is **endothermic**, even for the most favourable pair of elements. No element's electron gain enthalpy (the most negative is Cl's, $-349$) can repay the lowest ionisation enthalpy of a common metal (Cs, $374$).

Sodium chloride still forms because the gaseous ions attract each other strongly and pack into a crystal. That step releases the **lattice enthalpy** (about $788\ \text{kJ mol}^{-1}$ for NaCl), which more than repays the $147\ \text{kJ mol}^{-1}$. You will meet this Born–Haber reasoning again in chemical bonding.`,
      },
      {
        kind: "example",
        id: "example-compare-pairs",
        title: "Worked example: reasoning out three comparisons",
        problem: md`In each pair, which element has the more negative electron gain enthalpy? Give the reason. (a) N or P; (b) Be or B; (c) Br or I.`,
        solution: md`**(a) P.** Normally the element higher in a group has the more negative value, but the second-period element is the exception. Nitrogen's added electron would have to pair inside the compact, half-filled $2p^3$ subshell, which costs exchange stability and suffers strong repulsion, so its value is close to zero. Phosphorus's larger $3p$ subshell accommodates the electron more easily ($\Delta_{eg}H \approx -72\ \text{kJ mol}^{-1}$).

**(b) B.** Beryllium is $2s^2$: an added electron must go into the higher-energy $2p$ subshell, so its value is positive. Boron ($2s^2 2p^1$) adds its electron to the $2p$ subshell it is already using, and has a small negative value (about $-27\ \text{kJ mol}^{-1}$).

**(c) Br.** Both are below the second period, so the normal trend applies: iodine is larger, its added electron is farther from the nucleus, and its value is less negative (Br $-325$, I $-295\ \text{kJ mol}^{-1}$).

The method in each case: write the configuration, decide where the new electron goes, then weigh nuclear attraction against repulsion.`,
      },
      {
        kind: "check",
        id: "check-most-negative",
        title: "Quick check",
        prompt: md`Which of the following elements has the most negative electron gain enthalpy?`,
        options: [
          { id: "A", text: "F" },
          { id: "B", text: "Cl" },
          { id: "C", text: "Br" },
          { id: "D", text: "O" },
        ],
        correctOptionId: "B",
        explanation: md`Chlorine ($-349\ \text{kJ mol}^{-1}$) beats fluorine ($-328$). Fluorine's compact $2p$ subshell crowds the incoming electron with strong repulsion. Bromine ($-325$) follows the normal decrease down the group, and oxygen ($-141$) is far less negative because it needs two electrons, not one, to complete its octet.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\ce{X(g) + e- -> X-(g)}$, $\Delta_{eg}H$: negative when energy is released, positive when it must be supplied. Electron affinity $A_e \approx -\Delta_{eg}H$.
- Across a period: more negative (higher $Z_{\text{eff}}$, smaller size); halogens most negative. Down a group: less negative.
- Cl ($-349$) is more negative than F ($-328$), and S ($-200$) more than O ($-141$): repulsion in the compact $2p$ subshell.
- Positive or near-zero values: noble gases (new shell), Be and Mg (new subshell), N (half-filled $2p^3$).
- Second electron gain enthalpies are always positive: O, $-141$ then $+780\ \text{kJ mol}^{-1}$.
- Electron transfer between gaseous atoms: $\Delta H = \Delta_i H(\text{M}) + \Delta_{eg}H(\text{X})$. It is endothermic even for Na and Cl; the lattice enthalpy makes ionic solids stable.`,
      },
    ],
  },
  notes: md`## Electron gain enthalpy

### Definition
$$\ce{X(g) + e- -> X-(g)} \qquad \Delta_{eg}H$$
- Negative: energy released (most elements). Positive: energy absorbed (noble gases, Be, Mg; N is close to zero).
- Electron affinity $A_e$ is the energy **released**: $A_e \approx -\Delta_{eg}H$ (they differ by about $\tfrac52 RT$).
- Conversion: $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$. An electron affinity of $3.61\ \text{eV}$ means $\Delta_{eg}H \approx -348\ \text{kJ mol}^{-1}$.

### Successive electron gain
The second value is always **positive** (electron added to an anion):
$$\ce{O-(g) + e- -> O^2-(g)} \qquad \Delta_{eg}H_2 = +780\ \text{kJ mol}^{-1}$$
Overall, $\ce{O(g) + 2e- -> O^2-(g)}$ absorbs $-141 + 780 = +639\ \text{kJ mol}^{-1}$.

### Trends ($\text{kJ mol}^{-1}$)
- Across a period: more negative (higher $Z_{\text{eff}}$, smaller atoms). Halogens are the most negative in each period.
- Down a group: less negative (larger atoms). Group 1: Li −60, Na −53, K −48, Rb −47, Cs −46.
- Halogens: F −328, **Cl −349**, Br −325, I −295. Order: Cl > F > Br > I (most negative first).
- Group 16: O −141, S −200, Se −195, Te −190. Order: S > Se > Te > O.
- Noble gases: He +48, Ne +116, Ar +96, Kr +96, Xe +77.

### Why the second-period element is "out of order"
Its $2p$ subshell is small, so the added electron suffers strong repulsion from the electrons already there. Cl therefore has the most negative $\Delta_{eg}H$ of all elements.

### Electron transfer between gaseous atoms
$$\ce{M(g) + X(g) -> M+(g) + X-(g)} \qquad \Delta H = \Delta_i H(\text{M}) + \Delta_{eg}H(\text{X})$$
For Na and Cl: $496 - 349 = +147\ \text{kJ mol}^{-1}$. Endothermic; the lattice enthalpy pays for it.

To remove an electron from an anion, reverse the sign: $\ce{Cl-(g) -> Cl(g) + e-}$ has $\Delta H = +349\ \text{kJ mol}^{-1}$.

### Common mistakes
- Saying F has the most negative electron gain enthalpy (that is Cl).
- Confusing the signs of $\Delta_{eg}H$ and $A_e$.
- Forgetting that the second electron gain is endothermic.
- Forgetting to reverse the sign of $\Delta_{eg}H$ when an anion loses its electron.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-ege-p1",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following processes is endothermic?`,
      options: [
        { id: "A", text: md`$\ce{Cl(g) + e- -> Cl-(g)}$` },
        { id: "B", text: md`$\ce{O-(g) + e- -> O^2-(g)}$` },
        { id: "C", text: md`$\ce{F(g) + e- -> F-(g)}$` },
        { id: "D", text: md`$\ce{S(g) + e- -> S-(g)}$` },
      ],
      correct: "B",
      hints: [
        "Three of these add an electron to a neutral atom that needs only one or two electrons to complete its octet.",
        "What happens when an electron approaches a species that is already negatively charged?",
      ],
      solution: md`Options A, C and D add an electron to a neutral halogen or chalcogen atom, which attracts it strongly: all three release energy ($-349$, $-328$ and $-200\ \text{kJ mol}^{-1}$).

In option B the electron is added to $\ce{O-}$, which is already negative. The repulsion between the anion and the incoming electron outweighs the nuclear attraction, so energy must be supplied ($\Delta_{eg}H_2 \approx +780\ \text{kJ mol}^{-1}$). Every second electron gain enthalpy is positive.`,
      commonMistakes: ["Assuming that O²⁻ forms spontaneously because oxide ions are common in solids. They are stabilised by the lattice, not by electron gain."],
    },
    {
      key: "classification-of-elements-and-periodicity-ege-p2",
      subtopic: "anomalies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which is the correct order of electron gain enthalpy for O, S, F and Cl, from **most negative** to **least negative**?`,
      options: [
        { id: "A", text: "F > Cl > O > S" },
        { id: "B", text: "Cl > F > S > O" },
        { id: "C", text: "Cl > S > F > O" },
        { id: "D", text: "F > O > Cl > S" },
      ],
      correct: "B",
      hints: [
        "Halogens need one electron to complete the octet; chalcogens need two. Which family is more negative?",
        "Within each family, compare the second-period element with the one below it.",
      ],
      solution: md`Values ($\text{kJ mol}^{-1}$): Cl $-349$, F $-328$, S $-200$, O $-141$.

- Halogens are more negative than chalcogens of the same period: a single electron completes their octet, and their $Z_{\text{eff}}$ is higher.
- Within each family, the second-period element (F, O) is **less** negative than the element below it (Cl, S), because the added electron is crowded into a compact $2p$ subshell.

$$\text{Cl} > \text{F} > \text{S} > \text{O}.$$`,
      commonMistakes: ["Choosing A by assuming size alone decides the order, which ignores the repulsion in the small 2p subshell."],
    },
    {
      key: "classification-of-elements-and-periodicity-ege-p3",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 34.83,
      tolerance: 0.17,
      unit: "kJ",
      stem: md`The electron affinity of chlorine is $3.61\ \text{eV}$ per atom. How much energy, in kJ, is **released** when $3.55\ \text{g}$ of gaseous chlorine **atoms** are completely converted into gaseous $\ce{Cl-}$ ions? Take $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$ and the molar mass of Cl as $35.5\ \text{g mol}^{-1}$. Give your answer to two decimal places.`,
      hints: [
        "Convert the electron affinity per atom to kJ per mole first.",
        md`Moles of Cl atoms $= 3.55/35.5$. Note: atoms, not $\ce{Cl2}$ molecules.`,
      ],
      solution: md`**Per mole:**

$$3.61\ \text{eV} \times 96.49 = 348.3\ \text{kJ mol}^{-1}\ \text{released}, \quad\text{so}\quad \Delta_{eg}H = -348.3\ \text{kJ mol}^{-1}.$$

**Amount:**

$$n = \frac{3.55\ \text{g}}{35.5\ \text{g mol}^{-1}} = 0.100\ \text{mol of Cl atoms}.$$

**Energy released:**

$$E = 0.100 \times 348.3 = 34.83\ \text{kJ}.$$`,
      commonMistakes: [
        md`Treating the sample as $\ce{Cl2}$ molecules ($M = 71$), which halves the answer to $17.42\ \text{kJ}$. The question says gaseous chlorine **atoms**.`,
        "Reporting a negative number. The question asks for the energy released, which is a positive quantity; ΔegH itself is negative.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-ege-p4",
      subtopic: "trends",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which of the following statements about electron gain enthalpy is correct?`,
      options: [
        { id: "A", text: "Noble gases have positive electron gain enthalpies, because an added electron must enter the next higher principal shell." },
        { id: "B", text: "The electron gain enthalpy of nitrogen is more negative than that of carbon." },
        { id: "C", text: "The electron gain enthalpy of oxygen is more negative than that of sulfur." },
        { id: "D", text: "The electron gain enthalpy becomes more negative down group 1, from Li to Cs." },
      ],
      correct: "A",
      hints: [
        "Think about where the incoming electron has to go in each case.",
        md`Carbon becomes $2p^3$ on gaining an electron; nitrogen would have to pair an electron in its half-filled $2p^3$ subshell.`,
      ],
      solution: md`- **A — correct.** A noble gas has a complete $ns^2np^6$ shell (He $1s^2$). An added electron must go into the next shell, far from the nucleus and well shielded, so energy must be supplied: values range from $+48$ (He) to $+116\ \text{kJ mol}^{-1}$ (Ne).
- **B — incorrect.** Carbon ($-122\ \text{kJ mol}^{-1}$) gains an electron to reach the half-filled $2p^3$. Nitrogen would lose that stability, and its value is close to zero.
- **C — incorrect.** Oxygen ($-141$) is less negative than sulfur ($-200$) because of repulsion in the compact $2p$ subshell.
- **D — incorrect.** Down group 1 the atoms grow and the values become **less** negative: Li $-60$ to Cs $-46\ \text{kJ mol}^{-1}$.`,
      commonMistakes: ["Choosing D by confusing electron gain enthalpy with reactivity: alkali metals become more reactive down the group because they lose electrons more easily, not because they gain them."],
    },
    {
      key: "classification-of-elements-and-periodicity-ege-p5",
      subtopic: "definition",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "integer",
      answer: 1600,
      unit: "kJ/mol",
      stem: md`For chlorine, $\Delta_{eg}H = -349\ \text{kJ mol}^{-1}$ and the first ionisation enthalpy is $1251\ \text{kJ mol}^{-1}$. Calculate $\Delta H$, in $\text{kJ mol}^{-1}$, for the process

$$\ce{Cl-(g) -> Cl+(g) + 2e-}.$$`,
      hints: [
        md`Break the process into two steps that pass through the neutral atom, $\ce{Cl(g)}$.`,
        md`$\ce{Cl-(g) -> Cl(g) + e-}$ is the **reverse** of electron gain, so its $\Delta H = +349\ \text{kJ mol}^{-1}$.`,
      ],
      solution: md`Pass through the neutral atom:

$$\ce{Cl-(g) -> Cl(g) + e-} \qquad \Delta H_1 = -\Delta_{eg}H = +349\ \text{kJ mol}^{-1}$$

$$\ce{Cl(g) -> Cl+(g) + e-} \qquad \Delta H_2 = \Delta_i H_1 = +1251\ \text{kJ mol}^{-1}$$

By Hess's law,

$$\Delta H = 349 + 1251 = 1600\ \text{kJ mol}^{-1}.$$`,
      commonMistakes: [
        md`Adding $\Delta_{eg}H$ without reversing its sign: $-349 + 1251 = 902\ \text{kJ mol}^{-1}$.`,
        "Using only the ionisation enthalpy, forgetting that the anion must first lose its extra electron.",
      ],
    },
  ],
};
