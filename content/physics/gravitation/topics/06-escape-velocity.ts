import { md, type TopicContent } from "../../../types";

export const escapeVelocity: TopicContent = {
  slug: "escape-velocity",
  name: "Escape velocity",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Escape velocity",
    jee_advanced: "Escape velocity",
  },
  prerequisites: ["gravitational-potential-energy"],
  subtopics: [
    { slug: "derivation", name: "Deriving the escape speed" },
    { slug: "dependence", name: "Dependence on mass, radius, density and height" },
    { slug: "above-and-below", name: "Launch speeds above and below escape" },
  ],
  objectives: [
    "Derive the escape speed v_e = √(2GM/R) = √(2gR) from energy conservation and evaluate it for the Earth.",
    "Explain why the escape speed does not depend on the mass of the projectile or the direction of launch.",
    "Compare escape speeds of planets using v_e ∝ √(M/R) or v_e ∝ R√ρ, and find the escape speed from a height above the surface.",
    "Calculate the speed far away for a launch above escape speed, and the maximum height for a launch below it.",
  ],
  misconceptions: [
    "Thinking a heavier rocket needs a larger escape speed: the escape speed is independent of the projectile's mass (the escape energy is larger, the speed is not).",
    "Believing the projectile must be launched vertically: with no air resistance and ignoring the Earth's rotation, any direction that does not hit the planet works, because energy is a scalar.",
    "Assuming a body launched at exactly the escape speed keeps moving at that speed: it slows all the way, its speed tending to zero at infinity.",
    "Using v_e = √(2gh) with h the height above the ground for escape from a height: the correct expression is √(2GM/(R + h)).",
  ],
  keyFormulas: [
    { latex: String.raw`v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}`, description: "Escape speed from the surface of a planet" },
    { latex: String.raw`v_e = R\sqrt{\frac{8\pi G\rho}{3}}`, description: "Escape speed in terms of mean density" },
    { latex: String.raw`v_e(h) = \sqrt{\frac{2GM}{R + h}}`, description: "Escape speed from a height h above the surface" },
    { latex: String.raw`v_\infty = \sqrt{v^2 - v_e^2}`, description: "Speed far away for a launch speed v greater than v_e" },
    { latex: String.raw`v_e = \sqrt2\,v_o`, description: "Escape speed is √2 times the orbital speed at the same distance" },
  ],
  lesson: {
    title: "Escape Velocity",
    overview: md`Throw a ball upward and it comes back. Throw it faster and it goes higher before returning. Is there a speed at which it never comes back? Because gravity weakens with distance, the total energy needed to climb out of the Earth's gravity is finite, so the answer is yes: about $11.2\ \text{km/s}$. In this lesson you will derive this escape speed, see why it depends on the planet but not on the projectile, compare planets, and find what happens to bodies launched faster or slower than escape speed.`,
    sections: [
      {
        kind: "concept",
        id: "derivation",
        title: "Deriving the escape speed",
        markdown: md`A body of mass $m$ leaves the surface of a planet (mass $M$, radius $R$) with speed $v$. Ignore air resistance and the planet's rotation. The only force is gravity, so mechanical energy is conserved:

$$
\tfrac12 mv^2 - \frac{GMm}{R} = \tfrac12 mv_\infty^2 + 0,
$$

where $v_\infty$ is its speed when it is very far away (there $U \to 0$).

To **escape**, the body must reach infinity with $v_\infty \ge 0$, so the total energy must be **zero or positive**. The minimum launch speed, the **escape speed**, makes the total energy exactly zero:

$$
\tfrac12 mv_e^2 = \frac{GMm}{R} \quad\Rightarrow\quad v_e = \sqrt{\frac{2GM}{R}}.
$$

With $GM = gR^2$:

$$
v_e = \sqrt{2gR}.
$$

**For the Earth**, with $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$:

$$
v_e = \sqrt{2 \times 9.8 \times 6.4 \times 10^6} = \sqrt{1.2544 \times 10^8} = 1.12 \times 10^4\ \text{m/s} = 11.2\ \text{km/s}.
$$

**Two things that do not matter.**

- **The projectile's mass** cancels. A grain of sand and a rocket need the same speed (though the rocket needs far more energy, $GMm/R$).
- **The direction of launch.** Energy is a scalar, so any direction that clears the planet's surface works. (In practice, launching eastward near the equator uses the Earth's spin, about $0.46\ \text{km/s}$, to help.)

The total energy tells you the fate of the body: $E < 0$, bound (it returns, or orbits); $E = 0$, it just escapes; $E > 0$, it escapes with speed to spare.`,
      },
      {
        kind: "concept",
        id: "dependence",
        title: "What the escape speed depends on",
        markdown: md`**Mass and radius.** $v_e \propto \sqrt{M/R}$. A compact, massive body has a large escape speed.

**Density.** Writing $M = \tfrac43\pi R^3\rho$,

$$
v_e = \sqrt{\frac{2G}{R}\cdot\frac43\pi R^3\rho} = R\sqrt{\frac{8\pi G\rho}{3}}.
$$

So for planets of the **same density**, $v_e \propto R$: a planet twice as large has twice the escape speed.

**Compare with surface gravity.** $g = GM/R^2$, while $v_e^2 = 2GM/R = 2gR$. A planet can have a smaller $g$ than the Earth and still a larger $v_e$, if it is big enough.

**From a height.** A body at height $h$ (distance $R + h$ from the centre) needs

$$
v_e(h) = \sqrt{\frac{2GM}{R + h}} = v_e\sqrt{\frac{R}{R + h}},
$$

which is less than at the surface, because it starts partway out of the gravitational well.

**Escape and orbit.** A satellite in a circular orbit of radius $r$ moves at $v_o = \sqrt{GM/r}$ (you will derive this in the satellite topic). The escape speed from the same point is

$$
v_e = \sqrt{\frac{2GM}{r}} = \sqrt2\,v_o.
$$

So a satellite can escape by increasing its speed by a factor of $\sqrt2$, about $41\%$.

**Black holes (a classical aside).** If a body were so compact that $v_e$ reached the speed of light $c$, not even light could escape. Setting $\sqrt{2GM/R} = c$ gives $R = 2GM/c^2$; for the Sun this is about $3\ \text{km}$.`,
      },
      {
        kind: "concept",
        id: "above-and-below",
        title: "Faster or slower than escape speed",
        markdown: md`**Launched faster than $v_e$.** From the energy equation, with $v_e^2 = 2GM/R$:

$$
\tfrac12 mv^2 - \tfrac12 mv_e^2 = \tfrac12 mv_\infty^2 \quad\Rightarrow\quad v_\infty = \sqrt{v^2 - v_e^2}.
$$

The squares subtract, not the speeds: launching at $2v_e$ leaves $\sqrt3\,v_e$, not $v_e$.

**Launched slower than $v_e$ (vertically).** The body rises to a maximum distance $r_{\max}$ where it stops:

$$
\tfrac12 mv^2 - \frac{GMm}{R} = -\frac{GMm}{r_{\max}}.
$$

Using $2GM = v_e^2 R$, this gives the height above the surface

$$
h = r_{\max} - R = \frac{R\,v^2}{v_e^2 - v^2}.
$$

For $v \ll v_e$ this becomes $\dfrac{Rv^2}{2gR} = \dfrac{v^2}{2g}$, the familiar result. At $v = v_e/\sqrt2$ it gives $h = R$; as $v \to v_e$, $h \to \infty$.

**Why the Moon has no atmosphere.** Gas molecules move with typical thermal speeds of a few hundred m/s to a couple of km/s (hydrogen at room temperature: about $1.9\ \text{km/s}$). Over billions of years a planet loses a gas unless typical molecular speeds are well below its escape speed (a common rule of thumb is about one-sixth of $v_e$). The Moon's escape speed is only about $2.4\ \text{km/s}$, so it has lost any atmosphere it had; the Earth ($11.2\ \text{km/s}$) keeps nitrogen and oxygen but has lost most of its free hydrogen and helium.`,
      },
      {
        kind: "example",
        id: "example-earth-moon",
        title: "Worked example: escaping the Earth and the Moon",
        problem: md`Find the escape speed from (a) the Earth, taking $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$, and (b) the Moon, of mass $7.35 \times 10^{22}\ \text{kg}$ and radius $1.74 \times 10^6\ \text{m}$. Take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$. (c) What is the minimum kinetic energy needed for a $1000\ \text{kg}$ probe to escape from the Moon's surface?`,
        solution: md`**(a)** $v_e = \sqrt{2gR} = \sqrt{2 \times 9.8 \times 6.4 \times 10^6} = \sqrt{1.2544 \times 10^8} = 1.12 \times 10^4\ \text{m/s} = 11.2\ \text{km/s}$.

**(b)**

$$v_e = \sqrt{\frac{2GM}{R}} = \sqrt{\frac{2 \times 6.67 \times 10^{-11} \times 7.35 \times 10^{22}}{1.74 \times 10^6}} = \sqrt{5.63 \times 10^6} \approx 2.37 \times 10^3\ \text{m/s}.$$

**(c)** $K_{\min} = \tfrac12 mv_e^2 = \tfrac12 \times 1000 \times 5.63 \times 10^6 \approx 2.8 \times 10^9\ \text{J}$.

**Answer:** $11.2\ \text{km/s}$ for the Earth and about $2.4\ \text{km/s}$ for the Moon; the probe needs about $2.8 \times 10^9\ \text{J}$. Escaping the Moon is far easier, which is why lunar missions can return with small ascent rockets.`,
      },
      {
        kind: "example",
        id: "example-double-escape",
        title: "Worked example: launching at twice the escape speed",
        problem: md`A probe is launched from the Earth's surface at twice the escape speed. Ignoring air resistance, the Earth's rotation and the pull of other bodies, find its speed when it is very far from the Earth. Take $v_e = 11.2\ \text{km/s}$.`,
        solution: md`Energy conservation between the surface and a very distant point:

$$\tfrac12 m(2v_e)^2 - \frac{GMm}{R} = \tfrac12 mv_\infty^2.$$

Since $\dfrac{GMm}{R} = \tfrac12 mv_e^2$:

$$\tfrac12 m\left(4v_e^2 - v_e^2\right) = \tfrac12 mv_\infty^2 \;\Rightarrow\; v_\infty = \sqrt3\,v_e.$$

$$v_\infty = 1.732 \times 11.2 \approx 19.4\ \text{km/s}.$$

**Answer:** about $19.4\ \text{km/s}$. The probe loses only $3.0\ \text{km/s}$ of its $22.4\ \text{km/s}$, not $11.2\ \text{km/s}$, because energies (squares of speeds), not speeds, subtract.`,
      },
      {
        kind: "check",
        id: "check-direction",
        title: "Quick check",
        prompt: md`Ignoring air resistance and the Earth's rotation, a ball is to escape from the Earth's surface. Compared with launching it vertically upward, the minimum launch speed needed if it is launched at $45^\circ$ above the horizontal is:`,
        options: [
          { id: "A", text: md`larger, by a factor of $\sqrt2$` },
          { id: "B", text: md`smaller, by a factor of $\sqrt2$` },
          { id: "C", text: "the same" },
          { id: "D", text: "larger, because the ball must also travel sideways" },
        ],
        correctOptionId: "C",
        explanation: md`Escape is decided by energy, and kinetic energy $\tfrac12 mv^2$ depends only on the speed, not its direction. As long as the path does not run into the planet, $\tfrac12 mv^2 \ge GMm/R$ is the whole condition, so the minimum speed is $\sqrt{2GM/R}$ for any launch direction.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Escape means total energy $\ge 0$: $\tfrac12 mv^2 - GMm/R \ge 0$.
- $v_e = \sqrt{2GM/R} = \sqrt{2gR} = R\sqrt{8\pi G\rho/3}$; for the Earth $11.2\ \text{km/s}$; for the Moon about $2.4\ \text{km/s}$.
- Independent of the projectile's mass and of the launch direction (no air, no rotation).
- Same density: $v_e \propto R$. In general $v_e \propto \sqrt{M/R}$.
- From height $h$: $v_e\sqrt{R/(R + h)}$. Escape from a circular orbit: $\sqrt2$ times the orbital speed.
- Above escape: $v_\infty = \sqrt{v^2 - v_e^2}$. Below escape, launched vertically: $h = Rv^2/(v_e^2 - v^2)$.`,
      },
    ],
  },
  notes: md`## Escape velocity

### Definition and derivation
The minimum launch speed from the surface for which a body never returns (reaches infinity with zero speed). Energy conservation, total energy zero:
$$\tfrac12 mv_e^2 - \frac{GMm}{R} = 0 \;\Rightarrow\; v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$$
- Earth ($g = 9.8\ \text{m/s}^2$, $R = 6400\ \text{km}$): $v_e = 11.2\ \text{km/s}$.
- Moon: about $2.4\ \text{km/s}$.
- Minimum escape energy: $GMm/R = mgR$.

### Independent of
- the projectile's mass (the energy needed is proportional to $m$, the speed is not);
- the direction of launch, if the path clears the surface (energy is a scalar).
These assume no air resistance and ignore the planet's rotation.

### Dependence on the planet
$$v_e = R\sqrt{\frac{8\pi G\rho}{3}}, \qquad v_e \propto \sqrt{\frac{M}{R}}$$
- Same density: $v_e \propto R$.
- Same mass: $v_e \propto 1/\sqrt{R}$.
- In terms of surface gravity: $v_e = \sqrt{2gR}$.

### From a height or an orbit
$$v_e(h) = \sqrt{\frac{2GM}{R + h}}$$
From a circular orbit of radius $r$: $v_e = \sqrt{2GM/r} = \sqrt2\,v_o$.

### Launch speed v
- $v > v_e$: speed far away $v_\infty = \sqrt{v^2 - v_e^2}$.
- $v = v_e$: speed tends to zero at infinity.
- $v < v_e$, vertical launch: maximum height
$$h = \frac{Rv^2}{v_e^2 - v^2}$$
($h = R$ when $v = v_e/\sqrt2$; $h \approx v^2/2g$ when $v \ll v_e$).

### Total energy and fate
$E < 0$: bound. $E = 0$: just escapes. $E > 0$: escapes with spare speed.

### Atmospheres
A body keeps a gas over long times only if typical molecular speeds are well below $v_e$. The Moon's small $v_e$ explains why it has no atmosphere.

### Common mistakes
- Subtracting speeds instead of squares: $v_\infty \ne v - v_e$.
- Thinking heavier bodies need a higher escape speed.
- Using $\sqrt{2gh}$ for escape from a height.
- Forgetting that $v_e \propto R$ only when the density is fixed.`,
  practice: [
    {
      key: "gravitation-escape-p1",
      subtopic: "dependence",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A planet has $8$ times the mass of the Earth and $2$ times its radius. If the escape speed from the Earth is $11.2\ \text{km/s}$, what is the escape speed from the planet?`,
      options: [
        { id: "A", text: md`$22.4\ \text{km/s}$` },
        { id: "B", text: md`$44.8\ \text{km/s}$` },
        { id: "C", text: md`$15.8\ \text{km/s}$` },
        { id: "D", text: md`$5.6\ \text{km/s}$` },
      ],
      correct: "A",
      hints: [
        md`$v_e = \sqrt{2GM/R}$, so $v_e \propto \sqrt{M/R}$.`,
        md`$\sqrt{8/2} = 2$.`,
      ],
      solution: md`$$\frac{v_p}{v_E} = \sqrt{\frac{M_p/M_E}{R_p/R_E}} = \sqrt{\frac{8}{2}} = 2 \;\Rightarrow\; v_p = 2 \times 11.2 = 22.4\ \text{km/s}.$$`,
      commonMistakes: [
        "Forgetting the square root (factor 4, giving 44.8 km/s).",
        md`Using $M/R^2$, as for $g$: $\sqrt{8/4} = \sqrt2$, giving $15.8\ \text{km/s}$.`,
        "Inverting the ratio (5.6 km/s).",
      ],
    },
    {
      key: "gravitation-escape-p2",
      subtopic: "dependence",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The escape speed from the Earth's surface is $11.2\ \text{km/s}$. What is the escape speed for a body that starts from rest relative to the Earth's centre at a height above the surface equal to the Earth's radius? (Ignore the Earth's rotation.)`,
      options: [
        { id: "A", text: md`$11.2\ \text{km/s}$` },
        { id: "B", text: md`$7.92\ \text{km/s}$` },
        { id: "C", text: md`$5.6\ \text{km/s}$` },
        { id: "D", text: md`$15.8\ \text{km/s}$` },
      ],
      correct: "B",
      hints: [
        md`From a distance $r$ from the centre, $v_e = \sqrt{2GM/r}$.`,
        md`Here $r = 2R$, so the escape speed is $11.2/\sqrt2$.`,
      ],
      solution: md`$$v_e(h = R) = \sqrt{\frac{2GM}{2R}} = \frac{1}{\sqrt2}\sqrt{\frac{2GM}{R}} = \frac{11.2}{\sqrt2} = 7.92\ \text{km/s}.$$

The body starts partway out of the Earth's gravitational well, so it needs less.`,
      commonMistakes: [
        "Assuming the escape speed is the same everywhere (11.2 km/s).",
        md`Taking $v_e \propto 1/r$ instead of $1/\sqrt{r}$, giving $5.6\ \text{km/s}$.`,
      ],
    },
    {
      key: "gravitation-escape-p3",
      subtopic: "above-and-below",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 100,
      type: "numerical",
      answer: 9.98,
      tolerance: 0.05,
      unit: "km/s",
      stem: md`A probe is launched from the Earth's surface with a speed of $15\ \text{km/s}$. Ignoring air resistance, the Earth's rotation and the gravity of all other bodies, find its speed when it is very far from the Earth. Take the escape speed from the Earth as $11.2\ \text{km/s}$, and give your answer in km/s, correct to two decimal places.`,
      hints: [
        md`Write energy conservation between the surface and infinity, using $\dfrac{GMm}{R} = \tfrac12 mv_e^2$.`,
        md`$v_\infty^2 = v^2 - v_e^2$.`,
      ],
      solution: md`$$\tfrac12 mv^2 - \tfrac12 mv_e^2 = \tfrac12 mv_\infty^2 \;\Rightarrow\; v_\infty = \sqrt{v^2 - v_e^2}.$$

$$v_\infty = \sqrt{15^2 - 11.2^2} = \sqrt{225 - 125.44} = \sqrt{99.56} \approx 9.98\ \text{km/s}.$$`,
      commonMistakes: [
        "Subtracting the speeds directly: 15 − 11.2 = 3.80 km/s.",
        "Adding the squares instead of subtracting them.",
      ],
    },
    {
      key: "gravitation-escape-p4",
      subtopic: "derivation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A planet is a uniform sphere, and the escape speed from its surface is $v_e$. A narrow tunnel is drilled to its centre. What is the minimum speed with which a body must be launched from the centre, up the tunnel, so that it escapes from the planet altogether? (Ignore rotation and any atmosphere.)`,
      options: [
        { id: "A", text: md`$v_e$` },
        { id: "B", text: md`$\sqrt{\dfrac32}\,v_e$` },
        { id: "C", text: md`$\sqrt3\,v_e$` },
        { id: "D", text: md`$\dfrac32\,v_e$` },
      ],
      correct: "B",
      hints: [
        md`The body must reach infinity with zero total energy. What is the potential at the centre of a uniform sphere?`,
        md`$V_{\text{centre}} = -\dfrac{3GM}{2R}$, and $v_e^2 = \dfrac{2GM}{R}$.`,
      ],
      solution: md`To just escape, total energy must be zero:

$$\tfrac12 mv^2 + mV_{\text{centre}} = 0 \;\Rightarrow\; \tfrac12 mv^2 = \frac{3GMm}{2R} \;\Rightarrow\; v^2 = \frac{3GM}{R}.$$

Since $v_e^2 = \dfrac{2GM}{R}$, we get $v^2 = \tfrac32 v_e^2$, so

$$v = \sqrt{\frac32}\,v_e \approx 1.22\,v_e.$$

The body must first climb from the centre to the surface (costing $GMm/2R$) and then escape from the surface (costing $GMm/R$).`,
      commonMistakes: [
        "Using the surface escape speed: the body must also climb out of the planet's interior.",
        md`Taking $V_{\text{centre}} = -\dfrac{3GM}{R}$ (dropping the 2), which gives $\sqrt3\,v_e$.`,
        md`Forgetting the square root at the end: $v^2 = \tfrac32 v_e^2$, not $v = \tfrac32 v_e$.`,
      ],
    },
    {
      key: "gravitation-escape-p5",
      subtopic: "dependence",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 6,
      unit: "km/s",
      stem: md`The escape speed from the surface of a certain planet is $12\ \text{km/s}$. Find the escape speed, in km/s, for a body at rest (relative to the planet's centre) at a height of $3R$ above the surface, where $R$ is the planet's radius.`,
      hints: [
        md`At a height of $3R$ above the surface, the distance from the centre is $4R$.`,
        md`$v_e \propto 1/\sqrt{r}$, so the escape speed is multiplied by $\sqrt{R/4R}$.`,
      ],
      solution: md`$$v_e(r) = \sqrt{\frac{2GM}{r}}, \qquad \frac{v_e(4R)}{v_e(R)} = \sqrt{\frac{R}{4R}} = \frac12.$$

$$v_e(4R) = \frac{12}{2} = 6\ \text{km/s}.$$`,
      commonMistakes: [
        md`Using $r = 3R$ instead of $4R$: $12/\sqrt3 \approx 6.93\ \text{km/s}$.`,
        md`Taking $v_e \propto 1/r$: $12/4 = 3\ \text{km/s}$.`,
      ],
    },
  ],
};
