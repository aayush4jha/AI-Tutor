import { md, type TopicContent } from "../../../types";

export const gravitationalPotentialEnergy: TopicContent = {
  slug: "gravitational-potential-energy",
  name: "Gravitational potential energy",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Gravitational potential energy",
    jee_advanced: "(implied by) Gravitational potential and field",
  },
  prerequisites: ["gravitational-field-and-potential"],
  subtopics: [
    { slug: "two-body", name: "Potential energy of two masses" },
    { slug: "system-of-particles", name: "Potential energy of a system of particles" },
    { slug: "near-surface", name: "Change in potential energy and the mgh limit" },
    { slug: "energy-conservation", name: "Energy conservation under gravity" },
  ],
  objectives: [
    "Derive U = −GMm/r from the work done in bringing a mass from infinity, and explain the meaning of its negative sign.",
    "Calculate the potential energy of a system of particles by summing over every pair, and the work needed to assemble or separate it.",
    "Show that the change in potential energy reduces to mgh for heights much smaller than R, and calculate it exactly for larger heights.",
    "Apply conservation of mechanical energy with U = −GMm/r to find speeds and maximum heights far from the surface.",
  ],
  misconceptions: [
    "Using mgh for large heights: mgh assumes constant g and overestimates the change in potential energy once h is comparable to R.",
    "Thinking a negative potential energy means something is wrong: with the zero at infinity, every bound configuration has U < 0.",
    "Counting each pair twice (or missing some pairs) in a system: n particles have n(n − 1)/2 pairs, each counted once.",
    "Confusing potential energy U (in joules, for a pair of masses) with potential V (in J/kg, a property of a point in a field): U = mV.",
  ],
  keyFormulas: [
    { latex: String.raw`U = -\frac{GMm}{r}`, description: "Potential energy of two point masses (zero at infinite separation)" },
    { latex: String.raw`U = mV`, description: "Potential energy of a mass m placed where the potential is V" },
    { latex: String.raw`U_{\text{system}} = -G\sum_{i<j}\frac{m_i m_j}{r_{ij}}`, description: "System of particles: sum over every pair once" },
    { latex: String.raw`\Delta U = \frac{GMmh}{R(R + h)} = \frac{mgh}{1 + h/R}`, description: "Raising m from the surface to height h (exact)" },
    { latex: String.raw`\tfrac12 mv_1^2 - \frac{GMm}{r_1} = \tfrac12 mv_2^2 - \frac{GMm}{r_2}`, description: "Conservation of mechanical energy under gravity" },
  ],
  lesson: {
    title: "Gravitational Potential Energy",
    overview: md`Close to the ground, lifting a body through a height $h$ stores energy $mgh$. That formula quietly assumes $g$ is constant, which fails for rockets and satellites. In this lesson you will build the general expression $U = -GMm/r$, understand why it is negative, extend it to systems of several particles, recover $mgh$ as a special case, and use energy conservation to handle motion that carries a body far from the Earth.`,
    sections: [
      {
        kind: "concept",
        id: "definition",
        title: "Potential energy of two masses",
        markdown: md`Gravity is a **conservative** force: the work it does between two points does not depend on the path. So we can define a potential energy $U$ whose decrease equals the work done by gravity.

**Choosing the zero.** Gravity becomes negligible at very large separations, so the natural choice is $U = 0$ when the masses are infinitely far apart.

**Derivation.** Bring mass $m$ slowly from infinity to a distance $r$ from mass $M$, along a line with $x$ measured outwards from $M$. The external agent must hold the mass back with a force $+GMm/x^2$ (directed away from $M$) while $x$ decreases from $\infty$ to $r$. The work it does is

$$
U(r) = \int_\infty^r \frac{GMm}{x^2}\,dx = \left[-\frac{GMm}{x}\right]_\infty^r = -\frac{GMm}{r}.
$$

The agent's force points outwards while the mass moves inwards, so its work is negative. The result:

$$
U = -\frac{GMm}{r}.
$$

**What the minus sign means.** As the masses come together gravity does positive work, so $U$ falls below its value at infinity, which is zero. A negative $U$ means the pair is **bound**: you must supply $+GMm/r$ of energy to pull them apart to infinity.

**Links to the other quantities.**

- $U = mV$, where $V = -GM/r$ is the potential of $M$ at the position of $m$.
- The force is $F_r = -\dfrac{dU}{dr} = -\dfrac{GMm}{r^2}$: negative means attractive (towards decreasing $r$).
- $U$ belongs to the **pair**, not to either mass alone.`,
      },
      {
        kind: "concept",
        id: "system-of-particles",
        title: "Systems of several particles",
        markdown: md`The potential energy of a system equals the work needed to assemble it, bringing the particles in one at a time from infinity. Bringing in the first costs nothing; the second interacts with the first; the third with the first two; and so on. The result is a sum over **every pair, counted once**:

$$
U = -G\sum_{i<j}\frac{m_i m_j}{r_{ij}}.
$$

$n$ particles have $\dfrac{n(n - 1)}{2}$ pairs: 3 for a triangle, 6 for a square (four sides and two diagonals).

**Examples.**

- Three masses $m$ at the corners of an equilateral triangle of side $a$: three pairs, each at distance $a$:
$$U = -\frac{3Gm^2}{a}.$$
- Four masses $m$ at the corners of a square of side $a$: four sides and two diagonals of length $\sqrt2\,a$:
$$U = -\frac{Gm^2}{a}\left(4 + \frac{2}{\sqrt2}\right) = -\left(4 + \sqrt2\right)\frac{Gm^2}{a}.$$

**Work to change a configuration.** The minimum work an external agent must do (moving things slowly, so no kinetic energy is left over) is

$$
W = U_{\text{final}} - U_{\text{initial}}.
$$

To separate the particles completely, $U_{\text{final}} = 0$, so $W = -U_{\text{initial}}$: this is the system's **binding energy**.`,
      },
      {
        kind: "concept",
        id: "mgh-limit",
        title: "Raising a body: where mgh comes from",
        markdown: md`Lift a mass $m$ from the Earth's surface ($r = R$) to height $h$ ($r = R + h$). The exact change in potential energy is

$$
\Delta U = \left(-\frac{GMm}{R + h}\right) - \left(-\frac{GMm}{R}\right) = GMm\left(\frac1R - \frac{1}{R + h}\right) = \frac{GMm\,h}{R(R + h)}.
$$

Using $GM = gR^2$:

$$
\Delta U = \frac{mgh}{1 + h/R}.
$$

**The familiar limit.** If $h \ll R$, the denominator is almost $1$ and $\Delta U \approx mgh$. So $mgh$ is not wrong; it is the small-height approximation of the exact result.

**When it fails.** The table shows the exact value as a fraction of $mgh$:

| Height $h$ | Exact $\Delta U$ | Exact $\div\ mgh$ |
|---|---|---|
| $R/100$ ($64\ \text{km}$) | $mgh/1.01$ | $0.99$ |
| $R/4$ | $mgR/5$ | $0.80$ |
| $R$ | $mgR/2$ | $0.50$ |
| $\to \infty$ | $\to mgR$ | $\to 0$ |

Because $g$ weakens with height, $mgh$ always **overestimates** the energy needed. Even lifting a body to infinity costs only $mgR = GMm/R$.

**Energy conservation.** With no forces other than gravity,

$$
\tfrac12 mv_1^2 - \frac{GMm}{r_1} = \tfrac12 mv_2^2 - \frac{GMm}{r_2}.
$$

This replaces $v^2 = u^2 - 2gh$ whenever the height is not small.`,
      },
      {
        kind: "example",
        id: "example-lift-satellite",
        title: "Worked example: lifting a satellite",
        problem: md`A $100\ \text{kg}$ instrument package is to be raised from the Earth's surface to a height equal to the Earth's radius. Take $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$. Find the increase in its gravitational potential energy, and compare it with $mgh$.`,
        solution: md`The final distance from the centre is $2R$.

$$\Delta U = GMm\left(\frac1R - \frac{1}{2R}\right) = \frac{GMm}{2R} = \frac{mgR}{2},$$

using $GM = gR^2$. Numerically,

$$\Delta U = \frac{100 \times 9.8 \times 6.4 \times 10^6}{2} = 3.14 \times 10^9\ \text{J}.$$

The naive estimate is $mgh = mgR = 6.27 \times 10^9\ \text{J}$, twice the true value.

**Answer:** $\Delta U \approx 3.1 \times 10^9\ \text{J}$. Using $mgh$ would double the energy budget, because $g$ falls to $g/4$ by the time the package reaches $h = R$.`,
      },
      {
        kind: "example",
        id: "example-triangle",
        title: "Worked example: pulling a triangle apart",
        problem: md`Three identical $100\ \text{kg}$ spheres (treat them as point masses) sit at the corners of an equilateral triangle of side $1.0\ \text{m}$. Take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$. Find (a) the potential energy of the system and (b) the minimum work needed to slowly increase the side of the triangle to $2.0\ \text{m}$.`,
        solution: md`**(a)** Three pairs, each separated by $a = 1.0\ \text{m}$:

$$U_1 = -\frac{3Gm^2}{a} = -\frac{3 \times 6.67 \times 10^{-11} \times 10^4}{1.0} = -2.0 \times 10^{-6}\ \text{J}.$$

**(b)** With side $2a$, $U_2 = -\dfrac{3Gm^2}{2a} = -1.0 \times 10^{-6}\ \text{J}$. The minimum work is

$$W = U_2 - U_1 = -1.0 \times 10^{-6} - (-2.0 \times 10^{-6}) = 1.0 \times 10^{-6}\ \text{J}.$$

**Answer:** (a) $-2.0 \times 10^{-6}\ \text{J}$; (b) $1.0 \times 10^{-6}\ \text{J}$. Doubling every distance halves $|U|$, so half the binding energy must be supplied.`,
      },
      {
        kind: "check",
        id: "check-height-r",
        title: "Quick check",
        prompt: md`A body of mass $m$ is raised from the Earth's surface to a height equal to the Earth's radius $R$. The increase in its gravitational potential energy is:`,
        options: [
          { id: "A", text: md`$mgR$` },
          { id: "B", text: md`$\dfrac{mgR}{2}$` },
          { id: "C", text: md`$2mgR$` },
          { id: "D", text: md`$\dfrac{mgR}{4}$` },
        ],
        correctOptionId: "B",
        explanation: md`$\Delta U = \dfrac{mgh}{1 + h/R}$ with $h = R$ gives $\dfrac{mgR}{2}$. The answer $mgR$ comes from $mgh$, which assumes $g$ stays constant; in fact $g$ falls to a quarter of its surface value at $h = R$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $U = -\dfrac{GMm}{r}$, zero at infinite separation; negative means bound.
- $U = mV$; $F_r = -dU/dr$; $U$ belongs to the pair.
- Systems: $U = -G\sum_{i<j} m_im_j/r_{ij}$, each pair once; $n(n - 1)/2$ pairs.
- Minimum work to change a configuration $= U_f - U_i$; to separate completely $= -U_i$.
- Raising through $h$: $\Delta U = \dfrac{mgh}{1 + h/R}$, which becomes $mgh$ only for $h \ll R$; $mgR/2$ for $h = R$; at most $mgR$.
- Far from the surface use $\tfrac12 mv^2 - GMm/r = \text{constant}$, not $v^2 = u^2 - 2gh$.`,
      },
    ],
  },
  notes: md`## Gravitational potential energy

### Two point masses
$$U = -\frac{GMm}{r}$$
- Zero at infinite separation; negative for any finite $r$ (bound system).
- Equals the work done by an external agent bringing $m$ slowly from infinity.
- $U = mV$ with $V = -GM/r$; $F_r = -dU/dr = -GMm/r^2$ (attractive).
- Units: joules. (Potential $V$ is in J/kg.)

### System of particles
$$U = -G\sum_{i<j}\frac{m_i m_j}{r_{ij}}$$
- Count each pair once: $n(n - 1)/2$ pairs.
- Equilateral triangle, three masses $m$, side $a$: $U = -3Gm^2/a$.
- Square, four masses $m$, side $a$: $U = -(4 + \sqrt2)\,Gm^2/a$.
- Minimum work to change the configuration: $W = U_f - U_i$. To separate completely: $W = -U_i$ (binding energy).

### Mass near a planet
Point mass $m$ at distance $r$ from the centre of a sphere of mass $M$ (outside it): $U = -GMm/r$.

Raising from the surface to height $h$:
$$\Delta U = \frac{GMmh}{R(R + h)} = \frac{mgh}{1 + h/R}$$
- $h \ll R$: $\Delta U \approx mgh$.
- $h = R$: $\Delta U = mgR/2$.
- $h \to \infty$: $\Delta U \to mgR = GMm/R$.
- $mgh$ always overestimates, because $g$ decreases with height.

### Energy conservation
$$\tfrac12 mv_1^2 - \frac{GMm}{r_1} = \tfrac12 mv_2^2 - \frac{GMm}{r_2}$$
Projected vertically from the surface with speed $v$ ($v$ below the escape speed), the maximum height is
$$h = \frac{v^2 R}{2gR - v^2},$$
which reduces to $v^2/(2g)$ when $v^2 \ll 2gR$.

### Worked numbers
- Raising $100\ \text{kg}$ to $h = R$ ($R = 6400\ \text{km}$, $g = 9.8\ \text{m/s}^2$): $\Delta U = mgR/2 \approx 3.1 \times 10^9\ \text{J}$, half the $mgh$ estimate.
- Three $100\ \text{kg}$ masses on a triangle of side $1\ \text{m}$: $U = -3Gm^2/a \approx -2.0 \times 10^{-6}\ \text{J}$; doubling the side needs $1.0 \times 10^{-6}\ \text{J}$.

### Common mistakes
- Using $mgh$ when $h$ is comparable with $R$.
- Dropping the minus sign, so that $U$ seems to increase as masses approach.
- Double-counting pairs, or forgetting the diagonals of a square.
- Mixing up $U$ (J) and $V$ (J/kg).`,
  practice: [
    {
      key: "gravitation-gpe-p1",
      subtopic: "near-surface",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A body of mass $m$ is raised from the Earth's surface to a height $h = R/4$, where $R$ is the radius of the Earth. What is the increase in its gravitational potential energy?`,
      options: [
        { id: "A", text: md`$\dfrac{mgR}{5}$` },
        { id: "B", text: md`$\dfrac{mgR}{4}$` },
        { id: "C", text: md`$\dfrac{mgR}{3}$` },
        { id: "D", text: md`$\dfrac{4mgR}{5}$` },
      ],
      correct: "A",
      hints: [
        "The height is a sizeable fraction of R, so mgh is not accurate enough.",
        md`Use $\Delta U = \dfrac{mgh}{1 + h/R}$ with $h/R = \tfrac14$.`,
      ],
      solution: md`$$\Delta U = \frac{mgh}{1 + h/R} = \frac{mg(R/4)}{1 + 1/4} = \frac{mgR/4}{5/4} = \frac{mgR}{5}.$$

Equivalently, $GMm\left(\dfrac1R - \dfrac{1}{5R/4}\right) = \dfrac{GMm}{R}\left(1 - \dfrac45\right) = \dfrac{mgR}{5}$.`,
      commonMistakes: [
        md`Using $mgh$ directly, which gives $\dfrac{mgR}{4}$.`,
        md`Writing $1 - h/R$ in the denominator (a sign slip), which gives $\dfrac{mgR}{3}$.`,
        md`Reporting $|U|$ at the final height, $\dfrac{GMm}{5R/4} = \dfrac{4mgR}{5}$, instead of the change.`,
      ],
    },
    {
      key: "gravitation-gpe-p2",
      subtopic: "system-of-particles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 100,
      type: "single_correct",
      stem: md`Four identical particles, each of mass $m$, are placed at the corners of a square of side $a$. What is the gravitational potential energy of the system?`,
      options: [
        { id: "A", text: md`$-\left(4 + \sqrt2\right)\dfrac{Gm^2}{a}$` },
        { id: "B", text: md`$-\left(4 + 2\sqrt2\right)\dfrac{Gm^2}{a}$` },
        { id: "C", text: md`$-\dfrac{4Gm^2}{a}$` },
        { id: "D", text: md`$-2\left(4 + \sqrt2\right)\dfrac{Gm^2}{a}$` },
      ],
      correct: "A",
      hints: [
        "Four particles make 4 × 3 / 2 = 6 pairs. Which pairs are at distance a, and which are farther apart?",
        md`Four pairs along the sides (distance $a$) and two along the diagonals (distance $\sqrt2\,a$).`,
      ],
      solution: md`Sum over the six pairs, each once:

$$U = -Gm^2\left(\frac{4}{a} + \frac{2}{\sqrt2\,a}\right) = -\frac{Gm^2}{a}\left(4 + \sqrt2\right).$$

Note $\dfrac{2}{\sqrt2} = \sqrt2$.`,
      commonMistakes: [
        md`Multiplying by $\sqrt2$ instead of dividing for the diagonal pairs, giving $4 + 2\sqrt2$.`,
        "Forgetting the two diagonal pairs.",
        "Summing over every particle's interactions, which counts each pair twice.",
      ],
    },
    {
      key: "gravitation-gpe-p3",
      subtopic: "system-of-particles",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 7.34,
      tolerance: 0.04,
      unit: "× 10⁻¹⁰ J",
      stem: md`Point masses of $1\ \text{kg}$, $2\ \text{kg}$ and $3\ \text{kg}$ are at the corners of an equilateral triangle of side $1.0\ \text{m}$. Find the minimum work needed to separate them so that they are infinitely far from one another. Take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$ and give your answer in units of $10^{-10}\ \text{J}$, correct to two decimal places.`,
      hints: [
        "The minimum work equals the final potential energy (zero) minus the initial potential energy.",
        md`$U_i = -\dfrac{G}{a}(m_1m_2 + m_2m_3 + m_1m_3)$.`,
      ],
      solution: md`The three pairs, all at $a = 1.0\ \text{m}$:

$$U_i = -\frac{G}{a}\left(1 \cdot 2 + 2 \cdot 3 + 1 \cdot 3\right) = -11G = -11 \times 6.67 \times 10^{-11} = -7.337 \times 10^{-10}\ \text{J}.$$

The minimum work is $W = 0 - U_i = 7.34 \times 10^{-10}\ \text{J}$, so the answer is $7.34$.`,
      commonMistakes: [
        md`Multiplying all three masses together ($6G$) instead of summing the pair products.`,
        "Giving the answer with a negative sign: the work an external agent must supply to pull the masses apart is positive.",
      ],
    },
    {
      key: "gravitation-gpe-p4",
      subtopic: "energy-conservation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A thin uniform ring of mass $M$ and radius $R$ is fixed in space. A small particle is released from rest on the axis of the ring at a distance $\sqrt3\,R$ from its centre. Only the ring's gravity acts on the particle. With what speed does the particle pass through the centre of the ring?`,
      options: [
        { id: "A", text: md`$\sqrt{\dfrac{GM}{R}}$` },
        { id: "B", text: md`$\sqrt{\dfrac{2GM}{R}\left(1 - \dfrac{1}{\sqrt3}\right)}$` },
        { id: "C", text: md`$\sqrt{\dfrac{GM}{2R}}$` },
        { id: "D", text: md`Zero, because the field at the centre of the ring is zero` },
      ],
      correct: "A",
      hints: [
        md`Use energy conservation: $\tfrac12 mv^2 = m\left(V_{\text{start}} - V_{\text{centre}}\right)$.`,
        md`On the axis, $V = -\dfrac{GM}{\sqrt{R^2 + x^2}}$. At $x = \sqrt3\,R$ the distance to the ring is $2R$.`,
      ],
      solution: md`Potentials on the axis:

$$V(\sqrt3\,R) = -\frac{GM}{\sqrt{R^2 + 3R^2}} = -\frac{GM}{2R}, \qquad V(0) = -\frac{GM}{R}.$$

Energy conservation for the particle (mass $m$):

$$\tfrac12 mv^2 = m\left[V(\sqrt3\,R) - V(0)\right] = m\left(-\frac{GM}{2R} + \frac{GM}{R}\right) = \frac{GMm}{2R}.$$

$$v = \sqrt{\frac{GM}{R}}.$$

The particle overshoots the centre and oscillates along the axis between $x = \pm\sqrt3\,R$.`,
      commonMistakes: [
        md`Using $x$ instead of $\sqrt{R^2 + x^2}$ as the distance from the ring, giving option B.`,
        md`Forgetting the factor $\tfrac12$ in the kinetic energy, giving option C.`,
        "Thinking zero force at the centre means zero speed there (option D): the particle has been accelerated all the way in, and zero force is where its speed is greatest.",
      ],
    },
    {
      key: "gravitation-gpe-p5",
      subtopic: "energy-conservation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      answer: 6400,
      unit: "km",
      stem: md`A projectile is fired vertically upward from the Earth's surface with a speed of $8.0\ \text{km/s}$. Ignoring air resistance and the Earth's rotation, find the maximum height it reaches above the surface, in kilometres. Take $g = 10\ \text{m/s}^2$ and $R = 6400\ \text{km}$.`,
      hints: [
        md`The height will not be small compared with $R$, so use $\tfrac12 mv^2 - \dfrac{GMm}{R} = -\dfrac{GMm}{R + h}$.`,
        md`With $GM = gR^2$ this rearranges to $h = \dfrac{v^2 R}{2gR - v^2}$.`,
      ],
      solution: md`At the highest point the speed is zero. Energy conservation:

$$\tfrac12 mv^2 - \frac{GMm}{R} = -\frac{GMm}{R + h}.$$

With $GM = gR^2$, dividing by $m$ and rearranging:

$$h = \frac{v^2 R}{2gR - v^2}.$$

Numbers: $v^2 = 6.4 \times 10^7\ \text{m}^2/\text{s}^2$ and $2gR = 2 \times 10 \times 6.4 \times 10^6 = 1.28 \times 10^8\ \text{m}^2/\text{s}^2$:

$$h = \frac{6.4 \times 10^7 \times 6.4 \times 10^6}{1.28 \times 10^8 - 6.4 \times 10^7} = \frac{6.4 \times 10^7 \times 6.4 \times 10^6}{6.4 \times 10^7} = 6.4 \times 10^6\ \text{m} = 6400\ \text{km}.$$

The projectile rises to one Earth radius above the surface.`,
      commonMistakes: [
        md`Using $h = v^2/(2g)$ with constant $g$, which gives $3200\ \text{km}$, half the true height.`,
        md`Reporting the distance from the centre ($12\,800\ \text{km}$) instead of the height above the surface.`,
      ],
    },
  ],
};
