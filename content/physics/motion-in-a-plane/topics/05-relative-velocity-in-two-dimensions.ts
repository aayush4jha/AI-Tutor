import { md, type TopicContent } from "../../../types";

export const relativeVelocityInTwoDimensions: TopicContent = {
  slug: "relative-velocity-in-two-dimensions",
  name: "Relative velocity in two dimensions",
  difficulty: 4,
  estimatedMinutes: 75,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "relative velocity",
    jee_advanced: "Relative velocity",
  },
  prerequisites: ["vectors-for-motion-in-a-plane", "position-velocity-acceleration-in-2d"],
  subtopics: [
    { slug: "relative-velocity-vectors", name: "Relative velocity as vector subtraction" },
    { slug: "river-crossing", name: "River crossing" },
    { slug: "rain-and-wind", name: "Rain, wind and moving observers" },
    { slug: "closest-approach", name: "Closest approach of two moving bodies" },
  ],
  objectives: [
    md`Calculate the velocity of one body relative to another by vector subtraction, $\vec v_{AB} = \vec v_A - \vec v_B$.`,
    "Solve river-crossing problems for the shortest time and for the shortest path, including the case where the current is faster than the boat.",
    "Find the apparent direction of rain or wind as seen by a moving observer, and the true velocity from apparent observations.",
    "Determine the minimum separation, and the time at which it occurs, for two bodies moving with constant velocities.",
  ],
  misconceptions: [
    "Adding or subtracting speeds as plain numbers when the velocities are not along the same line.",
    "Pointing the boat straight across to reach the point directly opposite: that gives the shortest time, but the current carries the boat downstream.",
    "Holding the umbrella along the actual direction of the rain instead of along the velocity of the rain relative to oneself.",
    md`Mixing up the order: $\vec v_{AB} = \vec v_A - \vec v_B$ is the velocity of $A$ as seen by $B$, and $\vec v_{BA} = -\vec v_{AB}$.`,
  ],
  keyFormulas: [
    { latex: String.raw`\vec v_{AB} = \vec v_A - \vec v_B`, description: "Velocity of A relative to B" },
    { latex: String.raw`t_{\min} = \frac{d}{v}, \quad \text{drift} = \frac{u\,d}{v}`, description: "River of width d, current u, boat speed v: head straight across for the shortest time" },
    { latex: String.raw`\sin\alpha = \frac{u}{v}, \quad t = \frac{d}{\sqrt{v^2 - u^2}}`, description: "Shortest path (v > u): head upstream at α from straight across" },
    { latex: String.raw`\tan\phi = \frac{v_{\text{man}}}{v_{\text{rain}}}`, description: "Vertical rain seen by a horizontally moving observer: angle from the vertical" },
    { latex: String.raw`d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{\lvert \vec v_{\text{rel}} \rvert}, \quad t^* = -\frac{\vec r_0 \cdot \vec v_{\text{rel}}}{v_{\text{rel}}^2}`, description: "Closest approach from relative position r₀ = (x₀, y₀) and relative velocity" },
  ],
  lesson: {
    title: "Relative Velocity in Two Dimensions",
    overview: md`Rain that falls straight down seems to slant towards you when you run. A boat pointed straight across a river lands downstream. Two ships on crossing courses may or may not collide. Each of these is a question about **relative velocity**: how motion looks from a moving observer. In one dimension you subtracted signed numbers; in a plane you subtract vectors. This lesson builds that one idea, $\vec v_{AB} = \vec v_A - \vec v_B$, and applies it to the three classic situations of JEE: river crossing, rain and wind, and closest approach.`,
    sections: [
      {
        kind: "concept",
        id: "relative-velocity-as-subtraction",
        title: "Relative velocity is a vector difference",
        markdown: md`Let $\vec v_A$ and $\vec v_B$ be the velocities of bodies $A$ and $B$ measured from the ground. The **velocity of $A$ relative to $B$**, i.e. as seen by an observer riding on $B$, is

$$\vec v_{AB} = \vec v_A - \vec v_B.$$

Why: the position of $A$ relative to $B$ is $\vec r_{AB} = \vec r_A - \vec r_B$; differentiate with respect to time. The same subtraction works for accelerations: $\vec a_{AB} = \vec a_A - \vec a_B$.

Useful forms of the same equation:

- $\vec v_{BA} = -\vec v_{AB}$: equal magnitude, opposite direction.
- $\vec v_A = \vec v_{AB} + \vec v_B$: "velocity relative to the ground $=$ velocity relative to the moving medium $+$ velocity of the medium". This is the form used for boats in rivers and aircraft in wind.

**Example.** Car $A$ moves north at $30\ \text{km/h}$, car $B$ moves east at $40\ \text{km/h}$. With $\hat i$ east and $\hat j$ north,

$$\vec v_{AB} = 30\,\hat j - 40\,\hat i, \qquad \lvert\vec v_{AB}\rvert = \sqrt{30^2 + 40^2} = 50\ \text{km/h}.$$

To the driver of $B$, car $A$ appears to move towards the north-west, at $\tan^{-1}(30/40) \approx 36.9^\circ$ north of west. Subtracting the speeds ($40 - 30 = 10$) or adding them ($70$) is wrong because the velocities are not along one line.

**Method.** Draw (or write in components) the velocities relative to the ground, then subtract. Name every velocity with two subscripts ("of what, relative to what") and the bookkeeping takes care of itself.`,
      },
      {
        kind: "concept",
        id: "river-crossing",
        title: "Crossing a river",
        markdown: md`A river of width $d$ flows with speed $u$ (along $+x$, banks parallel to $x$). A boat moves with speed $v$ **relative to the water**, heading at angle $\alpha$ upstream from the line straight across. Its velocity relative to the ground is

$$\vec v_{\text{boat}} = \vec v_{\text{boat, water}} + \vec v_{\text{water}} = (u - v\sin\alpha)\,\hat i + (v\cos\alpha)\,\hat j.$$

Only the $y$-component carries the boat across, so

$$t = \frac{d}{v\cos\alpha}, \qquad \text{drift} = (u - v\sin\alpha)\,t.$$

**1. Shortest time.** $t$ is least when $\cos\alpha = 1$, i.e. **head straight across** ($\alpha = 0$):

$$t_{\min} = \frac{d}{v}, \qquad \text{drift} = \frac{u\,d}{v}.$$

The current does not change the crossing time; it only carries the boat downstream.

**2. Shortest path (land directly opposite), possible only if $v > u$.** Make the drift zero: $v\sin\alpha = u$, so head **upstream** at

$$\sin\alpha = \frac{u}{v}, \qquad t = \frac{d}{v\cos\alpha} = \frac{d}{\sqrt{v^2 - u^2}}.$$

This takes longer than $t_{\min}$.

**3. If $v < u$** the boat cannot reach the opposite point. The drift is least when the boat heads upstream at $\sin\alpha = v/u$ from straight across (then the boat's velocity relative to the water is perpendicular to its velocity relative to the ground), and the least drift is $\dfrac{d\sqrt{u^2 - v^2}}{v}$.`,
      },
      {
        kind: "example",
        id: "example-river-crossing",
        title: "Worked example: a ferry across the Ganga",
        problem: md`A stretch of the Ganga is $120\ \text{m}$ wide and flows at $3\ \text{m/s}$. A motorboat moves at $5\ \text{m/s}$ relative to the water. (a) If the boat heads straight across, how long does it take, how far downstream does it land, and what is its displacement? (b) In which direction must it head to land directly opposite its starting point, and how long does that crossing take?`,
        solution: md`Take $\hat i$ downstream and $\hat j$ straight across.

**(a)** Heading straight across, $\vec v_{\text{boat}} = 3\,\hat i + 5\,\hat j\ \text{m/s}$.

$$t = \frac{120}{5} = 24\ \text{s}, \qquad \text{drift} = 3 \times 24 = 72\ \text{m}.$$

Displacement $= \sqrt{120^2 + 72^2} \approx 139.9\ \text{m}$. The ground speed is $\sqrt{34} \approx 5.83\ \text{m/s}$, along $\tan^{-1}(3/5) \approx 31^\circ$ downstream of straight across.

**(b)** For zero drift the upstream component of the boat's own velocity must cancel the current:

$$5\sin\alpha = 3 \quad\Rightarrow\quad \sin\alpha = 0.6, \quad \alpha \approx 36.9^\circ \text{ upstream of straight across}.$$

The speed across is then $5\cos\alpha = 4\ \text{m/s}$, so

$$t = \frac{120}{4} = 30\ \text{s} = \frac{120}{\sqrt{5^2 - 3^2}}.$$

The shortest path takes $30\ \text{s}$; the shortest time is $24\ \text{s}$. They are different crossings.`,
      },
      {
        kind: "concept",
        id: "rain-and-wind",
        title: "Rain, wind and moving observers",
        markdown: md`What you see is the velocity **relative to you**:

$$\vec v_{\text{rain, you}} = \vec v_{\text{rain}} - \vec v_{\text{you}}.$$

**Vertical rain, moving observer.** Rain falls vertically at speed $v_r$; you walk horizontally at $v_m$. Relative to you, the rain has a horizontal component $v_m$ directed **towards you from the front** and a vertical component $v_r$. It appears to fall at angle

$$\phi = \tan^{-1}\frac{v_m}{v_r}$$

from the vertical, coming from in front, with relative speed $\sqrt{v_r^2 + v_m^2}$. Tilt the umbrella **forward** by $\phi$. The faster you go, the more the rain slants.

**Working backwards.** If the rain *appears* vertical to someone moving east at $v_m$, the horizontal part of $\vec v_{\text{rain}} - \vec v_m$ is zero, so the actual rain has an **eastward** horizontal component equal to $v_m$. Two observations at two speeds give two equations for the two unknown components of the actual rain velocity.

**Wind and aircraft.** Ground velocity $=$ velocity relative to air $+$ wind velocity. To fly due north in a wind blowing from the west, the pilot heads somewhat west of north so that the westward part of the air velocity cancels the wind. The same picture as the river: air plays the role of water.`,
      },
      {
        kind: "concept",
        id: "closest-approach",
        title: "Closest approach",
        markdown: md`Two bodies move with constant velocities. Will they collide, and if not, how close do they get?

**Work in the frame of one body.** Sit on $A$. Then $B$ starts at the relative position $\vec r_0 = \vec r_B - \vec r_A$ and moves in a **straight line** with the constant relative velocity $\vec v = \vec v_B - \vec v_A$. In $A$'s frame, $A$ is at rest at the origin.

The minimum separation is the perpendicular distance from the origin to this line:

$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{\lvert\vec v\rvert},$$

where $\vec r_0 = (x_0, y_0)$. It is reached at

$$t^* = -\frac{\vec r_0 \cdot \vec v}{v^2},$$

which you can get by minimising $\lvert\vec r_0 + \vec v t\rvert^2$. If $t^*$ comes out negative, the bodies are already separating and the closest approach was at the start.

**Collision condition.** $d_{\min} = 0$ exactly when $\vec v$ points straight from $B$ towards $A$, i.e. $\vec v_{BA}$ is antiparallel to $\vec r_0$. Two ships on a steady collision course see each other on a **constant bearing**: the line joining them keeps the same direction while it shrinks. This is the rule sailors use.`,
      },
      {
        kind: "example",
        id: "example-closest-approach",
        title: "Worked example: two ships",
        problem: md`At noon, ship $B$ is $30\ \text{km}$ due east of ship $A$. Ship $A$ sails due north at $20\ \text{km/h}$ and ship $B$ sails due west at $15\ \text{km/h}$. Find the minimum distance between the ships and the time at which it occurs.`,
        solution: md`Take $\hat i$ east and $\hat j$ north, with $A$ at the origin at noon.

Relative position and velocity of $B$ with respect to $A$:

$$\vec r_0 = 30\,\hat i\ \text{km}, \qquad \vec v = \vec v_B - \vec v_A = -15\,\hat i - 20\,\hat j\ \text{km/h}, \qquad \lvert\vec v\rvert = 25\ \text{km/h}.$$

**Minimum distance:**

$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{\lvert\vec v\rvert} = \frac{\lvert 30(-20) - 0 \rvert}{25} = \frac{600}{25} = 24\ \text{km}.$$

**Time:**

$$t^* = -\frac{\vec r_0 \cdot \vec v}{v^2} = -\frac{30(-15) + 0}{625} = \frac{450}{625} = 0.72\ \text{h} \approx 43\ \text{min}.$$

The ships are closest, $24\ \text{km}$ apart, at about 12:43 pm.

**Check in the ground frame:** at $t = 0.72\ \text{h}$, $A$ is at $(0, 14.4)$ and $B$ at $(30 - 10.8, 0) = (19.2, 0)$; the distance is $\sqrt{19.2^2 + 14.4^2} = 24\ \text{km}$. ✓`,
      },
      {
        kind: "check",
        id: "check-shortest-time",
        title: "Quick check",
        prompt: md`A boat that moves at speed $v$ relative to the water must cross a river flowing at speed $u < v$ in the **shortest possible time**. It should head:`,
        options: [
          { id: "A", text: md`upstream, at $\sin^{-1}(u/v)$ to the line straight across, so that it lands directly opposite` },
          { id: "B", text: "perpendicular to the banks, relative to the water" },
          { id: "C", text: "somewhat downstream, to use the current" },
          { id: "D", text: "along whichever direction makes its speed relative to the ground largest" },
        ],
        correctOptionId: "B",
        explanation: md`The crossing time is $d/(v\cos\alpha)$, which depends only on the component of the boat's own velocity across the river. That component is largest, $v$, when the boat heads straight across. The current adds a downstream drift but does not change the time. Heading upstream (A) gives the shortest **path**, not the shortest time. Heading downstream (C, D) raises the ground speed but wastes part of the boat's velocity along the banks.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $\vec v_{AB} = \vec v_A - \vec v_B$; $\vec v_{BA} = -\vec v_{AB}$; ground velocity $=$ velocity relative to medium $+$ velocity of medium.
- River: crossing time $= d/(v\cos\alpha)$. Shortest time: head straight across, $t = d/v$, drift $ud/v$. Shortest path ($v > u$): head upstream at $\sin\alpha = u/v$, $t = d/\sqrt{v^2 - u^2}$.
- If $v < u$, least drift is $d\sqrt{u^2 - v^2}/v$ with $\sin\alpha = v/u$.
- Rain appears along $\vec v_{\text{rain}} - \vec v_{\text{you}}$; tilt the umbrella forward by $\tan^{-1}(v_m/v_r)$ for vertical rain.
- Closest approach: in one body's frame the other moves in a straight line; $d_{\min} = \lvert x_0 v_y - y_0 v_x \rvert / v$, at $t^* = -\vec r_0 \cdot \vec v / v^2$.`,
      },
    ],
  },
  notes: md`## Relative velocity in two dimensions

### The rule
$$\vec v_{AB} = \vec v_A - \vec v_B, \qquad \vec v_{BA} = -\vec v_{AB}, \qquad \vec a_{AB} = \vec a_A - \vec a_B$$
Equivalent form: $\vec v_{A,\text{ground}} = \vec v_{A,\text{medium}} + \vec v_{\text{medium}}$. Subtract as vectors (components), never as speeds unless the motion is along one line.

### River crossing
River width $d$, current $u$, boat speed $v$ relative to water, heading $\alpha$ upstream from straight across.
$$t = \frac{d}{v\cos\alpha}, \qquad \text{drift} = (u - v\sin\alpha)\,t$$

| Goal | Heading | Time | Drift |
|---|---|---|---|
| Shortest time | straight across | $d/v$ | $ud/v$ |
| Shortest path ($v > u$) | upstream, $\sin\alpha = u/v$ | $d/\sqrt{v^2 - u^2}$ | $0$ |
| Least drift ($v < u$) | upstream, $\sin\alpha = v/u$ | $d/(v\cos\alpha)$ | $d\sqrt{u^2 - v^2}/v$ |

### Rain and umbrella
$$\vec v_{\text{rain, man}} = \vec v_{\text{rain}} - \vec v_{\text{man}}$$
Vertical rain $v_r$, man moving at $v_m$: rain appears at $\tan^{-1}(v_m/v_r)$ from the vertical, coming from the front, at speed $\sqrt{v_r^2 + v_m^2}$. Tilt the umbrella forward.

If rain appears vertical to a moving observer, the true rain has a horizontal component equal to the observer's velocity.

### Wind
Ground velocity of an aircraft $=$ velocity relative to air $+$ wind velocity.

### Closest approach (constant velocities)
Relative position $\vec r_0 = \vec r_B - \vec r_A = (x_0, y_0)$, relative velocity $\vec v = \vec v_B - \vec v_A$:
$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{v}, \qquad t^* = -\frac{\vec r_0 \cdot \vec v}{v^2}$$
- $t^* < 0$: already separating; the closest distance is the initial one.
- Collision if $\vec v$ is antiparallel to $\vec r_0$ (constant bearing).

### Common mistakes
- Using $\vec v_B - \vec v_A$ when the question asks for $A$ relative to $B$.
- Pointing the boat straight across to land opposite.
- Tilting the umbrella along the true rain direction.
- Forgetting that the crossing time depends only on the across-river component of the boat's velocity relative to the water.`,
  practice: [
    {
      key: "motion-in-a-plane-relative-velocity-p1",
      subtopic: "relative-velocity-vectors",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`On two perpendicular roads, car $A$ moves due north at $30\ \text{km/h}$ and car $B$ moves due east at $40\ \text{km/h}$. Taking $\hat i$ towards the east and $\hat j$ towards the north, the velocity of $A$ relative to $B$ is:`,
      options: [
        { id: "A", text: md`$(40\,\hat i + 30\,\hat j)\ \text{km/h}$` },
        { id: "B", text: md`$(40\,\hat i - 30\,\hat j)\ \text{km/h}$` },
        { id: "C", text: md`$(-40\,\hat i + 30\,\hat j)\ \text{km/h}$` },
        { id: "D", text: md`$(-40\,\hat i - 30\,\hat j)\ \text{km/h}$` },
      ],
      correct: "C",
      hints: [
        md`$\vec v_{AB} = \vec v_A - \vec v_B$.`,
        md`$\vec v_A = 30\,\hat j$ and $\vec v_B = 40\,\hat i$.`,
      ],
      solution: md`$$\vec v_{AB} = \vec v_A - \vec v_B = 30\,\hat j - 40\,\hat i = (-40\,\hat i + 30\,\hat j)\ \text{km/h}.$$

Its magnitude is $50\ \text{km/h}$. To the driver of $B$, car $A$ appears to move north-westward.`,
      commonMistakes: [
        md`Choosing B: that is $\vec v_B - \vec v_A$, the velocity of $B$ relative to $A$.`,
        md`Choosing A: adding the velocities instead of subtracting.`,
      ],
    },
    {
      key: "motion-in-a-plane-relative-velocity-p2",
      subtopic: "rain-and-wind",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Rain is falling vertically at $12\ \text{m/s}$ on a windless monsoon evening. A boy runs due east at $5\ \text{m/s}$. To keep the rain off best, how should he hold his umbrella?`,
      options: [
        { id: "A", text: "Vertical" },
        { id: "B", text: md`Tilted towards the east (forward) at $\tan^{-1}(5/12)$ to the vertical` },
        { id: "C", text: md`Tilted towards the west (backward) at $\tan^{-1}(5/12)$ to the vertical` },
        { id: "D", text: md`Tilted towards the east (forward) at $\tan^{-1}(12/5)$ to the vertical` },
      ],
      correct: "B",
      hints: [
        "The umbrella should point against the velocity of the rain relative to the boy.",
        md`$\vec v_{\text{rain, boy}} = \vec v_{\text{rain}} - \vec v_{\text{boy}} = -12\,\hat j - 5\,\hat i$ (with $\hat i$ east, $\hat j$ up).`,
      ],
      solution: md`With $\hat i$ east and $\hat j$ up:

$$\vec v_{\text{rain, boy}} = (-12\,\hat j) - (5\,\hat i) = -5\,\hat i - 12\,\hat j\ \text{m/s}.$$

Relative to the boy the rain moves downward **and westward**, so it comes from the east, in front of him, at speed $\sqrt{5^2 + 12^2} = 13\ \text{m/s}$. Its direction makes $\tan^{-1}(5/12) \approx 22.6^\circ$ with the vertical. He should tilt the umbrella forward (towards the east) by that angle.`,
      commonMistakes: [
        "Choosing C: the rain seems to come from in front, so the umbrella goes forward, not backward.",
        md`Choosing D: $\tan^{-1}(12/5)$ is the angle from the **horizontal**, not from the vertical.`,
      ],
    },
    {
      key: "motion-in-a-plane-relative-velocity-p3",
      subtopic: "river-crossing",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 447,
      tolerance: 2,
      unit: "m",
      stem: md`A river $400\ \text{m}$ wide flows at $2\ \text{m/s}$. A swimmer who can swim at $4\ \text{m/s}$ relative to the water heads straight across, perpendicular to the banks, throughout. Find the magnitude of the swimmer's displacement from the starting point to the landing point on the opposite bank, in metres, to the nearest metre.`,
      hints: [
        md`The crossing time depends only on the swimmer's speed across: $t = 400/4$.`,
        "During that time the current carries the swimmer downstream. Combine the across and downstream distances with Pythagoras.",
      ],
      solution: md`Crossing time: $t = \dfrac{400}{4} = 100\ \text{s}$.

Downstream drift: $2 \times 100 = 200\ \text{m}$.

$$\lvert\Delta\vec r\rvert = \sqrt{400^2 + 200^2} = \sqrt{200\,000} \approx 447.2\ \text{m} \approx 447\ \text{m}.$$`,
      commonMistakes: [
        md`Answering $400\ \text{m}$: the current carries the swimmer $200\ \text{m}$ downstream during the crossing.`,
        md`Answering $200\ \text{m}$: that is the drift alone.`,
        md`Using the ground speed $\sqrt{20}\ \text{m/s}$ to find the time; the time comes from the across-river component only.`,
      ],
    },
    {
      key: "motion-in-a-plane-relative-velocity-p4",
      subtopic: "rain-and-wind",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A girl cycling due east at $3\ \text{m/s}$ finds that the rain appears to her to fall vertically, at $4\ \text{m/s}$. Taking $\hat i$ towards the east and $\hat j$ vertically upward, the actual velocity of the rain relative to the ground is:`,
      options: [
        { id: "A", text: md`$(-3\,\hat i - 4\,\hat j)\ \text{m/s}$` },
        { id: "B", text: md`$(3\,\hat i - 4\,\hat j)\ \text{m/s}$` },
        { id: "C", text: md`$-4\,\hat j\ \text{m/s}$` },
        { id: "D", text: md`$(4\,\hat i - 3\,\hat j)\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        md`$\vec v_{\text{rain}} = \vec v_{\text{rain, girl}} + \vec v_{\text{girl}}$.`,
        md`$\vec v_{\text{rain, girl}} = -4\,\hat j$ and $\vec v_{\text{girl}} = 3\,\hat i$.`,
      ],
      solution: md`$$\vec v_{\text{rain}} = \vec v_{\text{rain, girl}} + \vec v_{\text{girl}} = -4\,\hat j + 3\,\hat i = (3\,\hat i - 4\,\hat j)\ \text{m/s}.$$

The rain actually falls at $5\ \text{m/s}$, slanting towards the east at $\tan^{-1}(3/4) \approx 36.9^\circ$ to the vertical. Because it moves east as fast as she does, it looks vertical to her.`,
      commonMistakes: [
        md`Choosing A: subtracting the girl's velocity instead of adding it, i.e. using $\vec v_{\text{rain}} = \vec v_{\text{rain, girl}} - \vec v_{\text{girl}}$.`,
        "Choosing C: assuming the apparent velocity is the actual velocity.",
        "Choosing D: swapping the horizontal and vertical components.",
      ],
    },
    {
      key: "motion-in-a-plane-relative-velocity-p5",
      subtopic: "closest-approach",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 12,
      unit: "m",
      stem: md`At $t = 0$, particle $A$ is at the origin moving with a constant velocity $4\,\hat i\ \text{m/s}$, and particle $B$ is at $(0, 15\ \text{m})$ moving with a constant velocity $-3\,\hat j\ \text{m/s}$. Find the minimum distance between the two particles, in metres.`,
      hints: [
        md`Work in $A$'s frame: $\vec r_0 = \vec r_B - \vec r_A = 15\,\hat j$ and $\vec v = \vec v_B - \vec v_A = -4\,\hat i - 3\,\hat j$.`,
        md`$d_{\min}$ is the perpendicular distance from the origin to the line of relative motion: $\lvert x_0 v_y - y_0 v_x \rvert / v$.`,
      ],
      solution: md`In $A$'s frame, $B$ starts at $\vec r_0 = 15\,\hat j\ \text{m}$ and moves with

$$\vec v = \vec v_B - \vec v_A = -4\,\hat i - 3\,\hat j\ \text{m/s}, \qquad v = 5\ \text{m/s}.$$

$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{v} = \frac{\lvert 0 \cdot (-3) - 15(-4) \rvert}{5} = \frac{60}{5} = 12\ \text{m}.$$

It occurs at $t^* = -\dfrac{\vec r_0 \cdot \vec v}{v^2} = -\dfrac{15(-3)}{25} = 1.8\ \text{s}$ (positive, so the particles are approaching at the start).

**Check:** separation squared $= (4t)^2 + (15 - 3t)^2 = 25t^2 - 90t + 225$, which at $t = 1.8\ \text{s}$ is $81 - 162 + 225 = 144$, giving $12\ \text{m}$.`,
      commonMistakes: [
        md`Using $\vec v_A + \vec v_B$ as the relative velocity.`,
        md`Finding the distance when $B$ crosses the $x$-axis ($t = 5\ \text{s}$, separation $20\ \text{m}$) instead of minimising the separation.`,
      ],
    },
  ],
};
