import { md, type TopicContent } from "../../../types";

export const siUnitsFundamentalDerived: TopicContent = {
  slug: "si-units-fundamental-derived",
  name: "SI units: fundamental and derived",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Units of measurements, System of units, SI Units, fundamental and derived units",
    jee_advanced: "Units and dimensions",
  },
  prerequisites: [],
  subtopics: [
    { slug: "systems-of-units", name: "Physical quantities and systems of units" },
    { slug: "base-units", name: "The seven SI base units" },
    { slug: "derived-units", name: "Derived units" },
    { slug: "conversions", name: "Prefixes, practical units and conversion" },
  ],
  objectives: [
    "Distinguish base (fundamental) quantities from derived quantities, and name the seven SI base quantities with their units and symbols.",
    "Express a derived unit such as the newton, joule, pascal or volt in terms of SI base units.",
    "Convert a measurement between unit systems and between prefixed units using the rule that the product of number and unit stays fixed.",
    "Use practical units of length such as the astronomical unit, the light-year and the parsec.",
  ],
  misconceptions: [
    "Taking the gram as the SI base unit of mass. The base unit is the kilogram, the only base unit whose name already contains a prefix.",
    md`Treating electric charge as a base quantity. The base quantity is electric current (ampere); the coulomb is derived, $1\ \text{C} = 1\ \text{A s}$.`,
    md`Converting a squared or cubed unit with the linear factor, for example writing $1\ \text{m}^2 = 100\ \text{cm}^2$ instead of $10^4\ \text{cm}^2$.`,
    "Thinking the light-year is a unit of time. It is a distance: how far light travels in one year.",
  ],
  keyFormulas: [
    { latex: String.raw`Q = n_1 u_1 = n_2 u_2`, description: "A quantity is fixed; a smaller unit means a larger number" },
    { latex: String.raw`1\ \text{N} = 1\ \text{kg m s}^{-2}`, description: "The newton in base units" },
    { latex: String.raw`1\ \text{J} = 1\ \text{N m} = 1\ \text{kg m}^2\,\text{s}^{-2}`, description: "The joule in base units" },
    { latex: String.raw`1\ \text{Pa} = 1\ \text{N m}^{-2} = 1\ \text{kg m}^{-1}\,\text{s}^{-2}`, description: "The pascal in base units" },
    { latex: String.raw`1\ \text{ly} \approx 9.46 \times 10^{15}\ \text{m}`, description: "Light-year: distance light travels in one year" },
    { latex: String.raw`1\ \text{pc} \approx 3.09 \times 10^{16}\ \text{m} \approx 3.26\ \text{ly}`, description: "Parsec: distance at which 1 AU subtends one arcsecond" },
  ],
  lesson: {
    title: "SI Units: Fundamental and Derived",
    overview: md`Every measurement in physics is a number multiplied by a unit, and a number on its own means nothing. In this lesson you will see why a small set of base quantities is enough to build every other unit, learn the seven base units of the International System (SI) and the constants that now define them, express derived units such as the newton, joule, pascal and volt in base units, and convert confidently between unit systems, prefixes and the practical units astronomers use.`,
    sections: [
      {
        kind: "concept",
        id: "quantities-and-units",
        title: "Physical quantities, units and base quantities",
        markdown: md`A **physical quantity** is anything we can measure: a length, a mass, a time, a speed. Measuring it means comparing it with a chosen standard called a **unit**. The result is always written as

$$Q = n\,u,$$

where $n$ is the numerical value and $u$ is the unit. A cricket pitch is $20.12\ \text{m}$ long, or $2012\ \text{cm}$: the pitch has not changed, only the unit. Because $Q$ is fixed,

$$n_1 u_1 = n_2 u_2,$$

so **the smaller the unit, the larger the number**. Every unit conversion in this chapter is this one line.

A good unit is well defined, easy to reproduce anywhere, and does not change with time or place.

**Base and derived quantities.** We do not need a separate standard for every quantity. Once we fix units for a few **base (fundamental) quantities**, every other quantity is defined through an equation, and its unit follows. Speed is distance divided by time, so its unit is metre per second. Such quantities are called **derived quantities** and their units **derived units**.

Mechanics needs only three base quantities: length, mass and time. Heat, electricity and light add four more.`,
      },
      {
        kind: "concept",
        id: "si-base-units",
        title: "Systems of units and the seven SI base units",
        markdown: md`A **system of units** is a complete set of base units together with the derived units built from them. Older systems still turn up in problems:

| System | Length | Mass | Time |
|---|---|---|---|
| CGS | centimetre | gram | second |
| FPS | foot | pound | second |
| MKS | metre | kilogram | second |

The **Système Internationale d'Unités (SI)**, adopted in 1971, extends MKS to seven base quantities. Since 2019 every base unit is defined by fixing the exact numerical value of a constant of nature, so the definitions no longer depend on any physical object.

| Base quantity | Unit | Symbol | Fixed by |
|---|---|---|---|
| Length | metre | m | speed of light $c$ |
| Mass | kilogram | kg | Planck constant $h$ |
| Time | second | s | caesium-133 hyperfine frequency |
| Electric current | ampere | A | elementary charge $e$ |
| Thermodynamic temperature | kelvin | K | Boltzmann constant $k_B$ |
| Amount of substance | mole | mol | Avogadro constant $N_A$ |
| Luminous intensity | candela | cd | luminous efficacy of 540 THz light |

For example, the metre is now the distance light travels in vacuum in $1/299\,792\,458$ of a second, because $c$ has been fixed at exactly $299\,792\,458\ \text{m/s}$.

Two points students lose marks on:

- The base unit of mass is the **kilogram**, not the gram.
- The base electrical quantity is **current**, not charge. Charge is derived: $1\ \text{C} = 1\ \text{A s}$.

**Angles.** The radian (plane angle, $d\theta = ds/r$) and the steradian (solid angle, $d\Omega = dA/r^2$) were once called *supplementary* units. Each is a ratio of two like quantities, so both are now treated as dimensionless derived units. A full circle is $2\pi\ \text{rad}$ and a full sphere is $4\pi\ \text{sr}$.`,
      },
      {
        kind: "concept",
        id: "derived-units",
        title: "Building derived units from defining equations",
        markdown: md`To express any derived unit in base units, start from the equation that **defines** the quantity and substitute the units of everything on the right.

| Quantity | Defining equation | SI unit | In base units |
|---|---|---|---|
| Velocity | $v = \Delta x / \Delta t$ | m/s | $\text{m s}^{-1}$ |
| Acceleration | $a = \Delta v / \Delta t$ | m/s² | $\text{m s}^{-2}$ |
| Force | $F = ma$ | newton (N) | $\text{kg m s}^{-2}$ |
| Work, energy | $W = Fd$ | joule (J) | $\text{kg m}^2\,\text{s}^{-2}$ |
| Power | $P = W/t$ | watt (W) | $\text{kg m}^2\,\text{s}^{-3}$ |
| Pressure, stress | $p = F/A$ | pascal (Pa) | $\text{kg m}^{-1}\,\text{s}^{-2}$ |
| Charge | $q = It$ | coulomb (C) | $\text{A s}$ |
| Potential difference | $V = P/I$ | volt (V) | $\text{kg m}^2\,\text{s}^{-3}\,\text{A}^{-1}$ |
| Frequency | $f = 1/T$ | hertz (Hz) | $\text{s}^{-1}$ |

Notice how each row is built on the one above. The joule is a newton times a metre, so it gains one more factor of m. The watt is a joule per second, so it gains one more factor of $\text{s}^{-1}$.

A unit can have more than one name. The joule is also the N m, the W s and the Pa m³ (pressure times volume). Recognising these equivalences makes conversions much shorter.

**Writing SI units correctly.**

- Unit names are written in lower case even when named after a person (newton, pascal), but their symbols take a capital letter (N, Pa).
- Symbols have no plural and no full stop: $5\ \text{kg}$, not 5 kgs.
- Leave a space between the number and the unit, and between multiplied units: $\text{N m}$ (newton metre) is not $\text{mN}$ (millinewton).`,
      },
      {
        kind: "concept",
        id: "prefixes-and-conversion",
        title: "Prefixes, practical units and conversion",
        markdown: md`**Prefixes** scale a unit by powers of ten:

| Prefix | Symbol | Factor | Prefix | Symbol | Factor |
|---|---|---|---|---|---|
| tera | T | $10^{12}$ | milli | m | $10^{-3}$ |
| giga | G | $10^{9}$ | micro | $\mu$ | $10^{-6}$ |
| mega | M | $10^{6}$ | nano | n | $10^{-9}$ |
| kilo | k | $10^{3}$ | pico | p | $10^{-12}$ |
| centi | c | $10^{-2}$ | femto | f | $10^{-15}$ |

**Converting.** Replace each unit by its value in the new units, and remember that **a prefix is raised to the same power as its unit**:

$$1\ \text{m}^2 = (100\ \text{cm})^2 = 10^4\ \text{cm}^2, \qquad 1\ \text{m}^3 = 10^6\ \text{cm}^3 = 10^3\ \text{L}.$$

For example, $72\ \text{km/h} = \dfrac{72 \times 1000\ \text{m}}{3600\ \text{s}} = 20\ \text{m/s}$, which is why multiplying by $\tfrac{5}{18}$ converts km/h to m/s.

**Practical units of length.**

| Unit | Value |
|---|---|
| fermi (femtometre), $1\ \text{fm}$ | $10^{-15}\ \text{m}$ (nuclear sizes) |
| ångström, $1\ \text{Å}$ | $10^{-10}\ \text{m}$ (atomic sizes) |
| astronomical unit, 1 AU | $1.496 \times 10^{11}\ \text{m}$ (mean Earth–Sun distance) |
| light-year, 1 ly | $9.46 \times 10^{15}\ \text{m}$ |
| parsec, 1 pc | $3.09 \times 10^{16}\ \text{m} \approx 3.26\ \text{ly}$ |

The **light-year** is $c \times (1\ \text{year}) = (3.0 \times 10^8)(3.156 \times 10^7) \approx 9.46 \times 10^{15}\ \text{m}$.

The **parsec** comes from parallax. A star at distance $D$ appears to shift against the distant background as the Earth moves along its orbit. If the Earth–Sun distance $b = 1\ \text{AU}$ subtends an angle $\theta$ at the star, then for a small angle $D = b/\theta$ (with $\theta$ in radians). One parsec is the distance at which $\theta$ is one arcsecond, $\tfrac{1}{3600}$ of a degree, or $4.85 \times 10^{-6}\ \text{rad}$:

$$1\ \text{pc} = \frac{1.496 \times 10^{11}\ \text{m}}{4.85 \times 10^{-6}} \approx 3.09 \times 10^{16}\ \text{m}.$$`,
      },
      {
        kind: "example",
        id: "example-base-units",
        title: "Worked example: the volt in base units",
        problem: md`Express the volt in SI base units. Use $V = P/I$ (power per unit current).`,
        solution: md`Work up from the base units one step at a time.

1. Force: $1\ \text{N} = 1\ \text{kg m s}^{-2}$ (from $F = ma$).
2. Energy: $1\ \text{J} = 1\ \text{N} \times 1\ \text{m} = 1\ \text{kg m}^2\,\text{s}^{-2}$.
3. Power: $1\ \text{W} = 1\ \text{J/s} = 1\ \text{kg m}^2\,\text{s}^{-3}$.
4. Potential difference: $1\ \text{V} = 1\ \text{W/A}$, so

$$1\ \text{V} = 1\ \text{kg m}^2\,\text{s}^{-3}\,\text{A}^{-1}.$$

**Check by another route.** The volt is also a joule per coulomb, and $1\ \text{C} = 1\ \text{A s}$:

$$\frac{\text{kg m}^2\,\text{s}^{-2}}{\text{A s}} = \text{kg m}^2\,\text{s}^{-3}\,\text{A}^{-1}. \checkmark$$`,
      },
      {
        kind: "example",
        id: "example-conversions",
        title: "Worked example: converting density and energy",
        problem: md`(a) The density of mercury is $13.6\ \text{g/cm}^3$. Express it in SI units.

(b) An electricity bill in India counts energy in "units", where $1\ \text{unit} = 1\ \text{kWh}$. Express $1\ \text{kWh}$ in joules.`,
        solution: md`**(a)** Replace each unit by its SI value. $1\ \text{g} = 10^{-3}\ \text{kg}$ and $1\ \text{cm}^3 = (10^{-2}\ \text{m})^3 = 10^{-6}\ \text{m}^3$:

$$13.6\ \frac{\text{g}}{\text{cm}^3} = 13.6 \times \frac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} = 1.36 \times 10^{4}\ \text{kg/m}^3.$$

Water is $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$, so mercury is 13.6 times denser than water, as expected.

**(b)** A kilowatt-hour is a power multiplied by a time:

$$1\ \text{kWh} = (10^3\ \text{W})(3600\ \text{s}) = 3.6 \times 10^{6}\ \text{J}.$$

A household that uses 200 units a month therefore uses $7.2 \times 10^{8}\ \text{J}$.`,
      },
      {
        kind: "check",
        id: "check-squared-units",
        title: "Quick check",
        prompt: md`A table top has an area of $1.5\ \text{m}^2$. What is its area in $\text{cm}^2$?`,
        options: [
          { id: "A", text: md`$1.5 \times 10^{2}\ \text{cm}^2$` },
          { id: "B", text: md`$1.5 \times 10^{4}\ \text{cm}^2$` },
          { id: "C", text: md`$1.5 \times 10^{6}\ \text{cm}^2$` },
          { id: "D", text: md`$1.5 \times 10^{-4}\ \text{cm}^2$` },
        ],
        correctOptionId: "B",
        explanation: md`The prefix is squared along with the unit: $1\ \text{m}^2 = (100\ \text{cm})^2 = 10^4\ \text{cm}^2$, so $1.5\ \text{m}^2 = 1.5 \times 10^4\ \text{cm}^2$. Option A uses the linear factor 100, and option D converts in the wrong direction (a smaller unit must give a larger number).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A measurement is $Q = nu$; because $Q$ is fixed, $n_1u_1 = n_2u_2$, so a smaller unit gives a larger number.
- SI has seven base quantities: length (m), mass (kg), time (s), current (A), temperature (K), amount of substance (mol), luminous intensity (cd). Since 2019 each is fixed by an exact constant of nature.
- The kilogram, not the gram, is the base unit of mass; current, not charge, is the base electrical quantity.
- Derived units follow from defining equations: $\text{N} = \text{kg m s}^{-2}$, $\text{J} = \text{kg m}^2\text{s}^{-2}$, $\text{W} = \text{kg m}^2\text{s}^{-3}$, $\text{Pa} = \text{kg m}^{-1}\text{s}^{-2}$, $\text{V} = \text{kg m}^2\text{s}^{-3}\text{A}^{-1}$.
- The radian and steradian are dimensionless derived units.
- Prefixes are raised to the power of their unit: $1\ \text{m}^2 = 10^4\ \text{cm}^2$, $1\ \text{m}^3 = 10^6\ \text{cm}^3$.
- $1\ \text{AU} = 1.496 \times 10^{11}\ \text{m}$, $1\ \text{ly} = 9.46 \times 10^{15}\ \text{m}$, $1\ \text{pc} = 3.09 \times 10^{16}\ \text{m} = 3.26\ \text{ly}$.`,
      },
    ],
  },
  notes: md`## SI units: fundamental and derived

### Measurement
A measured quantity is $Q = nu$ (number times unit). The quantity does not depend on the unit chosen, so

$$n_1 u_1 = n_2 u_2.$$

**Base quantities** have independently defined units; **derived quantities** are defined by equations in terms of them.

### The seven SI base units

| Quantity | Unit | Symbol |
|---|---|---|
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Temperature | kelvin | K |
| Amount of substance | mole | mol |
| Luminous intensity | candela | cd |

Since 2019 the units are fixed by exact values of $c$, $h$, the caesium frequency, $e$, $k_B$, $N_A$ and the luminous efficacy $K_{cd}$.

Radian ($\theta = s/r$) and steradian ($\Omega = A/r^2$) are dimensionless derived units.

### Common derived units

| Unit | Base units |
|---|---|
| newton, N | $\text{kg m s}^{-2}$ |
| joule, J $=$ N m | $\text{kg m}^2\,\text{s}^{-2}$ |
| watt, W $=$ J/s | $\text{kg m}^2\,\text{s}^{-3}$ |
| pascal, Pa $=$ N/m² | $\text{kg m}^{-1}\,\text{s}^{-2}$ |
| coulomb, C | $\text{A s}$ |
| volt, V $=$ W/A | $\text{kg m}^2\,\text{s}^{-3}\,\text{A}^{-1}$ |

Useful equivalences: $\text{J} = \text{N m} = \text{W s} = \text{Pa m}^3$.

### Conversions
- $1\ \text{m}^2 = 10^4\ \text{cm}^2$, $1\ \text{m}^3 = 10^6\ \text{cm}^3 = 1000\ \text{L}$.
- $1\ \text{N} = 10^5\ \text{dyn}$, $1\ \text{J} = 10^7\ \text{erg}$.
- $1\ \text{km/h} = \tfrac{5}{18}\ \text{m/s}$; $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$.
- $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$.

### Practical units of length
- $1\ \text{fm} = 10^{-15}\ \text{m}$, $1\ \text{Å} = 10^{-10}\ \text{m}$.
- $1\ \text{AU} = 1.496 \times 10^{11}\ \text{m}$.
- $1\ \text{ly} = 9.46 \times 10^{15}\ \text{m}$.
- $1\ \text{pc} = \dfrac{1\ \text{AU}}{1\ \text{arcsecond in rad}} = 3.09 \times 10^{16}\ \text{m} = 3.26\ \text{ly}$.
- Parallax distance: $D = b/\theta$ ($\theta$ in radians).

### Common mistakes
- Using the gram, or the coulomb, as a base unit.
- Converting $\text{cm}^2$ or $\text{cm}^3$ with the factor 100 instead of $10^4$ or $10^6$.
- Writing mN (millinewton) when you mean N m (newton metre).
- Calling the light-year a unit of time.`,
  practice: [
    {
      key: "units-and-measurements-si-units-p1",
      subtopic: "base-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following is **not** one of the seven base quantities of the SI?`,
      options: [
        { id: "A", text: "Luminous intensity" },
        { id: "B", text: "Amount of substance" },
        { id: "C", text: "Electric current" },
        { id: "D", text: "Electric charge" },
      ],
      correct: "D",
      hints: [
        "List the seven SI base units: m, kg, s, A, K, mol, cd. Which quantity does each measure?",
        md`The coulomb is defined through current and time: $q = It$.`,
      ],
      solution: md`The seven SI base quantities are length, mass, time, electric current, thermodynamic temperature, amount of substance and luminous intensity. Luminous intensity (candela), amount of substance (mole) and electric current (ampere) are all on the list.

Electric charge is a **derived** quantity: from $q = It$, its unit is $1\ \text{C} = 1\ \text{A s}$. The answer is D.`,
      commonMistakes: [
        "Assuming charge is fundamental because it seems more basic than current. The SI chose current because it is easier to realise accurately in a laboratory.",
      ],
    },
    {
      key: "units-and-measurements-si-units-p2",
      subtopic: "derived-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The pascal is the SI unit of pressure. Expressed in SI base units, $1\ \text{Pa}$ equals:`,
      options: [
        { id: "A", text: md`$1\ \text{kg m s}^{-2}$` },
        { id: "B", text: md`$1\ \text{kg m}^{-1}\,\text{s}^{-2}$` },
        { id: "C", text: md`$1\ \text{kg m}^{2}\,\text{s}^{-2}$` },
        { id: "D", text: md`$1\ \text{kg m}^{-2}\,\text{s}^{-2}$` },
      ],
      correct: "B",
      hints: [
        md`Pressure is force per unit area: $p = F/A$.`,
        md`Write the newton in base units, then divide by $\text{m}^2$.`,
      ],
      solution: md`$$1\ \text{Pa} = \frac{1\ \text{N}}{1\ \text{m}^2} = \frac{1\ \text{kg m s}^{-2}}{1\ \text{m}^2} = 1\ \text{kg m}^{-1}\,\text{s}^{-2}.$$

The answer is B.`,
      commonMistakes: [
        "Choosing A: that is the newton itself; the division by area was forgotten.",
        md`Choosing D: dividing by $\text{m}^2$ but forgetting the metre already in the newton.`,
        "Choosing C: that is the joule (force times distance, not force per area).",
      ],
    },
    {
      key: "units-and-measurements-si-units-p3",
      subtopic: "conversions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 3.26,
      tolerance: 0.02,
      unit: "ly",
      stem: md`One parsec is the distance at which one astronomical unit subtends an angle of exactly one arcsecond ($\tfrac{1}{3600}$ of a degree). Take $1\ \text{AU} = 1.496 \times 10^{11}\ \text{m}$ and $1\ \text{ly} = 9.461 \times 10^{15}\ \text{m}$. Express one parsec in light-years, correct to two decimal places.`,
      hints: [
        md`For a small angle, distance $=$ (arc length) / (angle in radians). Convert one arcsecond to radians first.`,
        md`$1\ \text{arcsecond} = \dfrac{1}{3600} \times \dfrac{\pi}{180}\ \text{rad} \approx 4.848 \times 10^{-6}\ \text{rad}$.`,
      ],
      solution: md`**Angle in radians:**

$$\theta = \frac{1}{3600} \times \frac{\pi}{180} = \frac{\pi}{648\,000} \approx 4.848 \times 10^{-6}\ \text{rad}.$$

**Distance:** with $D = b/\theta$ and $b = 1\ \text{AU}$,

$$1\ \text{pc} = \frac{1.496 \times 10^{11}}{4.848 \times 10^{-6}} \approx 3.086 \times 10^{16}\ \text{m}.$$

**In light-years:**

$$\frac{3.086 \times 10^{16}}{9.461 \times 10^{15}} \approx 3.26\ \text{ly}.$$`,
      commonMistakes: [
        "Dividing by the angle in degrees instead of radians.",
        "Multiplying by the angle instead of dividing: a smaller angle means a larger distance.",
      ],
    },
    {
      key: "units-and-measurements-si-units-p4",
      subtopic: "conversions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The universal gravitational constant is $G = 6.67 \times 10^{-11}\ \text{N m}^2\,\text{kg}^{-2}$. What is its value in CGS units ($\text{dyn cm}^2\,\text{g}^{-2}$)? Use $1\ \text{N} = 10^5\ \text{dyn}$.`,
      options: [
        { id: "A", text: md`$6.67 \times 10^{-8}$` },
        { id: "B", text: md`$6.67 \times 10^{-10}$` },
        { id: "C", text: md`$6.67 \times 10^{4}$` },
        { id: "D", text: md`$6.67 \times 10^{-18}$` },
      ],
      correct: "A",
      hints: [
        md`Replace each SI unit by its CGS value: $1\ \text{N} = 10^5\ \text{dyn}$, $1\ \text{m}^2 = 10^4\ \text{cm}^2$, $1\ \text{kg} = 10^3\ \text{g}$.`,
        md`$\text{kg}^{-2} = (10^3\ \text{g})^{-2} = 10^{-6}\ \text{g}^{-2}$. Watch the sign of that exponent.`,
      ],
      solution: md`Substitute each unit:

$$G = 6.67 \times 10^{-11} \times \frac{(10^5\ \text{dyn})(10^4\ \text{cm}^2)}{(10^3\ \text{g})^2} = 6.67 \times 10^{-11} \times 10^{5} \times 10^{4} \times 10^{-6}\ \text{dyn cm}^2\,\text{g}^{-2}.$$

Adding the exponents: $-11 + 5 + 4 - 6 = -8$, so

$$G = 6.67 \times 10^{-8}\ \text{dyn cm}^2\,\text{g}^{-2}.$$`,
      commonMistakes: [
        md`Choosing B: converting $\text{m}^2$ with $10^2$ instead of $10^4$.`,
        md`Choosing C: writing $\text{kg}^{-2}$ as $10^{+6}\ \text{g}^{-2}$; since the unit is in the denominator, the factor is $10^{-6}$.`,
        md`Choosing D: using $1\ \text{N} = 10^{-5}\ \text{dyn}$ (the dyne is the smaller unit, so one newton is many dynes).`,
      ],
    },
    {
      key: "units-and-measurements-si-units-p5",
      subtopic: "derived-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 0.0821,
      tolerance: 0.0004,
      unit: "L atm mol⁻¹ K⁻¹",
      stem: md`The universal gas constant is $R = 8.314\ \text{J mol}^{-1}\,\text{K}^{-1}$. Express it in $\text{L atm mol}^{-1}\,\text{K}^{-1}$, correct to three significant figures. Take $1\ \text{atm} = 1.013 \times 10^5\ \text{Pa}$ and $1\ \text{L} = 10^{-3}\ \text{m}^3$.`,
      hints: [
        "Show that one joule is one pascal times one cubic metre.",
        md`$1\ \text{J} = 1\ \text{Pa m}^3 = 1000\ \text{Pa L}$. Now convert pascal to atmosphere.`,
      ],
      solution: md`**Step 1: the joule as pressure times volume.**

$$1\ \text{J} = 1\ \text{N m} = \left(1\ \frac{\text{N}}{\text{m}^2}\right)(1\ \text{m}^3) = 1\ \text{Pa m}^3.$$

**Step 2: convert each factor.** $1\ \text{m}^3 = 1000\ \text{L}$ and $1\ \text{Pa} = \dfrac{1}{1.013 \times 10^5}\ \text{atm}$, so

$$1\ \text{J} = \frac{1000}{1.013 \times 10^5}\ \text{L atm} = 9.872 \times 10^{-3}\ \text{L atm}.$$

**Step 3:**

$$R = 8.314 \times 9.872 \times 10^{-3} \approx 0.0821\ \text{L atm mol}^{-1}\,\text{K}^{-1}.$$

The mol and K parts are unchanged because they are the same in both expressions.`,
      commonMistakes: [
        md`Forgetting that $1\ \text{m}^3 = 1000\ \text{L}$, giving $8.21 \times 10^{-5}$.`,
        md`Multiplying by $1.013 \times 10^5$ instead of dividing: the atmosphere is the larger unit, so the number must get smaller.`,
      ],
    },
  ],
};
