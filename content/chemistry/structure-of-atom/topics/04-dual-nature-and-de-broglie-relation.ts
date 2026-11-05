import { md, type TopicContent } from "../../../types";

export const dualNatureAndDeBroglieRelation: TopicContent = {
  slug: "dual-nature-and-de-broglie-relation",
  name: "Dual nature of matter; de Broglie relation",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "dual nature of matter, de Broglie's relationship",
    jee_advanced: "Wave-particle duality, de Broglie hypothesis",
  },
  prerequisites: ["nature-of-electromagnetic-radiation", "bohr-model"],
  subtopics: [
    { slug: "de-broglie-hypothesis", name: "The de Broglie hypothesis" },
    { slug: "forms-of-the-relation", name: "Wavelength from momentum, kinetic energy and accelerating voltage" },
    { slug: "evidence-and-bohr", name: "Experimental evidence and the link to Bohr orbits" },
  ],
  objectives: [
    "Derive the de Broglie relation λ = h/p from the photon relations E = hν and E = pc.",
    "Calculate the de Broglie wavelength of a particle from its speed, momentum, kinetic energy or accelerating potential.",
    "Explain why wave behaviour is observable for electrons but not for everyday objects such as a cricket ball.",
    "Show that Bohr's quantisation condition follows from fitting a whole number of de Broglie waves around an orbit.",
  ],
  misconceptions: [
    "Thinking that only light has a dual nature: every moving particle has a wavelength, though for heavy, slow objects it is far too small to detect.",
    "Assuming two particles with the same kinetic energy have the same wavelength: λ = h/√(2mK), so the heavier one has the shorter wavelength.",
    "Writing λ = h/(mc) or using E = mc² for a slow particle: for an electron or proton use its actual momentum mv.",
    "Believing that the electron's wave is a physical ripple in its path: the wave describes where the electron is likely to be found.",
  ],
  keyFormulas: [
    { latex: String.raw`\lambda = \frac{h}{mv} = \frac{h}{p}`, description: "de Broglie wavelength of a particle of momentum p" },
    { latex: String.raw`\lambda = \frac{h}{\sqrt{2mK}}`, description: "In terms of kinetic energy K (non-relativistic)" },
    { latex: String.raw`\lambda = \frac{h}{\sqrt{2mqV}}`, description: "Particle of charge q accelerated from rest through potential difference V" },
    { latex: String.raw`\lambda_e \approx \frac{1.23}{\sqrt{V}}\ \text{nm}`, description: "Electron accelerated through V volts" },
    { latex: String.raw`2\pi r_n = n\lambda`, description: "Standing-wave condition for the nth Bohr orbit" },
  ],
  lesson: {
    title: "Dual Nature of Matter and the de Broglie Relation",
    overview: md`Light behaves as a wave in interference experiments and as a stream of particles in the photoelectric effect. In 1924 Louis de Broglie turned the idea around: if waves can behave like particles, perhaps particles can behave like waves. His bold guess, that a moving electron has a wavelength $\lambda = h/mv$, was confirmed three years later when electrons were diffracted by a crystal. In this lesson you will derive and use the de Broglie relation, see why it matters for electrons but not for cricket balls, and discover that it explains Bohr's mysterious quantisation rule.`,
    sections: [
      {
        kind: "concept",
        id: "de-broglie-hypothesis",
        title: "The de Broglie hypothesis",
        markdown: md`For a photon we have two expressions for its energy: Planck's $E = h\nu$, and from relativity, for a massless particle moving at $c$, $E = pc$, where $p$ is its momentum. Equating them:

$$pc = h\nu = \frac{hc}{\lambda} \quad\Rightarrow\quad p = \frac{h}{\lambda}.$$

So a photon of wavelength $\lambda$ carries momentum $h/\lambda$. De Broglie proposed that the **same relation holds for every material particle**: a particle of mass $m$ moving with speed $v$ (momentum $p = mv$) has an associated wave, a **matter wave**, of wavelength

$$\lambda = \frac{h}{p} = \frac{h}{mv}.$$

This is the **de Broglie relation**. The left side is a wave property, the right side a particle property, and Planck's constant links them. Matter, like radiation, has a **dual nature**.

**Why we never notice it.** Because $h = 6.626 \times 10^{-34}\ \text{J s}$ is so small, $\lambda$ is measurable only when $mv$ is tiny, that is, for particles of atomic mass or smaller. Wave effects such as diffraction appear only when the wavelength is comparable to the size of the obstacle or slit.`,
      },
      {
        kind: "example",
        id: "example-ball-vs-electron",
        title: "Worked example: a cricket ball and an electron",
        problem: md`A fast bowler delivers a $0.16\ \text{kg}$ cricket ball at $40\ \text{m/s}$ ($144\ \text{km/h}$). An electron ($m_e = 9.11 \times 10^{-31}\ \text{kg}$) moves at $2.0 \times 10^{6}\ \text{m/s}$, roughly its speed in a hydrogen atom. Find the de Broglie wavelength of each, and comment. Take $h = 6.626 \times 10^{-34}\ \text{J s}$.`,
        solution: md`**Cricket ball:**

$$\lambda = \frac{h}{mv} = \frac{6.626 \times 10^{-34}}{0.16 \times 40} = \frac{6.626 \times 10^{-34}}{6.4} = 1.04 \times 10^{-34}\ \text{m}.$$

**Electron:**

$$\lambda = \frac{6.626 \times 10^{-34}}{(9.11 \times 10^{-31})(2.0 \times 10^{6})} = \frac{6.626 \times 10^{-34}}{1.822 \times 10^{-24}} = 3.64 \times 10^{-10}\ \text{m} = 364\ \text{pm}.$$

**Comment.** The ball's wavelength is about $10^{-19}$ times the diameter of a proton; no slit or obstacle could ever reveal it, so the ball behaves purely as a particle. The electron's wavelength is a few times the size of an atom ($\sim 100\ \text{pm}$), so inside an atom its wave nature cannot be ignored. This is why we need a new mechanics for electrons in atoms.`,
      },
      {
        kind: "concept",
        id: "forms-of-the-relation",
        title: "Wavelength from kinetic energy and accelerating voltage",
        markdown: md`Often you know a particle's kinetic energy rather than its speed. Since $K = \tfrac12 mv^2 = \dfrac{p^2}{2m}$, the momentum is $p = \sqrt{2mK}$ and

$$\lambda = \frac{h}{\sqrt{2mK}}.$$

A particle of charge $q$ accelerated from rest through a potential difference $V$ gains kinetic energy $K = qV$, so

$$\lambda = \frac{h}{\sqrt{2mqV}}.$$

For an **electron** ($m = m_e$, $q = e$), putting in the constants gives a handy result:

$$\lambda_e = \frac{6.626 \times 10^{-34}}{\sqrt{2(9.11 \times 10^{-31})(1.602 \times 10^{-19})V}} \approx \frac{1.23}{\sqrt{V}}\ \text{nm}.$$

An electron accelerated through $100\ \text{V}$ has $\lambda \approx 0.123\ \text{nm} = 123\ \text{pm}$, similar to the spacing between atoms in a crystal and to X-ray wavelengths.

**Comparing particles.** Keep track of what is held equal:

| Same … | Then $\lambda$ is proportional to |
|---|---|
| speed $v$ | $1/m$ |
| momentum $p$ | the same for both |
| kinetic energy $K$ | $1/\sqrt{m}$ |
| accelerating voltage $V$ | $1/\sqrt{mq}$ |

So at the same kinetic energy a proton (about $1836$ times heavier) has a wavelength about $\sqrt{1836} \approx 43$ times shorter than an electron's.`,
      },
      {
        kind: "concept",
        id: "evidence-and-bohr",
        title: "Evidence for matter waves and the link to Bohr's orbits",
        markdown: md`**Experimental proof.** In 1927 Davisson and Germer in the USA, and G. P. Thomson in Britain, fired electrons at crystals and obtained diffraction patterns, exactly like those of X-rays, with spacings that matched $\lambda = h/mv$. The **electron microscope** uses this wave nature: electrons accelerated through tens of kilovolts have wavelengths thousands of times shorter than visible light, so they resolve far finer detail.

**Why Bohr's orbits are quantised.** Picture the electron's wave wrapped around a circular orbit. If the circumference is not a whole number of wavelengths, the wave overlaps itself out of step and cancels out. A stable orbit needs a **standing wave**:

$$2\pi r = n\lambda, \qquad n = 1, 2, 3, \dots$$

Substitute $\lambda = \dfrac{h}{m_e v}$:

$$2\pi r = \frac{nh}{m_e v} \quad\Rightarrow\quad m_e v r = \frac{nh}{2\pi}.$$

This is precisely Bohr's angular-momentum postulate. What Bohr had to assume, de Broglie's idea explains: the $n$th orbit holds exactly $n$ electron wavelengths. For the first orbit of hydrogen, $\lambda = 2\pi a_0 = 2\pi(52.9\ \text{pm}) = 332\ \text{pm}$. Check it independently: an electron moving at the first-orbit speed $2.18 \times 10^{6}\ \text{m/s}$ has $\lambda = \dfrac{h}{m_e v} = 334\ \text{pm}$, the same to within the rounding of the constants.`,
      },
      {
        kind: "check",
        id: "check-same-energy",
        title: "Quick check",
        prompt: md`An electron, a proton, a neutron and an α-particle all have the **same kinetic energy**. Which has the **shortest** de Broglie wavelength?`,
        options: [
          { id: "A", text: "the electron" },
          { id: "B", text: "the proton" },
          { id: "C", text: "the neutron" },
          { id: "D", text: "the α-particle" },
        ],
        correctOptionId: "D",
        explanation: md`At fixed kinetic energy, $\lambda = \dfrac{h}{\sqrt{2mK}} \propto \dfrac{1}{\sqrt{m}}$. The heaviest particle has the shortest wavelength. The α-particle (about $4$ proton masses) is the heaviest, so its wavelength is shortest, about half the proton's. Charge does not matter here because the kinetic energy, not the voltage, is fixed.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- De Broglie: every moving particle has a wavelength $\lambda = h/p = h/mv$, the same relation as for a photon.
- In terms of kinetic energy, $\lambda = h/\sqrt{2mK}$; after acceleration through $V$, $\lambda = h/\sqrt{2mqV}$; for an electron $\lambda \approx 1.23/\sqrt{V}$ nm.
- Wave effects are noticeable only when $\lambda$ is comparable to the objects involved: important for electrons in atoms, negligible for a cricket ball.
- Electron diffraction (Davisson and Germer, G. P. Thomson) confirmed matter waves; the electron microscope uses them.
- A standing wave around a Bohr orbit, $2\pi r = n\lambda$, gives Bohr's condition $m_e v r = nh/2\pi$.`,
      },
    ],
  },
  notes: md`## Dual nature of matter and the de Broglie relation

### The relation
For a photon $E = h\nu$ and $E = pc$, so $p = h/\lambda$. De Broglie extended this to all matter:

$$\lambda = \frac{h}{p} = \frac{h}{mv}.$$

### Useful forms
- From kinetic energy: $\lambda = \dfrac{h}{\sqrt{2mK}}$.
- After acceleration from rest through $V$: $\lambda = \dfrac{h}{\sqrt{2mqV}}$.
- Electron: $\lambda \approx \dfrac{1.23}{\sqrt{V}}\ \text{nm}$ ($V$ in volts). At $100\ \text{V}$, $\lambda \approx 123\ \text{pm}$.

### Comparisons
| Held equal | $\lambda \propto$ |
|---|---|
| speed | $1/m$ |
| momentum | same $\lambda$ |
| kinetic energy | $1/\sqrt{m}$ |
| accelerating voltage | $1/\sqrt{mq}$ |

Take $m_p \approx 1836\, m_e$, $m_\alpha \approx 4 m_p$, $q_\alpha = 2e$. Two particles with the same wavelength have the same momentum; the lighter one then has the larger kinetic energy ($K = p^2/2m$).

### Significance
- Macroscopic objects have wavelengths far too small to detect, so they behave as particles.
- Electrons in atoms have wavelengths comparable to atomic size, so wave behaviour dominates.
- Evidence: electron diffraction by crystals (Davisson and Germer, G. P. Thomson, 1927). Application: the electron microscope.

### Link to Bohr
A stable orbit holds a whole number of wavelengths: $2\pi r_n = n\lambda$. With $\lambda = h/m_e v$ this gives $m_e v r = nh/2\pi$. In the $n$th orbit of hydrogen, $\lambda_n = 2\pi r_n/n = 2\pi a_0 n$, so the wavelength grows in proportion to $n$.

### Photon versus particle of the same wavelength
- Photon: $E = hc/\lambda$.
- Particle: $K = h^2/(2m\lambda^2)$.
- Their ratio is $E_{\text{photon}}/K = 2mc\lambda/h$, which is large for an electron at atomic wavelengths.

### Common mistakes
- Forgetting to convert grams to kilograms, or eV to joules.
- Using $\lambda \propto 1/m$ when the kinetic energy (not the speed) is fixed.
- Using the photon formula $E = hc/\lambda$ for a particle with mass.`,
  practice: [
    {
      key: "structure-of-atom-debroglie-p1",
      subtopic: "forms-of-the-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`An electron and a proton move with the **same speed**. The mass of a proton is about $1836$ times the mass of an electron. What is the ratio $\lambda_e / \lambda_p$ of their de Broglie wavelengths?`,
      options: [
        { id: "A", text: md`about $1836$` },
        { id: "B", text: md`about $\dfrac{1}{1836}$` },
        { id: "C", text: md`about $43$` },
        { id: "D", text: md`$1$` },
      ],
      correct: "A",
      hints: [
        md`$\lambda = \dfrac{h}{mv}$. With $v$ the same, how does $\lambda$ depend on $m$?`,
        md`$\dfrac{\lambda_e}{\lambda_p} = \dfrac{m_p}{m_e}$.`,
      ],
      solution: md`At equal speed, $\lambda \propto 1/m$:

$$\frac{\lambda_e}{\lambda_p} = \frac{h/(m_e v)}{h/(m_p v)} = \frac{m_p}{m_e} \approx 1836.$$

The lighter electron has the much longer wavelength.`,
      commonMistakes: [
        md`Choosing about $43 = \sqrt{1836}$: that is the ratio at equal **kinetic energy**, not equal speed.`,
        md`Choosing $1/1836$: inverting the ratio.`,
      ],
    },
    {
      key: "structure-of-atom-debroglie-p2",
      subtopic: "forms-of-the-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 150,
      tolerance: 1,
      unit: "V",
      stem: md`Through what potential difference must an electron, initially at rest, be accelerated so that its de Broglie wavelength is $0.100\ \text{nm}$? Give your answer in volts, to the nearest integer. Take $h = 6.626 \times 10^{-34}\ \text{J s}$, $m_e = 9.11 \times 10^{-31}\ \text{kg}$ and $e = 1.602 \times 10^{-19}\ \text{C}$.`,
      hints: [
        md`After acceleration through $V$, the kinetic energy is $eV$ and $\lambda = \dfrac{h}{\sqrt{2m_e eV}}$.`,
        md`Square and rearrange: $V = \dfrac{h^2}{2m_e e\lambda^2}$.`,
      ],
      solution: md`From $\lambda = \dfrac{h}{\sqrt{2m_e eV}}$:

$$V = \frac{h^2}{2m_e e\lambda^2} = \frac{(6.626 \times 10^{-34})^2}{2(9.11 \times 10^{-31})(1.602 \times 10^{-19})(1.00 \times 10^{-10})^2}.$$

Numerator: $4.390 \times 10^{-67}$. Denominator: $2.919 \times 10^{-69}$.

$$V = \frac{4.390 \times 10^{-67}}{2.919 \times 10^{-69}} = 150.4\ \text{V} \approx 150\ \text{V}.$$

Check with the shortcut: $\lambda \approx 1.23/\sqrt{150} = 0.100\ \text{nm}$. ✓`,
      commonMistakes: [
        md`Forgetting to square $\lambda$ (or $h$) when rearranging.`,
        md`Using $0.100\ \text{nm} = 10^{-9}\ \text{m}$ instead of $10^{-10}\ \text{m}$, which gives a voltage $100$ times too small.`,
      ],
    },
    {
      key: "structure-of-atom-debroglie-p3",
      subtopic: "forms-of-the-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A proton and an α-particle are each accelerated from rest through the **same potential difference**. Taking $m_\alpha = 4m_p$ and $q_\alpha = 2q_p$, what is the ratio $\lambda_p / \lambda_\alpha$ of their de Broglie wavelengths?`,
      options: [
        { id: "A", text: md`$2$` },
        { id: "B", text: md`$2\sqrt{2}$` },
        { id: "C", text: md`$4$` },
        { id: "D", text: md`$\dfrac{1}{2\sqrt{2}}$` },
      ],
      correct: "B",
      hints: [
        md`The kinetic energy gained is $qV$, so $\lambda = \dfrac{h}{\sqrt{2mqV}}$.`,
        md`$\dfrac{\lambda_p}{\lambda_\alpha} = \sqrt{\dfrac{m_\alpha q_\alpha}{m_p q_p}}$.`,
      ],
      solution: md`With the same $V$, $\lambda \propto \dfrac{1}{\sqrt{mq}}$:

$$\frac{\lambda_p}{\lambda_\alpha} = \sqrt{\frac{m_\alpha q_\alpha}{m_p q_p}} = \sqrt{\frac{4m_p \times 2q_p}{m_p q_p}} = \sqrt{8} = 2\sqrt{2}.$$`,
      commonMistakes: [
        md`Choosing $2$: ignoring the different charges, i.e. assuming equal kinetic energies.`,
        md`Choosing $4$: using $\lambda \propto 1/m$, which holds only at equal speeds.`,
        md`Choosing $\tfrac{1}{2\sqrt2}$: inverting the ratio.`,
      ],
    },
    {
      key: "structure-of-atom-debroglie-p4",
      subtopic: "evidence-and-bohr",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`According to de Broglie's picture, the circumference of the $n$th Bohr orbit holds exactly $n$ electron wavelengths. Using $r_n = 52.9\,n^2\ \text{pm}$ for hydrogen, what is the de Broglie wavelength of the electron in the $n = 3$ orbit of a hydrogen atom?`,
      options: [
        { id: "A", text: md`$332\ \text{pm}$` },
        { id: "B", text: md`$499\ \text{pm}$` },
        { id: "C", text: md`$997\ \text{pm}$` },
        { id: "D", text: md`$2991\ \text{pm}$` },
      ],
      correct: "C",
      hints: [
        md`First find $r_3 = 52.9 \times 3^2\ \text{pm}$.`,
        md`Then $\lambda = \dfrac{2\pi r_3}{3}$.`,
      ],
      solution: md`$r_3 = 52.9 \times 9 = 476.1\ \text{pm}$. The circumference holds 3 wavelengths:

$$\lambda = \frac{2\pi r_3}{3} = \frac{2\pi \times 476.1}{3} = \frac{2991}{3} = 997\ \text{pm}.$$

In general $\lambda_n = 2\pi a_0 n$, so the wavelength in the third orbit is three times the first-orbit value of $332\ \text{pm}$.`,
      commonMistakes: [
        md`Choosing $332\ \text{pm}$: that is the wavelength in the first orbit.`,
        md`Choosing $2991\ \text{pm}$: that is the whole circumference; divide by $n = 3$.`,
        md`Choosing $499\ \text{pm}$: using $\pi r$ instead of $2\pi r$ for the circumference.`,
      ],
    },
    {
      key: "structure-of-atom-debroglie-p5",
      subtopic: "forms-of-the-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 165,
      tolerance: 1,
      stem: md`A photon and an electron each have a wavelength of $0.20\ \text{nm}$. Find the ratio of the energy of the photon to the kinetic energy of the electron, to the nearest integer. Take $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$ and $m_e = 9.11 \times 10^{-31}\ \text{kg}$.`,
      hints: [
        md`Photon: $E = \dfrac{hc}{\lambda}$. Electron: $p = \dfrac{h}{\lambda}$ and $K = \dfrac{p^2}{2m_e} = \dfrac{h^2}{2m_e\lambda^2}$.`,
        md`The ratio simplifies to $\dfrac{E}{K} = \dfrac{2m_e c\lambda}{h}$.`,
      ],
      solution: md`**Photon:**

$$E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{2.0 \times 10^{-10}} = 9.94 \times 10^{-16}\ \text{J}.$$

**Electron:** $p = h/\lambda$, so

$$K = \frac{h^2}{2m_e\lambda^2} = \frac{(6.626 \times 10^{-34})^2}{2(9.11 \times 10^{-31})(2.0 \times 10^{-10})^2} = \frac{4.390 \times 10^{-67}}{7.288 \times 10^{-50}} = 6.02 \times 10^{-18}\ \text{J}.$$

$$\frac{E}{K} = \frac{9.94 \times 10^{-16}}{6.02 \times 10^{-18}} = 165.$$

In symbols, $\dfrac{E}{K} = \dfrac{hc/\lambda}{h^2/(2m_e\lambda^2)} = \dfrac{2m_e c\lambda}{h} = \dfrac{2(9.11 \times 10^{-31})(3.0 \times 10^8)(2.0 \times 10^{-10})}{6.626 \times 10^{-34}} = 165$.`,
      commonMistakes: [
        md`Using $E = hc/\lambda$ for the electron too and getting a ratio of $1$.`,
        md`Forgetting the factor 2 in $K = p^2/2m_e$, which gives about $82$.`,
      ],
    },
  ],
};
