import { md, type TopicContent } from "../../../types";

export const keplersLaws: TopicContent = {
  slug: "keplers-laws",
  name: "Kepler's laws of planetary motion",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Kepler's law of planetary motion",
    jee_advanced: "Kepler's law",
  },
  prerequisites: ["universal-law-of-gravitation"],
  subtopics: [
    { slug: "law-of-orbits", name: "First law: elliptical orbits" },
    { slug: "law-of-areas", name: "Second law: equal areas and angular momentum" },
    { slug: "law-of-periods", name: "Third law: periods and orbit sizes" },
  ],
  objectives: [
    "State Kepler's three laws and describe an elliptical orbit by its semi-major axis, eccentricity, perihelion and aphelion.",
    "Derive the law of areas from conservation of angular momentum and use it to relate speeds at perihelion and aphelion.",
    "Derive T² = 4π²r³/(GM) for a circular orbit and apply T² ∝ a³ to compare orbits around the same central body.",
    "Calculate the mass of a central body from the period and radius of an orbit around it.",
  ],
  misconceptions: [
    "Thinking the Sun sits at the centre of the ellipse: it sits at one focus, so the planet's distance from the Sun changes around the orbit.",
    "Believing a planet moves at constant speed: by the law of areas it moves fastest at perihelion and slowest at aphelion.",
    "Using the aphelion distance or the perihelion distance in T² ∝ a³: the law uses the semi-major axis, the average of the two.",
    "Expecting a heavier planet to have a different period in the same orbit: for m ≪ M the period depends only on the central mass and the orbit size.",
  ],
  keyFormulas: [
    { latex: String.raw`a = \frac{r_p + r_a}{2}, \quad r_p = a(1 - e), \quad r_a = a(1 + e)`, description: "Semi-major axis and the closest and farthest distances" },
    { latex: String.raw`\frac{dA}{dt} = \frac{L}{2m} = \text{constant}`, description: "Areal velocity (law of areas)" },
    { latex: String.raw`v_p r_p = v_a r_a`, description: "Speeds at perihelion and aphelion (velocity perpendicular to the radius there)" },
    { latex: String.raw`T^2 = \frac{4\pi^2}{GM}\,a^3`, description: "Law of periods (m ≪ M)" },
    { latex: String.raw`\frac{T_1^2}{T_2^2} = \frac{a_1^3}{a_2^3}`, description: "Comparing two orbits around the same central body" },
  ],
  lesson: {
    title: "Kepler's Laws of Planetary Motion",
    overview: md`Using decades of naked-eye observations by Tycho Brahe, Johannes Kepler found three rules that every planet obeys. Kepler could not explain them; Newton later showed that all three follow from an inverse-square gravitational force. In this lesson you will meet the ellipse and its vocabulary, see why the law of areas is really conservation of angular momentum, derive the law of periods for a circular orbit, and use these laws to compare orbits and to "weigh" a planet or star from the motion of something orbiting it.`,
    sections: [
      {
        kind: "concept",
        id: "first-law",
        title: "First law: orbits are ellipses",
        markdown: md`**Law of orbits.** Every planet moves in an ellipse with the Sun at one **focus**.

An ellipse is the set of points whose distances from two fixed points (the foci) add up to a constant. Its vocabulary:

| Term | Meaning |
|---|---|
| Semi-major axis $a$ | Half the longest diameter |
| Semi-minor axis $b$ | Half the shortest diameter |
| Eccentricity $e$ | Distance from centre to focus is $ae$; $0 \le e < 1$, and $b = a\sqrt{1 - e^2}$ |
| Perihelion $P$ | Point nearest the Sun: $r_p = a(1 - e)$ |
| Aphelion $A$ | Point farthest from the Sun: $r_a = a(1 + e)$ |

Two useful consequences:

$$
a = \frac{r_p + r_a}{2}, \qquad e = \frac{r_a - r_p}{r_a + r_p}.
$$

A circle is the special case $e = 0$, with both foci at the centre. Planetary orbits are close to circles (the Earth's $e \approx 0.017$), which is why the circular-orbit results in this chapter work so well for planets. Comets have highly elongated orbits ($e$ close to $1$). For satellites around the Earth the same words become **perigee** and **apogee**.`,
      },
      {
        kind: "concept",
        id: "second-law",
        title: "Second law: equal areas in equal times",
        markdown: md`**Law of areas.** The line joining the Sun and a planet sweeps out equal areas in equal intervals of time.

**Why it is true.** In a short time $dt$ the planet, at distance $r$, turns through a small angle $d\theta$. The swept region is a thin triangle with base $r$ and height $r\,d\theta$:

$$
dA = \tfrac12 r^2\,d\theta \quad\Rightarrow\quad \frac{dA}{dt} = \tfrac12 r^2\,\omega.
$$

The angular momentum of the planet about the Sun is $L = mr^2\omega$, so

$$
\frac{dA}{dt} = \frac{L}{2m}.
$$

Gravity on the planet points straight at the Sun, so its torque about the Sun is zero ($\vec{r} \times \vec{F} = 0$) and $L$ is constant. Hence the areal velocity is constant. The law of areas holds for **any** central force, not just gravity.

**Speed changes around the orbit.** At perihelion and aphelion the velocity is perpendicular to the radius, so $L = mvr$ exactly at those two points:

$$
m v_p r_p = m v_a r_a \quad\Rightarrow\quad \frac{v_p}{v_a} = \frac{r_a}{r_p}.
$$

The planet moves fastest at perihelion and slowest at aphelion. (The Earth is nearest the Sun in early January, and moves about $3.5\%$ faster then than in early July.) The angular speed varies even more strongly: since $r^2\omega$ is constant, $\omega_p/\omega_a = (r_a/r_p)^2$.`,
      },
      {
        kind: "concept",
        id: "third-law",
        title: "Third law: periods and orbit sizes",
        markdown: md`**Law of periods.** The square of a planet's period is proportional to the cube of the semi-major axis of its orbit: $T^2 \propto a^3$.

**Derivation for a circular orbit.** For a planet of mass $m$ in a circle of radius $r$ around a much heavier body of mass $M$, gravity supplies the centripetal force:

$$
\frac{GMm}{r^2} = m\omega^2 r = m\left(\frac{2\pi}{T}\right)^2 r.
$$

The planet's mass cancels, and

$$
T^2 = \frac{4\pi^2}{GM}\,r^3.
$$

For an ellipse, Newton showed that the same formula holds with $r$ replaced by the semi-major axis $a$.

**What it tells you.**

- The constant $4\pi^2/(GM)$ depends only on the **central** body. So all planets of the Sun share one value of $T^2/a^3$, and all satellites of the Earth share another.
- Comparing two orbits about the same body: $\dfrac{T_1}{T_2} = \left(\dfrac{a_1}{a_2}\right)^{3/2}$.
- Measuring $T$ and $r$ for any orbiting body gives the mass of what it orbits: $M = \dfrac{4\pi^2 r^3}{GT^2}$.

Using years and astronomical units (AU, the mean Earth–Sun distance) for the Sun's planets, the Earth gives $T = 1$ for $a = 1$, so simply $T^2 = a^3$.`,
      },
      {
        kind: "concept",
        id: "speeds-at-apsides",
        title: "Speeds at perihelion and aphelion from two conservation laws",
        markdown: md`The law of areas gives only the **ratio** of the speeds. To find the speeds themselves, also use conservation of mechanical energy (gravity is conservative). Between perihelion and aphelion:

$$
v_p r_p = v_a r_a, \qquad \tfrac12 m v_p^2 - \frac{GMm}{r_p} = \tfrac12 m v_a^2 - \frac{GMm}{r_a}.
$$

Eliminating $v_a$:

$$
v_p = \sqrt{\frac{2GM\,r_a}{r_p(r_p + r_a)}}, \qquad v_a = \sqrt{\frac{2GM\,r_p}{r_a(r_p + r_a)}}.
$$

Putting these back into the energy gives the total energy of the orbit,

$$
E = -\frac{GMm}{r_p + r_a} = -\frac{GMm}{2a},
$$

which depends only on the semi-major axis. For a circle ($r_p = r_a = r$) both speeds reduce to $\sqrt{GM/r}$, the orbital speed you will meet again in the satellite topic.`,
      },
      {
        kind: "example",
        id: "example-mars",
        title: "Worked example: the Martian year",
        problem: md`The orbit of Mars has a semi-major axis of $1.52\ \text{AU}$. How long is a Martian year, in Earth years?`,
        solution: md`Both planets orbit the Sun, so $T^2 \propto a^3$ with the same constant. Compare with the Earth ($a = 1\ \text{AU}$, $T = 1\ \text{year}$):

$$\frac{T_{\text{Mars}}}{T_{\text{Earth}}} = \left(\frac{a_{\text{Mars}}}{a_{\text{Earth}}}\right)^{3/2} = (1.52)^{3/2}.$$

$$(1.52)^{3/2} = 1.52 \times \sqrt{1.52} = 1.52 \times 1.233 = 1.874.$$

**Answer:** a Martian year is about $1.87$ Earth years (about 685 days). We never needed $G$ or the Sun's mass: ratios do all the work when both orbits share a central body.`,
      },
      {
        kind: "example",
        id: "example-comet",
        title: "Worked example: a long-period comet",
        problem: md`A comet's closest distance from the Sun is $0.50\ \text{AU}$ and its farthest is $31.5\ \text{AU}$. At its closest approach it moves at $59\ \text{km/s}$. Find (a) its speed at its farthest point, (b) its orbital period in years, and (c) the eccentricity of its orbit.`,
        solution: md`**(a)** At perihelion and aphelion the velocity is perpendicular to the radius, so angular momentum gives $v_p r_p = v_a r_a$:

$$v_a = v_p\,\frac{r_p}{r_a} = 59 \times \frac{0.50}{31.5} = \frac{59}{63} \approx 0.94\ \text{km/s}.$$

**(b)** Semi-major axis $a = \dfrac{0.50 + 31.5}{2} = 16\ \text{AU}$. With $T^2 = a^3$ in years and AU,

$$T = 16^{3/2} = \left(\sqrt{16}\right)^3 = 4^3 = 64\ \text{years}.$$

**(c)** $e = \dfrac{r_a - r_p}{r_a + r_p} = \dfrac{31.0}{32.0} \approx 0.97$, a very elongated ellipse.

The comet crawls through the outer solar system at under $1\ \text{km/s}$ and whips past the Sun at $59\ \text{km/s}$, sixty-three times faster, spending most of its 64 years far from the Sun.`,
      },
      {
        kind: "check",
        id: "check-areal-velocity",
        title: "Quick check",
        prompt: md`Kepler's second law (equal areas in equal times) is a direct consequence of the conservation of which quantity for the planet?`,
        options: [
          { id: "A", text: "Linear momentum" },
          { id: "B", text: "Angular momentum about the Sun" },
          { id: "C", text: "Kinetic energy" },
          { id: "D", text: "Speed" },
        ],
        correctOptionId: "B",
        explanation: md`The areal velocity is $\dfrac{dA}{dt} = \dfrac{L}{2m}$. Gravity points towards the Sun, so it exerts no torque about the Sun and $L$ stays constant. Linear momentum, kinetic energy and speed all change around an elliptical orbit.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **First law:** ellipse with the Sun at a focus; $a = \tfrac12(r_p + r_a)$, $r_p = a(1 - e)$, $r_a = a(1 + e)$.
- **Second law:** $\dfrac{dA}{dt} = \dfrac{L}{2m}$ is constant because gravity exerts no torque about the Sun; $v_p r_p = v_a r_a$, and $\omega_p/\omega_a = (r_a/r_p)^2$.
- **Third law:** $T^2 = \dfrac{4\pi^2}{GM}a^3$, independent of the orbiting body's mass; for orbits around the same body $T \propto a^{3/2}$.
- In years and AU for the Sun's planets: $T^2 = a^3$.
- Mass of a central body: $M = \dfrac{4\pi^2 r^3}{GT^2}$.
- Speeds themselves need energy conservation too; the total energy is $E = -\dfrac{GMm}{2a}$.`,
      },
    ],
  },
  notes: md`## Kepler's laws

### First law (orbits)
Each planet moves in an ellipse with the Sun at one focus.
- Semi-major axis $a$, eccentricity $e$ ($0 \le e < 1$), semi-minor axis $b = a\sqrt{1 - e^2}$.
- Perihelion $r_p = a(1 - e)$; aphelion $r_a = a(1 + e)$.
- $a = \dfrac{r_p + r_a}{2}$, $\ e = \dfrac{r_a - r_p}{r_a + r_p}$.
- Around the Earth: perigee and apogee.

### Second law (areas)
The Sun–planet line sweeps equal areas in equal times.
$$\frac{dA}{dt} = \frac12 r^2\omega = \frac{L}{2m} = \text{constant}$$
- Cause: gravity is central, so there is no torque about the Sun and $L$ is conserved.
- At perihelion and aphelion ($\vec v \perp \vec r$): $v_p r_p = v_a r_a$.
- Angular speeds: $\omega_p/\omega_a = (r_a/r_p)^2$.
- Time to cover part of the orbit $=$ (area swept) $\div$ (areal velocity); the whole ellipse has area $\pi ab$.

### Third law (periods)
$$T^2 = \frac{4\pi^2}{GM}\,a^3$$
- Derived for a circle from $GMm/r^2 = m(2\pi/T)^2 r$; for an ellipse use $a$.
- Depends only on the central mass $M$ (assumes $m \ll M$).
- Same central body: $T_1/T_2 = (a_1/a_2)^{3/2}$.
- Sun's planets in years and AU: $T^2 = a^3$.
- Mass of a central body: $M = \dfrac{4\pi^2 r^3}{GT^2}$.

### Speeds and energy in an elliptical orbit
$$v_p = \sqrt{\frac{2GMr_a}{r_p(r_p + r_a)}}, \qquad v_a = \sqrt{\frac{2GMr_p}{r_a(r_p + r_a)}}$$
$$E = -\frac{GMm}{2a}$$

### Common mistakes
- Putting the Sun at the centre of the ellipse.
- Using $r_p$ or $r_a$ instead of $a$ in the third law.
- Writing $L = mvr$ at a general point of the orbit: there it is $mvr\sin\phi$, with $\phi$ the angle between $\vec v$ and $\vec r$.
- Assuming the time from perihelion to the end of the minor axis is a quarter period: it is less, because the planet is fastest near perihelion.`,
  practice: [
    {
      key: "gravitation-kepler-p1",
      subtopic: "law-of-periods",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two planets move in circular orbits around the same star, with orbital radii in the ratio $1 : 4$. What is the ratio of their periods?`,
      options: [
        { id: "A", text: md`$1 : 4$` },
        { id: "B", text: md`$1 : 8$` },
        { id: "C", text: md`$1 : 16$` },
        { id: "D", text: md`$1 : 2$` },
      ],
      correct: "B",
      hints: [
        "Both orbit the same star, so the third law applies with the same constant.",
        md`$T \propto r^{3/2}$, and $4^{3/2} = (\sqrt4)^3$.`,
      ],
      solution: md`$$\frac{T_1}{T_2} = \left(\frac{r_1}{r_2}\right)^{3/2} = \left(\frac14\right)^{3/2} = \frac{1}{(\sqrt4)^3} = \frac18.$$

So the periods are in the ratio $1 : 8$.`,
      commonMistakes: [
        md`Taking $T \propto r$ ($1 : 4$) or $T \propto r^2$ ($1 : 16$).`,
        md`Taking $T \propto \sqrt r$ ($1 : 2$), which mixes up the exponent.`,
      ],
    },
    {
      key: "gravitation-kepler-p2",
      subtopic: "law-of-areas",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The distance of a planet from its star varies between $r$ (closest) and $3r$ (farthest) as it moves in its elliptical orbit. What is the ratio of its maximum speed to its minimum speed?`,
      options: [
        { id: "A", text: md`$3$` },
        { id: "B", text: md`$9$` },
        { id: "C", text: md`$\sqrt3$` },
        { id: "D", text: md`$\dfrac13$` },
      ],
      correct: "A",
      hints: [
        "Where in the orbit is the speed greatest, and where is it least?",
        md`At those two points $\vec v \perp \vec r$, so angular momentum gives $v_{\max}\,r = v_{\min}\,(3r)$.`,
      ],
      solution: md`The speed is greatest at the closest point and least at the farthest. At both points the velocity is perpendicular to the radius, so conservation of angular momentum gives

$$m v_{\max} r = m v_{\min} (3r) \;\Rightarrow\; \frac{v_{\max}}{v_{\min}} = 3.$$`,
      commonMistakes: [
        md`Choosing $9$: that is the ratio of the **angular** speeds, $\omega \propto 1/r^2$.`,
        md`Inverting the ratio and choosing $\dfrac13$.`,
      ],
    },
    {
      key: "gravitation-kepler-p3",
      subtopic: "law-of-periods",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 5.2,
      tolerance: 0.03,
      unit: "years",
      stem: md`An asteroid moves around the Sun in an elliptical orbit. Its closest distance from the Sun is $2.0\ \text{AU}$ and its farthest is $4.0\ \text{AU}$. The Earth's orbit has a radius of $1\ \text{AU}$ and a period of $1$ year. Find the asteroid's orbital period in years, correct to two decimal places.`,
      hints: [
        "Kepler's third law uses the semi-major axis, not the closest or farthest distance.",
        md`$a = \dfrac{2.0 + 4.0}{2} = 3.0\ \text{AU}$, and in these units $T^2 = a^3$.`,
      ],
      solution: md`Semi-major axis:

$$a = \frac{r_p + r_a}{2} = \frac{2.0 + 4.0}{2} = 3.0\ \text{AU}.$$

Comparing with the Earth (same central body), $T^2 = a^3$ in years and AU:

$$T = 3^{3/2} = 3\sqrt3 \approx 5.20\ \text{years}.$$`,
      commonMistakes: [
        md`Using the aphelion distance: $4^{3/2} = 8$ years.`,
        md`Using the perihelion distance: $2^{3/2} \approx 2.83$ years.`,
      ],
    },
    {
      key: "gravitation-kepler-p4",
      subtopic: "law-of-areas",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "single_correct",
      stem: md`A planet moves around the Sun in an elliptical orbit of eccentricity $e = 0.5$. The minor axis of the ellipse divides the orbit into two halves: one containing the perihelion and one containing the aphelion. What is the ratio of the time the planet spends on the aphelion side of the minor axis to the time it spends on the perihelion side?`,
      options: [
        { id: "A", text: md`$\dfrac{\pi + 1}{\pi - 1}$` },
        { id: "B", text: md`$3$` },
        { id: "C", text: md`$1$` },
        { id: "D", text: md`$\dfrac{\pi + 2}{\pi - 2}$` },
      ],
      correct: "A",
      hints: [
        "By the law of areas, time is proportional to the area swept by the line from the Sun. The Sun is at a focus, a distance ae from the centre on the perihelion side.",
        md`The area swept on the perihelion side is half the ellipse minus the triangle formed by the Sun and the two ends of the minor axis: $\dfrac{\pi ab}{2} - \dfrac12(2b)(ae)$.`,
      ],
      solution: md`Let the semi-axes be $a$ and $b$. The Sun $S$ is at a focus, a distance $ae$ from the centre, on the perihelion side. Call the ends of the minor axis $B$ and $B'$.

While the planet goes from $B$ through perihelion to $B'$, the line $SP$ sweeps the region bounded by $SB$, the arc and $B'S$. That region is the half-ellipse on the perihelion side **minus** the triangle $SBB'$ (base $2b$, height $ae$):

$$A_1 = \frac{\pi ab}{2} - \frac12 (2b)(ae) = \frac{\pi ab}{2} - abe.$$

The other side sweeps the rest of the ellipse:

$$A_2 = \pi ab - A_1 = \frac{\pi ab}{2} + abe.$$

Since the areal velocity is constant, times are in the ratio of areas:

$$\frac{t_2}{t_1} = \frac{\pi/2 + e}{\pi/2 - e} = \frac{\pi + 2e}{\pi - 2e} = \frac{\pi + 1}{\pi - 1} \approx 1.93 \quad (e = 0.5).$$`,
      commonMistakes: [
        md`Choosing $3$: that is the ratio of aphelion to perihelion distance, $\dfrac{1 + e}{1 - e}$, not a ratio of times.`,
        md`Choosing $1$: the two halves have equal geometric area, but they are not swept equally fast, because the planet moves faster near perihelion.`,
        md`Dropping the $\tfrac12$ in the triangle's area, which gives $\dfrac{\pi + 2}{\pi - 2}$.`,
      ],
    },
    {
      key: "gravitation-kepler-p5",
      subtopic: "law-of-periods",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "integer",
      answer: 6,
      unit: "× 10²⁴ kg",
      stem: md`The Moon moves around the Earth in a nearly circular orbit of radius $3.84 \times 10^8\ \text{m}$ with a period of $27.3$ days. Using $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, the mass of the Earth comes out as $n \times 10^{24}\ \text{kg}$. Find $n$, rounded to the nearest integer.`,
      hints: [
        md`Rearrange the third law: $M = \dfrac{4\pi^2 r^3}{GT^2}$.`,
        md`Convert the period to seconds: $T = 27.3 \times 86\,400\ \text{s} \approx 2.36 \times 10^6\ \text{s}$.`,
      ],
      solution: md`$T = 27.3 \times 86\,400 = 2.359 \times 10^6\ \text{s}$, so $T^2 = 5.564 \times 10^{12}\ \text{s}^2$, and $r^3 = (3.84 \times 10^8)^3 = 5.662 \times 10^{25}\ \text{m}^3$.

$$M = \frac{4\pi^2 r^3}{GT^2} = \frac{39.48 \times 5.662 \times 10^{25}}{6.67 \times 10^{-11} \times 5.564 \times 10^{12}} = \frac{2.235 \times 10^{27}}{371.1} \approx 6.02 \times 10^{24}\ \text{kg}.$$

So $n = 6$. The Moon's own mass does not enter: the period depends only on the mass being orbited.`,
      commonMistakes: [
        "Leaving the period in days, which gives a mass wrong by a factor of 86 400².",
        md`Using $2\pi$ instead of $4\pi^2$ in the numerator.`,
      ],
    },
  ],
};
