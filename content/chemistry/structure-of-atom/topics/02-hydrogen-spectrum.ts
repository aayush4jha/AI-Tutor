import { md, type TopicContent } from "../../../types";

export const hydrogenSpectrum: TopicContent = {
  slug: "hydrogen-spectrum",
  name: "Spectrum of the hydrogen atom",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "spectrum of the hydrogen atom",
    jee_advanced: "spectrum of hydrogen atom",
  },
  prerequisites: ["nature-of-electromagnetic-radiation"],
  subtopics: [
    { slug: "line-spectra", name: "Emission and absorption line spectra" },
    { slug: "rydberg-formula", name: "The Rydberg formula and spectral series" },
    { slug: "counting-lines", name: "Series limits and counting spectral lines" },
  ],
  objectives: [
    "Distinguish continuous, emission and absorption spectra, and explain why an element's line spectrum identifies it.",
    "Calculate the wavelength, wavenumber or photon energy of any line of hydrogen or a hydrogen-like ion with the Rydberg formula.",
    "Identify the Lyman, Balmer, Paschen, Brackett and Pfund series by their lower level and spectral region.",
    "Determine the first line, the series limit and the number of possible lines for transitions between given levels.",
  ],
  misconceptions: [
    "Assuming the whole Balmer series is visible: its first four lines are visible, but the series converges to 364.6 nm in the near ultraviolet.",
    "Mixing up n₁ and n₂ in the Rydberg formula: n₁ is the lower level (it fixes the series) and n₂ > n₁ is the upper level.",
    "Thinking a single hydrogen atom falling from n = 5 can emit 10 lines at once: one atom emits at most n₂ − n₁ photons; n(n − 1)/2 lines appear only from a large sample.",
    "Forgetting the factor Z² when applying the formula to He⁺ or Li²⁺.",
  ],
  keyFormulas: [
    { latex: String.raw`\bar{\nu} = \frac{1}{\lambda} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)`, description: "Rydberg formula for hydrogen-like species, n₂ > n₁" },
    { latex: String.raw`R_H = 1.097 \times 10^{7}\ \text{m}^{-1} = 109\,677\ \text{cm}^{-1}`, description: "Rydberg constant for hydrogen" },
    { latex: String.raw`\Delta E = 2.18 \times 10^{-18}\, Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\ \text{J}`, description: "Energy of the photon emitted or absorbed" },
    { latex: String.raw`N_{\text{lines}} = \frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}`, description: "Distinct lines from a large sample falling from n₂ to n₁" },
    { latex: String.raw`\frac{1}{\lambda_{\infty}} = \frac{R_H Z^2}{n_1^2}`, description: "Series limit (n₂ → ∞): the shortest wavelength of a series" },
  ],
  lesson: {
    title: "Spectrum of the Hydrogen Atom",
    overview: md`Heat hydrogen gas in a discharge tube and pass its glow through a prism: instead of a rainbow you see a few sharp, coloured lines on a dark background. Those lines are the atom's signature, and their wavelengths follow a surprisingly simple formula found by Balmer and Rydberg long before anyone could explain it. In this lesson you will learn what line spectra are, use the Rydberg formula to predict every line of hydrogen and of hydrogen-like ions, name the spectral series, and count how many lines a sample can emit. The explanation of the formula comes in the next topic, the Bohr model.`,
    sections: [
      {
        kind: "concept",
        id: "line-spectra",
        title: "Continuous and line spectra",
        markdown: md`A **spectrum** is the pattern obtained when radiation is separated into its wavelengths.

- **Continuous spectrum.** White light from the sun or a filament bulb spreads into an unbroken band of colours from violet to red. Every wavelength in the range is present.
- **Emission spectrum.** When atoms are excited (by heating or an electric discharge) and then emit the absorbed energy, the light contains **only certain wavelengths**. Through a prism it gives bright lines on a dark background: a **line spectrum**, also called an **atomic spectrum**.
- **Absorption spectrum.** When white light passes through a cool gas, the atoms absorb exactly the wavelengths they would emit. The result is a continuous spectrum crossed by **dark lines** at those wavelengths.

Every element has its own characteristic set of lines, like a fingerprint. That is why line spectra are used to identify elements: rubidium and caesium were discovered this way, and helium was first detected as an unexplained yellow line in the spectrum of the sun.

The fact that an atom emits only particular wavelengths means, by $E = hc/\lambda$, that it gives out only **particular amounts of energy**. This is the first strong hint that the energy of an electron in an atom is **quantised**.`,
      },
      {
        kind: "concept",
        id: "rydberg-formula",
        title: "The Rydberg formula and the spectral series",
        markdown: md`In 1885 Johann Balmer noticed that the visible lines of hydrogen fit a simple formula. Johannes Rydberg generalised it to every line of hydrogen:

$$\bar{\nu} = \frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad n_1 = 1, 2, 3, \dots, \quad n_2 = n_1 + 1, n_1 + 2, \dots$$

where $R_H = 109\,677\ \text{cm}^{-1} = 1.097 \times 10^{7}\ \text{m}^{-1}$ is the **Rydberg constant**. For a **hydrogen-like ion** (one electron, nuclear charge $Z$: $\ce{He+}$, $\ce{Li^2+}$, $\ce{Be^3+}$) multiply by $Z^2$:

$$\bar{\nu} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right).$$

Each value of $n_1$ gives a family of lines called a **series**; $n_2$ runs over all larger integers.

| Series | $n_1$ | $n_2$ | Region |
|---|---|---|---|
| Lyman | 1 | 2, 3, 4, … | ultraviolet |
| Balmer | 2 | 3, 4, 5, … | visible (and near ultraviolet) |
| Paschen | 3 | 4, 5, 6, … | infrared |
| Brackett | 4 | 5, 6, 7, … | infrared |
| Pfund | 5 | 6, 7, 8, … | infrared |

The four visible Balmer lines of hydrogen are at about $656\ \text{nm}$ (red, $3 \to 2$), $486\ \text{nm}$ (blue-green, $4 \to 2$), $434\ \text{nm}$ (violet, $5 \to 2$) and $410\ \text{nm}$ (violet, $6 \to 2$).

The energy of the photon for a line follows from $E = hc\bar{\nu}$:

$$\Delta E = hcR_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) = 2.18 \times 10^{-18}\, Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)\ \text{J}.$$`,
      },
      {
        kind: "example",
        id: "example-h-beta",
        title: "Worked example: the blue-green Balmer line",
        problem: md`Find the wavelength (in nm) and the photon energy (in eV) of the line emitted when the electron in a hydrogen atom falls from $n = 4$ to $n = 2$. Which series does it belong to? Take $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$, $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$ and $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.`,
        solution: md`The lower level is $n_1 = 2$, so this is a **Balmer** line. With $Z = 1$, $n_2 = 4$:

$$\frac{1}{\lambda} = R_H\left(\frac{1}{2^2} - \frac{1}{4^2}\right) = R_H\left(\frac{4 - 1}{16}\right) = \frac{3R_H}{16}.$$

$$\lambda = \frac{16}{3 \times 1.097 \times 10^{7}} = 4.862 \times 10^{-7}\ \text{m} = 486.2\ \text{nm}.$$

Photon energy:

$$E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{4.862 \times 10^{-7}} = 4.09 \times 10^{-19}\ \text{J} = 2.55\ \text{eV}.$$

A wavelength of $486\ \text{nm}$ lies in the blue-green part of the visible spectrum. (The shortcut $1240/486.2 = 2.55\ \text{eV}$ agrees.)`,
      },
      {
        kind: "concept",
        id: "limits-and-counting",
        title: "First lines, series limits and counting lines",
        markdown: md`**First line and series limit.** Within a series ($n_1$ fixed):

- The **first line** (longest wavelength, lowest energy) has $n_2 = n_1 + 1$.
- As $n_2$ grows the lines crowd together, approaching the **series limit** at $n_2 \to \infty$, where $1/n_2^2 \to 0$:

$$\frac{1}{\lambda_{\infty}} = \frac{R_H Z^2}{n_1^2}.$$

This is the **shortest wavelength** of the series. For hydrogen: Lyman limit $= 1/R_H = 91.2\ \text{nm}$, Balmer limit $= 4/R_H = 364.6\ \text{nm}$ (just beyond violet, in the ultraviolet).

**How many lines?** An electron in level $n$ can come down in one jump or in several steps. In a **large sample** of atoms, all routes happen, so every pair of levels between $n_2$ and $n_1$ gives a line. The number of pairs chosen from $k = n_2 - n_1 + 1$ levels is

$$N_{\text{lines}} = \frac{k(k-1)}{2} = \frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}.$$

Falling all the way to the ground state from level $n$: $N = n(n-1)/2$. For $n = 4$ that is $6$ lines: $4 \to 3$, $4 \to 2$, $4 \to 1$, $3 \to 2$, $3 \to 1$, $2 \to 1$.

A **single** atom, by contrast, makes one particular sequence of jumps, so it emits at most $n_2 - n_1$ photons (one for each step of $1$).`,
      },
      {
        kind: "check",
        id: "check-shortest",
        title: "Quick check",
        prompt: md`Which of these transitions in a hydrogen atom emits the photon of **shortest** wavelength?`,
        options: [
          { id: "A", text: md`$n = 2 \to n = 1$` },
          { id: "B", text: md`$n = 3 \to n = 1$` },
          { id: "C", text: md`$n = 4 \to n = 1$` },
          { id: "D", text: md`$n = 4 \to n = 2$` },
        ],
        correctOptionId: "C",
        explanation: md`The shortest wavelength means the largest $\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$. The values are $\tfrac{3}{4}$ for A, $\tfrac{8}{9}$ for B, $\tfrac{15}{16}$ for C and $\tfrac{3}{16}$ for D. C is largest, so $4 \to 1$ gives the shortest wavelength, about $97.2\ \text{nm}$. Dropping to a lower $n_1$ matters far more than starting from a higher $n_2$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Excited atoms emit a **line spectrum**; cool atoms absorb the same wavelengths, giving dark lines. Each element's lines are unique.
- Rydberg formula: $\bar{\nu} = R_H Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$, $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$, $n_2 > n_1$.
- Series by lower level: Lyman ($n_1 = 1$, UV), Balmer ($2$, visible), Paschen ($3$), Brackett ($4$), Pfund ($5$), all infrared.
- First line: $n_2 = n_1 + 1$ (longest $\lambda$). Series limit: $n_2 \to \infty$, $\lambda_\infty = n_1^2/(R_H Z^2)$ (shortest $\lambda$).
- A large sample falling from $n_2$ to $n_1$ gives $\dfrac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$ lines; a single atom gives at most $n_2 - n_1$.
- Discrete lines mean discrete energies: the electron's energy in an atom is quantised.`,
      },
    ],
  },
  notes: md`## Spectrum of the hydrogen atom

### Types of spectra
- **Continuous:** all wavelengths present (sunlight, a hot filament).
- **Emission line spectrum:** bright lines from excited atoms on a dark background.
- **Absorption line spectrum:** dark lines in a continuous spectrum, at the wavelengths the atoms absorb (the same wavelengths they emit).
- Each element has a unique set of lines, so spectra identify elements.

### Rydberg formula
$$\bar{\nu} = \frac{1}{\lambda} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad n_2 > n_1$$
- $R_H = 1.097 \times 10^{7}\ \text{m}^{-1} = 109\,677\ \text{cm}^{-1}$; $Z = 1$ for H, $2$ for $\ce{He+}$, $3$ for $\ce{Li^2+}$.
- Photon energy: $\Delta E = 2.18 \times 10^{-18} Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{J} = 13.6 Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{eV}$.

### Series of hydrogen
| Series | $n_1$ | Region |
|---|---|---|
| Lyman | 1 | ultraviolet |
| Balmer | 2 | visible |
| Paschen | 3 | infrared |
| Brackett | 4 | infrared |
| Pfund | 5 | infrared |

- Visible Balmer lines: $656\ \text{nm}$ ($3 \to 2$), $486\ \text{nm}$ ($4 \to 2$), $434\ \text{nm}$ ($5 \to 2$), $410\ \text{nm}$ ($6 \to 2$).
- First line: $n_2 = n_1 + 1$, longest wavelength. Series limit: $n_2 \to \infty$, shortest wavelength, $\lambda_\infty = n_1^2/(R_H Z^2)$.
- Hydrogen limits: Lyman $91.2\ \text{nm}$, Balmer $364.6\ \text{nm}$.

### Counting lines
- Large sample, $n_2 \to n_1$: $\dfrac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$ lines; to the ground state from $n$: $\dfrac{n(n-1)}{2}$.
- One atom: at most $n_2 - n_1$ photons.

### Same wavelength in different species
Two lines have the same wavelength when $Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$ is equal. For $\ce{He+}$ ($Z^2 = 4$), the transition $2n_2 \to 2n_1$ matches the hydrogen line $n_2 \to n_1$.

### Common mistakes
- Swapping $n_1$ and $n_2$ (getting a negative wavenumber).
- Forgetting $Z^2$ for ions.
- Treating the Balmer series limit as visible.
- Using the large-sample formula for a single atom.`,
  practice: [
    {
      key: "structure-of-atom-hspec-p1",
      subtopic: "rydberg-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The line emitted when the electron of a hydrogen atom falls from $n = 5$ to $n = 2$ belongs to which series, and in which region of the spectrum does it lie?`,
      options: [
        { id: "A", text: "Lyman series, ultraviolet" },
        { id: "B", text: "Balmer series, visible" },
        { id: "C", text: "Paschen series, infrared" },
        { id: "D", text: "Balmer series, infrared" },
      ],
      correct: "B",
      hints: [
        "The series is fixed by the lower level of the transition.",
        md`$n_1 = 2$ is the Balmer series. Estimate the wavelength with $1/\lambda = R_H\left(\tfrac14 - \tfrac{1}{25}\right)$.`,
      ],
      solution: md`The lower level is $n_1 = 2$, so the line belongs to the **Balmer series**. Its wavelength:

$$\frac{1}{\lambda} = 1.097 \times 10^{7}\left(\frac{1}{4} - \frac{1}{25}\right) = 1.097 \times 10^{7} \times 0.21 = 2.304 \times 10^{6}\ \text{m}^{-1},$$

$$\lambda = 4.34 \times 10^{-7}\ \text{m} = 434\ \text{nm},$$

which is violet light, in the **visible** region.`,
      commonMistakes: [
        "Naming the series after the upper level (n = 5 is not the Pfund series here; Pfund lines end on n = 5).",
        "Assuming every Balmer line is infrared or ultraviolet; its first four lines are visible.",
      ],
    },
    {
      key: "structure-of-atom-hspec-p2",
      subtopic: "rydberg-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 656,
      tolerance: 3,
      unit: "nm",
      stem: md`Calculate the wavelength of the first line of the Balmer series of hydrogen, in nanometres, to the nearest integer. Take $R_H = 1.097 \times 10^{7}\ \text{m}^{-1}$.`,
      hints: [
        md`The first line of a series has $n_2 = n_1 + 1$. For Balmer, $n_1 = 2$.`,
        md`$\dfrac{1}{\lambda} = R_H\left(\dfrac{1}{4} - \dfrac{1}{9}\right) = \dfrac{5R_H}{36}$.`,
      ],
      solution: md`For the first Balmer line, $n_1 = 2$ and $n_2 = 3$:

$$\frac{1}{\lambda} = R_H\left(\frac{1}{4} - \frac{1}{9}\right) = \frac{5R_H}{36}.$$

$$\lambda = \frac{36}{5 \times 1.097 \times 10^{7}} = 6.563 \times 10^{-7}\ \text{m} = 656.3\ \text{nm} \approx 656\ \text{nm}.$$

This is the red line of hydrogen (often called $\text{H}_\alpha$).`,
      commonMistakes: [
        md`Using $n_2 \to \infty$ (the series limit, $364.6\ \text{nm}$) instead of $n_2 = 3$.`,
        md`Inverting the fraction and reporting $5/(36R_H)$, which is not a wavelength of the right size.`,
      ],
    },
    {
      key: "structure-of-atom-hspec-p3",
      subtopic: "counting-lines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In a large sample of hydrogen atoms, all the electrons are excited to the $n = 5$ level. How many different spectral lines can appear in the emission spectrum as the electrons return to the ground state?`,
      options: [
        { id: "A", text: "4" },
        { id: "B", text: "5" },
        { id: "C", text: "10" },
        { id: "D", text: "15" },
      ],
      correct: "C",
      hints: [
        "In a large sample, every possible jump between two of the levels n = 1 to n = 5 occurs somewhere.",
        md`Count the pairs of levels: $\dfrac{n(n-1)}{2}$ with $n = 5$.`,
      ],
      solution: md`Each distinct line corresponds to a distinct pair of levels among $n = 1, 2, 3, 4, 5$:

$$N = \frac{n(n-1)}{2} = \frac{5 \times 4}{2} = 10.$$

They are $5 \to 4, 3, 2, 1$ (four lines), $4 \to 3, 2, 1$ (three), $3 \to 2, 1$ (two) and $2 \to 1$ (one): $4 + 3 + 2 + 1 = 10$.`,
      commonMistakes: [
        "Choosing 4: that is the maximum number of photons a single atom can emit, not the number of distinct lines from a sample.",
        md`Choosing 15: using $n(n+1)/2$ instead of $n(n-1)/2$.`,
      ],
    },
    {
      key: "structure-of-atom-hspec-p4",
      subtopic: "counting-lines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`For the hydrogen atom, what is the ratio of the **longest** wavelength in the Lyman series to the **shortest** wavelength in the Balmer series?`,
      options: [
        { id: "A", text: md`$\dfrac{1}{4}$` },
        { id: "B", text: md`$\dfrac{1}{3}$` },
        { id: "C", text: md`$\dfrac{5}{27}$` },
        { id: "D", text: md`$3$` },
      ],
      correct: "B",
      hints: [
        md`The longest wavelength of a series is its first line ($n_2 = n_1 + 1$); the shortest is its series limit ($n_2 \to \infty$).`,
        md`Lyman longest: $\dfrac{1}{\lambda} = R_H\left(1 - \tfrac14\right)$. Balmer shortest: $\dfrac{1}{\lambda} = \dfrac{R_H}{4}$.`,
      ],
      solution: md`**Lyman, longest** ($2 \to 1$): $\dfrac{1}{\lambda_L} = R_H\left(1 - \dfrac{1}{4}\right) = \dfrac{3R_H}{4}$, so $\lambda_L = \dfrac{4}{3R_H}$.

**Balmer, shortest** ($\infty \to 2$): $\dfrac{1}{\lambda_B} = \dfrac{R_H}{4}$, so $\lambda_B = \dfrac{4}{R_H}$.

$$\frac{\lambda_L}{\lambda_B} = \frac{4/(3R_H)}{4/R_H} = \frac{1}{3}.$$

(Numerically $121.5\ \text{nm} / 364.6\ \text{nm} = 0.333$.)`,
      commonMistakes: [
        md`Choosing $\tfrac14$: comparing the two series **limits** instead.`,
        md`Choosing $\tfrac{5}{27}$: comparing the two **first** lines instead.`,
        md`Choosing $3$: inverting the ratio.`,
      ],
    },
    {
      key: "structure-of-atom-hspec-p5",
      subtopic: "rydberg-formula",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Which transition in the $\ce{He+}$ ion ($Z = 2$) emits a photon of the **same wavelength** as the first line of the Lyman series of hydrogen?`,
      options: [
        { id: "A", text: md`$n = 2 \to n = 1$` },
        { id: "B", text: md`$n = 4 \to n = 2$` },
        { id: "C", text: md`$n = 3 \to n = 2$` },
        { id: "D", text: md`$n = 6 \to n = 3$` },
      ],
      correct: "B",
      hints: [
        md`Equal wavelengths need equal values of $Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$.`,
        md`For hydrogen's first Lyman line this value is $1 \times \left(1 - \tfrac14\right) = \tfrac34$. For $\ce{He+}$ you need $\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2} = \dfrac{3}{16}$.`,
      ],
      solution: md`Hydrogen, $2 \to 1$: $Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right) = 1 \times \dfrac{3}{4} = \dfrac{3}{4}$.

For $\ce{He+}$, $Z^2 = 4$, so we need $\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2} = \dfrac{3}{16}$. Check the options:

- A, $2 \to 1$: $4 \times \tfrac34 = 3$.
- B, $4 \to 2$: $4\left(\tfrac14 - \tfrac{1}{16}\right) = 4 \times \tfrac{3}{16} = \tfrac34$. ✓
- C, $3 \to 2$: $4\left(\tfrac14 - \tfrac19\right) = \tfrac59$.
- D, $6 \to 3$: $4\left(\tfrac19 - \tfrac{1}{36}\right) = \tfrac13$.

Only $4 \to 2$ matches. In general, doubling both quantum numbers cancels the factor $Z^2 = 4$.`,
      commonMistakes: [
        md`Choosing A: assuming the same quantum numbers give the same wavelength, forgetting the factor $Z^2$.`,
      ],
    },
  ],
};
