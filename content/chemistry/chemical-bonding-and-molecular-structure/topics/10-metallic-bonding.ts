import { md, type TopicContent } from "../../../types";

export const metallicBonding: TopicContent = {
  slug: "metallic-bonding",
  name: "Metallic bonding (elementary idea)",
  difficulty: 2,
  estimatedMinutes: 35,
  exams: ["jee_main"],
  officialText: {
    jee_main: "Elementary idea of metallic bonding",
  },
  prerequisites: ["kossel-lewis-approach"],
  subtopics: [
    { slug: "electron-sea-model", name: "The electron-sea model" },
    { slug: "metallic-properties", name: "Explaining metallic properties" },
    { slug: "strength-trends", name: "Strength of metallic bonding" },
  ],
  objectives: [
    "Describe the electron-sea model of a metal: a lattice of positive kernels held together by a sea of delocalised valence electrons.",
    "Explain electrical and thermal conductivity, lustre, malleability and ductility using the electron-sea model.",
    "Predict trends in the strength of metallic bonding (melting point, enthalpy of atomisation) from the number of delocalised electrons and the size of the kernel.",
    "Distinguish metallic bonding from ionic and covalent bonding.",
  ],
  misconceptions: [
    "Thinking that a solid metal conducts electricity because its ions move. In a solid metal only the delocalised electrons drift; the kernels stay in their lattice sites and merely vibrate.",
    "Picturing metallic bonds as directional, like covalent bonds. Metallic bonding is non-directional, which is exactly why layers of atoms can slide over one another without the metal breaking.",
    "Believing a metal carries a negative charge because it contains 'free electrons'. The charge of the electron sea exactly balances the charge of the kernels, so the metal is neutral.",
    "Judging metallic bond strength by the number of valence electrons alone. The size of the kernel matters too, and in transition metals the (n − 1)d electrons also take part.",
  ],
  keyFormulas: [
    {
      latex: String.raw`\text{number of delocalised electrons} = \frac{m}{M} \times N_A \times (\text{valence electrons per atom})`,
      description: "Electrons in the electron sea of a piece of metal of mass m and molar mass M",
    },
  ],
  lesson: {
    title: "Metallic Bonding",
    overview: md`A copper wire carries current into your home, an aluminium sheet can be beaten into foil thin enough to wrap rotis, and a gold ornament shines for centuries. None of this can be explained by ionic or covalent bonds. Metal atoms have few valence electrons and low ionisation enthalpies, so they cannot each complete an octet by sharing or transferring electrons. Instead, they pool their valence electrons. In this lesson you will meet the electron-sea model of metallic bonding, use it to explain the typical properties of metals, and predict which metals are bonded most strongly.`,
    sections: [
      {
        kind: "concept",
        id: "electron-sea-model",
        title: "The electron-sea model",
        markdown: md`Consider a sodium crystal. Each sodium atom has one valence electron ($3s^1$) and a low ionisation enthalpy, but it has eight nearest neighbours in the crystal. There are not enough electrons to form a two-electron covalent bond to each neighbour, and there is no more electronegative atom to accept the electron as in an ionic solid.

The **electron-sea (free-electron) model** describes what happens instead:

1. Each atom releases its valence electrons into a common pool. What remains is a **kernel**: the nucleus with its inner (core) electrons, carrying a positive charge ($\ce{Na+}$ for sodium, $\ce{Mg^2+}$ for magnesium, $\ce{Al^3+}$ for aluminium).
2. The kernels are arranged in a regular three-dimensional **lattice**.
3. The released electrons are **delocalised** over the whole crystal, moving freely between the kernels like a sea or a cloud.
4. The **metallic bond** is the electrostatic attraction between the positive kernels and the sea of delocalised electrons around them.

Because the electrons belong to the whole crystal rather than to any pair of atoms, metallic bonding is **non-directional**. Overall the metal is neutral: the negative charge of the electron sea balances the positive charge of the kernels.

| | Ionic | Covalent | Metallic |
|---|---|---|---|
| Formed between | metal and non-metal | non-metals | metal atoms |
| Electrons | transferred | shared by two atoms | delocalised over the crystal |
| Directional? | no | yes | no |
| Solid conducts? | no | no (except graphite) | yes |`,
      },
      {
        kind: "concept",
        id: "explaining-properties",
        title: "Explaining the properties of metals",
        markdown: md`The electron-sea model explains the characteristic properties of metals.

- **Electrical conductivity.** When a voltage is applied, the delocalised electrons drift towards the positive terminal, carrying a current. Conduction in a solid metal is by electrons only; nothing is chemically changed.
- **Effect of temperature.** As the temperature rises, the kernels vibrate more strongly about their lattice sites and scatter the drifting electrons more often. So the electrical conductivity of a metal **decreases** as it is heated.
- **Thermal conductivity.** Mobile electrons pick up kinetic energy at the hot end and carry it quickly to the cold end. That is why a steel spoon in hot tea soon feels warm at the handle.
- **Lustre.** The free electrons absorb light of many wavelengths and re-emit it, so a freshly cut metal surface reflects light and looks shiny.
- **Malleability and ductility.** If a force pushes one layer of kernels past another, the electron sea simply rearranges around them and the attraction continues: the metal bends, flattens into sheets (malleable) or draws into wire (ductile). Contrast an ionic crystal: shifting a layer by one ion brings like charges face to face, they repel strongly, and the crystal **shatters**.
- **High melting and boiling points** (for most metals). Melting requires overcoming the attraction between kernels and electrons throughout the crystal.`,
      },
      {
        kind: "concept",
        id: "strength-trends",
        title: "What makes metallic bonding stronger",
        markdown: md`The strength of metallic bonding is measured by the **enthalpy of atomisation** (the enthalpy needed to turn one mole of the solid metal into separate gaseous atoms) and is reflected in the melting point and hardness. Two factors matter.

**1. More delocalised electrons per atom (higher kernel charge) means stronger bonding.** Across period 3:

| Metal | Valence electrons | Kernel | $\Delta_a H$ / $\text{kJ mol}^{-1}$ | Melting point / °C |
|---|---|---|---|---|
| Na | 1 | $\ce{Na+}$ | about 107 | 98 |
| Mg | 2 | $\ce{Mg^2+}$ | about 147 | 650 |
| Al | 3 | $\ce{Al^3+}$ | about 330 | 660 |

**2. Smaller kernels mean stronger bonding**, because the electron sea is closer to the positive charge. Down group 1 the kernel grows and the bonding weakens: melting points fall from Li (181 °C) to Na (98 °C), K (63 °C), Rb (39 °C) and Cs (28 °C). Caesium melts on a warm day.

**Transition metals.** Here the $(n-1)d$ electrons also join the electron sea. With several unpaired d electrons per atom, the bonding is very strong: iron melts at about 1538 °C and tungsten, used in bulb filaments, at about 3422 °C. Zinc, cadmium and mercury have completely filled $d^{10}$ shells, contribute fewer electrons to bonding, and have unusually low melting points; mercury is a liquid at room temperature (melting point −39 °C).

The electron-sea model is an elementary picture. A fuller treatment (band theory) explains why some solids are insulators or semiconductors, but it is beyond this chapter.`,
      },
      {
        kind: "example",
        id: "example-period-3",
        title: "Worked example: explaining a trend",
        problem: md`The enthalpies of atomisation of sodium, magnesium and aluminium are about $107$, $147$ and $330\ \text{kJ mol}^{-1}$, and that of potassium is about $89\ \text{kJ mol}^{-1}$. Explain (a) the increase from Na to Al and (b) why potassium has a lower value than sodium.`,
        solution: md`**(a) Na to Al.** Each atom contributes its valence electrons to the electron sea: Na gives 1, Mg gives 2 and Al gives 3. So:

- the electron sea becomes denser (more electrons per atom), and
- the kernels become more highly charged ($\ce{Na+}$, $\ce{Mg^2+}$, $\ce{Al^3+}$) and smaller, as the nuclear charge increases across the period.

Both changes increase the attraction between kernels and electrons, so more energy is needed to pull the atoms apart: $107 < 147 < 330\ \text{kJ mol}^{-1}$.

**(b) K versus Na.** Both contribute one electron per atom and form $+1$ kernels. But the $\ce{K+}$ kernel has an extra shell of electrons and is larger than $\ce{Na+}$. The electron sea is farther from the nucleus, the attraction is weaker, and the enthalpy of atomisation is lower ($89 < 107\ \text{kJ mol}^{-1}$). Potassium is correspondingly softer and melts at a lower temperature (63 °C against 98 °C).`,
      },
      {
        kind: "example",
        id: "example-copper-wire",
        title: "Worked example: counting the electron sea",
        problem: md`A copper wire in a household circuit is $2.0\ \text{m}$ long with a cross-sectional area of $1.0\ \text{mm}^2$. The density of copper is $8.96\ \text{g cm}^{-3}$ and its molar mass is $63.5\ \text{g mol}^{-1}$. If each copper atom contributes one electron to the electron sea, how many delocalised electrons does the wire contain? ($N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$)`,
        solution: md`**Volume.** $1.0\ \text{mm}^2 = 1.0 \times 10^{-2}\ \text{cm}^2$ and $2.0\ \text{m} = 200\ \text{cm}$, so

$$V = 200 \times 1.0 \times 10^{-2} = 2.0\ \text{cm}^3.$$

**Mass and moles.**

$$m = 8.96 \times 2.0 = 17.92\ \text{g}, \qquad n = \frac{17.92}{63.5} = 0.282\ \text{mol}.$$

**Electrons.** One per atom:

$$N = 0.282 \times 6.022 \times 10^{23} \approx 1.70 \times 10^{23}.$$

The wire contains about $1.70 \times 10^{23}$ delocalised electrons. This enormous number of mobile charge carriers is why metals conduct so well.`,
      },
      {
        kind: "check",
        id: "check-hammering",
        title: "Quick check",
        prompt: md`A crystal of sodium chloride shatters when struck with a hammer, while a piece of sodium metal is flattened. What is the best explanation?`,
        options: [
          { id: "A", text: "Sodium metal has stronger bonds than sodium chloride." },
          { id: "B", text: "In the metal the electron sea is non-directional and keeps holding the kernels together when layers slide; in the ionic crystal sliding brings like charges together and they repel." },
          { id: "C", text: "Sodium chloride contains covalent bonds that break when struck." },
          { id: "D", text: "Sodium metal contains no positive ions, so nothing can repel." },
        ],
        correctOptionId: "B",
        explanation: md`When layers slide in a metal, each kernel is still surrounded by the electron sea, so the attraction continues and the metal deforms. In $\ce{NaCl}$, a shift of one ion spacing puts $\ce{Na+}$ next to $\ce{Na+}$ and $\ce{Cl-}$ next to $\ce{Cl-}$; the repulsion splits the crystal. Option A is false (sodium is soft and melts at 98 °C, while $\ce{NaCl}$ melts at 801 °C), and D is false because a metal does contain positive kernels.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Metallic bond: attraction between a lattice of positive **kernels** and a sea of **delocalised valence electrons**. It is non-directional, and the metal as a whole is neutral.
- Conductivity: electrons drift under a voltage; conductivity falls as temperature rises because vibrating kernels scatter the electrons.
- Thermal conductivity, lustre, malleability and ductility all follow from mobile, non-directional electrons.
- Strength rises with **more delocalised electrons per atom** (Na < Mg < Al) and **smaller kernels** (melting points fall from Li to Cs).
- Transition metals bond strongly because d electrons join in (W melts at about 3422 °C); $d^{10}$ metals such as Zn and Hg have weak metallic bonding.`,
      },
    ],
  },
  notes: md`## Metallic bonding

### The electron-sea model
- Metal atoms have few valence electrons, low ionisation enthalpies and many nearest neighbours, so they cannot form ordinary covalent or ionic bonds with each other.
- Each atom gives its valence electrons to a common **sea of delocalised electrons**, leaving a positive **kernel** (nucleus plus core electrons).
- The kernels sit in a regular lattice. The **metallic bond** is the attraction between the kernels and the electron sea.
- The bond is **non-directional**; the crystal as a whole is neutral.

### Properties explained
| Property | Reason |
|---|---|
| Electrical conductivity | Delocalised electrons drift under an applied voltage |
| Conductivity falls on heating | Kernels vibrate more and scatter the electrons |
| Thermal conductivity | Mobile electrons carry kinetic energy quickly |
| Lustre | Free electrons absorb and re-emit light of many wavelengths |
| Malleability, ductility | Layers slide; the electron sea keeps holding the kernels |
| Usually high melting point | Strong attraction throughout the crystal |

An ionic crystal is brittle: sliding a layer brings like charges together.

### Strength of metallic bonding
Measured by the enthalpy of atomisation; reflected in melting point and hardness.
- **More delocalised electrons per atom** means stronger bonding: Na (about 107) < Mg (about 147) < Al (about 330 kJ/mol).
- **Smaller kernel** means stronger bonding: melting points Li 181 > Na 98 > K 63 > Rb 39 > Cs 28 °C.
- **Transition metals**: $(n-1)d$ electrons take part, so the bonding is strong (Fe about 1538 °C, W about 3422 °C). $d^{10}$ metals (Zn, Cd, Hg) are weakly bonded; Hg is a liquid.

### Counting delocalised electrons
$$N = \frac{m}{M} \times N_A \times (\text{valence electrons per atom})$$

### Common mistakes
- Saying ions carry the current in a solid metal.
- Calling metallic bonds directional.
- Forgetting the effect of kernel size when comparing metals of the same group.
- Assuming conductivity rises with temperature, as it does for semiconductors.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-metallic-p1",
      subtopic: "metallic-properties",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Gold can be beaten into extremely thin leaves and drawn into fine wires. These properties (malleability and ductility) arise mainly because:`,
      options: [
        { id: "A", text: "metallic bonding is non-directional, so layers of kernels can slide past one another while the electron sea keeps holding them together" },
        { id: "B", text: "the gold atoms are held by strong directional covalent bonds" },
        { id: "C", text: "gold is an ionic solid whose ions are free to move" },
        { id: "D", text: "the kernels in gold carry no charge, so they do not attract or repel one another" },
      ],
      correct: "A",
      hints: [
        "What happens to the bonding when one layer of atoms is pushed over another?",
        "Is metallic bonding directional, like covalent bonding, or non-directional?",
      ],
      solution: md`In the electron-sea model, the delocalised electrons belong to the whole crystal, and the attraction between kernels and electrons acts in every direction. When a layer of kernels slides over another, each kernel is still immersed in the electron sea, so no bond is "broken" and the metal changes shape instead of cracking. That is malleability and ductility.

B is wrong: directional covalent bonds would snap, as in a brittle diamond-like solid. C is wrong: gold is a metal, not an ionic solid. D is wrong: the kernels are positively charged and are held together by the negative electron sea.`,
      commonMistakes: ["Confusing malleability with the movement of ions; in a solid metal the kernels stay in their lattice sites."],
    },
    {
      key: "chemical-bonding-and-molecular-structure-metallic-p2",
      subtopic: "strength-trends",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following metals has the strongest metallic bonding (the highest enthalpy of atomisation)?`,
      options: [
        { id: "A", text: "Na" },
        { id: "B", text: "K" },
        { id: "C", text: "Mg" },
        { id: "D", text: "Al" },
      ],
      correct: "D",
      hints: [
        "How many electrons does each atom contribute to the electron sea?",
        "More delocalised electrons per atom and a smaller, more highly charged kernel both strengthen the bonding.",
      ],
      solution: md`Electrons contributed per atom and kernels:

- K: 1 electron, large $\ce{K+}$ kernel: weakest (about $89\ \text{kJ mol}^{-1}$).
- Na: 1 electron, $\ce{Na+}$ (about $107\ \text{kJ mol}^{-1}$).
- Mg: 2 electrons, $\ce{Mg^2+}$ (about $147\ \text{kJ mol}^{-1}$).
- Al: 3 electrons, small $\ce{Al^3+}$ kernel: strongest (about $330\ \text{kJ mol}^{-1}$).

Aluminium has the strongest metallic bonding.`,
      commonMistakes: ["Choosing K because it is the largest and heaviest atom; a larger kernel weakens the metallic bond."],
    },
    {
      key: "chemical-bonding-and-molecular-structure-metallic-p3",
      subtopic: "metallic-properties",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The electrical conductivity of a copper wire decreases as the wire is heated. The best explanation is that, at higher temperature:`,
      options: [
        { id: "A", text: "the kernels vibrate more strongly about their lattice sites and scatter the drifting electrons more often" },
        { id: "B", text: "the delocalised electrons are recaptured by the kernels, so fewer of them are free" },
        { id: "C", text: "copper atoms start forming covalent bonds with each other" },
        { id: "D", text: "the positive kernels start to move through the wire and carry current in the opposite direction" },
      ],
      correct: "A",
      hints: [
        "Heating a solid makes its particles vibrate more. Which particles in a metal are in fixed lattice sites?",
        "How would vibrating kernels affect electrons trying to drift through the lattice?",
      ],
      solution: md`In a metal the number of delocalised electrons is essentially fixed by the number of atoms; it does not change noticeably with temperature. What does change is the motion of the kernels. As the temperature rises they vibrate with larger amplitude, and the drifting electrons collide with (are scattered by) them more frequently. Each collision disrupts the steady drift, so the current for a given voltage falls: the conductivity decreases, and the resistance increases.

B and C are not what happens in a metal, and D is wrong because the kernels stay in their lattice sites in a solid.`,
      commonMistakes: [
        "Applying the behaviour of semiconductors, whose conductivity increases with temperature because more charge carriers are released.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-metallic-p4",
      subtopic: "electron-sea-model",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 1.81,
      tolerance: 0.01,
      unit: "× 10²³ electrons",
      stem: md`A rectangular piece of kitchen aluminium foil measures $20\ \text{cm} \times 10\ \text{cm}$ and is $0.0050\ \text{cm}$ thick. The density of aluminium is $2.70\ \text{g cm}^{-3}$ and its molar mass is $27\ \text{g mol}^{-1}$. Each aluminium atom contributes its three valence electrons to the electron sea. Calculate the number of delocalised electrons in the foil, in units of $10^{23}$, correct to two decimal places. ($N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$)`,
      hints: [
        "Find the volume of the foil, then its mass and the number of moles of Al atoms.",
        "Multiply the number of atoms by 3, the electrons each Al atom gives to the electron sea.",
      ],
      solution: md`**Volume:** $V = 20 \times 10 \times 0.0050 = 1.0\ \text{cm}^3$.

**Mass:** $m = 2.70 \times 1.0 = 2.70\ \text{g}$.

**Moles of Al:** $n = \dfrac{2.70}{27} = 0.100\ \text{mol}$.

**Delocalised electrons:** each atom gives 3 electrons ($\ce{Al -> Al^3+ + 3e-}$ into the sea):

$$N = 0.100 \times 3 \times 6.022 \times 10^{23} = 1.8066 \times 10^{23} \approx 1.81 \times 10^{23}.$$

The answer is $1.81$ (in units of $10^{23}$ electrons).`,
      commonMistakes: [
        md`Forgetting the factor 3 and getting $0.60 \times 10^{23}$ (the number of atoms).`,
        "Using the area instead of the volume, without multiplying by the thickness.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-metallic-p5",
      subtopic: "strength-trends",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following statements about metallic bonding is correct?`,
      options: [
        { id: "A", text: "The melting points of the alkali metals decrease from Li to Cs because the kernels become larger, so the attraction between the kernels and the electron sea weakens." },
        { id: "B", text: md`Magnesium has a higher enthalpy of atomisation than sodium because the $\ce{Mg^2+}$ kernel is larger than the $\ce{Na+}$ kernel.` },
        { id: "C", text: "Tungsten has a very high melting point because the bonding between its atoms is ionic." },
        { id: "D", text: "Mercury is a liquid at room temperature because its atoms contribute more d electrons to the electron sea than iron atoms do." },
      ],
      correct: "A",
      hints: [
        "Check each statement for both the fact and the reason. A true fact with a wrong reason makes the statement wrong.",
        md`Compare the sizes of $\ce{Na+}$ and $\ce{Mg^2+}$, and think about what a filled $d^{10}$ shell means for bonding.`,
      ],
      solution: md`- **A — correct.** Melting points: Li 181, Na 98, K 63, Rb 39, Cs 28 °C. Each alkali metal gives one electron per atom, but the kernel grows down the group, so the electron sea is farther from the nucleus and the bonding weakens.
- **B — incorrect.** The fact is right (Mg about 147, Na about $107\ \text{kJ mol}^{-1}$), but the reason is wrong: $\ce{Mg^2+}$ is **smaller** than $\ce{Na+}$. The higher value comes from two electrons per atom and a smaller, more highly charged kernel.
- **C — incorrect.** Bonding in tungsten is metallic; its strength comes from many d electrons joining the electron sea.
- **D — incorrect.** Mercury ($5d^{10}6s^2$) has a filled d shell and contributes few electrons to metallic bonding, so its bonding is **weak**. Iron, with unpaired 3d electrons, is bonded far more strongly.`,
      commonMistakes: [
        "Accepting B because its first half is true. A statement is correct only if its reason is also correct.",
      ],
    },
  ],
};
