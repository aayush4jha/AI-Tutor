import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;
const P = "classification-of-elements-and-periodicity";

export const chapterTest: TestContent = {
  slug: `${P}-chapter-test`,
  title: "Chapter Test: Classification of Elements and Periodicity in Properties",
  description: md`A 60-minute timed test covering all seven topics of the chapter: the periodic law, the blocks, radii, ionisation and electron gain enthalpies, electronegativity, and valence and reactivity. It follows the JEE Main format and ends with a short JEE Advanced-style section.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out, the test is submitted with the answers saved so far.
- Use the data given in each question. Take $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$ where needed.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number, rounded as the question asks. Answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the scheme in each year's paper, so it can change.

Wrong answers cost marks in every section, so skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: `${P}-ct-q1`,
          topic: "modern-periodic-law",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Mendeleev left a gap below silicon for an element he called "eka-silicon" and predicted its properties. Which element was later found to fill that gap?`,
          options: [
            { id: "A", text: "Gallium" },
            { id: "B", text: "Germanium" },
            { id: "C", text: "Scandium" },
            { id: "D", text: "Tin" },
          ],
          correct: "B",
          hints: [
            "Eka- means \"one below\". Which element lies directly below silicon in group 14?",
            "Gallium was eka-aluminium.",
          ],
          solution: md`"Eka-silicon" means the element one place below silicon in its group. It was discovered in 1886 as **germanium**, with an atomic mass (72.6) and density ($5.3\ \text{g cm}^{-3}$) very close to Mendeleev's predictions (72 and $5.5\ \text{g cm}^{-3}$), and an oxide of formula $\ce{GeO2}$ as he predicted.

Gallium was eka-aluminium and scandium was eka-boron. Tin was already known in 1869.`,
          commonMistakes: ["Choosing gallium, the other famous prediction, which was eka-aluminium."],
        },
        {
          key: `${P}-ct-q2`,
          topic: "modern-periodic-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Element 117 (tennessine) was known by an IUPAC systematic name before its permanent name was approved. What was that name, and where is the element placed in the long form of the periodic table?`,
          options: [
            { id: "A", text: "Ununseptium; period 7, group 17" },
            { id: "B", text: "Ununseptium; period 7, group 7" },
            { id: "C", text: "Ununseptium; period 8, group 17" },
            { id: "D", text: "Unnilseptium; period 7, group 17" },
          ],
          correct: "A",
          hints: [
            "Read the digits 1, 1, 7 and use the roots un, un, sept.",
            md`Element 118 completes period 7 as a noble gas. Element 117 is one place before it.`,
          ],
          solution: md`**Name.** The digits 1, 1, 7 give un + un + sept + ium $=$ **ununseptium** (Uus). Unnilseptium would be element 107.

**Position.** Element 118 ($[\text{Rn}]\,5f^{14}6d^{10}7s^2 7p^6$) completes period 7 in group 18. Element 117 has one electron fewer:

$$[\text{Rn}]\,5f^{14}6d^{10}7s^2 7p^5.$$

Period 7 (valence shell $n = 7$), p-block, group $10 + (2 + 5) = 17$. It is the heaviest halogen, below astatine.`,
          commonMistakes: [
            "Choosing group 7 by forgetting the +10 for the p-block.",
            "Choosing unnilseptium by reading the digits as 1, 0, 7.",
          ],
        },
        {
          key: `${P}-ct-q3`,
          topic: "s-p-d-f-blocks",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A period-4 element M forms the ion $\ce{M^3+}$ with the configuration $[\text{Ar}]\,3d^3$. In which group of the periodic table is M placed?`,
          options: [
            { id: "A", text: "Group 3" },
            { id: "B", text: "Group 5" },
            { id: "C", text: "Group 6" },
            { id: "D", text: "Group 9" },
          ],
          correct: "C",
          hints: [
            md`$\ce{M^3+}$ has $18 + 3 = 21$ electrons. How many does M have?`,
            md`Write the ground-state configuration of M, remembering the exceptional half-filled $3d$ subshell.`,
          ],
          solution: md`M has $21 + 3 = 24$ electrons, so $Z = 24$: chromium. Its ground state is the exceptional

$$[\text{Ar}]\,3d^5 4s^1,$$

with a half-filled $3d$ subshell. It loses the $4s$ electron and two $3d$ electrons to form $\ce{Cr^3+}$, $[\text{Ar}]\,3d^3$.

Group $= 5\ (3d) + 1\ (4s) = 6$. Chromium is in group 6 of the d-block.`,
          commonMistakes: [
            "Choosing group 3 because the ion carries a 3+ charge.",
            md`Choosing group 5 by adding three electrons back as $3d^3 4s^2$, which is vanadium with only 23 electrons.`,
          ],
        },
        {
          key: `${P}-ct-q4`,
          topic: "atomic-and-ionic-radii",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`Which of the following ions has the largest radius?`,
          options: [
            { id: "A", text: md`$\ce{Sr^2+}$` },
            { id: "B", text: md`$\ce{Rb+}$` },
            { id: "C", text: md`$\ce{Br-}$` },
            { id: "D", text: md`$\ce{Se^2-}$` },
          ],
          correct: "D",
          hints: [
            "Count the electrons in each ion.",
            "For isoelectronic species, the one with the fewest protons is the largest.",
          ],
          solution: md`Each ion has 36 electrons (the krypton configuration):

| Ion | $\ce{Se^2-}$ | $\ce{Br-}$ | $\ce{Rb+}$ | $\ce{Sr^2+}$ |
|---|---|---|---|---|
| Protons | 34 | 35 | 37 | 38 |

The same number of electrons is held by the fewest protons in $\ce{Se^2-}$, so it is the largest:

$$\ce{Se^2-} > \ce{Br-} > \ce{Rb+} > \ce{Sr^2+}.$$`,
          commonMistakes: ["Choosing Sr²⁺ because strontium is the heaviest atom of the four."],
        },
        {
          key: `${P}-ct-q5`,
          topic: "atomic-and-ionic-radii",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`Which pair of elements has almost identical atomic radii as a result of the lanthanoid contraction?`,
          options: [
            { id: "A", text: "Ti and Zr" },
            { id: "B", text: "Sc and Y" },
            { id: "C", text: "Zr and Hf" },
            { id: "D", text: "Cr and Mo" },
          ],
          correct: "C",
          hints: [
            "The lanthanoids come between which two transition series?",
            "Look for a pair of the same group in which one element follows the lanthanoids.",
          ],
          solution: md`The 14 lanthanoids (Ce to Lu) lie between La and Hf in period 6. Their $4f$ electrons shield the outer electrons very poorly, so the radius shrinks steadily across the series. By the time hafnium is reached, the expected increase from adding a shell has been cancelled, and

$$r(\text{Zr}) = 160\ \text{pm} \approx r(\text{Hf}) = 159\ \text{pm}.$$

The other pairs are from periods 4 and 5, with no lanthanoids between them, so the lower element is clearly larger: Ti 147 pm and Zr 160 pm, for example.`,
          commonMistakes: ["Choosing Ti and Zr, which are in the same group but are separated by an ordinary period, not by the lanthanoids."],
        },
        {
          key: `${P}-ct-q6`,
          topic: "ionisation-enthalpy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The first four successive ionisation enthalpies of an element X are $578$, $1817$, $2745$ and $11577\ \text{kJ mol}^{-1}$. What is the most likely formula of its chloride?`,
          options: [
            { id: "A", text: md`$\ce{XCl}$` },
            { id: "B", text: md`$\ce{XCl2}$` },
            { id: "C", text: md`$\ce{XCl3}$` },
            { id: "D", text: md`$\ce{XCl4}$` },
          ],
          correct: "C",
          hints: [
            "Find the step at which the ionisation enthalpy rises far more than at the other steps, both as a ratio and as a difference.",
            "The number of electrons removed before the jump is the number of valence electrons.",
          ],
          solution: md`Ratios of consecutive values:

$$\frac{1817}{578} \approx 3.1, \qquad \frac{2745}{1817} \approx 1.5, \qquad \frac{11577}{2745} \approx 4.2.$$

In absolute terms the steps are $1239$, $928$ and $8832\ \text{kJ mol}^{-1}$: the third step is about seven to ten times larger than the others, and it has the largest ratio as well. So the steep rise comes **after the third** electron: the fourth has to come from the noble-gas core. X has three valence electrons (group 13), shows valence 3 and forms $\ce{XCl3}$. The data are those of aluminium.`,
          commonMistakes: ["Choosing XCl by taking the first step (×3.1) as the big jump. Compare all the steps: the jump into the core is the largest one."],
        },
        {
          key: `${P}-ct-q7`,
          topic: "ionisation-enthalpy",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Which of the following is the correct order of **first** ionisation enthalpy for Na, Mg, Al and Si?`,
          options: [
            { id: "A", text: "Na < Mg < Al < Si" },
            { id: "B", text: "Na < Al < Mg < Si" },
            { id: "C", text: "Al < Na < Mg < Si" },
            { id: "D", text: "Na < Al < Si < Mg" },
          ],
          correct: "B",
          hints: [
            "The general trend across period 3 is an increase. Where is the first dip?",
            md`Mg is $3s^2$; Al loses a $3p$ electron.`,
          ],
          solution: md`Values ($\text{kJ mol}^{-1}$): Na 496, Mg 737, Al 577, Si 786.

- Na is lowest: a single $3s$ electron outside a neon core, with the lowest $Z_{\text{eff}}$.
- Al is **below** Mg: aluminium loses a $3p$ electron, which penetrates less and is partly shielded by the $3s^2$ pair, whereas magnesium must lose an electron from its filled $3s$ subshell.
- Si is highest: its $3p$ electron feels a higher $Z_{\text{eff}}$.

$$\text{Na} < \text{Al} < \text{Mg} < \text{Si}.$$`,
          commonMistakes: [
            "Choosing A by ignoring the s-to-p dip between Mg and Al.",
            "Choosing D by overestimating the stability of the filled 3s² subshell; Si's value is still higher.",
          ],
        },
        {
          key: `${P}-ct-q8`,
          topic: "electron-gain-enthalpy",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The electron gain enthalpies of F, Cl, Br and I are $-328$, $-349$, $-325$ and $-295\ \text{kJ mol}^{-1}$. Arrange the gaseous halide ions in decreasing order of the energy needed to remove one electron from each, $\ce{X-(g) -> X(g) + e-}$.`,
          options: [
            { id: "A", text: md`$\ce{F-} > \ce{Cl-} > \ce{Br-} > \ce{I-}$` },
            { id: "B", text: md`$\ce{Cl-} > \ce{F-} > \ce{Br-} > \ce{I-}$` },
            { id: "C", text: md`$\ce{I-} > \ce{Br-} > \ce{Cl-} > \ce{F-}$` },
            { id: "D", text: md`$\ce{Cl-} > \ce{Br-} > \ce{F-} > \ce{I-}$` },
          ],
          correct: "B",
          hints: [
            "Removing an electron from X⁻ is the reverse of electron gain.",
            md`So $\Delta H = -\Delta_{eg}H$. The ion whose atom released the most energy on gaining the electron needs the most energy to lose it.`,
          ],
          solution: md`$\ce{X-(g) -> X(g) + e-}$ is the reverse of $\ce{X(g) + e- -> X-(g)}$, so its $\Delta H = -\Delta_{eg}H$:

| Ion | $\ce{F-}$ | $\ce{Cl-}$ | $\ce{Br-}$ | $\ce{I-}$ |
|---|---|---|---|---|
| Energy to remove $e^-$ ($\text{kJ mol}^{-1}$) | 328 | 349 | 325 | 295 |

$$\ce{Cl-} > \ce{F-} > \ce{Br-} > \ce{I-}.$$

The order simply mirrors the electron gain enthalpies, including the chlorine anomaly.`,
          commonMistakes: [
            "Choosing A by assuming the smallest ion holds its electron most tightly, forgetting the F/Cl anomaly.",
            "Choosing C by reversing the order, as if a more negative ΔegH made the electron easier to remove.",
          ],
        },
        {
          key: `${P}-ct-q9`,
          topic: "electronegativity",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`In which of the following compounds does the bond have the greatest ionic character?`,
          options: [
            { id: "A", text: "LiF" },
            { id: "B", text: "CsF" },
            { id: "C", text: "CsI" },
            { id: "D", text: "LiI" },
          ],
          correct: "B",
          hints: [
            "Ionic character grows with the electronegativity difference between the two atoms.",
            "Which alkali metal is least electronegative, and which halogen is most electronegative?",
          ],
          solution: md`Pauling electronegativities: Cs 0.7, Li 1.0, F 4.0, I 2.5.

| Compound | $\Delta\chi$ |
|---|---|
| LiF | 3.0 |
| CsF | 3.3 |
| CsI | 1.8 |
| LiI | 1.5 |

The largest difference, and so the most ionic bond, is in **CsF**: it combines the least electronegative common metal with the most electronegative element.`,
          commonMistakes: ["Choosing LiF because it is the classic ionic compound. Cs is less electronegative than Li, so CsF has the larger Δχ."],
        },
        {
          key: `${P}-ct-q10`,
          topic: "valence-oxidation-states-and-reactivity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Element X has atomic number 34. What are the formulae of its simple hydride and of its highest oxide?`,
          options: [
            { id: "A", text: md`$\ce{H2X}$ and $\ce{XO3}$` },
            { id: "B", text: md`$\ce{XH3}$ and $\ce{X2O5}$` },
            { id: "C", text: md`$\ce{H2X}$ and $\ce{XO2}$` },
            { id: "D", text: md`$\ce{XH4}$ and $\ce{XO2}$` },
          ],
          correct: "A",
          hints: [
            md`Write the configuration $[\text{Ar}]\,3d^{10}4s^2 4p^?$ and find the group.`,
            "Towards hydrogen the valence is 8 minus the valence electrons; in the highest oxide all valence electrons are used.",
          ],
          solution: md`$Z = 34$: $[\text{Ar}]\,3d^{10}4s^2 4p^4$, period 4, group $10 + 6 = 16$ (selenium).

- **Hydride:** X needs two more electrons to complete its octet, so its valence towards hydrogen is $8 - 6 = 2$: $\ce{H2X}$ ($\ce{H2Se}$), like $\ce{H2O}$ and $\ce{H2S}$.
- **Highest oxide:** using all six valence electrons gives oxidation state $+6$ $(= 16 - 10)$, so the oxide is $\ce{XO3}$ ($\ce{SeO3}$), like $\ce{SO3}$.

$\ce{SeO2}$ also exists, but with Se in the $+4$ state it is not the highest oxide.`,
          commonMistakes: [
            "Choosing C: SeO₂ is a real oxide, but the question asks for the highest one.",
            "Choosing B by treating the element as a member of group 15.",
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter the numerical answer, rounded as the question asks. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: `${P}-ct-q11`,
          topic: "modern-periodic-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          stem: md`The frequency of the $K\alpha$ X-ray line of an element is $9$ times that of the $K\alpha$ line of sodium ($Z = 11$). Using Moseley's law $\sqrt{\nu} = a(Z - 1)$, find the atomic number of the element.`,
          answer: 31,
          hints: [
            md`Take the square root of the frequency ratio: $\sqrt{9} = 3$.`,
            md`$(Z - 1) = 3 \times (11 - 1)$.`,
          ],
          solution: md`From Moseley's law,

$$\frac{\nu_X}{\nu_{\text{Na}}} = \left(\frac{Z - 1}{11 - 1}\right)^2 = 9 \quad\Rightarrow\quad \frac{Z - 1}{10} = 3 \quad\Rightarrow\quad Z = 31.$$

The element is gallium.`,
          commonMistakes: [
            md`Writing $Z - 1 = 9 \times 10$ and getting $Z = 91$, forgetting the square.`,
            md`Using $Z$ instead of $Z - 1$: $Z = 3 \times 11 = 33$.`,
          ],
        },
        {
          key: `${P}-ct-q12`,
          topic: "s-p-d-f-blocks",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "integer",
          stem: md`How many unpaired electrons does the ground-state atom of the period-4, group-6 element have?`,
          answer: 6,
          hints: [
            md`Group 6 in the d-block means $(n-1)d + ns = 6$. Which element is it?`,
            md`Remember its exceptional configuration, $3d^5 4s^1$.`,
          ],
          solution: md`The period-4, group-6 element is chromium ($Z = 24$), with the exceptional configuration

$$[\text{Ar}]\,3d^5\,4s^1.$$

Each of the five $3d$ orbitals holds one electron, and the $4s$ orbital holds one more, so there are $5 + 1 = 6$ unpaired electrons. This half-filled arrangement, with its large exchange energy, is the reason for the exception.`,
          commonMistakes: [md`Using the Aufbau prediction $3d^4 4s^2$ and getting 4.`],
        },
        {
          key: `${P}-ct-q13`,
          topic: "ionisation-enthalpy",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 230,
          tolerance: 1.2,
          unit: "nm",
          stem: md`The first ionisation enthalpy of lithium is $520\ \text{kJ mol}^{-1}$. What is the longest wavelength of light, in nm, that can ionise a single gaseous lithium atom? Use $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m s}^{-1}$ and $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$, and give the answer to the nearest integer.`,
          hints: [
            "Convert the molar ionisation enthalpy to the energy needed per atom.",
            md`The longest wavelength corresponds to the minimum photon energy: $\lambda = hc/E$.`,
          ],
          solution: md`**Energy per atom:**

$$E = \frac{520 \times 10^3\ \text{J mol}^{-1}}{6.022 \times 10^{23}\ \text{mol}^{-1}} = 8.635 \times 10^{-19}\ \text{J}.$$

**Wavelength:** the photon must carry at least this energy, so the longest wavelength is

$$\lambda = \frac{hc}{E} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{8.635 \times 10^{-19}} = 2.302 \times 10^{-7}\ \text{m} \approx 230\ \text{nm}.$$

This lies in the ultraviolet. Any longer wavelength carries too little energy per photon to ionise the atom.`,
          commonMistakes: [
            "Forgetting to convert kJ to J, which gives an answer 1000 times too large.",
            "Using the energy per mole as the energy of one photon, without dividing by Avogadro's number.",
          ],
        },
        {
          key: `${P}-ct-q14`,
          topic: "electron-gain-enthalpy",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 63.9,
          tolerance: 0.3,
          unit: "kJ",
          stem: md`For oxygen, the first electron gain enthalpy is $-141\ \text{kJ mol}^{-1}$ and the second is $+780\ \text{kJ mol}^{-1}$. How much energy, in kJ, must be **absorbed** to convert $1.6\ \text{g}$ of gaseous oxygen **atoms** into gaseous $\ce{O^2-}$ ions? Take the molar mass of O as $16\ \text{g mol}^{-1}$ and give the answer to one decimal place.`,
          hints: [
            md`Add the two steps: $\ce{O -> O-}$ and $\ce{O- -> O^2-}$. Keep the signs.`,
            md`Net $\Delta H = -141 + 780$ per mole; multiply by the moles of O atoms.`,
          ],
          solution: md`**Per mole of O atoms:**

$$\ce{O(g) + e- -> O-(g)} \quad -141\ \text{kJ mol}^{-1}$$

$$\ce{O-(g) + e- -> O^2-(g)} \quad +780\ \text{kJ mol}^{-1}$$

$$\Delta H = -141 + 780 = +639\ \text{kJ mol}^{-1}.$$

**Amount:** $n = 1.6/16 = 0.10\ \text{mol}$ of O atoms.

**Energy absorbed:** $0.10 \times 639 = 63.9\ \text{kJ}$.

Forming the oxide ion is strongly endothermic. Oxides such as MgO exist only because their very large lattice enthalpies repay this cost.`,
          commonMistakes: [
            md`Adding the magnitudes: $0.10 \times (141 + 780) = 92.1\ \text{kJ}$.`,
            md`Treating the sample as $\ce{O2}$ molecules ($M = 32$), which halves the answer.`,
          ],
        },
        {
          key: `${P}-ct-q15`,
          topic: "electronegativity",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 2.76,
          tolerance: 0.02,
          stem: md`The bond enthalpies of H–H, I–I and H–I are $436$, $151$ and $298\ \text{kJ mol}^{-1}$. Using Pauling's relation $|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}$ with $\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}\,E_{\text{B–B}}}$ (in $\text{kJ mol}^{-1}$), and taking $\chi(\text{H}) = 2.1$, calculate the electronegativity of iodine, to two decimal places. (Iodine is the more electronegative atom.)`,
          hints: [
            md`Geometric mean: $\sqrt{436 \times 151}$.`,
            md`$\Delta = 298 - 256.6$; then $\Delta\chi = 0.102\sqrt{\Delta}$, and add it to 2.1.`,
          ],
          solution: md`$$\sqrt{436 \times 151} = \sqrt{65\,836} = 256.6\ \text{kJ mol}^{-1}.$$

$$\Delta = 298 - 256.6 = 41.4\ \text{kJ mol}^{-1}.$$

$$\Delta\chi = 0.102\sqrt{41.4} = 0.102 \times 6.435 = 0.656.$$

$$\chi(\text{I}) = 2.1 + 0.656 = 2.76.$$

The tabulated Pauling value is 2.5 (2.66 on the revised scale). The bond-energy method gives a reasonable estimate, and it correctly shows that the H–I bond is only weakly polar.`,
          commonMistakes: [
            md`Subtracting $\Delta\chi$ from 2.1 instead of adding it (giving 1.44), although iodine is the more electronegative atom.`,
            md`Using the arithmetic mean $(436 + 151)/2 = 293.5$, which gives $\Delta = 4.5$ and $\chi(\text{I}) \approx 2.32$.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** are correct. Full marks $+4$ only if you choose all the correct options and no incorrect one; partial marks as described in the instructions; $-2$ if any chosen option is incorrect.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: `${P}-ct-q16`,
          topic: "ionisation-enthalpy",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: "The first ionisation enthalpy of nitrogen is greater than that of oxygen." },
            { id: "B", text: "The atomic radius of gallium is smaller than that of aluminium." },
            { id: "C", text: "The electron gain enthalpy of fluorine is more negative than that of chlorine." },
            { id: "D", text: "The first ionisation enthalpy of beryllium is greater than that of boron." },
          ],
          correct: ["A", "B", "D"],
          hints: [
            "Each statement is a known exception to a simple trend. Decide which exceptions really occur.",
            "Think about half-filled subshells, poor shielding by 3d electrons, repulsion in a compact 2p subshell, and s versus p electrons.",
          ],
          solution: md`- **A — correct.** N ($2p^3$, half-filled) has $\Delta_i H_1 = 1402$, O ($2p^4$, one paired electron) has $1314\ \text{kJ mol}^{-1}$.
- **B — correct.** Ga (135 pm) is smaller than Al (143 pm): its ten $3d$ electrons shield poorly, raising $Z_{\text{eff}}$.
- **C — incorrect.** It is the other way round: Cl ($-349$) is more negative than F ($-328\ \text{kJ mol}^{-1}$), because of repulsion in fluorine's compact $2p$ subshell.
- **D — correct.** Be ($2s^2$) has $899$, B (loses a $2p$ electron) has $801\ \text{kJ mol}^{-1}$.`,
          commonMistakes: ["Marking C by assuming that the most electronegative element must also have the most negative electron gain enthalpy."],
        },
        {
          key: `${P}-ct-q17`,
          topic: "valence-oxidation-states-and-reactivity",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`The diagonal relationship links some second-period elements with the element diagonally below and to the right. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`Both lithium and magnesium combine directly with nitrogen to form nitrides, $\ce{Li3N}$ and $\ce{Mg3N2}$.` },
            { id: "B", text: md`Both $\ce{BeO}$ and $\ce{Al2O3}$ are amphoteric.` },
            { id: "C", text: md`Both $\ce{B2O3}$ and $\ce{SiO2}$ are acidic oxides.` },
            { id: "D", text: md`$\ce{Li2CO3}$, like $\ce{Na2CO3}$, is stable to heat and does not decompose at moderate temperatures.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            "Diagonal pairs: Li–Mg, Be–Al, B–Si. Lithium resembles magnesium, not the other alkali metals, in these properties.",
            md`Like $\ce{MgCO3}$, what does lithium carbonate do when heated?`,
          ],
          solution: md`- **A — correct.** Lithium is the only alkali metal that forms a nitride directly; magnesium does too: $\ce{6Li + N2 -> 2Li3N}$, $\ce{3Mg + N2 -> Mg3N2}$.
- **B — correct.** BeO and $\ce{Al2O3}$ both dissolve in acids and in alkalis.
- **C — correct.** $\ce{B2O3}$ gives boric acid with water, and $\ce{SiO2}$ dissolves in hot alkali to give silicates: both are acidic.
- **D — incorrect.** $\ce{Li2CO3}$ behaves like $\ce{MgCO3}$, not like $\ce{Na2CO3}$: it decomposes on heating, $\ce{Li2CO3 -> Li2O + CO2}$. The small, highly polarising $\ce{Li+}$ ion distorts the carbonate ion.`,
          commonMistakes: ["Marking D by assuming lithium behaves like the other alkali metals. Its small size makes it resemble magnesium."],
        },
        {
          key: `${P}-ct-q18`,
          topic: "s-p-d-f-blocks",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`Consider the element with atomic number 33. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: "It is placed in period 4, group 15." },
            { id: "B", text: "Its maximum oxidation state is +5." },
            { id: "C", text: md`It is a d-block element, because its configuration contains $3d^{10}$.` },
            { id: "D", text: "The element directly below it in the same group has atomic number 51." },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`Write the configuration: $[\text{Ar}]\,3d^{10}4s^2 4p^?$.`,
            "Which subshell receives the last electron? How many elements does period 5 contain?",
          ],
          solution: md`$Z = 33$: $[\text{Ar}]\,3d^{10}\,4s^2\,4p^3$ (arsenic).

- **A — correct.** Valence shell $n = 4$; p-block, group $10 + 5 = 15$.
- **B — correct.** Maximum oxidation state $= 15 - 10 = +5$, as in $\ce{H3AsO4}$ and $\ce{As2O5}$.
- **C — incorrect.** The last electron enters $4p$, so it is a **p-block** element. The $3d^{10}$ subshell is complete and lies inside the valence shell.
- **D — correct.** Going down from period 4 to period 5 adds the 18 elements of period 5: $33 + 18 = 51$ (antimony).`,
          commonMistakes: [
            "Marking C because a filled 3d subshell appears in the configuration. The block is set by the subshell that receives the last electron.",
            "Rejecting D by adding 32 instead of 18; the 32-element jump applies only when crossing into period 6 or 7.",
          ],
        },
      ],
    },
  ],
};
