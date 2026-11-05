import { md, type TopicContent } from "../../../types";

export const blackbodyRadiationLaws: TopicContent = {
  slug: "blackbody-radiation-laws",
  name: "Blackbody radiation: Kirchhoff's, Wien's, Stefan's laws",
  difficulty: 4,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Blackbody radiation: absorptive and emissive powers; Kirchhoff's law; Wien's displacement law, Stefan's law",
  },
  prerequisites: ["thermal-radiation"],
  subtopics: [
    { slug: "emissive-absorptive-power", name: "Black bodies, emissive and absorptive powers" },
    { slug: "kirchhoffs-law", name: "Kirchhoff's law" },
    { slug: "wiens-law", name: "Spectral distribution and Wien's displacement law" },
    { slug: "stefans-law", name: "Stefan's law and energy balance" },
  ],
  objectives: [
    "Define a black body, emissive power, spectral emissive power and absorptive power, and describe how a cavity approximates a black body.",
    "State Kirchhoff's law and use it to explain why good absorbers are good emitters at each wavelength.",
    "Describe the blackbody spectrum and apply Wien's displacement law, λₘT = b, to estimate temperatures of hot bodies and stars.",
    "Apply Stefan's law to stars and planets, including the solar constant and the equilibrium temperature of a body in sunlight.",
  ],
  misconceptions: [
    "Thinking a black body must look black. A black body absorbs all incident radiation, but a hot one glows brightly: the Sun is very nearly a black body.",
    "Believing the peak spectral emissive power grows as T⁴. The area under the curve grows as T⁴; the peak height grows as T⁵, because the curve also narrows as λₘ ∝ 1/T.",
    "Reading Kirchhoff's law as \"every body emits the same\". It says the ratio of emissive power to absorptive power at a given wavelength and temperature is the same for all bodies.",
    "Using the cross-sectional area πR² for emission. A sphere absorbs sunlight over πR² but emits from its whole surface, 4πR².",
  ],
  keyFormulas: [
    { latex: String.raw`E = \int_0^\infty E_\lambda\,d\lambda`, description: "Total emissive power is the area under the spectral curve" },
    { latex: String.raw`\frac{E_\lambda}{a_\lambda} = E_{\lambda,\text{black}}`, description: "Kirchhoff's law: same ratio for all bodies at a given λ and T" },
    { latex: String.raw`\lambda_m T = b, \quad b = 2.9 \times 10^{-3}\ \text{m K}`, description: "Wien's displacement law" },
    { latex: String.raw`E = \sigma T^4`, description: "Stefan's law for a black body (power per unit area)" },
    { latex: String.raw`S = \sigma T_S^4 \left(\frac{R_S}{d}\right)^2`, description: "Intensity at distance d from a black-body star of radius R_S" },
    { latex: String.raw`T_{\text{planet}} = T_S\sqrt{\frac{R_S}{2d}}`, description: "Equilibrium temperature of a black, uniformly heated spherical planet" },
  ],
  lesson: {
    title: "Blackbody Radiation: Kirchhoff's, Wien's and Stefan's Laws",
    overview: md`How do astronomers know that the surface of the Sun is at about $5800\ \text{K}$, or that a blue-white star is hotter than a red one, without ever going near them? The answer lies in the radiation of an ideal **black body**, whose spectrum depends only on its temperature. In this lesson you will define emissive and absorptive powers, see why good absorbers are good emitters (Kirchhoff's law), read the blackbody spectrum and Wien's displacement law, and use Stefan's law to estimate the solar constant and the temperature of the Earth.`,
    sections: [
      {
        kind: "concept",
        id: "black-body",
        title: "Black bodies, emissive power and absorptive power",
        markdown: md`A **black body** is an ideal body that absorbs **all** radiation falling on it, at every wavelength. It reflects and transmits nothing.

A good practical black body is a **cavity with a small hole** (Ferry's black body): a hollow sphere, blackened inside, with a tiny opening. Radiation entering the hole is reflected many times inside and is almost entirely absorbed before it can escape. When the cavity is heated, the radiation coming out of the hole is very close to ideal blackbody radiation.

To describe radiation from a surface we use:

- **Emissive power** $E$: energy radiated per unit time per unit area of the surface, at all wavelengths together. Unit: $\text{W m}^{-2}$.
- **Spectral emissive power** $E_\lambda$: the emissive power per unit wavelength interval around $\lambda$, so that the power per unit area emitted between $\lambda$ and $\lambda + d\lambda$ is $E_\lambda\,d\lambda$. Then
$$E = \int_0^\infty E_\lambda\,d\lambda,$$
the area under the graph of $E_\lambda$ against $\lambda$.
- **Absorptive power** $a$: the fraction of the radiation falling on the surface that it absorbs; $a_\lambda$ is the same fraction at wavelength $\lambda$. It has no unit, $0 \le a \le 1$, and $a = a_\lambda = 1$ for a black body.
- **Emissivity** $e = E/E_{\text{black}}$: emissive power compared with a black body at the same temperature.

A black body is both the **perfect absorber** and, at any temperature, the **best possible emitter** at every wavelength. "Black" refers to absorption: a hot black body glows. The Sun's surface radiates very nearly as a black body.`,
      },
      {
        kind: "concept",
        id: "kirchhoffs-law",
        title: "Kirchhoff's law",
        markdown: md`**Kirchhoff's law:** at a given temperature, the ratio of the spectral emissive power to the spectral absorptive power is the same for all bodies, and equals the spectral emissive power of a black body at that temperature:

$$\frac{E_\lambda}{a_\lambda} = E_{\lambda,\text{black}}(T).$$

**Why it must be true.** Place any body inside a closed enclosure whose walls are at temperature $T$, and let everything reach thermal equilibrium. The radiation filling the enclosure is blackbody radiation of temperature $T$; suppose it delivers power $I_\lambda\,d\lambda$ per unit area in each wavelength band. The body absorbs $a_\lambda I_\lambda\,d\lambda$ per unit area in that band. To stay at temperature $T$ (and not upset the equilibrium band by band) it must emit exactly as much: $E_\lambda = a_\lambda I_\lambda$. For a black body $a_\lambda = 1$, so $I_\lambda = E_{\lambda,\text{black}}$, and every body has $E_\lambda / a_\lambda = E_{\lambda,\text{black}}$.

**Consequences.**

- A body that absorbs strongly at some wavelength also emits strongly at that wavelength. **Good absorbers are good emitters; poor absorbers (good reflectors) are poor emitters.** For an opaque body, $e = a$.
- No body can emit more than a black body at the same temperature and wavelength, since $a_\lambda \le 1$.
- A white porcelain plate with a black pattern, heated in a furnace and taken into a dark room, shows the **black pattern glowing brighter** than the white parts.
- A piece of red glass looks red because it absorbs green light. Heated until it glows, it emits strongly in the green, so it glows greenish.
- **Fraunhofer lines.** The cooler gases of the Sun's outer atmosphere absorb particular wavelengths from the continuous spectrum below them. Although they also emit those wavelengths, they are cooler, so they send out less than they absorb, and dark lines appear in the solar spectrum at exactly the wavelengths those gases would emit when heated.`,
      },
      {
        kind: "check",
        id: "check-porcelain",
        title: "Quick check",
        prompt: md`A white porcelain tile with a black design painted on it is heated uniformly to about $1200\ \text{K}$ and then quickly viewed in a dark room. What is seen?`,
        options: [
          { id: "A", text: "The black design glows brighter than the white parts, because a good absorber is also a good emitter." },
          { id: "B", text: "The white parts glow brighter, because white surfaces are hotter." },
          { id: "C", text: "The whole tile glows equally, because it is all at the same temperature." },
          { id: "D", text: "The design cannot be seen, because black surfaces do not emit light." },
        ],
        correctOptionId: "A",
        explanation: md`By Kirchhoff's law, $E_\lambda = a_\lambda E_{\lambda,\text{black}}$. At the same temperature, the black paint (large $a_\lambda$) emits much more than the white porcelain (small $a_\lambda$), so the design glows brightly against a dimmer background. Temperature alone does not fix the emission; the absorptive power matters too.`,
      },
      {
        kind: "concept",
        id: "wiens-law",
        title: "The blackbody spectrum and Wien's displacement law",
        markdown: md`Measuring $E_\lambda$ for a black body at different temperatures gives curves like those below (plotted from Planck's radiation law; $E_\lambda$ in arbitrary units).

Features to remember:

1. The spectrum is **continuous**, with a single maximum at a wavelength $\lambda_m$.
2. As $T$ rises, $E_\lambda$ increases at **every** wavelength, so the curves for different temperatures **never cross**.
3. The peak **shifts to shorter wavelengths** as $T$ rises. This is **Wien's displacement law**:
$$\lambda_m T = b, \qquad b = 2.9 \times 10^{-3}\ \text{m K}.$$
4. The **area** under the curve is the total emissive power, $E = \sigma T^4$ (Stefan's law).
5. Since the area grows as $T^4$ while the width shrinks as $\lambda_m \propto 1/T$, the **height of the peak** grows as $T^5$. Going from $5000\ \text{K}$ to $6000\ \text{K}$ raises the peak by $(1.2)^5 \approx 2.5$ times, as the plot shows.

**Using Wien's law.**

- Hot iron at about $1000\ \text{K}$: $\lambda_m \approx 2.9\ \mu\text{m}$, in the infrared. Only the short-wavelength tail is visible, so it glows dull red.
- The Sun: $\lambda_m \approx 500\ \text{nm}$ gives $T \approx 5800\ \text{K}$.
- Your body at about $310\ \text{K}$: $\lambda_m \approx 9.4\ \mu\text{m}$, which is why thermal cameras work in the far infrared.
- Stars: a red star (larger $\lambda_m$) is cooler than a blue-white one.`,
        plot: {
          title: "Blackbody spectra at 4000 K, 5000 K and 6000 K",
          xLabel: "wavelength λ (μm)",
          yLabel: "E_λ (arbitrary units)",
          xDomain: [0.2, 2.5],
          yDomain: [0, 3],
          series: [
            { label: "6000 K", expr: "10 / (x^5 * (exp(14388 / (6000 * x)) - 1))" },
            { label: "5000 K", expr: "10 / (x^5 * (exp(14388 / (5000 * x)) - 1))" },
            { label: "4000 K", expr: "10 / (x^5 * (exp(14388 / (4000 * x)) - 1))" },
          ],
          annotations: [
            { x: 0.48, y: 2.67, text: "peak 0.48 μm" },
            { x: 0.58, y: 1.07, text: "peak 0.58 μm" },
            { x: 0.72, y: 0.35, text: "peak 0.72 μm" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-sun",
        title: "Worked example: the Sun's temperature and the solar constant",
        problem: md`The Sun's spectrum peaks at about $500\ \text{nm}$. Treating the Sun as a black body of radius $R_S = 7.0 \times 10^8\ \text{m}$ at a distance $d = 1.5 \times 10^{11}\ \text{m}$ from the Earth, estimate (a) its surface temperature, (b) the power radiated per square metre of its surface and (c) the intensity of sunlight reaching the top of the Earth's atmosphere (the solar constant). Take $b = 2.9 \times 10^{-3}\ \text{m K}$ and $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
        solution: md`**(a)** Wien's law:

$$T_S = \frac{b}{\lambda_m} = \frac{2.9 \times 10^{-3}}{500 \times 10^{-9}} = 5800\ \text{K}.$$

**(b)** Stefan's law:

$$E = \sigma T_S^4 = 5.67 \times 10^{-8} \times (5800)^4 \approx 6.42 \times 10^{7}\ \text{W m}^{-2}.$$

**(c)** The total power $4\pi R_S^2\,\sigma T_S^4$ spreads over a sphere of radius $d$, area $4\pi d^2$:

$$S = \frac{4\pi R_S^2\,\sigma T_S^4}{4\pi d^2} = \sigma T_S^4\left(\frac{R_S}{d}\right)^2 = 6.42 \times 10^{7} \times \left(\frac{7.0 \times 10^8}{1.5 \times 10^{11}}\right)^2 \approx 1.40 \times 10^{3}\ \text{W m}^{-2}.$$

The measured solar constant is about $1.36\ \text{kW m}^{-2}$, so treating the Sun as a $5800\ \text{K}$ black body works well.`,
      },
      {
        kind: "concept",
        id: "stefans-law",
        title: "Stefan's law and energy balance",
        markdown: md`**Stefan's law:** the total emissive power of a black body is proportional to the fourth power of its absolute temperature,

$$E = \sigma T^4, \qquad \sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}.$$

For a body of emissivity $e$ and area $A$, the power is $P = e\sigma A T^4$, and the net loss to surroundings at $T_0$ is $e\sigma A(T^4 - T_0^4)$ (as in the thermal radiation topic).

**Stars.** A star of radius $R$ and surface temperature $T$ has total power (luminosity) $L = 4\pi R^2 \sigma T^4$. Combining with Wien's law: the peak wavelength gives $T$, and the luminosity then gives $R$.

**Energy balance of a body in sunlight.** A body reaches a steady temperature when the power it absorbs equals the power it radiates. Two areas appear, and mixing them up is the commonest error:

- it **absorbs** sunlight of intensity $S$ over the area it presents to the Sun (its shadow area), such as $\pi R^2$ for a sphere;
- it **emits** from its whole surface, such as $4\pi R^2$ for a sphere whose temperature is uniform.

For a black planet with uniform temperature,

$$S\,\pi R^2 = 4\pi R^2\,\sigma T^4 \quad\Rightarrow\quad T = \left(\frac{S}{4\sigma}\right)^{1/4}.$$

Using $S = \sigma T_S^4 (R_S/d)^2$ gives the neat result $T = T_S\sqrt{\dfrac{R_S}{2d}}$: the temperature falls as $1/\sqrt{d}$, and does not depend on the planet's size.`,
      },
      {
        kind: "example",
        id: "example-earth",
        title: "Worked example: the temperature of the Earth",
        problem: md`Treat the Earth as a black sphere that absorbs all the sunlight falling on it and, because it rotates and its atmosphere and oceans spread the heat, has a uniform temperature. Using $T_S = 5800\ \text{K}$, $R_S = 7.0 \times 10^8\ \text{m}$ and $d = 1.5 \times 10^{11}\ \text{m}$, estimate the Earth's equilibrium temperature. What would happen to it if the Earth were moved four times farther from the Sun?`,
        solution: md`Power absorbed $= S\,\pi R_E^2$; power emitted $= 4\pi R_E^2\,\sigma T^4$. At equilibrium,

$$T = \left(\frac{S}{4\sigma}\right)^{1/4} = T_S\sqrt{\frac{R_S}{2d}}.$$

Numerically,

$$T = 5800 \times \sqrt{\frac{7.0 \times 10^8}{2 \times 1.5 \times 10^{11}}} = 5800 \times \sqrt{2.33 \times 10^{-3}} \approx 280\ \text{K}.$$

That is about $7^\circ\text{C}$. (The actual mean surface temperature is about $288\ \text{K}$: the greenhouse effect warms the surface, while the reflection of about 30% of sunlight by clouds and ice cools it.)

Since $T \propto 1/\sqrt{d}$, moving the Earth four times farther away would halve its temperature, to about $140\ \text{K}$. The Earth's radius cancels, so a small asteroid at the same distance would reach the same temperature.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A **black body** absorbs all incident radiation ($a_\lambda = 1$); a small hole in a cavity is a near-perfect one. It is also the best emitter.
- Emissive power $E = \int E_\lambda\,d\lambda$ ($\text{W m}^{-2}$); absorptive power $a$ is the fraction absorbed.
- **Kirchhoff:** $E_\lambda / a_\lambda = E_{\lambda,\text{black}}(T)$ for all bodies; good absorbers are good emitters; explains glowing black patterns and Fraunhofer lines.
- **Blackbody spectrum:** continuous, one peak; curves for higher $T$ lie above at every $\lambda$.
- **Wien:** $\lambda_m T = b = 2.9 \times 10^{-3}\ \text{m K}$; hotter means a shorter peak wavelength.
- **Stefan:** $E = \sigma T^4$; area under the curve $\propto T^4$; peak height $\propto T^5$.
- Star: $L = 4\pi R^2\sigma T^4$; intensity at distance $d$: $S = \sigma T_S^4 (R_S/d)^2$.
- Energy balance: absorb over the shadow area, emit over the whole surface; black sphere: $T = (S/4\sigma)^{1/4} = T_S\sqrt{R_S/(2d)}$.`,
      },
    ],
  },
  notes: md`## Blackbody radiation

### Definitions
- **Black body:** absorbs all incident radiation at every wavelength ($a_\lambda = 1$). Realised by a small hole in a blackened cavity (Ferry's black body). Best possible emitter at every $\lambda$ and $T$.
- **Emissive power** $E$: power radiated per unit area, all wavelengths ($\text{W m}^{-2}$).
- **Spectral emissive power** $E_\lambda$: power per unit area per unit wavelength; $E = \int_0^\infty E_\lambda\,d\lambda$ (area under the curve).
- **Absorptive power** $a$ (or $a_\lambda$): fraction of incident radiation absorbed; dimensionless.
- **Emissivity** $e = E / E_{\text{black}}$ at the same temperature; $e = a$ for an opaque body.

### Kirchhoff's law
$$\frac{E_\lambda}{a_\lambda} = E_{\lambda,\text{black}}(T) \quad \text{(same for all bodies at the same } \lambda, T)$$
- Good absorbers are good emitters, wavelength by wavelength.
- Black pattern on heated porcelain glows brighter; heated red glass glows greenish.
- Fraunhofer lines: cooler outer gases of the Sun absorb their own characteristic wavelengths.

### Wien's displacement law
$$\lambda_m T = b, \qquad b = 2.9 \times 10^{-3}\ \text{m K}$$
- Sun: $\lambda_m \approx 500\ \text{nm}$, $T \approx 5800\ \text{K}$. Human body: $\lambda_m \approx 9.4\ \mu\text{m}$.
- Red stars are cooler than blue-white stars.

### Stefan's law
$$E = \sigma T^4, \qquad P = e\sigma A T^4, \qquad \sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$$

### Spectral curves
- Continuous, single peak; higher $T$ curve lies above at every $\lambda$ (no crossing).
- Area $\propto T^4$; $\lambda_m \propto 1/T$; peak height $\propto T^5$.

### Stars and planets
- Luminosity $L = 4\pi R^2 \sigma T^4$.
- Intensity at distance $d$: $S = \sigma T_S^4 (R_S/d)^2$ (solar constant about $1.4\ \text{kW m}^{-2}$).
- Black sphere, uniform temperature: $S\pi R^2 = 4\pi R^2 \sigma T^4$, so $T = (S/4\sigma)^{1/4} = T_S\sqrt{R_S/(2d)}$; $T \propto d^{-1/2}$, independent of the planet's size.
- Thin black plate facing the Sun, radiating from both faces: $SA = 2A\sigma T^4$.

### Common mistakes
- Using $^\circ\text{C}$ in Wien's or Stefan's law.
- Saying the peak height scales as $T^4$ (it is $T^5$).
- Using $\pi R^2$ for emission, or $4\pi R^2$ for absorption.
- Forgetting to convert nm or μm to metres in $\lambda_m T = b$.
- Reading Kirchhoff's law as "all bodies emit equally".`,
  practice: [
    {
      key: "thermal-properties-of-matter-blackbody-p1",
      subtopic: "wiens-law",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The radiation from two stars, treated as black bodies, peaks at $400\ \text{nm}$ for star P and at $600\ \text{nm}$ for star Q. What is the ratio of the power radiated per unit surface area by P to that by Q?`,
      options: [
        { id: "A", text: md`$\dfrac{81}{16} \approx 5.06$` },
        { id: "B", text: "1.5" },
        { id: "C", text: md`$\dfrac{16}{81} \approx 0.198$` },
        { id: "D", text: "2.25" },
      ],
      correct: "A",
      hints: [
        md`Wien's law: $T \propto 1/\lambda_m$. Find $T_P / T_Q$.`,
        md`Power per unit area $= \sigma T^4$, so raise the temperature ratio to the fourth power.`,
      ],
      solution: md`From $\lambda_m T = b$,

$$\frac{T_P}{T_Q} = \frac{\lambda_Q}{\lambda_P} = \frac{600}{400} = 1.5.$$

By Stefan's law, the power per unit area is $\sigma T^4$:

$$\frac{E_P}{E_Q} = (1.5)^4 = \frac{81}{16} \approx 5.06.$$

The star with the shorter peak wavelength is hotter and much brighter per unit area.`,
      commonMistakes: [
        "Stopping at the temperature ratio, 1.5.",
        md`Taking $T \propto \lambda_m$ instead of $1/\lambda_m$, which inverts the answer to $\tfrac{16}{81}$.`,
        "Squaring instead of raising to the fourth power, giving 2.25.",
      ],
    },
    {
      key: "thermal-properties-of-matter-blackbody-p2",
      subtopic: "kirchhoffs-law",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`At a certain temperature $T$, an opaque body absorbs 40% of the radiation of wavelength $\lambda$ that falls on it. At the same temperature, a black body has a spectral emissive power of $5.0 \times 10^{4}\ \text{W m}^{-2}\,\mu\text{m}^{-1}$ at wavelength $\lambda$. What is the spectral emissive power of the body at this wavelength and temperature?`,
      options: [
        { id: "A", text: md`$2.0 \times 10^{4}\ \text{W m}^{-2}\,\mu\text{m}^{-1}$` },
        { id: "B", text: md`$1.25 \times 10^{5}\ \text{W m}^{-2}\,\mu\text{m}^{-1}$` },
        { id: "C", text: md`$3.0 \times 10^{4}\ \text{W m}^{-2}\,\mu\text{m}^{-1}$` },
        { id: "D", text: md`$5.0 \times 10^{4}\ \text{W m}^{-2}\,\mu\text{m}^{-1}$` },
      ],
      correct: "A",
      hints: [
        md`Kirchhoff's law: $\dfrac{E_\lambda}{a_\lambda} = E_{\lambda,\text{black}}$ at the same $\lambda$ and $T$.`,
        md`Here $a_\lambda = 0.40$.`,
      ],
      solution: md`By Kirchhoff's law,

$$E_\lambda = a_\lambda\,E_{\lambda,\text{black}} = 0.40 \times 5.0 \times 10^{4} = 2.0 \times 10^{4}\ \text{W m}^{-2}\,\mu\text{m}^{-1}.$$

The body emits less than the black body, as it must, since no body can out-emit a black body at the same temperature and wavelength.`,
      commonMistakes: [
        md`Dividing instead of multiplying, giving $1.25 \times 10^{5}$, which would exceed the black body's emission (impossible).`,
        md`Using the reflected fraction $1 - a_\lambda = 0.60$, giving $3.0 \times 10^{4}$.`,
        "Assuming all bodies at the same temperature emit equally.",
      ],
    },
    {
      key: "thermal-properties-of-matter-blackbody-p3",
      subtopic: "stefans-law",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 1140,
      tolerance: 6,
      unit: "W",
      stem: md`A small spherical black body of radius $1.0\ \text{cm}$ is heated until the wavelength at which it radiates most strongly is $1.45\ \mu\text{m}$. Find the total power it radiates, in watts, to the nearest watt. Neglect radiation absorbed from the surroundings. Take $b = 2.9 \times 10^{-3}\ \text{m K}$ and $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
      hints: [
        md`Find $T$ from Wien's law, converting $1.45\ \mu\text{m}$ to metres.`,
        md`Then $P = \sigma A T^4$ with $A = 4\pi r^2$, $r = 0.010\ \text{m}$.`,
      ],
      solution: md`**Temperature (Wien's law):**

$$T = \frac{b}{\lambda_m} = \frac{2.9 \times 10^{-3}}{1.45 \times 10^{-6}} = 2000\ \text{K}.$$

**Power (Stefan's law):** with $A = 4\pi r^2 = 4\pi (0.010)^2 = 1.257 \times 10^{-3}\ \text{m}^2$,

$$P = \sigma A T^4 = 5.67 \times 10^{-8} \times 1.257 \times 10^{-3} \times (2000)^4 = 5.67 \times 10^{-8} \times 1.257 \times 10^{-3} \times 1.6 \times 10^{13} \approx 1140\ \text{W}.$$`,
      commonMistakes: [
        md`Using the cross-sectional area $\pi r^2$ instead of the surface area $4\pi r^2$, which gives $285\ \text{W}$.`,
        md`Forgetting to convert micrometres to metres in Wien's law.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-blackbody-p4",
      subtopic: "stefans-law",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A thin, flat, black metal plate is held in space far from any planet, with one face turned squarely towards the Sun. Sunlight of intensity $1400\ \text{W m}^{-2}$ falls on that face. The plate is a good conductor, so both faces are at the same temperature, and both faces radiate freely into space (treat space as being at $0\ \text{K}$). What is the steady temperature of the plate? Take $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
      options: [
        { id: "A", text: md`$333\ \text{K}$` },
        { id: "B", text: md`$396\ \text{K}$` },
        { id: "C", text: md`$280\ \text{K}$` },
        { id: "D", text: md`$471\ \text{K}$` },
      ],
      correct: "A",
      hints: [
        "At steady state, power absorbed = power emitted. Over what area does the plate absorb, and over what area does it emit?",
        md`It absorbs over one face, $A$, and emits from two faces, $2A$: $1400A = 2A\sigma T^4$.`,
      ],
      solution: md`Let each face have area $A$. The plate absorbs sunlight on one face and radiates from both:

$$1400\,A = 2A\,\sigma T^4 \quad\Rightarrow\quad T = \left(\frac{1400}{2 \times 5.67 \times 10^{-8}}\right)^{1/4} = \left(1.235 \times 10^{10}\right)^{1/4} \approx 333\ \text{K}.$$`,
      commonMistakes: [
        md`Letting only the sunlit face radiate: $T = (1400/\sigma)^{1/4} \approx 396\ \text{K}$.`,
        md`Using the sphere result $T = (S/4\sigma)^{1/4} \approx 280\ \text{K}$, which applies to a sphere absorbing over $\pi R^2$ and emitting over $4\pi R^2$, not to a plate.`,
        md`Mixing up the faces, so that two faces absorb and only one emits: $2 \times 1400\,A = A\sigma T^4$ gives about $471\ \text{K}$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-blackbody-p5",
      subtopic: "wiens-law",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`Two black bodies X and Y are at temperatures $3000\ \text{K}$ and $6000\ \text{K}$ respectively. Which of the following statements is/are correct?`,
      options: [
        { id: "A", text: "The wavelength at which X emits most strongly is twice that of Y." },
        { id: "B", text: "The total power emitted per unit area by Y is 16 times that emitted by X." },
        { id: "C", text: "At every wavelength, the spectral emissive power of Y is greater than that of X." },
        { id: "D", text: "The maximum value of the spectral emissive power of Y is 16 times that of X." },
      ],
      correct: ["A", "B", "C"],
      hints: [
        md`Wien: $\lambda_m \propto 1/T$. Stefan: $E \propto T^4$, which is the area under the $E_\lambda$ curve.`,
        md`If the area grows as $T^4$ while the curve's width scales with $\lambda_m \propto 1/T$, how does the peak height scale?`,
      ],
      solution: md`- **A — correct.** $\lambda_m T = b$, so $\dfrac{\lambda_{m,X}}{\lambda_{m,Y}} = \dfrac{6000}{3000} = 2$.
- **B — correct.** $E = \sigma T^4$, so $\dfrac{E_Y}{E_X} = 2^4 = 16$.
- **C — correct.** Blackbody curves at different temperatures never cross: raising $T$ raises $E_\lambda$ at every wavelength.
- **D — incorrect.** The area under the curve, which is about (peak height) $\times$ (width), grows as $T^4$, while the width scales as $\lambda_m \propto 1/T$. So the peak height scales as $T^5$: Y's peak is $2^5 = 32$ times X's, not 16 times.`,
      commonMistakes: [
        "Marking D by confusing the peak height of the spectral curve with the total area under it.",
        "Rejecting C by thinking the cooler body must win at long wavelengths because its peak lies there.",
      ],
    },
  ],
};
