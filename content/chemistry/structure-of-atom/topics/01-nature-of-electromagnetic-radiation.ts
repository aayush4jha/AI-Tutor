import { md, type TopicContent } from "../../../types";

export const natureOfElectromagneticRadiation: TopicContent = {
  slug: "nature-of-electromagnetic-radiation",
  name: "Nature of electromagnetic radiation",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_main"],
  officialText: {
    jee_main: "Nature of electromagnetic radiation",
  },
  prerequisites: [],
  subtopics: [
    { slug: "wave-description", name: "Wave description: wavelength, frequency and wavenumber" },
    { slug: "em-spectrum", name: "The electromagnetic spectrum" },
    { slug: "planck-quantum", name: "Planck's quantum theory and photon energy" },
    { slug: "photoelectric-effect", name: "The photoelectric effect" },
  ],
  objectives: [
    "Relate the wavelength, frequency, wavenumber and speed of electromagnetic radiation, converting units correctly.",
    "Arrange the regions of the electromagnetic spectrum in order of wavelength, frequency and photon energy.",
    "Calculate the energy of a photon, of a mole of photons and the number of photons emitted by a source of given power.",
    "Apply Einstein's photoelectric equation to find the work function, threshold frequency, maximum kinetic energy and stopping potential.",
  ],
  misconceptions: [
    "Thinking that brighter (more intense) light gives each photoelectron more energy: intensity sets the number of photons, while the frequency sets the energy of each one.",
    "Expecting very intense light below the threshold frequency to eject electrons if you wait long enough: no electron is ever emitted below the threshold, however intense the light.",
    "Forgetting to convert nanometres to metres (1 nm = 10⁻⁹ m) before using c = νλ or E = hc/λ.",
    "Believing that a longer wavelength means a more energetic photon: photon energy is inversely proportional to wavelength.",
  ],
  keyFormulas: [
    { latex: String.raw`c = \nu\lambda`, description: "Speed of light = frequency × wavelength (in vacuum, c = 3.0 × 10⁸ m/s)" },
    { latex: String.raw`\bar{\nu} = \frac{1}{\lambda}`, description: "Wavenumber: number of wavelengths per unit length (m⁻¹ or cm⁻¹)" },
    { latex: String.raw`E = h\nu = \frac{hc}{\lambda}`, description: "Energy of one photon (quantum)" },
    { latex: String.raw`E\,(\text{eV}) \approx \frac{1240}{\lambda\,(\text{nm})}`, description: "Quick photon energy in electronvolts from the wavelength in nanometres" },
    { latex: String.raw`h\nu = h\nu_0 + \tfrac{1}{2}m_e v_{\max}^2`, description: "Einstein's photoelectric equation; hν₀ = W₀ is the work function" },
    { latex: String.raw`eV_0 = \tfrac{1}{2}m_e v_{\max}^2 = h(\nu - \nu_0)`, description: "Stopping potential V₀ measures the maximum kinetic energy" },
  ],
  lesson: {
    title: "Nature of Electromagnetic Radiation",
    overview: md`Almost everything we know about the inside of an atom was learnt by watching how atoms absorb and emit light. Before we can read those signals we need the language of light itself. In this lesson you will describe electromagnetic radiation as a wave (wavelength, frequency, wavenumber), map out the electromagnetic spectrum, and then see why two experiments, black-body radiation and the photoelectric effect, forced scientists to accept that light also comes in packets of energy called photons. The equations $c = \nu\lambda$ and $E = h\nu$ that you meet here are used in every later topic of this chapter.`,
    sections: [
      {
        kind: "concept",
        id: "wave-description",
        title: "Light as a wave",
        markdown: md`James Clerk Maxwell showed (1870) that light is an **electromagnetic wave**: oscillating electric and magnetic fields, perpendicular to each other and to the direction of travel. Unlike sound or water waves, these waves need **no medium**; they travel through vacuum at the same speed $c = 3.0 \times 10^8\ \text{m/s}$.

A wave is described by a few quantities:

| Quantity | Symbol | Meaning | SI unit |
|---|---|---|---|
| Wavelength | $\lambda$ | distance between two successive crests | m (often nm or pm) |
| Frequency | $\nu$ | number of waves passing a point per second | Hz $= \text{s}^{-1}$ |
| Wavenumber | $\bar{\nu}$ | number of wavelengths per unit length, $1/\lambda$ | $\text{m}^{-1}$ (spectroscopists use $\text{cm}^{-1}$) |
| Amplitude | | height of a crest; sets the intensity | |

In one second, $\nu$ waves each of length $\lambda$ pass a point, so the wave advances $\nu\lambda$ metres. That distance per second is the speed:

$$c = \nu\lambda.$$

Because $c$ is fixed in vacuum, **frequency and wavelength are inversely proportional**: halve the wavelength and the frequency doubles. Wavenumber, on the other hand, is directly proportional to frequency: $\bar{\nu} = \nu / c$.

**Unit traps.** $1\ \text{nm} = 10^{-9}\ \text{m}$, $1\ \text{pm} = 10^{-12}\ \text{m}$, $1$ Å $= 10^{-10}\ \text{m}$. A wavenumber in $\text{cm}^{-1}$ is $100$ times smaller than the same wavenumber in $\text{m}^{-1}$, since $1\ \text{m}^{-1} = 10^{-2}\ \text{cm}^{-1}$.`,
      },
      {
        kind: "concept",
        id: "em-spectrum",
        title: "The electromagnetic spectrum",
        markdown: md`Visible light is a tiny slice of a continuous range of electromagnetic radiation, the **electromagnetic spectrum**. All of it travels at $c$; the regions differ only in wavelength (and hence frequency). Approximate ranges:

| Region | Typical wavelength | Where you meet it |
|---|---|---|
| Radio waves | above about $1\ \text{m}$ | FM and AM radio |
| Microwaves | about $1\ \text{mm}$ to $1\ \text{m}$ | microwave ovens, radar, mobile networks |
| Infrared | about $750\ \text{nm}$ to $1\ \text{mm}$ | heat from a hot iron, TV remotes |
| Visible | about $400\ \text{nm}$ (violet) to $750\ \text{nm}$ (red) | the colours of a rainbow after the monsoon |
| Ultraviolet | about $10\ \text{nm}$ to $400\ \text{nm}$ | sunburn, sterilising lamps |
| X-rays | about $0.01\ \text{nm}$ to $10\ \text{nm}$ | medical imaging |
| Gamma rays | below about $0.01\ \text{nm}$ | radioactive nuclei |

Going **down** the table, wavelength decreases while frequency, wavenumber and (as we shall see) the energy of each photon **increase**. The order to memorise, from low to high frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Within the visible band the order is VIBGYOR from short to long wavelength: violet has the shortest wavelength and the highest frequency, red the longest wavelength and the lowest frequency.`,
      },
      {
        kind: "concept",
        id: "planck-quantum",
        title: "Planck's quantum theory: light comes in packets",
        markdown: md`The wave picture explains interference and diffraction, but it fails for two experiments of the late 1800s.

**Black-body radiation.** A perfect absorber and emitter (a *black body*) glows with a spectrum that depends only on its temperature: an iron rod in a blacksmith's fire goes dull red, then bright orange, then white as it heats up, and the peak of its emission moves to shorter wavelengths. Classical wave theory predicted ever-increasing intensity at short wavelengths, which is not what is observed.

**Max Planck (1900)** fitted the data exactly by assuming that radiation is emitted or absorbed **not continuously but in discrete packets**, each called a **quantum**, with energy proportional to the frequency:

$$E = h\nu = \frac{hc}{\lambda}, \qquad h = 6.626 \times 10^{-34}\ \text{J s}.$$

$h$ is **Planck's constant**. A quantum of light is called a **photon**. Energy can be exchanged only in whole numbers of quanta, so a beam of $N$ photons carries

$$E_{\text{total}} = N h\nu.$$

**A handy shortcut.** With $hc = 1.988 \times 10^{-25}\ \text{J m}$ and $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$,

$$E\,(\text{eV}) \approx \frac{1240}{\lambda\,(\text{nm})}.$$

So a $620\ \text{nm}$ red photon carries about $2\ \text{eV}$, and a $124\ \text{nm}$ ultraviolet photon about $10\ \text{eV}$. Energy per **mole** of photons is $N_A h\nu$; for visible light this is a few hundred $\text{kJ/mol}$, comparable to bond energies, which is why ultraviolet and visible light can drive photochemical reactions.`,
      },
      {
        kind: "example",
        id: "example-laser-photons",
        title: "Worked example: photons from a laser pointer",
        problem: md`A green laser pointer emits light of wavelength $532\ \text{nm}$ with a power of $5.0\ \text{mW}$. Find (a) the energy of one photon in joules and in electronvolts, (b) the number of photons emitted per second and (c) the energy of one mole of these photons in $\text{kJ/mol}$. Take $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$, $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$ and $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.`,
        solution: md`Convert the wavelength first: $\lambda = 532 \times 10^{-9}\ \text{m}$.

**(a)** Energy of one photon:

$$E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{532 \times 10^{-9}} = 3.74 \times 10^{-19}\ \text{J}.$$

In electronvolts: $\dfrac{3.74 \times 10^{-19}}{1.602 \times 10^{-19}} = 2.33\ \text{eV}$ (the shortcut $1240/532$ gives the same).

**(b)** Power is energy per second. $5.0\ \text{mW} = 5.0 \times 10^{-3}\ \text{J/s}$, so

$$N = \frac{P}{E} = \frac{5.0 \times 10^{-3}}{3.74 \times 10^{-19}} = 1.34 \times 10^{16}\ \text{photons per second}.$$

**(c)** One mole of photons:

$$E_{\text{mol}} = N_A E = (6.022 \times 10^{23})(3.74 \times 10^{-19}) = 2.25 \times 10^{5}\ \text{J/mol} = 225\ \text{kJ/mol}.$$

Even a weak pointer emits about ten million billion photons each second, which is why light looks continuous to us.`,
      },
      {
        kind: "concept",
        id: "photoelectric-effect",
        title: "The photoelectric effect",
        markdown: md`When light falls on a clean metal surface (potassium, caesium, sodium), electrons may be ejected. These **photoelectrons** can be collected to give a current. The experiments of Hertz and others found:

1. Electrons are emitted **instantly**, with no measurable time lag, even in dim light.
2. For each metal there is a **threshold frequency** $\nu_0$. Below it, **no electrons are emitted, however intense the light**.
3. Above $\nu_0$, the **maximum kinetic energy** of the electrons increases with frequency but is **independent of intensity**.
4. The **number** of electrons emitted per second (the photocurrent) is proportional to the **intensity**.

A continuous wave could not explain points 1 to 3. **Einstein (1905)** used Planck's idea: light is a stream of photons, and **one photon is absorbed by one electron**. Part of the photon's energy, the **work function** $W_0 = h\nu_0$, is used to free the electron; the rest becomes kinetic energy:

$$h\nu = h\nu_0 + \tfrac{1}{2}m_e v_{\max}^2.$$

Now every observation makes sense. If $h\nu < h\nu_0$, no single photon has enough energy, and having more photons (higher intensity) does not help. Higher intensity means more photons, so more electrons, but not faster ones.

The maximum kinetic energy is measured by applying a reverse voltage until the current just stops. This **stopping potential** $V_0$ satisfies

$$eV_0 = \tfrac{1}{2}m_e v_{\max}^2 = h(\nu - \nu_0).$$

A graph of $\tfrac{1}{2}m_e v_{\max}^2$ against $\nu$ is a straight line of slope $h$ that meets the frequency axis at $\nu_0$, the same slope for every metal.`,
      },
      {
        kind: "example",
        id: "example-photoelectric",
        title: "Worked example: photoelectrons and stopping potential",
        problem: md`Ultraviolet light of wavelength $300\ \text{nm}$ falls on a metal whose work function is $2.50\ \text{eV}$. Find (a) the maximum kinetic energy of the photoelectrons in eV and in joules, (b) the stopping potential and (c) the threshold wavelength of the metal. Take $hc = 1.988 \times 10^{-25}\ \text{J m}$ and $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.`,
        solution: md`**(a)** Photon energy:

$$E = \frac{hc}{\lambda} = \frac{1.988 \times 10^{-25}}{300 \times 10^{-9}} = 6.63 \times 10^{-19}\ \text{J} = \frac{6.63 \times 10^{-19}}{1.602 \times 10^{-19}}\ \text{eV} = 4.14\ \text{eV}.$$

Maximum kinetic energy:

$$K_{\max} = E - W_0 = 4.14 - 2.50 = 1.64\ \text{eV}.$$

In joules, $K_{\max} = 6.63 \times 10^{-19} - 2.50 \times 1.602 \times 10^{-19} = 2.62 \times 10^{-19}\ \text{J}$.

**(b)** $eV_0 = K_{\max}$, so the stopping potential is $V_0 = 1.64\ \text{V}$. (A kinetic energy of $x$ eV is stopped by $x$ volts; that is what the electronvolt means.)

**(c)** At threshold the photon energy just equals the work function, $hc/\lambda_0 = W_0$:

$$\lambda_0 = \frac{hc}{W_0} = \frac{1.988 \times 10^{-25}}{2.50 \times 1.602 \times 10^{-19}} = 4.96 \times 10^{-7}\ \text{m} = 496\ \text{nm}.$$

Any light with $\lambda$ longer than $496\ \text{nm}$ (green, yellow, red) cannot eject electrons from this metal.`,
      },
      {
        kind: "check",
        id: "check-intensity",
        title: "Quick check",
        prompt: md`Light of frequency slightly **below** the threshold frequency of a metal produces no photoelectrons. If the intensity of this light is doubled, then:`,
        options: [
          { id: "A", text: "photoelectrons are emitted, but with half the usual kinetic energy" },
          { id: "B", text: "still no photoelectrons are emitted" },
          { id: "C", text: "photoelectrons are emitted after a short delay while energy accumulates" },
          { id: "D", text: "twice as many photoelectrons are emitted" },
        ],
        correctOptionId: "B",
        explanation: md`Each electron absorbs a single photon. Doubling the intensity doubles the **number** of photons, but each photon still has energy $h\nu < h\nu_0$, which is not enough to free an electron. So no photoelectrons are emitted, however intense the light. Only raising the frequency above $\nu_0$ helps.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Electromagnetic radiation travels through vacuum at $c = 3.0 \times 10^8\ \text{m/s}$; $c = \nu\lambda$ and $\bar{\nu} = 1/\lambda$.
- Spectrum, increasing frequency and photon energy: radio, microwave, infrared, visible ($400$ to $750\ \text{nm}$), ultraviolet, X-ray, gamma.
- Planck: energy is emitted or absorbed in quanta $E = h\nu = hc/\lambda$; $N$ photons carry $Nh\nu$. Shortcut: $E\,(\text{eV}) \approx 1240/\lambda\,(\text{nm})$.
- Photoelectric effect: one photon frees one electron; $h\nu = W_0 + K_{\max}$ with $W_0 = h\nu_0$, and $eV_0 = K_{\max}$.
- Intensity controls the number of photoelectrons; frequency controls their maximum kinetic energy; below $\nu_0$ there is no emission at all.
- Light therefore behaves as a wave (interference, diffraction) and as a stream of particles (photoelectric effect): it has a **dual nature**.`,
      },
    ],
  },
  notes: md`## Nature of electromagnetic radiation

### Wave description
- Oscillating electric and magnetic fields, perpendicular to each other and to the direction of travel; no medium needed.
- In vacuum all such radiation travels at $c = 3.0 \times 10^8\ \text{m/s}$.
- $c = \nu\lambda$, so $\nu \propto 1/\lambda$. Wavenumber $\bar{\nu} = 1/\lambda = \nu/c$.
- Units: $1\ \text{nm} = 10^{-9}\ \text{m}$, $1\ \text{pm} = 10^{-12}\ \text{m}$, $1$ Å $= 10^{-10}\ \text{m}$; a wavenumber expressed in $\text{m}^{-1}$ is numerically $100$ times its value in $\text{cm}^{-1}$.

### Electromagnetic spectrum (increasing frequency)
Radio, microwave, infrared, visible ($400$ to $750\ \text{nm}$), ultraviolet, X-rays, gamma rays. Wavelength decreases and photon energy increases along this list. In the visible band violet has the shortest wavelength and red the longest.

### Planck's quantum theory
- Energy is emitted or absorbed in discrete quanta (photons): $E = h\nu = hc/\lambda$, with $h = 6.626 \times 10^{-34}\ \text{J s}$.
- $N$ photons: $E = Nh\nu$. One mole: $E = N_A h\nu$.
- Photons emitted per second by a source of power $P$: $N = P\lambda/(hc)$.
- $E\,(\text{eV}) \approx 1240/\lambda\,(\text{nm})$, using $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.

### Photoelectric effect
- Emission is instantaneous; there is a threshold frequency $\nu_0$ for each metal.
- $h\nu = h\nu_0 + \tfrac{1}{2}m_e v_{\max}^2$, where $W_0 = h\nu_0 = hc/\lambda_0$ is the work function.
- Stopping potential: $eV_0 = \tfrac{1}{2}m_e v_{\max}^2$; a kinetic energy of $x$ eV needs $x$ volts to stop it.
- Number of electrons per second is proportional to intensity; $K_{\max}$ depends only on frequency (and the metal).
- The graph of $K_{\max}$ against $\nu$ is a straight line of slope $h$ with intercept $\nu_0$ on the frequency axis.

### Common mistakes
- Not converting nm to m before substituting.
- Thinking higher intensity gives faster electrons.
- Subtracting a work function in eV from a photon energy in joules: put both in the same unit first.
- Forgetting $N_A$ when asked for energy per mole, or the factor $10^{-3}$ when converting J to kJ.`,
  practice: [
    {
      key: "structure-of-atom-emr-p1",
      subtopic: "wave-description",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What are the frequency $\nu$ and the wavenumber $\bar{\nu}$ of electromagnetic radiation of wavelength $500\ \text{nm}$? Take $c = 3.0 \times 10^8\ \text{m/s}$.`,
      options: [
        { id: "A", text: md`$\nu = 6.0 \times 10^{14}\ \text{Hz}$, $\bar{\nu} = 2.0 \times 10^{6}\ \text{m}^{-1}$` },
        { id: "B", text: md`$\nu = 6.0 \times 10^{14}\ \text{Hz}$, $\bar{\nu} = 2.0 \times 10^{4}\ \text{m}^{-1}$` },
        { id: "C", text: md`$\nu = 1.7 \times 10^{-15}\ \text{Hz}$, $\bar{\nu} = 2.0 \times 10^{6}\ \text{m}^{-1}$` },
        { id: "D", text: md`$\nu = 6.0 \times 10^{11}\ \text{Hz}$, $\bar{\nu} = 2.0 \times 10^{3}\ \text{m}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`Convert the wavelength to metres: $500\ \text{nm} = 5.00 \times 10^{-7}\ \text{m}$.`,
        md`Use $\nu = c/\lambda$ and $\bar{\nu} = 1/\lambda$.`,
      ],
      solution: md`$\lambda = 500 \times 10^{-9}\ \text{m} = 5.00 \times 10^{-7}\ \text{m}$.

$$\nu = \frac{c}{\lambda} = \frac{3.0 \times 10^8}{5.00 \times 10^{-7}} = 6.0 \times 10^{14}\ \text{Hz}, \qquad \bar{\nu} = \frac{1}{\lambda} = \frac{1}{5.00 \times 10^{-7}} = 2.0 \times 10^{6}\ \text{m}^{-1}.$$

(In spectroscopists' units, $\bar{\nu} = 2.0 \times 10^{4}\ \text{cm}^{-1}$.)`,
      commonMistakes: [
        md`Option B: $2.0 \times 10^4$ is the wavenumber in $\text{cm}^{-1}$, wrongly labelled as $\text{m}^{-1}$.`,
        md`Option C: computing $\lambda/c$ instead of $c/\lambda$.`,
        md`Option D: treating nm as $10^{-6}\ \text{m}$ (that is a micrometre).`,
      ],
    },
    {
      key: "structure-of-atom-emr-p2",
      subtopic: "planck-quantum",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A photon of violet light has wavelength $400\ \text{nm}$ and a photon of red light has wavelength $700\ \text{nm}$. What is the ratio $E_{\text{violet}} / E_{\text{red}}$ of their energies?`,
      options: [
        { id: "A", text: md`$0.57$` },
        { id: "B", text: md`$1.00$` },
        { id: "C", text: md`$1.75$` },
        { id: "D", text: md`$3.06$` },
      ],
      correct: "C",
      hints: [
        md`Photon energy is $E = hc/\lambda$. How does $E$ depend on $\lambda$?`,
        md`$E \propto 1/\lambda$, so $E_{\text{violet}}/E_{\text{red}} = \lambda_{\text{red}}/\lambda_{\text{violet}}$.`,
      ],
      solution: md`Since $E = hc/\lambda$, the constants cancel in the ratio:

$$\frac{E_{\text{violet}}}{E_{\text{red}}} = \frac{\lambda_{\text{red}}}{\lambda_{\text{violet}}} = \frac{700}{400} = 1.75.$$

The shorter-wavelength violet photon carries $75\%$ more energy.`,
      commonMistakes: [
        md`Choosing $0.57$: taking $E \propto \lambda$, i.e. inverting the ratio.`,
        md`Choosing $3.06$: squaring the wavelength ratio as if $E \propto 1/\lambda^2$.`,
        md`Choosing $1.00$: thinking all light carries the same energy per photon because it travels at the same speed.`,
      ],
    },
    {
      key: "structure-of-atom-emr-p3",
      subtopic: "planck-quantum",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 1.48,
      tolerance: 0.01,
      unit: "× 10²⁰ photons per second",
      stem: md`A sodium-vapour street lamp emits $50\ \text{W}$ of yellow light of wavelength $589\ \text{nm}$. How many photons of this light does it emit per second? Give your answer in units of $10^{20}$, to two decimal places. Take $h = 6.626 \times 10^{-34}\ \text{J s}$ and $c = 3.0 \times 10^8\ \text{m/s}$.`,
      hints: [
        md`Find the energy of one photon, $E = hc/\lambda$, with $\lambda$ in metres.`,
        md`A power of $50\ \text{W}$ is $50\ \text{J}$ of energy each second. Divide by the energy of one photon.`,
      ],
      solution: md`Energy of one photon:

$$E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34})(3.0 \times 10^8)}{589 \times 10^{-9}} = 3.375 \times 10^{-19}\ \text{J}.$$

