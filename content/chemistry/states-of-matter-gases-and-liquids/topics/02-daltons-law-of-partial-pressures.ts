import { md, type TopicContent } from "../../../types";

export const daltonsLawOfPartialPressures: TopicContent = {
  slug: "daltons-law-of-partial-pressures",
  name: "Dalton's law of partial pressures",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Law of partial pressures",
  },
  prerequisites: ["gas-laws-and-ideal-gas-equation"],
  subtopics: [
    { slug: "partial-pressure-and-mole-fraction", name: "Partial pressure and mole fraction" },
    { slug: "mixing-gases", name: "Mixing gases from separate vessels" },
    { slug: "aqueous-tension", name: "Gases collected over water" },
  ],
  objectives: [
    "State Dalton's law of partial pressures and derive p_i = x_i p_total from the ideal gas equation.",
    "Calculate partial pressures, mole fractions and the average molar mass of a gas mixture from masses or amounts.",
    "Find the final partial and total pressures when gases in separate vessels are allowed to mix, including when they react.",
    "Correct the pressure of a gas collected over water for the aqueous tension.",
  ],
  misconceptions: [
    "Taking partial pressure to be proportional to the mass fraction of a gas: it is proportional to the mole fraction.",
    "Adding the original pressures of two gases after they are mixed into a larger combined volume: each gas's pressure falls as it spreads out.",
    "Forgetting to subtract the vapour pressure of water (aqueous tension) from the total pressure of a gas collected over water.",
    "Applying Dalton's law to gases that react with each other, such as NH3 and HCl: the reaction must be accounted for first.",
  ],
  keyFormulas: [
    { latex: String.raw`p_{\text{total}} = p_1 + p_2 + p_3 + \cdots`, description: "Dalton's law (non-reacting gases, same V and T)" },
    { latex: String.raw`p_i = \frac{n_i RT}{V}`, description: "Partial pressure of component i" },
    { latex: String.raw`p_i = x_i\, p_{\text{total}},\quad x_i = \frac{n_i}{n_{\text{total}}}`, description: "Partial pressure from mole fraction" },
    { latex: String.raw`p_{\text{dry gas}} = p_{\text{total}} - p_{\ce{H2O}}`, description: "Gas collected over water" },
    { latex: String.raw`M_{\text{avg}} = \sum_i x_i M_i`, description: "Average molar mass of a gas mixture" },
  ],
  lesson: {
    title: "Dalton's Law of Partial Pressures",
    overview: md`Air, LPG, the exhaust of a car and the gas a diver breathes are all mixtures. John Dalton found in 1801 that in a mixture of gases that do not react, each gas pushes on the walls as if it were alone in the container. In this lesson you will see why that follows from the ideal gas equation, express each gas's share of the pressure through its mole fraction, and apply the idea to mixing vessels, gases collected over water, and gases that react when they meet.`,
    sections: [
      {
        kind: "concept",
        id: "daltons-law",
        title: "Each gas behaves as if it were alone",
        markdown: md`Put $n_1$ mol of gas 1 and $n_2$ mol of gas 2 into a vessel of volume $V$ at temperature $T$. If the gases do not react, the **partial pressure** of each is the pressure it would exert if it alone filled the whole vessel at the same temperature:

$$p_1 = \frac{n_1RT}{V}, \qquad p_2 = \frac{n_2RT}{V}.$$

**Dalton's law** states that the total pressure is the sum of the partial pressures:

$$p_{\text{total}} = p_1 + p_2 + p_3 + \cdots$$

**Why it is true.** An ideal gas has no forces between molecules. A molecule of nitrogen does not "know" whether its neighbours are nitrogen or oxygen, so the rate at which the nitrogen molecules strike the wall, and the force they exert, are unchanged by the presence of oxygen. The total force on the wall is just the sum of the two contributions. Adding the two expressions above,

$$p_1 + p_2 = \frac{(n_1 + n_2)RT}{V} = \frac{n_{\text{total}}RT}{V},$$

which is the ideal gas equation for the whole mixture: the mixture behaves like a single ideal gas with amount $n_{\text{total}}$.

Two conditions are hidden in the law: the gases must **not react**, and they must behave **ideally** (real gases with strong attractions deviate slightly).`,
      },
      {
        kind: "concept",
        id: "mole-fraction",
        title: "Partial pressure and mole fraction",
        markdown: md`Divide $p_i = n_iRT/V$ by $p_{\text{total}} = n_{\text{total}}RT/V$. Everything except the amounts cancels:

$$\frac{p_i}{p_{\text{total}}} = \frac{n_i}{n_{\text{total}}} = x_i \quad\Longrightarrow\quad p_i = x_i\,p_{\text{total}},$$

where $x_i$ is the **mole fraction** of gas $i$. The mole fractions add up to 1.

So the share of the pressure due to a gas equals its share of the **molecules**, not its share of the mass. Dry air is about $78\%$ $\ce{N2}$, $21\%$ $\ce{O2}$ and $1\%$ $\ce{Ar}$ by moles, so at a total pressure of $1.00\ \text{bar}$ the partial pressure of oxygen is about $0.21\ \text{bar}$.

**Mass versus moles.** If a problem gives masses, convert each to moles first. Equal masses of $\ce{H2}$ ($M = 2$) and $\ce{O2}$ ($M = 32$) contain sixteen times as many hydrogen molecules as oxygen molecules, so hydrogen supplies $16/17$ of the pressure.

**Average molar mass.** A mixture behaves like one gas of molar mass

$$M_{\text{avg}} = \frac{\text{total mass}}{\text{total moles}} = \sum_i x_i M_i .$$

For air, $M_{\text{avg}} \approx 0.78(28) + 0.21(32) + 0.01(40) \approx 29\ \text{g mol}^{-1}$. This value goes into $pM = \rho RT$ for the density of the mixture.`,
      },
      {
        kind: "example",
        id: "example-mixture",
        title: "Worked example: partial pressures from masses",
        problem: md`A $10.0\ \text{L}$ cylinder at $27\ ^\circ\text{C}$ contains $3.2\ \text{g}$ of methane and $4.4\ \text{g}$ of carbon dioxide. Find the partial pressure of each gas and the total pressure. (Take $R = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$.)`,
        solution: md`**Amounts.** $n(\ce{CH4}) = \dfrac{3.2}{16} = 0.20\ \text{mol}$ and $n(\ce{CO2}) = \dfrac{4.4}{44} = 0.10\ \text{mol}$.

**Partial pressures.** With $RT/V = \dfrac{0.0821 \times 300}{10.0} = 2.463\ \text{atm mol}^{-1}$:

$$p(\ce{CH4}) = 0.20 \times 2.463 = 0.493\ \text{atm}, \qquad p(\ce{CO2}) = 0.10 \times 2.463 = 0.246\ \text{atm}.$$

**Total.** $p_{\text{total}} = 0.493 + 0.246 = 0.739\ \text{atm}$.

**Check with mole fractions.** $x(\ce{CH4}) = 0.20/0.30 = 2/3$, and $\tfrac{2}{3} \times 0.739 = 0.493\ \text{atm}$. ✓

Notice that methane is only $3.2/7.6 = 42\%$ of the **mass** but supplies $67\%$ of the **pressure**, because its molecules are lighter and therefore more numerous.`,
      },
      {
        kind: "check",
        id: "check-equal-masses",
        title: "Quick check",
        prompt: md`A vessel contains equal masses of $\ce{H2}$ and $\ce{O2}$. What fraction of the total pressure is exerted by hydrogen?`,
        options: [
          { id: "A", text: md`$\tfrac{1}{2}$` },
          { id: "B", text: md`$\tfrac{1}{17}$` },
          { id: "C", text: md`$\tfrac{16}{17}$` },
          { id: "D", text: md`$\tfrac{1}{16}$` },
        ],
        correctOptionId: "C",
        explanation: md`For a mass $m$ of each gas, $n(\ce{H2}) = m/2$ and $n(\ce{O2}) = m/32$, a ratio of $16 : 1$. The fraction of the pressure equals the mole fraction:

$$x(\ce{H2}) = \frac{16}{16 + 1} = \frac{16}{17}.$$`,
      },
      {
        kind: "concept",
        id: "mixing-and-reacting",
        title: "Mixing vessels, and gases that react",
        markdown: md`**Connecting two vessels.** Gas A is in a vessel of volume $V_A$ at pressure $p_A$, and gas B in a vessel of volume $V_B$ at pressure $p_B$, both at the same temperature. When the tap between them opens, each gas spreads through the total volume $V_A + V_B$. Apply Boyle's law to each gas separately:

$$p_A' = \frac{p_A V_A}{V_A + V_B}, \qquad p_B' = \frac{p_B V_B}{V_A + V_B}, \qquad p_{\text{total}} = \frac{p_AV_A + p_BV_B}{V_A + V_B}.$$

The product $pV$ is a measure of the amount of gas ($pV = nRT$), so the final pressure is the total "amount" divided by the total volume. The original pressures are **not** simply added.

**Gases that react.** Dalton's law applies only to the gases present *after* any reaction. Ammonia and hydrogen chloride, for example, combine to a white solid:

$$\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$$

Work out the amount of each gas (or $pV$ at the same temperature), let the reaction go to completion using the limiting reagent, and then find the pressure of what is left. The solid's volume is negligible.`,
      },
      {
        kind: "concept",
        id: "aqueous-tension",
        title: "Gases collected over water",
        markdown: md`In the laboratory, oxygen from heating $\ce{KClO3}$ or hydrogen from zinc and dilute acid is often collected by displacing water from an inverted jar. The gas in the jar is then **saturated with water vapour**. When the water levels inside and outside are equal, the total pressure inside equals atmospheric pressure, and by Dalton's law

$$p_{\text{atm}} = p_{\text{dry gas}} + p_{\ce{H2O}} \quad\Longrightarrow\quad p_{\text{dry gas}} = p_{\text{atm}} - p_{\ce{H2O}}.$$

The vapour pressure of water in this situation is called the **aqueous tension**. It depends only on the temperature (about $24\ \text{mm Hg}$ at $25\ ^\circ\text{C}$ and $27\ \text{mm Hg}$ at $27\ ^\circ\text{C}$). Use the dry-gas pressure in $pV = nRT$ to find the amount of gas actually collected.

**Compressing a moist gas.** If a gas saturated with water vapour (with some liquid water present) is compressed at constant temperature, the dry gas obeys Boyle's law, but the water vapour does not: extra vapour condenses, and its partial pressure stays equal to the vapour pressure at that temperature.`,
      },
      {
        kind: "example",
        id: "example-over-water",
        title: "Worked example: oxygen collected over water",
        problem: md`$250\ \text{mL}$ of oxygen is collected over water at $27\ ^\circ\text{C}$ when the atmospheric pressure is $760\ \text{mm Hg}$. The aqueous tension at $27\ ^\circ\text{C}$ is $27\ \text{mm Hg}$. Find the mass of oxygen collected. (Take $R = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$.)`,
        solution: md`**Dry-gas pressure.**

$$p(\ce{O2}) = 760 - 27 = 733\ \text{mm Hg} = \frac{733}{760}\ \text{atm} = 0.964\ \text{atm}.$$

**Amount of oxygen.**

$$n = \frac{pV}{RT} = \frac{0.964 \times 0.250}{0.0821 \times 300} = 9.79 \times 10^{-3}\ \text{mol}.$$

**Mass.** $m = 9.79 \times 10^{-3} \times 32 = 0.313\ \text{g}$.

Had we used the full $760\ \text{mm Hg}$, we would have overestimated the oxygen by about $3.7\%$ (we would be counting the water vapour as oxygen).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- For non-reacting ideal gases, $p_{\text{total}} = \sum p_i$ with $p_i = n_iRT/V$.
- $p_i = x_i\,p_{\text{total}}$: the pressure share equals the **mole** fraction. Convert masses to moles.
- $M_{\text{avg}} = \sum x_iM_i$; use it in $pM = \rho RT$ for a mixture.
- Connecting vessels at the same $T$: apply Boyle's law to each gas, $p_i' = p_iV_i/V_{\text{total}}$.
- Reacting gases: do the stoichiometry first, then apply Dalton's law to what remains.
- Gas over water: $p_{\text{dry}} = p_{\text{atm}} - (\text{aqueous tension})$; water vapour over liquid water stays at the vapour pressure when compressed.`,
      },
    ],
  },
  notes: md`## Dalton's law of partial pressures

### Statement
In a mixture of non-reacting ideal gases at the same $V$ and $T$:
$$p_{\text{total}} = p_1 + p_2 + \cdots, \qquad p_i = \frac{n_iRT}{V}.$$
The partial pressure of a gas is the pressure it would exert if it alone occupied the whole volume at the same temperature.

### Mole fraction
$$x_i = \frac{n_i}{n_{\text{total}}}, \qquad p_i = x_i\,p_{\text{total}}, \qquad \sum x_i = 1.$$
For ideal gases, mole fraction $=$ volume fraction $=$ pressure fraction, but **not** mass fraction.

### Average molar mass and density
$$M_{\text{avg}} = \frac{\sum n_iM_i}{\sum n_i} = \sum x_iM_i, \qquad \rho_{\text{mix}} = \frac{pM_{\text{avg}}}{RT}.$$
Air: $M_{\text{avg}} \approx 29\ \text{g mol}^{-1}$.

### Mixing vessels at the same temperature
$$p_i' = \frac{p_iV_i}{V_{\text{total}}}, \qquad p_{\text{total}} = \frac{\sum p_iV_i}{\sum V_i}.$$
If the temperatures differ, add amounts: $n_i = p_iV_i/RT_i$.

### Reacting gases
Find the amount of each gas (or $pV$ at a common $T$), use the limiting reagent, then compute the pressure of the gases left. A solid product such as $\ce{NH4Cl}$ contributes no pressure.

### Gas collected over water
$$p_{\text{dry}} = p_{\text{atm}} - p_{\ce{H2O}}$$
The aqueous tension $p_{\ce{H2O}}$ depends only on $T$. When a saturated moist gas is compressed with liquid water present, the dry gas follows Boyle's law but $p_{\ce{H2O}}$ stays at the vapour pressure.

### Common mistakes
- Using mass fractions for partial pressures.
- Adding pressures of gases from different vessels without allowing for the new volume.
- Forgetting the aqueous tension.
- Applying Boyle's law to water vapour in contact with liquid water.
- Using Dalton's law before accounting for a reaction between the gases.`,
  practice: [
    {
      key: "states-of-matter-gases-and-liquids-dalton-p1",
      subtopic: "partial-pressure-and-mole-fraction",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A cylinder contains equal masses of methane and oxygen at a total pressure of $6.0\ \text{bar}$. The partial pressure of oxygen is:`,
      options: [
        { id: "A", text: md`$2.0\ \text{bar}$` },
        { id: "B", text: md`$3.0\ \text{bar}$` },
        { id: "C", text: md`$4.0\ \text{bar}$` },
        { id: "D", text: md`$6.0\ \text{bar}$` },
      ],
      correct: "A",
      hints: [
        "Partial pressure follows the mole fraction, not the mass fraction.",
        md`For mass $m$ of each: $n(\ce{CH4}) = m/16$ and $n(\ce{O2}) = m/32$.`,
      ],
      solution: md`$n(\ce{CH4}) : n(\ce{O2}) = \dfrac{m}{16} : \dfrac{m}{32} = 2 : 1$, so $x(\ce{O2}) = \dfrac{1}{3}$.

$$p(\ce{O2}) = \tfrac{1}{3} \times 6.0 = 2.0\ \text{bar}.$$`,
      commonMistakes: [
        "Assuming equal masses means equal moles (3.0 bar).",
        md`Inverting the ratio and giving oxygen two-thirds of the pressure ($4.0\ \text{bar}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-dalton-p2",
      subtopic: "mixing-gases",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A $1.0\ \text{L}$ flask contains helium at $4.0\ \text{bar}$ and a $3.0\ \text{L}$ flask contains argon at $2.0\ \text{bar}$, both at the same temperature. The flasks are joined by a tube of negligible volume and the gases mix, with no change in temperature. What is the final total pressure?`,
      options: [
        { id: "A", text: md`$6.0\ \text{bar}$` },
        { id: "B", text: md`$3.0\ \text{bar}$` },
        { id: "C", text: md`$2.5\ \text{bar}$` },
        { id: "D", text: md`$1.5\ \text{bar}$` },
      ],
      correct: "C",
      hints: [
        md`Each gas spreads into the total volume of $4.0\ \text{L}$. Apply Boyle's law to each gas on its own.`,
        md`$p(\ce{He}) = \dfrac{4.0 \times 1.0}{4.0}$ and $p(\ce{Ar}) = \dfrac{2.0 \times 3.0}{4.0}$.`,
      ],
      solution: md`At constant temperature, apply Boyle's law to each gas as it expands into $V = 1.0 + 3.0 = 4.0\ \text{L}$:

$$p(\ce{He}) = \frac{4.0 \times 1.0}{4.0} = 1.0\ \text{bar}, \qquad p(\ce{Ar}) = \frac{2.0 \times 3.0}{4.0} = 1.5\ \text{bar}.$$

By Dalton's law, $p_{\text{total}} = 1.0 + 1.5 = 2.5\ \text{bar}$.`,
      commonMistakes: [
        md`Adding the original pressures ($6.0\ \text{bar}$), forgetting that each gas now occupies a larger volume.`,
        md`Averaging the two pressures ($3.0\ \text{bar}$) without weighting by volume.`,
        md`Giving only the partial pressure of argon ($1.5\ \text{bar}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-dalton-p3",
      subtopic: "aqueous-tension",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Zinc reacts with dilute hydrochloric acid, and $500\ \text{mL}$ of hydrogen is collected over water at $298\ \text{K}$. The atmospheric pressure is $760\ \text{mm Hg}$ and the aqueous tension at $298\ \text{K}$ is $24\ \text{mm Hg}$. The amount of hydrogen collected is closest to: (Take $R = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$.)`,
      options: [
        { id: "A", text: md`$0.0198\ \text{mol}$` },
        { id: "B", text: md`$0.0204\ \text{mol}$` },
        { id: "C", text: md`$0.0211\ \text{mol}$` },
        { id: "D", text: md`$0.236\ \text{mol}$` },
      ],
      correct: "A",
      hints: [
        "The gas in the jar is hydrogen plus water vapour. Only the hydrogen's partial pressure counts.",
        md`$p(\ce{H2}) = 760 - 24 = 736\ \text{mm Hg}$. Convert to atm and use $n = pV/RT$.`,
      ],
      solution: md`$$p(\ce{H2}) = 760 - 24 = 736\ \text{mm Hg} = \frac{736}{760}\ \text{atm} = 0.968\ \text{atm}.$$

$$n = \frac{pV}{RT} = \frac{0.968 \times 0.500}{0.0821 \times 298} = 0.0198\ \text{mol}.$$`,
      commonMistakes: [
        md`Not subtracting the aqueous tension ($0.0204\ \text{mol}$).`,
        md`Adding the aqueous tension instead of subtracting it ($0.0211\ \text{mol}$).`,
        md`Using the temperature in degrees Celsius ($25$) instead of kelvin ($0.236\ \text{mol}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-dalton-p4",
      subtopic: "mixing-gases",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 0.33,
      tolerance: 0.01,
      unit: "atm",
      stem: md`A $1.0\ \text{L}$ flask contains ammonia at $3.0\ \text{atm}$ and a $2.0\ \text{L}$ flask contains hydrogen chloride at $1.0\ \text{atm}$, both at the same temperature. The flasks are connected, and the gases react completely to form solid ammonium chloride of negligible volume. The temperature returns to its original value. Find the final pressure in the apparatus, in atm, correct to two decimal places.`,
      hints: [
        md`At a common temperature, the amount of each gas is proportional to $pV$. Compare $pV$ for $\ce{NH3}$ and $\ce{HCl}$.`,
        md`$\ce{NH3 + HCl -> NH4Cl(s)}$ is $1 : 1$. Find what is left over and spread it through the total volume of $3.0\ \text{L}$.`,
      ],
      solution: md`Since $n = pV/RT$ and $T$ is the same throughout, use $pV$ (in L atm) as a measure of amount:

- $\ce{NH3}$: $pV = 3.0 \times 1.0 = 3.0\ \text{L atm}$
- $\ce{HCl}$: $pV = 1.0 \times 2.0 = 2.0\ \text{L atm}$

The reaction $\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$ is $1 : 1$, so all the $\ce{HCl}$ is used and ammonia equivalent to $1.0\ \text{L atm}$ is left. The solid exerts no pressure. The remaining ammonia fills $1.0 + 2.0 = 3.0\ \text{L}$:

$$p = \frac{1.0\ \text{L atm}}{3.0\ \text{L}} = 0.33\ \text{atm}.$$`,
      commonMistakes: [
        md`Applying Dalton's law as if the gases did not react: $\dfrac{3.0 + 2.0}{3.0} = 1.67\ \text{atm}$.`,
        md`Comparing pressures instead of amounts: $3.0\ \text{atm}$ and $1.0\ \text{atm}$ do not give the mole ratio because the volumes differ.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-dalton-p5",
      subtopic: "partial-pressure-and-mole-fraction",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`A sample of natural gas contains only methane and ethane. Its average molar mass is $23\ \text{g mol}^{-1}$, and it is stored at $300\ \text{K}$ and a total pressure of $2.0\ \text{bar}$. Which of the following is/are correct? (Take $R = 0.0831\ \text{L bar K}^{-1}\,\text{mol}^{-1}$.)`,
      options: [
        { id: "A", text: md`The mole fraction of methane is $0.50$.` },
        { id: "B", text: md`The partial pressure of ethane is $1.0\ \text{bar}$.` },
        { id: "C", text: md`Methane makes up half of the mass of the mixture.` },
        { id: "D", text: md`The density of the mixture is about $1.84\ \text{g L}^{-1}$.` },
      ],
      correct: ["A", "B", "D"],
      hints: [
        md`Let the mole fraction of methane be $x$: $16x + 30(1 - x) = 23$.`,
        md`For the density, treat the mixture as one gas of molar mass $23\ \text{g mol}^{-1}$ in $\rho = pM/RT$.`,
      ],
      solution: md`**Mole fraction.** $16x + 30(1 - x) = 23 \Rightarrow 14x = 7 \Rightarrow x(\ce{CH4}) = 0.50$.

- **A — correct.** As just found.
- **B — correct.** $p(\ce{C2H6}) = x(\ce{C2H6})\,p_{\text{total}} = 0.50 \times 2.0 = 1.0\ \text{bar}$.
- **C — incorrect.** In 1 mol of mixture, methane has mass $0.50 \times 16 = 8\ \text{g}$ out of $23\ \text{g}$: a mass fraction of $0.35$, not $0.5$. Equal moles do not mean equal masses.
- **D — correct.** $\rho = \dfrac{pM_{\text{avg}}}{RT} = \dfrac{2.0 \times 23}{0.0831 \times 300} = 1.84\ \text{g L}^{-1}$.`,
      commonMistakes: [
        "Marking C by confusing mole fraction with mass fraction.",
        "Using the molar mass of one component instead of the average molar mass for the density.",
      ],
    },
  ],
};
