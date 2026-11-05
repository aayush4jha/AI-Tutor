import { md, type TopicContent } from "../../../types";

export const thermalEquilibriumAndZerothLaw: TopicContent = {
  slug: "thermal-equilibrium-and-zeroth-law",
  name: "Thermal equilibrium and the zeroth law",
  difficulty: 2,
  estimatedMinutes: 40,
  exams: ["jee_main"],
  officialText: {
    jee_main: "Thermal equilibrium and the concept of temperature, zeroth law of thermodynamics",
  },
  prerequisites: [],
  subtopics: [
    { slug: "thermal-equilibrium", name: "Systems, state variables and thermal equilibrium" },
    { slug: "zeroth-law", name: "The zeroth law and the idea of temperature" },
    { slug: "temperature-scales", name: "Temperature scales and thermometers" },
  ],
  objectives: [
    "Define a thermodynamic system, its state variables and the condition of thermal equilibrium.",
    "State the zeroth law and explain why it allows a thermometer to compare the temperatures of bodies that never touch.",
    "Convert temperatures and temperature differences between the Celsius, Fahrenheit and Kelvin scales, and calibrate any linear scale from two fixed points.",
    "Calculate temperatures from the readings of resistance and constant-volume gas thermometers.",
  ],
  misconceptions: [
    "Thinking that two bodies in thermal equilibrium must have the same internal energy. They need only the same temperature; a bucket of water and a cup of water at 30 °C are in equilibrium although their internal energies differ greatly.",
    "Saying a hot body 'contains more heat'. Heat is energy in transit because of a temperature difference; a body has internal energy, not heat.",
    "Adding 273 or 32 when converting a temperature difference. A rise of 10 °C is a rise of 10 K and of 18 °F.",
    "Assuming a thermometer with a misplaced zero is useless. Any linear scale can be converted using its two fixed points.",
  ],
  keyFormulas: [
    { latex: String.raw`\frac{T_C}{100} = \frac{T_F - 32}{180} = \frac{T - 273.15}{100}`, description: "Celsius, Fahrenheit and Kelvin readings of the same temperature" },
    { latex: String.raw`\frac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}} = \frac{T_C}{100}`, description: "Any linear scale X calibrated at the ice and steam points" },
    { latex: String.raw`\Delta T = \Delta T_C = \tfrac{5}{9}\,\Delta T_F`, description: "Temperature differences: no offsets" },
    { latex: String.raw`T = 273.16\ \text{K} \times \frac{P}{P_{\text{tr}}}`, description: "Constant-volume gas thermometer referred to the triple point of water" },
  ],
  lesson: {
    title: "Thermal Equilibrium and the Zeroth Law",
    overview: md`Everyone has a feel for "hot" and "cold", but physics needs a number that two bodies share exactly when no energy flows between them on contact. In this lesson you will meet the language of thermodynamics (systems, walls and state variables), see what thermal equilibrium means, and learn how the zeroth law turns the everyday idea of hotness into a measurable quantity, temperature. You will then build temperature scales from fixed points, convert between them, and see why the gas thermometer leads to the Kelvin scale and absolute zero.`,
    sections: [
      {
        kind: "concept",
        id: "thermal-equilibrium",
        title: "Systems, state variables and thermal equilibrium",
        markdown: md`Thermodynamics describes matter in bulk. The part of the world we choose to study, say the gas in a cylinder or the tea in a cup, is the **system**; everything else is its **surroundings**. The boundary between them is a **wall**:

- an **adiabatic** (insulating) wall lets no energy through because of a temperature difference, like the double wall of a thermos flask;
- a **diathermic** (conducting) wall does, like the thin steel wall of a tumbler.

The state of a system in bulk is described by a few **state variables**: pressure $P$, volume $V$, temperature $T$, mass and composition. Some are **extensive** (they scale with the size of the system, like $V$ and mass) and some are **intensive** (they do not, like $P$ and $T$).

A system is in **equilibrium** when its state variables do not change with time. Now place two systems in contact through a diathermic wall, for example a steel tumbler of hot milk standing in a bowl of cool water. Energy flows from the milk to the water; the milk cools and the water warms. Eventually the state variables of both stop changing. The two systems are then in **thermal equilibrium** with each other.

The energy that flowed is called **heat**: energy transferred between a system and its surroundings *because of a temperature difference*. Heat is energy in transit. Once the flow stops, it makes no sense to ask how much heat the milk "contains".`,
      },
      {
        kind: "concept",
        id: "zeroth-law",
        title: "The zeroth law and the meaning of temperature",
        markdown: md`Suppose system A is in thermal equilibrium with system C, and system B is also in thermal equilibrium with C. What happens if A and B are brought into contact?

> **Zeroth law of thermodynamics.** Two systems that are each in thermal equilibrium with a third system are in thermal equilibrium with each other.

Experiment confirms that no energy flows between A and B. This looks obvious, but it is a genuine law of nature: nothing in logic forces it to be true. It was named in the 1930s, after the first and second laws were already established, because it is logically more basic than both.

Its consequence is profound. Thermal equilibrium behaves like equality: it is shared, and it passes from one pair of systems to the next. So there must be a single property that has **the same value for all systems in thermal equilibrium** with one another. That property is **temperature**.

> Two systems are in thermal equilibrium if and only if they have the same temperature.

A **thermometer** is simply the third system C. Put it in contact with A until it stops changing, read it, then do the same with B. If the readings agree, the zeroth law guarantees that A and B would be in equilibrium if they touched, even though they never have. Temperature, not the amount of internal energy, decides the direction of heat flow: heat flows from higher to lower temperature until the temperatures are equal.`,
      },
      {
        kind: "concept",
        id: "temperature-scales",
        title: "Building a temperature scale",
        markdown: md`To put numbers on temperature, use any property that changes steadily with hotness, a **thermometric property**: the length of a mercury column, the electrical resistance of a platinum wire, or the pressure of a gas kept at constant volume. Then choose **two fixed points** that are easy to reproduce:

- the **ice point**: pure ice melting at 1 atm;
- the **steam point**: pure water boiling at 1 atm.

On the **Celsius** scale these are $0$ and $100$; on the **Fahrenheit** scale they are $32$ and $212$. Assuming the property varies linearly between them, the fraction of the way from the ice point to the steam point is the same on every scale:

$$\frac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}} = \frac{T_C - 0}{100 - 0} = \frac{T_F - 32}{212 - 32}.$$

This gives $T_F = \tfrac{9}{5}T_C + 32$. The two scales read the same number at $-40$: put $T_F = T_C = x$ to get $x = \tfrac95 x + 32$, so $x = -40$.

The same rule calibrates a **faulty or home-made scale**, or a resistance thermometer: replace $X$ by the reading, or by the resistance $R$, and use its own values at the two fixed points.

**Differences are different.** A temperature *interval* has no offset. One Celsius degree equals one kelvin, and $180$ Fahrenheit degrees span the same interval as $100$ Celsius degrees:

$$\Delta T = \Delta T_C = \tfrac{5}{9}\,\Delta T_F.$$`,
      },
      {
        kind: "concept",
        id: "gas-thermometer",
        title: "The gas thermometer and the Kelvin scale",
        markdown: md`Thermometers built from different substances agree at the two fixed points (by construction) but disagree slightly in between, because mercury, alcohol and platinum do not all change perfectly linearly. **Gas thermometers** are different: as long as the gas is dilute, every gas gives the same readings.

In a **constant-volume gas thermometer** a fixed amount of gas is kept at constant volume and its pressure is measured. Experiment shows that the pressure varies linearly with Celsius temperature. Plot $P$ against $t$ for different amounts of gas and extend the straight lines to lower temperatures: they all meet the axis $P = 0$ at the **same** point, $t = -273.15\ ^\circ\text{C}$.

This common point is **absolute zero**. Measuring temperature from it gives the **absolute (Kelvin) scale**, on which pressure is simply proportional to temperature for a dilute gas at constant volume. The SI defines this scale with a single fixed point, the **triple point of water** (ice, liquid water and vapour coexisting), assigned exactly $273.16\ \text{K}$, which is $0.01\ ^\circ\text{C}$. Then

$$T = 273.16\ \text{K} \times \frac{P}{P_{\text{tr}}},$$

where $P_{\text{tr}}$ is the gas pressure at the triple point. The Celsius and Kelvin scales are related by $T = T_C + 273.15$. Temperatures in gas laws and in every formula of thermodynamics are **always in kelvin**.`,
        plot: {
          title: "Constant-volume gas thermometer: two different amounts of gas",
          xLabel: "t (°C)",
          yLabel: "P (kPa)",
          xDomain: [-300, 100],
          yDomain: [0, 140],
          series: [
            { label: "more gas (measured)", expr: "100*(1 + x/273.15)", from: -200, to: 100 },
            { label: "more gas (extrapolated)", expr: "100*(1 + x/273.15)", from: -273.15, to: -200, dashed: true },
            { label: "less gas (measured)", expr: "50*(1 + x/273.15)", from: -200, to: 100 },
            { label: "less gas (extrapolated)", expr: "50*(1 + x/273.15)", from: -273.15, to: -200, dashed: true },
          ],
          annotations: [{ x: -273.15, y: 0, text: "absolute zero: -273.15 °C" }],
        },
      },
      {
        kind: "example",
        id: "example-faulty-thermometer",
        title: "Worked example: a wrongly marked thermometer",
        problem: md`A mercury thermometer with a uniform bore has been wrongly marked. It reads $5^\circ$ in melting ice and $95^\circ$ in steam at 1 atm. (a) What is the true Celsius temperature when it reads $59^\circ$? (b) At what temperature does it read correctly?`,
        solution: md`The mercury column moves linearly with temperature, so the fraction of the way between the fixed points is the same on the faulty scale and on the Celsius scale. The faulty scale spans $95 - 5 = 90$ divisions for $100$ Celsius degrees.

**(a)**

$$\frac{59 - 5}{95 - 5} = \frac{T_C}{100} \quad\Rightarrow\quad T_C = \frac{54}{90} \times 100 = 60\ ^\circ\text{C}.$$

**(b)** Let the reading $x$ equal the true temperature $x$:

$$\frac{x - 5}{90} = \frac{x}{100} \quad\Rightarrow\quad 100x - 500 = 90x \quad\Rightarrow\quad x = 50\ ^\circ\text{C}.$$

Check: at $50\ ^\circ\text{C}$ the faulty reading is $5 + 0.9 \times 50 = 50$. ✓ Below $50\ ^\circ\text{C}$ the thermometer reads high; above it, it reads low.`,
      },
      {
        kind: "example",
        id: "example-gas-thermometer",
        title: "Worked example: reading a gas thermometer",
        problem: md`The gas in a constant-volume gas thermometer has a pressure of $40.0\ \text{kPa}$ when the bulb is at the triple point of water. When the bulb is placed in a boiling liquid, the pressure is $52.0\ \text{kPa}$. Find the boiling point of the liquid in kelvin, in degrees Celsius and in degrees Fahrenheit.`,
        solution: md`At constant volume, $T \propto P$ on the Kelvin scale, with the triple point at $273.16\ \text{K}$:

$$T = 273.16 \times \frac{52.0}{40.0} = 273.16 \times 1.30 = 355.11\ \text{K}.$$

Celsius: $T_C = 355.11 - 273.15 = 81.96\ ^\circ\text{C}$.

Fahrenheit: $T_F = \tfrac{9}{5}(81.96) + 32 = 179.5\ ^\circ\text{F}$.

Notice that the proportion $P \propto T$ works **only in kelvin**. Using Celsius, $0.01 \times 1.30$ would give a ridiculous $0.013\ ^\circ\text{C}$.`,
      },
      {
        kind: "check",
        id: "check-zeroth-law",
        title: "Quick check",
        prompt: md`Body P is in thermal equilibrium with body Q. Body Q is **not** in thermal equilibrium with body R. Which statement must be true?`,
        options: [
          { id: "A", text: "P and R are in thermal equilibrium." },
          { id: "B", text: "P and R are not in thermal equilibrium." },
          { id: "C", text: "Nothing can be said about P and R." },
          { id: "D", text: "P and R have the same internal energy." },
        ],
        correctOptionId: "B",
        explanation: md`Suppose P and R *were* in thermal equilibrium. Then Q and R would each be in equilibrium with P, and by the zeroth law Q and R would be in equilibrium with each other, which contradicts what is given. So P and R cannot be in equilibrium. In terms of temperature: $T_P = T_Q$ and $T_Q \ne T_R$, so $T_P \ne T_R$. Internal energy is not what equilibrium equalises.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A system is in equilibrium when its state variables ($P$, $V$, $T$, mass, composition) stop changing. Diathermic walls allow heat flow; adiabatic walls do not.
- **Heat** is energy in transit because of a temperature difference; it is not something a body contains.
- **Zeroth law:** if A and B are each in thermal equilibrium with C, they are in thermal equilibrium with each other. This makes **temperature** well defined and makes thermometers possible.
- Equal temperatures, not equal internal energies, mean no heat flow.
- Linear scales: $\dfrac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}} = \dfrac{T_C}{100} = \dfrac{T_F - 32}{180}$; Celsius and Fahrenheit agree at $-40$.
- Differences: $\Delta T = \Delta T_C = \tfrac59 \Delta T_F$, no offsets.
- Gas thermometer: $T = 273.16\ \text{K} \times P/P_{\text{tr}}$; $T = T_C + 273.15$. Use kelvin in every thermodynamic formula.`,
      },
    ],
  },
  notes: md`## Thermal equilibrium and the zeroth law

### Language of thermodynamics
- **System**: the part of the world under study; the rest is the **surroundings**.
- **Adiabatic wall**: no heat can pass. **Diathermic wall**: heat can pass.
- **State variables**: $P$, $V$, $T$, mass, composition. Intensive ($P$, $T$) do not depend on size; extensive ($V$, mass, internal energy) do.
- **Equilibrium**: state variables constant in time. **Thermal equilibrium** between two systems: no net heat flow when they are in diathermic contact.
- **Heat**: energy transferred because of a temperature difference. A body has internal energy; it does not "contain heat".

### Zeroth law
If A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A and B are in thermal equilibrium. Hence a single quantity, **temperature**, is equal for all bodies in mutual thermal equilibrium. The thermometer plays the role of C.

### Temperature scales
Ice point (melting ice, 1 atm) and steam point (boiling water, 1 atm):

| Scale | Ice point | Steam point | Divisions |
|---|---|---|---|
| Celsius | $0$ | $100$ | $100$ |
| Fahrenheit | $32$ | $212$ | $180$ |
| Kelvin | $273.15$ | $373.15$ | $100$ |

General linear scale:
$$\frac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}} = \frac{T_C}{100} = \frac{T_F - 32}{180}$$
The same formula works for a resistance thermometer with $X \to R$.

- $T_F = \tfrac95 T_C + 32$; $T = T_C + 273.15$.
- Celsius and Fahrenheit coincide at $-40$.
- Intervals: $\Delta T = \Delta T_C = \tfrac59\Delta T_F$.

### Gas thermometer and absolute zero
At constant volume, a dilute gas has $P$ linear in $t$; all lines extrapolate to $P = 0$ at $-273.15\ ^\circ\text{C}$ (absolute zero). Triple point of water: $273.16\ \text{K}$ exactly ($0.01\ ^\circ\text{C}$).
$$T = 273.16\ \text{K} \times \frac{P}{P_{\text{tr}}}$$

### Common mistakes
- Using Celsius temperatures in ratios such as $P_1/P_2 = T_1/T_2$.
- Adding 273 or 32 to a temperature *difference*.
- Confusing equal temperature with equal internal energy.
- Writing $T_F = \tfrac95 T_C - 32$ (sign of the offset).`,
  practice: [
    {
      key: "thermodynamics-zeroth-law-p1",
      subtopic: "temperature-scales",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`At what temperature is the reading on the Fahrenheit scale exactly twice the reading on the Celsius scale?`,
      options: [
        { id: "A", text: md`$160\ ^\circ\text{C}$` },
        { id: "B", text: md`$-160\ ^\circ\text{C}$` },
        { id: "C", text: md`$-40\ ^\circ\text{C}$` },
        { id: "D", text: md`$320\ ^\circ\text{C}$` },
      ],
      correct: "A",
      hints: [
        md`Write the conversion $T_F = \tfrac95 T_C + 32$ and set $T_F = 2T_C$.`,
        md`$2T_C = 1.8T_C + 32$. Solve for $T_C$.`,
      ],
      solution: md`Put $T_F = 2T_C$ into $T_F = \tfrac95 T_C + 32$:

$$2T_C = 1.8\,T_C + 32 \quad\Rightarrow\quad 0.2\,T_C = 32 \quad\Rightarrow\quad T_C = 160\ ^\circ\text{C}.$$

Check: $T_F = 1.8 \times 160 + 32 = 320\ ^\circ\text{F} = 2 \times 160$. ✓`,
      commonMistakes: [
        md`Choosing B: writing the conversion as $T_F = \tfrac95 T_C - 32$.`,
        md`Choosing C: $-40$ is where the two readings are **equal**, not where one is twice the other.`,
        md`Choosing D: $320$ is the Fahrenheit reading, not the Celsius temperature.`,
      ],
    },
    {
      key: "thermodynamics-zeroth-law-p2",
      subtopic: "zeroth-law",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ copper block and a $0.5\ \text{kg}$ aluminium block are placed, one after the other, in a large tank of water and each is left until it is in thermal equilibrium with the water. The two blocks are then taken out and immediately placed in contact with each other, insulated from everything else. Which statement is correct?`,
      options: [
        { id: "A", text: "No net heat flows between the blocks." },
        { id: "B", text: "Heat flows from the copper block to the aluminium block, because the copper block has more mass." },
        { id: "C", text: "Heat flows from the aluminium block to the copper block, because aluminium has the larger specific heat." },
        { id: "D", text: "Heat flows until the two blocks have equal internal energies." },
      ],
      correct: "A",
      hints: [
        "Each block is in thermal equilibrium with the same third body. What does the zeroth law say about the two blocks?",
        "Heat flow between two bodies is decided by their temperatures, not by their masses or materials.",
      ],
      solution: md`Each block reached thermal equilibrium with the same body, the water in the tank. By the zeroth law the two blocks are in thermal equilibrium with each other: they have the same temperature. So when they touch, no net heat flows, whatever their masses, materials or internal energies.`,
      commonMistakes: [
        "Choosing B or C: mass and specific heat decide how much the temperature would change if heat flowed, not whether it flows.",
        "Choosing D: thermal equilibrium means equal temperatures; the internal energies of the two blocks are generally different.",
      ],
    },
    {
      key: "thermodynamics-zeroth-law-p3",
      subtopic: "temperature-scales",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 51.9,
      tolerance: 0.26,
      unit: "°C",
      stem: md`The resistance of a platinum wire is $100.0\ \Omega$ in melting ice and $138.5\ \Omega$ in steam at 1 atm. When the wire is placed in a water bath, its resistance is $120.0\ \Omega$. Assuming the resistance varies linearly with temperature, find the temperature of the bath in $^\circ\text{C}$, correct to one decimal place.`,
      hints: [
        "The resistance plays the role of the thermometer reading. Use the two fixed points.",
        md`$\dfrac{R - R_{\text{ice}}}{R_{\text{steam}} - R_{\text{ice}}} = \dfrac{T_C}{100}$.`,
      ],
      solution: md`With a linear variation, the fraction of the way from the ice point to the steam point is the same for the resistance and for the Celsius temperature:

$$T_C = \frac{R - R_{\text{ice}}}{R_{\text{steam}} - R_{\text{ice}}} \times 100 = \frac{120.0 - 100.0}{138.5 - 100.0} \times 100 = \frac{20.0}{38.5} \times 100 = 51.9\ ^\circ\text{C}.$$`,
      commonMistakes: [
        md`Dividing by the steam-point resistance instead of the interval: $\tfrac{20}{138.5} \times 100 \approx 14.4\ ^\circ\text{C}$.`,
        md`Taking the reading as directly proportional to $R$: $\tfrac{120}{138.5} \times 100 \approx 86.6\ ^\circ\text{C}$, which forgets that $R \ne 0$ at $0\ ^\circ\text{C}$.`,
      ],
    },
    {
      key: "thermodynamics-zeroth-law-p4",
      subtopic: "temperature-scales",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`In a constant-volume gas thermometer, the pressure of the gas is $5.0 \times 10^4\ \text{Pa}$ at the triple point of water and $7.5 \times 10^4\ \text{Pa}$ when the bulb is in an oil bath. Treating the gas as ideal, what is the temperature of the oil bath?`,
      options: [
        { id: "A", text: md`$136.6\ ^\circ\text{C}$` },
        { id: "B", text: md`$409.7\ ^\circ\text{C}$` },
        { id: "C", text: md`$0.015\ ^\circ\text{C}$` },
        { id: "D", text: md`$-91.0\ ^\circ\text{C}$` },
      ],
      correct: "A",
      hints: [
        md`At constant volume, $P \propto T$ only when $T$ is in kelvin. The triple point is $273.16\ \text{K}$.`,
        md`$T = 273.16 \times \dfrac{7.5}{5.0}\ \text{K}$; then subtract $273.15$ to get degrees Celsius.`,
      ],
      solution: md`$$T = 273.16\ \text{K} \times \frac{P}{P_{\text{tr}}} = 273.16 \times \frac{7.5 \times 10^4}{5.0 \times 10^4} = 409.74\ \text{K}.$$

In degrees Celsius: $409.74 - 273.15 = 136.6\ ^\circ\text{C}$.`,
      commonMistakes: [
        md`Choosing B: $409.7$ is the temperature in kelvin, not in $^\circ\text{C}$.`,
        md`Choosing C: applying the proportion to Celsius temperatures ($0.01 \times 1.5$); $P \propto T$ holds only on the absolute scale.`,
        md`Choosing D: inverting the pressure ratio ($273.16/1.5 = 182.1\ \text{K}$).`,
      ],
    },
    {
      key: "thermodynamics-zeroth-law-p5",
      subtopic: "temperature-scales",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      stem: md`A new linear temperature scale X assigns $-10\ ^\circ\text{X}$ to the ice point and $140\ ^\circ\text{X}$ to the steam point (both at 1 atm). At one particular temperature, a thermometer graduated on scale X and a Fahrenheit thermometer show the same reading. What is that reading? (Enter the number, with its sign.)`,
      answer: -220,
      hints: [
        md`Express both readings in terms of the Celsius temperature $T_C$. Scale X has $150$ divisions for $100$ Celsius degrees.`,
        md`$X = -10 + 1.5\,T_C$ and $F = 32 + 1.8\,T_C$. Set them equal.`,
      ],
      solution: md`For each linear scale, reading $=$ ice-point value $+$ (divisions per Celsius degree) $\times T_C$:

$$X = -10 + \frac{150}{100}T_C = -10 + 1.5\,T_C, \qquad F = 32 + \frac{180}{100}T_C = 32 + 1.8\,T_C.$$

Setting $X = F$:

$$-10 + 1.5\,T_C = 32 + 1.8\,T_C \quad\Rightarrow\quad -0.3\,T_C = 42 \quad\Rightarrow\quad T_C = -140\ ^\circ\text{C}.$$

The common reading is $X = -10 + 1.5(-140) = -220$. Check: $F = 32 + 1.8(-140) = -220$. ✓ (This temperature, $133.15\ \text{K}$, is well below the freezing point of mercury, so in practice a gas or resistance thermometer would be needed.)`,
      commonMistakes: [
        md`Answering $-140$: that is the Celsius temperature, not the common reading on X and Fahrenheit.`,
        md`Using $140$ divisions for scale X (forgetting that it starts at $-10$, so it spans $150$ divisions).`,
      ],
    },
  ],
};