Number of photons per second:

$$N = \frac{P}{E} = \frac{50}{3.375 \times 10^{-19}} = 1.48 \times 10^{20}\ \text{s}^{-1}.$$

The answer in units of $10^{20}$ is $1.48$.`,
      commonMistakes: [
        md`Using $589 \times 10^{-6}\ \text{m}$ for the wavelength, which gives a number $1000$ times too large.`,
        md`Multiplying $P$ by $E$ instead of dividing.`,
      ],
    },
    {
      key: "structure-of-atom-emr-p4",
      subtopic: "photoelectric-effect",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The work function of potassium is $2.25\ \text{eV}$. Light of wavelength $400\ \text{nm}$ falls on a clean potassium surface. What is the maximum kinetic energy of the emitted photoelectrons? Take $hc = 1.988 \times 10^{-25}\ \text{J m}$ and $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$.`,
      options: [
        { id: "A", text: md`$3.10\ \text{eV}$` },
        { id: "B", text: md`$0.85\ \text{eV}$` },
        { id: "C", text: md`$5.35\ \text{eV}$` },
        { id: "D", text: "No electrons are emitted, because the photon energy is below the work function." },
      ],
      correct: "B",
      hints: [
        md`Find the photon energy in eV: $E = \dfrac{hc}{\lambda}$, then divide by $1.602 \times 10^{-19}$.`,
        md`Einstein's equation: $K_{\max} = h\nu - W_0$.`,
      ],
      solution: md`Photon energy:

$$E = \frac{1.988 \times 10^{-25}}{400 \times 10^{-9}} = 4.97 \times 10^{-19}\ \text{J} = \frac{4.97 \times 10^{-19}}{1.602 \times 10^{-19}}\ \text{eV} = 3.10\ \text{eV}.$$

Since $3.10\ \text{eV} > 2.25\ \text{eV}$, electrons are emitted, with

$$K_{\max} = E - W_0 = 3.10 - 2.25 = 0.85\ \text{eV}.$$`,
      commonMistakes: [
        md`Option A: forgetting to subtract the work function.`,
        md`Option C: adding the work function instead of subtracting it.`,
      ],
    },
    {
      key: "structure-of-atom-emr-p5",
      subtopic: "photoelectric-effect",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 6.36,
      tolerance: 0.03,
      unit: "× 10⁵ m/s",
      stem: md`The threshold wavelength for photoelectric emission from a metal is $540\ \text{nm}$. Light of wavelength $360\ \text{nm}$ falls on it. Find the maximum speed of the emitted photoelectrons, in units of $10^5\ \text{m/s}$, to two decimal places. Take $h = 6.626 \times 10^{-34}\ \text{J s}$, $c = 3.0 \times 10^8\ \text{m/s}$ and $m_e = 9.11 \times 10^{-31}\ \text{kg}$.`,
      hints: [
        md`The work function is $W_0 = hc/\lambda_0$. Then $K_{\max} = hc\left(\dfrac{1}{\lambda} - \dfrac{1}{\lambda_0}\right)$.`,
        md`Set $K_{\max} = \tfrac{1}{2}m_e v^2$ and solve for $v$. Keep everything in SI units.`,
      ],
      solution: md`Maximum kinetic energy:

$$K_{\max} = hc\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right) = (1.988 \times 10^{-25})\left(\frac{1}{360 \times 10^{-9}} - \frac{1}{540 \times 10^{-9}}\right).$$

$$\frac{1}{360 \times 10^{-9}} - \frac{1}{540 \times 10^{-9}} = 2.778 \times 10^{6} - 1.852 \times 10^{6} = 9.26 \times 10^{5}\ \text{m}^{-1}$$

$$K_{\max} = (1.988 \times 10^{-25})(9.26 \times 10^{5}) = 1.84 \times 10^{-19}\ \text{J}.$$

Then

$$v = \sqrt{\frac{2K_{\max}}{m_e}} = \sqrt{\frac{2(1.84 \times 10^{-19})}{9.11 \times 10^{-31}}} = \sqrt{4.04 \times 10^{11}} = 6.36 \times 10^{5}\ \text{m/s}.$$

The answer in units of $10^5\ \text{m/s}$ is $6.36$.`,
      commonMistakes: [
        md`Using $hc/(\lambda_0 - \lambda)$: energies subtract, not wavelengths. The correct difference is $hc/\lambda - hc/\lambda_0$.`,
        md`Forgetting the factor 2 in $v = \sqrt{2K/m_e}$, which gives $4.50 \times 10^5\ \text{m/s}$.`,
      ],
    },
  ],
};
