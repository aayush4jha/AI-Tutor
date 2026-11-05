import { md, type TopicContent } from "../../../types";

export const fajansRule: TopicContent = {
  slug: "fajans-rule",
  name: "Fajans' rule and polarisation",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main"],
  officialText: {
    jee_main: "Fajan's rule",
  },
  prerequisites: ["ionic-bonding-and-lattice-enthalpy"],
  subtopics: [
    { slug: "polarisation", name: "Polarising power and polarisability" },
    { slug: "fajans-rules", name: "The rules and ionic potential" },
    { slug: "consequences", name: "Consequences: melting point, solubility, thermal stability" },
  ],
  objectives: [
    "Explain how a cation distorts the electron cloud of an anion and gives an ionic bond partial covalent character.",
    "Apply Fajans' rules (cation size and charge, anion size and charge, cation electronic configuration) to rank compounds by covalent character.",
    "Calculate and compare ionic potentials as a measure of polarising power.",
    "Predict trends in melting point, solubility and thermal stability from the degree of covalent character.",
  ],
  misconceptions: [
    "Thinking that a bond is either 100% ionic or 100% covalent: every ionic bond has some covalent character, and Fajans' rules measure how much.",
    "Believing that a larger anion is less covalent because it is \"further away\": a large anion holds its outer electrons loosely and is the most easily polarised.",
    "Assuming that two cations of the same charge and size polarise anions equally: a cation with an 18-electron (pseudo-noble-gas) outer shell, such as Cu⁺, is much more polarising than Na⁺.",
    "Predicting that a higher lattice enthalpy always gives a more thermally stable carbonate: the small Mg²⁺ ion polarises the carbonate ion and makes MgCO₃ decompose more easily than BaCO₃.",
  ],
  keyFormulas: [
    { latex: String.raw`\varphi = \frac{z}{r}`, description: "Ionic potential of a cation (charge number over radius): a measure of its polarising power" },
  ],
  lesson: {
    title: "Fajans' Rules and Polarisation",
    overview: md`Aluminium chloride sublimes at about 180 °C, while sodium chloride melts only at 801 °C. Both are "metal chlorides", yet one behaves like an ionic solid and the other much more like a covalent substance. The explanation, given by Kasimir Fajans in 1923, is **polarisation**: a small, highly charged cation pulls the electron cloud of a neighbouring anion towards itself, so that some electron density is shared between the two ions. In this lesson you will learn what makes a cation strongly polarising and an anion easily polarised, state Fajans' rules, and use them to predict melting points, solubilities and thermal stabilities.`,
    sections: [
      {
        kind: "concept",
        id: "polarisation",
        title: "Polarisation: covalent character in ionic bonds",
        markdown: md`In the ideal ionic model, the ions are hard spheres with their charge spread symmetrically. Real ions are not like that. The positive charge of a cation **attracts the electron cloud of the anion** and repels its nucleus, so the anion's cloud is distorted towards the cation. This distortion is called **polarisation**.

When the anion is polarised, some of its electron density moves into the region **between** the two nuclei. Electron density shared between two nuclei is exactly what a covalent bond is, so a polarised ionic bond has **partial covalent character**. The more the anion is polarised, the more covalent the bond.

Two properties control the amount of polarisation:

- **Polarising power** of the cation: its ability to distort a neighbouring anion. It is large when the cation's charge is concentrated in a small volume.
- **Polarisability** of the anion: how easily its electron cloud can be distorted. It is large when the outer electrons are far from the nucleus and loosely held.

Anions are polarised far more than cations are, because an anion is larger and its extra electrons are held less tightly. So in practice we ask: *how polarising is the cation, and how polarisable is the anion?*`,
      },
      {
        kind: "concept",
        id: "fajans-rules",
        title: "Fajans' rules",
        markdown: md`Covalent character in an ionic compound increases when:

**1. The cation is small.** A small cation brings its charge close to the anion. Covalent character: $\ce{LiCl > NaCl > KCl}$.

**2. The cation has a high charge.** More charge pulls harder. Covalent character: $\ce{AlCl3 > MgCl2 > NaCl}$.

Rules 1 and 2 are often combined into the **ionic potential**, the charge number divided by the radius:

$$\varphi = \frac{z}{r}$$

| Cation | $z$ | $r$ / pm | $\varphi$ / $\text{pm}^{-1}$ |
|---|---|---|---|
| $\ce{K+}$ | 1 | 138 | 0.0072 |
| $\ce{Na+}$ | 1 | 102 | 0.0098 |
| $\ce{Mg^2+}$ | 2 | 72 | 0.0278 |
| $\ce{Al^3+}$ | 3 | 53.5 | 0.0561 |

The larger $\varphi$, the greater the polarising power.

**3. The anion is large.** A large anion holds its outer electrons loosely, so it is easily polarised. Covalent character: $\ce{LiI > LiBr > LiCl > LiF}$.

**4. The anion has a high charge.** Extra negative charge makes the cloud even easier to distort. For anions of similar size, polarisability rises from $\ce{F-}$ to $\ce{O^2-}$ to $\ce{N^3-}$.

**5. The cation has a pseudo-noble-gas configuration.** Cations such as $\ce{Cu+}$, $\ce{Ag+}$, $\ce{Zn^2+}$ and $\ce{Hg^2+}$ have an outer shell of 18 electrons, $(n-1)s^2(n-1)p^6(n-1)d^{10}$. The $d$ electrons shield the nuclear charge poorly, so the anion "feels" more of the nucleus than it would next to a noble-gas cation (outer shell $ns^2np^6$) of the same size and charge. For example, $\ce{Cu+}$ and $\ce{Na+}$ are almost the same size (Pauling radii about 96 pm and 95 pm), yet $\ce{CuCl}$ is far more covalent than $\ce{NaCl}$.`,
      },
      {
        kind: "example",
        id: "example-period-3-chlorides",
        title: "Worked example: chlorides of sodium, magnesium and aluminium",
        problem: md`The ionic radii of $\ce{Na+}$, $\ce{Mg^2+}$ and $\ce{Al^3+}$ are 102 pm, 72 pm and 53.5 pm. Calculate the ionic potential of each cation, and use the results to explain the melting behaviour of the chlorides: $\ce{NaCl}$ melts at 801 °C, $\ce{MgCl2}$ melts at 714 °C, and $\ce{AlCl3}$ sublimes at about 180 °C.`,
        solution: md`**Ionic potentials** ($\varphi = z/r$):

$$\varphi(\ce{Na+}) = \frac{1}{102} = 0.0098\ \text{pm}^{-1}, \quad \varphi(\ce{Mg^2+}) = \frac{2}{72} = 0.0278\ \text{pm}^{-1}, \quad \varphi(\ce{Al^3+}) = \frac{3}{53.5} = 0.0561\ \text{pm}^{-1}.$$

The polarising power rises steeply: $\ce{Mg^2+}$ has about 2.8 times, and $\ce{Al^3+}$ about 5.7 times, the ionic potential of $\ce{Na+}$.

**Interpretation.** The anion is the same ($\ce{Cl-}$) in all three, so only the cation changes.

- $\ce{Na+}$ barely polarises $\ce{Cl-}$: $\ce{NaCl}$ is essentially ionic, with strong attractions throughout the lattice and a high melting point.
- $\ce{Mg^2+}$ polarises $\ce{Cl-}$ noticeably: $\ce{MgCl2}$ is still largely ionic but has some covalent character and a lower melting point.
- $\ce{Al^3+}$ polarises $\ce{Cl-}$ strongly: the Al–Cl bonds are largely covalent. Aluminium chloride exists as $\ce{Al2Cl6}$ molecules held together only by weak intermolecular forces in the vapour, so it sublimes at a low temperature.

**Covalent character:** $\ce{NaCl < MgCl2 < AlCl3}$; **melting point** falls in the same order.`,
      },
      {
        kind: "concept",
        id: "consequences",
        title: "What covalent character changes",
        markdown: md`Once you can rank compounds by covalent character, several properties follow.

**Melting and boiling points.** More covalent character usually means weaker forces between the units of the solid, so a lower melting point. Sodium halides: $\ce{NaF}$ (993 °C) $>$ $\ce{NaCl}$ (801 °C) $>$ $\ce{NaBr}$ (747 °C) $>$ $\ce{NaI}$ (661 °C). Tin chlorides: $\ce{SnCl2}$ is a solid (melting point 247 °C), but $\ce{SnCl4}$, with the more polarising $\ce{Sn^4+}$, is a liquid that freezes at $-33$ °C. Similarly $\ce{HgCl2}$ (melting point 276 °C) is much more covalent than $\ce{CaCl2}$ (772 °C), although $\ce{Hg^2+}$ and $\ce{Ca^2+}$ are about the same size.

**Solubility.** Ionic compounds dissolve in polar solvents such as water; covalent compounds prefer non-polar or less polar organic solvents. $\ce{LiCl}$ dissolves in ethanol and acetone, unlike $\ce{NaCl}$. Silver halides become less soluble in water as covalent character rises: $\ce{AgF}$ is very soluble, while $\ce{AgCl}$, $\ce{AgBr}$ and $\ce{AgI}$ are increasingly insoluble.

**Thermal stability of oxo-salts.** A small, highly charged cation polarises a large polyatomic anion such as $\ce{CO3^2-}$, weakening its C–O bonds and helping it break up into $\ce{O^2-}$ and $\ce{CO2}$:

$$\ce{MCO3(s) -> MO(s) + CO2(g)}$$

So the carbonate of the smallest cation decomposes most easily. For group 2: $\ce{BeCO3 < MgCO3 < CaCO3 < SrCO3 < BaCO3}$ in thermal stability. $\ce{MgCO3}$ decomposes at a few hundred °C, $\ce{CaCO3}$ at about 900 °C, and $\ce{BaCO3}$ only above about 1300 °C.

**Colour.** Strong polarisation can make compounds of colourless ions coloured: $\ce{AgI}$ is yellow, although $\ce{Ag+}$ and $\ce{I-}$ are both colourless.`,
      },
      {
        kind: "check",
        id: "check-polarising-power",
        title: "Quick check",
        prompt: md`Which of these cations has the greatest polarising power?`,
        options: [
          { id: "A", text: md`$\ce{K+}$` },
          { id: "B", text: md`$\ce{Na+}$` },
          { id: "C", text: md`$\ce{Mg^2+}$` },
          { id: "D", text: md`$\ce{Al^3+}$` },
        ],
        correctOptionId: "D",
        explanation: md`Polarising power increases with charge and decreases with size. $\ce{Al^3+}$ has the highest charge **and** the smallest radius (53.5 pm), so its ionic potential ($3/53.5 = 0.056\ \text{pm}^{-1}$) is the largest of the four.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A cation **polarises** a neighbouring anion, drawing electron density between the nuclei and giving the bond **partial covalent character**.
- **Fajans' rules:** covalent character increases for a **small, highly charged cation**, a **large, highly charged anion**, and a cation with a **pseudo-noble-gas (18-electron)** outer shell.
- **Ionic potential** $\varphi = z/r$ measures polarising power: $\ce{Al^3+ > Mg^2+ > Na+ > K+}$.
- Typical orders of covalent character: $\ce{LiI > LiBr > LiCl > LiF}$; $\ce{AlCl3 > MgCl2 > NaCl}$; $\ce{SnCl4 > SnCl2}$; $\ce{CuCl > NaCl}$.
- Consequences: more covalent character means a lower melting point, lower solubility in water and higher solubility in organic solvents. Carbonates of small cations decompose more easily: $\ce{BeCO3 < MgCO3 < CaCO3 < SrCO3 < BaCO3}$ in thermal stability.`,
      },
    ],
  },
  notes: md`## Fajans' rules and polarisation

### Polarisation
A cation attracts the electron cloud of an anion and distorts it towards itself. Electron density moved between the nuclei gives the ionic bond **partial covalent character**.
- **Polarising power** (cation): high for small, highly charged ions.
- **Polarisability** (anion): high for large, highly charged ions.

### Fajans' rules: covalent character increases when
1. **The cation is small:** $\ce{LiCl > NaCl > KCl}$.
2. **The cation charge is high:** $\ce{AlCl3 > MgCl2 > NaCl}$; $\ce{SnCl4 > SnCl2}$; $\ce{FeCl3 > FeCl2}$.
3. **The anion is large:** $\ce{LiI > LiBr > LiCl > LiF}$.
4. **The anion charge is high:** $\ce{N^3- > O^2- > F-}$ in polarisability.
5. **The cation has an 18-electron (pseudo-noble-gas) shell**, $(n-1)d^{10}$: $\ce{Cu+}$, $\ce{Ag+}$, $\ce{Zn^2+}$, $\ce{Hg^2+}$. Poor shielding by $d$ electrons makes them more polarising than noble-gas cations of the same size: $\ce{CuCl > NaCl}$, $\ce{HgCl2 > CaCl2}$.

### Ionic potential
$$\varphi = \frac{z}{r}$$
$\ce{Na+}$ (102 pm): 0.0098; $\ce{Mg^2+}$ (72 pm): 0.0278; $\ce{Al^3+}$ (53.5 pm): 0.0561 $\text{pm}^{-1}$.

### Consequences
| Property | Effect of more covalent character |
|---|---|
| Melting point | Lower: $\ce{NaF > NaCl > NaBr > NaI}$; $\ce{SnCl4}$ is a liquid |
| Solubility in water | Lower: $\ce{AgF > AgCl > AgBr > AgI}$ |
| Solubility in organic solvents | Higher: $\ce{LiCl}$ dissolves in ethanol and acetone |
| Thermal stability of carbonates | Lower for small cations: $\ce{BeCO3 < MgCO3 < CaCO3 < SrCO3 < BaCO3}$ |
| Colour | Can appear: $\ce{AgI}$ is yellow |

### Common mistakes
- Reversing the anion rule: **larger** anions are **more** polarisable.
- Ignoring electronic configuration: $\ce{Cu+}$ and $\ce{Na+}$ are the same size but not equally polarising.
- Ranking carbonate stability by lattice enthalpy: polarisation of the anion decides the order.
- Forgetting that higher charge on the same metal ($\ce{Sn^4+}$ versus $\ce{Sn^2+}$) increases covalent character.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-fajans-p1",
      subtopic: "fajans-rules",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following lithium halides has the greatest covalent character?`,
      options: [
        { id: "A", text: md`$\ce{LiF}$` },
        { id: "B", text: md`$\ce{LiCl}$` },
        { id: "C", text: md`$\ce{LiBr}$` },
        { id: "D", text: md`$\ce{LiI}$` },
      ],
      correct: "D",
      hints: [
        "The cation is the same in all four compounds. What changes, and how does it affect polarisation?",
        "A larger anion holds its outer electrons less tightly, so it is more easily polarised.",
      ],
      solution: md`With the same cation ($\ce{Li+}$), covalent character depends on the polarisability of the anion. Polarisability increases with anion size: $\ce{F- < Cl- < Br- < I-}$. The iodide ion is the largest and most easily distorted, so $\ce{LiI}$ has the greatest covalent character. (This is why $\ce{LiI}$ dissolves readily in organic solvents and has the lowest melting point of the four.)`,
      commonMistakes: [
        md`Choosing $\ce{LiF}$ because F is the most electronegative halogen: a large electronegativity difference makes LiF the **most ionic** of the four.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-fajans-p2",
      subtopic: "fajans-rules",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`$\ce{Na+}$ and $\ce{Cu+}$ have almost the same ionic radius, yet $\ce{CuCl}$ melts at about 423 °C, far below $\ce{NaCl}$ (801 °C), and is much less soluble in water. Which statement best explains this?`,
      options: [
        { id: "A", text: md`$\ce{Cu+}$ has an 18-electron outer shell whose $d$ electrons shield the nuclear charge poorly, so it polarises $\ce{Cl-}$ more strongly than $\ce{Na+}$ does.` },
        { id: "B", text: md`$\ce{Cu+}$ carries a higher charge than $\ce{Na+}$, so it has a greater ionic potential.` },
        { id: "C", text: md`$\ce{Cl-}$ is less polarisable in $\ce{CuCl}$ than in $\ce{NaCl}$, so $\ce{CuCl}$ is more ionic.` },
        { id: "D", text: md`$\ce{CuCl}$ has a higher lattice enthalpy than $\ce{NaCl}$, which lowers its melting point.` },
      ],
      correct: "A",
      hints: [
        "Same charge, same size: which rule of Fajans is left to tell the two cations apart?",
        md`Write the outer shells: $\ce{Na+}$ is $2s^2 2p^6$, $\ce{Cu+}$ is $3s^2 3p^6 3d^{10}$.`,
      ],
      solution: md`Both cations are $+1$ and the same size, so rules 1 and 2 cannot distinguish them. The difference is the **electronic configuration**. $\ce{Cu+}$ has a pseudo-noble-gas shell ($3s^2 3p^6 3d^{10}$, 18 electrons). $d$ electrons shield the nucleus poorly, so the effective nuclear charge felt by the $\ce{Cl-}$ cloud is larger than next to $\ce{Na+}$ (noble-gas shell $2s^2 2p^6$). $\ce{Cu+}$ therefore polarises $\ce{Cl-}$ more, $\ce{CuCl}$ has more covalent character, and both its melting point and its solubility in water are lower. Option A.

B is false (both are $+1$); C reverses the effect; D is wrong, because a higher lattice enthalpy would raise, not lower, the melting point.`,
      commonMistakes: [
        "Looking only at charge and size and concluding that the two chlorides should behave alike.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-fajans-p3",
      subtopic: "fajans-rules",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "numerical",
      answer: 5.72,
      tolerance: 0.03,
      stem: md`The ionic radii of $\ce{Al^3+}$ and $\ce{Na+}$ are 53.5 pm and 102 pm. Taking the ionic potential of a cation as $\varphi = z/r$, find the ratio $\varphi(\ce{Al^3+}) / \varphi(\ce{Na+})$, correct to two decimal places.`,
      hints: [
        md`$z = 3$ for $\ce{Al^3+}$ and $z = 1$ for $\ce{Na+}$.`,
        md`$\dfrac{\varphi(\ce{Al^3+})}{\varphi(\ce{Na+})} = \dfrac{3/53.5}{1/102} = \dfrac{3 \times 102}{53.5}$.`,
      ],
      solution: md`$$\frac{\varphi(\ce{Al^3+})}{\varphi(\ce{Na+})} = \frac{3/53.5}{1/102} = \frac{306}{53.5} = 5.72.$$

The ionic potential of $\ce{Al^3+}$ is about 5.7 times that of $\ce{Na+}$, which is why $\ce{AlCl3}$ is largely covalent while $\ce{NaCl}$ is ionic.`,
      commonMistakes: [
        md`Ignoring the charge and comparing only the radii, which gives $102/53.5 = 1.91$.`,
        md`Inverting the ratio and getting $0.17$.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-fajans-p4",
      subtopic: "consequences",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Tin(II) chloride, $\ce{SnCl2}$, is a solid that melts at 247 °C, whereas tin(IV) chloride, $\ce{SnCl4}$, is a liquid at room temperature. Which statement correctly explains the difference?`,
      options: [
        { id: "A", text: md`$\ce{Sn^4+}$ is larger than $\ce{Sn^2+}$, so it polarises $\ce{Cl-}$ less and $\ce{SnCl4}$ is more ionic.` },
        { id: "B", text: md`$\ce{Sn^4+}$ is smaller and more highly charged than $\ce{Sn^2+}$, so it polarises $\ce{Cl-}$ more and $\ce{SnCl4}$ is largely covalent and molecular.` },
        { id: "C", text: md`$\ce{SnCl4}$ contains more chloride ions per formula unit, so its lattice enthalpy is higher.` },
        { id: "D", text: md`$\ce{Cl-}$ is more polarisable in $\ce{SnCl2}$ because it carries a larger charge there.` },
      ],
      correct: "B",
      hints: [
        "Removing more electrons from the same atom changes both the charge and the size of the ion.",
        "Higher charge and smaller size both increase polarising power. What does that do to the bonding in SnCl₄?",
      ],
      solution: md`$\ce{Sn^4+}$ has twice the charge of $\ce{Sn^2+}$ and, having lost two more electrons, is smaller. Its ionic potential is therefore much larger, and it polarises the chloride ions strongly. The Sn–Cl bonds in $\ce{SnCl4}$ are largely covalent, and the compound consists of discrete tetrahedral $\ce{SnCl4}$ molecules held by weak intermolecular forces, so it is a liquid (freezing point $-33$ °C). $\ce{SnCl2}$, with the less polarising $\ce{Sn^2+}$, is more ionic and is a solid. Option B.`,
      commonMistakes: [
        "Assuming a higher oxidation state means a \"more ionic\" compound; higher cation charge increases covalent character.",
        "Arguing from lattice enthalpy (C): a covalent molecular substance has no ionic lattice to break.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-fajans-p5",
      subtopic: "consequences",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Which of the following orders is **not** correct?`,
      options: [
        { id: "A", text: md`Covalent character: $\ce{NaCl < MgCl2 < AlCl3}$` },
        { id: "B", text: md`Melting point: $\ce{NaF > NaCl > NaBr > NaI}$` },
        { id: "C", text: md`Solubility in water: $\ce{AgF > AgCl > AgBr > AgI}$` },
        { id: "D", text: md`Thermal stability: $\ce{BeCO3 > MgCO3 > CaCO3 > BaCO3}$` },
      ],
      correct: "D",
      hints: [
        "Check each order against Fajans' rules: which ion changes, and does the change increase or decrease polarisation?",
        "In a carbonate, the cation polarises the large carbonate ion. Which cation does this most strongly, and what happens to that carbonate on heating?",
      ],
      solution: md`- **A — correct.** Cation charge rises and size falls from $\ce{Na+}$ to $\ce{Al^3+}$, so covalent character rises.
- **B — correct.** Anion size rises from $\ce{F-}$ to $\ce{I-}$, so covalent character rises and the melting point falls (993, 801, 747 and 661 °C).
- **C — correct.** Covalent character rises from $\ce{AgF}$ to $\ce{AgI}$, so solubility in water falls; $\ce{AgF}$ is very soluble and $\ce{AgI}$ is the least soluble.
- **D — not correct.** The small $\ce{Be^2+}$ and $\ce{Mg^2+}$ ions polarise $\ce{CO3^2-}$ most strongly and make it lose $\ce{CO2}$ most easily. The correct order is $\ce{BeCO3 < MgCO3 < CaCO3 < BaCO3}$: thermal stability **increases** down the group.

The incorrect order is D.`,
      commonMistakes: [
        "Reasoning that smaller cations give higher lattice enthalpies and therefore more stable carbonates; it is the polarisation of the carbonate ion that controls decomposition.",
        "Marking C because AgF \"should\" be insoluble like the other silver halides: AgF is the most ionic and is very soluble in water.",
      ],
    },
  ],
};
