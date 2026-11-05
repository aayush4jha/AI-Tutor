import { md, type TopicContent } from "../../../types";

export const dimensionalAnalysisApplications: TopicContent = {
  slug: "dimensional-analysis-applications",
  name: "Dimensional analysis and its applications",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "dimensional analysis and its applications",
    jee_advanced: "dimensional analysis",
  },
  prerequisites: ["dimensions-of-physical-quantities"],
  subtopics: [
    { slug: "checking-equations", name: "Checking the dimensional consistency of equations" },
    { slug: "deriving-relations", name: "Deducing relations among physical quantities" },
    { slug: "converting-units", name: "Converting units and choosing new base quantities" },
    { slug: "limitations", name: "Limitations of dimensional analysis" },
  ],
  objectives: [
    "Apply the principle of homogeneity to check whether an equation is dimensionally consistent.",
    "Derive the form of a physical relation, up to a dimensionless constant, by equating the powers of M, L and T.",
    "Convert the numerical value of a quantity from one system of units to another using its dimensional formula.",
    "Express dimensions in terms of a new set of base quantities, and state the limitations of dimensional analysis.",
  ],
  misconceptions: [
    md`Believing that a dimensionally consistent equation must be correct. $s = ut + at^2$ is dimensionally consistent but wrong: dimensional analysis cannot detect a missing $\tfrac12$.`,
    "Expecting dimensional analysis to find numerical constants such as 2π in the period of a pendulum. Those come from a full theory or from experiment.",
    md`Applying the method of dimensions to a relation that is a sum of terms, such as $s = ut + \tfrac12 at^2$. The method assumes a single product of powers.`,
    md`Using the conversion formula upside down. The new numerical value is $n_2 = n_1 \left[\dfrac{M_1}{M_2}\right]^a \left[\dfrac{L_1}{L_2}\right]^b \left[\dfrac{T_1}{T_2}\right]^c$: a larger new unit gives a smaller number.`,
  ],
  keyFormulas: [
    { latex: String.raw`n_2 = n_1 \left[\frac{M_1}{M_2}\right]^a \left[\frac{L_1}{L_2}\right]^b \left[\frac{T_1}{T_2}\right]^c`, description: "Converting a quantity of dimensions [M^a L^b T^c] between unit systems" },
    { latex: String.raw`T = k\sqrt{\frac{l}{g}}`, description: "Pendulum period from dimensional analysis (k = 2π from theory)" },
    { latex: String.raw`F = k\,\eta r v`, description: "Viscous drag on a sphere (Stokes: k = 6π)" },
    { latex: String.raw`f = \frac{k}{l}\sqrt{\frac{F}{\mu}}`, description: "Frequency of a stretched string (k = 1/2 for the fundamental)" },
  ],
  lesson: {
    title: "Dimensional Analysis and Its Applications",
    overview: md`Dimensions are not just bookkeeping. Because every term in a correct equation must have the same dimensions, dimensional analysis lets you check a formula in seconds, predict how a quantity depends on the variables that control it, and convert values between unit systems. In this lesson you will use all three applications, work with unusual base quantities such as force, velocity and time, and learn exactly where the method stops working.`,
    sections: [
      {
        kind: "concept",
        id: "principle-of-homogeneity",
        title: "The principle of homogeneity and checking equations",
        markdown: md`**Principle of homogeneity:** in a physically meaningful equation, every term on both sides has the same dimensions. Lengths are added to lengths, energies to energies; a length can never equal a time.

**Checking an equation.** Replace each term by its dimensions and compare.

For $s = ut + \tfrac12 at^2$:

$$[s] = [\mathrm{L}], \qquad [ut] = [\mathrm{L T^{-1}}][\mathrm{T}] = [\mathrm{L}], \qquad [at^2] = [\mathrm{L T^{-2}}][\mathrm{T^2}] = [\mathrm{L}].$$

Every term is a length, so the equation is **dimensionally consistent**.

For a proposed $v^2 = u^2 + 2as^2$: $[as^2] = [\mathrm{L T^{-2}}][\mathrm{L^2}] = [\mathrm{L^3 T^{-2}}]$, but $[v^2] = [\mathrm{L^2 T^{-2}}]$. The equation is **wrong**.

**What the check proves.**

- An equation that is dimensionally **inconsistent** is certainly wrong.
- An equation that is dimensionally **consistent** may still be wrong. $s = ut + at^2$ passes the test but has lost a factor $\tfrac12$. Dimensionless numbers are invisible to the check.

Use it as a fast filter: in a multiple-choice question, any option with the wrong dimensions can be struck off at once, and a derivation that ends with inconsistent dimensions contains an algebra slip.`,
      },
      {
        kind: "concept",
        id: "deriving-relations",
        title: "Deducing a relation by the method of dimensions",
        markdown: md`If we know which quantities a result depends on, dimensions often fix the form of the relation.

**Method.**

1. Assume the result is a product of powers: $Q = k\,A^a B^b C^c$, with $k$ a dimensionless constant.
2. Write the dimensional equation and equate the powers of M, L and T on both sides.
3. Solve the three equations for $a$, $b$, $c$.

**Example: the simple pendulum.** Suppose the period $T$ depends on the mass $m$ of the bob, the length $l$ and $g$:

$$T = k\,m^a l^b g^c \;\Rightarrow\; [\mathrm{M^0 L^0 T^1}] = [\mathrm{M}]^a [\mathrm{L}]^b [\mathrm{L T^{-2}}]^c = [\mathrm{M^a L^{b + c} T^{-2c}}].$$

Equating powers: M: $a = 0$; T: $-2c = 1$, so $c = -\tfrac12$; L: $b + c = 0$, so $b = \tfrac12$.

$$T = k\sqrt{\frac{l}{g}}.$$

The method shows that the period does **not** depend on the mass. Theory supplies $k = 2\pi$.

**Example: Stokes' law.** The viscous drag $F$ on a small sphere depends on the viscosity $\eta$, the radius $r$ and the speed $v$. With $F = k\,\eta^a r^b v^c$:

$$[\mathrm{M L T^{-2}}] = [\mathrm{M L^{-1} T^{-1}}]^a [\mathrm{L}]^b [\mathrm{L T^{-1}}]^c.$$

M: $a = 1$. T: $-a - c = -2$, so $c = 1$. L: $-a + b + c = 1$, so $b = 1$. Hence $F = k\,\eta r v$, and experiment gives $k = 6\pi$.

With three base quantities, we get three equations, so at most **three** unknown exponents can be found this way.`,
      },
      {
        kind: "example",
        id: "example-string-frequency",
        title: "Worked example: the frequency of a stretched string",
        problem: md`The frequency $f$ of vibration of a stretched string depends on its length $l$, the tension $F$ in it, and its mass per unit length $\mu$. Use dimensional analysis to find how $f$ depends on these quantities. By what factor does $f$ change if the tension is made four times as large?`,
        solution: md`Assume $f = k\,l^a F^b \mu^c$. The dimensions are $[f] = [\mathrm{T^{-1}}]$, $[l] = [\mathrm{L}]$, $[F] = [\mathrm{M L T^{-2}}]$, $[\mu] = [\mathrm{M L^{-1}}]$:

$$[\mathrm{M^0 L^0 T^{-1}}] = [\mathrm{L}]^a [\mathrm{M L T^{-2}}]^b [\mathrm{M L^{-1}}]^c = [\mathrm{M^{b + c} L^{a + b - c} T^{-2b}}].$$

**Equate powers:**

- T: $-2b = -1$, so $b = \tfrac12$.
- M: $b + c = 0$, so $c = -\tfrac12$.
- L: $a + b - c = 0$, so $a = -\tfrac12 - \tfrac12 = -1$.

$$f = \frac{k}{l}\sqrt{\frac{F}{\mu}}.$$

(The full theory gives $k = \tfrac12$ for the fundamental mode.)

**Four times the tension:** $f \propto \sqrt{F}$, so $f$ becomes $\sqrt{4} = 2$ times as large. This is why tightening a sitar or guitar string raises its pitch.`,
      },
      {
        kind: "concept",
        id: "converting-units",
        title: "Converting units with dimensions",
        markdown: md`A quantity $Q$ with dimensions $[\mathrm{M^a L^b T^c}]$ has the value $n_1$ in a system with base units $M_1$, $L_1$, $T_1$, and $n_2$ in a system with $M_2$, $L_2$, $T_2$. Since the quantity is the same,

$$n_1 [M_1^a L_1^b T_1^c] = n_2 [M_2^a L_2^b T_2^c] \quad\Rightarrow\quad n_2 = n_1 \left[\frac{M_1}{M_2}\right]^a \left[\frac{L_1}{L_2}\right]^b \left[\frac{T_1}{T_2}\right]^c.$$

**Example: the joule in ergs.** Energy has $a = 1$, $b = 2$, $c = -2$. From SI ($\text{kg}$, $\text{m}$, $\text{s}$) to CGS ($\text{g}$, $\text{cm}$, $\text{s}$):

$$n_2 = 1 \left[\frac{1\ \text{kg}}{1\ \text{g}}\right]^1 \left[\frac{1\ \text{m}}{1\ \text{cm}}\right]^2 \left[\frac{1\ \text{s}}{1\ \text{s}}\right]^{-2} = 10^3 \times 10^4 = 10^7.$$

So $1\ \text{J} = 10^7\ \text{erg}$. In the same way $1\ \text{N} = 10^5\ \text{dyn}$.

**New base quantities.** Nothing forces us to use M, L and T. If force $[F]$, velocity $[V]$ and time $[T]$ are chosen as base quantities, express the old base quantities in terms of them:

$$L = VT, \qquad M = \frac{F}{a} = \frac{F}{V/T} = FV^{-1}T.$$

Then energy becomes $[E] = [F][L] = [FVT]$ and momentum $[MV] = [FT]$.

The same idea gives **Planck units**: with $c$, $G$ and $h$ as base quantities, mass, length and time are $\sqrt{hc/G}$, $\sqrt{hG/c^3}$ and $\sqrt{hG/c^5}$.`,
      },
      {
        kind: "example",
        id: "example-new-system",
        title: "Worked example: a force in a new system of units",
        problem: md`A system of units uses $1\ \text{g}$ as the unit of mass, $1\ \text{km}$ as the unit of length and $1\ \text{h}$ as the unit of time. What is the numerical value of a force of $1\ \text{N}$ in this system?`,
        solution: md`Force has dimensions $[\mathrm{M L T^{-2}}]$, so $a = 1$, $b = 1$, $c = -2$. System 1 is SI; system 2 is the new one.

$$n_2 = 1 \left[\frac{1\ \text{kg}}{1\ \text{g}}\right]^1 \left[\frac{1\ \text{m}}{1\ \text{km}}\right]^1 \left[\frac{1\ \text{s}}{1\ \text{h}}\right]^{-2}.$$

Each ratio is a pure number: $\dfrac{1\ \text{kg}}{1\ \text{g}} = 10^3$, $\dfrac{1\ \text{m}}{1\ \text{km}} = 10^{-3}$, $\dfrac{1\ \text{s}}{1\ \text{h}} = \dfrac{1}{3600}$.

$$n_2 = 10^3 \times 10^{-3} \times (3600)^2 = 1.296 \times 10^{7}.$$

So $1\ \text{N} \approx 1.3 \times 10^7$ new units of force. The new unit of force ($1\ \text{g km h}^{-2}$) is tiny, so the number is large. Sanity check: the new unit is $10^{-3} \times 10^3 / 3600^2\ \text{N} \approx 7.7 \times 10^{-8}\ \text{N}$.`,
      },
      {
        kind: "check",
        id: "check-consistency",
        title: "Quick check",
        prompt: md`Here $s$ is a displacement, $u$ and $v$ are velocities, $a$ is an acceleration and $t$ is a time. Which equation is dimensionally consistent (even though it may not be physically correct)?`,
        options: [
          { id: "A", text: md`$v = u + at^2$` },
          { id: "B", text: md`$s = ut + at^2$` },
          { id: "C", text: md`$v^2 = u + 2as$` },
          { id: "D", text: md`$s = \dfrac{u}{t} + at$` },
        ],
        correctOptionId: "B",
        explanation: md`In B every term is a length: $[ut] = [\mathrm{L}]$ and $[at^2] = [\mathrm{L}]$. It is still physically wrong (the correct term is $\tfrac12 at^2$), which shows that a consistency check cannot detect numerical factors. In A, $[at^2] = [\mathrm{L}]$ is not a velocity; in C, $u$ is not a velocity squared; in D, $u/t$ is an acceleration and $at$ is a velocity, neither a length.`,
      },
      {
        kind: "concept",
        id: "limitations",
        title: "Limitations of dimensional analysis",
        markdown: md`The method is powerful but limited. It **cannot**:

1. **Find dimensionless constants.** The $2\pi$ in $T = 2\pi\sqrt{l/g}$ and the $6\pi$ in Stokes' law come from theory or experiment.
2. **Derive relations that are sums or differences** of terms, such as $s = ut + \tfrac12 at^2$. It assumes a single product of powers.
3. **Handle trigonometric, exponential or logarithmic dependence**, such as $y = A\sin\omega t$ or $N = N_0 e^{-\lambda t}$.
4. **Find more unknown exponents than there are base quantities.** In mechanics that is three. If the result depends on four quantities, the equations do not have a unique solution.
5. **Distinguish quantities with the same dimensions.** It cannot tell work from torque, or decide whether a quantity is a scalar or a vector.
6. **Decide which quantities matter.** If a relevant variable is left out (or an irrelevant one included), the result will be wrong or incomplete.

It can still check any equation, whatever its form, for dimensional consistency.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Principle of homogeneity: every term in a valid equation has the same dimensions.
- Inconsistent dimensions mean the equation is wrong; consistent dimensions do not prove it right.
- To derive a relation, assume $Q = k A^a B^b C^c$, equate powers of M, L, T and solve; this finds at most three exponents.
- Examples: $T = k\sqrt{l/g}$, $F = k\eta r v$, $f = \dfrac{k}{l}\sqrt{F/\mu}$.
- Conversion: $n_2 = n_1 [M_1/M_2]^a [L_1/L_2]^b [T_1/T_2]^c$; $1\ \text{J} = 10^7\ \text{erg}$, $1\ \text{N} = 10^5\ \text{dyn}$.
- With new base quantities, first express M, L and T in terms of them (e.g. $L = VT$, $M = FV^{-1}T$).
- The method cannot find dimensionless constants, sums, trigonometric or exponential forms, or distinguish quantities with equal dimensions.`,
      },
    ],
  },
  notes: md`## Dimensional analysis and its applications

### Principle of homogeneity
All terms added, subtracted or equated in a valid equation have the same dimensions.

### 1. Checking equations
- Dimensionally inconsistent $\Rightarrow$ certainly wrong.
- Dimensionally consistent $\Rightarrow$ possibly right; numerical factors are not tested.

### 2. Deriving relations
Assume $Q = k\,A^a B^b C^c$ ($k$ dimensionless), equate the powers of M, L and T, solve for $a$, $b$, $c$.

| Result | Depends on | Relation |
|---|---|---|
| Pendulum period | $l$, $g$ (not $m$) | $T = k\sqrt{l/g}$ |
| Viscous drag | $\eta$, $r$, $v$ | $F = k\eta r v$ |
| String frequency | $l$, $F$, $\mu$ | $f = \dfrac{k}{l}\sqrt{F/\mu}$ |
| Spring–mass period | $m$, $k_s$ | $T = C\sqrt{m/k_s}$ |
| Speed of sound | $p$, $\rho$ | $v = C\sqrt{p/\rho}$ |

### 3. Converting units
For a quantity of dimensions $[\mathrm{M^a L^b T^c}]$:

$$n_2 = n_1 \left[\frac{M_1}{M_2}\right]^a \left[\frac{L_1}{L_2}\right]^b \left[\frac{T_1}{T_2}\right]^c$$

- $1\ \text{J} = 10^7\ \text{erg}$, $1\ \text{N} = 10^5\ \text{dyn}$.
- A larger new unit gives a smaller number.

### 4. New base quantities
Express M, L, T in the new base quantities, then substitute.
- Force $F$, velocity $V$, time $T$: $L = VT$, $M = FV^{-1}T$.
- $c$, $G$, $h$: mass $\sqrt{hc/G}$, length $\sqrt{hG/c^3}$, time $\sqrt{hG/c^5}$.

### Limitations
- Cannot give dimensionless constants ($2\pi$, $6\pi$).
- Cannot derive sums of terms, or trigonometric, exponential or logarithmic forms.
- At most three unknown exponents in mechanics.
- Cannot distinguish quantities with the same dimensions (work and torque) or tell a vector from a scalar.

### Common mistakes
- Accepting an equation as correct because its dimensions match.
- Inverting the unit ratios in the conversion formula.
- Forgetting that a quantity may be independent of a variable: a zero exponent is a valid result.
- Leaving out a relevant variable when setting up the product of powers.`,
  practice: [
    {
      key: "units-and-measurements-dim-analysis-p1",
      subtopic: "checking-equations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which of the following equations is dimensionally **incorrect**? ($m$: mass, $k$: spring constant, $T$: surface tension in B and tension in C, $\theta$: angle of contact, $r$: radius, $\rho$: density, $g$: acceleration due to gravity, $\mu$: mass per unit length, $h$: height, $p$: pressure.)`,
      options: [
        { id: "A", text: md`Period of a spring–mass system: $t = 2\pi\sqrt{\dfrac{m}{k}}$` },
        { id: "B", text: md`Capillary rise: $h = \dfrac{2T\cos\theta}{r\rho g}$` },
        { id: "C", text: md`Wave speed on a string: $v = \sqrt{\dfrac{T}{\mu}}$` },
        { id: "D", text: md`Pressure below a liquid surface: $p = \dfrac{\rho g}{h}$` },
      ],
      correct: "D",
      hints: [
        md`Work out the dimensions of the right-hand side of each option and compare with the left.`,
        md`$[\rho g] = [\mathrm{M L^{-3}}][\mathrm{L T^{-2}}] = [\mathrm{M L^{-2} T^{-2}}]$. Does dividing it by $h$ give a pressure?`,
      ],
      solution: md`- **A:** $\left[\sqrt{m/k}\right] = \sqrt{[\mathrm{M}]/[\mathrm{M T^{-2}}]} = [\mathrm{T}]$. Consistent.
- **B:** $\left[\dfrac{T}{r\rho g}\right] = \dfrac{[\mathrm{M T^{-2}}]}{[\mathrm{L}][\mathrm{M L^{-2} T^{-2}}]} = [\mathrm{L}]$. Consistent ($\cos\theta$ is dimensionless).
- **C:** $\left[\sqrt{T/\mu}\right] = \sqrt{[\mathrm{M L T^{-2}}]/[\mathrm{M L^{-1}}]} = [\mathrm{L T^{-1}}]$. Consistent.
- **D:** $\left[\dfrac{\rho g}{h}\right] = [\mathrm{M L^{-3} T^{-2}}]$, but $[p] = [\mathrm{M L^{-1} T^{-2}}]$. **Inconsistent.** The correct relation is $p = h\rho g$.`,
      commonMistakes: [
        "Rejecting B because of the cosine: the cosine of an angle is a pure number and does not affect the dimensions.",
      ],
    },
    {
      key: "units-and-measurements-dim-analysis-p2",
      subtopic: "converting-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Using the dimensional formula of energy, how many ergs make one joule? (CGS units: gram, centimetre, second.)`,
      options: [
        { id: "A", text: md`$10^{5}$` },
        { id: "B", text: md`$10^{7}$` },
        { id: "C", text: md`$10^{-7}$` },
        { id: "D", text: md`$10^{3}$` },
      ],
      correct: "B",
      hints: [
        md`Energy has dimensions $[\mathrm{M L^2 T^{-2}}]$.`,
        md`$n_2 = 1 \times \left[\dfrac{\text{kg}}{\text{g}}\right]^1 \left[\dfrac{\text{m}}{\text{cm}}\right]^2$; the time unit is the same in both systems.`,
      ],
      solution: md`$$n_2 = 1 \times \left[\frac{1\ \text{kg}}{1\ \text{g}}\right]^1 \left[\frac{1\ \text{m}}{1\ \text{cm}}\right]^2 \left[\frac{1\ \text{s}}{1\ \text{s}}\right]^{-2} = 10^3 \times (10^2)^2 \times 1 = 10^7.$$

So $1\ \text{J} = 10^7\ \text{erg}$.`,
      commonMistakes: [
        md`Choosing A: forgetting to square the length ratio, which is the conversion for force ($1\ \text{N} = 10^5\ \text{dyn}$).`,
        "Choosing C: inverting the ratios. The erg is the smaller unit, so there are many ergs in a joule.",
      ],
    },
    {
      key: "units-and-measurements-dim-analysis-p3",
      subtopic: "converting-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`In a new system of units, the unit of mass is $10\ \text{kg}$, the unit of length is $1\ \text{km}$ and the unit of time is $1\ \text{min}$. What is the numerical value of an energy of $1\ \text{J}$ in this system?`,
      options: [
        { id: "A", text: md`$3.6 \times 10^{-4}$` },
        { id: "B", text: md`$2.78 \times 10^{3}$` },
        { id: "C", text: md`$2.78 \times 10^{-11}$` },
        { id: "D", text: md`$0.36$` },
      ],
      correct: "A",
      hints: [
        md`Use $n_2 = n_1 [M_1/M_2]^1 [L_1/L_2]^2 [T_1/T_2]^{-2}$ with SI as system 1.`,
        md`$M_1/M_2 = \tfrac{1}{10}$, $L_1/L_2 = 10^{-3}$, $T_1/T_2 = \tfrac{1}{60}$.`,
      ],
      solution: md`Energy has dimensions $[\mathrm{M L^2 T^{-2}}]$.

$$n_2 = 1 \times \left[\frac{1\ \text{kg}}{10\ \text{kg}}\right]^1 \left[\frac{1\ \text{m}}{1000\ \text{m}}\right]^2 \left[\frac{1\ \text{s}}{60\ \text{s}}\right]^{-2} = \frac{1}{10} \times 10^{-6} \times 3600 = 3.6 \times 10^{-4}.$$

Check: the new unit of energy is $10 \times (1000)^2 / 60^2 \approx 2778\ \text{J}$, so $1\ \text{J}$ is a small fraction of it.`,
      commonMistakes: [
        "Choosing B: inverting the ratios, which gives the size of the new unit in joules instead of the value of 1 J in new units.",
        md`Choosing C: using $+2$ instead of $-2$ for the power of time.`,
        "Choosing D: forgetting to square the length ratio.",
      ],
    },
    {
      key: "units-and-measurements-dim-analysis-p4",
      subtopic: "deriving-relations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 1,
      tolerance: 0.01,
      unit: "s",
      stem: md`The period $t$ of a mass $m$ oscillating on a spring of spring constant $k$ may depend on $m$, $k$ and the amplitude $A$ of the oscillation. Use dimensional analysis to find the form of this dependence. A mass of $0.20\ \text{kg}$ oscillating with an amplitude of $3.0\ \text{cm}$ has a period of $0.50\ \text{s}$. Find the period, in seconds, when a mass of $0.80\ \text{kg}$ oscillates on the same spring with an amplitude of $6.0\ \text{cm}$. Give your answer correct to two decimal places.`,
      hints: [
        md`Write $t = C\,m^a k^b A^c$ with $[k] = [\mathrm{M T^{-2}}]$ and $[A] = [\mathrm{L}]$, and equate the powers of M, L and T.`,
        md`Only $A$ contains L, so its exponent must be zero. Then $t \propto \sqrt{m/k}$.`,
      ],
      solution: md`Assume $t = C\,m^a k^b A^c$:

$$[\mathrm{M^0 L^0 T^1}] = [\mathrm{M}]^a [\mathrm{M T^{-2}}]^b [\mathrm{L}]^c = [\mathrm{M^{a + b} L^{c} T^{-2b}}].$$

- L: $c = 0$, so the period does not depend on the amplitude.
- T: $-2b = 1$, so $b = -\tfrac12$.
- M: $a + b = 0$, so $a = \tfrac12$.

$$t = C\sqrt{\frac{m}{k}}.$$

For the same spring, $t \propto \sqrt{m}$:

$$t_2 = 0.50 \times \sqrt{\frac{0.80}{0.20}} = 0.50 \times 2 = 1.00\ \text{s}.$$

Doubling the amplitude changes nothing.`,
      commonMistakes: [
        "Assuming the period grows with amplitude: dimensional analysis forces the exponent of A to be zero because nothing else carries a length.",
        md`Using $t \propto m$ instead of $\sqrt{m}$, which gives $2.00\ \text{s}$.`,
      ],
    },
    {
      key: "units-and-measurements-dim-analysis-p5",
      subtopic: "converting-units",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`Suppose the speed of light $c$, the gravitational constant $G$ and the Planck constant $h$ are chosen as the base quantities. Which combination has the dimensions of **mass**?`,
      options: [
        { id: "A", text: md`$\sqrt{\dfrac{hc}{G}}$` },
        { id: "B", text: md`$\sqrt{\dfrac{hG}{c^3}}$` },
        { id: "C", text: md`$\sqrt{\dfrac{hG}{c^5}}$` },
        { id: "D", text: md`$\sqrt{\dfrac{Gc}{h}}$` },
      ],
      correct: "A",
      hints: [
        md`Write $M = c^x G^y h^z$ with $[c] = [\mathrm{L T^{-1}}]$, $[G] = [\mathrm{M^{-1} L^3 T^{-2}}]$, $[h] = [\mathrm{M L^2 T^{-1}}]$.`,
        md`Equate powers: M: $-y + z = 1$; L: $x + 3y + 2z = 0$; T: $-x - 2y - z = 0$.`,
      ],
      solution: md`Let $[\mathrm{M}] = [c]^x [G]^y [h]^z$:

$$[\mathrm{M^1 L^0 T^0}] = [\mathrm{L T^{-1}}]^x [\mathrm{M^{-1} L^3 T^{-2}}]^y [\mathrm{M L^2 T^{-1}}]^z.$$

- M: $-y + z = 1$
- L: $x + 3y + 2z = 0$
- T: $-x - 2y - z = 0$

Adding the L and T equations: $y + z = 0$, so $z = -y$. With $-y + z = 1$: $z = \tfrac12$, $y = -\tfrac12$. Then $x = -2y - z = 1 - \tfrac12 = \tfrac12$.

$$[\mathrm{M}] = c^{1/2} G^{-1/2} h^{1/2} = \sqrt{\frac{hc}{G}}.$$

This is the Planck mass, about $5.5 \times 10^{-8}\ \text{kg}$. Option B is the Planck length and option C the Planck time.`,
      commonMistakes: [
        "Choosing B or C: these are the combinations for length and time.",
        md`Choosing D: the ratio inside the root is inverted; $\sqrt{Gc/h}$ has dimensions $[\mathrm{M^{-1} L T^{-1}}]$, not those of mass.`,
      ],
    },
  ],
};
