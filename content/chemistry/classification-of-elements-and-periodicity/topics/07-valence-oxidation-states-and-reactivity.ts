import { md, type TopicContent } from "../../../types";

export const valenceOxidationStatesAndReactivity: TopicContent = {
  slug: "valence-oxidation-states-and-reactivity",
  name: "Valence, oxidation states and chemical reactivity",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "valence, oxidation states and chemical reactivity",
    jee_advanced: "valence, oxidation states ... and chemical reactivity",
  },
  prerequisites: ["s-p-d-f-blocks", "electronegativity"],
  subtopics: [
    { slug: "valence", name: "Periodicity of valence and formulae of compounds" },
    { slug: "oxidation-states", name: "Oxidation states and the inert pair effect" },
    { slug: "anomalous-behaviour", name: "Anomalous second-period elements and diagonal relationships" },
    { slug: "reactivity", name: "Metallic character, reactivity and the nature of oxides" },
  ],
  objectives: [
    "Predict the common valence and the formulae of hydrides, oxides and binary compounds of elements from their group numbers.",
    "Determine the maximum oxidation state of an element from its configuration and explain the inert pair effect in heavier p-block elements.",
    "Explain the anomalous behaviour of second-period elements and the diagonal relationships Li–Mg, Be–Al and B–Si.",
    "Relate metallic character, chemical reactivity and the acidic, basic or amphoteric nature of oxides to position in the periodic table.",
  ],
  misconceptions: [
    "Equating valence with oxidation state: in OF₂ oxygen has a valence of 2 but an oxidation state of +2, because fluorine is more electronegative.",
    "Taking the group number as the maximum oxidation state of a p-block element: for groups 13 to 17 it is the group number minus 10.",
    "Expecting the highest oxidation state to become more stable down a p-block group: for Tl, Pb and Bi the state two below the group oxidation state is the more stable one (inert pair effect).",
    "Thinking that nitrogen fails to form NCl₅ because it is too small to hold five chlorines: the real reason is that the second shell has no d orbitals, so nitrogen cannot expand its octet.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{valence} = \text{valence electrons}\ \ \text{or}\ \ 8 - \text{valence electrons}`, description: "Common valence of a representative element" },
    { latex: String.raw`\text{max. oxidation state (p-block)} = \text{group} - 10`, description: "Groups 13 to 17 (all valence s and p electrons used)" },
    { latex: String.raw`\text{max. oxidation state (d-block, groups 3–7)} = \text{group}`, description: "All (n−1)d and ns electrons used, e.g. Mn +7" },
  ],
  lesson: {
    title: "Valence, Oxidation States and Chemical Reactivity",
    overview: md`Periodicity is not only about sizes and energies. It shows up directly in chemistry: in the formulae of compounds, in the oxidation states elements adopt, in how violently they react, and in whether their oxides behave as acids or bases. In this lesson you will predict formulae from group numbers, work out maximum oxidation states and the inert pair effect, see why the second-period elements behave differently from the rest of their groups, and connect metallic character and reactivity to the nature of oxides across a period.`,
    sections: [
      {
        kind: "concept",
        id: "valence",
        title: "Valence and its periodicity",
        markdown: md`The **valence** of an element is its combining capacity: the number of hydrogen atoms (or twice the number of oxygen atoms) one atom can combine with. For a representative element it is usually either the number of valence electrons, or eight minus that number:

| Group | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|
| Valence electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Valence | 1 | 2 | 3 | 4 | 3, 5 | 2, 6 | 1, 7 | 0, 8 |

The periodicity is easiest to see in the formulae of period-3 compounds:

| Element | Na | Mg | Al | Si | P | S | Cl |
|---|---|---|---|---|---|---|---|
| Hydride | $\ce{NaH}$ | $\ce{MgH2}$ | $\ce{AlH3}$ | $\ce{SiH4}$ | $\ce{PH3}$ | $\ce{H2S}$ | $\ce{HCl}$ |
| Highest oxide | $\ce{Na2O}$ | $\ce{MgO}$ | $\ce{Al2O3}$ | $\ce{SiO2}$ | $\ce{P4O10}$ | $\ce{SO3}$ | $\ce{Cl2O7}$ |

The valence towards hydrogen rises 1, 2, 3, 4 and then falls 3, 2, 1, while the valence in the highest oxide rises steadily from 1 to 7. Elements of the same group give formulae of the same type: $\ce{Li2O}$, $\ce{Na2O}$, $\ce{K2O}$; $\ce{NH3}$, $\ce{PH3}$, $\ce{AsH3}$.

**Predicting a formula.** Find each element's group from its atomic number, write its usual valence, and balance the combining capacities. For Al ($Z = 13$, valence 3) with O ($Z = 8$, valence 2), the lowest common multiple 6 gives $\ce{Al2O3}$.`,
      },
      {
        kind: "concept",
        id: "oxidation-states",
        title: "Oxidation states and the inert pair effect",
        markdown: md`The **oxidation state** is the charge an atom would carry if every bond in the compound were fully ionic, with the shared electrons assigned to the more electronegative atom. It differs from valence because it has a **sign** and depends on electronegativity.

In $\ce{OF2}$ oxygen has valence 2, but fluorine is more electronegative, so oxygen's oxidation state is $+2$. In $\ce{Na2O}$ oxygen also has valence 2, but its oxidation state is $-2$.

**Maximum oxidation states** come from using every valence electron:

- s-block: equal to the group number ($+1$, $+2$).
- p-block: group number $- 10$, from $+3$ (group 13) to $+7$ (group 17): $\ce{Cl2O7}$, $\ce{HClO4}$. (Fluorine, the most electronegative element, shows only $-1$; oxygen rarely exceeds $+2$.)
- d-block, groups 3 to 7: equal to the group number, from Sc $+3$ to Mn $+7$ in $\ce{KMnO4}$. Transition metals show **variable** oxidation states, because their $(n-1)d$ and $ns$ electrons have similar energies.

**The inert pair effect.** In groups 13 to 15 the heavier elements increasingly prefer an oxidation state **two less** than the group maximum. Their $ns^2$ pair becomes reluctant to take part in bonding, mainly because it is poorly shielded by the filled $d$ and $f$ subshells beneath it and so is held more tightly.

| Group | Lighter elements | Heaviest element |
|---|---|---|
| 13 | Al: $+3$ | Tl: $+1$ more stable than $+3$ |
| 14 | C, Si: $+4$ | Pb: $+2$ more stable than $+4$ |
| 15 | N, P: $+5$ and $+3$ | Bi: $+3$ more stable than $+5$ |

Consequences: $\ce{PbO2}$ is a strong **oxidising** agent (Pb(IV) is easily reduced to Pb(II)), and $\ce{SnCl2}$ is a **reducing** agent (for tin, $+4$ is still the more stable state).`,
      },
      {
        kind: "example",
        id: "example-formulae",
        title: "Worked example: predicting formulae and oxidation states",
        problem: md`Element X has $Z = 15$ and element Y has $Z = 17$. (a) Locate X and Y. (b) Predict the formulae of the two chlorides of X and of its highest oxide. (c) What are the maximum and minimum oxidation states of X?`,
        solution: md`**(a)** X: $[\text{Ne}]\,3s^2 3p^3$, period 3, group 15 (phosphorus). Y: $[\text{Ne}]\,3s^2 3p^5$, period 3, group 17 (chlorine).

**(b)** X has valences 3 and 5 ($8 - 5 = 3$, or all five electrons used). Y has valence 1. So the chlorides are

$$\ce{PCl3} \quad\text{and}\quad \ce{PCl5}.$$

In its highest oxide X uses all five electrons, valence 5 against oxygen's 2: the empirical formula is $\ce{P2O5}$, which exists as $\ce{P4O10}$ molecules.

**(c)** Maximum oxidation state $= 15 - 10 = +5$ (as in $\ce{PCl5}$ and $\ce{H3PO4}$). Minimum oxidation state $= 5 - 8 = -3$, gaining three electrons to complete the octet (as in $\ce{PH3}$ and $\ce{Ca3P2}$).

Phosphorus can show valence 5 because its third shell has vacant $3d$ orbitals. Nitrogen, in the same group, has no $2d$ orbitals, so it forms $\ce{NCl3}$ but never $\ce{NCl5}$.`,
      },
      {
        kind: "concept",
        id: "anomalous-behaviour",
        title: "Anomalous second-period elements and diagonal relationships",
        markdown: md`The first member of each group (Li, Be, B, C, N, O, F) differs noticeably from the rest of its group. The reasons are:

1. **Very small size** and therefore a large charge/radius ratio and high polarising power.
2. **High electronegativity** and ionisation enthalpy.
3. **No d orbitals in the valence shell** ($n = 2$ has only $2s$ and $2p$). The maximum covalency is therefore **4**: boron forms $\ce{[BF4]-}$, but aluminium forms $\ce{[AlF6]^3-}$.
4. A strong tendency to form $p\pi$–$p\pi$ multiple bonds with itself and with other small atoms ($\ce{C=C}$, $\ce{C#C}$, $\ce{N#N}$, $\ce{O=O}$, $\ce{C=O}$). Heavier members do this far less, which is why $\ce{CO2}$ is a gas while $\ce{SiO2}$ is a network solid.

**Diagonal relationship.** Moving right across a period increases charge and electronegativity, while moving down a group increases size. Moving diagonally down and to the right, the two changes roughly cancel, so the polarising power stays similar. That is why some second-period elements resemble the element diagonally below them:

| Pair | Shared behaviour |
|---|---|
| Li and Mg | form normal oxides and nitrides by direct combination ($\ce{Li3N}$, $\ce{Mg3N2}$); carbonates decompose on heating; chlorides are deliquescent and soluble in ethanol |
| Be and Al | amphoteric oxides and hydroxides; covalent chlorides that act as Lewis acids; rendered passive by concentrated nitric acid |
| B and Si | acidic oxides; covalent, volatile hydrides; semiconducting metalloids |`,
      },
      {
        kind: "concept",
        id: "reactivity",
        title: "Metallic character, reactivity and the nature of oxides",
        markdown: md`**Metallic character** is the tendency to lose electrons. It is greatest where ionisation enthalpy is lowest: at the bottom left of the table. **Non-metallic character** is the tendency to gain electrons and is greatest at the top right (fluorine). Across a period, metallic character decreases; down a group, it increases. A diagonal band of **metalloids** (B, Si, Ge, As, Sb, Te) separates the metals from the non-metals.

**Reactivity is highest at the two ends of a period.** On the left, alkali metals lose an electron very easily and are strong **reducing** agents. On the right, halogens gain an electron very readily and are strong **oxidising** agents. Reactivity is lowest in the middle (carbon, silicon) and at the noble gases.

- Down group 1, reactivity **increases** (Cs reacts explosively with water): ionisation enthalpy falls.
- Down group 17, reactivity **decreases** (F₂ is the strongest oxidising agent): the atoms gain electrons less readily, so their oxidising power falls.

**Nature of oxides across period 3.** As electronegativity rises, the element–oxygen bond becomes more covalent and the oxide changes from basic to acidic:

$$\underbrace{\ce{Na2O},\ \ce{MgO}}_{\text{basic}} \quad \underbrace{\ce{Al2O3}}_{\text{amphoteric}} \quad \underbrace{\ce{SiO2},\ \ce{P4O10},\ \ce{SO3},\ \ce{Cl2O7}}_{\text{acidic, increasingly strong}}$$

$$\ce{Na2O + H2O -> 2NaOH} \qquad \ce{Cl2O7 + H2O -> 2HClO4}$$

Amphoteric aluminium oxide reacts with both acids and bases:

$$\ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O} \qquad \ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$$

Some oxides are **neutral**, reacting with neither acids nor bases: $\ce{CO}$, $\ce{NO}$ and $\ce{N2O}$.`,
      },
      {
        kind: "example",
        id: "example-oxides",
        title: "Worked example: classifying oxides from position",
        problem: md`Classify each oxide as basic, acidic or amphoteric and write an equation for its reaction with water (or, for an amphoteric oxide, with an acid and a base): (a) $\ce{CaO}$, (b) $\ce{SO3}$, (c) $\ce{BeO}$.`,
        solution: md`**(a) CaO: basic.** Calcium is a group 2 metal with low electronegativity. Its oxide contains $\ce{O^2-}$ ions, which take protons from water:

$$\ce{CaO + H2O -> Ca(OH)2}.$$

**(b) SO3: acidic.** Sulfur is a non-metal with high electronegativity, and $\ce{SO3}$ is a covalent molecule. It reacts with water to give an acid:

$$\ce{SO3 + H2O -> H2SO4}.$$

**(c) BeO: amphoteric.** Beryllium is anomalous in group 2: it is small and highly polarising, and it resembles aluminium (diagonal relationship). Its oxide dissolves in both acids and alkalis:

$$\ce{BeO + 2HCl -> BeCl2 + H2O} \qquad \ce{BeO + 2NaOH + H2O -> Na2[Be(OH)4]}.$$

The rule of thumb: oxides of metals with low electronegativity are basic, those of non-metals are acidic, and those of elements near the metal–non-metal border (Be, Al, Zn, Sn, Pb) are often amphoteric.`,
      },
      {
        kind: "check",
        id: "check-amphoteric",
        title: "Quick check",
        prompt: md`Which of the following period-3 oxides reacts with both hydrochloric acid and sodium hydroxide solution?`,
        options: [
          { id: "A", text: md`$\ce{Na2O}$` },
          { id: "B", text: md`$\ce{MgO}$` },
          { id: "C", text: md`$\ce{Al2O3}$` },
          { id: "D", text: md`$\ce{SO3}$` },
        ],
        correctOptionId: "C",
        explanation: md`$\ce{Al2O3}$ is amphoteric: it gives $\ce{AlCl3}$ with HCl and the aluminate $\ce{Na[Al(OH)4]}$ with NaOH. $\ce{Na2O}$ and $\ce{MgO}$ are basic and react only with acids; $\ce{SO3}$ is acidic and reacts only with bases.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Valence of a representative element $=$ valence electrons or $8 -$ valence electrons. Period-3 hydrides show 1, 2, 3, 4, 3, 2, 1; highest oxides show 1 to 7.
- Oxidation state has a sign and depends on electronegativity (O is $+2$ in $\ce{OF2}$).
- Maximum oxidation state: s-block $=$ group; p-block $=$ group $- 10$; d-block (groups 3 to 7) $=$ group.
- Inert pair effect: Tl(I), Pb(II) and Bi(III) are more stable than Tl(III), Pb(IV) and Bi(V). $\ce{PbO2}$ oxidises; $\ce{SnCl2}$ reduces.
- Second-period elements: small, highly electronegative, no d orbitals (maximum covalency 4), strong $p\pi$–$p\pi$ bonding.
- Diagonal pairs: Li–Mg, Be–Al, B–Si.
- Metallic character and basic oxides at the left and bottom; non-metallic character and acidic oxides at the right and top. Period 3: $\ce{Na2O}$, $\ce{MgO}$ basic; $\ce{Al2O3}$ amphoteric; $\ce{SiO2}$ to $\ce{Cl2O7}$ acidic.
- Reactivity: alkali metals increase down the group; halogens decrease down the group.`,
      },
    ],
  },
  notes: md`## Valence, oxidation states and reactivity

### Valence
Combining capacity. Representative elements: number of valence electrons, or $8 -$ that number.

| Period 3 | Na | Mg | Al | Si | P | S | Cl |
|---|---|---|---|---|---|---|---|
| Hydride | NaH | $\ce{MgH2}$ | $\ce{AlH3}$ | $\ce{SiH4}$ | $\ce{PH3}$ | $\ce{H2S}$ | HCl |
| Oxide | $\ce{Na2O}$ | MgO | $\ce{Al2O3}$ | $\ce{SiO2}$ | $\ce{P4O10}$ | $\ce{SO3}$ | $\ce{Cl2O7}$ |

### Oxidation states
- Charge assuming fully ionic bonds; the shared pair goes to the more electronegative atom. O is $+2$ in $\ce{OF2}$, $-2$ in $\ce{Na2O}$, $-1$ in $\ce{H2O2}$.
- Maximum: s-block $=$ group; p-block $=$ group $- 10$; d-block groups 3–7 $=$ group (Mn $+7$).
- Minimum for p-block non-metals: group $- 18$ (N $-3$, O $-2$, Cl $-1$).
- Transition metals show variable oxidation states.

### Inert pair effect (groups 13–15)
The $ns^2$ pair resists bonding in heavy elements (poor shielding by $d$ and $f$ electrons).
- Stability: Tl$^+$ > Tl$^{3+}$; Pb$^{2+}$ > Pb$^{4+}$; Bi$^{3+}$ > Bi$^{5+}$.
- $\ce{PbO2}$ is an oxidising agent; $\ce{SnCl2}$ is a reducing agent.

### Anomalous second-period elements
Small size, high electronegativity, no $d$ orbitals (maximum covalency 4: $\ce{[BF4]-}$ vs $\ce{[AlF6]^3-}$; $\ce{NCl3}$ but no $\ce{NCl5}$), strong $p\pi$–$p\pi$ bonding.

### Diagonal relationship
Li–Mg, Be–Al, B–Si: similar charge/radius ratio and polarising power.
- Li, Mg: nitrides by direct combination; carbonates decompose on heating.
- Be, Al: amphoteric oxides; covalent chlorides.
- B, Si: acidic oxides; metalloids.

### Reactivity and oxides
- Metallic character: increases down a group, decreases across a period.
- Alkali metals: reactivity increases down the group. Halogens: reactivity decreases down the group.
- Oxides: basic ($\ce{Na2O}$, MgO, CaO) → amphoteric ($\ce{Al2O3}$, BeO, ZnO, $\ce{SnO2}$, PbO) → acidic ($\ce{SiO2}$, $\ce{P4O10}$, $\ce{SO3}$, $\ce{Cl2O7}$). Neutral: CO, NO, $\ce{N2O}$.

### Common mistakes
- Confusing valence (no sign) with oxidation state (signed).
- Using the group number, not group $- 10$, for p-block maximum oxidation states.
- Assuming the group oxidation state becomes more stable down groups 13–15.
- Calling MgO amphoteric (it is basic; BeO is the amphoteric one in group 2).`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-valence-p1",
      subtopic: "valence",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Element X has atomic number 12 and element Y has atomic number 7. What is the formula of the compound formed when X burns in Y's elemental gas?`,
      options: [
        { id: "A", text: md`$\ce{XY}$` },
        { id: "B", text: md`$\ce{X3Y2}$` },
        { id: "C", text: md`$\ce{X2Y3}$` },
        { id: "D", text: md`$\ce{XY2}$` },
      ],
      correct: "B",
      hints: [
        "Find the group of each element from its configuration, then its usual valence.",
        md`X is $[\text{Ne}]\,3s^2$ (valence 2); Y is $1s^2 2s^2 2p^3$ (valence $8 - 5 = 3$).`,
      ],
      solution: md`- X ($Z = 12$) is magnesium, group 2: it loses two electrons, valence 2, forming $\ce{X^2+}$.
- Y ($Z = 7$) is nitrogen, group 15: it gains three electrons to complete its octet, valence 3, forming $\ce{Y^3-}$.

Balancing $2 \times 3 = 3 \times 2$ gives $\ce{X3Y2}$, that is magnesium nitride, $\ce{Mg3N2}$:

$$\ce{3Mg + N2 -> Mg3N2}.$$`,
      commonMistakes: ["Choosing X₂Y₃ by swapping the valences of the metal and the non-metal."],
    },
    {
      key: "classification-of-elements-and-periodicity-valence-p2",
      subtopic: "oxidation-states",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      stem: md`What is the maximum oxidation state shown by the element with atomic number 25?`,
      answer: 7,
      hints: [
        md`Write the configuration: $[\text{Ar}]\,3d^? 4s^2$.`,
        md`In groups 3 to 7 the maximum oxidation state uses every $(n-1)d$ and $ns$ electron.`,
      ],
      solution: md`$Z = 25$ is manganese, $[\text{Ar}]\,3d^5 4s^2$, group $5 + 2 = 7$. Using all seven $3d$ and $4s$ electrons gives the maximum oxidation state **+7**, found in $\ce{KMnO4}$ and $\ce{Mn2O7}$.`,
      commonMistakes: ["Answering 2 by counting only the 4s electrons (Mn²⁺ is the most common state, not the maximum)."],
    },
    {
      key: "classification-of-elements-and-periodicity-valence-p3",
      subtopic: "reactivity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which set lists a basic, an amphoteric and an acidic oxide, in that order?`,
      options: [
        { id: "A", text: md`$\ce{Na2O}$, $\ce{Al2O3}$, $\ce{Cl2O7}$` },
        { id: "B", text: md`$\ce{MgO}$, $\ce{SiO2}$, $\ce{Al2O3}$` },
        { id: "C", text: md`$\ce{Al2O3}$, $\ce{MgO}$, $\ce{SO3}$` },
        { id: "D", text: md`$\ce{SO3}$, $\ce{Al2O3}$, $\ce{Na2O}$` },
      ],
      correct: "A",
      hints: [
        "Across period 3, oxides change from basic to amphoteric to acidic as electronegativity rises.",
        "Aluminium sits on the border between metals and non-metals.",
      ],
      solution: md`Across period 3 the oxides run basic → amphoteric → acidic:

- $\ce{Na2O}$ is strongly basic: $\ce{Na2O + H2O -> 2NaOH}$.
- $\ce{Al2O3}$ is amphoteric: it dissolves in both HCl and NaOH.
- $\ce{Cl2O7}$ is strongly acidic: $\ce{Cl2O7 + H2O -> 2HClO4}$.

In B, $\ce{SiO2}$ is acidic, not amphoteric. C starts with an amphoteric oxide, and D reverses the order.`,
      commonMistakes: ["Calling SiO₂ amphoteric because silicon is a metalloid. Its oxide is acidic: it dissolves in hot alkali to give silicates but not in acids (apart from HF)."],
    },
    {
      key: "classification-of-elements-and-periodicity-valence-p4",
      subtopic: "anomalous-behaviour",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Phosphorus forms both $\ce{PCl3}$ and $\ce{PCl5}$, but nitrogen forms only $\ce{NCl3}$. What is the main reason?`,
      options: [
        { id: "A", text: "Nitrogen is less electronegative than chlorine, so it cannot bond to five chlorine atoms." },
        { id: "B", text: md`Nitrogen has no d orbitals in its valence shell ($n = 2$), so it cannot expand its octet beyond four bonds.` },
        { id: "C", text: "Nitrogen has fewer valence electrons than phosphorus." },
        { id: "D", text: "The N–Cl bond is ionic and only one chloride ion can be accommodated per positive charge." },
      ],
      correct: "B",
      hints: [
        "Nitrogen and phosphorus are in the same group, so they have the same number of valence electrons.",
        "Which orbitals are available in the second shell, and which in the third?",
      ],
      solution: md`Nitrogen and phosphorus both have five valence electrons ($ns^2np^3$), so C is false. To form five bonds, an atom must make five half-filled orbitals available, which requires promoting an electron into a d orbital of the valence shell. Phosphorus can use its vacant $3d$ orbitals ($sp^3d$ hybridisation in $\ce{PCl5}$). The second shell has only $2s$ and $2p$, so nitrogen's maximum covalency is **4** and $\ce{NCl5}$ cannot form.

A is false: nitrogen and chlorine have similar electronegativities (both 3.0 on the original Pauling scale), and electronegativity does not limit the number of bonds. D is false: N–Cl bonds are covalent.`,
      commonMistakes: ["Choosing A by thinking electronegativity decides covalency. Covalency is limited by the orbitals available in the valence shell."],
    },
    {
      key: "classification-of-elements-and-periodicity-valence-p5",
      subtopic: "oxidation-states",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following statements about the heavier elements of groups 13 and 14 is correct?`,
      options: [
        { id: "A", text: md`$\ce{PbCl4}$ is more stable than $\ce{PbCl2}$.` },
        { id: "B", text: md`$\ce{SnCl2}$ acts as a reducing agent, while $\ce{PbO2}$ acts as an oxidising agent.` },
        { id: "C", text: "The stability of the +3 oxidation state increases from Al to Tl." },
        { id: "D", text: md`The inert pair effect arises because the $ns^2$ electrons of heavy elements are shielded very effectively by the inner d and f electrons.` },
      ],
      correct: "B",
      hints: [
        "For tin, which oxidation state is more stable, +2 or +4? For lead?",
        "A species reduces when it is converted to a more stable, higher oxidation state; it oxidises when it is converted to a more stable, lower one.",
      ],
      solution: md`- **A — incorrect.** For lead the inert pair effect makes $+2$ the more stable state: $\ce{PbCl2}$ is stable, while $\ce{PbCl4}$ decomposes easily to $\ce{PbCl2 + Cl2}$.
- **B — correct.** For tin $+4$ is still the more stable state, so $\ce{Sn^2+}$ is readily oxidised: $\ce{SnCl2}$ is a reducing agent. For lead $+2$ is more stable, so Pb(IV) in $\ce{PbO2}$ is readily reduced: it is an oxidising agent.
- **C — incorrect.** Down group 13 the $+1$ state becomes more stable; for Tl, $+1$ is more stable than $+3$.
- **D — incorrect.** The effect arises because the inner d and f electrons shield **poorly**. The $ns^2$ pair feels a high effective nuclear charge and is held too tightly to take part readily in bonding.`,
      commonMistakes: [
        "Assuming tin and lead behave alike. The inert pair effect strengthens down the group, so the more stable state switches from +4 (Sn) to +2 (Pb).",
      ],
    },
  ],
};
