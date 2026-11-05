import { md, type TopicContent } from "../../../types";

export const gasLawsAndIdealGasEquation: TopicContent = {
  slug: "gas-laws-and-ideal-gas-equation",
  name: "Gas laws and ideal gas equation",
  difficulty: 2,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Gas laws and ideal gas equation, absolute scale of temperature",
  },
  prerequisites: [],
  subtopics: [
    { slug: "boyle-charles-avogadro", name: "Boyle's, Charles's, Gay-Lussac's and Avogadro's laws" },
    { slug: "absolute-temperature", name: "Absolute scale of temperature" },
    { slug: "ideal-gas-equation", name: "Ideal gas equation, density and molar mass" },
  ],
  objectives: [
    "State Boyle's, Charles's, Gay-Lussac's and Avogadro's laws and show how they combine into pV = nRT.",
    "Explain how Charles's law leads to an absolute zero at −273.15 °C, and convert between the Celsius and Kelvin scales.",
    "Calculate the pressure, volume, amount, density or molar mass of a gas from the ideal gas equation, using a value of R that matches the units.",
    "Apply the combined gas law to a fixed amount of gas whose pressure, volume and temperature all change.",
  ],
  misconceptions: [
    "Putting Celsius temperatures into gas-law ratios: heating a gas from 20 °C to 40 °C at constant pressure does not double its volume.",
    "Mixing units, for example using R = 8.314 J/(K mol) with volume in litres and pressure in atm.",
    "Believing that a real gas would actually shrink to zero volume at absolute zero: every real gas liquefies first, and the zero comes from extrapolating the straight line.",
    "Assuming one mole of any gas always occupies 22.4 L: the molar volume depends on temperature and pressure (22.71 L at 273.15 K and 1 bar, 24.79 L at 298.15 K and 1 bar).",
  ],
  keyFormulas: [
    { latex: String.raw`pV = \text{constant}\quad (n,\ T\ \text{fixed})`, description: "Boyle's law" },
    { latex: String.raw`\frac{V}{T} = \text{constant}\quad (n,\ p\ \text{fixed})`, description: "Charles's law, T in kelvin" },
    { latex: String.raw`\frac{p}{T} = \text{constant}\quad (n,\ V\ \text{fixed})`, description: "Gay-Lussac's (pressure–temperature) law" },
    { latex: String.raw`pV = nRT`, description: "Ideal gas equation" },
    { latex: String.raw`\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}`, description: "Combined gas law for a fixed amount of gas" },
    { latex: String.raw`pM = \rho RT`, description: "Density form of the ideal gas equation" },
  ],
  lesson: {
    title: "Gas Laws and the Ideal Gas Equation",
    overview: md`A gas is described by four measurable quantities: pressure $p$, volume $V$, temperature $T$ and amount $n$. Experiments in the 17th to 19th centuries found simple laws linking them two at a time. In this lesson you will see each law, understand why Charles's law forces us to measure temperature from an absolute zero, and combine all the laws into one equation, $pV = nRT$, that lets you find any one quantity from the other three, and the molar mass of a gas from its density.`,
    sections: [
      {
        kind: "concept",
        id: "boyles-law",
        title: "Boyle's law: pressure and volume",
        markdown: md`First, the units. Pressure is force per unit area; its SI unit is the pascal ($1\ \text{Pa} = 1\ \text{N m}^{-2}$). Chemists also use

$$1\ \text{bar} = 10^5\ \text{Pa}, \qquad 1\ \text{atm} = 101.325\ \text{kPa} = 1.01325\ \text{bar} = 760\ \text{mm Hg}.$$

Volume is often in litres: $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$.

**Boyle's law (1662).** For a fixed amount of gas at constant temperature, the pressure is inversely proportional to the volume:

$$p \propto \frac{1}{V} \quad\Longleftrightarrow\quad pV = k_1 \quad\Longleftrightarrow\quad p_1V_1 = p_2V_2 .$$

**Why it is true.** Pressure comes from molecules striking the walls. Halve the volume and the same molecules are packed twice as densely, so twice as many hit each square metre of wall per second: the pressure doubles.

A graph of $p$ against $V$ at one temperature is a rectangular hyperbola called an **isotherm**. At a higher temperature the constant $k_1$ is larger, so the isotherm lies further from the axes. Equivalent straight-line forms are $p$ against $1/V$ (a line through the origin) and $pV$ against $p$ (a horizontal line).

Because density $\rho = m/V$ and $m$ is fixed, Boyle's law also says that at constant temperature **density is proportional to pressure**. This is why air is thinner at Leh than in Chennai.`,
        plot: {
          title: "Isotherms of 1 mol of an ideal gas",
          xLabel: "V (L)",
          yLabel: "p (bar)",
          xDomain: [5, 50],
          yDomain: [0, 10],
          series: [
            { label: "T = 300 K", expr: "24.94 / x" },
            { label: "T = 600 K", expr: "49.88 / x" },
          ],
          annotations: [{ x: 20, y: 2.9, text: "doubling T doubles pV" }],
        },
      },
      {
        kind: "concept",
        id: "charles-law-and-absolute-zero",
        title: "Charles's law and the absolute scale of temperature",
        markdown: md`**Charles's law (1787).** At constant pressure, a fixed amount of any gas expands by the same fraction, $\tfrac{1}{273.15}$ of its volume at $0\ ^\circ\text{C}$, for every degree rise in temperature:

$$V_t = V_0\left(1 + \frac{t}{273.15}\right) = V_0\,\frac{273.15 + t}{273.15},$$

where $t$ is the Celsius temperature. A plot of $V$ against $t$ is a straight line, but it does **not** pass through the origin, so $V$ is not proportional to $t$.

**Where absolute zero comes from.** Extend the line to lower temperatures. It reaches $V = 0$ at $t = -273.15\ ^\circ\text{C}$. Repeat the experiment at a different pressure or with a different gas: the slope changes, but every line meets the axis at the same point. That shared point is a property of temperature itself, not of any particular gas. It is called **absolute zero**.

Measuring temperature from this point defines the **absolute (Kelvin) scale**:

$$T\ (\text{K}) = t\ (^\circ\text{C}) + 273.15 .$$

A kelvin is the same size as a Celsius degree; only the zero moves. On this scale Charles's law becomes a simple proportion:

$$V \propto T \quad\Longleftrightarrow\quad \frac{V_1}{T_1} = \frac{V_2}{T_2} .$$

Two cautions:

- **Always use kelvin in gas laws.** Ratios such as $V_2/V_1 = T_2/T_1$ are true only for absolute temperatures.
- **No real gas reaches zero volume.** Every gas liquefies (and its molecules have their own volume) long before $-273.15\ ^\circ\text{C}$. The dashed part of each line in the graph is an extrapolation of the gas behaviour, not a measurement.

The lines at constant pressure are called **isobars**.`,
        plot: {
          title: "Isobars of 1 mol of gas: all extrapolate to −273.15 °C",
          xLabel: "t (°C)",
          yLabel: "V (L)",
          xDomain: [-300, 100],
          yDomain: [0, 32],
          series: [
            { label: "p = 1 bar", expr: "22.71 * (1 + x / 273.15)", from: -100, to: 100 },
            { label: "p = 1 bar (extrapolated)", expr: "22.71 * (1 + x / 273.15)", from: -273.15, to: -100, dashed: true },
            { label: "p = 2 bar", expr: "11.36 * (1 + x / 273.15)", from: -100, to: 100 },
            { label: "p = 2 bar (extrapolated)", expr: "11.36 * (1 + x / 273.15)", from: -273.15, to: -100, dashed: true },
          ],
          annotations: [{ x: -273.15, y: 0, text: "−273.15 °C" }],
        },
      },
      {
        kind: "check",
        id: "check-celsius-trap",
        title: "Quick check",
        prompt: md`A fixed amount of gas at constant pressure is heated from $27\ ^\circ\text{C}$ to $54\ ^\circ\text{C}$. Its volume:`,
        options: [
          { id: "A", text: "doubles" },
          { id: "B", text: "increases by about 9%" },
          { id: "C", text: "increases by about 50%" },
          { id: "D", text: "does not change" },
        ],
        correctOptionId: "B",
        explanation: md`Convert to kelvin first: $T_1 = 300\ \text{K}$, $T_2 = 327\ \text{K}$. Then

$$\frac{V_2}{V_1} = \frac{T_2}{T_1} = \frac{327}{300} = 1.09,$$

an increase of about 9%. Doubling the Celsius number does not double the absolute temperature.`,
      },
      {
        kind: "concept",
        id: "gay-lussac-and-avogadro",
        title: "Gay-Lussac's law and Avogadro's law",
        markdown: md`**Gay-Lussac's (pressure–temperature) law.** At constant volume, the pressure of a fixed amount of gas is proportional to its absolute temperature:

$$p \propto T \quad\Longleftrightarrow\quad \frac{p_1}{T_1} = \frac{p_2}{T_2}.$$

Hotter molecules move faster, hit the walls harder and more often, so the pressure rises. This is why tyre pressure goes up on a long summer drive, and why a sealed aerosol can must never be thrown into a fire. A $p$–$T$ line at constant volume is called an **isochore**.

**Avogadro's law (1811).** At constant temperature and pressure, equal volumes of all gases contain equal numbers of molecules, so

$$V \propto n \quad\Longleftrightarrow\quad \frac{V_1}{n_1} = \frac{V_2}{n_2}.$$

The volume of one mole, the **molar volume** $V_m = V/n$, is therefore the same for every ideal gas at a given $T$ and $p$:

| Conditions | $V_m$ |
|---|---|
| $273.15\ \text{K}$, $1\ \text{bar}$ (STP, IUPAC) | $22.71\ \text{L}$ |
| $273.15\ \text{K}$, $1\ \text{atm}$ (older STP) | $22.41\ \text{L}$ |
| $298.15\ \text{K}$, $1\ \text{bar}$ (SATP) | $24.79\ \text{L}$ |

Always check which "standard" a problem means. Avogadro's law also explains why gases react in simple volume ratios: in $\ce{N2 + 3H2 -> 2NH3}$, $1$ L of nitrogen needs $3$ L of hydrogen and gives $2$ L of ammonia at the same $T$ and $p$.`,
      },
      {
        kind: "concept",
        id: "ideal-gas-equation",
        title: "Combining the laws: pV = nRT",
        markdown: md`Put the three proportionalities together. The volume is proportional to $n$ (Avogadro) and to $T$ (Charles), and inversely proportional to $p$ (Boyle):

$$V \propto \frac{nT}{p} \quad\Longrightarrow\quad pV = nRT .$$

The proportionality constant $R$ is the **gas constant**, the same for every gas. Its value depends only on the units:

| $R$ | Use with |
|---|---|
| $8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$ | $p$ in Pa, $V$ in $\text{m}^3$ |
| $0.08314\ \text{L bar K}^{-1}\,\text{mol}^{-1}$ | $p$ in bar, $V$ in L |
| $0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$ | $p$ in atm, $V$ in L |

A gas that obeys $pV = nRT$ exactly at every $T$ and $p$ is an **ideal gas**. Real gases come close at low pressure and high temperature.

**Two useful rearrangements.**

1. *Combined gas law.* For a fixed amount of gas, $pV/T = nR$ is constant, so

$$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}.$$

2. *Density and molar mass.* With $n = m/M$ and $\rho = m/V$,

$$pV = \frac{m}{M}RT \quad\Longrightarrow\quad pM = \rho RT \quad\Longrightarrow\quad M = \frac{\rho RT}{p}.$$

Measuring the density of a gas at known $T$ and $p$ gives its molar mass. At fixed $T$ and $p$, the density of a gas is proportional to its molar mass.

**If some gas escapes.** In an open vessel $p$ and $V$ are fixed, so $nT$ is constant: heating drives gas out, and $n_2/n_1 = T_1/T_2$.`,
      },
      {
        kind: "example",
        id: "example-balloon",
        title: "Worked example: a rising balloon",
        problem: md`A small helium balloon released at a cricket ground holds $2.0\ \text{L}$ of helium at $1.0\ \text{bar}$ and $27\ ^\circ\text{C}$. It rises to a height where the pressure is $0.50\ \text{bar}$ and the temperature is $-23\ ^\circ\text{C}$. The balloon stretches freely, so the helium is always at the outside pressure, and no gas escapes. Find the new volume of the balloon.`,
        solution: md`The amount of helium is fixed, so use the combined gas law. Convert the temperatures to kelvin:

$$T_1 = 27 + 273 = 300\ \text{K}, \qquad T_2 = -23 + 273 = 250\ \text{K}.$$

$$V_2 = V_1 \times \frac{p_1}{p_2} \times \frac{T_2}{T_1} = 2.0 \times \frac{1.0}{0.50} \times \frac{250}{300}\ \text{L}.$$

$$V_2 = 2.0 \times 2 \times 0.833 = 3.3\ \text{L}.$$

The halving of pressure alone would double the volume to $4.0\ \text{L}$; the cooling shrinks it back by the factor $250/300$. Each factor is a ratio that should move the answer in the physically sensible direction, which is a quick way to check you have not inverted one.`,
      },
      {
        kind: "example",
        id: "example-molar-mass",
        title: "Worked example: molecular formula from gas density",
        problem: md`A gaseous hydrocarbon has the empirical formula $\ce{C2H5}$. Its density is $2.36\ \text{g L}^{-1}$ at $27\ ^\circ\text{C}$ and $1.00\ \text{atm}$. Find its molecular formula. (Take $R = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$, $\text{C} = 12$, $\text{H} = 1$.)`,
        solution: md`From $pM = \rho RT$:

$$M = \frac{\rho RT}{p} = \frac{(2.36\ \text{g L}^{-1})(0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1})(300\ \text{K})}{1.00\ \text{atm}} = 58.1\ \text{g mol}^{-1}.$$

The units cancel to $\text{g mol}^{-1}$, as they should.

The empirical formula mass of $\ce{C2H5}$ is $2(12) + 5(1) = 29$. The number of empirical units per molecule is

$$n = \frac{58.1}{29} \approx 2 .$$

So the molecular formula is $(\ce{C2H5})_2 = \ce{C4H10}$ (butane, the main component of LPG).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Boyle: $pV$ constant at fixed $n$, $T$. Charles: $V/T$ constant at fixed $n$, $p$. Gay-Lussac: $p/T$ constant at fixed $n$, $V$. Avogadro: $V/n$ constant at fixed $T$, $p$.
- Charles's lines for every gas and pressure extrapolate to $V = 0$ at $-273.15\ ^\circ\text{C}$, which defines absolute zero; $T = t + 273.15$.
- Every gas-law ratio needs **kelvin**.
- $pV = nRT$; pick $R$ to match the units ($8.314$ SI, $0.08314$ L bar, $0.0821$ L atm).
- Combined gas law $p_1V_1/T_1 = p_2V_2/T_2$ for a fixed amount; open vessel: $n_1T_1 = n_2T_2$.
- $pM = \rho RT$ gives molar mass from density.`,
      },
    ],
  },
  notes: md`## Gas laws and the ideal gas equation

### Units
$1\ \text{bar} = 10^5\ \text{Pa}$; $1\ \text{atm} = 101.325\ \text{kPa} = 1.01325\ \text{bar} = 760\ \text{mm Hg}$; $1\ \text{L} = 10^{-3}\ \text{m}^3$.

### The individual laws
| Law | Held fixed | Statement |
|---|---|---|
| Boyle | $n$, $T$ | $p_1V_1 = p_2V_2$ |
| Charles | $n$, $p$ | $V_1/T_1 = V_2/T_2$ |
| Gay-Lussac | $n$, $V$ | $p_1/T_1 = p_2/T_2$ |
| Avogadro | $T$, $p$ | $V_1/n_1 = V_2/n_2$ |

Graph names: isotherm ($p$–$V$ at constant $T$), isobar ($V$–$T$ at constant $p$), isochore ($p$–$T$ at constant $V$).

### Absolute temperature
Charles's law in Celsius: $V_t = V_0(1 + t/273.15)$. Extrapolating to $V = 0$ gives $t = -273.15\ ^\circ\text{C}$ for every gas and every pressure. This is absolute zero, and $T = t + 273.15$. Real gases liquefy before reaching it.

### Ideal gas equation
$$pV = nRT$$
$R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1} = 0.08314\ \text{L bar K}^{-1}\,\text{mol}^{-1} = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$.

Derived forms:
- Fixed amount: $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$.
- Density: $pM = \rho RT$, so $M = \rho RT/p$, and $\rho \propto pM/T$.
- Open vessel (fixed $p$, $V$): $n_1T_1 = n_2T_2$.

### Molar volume
$22.71\ \text{L}$ at $273.15\ \text{K}$ and $1\ \text{bar}$; $22.41\ \text{L}$ at $273.15\ \text{K}$ and $1\ \text{atm}$; $24.79\ \text{L}$ at $298.15\ \text{K}$ and $1\ \text{bar}$.

### Common mistakes
- Using $^\circ\text{C}$ in a ratio. Convert to kelvin first.
- Using $R = 8.314$ with litres and atm, or $0.0821$ with pascals.
- Using 22.4 L without checking the conditions.
- Inverting a ratio. Ask whether each factor should make the answer bigger or smaller.
- Treating an open vessel as having a fixed amount of gas.`,
  practice: [
    {
      key: "states-of-matter-gases-and-liquids-gas-laws-p1",
      subtopic: "absolute-temperature",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A sealed steel container of fixed volume holds a gas at $27\ ^\circ\text{C}$. To what temperature must it be heated for the pressure of the gas to double? (Take $0\ ^\circ\text{C} = 273\ \text{K}$.)`,
      options: [
        { id: "A", text: md`$54\ ^\circ\text{C}$` },
        { id: "B", text: md`$327\ ^\circ\text{C}$` },
        { id: "C", text: md`$600\ ^\circ\text{C}$` },
        { id: "D", text: md`$873\ ^\circ\text{C}$` },
      ],
      correct: "B",
      hints: [
        "At constant volume, pressure is proportional to the absolute temperature.",
        md`Convert $27\ ^\circ\text{C}$ to kelvin, double it, then convert back to Celsius.`,
      ],
      solution: md`At constant $V$ and $n$, $p \propto T$ (in kelvin). $T_1 = 27 + 273 = 300\ \text{K}$, so doubling the pressure needs

$$T_2 = 2T_1 = 600\ \text{K} = 600 - 273 = 327\ ^\circ\text{C}.$$`,
      commonMistakes: [
        md`Doubling the Celsius temperature ($54\ ^\circ\text{C}$).`,
        md`Reporting $600$ as degrees Celsius, or adding 273 instead of subtracting it ($873\ ^\circ\text{C}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-gas-laws-p2",
      subtopic: "ideal-gas-equation",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`The density of a gas is $2.6\ \text{g L}^{-1}$ at $27\ ^\circ\text{C}$ and $2.0\ \text{atm}$. The gas is most likely: (Take $R = 0.0821\ \text{L atm K}^{-1}\,\text{mol}^{-1}$.)`,
      options: [
        { id: "A", text: md`$\ce{CH4}$` },
        { id: "B", text: md`$\ce{N2}$` },
        { id: "C", text: md`$\ce{O2}$` },
        { id: "D", text: md`$\ce{SO2}$` },
      ],
      correct: "C",
      hints: [
        md`Use the density form of the ideal gas equation, $pM = \rho RT$.`,
        md`$M = \dfrac{\rho RT}{p}$ with $T = 300\ \text{K}$ and $p = 2.0\ \text{atm}$.`,
      ],
      solution: md`$$M = \frac{\rho RT}{p} = \frac{2.6 \times 0.0821 \times 300}{2.0} = \frac{64.0}{2.0} = 32.0\ \text{g mol}^{-1}.$$

Of the options, only $\ce{O2}$ ($M = 32$) fits. ($\ce{CH4} = 16$, $\ce{N2} = 28$, $\ce{SO2} = 64$.)`,
      commonMistakes: [
        md`Forgetting to divide by the pressure, which gives $64\ \text{g mol}^{-1}$ and suggests $\ce{SO2}$.`,
        md`Using $T = 273\ \text{K}$ out of habit, which gives about $29\ \text{g mol}^{-1}$ and suggests $\ce{N2}$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-gas-laws-p3",
      subtopic: "ideal-gas-equation",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`An open flask contains air at $300\ \text{K}$. It is heated at constant (atmospheric) pressure until one-fifth of the air originally present has escaped. Ignoring the expansion of the flask, the final temperature is:`,
      options: [
        { id: "A", text: md`$240\ \text{K}$` },
        { id: "B", text: md`$360\ \text{K}$` },
        { id: "C", text: md`$375\ \text{K}$` },
        { id: "D", text: md`$1500\ \text{K}$` },
      ],
      correct: "C",
      hints: [
        md`In an open flask, $p$ and $V$ are fixed, so $pV = nRT$ says $nT$ is constant.`,
        md`If one-fifth escapes, the amount remaining is $n_2 = \tfrac{4}{5}n_1$.`,
      ],
      solution: md`With $p$ and $V$ fixed, $n_1T_1 = n_2T_2$. One-fifth escapes, so $n_2 = \tfrac{4}{5}n_1$:

$$T_2 = T_1 \times \frac{n_1}{n_2} = 300 \times \frac{5}{4} = 375\ \text{K}\ (\approx 102\ ^\circ\text{C}).$$`,
      commonMistakes: [
        md`Increasing $T$ by one-fifth ($360\ \text{K}$): the amount is inversely proportional to $T$, not decreasing linearly with it.`,
        md`Multiplying by $\tfrac{4}{5}$ ($240\ \text{K}$): heating, not cooling, drives the air out.`,
        md`Taking one-fifth as the fraction that remains ($1500\ \text{K}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-gas-laws-p4",
      subtopic: "boyle-charles-avogadro",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "multiple_correct",
      stem: md`For a fixed amount of an ideal gas, which of the following statements about graphs is/are correct?`,
      options: [
        { id: "A", text: md`A plot of $p$ against $1/V$ at constant temperature is a straight line through the origin.` },
        { id: "B", text: md`A plot of $pV$ against $p$ at constant temperature is a straight line parallel to the $p$-axis.` },
        { id: "C", text: md`A plot of $V$ against the Celsius temperature $t$ at constant pressure is a straight line through the origin.` },
        { id: "D", text: md`A plot of $p$ against the absolute temperature $T$ at constant volume is a straight line through the origin.` },
      ],
      correct: ["A", "B", "D"],
      hints: [
        md`Write each law as "$y = (\text{constant}) \times x$" or "$y = \text{constant}$" in the variables plotted.`,
        md`Charles's law in Celsius is $V = V_0(1 + t/273.15)$. What is $V$ when $t = 0$?`,
      ],
      solution: md`- **A — correct.** Boyle: $p = (nRT)\cdot\dfrac{1}{V}$, a line through the origin with slope $nRT$.
- **B — correct.** $pV = nRT$ is the same for every $p$ at fixed $T$: a horizontal line.
- **C — incorrect.** $V = V_0(1 + t/273.15)$ is a straight line, but it cuts the $V$-axis at $V_0$ (the volume at $0\ ^\circ\text{C}$), not at the origin. It reaches $V = 0$ only at $t = -273.15\ ^\circ\text{C}$.
- **D — correct.** Gay-Lussac: $p = \left(\dfrac{nR}{V}\right) T$, a line through the origin.`,
      commonMistakes: [
        "Marking C: proportionality holds only for the Kelvin temperature, not the Celsius one.",
        "Rejecting B because a horizontal line seems not to be a relationship; it shows that pV does not depend on p.",
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-gas-laws-p5",
      subtopic: "ideal-gas-equation",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 3.21,
      tolerance: 0.02,
      unit: "mL",
      stem: md`An air bubble of volume $1.0\ \text{mL}$ is released at the bottom of a lake $20\ \text{m}$ deep, where the water temperature is $7\ ^\circ\text{C}$. It rises to the surface, where the temperature is $27\ ^\circ\text{C}$ and the atmospheric pressure is $1.0 \times 10^5\ \text{Pa}$. Assuming the air in the bubble stays at the temperature of the surrounding water and no air dissolves, find the volume of the bubble just below the surface, in mL, correct to two decimal places. (Density of water $= 1000\ \text{kg m}^{-3}$, $g = 10\ \text{m s}^{-2}$, $0\ ^\circ\text{C} = 273\ \text{K}$.)`,
      hints: [
        md`At the bottom, the pressure on the bubble is atmospheric pressure plus the pressure of the water above it, $h\rho g$.`,
        md`$p_1 = 1.0 \times 10^5 + 20 \times 1000 \times 10 = 3.0 \times 10^5\ \text{Pa}$. Now apply $p_1V_1/T_1 = p_2V_2/T_2$.`,
      ],
      solution: md`**Pressures.** At the surface $p_2 = 1.0 \times 10^5\ \text{Pa}$. At the bottom,

$$p_1 = p_{\text{atm}} + h\rho g = 1.0 \times 10^5 + (20)(1000)(10) = 3.0 \times 10^5\ \text{Pa}.$$

**Temperatures.** $T_1 = 280\ \text{K}$, $T_2 = 300\ \text{K}$.

**Combined gas law** (fixed amount of air):

$$V_2 = V_1 \times \frac{p_1}{p_2} \times \frac{T_2}{T_1} = 1.0 \times \frac{3.0}{1.0} \times \frac{300}{280} = 3.214\ \text{mL} \approx 3.21\ \text{mL}.$$`,
      commonMistakes: [
        md`Using only the water pressure ($2.0 \times 10^5\ \text{Pa}$) at the bottom and forgetting the atmosphere above the lake, which gives $2.14\ \text{mL}$.`,
        md`Ignoring the temperature change, which gives $3.00\ \text{mL}$.`,
      ],
    },
  ],
};
