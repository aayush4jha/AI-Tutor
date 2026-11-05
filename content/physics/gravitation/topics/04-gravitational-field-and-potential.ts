import { md, type TopicContent } from "../../../types";

export const gravitationalFieldAndPotential: TopicContent = {
  slug: "gravitational-field-and-potential",
  name: "Gravitational field and potential",
  difficulty: 4,
  estimatedMinutes: 70,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "gravitational potential",
    jee_advanced: "Gravitational potential and field",
  },
  prerequisites: ["universal-law-of-gravitation", "acceleration-due-to-gravity"],
  subtopics: [
    { slug: "field-intensity", name: "Gravitational field intensity" },
    { slug: "potential", name: "Gravitational potential and its link to the field" },
    { slug: "shells-and-spheres", name: "Field and potential of shells and solid spheres" },
    { slug: "ring-and-axis", name: "Field and potential on the axis of a ring" },
  ],
  objectives: [
    "Define gravitational field intensity and potential, and calculate them for point masses by superposition.",
    "Derive V = −GM/r and use E = −dV/dr (or its components) to move between field and potential.",
    "Write the field and potential inside and outside a uniform spherical shell and a uniform solid sphere, and sketch their graphs.",
    "Calculate the field and potential on the axis of a uniform ring and find where the field is strongest.",
  ],
  misconceptions: [
    "Thinking zero field means zero potential: at the centre of a shell the field is zero but the potential is −GM/R.",
    "Adding potentials as vectors or adding fields as scalars: potential is a scalar (add with signs), field is a vector (add with directions).",
    "Expecting the potential to be zero at the centre of a solid sphere because the field is zero there: it is −3GM/(2R), the lowest value anywhere.",
    "Forgetting that gravitational potential is never positive: with zero at infinity, V is negative everywhere for an attracting mass.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{E} = \frac{\vec{F}}{m}, \qquad E = \frac{GM}{r^2}`, description: "Field intensity; for a point mass it points towards the mass" },
    { latex: String.raw`V = -\frac{GM}{r}`, description: "Potential of a point mass (zero at infinity)" },
    { latex: String.raw`E_r = -\frac{dV}{dr}, \qquad \vec{E} = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right)`, description: "Field from potential" },
    { latex: String.raw`V_{\text{in}} = -\frac{GM}{2R^3}\left(3R^2 - r^2\right)`, description: "Potential inside a uniform solid sphere" },
    { latex: String.raw`E_{\text{axis}} = \frac{GMx}{(R^2 + x^2)^{3/2}}, \qquad V_{\text{axis}} = -\frac{GM}{\sqrt{R^2 + x^2}}`, description: "Ring of radius R, at distance x along its axis" },
  ],
  lesson: {
    title: "Gravitational Field and Potential",
    overview: md`Instead of asking "what force does this mass exert on that one?", we can describe how a mass changes the space around it. The **field** tells you the force per kilogram at each point, and the **potential** tells you the energy per kilogram. The field is a vector and the potential is a scalar, and one can be found from the other. In this lesson you will define both, derive the potential of a point mass, work out the field and potential of shells, solid spheres and rings, and learn the trap that catches many students: zero field does not mean zero potential.`,
    sections: [
      {
        kind: "concept",
        id: "field-intensity",
        title: "Gravitational field intensity",
        markdown: md`The **gravitational field intensity** at a point is the force that would act on a unit mass placed there:

$$
\vec{E} = \frac{\vec{F}}{m}.
$$

Its unit is N/kg, which is the same as $\text{m/s}^2$: the field at a point **is** the acceleration of a freely falling body there. Near the Earth's surface, $E = g$.

For a point mass $M$, the field at distance $r$ has magnitude

$$
E = \frac{GM}{r^2},
$$

and points **towards** $M$. Because forces add as vectors, so do fields:

$$
\vec{E}_{\text{net}} = \vec{E}_1 + \vec{E}_2 + \dots
$$

**Symmetry helps.** At the midpoint between two equal masses, the two fields are equal and opposite, so $E = 0$. On the perpendicular bisector the components along the line joining the masses cancel and only the components along the bisector survive. At the centre of a ring, or of any arrangement of equal masses spaced evenly around a circle, the field is zero.`,
      },
      {
        kind: "concept",
        id: "potential",
        title: "Gravitational potential",
        markdown: md`The **gravitational potential** $V$ at a point is the work done by an external agent, per unit mass, in bringing a small test mass slowly (without changing its kinetic energy) from infinity to that point. We choose $V = 0$ at infinity.

**Derivation for a point mass.** Measure $x$ outwards from $M$. The field points towards $M$, so the external agent must hold the test mass back: it applies a force $+GMm/x^2$ (away from $M$) while $x$ decreases from $\infty$ to $r$. The work it does per unit mass is

$$
V(r) = \int_\infty^r \frac{GM}{x^2}\,dx = \left[-\frac{GM}{x}\right]_\infty^r = -\frac{GM}{r}.
$$

Equivalently, $V(r) = -\displaystyle\int_\infty^r E_x\,dx$ with $E_x = -GM/x^2$ (the minus sign because the field points inwards).

The potential is **negative**: gravity pulls the mass in, so the agent does negative work. $V$ increases (becomes less negative) as $r$ increases and reaches zero at infinity.

**Scalar superposition.** Potentials from several masses add as ordinary numbers, with their (negative) signs:

$$
V = -G\sum_i \frac{m_i}{r_i}.
$$

No directions are involved, which often makes potential easier to calculate than field.

**From potential to field.** The field points in the direction in which $V$ decreases fastest:

$$
E_r = -\frac{dV}{dr}, \qquad E_x = -\frac{\partial V}{\partial x},\ E_y = -\frac{\partial V}{\partial y},\ E_z = -\frac{\partial V}{\partial z}.
$$

Check: $-\dfrac{d}{dr}\left(-\dfrac{GM}{r}\right) = -\dfrac{GM}{r^2}$, a field of magnitude $GM/r^2$ pointing inwards (towards decreasing $r$). ✓ Conversely, $V_B - V_A = -\displaystyle\int_A^B \vec{E} \cdot d\vec{r}$.

**Zero field does not mean zero potential.** At the midpoint between two equal masses $M$ a distance $2d$ apart, the fields cancel but the potentials add: $V = -2GM/d$. The field depends on the **slope** of $V$; the value of $V$ itself can be anything.`,
      },
      {
        kind: "concept",
        id: "shells-and-spheres",
        title: "Shells and solid spheres",
        markdown: md`**Thin uniform shell** (mass $M$, radius $R$):

| Region | Field $E$ | Potential $V$ |
|---|---|---|
| Outside, $r \ge R$ | $\dfrac{GM}{r^2}$ | $-\dfrac{GM}{r}$ |
| Inside, $r < R$ | $0$ | $-\dfrac{GM}{R}$ (constant) |

Inside, the field is zero, so $V$ cannot change: it keeps its surface value everywhere inside.

**Uniform solid sphere** (mass $M$, radius $R$). Outside it acts like a point mass. Inside, only the mass $Mr^3/R^3$ within radius $r$ contributes to the field:

$$
E_{\text{in}} = \frac{GM}{R^3}\,r.
$$

For the potential inside, start from the surface value $-GM/R$. Moving inwards from $R$ to $r$ you move **along** the inward field, so the potential drops by $\displaystyle\int_r^R E\,dr'$:

$$
V(r) = V(R) - \int_r^R \frac{GM r'}{R^3}\,dr' = -\frac{GM}{R} - \frac{GM}{R^3}\cdot\frac{R^2 - r^2}{2} = -\frac{GM}{2R^3}\left(3R^2 - r^2\right).
$$

At the centre,

$$
V_{\text{centre}} = -\frac{3GM}{2R} = \frac32\,V_{\text{surface}}.
$$

The field is zero at the centre and greatest at the surface; the potential is lowest (most negative) at the centre and rises steadily outwards, approaching zero at infinity.`,
        plot: {
          title: "Potential of a uniform solid sphere, in units of GM/R",
          xLabel: "r / R",
          yLabel: "V / (GM/R)",
          xDomain: [0, 4],
          yDomain: [-1.6, 0],
          series: [
            { label: "inside: −(3 − r²/R²)/2", expr: "-(3 - x^2)/2", from: 0, to: 1 },
            { label: "outside: −R/r", expr: "-1/x", from: 1, to: 4 },
          ],
          annotations: [
            { x: 0, y: -1.5, text: "−1.5 at the centre" },
            { x: 1, y: -1, text: "−1 at the surface" },
          ],
        },
      },
      {
        kind: "concept",
        id: "ring-axis",
        title: "On the axis of a ring",
        markdown: md`Take a thin uniform ring of mass $M$ and radius $R$, and a point $P$ on its axis at distance $x$ from the centre. Every element of the ring is the same distance $\sqrt{R^2 + x^2}$ from $P$.

**Potential.** Being a scalar, it is simply

$$
V = -\frac{GM}{\sqrt{R^2 + x^2}}.
$$

**Field.** Each element $dm$ gives a field $G\,dm/(R^2 + x^2)$ directed towards that element. The components perpendicular to the axis cancel in pairs from opposite sides of the ring; the components along the axis add, each carrying a factor $\cos\theta = x/\sqrt{R^2 + x^2}$:

$$
E = \frac{GMx}{(R^2 + x^2)^{3/2}},
$$

directed along the axis towards the ring's centre. You can confirm this with $E = -dV/dx$.

**Where is it strongest?** $E = 0$ at the centre ($x = 0$) and $E \to 0$ far away, so there is a maximum in between. Setting $dE/dx = 0$:

$$
(R^2 + x^2) - 3x^2 = 0 \;\Rightarrow\; x = \frac{R}{\sqrt2}, \qquad E_{\max} = \frac{2GM}{3\sqrt3\,R^2}.
$$

Far from the ring ($x \gg R$), $E \approx GM/x^2$: from a distance the ring looks like a point mass.`,
      },
      {
        kind: "example",
        id: "example-ring",
        title: "Worked example: field and potential of a ring",
        problem: md`A thin uniform ring has mass $M$ and radius $R$. Find the gravitational field and potential (a) at its centre and (b) at a point on its axis at a distance $\sqrt3\,R$ from the centre.`,
        solution: md`**(a) Centre ($x = 0$).** Every element is at distance $R$:

$$V = -\frac{GM}{R}, \qquad E = \frac{GM \cdot 0}{R^3} = 0.$$

Elements on opposite sides pull equally in opposite directions, so the field vanishes, yet the potential is not zero.

**(b) On the axis at $x = \sqrt3\,R$.** The distance to every element is $\sqrt{R^2 + 3R^2} = 2R$.

$$V = -\frac{GM}{2R}.$$

$$E = \frac{GM(\sqrt3\,R)}{(2R)^3} = \frac{\sqrt3\,GM}{8R^2} \approx 0.217\,\frac{GM}{R^2},$$

directed along the axis towards the centre of the ring.

**Answer:** at the centre $E = 0$, $V = -GM/R$; at $x = \sqrt3\,R$, $E = \dfrac{\sqrt3\,GM}{8R^2}$ towards the ring and $V = -\dfrac{GM}{2R}$.`,
      },
      {
        kind: "example",
        id: "example-earth-centre",
        title: "Worked example: potential at the Earth's centre",
        problem: md`Treat the Earth as a uniform sphere with $R = 6.4 \times 10^6\ \text{m}$ and surface gravity $g = 9.8\ \text{m/s}^2$. Find the gravitational potential (a) at the surface and (b) at the centre. (c) How much work is needed to lift a $1\ \text{kg}$ mass slowly from the centre to the surface through a narrow shaft?`,
        solution: md`Use $GM = gR^2$, so $\dfrac{GM}{R} = gR = 9.8 \times 6.4 \times 10^6 = 6.272 \times 10^7\ \text{J/kg}$.

**(a)** $V_s = -\dfrac{GM}{R} = -6.27 \times 10^7\ \text{J/kg}$.

**(b)** $V_c = -\dfrac{3GM}{2R} = -1.5 \times 6.272 \times 10^7 = -9.41 \times 10^7\ \text{J/kg}$.

**(c)** Work per kilogram $= V_s - V_c = \dfrac{GM}{2R} = \dfrac{gR}{2} = 3.14 \times 10^7\ \text{J}$.

So lifting $1\ \text{kg}$ from the centre to the surface takes about $3.1 \times 10^7\ \text{J}$, and the potential is lowest at the centre even though the field there is zero.`,
      },
      {
        kind: "check",
        id: "check-shell-centre",
        title: "Quick check",
        prompt: md`A thin uniform spherical shell has mass $M$ and radius $R$. At its centre, the gravitational field $E$ and potential $V$ are:`,
        options: [
          { id: "A", text: md`$E = 0$, $V = 0$` },
          { id: "B", text: md`$E = 0$, $V = -\dfrac{GM}{R}$` },
          { id: "C", text: md`$E = \dfrac{GM}{R^2}$, $V = -\dfrac{GM}{R}$` },
          { id: "D", text: md`$E = \dfrac{GM}{R^2}$, $V = 0$` },
        ],
        correctOptionId: "B",
        explanation: md`Inside a uniform shell the field is zero (shell theorem), so the potential does not change anywhere inside: it equals its surface value $-GM/R$. Zero field means constant potential, not zero potential. Equivalently, every bit of the shell is at distance $R$ from the centre, so $V = -GM/R$ by scalar addition.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Field $\vec{E} = \vec{F}/m$ (N/kg $=$ m/s², a vector); point mass $E = GM/r^2$ towards the mass.
- Potential $V$: work per unit mass to bring a test mass from infinity; point mass $V = -GM/r$; a scalar, always negative, zero at infinity.
- $E_r = -dV/dr$; components $E_x = -\partial V/\partial x$, and so on; $V_B - V_A = -\int_A^B \vec{E}\cdot d\vec{r}$.
- Shell: $E = 0$ and $V = -GM/R$ inside; point mass outside.
- Solid sphere: $E = GMr/R^3$ inside; $V = -\dfrac{GM}{2R^3}(3R^2 - r^2)$ inside; $V_{\text{centre}} = \tfrac32 V_{\text{surface}}$.
- Ring on axis: $V = -\dfrac{GM}{\sqrt{R^2 + x^2}}$, $E = \dfrac{GMx}{(R^2 + x^2)^{3/2}}$, maximum $\dfrac{2GM}{3\sqrt3 R^2}$ at $x = R/\sqrt2$.
- Zero field does **not** mean zero potential.`,
      },
    ],
  },
  notes: md`## Gravitational field and potential

### Field intensity
$$\vec{E} = \frac{\vec{F}}{m}, \qquad E_{\text{point}} = \frac{GM}{r^2}\ \text{(towards } M)$$
- Unit N/kg $=$ m/s²; equals the free-fall acceleration.
- Vector superposition: $\vec{E} = \sum \vec{E}_i$.

### Potential
Work per unit mass done by an external agent to bring a test mass slowly from infinity:
$$V = -\frac{GM}{r}, \qquad V = -G\sum_i \frac{m_i}{r_i}$$
- Scalar; negative; zero at infinity. Unit J/kg.
- Potential difference: $V_B - V_A = -\displaystyle\int_A^B \vec{E}\cdot d\vec{r}$.

### Field from potential
$$E_r = -\frac{dV}{dr}, \qquad E_x = -\frac{\partial V}{\partial x},\ E_y = -\frac{\partial V}{\partial y},\ E_z = -\frac{\partial V}{\partial z}$$
The field points towards decreasing potential. Where $E = 0$, $V$ is constant, not necessarily zero.

### Standard results

| Body | $E$ | $V$ |
|---|---|---|
| Shell, outside ($r \ge R$) | $GM/r^2$ | $-GM/r$ |
| Shell, inside | $0$ | $-GM/R$ |
| Solid sphere, outside | $GM/r^2$ | $-GM/r$ |
| Solid sphere, inside | $GMr/R^3$ | $-\dfrac{GM}{2R^3}(3R^2 - r^2)$ |
| Ring, axis at distance $x$ | $\dfrac{GMx}{(R^2 + x^2)^{3/2}}$ | $-\dfrac{GM}{\sqrt{R^2 + x^2}}$ |
| Ring, centre | $0$ | $-GM/R$ |

- Solid sphere: $V_{\text{centre}} = -\dfrac{3GM}{2R} = 1.5\,V_{\text{surface}}$; $E$ is greatest at the surface.
- Ring: $E_{\max} = \dfrac{2GM}{3\sqrt3\,R^2}$ at $x = R/\sqrt2$.

### Graphs
- Solid sphere $E$–$r$: rises linearly to the surface, then falls as $1/r^2$.
- Solid sphere $V$–$r$: parabola from $-1.5\,GM/R$ at the centre to $-GM/R$ at the surface, then $-GM/r$ up towards zero.
- Shell $V$–$r$: flat inside, $-GM/r$ outside.

### Common mistakes
- Treating zero field as zero potential.
- Adding potentials as vectors, or fields without directions.
- Dropping the minus sign in $V$ or in $E = -dV/dr$.
- Using $GMr/R^3$ outside the sphere or $GM/r^2$ inside it.`,
  practice: [
    {
      key: "gravitation-field-p1",
      subtopic: "field-intensity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Two point masses, each of mass $m$, are fixed at $(-a, 0)$ and $(a, 0)$. What is the gravitational field at the point $(0, a)$?`,
      options: [
        { id: "A", text: md`$\dfrac{Gm}{\sqrt2\,a^2}$, directed towards the origin` },
        { id: "B", text: md`$\dfrac{\sqrt2\,Gm}{a^2}$, directed towards the origin` },
        { id: "C", text: "Zero, by symmetry" },
        { id: "D", text: md`$\dfrac{Gm}{a^2}$, directed towards the origin` },
      ],
      correct: "A",
      hints: [
        md`Each mass is at distance $\sqrt2\,a$ from $(0, a)$. What is the magnitude of each field?`,
        md`The $x$-components cancel; each $y$-component is $E_1\cos45^\circ$.`,
      ],
      solution: md`Distance from each mass to $(0, a)$: $\sqrt{a^2 + a^2} = \sqrt2\,a$. So each field has magnitude

$$E_1 = \frac{Gm}{2a^2},$$

directed towards its mass, at $45^\circ$ below the horizontal. The $x$-components cancel by symmetry, and the $y$-components (both towards $-y$) add:

$$E = 2E_1\cos45^\circ = 2 \cdot \frac{Gm}{2a^2} \cdot \frac{1}{\sqrt2} = \frac{Gm}{\sqrt2\,a^2},$$

directed along $-\hat{j}$, towards the origin.`,
      commonMistakes: [
        md`Using distance $a$ instead of $\sqrt2\,a$, which gives $\dfrac{\sqrt2\,Gm}{a^2}$.`,
        "Assuming the fields cancel completely, as they would at the midpoint (0, 0).",
        md`Adding magnitudes without resolving: $2 \times \dfrac{Gm}{2a^2} = \dfrac{Gm}{a^2}$.`,
      ],
    },
    {
      key: "gravitation-field-p2",
      subtopic: "potential",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`In a certain region the gravitational potential is $V = (2x^2 + 3y)\ \text{J/kg}$, with $x$ and $y$ in metres. What is the magnitude of the gravitational field at the point $(1\ \text{m}, 2\ \text{m})$?`,
      options: [
        { id: "A", text: md`$5\ \text{N/kg}$` },
        { id: "B", text: md`$7\ \text{N/kg}$` },
        { id: "C", text: md`$8\ \text{N/kg}$` },
        { id: "D", text: md`$\sqrt{13}\ \text{N/kg}$` },
      ],
      correct: "A",
      hints: [
        md`Use $E_x = -\dfrac{\partial V}{\partial x}$ and $E_y = -\dfrac{\partial V}{\partial y}$.`,
        md`$E_x = -4x$ and $E_y = -3$; evaluate at $x = 1$ and combine as perpendicular components.`,
      ],
      solution: md`$$E_x = -\frac{\partial V}{\partial x} = -4x = -4\ \text{N/kg}, \qquad E_y = -\frac{\partial V}{\partial y} = -3\ \text{N/kg}.$$

$$|\vec{E}| = \sqrt{4^2 + 3^2} = 5\ \text{N/kg}.$$`,
      commonMistakes: [
        "Adding the components as scalars (7 N/kg).",
        md`Reporting the value of the potential, $V(1, 2) = 8\ \text{J/kg}$, as the field.`,
        md`Differentiating $2x^2$ as $2x$, which gives $\sqrt{13}\ \text{N/kg}$.`,
      ],
    },
    {
      key: "gravitation-field-p3",
      subtopic: "shells-and-spheres",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 7.92,
      tolerance: 0.04,
      unit: "km/s",
      stem: md`Imagine a narrow straight tunnel drilled through the centre of the Earth, which you may treat as a uniform sphere of radius $6400\ \text{km}$ with $g = 9.8\ \text{m/s}^2$ at the surface. A stone is released from rest at the mouth of the tunnel. Ignoring air resistance and the Earth's rotation, find its speed as it passes the centre, in km/s, correct to two decimal places.`,
      hints: [
        md`Energy conservation: the kinetic energy gained per kilogram equals the drop in potential, $V_{\text{surface}} - V_{\text{centre}}$.`,
        md`$V_s = -\dfrac{GM}{R}$ and $V_c = -\dfrac{3GM}{2R}$, so the drop is $\dfrac{GM}{2R} = \dfrac{gR}{2}$.`,
      ],
      solution: md`Energy per unit mass is conserved:

$$\tfrac12 v^2 = V_s - V_c = -\frac{GM}{R} + \frac{3GM}{2R} = \frac{GM}{2R}.$$

With $GM = gR^2$:

$$v^2 = \frac{GM}{R} = gR = 9.8 \times 6.4 \times 10^6 = 6.272 \times 10^7\ \text{m}^2/\text{s}^2,$$

$$v = 7.92 \times 10^3\ \text{m/s} = 7.92\ \text{km/s}.$$

This is the same as the speed of a satellite skimming the Earth's surface.`,
      commonMistakes: [
        md`Using $v = \sqrt{2gR}$ (as if $g$ stayed constant all the way down): $11.2\ \text{km/s}$.`,
        md`Assuming the potential at the centre is zero because the field there is zero.`,
      ],
    },
    {
      key: "gravitation-field-p4",
      subtopic: "ring-and-axis",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A thin uniform ring of mass $M$ and radius $R$ lies in a plane. Along its axis, at what distance $x$ from the centre is the gravitational field strongest, and what is the maximum field?`,
      options: [
        { id: "A", text: md`$x = \dfrac{R}{\sqrt2}$, $\ E_{\max} = \dfrac{2GM}{3\sqrt3\,R^2}$` },
        { id: "B", text: md`$x = R$, $\ E_{\max} = \dfrac{GM}{2\sqrt2\,R^2}$` },
        { id: "C", text: md`$x = \sqrt2\,R$, $\ E_{\max} = \dfrac{\sqrt2\,GM}{3\sqrt3\,R^2}$` },
        { id: "D", text: md`$x = 0$, $\ E_{\max} = \dfrac{GM}{R^2}$` },
      ],
      correct: "A",
      hints: [
        md`On the axis, $E(x) = \dfrac{GMx}{(R^2 + x^2)^{3/2}}$. It is zero at $x = 0$ and tends to zero far away.`,
        md`Differentiate: $\dfrac{dE}{dx} \propto (R^2 + x^2) - 3x^2$. Set this to zero.`,
      ],
      solution: md`$$E(x) = \frac{GMx}{(R^2 + x^2)^{3/2}}.$$

$$\frac{dE}{dx} = GM\,\frac{(R^2 + x^2)^{3/2} - x \cdot \tfrac32 (R^2 + x^2)^{1/2}(2x)}{(R^2 + x^2)^3} = GM\,\frac{R^2 - 2x^2}{(R^2 + x^2)^{5/2}}.$$

This vanishes at $x = R/\sqrt2$. There $R^2 + x^2 = \tfrac32 R^2$, so

$$E_{\max} = \frac{GM \cdot R/\sqrt2}{\left(\tfrac32 R^2\right)^{3/2}} = \frac{GM}{\sqrt2\,R^2} \cdot \frac{2\sqrt2}{3\sqrt3} = \frac{2GM}{3\sqrt3\,R^2} \approx 0.385\,\frac{GM}{R^2}.$$`,
      commonMistakes: [
        md`Option B gives the correct field at $x = R$ (about $0.354\,GM/R^2$), but that is not the maximum.`,
        md`Option C gives the correct field at $x = \sqrt2\,R$, a slip in solving $x^2 = R^2/2$.`,
        "Option D ignores the cancellation of fields at the centre, where E is actually zero.",
      ],
    },
    {
      key: "gravitation-field-p5",
      subtopic: "shells-and-spheres",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      answer: 44,
      unit: "J/kg",
      stem: md`The gravitational potential at the centre of a uniform solid sphere is $-48\ \text{J/kg}$. Find the magnitude of the gravitational potential, in J/kg, at a point inside the sphere midway between its centre and its surface.`,
      hints: [
        md`First find $GM/R$ from $V_{\text{centre}} = -\dfrac{3GM}{2R}$.`,
        md`Then use $V(r) = -\dfrac{GM}{2R^3}(3R^2 - r^2)$ with $r = R/2$.`,
      ],
      solution: md`From $V_c = -\dfrac{3GM}{2R} = -48$, we get $\dfrac{GM}{R} = 32\ \text{J/kg}$.

At $r = R/2$:

$$V = -\frac{GM}{2R^3}\left(3R^2 - \frac{R^2}{4}\right) = -\frac{GM}{R} \cdot \frac{1}{2} \cdot \frac{11}{4} = -32 \times \frac{11}{8} = -44\ \text{J/kg}.$$

The magnitude is $44\ \text{J/kg}$, between the centre value ($-48$) and the surface value ($-32$).`,
      commonMistakes: [
        md`Assuming $V$ varies linearly inside, giving $-40\ \text{J/kg}$: it varies as $r^2$.`,
        md`Using the outside formula $-GM/r$ at $r = R/2$, giving $-64\ \text{J/kg}$.`,
      ],
    },
  ],
};
