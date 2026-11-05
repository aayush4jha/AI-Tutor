import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "structure-of-atom-chapter-test",
  title: "Chapter Test: Structure of Atom",
  description: md`A 60-minute timed test covering all ten topics of the chapter, in the JEE Main format with a JEE Advanced-style section of one-or-more-correct questions at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out the test is submitted with the answers saved so far.
- Constants are given in each question where needed. Useful values: $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$, $m_e = 9.11 \times 10^{-31}\ \text{kg}$, $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$, $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$, $a_0 = 52.9\ \text{pm}$.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number. Answers within the stated tolerance of the rounded value are accepted. Incorrect numerical answers carry $-1$, as in JEE Main from 2027.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the exact scheme in each year's paper instructions, so it can change.

Guessing is penalised in every section, so skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "structure-of-atom-ct-q1",
          topic: "nature-of-electromagnetic-radiation",
          exams: ["jee_main"],
          difficulty: 2,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`What is the energy of one mole of photons of wavelength $400\ \text{nm}$? Take $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$ and $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$.`,
          options: [
            { id: "A", text: md`$2.99\ \text{kJ/mol}$` },
            { id: "B", text: md`$299\ \text{kJ/mol}$` },
            { id: "C", text: md`$2.99 \times 10^{5}\ \text{kJ/mol}$` },
            { id: "D", text: md`$4.97 \times 10^{-22}\ \text{kJ/mol}$` },
          ],
          correct: "B",
          hints: [
            md`Energy of one photon: $E = hc/\lambda$ with $\lambda = 4.00 \times 10^{-7}\ \text{m}$.`,
            md`Multiply by $N_A$, then divide by $1000$ to convert J to kJ.`,
          ],
          solution: md`$$E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{4.00 \times 10^{-7}} = 4.97 \times 10^{-19}\ \text{J per photon}.$$

$$E_{\text{mol}} = N_A E = (6.022 \times 10^{23})(4.97 \times 10^{-19}) = 2.99 \times 10^{5}\ \text{J/mol} = 299\ \text{kJ/mol}.$$`,
          commonMistakes: [
            md`Option A: using $\lambda = 4 \times 10^{-5}$ (the wavelength in cm) in SI formulas.`,
            md`Option C: getting $2.99 \times 10^5$ in J/mol and forgetting to convert to kJ.`,
            md`Option D: forgetting to multiply by $N_A$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q2",
          topic: "nature-of-electromagnetic-radiation",
          exams: ["jee_main"],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The threshold frequency of a metal is $5.0 \times 10^{14}\ \text{Hz}$. Radiation of frequency $1.0 \times 10^{15}\ \text{Hz}$ falls on it. What is the stopping potential for the emitted photoelectrons? Take $h = 6.626 \times 10^{-34}\ \text{J s}$ and $e = 1.602 \times 10^{-19}\ \text{C}$.`,
          options: [
            { id: "A", text: md`$4.14\ \text{V}$` },
            { id: "B", text: md`$3.31\ \text{V}$` },
            { id: "C", text: md`$2.07\ \text{V}$` },
            { id: "D", text: md`$1.03\ \text{V}$` },
          ],
          correct: "C",
          hints: [
            md`$eV_0 = K_{\max} = h(\nu - \nu_0)$.`,
            md`$\nu - \nu_0 = 5.0 \times 10^{14}\ \text{Hz}$.`,
          ],
          solution: md`$$K_{\max} = h(\nu - \nu_0) = (6.626 \times 10^{-34})(5.0 \times 10^{14}) = 3.31 \times 10^{-19}\ \text{J}.$$

