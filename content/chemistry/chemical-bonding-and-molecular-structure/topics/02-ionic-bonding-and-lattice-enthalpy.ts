import { md, type TopicContent } from "../../../types";

export const ionicBondingAndLatticeEnthalpy: TopicContent = {
  slug: "ionic-bonding-and-lattice-enthalpy",
  name: "Ionic bonding and lattice enthalpy",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Ionic Bonding: Formation of ionic bonds, factors affecting the formation of ionic bonds; calculation of lattice enthalpy",
    jee_advanced: "lattice enthalpy (listed under Chemical Thermodynamics)",
  },
  prerequisites: ["kossel-lewis-approach"],
  subtopics: [
    { slug: "energetics", name: "Energetics of ionic bond formation" },
    { slug: "lattice-enthalpy-factors", name: "Lattice enthalpy and the factors that decide it" },
    { slug: "born-haber", name: "The Born-Haber cycle" },
  ],
  objectives: [
    "Explain why forming gaseous ions from atoms is endothermic and how the lattice enthalpy makes ionic compounds stable.",
    "State the factors that favour the formation of an ionic bond.",
    "Compare lattice enthalpies of ionic solids using ionic charge and ionic size.",
    "Calculate a lattice enthalpy, or any one missing step, from a Born-Haber cycle.",
  ],
  misconceptions: [
    "Thinking that sodium gives its electron to chlorine because the process releases energy: in the gas phase, Na + Cl → Na⁺ + Cl⁻ needs about 147 kJ/mol; it is the lattice enthalpy that makes NaCl stable.",
    "Mixing up sign conventions: in NCERT, lattice enthalpy is the positive enthalpy needed to separate the solid into gaseous ions, so formation of the lattice from the ions releases the same amount.",
    "Using the full bond enthalpy of Cl₂ in a Born-Haber cycle for NaCl, when only half a mole of Cl₂ is atomised per mole of NaCl.",
    "Assuming that a larger ion gives a larger lattice enthalpy: lattice enthalpy decreases as the ions get bigger because their centres are further apart.",
  ],
  keyFormulas: [
    { latex: String.raw`\ce{MX(s) -> M+(g) + X-(g)}\quad \Delta_{\text{lattice}}H > 0`, description: "Definition of lattice enthalpy (NCERT sign convention): energy needed to separate one mole of the solid into gaseous ions" },
    { latex: String.raw`\Delta_{\text{lattice}}H \propto \frac{z_+\,z_-}{r_+ + r_-}`, description: "Lattice enthalpy grows with ionic charges and falls as the ions get larger" },
    { latex: String.raw`\Delta_f H = \Delta_{\text{sub}}H + \Delta_i H + \tfrac{1}{2}\Delta_{\text{bond}}H + \Delta_{\text{eg}}H - \Delta_{\text{lattice}}H`, description: "Born-Haber cycle for a 1:1 compound MX with X₂ diatomic (Hess's law)" },
  ],
  lesson: {
    title: "Ionic Bonding and Lattice Enthalpy",
    overview: md`The Kossel picture says that sodium gives an electron to chlorine. But removing an electron from sodium costs more energy than chlorine gives back when it takes the electron, so why does $\ce{NaCl}$ form at all? The answer is the **lattice enthalpy**: the large amount of energy released when gaseous ions pack together into a crystal. In this lesson you will see the energy accounting behind ionic bonding, learn which factors decide the size of the lattice enthalpy, and use the **Born-Haber cycle** to calculate it from measurable quantities.`,
    sections: [
      {
        kind: "concept",
        id: "energetics",
        title: "The energy cost of making ions",
        markdown: md`Forming the ions $\ce{Na+}$ and $\ce{Cl-}$ from gaseous atoms involves two steps:

$$\ce{Na(g) -> Na+(g) + e-} \qquad \Delta_i H = +496\ \text{kJ mol}^{-1}$$

$$\ce{Cl(g) + e- -> Cl-(g)} \qquad \Delta_{\text{eg}} H = -349\ \text{kJ mol}^{-1}$$

Adding them,

$$\ce{Na(g) + Cl(g) -> Na+(g) + Cl-(g)} \qquad \Delta H = +147\ \text{kJ mol}^{-1}.$$

So electron transfer between isolated gaseous atoms is **uphill**. Even for caesium, which has the lowest ionisation enthalpy of the stable elements ($376\ \text{kJ mol}^{-1}$), and chlorine, which has the most negative electron gain enthalpy ($-349\ \text{kJ mol}^{-1}$), the sum is still positive.

What pays the bill is the electrostatic attraction between the ions once they pack into a crystal, each ion surrounded by several ions of opposite charge. For $\ce{NaCl}$ this releases $788\ \text{kJ mol}^{-1}$, far more than the $147\ \text{kJ mol}^{-1}$ spent.

**Factors that favour the formation of an ionic bond**

1. **Low ionisation enthalpy** of the metal: the cation forms easily. This is why the alkali and alkaline earth metals form ionic compounds.
2. **Large negative electron gain enthalpy** of the non-metal: the anion forms easily, as for the halogens and oxygen.
3. **High lattice enthalpy** of the resulting solid: small, highly charged ions attract each other strongly.

The first two favour forming the ions; the third is usually the deciding factor.`,
      },
      {
        kind: "concept",
        id: "lattice-enthalpy",
        title: "Lattice enthalpy and what decides its size",
        markdown: md`The **lattice enthalpy** of an ionic solid is the enthalpy change when **one mole** of the solid is separated completely into its gaseous ions:

$$\ce{NaCl(s) -> Na+(g) + Cl-(g)} \qquad \Delta_{\text{lattice}} H = +788\ \text{kJ mol}^{-1}$$

With this (NCERT) definition the lattice enthalpy is always **positive**: work must be done to pull the ions apart. Formation of the lattice from gaseous ions releases the same amount, $-788\ \text{kJ mol}^{-1}$. Some books define "lattice energy" for the formation direction and give it a negative sign, so always read which definition a question uses.

Lattice enthalpy cannot be measured directly, but its size follows from Coulomb's law. The attraction between two ions of charges $z_+e$ and $z_-e$ whose centres are a distance $r_+ + r_-$ apart is proportional to $z_+z_-/(r_+ + r_-)$, so

$$\Delta_{\text{lattice}} H \propto \frac{z_+\,z_-}{r_+ + r_-}.$$

(The exact value also depends on the crystal structure, but within one structure type this proportionality decides the order.)

| Compound | Ions | $z_+z_-$ | Approximate $\Delta_{\text{lattice}}H$ / $\text{kJ mol}^{-1}$ |
|---|---|---|---|
| $\ce{NaI}$ | $\ce{Na+}$, $\ce{I-}$ | 1 | 705 |
| $\ce{KCl}$ | $\ce{K+}$, $\ce{Cl-}$ | 1 | 717 |
| $\ce{NaBr}$ | $\ce{Na+}$, $\ce{Br-}$ | 1 | 750 |
| $\ce{NaCl}$ | $\ce{Na+}$, $\ce{Cl-}$ | 1 | 788 |
| $\ce{NaF}$ | $\ce{Na+}$, $\ce{F-}$ | 1 | 925 |
| $\ce{CaO}$ | $\ce{Ca^2+}$, $\ce{O^2-}$ | 4 | 3400 |
| $\ce{MgO}$ | $\ce{Mg^2+}$, $\ce{O^2-}$ | 4 | 3850 |

Two trends stand out.

- **Charge dominates.** Doubling both charges multiplies $z_+z_-$ by 4. That is why $\ce{MgO}$ has roughly five times the lattice enthalpy of $\ce{NaCl}$, and why $\ce{MgO}$ melts at about 2850 °C while $\ce{NaCl}$ melts at 801 °C.
- **Size matters within a charge type.** Going from $\ce{F-}$ to $\ce{I-}$, or from $\ce{Na+}$ to $\ce{K+}$, the ions get bigger, the centres move apart, and the lattice enthalpy falls: $\ce{NaF > NaCl > NaBr > NaI}$ and $\ce{NaCl > KCl}$.`,
      },
      {
        kind: "concept",
        id: "born-haber-cycle",
        title: "The Born-Haber cycle",
        markdown: md`By **Hess's law**, the enthalpy change for forming $\ce{NaCl(s)}$ from its elements is the same whether the reaction happens directly or through a series of imaginary steps. The **Born-Haber cycle** uses the following route, every step of which can be measured except the last:

| Step | Process | Enthalpy change |
|---|---|---|
| 1 | $\ce{Na(s) -> Na(g)}$ | $\Delta_{\text{sub}}H$ (sublimation), positive |
| 2 | $\ce{1/2Cl2(g) -> Cl(g)}$ | $\tfrac12 \Delta_{\text{bond}}H$ (half the bond dissociation enthalpy), positive |
| 3 | $\ce{Na(g) -> Na+(g) + e-}$ | $\Delta_i H$ (ionisation), positive |
| 4 | $\ce{Cl(g) + e- -> Cl-(g)}$ | $\Delta_{\text{eg}}H$ (electron gain), negative for Cl |
| 5 | $\ce{Na+(g) + Cl-(g) -> NaCl(s)}$ | $-\Delta_{\text{lattice}}H$ (lattice formation), negative |

The direct route is the enthalpy of formation:

$$\ce{Na(s) + 1/2Cl2(g) -> NaCl(s)} \qquad \Delta_f H$$

Hess's law gives

$$\Delta_f H = \Delta_{\text{sub}}H + \tfrac12 \Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_{\text{lattice}}H,$$

which rearranges to the lattice enthalpy:

$$\Delta_{\text{lattice}}H = \Delta_{\text{sub}}H + \tfrac12 \Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_f H.$$

**Stoichiometry matters.** Each step must be written for the amounts in **one mole** of the compound. For $\ce{CaF2}$ you need the first **and** second ionisation enthalpies of Ca, the **full** bond enthalpy of $\ce{F2}$ (two F atoms), and **twice** the electron gain enthalpy of F. For $\ce{MgO}$ you need the second electron gain enthalpy of oxygen, which is strongly positive because the incoming electron is repelled by $\ce{O-}$.`,
      },
      {
        kind: "example",
        id: "example-nacl",
        title: "Worked example: the lattice enthalpy of sodium chloride",
        problem: md`Use the following data (all in $\text{kJ mol}^{-1}$) to calculate the lattice enthalpy of $\ce{NaCl}$:

- enthalpy of sublimation of Na: $+108.4$
- ionisation enthalpy of Na: $+496$
- bond dissociation enthalpy of $\ce{Cl2}$: $+242$
- electron gain enthalpy of Cl: $-348.6$
- enthalpy of formation of $\ce{NaCl(s)}$: $-411.2$`,
        solution: md`Only half a mole of $\ce{Cl2}$ is atomised per mole of $\ce{NaCl}$, so step 2 contributes $\tfrac12(242) = +121\ \text{kJ mol}^{-1}$.

$$\Delta_{\text{lattice}}H = \Delta_{\text{sub}}H + \tfrac12 \Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_f H$$

$$= 108.4 + 121 + 496 + (-348.6) - (-411.2)$$

$$= 725.4 - 348.6 + 411.2 = 788\ \text{kJ mol}^{-1}.$$

The lattice enthalpy of $\ce{NaCl}$ is $+788\ \text{kJ mol}^{-1}$. Read the other way, forming the crystal from gaseous ions releases $788\ \text{kJ mol}^{-1}$, which outweighs the $+147\ \text{kJ mol}^{-1}$ needed to make the ions from gaseous atoms.`,
      },
      {
        kind: "example",
        id: "example-caf2",
        title: "Worked example: a 1:2 compound, calcium fluoride",
        problem: md`Calculate the lattice enthalpy of $\ce{CaF2}$ from these data (in $\text{kJ mol}^{-1}$): $\Delta_{\text{sub}}H(\ce{Ca}) = +178$; first and second ionisation enthalpies of Ca $= +590$ and $+1145$; bond dissociation enthalpy of $\ce{F2} = +158$; electron gain enthalpy of F $= -328$; $\Delta_f H(\ce{CaF2}, s) = -1220$.`,
        solution: md`Write each step for one mole of $\ce{CaF2}$:

| Step | Enthalpy / $\text{kJ mol}^{-1}$ |
|---|---|
| $\ce{Ca(s) -> Ca(g)}$ | $+178$ |
| $\ce{Ca(g) -> Ca^2+(g) + 2e-}$ | $590 + 1145 = +1735$ |
| $\ce{F2(g) -> 2F(g)}$ | $+158$ (one whole mole of $\ce{F2}$) |
| $\ce{2F(g) + 2e- -> 2F-(g)}$ | $2(-328) = -656$ |

$$\Delta_{\text{lattice}}H = 178 + 1735 + 158 - 656 - (-1220) = 2635\ \text{kJ mol}^{-1}.$$

The lattice enthalpy of $\ce{CaF2}$ is about $+2635\ \text{kJ mol}^{-1}$, much larger than that of $\ce{NaF}$ (about 925) because the cation carries a $2+$ charge and there are three ions per formula unit.`,
      },
      {
        kind: "check",
        id: "check-definition",
        title: "Quick check",
        prompt: md`Which equation describes the process whose enthalpy change is the lattice enthalpy of sodium chloride, as defined in NCERT?`,
        options: [
          { id: "A", text: md`$\ce{Na(s) + 1/2Cl2(g) -> NaCl(s)}$` },
          { id: "B", text: md`$\ce{NaCl(s) -> Na(g) + Cl(g)}$` },
          { id: "C", text: md`$\ce{NaCl(s) -> Na+(g) + Cl-(g)}$` },
          { id: "D", text: md`$\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$` },
        ],
        correctOptionId: "C",
        explanation: md`Lattice enthalpy is the energy needed to separate one mole of the solid into its **gaseous ions**, option C. Option A is the enthalpy of formation, B is atomisation into neutral atoms, and D is the enthalpy of solution (lattice enthalpy plus the hydration enthalpies of the ions).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Making gaseous ions from gaseous atoms is endothermic ($+147\ \text{kJ mol}^{-1}$ for $\ce{Na+}$ and $\ce{Cl-}$). The lattice enthalpy released when the ions form a crystal makes ionic compounds stable.
- An ionic bond is favoured by a **low ionisation enthalpy** of the metal, a **large negative electron gain enthalpy** of the non-metal and a **high lattice enthalpy**.
- **Lattice enthalpy** (NCERT): $\ce{MX(s) -> M+(g) + X-(g)}$, always positive; lattice formation releases the same amount.
- $\Delta_{\text{lattice}}H \propto z_+z_-/(r_+ + r_-)$: higher charges and smaller ions give larger values. $\ce{MgO > CaO > NaF > NaCl > KCl}$.
- **Born-Haber cycle:** $\Delta_{\text{lattice}}H = \Delta_{\text{sub}}H + \tfrac12\Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_f H$ for $\ce{MX}$. Scale each step to one mole of the compound (both ionisation enthalpies for $\ce{M^2+}$, the full bond enthalpy and twice $\Delta_{\text{eg}}H$ for $\ce{MX2}$).`,
      },
    ],
  },
  notes: md`## Ionic bonding and lattice enthalpy

### Why ionic compounds form
For $\ce{Na(g) + Cl(g) -> Na+(g) + Cl-(g)}$: $\Delta H = 496 - 349 = +147\ \text{kJ mol}^{-1}$, so making the ions is uphill. The **lattice enthalpy** released when the ions pack into a crystal ($788\ \text{kJ mol}^{-1}$ for $\ce{NaCl}$) more than repays it.

**Ionic bond formation is favoured by:**
1. low ionisation enthalpy of the metal;
2. large negative electron gain enthalpy of the non-metal;
3. high lattice enthalpy of the solid (small, highly charged ions).

### Lattice enthalpy
**Definition (NCERT):** enthalpy needed to separate one mole of a solid ionic compound completely into its gaseous ions.
$$\ce{NaCl(s) -> Na+(g) + Cl-(g)} \qquad \Delta_{\text{lattice}}H = +788\ \text{kJ mol}^{-1}$$
Always positive with this definition; forming the lattice releases the same amount. Some books use the opposite sign ("lattice energy released"), so check the definition in each question.

**Size:** $\Delta_{\text{lattice}}H \propto \dfrac{z_+ z_-}{r_+ + r_-}$
- Charge effect dominates: $\ce{MgO}$ (about 3850) $\gg$ $\ce{NaCl}$ (788).
- Size effect within one charge type: $\ce{NaF > NaCl > NaBr > NaI}$; $\ce{LiF > NaF > KF}$; $\ce{MgO > CaO}$.
- Higher lattice enthalpy usually means a higher melting point and greater hardness.

### Born-Haber cycle (Hess's law)
For $\ce{MX}$:
$$\Delta_f H = \Delta_{\text{sub}}H(\ce{M}) + \tfrac12\Delta_{\text{bond}}H(\ce{X2}) + \Delta_i H(\ce{M}) + \Delta_{\text{eg}}H(\ce{X}) - \Delta_{\text{lattice}}H$$
so
$$\Delta_{\text{lattice}}H = \Delta_{\text{sub}}H + \tfrac12\Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_f H$$

**Scaling for other formulas:**
- $\ce{M^2+}$: add $\Delta_{i1}H + \Delta_{i2}H$.
- $\ce{MX2}$: full $\Delta_{\text{bond}}H(\ce{X2})$ and $2\Delta_{\text{eg}}H$.
- $\ce{O^2-}$: $\Delta_{\text{eg1}}H$ is negative ($-141$), but $\Delta_{\text{eg2}}H$ is strongly positive (about $+800$) because the electron is added to a negative ion.

### Common mistakes
- Using the whole bond enthalpy of $\ce{Cl2}$ for $\ce{NaCl}$ instead of half.
- Dropping the minus sign when subtracting a negative $\Delta_f H$.
- Forgetting the second ionisation enthalpy for $\ce{Mg^2+}$ or $\ce{Ca^2+}$.
- Saying a larger ion gives a larger lattice enthalpy.`,
  practice: [
    {
      key: "chemical-bonding-and-molecular-structure-lattice-p1",
      subtopic: "energetics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A metal M combines with a non-metal X. Which combination of properties most favours the formation of an ionic compound between them?`,
      options: [
        { id: "A", text: "High ionisation enthalpy of M, large negative electron gain enthalpy of X, low lattice enthalpy of the compound" },
        { id: "B", text: "Low ionisation enthalpy of M, large negative electron gain enthalpy of X, high lattice enthalpy of the compound" },
        { id: "C", text: "Low ionisation enthalpy of M, positive electron gain enthalpy of X, low lattice enthalpy of the compound" },
        { id: "D", text: "High ionisation enthalpy of M, positive electron gain enthalpy of X, high lattice enthalpy of the compound" },
      ],
      correct: "B",
      hints: [
        "Think about each step in turn: making the cation, making the anion, and packing the ions into a crystal.",
        "Each step should be as easy (low energy cost) or as rewarding (large energy release) as possible.",
      ],
      solution: md`- The cation forms most easily when the metal has a **low ionisation enthalpy**.
- The anion forms most easily when the non-metal has a **large negative electron gain enthalpy** (energy released when it accepts an electron).
- The compound is most stable when a large amount of energy is released as the ions pack together, i.e. a **high lattice enthalpy**.

Only option B has all three favourable properties.`,
      commonMistakes: [
        "Thinking a low lattice enthalpy helps because the lattice is \"easier to form\": a high lattice enthalpy means more energy is released on forming the lattice, which stabilises the compound.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-lattice-p2",
      subtopic: "lattice-enthalpy-factors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`All four of the following compounds have the rock-salt structure. Which order of lattice enthalpy is correct?`,
      options: [
        { id: "A", text: md`$\ce{KCl > NaCl > CaO > MgO}$` },
        { id: "B", text: md`$\ce{MgO > NaCl > CaO > KCl}$` },
        { id: "C", text: md`$\ce{MgO > CaO > NaCl > KCl}$` },
        { id: "D", text: md`$\ce{CaO > MgO > KCl > NaCl}$` },
      ],
      correct: "C",
      hints: [
        md`Lattice enthalpy $\propto z_+z_-/(r_+ + r_-)$. Which compounds have doubly charged ions?`,
        md`Within each charge type, the smaller cation ($\ce{Mg^2+}$ versus $\ce{Ca^2+}$, $\ce{Na+}$ versus $\ce{K+}$) gives the larger value.`,
      ],
      solution: md`**Charge first.** $\ce{MgO}$ and $\ce{CaO}$ contain $2+$ and $2-$ ions ($z_+z_- = 4$), while $\ce{NaCl}$ and $\ce{KCl}$ contain $1+$ and $1-$ ions ($z_+z_- = 1$). So both oxides come first.

**Then size.** $\ce{Mg^2+}$ is smaller than $\ce{Ca^2+}$, so $\ce{MgO > CaO}$. $\ce{Na+}$ is smaller than $\ce{K+}$, so $\ce{NaCl > KCl}$.

$$\ce{MgO}\ (\approx 3850) > \ce{CaO}\ (\approx 3400) > \ce{NaCl}\ (788) > \ce{KCl}\ (717)\ \text{kJ mol}^{-1}$$`,
      commonMistakes: [
        "Reversing the size effect (option D): larger ions sit further apart and attract each other less.",
        "Ranking by size alone and ignoring the much larger effect of ionic charge (option B).",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-lattice-p3",
      subtopic: "born-haber",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "kJ/mol",
      stem: md`Use the following data (all in $\text{kJ mol}^{-1}$) to calculate the lattice enthalpy of potassium chloride, defined as the enthalpy change for $\ce{KCl(s) -> K+(g) + Cl-(g)}$. Give your answer in $\text{kJ mol}^{-1}$, to the nearest integer.

- enthalpy of sublimation of K: $+89$
- first ionisation enthalpy of K: $+419$
- bond dissociation enthalpy of $\ce{Cl2}$: $+242$
- electron gain enthalpy of Cl: $-349$
- enthalpy of formation of $\ce{KCl(s)}$: $-437$`,
      answer: 717,
      hints: [
        "Write the Born-Haber cycle for one mole of KCl. How much Cl₂ must be atomised?",
        md`$\Delta_{\text{lattice}}H = \Delta_{\text{sub}}H + \tfrac12\Delta_{\text{bond}}H + \Delta_i H + \Delta_{\text{eg}}H - \Delta_f H$.`,
      ],
      solution: md`One mole of $\ce{KCl}$ needs half a mole of $\ce{Cl2}$, so the atomisation step contributes $\tfrac12(242) = 121\ \text{kJ mol}^{-1}$.

$$\Delta_{\text{lattice}}H = 89 + 121 + 419 + (-349) - (-437) = 717\ \text{kJ mol}^{-1}.$$

**Answer: 717.** This is less than the value for $\ce{NaCl}$ (788) because $\ce{K+}$ is larger than $\ce{Na+}$.`,
      commonMistakes: [
        md`Using the full bond enthalpy (242), which gives $838\ \text{kJ mol}^{-1}$.`,
        md`Adding $\Delta_f H$ instead of subtracting it, which gives $-157\ \text{kJ mol}^{-1}$.`,
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-lattice-p4",
      subtopic: "energetics",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Making $\ce{Mg^2+(g)}$ requires the second ionisation enthalpy of magnesium ($+1451\ \text{kJ mol}^{-1}$), and making $\ce{O^2-(g)}$ from $\ce{O-(g)}$ is strongly endothermic. Magnesium oxide is nevertheless the ionic solid $\ce{Mg^2+O^2-}$, not $\ce{Mg+O-}$. Which statement best explains this?`,
      options: [
        { id: "A", text: "The second ionisation enthalpy of magnesium is smaller than its first, so Mg²⁺ forms easily." },
        { id: "B", text: "Adding a second electron to O⁻ releases energy, which pays for the second ionisation of Mg." },
        { id: "C", text: "The lattice of doubly charged ions has a lattice enthalpy roughly four times larger, which more than repays the extra energy needed to make the ions." },
        { id: "D", text: "Magnesium oxide is covalent, so the energies needed to form ions do not apply to it." },
      ],
      correct: "C",
      hints: [
        md`Lattice enthalpy is proportional to $z_+z_-/(r_+ + r_-)$. How does $z_+z_-$ compare for $\ce{Mg+O-}$ and $\ce{Mg^2+O^2-}$?`,
        "Compare the extra energy spent on the ions with the extra energy released by the lattice.",
      ],
      solution: md`Going from $\ce{Mg+O-}$ to $\ce{Mg^2+O^2-}$ costs extra energy: the second ionisation enthalpy of Mg (+1451) and the endothermic second electron gain of O (about +800). But $z_+z_-$ rises from 1 to 4, and the doubly charged ions are also smaller, so the lattice enthalpy rises to about $3850\ \text{kJ mol}^{-1}$. This extra lattice energy more than repays the cost, so $\ce{Mg^2+O^2-}$ is the stable solid. Option C.

The other options are false: the second ionisation enthalpy is always larger than the first (A); adding an electron to $\ce{O-}$ absorbs energy (B); and $\ce{MgO}$ is a typical ionic solid (D).`,
      commonMistakes: [
        "Choosing B: the first electron gain enthalpy of oxygen is negative, but the second is strongly positive because the electron is repelled by the negative ion.",
      ],
    },
    {
      key: "chemical-bonding-and-molecular-structure-lattice-p5",
      subtopic: "born-haber",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "kJ/mol",
      stem: md`Use a Born-Haber cycle and the data below (all in $\text{kJ mol}^{-1}$) to find the **second** electron gain enthalpy of oxygen, $\ce{O-(g) + e- -> O^2-(g)}$. Give your answer in $\text{kJ mol}^{-1}$, with its sign, to the nearest integer.

- enthalpy of sublimation of Mg: $+148$
- first and second ionisation enthalpies of Mg: $+738$ and $+1451$
- bond dissociation enthalpy of $\ce{O2}$: $+498$
- first electron gain enthalpy of O: $-141$
- lattice enthalpy of $\ce{MgO}$, for $\ce{MgO(s) -> Mg^2+(g) + O^2-(g)}$: $+3850$
- enthalpy of formation of $\ce{MgO(s)}$: $-602$`,
      answer: 803,
      hints: [
        md`For one mole of $\ce{MgO}$ you atomise half a mole of $\ce{O2}$, and Mg must lose two electrons.`,
        md`$\Delta_f H = \Delta_{\text{sub}}H + \Delta_{i1}H + \Delta_{i2}H + \tfrac12\Delta_{\text{bond}}H + \Delta_{\text{eg1}}H + \Delta_{\text{eg2}}H - \Delta_{\text{lattice}}H$. Solve for $\Delta_{\text{eg2}}H$.`,
      ],
      solution: md`Hess's law for one mole of $\ce{MgO}$:

$$\Delta_f H = \Delta_{\text{sub}}H + \Delta_{i1}H + \Delta_{i2}H + \tfrac12\Delta_{\text{bond}}H + \Delta_{\text{eg1}}H + \Delta_{\text{eg2}}H - \Delta_{\text{lattice}}H$$

Substitute ($\tfrac12 \times 498 = 249$):

$$-602 = 148 + 738 + 1451 + 249 + (-141) + \Delta_{\text{eg2}}H - 3850$$

The known terms on the right add to $148 + 738 + 1451 + 249 - 141 - 3850 = -1405$, so

$$\Delta_{\text{eg2}}H = -602 - (-1405) = +803\ \text{kJ mol}^{-1}.$$

**Answer: +803.** The positive value shows that forcing a second electron onto the negative $\ce{O-}$ ion costs a great deal of energy; the $\ce{O^2-}$ ion exists in $\ce{MgO}$ only because of the very large lattice enthalpy.`,
      commonMistakes: [
        md`Using the full bond enthalpy of $\ce{O2}$ (498 instead of 249), which gives $+554$.`,
        md`Treating the lattice enthalpy as if it were released on separating the ions, i.e. adding $+3850$ instead of subtracting, which gives a hugely negative result.`,
      ],
    },
  ],
};
