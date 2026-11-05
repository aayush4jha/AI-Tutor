import { md, type TopicContent } from "../../../types";

export const geostationaryOrbits: TopicContent = {
  slug: "geostationary-orbits",
  name: "Geostationary orbits",
  difficulty: 3,
  estimatedMinutes: 45,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Geostationary orbits",
  },
  prerequisites: ["satellite-motion"],
  subtopics: [
    { slug: "conditions", name: "Conditions for a geostationary orbit" },
    { slug: "radius-and-speed", name: "Radius, height and speed" },
    { slug: "coverage-and-uses", name: "Coverage, uses and polar satellites" },
  ],
  objectives: [
    "State the conditions a geostationary orbit must satisfy, and distinguish geostationary from geosynchronous orbits.",
    "Calculate the radius, height and speed of a geostationary orbit from G, M and the Earth's rotation period.",
    "Determine the part of the Earth's surface visible from a geostationary satellite, including the highest latitude it can serve.",
    "Compare geostationary and polar satellites and explain what each is used for.",
  ],
  misconceptions: [
    "Thinking a geostationary satellite can hover over any city: it must orbit in the equatorial plane, so it can stay fixed only above a point on the equator.",
    "Believing any satellite with a 24-hour period is geostationary: an inclined or elliptical orbit with that period is geosynchronous but drifts north and south (and east and west) in the sky.",
    "Thinking a heavier satellite needs a different geostationary height: the radius depends only on the Earth's mass and rotation period.",
    "Assuming the period is exactly 24 h: the Earth turns once relative to the stars in a sidereal day of about 23 h 56 min, and that is the period required (24 h is a common approximation in problems).",
  ],
  keyFormulas: [
    { latex: String.raw`r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3}`, description: "Radius of the geostationary orbit, with T the Earth's rotation period" },
    { latex: String.raw`r \approx 4.22 \times 10^7\ \text{m} \approx 6.6R, \quad h \approx 3.58 \times 10^7\ \text{m}`, description: "Numerical values for the Earth" },
    { latex: String.raw`v = \frac{2\pi r}{T} = \left(\frac{2\pi GM}{T}\right)^{1/3} \approx 3.07\ \text{km/s}`, description: "Orbital speed of a geostationary satellite" },
    { latex: String.raw`\cos\theta = \frac{R}{r}`, description: "Half-angle (at the Earth's centre) of the region visible from the satellite" },
  ],
  lesson: {
    title: "Geostationary Orbits",
    overview: md`A dish antenna on a rooftop in Chennai points at one fixed spot in the sky and never needs to track. The satellite it talks to is moving at about $3\ \text{km/s}$, yet it appears motionless because it circles the Earth exactly as fast as the Earth turns. In this lesson you will see what conditions such a **geostationary** orbit must meet, calculate its radius and speed, find how much of the Earth one satellite can see, and compare geostationary satellites with the low polar satellites used for mapping and remote sensing.`,
    sections: [
      {
        kind: "concept",
        id: "conditions",
        title: "What makes an orbit geostationary",
        markdown: md`A **geostationary** satellite stays above the same point on the Earth's surface. For that, all four conditions below must hold.

1. **Same period as the Earth's rotation.** The satellite must complete one revolution in the time the Earth takes to turn once **relative to the distant stars**: the sidereal day, $23\ \text{h}\ 56\ \text{min}\ 4\ \text{s} \approx 86\,164\ \text{s}$. (The 24-hour solar day is slightly longer because the Earth also moves along its orbit around the Sun. Many textbook problems simply use $24\ \text{h}$; the difference changes the radius by only about $0.2\%$.)
2. **Same direction.** It must move from west to east, the direction of the Earth's spin.
3. **Equatorial plane.** The centre of every orbit is the centre of the Earth, so the orbital plane passes through the centre. If the plane were tilted, the satellite would spend half of each orbit north of the equator and half south of it, and could not stay above a fixed point. Only an orbit in the equatorial plane avoids this.
4. **Circular.** In an elliptical orbit the angular speed varies (law of areas), so the satellite would run ahead of and behind the Earth's rotation.

**Geosynchronous versus geostationary.** Any orbit with a period of one sidereal day is **geosynchronous**. Only the circular, equatorial, eastward one is geostationary. A geosynchronous satellite in an inclined orbit returns to the same place in the sky every day, but during the day it traces a figure-of-eight north and south of the equator.

**A consequence.** Since the satellite can hover only above the equator, a geostationary satellite can never be directly overhead in India (which lies north of the equator). Indian dishes point south, and they tilt lower towards the horizon the farther north they are.`,
      },
      {
        kind: "concept",
        id: "radius-and-speed",
        title: "Radius, height and speed",
        markdown: md`Kepler's third law for a circular orbit, $T^2 = \dfrac{4\pi^2 r^3}{GM}$, gives

$$
r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3}.
$$

With $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, $M = 5.97 \times 10^{24}\ \text{kg}$ and $T = 86\,164\ \text{s}$:

$$
GM = 3.982 \times 10^{14}\ \text{m}^3/\text{s}^2, \qquad r^3 = \frac{3.982 \times 10^{14} \times (86\,164)^2}{39.48} = 7.49 \times 10^{22}\ \text{m}^3,
$$

$$
r \approx 4.22 \times 10^7\ \text{m} = 42\,200\ \text{km} \approx 6.6R.
$$

The height above the surface is $h = r - R \approx 42\,150 - 6400 \approx 35\,800\ \text{km}$ (about $5.6R$).

**Speed.**

$$
v = \frac{2\pi r}{T} = \frac{2\pi \times 4.215 \times 10^7}{86\,164} \approx 3.07 \times 10^3\ \text{m/s}.
$$

This is much slower than the $7.9\ \text{km/s}$ of a low orbit, as $v \propto 1/\sqrt r$ requires.

**One ring for everyone.** None of this depends on the satellite's mass. So every geostationary satellite in the world shares the same thin ring above the equator, and positions on it ("orbital slots") are allotted by international agreement.

**A ratio shortcut.** Compare with the Moon, which orbits at $3.84 \times 10^5\ \text{km}$ with a sidereal period of $27.3$ days. Taking the geostationary period as one day, $r = 3.84 \times 10^5 \times (1/27.3)^{2/3} \approx 42\,350\ \text{km}$, within about $0.5\%$ of the direct calculation, without needing $G$ or $M$.`,
      },
      {
        kind: "concept",
        id: "coverage-and-uses",
        title: "How much of the Earth one satellite sees",
        markdown: md`From a height $r$, the satellite sees the Earth up to the points where its line of sight just grazes the surface. At such a point the line of sight is perpendicular to the Earth's radius, so the angle $\theta$ at the Earth's centre between the sub-satellite point and the edge of the visible region satisfies

$$
\cos\theta = \frac{R}{r}.
$$

For a geostationary satellite, $R/r = 6400/42\,200 \approx 0.152$, so $\theta \approx 81.3^\circ$.

- **Highest latitude served:** about $81^\circ$, north or south. The polar regions can never see a geostationary satellite.
- **Area covered:** a spherical cap of half-angle $\theta$ has area $2\pi R^2(1 - \cos\theta)$, a fraction $\tfrac12(1 - \cos\theta) \approx 42\%$ of the Earth's surface.
- **Along the equator** each satellite covers $2\theta \approx 163^\circ$ of longitude. Two satellites cannot cover all $360^\circ$, but **three**, spaced $120^\circ$ apart, cover the whole Earth except the polar caps.

**Uses.** Communication and television broadcasting (fixed dish antennas), weather observation of a whole hemisphere every few minutes, and navigation augmentation. India's INSAT and GSAT series are geostationary satellites. The drawback is distance: a signal makes a round trip of at least $2 \times 35\,800\ \text{km}$, a delay of about $0.24\ \text{s}$ at the speed of light.

**Polar satellites** take the opposite approach. They orbit low (typically $500$ to $900\ \text{km}$, periods of about $100\ \text{min}$) in a plane passing over the poles. The Earth turns beneath them, so on successive orbits they view different strips and eventually image the whole surface at high resolution. They are used for mapping, remote sensing and crop and forest monitoring; ISRO's remote-sensing satellites are of this type.`,
      },
      {
        kind: "example",
        id: "example-radius",
        title: "Worked example: the geostationary radius from first principles",
        problem: md`Using $GM = 4.0 \times 10^{14}\ \text{m}^3/\text{s}^2$ for the Earth, $R = 6400\ \text{km}$ and a rotation period of $24\ \text{h}$, find (a) the radius of the geostationary orbit, (b) its height above the surface, and (c) the satellite's speed.`,
        solution: md`**(a)** $T = 24 \times 3600 = 86\,400\ \text{s}$, so $T^2 = 7.465 \times 10^9\ \text{s}^2$.

$$r^3 = \frac{GMT^2}{4\pi^2} = \frac{4.0 \times 10^{14} \times 7.465 \times 10^9}{39.48} = 7.56 \times 10^{22}\ \text{m}^3.$$

$$r = \sqrt[3]{7.56 \times 10^{22}} \approx 4.23 \times 10^7\ \text{m} = 42\,300\ \text{km}.$$

**(b)** $h = r - R \approx 42\,300 - 6400 = 35\,900\ \text{km}$.

**(c)** $v = \dfrac{2\pi r}{T} = \dfrac{2\pi \times 4.23 \times 10^7}{86\,400} \approx 3.07 \times 10^3\ \text{m/s}$.

**Answer:** $r \approx 4.23 \times 10^7\ \text{m}$, $h \approx 3.59 \times 10^7\ \text{m}$, $v \approx 3.07\ \text{km/s}$. (With the sidereal day the radius comes out about $0.2\%$ smaller; the speed is almost unchanged.)`,
      },
      {
        kind: "example",
        id: "example-coverage",
        title: "Worked example: who can see the satellite?",
        problem: md`A geostationary satellite orbits at radius $42\,200\ \text{km}$; take $R = 6400\ \text{km}$. Find (a) the highest latitude from which it can be seen above the horizon, (b) the fraction of the Earth's surface from which it is visible, and (c) the time a radio signal takes to go from the point directly below the satellite up to it and back. Ignore atmospheric refraction; take $c = 3.0 \times 10^8\ \text{m/s}$.`,
        solution: md`**(a)** $\cos\theta = \dfrac{R}{r} = \dfrac{6400}{42\,200} = 0.1517$, so $\theta = 81.3^\circ$. An observer on the satellite's meridian at latitude $81.3^\circ$ sees it exactly on the horizon; at higher latitudes it is below the horizon.

**(b)** Fraction $= \tfrac12(1 - \cos\theta) = \tfrac12(1 - 0.1517) \approx 0.424$, about $42\%$.

**(c)** The distance from the sub-satellite point is $h = 42\,200 - 6400 = 35\,800\ \text{km}$. Round trip:

$$t = \frac{2 \times 3.58 \times 10^7}{3.0 \times 10^8} \approx 0.24\ \text{s}.$$

**Answer:** about $81^\circ$; about $42\%$ of the surface; about $0.24\ \text{s}$. A telephone call relayed by such a satellite has a noticeable pause of about half a second between question and reply.`,
      },
      {
        kind: "check",
        id: "check-not-required",
        title: "Quick check",
        prompt: md`Which of the following is **not** a requirement for a satellite to be geostationary?`,
        options: [
          { id: "A", text: "Its period must equal the Earth's rotation period about its axis." },
          { id: "B", text: "Its orbit must lie in the Earth's equatorial plane." },
          { id: "C", text: "It must revolve from west to east." },
          { id: "D", text: "Its mass must have a particular value." },
        ],
        correctOptionId: "D",
        explanation: md`The orbit radius $r = (GMT^2/4\pi^2)^{1/3}$ contains only the Earth's mass $M$ and the period $T$, not the satellite's mass. Matching the period (A) and direction (C) of the Earth's spin, in the equatorial plane (B), are all essential.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Geostationary: period one sidereal day ($\approx 23\ \text{h}\ 56\ \text{min}$; often taken as $24\ \text{h}$), west to east, circular, in the equatorial plane.
- Geosynchronous: any orbit with that period; it is geostationary only if it also meets the other conditions.
- $r = (GMT^2/4\pi^2)^{1/3} \approx 42\,200\ \text{km} \approx 6.6R$; $h \approx 35\,800\ \text{km}$; $v \approx 3.07\ \text{km/s}$; independent of the satellite's mass.
- Visible region: $\cos\theta = R/r$, $\theta \approx 81^\circ$; about $42\%$ of the surface; three satellites cover all but the polar caps.
- Uses: communication, broadcasting, weather. Round-trip signal delay about $0.24\ \text{s}$.
- Polar satellites: low, short-period orbits over the poles; they scan the whole Earth for mapping and remote sensing.`,
      },
    ],
  },
  notes: md`## Geostationary orbits

### Conditions
A satellite stays above one point of the Earth only if its orbit is:
1. of period equal to the Earth's rotation period relative to the stars (sidereal day, $86\,164\ \text{s} \approx 23\ \text{h}\ 56\ \text{min}$; many problems use $24\ \text{h}$);
2. in the same sense as the Earth's spin (west to east);
3. in the equatorial plane;
4. circular.

**Geosynchronous** = period of one sidereal day only. Inclined geosynchronous orbits trace a figure-of-eight in the sky.

### Radius, height and speed
$$r = \left(\frac{GMT^2}{4\pi^2}\right)^{1/3}$$
- $r \approx 4.22 \times 10^7\ \text{m} \approx 42\,200\ \text{km} \approx 6.6R$.
- $h = r - R \approx 35\,800\ \text{km} \approx 5.6R$.
- $v = \dfrac{2\pi r}{T} = \left(\dfrac{2\pi GM}{T}\right)^{1/3} \approx 3.07\ \text{km/s}$.
- Angular velocity $= 7.29 \times 10^{-5}\ \text{rad/s}$, the same as the Earth's.
- Independent of the satellite's mass.

### Scaling from the geostationary orbit
For any other circular orbit around the Earth, $T \propto r^{3/2}$:
$$T = T_{\text{geo}}\left(\frac{r}{r_{\text{geo}}}\right)^{3/2}$$

### Coverage
- Half-angle at the Earth's centre: $\cos\theta = R/r \approx 0.152$, $\theta \approx 81.3^\circ$.
- Highest latitude from which the satellite is visible: about $81^\circ$.
- Fraction of the surface visible: $\tfrac12(1 - \cos\theta) \approx 42\%$.
- Three satellites $120^\circ$ apart cover the Earth except the polar caps.
- Minimum round-trip signal delay: $2h/c \approx 0.24\ \text{s}$.

### Uses and comparison

| | Geostationary | Polar |
|---|---|---|
| Height | about $35\,800\ \text{km}$ | about $500$–$900\ \text{km}$ |
| Period | one sidereal day | about $100\ \text{min}$ |
| Plane | equatorial | through the poles |
| View | fixed hemisphere view | whole Earth in strips, high resolution |
| Uses | communication, TV, weather | mapping, remote sensing |

### Common mistakes
- Placing a geostationary satellite above a city that is not on the equator.
- Using $h$ instead of $r$ in Kepler's law or in $\cos\theta = R/r$.
- Thinking the satellite's mass affects the orbit.
- Assuming the satellite is at rest: it moves at about $3\ \text{km/s}$.`,
  practice: [
    {
      key: "gravitation-geo-p1",
      subtopic: "conditions",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A satellite moves from west to east in a circular orbit whose period equals the Earth's rotation period, but its orbital plane is inclined at $30^\circ$ to the equatorial plane. Which description is correct?`,
      options: [
        { id: "A", text: "It is geostationary, because its period matches the Earth's rotation." },
        { id: "B", text: "It is geosynchronous but not geostationary: seen from the ground it drifts north and south of the equator during each day." },
        { id: "C", text: "Such an orbit is impossible, because every orbit with this period must lie in the equatorial plane." },
        { id: "D", text: "It is geostationary, but only above places at latitude 30°." },
      ],
      correct: "B",
      hints: [
        "Matching the period is one condition. What else must hold for the satellite to stay above one point?",
        "Half of each orbit in an inclined plane lies north of the equator and half lies south of it.",
      ],
      solution: md`Any orbit with a period of one sidereal day is **geosynchronous**: the satellite returns to the same position in the sky at the same time each day. But in an inclined orbit the satellite spends half of each revolution north of the equatorial plane and half south of it, so it cannot stay above a fixed point. Seen from the ground it traces a figure-of-eight between latitudes $30^\circ$ N and $30^\circ$ S.

To be **geostationary** the orbit must also be circular, eastward **and** equatorial.`,
      commonMistakes: [
        "Treating geosynchronous and geostationary as the same thing (A).",
        "Thinking the period fixes the plane of the orbit (C): it fixes only the radius.",
      ],
    },
    {
      key: "gravitation-geo-p2",
      subtopic: "radius-and-speed",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 100,
      type: "single_correct",
      stem: md`For this question, take the geostationary orbit to be at a height of $6R$ above the Earth's surface (where $R$ is the Earth's radius), with a period of $24\ \text{h}$. What is the period of a satellite in a circular orbit at a height of $2.5R$ above the surface?`,
      options: [
        { id: "A", text: md`$12\ \text{h}$` },
        { id: "B", text: md`$6\sqrt2\ \text{h}$` },
        { id: "C", text: md`$6\ \text{h}$` },
        { id: "D", text: md`$12\sqrt2\ \text{h}$` },
      ],
      correct: "B",
      hints: [
        md`Kepler's law uses distances from the centre: $7R$ and $3.5R$, not $6R$ and $2.5R$.`,
        md`$T \propto r^{3/2}$, and $\left(\tfrac12\right)^{3/2} = \dfrac{1}{2\sqrt2}$.`,
      ],
      solution: md`Orbit radii: $r_{\text{geo}} = R + 6R = 7R$ and $r = R + 2.5R = 3.5R$, so $r/r_{\text{geo}} = \tfrac12$.

$$T = 24\left(\frac12\right)^{3/2} = \frac{24}{2\sqrt2} = \frac{12}{\sqrt2} = 6\sqrt2\ \text{h} \approx 8.49\ \text{h}.$$`,
      commonMistakes: [
        md`Using the heights $6R$ and $2.5R$ instead of the radii, which gives $24 \times (2.5/6)^{3/2} \approx 6.5\ \text{h}$ (not among the options, but a common slip).`,
        md`Taking $T \propto r$ ($12\ \text{h}$) or $T \propto r^2$ ($6\ \text{h}$).`,
        md`Taking $T \propto \sqrt r$, which gives $12\sqrt2\ \text{h}$.`,
      ],
    },
    {
      key: "gravitation-geo-p3",
      subtopic: "radius-and-speed",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 3.07,
      tolerance: 0.02,
      unit: "km/s",
      stem: md`Find the orbital speed of a geostationary satellite. Take $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, the mass of the Earth $M = 5.97 \times 10^{24}\ \text{kg}$, and the Earth's rotation period (sidereal day) as $86\,164\ \text{s}$. Give your answer in km/s, correct to two decimal places.`,
      hints: [
        md`Combine $v = \dfrac{2\pi r}{T}$ with $v^2 = \dfrac{GM}{r}$ to eliminate $r$.`,
        md`$v^3 = \dfrac{2\pi GM}{T}$.`,
      ],
      solution: md`From $v = 2\pi r/T$ we have $r = vT/2\pi$. Substituting into $v^2 = GM/r$:

$$v^2 = \frac{2\pi GM}{vT} \;\Rightarrow\; v^3 = \frac{2\pi GM}{T}.$$

$$v^3 = \frac{2\pi \times 6.67 \times 10^{-11} \times 5.97 \times 10^{24}}{86\,164} = \frac{2.502 \times 10^{15}}{86\,164} = 2.904 \times 10^{10}\ \text{m}^3/\text{s}^3.$$

$$v = \sqrt[3]{2.904 \times 10^{10}} \approx 3.07 \times 10^3\ \text{m/s} = 3.07\ \text{km/s}.$$

(Equivalently, $r = 4.215 \times 10^7\ \text{m}$ and $v = 2\pi r/T$.) Using $T = 24\ \text{h}$ instead gives $3.07\ \text{km/s}$ as well, to this precision.`,
      commonMistakes: [
        md`Using $v = \sqrt{gR}$ (the speed of a low orbit, $7.9\ \text{km/s}$) instead of the speed at the geostationary radius.`,
        md`Computing $v = 2\pi h/T$ with the height $h$ instead of the radius $r$, which gives about $2.6\ \text{km/s}$.`,
      ],
    },
    {
      key: "gravitation-geo-p4",
      subtopic: "conditions",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`Which of the following statements about a geostationary communication satellite is/are correct?`,
      options: [
        { id: "A", text: "Its orbital angular velocity, in magnitude and direction, equals the angular velocity of the Earth's rotation about its axis." },
        { id: "B", text: "It could be kept permanently above New Delhi (latitude 28.6° N)." },
        { id: "C", text: "Its orbital speed is less than that of a satellite in a circular orbit just above the Earth's surface." },
        { id: "D", text: "If its mass were doubled, it would need a larger orbital radius to remain geostationary." },
      ],
      correct: ["A", "C"],
      hints: [
        "Think about each condition: period, direction, plane. Which plane must the orbit lie in?",
        md`Compare $v = \sqrt{GM/r}$ at $r \approx 6.6R$ with $r \approx R$. Does $m$ appear anywhere in the orbit's radius?`,
      ],
      solution: md`- **A — correct.** Same period and same sense of rotation, about an axis along the Earth's axis (the orbit is equatorial): the angular velocity vectors are equal.
- **B — incorrect.** The orbit must lie in the equatorial plane, so the satellite can stay fixed only above a point on the equator. New Delhi sees it at a fixed point in the southern sky, never overhead.
- **C — correct.** $v \propto 1/\sqrt r$: about $3.07\ \text{km/s}$ at $r \approx 6.6R$ compared with $7.9\ \text{km/s}$ near the surface.
- **D — incorrect.** $r = (GMT^2/4\pi^2)^{1/3}$ does not involve the satellite's mass.`,
      commonMistakes: [
        "Marking B: being stationary relative to the ground does not mean it can be stationed above any point.",
        md`Marking D: the satellite's mass cancels in $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$, so every geostationary satellite has the same orbit radius.`,
        "Rejecting C because the geostationary satellite travels a larger circle: it does, but it takes a whole day to do so, while a low satellite takes about 85 minutes.",
      ],
    },
    {
      key: "gravitation-geo-p5",
      subtopic: "coverage-and-uses",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A geostationary satellite orbits at a radius of $42\,200\ \text{km}$, and the Earth's radius is $6400\ \text{km}$. Ignoring atmospheric refraction and obstacles, what is the highest latitude from which the satellite can be seen above the horizon?`,
      options: [
        { id: "A", text: md`$8.7^\circ$` },
        { id: "B", text: md`$79.7^\circ$` },
        { id: "C", text: md`$81.3^\circ$` },
        { id: "D", text: md`$90^\circ$` },
      ],
      correct: "C",
      hints: [
        "At the edge of the visible region the line of sight to the satellite just grazes the surface, so it is perpendicular to the Earth's radius there.",
        md`In the right-angled triangle formed by the Earth's centre, the observer and the satellite, $\cos\theta = R/r$, where $\theta$ is the angle at the centre.`,
      ],
      solution: md`At the edge of the visible region the line of sight is tangent to the Earth, so the radius to the observer is perpendicular to it. In the right-angled triangle (Earth's centre $O$, observer $P$, satellite $S$), with the right angle at $P$:

$$\cos\theta = \frac{OP}{OS} = \frac{R}{r} = \frac{6400}{42\,200} = 0.1517 \;\Rightarrow\; \theta = 81.3^\circ.$$

The satellite is above the equator, so $\theta$ is measured from the equator along the satellite's meridian: the highest latitude from which it is visible is about $81.3^\circ$.`,
      commonMistakes: [
        md`Using $\sin\theta = R/r$, which gives $8.7^\circ$.`,
        md`Using the height $h = 35\,800\ \text{km}$ in place of the radius: $\cos\theta = 6400/35\,800$ gives $79.7^\circ$.`,
        "Assuming the satellite can see a full hemisphere (90°): that would need it to be infinitely far away.",
      ],
    },
  ],
};
