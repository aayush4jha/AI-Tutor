import { md, type TopicContent } from "../../../types";

export const centreOfMassOfRigidBody: TopicContent = {
  slug: "centre-of-mass-of-rigid-body",
  name: "Centre of mass of rigid bodies",
  difficulty: 3,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "centre of mass of a rigid body",
    jee_advanced: "Centre of mass",
  },
  prerequisites: ["centre-of-mass-of-two-particle-system"],
  subtopics: [
    { slug: "continuous-bodies", name: "From sums to integrals" },
    { slug: "standard-results", name: "Standard results: rods, arcs, discs, hemispheres and cones" },
    { slug: "composite-bodies", name: "Composite bodies and cavities" },
    { slug: "non-uniform-density", name: "Non-uniform density" },
  ],
  objectives: [
    "Set up and evaluate the integral r_cm = (1/M)∫r dm for rods, arcs and laminae, choosing a suitable mass element.",
    "Use symmetry to locate centres of mass and recall the standard results for semicircular rings and discs, hemispheres and cones.",
    "Find the centre of mass of composite bodies and of bodies with cavities, using the negative-mass method.",
    "Calculate the centre of mass of a rod whose linear density varies along its length.",
  ],
  misconceptions: [
    "Using the same result for a semicircular ring and a semicircular disc: the ring's centre of mass is at 2R/π from the centre, the disc's at 4R/3π.",
    "Measuring the solid cone's h/4 from the apex: the centre of mass is h/4 above the base, which is 3h/4 from the apex.",
    "Forgetting that a removed piece must be subtracted at its own centre of mass, with its own mass, and that the remaining mass is the full mass minus the removed mass.",
    "Placing the centre of mass of a non-uniform rod at its geometric midpoint.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{r}_{\text{cm}} = \frac{1}{M}\int \vec{r}\,dm`, description: "Centre of mass of a continuous body" },
    { latex: String.raw`dm = \lambda\,dx = \sigma\,dA = \rho\,dV`, description: "Mass element for a line, a surface or a volume" },
    { latex: String.raw`y_{\text{ring}} = \frac{2R}{\pi},\quad y_{\text{disc}} = \frac{4R}{3\pi}`, description: "Semicircular ring and semicircular disc, measured from the centre" },
    { latex: String.raw`y_{\text{solid hemisphere}} = \frac{3R}{8},\quad y_{\text{hollow hemisphere}} = \frac{R}{2}`, description: "Hemispheres, measured from the centre of the flat face" },
    { latex: String.raw`y_{\text{solid cone}} = \frac{h}{4},\quad y_{\text{hollow cone}} = \frac{h}{3}`, description: "Cones, measured from the base along the axis" },
    { latex: String.raw`x_{\text{cm}} = \frac{M_1x_1 - M_2x_2}{M_1 - M_2}`, description: "Body of mass M₁ with a piece of mass M₂ removed (negative-mass method)" },
  ],
  lesson: {
    title: "Centre of Mass of Rigid Bodies",
    overview: md`A rigid body is a continuous distribution of matter, so the sum in the centre-of-mass formula becomes an integral. In practice you will rarely integrate from scratch in an exam: symmetry, a small set of standard results, and the trick of treating a hole as negative mass handle almost every question. This lesson builds the integral method, derives the key standard results so you know where they come from, and then applies them to composite bodies, cavities and rods of varying density.`,
    sections: [
      {
        kind: "concept",
        id: "sums-to-integrals",
        title: "From sums to integrals",
        markdown: md`Divide a continuous body into tiny elements of mass $dm$, each small enough to be treated as a particle at position $\vec{r}$. The sum $\sum m_i\vec{r}_i$ becomes an integral:

$$\vec{r}_{\text{cm}} = \frac{1}{M}\int \vec{r}\,dm, \qquad x_{\text{cm}} = \frac{1}{M}\int x\,dm, \quad y_{\text{cm}} = \frac{1}{M}\int y\,dm.$$

The element depends on the shape:

| Body | Density | Mass element |
|---|---|---|
| thin rod or wire | linear density $\lambda$ (kg/m) | $dm = \lambda\,dx$ or $\lambda R\,d\theta$ |
| thin plate (lamina) | surface density $\sigma$ (kg/m²) | $dm = \sigma\,dA$ |
| solid | volume density $\rho$ (kg/m³) | $dm = \rho\,dV$ |

**Use symmetry first.** If a uniform body has an axis or plane of symmetry, its centre of mass lies on it. A uniform rod has its centre of mass at its midpoint; a uniform ring, disc, sphere or spherical shell at its centre; a uniform rectangle at the intersection of its diagonals; a uniform triangular plate at its centroid (where the medians meet, one third of the way up from each side). Symmetry often reduces a two-dimensional problem to a single integral.

**Choose an element whose own centre of mass you know.** For a semicircular disc, thin semicircular strips (rings) are better than tiny squares; for a cone, thin circular discs are natural.`,
      },
      {
        kind: "concept",
        id: "standard-results",
        title: "Deriving the standard results",
        markdown: md`**Semicircular ring** (wire of radius $R$, uniform). Place its centre at the origin with the ring in the upper half-plane. By symmetry $x_{\text{cm}} = 0$. An element at angle $\theta$ has $dm = \lambda R\,d\theta$ and height $y = R\sin\theta$. The total mass is $\lambda\pi R$:

$$y_{\text{cm}} = \frac{1}{\lambda\pi R}\int_0^{\pi} R\sin\theta\,\lambda R\,d\theta = \frac{\lambda R^2 \cdot 2}{\lambda\pi R} = \frac{2R}{\pi} \approx 0.64R.$$

**Semicircular disc** (uniform plate of radius $R$). Split it into thin semicircular rings of radius $r$ and width $dr$. Each has mass $dm = \sigma\pi r\,dr$ and its centre of mass at $2r/\pi$. The total mass is $\sigma\pi R^2/2$:

$$y_{\text{cm}} = \frac{1}{\sigma\pi R^2/2}\int_0^R \frac{2r}{\pi}\,\sigma\pi r\,dr = \frac{2\sigma R^3/3}{\sigma\pi R^2/2} = \frac{4R}{3\pi} \approx 0.42R.$$

The disc's centre of mass is closer to the centre than the ring's, because more of the disc's mass lies at small radius.

The same strategy (thin circular discs or rings) gives the three-dimensional results. All distances are measured along the axis of symmetry:

| Uniform body | Centre of mass |
|---|---|
| rod of length $L$ | $L/2$ from either end |
| arc of radius $R$ subtending angle $2\alpha$ | $\dfrac{R\sin\alpha}{\alpha}$ from the centre |
| semicircular ring | $\dfrac{2R}{\pi}$ from the centre |
| semicircular disc | $\dfrac{4R}{3\pi}$ from the centre |
| triangular plate | centroid, $h/3$ above the base |
| solid hemisphere | $\dfrac{3R}{8}$ from the flat face |
| hollow hemisphere (shell) | $\dfrac{R}{2}$ from the open face |
| solid cone of height $h$ | $\dfrac{h}{4}$ above the base |
| hollow cone (curved surface only) | $\dfrac{h}{3}$ above the base |

Notice the pattern: a hollow shape has relatively more of its mass far from its centre or base than the matching solid, so its centre of mass lies farther out. Compare $\tfrac{2R}{\pi} > \tfrac{4R}{3\pi}$ for the semicircle, $\tfrac{R}{2} > \tfrac{3R}{8}$ for the hemisphere, and $\tfrac{h}{3} > \tfrac{h}{4}$ for the cone.`,
      },
      {
        kind: "check",
        id: "check-semicircular-ring",
        title: "Quick check",
        prompt: md`A thin uniform wire is bent into a semicircle of radius $R$. How far is its centre of mass from the centre of the semicircle?`,
        options: [
          { id: "A", text: md`$\dfrac{2R}{\pi}$` },
          { id: "B", text: md`$\dfrac{4R}{3\pi}$` },
          { id: "C", text: md`$\dfrac{R}{2}$` },
          { id: "D", text: md`$\dfrac{3R}{8}$` },
        ],
        correctOptionId: "A",
        explanation: md`For a wire, $dm = \lambda R\,d\theta$ and $y = R\sin\theta$; integrating from $0$ to $\pi$ gives $y_{\text{cm}} = 2R/\pi$. The value $4R/3\pi$ belongs to a semicircular **disc** (a flat plate), $R/2$ to a hollow hemisphere, and $3R/8$ to a solid hemisphere.`,
      },
      {
        kind: "concept",
        id: "non-uniform-density",
        title: "Rods of varying density",
        markdown: md`If a rod's linear density changes along it, $\lambda = \lambda(x)$, the centre of mass shifts toward the denser end:

$$x_{\text{cm}} = \frac{\int_0^L x\,\lambda(x)\,dx}{\int_0^L \lambda(x)\,dx}.$$

Both the numerator and the denominator must be integrated; do not use $M = \lambda L$, which is true only for a uniform rod.

Useful pattern: for $\lambda = kx^n$ (density zero at $x = 0$),

$$x_{\text{cm}} = \frac{\int_0^L kx^{n+1}\,dx}{\int_0^L kx^n\,dx} = \frac{n + 1}{n + 2}\,L.$$

So $\lambda \propto x$ gives $2L/3$, and $\lambda \propto x^2$ gives $3L/4$.`,
      },
      {
        kind: "example",
        id: "example-non-uniform-rod",
        title: "Worked example: a rod denser at one end",
        problem: md`A rod of length $0.9\ \text{m}$ has a linear density that increases uniformly from $\lambda_0$ at one end ($x = 0$) to $2\lambda_0$ at the other ($x = L$), i.e. $\lambda = \lambda_0\left(1 + \dfrac{x}{L}\right)$. Find the position of its centre of mass.`,
        solution: md`**Mass:**

$$M = \int_0^L \lambda_0\left(1 + \frac{x}{L}\right)dx = \lambda_0\left(L + \frac{L}{2}\right) = \frac{3}{2}\lambda_0 L.$$

**First moment:**

$$\int_0^L x\,\lambda_0\left(1 + \frac{x}{L}\right)dx = \lambda_0\left(\frac{L^2}{2} + \frac{L^2}{3}\right) = \frac{5}{6}\lambda_0 L^2.$$

$$x_{\text{cm}} = \frac{\tfrac56 \lambda_0 L^2}{\tfrac32 \lambda_0 L} = \frac{5L}{9} = \frac{5 \times 0.9}{9} = 0.5\ \text{m}.$$

The centre of mass is $0.5\ \text{m}$ from the lighter end, slightly beyond the midpoint ($0.45\ \text{m}$), toward the denser end.`,
      },
      {
        kind: "concept",
        id: "composite-bodies",
        title: "Composite bodies and cavities",
        markdown: md`**Composite bodies.** Split the body into parts whose centres of mass you know. Replace each part by a particle of its mass at its centre of mass, then use the discrete formula. For a uniform material, masses are proportional to lengths (wires), areas (plates) or volumes (solids).

**Cavities: the negative-mass method.** A body with a hole is "full body minus the piece removed". If the full body has mass $M_1$ with centre of mass at $x_1$, and the removed piece would have mass $M_2$ with centre of mass at $x_2$, then the remaining body has

$$x_{\text{cm}} = \frac{M_1x_1 - M_2x_2}{M_1 - M_2}.$$

Treat the hole as a **negative mass** at its own centre. With the origin at the centre of the full body ($x_1 = 0$) this simplifies to $x_{\text{cm}} = -\dfrac{M_2x_2}{M_1 - M_2}$: the centre of mass moves **away from the hole**.

Example. From a uniform solid sphere of radius $R$ a sphere of radius $R/2$ is scooped out, touching the outer surface internally. The removed mass is $\tfrac18 M$ (volume ratio $(1/2)^3$), centred $R/2$ from the centre. So the remaining centre of mass is at $-\dfrac{(M/8)(R/2)}{7M/8} = -\dfrac{R}{14}$: a distance $R/14$ from the centre, on the side opposite the cavity.`,
      },
      {
        kind: "example",
        id: "example-disc-with-hole",
        title: "Worked example: a disc with a hole",
        problem: md`A uniform circular plate of radius $30\ \text{cm}$ has a circular hole of radius $10\ \text{cm}$ cut in it. The centre of the hole is $15\ \text{cm}$ from the centre of the plate. Find the centre of mass of the remaining plate.`,
        solution: md`Take the origin at the centre of the full plate, with the $x$-axis through the centre of the hole. For a uniform plate, mass is proportional to area; let $\sigma$ be the mass per unit area.

- Full plate: mass $\sigma\pi(30)^2 = 900\pi\sigma$, centre of mass at $x = 0$.
- Removed disc: mass $\sigma\pi(10)^2 = 100\pi\sigma$, centre of mass at $x = 15\ \text{cm}$.

$$x_{\text{cm}} = \frac{900\pi\sigma(0) - 100\pi\sigma(15)}{900\pi\sigma - 100\pi\sigma} = -\frac{1500}{800} = -1.875\ \text{cm}.$$

The centre of mass is $1.875\ \text{cm}$ from the plate's centre, on the side **away from** the hole, along the line through the two centres. Dividing by the full mass $900$ instead of the remaining $800$ would give $1.67\ \text{cm}$, a common error.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec{r}_{\text{cm}} = \dfrac{1}{M}\displaystyle\int \vec{r}\,dm$ with $dm = \lambda\,dx$, $\sigma\,dA$ or $\rho\,dV$; use symmetry first.
- Semicircular ring $2R/\pi$; semicircular disc $4R/3\pi$; solid hemisphere $3R/8$; hollow hemisphere $R/2$; solid cone $h/4$ above the base; hollow cone $h/3$ above the base; triangle $h/3$ above the base.
- Composite bodies: each part as a particle at its own centre of mass.
- Cavities: $x_{\text{cm}} = \dfrac{M_1x_1 - M_2x_2}{M_1 - M_2}$; the centre of mass moves away from the hole.
- Non-uniform rod: integrate both $\int x\lambda\,dx$ and $\int \lambda\,dx$; $\lambda \propto x^n$ gives $\dfrac{n+1}{n+2}L$.`,
      },
    ],
  },
  notes: md`## Centre of mass of rigid bodies

### Continuous bodies
$$\vec{r}_{\text{cm}} = \frac{1}{M}\int \vec{r}\,dm, \qquad dm = \lambda\,dx = \sigma\,dA = \rho\,dV$$
A uniform body's centre of mass lies on every axis or plane of symmetry.

### Standard results (uniform bodies)
| Body | Centre of mass |
|---|---|
| Rod, length $L$ | midpoint |
| Ring, disc, sphere, shell | centre |
| Arc, angle $2\alpha$ | $R\sin\alpha/\alpha$ from the centre |
| Semicircular ring | $2R/\pi$ from the centre |
| Quarter ring | $2\sqrt{2}R/\pi$ from the centre, on the bisector |
| Semicircular disc | $4R/3\pi$ from the centre |
| Sector, angle $2\alpha$ | $\dfrac{2R\sin\alpha}{3\alpha}$ from the centre |
| Triangular plate | centroid, $h/3$ above any side |
| Solid hemisphere | $3R/8$ from the flat face |
| Hemispherical shell | $R/2$ from the open face |
| Solid cone | $h/4$ above the base |
| Hollow cone (curved surface) | $h/3$ above the base |

### Composite bodies
Replace each part by a point mass at its own centre of mass. Uniform material: mass $\propto$ length, area or volume.

### Cavities (negative mass)
$$x_{\text{cm}} = \frac{M_1x_1 - M_2x_2}{M_1 - M_2}$$
- Shift is away from the hole.
- Sphere of radius $R$ with a sphere of radius $R/2$ removed (touching the surface): $R/14$ from the centre, opposite the cavity.
- Square plate with a quarter square removed from a corner: shift $\dfrac{\sqrt{2}a}{12}$ from the centre, away from the removed corner.

### Non-uniform rod
$$x_{\text{cm}} = \frac{\int_0^L x\lambda\,dx}{\int_0^L \lambda\,dx}; \qquad \lambda = kx^n \Rightarrow x_{\text{cm}} = \frac{n + 1}{n + 2}L$$

### Common mistakes
- Swapping the ring ($2R/\pi$) and disc ($4R/3\pi$) results.
- Measuring the cone's $h/4$ from the apex.
- Dividing by the original mass instead of the remaining mass in cavity problems.
- Using $M = \lambda L$ for a non-uniform rod.`,
  practice: [
    {
      key: "centre-of-mass-and-system-of-particles-rigid-body-p1",
      subtopic: "composite-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A thin uniform wire of length $2L$ is bent at its midpoint into an L shape, so that one half lies along the $x$-axis from $(0, 0)$ to $(L, 0)$ and the other half along the $y$-axis from $(0, 0)$ to $(0, L)$. Where is its centre of mass?`,
      options: [
        { id: "A", text: md`$\left(\dfrac{L}{4}, \dfrac{L}{4}\right)$` },
        { id: "B", text: md`$\left(\dfrac{L}{2}, \dfrac{L}{2}\right)$` },
        { id: "C", text: md`$\left(\dfrac{L}{3}, \dfrac{L}{3}\right)$` },
        { id: "D", text: md`$(0, 0)$` },
      ],
      correct: "A",
      hints: [
        "Replace each half by a point mass at its own midpoint.",
        md`The two halves have equal mass $m$, at $(L/2, 0)$ and $(0, L/2)$.`,
      ],
      solution: md`Each half has mass $m$ with its centre of mass at its midpoint: $(L/2, 0)$ and $(0, L/2)$. Combining,

$$x_{\text{cm}} = \frac{m(L/2) + m(0)}{2m} = \frac{L}{4}, \qquad y_{\text{cm}} = \frac{m(0) + m(L/2)}{2m} = \frac{L}{4}.$$

The centre of mass $(L/4, L/4)$ lies off the wire, in the empty space between the two arms.`,
      commonMistakes: [
        md`Choosing $(L/2, L/2)$: forgetting to divide by the total mass $2m$.`,
        md`Choosing $(L/3, L/3)$: treating the wire as a triangular plate.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-rigid-body-p2",
      subtopic: "standard-results",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A uniform **solid** cone has a height of $24\ \text{cm}$. Where is its centre of mass?`,
      options: [
        { id: "A", text: md`On the axis, $6\ \text{cm}$ above the base` },
        { id: "B", text: md`On the axis, $6\ \text{cm}$ below the apex` },
        { id: "C", text: md`On the axis, $8\ \text{cm}$ above the base` },
        { id: "D", text: md`On the axis, $12\ \text{cm}$ above the base` },
      ],
      correct: "A",
      hints: [
        "Most of a solid cone's volume is near its base, so the centre of mass is closer to the base than to the apex.",
        md`For a solid cone, $y_{\text{cm}} = h/4$ measured from the base.`,
      ],
      solution: md`Slicing the cone into thin discs parallel to the base, the disc at height $y$ has radius proportional to $(h - y)$ and mass proportional to $(h - y)^2$. Integrating,

$$y_{\text{cm}} = \frac{\int_0^h y(h - y)^2\,dy}{\int_0^h (h - y)^2\,dy} = \frac{h^4/12}{h^3/3} = \frac{h}{4} = \frac{24}{4} = 6\ \text{cm}$$

above the base (that is, $18\ \text{cm}$ below the apex).`,
      commonMistakes: [
        md`Choosing B: measuring $h/4$ from the apex instead of from the base.`,
        md`Choosing C: using $h/3$, which is the result for a hollow cone or a triangular plate.`,
        "Choosing D: assuming the centre of mass is at mid-height, as for a cylinder.",
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-rigid-body-p3",
      subtopic: "non-uniform-density",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 150,
      unit: "cm",
      stem: md`A rod of length $2\ \text{m}$ lies along the $x$-axis from $x = 0$ to $x = 2\ \text{m}$. Its linear mass density is $\lambda = kx^2$, where $k$ is a constant. Find the $x$-coordinate of its centre of mass, in centimetres.`,
      hints: [
        md`$x_{\text{cm}} = \dfrac{\int_0^L x\lambda\,dx}{\int_0^L \lambda\,dx}$.`,
        md`$\int_0^L kx^3\,dx = kL^4/4$ and $\int_0^L kx^2\,dx = kL^3/3$.`,
      ],
      solution: md`$$x_{\text{cm}} = \frac{\int_0^L kx^3\,dx}{\int_0^L kx^2\,dx} = \frac{kL^4/4}{kL^3/3} = \frac{3L}{4} = \frac{3 \times 2}{4} = 1.5\ \text{m} = 150\ \text{cm}.$$

The constant $k$ cancels. The centre of mass is well past the midpoint because the density grows rapidly toward $x = L$.`,
      commonMistakes: [
        md`Answering 100 cm: taking the midpoint as for a uniform rod.`,
        md`Using $M = \lambda L$ with $\lambda$ evaluated at one point, instead of integrating.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-rigid-body-p4",
      subtopic: "composite-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`From a uniform square plate of side $a$, a square piece of side $a/2$ is cut away from one corner. How far is the centre of mass of the remaining L-shaped plate from the centre of the original square?`,
      options: [
        { id: "A", text: md`$\dfrac{a}{12}$` },
        { id: "B", text: md`$\dfrac{\sqrt{2}\,a}{12}$` },
        { id: "C", text: md`$\dfrac{\sqrt{2}\,a}{16}$` },
        { id: "D", text: md`$\dfrac{\sqrt{2}\,a}{4}$` },
      ],
      correct: "B",
      hints: [
        md`Put the origin at the centre of the full square. The removed square has one quarter of the mass, with its centre at $(a/4, a/4)$.`,
        md`Use $x_{\text{cm}} = -\dfrac{M_2x_2}{M_1 - M_2}$ for each coordinate, then find the distance.`,
      ],
      solution: md`Let the full plate have mass $4m$ (centre of mass at the origin). The removed square has mass $m$ (a quarter of the area), with centre of mass at $(a/4, a/4)$. The remaining mass is $3m$:

$$x_{\text{cm}} = \frac{4m(0) - m(a/4)}{3m} = -\frac{a}{12}, \qquad y_{\text{cm}} = -\frac{a}{12}.$$

Distance from the centre:

$$d = \sqrt{\left(\frac{a}{12}\right)^2 + \left(\frac{a}{12}\right)^2} = \frac{\sqrt{2}\,a}{12},$$

along the diagonal, away from the removed corner.`,
      commonMistakes: [
        md`Choosing $a/12$: that is only one coordinate of the shift.`,
        md`Choosing $\sqrt{2}a/16$: dividing by the full mass $4m$ instead of the remaining $3m$.`,
        md`Choosing $\sqrt{2}a/4$: that is the distance of the removed square's centre, not the shift.`,
      ],
    },
    {
      key: "centre-of-mass-and-system-of-particles-rigid-body-p5",
      subtopic: "standard-results",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "numerical",
      answer: 1.57,
      tolerance: 0.01,
      unit: "cm",
      stem: md`A toy is made of a uniform solid cone of base radius $10\ \text{cm}$ and height $24\ \text{cm}$ glued base-to-face onto a uniform solid hemisphere of radius $10\ \text{cm}$ made of the same material, so that the base of the cone coincides with the flat face of the hemisphere. Find the distance of the toy's centre of mass from the common circular face, in centimetres, correct to two decimal places.`,
      hints: [
        md`Masses are proportional to volumes: cone $\tfrac13\pi R^2h$, hemisphere $\tfrac23\pi R^3$.`,
        md`Measured from the common face, the cone's centre of mass is $h/4 = 6\ \text{cm}$ on one side and the hemisphere's is $3R/8 = 3.75\ \text{cm}$ on the other side.`,
      ],
      solution: md`Take the common face as $y = 0$, positive toward the cone's apex.

- Cone: volume $\tfrac13\pi(10)^2(24) = 800\pi\ \text{cm}^3$; centre of mass at $y = +\tfrac{24}{4} = +6\ \text{cm}$.
- Hemisphere: volume $\tfrac23\pi(10)^3 = \tfrac{2000}{3}\pi \approx 666.7\pi\ \text{cm}^3$; centre of mass at $y = -\tfrac38(10) = -3.75\ \text{cm}$.

With the same density, masses are proportional to volumes (the factor $\pi$ cancels):

$$y_{\text{cm}} = \frac{800(6) - 666.7(3.75)}{800 + 666.7} = \frac{4800 - 2500}{1466.7} \approx 1.57\ \text{cm}.$$

The centre of mass is about $1.57\ \text{cm}$ from the common face, inside the cone.`,
      commonMistakes: [
        md`Measuring the cone's centre of mass from the apex ($h/4$ from the apex is $18\ \text{cm}$ from the base).`,
        md`Using $R/2$ (hollow hemisphere) instead of $3R/8$ for the solid hemisphere.`,
        "Giving both centres of mass the same sign, although they lie on opposite sides of the common face.",
      ],
    },
  ],
};
