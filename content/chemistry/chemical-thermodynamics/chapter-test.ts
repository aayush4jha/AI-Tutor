import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "chemical-thermodynamics-chapter-test",
  title: "Chapter Test: Chemical Thermodynamics",
  description: md`A 60-minute timed test covering all eight topics of the chapter: two JEE Main-style sections followed by a short JEE Advanced-style section with one or more correct options.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Take $R = 8.314\ \text{J K}^{-1}\text{mol}^{-1} = 0.08314\ \text{L bar K}^{-1}\text{mol}^{-1}$, $1\ \text{L bar} = 100\ \text{J}$ and $\ln 10 = 2.303$. Treat all gases as ideal.
- Sign convention: $\Delta U = q + w$, where $q$ is the heat absorbed by the system and $w$ is the work done **on** the system.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Where a question asks for a given number of decimal places, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section — skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "chemical-thermodynamics-ct-q1",
          topic: "system-surroundings-and-state-functions",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which set contains **only** state functions?`,
          options: [
            { id: "A", text: md`$U$, $H$, $w$` },
            { id: "B", text: md`$G$, $S$, $q$` },
            { id: "C", text: md`$p$, $V$, $T$, $H$` },
            { id: "D", text: md`$q_\text{rev}$, $w_\text{rev}$, $T$` },
          ],
          correct: "C",
          hints: [
            "Heat and work describe energy transferred during a process.",
            "A quantity is a state function if its value is fixed once the state is fixed.",
          ],
          solution: md`Pressure, volume, temperature and enthalpy are all fixed by the state of the system, so C contains only state functions.

Every other set includes heat or work ($w$, $q$, $q_\text{rev}$, $w_\text{rev}$), which are path functions: even the reversible heat and work depend on which reversible path is followed. (It is $q_\text{rev}/T$ integrated that is path-independent.)`,
          commonMistakes: [md`Thinking $q_\text{rev}$ is a state function because $\Delta S = q_\text{rev}/T$ is.`],
        },
        {
          key: "chemical-thermodynamics-ct-q2",
          topic: "first-law-work-heat-internal-energy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 180,
          type: "single_correct",
          stem: md`One mole of an ideal gas at $300\ \text{K}$ is expanded isothermally from $3.0\ \text{bar}$ to $1.0\ \text{bar}$ in two different ways:

- **(I)** in a single step against a constant external pressure of $1.0\ \text{bar}$;
- **(II)** in two steps: first against a constant $2.0\ \text{bar}$ until the gas pressure is $2.0\ \text{bar}$, then against a constant $1.0\ \text{bar}$.

What is the magnitude of the work done **by** the gas in each case?`,
          options: [
            { id: "A", text: md`(I) $1.66\ \text{kJ}$; (II) $2.08\ \text{kJ}$` },
            { id: "B", text: md`(I) $2.08\ \text{kJ}$; (II) $1.66\ \text{kJ}$` },
            { id: "C", text: md`(I) $1.66\ \text{kJ}$; (II) $1.66\ \text{kJ}$` },
            { id: "D", text: md`(I) $2.74\ \text{kJ}$; (II) $2.74\ \text{kJ}$` },
          ],
          correct: "A",
          hints: [
            md`For each step, the work done by the gas is $p_\text{ext}\Delta V$, with $V = nRT/p$.`,
            md`With $nRT = 2494\ \text{J}$, step volumes are $nRT/3$, $nRT/2$ and $nRT/1$ (in units where $p$ is in bar).`,
          ],
          solution: md`Let $nRT = (1)(8.314)(300) = 2494.2\ \text{J}$. Then $p_\text{ext}\Delta V$ can be written in terms of $nRT$.

**(I)** $V$ goes from $nRT/3$ to $nRT/1$ against $1.0\ \text{bar}$:

$$\lvert w\rvert = 1.0\left(\frac{nRT}{1} - \frac{nRT}{3}\right) = \tfrac23\,nRT = 1663\ \text{J} = 1.66\ \text{kJ}.$$

**(II)** Step 1 against $2.0\ \text{bar}$, from $nRT/3$ to $nRT/2$: $\ 2.0\left(\tfrac12 - \tfrac13\right)nRT = \tfrac13 nRT$. Step 2 against $1.0\ \text{bar}$, from $nRT/2$ to $nRT$: $\ \tfrac12 nRT$.

$$\lvert w\rvert = \left(\tfrac13 + \tfrac12\right)nRT = \tfrac56\,nRT = 2079\ \text{J} = 2.08\ \text{kJ}.$$

More steps bring the process closer to reversible, and the work approaches the reversible value $nRT\ln 3 = 2.74\ \text{kJ}$.`,
          commonMistakes: [
            "Choosing C: assuming work is the same for all paths between the same states; work is a path function.",
            "Choosing D: using the reversible formula for irreversible steps.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q3",
          topic: "enthalpy-and-heat-capacity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The internal energy of combustion of liquid benzene, measured in a bomb calorimeter at $300\ \text{K}$, is $\Delta_\text{c}U = -3263.9\ \text{kJ mol}^{-1}$. The products are $\ce{CO2(g)}$ and $\ce{H2O(l)}$. What is $\Delta_\text{c}H$ at $300\ \text{K}$?`,
          options: [
            { id: "A", text: md`$-3267.6\ \text{kJ mol}^{-1}$` },
            { id: "B", text: md`$-3260.2\ \text{kJ mol}^{-1}$` },
            { id: "C", text: md`$-3263.9\ \text{kJ mol}^{-1}$` },
            { id: "D", text: md`$-3282.6\ \text{kJ mol}^{-1}$` },
          ],
          correct: "A",
          hints: [
            md`Write $\ce{C6H6(l) + 15/2 O2(g) -> 6CO2(g) + 3H2O(l)}$ and count only gaseous species.`,
            md`$\Delta n_\text{g} = 6 - 7.5 = -1.5$; $\Delta H = \Delta U + \Delta n_\text{g}RT$.`,
          ],
          solution: md`$$\ce{C6H6(l) + 15/2 O2(g) -> 6CO2(g) + 3H2O(l)}, \qquad \Delta n_\text{g} = 6 - \tfrac{15}{2} = -1.5.$$

$$\Delta_\text{c}H = \Delta_\text{c}U + \Delta n_\text{g}RT = -3263.9 + (-1.5)\frac{(8.314)(300)}{1000} = -3263.9 - 3.74 = -3267.6\ \text{kJ mol}^{-1}.$$`,
          commonMistakes: [
            md`Choosing B: a sign error in $\Delta n_\text{g}$, or counting the water as gas ($\Delta n_\text{g} = +1.5$).`,
            "Choosing C: assuming ΔH = ΔU because benzene is a liquid.",
            md`Choosing D: counting only the oxygen consumed ($\Delta n_\text{g} = -7.5$).`,
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q4",
          topic: "hess-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Given at $298\ \text{K}$:

1. $\ce{C(graphite) + O2(g) -> CO2(g)}$, $\ \Delta H = -393.5\ \text{kJ}$
2. $\ce{H2(g) + 1/2 O2(g) -> H2O(l)}$, $\ \Delta H = -285.8\ \text{kJ}$
3. $\ce{CH3OH(l) + 3/2 O2(g) -> CO2(g) + 2H2O(l)}$, $\ \Delta H = -726.5\ \text{kJ}$

What is the standard enthalpy of formation of liquid methanol?`,
          options: [
            { id: "A", text: md`$-238.6\ \text{kJ mol}^{-1}$` },
            { id: "B", text: md`$+238.6\ \text{kJ mol}^{-1}$` },
            { id: "C", text: md`$+47.2\ \text{kJ mol}^{-1}$` },
            { id: "D", text: md`$-1691.6\ \text{kJ mol}^{-1}$` },
          ],
          correct: "A",
          hints: [
            md`Target: $\ce{C(graphite) + 2H2(g) + 1/2 O2(g) -> CH3OH(l)}$.`,
            "Use (1) once, (2) twice, and (3) reversed.",
          ],
          solution: md`$$\Delta_\text{f}H = (1) + 2 \times (2) - (3) = -393.5 + 2(-285.8) + 726.5 = -393.5 - 571.6 + 726.5 = -238.6\ \text{kJ mol}^{-1}.$$

Check the oxygen balance: $1 + 1 - \tfrac32 = \tfrac12\ \ce{O2}$ on the left, as in the target.`,
          commonMistakes: [
            "Choosing C: using equation (2) only once.",
            "Choosing D: adding all three equations without reversing (3).",
            "Choosing B: reversing the whole combination.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q5",
          topic: "enthalpies-of-reactions-and-transitions",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`Using the bond enthalpies C=C $614$, C–C $348$, C–H $414$ and H–H $436\ \text{kJ mol}^{-1}$, estimate $\Delta H$ for the gas-phase hydrogenation $\ce{C2H4(g) + H2(g) -> C2H6(g)}$.`,
          options: [
            { id: "A", text: md`$-126\ \text{kJ mol}^{-1}$` },
            { id: "B", text: md`$+126\ \text{kJ mol}^{-1}$` },
            { id: "C", text: md`$-562\ \text{kJ mol}^{-1}$` },
            { id: "D", text: md`$+288\ \text{kJ mol}^{-1}$` },
          ],
          correct: "A",
          hints: [
            "The four C–H bonds of ethene survive unchanged. Which bonds are broken and which are newly formed?",
            "Broken: one C=C and one H–H. Formed: one C–C and two new C–H.",
          ],
          solution: md`Bonds broken: C=C and H–H, $614 + 436 = 1050\ \text{kJ}$.

Bonds formed: C–C and two C–H, $348 + 2(414) = 1176\ \text{kJ}$.

$$\Delta H \approx 1050 - 1176 = -126\ \text{kJ mol}^{-1}.$$

(Counting every bond on both sides gives the same answer, because the four original C–H bonds cancel. The value from combustion data is $-137\ \text{kJ mol}^{-1}$; mean bond enthalpies give only an estimate.)`,
          commonMistakes: [
            "Choosing B: products minus reactants.",
            "Choosing C: forgetting to include the H–H bond broken.",
            "Choosing D: counting only one new C–H bond.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q6",
          topic: "enthalpies-of-reactions-and-transitions",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`The lattice enthalpy of KCl, for $\ce{KCl(s) -> K+(g) + Cl-(g)}$, is $+718\ \text{kJ mol}^{-1}$. The hydration enthalpies of $\ce{K+(g)}$ and $\ce{Cl-(g)}$ are $-320$ and $-381\ \text{kJ mol}^{-1}$. What is the enthalpy of solution of KCl?`,
          options: [
            { id: "A", text: md`$+17\ \text{kJ mol}^{-1}$` },
            { id: "B", text: md`$-17\ \text{kJ mol}^{-1}$` },
            { id: "C", text: md`$+1419\ \text{kJ mol}^{-1}$` },
            { id: "D", text: md`$-1419\ \text{kJ mol}^{-1}$` },
          ],
          correct: "A",
          hints: [
            "Dissolving = separating the lattice into gaseous ions, then hydrating the ions.",
            md`$\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H(\ce{K+}) + \Delta_\text{hyd}H(\ce{Cl-})$.`,
          ],
          solution: md`$$\Delta_\text{sol}H = 718 + (-320) + (-381) = +17\ \text{kJ mol}^{-1}.$$

Dissolving KCl is slightly endothermic: the solution cools a little. (It still dissolves readily because $\Delta S > 0$.)`,
          commonMistakes: ["Choosing C: treating the hydration enthalpies as positive.", "Choosing B: taking the lattice enthalpy as negative."],
        },
        {
          key: "chemical-thermodynamics-ct-q7",
          topic: "entropy-and-second-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`At $300\ \text{K}$ and constant pressure, a reaction has $\Delta H = -30\ \text{kJ mol}^{-1}$ and $\Delta S_\text{sys} = -80\ \text{J K}^{-1}\text{mol}^{-1}$. What is $\Delta S_\text{univ}$, and is the reaction spontaneous?`,
          options: [
            { id: "A", text: md`$+20\ \text{J K}^{-1}\text{mol}^{-1}$; spontaneous` },
            { id: "B", text: md`$-180\ \text{J K}^{-1}\text{mol}^{-1}$; non-spontaneous` },
            { id: "C", text: md`$-80\ \text{J K}^{-1}\text{mol}^{-1}$; non-spontaneous` },
            { id: "D", text: md`$+180\ \text{J K}^{-1}\text{mol}^{-1}$; spontaneous` },
          ],
          correct: "A",
          hints: [
            md`$\Delta S_\text{surr} = -\Delta H_\text{sys}/T$, with $\Delta H$ in joules.`,
            md`$\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr}$.`,
          ],
          solution: md`$$\Delta S_\text{surr} = -\frac{\Delta H}{T} = -\frac{-30\,000}{300} = +100\ \text{J K}^{-1}\text{mol}^{-1}.$$

$$\Delta S_\text{univ} = -80 + 100 = +20\ \text{J K}^{-1}\text{mol}^{-1} > 0.$$

The reaction is spontaneous: the heat released raises the entropy of the surroundings by more than the system loses.`,
          commonMistakes: [
            "Choosing B: taking ΔS_surr = ΔH/T (wrong sign).",
            "Choosing C: ignoring the surroundings.",
            "Choosing D: adding the magnitudes.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q8",
          topic: "gibbs-energy-and-spontaneity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A decomposition reaction has $\Delta H^\circ = +117\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = +175\ \text{J K}^{-1}\text{mol}^{-1}$, both independent of temperature. Under standard conditions the reaction is spontaneous:`,
          options: [
            { id: "A", text: md`only above about $669\ \text{K}$` },
            { id: "B", text: md`only below about $669\ \text{K}$` },
            { id: "C", text: md`only above about $0.67\ \text{K}$` },
            { id: "D", text: md`at all temperatures above $298\ \text{K}$` },
          ],
          correct: "A",
          hints: [
            "Both ΔH and ΔS are positive. Which term in ΔG = ΔH − TΔS grows with temperature?",
            md`$T^{*} = \Delta H^\circ/\Delta S^\circ$; convert kJ to J.`,
          ],
          solution: md`With $\Delta H > 0$ and $\Delta S > 0$, $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ becomes negative once $T\Delta S^\circ > \Delta H^\circ$, i.e. above

$$T^{*} = \frac{117\,000}{175} = 668.6\ \text{K} \approx 669\ \text{K}.$$

At $298\ \text{K}$, $\Delta G^\circ = 117 - 298(0.175) = +64.9\ \text{kJ mol}^{-1}$, so D is wrong.`,
          commonMistakes: ["Choosing C: dividing kJ by J without converting.", "Choosing B: reversing the inequality."],
        },
        {
          key: "chemical-thermodynamics-ct-q9",
          topic: "gibbs-energy-and-equilibrium-constant",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`At $400\ \text{K}$ a reaction has $\Delta G^\circ = +7.66\ \text{kJ mol}^{-1}$. Its equilibrium constant is closest to:`,
          options: [
            { id: "A", text: md`$0.10$` },
            { id: "B", text: md`$10$` },
            { id: "C", text: md`$1.0$` },
            { id: "D", text: md`$0.37$` },
          ],
          correct: "A",
          hints: [md`$\ln K = -\Delta G^\circ/RT$ with $\Delta G^\circ$ in joules.`, md`$RT = (8.314)(400) = 3325.6\ \text{J mol}^{-1}$.`],
          solution: md`$$\ln K = -\frac{7660}{(8.314)(400)} = -\frac{7660}{3325.6} = -2.303 \quad\Rightarrow\quad K = e^{-2.303} = 0.10.$$

Equivalently, $\log K = -1.00$.`,
          commonMistakes: [
            "Choosing B: dropping the minus sign.",
            "Choosing C: leaving ΔG° in kJ.",
            "Choosing D: computing log K = −1 and then taking e⁻¹ instead of 10⁻¹.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q10",
          topic: "gibbs-energy-and-equilibrium-constant",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "single_correct",
          stem: md`For $\ce{H2(g) + I2(g) <=> 2HI(g)}$ at $700\ \text{K}$, $K = 54$. A mixture at $700\ \text{K}$ has partial pressures $p_{\ce{HI}} = 2.0\ \text{bar}$, $p_{\ce{H2}} = 0.10\ \text{bar}$ and $p_{\ce{I2}} = 0.10\ \text{bar}$. Which statement is correct?`,
          options: [
            { id: "A", text: md`$\Delta G \approx +11.7\ \text{kJ mol}^{-1}$; HI decomposes until equilibrium is reached` },
            { id: "B", text: md`$\Delta G \approx -11.7\ \text{kJ mol}^{-1}$; more HI forms` },
            { id: "C", text: md`$\Delta G \approx +11.7\ \text{kJ mol}^{-1}$; more HI forms` },
            { id: "D", text: md`$\Delta G = \Delta G^\circ \approx -23.2\ \text{kJ mol}^{-1}$; more HI forms` },
          ],
          correct: "A",
          hints: [
            md`Compute $Q = \dfrac{p_{\ce{HI}}^2}{p_{\ce{H2}}\,p_{\ce{I2}}}$ and compare with $K$.`,
            md`$\Delta G = RT\ln(Q/K)$.`,
          ],
          solution: md`$$Q = \frac{(2.0)^2}{(0.10)(0.10)} = 400 > K = 54.$$

$$\Delta G = RT\ln\frac{Q}{K} = (8.314)(700)\ln\frac{400}{54} = (5819.8)(2.003) = +11\,650\ \text{J mol}^{-1} \approx +11.7\ \text{kJ mol}^{-1}.$$

$\Delta G > 0$, so the forward reaction is non-spontaneous for this mixture and the reverse occurs: HI decomposes until $Q$ falls to $K$.`,
          commonMistakes: [
            "Choosing C: a positive ΔG means the reverse reaction is spontaneous, not the forward one.",
            md`Choosing D: $\Delta G^\circ = -RT\ln 54 = -23.2\ \text{kJ mol}^{-1}$ describes standard conditions (all pressures 1 bar), not this mixture.`,
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter a numerical answer. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "chemical-thermodynamics-ct-q11",
          topic: "first-law-work-heat-internal-energy",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 9.37,
          tolerance: 0.05,
          unit: "kJ",
          stem: md`Two moles of an ideal gas are compressed reversibly and isothermally at $350\ \text{K}$ from $30.0\ \text{L}$ to $6.0\ \text{L}$. Find the work done **on** the gas, in kJ, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
          hints: [md`$w = -nRT\ln(V_2/V_1)$.`, md`$V_2/V_1 = 0.2$, and $\ln 0.2 = -1.609$.`],
          solution: md`$$w = -nRT\ln\frac{V_2}{V_1} = -(2)(8.314)(350)\ln\frac{6.0}{30.0} = -(5819.8)(-1.6094) = +9367\ \text{J}.$$

$w = +9.37\ \text{kJ}$: positive, since the surroundings do work on the gas.`,
          commonMistakes: ["Reporting −9.37 kJ (the work done by the gas).", "Using log₁₀ without 2.303, giving 4.07 kJ."],
        },
        {
          key: "chemical-thermodynamics-ct-q12",
          topic: "enthalpy-and-heat-capacity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 4.16,
          tolerance: 0.02,
          unit: "kJ",
          stem: md`Two moles of an ideal gas with $C_{p,\text{m}} = 29.1\ \text{J K}^{-1}\text{mol}^{-1}$ are heated at a constant pressure of $1\ \text{bar}$ from $300\ \text{K}$ to $400\ \text{K}$. Find the increase in internal energy of the gas, in kJ, correct to two decimal places. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
          hints: [md`$\Delta U = nC_{V,\text{m}}\Delta T$ for an ideal gas, even at constant pressure.`, md`$C_{V,\text{m}} = C_{p,\text{m}} - R$.`],
          solution: md`$$C_{V,\text{m}} = 29.1 - 8.314 = 20.786\ \text{J K}^{-1}\text{mol}^{-1}.$$

$$\Delta U = nC_{V,\text{m}}\Delta T = (2)(20.786)(100) = 4157\ \text{J} \approx 4.16\ \text{kJ}.$$

(The heat absorbed is $q_p = \Delta H = (2)(29.1)(100) = 5.82\ \text{kJ}$; the difference, $1.66\ \text{kJ}$, is the expansion work.)`,
          commonMistakes: [md`Answering $5.82\ \text{kJ}$: that is $\Delta H = q_p$, not $\Delta U$.`],
        },
        {
          key: "chemical-thermodynamics-ct-q13",
          topic: "enthalpies-of-reactions-and-transitions",
          exams: [...BOTH],
          difficulty: 5,
          estimatedSeconds: 240,
          type: "integer",
          unit: "kJ/mol",
          stem: md`The experimental standard enthalpy of formation of benzene vapour, $\ce{C6H6(g)}$, is $+82.9\ \text{kJ mol}^{-1}$. Using the data below, calculate $\Delta_\text{f}H$ for a hypothetical benzene with three isolated C=C bonds, three C–C bonds and six C–H bonds (the Kekulé structure). The **resonance energy** is the calculated value minus the experimental value. Find it in $\text{kJ mol}^{-1}$, to the nearest integer.

Data ($\text{kJ mol}^{-1}$): enthalpy of atomisation of graphite $716.7$; bond enthalpies H–H $436$, C–H $412$, C–C $348$, C=C $612$.`,
          answer: 173,
          hints: [
            md`Target: $\ce{6C(graphite) + 3H2(g) -> C6H6(g)}$. Atomise everything on the left, then form the Kekulé bonds.`,
            md`Energy in: $6(716.7) + 3(436)$. Energy out: $6(412) + 3(348) + 3(612)$.`,
          ],
          solution: md`**Atomise the elements:**

$$6(716.7) + 3(436) = 4300.2 + 1308 = 5608.2\ \text{kJ}.$$

**Form the Kekulé bonds:**

$$6(412) + 3(348) + 3(612) = 2472 + 1044 + 1836 = 5352\ \text{kJ released}.$$

$$\Delta_\text{f}H(\text{Kekulé}) = 5608.2 - 5352 = +256.2\ \text{kJ mol}^{-1}.$$

**Resonance energy:**

$$256.2 - 82.9 = 173.3 \approx 173\ \text{kJ mol}^{-1}.$$

Real benzene is about $173\ \text{kJ mol}^{-1}$ more stable than one Kekulé structure, by this estimate.`,
          commonMistakes: [
            "Forgetting to atomise graphite before using bond enthalpies.",
            "Subtracting in the wrong order and reporting −173.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q14",
          topic: "entropy-and-second-law",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "numerical",
          answer: 34.66,
          tolerance: 0.17,
          unit: "J/K",
          stem: md`One mole of ice at $0\ ^\circ\text{C}$ ($273.15\ \text{K}$) is converted into liquid water at $50\ ^\circ\text{C}$ ($323.15\ \text{K}$) at $1\ \text{bar}$. Given $\Delta_\text{fus}H = 6.01\ \text{kJ mol}^{-1}$ and $C_{p,\text{m}}(\text{liquid}) = 75.3\ \text{J K}^{-1}\text{mol}^{-1}$, find the total entropy change of the water, in $\text{J K}^{-1}$, correct to two decimal places.`,
          hints: [
            "Split the process: melt at 273.15 K, then heat the liquid.",
            md`$\Delta S = \dfrac{\Delta_\text{fus}H}{T_\text{m}} + C_{p,\text{m}}\ln\dfrac{T_2}{T_1}$.`,
          ],
          solution: md`**Melting** at $273.15\ \text{K}$ (reversible):

$$\Delta S_1 = \frac{6010}{273.15} = 22.00\ \text{J K}^{-1}.$$

**Heating** the liquid from $273.15\ \text{K}$ to $323.15\ \text{K}$:

$$\Delta S_2 = 75.3\ln\frac{323.15}{273.15} = (75.3)(0.1681) = 12.66\ \text{J K}^{-1}.$$

$$\Delta S = 22.00 + 12.66 = 34.66\ \text{J K}^{-1}.$$`,
          commonMistakes: [
            "Leaving out the melting step.",
            "Using Celsius temperatures in the logarithm.",
          ],
        },
        {
          key: "chemical-thermodynamics-ct-q15",
          topic: "gibbs-energy-and-equilibrium-constant",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          unit: "K",
          stem: md`For a reaction, $\Delta H^\circ = +50.0\ \text{kJ mol}^{-1}$ and $\Delta S^\circ = +120\ \text{J K}^{-1}\text{mol}^{-1}$, both independent of temperature. At what temperature, in kelvin, is the equilibrium constant equal to $10$? Give the nearest integer. ($R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$)`,
          answer: 496,
          hints: [
            md`Combine $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ with $\Delta G^\circ = -RT\ln K$.`,
            md`$\Delta H^\circ - T\Delta S^\circ = -RT\ln 10$, so $T = \dfrac{\Delta H^\circ}{\Delta S^\circ - R\ln 10}$.`,
          ],
          solution: md`Set the two expressions for $\Delta G^\circ$ equal:

$$\Delta H^\circ - T\Delta S^\circ = -RT\ln K \quad\Rightarrow\quad T = \frac{\Delta H^\circ}{\Delta S^\circ - R\ln K}.$$

$$R\ln 10 = (8.314)(2.303) = 19.14\ \text{J K}^{-1}\text{mol}^{-1}.$$

$$T = \frac{50\,000}{120 - 19.14} = \frac{50\,000}{100.86} = 495.8\ \text{K} \approx 496\ \text{K}.$$

Check: $\Delta G^\circ = 50\,000 - 495.8(120) = -9.5\ \text{kJ mol}^{-1}$, and $e^{9500/(8.314 \times 495.8)} = e^{2.30} \approx 10$. ✓`,
          commonMistakes: [
            md`Answering $417\ \text{K}$ ($= \Delta H^\circ/\Delta S^\circ$): that is where $K = 1$, not $K = 10$.`,
            md`Adding $R\ln 10$ to $\Delta S^\circ$ instead of subtracting it.`,
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-2$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "chemical-thermodynamics-ct-q16",
          topic: "first-law-work-heat-internal-energy",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: md`One mole of an ideal gas is taken from volume $V$ to volume $2V$ by different processes. Which of the following statements is/are correct?`,
          options: [
            { id: "A", text: md`In a free expansion into vacuum, $q = 0$, $w = 0$ and $\Delta U = 0$.` },
            { id: "B", text: md`In a reversible isothermal expansion at temperature $T$, $\Delta U = 0$ and $q = -w = RT\ln 2$.` },
            { id: "C", text: "The work done by the gas is the same for every isothermal path between the same initial and final states." },
            { id: "D", text: md`In a reversible adiabatic expansion, $\Delta U = w < 0$ and the temperature of the gas falls.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            "For an ideal gas, U depends only on T.",
            "Is work a state function or a path function?",
          ],
          solution: md`- **A — correct.** $p_\text{ext} = 0$, so $w = 0$. For an ideal gas $\Delta U = 0$ in free expansion (no intermolecular forces, temperature unchanged), so $q = \Delta U - w = 0$.
- **B — correct.** Isothermal: $\Delta U = 0$. Reversible: $w = -RT\ln(2V/V) = -RT\ln 2$, so $q = -w = RT\ln 2$.
- **C — incorrect.** Work is a path function: a reversible isothermal expansion does $RT\ln 2$ of work, while an expansion against a constant external pressure equal to the final pressure does only $p_2(2V - V) = \tfrac12 RT$.
- **D — correct.** $q = 0$, so $\Delta U = w$; the gas does work, so $w < 0$, $\Delta U < 0$ and $T$ falls.`,
          commonMistakes: ["Marking C: confusing path-independence of ΔU with that of w."],
        },
        {
          key: "chemical-thermodynamics-ct-q17",
          topic: "gibbs-energy-and-spontaneity",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`For the vaporisation of ethanol, $\ce{C2H5OH(l) -> C2H5OH(g)}$, take $\Delta_\text{vap}H^\circ = 38.6\ \text{kJ mol}^{-1}$ and $\Delta_\text{vap}S^\circ = 109.7\ \text{J K}^{-1}\text{mol}^{-1}$, independent of temperature (standard pressure $1\ \text{bar}$). Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`At $298\ \text{K}$, $\Delta_\text{vap}G^\circ$ is positive, so liquid ethanol does not evaporate at all at $298\ \text{K}$.` },
            { id: "B", text: md`The normal boiling point of ethanol is estimated to be about $352\ \text{K}$.` },
            { id: "C", text: md`At $373\ \text{K}$, $\Delta_\text{vap}G^\circ \approx -2.3\ \text{kJ mol}^{-1}$.` },
            { id: "D", text: md`Vaporisation to vapour at $1\ \text{bar}$ is spontaneous only above the normal boiling point.` },
          ],
          correct: ["B", "C", "D"],
          hints: [
            md`$\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$; $\Delta G^\circ = 0$ at the normal boiling point.`,
            md`$\Delta G^\circ > 0$ refers to forming vapour at $1\ \text{bar}$. Can vapour form at a lower partial pressure?`,
          ],
          solution: md`- **B — correct.** $T_\text{b} = \dfrac{\Delta H^\circ}{\Delta S^\circ} = \dfrac{38\,600}{109.7} = 351.9\ \text{K}$.
- **C — correct.** $\Delta G^\circ_{373} = 38\,600 - 373(109.7) = 38\,600 - 40\,918 = -2318\ \text{J mol}^{-1} \approx -2.3\ \text{kJ mol}^{-1}$.
- **D — correct.** With $\Delta H^\circ > 0$ and $\Delta S^\circ > 0$, $\Delta G^\circ < 0$ only for $T > T_\text{b}$.
- **A — incorrect.** $\Delta G^\circ_{298} = 38\,600 - 298(109.7) = +5.9\ \text{kJ mol}^{-1}$ is positive, but that only means vapour **at 1 bar** does not form. Ethanol evaporates at $298\ \text{K}$ until its vapour reaches the equilibrium vapour pressure, $p = e^{-\Delta G^\circ/RT}\ \text{bar} \approx 0.09\ \text{bar}$; an open dish of ethanol dries up.`,
          commonMistakes: ["Marking A: reading ΔG° > 0 as 'no reaction at all' instead of 'K < 1'."],
        },
        {
          key: "chemical-thermodynamics-ct-q18",
          topic: "entropy-and-second-law",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Which of the following statements about entropy is/are correct?`,
          options: [
            { id: "A", text: md`For a reversible isothermal expansion of an ideal gas, $\Delta S_\text{univ} = 0$.` },
            { id: "B", text: md`For an irreversible adiabatic expansion of an ideal gas, $\Delta S_\text{sys} > 0$.` },
            { id: "C", text: md`For any process taking place in an isolated system, $\Delta S \ge 0$.` },
            { id: "D", text: md`For an irreversible isothermal expansion of an ideal gas between the same two states as a reversible one, $\Delta S_\text{sys}$ is larger than for the reversible expansion.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            "Entropy of the system is a state function; entropy of the universe tells reversible from irreversible.",
            md`In an adiabatic process the surroundings exchange no heat, so $\Delta S_\text{surr} = 0$.`,
          ],
          solution: md`- **A — correct.** The gas gains $nR\ln(V_2/V_1)$; the surroundings supply the heat reversibly at the same $T$ and lose exactly as much. A reversible process has $\Delta S_\text{univ} = 0$.
- **B — correct.** No heat flows, so $\Delta S_\text{surr} = 0$. The process is irreversible, so $\Delta S_\text{univ} > 0$, which forces $\Delta S_\text{sys} > 0$.
- **C — correct.** This is the second law: the entropy of an isolated system never decreases (it is constant only for a reversible change).
- **D — incorrect.** $S$ is a state function, so $\Delta S_\text{sys}$ depends only on the end states and is the same for both paths. What is larger for the irreversible path is $\Delta S_\text{univ}$, because the surroundings lose less entropy.`,
          commonMistakes: [
            "Marking D: confusing ΔS_sys with ΔS_univ.",
            "Leaving out B: assuming q = 0 implies ΔS_sys = 0, which holds only for a reversible adiabatic process.",
          ],
        },
      ],
    },
  ],
};
