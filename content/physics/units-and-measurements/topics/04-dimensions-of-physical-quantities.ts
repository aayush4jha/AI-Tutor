import { md, type TopicContent } from "../../../types";

export const dimensionsOfPhysicalQuantities: TopicContent = {
  slug: "dimensions-of-physical-quantities",
  name: "Dimensions of physical quantities",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Dimensions of Physics quantities",
    jee_advanced: "Units and dimensions",
  },
  prerequisites: ["si-units-fundamental-derived"],
  subtopics: [
    { slug: "dimensional-formulae", name: "Dimensions and dimensional formulae" },
    { slug: "common-dimensions", name: "Dimensions of common quantities" },
    { slug: "dimensionless-quantities", name: "Dimensionless quantities and dimensional constants" },
    { slug: "dimensions-of-constants", name: "Dimensions of constants in an equation" },
  ],
  objectives: [
    "Derive the dimensional formula of a physical quantity from its defining equation.",
    "Recall the dimensions of common quantities in mechanics and heat, and recognise groups of quantities that share the same dimensions.",
    "Identify dimensionless quantities, and distinguish dimensional constants from dimensionless constants.",
    "Calculate the dimensions of unknown constants in an equation using the rule that only quantities of the same dimensions can be added or compared.",
  ],
  misconceptions: [
    "Thinking that a quantity with a unit must have dimensions. The radian is a unit, but a plane angle is a ratio of two lengths and is dimensionless.",
    md`Assuming that two quantities with the same dimensions are the same physical quantity. Work and torque are both $[\mathrm{M L^2 T^{-2}}]$, but they are different quantities.`,
    md`Giving the argument of $\sin$, $\cos$, $e^x$ or $\ln$ a dimension. These arguments must be pure numbers, so in $\sin(\omega t)$ the constant $\omega$ must have dimensions $[\mathrm{T^{-1}}]$.`,
    md`Treating a numerical factor as dimensional. Pure numbers such as $2$, $\pi$ and $\tfrac12$ have no dimensions and drop out of a dimensional formula.`,
  ],
  keyFormulas: [
    { latex: String.raw`[F] = [\mathrm{M L T^{-2}}]`, description: "Force, from F = ma" },
    { latex: String.raw`[E] = [W] = [\tau] = [\mathrm{M L^2 T^{-2}}]`, description: "Energy, work and torque" },
    { latex: String.raw`[p] = [Y] = [\mathrm{M L^{-1} T^{-2}}]`, description: "Pressure, stress, modulus of elasticity, energy per unit volume" },
    { latex: String.raw`[G] = [\mathrm{M^{-1} L^3 T^{-2}}]`, description: "Gravitational constant, from F = Gm₁m₂/r²" },
    { latex: String.raw`[h] = [L_{\text{ang}}] = [\mathrm{M L^2 T^{-1}}]`, description: "Planck constant and angular momentum" },
  ],
  lesson: {
    title: "Dimensions of Physical Quantities",
    overview: md`Every physical quantity is built from a few base quantities, and its dimensions record exactly how: how many powers of mass, length, time and so on it contains. In this lesson you will learn to write the dimensional formula of any quantity from its defining equation, memorise the dimensions that keep appearing in JEE problems, recognise dimensionless quantities and quantities that share dimensions, and find the dimensions of unknown constants hidden in an equation.`,
    sections: [
      {
        kind: "concept",
        id: "what-are-dimensions",
        title: "Dimensions and dimensional formulae",
        markdown: md`The **dimensions** of a physical quantity are the powers to which the base quantities must be raised to represent it. In mechanics we need three base quantities, written as $[\mathrm{M}]$ (mass), $[\mathrm{L}]$ (length) and $[\mathrm{T}]$ (time). Heat and electricity add $[\mathrm{K}]$ (temperature), $[\mathrm{A}]$ (current) and $[\mathrm{mol}]$ (amount of substance).

The square brackets mean "the dimensions of". A **dimensional formula** shows these powers, and a **dimensional equation** sets a quantity equal to its formula:

$$[v] = [\mathrm{M^0 L T^{-1}}].$$

Here the exponents $0$, $1$, $-1$ are the dimensions of velocity in mass, length and time.

**Method.** Start from any correct equation that defines the quantity, replace every symbol by its dimensions, and simplify. Numbers drop out.

| Quantity | Defining equation | Dimensions |
|---|---|---|
| Area | $A = l \times b$ | $[\mathrm{L^2}]$ |
| Velocity | $v = \Delta x/\Delta t$ | $[\mathrm{L T^{-1}}]$ |
| Acceleration | $a = \Delta v/\Delta t$ | $[\mathrm{L T^{-2}}]$ |
| Force | $F = ma$ | $[\mathrm{M L T^{-2}}]$ |
| Work | $W = Fd$ | $[\mathrm{M L^2 T^{-2}}]$ |
| Power | $P = W/t$ | $[\mathrm{M L^2 T^{-3}}]$ |
| Pressure | $p = F/A$ | $[\mathrm{M L^{-1} T^{-2}}]$ |
| Momentum | $p = mv$ | $[\mathrm{M L T^{-1}}]$ |

Kinetic energy $\tfrac12 mv^2$ has dimensions $[\mathrm{M}][\mathrm{L T^{-1}}]^2 = [\mathrm{M L^2 T^{-2}}]$: the $\tfrac12$ has no dimensions, and the result matches work, as it must.

Dimensions say nothing about direction. Velocity and speed have the same dimensions, and so do displacement and distance.`,
      },
      {
        kind: "concept",
        id: "common-dimensions",
        title: "Dimensions worth knowing by heart",
        markdown: md`Each row below comes from one familiar equation. If you forget a dimension, rebuild it from the equation.

| Quantity | From | Dimensions |
|---|---|---|
| Impulse | $J = F\,\Delta t$ | $[\mathrm{M L T^{-1}}]$ |
| Torque | $\tau = rF$ | $[\mathrm{M L^2 T^{-2}}]$ |
| Angular momentum | $L = mvr$ | $[\mathrm{M L^2 T^{-1}}]$ |
| Moment of inertia | $I = mr^2$ | $[\mathrm{M L^2}]$ |
| Angular velocity, frequency | $\omega = \theta/t$, $f = 1/T$ | $[\mathrm{T^{-1}}]$ |
| Gravitational constant | $F = Gm_1m_2/r^2$ | $[\mathrm{M^{-1} L^3 T^{-2}}]$ |
| Gravitational potential | $V = -GM/r$ | $[\mathrm{L^2 T^{-2}}]$ |
| Spring constant | $F = kx$ | $[\mathrm{M T^{-2}}]$ |
| Surface tension | $S = F/l$ | $[\mathrm{M T^{-2}}]$ |
| Coefficient of viscosity | $F = \eta A\,dv/dx$ | $[\mathrm{M L^{-1} T^{-1}}]$ |
| Stress, Young's modulus | $Y = \text{stress}/\text{strain}$ | $[\mathrm{M L^{-1} T^{-2}}]$ |
| Planck constant | $E = h\nu$ | $[\mathrm{M L^2 T^{-1}}]$ |
| Specific heat capacity | $Q = mc\,\Delta T$ | $[\mathrm{L^2 T^{-2} K^{-1}}]$ |
| Latent heat | $Q = mL$ | $[\mathrm{L^2 T^{-2}}]$ |
| Gas constant | $pV = nRT$ | $[\mathrm{M L^2 T^{-2} K^{-1} mol^{-1}}]$ |
| Charge | $q = It$ | $[\mathrm{A T}]$ |
| Potential difference | $V = P/I$ | $[\mathrm{M L^2 T^{-3} A^{-1}}]$ |

**Groups that share dimensions** (a favourite in JEE):

- Work, energy, torque: $[\mathrm{M L^2 T^{-2}}]$.
- Impulse, linear momentum: $[\mathrm{M L T^{-1}}]$.
- Planck constant, angular momentum: $[\mathrm{M L^2 T^{-1}}]$.
- Pressure, stress, Young's modulus, energy per unit volume: $[\mathrm{M L^{-1} T^{-2}}]$.
- Surface tension, spring constant, energy per unit area: $[\mathrm{M T^{-2}}]$.
- Frequency, angular velocity, velocity gradient: $[\mathrm{T^{-1}}]$.
- Gravitational potential, latent heat, (velocity)²: $[\mathrm{L^2 T^{-2}}]$.

Same dimensions do **not** mean the same quantity: torque and work are physically different even though both are measured in N m.`,
      },
      {
        kind: "example",
        id: "example-g-and-h",
        title: "Worked example: dimensions of G and h",
        problem: md`Find the dimensional formulae of (a) the gravitational constant $G$, using $F = \dfrac{Gm_1m_2}{r^2}$, and (b) the Planck constant $h$, using $E = h\nu$ where $\nu$ is a frequency.`,
        solution: md`**(a)** Rearranging, $G = \dfrac{Fr^2}{m_1m_2}$:

$$[G] = \frac{[\mathrm{M L T^{-2}}][\mathrm{L^2}]}{[\mathrm{M}][\mathrm{M}]} = [\mathrm{M^{-1} L^3 T^{-2}}].$$

**(b)** Rearranging, $h = E/\nu$, with $[E] = [\mathrm{M L^2 T^{-2}}]$ and $[\nu] = [\mathrm{T^{-1}}]$:

$$[h] = \frac{[\mathrm{M L^2 T^{-2}}]}{[\mathrm{T^{-1}}]} = [\mathrm{M L^2 T^{-1}}].$$

This is the same as angular momentum, $[mvr] = [\mathrm{M}][\mathrm{L T^{-1}}][\mathrm{L}] = [\mathrm{M L^2 T^{-1}}]$. That is why Bohr could write the quantisation rule $mvr = nh/2\pi$: both sides have the same dimensions.`,
      },
      {
        kind: "concept",
        id: "dimensionless-quantities",
        title: "Dimensionless quantities and dimensional constants",
        markdown: md`A quantity is **dimensionless** if all its exponents are zero, $[\mathrm{M^0 L^0 T^0}]$. Usually it is a ratio of two like quantities:

- Plane angle, $\theta = \text{arc}/\text{radius}$ (unit: radian, but no dimensions); solid angle (steradian).
- Strain, $\Delta L/L$; refractive index, $c/v$; relative density; coefficient of friction, $f/N$; Poisson's ratio.

So a quantity can have a **unit but no dimensions** (angle in radians), but it can never have dimensions and no unit.

**Constants come in two kinds.**

- **Dimensional constants** have dimensions and units: $G$, $h$, $c$, $k_B$, $R$.
- **Dimensionless constants** are pure numbers: $2$, $\pi$, $e$, $\tfrac12$.

**Functions need dimensionless arguments.** The functions $\sin x$, $\cos x$, $e^x$ and $\ln x$ are defined by power series such as $e^x = 1 + x + \tfrac{x^2}{2!} + \dots$, which can only be added if $x$ is a pure number. So in

$$y = A\sin(\omega t - kx),$$

$\omega t$ and $kx$ must both be dimensionless: $[\omega] = [\mathrm{T^{-1}}]$ and $[k] = [\mathrm{L^{-1}}]$. The function itself is dimensionless, so $[A] = [y]$.`,
      },
      {
        kind: "concept",
        id: "dimensions-of-constants",
        title: "Finding the dimensions of constants in an equation",
        markdown: md`Quantities can be added, subtracted or equated only if they have the **same dimensions**. You cannot add $5\ \text{kg}$ to $3\ \text{s}$. So in a correct equation, every term has the same dimensions. (This is the principle of homogeneity, used more fully in the next topic.)

This lets us find the dimensions of unknown constants.

**Rule 1: every added term has the same dimensions.** In $v = at + b$, both $at$ and $b$ must be velocities.

**Rule 2: only like quantities can be added inside brackets.** In $(t + c)$, the constant $c$ must be a time.

**Rule 3: arguments of functions are dimensionless.**

**Example.** In $(p + \dfrac{a}{V^2})(V - b) = RT$, the van der Waals equation for one mole of gas:

- $b$ is subtracted from $V$, so $[b] = [\mathrm{L^3}]$.
- $a/V^2$ is added to $p$, so $[a] = [p][V^2] = [\mathrm{M L^{-1} T^{-2}}][\mathrm{L^6}] = [\mathrm{M L^5 T^{-2}}]$.

A ratio of such constants often turns out to be a familiar quantity: here $[a/b] = [\mathrm{M L^2 T^{-2}}]$, an energy.`,
      },
      {
        kind: "example",
        id: "example-unknown-constants",
        title: "Worked example: unknown constants",
        problem: md`The velocity of a particle at time $t$ is given by $v = at^2 + \dfrac{b}{t + c}$. Find the dimensions of $a$, $b$ and $c$.`,
        solution: md`**Constant c.** It is added to $t$, so

$$[c] = [\mathrm{T}].$$

**Constant a.** The term $at^2$ is a velocity:

$$[a][\mathrm{T^2}] = [\mathrm{L T^{-1}}] \;\Rightarrow\; [a] = [\mathrm{L T^{-3}}].$$

**Constant b.** The term $\dfrac{b}{t + c}$ is a velocity, and $(t + c)$ is a time:

$$\frac{[b]}{[\mathrm{T}]} = [\mathrm{L T^{-1}}] \;\Rightarrow\; [b] = [\mathrm{L}].$$

**Check:** $[ac] = [\mathrm{L T^{-2}}]$ is an acceleration and $[b/c] = [\mathrm{L T^{-1}}]$ a velocity, each consistent with the equation.`,
      },
      {
        kind: "check",
        id: "check-same-dimensions",
        title: "Quick check",
        prompt: md`Which of the following pairs of quantities have the same dimensions?`,
        options: [
          { id: "A", text: "Work and torque" },
          { id: "B", text: "Work and power" },
          { id: "C", text: "Force and momentum" },
          { id: "D", text: "Pressure and force" },
        ],
        correctOptionId: "A",
        explanation: md`Work $= Fd$ and torque $= rF$ are both a force times a length, $[\mathrm{M L^2 T^{-2}}]$. Power is work per time, $[\mathrm{M L^2 T^{-3}}]$; momentum is force times time, $[\mathrm{M L T^{-1}}]$; pressure is force per area, $[\mathrm{M L^{-1} T^{-2}}]$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Dimensions are the powers of the base quantities in a physical quantity, e.g. $[F] = [\mathrm{M L T^{-2}}]$.
- Find them from any defining equation; pure numbers drop out.
- Know the groups: energy and torque $[\mathrm{M L^2 T^{-2}}]$; impulse and momentum $[\mathrm{M L T^{-1}}]$; $h$ and angular momentum $[\mathrm{M L^2 T^{-1}}]$; pressure, stress and modulus $[\mathrm{M L^{-1} T^{-2}}]$; surface tension and spring constant $[\mathrm{M T^{-2}}]$.
- $[G] = [\mathrm{M^{-1} L^3 T^{-2}}]$, $[\eta] = [\mathrm{M L^{-1} T^{-1}}]$.
- Ratios of like quantities (angle, strain, refractive index) are dimensionless, even when they have a unit.
- Added terms share dimensions; quantities inside $\sin$, $\cos$, $\exp$ and $\ln$ are dimensionless. Use these rules to find the dimensions of unknown constants.`,
      },
    ],
  },
  notes: md`## Dimensions of physical quantities

### Definition
The dimensions of a quantity are the powers of the base quantities it contains. Notation: $[\mathrm{M^a L^b T^c}]$ (add $\mathrm{K}$, $\mathrm{A}$, $\mathrm{mol}$ when needed). Derive from any defining equation; numerical factors drop out.

### Key dimensional formulae
| Quantity | Dimensions |
|---|---|
| Velocity | $[\mathrm{L T^{-1}}]$ |
| Acceleration | $[\mathrm{L T^{-2}}]$ |
| Force | $[\mathrm{M L T^{-2}}]$ |
| Momentum, impulse | $[\mathrm{M L T^{-1}}]$ |
| Work, energy, torque | $[\mathrm{M L^2 T^{-2}}]$ |
| Power | $[\mathrm{M L^2 T^{-3}}]$ |
| Pressure, stress, modulus | $[\mathrm{M L^{-1} T^{-2}}]$ |
| Angular momentum, Planck constant | $[\mathrm{M L^2 T^{-1}}]$ |
| Moment of inertia | $[\mathrm{M L^2}]$ |
| Frequency, angular velocity | $[\mathrm{T^{-1}}]$ |
| Surface tension, spring constant | $[\mathrm{M T^{-2}}]$ |
| Viscosity coefficient | $[\mathrm{M L^{-1} T^{-1}}]$ |
| Gravitational constant | $[\mathrm{M^{-1} L^3 T^{-2}}]$ |
| Gravitational potential, latent heat | $[\mathrm{L^2 T^{-2}}]$ |
| Specific heat | $[\mathrm{L^2 T^{-2} K^{-1}}]$ |
| Gas constant | $[\mathrm{M L^2 T^{-2} K^{-1} mol^{-1}}]$ |
| Charge | $[\mathrm{A T}]$ |
| Potential difference | $[\mathrm{M L^2 T^{-3} A^{-1}}]$ |

### Dimensionless quantities
Angle, solid angle, strain, refractive index, relative density, coefficient of friction, Poisson's ratio. A quantity may have a unit (radian) and still be dimensionless.

### Constants
- Dimensional: $G$, $h$, $c$, $k_B$, $R$.
- Dimensionless: $2$, $\pi$, $e$.

### Finding dimensions of constants
1. Every added or subtracted term has the same dimensions.
2. A constant added to a quantity inside brackets has that quantity's dimensions.
3. Arguments of $\sin$, $\cos$, $\exp$, $\ln$ are dimensionless, so in $A\sin(\omega t)$, $[\omega] = [\mathrm{T^{-1}}]$.

Van der Waals, one mole: $[b] = [\mathrm{L^3}]$, $[a] = [\mathrm{M L^5 T^{-2}}]$.

### Common mistakes
- Assigning dimensions to the radian.
- Assuming equal dimensions means the same quantity (work and torque).
- Giving dimensions to the argument of an exponential or sine.
- Forgetting that energy per unit volume has the dimensions of pressure.`,
  practice: [
    {
      key: "units-and-measurements-dimensions-p1",
      subtopic: "common-dimensions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Surface tension is defined as force per unit length. Its dimensional formula is:`,
      options: [
        { id: "A", text: md`$[\mathrm{M T^{-2}}]$` },
        { id: "B", text: md`$[\mathrm{M L T^{-2}}]$` },
        { id: "C", text: md`$[\mathrm{M L^2 T^{-2}}]$` },
        { id: "D", text: md`$[\mathrm{M L^{-1} T^{-2}}]$` },
      ],
      correct: "A",
      hints: [
        md`Write $S = F/l$ and substitute $[F] = [\mathrm{M L T^{-2}}]$.`,
        "Dividing by a length lowers the power of L by one.",
      ],
      solution: md`$$[S] = \frac{[F]}{[l]} = \frac{[\mathrm{M L T^{-2}}]}{[\mathrm{L}]} = [\mathrm{M T^{-2}}].$$

This is the same as the spring constant $k = F/x$ and as energy per unit area.`,
      commonMistakes: [
        "Choosing D: dividing by an area instead of a length gives the dimensions of pressure.",
        "Choosing C: multiplying by the length gives the dimensions of energy.",
      ],
    },
    {
      key: "units-and-measurements-dimensions-p2",
      subtopic: "common-dimensions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which of the following pairs of quantities have **different** dimensions?`,
      options: [
        { id: "A", text: "Planck constant and angular momentum" },
        { id: "B", text: "Impulse and linear momentum" },
        { id: "C", text: "Pressure and energy per unit volume" },
        { id: "D", text: "Angular velocity and linear velocity" },
      ],
      correct: "D",
      hints: [
        md`Work out each pair from a defining equation: $E = h\nu$, $L = mvr$, $J = F\,\Delta t$, $p = F/A$.`,
        md`Angular velocity is an angle per unit time, and an angle is dimensionless.`,
      ],
      solution: md`- **A:** $[h] = [E/\nu] = [\mathrm{M L^2 T^{-1}}]$ and $[mvr] = [\mathrm{M L^2 T^{-1}}]$. Same.
- **B:** $[F\,\Delta t] = [\mathrm{M L T^{-1}}] = [mv]$. Same.
- **C:** $[F/A] = [\mathrm{M L^{-1} T^{-2}}]$ and $[E/V] = [\mathrm{M L^2 T^{-2}}]/[\mathrm{L^3}] = [\mathrm{M L^{-1} T^{-2}}]$. Same.
- **D:** $[\omega] = [\theta/t] = [\mathrm{T^{-1}}]$, but $[v] = [\mathrm{L T^{-1}}]$. **Different.**

The answer is D.`,
      commonMistakes: [
        "Choosing C: energy per unit volume looks unlike pressure, but both work out to the same dimensions.",
      ],
    },
    {
      key: "units-and-measurements-dimensions-p3",
      subtopic: "dimensions-of-constants",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The force on a particle varies with its position $x$ and with time $t$ as $F = a\sqrt{x} + bt^2$, where $a$ and $b$ are constants. The dimensions of $a/b$ are:`,
      options: [
        { id: "A", text: md`$[\mathrm{L^{-1/2} T^{2}}]$` },
        { id: "B", text: md`$[\mathrm{L^{1/2} T^{-2}}]$` },
        { id: "C", text: md`$[\mathrm{L^{-1/2} T^{-2}}]$` },
        { id: "D", text: md`$[\mathrm{M L^{1/2} T^{2}}]$` },
      ],
      correct: "A",
      hints: [
        md`Each term on the right is a force: $[a\sqrt{x}] = [F]$ and $[bt^2] = [F]$.`,
        md`$[a] = [F][\mathrm{L^{-1/2}}]$ and $[b] = [F][\mathrm{T^{-2}}]$. The force cancels in the ratio.`,
      ],
      solution: md`Each term has the dimensions of force:

$$[a] = \frac{[F]}{[\mathrm{L^{1/2}}]} = [\mathrm{M L^{1/2} T^{-2}}], \qquad [b] = \frac{[F]}{[\mathrm{T^2}]} = [\mathrm{M L T^{-4}}].$$

$$\left[\frac{a}{b}\right] = \frac{[\mathrm{M L^{1/2} T^{-2}}]}{[\mathrm{M L T^{-4}}]} = [\mathrm{L^{-1/2} T^{2}}].$$

Shortcut: $a\sqrt{x}$ and $bt^2$ have the same dimensions, so $[a/b] = [t^2/\sqrt{x}] = [\mathrm{T^2 L^{-1/2}}]$.`,
      commonMistakes: [
        "Choosing B: that is b/a, the ratio inverted.",
        md`Choosing D: forgetting that the force (and so the mass) cancels in the ratio.`,
      ],
    },
    {
      key: "units-and-measurements-dimensions-p4",
      subtopic: "dimensionless-quantities",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 5,
      stem: md`How many of the following quantities are dimensionless?

strain; refractive index; angular frequency; coefficient of friction; plane angle (in radians); coefficient of linear expansion; relative density; angular momentum`,
      hints: [
        "A quantity is dimensionless when it is a ratio of two quantities of the same kind.",
        md`Angular frequency is an angle per unit time. The coefficient of linear expansion is $\dfrac{\Delta L}{L\,\Delta T}$.`,
      ],
      solution: md`Check each:

| Quantity | Definition | Dimensions |
|---|---|---|
| Strain | $\Delta L / L$ | dimensionless |
| Refractive index | $c / v$ | dimensionless |
| Angular frequency | $\theta / t$ | $[\mathrm{T^{-1}}]$ |
| Coefficient of friction | $f / N$ | dimensionless |
| Plane angle | arc / radius | dimensionless |
| Coefficient of linear expansion | $\Delta L / (L\,\Delta T)$ | $[\mathrm{K^{-1}}]$ |
| Relative density | $\rho / \rho_{\text{water}}$ | dimensionless |
| Angular momentum | $mvr$ | $[\mathrm{M L^2 T^{-1}}]$ |

Five are dimensionless: strain, refractive index, coefficient of friction, plane angle and relative density.`,
      commonMistakes: [
        "Excluding the plane angle because it has a unit (the radian). A unit does not imply a dimension.",
        md`Counting the coefficient of linear expansion as dimensionless: the ratio $\Delta L/L$ is, but dividing by $\Delta T$ leaves $[\mathrm{K^{-1}}]$.`,
      ],
    },
    {
      key: "units-and-measurements-dimensions-p5",
      subtopic: "dimensions-of-constants",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`The potential energy of a particle at position $x$ is

$$U(x) = \frac{A}{B}\left[1 - \exp\left(-\frac{Bx^2}{kT}\right)\right],$$

where $A$ and $B$ are constants, $k$ is the Boltzmann constant and $T$ is the absolute temperature, so that $kT$ has the dimensions of energy. The dimensions of $A$ are:`,
      options: [
        { id: "A", text: md`$[\mathrm{M^2 L^2 T^{-4}}]$` },
        { id: "B", text: md`$[\mathrm{M L^2 T^{-2}}]$` },
        { id: "C", text: md`$[\mathrm{M T^{-2}}]$` },
        { id: "D", text: md`$[\mathrm{M^2 L^4 T^{-4}}]$` },
      ],
      correct: "A",
      hints: [
        md`The argument of the exponential must be dimensionless, which fixes $[B]$.`,
        md`The bracket is dimensionless, so $[A/B] = [U]$, an energy.`,
      ],
      solution: md`**Step 1: B from the exponential.** $\dfrac{Bx^2}{kT}$ must be dimensionless:

$$[B] = \frac{[kT]}{[x^2]} = \frac{[\mathrm{M L^2 T^{-2}}]}{[\mathrm{L^2}]} = [\mathrm{M T^{-2}}].$$

**Step 2: A from the energy.** The square bracket is a pure number, so $[A/B] = [U] = [\mathrm{M L^2 T^{-2}}]$:

$$[A] = [\mathrm{M L^2 T^{-2}}][\mathrm{M T^{-2}}] = [\mathrm{M^2 L^2 T^{-4}}].$$`,
      commonMistakes: [
        md`Choosing B: assuming $A$ itself is an energy and ignoring the division by $B$.`,
        md`Choosing C: that is the dimension of $B$, not $A$.`,
        md`Choosing D: forgetting the $x^2$ in the exponent, which makes $B$ an energy.`,
      ],
    },
  ],
};
