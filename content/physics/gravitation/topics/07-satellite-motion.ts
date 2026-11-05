import { md, type TopicContent } from "../../../types";

export const satelliteMotion: TopicContent = {
  slug: "satellite-motion",
  name: "Orbital velocity, period and energy of satellites",
  difficulty: 3,
  estimatedMinutes: 65,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "motion of a satellite, orbital velocity, time period and energy of satellite",
    jee_advanced: "Motion of planets and satellites in circular orbits",
  },
  prerequisites: ["keplers-laws", "gravitational-potential-energy", "escape-velocity"],
  subtopics: [
    { slug: "orbital-velocity", name: "Orbital velocity" },
    { slug: "time-period", name: "Time period and angular momentum" },
    { slug: "energy", name: "Kinetic, potential and total energy" },
    { slug: "orbit-changes", name: "Changing orbits, drag and weightlessness" },
  ],
  objectives: [
    "Derive the orbital speed v = √(GM/r) and period T = 2π√(r³/GM) of a satellite in a circular orbit, and evaluate them near the Earth's surface.",
    "Calculate the kinetic, potential and total energy of a satellite, and use K = −E and U = 2E.",
    "Calculate the energy needed to launch a satellite into orbit, to move it between orbits, and to make it escape.",
    "Explain why air drag makes a satellite speed up, and why astronauts in orbit feel weightless.",
  ],
  misconceptions: [
    "Thinking a heavier satellite needs a different speed for the same orbit: orbital speed and period are independent of the satellite's mass.",
    "Believing a higher orbit means a faster satellite: orbital speed decreases as the radius increases, while the period increases.",
    "Thinking air drag slows a satellite down: drag removes energy, the satellite sinks to a lower orbit, and its speed increases.",
    "Saying astronauts are weightless because there is no gravity in orbit: gravity there is still nearly as strong as on the ground; they float because they and their spacecraft fall together.",
  ],
  keyFormulas: [
    { latex: String.raw`v_o = \sqrt{\frac{GM}{r}} = \sqrt{\frac{gR^2}{R + h}}`, description: "Orbital speed in a circular orbit of radius r = R + h" },
    { latex: String.raw`T = 2\pi\sqrt{\frac{r^3}{GM}}`, description: "Period of a circular orbit" },
    { latex: String.raw`K = \frac{GMm}{2r}, \quad U = -\frac{GMm}{r}, \quad E = -\frac{GMm}{2r}`, description: "Energies of a satellite in a circular orbit" },
    { latex: String.raw`K = -E, \qquad U = 2E`, description: "Relations between the energies in a circular orbit" },
    { latex: String.raw`L = m\sqrt{GMr}`, description: "Angular momentum about the centre of the planet" },
  ],
  lesson: {
    title: "Satellites: Orbital Velocity, Period and Energy",
    overview: md`Newton imagined a cannon on a mountain firing balls faster and faster. Each lands farther away, until at one speed the ground curves away as fast as the ball falls, and the ball never lands: it is in orbit. In this lesson you will find that speed, the time an orbit takes, and the energy a satellite has. You will see why satellites in higher orbits move more slowly, why the energy of every orbit is negative, why air drag paradoxically speeds a satellite up, and why astronauts float.`,
    sections: [
      {
        kind: "concept",
        id: "orbital-velocity",
        title: "Orbital velocity",
        markdown: md`A satellite of mass $m$ moves in a circle of radius $r = R + h$ around a planet of mass $M$ (with $m \ll M$). The only force on it is gravity, and gravity supplies exactly the centripetal force:

$$
\frac{GMm}{r^2} = \frac{mv_o^2}{r} \quad\Rightarrow\quad v_o = \sqrt{\frac{GM}{r}}.
$$

Using $GM = gR^2$:

$$
v_o = \sqrt{\frac{gR^2}{R + h}} = R\sqrt{\frac{g}{R + h}}.
$$

**Key features.**

- **Independent of the satellite's mass.** A spanner dropped by an astronaut stays in the same orbit beside the spacecraft.
- **Decreases with radius**: $v_o \propto 1/\sqrt{r}$. Satellites in higher orbits move more slowly.
- **Near the surface** ($h \ll R$): $v_o \approx \sqrt{gR}$. With $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$, $v_o \approx 7.92\ \text{km/s}$. This is the minimum speed for any orbit around the Earth, and it equals $v_e/\sqrt2$.

**What if the speed is wrong?** At distance $r$, a satellite moving horizontally at exactly $v_o$ moves in a circle. Somewhat faster (but below $\sqrt2\,v_o$) and it moves in an ellipse with this point as its closest approach; at $\sqrt2\,v_o$ or more, it escapes. Slower than $v_o$ gives an ellipse with this point as the farthest; if that ellipse dips into the planet, the satellite crashes.`,
      },
      {
        kind: "concept",
        id: "time-period",
        title: "Time period and angular momentum",
        markdown: md`The period is the circumference divided by the speed:

$$
T = \frac{2\pi r}{v_o} = 2\pi r\sqrt{\frac{r}{GM}} = 2\pi\sqrt{\frac{r^3}{GM}}.
$$

This is Kepler's third law, $T^2 = \dfrac{4\pi^2}{GM}r^3$, for a circular orbit. In terms of $g$:

$$
T = 2\pi\sqrt{\frac{(R + h)^3}{gR^2}}.
$$

**Near the surface:** $T_0 = 2\pi\sqrt{R/g} = 2\pi\sqrt{6.4 \times 10^6/9.8} \approx 5.08 \times 10^3\ \text{s} \approx 84.6\ \text{min}$. No satellite around the Earth can complete an orbit faster than this. The International Space Station, about $400\ \text{km}$ up, takes about $92\ \text{min}$.

**Scaling.** $T \propto r^{3/2}$. A satellite at $r = 2R$ (height $h = R$) has a period $2^{3/2} = 2\sqrt2$ times $T_0$.

**Angular momentum** about the planet's centre (velocity perpendicular to radius):

$$
L = mv_o r = m\sqrt{GMr},
$$

so $L \propto \sqrt{r}$: higher orbits carry more angular momentum even though they are slower.`,
      },
      {
        kind: "concept",
        id: "energy",
        title: "Energy of a satellite",
        markdown: md`From $mv_o^2 = GMm/r$:

$$
K = \tfrac12 mv_o^2 = \frac{GMm}{2r}, \qquad U = -\frac{GMm}{r}.
$$

The total mechanical energy is

$$
E = K + U = -\frac{GMm}{2r}.
$$

**Three neat relations** (true for every circular orbit under an inverse-square force):

$$
K = -E, \qquad U = 2E, \qquad U = -2K.
$$

**Negative total energy** means the satellite is bound: it cannot escape on its own.

- **Binding energy** $= -E = \dfrac{GMm}{2r}$: the minimum extra energy that lets it escape. (Equivalently, increase the speed from $v_o$ to $\sqrt2\,v_o$: the kinetic energy doubles, from $K$ to $2K$, which raises $E$ from $-K$ to $0$.)
- **Launching from the surface** into an orbit of radius $r$ (ignoring the Earth's spin and air) needs at least
$$\Delta E = E_{\text{orbit}} - E_{\text{surface}} = -\frac{GMm}{2r} + \frac{GMm}{R}.$$
- **Raising the orbit** from $r_1$ to $r_2$ needs
$$\Delta E = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right).$$

As $r$ increases, $E$ increases (becomes less negative), $U$ increases, but $K$ **decreases**.`,
      },
      {
        kind: "concept",
        id: "drag-and-weightlessness",
        title: "Drag, the satellite paradox and weightlessness",
        markdown: md`**The satellite paradox.** A satellite in a low orbit brushes the thin upper atmosphere. Drag does negative work, so the total energy $E = -GMm/2r$ decreases (becomes more negative). That requires a **smaller** $r$. But $K = -E$, so the kinetic energy **increases**: the satellite speeds up as it spirals down.

Where does the extra kinetic energy come from? The potential energy falls by twice as much as the kinetic energy rises ($\Delta U = 2\Delta E$, $\Delta K = -\Delta E$). Half the potential energy lost goes into kinetic energy and the other half is dissipated as heat by drag.

**Weightlessness.** An astronaut in orbit is not free of gravity: at $400\ \text{km}$ up, $g$ is still about $89\%$ of its surface value. The astronaut, the seat and the spacecraft all fall towards the Earth with the **same** acceleration $GM/r^2$, so the seat pushes on the astronaut with zero force. A weighing scale would read zero, and a released pen floats beside you. This is the same weightlessness you would feel in a freely falling lift.

**Practical numbers for the Earth** ($R = 6400\ \text{km}$, $g = 9.8\ \text{m/s}^2$):

| Orbit | Speed | Period |
|---|---|---|
| Grazing the surface | $7.92\ \text{km/s}$ | $84.6\ \text{min}$ |
| Height $R$ ($r = 2R$) | $5.60\ \text{km/s}$ | about $4.0\ \text{h}$ |
| Geostationary ($r \approx 42\,200\ \text{km}$) | $3.07\ \text{km/s}$ | one sidereal day |`,
      },
      {
        kind: "example",
        id: "example-grazing-orbit",
        title: "Worked example: a satellite skimming the Earth",
        problem: md`Ignoring air resistance, find the speed and period of a satellite in a circular orbit just above the Earth's surface. Take $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$.`,
        solution: md`For $r \approx R$, $v_o = \sqrt{GM/R} = \sqrt{gR}$:

$$v_o = \sqrt{9.8 \times 6.4 \times 10^6} = \sqrt{6.272 \times 10^7} = 7.92 \times 10^3\ \text{m/s}.$$

$$T_0 = \frac{2\pi R}{v_o} = \frac{2\pi \times 6.4 \times 10^6}{7.92 \times 10^3} = 5.08 \times 10^3\ \text{s} \approx 84.6\ \text{min}.$$

**Answer:** $7.92\ \text{km/s}$ and about $84.6\ \text{min}$. These are the fastest possible orbital speed and the shortest possible period for a circular orbit around the Earth.`,
      },
      {
        kind: "example",
        id: "example-launch-energy",
        title: "Worked example: the energy budget of a launch",
        problem: md`A $500\ \text{kg}$ satellite is to be placed in a circular orbit at a height equal to the Earth's radius. Take $g = 9.8\ \text{m/s}^2$ and $R = 6.4 \times 10^6\ \text{m}$ and ignore the Earth's rotation and air resistance. Find (a) its kinetic, potential and total energy in orbit, and (b) the minimum energy that must be given to it on the ground.`,
        solution: md`The orbit radius is $r = 2R$, and $GMm = mgR^2$. A useful unit is $mgR = 500 \times 9.8 \times 6.4 \times 10^6 = 3.136 \times 10^{10}\ \text{J}$.

**(a)**

$$K = \frac{GMm}{2r} = \frac{mgR^2}{4R} = \frac{mgR}{4} = 7.84 \times 10^9\ \text{J},$$

$$U = -\frac{GMm}{r} = -\frac{mgR}{2} = -1.57 \times 10^{10}\ \text{J}, \qquad E = K + U = -\frac{mgR}{4} = -7.84 \times 10^9\ \text{J}.$$

Check: $K = -E$ and $U = 2E$. ✓

**(b)** On the ground (at rest, ignoring rotation) $E_{\text{ground}} = -\dfrac{GMm}{R} = -mgR$. So

$$\Delta E = -\frac{mgR}{4} - (-mgR) = \frac34\,mgR = 0.75 \times 3.136 \times 10^{10} \approx 2.35 \times 10^{10}\ \text{J}.$$

**Answer:** (a) $K = 7.84 \times 10^9\ \text{J}$, $U = -1.57 \times 10^{10}\ \text{J}$, $E = -7.84 \times 10^9\ \text{J}$; (b) about $2.35 \times 10^{10}\ \text{J}$. Two-thirds of this goes into raising the satellite ($mgR/2$) and one-third into its orbital kinetic energy ($mgR/4$).`,
      },
      {
        kind: "check",
        id: "check-energies",
        title: "Quick check",
        prompt: md`A satellite in a circular orbit has total mechanical energy $-E_0$ (with $E_0 > 0$). Its kinetic energy $K$ and potential energy $U$ are:`,
        options: [
          { id: "A", text: md`$K = E_0$, $U = -2E_0$` },
          { id: "B", text: md`$K = 2E_0$, $U = -3E_0$` },
          { id: "C", text: md`$K = \tfrac12 E_0$, $U = -\tfrac32 E_0$` },
          { id: "D", text: md`$K = E_0$, $U = 0$` },
        ],
        correctOptionId: "A",
        explanation: md`For a circular orbit $K = \dfrac{GMm}{2r}$, $U = -\dfrac{GMm}{r}$, and $E = -\dfrac{GMm}{2r}$. So $K = -E = E_0$ and $U = 2E = -2E_0$. Options B and C also add up to $-E_0$, but only A satisfies $U = -2K$, which comes from gravity supplying the centripetal force.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $v_o = \sqrt{GM/r}$, independent of the satellite's mass; near the surface $\sqrt{gR} \approx 7.92\ \text{km/s}$.
- $T = 2\pi\sqrt{r^3/GM}$; near the surface $84.6\ \text{min}$; $T \propto r^{3/2}$.
- $L = m\sqrt{GMr}$.
- $K = \dfrac{GMm}{2r}$, $U = -\dfrac{GMm}{r}$, $E = -\dfrac{GMm}{2r}$; $K = -E$, $U = 2E$.
- Higher orbit: larger $E$, $U$, $T$ and $L$; smaller $K$ and speed.
- Launch to radius $r$: $GMm\left(\dfrac1R - \dfrac{1}{2r}\right)$. Raise orbit: $\dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$. Escape from orbit: $\dfrac{GMm}{2r}$.
- Drag lowers the orbit and **increases** the speed. Orbital weightlessness is free fall, not absence of gravity.`,
      },
    ],
  },
  notes: md`## Satellites in circular orbits

### Orbital speed
Gravity supplies the centripetal force: $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$.
$$v_o = \sqrt{\frac{GM}{r}} = \sqrt{\frac{gR^2}{R + h}}$$
- Independent of the satellite's mass; $v_o \propto 1/\sqrt{r}$.
- Near the surface: $v_o = \sqrt{gR} \approx 7.92\ \text{km/s}$.
- $v_e = \sqrt2\,v_o$ at the same distance.

### Period
$$T = 2\pi\sqrt{\frac{r^3}{GM}} = 2\pi\sqrt{\frac{(R + h)^3}{gR^2}}$$
- Near the surface: $T_0 = 2\pi\sqrt{R/g} \approx 84.6\ \text{min}$ (the minimum possible).
- $T \propto r^{3/2}$; at $r = 2R$, $T = 2\sqrt2\,T_0$.

### Angular momentum
$$L = m\sqrt{GMr} \propto \sqrt{r}$$

### Energies
$$K = \frac{GMm}{2r}, \qquad U = -\frac{GMm}{r}, \qquad E = -\frac{GMm}{2r}$$
- $K = -E$, $U = 2E = -2K$.
- Binding energy $= \dfrac{GMm}{2r}$.
- As $r$ increases: $E$, $U$, $T$, $L$ increase; $K$, $v_o$ decrease.

### Energy needed
- Ground to orbit of radius $r$ (no rotation): $\Delta E = GMm\left(\dfrac1R - \dfrac{1}{2r}\right)$; for $r = 2R$ this is $\tfrac34 mgR$.
- Orbit $r_1$ to orbit $r_2$: $\Delta E = \dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$.
- Orbit to escape: $\Delta E = \dfrac{GMm}{2r}$ (speed must rise by a factor $\sqrt2$).

### Drag (satellite paradox)
Drag lowers $E$, so $r$ decreases and $K = -E$ increases: the satellite speeds up. $U$ drops by $2|\Delta E|$; half of that becomes kinetic energy and half is dissipated.

### Weightlessness
The satellite and everything in it fall with the same acceleration $GM/r^2$, so contact forces vanish and apparent weight is zero. Gravity is not absent.

### Typical numbers ($R = 6400\ \text{km}$, $g = 9.8\ \text{m/s}^2$)

| Orbit radius | Speed | Period |
|---|---|---|
| $R$ (grazing) | $7.92\ \text{km/s}$ | $84.6\ \text{min}$ |
| $2R$ | $5.60\ \text{km/s}$ | about $4.0\ \text{h}$ |
| $\approx 6.6R$ (geostationary) | $3.07\ \text{km/s}$ | one sidereal day |

### Common mistakes
- Using $r = h$ instead of $r = R + h$.
- Taking $K = GMm/r$ (forgetting the $\tfrac12$).
- Assuming a higher orbit means a faster satellite.
- Thinking the satellite's mass affects its speed or period.`,
  practice: [
    {
      key: "gravitation-sat-p1",
      subtopic: "orbital-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Two satellites move in circular orbits around the Earth with orbital radii $r$ and $4r$. What is the ratio of the speed of the inner satellite to that of the outer satellite?`,
      options: [
        { id: "A", text: md`$2$` },
        { id: "B", text: md`$\dfrac12$` },
        { id: "C", text: md`$4$` },
        { id: "D", text: md`$8$` },
      ],
      correct: "A",
      hints: [
        md`$v_o = \sqrt{GM/r}$. Which satellite is faster?`,
        md`$\dfrac{v_1}{v_2} = \sqrt{\dfrac{r_2}{r_1}}$.`,
      ],
      solution: md`$$\frac{v_1}{v_2} = \sqrt{\frac{r_2}{r_1}} = \sqrt{\frac{4r}{r}} = 2.$$

The inner satellite moves twice as fast.`,
      commonMistakes: [
        "Inverting the ratio, thinking higher orbits are faster (1/2).",
        md`Taking $v \propto 1/r$ (4), or confusing the speed ratio with the period ratio (8).`,
      ],
    },
    {
      key: "gravitation-sat-p2",
      subtopic: "time-period",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A satellite orbiting just above the Earth's surface has a period $T_0$. What is the period of a satellite in a circular orbit at a height above the surface equal to the Earth's radius?`,
      options: [
        { id: "A", text: md`$2T_0$` },
        { id: "B", text: md`$2\sqrt2\,T_0$` },
        { id: "C", text: md`$4T_0$` },
        { id: "D", text: md`$\sqrt2\,T_0$` },
      ],
      correct: "B",
      hints: [
        md`The orbit radius is $R + R = 2R$, not $R$.`,
        md`$T \propto r^{3/2}$, and $2^{3/2} = 2\sqrt2$.`,
      ],
      solution: md`$$\frac{T}{T_0} = \left(\frac{2R}{R}\right)^{3/2} = 2^{3/2} = 2\sqrt2 \;\Rightarrow\; T = 2\sqrt2\,T_0 \approx 2.83\,T_0.$$

With $T_0 \approx 84.6\ \text{min}$, this is about $4.0\ \text{h}$.`,
      commonMistakes: [
        md`Taking $T \propto r$ ($2T_0$) or $T \propto r^2$ ($4T_0$).`,
        md`Taking $T \propto \sqrt r$ ($\sqrt2\,T_0$).`,
      ],
    },
    {
      key: "gravitation-sat-p3",
      subtopic: "time-period",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1678,
      tolerance: 9,
      unit: "km",
      stem: md`An Earth-observation satellite is to move in a circular orbit with a period of exactly $2$ hours. Taking $g = 9.8\ \text{m/s}^2$ and $R = 6400\ \text{km}$, find its height above the Earth's surface, in kilometres, rounded to the nearest kilometre.`,
      hints: [
        md`Use $T^2 = \dfrac{4\pi^2 r^3}{GM}$ with $GM = gR^2$, and solve for $r$.`,
        md`$r^3 = \dfrac{gR^2T^2}{4\pi^2}$. Remember to subtract $R$ at the end.`,
      ],
      solution: md`With $GM = gR^2 = 9.8 \times (6.4 \times 10^6)^2 = 4.014 \times 10^{14}\ \text{m}^3/\text{s}^2$ and $T = 7200\ \text{s}$:

$$r^3 = \frac{GM\,T^2}{4\pi^2} = \frac{4.014 \times 10^{14} \times (7200)^2}{39.48} = \frac{2.081 \times 10^{22}}{39.48} = 5.271 \times 10^{20}\ \text{m}^3.$$

$$r = \sqrt[3]{5.271 \times 10^{20}} \approx 8.078 \times 10^6\ \text{m} = 8078\ \text{km}.$$

$$h = r - R = 8078 - 6400 = 1678\ \text{km}.$$`,
      commonMistakes: [
        "Reporting the orbit radius (about 8078 km) instead of the height above the surface.",
        "Using the period in hours inside the formula.",
        md`Using $2\pi$ instead of $4\pi^2$ in the denominator.`,
      ],
    },
    {
      key: "gravitation-sat-p4",
      subtopic: "energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A satellite of mass $m$ is in a circular orbit of radius $2R$ around the Earth, where $R$ is the Earth's radius and $g$ the acceleration due to gravity at its surface. What is the minimum energy that must be supplied to transfer it to a circular orbit of radius $3R$?`,
      options: [
        { id: "A", text: md`$\dfrac{mgR}{6}$` },
        { id: "B", text: md`$\dfrac{mgR}{12}$` },
        { id: "C", text: md`$\dfrac{5mgR}{36}$` },
        { id: "D", text: md`$mgR$` },
      ],
      correct: "B",
      hints: [
        md`The energy needed is the difference in **total** energies, $E = -\dfrac{GMm}{2r}$, not in potential energies.`,
        md`$\Delta E = \dfrac{GMm}{2}\left(\dfrac{1}{2R} - \dfrac{1}{3R}\right)$, with $GM = gR^2$.`,
      ],
      solution: md`Total energy in a circular orbit: $E = -\dfrac{GMm}{2r}$. Therefore

$$\Delta E = E_{3R} - E_{2R} = \frac{GMm}{2}\left(\frac{1}{2R} - \frac{1}{3R}\right) = \frac{GMm}{2} \cdot \frac{1}{6R} = \frac{GMm}{12R} = \frac{mgR}{12}.$$

The potential energy rises by $mgR/6$, but the kinetic energy falls by $mgR/12$ (from $mgR/4$ to $mgR/6$), so the net energy to be supplied is $mgR/12$.`,
      commonMistakes: [
        md`Using only the change in potential energy: $\dfrac{mgR}{6}$.`,
        md`Using $1/r^2$ instead of $1/r$, as if subtracting field values: $\dfrac{5mgR}{36}$.`,
        md`Using $mg\,\Delta h$ with constant $g$: $mgR$.`,
      ],
    },
    {
      key: "gravitation-sat-p5",
      subtopic: "orbit-changes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A satellite in a low circular orbit experiences a very small air drag, so that its orbit remains nearly circular while slowly changing. Over many orbits, what happens to its orbital radius and its speed?`,
      options: [
        { id: "A", text: "The radius decreases and the speed increases." },
        { id: "B", text: "The radius decreases and the speed decreases." },
        { id: "C", text: "The radius increases and the speed decreases." },
        { id: "D", text: "The radius stays the same and the speed decreases." },
      ],
      correct: "A",
      hints: [
        md`Drag does negative work, so the total energy $E = -GMm/2r$ decreases. What does that imply for $r$?`,
        md`In a circular orbit $K = -E$.`,
      ],
      solution: md`Drag does negative work, so the total energy $E$ decreases (becomes more negative). Since $E = -\dfrac{GMm}{2r}$, a more negative $E$ means a **smaller** $r$.

The kinetic energy is $K = -E$, so as $E$ decreases, $K$ **increases**: the satellite speeds up, consistent with $v_o = \sqrt{GM/r}$ for the smaller orbit.

The potential energy falls by twice the gain in kinetic energy; the difference is the energy dissipated by drag.`,
      commonMistakes: [
        "Assuming drag must reduce the speed, as it does for a car (option B).",
        "Thinking a slower satellite would drift outwards (option C).",
      ],
    },
  ],
};
