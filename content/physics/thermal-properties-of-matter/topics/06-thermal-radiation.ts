import { md, type TopicContent } from "../../../types";

export const thermalRadiation: TopicContent = {
  slug: "thermal-radiation",
  name: "Thermal radiation",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "radiation",
    jee_advanced: "Elementary concepts of ... radiation",
  },
  prerequisites: ["heat-conduction"],
  subtopics: [
    { slug: "nature-of-radiation", name: "Nature of thermal radiation" },
    { slug: "absorption-reflection-transmission", name: "Absorption, reflection, transmission and emissivity" },
    { slug: "stefan-boltzmann-law", name: "Stefan–Boltzmann law and net exchange" },
    { slug: "radiation-in-daily-life", name: "Radiation in daily life" },
  ],
  objectives: [
    "Describe thermal radiation as electromagnetic waves emitted by every body above absolute zero, needing no medium.",
    "Apply a + r + t = 1 and the idea of emissivity to compare how surfaces absorb and emit radiation.",
    "Calculate the power radiated by a body, and its net exchange with surroundings, using P = eσA(T⁴ − T₀⁴) with temperatures in kelvin.",
    "Explain the vacuum flask, light-coloured summer clothing and the greenhouse effect in terms of radiation.",
  ],
  misconceptions: [
    "Using Celsius temperatures in the Stefan–Boltzmann law. The T⁴ law needs absolute temperatures in kelvin.",
    "Thinking only hot bodies radiate. Every body above 0 K radiates; a body at constant temperature is absorbing as much as it emits.",
    "Believing radiation needs a medium, like conduction and convection. It travels best through a vacuum, which is how sunlight reaches the Earth.",
    "Assuming a shiny surface is a good emitter because it reflects well. A good reflector is a poor absorber and, therefore, a poor emitter.",
  ],
  keyFormulas: [
    { latex: String.raw`a + r + t = 1`, description: "Absorbed, reflected and transmitted fractions of incident radiation" },
    { latex: String.raw`P = e\sigma A T^4`, description: "Power radiated by a surface of area A, emissivity e, at absolute temperature T" },
    { latex: String.raw`P_{\text{net}} = e\sigma A\,(T^4 - T_0^4)`, description: "Net power lost to surroundings at absolute temperature T₀" },
    { latex: String.raw`\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}`, description: "Stefan–Boltzmann constant" },
  ],
  lesson: {
    title: "Thermal Radiation",
    overview: md`The Sun warms the Earth across $150$ million kilometres of empty space, where there is nothing to conduct heat and no fluid to carry it. The energy travels as **thermal radiation**, electromagnetic waves that every object emits simply because it is warm. In this lesson you will see what thermal radiation is, how surfaces absorb, reflect and transmit it, how the power radiated depends on temperature through the Stefan–Boltzmann law, and how these ideas explain the vacuum flask, white summer clothes and the greenhouse effect.`,
    sections: [
      {
        kind: "concept",
        id: "nature-of-radiation",
        title: "Heat transfer without a medium",
        markdown: md`**Thermal radiation** is energy emitted by a body because of its temperature, in the form of **electromagnetic waves**. The charged particles in matter are in constant thermal agitation, and accelerating charges radiate.

Key properties:

- It needs **no medium**: it travels through a vacuum at the speed of light, $c = 3 \times 10^8\ \text{m/s}$. Of the three modes of heat transfer, it is the only one that works across empty space, and it is also the fastest.
- **Every body above absolute zero radiates**, all the time, whatever its surroundings. A body at constant temperature is not "not radiating"; it is absorbing radiation at exactly the rate it emits it (Prevost's theory of exchanges).
- It travels in straight lines, can be reflected and focused, and casts shadows, just like light.
- The spectrum depends on temperature. At room temperature almost all the radiation is **infrared**, invisible to our eyes. An iron rod heated in a blacksmith's forge glows dull red at about $800\ \text{K}$, then orange and yellow, and looks white-hot above about $1500\ \text{K}$. The hotter the body, the shorter the wavelengths at which most energy is emitted (Wien's law, in the blackbody topic).

Radiation does **not** heat the space it passes through. Only matter that absorbs it warms up, which is why you feel the warmth of a bonfire on your face even on a cold night while the air between you and the fire stays cold.`,
      },
      {
        kind: "concept",
        id: "absorption-and-emissivity",
        title: "Absorption, reflection, transmission and emissivity",
        markdown: md`When radiation falls on a surface, a fraction $a$ is **absorbed**, a fraction $r$ is **reflected** and a fraction $t$ is **transmitted** through it. Energy is conserved, so

$$a + r + t = 1.$$

- An **opaque** body has $t = 0$, so $a + r = 1$: a good reflector (large $r$) is a poor absorber.
- A **perfect black body** absorbs all radiation falling on it at every wavelength: $a = 1$, $r = t = 0$. Lamp black and the small opening of a hollow cavity come close.

**Good absorbers are good emitters.** Imagine a dull black plate and a polished silver plate inside a closed box at a fixed temperature. Both must eventually stay at the box temperature. The black plate absorbs far more of the radiation falling on it, so to stay at constant temperature it must also emit far more. (This is the qualitative content of Kirchhoff's law, treated fully in the blackbody topic.)

We measure how good an emitter a surface is by its **emissivity** $e$: the ratio of the power it radiates to the power a black body of the same size and temperature would radiate. So $0 \le e \le 1$, with $e = 1$ for a black body. For an opaque body in equilibrium with its surroundings, $e$ equals its absorptivity $a$.

| Surface | Emissivity (approx.) |
|---|---|
| Polished silver, aluminium foil | 0.02 to 0.05 |
| Dull metal, oxidised iron | 0.6 to 0.8 |
| Human skin | about 0.97 |
| Lamp black | about 0.97 to 0.99 |`,
      },
      {
        kind: "concept",
        id: "stefan-boltzmann-law",
        title: "The Stefan–Boltzmann law",
        markdown: md`Experiments by Stefan, explained theoretically by Boltzmann, show that the power radiated by a body rises steeply with its **absolute** temperature:

$$P = e\sigma A T^4,$$

where $A$ is the radiating surface area, $e$ the emissivity and

$$\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$$

is the Stefan–Boltzmann constant. Because of the fourth power, doubling the absolute temperature multiplies the radiated power by $2^4 = 16$.

**Net exchange with the surroundings.** The body also absorbs radiation from its surroundings. If the surroundings are at absolute temperature $T_0$, the body absorbs power $e\sigma A T_0^4$ (it absorbs with the same factor $e$ with which it emits). The **net** rate of heat loss is

$$P_{\text{net}} = e\sigma A\,(T^4 - T_0^4).$$

If $T < T_0$, $P_{\text{net}}$ is negative: the body gains heat. If $T = T_0$, emission and absorption balance and the temperature stays constant.

**Always use kelvin.** $T^4$ is not a difference, so Celsius values give wrong answers. A body heated from $27^\circ\text{C}$ to $327^\circ\text{C}$ goes from $300\ \text{K}$ to $600\ \text{K}$, so it radiates $(600/300)^4 = 16$ times as much, not $(327/27)^4 \approx 21\,500$ times.

When $T$ is much larger than $T_0$, the $T_0^4$ term hardly matters. When $T$ is close to $T_0$, the net loss becomes nearly proportional to $T - T_0$: this is Newton's law of cooling, the next topic.`,
      },
      {
        kind: "example",
        id: "example-heater-rod",
        title: "Worked example: a glowing heater rod",
        problem: md`The heating element of a room heater is a rod with a surface area of $0.020\ \text{m}^2$ and an emissivity of $0.90$. In use it glows at $1000\ \text{K}$ in a room whose walls are at $300\ \text{K}$. Find (a) the power it radiates and (b) the net power it loses by radiation. Take $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
        solution: md`**(a)** Power emitted:

$$P = e\sigma A T^4 = 0.90 \times 5.67 \times 10^{-8} \times 0.020 \times (1000)^4 \approx 1021\ \text{W}.$$

**(b)** The rod also absorbs from the walls. With $T_0^4 = (300)^4 = 8.1 \times 10^9\ \text{K}^4$ and $T^4 = 1.0 \times 10^{12}\ \text{K}^4$:

$$P_{\text{net}} = e\sigma A\,(T^4 - T_0^4) = 0.90 \times 5.67 \times 10^{-8} \times 0.020 \times (1.0 \times 10^{12} - 8.1 \times 10^{9}) \approx 1012\ \text{W}.$$

The walls send back less than 1% of what the rod emits, because $(300/1000)^4 \approx 0.008$. At high temperatures the surroundings barely matter; for bodies near room temperature they matter a great deal, as the next example shows.`,
      },
      {
        kind: "check",
        id: "check-celsius-trap",
        title: "Quick check",
        prompt: md`A small black body is heated from $27^\circ\text{C}$ to $327^\circ\text{C}$. By what factor does the power it radiates increase?`,
        options: [
          { id: "A", text: "16" },
          { id: "B", text: "2" },
          { id: "C", text: "12.1" },
          { id: "D", text: md`about $2.2 \times 10^4$` },
        ],
        correctOptionId: "A",
        explanation: md`Convert to kelvin: $300\ \text{K}$ and $600\ \text{K}$. The radiated power is proportional to $T^4$, so the factor is $(600/300)^4 = 2^4 = 16$. Option B forgets the fourth power; C and D use Celsius temperatures ($327/27 \approx 12.1$ and $(327/27)^4 \approx 2.2 \times 10^4$).`,
      },
      {
        kind: "example",
        id: "example-human-body",
        title: "Worked example: how much heat do you radiate?",
        problem: md`A student with a skin surface area of $1.6\ \text{m}^2$, skin temperature $33^\circ\text{C}$ and emissivity $0.97$ sits in a room whose walls are at $23^\circ\text{C}$. Find the power radiated by the skin, the power absorbed from the walls, and the net radiative loss. Take $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
        solution: md`In kelvin, $T = 306\ \text{K}$ and $T_0 = 296\ \text{K}$.

**Emitted:**
$$P_{\text{emit}} = e\sigma A T^4 = 0.97 \times 5.67 \times 10^{-8} \times 1.6 \times (306)^4 \approx 772\ \text{W}.$$

**Absorbed from the walls:**
$$P_{\text{abs}} = e\sigma A T_0^4 = 0.97 \times 5.67 \times 10^{-8} \times 1.6 \times (296)^4 \approx 676\ \text{W}.$$

**Net loss:**
$$P_{\text{net}} \approx 772 - 676 = 96\ \text{W}.$$

The body emits a surprisingly large $772\ \text{W}$, but receives most of it back from the walls. The net loss of about $96\ \text{W}$ is comparable to the resting metabolic power of an adult, which is why radiation is a major way the body loses heat. Sit near a cold window in winter (a lower $T_0$) and the net loss rises noticeably, even if the air is warm.`,
      },
      {
        kind: "concept",
        id: "radiation-in-daily-life",
        title: "Radiation in daily life",
        markdown: md`- **Vacuum (thermos) flask.** Double glass walls with a vacuum between them stop conduction and convection; silvering the facing surfaces makes them good reflectors and poor emitters, cutting down radiation. A cork or plastic stopper limits conduction and evaporation at the top.
- **Clothing.** White and light-coloured clothes reflect much of the Sun's radiation, so they are preferred in an Indian summer; dark clothes absorb more and feel warmer in winter sunshine.
- **Cooking vessels** are often blackened at the bottom to absorb more heat from the flame, while their sides are kept shiny to radiate less.
- **Solar water heaters** use black-painted absorber pipes under a glass cover.
- **Greenhouse effect.** Glass (and the Earth's atmosphere, through gases such as carbon dioxide and water vapour) lets in most of the Sun's short-wavelength radiation but strongly absorbs the long-wavelength infrared radiated by the warm ground. Energy is trapped, and the inside stays warmer. A car parked in the sun with its windows closed heats up for the same reason.
- **Clear and cloudy nights.** On a clear night the ground radiates freely to the cold sky and cools quickly, so dew or frost forms. Clouds radiate back towards the ground, so cloudy nights stay warmer.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Thermal radiation is electromagnetic radiation emitted because of temperature; it needs no medium and travels at $c$.
- Every body above 0 K radiates; at constant temperature it absorbs as much as it emits.
- $a + r + t = 1$; a black body has $a = 1$. Good absorbers are good emitters; good reflectors are poor emitters.
- Emissivity $e$ ($0 \le e \le 1$) compares a surface with a black body at the same temperature.
- Stefan–Boltzmann law: $P = e\sigma A T^4$; net loss to surroundings $P_{\text{net}} = e\sigma A\,(T^4 - T_0^4)$, with $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.
- Use kelvin in every $T^4$; doubling $T$ multiplies $P$ by 16.
- Applications: vacuum flask, light-coloured summer clothes, blackened vessel bottoms, the greenhouse effect.`,
      },
    ],
  },
  notes: md`## Thermal radiation

### What it is
Energy emitted by a body because of its temperature, as **electromagnetic waves** (mostly infrared at ordinary temperatures).
- Needs **no medium**; travels at $c = 3 \times 10^8\ \text{m/s}$ in a vacuum.
- Every body above $0\ \text{K}$ radiates continuously. Constant temperature means emission = absorption (**Prevost's theory of exchanges**).
- Does not heat the medium it passes through; only absorbing matter warms.
- Hotter bodies radiate more, and at shorter wavelengths (dull red near 800 K, white-hot above about 1500 K).

### Fate of incident radiation
$$a + r + t = 1$$
- Opaque body: $t = 0$, so $a + r = 1$.
- Perfect black body: $a = 1$ at all wavelengths.
- **Good absorbers are good emitters**; good reflectors are poor emitters.

### Emissivity
$$e = \frac{\text{power radiated by the surface}}{\text{power radiated by a black body, same area and temperature}}, \qquad 0 \le e \le 1$$
For an opaque body in thermal equilibrium, $e = a$.

### Stefan–Boltzmann law
$$P = e\sigma A T^4, \qquad \sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$$
Net loss to surroundings at $T_0$:
$$P_{\text{net}} = e\sigma A\,(T^4 - T_0^4)$$
- $T$ and $T_0$ **in kelvin**.
- $P \propto A$ and $P \propto T^4$: doubling $T$ gives 16 times the power.
- If $T \gg T_0$, the $T_0^4$ term is negligible.
- For $T$ close to $T_0$, $P_{\text{net}} \approx 4e\sigma A T_0^3\,(T - T_0)$ (Newton's law of cooling).

### Applications
- **Vacuum flask:** vacuum stops conduction and convection; silvered walls cut radiation.
- **White clothes** in summer reflect sunlight; blackened vessel bottoms absorb heat.
- **Greenhouse effect:** glass or atmospheric $\text{CO}_2$ and water vapour transmit short-wavelength sunlight but absorb the long-wavelength infrared from the ground.
- **Clear nights** are colder than cloudy nights (clouds radiate back to the ground).

### Common mistakes
- Using $^\circ\text{C}$ in $T^4$.
- Forgetting the absorption term $e\sigma A T_0^4$ when the surroundings are near the body's temperature.
- Using the wrong area: the whole radiating surface of a sphere is $4\pi r^2$, not $\pi r^2$.
- Thinking a shiny surface radiates well because it "shines".`,
  practice: [
    {
      key: "thermal-properties-of-matter-radiation-p1",
      subtopic: "radiation-in-daily-life",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A vacuum flask has double glass walls with a vacuum between them, and the facing surfaces of the walls are silvered. The vacuum mainly reduces heat transfer by ______, and the silvering mainly reduces heat transfer by ______.`,
      options: [
        { id: "A", text: "conduction and convection; radiation" },
        { id: "B", text: "radiation; conduction and convection" },
        { id: "C", text: "conduction only; convection" },
        { id: "D", text: "convection only; conduction" },
      ],
      correct: "A",
      hints: [
        "Which modes of heat transfer need matter between the walls?",
        "Which mode can cross a vacuum, and what property of a silvered surface reduces it?",
      ],
      solution: md`Conduction needs particles to pass energy along, and convection needs a fluid to move, so a vacuum stops both. Radiation crosses a vacuum easily; the silvered surfaces reduce it because a good reflector is a poor absorber and a poor emitter (low emissivity). The remaining losses are mainly by conduction through the glass at the neck and through the stopper.`,
      commonMistakes: [
        "Thinking the vacuum blocks radiation; radiation travels best through a vacuum.",
        "Thinking the silvering stops conduction; a thin metal coating conducts well, and its job is to reflect radiation.",
      ],
    },
    {
      key: "thermal-properties-of-matter-radiation-p2",
      subtopic: "absorption-reflection-transmission",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two identical copper spheres, one painted dull black and the other highly polished, are heated to the same temperature and hung inside a large evacuated chamber whose walls are at room temperature. Which statement is correct?`,
      options: [
        { id: "A", text: "The black sphere cools faster, because a good absorber of radiation is also a good emitter." },
        { id: "B", text: "The polished sphere cools faster, because it reflects radiation and so sends out more energy." },
        { id: "C", text: "Both cool at the same rate, because they have the same size and temperature." },
        { id: "D", text: "The black sphere cools faster, because black paint conducts heat better than polished copper." },
      ],
      correct: "A",
      hints: [
        "In a vacuum, the spheres can lose heat only by radiation. What property of the surface controls the radiated power?",
        md`$P = e\sigma A T^4$: which sphere has the larger emissivity $e$?`,
      ],
      solution: md`In the evacuated chamber, conduction and convection to the walls are absent, so the spheres lose heat only by radiation, at the net rate $e\sigma A\,(T^4 - T_0^4)$. They have equal $A$, $T$ and $T_0$, so the one with larger emissivity cools faster. A dull black surface is a good absorber and therefore a good emitter ($e$ close to 1); a polished surface is a good reflector and a poor emitter ($e$ of a few hundredths). The black sphere cools faster.`,
      commonMistakes: [
        "Confusing reflecting with emitting: reflected radiation is not emitted by the body.",
        "Thinking radiation depends only on temperature and size; it also depends on the emissivity of the surface.",
      ],
    },
    {
      key: "thermal-properties-of-matter-radiation-p3",
      subtopic: "stefan-boltzmann-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 0.6,
      tolerance: 0.01,
      stem: md`A small object with a total surface area of $2.0 \times 10^{-3}\ \text{m}^2$ is held at $1000\ \text{K}$ and radiates $68\ \text{W}$. The surroundings are cold enough that the radiation it absorbs from them is negligible. Find the emissivity of its surface, to two decimal places. Take $\sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}$.`,
      hints: [
        md`Use $P = e\sigma A T^4$ and solve for $e$.`,
        md`$\sigma A T^4 = 5.67 \times 10^{-8} \times 2.0 \times 10^{-3} \times 10^{12}$ is what a black body would radiate.`,
      ],
      solution: md`A black body of the same size and temperature would radiate

$$\sigma A T^4 = 5.67 \times 10^{-8} \times 2.0 \times 10^{-3} \times (1000)^4 = 113.4\ \text{W}.$$

The object radiates $68\ \text{W}$, so

$$e = \frac{68}{113.4} \approx 0.60.$$`,
      commonMistakes: [
        md`Forgetting to raise $T$ to the fourth power, which gives an emissivity far greater than 1, an impossible result.`,
        "Getting a value above 1 and not noticing: emissivity can never exceed 1.",
      ],
    },
    {
      key: "thermal-properties-of-matter-radiation-p4",
      subtopic: "stefan-boltzmann-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two solid spheres A and B have surfaces of the same emissivity. Sphere A has radius $r$ and absolute temperature $2T$; sphere B has radius $2r$ and absolute temperature $T$. The surroundings are at absolute zero. What is the ratio of the power radiated by A to that radiated by B?`,
      options: [
        { id: "A", text: "4" },
        { id: "B", text: "1" },
        { id: "C", text: "2" },
        { id: "D", text: md`$\tfrac14$` },
      ],
      correct: "A",
      hints: [
        md`$P = e\sigma A T^4$ with surface area $A = 4\pi r^2$.`,
        md`Compare $r^2 (2T)^4$ with $(2r)^2 T^4$.`,
      ],
      solution: md`$$\frac{P_A}{P_B} = \frac{4\pi r^2\,(2T)^4}{4\pi (2r)^2\,T^4} = \frac{16\,r^2 T^4}{4\,r^2 T^4} = 4.$$

The factor of 16 from doubling the temperature beats the factor of 4 from doubling the radius.`,
      commonMistakes: [
        md`Treating $P$ as proportional to $rT$, which gives 1.`,
        md`Using the volume $r^3$ instead of the surface area: $\tfrac{16}{8} = 2$.`,
        md`Inverting the ratio: $\tfrac14$ is $P_B/P_A$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-radiation-p5",
      subtopic: "stefan-boltzmann-law",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 31.1,
      tolerance: 0.15,
      unit: "W",
      stem: md`A small blackened metal sphere hangs inside a large evacuated enclosure whose walls are kept at $300\ \text{K}$. A tiny heater inside the sphere must supply $10\ \text{W}$ to keep the sphere at a steady $400\ \text{K}$. What heater power, in watts, keeps it at a steady $500\ \text{K}$? Assume heat is lost only by radiation and the emissivity does not change. Give your answer to one decimal place.`,
      hints: [
        md`At steady state the heater power equals the net radiative loss, $e\sigma A\,(T^4 - T_0^4)$.`,
        md`Take the ratio: $\dfrac{P_2}{P_1} = \dfrac{500^4 - 300^4}{400^4 - 300^4}$.`,
      ],
      solution: md`At steady state, heater power $=$ net power radiated $= e\sigma A\,(T^4 - T_0^4)$. Since $e\sigma A$ is the same in both cases,

$$\frac{P_2}{P_1} = \frac{500^4 - 300^4}{400^4 - 300^4} = \frac{6.25 \times 10^{10} - 0.81 \times 10^{10}}{2.56 \times 10^{10} - 0.81 \times 10^{10}} = \frac{5.44}{1.75} \approx 3.109.$$

$$P_2 = 3.109 \times 10 \approx 31.1\ \text{W}.$$`,
      commonMistakes: [
        md`Ignoring the radiation absorbed from the walls: $10 \times (500/400)^4 \approx 24.4\ \text{W}$.`,
        md`Treating the loss as proportional to $T - T_0$ (Newton's law of cooling, which needs a small temperature difference): $10 \times \tfrac{200}{100} = 20\ \text{W}$.`,
      ],
    },
  ],
};
