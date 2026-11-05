import { md, type TopicContent } from "../../../types";

export const bohrModel: TopicContent = {
  slug: "bohr-model",
  name: "Bohr model: energies and radii of orbits",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main:
      "Bohr model of a hydrogen atom - its postulates, derivation of the relations for the energy of the electron and radii of the different orbits, limitations of Bohr's model",
    jee_advanced: "Bohr model",
  },
  prerequisites: ["hydrogen-spectrum"],
  subtopics: [
    { slug: "postulates", name: "Bohr's postulates" },
    { slug: "radius-velocity-energy", name: "Radius, speed and energy of the nth orbit" },
    { slug: "spectrum-explained", name: "Explaining the hydrogen spectrum" },
    { slug: "limitations", name: "Limitations of the Bohr model" },
  ],
  objectives: [
    "State Bohr's postulates and explain how they avoid the collapse predicted for Rutherford's atom.",
    "Derive the radius, speed and energy of the electron in the nth orbit of a hydrogen-like species.",
    "Calculate orbit radii, speeds, kinetic, potential and total energies, ionisation and excitation energies for H, He⁺, Li²⁺ and similar ions.",
    "Derive the Rydberg formula from the Bohr energies and list the limitations of the model.",
  ],
  misconceptions: [
    "Thinking a more negative energy means a less stable state: the most negative energy (n = 1) is the most tightly bound and most stable.",
    "Taking kinetic energy as negative because the total energy is negative: KE is always positive; the potential energy is −2 KE and the total energy is −KE.",
    "Writing r ∝ n instead of r ∝ n²/Z, or forgetting Z for ions such as He⁺ and Li²⁺.",
    "Assuming Bohr's model works for any atom: it works only for one-electron (hydrogen-like) species.",
  ],
  keyFormulas: [
    { latex: String.raw`m_e v r = \frac{nh}{2\pi}`, description: "Quantisation of angular momentum (n = 1, 2, 3, …)" },
    { latex: String.raw`r_n = 52.9\,\frac{n^2}{Z}\ \text{pm}`, description: "Radius of the nth orbit of a hydrogen-like species" },
    { latex: String.raw`v_n = 2.18 \times 10^{6}\,\frac{Z}{n}\ \text{m/s}`, description: "Speed of the electron in the nth orbit" },
    { latex: String.raw`E_n = -13.6\,\frac{Z^2}{n^2}\ \text{eV} = -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\ \text{J}`, description: "Total energy of the electron in the nth orbit" },
    { latex: String.raw`K = -E_n, \qquad U = 2E_n`, description: "Kinetic and potential energy in terms of the total energy" },
    { latex: String.raw`\Delta E = h\nu = E_{n_2} - E_{n_1}`, description: "Energy of the photon for a jump between orbits" },
  ],
  lesson: {
    title: "Bohr Model: Energies and Radii of Orbits",
    overview: md`Rutherford's nuclear atom had a fatal flaw: an electron circling a nucleus is accelerating, and classical physics says an accelerating charge radiates energy, so the electron should spiral into the nucleus in a fraction of a second. Niels Bohr (1913) rescued the atom with a few bold postulates that combined Newton's mechanics with Planck's quantum idea. In this lesson you will state those postulates, derive the radius, speed and energy of each orbit, use them to explain every line of the hydrogen spectrum, and see where the model breaks down.`,
    sections: [
      {
        kind: "concept",
        id: "postulates",
        title: "Bohr's postulates",
        markdown: md`Bohr kept Rutherford's picture of a small, positive nucleus with an electron moving around it, but added three rules.

1. **Stationary states.** The electron moves only in certain circular orbits around the nucleus, called **stationary states** or energy levels. While it stays in one of them it **does not radiate energy**; its energy is constant.
2. **Quantised angular momentum.** The allowed orbits are those in which the electron's angular momentum is a whole-number multiple of $h/2\pi$:

$$m_e v r = n\,\frac{h}{2\pi}, \qquad n = 1, 2, 3, \dots$$

   The integer $n$ is the **principal quantum number**; the orbits are numbered $n = 1$ (the K shell), $2$ (L), $3$ (M), and so on.
3. **Transitions.** The electron can jump from one stationary state to another. It **absorbs** energy to move to a higher orbit and **emits** energy to fall to a lower one, always as a single photon whose energy equals the difference between the levels (the **Bohr frequency rule**):

$$\Delta E = E_{n_2} - E_{n_1} = h\nu.$$

The lowest-energy orbit ($n = 1$) is the **ground state**; all others are **excited states**. Postulate 1 simply forbids the classical collapse, and postulate 3 is where Planck's quantum enters: discrete orbits mean discrete energies, and discrete energies mean discrete spectral lines.`,
      },
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving the radius, speed and energy",
        markdown: md`Consider one electron (charge $-e$, mass $m_e$) moving in a circle of radius $r$ around a nucleus of charge $+Ze$. Write $k = \dfrac{1}{4\pi\varepsilon_0} = 8.99 \times 10^{9}\ \text{N m}^2\,\text{C}^{-2}$.

**Step 1: the force balance.** The Coulomb attraction provides the centripetal force:

$$\frac{m_e v^2}{r} = \frac{kZe^2}{r^2} \quad\Rightarrow\quad m_e v^2 = \frac{kZe^2}{r}. \qquad (1)$$

**Step 2: the quantum condition.** From postulate 2, $v = \dfrac{nh}{2\pi m_e r}$. $\quad (2)$

**Step 3: the radius.** Substitute (2) into (1):

$$m_e \frac{n^2h^2}{4\pi^2 m_e^2 r^2} = \frac{kZe^2}{r} \quad\Rightarrow\quad r_n = \frac{n^2h^2}{4\pi^2 m_e k Z e^2}.$$

For $n = 1$, $Z = 1$ this is the **Bohr radius** $a_0 = 52.9\ \text{pm}$ ($0.529$ Å). So

$$r_n = a_0\,\frac{n^2}{Z} = 52.9\,\frac{n^2}{Z}\ \text{pm}.$$

**Step 4: the speed.** Put $r_n$ back into (2):

$$v_n = \frac{2\pi k Z e^2}{nh} = 2.18 \times 10^{6}\,\frac{Z}{n}\ \text{m/s}.$$

**Step 5: the energy.** From (1), the kinetic energy is $K = \tfrac12 m_e v^2 = \dfrac{kZe^2}{2r}$. The potential energy of the electron in the field of the nucleus is $U = -\dfrac{kZe^2}{r}$. Hence

$$E = K + U = -\frac{kZe^2}{2r}, \qquad\text{so}\qquad K = -E, \quad U = 2E.$$

Substituting $r_n$:

$$E_n = -\frac{2\pi^2 m_e k^2 Z^2 e^4}{n^2h^2} = -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\ \text{J} = -13.6\,\frac{Z^2}{n^2}\ \text{eV}.$$

**Reading the results.**

| Quantity | Depends on | As $n$ increases |
|---|---|---|
| radius $r_n$ | $n^2/Z$ | grows rapidly |
| speed $v_n$ | $Z/n$ | falls |
| energy $E_n$ | $-Z^2/n^2$ | rises towards $0$ |

The energy is **negative** because the zero is chosen with the electron at rest infinitely far from the nucleus ($n \to \infty$). A bound electron has less energy than a free one; the more negative $E_n$, the more tightly bound the electron.`,
      },
      {
        kind: "example",
        id: "example-li2-plus",
        title: "Worked example: the second orbit of Li²⁺",
        problem: md`For the electron in the $n = 2$ orbit of $\ce{Li^2+}$ ($Z = 3$), find (a) the radius, (b) the speed, (c) the total, kinetic and potential energies in eV and (d) the energy needed to remove the electron from this orbit. Use $a_0 = 52.9\ \text{pm}$, $v_1 = 2.18 \times 10^{6}\ \text{m/s}$ and $E_1 = -13.6\ \text{eV}$ for hydrogen.`,
        solution: md`**(a)** $r_2 = 52.9 \times \dfrac{2^2}{3} = 52.9 \times \dfrac{4}{3} = 70.5\ \text{pm}$.

**(b)** $v_2 = 2.18 \times 10^{6} \times \dfrac{3}{2} = 3.27 \times 10^{6}\ \text{m/s}$, about $1\%$ of the speed of light.

**(c)** $E_2 = -13.6 \times \dfrac{3^2}{2^2} = -13.6 \times \dfrac{9}{4} = -30.6\ \text{eV}$.

Then $K = -E_2 = +30.6\ \text{eV}$ and $U = 2E_2 = -61.2\ \text{eV}$. Check: $K + U = 30.6 - 61.2 = -30.6\ \text{eV}$. ✓

**(d)** Removing the electron means taking it to $n = \infty$, where $E = 0$:

$$\Delta E = 0 - (-30.6) = 30.6\ \text{eV}.$$

Notice that the second orbit of $\ce{Li^2+}$ ($70.5\ \text{pm}$) is only a little larger than the first orbit of hydrogen ($52.9\ \text{pm}$), because $n^2/Z = 4/3$, and that the triple nuclear charge binds this excited electron more than twice as strongly as the ground-state electron of hydrogen ($30.6\ \text{eV}$ against $13.6\ \text{eV}$).`,
      },
      {
        kind: "concept",
        id: "spectrum-explained",
        title: "How the model explains the hydrogen spectrum",
        markdown: md`When the electron falls from $n_2$ to $n_1$, the photon carries away the energy difference:

$$h\nu = E_{n_2} - E_{n_1} = 2.18 \times 10^{-18} Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\ \text{J}.$$

Dividing by $hc$ gives the wavenumber:

$$\bar{\nu} = \frac{2.18 \times 10^{-18}}{hc}\, Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right).$$

The constant $\dfrac{2.18 \times 10^{-18}}{(6.626 \times 10^{-34})(3.0 \times 10^8)} = 1.097 \times 10^{7}\ \text{m}^{-1}$ is exactly the measured Rydberg constant. Bohr's model therefore **derives** Rydberg's empirical formula, with $n_1$ and $n_2$ identified as the orbits involved. Absorption lines are the same jumps in reverse.

Two energies are named often:

- **Ionisation energy** from the ground state: $E_\infty - E_1 = 13.6 Z^2\ \text{eV}$ (for hydrogen $13.6\ \text{eV}$, or $1312\ \text{kJ/mol}$).
- **Excitation energy** from $n_1$ to $n_2$: $13.6 Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{eV}$. The first excitation energy of hydrogen ($1 \to 2$) is $10.2\ \text{eV}$.

**Limitations.** The Bohr model, for all its success with one-electron species, fails to:

- explain the spectra of atoms with more than one electron (even neutral helium);
- explain the fine structure of lines (closely spaced doublets seen in high-resolution spectra);
- explain the splitting of lines in a magnetic field (**Zeeman effect**) or an electric field (**Stark effect**);
- explain why atoms combine to form molecules with definite shapes;
- agree with the dual nature of matter and the uncertainty principle, which rule out a precisely defined circular path (you will meet both in the next two topics).`,
      },
      {
        kind: "check",
        id: "check-scaling",
        title: "Quick check",
        prompt: md`The electron of a hydrogen atom moves from the $n = 2$ orbit to the $n = 4$ orbit. Which statement is correct?`,
        options: [
          { id: "A", text: "Its orbit radius doubles and its speed halves." },
          { id: "B", text: "Its orbit radius becomes four times as large and its kinetic energy becomes one-fourth." },
          { id: "C", text: "Its kinetic energy increases because its total energy increases." },
          { id: "D", text: "Its speed doubles because it is farther from the nucleus." },
        ],
        correctOptionId: "B",
        explanation: md`$r \propto n^2$, so $r_4/r_2 = 16/4 = 4$. The kinetic energy is $K = -E \propto 1/n^2$, so $K_4/K_2 = 4/16 = \tfrac14$. The total energy does rise (from $-3.4\ \text{eV}$ to $-0.85\ \text{eV}$), but the kinetic energy falls; the potential energy rises twice as fast. The speed $v \propto 1/n$ halves, so A is wrong only about the radius.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Postulates: stationary orbits that do not radiate; $m_e v r = nh/2\pi$; a jump emits or absorbs one photon with $h\nu = \Delta E$.
- $r_n = 52.9\,n^2/Z\ \text{pm}$; $\ v_n = 2.18 \times 10^{6}\,Z/n\ \text{m/s}$; $\ E_n = -13.6\,Z^2/n^2\ \text{eV}$.
- $K = -E$, $U = 2E$; the energy is negative because the zero is the free electron at rest at infinity.
- $\Delta E = 13.6 Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{eV}$ reproduces the Rydberg formula, with $R_H = 2.18 \times 10^{-18}/(hc)$.
- Ionisation energy from the ground state $= 13.6 Z^2\ \text{eV}$.
- The model works only for one-electron species and cannot explain multi-electron spectra, fine structure, the Zeeman and Stark effects or molecular shapes.`,
      },
    ],
  },
  notes: md`## Bohr model of the hydrogen atom

### Postulates
1. The electron moves in fixed circular orbits (stationary states) without radiating.
2. Angular momentum is quantised: $m_e v r = nh/2\pi$, $n = 1, 2, 3, \dots$
3. A jump between orbits absorbs or emits one photon: $h\nu = E_{n_2} - E_{n_1}$.

### Derivation outline
Force balance $\dfrac{m_e v^2}{r} = \dfrac{kZe^2}{r^2}$ plus $m_e v r = \dfrac{nh}{2\pi}$ give

$$r_n = \frac{n^2h^2}{4\pi^2 m_e k Z e^2}, \qquad v_n = \frac{2\pi k Z e^2}{nh}, \qquad E_n = -\frac{2\pi^2 m_e k^2 Z^2 e^4}{n^2h^2}.$$

### Results for hydrogen-like species
| Quantity | Formula | Proportional to |
|---|---|---|
| Radius | $52.9\,n^2/Z\ \text{pm}$ | $n^2/Z$ |
| Speed | $2.18 \times 10^{6}\,Z/n\ \text{m/s}$ | $Z/n$ |
| Energy | $-13.6\,Z^2/n^2\ \text{eV}$ | $-Z^2/n^2$ |
| Time period | $2\pi r_n/v_n$ | $n^3/Z^2$ |

- $K = -E_n$, $U = 2E_n$, so $K : U : E = 1 : -2 : -1$.
- $E_1 = -13.6\ \text{eV} = -2.18 \times 10^{-18}\ \text{J}$ for hydrogen; $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.
- Hydrogen levels: $-13.6$, $-3.4$, $-1.51$, $-0.85\ \text{eV}$ for $n = 1$ to $4$.

### Spectrum
$\Delta E = 13.6 Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{eV}$; dividing by $hc$ gives the Rydberg formula with $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$.

- Ionisation energy from level $n$: $13.6 Z^2/n^2\ \text{eV}$.
- Excitation energy $n_1 \to n_2$: the same expression as $\Delta E$.

### Limitations
Fails for multi-electron atoms; cannot explain fine structure, the Zeeman effect or the Stark effect; cannot explain molecular shapes; conflicts with the uncertainty principle (a precise orbit means precise position and momentum together).

### Common mistakes
- Forgetting $Z$ (radius) or $Z^2$ (energy) for ions.
- Giving kinetic energy a negative sign.
- Reading "energy increases with $n$" as "energy becomes larger in magnitude": it becomes less negative.`,
  practice: [
    {
      key: "structure-of-atom-bohr-p1",
      subtopic: "radius-velocity-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The radius of the first Bohr orbit of hydrogen is $52.9\ \text{pm}$. What is the radius of the second orbit of $\ce{He+}$?`,
      options: [
        { id: "A", text: md`$26.45\ \text{pm}$` },
        { id: "B", text: md`$52.9\ \text{pm}$` },
        { id: "C", text: md`$105.8\ \text{pm}$` },
        { id: "D", text: md`$211.6\ \text{pm}$` },
      ],
      correct: "C",
      hints: [
        md`For a hydrogen-like species, $r_n = 52.9\,\dfrac{n^2}{Z}\ \text{pm}$.`,
        md`For $\ce{He+}$, $Z = 2$; here $n = 2$.`,
      ],
      solution: md`$$r_2 = 52.9 \times \frac{2^2}{2} = 52.9 \times 2 = 105.8\ \text{pm}.$$`,
      commonMistakes: [
        md`Choosing $211.6\ \text{pm}$: forgetting to divide by $Z$.`,
        md`Choosing $52.9\ \text{pm}$: dividing by $Z^2$ instead of $Z$.`,
        md`Choosing $26.45\ \text{pm}$: using $n/Z^2$, swapping the roles of $n$ and $Z$.`,
      ],
    },
    {
      key: "structure-of-atom-bohr-p2",
      subtopic: "spectrum-explained",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 48.4,
      tolerance: 0.2,
      unit: "eV",
      stem: md`How much energy, in eV, is needed to excite the electron of a $\ce{He+}$ ion from its ground state ($n = 1$) to the $n = 3$ level? Take the ground-state energy of hydrogen as $-13.6\ \text{eV}$ and give your answer to one decimal place.`,
      hints: [
        md`$E_n = -13.6\,\dfrac{Z^2}{n^2}\ \text{eV}$ with $Z = 2$.`,
        md`The excitation energy is $E_3 - E_1$.`,
      ],
      solution: md`For $\ce{He+}$, $Z^2 = 4$:

$$E_1 = -13.6 \times 4 = -54.4\ \text{eV}, \qquad E_3 = -13.6 \times \frac{4}{9} = -6.04\ \text{eV}.$$

$$\Delta E = E_3 - E_1 = -6.04 - (-54.4) = 48.36\ \text{eV} \approx 48.4\ \text{eV}.$$

Equivalently, $\Delta E = 13.6 \times 4 \times \left(1 - \dfrac19\right) = 54.4 \times \dfrac{8}{9} = 48.4\ \text{eV}$.`,
      commonMistakes: [
        md`Forgetting $Z^2$ and getting $12.1\ \text{eV}$ (the hydrogen value).`,
        md`Using $Z$ instead of $Z^2$ and getting $24.2\ \text{eV}$.`,
      ],
    },
    {
      key: "structure-of-atom-bohr-p3",
      subtopic: "radius-velocity-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The total energy of the electron in a certain Bohr orbit of a hydrogen atom is $-3.4\ \text{eV}$. What are its kinetic energy $K$ and potential energy $U$ in this orbit?`,
      options: [
        { id: "A", text: md`$K = +3.4\ \text{eV}$, $U = -6.8\ \text{eV}$` },
        { id: "B", text: md`$K = -3.4\ \text{eV}$, $U = +6.8\ \text{eV}$` },
        { id: "C", text: md`$K = +6.8\ \text{eV}$, $U = -10.2\ \text{eV}$` },
        { id: "D", text: md`$K = +1.7\ \text{eV}$, $U = -5.1\ \text{eV}$` },
      ],
      correct: "A",
      hints: [
        md`In a Bohr orbit, $K = \dfrac{kZe^2}{2r}$ and $U = -\dfrac{kZe^2}{r}$. How are these related to $E = K + U$?`,
        md`$K = -E$ and $U = 2E$.`,
      ],
      solution: md`For a circular orbit under an inverse-square attraction, $U = -2K$, so $E = K + U = -K$. Therefore

$$K = -E = +3.4\ \text{eV}, \qquad U = 2E = -6.8\ \text{eV}.$$

Check: $3.4 + (-6.8) = -3.4\ \text{eV}$. ✓ (This is the $n = 2$ orbit of hydrogen.)`,
      commonMistakes: [
        md`Option B: kinetic energy can never be negative.`,
        md`Options C and D add up to $-3.4\ \text{eV}$ but do not satisfy $U = -2K$; the sum alone is not enough.`,
      ],
    },
    {
      key: "structure-of-atom-bohr-p4",
      subtopic: "limitations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: "Which of the following can be explained satisfactorily by Bohr's model of the atom?",
      options: [
        { id: "A", text: md`The wavelengths of the lines in the spectrum of the $\ce{He+}$ ion` },
        { id: "B", text: "The splitting of spectral lines in a magnetic field (Zeeman effect)" },
        { id: "C", text: "The line spectrum of the neutral helium atom" },
        { id: "D", text: md`The bent shape of the $\ce{H2O}$ molecule` },
      ],
      correct: "A",
      hints: [
        "Bohr's derivation assumed exactly one electron moving around a nucleus.",
        md`Which option involves a species with a single electron?`,
      ],
      solution: md`Bohr's model treats one electron in the field of a nucleus of charge $Ze$, so it works for every **hydrogen-like** species: H, $\ce{He+}$, $\ce{Li^2+}$, and so on. The lines of $\ce{He+}$ follow $\bar{\nu} = R_H Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$ with $Z = 2$.

It fails for B (the Zeeman effect needs further quantum numbers), C (neutral helium has two electrons that repel each other) and D (the model says nothing about how atoms bond or the shapes of molecules).`,
      commonMistakes: [
        md`Choosing C: neutral helium has two electrons, while $\ce{He+}$ has one; only the ion is hydrogen-like.`,
      ],
    },
    {
      key: "structure-of-atom-bohr-p5",
      subtopic: "radius-velocity-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`The electron of a hydrogen-like ion is in an orbit where its total energy is $-6.04\ \text{eV}$ and its orbit radius is $238\ \text{pm}$. Find the principal quantum number $n$ of this orbit. Use $E_n = -13.6\,Z^2/n^2\ \text{eV}$ and $r_n = 52.9\,n^2/Z\ \text{pm}$.`,
      answer: 3,
      hints: [
        md`The energy gives you $Z/n$, and the radius gives you $n^2/Z$.`,
        md`Multiply them: $\dfrac{n^2}{Z} \times \dfrac{Z}{n} = n$.`,
      ],
      solution: md`From the energy:

$$\frac{Z^2}{n^2} = \frac{6.04}{13.6} = 0.444 \quad\Rightarrow\quad \frac{Z}{n} = 0.667 = \frac{2}{3}.$$

From the radius:

$$\frac{n^2}{Z} = \frac{238}{52.9} = 4.50.$$

Multiplying, $n = \dfrac{n^2}{Z} \times \dfrac{Z}{n} = 4.50 \times 0.667 = 3.0$, so $n = 3$. Then $Z = \tfrac23 \times 3 = 2$: the ion is $\ce{He+}$.

Check: $E_3 = -13.6 \times \tfrac49 = -6.04\ \text{eV}$ and $r_3 = 52.9 \times \tfrac92 = 238\ \text{pm}$. ✓`,
      commonMistakes: [
        md`Assuming the ion is hydrogen ($Z = 1$) and solving the energy alone, which gives a non-integer $n = 1.5$.`,
        md`Reporting $Z = 2$ instead of $n = 3$.`,
      ],
    },
  ],
};