$$V_0 = \frac{K_{\max}}{e} = \frac{3.31 \times 10^{-19}}{1.602 \times 10^{-19}} = 2.07\ \text{V}.$$`,
          commonMistakes: [
            md`Option A: using $h\nu$ instead of $h(\nu - \nu_0)$.`,
            md`Option B: reading the energy $3.31 \times 10^{-19}\ \text{J}$ as $3.31$ volts without dividing by $e$.`,
            md`Option D: halving the kinetic energy, as if $eV_0 = \tfrac12 K_{\max}$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q3",
          topic: "hydrogen-spectrum",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`The shortest wavelength in the Balmer series of hydrogen is $364.6\ \text{nm}$. What is the shortest wavelength in the Lyman series?`,
          options: [
            { id: "A", text: md`$91.2\ \text{nm}$` },
            { id: "B", text: md`$121.5\ \text{nm}$` },
            { id: "C", text: md`$182.3\ \text{nm}$` },
            { id: "D", text: md`$1458\ \text{nm}$` },
          ],
          correct: "A",
          hints: [
            md`The shortest wavelength of a series is its limit, $n_2 \to \infty$: $\dfrac{1}{\lambda_\infty} = \dfrac{R_H}{n_1^2}$.`,
            md`So $\lambda_\infty \propto n_1^2$. Compare $n_1 = 1$ with $n_1 = 2$.`,
          ],
          solution: md`For a series limit, $\lambda_\infty = n_1^2/R_H$, so $\lambda_\infty \propto n_1^2$:

$$\frac{\lambda_{\text{Lyman}}}{\lambda_{\text{Balmer}}} = \frac{1^2}{2^2} = \frac14 \quad\Rightarrow\quad \lambda_{\text{Lyman}} = \frac{364.6}{4} = 91.2\ \text{nm}.$$`,
          commonMistakes: [
            md`Option B: this is the **longest** Lyman wavelength (the $2 \to 1$ line).`,
            md`Option C: using $\lambda \propto n_1$ instead of $n_1^2$.`,
            md`Option D: multiplying by 4 instead of dividing.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q4",
          topic: "bohr-model",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`What is the ratio of the speed of the electron in the first Bohr orbit of hydrogen to its speed in the third Bohr orbit of $\ce{Li^2+}$ ($Z = 3$)?`,
          options: [
            { id: "A", text: "1 : 3" },
            { id: "B", text: "3 : 1" },
            { id: "C", text: "1 : 1" },
            { id: "D", text: "1 : 9" },
          ],
          correct: "C",
          hints: [
            md`In the Bohr model, $v_n \propto \dfrac{Z}{n}$.`,
            md`Compute $Z/n$ for H ($Z = 1$, $n = 1$) and for $\ce{Li^2+}$ ($Z = 3$, $n = 3$).`,
          ],
          solution: md`$v_n = 2.18 \times 10^{6}\,\dfrac{Z}{n}\ \text{m/s}$.

- H, $n = 1$: $Z/n = 1/1 = 1$.
- $\ce{Li^2+}$, $n = 3$: $Z/n = 3/3 = 1$.

The speeds are equal: the ratio is $1 : 1$.`,
          commonMistakes: [
            md`Option A or B: accounting for only one of $Z$ and $n$.`,
            md`Option D: using $Z^2/n^2$, which is how the energy scales, not the speed.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q5",
          topic: "bohr-model",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`For which of the following hydrogen-like ions does one of the Bohr orbits have a radius **exactly equal** to the radius of the first Bohr orbit of hydrogen?`,
          options: [
            { id: "A", text: md`$\ce{He+}$ ($Z = 2$)` },
            { id: "B", text: md`$\ce{Li^2+}$ ($Z = 3$)` },
            { id: "C", text: md`$\ce{Be^3+}$ ($Z = 4$)` },
            { id: "D", text: md`$\ce{B^4+}$ ($Z = 5$)` },
          ],
          correct: "C",
          hints: [
            md`$r_n = a_0\,\dfrac{n^2}{Z}$. You need $r_n = a_0$.`,
            md`That requires $n^2 = Z$ with $n$ a whole number.`,
          ],
          solution: md`$r_n = a_0 n^2/Z = a_0$ requires $Z = n^2$, a perfect square. Among $2, 3, 4, 5$, only $Z = 4$ qualifies, with $n = 2$:

$$r_2(\ce{Be^3+}) = a_0 \times \frac{2^2}{4} = a_0 = 52.9\ \text{pm}.$$

For $\ce{He+}$ the orbits have radii $a_0/2, 2a_0, 4.5a_0, \dots$; for $\ce{Li^2+}$, $a_0/3, 4a_0/3, 3a_0, \dots$; for $\ce{B^4+}$, $a_0/5, 4a_0/5, 9a_0/5, \dots$; none equals $a_0$.`,
          commonMistakes: [
            md`Choosing A: assuming $r \propto n/Z$, so that $n = 2$, $Z = 2$ would work.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q6",
          topic: "dual-nature-and-de-broglie-relation",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: "An electron and a proton have the same de Broglie wavelength. Which statement is correct?",
          options: [
            { id: "A", text: "They have the same speed." },
            { id: "B", text: "They have the same kinetic energy." },
            { id: "C", text: "They have the same momentum, and the electron has the greater kinetic energy." },
            { id: "D", text: "They have the same momentum, and the proton has the greater kinetic energy." },
          ],
          correct: "C",
          hints: [
            md`$\lambda = h/p$. What must be equal if $\lambda$ is equal?`,
            md`With equal momentum, $K = \dfrac{p^2}{2m}$. Which particle has the smaller mass?`,
          ],
          solution: md`Equal wavelengths mean equal momenta, since $\lambda = h/p$. The kinetic energy is then $K = \dfrac{p^2}{2m}$, which is larger for the smaller mass. The electron is about $1836$ times lighter than the proton, so it has about $1836$ times the kinetic energy (and $1836$ times the speed).`,
          commonMistakes: [
            "Option A or B: these would hold only for particles of equal mass.",
            "Option D: kinetic energy at fixed momentum is inversely proportional to mass.",
          ],
        },
        {
          key: "structure-of-atom-ct-q7",
          topic: "heisenberg-uncertainty-principle",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 120,
          type: "single_correct",
          stem: md`The speed of an electron is $600\ \text{m/s}$, measured to an accuracy of $0.005\%$. What is the minimum uncertainty in its position? Use $\Delta x \cdot \Delta p \ge h/4\pi$ with $h = 6.626 \times 10^{-34}\ \text{J s}$ and $m_e = 9.11 \times 10^{-31}\ \text{kg}$.`,
          options: [
            { id: "A", text: md`$1.93\ \text{mm}$` },
            { id: "B", text: md`$3.86\ \text{mm}$` },
            { id: "C", text: md`$24.2\ \text{mm}$` },
            { id: "D", text: md`$0.0193\ \text{mm}$` },
          ],
          correct: "A",
          hints: [
            md`$\Delta v = \dfrac{0.005}{100} \times 600\ \text{m/s}$.`,
            md`$\Delta x_{\min} = \dfrac{h}{4\pi m_e\,\Delta v}$.`,
          ],
          solution: md`$$\Delta v = \frac{0.005}{100} \times 600 = 0.03\ \text{m/s}.$$

$$\Delta x = \frac{h}{4\pi m_e\,\Delta v} = \frac{6.626 \times 10^{-34}}{4\pi(9.11 \times 10^{-31})(0.03)} = \frac{6.626 \times 10^{-34}}{3.43 \times 10^{-31}} = 1.93 \times 10^{-3}\ \text{m} = 1.93\ \text{mm}.$$

A slow electron with a well-known speed can be anywhere within about two millimetres, which is enormous on the atomic scale.`,
          commonMistakes: [
            md`Option B: using $h/2\pi$ instead of the stated $h/4\pi$.`,
            md`Option C: leaving out the factor $4\pi$.`,
            md`Option D: treating $0.005\%$ as the fraction $0.005$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q8",
          topic: "quantum-mechanical-model",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`For a hydrogen orbital, the plot of $\psi$ against $r$ is **non-zero at the nucleus** and crosses zero **twice** at finite $r$ before approaching zero at large $r$. Which orbital is it?`,
          options: [
            { id: "A", text: "2s" },
            { id: "B", text: "3s" },
            { id: "C", text: "3p" },
            { id: "D", text: "4p" },
          ],
          correct: "B",
          hints: [
            md`Which orbitals have $\psi \ne 0$ at $r = 0$?`,
            md`Each zero crossing at finite $r$ is a radial node: radial nodes $= n - l - 1$.`,
          ],
          solution: md`$\psi \ne 0$ at the nucleus only for s orbitals ($l = 0$); every orbital with $l \ge 1$ has $\psi = 0$ there, which rules out 3p and 4p.

Two zero crossings means two radial nodes: $n - 0 - 1 = 2$, so $n = 3$. The orbital is **3s**. (2s has only one radial node. 4p does have two radial nodes, but its $\psi$ is zero at the nucleus.)`,
          commonMistakes: [
            md`Choosing D: 4p has $4 - 1 - 1 = 2$ radial nodes but $\psi(0) = 0$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q9",
          topic: "quantum-numbers",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which set of quantum numbers $(n, l, m_l, m_s)$ can describe the outermost electron of a ground-state potassium atom ($Z = 19$)?`,
          options: [
            { id: "A", text: md`$\left(4, 1, 0, +\tfrac12\right)$` },
            { id: "B", text: md`$\left(3, 2, -1, +\tfrac12\right)$` },
            { id: "C", text: md`$\left(4, 0, 0, +\tfrac12\right)$` },
            { id: "D", text: md`$\left(4, 0, 1, -\tfrac12\right)$` },
          ],
          correct: "C",
          hints: [
            md`Potassium is $[\text{Ar}]\,4s^1$.`,
            md`For an s orbital, $l = 0$ and therefore $m_l = 0$.`,
          ],
          solution: md`Potassium's outermost electron is in 4s: $n = 4$, $l = 0$, $m_l = 0$, $m_s = \pm\tfrac12$. Set C fits.

A describes a 4p electron and B a 3d electron; neither is occupied in ground-state potassium. D is not allowed at all, because $m_l = 1$ requires $l \ge 1$.`,
          commonMistakes: [
            "Choosing B: the 19th electron enters 4s, not 3d, because 4s is lower in energy in potassium.",
          ],
        },
        {
          key: "structure-of-atom-ct-q10",
          topic: "shapes-of-orbitals",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which orbital has the $xz$-plane and the $yz$-plane as its two nodal planes?`,
          options: [
            { id: "A", text: md`$d_{xy}$` },
            { id: "B", text: md`$d_{x^2-y^2}$` },
            { id: "C", text: md`$d_{z^2}$` },
            { id: "D", text: md`$p_z$` },
          ],
          correct: "A",
          hints: [
            md`The $xz$-plane is $y = 0$ and the $yz$-plane is $x = 0$. Which orbital's wave function contains the factor $xy$?`,
            "Its lobes lie between the x and y axes.",
          ],
          solution: md`The angular part of $d_{xy}$ is proportional to $xy$, which vanishes when $x = 0$ (the $yz$-plane) or $y = 0$ (the $xz$-plane). Its four lobes lie in the $xy$-plane between the axes.

$d_{x^2-y^2}$ has nodal planes $x = \pm y$; $d_{z^2}$ has conical nodes and no nodal plane; $p_z$ has only one nodal plane, the $xy$-plane.`,
          commonMistakes: [
            md`Choosing B: its nodal planes are the diagonal planes $x = y$ and $x = -y$.`,
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter a numerical answer, rounded as the question asks. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "structure-of-atom-ct-q11",
          topic: "hydrogen-spectrum",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 164,
          tolerance: 1,
          unit: "nm",
          stem: md`Calculate the wavelength, in nm, of the photon emitted when the electron of a $\ce{He+}$ ion falls from $n = 3$ to $n = 2$. Take $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$ and give your answer to the nearest integer.`,
          hints: [
            md`For a hydrogen-like ion, $\dfrac{1}{\lambda} = R_H Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$ with $Z = 2$.`,
            md`$\dfrac{1}{4} - \dfrac{1}{9} = \dfrac{5}{36}$.`,
          ],
          solution: md`$$\frac{1}{\lambda} = R_H Z^2\left(\frac14 - \frac19\right) = 1.097 \times 10^{7} \times 4 \times \frac{5}{36} = 6.094 \times 10^{6}\ \text{m}^{-1}.$$

$$\lambda = \frac{1}{6.094 \times 10^{6}} = 1.641 \times 10^{-7}\ \text{m} = 164\ \text{nm}.$$

This is one quarter of the hydrogen $3 \to 2$ wavelength ($656\ \text{nm}$), and it lies in the ultraviolet.`,
          commonMistakes: [
            md`Forgetting $Z^2$ and getting $656\ \text{nm}$.`,
            md`Using $Z$ instead of $Z^2$ and getting $328\ \text{nm}$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q12",
          topic: "bohr-model",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "integer",
          answer: 6,
          stem: md`In a hydrogen-like ion, the photon emitted when the electron falls from $n = 3$ to $n = 2$ has an energy of $68.0\ \text{eV}$. Find the atomic number $Z$ of the ion. Use $E_n = -13.6\,Z^2/n^2\ \text{eV}$.`,
          hints: [
            md`$\Delta E = 13.6 Z^2\left(\dfrac{1}{4} - \dfrac{1}{9}\right)\ \text{eV}$.`,
            md`$13.6 \times \dfrac{5}{36} = 1.889$. Solve $1.889\,Z^2 = 68.0$.`,
          ],
          solution: md`$$\Delta E = 13.6\,Z^2\left(\frac{1}{4} - \frac{1}{9}\right) = 13.6\,Z^2 \times \frac{5}{36} = 1.889\,Z^2\ \text{eV}.$$

$$1.889\,Z^2 = 68.0 \quad\Rightarrow\quad Z^2 = 36 \quad\Rightarrow\quad Z = 6.$$

The ion is $\ce{C^5+}$.`,
          commonMistakes: [
            md`Reporting $Z^2 = 36$ instead of $Z = 6$.`,
            md`Solving with $Z$ instead of $Z^2$ and getting $36$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q13",
          topic: "dual-nature-and-de-broglie-relation",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "numerical",
          answer: 2.86,
          tolerance: 0.015,
          unit: "pm",
          stem: md`A proton ($m_p = 1.67 \times 10^{-27}\ \text{kg}$, charge $1.602 \times 10^{-19}\ \text{C}$) is accelerated from rest through a potential difference of $100\ \text{V}$. Find its de Broglie wavelength in picometres, to two decimal places. Take $h = 6.626 \times 10^{-34}\ \text{J s}$.`,
          hints: [
            md`The kinetic energy gained is $K = qV$, so $\lambda = \dfrac{h}{\sqrt{2m_p qV}}$.`,
            md`$2m_p qV = 2(1.67 \times 10^{-27})(1.602 \times 10^{-19})(100)$.`,
          ],
          solution: md`$$2m_p qV = 2(1.67 \times 10^{-27})(1.602 \times 10^{-19})(100) = 5.351 \times 10^{-44}\ \text{kg}^2\,\text{m}^2\,\text{s}^{-2}.$$

$$\sqrt{5.351 \times 10^{-44}} = 2.313 \times 10^{-22}\ \text{kg m/s}.$$

$$\lambda = \frac{6.626 \times 10^{-34}}{2.313 \times 10^{-22}} = 2.86 \times 10^{-12}\ \text{m} = 2.86\ \text{pm}.$$

An electron through the same $100\ \text{V}$ has $\lambda \approx 123\ \text{pm}$, about $43$ times longer, because $\lambda \propto 1/\sqrt{m}$ at equal kinetic energy.`,
          commonMistakes: [
            md`Using the electron shortcut $1.23/\sqrt{V}\ \text{nm}$, which applies only to electrons.`,
            md`Forgetting the square root.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q14",
          topic: "aufbau-pauli-and-hund",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 17,
          stem: md`How many electrons in a ground-state rubidium atom ($Z = 37$) have $n + l = 5$?`,
          hints: [
            md`Write the configuration: Rb is $[\text{Kr}]\,5s^1$. Expand the krypton core.`,
            md`List every occupied subshell with $n + l = 5$: candidates are 3d, 4p and 5s.`,
          ],
          solution: md`Rb: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^{10}\,4s^2\,4p^6\,5s^1$.

Subshells with $n + l = 5$:

- 3d ($3 + 2$): 10 electrons
- 4p ($4 + 1$): 6 electrons
- 5s ($5 + 0$): 1 electron

(4d has $n + l = 6$, and it is empty in Rb anyway.) Total $= 10 + 6 + 1 = 17$.`,
          commonMistakes: [
            "Forgetting the single 5s electron (answer 16).",
            md`Including 4s or 3p, which have $n + l = 4$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q15",
          topic: "electronic-configuration",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "integer",
          answer: 12,
          stem: md`How many electrons in a ground-state chromium atom ($Z = 24$) have the magnetic quantum number $m_l = 0$?`,
          hints: [
            md`Chromium is $[\text{Ar}]\,3d^5\,4s^1$. Write the full configuration.`,
            md`Every s orbital has $m_l = 0$; each p and d subshell has exactly one orbital with $m_l = 0$. How many electrons are in each of those orbitals?`,
          ],
          solution: md`Cr: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^5\,4s^1$.

- s orbitals ($m_l = 0$ only): $1s^2 + 2s^2 + 3s^2 + 4s^1 = 7$
- 2p and 3p are full, so their $m_l = 0$ orbitals hold $2 + 2 = 4$
- $3d^5$ is half-filled: each of the five d orbitals, including $m_l = 0$, holds one electron: $1$

Total $= 7 + 4 + 1 = 12$.`,
          commonMistakes: [
            md`Writing Cr as $3d^4\,4s^2$, which makes the count depend on which d orbital is empty.`,
            "Counting only s electrons.",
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
          key: "structure-of-atom-ct-q16",
          topic: "bohr-model",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`For an electron in the $n$th Bohr orbit of a hydrogen-like species of atomic number $Z$, which of the following is/are correct?`,
          options: [
            { id: "A", text: md`The ratio of its kinetic energy to its total energy is $-1$.` },
            { id: "B", text: md`Its time period of revolution is proportional to $n^3/Z^2$.` },
            { id: "C", text: md`The radius of the second orbit of $\ce{He+}$ equals the radius of the first orbit of hydrogen.` },
            { id: "D", text: md`The energy of the electron in the second orbit of $\ce{He+}$ equals its energy in the first orbit of hydrogen.` },
          ],
          correct: ["A", "B", "D"],
          hints: [
            md`Recall $r_n \propto n^2/Z$, $v_n \propto Z/n$, $E_n \propto -Z^2/n^2$ and $K = -E$.`,
            md`Time period $T = 2\pi r/v$.`,
          ],
          solution: md`- **A — correct.** $K = -E$, so $K/E = -1$.
- **B — correct.** $T = \dfrac{2\pi r_n}{v_n} \propto \dfrac{n^2/Z}{Z/n} = \dfrac{n^3}{Z^2}$.
- **C — incorrect.** $r_2(\ce{He+}) = a_0 \times \dfrac{4}{2} = 2a_0$, twice the first hydrogen radius.
- **D — correct.** $E_2(\ce{He+}) = -13.6 \times \dfrac{4}{4} = -13.6\ \text{eV} = E_1(\text{H})$.`,
          commonMistakes: [
            md`Marking C by assuming that radius and energy scale the same way with $Z$: the radius goes as $n^2/Z$, the energy as $Z^2/n^2$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q17",
          topic: "quantum-mechanical-model",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "multiple_correct",
          stem: "Which of the following statements about the quantum mechanical picture of the hydrogen atom is/are correct?",
          options: [
            { id: "A", text: "The 2s and 2p orbitals have the same energy." },
            { id: "B", text: "A 3d orbital has one radial node." },
            { id: "C", text: "A 4f orbital has three angular nodes and no radial node." },
            { id: "D", text: "For the 1s orbital, the radial probability density 4πr²ψ² is greatest at the nucleus." },
          ],
          correct: ["A", "C"],
          hints: [
            md`In hydrogen the energy depends on $n$ only.`,
            md`Radial nodes $= n - l - 1$, angular nodes $= l$. Distinguish $\psi^2$ from $4\pi r^2\psi^2$.`,
          ],
          solution: md`- **A — correct.** In a one-electron atom, orbitals with the same $n$ are degenerate.
- **B — incorrect.** 3d: $n - l - 1 = 3 - 2 - 1 = 0$ radial nodes.
- **C — correct.** 4f: $l = 3$ angular nodes; $4 - 3 - 1 = 0$ radial nodes.
- **D — incorrect.** $\psi^2$ is greatest at the nucleus, but $4\pi r^2\psi^2$ is zero at $r = 0$ and peaks at $r = a_0 = 52.9\ \text{pm}$.`,
          commonMistakes: [
            md`Marking D by confusing the probability density $\psi^2$ with the radial probability $4\pi r^2\psi^2$.`,
          ],
        },
        {
          key: "structure-of-atom-ct-q18",
          topic: "electronic-configuration",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: "Which of the following statements about ground-state configurations is/are correct? (Atomic numbers: Cr 24, Fe 26, Ni 28, Cu 29.)",
          options: [
            { id: "A", text: md`$\ce{Cu+}$ has the configuration $[\text{Ar}]\,3d^{10}$.` },
            { id: "B", text: md`$\ce{Fe^3+}$ has five unpaired electrons.` },
            { id: "C", text: "A chromium atom has six unpaired electrons." },
            { id: "D", text: md`$\ce{Ni^2+}$ has three unpaired electrons.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            "Cr and Cu are exceptions; cations lose 4s electrons before 3d.",
            md`For $d^k$ with $k > 5$, the number of unpaired electrons is $10 - k$.`,
          ],
          solution: md`- **A — correct.** Cu is $[\text{Ar}]\,3d^{10}\,4s^1$; removing the 4s electron gives $[\text{Ar}]\,3d^{10}$.
- **B — correct.** Fe is $[\text{Ar}]\,3d^6\,4s^2$; $\ce{Fe^3+}$ is $[\text{Ar}]\,3d^5$, with all five d electrons unpaired.
- **C — correct.** Cr is $[\text{Ar}]\,3d^5\,4s^1$: $5 + 1 = 6$ unpaired electrons.
- **D — incorrect.** Ni is $[\text{Ar}]\,3d^8\,4s^2$; $\ce{Ni^2+}$ is $[\text{Ar}]\,3d^8$, with $10 - 8 = 2$ unpaired electrons.`,
          commonMistakes: [
            md`Rejecting C by writing Cr as $3d^4\,4s^2$ (4 unpaired).`,
            md`Marking D by counting the unpaired electrons of $\ce{Co^2+}$ ($3d^7$) instead.`,
          ],
        },
      ],
    },
  ],
};
