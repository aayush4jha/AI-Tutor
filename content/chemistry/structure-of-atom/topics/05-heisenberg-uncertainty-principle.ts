import { md, type TopicContent } from "../../../types";

export const heisenbergUncertaintyPrinciple: TopicContent = {
  slug: "heisenberg-uncertainty-principle",
  name: "Heisenberg uncertainty principle",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Heisenberg uncertainty principle",
    jee_advanced: "Uncertainty principle",
  },
  prerequisites: ["dual-nature-and-de-broglie-relation"],
  subtopics: [
    { slug: "statement", name: "Statement and mathematical form" },
    { slug: "calculations", name: "Calculating minimum uncertainties" },
    { slug: "significance", name: "Significance for atoms and everyday objects" },
  ],
  objectives: [
    "State the Heisenberg uncertainty principle and write it in terms of position and momentum, and of position and velocity.",
    "Calculate the minimum uncertainty in velocity or position of a particle, given the other.",
    "Explain why the principle is negligible for macroscopic objects but decisive for electrons in atoms.",
    "Explain why the uncertainty principle rules out Bohr's sharply defined orbits.",
  ],
  misconceptions: [
    "Blaming the uncertainty on poor instruments: it is a fundamental property of nature that no improvement in apparatus can remove.",
    "Thinking the principle says we cannot know position at all: either can be known precisely, but not both together; the product of the uncertainties has a lower limit.",
    "Using Δx · Δv ≥ h/4π without the mass: the momentum uncertainty is mΔv, so Δv = h/(4πmΔx).",
    "Believing a precise orbit is still possible for an electron if its speed is measured carefully: a definite orbit would need definite position and momentum at the same time.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta x \cdot \Delta p_x \ge \frac{h}{4\pi}`, description: "Position–momentum uncertainty relation" },
    { latex: String.raw`\Delta x \cdot \Delta v_x \ge \frac{h}{4\pi m}`, description: "Same relation in terms of velocity (Δp = mΔv)" },
    { latex: String.raw`\Delta E \cdot \Delta t \ge \frac{h}{4\pi}`, description: "Energy–time form (for reference)" },
  ],
  lesson: {
    title: "Heisenberg Uncertainty Principle",
    overview: md`If an electron is also a wave, where exactly is it? A wave is spread out by nature, so the very idea of an electron at a sharp point moving with a sharp velocity starts to break down. Werner Heisenberg made this precise in 1927: the position and the momentum of a particle cannot both be known exactly at the same time. In this lesson you will state the principle, use it to calculate minimum uncertainties, and see why it is harmless for a cricket ball but fatal for Bohr's neat circular orbits.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "Statement of the principle",
        markdown: md`**Heisenberg's uncertainty principle:** it is impossible to determine simultaneously, with unlimited precision, the exact position and the exact momentum (or velocity) of a particle such as an electron.

If $\Delta x$ is the uncertainty in the position along $x$ and $\Delta p_x$ the uncertainty in the momentum along $x$, then

$$\Delta x \cdot \Delta p_x \ge \frac{h}{4\pi}.$$

Since $p = mv$ and the mass is known exactly, $\Delta p_x = m\,\Delta v_x$, so

$$\Delta x \cdot \Delta v_x \ge \frac{h}{4\pi m}.$$

**Reading the inequality.**

- The product of the two uncertainties can never fall below $h/4\pi = 5.27 \times 10^{-35}\ \text{J s}$.
- Pinning down the position (small $\Delta x$) forces a large spread in momentum, and vice versa. If $\Delta x \to 0$, then $\Delta p \to \infty$.
- The **minimum** uncertainty in one quantity is found by taking the equality sign.
- The limit applies to a position and the momentum **in the same direction**; $\Delta x$ and $\Delta p_y$ are not restricted.

A similar relation, $\Delta E \cdot \Delta t \ge h/4\pi$, links the uncertainty in energy to the time over which it is measured. Some books write the bound as $\hbar/2$, where $\hbar = h/2\pi$; that is the same as $h/4\pi$.`,
      },
      {
        kind: "concept",
        id: "why-it-arises",
        title: "Why the uncertainty arises",
        markdown: md`Two ways of seeing it:

**1. The act of observing.** To see an electron you must bounce light off it. To locate it within a distance $\Delta x$, the light's wavelength must be no larger than about $\Delta x$. But a short wavelength means a photon of large momentum $h/\lambda$, and when such a photon hits the electron it gives it a kick of unknown size. The more precisely you locate the electron, the more you disturb its momentum. For a cricket ball the kick from a photon is utterly negligible; for an electron it is not.

**2. The wave nature itself.** A wave with a single, perfectly defined wavelength (and so a perfectly defined momentum $h/\lambda$) is an endless train that extends everywhere: its position is completely uncertain. To make a localised **wave packet** you must add together waves of many wavelengths, which spreads the momentum. Localising the particle and sharpening its momentum pull in opposite directions. The uncertainty is therefore **built into nature**, not a defect of instruments.`,
      },
      {
        kind: "example",
        id: "example-electron-vs-dust",
        title: "Worked example: an electron and a speck of dust",
        problem: md`Find the minimum uncertainty in velocity of (a) an electron ($m_e = 9.11 \times 10^{-31}\ \text{kg}$) whose position is known to within $1.0\ \text{nm}$, and (b) a $10\ \text{mg}$ speck of dust whose position is known to within $1.0\ \mu\text{m}$. Take $h = 6.626 \times 10^{-34}\ \text{J s}$ and use $\Delta x \cdot \Delta p \ge h/4\pi$.`,
        solution: md`Minimum uncertainty means using the equality: $\Delta v = \dfrac{h}{4\pi m\,\Delta x}$.

**(a) Electron**, $\Delta x = 1.0 \times 10^{-9}\ \text{m}$:

$$\Delta v = \frac{6.626 \times 10^{-34}}{4\pi(9.11 \times 10^{-31})(1.0 \times 10^{-9})} = \frac{6.626 \times 10^{-34}}{1.145 \times 10^{-38}} = 5.8 \times 10^{4}\ \text{m/s}.$$

**(b) Dust**, $m = 10\ \text{mg} = 1.0 \times 10^{-5}\ \text{kg}$, $\Delta x = 1.0 \times 10^{-6}\ \text{m}$:

$$\Delta v = \frac{6.626 \times 10^{-34}}{4\pi(1.0 \times 10^{-5})(1.0 \times 10^{-6})} = 5.3 \times 10^{-24}\ \text{m/s}.$$

**Comment.** For the dust, an uncertainty of $10^{-24}\ \text{m/s}$ is far below anything measurable, so its motion can be described exactly as in classical mechanics. For the electron, confining it to a nanometre (roughly ten atoms across) already leaves its speed uncertain by tens of kilometres per second.`,
      },
      {
        kind: "concept",
        id: "significance",
        title: "Significance: the end of definite orbits",
        markdown: md`The principle decides **when classical mechanics is good enough**.

- **Macroscopic objects** (balls, cars, dust): $h/4\pi m$ is so tiny that the uncertainties are immeasurably small. Newton's laws describe them perfectly.
- **Electrons in atoms**: $m_e$ is so small that confining an electron to atomic dimensions ($\Delta x \sim 100\ \text{pm}$) makes $\Delta v$ comparable to its speed in a Bohr orbit, about $10^{6}\ \text{m/s}$.

This destroys the idea of a Bohr orbit. An orbit means a precisely known path: at every instant a definite position **and** a definite velocity. The uncertainty principle forbids exactly that. So we cannot say "the electron is moving in a circle of radius $52.9\ \text{pm}$ with speed $2.18 \times 10^{6}\ \text{m/s}$". We can only speak of the **probability** of finding the electron in a region around the nucleus.

The two ideas of the last two topics, the dual nature of matter and the uncertainty principle, together show that a new mechanics is needed for the atom: **quantum mechanics**, the subject of the next topic. The Bohr model survives as a useful way to get hydrogen's energy levels, which quantum mechanics reproduces exactly.`,
      },
      {
        kind: "check",
        id: "check-where-significant",
        title: "Quick check",
        prompt: md`For which of the following is the uncertainty principle most significant in practice?`,
        options: [
          { id: "A", text: "a cricket ball in flight" },
          { id: "B", text: "a grain of sand of mass 1 mg" },
          { id: "C", text: "an electron in a hydrogen atom" },
          { id: "D", text: "a car on a highway" },
        ],
        correctOptionId: "C",
        explanation: md`The minimum $\Delta x \cdot \Delta v$ is $h/4\pi m$, so the effect matters only for very small masses. The electron's mass, $9.11 \times 10^{-31}\ \text{kg}$, is about $10^{24}$ times smaller than that of a $1\ \text{mg}$ grain, and it is confined to a region only about $10^{-10}\ \text{m}$ across. Its velocity uncertainty is then comparable to its speed. For the other three objects the uncertainties are immeasurably small.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Position and momentum along the same direction cannot both be known exactly: $\Delta x \cdot \Delta p_x \ge h/4\pi$, or $\Delta x \cdot \Delta v_x \ge h/(4\pi m)$.
- Minimum uncertainty: use the equality, $\Delta v_{\min} = \dfrac{h}{4\pi m\,\Delta x}$.
- The uncertainty is a property of nature, arising from the wave nature of matter, not from imperfect instruments.
- It is negligible for macroscopic objects but, for an electron confined to an atom, $\Delta v$ is comparable to the electron's speed.
- Hence precise Bohr orbits are meaningless; only the probability of finding an electron can be stated, which leads to quantum mechanics.`,
      },
    ],
  },
  notes: md`## Heisenberg uncertainty principle

### Statement
The exact position and the exact momentum of a particle cannot be determined simultaneously.

$$\Delta x \cdot \Delta p_x \ge \frac{h}{4\pi} \qquad\Longleftrightarrow\qquad \Delta x \cdot \Delta v_x \ge \frac{h}{4\pi m}$$

- $h/4\pi = 5.27 \times 10^{-35}\ \text{J s}$ (the same as $\hbar/2$).
- Minimum uncertainty: take the equality sign.
- The relation links position and momentum in the **same** direction.
- Energy–time form: $\Delta E \cdot \Delta t \ge h/4\pi$.

### Origin
- Observing a particle disturbs it: locating it with light of short wavelength gives it a large, uncertain momentum kick.
- A localised wave packet must combine many wavelengths, so its momentum is spread.
- The limit is fundamental, not instrumental.

### Typical calculations
- Electron with $\Delta x = 0.1\ \text{nm}$: $\Delta v_{\min} \approx 5.8 \times 10^{5}\ \text{m/s}$.
- If an accuracy is given as a percentage of the speed, $\Delta v = (\text{percentage}/100) \times v$.
- If $\Delta x = \Delta p$, then $\Delta p = \sqrt{h/4\pi}$ and $\Delta v = \dfrac{1}{2m}\sqrt{\dfrac{h}{\pi}}$.
- For the same $\Delta x$, $\Delta v \propto 1/m$: an electron's velocity uncertainty is about $1836$ times a proton's.

### Significance
- Negligible for macroscopic bodies; their classical paths are well defined.
- For an electron in an atom, $\Delta v$ is comparable to its orbital speed, so a definite orbit (precise position and velocity at every instant) has no meaning.
- Only the probability of finding the electron in a region can be given: the basis of the quantum mechanical model.

### Common mistakes
- Leaving out the mass when converting $\Delta p$ to $\Delta v$.
- Using $h/2\pi$ or $h$ instead of $h/4\pi$ when the question specifies $h/4\pi$.
- Not converting grams to kilograms or nm to m.
- Treating the principle as a statement about measurement error that better instruments could beat.`,
  practice: [
    {
      key: "structure-of-atom-heis-p1",
      subtopic: "significance",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: "The Heisenberg uncertainty principle shows that which of the following ideas cannot be correct for an electron in an atom?",
      options: [
        { id: "A", text: "The electron moves in a sharply defined circular orbit of fixed radius." },
        { id: "B", text: "The energy of the electron in an atom is quantised." },
        { id: "C", text: "The electron has an associated de Broglie wavelength." },
        { id: "D", text: "The atom emits a line spectrum." },
      ],
      correct: "A",
      hints: [
        "What two quantities would you need to know exactly, at every instant, to say an electron follows a definite path?",
        "A definite orbit needs exact position and exact velocity together.",
      ],
      solution: md`A sharply defined orbit means that at each instant the electron has an exact position and an exact velocity. The uncertainty principle, $\Delta x \cdot \Delta p \ge h/4\pi$, says these cannot both be known exactly, so the idea of a precise orbit fails.

The other statements remain true in quantum mechanics: energies are quantised (B), electrons have a de Broglie wavelength (C), and atoms emit line spectra (D).`,
      commonMistakes: [
        "Choosing B: quantised energy is not ruled out; quantum mechanics predicts it.",
      ],
    },
    {
      key: "structure-of-atom-heis-p2",
      subtopic: "calculations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 5.79,
      tolerance: 0.03,
      unit: "× 10⁵ m/s",
      stem: md`The position of an electron is known to within $0.10\ \text{nm}$. Find the minimum uncertainty in its velocity, in units of $10^5\ \text{m/s}$, to two decimal places. Use $\Delta x \cdot \Delta p \ge h/4\pi$ with $h = 6.626 \times 10^{-34}\ \text{J s}$ and $m_e = 9.11 \times 10^{-31}\ \text{kg}$.`,
      hints: [
        md`$\Delta p = m_e\,\Delta v$. Use the equality for the minimum value.`,
        md`$\Delta v = \dfrac{h}{4\pi m_e\,\Delta x}$ with $\Delta x = 1.0 \times 10^{-10}\ \text{m}$.`,
      ],
      solution: md`$$\Delta v = \frac{h}{4\pi m_e\,\Delta x} = \frac{6.626 \times 10^{-34}}{4\pi(9.11 \times 10^{-31})(1.0 \times 10^{-10})} = \frac{6.626 \times 10^{-34}}{1.145 \times 10^{-39}} = 5.79 \times 10^{5}\ \text{m/s}.$$

The answer in units of $10^5\ \text{m/s}$ is $5.79$. This is about a quarter of the electron's speed in the first Bohr orbit.`,
      commonMistakes: [
        md`Leaving out $4\pi$, which gives $7.27 \times 10^{6}\ \text{m/s}$.`,
        md`Taking $0.10\ \text{nm}$ as $10^{-9}\ \text{m}$.`,
      ],
    },
    {
      key: "structure-of-atom-heis-p3",
      subtopic: "calculations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The speed of a $0.16\ \text{kg}$ cricket ball is measured with an uncertainty of $0.01\ \text{m/s}$. What is the minimum uncertainty in its position? Use $\Delta x \cdot \Delta p \ge h/4\pi$ with $h = 6.626 \times 10^{-34}\ \text{J s}$.`,
      options: [
        { id: "A", text: md`$4.1 \times 10^{-31}\ \text{m}$` },
        { id: "B", text: md`$3.3 \times 10^{-32}\ \text{m}$` },
        { id: "C", text: md`$6.6 \times 10^{-32}\ \text{m}$` },
        { id: "D", text: md`$3.3 \times 10^{-35}\ \text{m}$` },
      ],
      correct: "B",
      hints: [
        md`$\Delta x_{\min} = \dfrac{h}{4\pi m\,\Delta v}$.`,
        md`Keep the mass in kilograms: $m = 0.16\ \text{kg}$.`,
      ],
      solution: md`$$\Delta x = \frac{h}{4\pi m\,\Delta v} = \frac{6.626 \times 10^{-34}}{4\pi(0.16)(0.01)} = \frac{6.626 \times 10^{-34}}{0.0201} = 3.3 \times 10^{-32}\ \text{m}.$$

This is about $10^{17}$ times smaller than a proton: for a cricket ball the uncertainty principle has no practical effect.`,
      commonMistakes: [
        md`Option A: leaving out the factor $4\pi$.`,
        md`Option C: using $h/2\pi$ instead of the stated $h/4\pi$.`,
        md`Option D: entering the mass as $160$ (grams) instead of $0.16\ \text{kg}$.`,
      ],
    },
    {
      key: "structure-of-atom-heis-p4",
      subtopic: "calculations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`For a particle of mass $m$, the minimum uncertainties in position and in momentum are numerically equal ($\Delta x = \Delta p$). Using $\Delta x \cdot \Delta p = h/4\pi$, what is the uncertainty in its velocity?`,
      options: [
        { id: "A", text: md`$\dfrac{1}{2m}\sqrt{\dfrac{h}{\pi}}$` },
        { id: "B", text: md`$\dfrac{1}{m}\sqrt{\dfrac{h}{\pi}}$` },
        { id: "C", text: md`$\sqrt{\dfrac{h}{4\pi}}$` },
        { id: "D", text: md`$\dfrac{1}{m}\sqrt{\dfrac{h}{2\pi}}$` },
      ],
      correct: "A",
      hints: [
        md`With $\Delta x = \Delta p$, the relation becomes $(\Delta p)^2 = \dfrac{h}{4\pi}$.`,
        md`Then $\Delta v = \Delta p / m$.`,
      ],
      solution: md`Setting $\Delta x = \Delta p$:

$$(\Delta p)^2 = \frac{h}{4\pi} \quad\Rightarrow\quad \Delta p = \sqrt{\frac{h}{4\pi}} = \frac{1}{2}\sqrt{\frac{h}{\pi}}.$$

$$\Delta v = \frac{\Delta p}{m} = \frac{1}{2m}\sqrt{\frac{h}{\pi}}.$$`,
      commonMistakes: [
        md`Option C: that is $\Delta p$, not $\Delta v$; divide by $m$.`,
        md`Option B: losing the $4$ under the square root (it becomes the factor $\tfrac12$ outside).`,
      ],
    },
    {
      key: "structure-of-atom-heis-p5",
      subtopic: "significance",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 25,
      unit: "%",
      stem: md`Suppose the position of the electron in a hydrogen atom is known to within the diameter of the first Bohr orbit, $\Delta x = 2a_0 = 105.8\ \text{pm}$. Find the minimum uncertainty in its velocity as a percentage of its speed in the first Bohr orbit, $2.18 \times 10^{6}\ \text{m/s}$. Give the nearest integer. Use $\Delta x \cdot \Delta p \ge h/4\pi$, $h = 6.626 \times 10^{-34}\ \text{J s}$ and $m_e = 9.11 \times 10^{-31}\ \text{kg}$.`,
      hints: [
        md`$\Delta v_{\min} = \dfrac{h}{4\pi m_e\,\Delta x}$ with $\Delta x = 1.058 \times 10^{-10}\ \text{m}$.`,
        md`Then compute $\dfrac{\Delta v}{2.18 \times 10^{6}} \times 100$.`,
      ],
      solution: md`$$\Delta v = \frac{6.626 \times 10^{-34}}{4\pi(9.11 \times 10^{-31})(1.058 \times 10^{-10})} = \frac{6.626 \times 10^{-34}}{1.211 \times 10^{-39}} = 5.47 \times 10^{5}\ \text{m/s}.$$

$$\frac{\Delta v}{v_1} \times 100 = \frac{5.47 \times 10^{5}}{2.18 \times 10^{6}} \times 100 = 25\%.$$

Merely knowing that the electron is somewhere inside the atom makes its velocity uncertain by about a quarter of the Bohr speed. A definite orbit, with a precise speed at a precise radius, is therefore impossible.`,
      commonMistakes: [
        md`Leaving out $4\pi$, which gives about $315\%$.`,
        md`Using the radius $52.9\ \text{pm}$ instead of the stated diameter, which doubles the answer to $50\%$.`,
      ],
    },
  ],
};
