import { md, type TopicContent } from "../../../types";

export const equationOfContinuity: TopicContent = {
  slug: "equation-of-continuity",
  name: "Equation of continuity",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Bernoulli's principle and its applications",
    jee_advanced: "equation of continuity",
  },
  prerequisites: ["streamline-flow"],
  subtopics: [
    { slug: "mass-conservation", name: "Conservation of mass in a flow tube" },
    { slug: "varying-cross-section", name: "Pipes of varying cross-section" },
    { slug: "branching-pipes", name: "Branching pipes and nozzles" },
    { slug: "falling-stream", name: "The narrowing stream from a tap" },
  ],
  objectives: [
    "Derive the equation of continuity from conservation of mass for steady flow through a tube of flow.",
    "Calculate speeds and volume flow rates in pipes, nozzles and branching pipes using Av = constant.",
    "Explain why the speed of an incompressible fluid varies inversely as the square of the pipe diameter.",
    "Combine continuity with free fall to find the width of a falling stream of water.",
  ],
  misconceptions: [
    "Taking the speed to be inversely proportional to the diameter: it is inversely proportional to the area, so to the square of the diameter.",
    "Thinking a fluid slows down in a narrow section because the pipe 'resists' it: for steady incompressible flow the same volume must pass every section each second, so it speeds up.",
    "In a branching pipe, equating the speed in each branch to the main-pipe speed, or forgetting to add the flow rates of all the branches.",
    "Using A1v1 = A2v2 for a gas whose density changes along the pipe: the conserved quantity is the mass flow rate, ρAv.",
  ],
  keyFormulas: [
    { latex: String.raw`\rho_1 A_1 v_1 = \rho_2 A_2 v_2`, description: "Continuity: mass flow rate is the same at every section (steady flow)" },
    { latex: String.raw`A_1 v_1 = A_2 v_2 = Q`, description: "Incompressible fluid: volume flow rate Q is the same at every section" },
    { latex: String.raw`\frac{v_2}{v_1} = \left(\frac{d_1}{d_2}\right)^2`, description: "Speed ratio in circular pipes of diameters d1 and d2" },
    { latex: String.raw`A v = \sum_i A_i v_i`, description: "A pipe dividing into several branches" },
  ],
  lesson: {
    title: "The Equation of Continuity",
    overview: md`Put your thumb over the end of a garden hose and the water shoots out faster. Watch a thin stream of water from a tap and you will see it get narrower as it falls. Both are consequences of one simple idea: in a steady flow, fluid cannot pile up or vanish anywhere. In this lesson you will turn that idea into the equation of continuity and use it for pipes, nozzles, branching pipes and falling streams.`,
    sections: [
      {
        kind: "concept",
        id: "mass-conservation",
        title: "Mass in, mass out",
        markdown: md`Consider **steady** flow through a **tube of flow**: a bundle of streamlines forming an imaginary pipe. Because the velocity is always along the streamlines, no fluid crosses the side wall of the tube. Fluid enters only through cross-section 1 and leaves only through cross-section 2.

At section 1 the area is $A_1$, the speed $v_1$ and the density $\rho_1$. In a short time $\Delta t$, the fluid crossing section 1 moves forward by $v_1\Delta t$, so it fills a small cylinder of volume $A_1 v_1 \Delta t$. The mass that enters is

$$\Delta m_1 = \rho_1 A_1 v_1\,\Delta t.$$

Similarly, the mass that leaves through section 2 is $\Delta m_2 = \rho_2 A_2 v_2\,\Delta t$.

In steady flow nothing inside the tube changes with time, so the mass between the two sections stays the same. Whatever enters must leave:

$$\rho_1 A_1 v_1 = \rho_2 A_2 v_2.$$

This is the **equation of continuity**. The product $\rho A v$ is the **mass flow rate** (in kg/s) and it is the same at every cross-section of a tube of flow. Here $v$ is the speed perpendicular to the cross-section; in a real pipe it means the average speed over the section.`,
      },
      {
        kind: "concept",
        id: "incompressible-fluids",
        title: "Incompressible fluids: Av is constant",
        markdown: md`Liquids are very nearly incompressible, so $\rho_1 = \rho_2$ and the density cancels:

$$A_1 v_1 = A_2 v_2 = Q.$$

$Q$ is the **volume flow rate** (also called the discharge), measured in $\text{m}^3/\text{s}$. A useful conversion: $1\ \text{L/s} = 10^{-3}\ \text{m}^3/\text{s}$.

**Speed varies inversely as the area.** Where the pipe is narrow the fluid moves fast; where it is wide the fluid moves slowly. For circular pipes $A = \pi d^2/4$, so

$$\frac{v_2}{v_1} = \frac{A_1}{A_2} = \left(\frac{d_1}{d_2}\right)^2.$$

Halving the diameter makes the speed **four** times larger, not twice.

**Picture it with streamlines.** In a narrowing pipe the streamlines crowd together. Closely spaced streamlines therefore mean fast flow, widely spaced ones slow flow.

Everyday examples:

- A thumb over the end of a hose reduces the exit area, so the water leaves much faster.
- A river runs fast through a narrow gorge and slowly where it spreads into a wide, deep pool (the relevant area is width times depth).
- The jet from a syringe is fast because the needle's bore is tiny compared with the barrel.

**When the density changes.** For a gas that is heated or compressed along a pipe, keep the full form $\rho A v = \text{constant}$. For example, if a gas expands to a quarter of its density while flowing into a section of twice the area, its speed becomes $v_2 = \dfrac{\rho_1 A_1}{\rho_2 A_2}v_1 = \dfrac{4}{2}v_1 = 2v_1$.`,
      },
      {
        kind: "example",
        id: "example-hose-nozzle",
        title: "Worked example: hose and nozzle",
        problem: md`Water flows at $0.80\ \text{m/s}$ through a garden hose of internal diameter $2.0\ \text{cm}$. The hose ends in a nozzle of internal diameter $0.50\ \text{cm}$. Find (a) the speed of water leaving the nozzle, (b) the volume flow rate in litres per minute, and (c) the time to fill a $10\ \text{L}$ bucket.`,
        solution: md`**(a)** By continuity, $v_2 = v_1\left(\dfrac{d_1}{d_2}\right)^2 = 0.80 \times \left(\dfrac{2.0}{0.50}\right)^2 = 0.80 \times 16 = 12.8\ \text{m/s}.$

**(b)** Use the hose (or the nozzle; the answer is the same):

$$Q = A_1 v_1 = \pi (0.010)^2 \times 0.80 = 2.51 \times 10^{-4}\ \text{m}^3/\text{s}.$$

In litres per minute: $2.51 \times 10^{-4} \times 1000 \times 60 \approx 15.1\ \text{L/min}$.

**(c)** $t = \dfrac{10\ \text{L}}{15.1\ \text{L/min}} \approx 0.66\ \text{min} \approx 40\ \text{s}$.

Notice that the nozzle changes the **speed** of the water but not the **flow rate**: the bucket fills in the same time with or without it (as long as the supply delivers the same $Q$).`,
      },
      {
        kind: "concept",
        id: "branches-and-streams",
        title: "Branching pipes and the falling stream",
        markdown: md`**Branching pipes.** When a main pipe divides into several branches, the volume entering per second equals the total leaving per second:

$$A v = A_1 v_1 + A_2 v_2 + \dots$$

If a main pipe of diameter $6\ \text{cm}$ divides into identical branches of diameter $2\ \text{cm}$, each branch has $1/9$ of the main area. With three branches the total branch area is $3/9 = 1/3$ of the main area, so the speed in each branch is three times the main-pipe speed. Count the branches and compare **areas**, never diameters.

**The narrowing tap stream.** A gentle stream of water falling from a tap is in free fall: each bit of water speeds up as $v^2 = v_0^2 + 2gh$ after falling a height $h$ from the tap mouth. The flow is steady, so the volume flow rate is the same at every level:

$$A_0 v_0 = A v \quad\Rightarrow\quad d = d_0\sqrt{\frac{v_0}{v}} = d_0\left(\frac{v_0^2}{v_0^2 + 2gh}\right)^{1/4}.$$

The faster the water moves, the thinner the stream must be to carry the same flow. (Eventually surface tension breaks the thin stream into drops, but continuity describes the narrowing well before that.) The graph shows the diameter of a stream leaving a $1.6\ \text{cm}$ tap at $0.50\ \text{m/s}$, with $g = 10\ \text{m/s}^2$: it narrows quickly at first, then more slowly.`,
        plot: {
          title: "Diameter of a falling tap stream (d₀ = 1.6 cm, v₀ = 0.50 m/s)",
          xLabel: "distance below tap h (m)",
          yLabel: "stream diameter d (cm)",
          xDomain: [0, 0.5],
          yDomain: [0, 1.8],
          series: [{ label: "d = d₀ (v₀² / (v₀² + 2gh))^(1/4)", expr: "1.6*(0.25/(0.25+20*x))^0.25" }],
          annotations: [{ x: 0.3, y: 0.72, text: "0.72 cm at h = 0.30 m" }],
        },
      },
      {
        kind: "example",
        id: "example-tap-stream",
        title: "Worked example: how thin is the stream?",
        problem: md`Water leaves a vertical tap of internal diameter $1.6\ \text{cm}$ with a speed of $0.50\ \text{m/s}$. Find the diameter of the stream $30\ \text{cm}$ below the mouth of the tap. Take $g = 10\ \text{m/s}^2$ and neglect air resistance.`,
        solution: md`**Speed at the lower level** (free fall from speed $v_0$):

$$v^2 = v_0^2 + 2gh = (0.50)^2 + 2 \times 10 \times 0.30 = 0.25 + 6.0 = 6.25 \quad\Rightarrow\quad v = 2.5\ \text{m/s}.$$

**Continuity:** $\dfrac{\pi d_0^2}{4}v_0 = \dfrac{\pi d^2}{4}v$, so

$$d = d_0\sqrt{\frac{v_0}{v}} = 1.6 \times \sqrt{\frac{0.50}{2.5}} = 1.6 \times 0.447 \approx 0.72\ \text{cm}.$$

The speed has grown five-fold, so the area has shrunk five-fold and the diameter by a factor $\sqrt{5} \approx 2.24$.`,
      },
      {
        kind: "check",
        id: "check-double-diameter",
        title: "Quick check",
        prompt: md`Water flows steadily through a horizontal pipe. At a section where the diameter is twice that at a narrower section, the speed of the water is:`,
        options: [
          { id: "A", text: "half the speed at the narrow section" },
          { id: "B", text: "one quarter of the speed at the narrow section" },
          { id: "C", text: "twice the speed at the narrow section" },
          { id: "D", text: "equal to the speed at the narrow section" },
        ],
        correctOptionId: "B",
        explanation: md`From $A_1 v_1 = A_2 v_2$ with $A \propto d^2$: doubling the diameter makes the area four times larger, so the speed is one quarter. Speed is inversely proportional to the **square** of the diameter.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Continuity is **conservation of mass** in steady flow: $\rho_1 A_1 v_1 = \rho_2 A_2 v_2$ along a tube of flow.
- For an incompressible fluid (any liquid), $A_1 v_1 = A_2 v_2 = Q$, the volume flow rate in $\text{m}^3/\text{s}$.
- In circular pipes, $v \propto 1/d^2$: halve the diameter, quadruple the speed.
- Closely spaced streamlines mean fast flow.
- Branches: $Av = \sum A_i v_i$; compare areas, not diameters, and count every branch.
- A falling stream narrows: $v^2 = v_0^2 + 2gh$ with $A_0 v_0 = Av$ gives $d = d_0\sqrt{v_0/v}$.
- For a gas whose density changes, use the mass flow rate $\rho A v$, not $Av$.`,
      },
    ],
  },
  notes: md`## Equation of continuity

### Statement
For **steady** flow through a tube of flow, the mass flow rate is the same at every cross-section:
$$\rho_1 A_1 v_1 = \rho_2 A_2 v_2$$
It expresses **conservation of mass**: in steady flow no fluid accumulates between two sections, and none crosses the side of a tube of flow.

### Incompressible fluid
Density constant, so
$$A_1 v_1 = A_2 v_2 = Q$$
- $Q$ = volume flow rate (discharge), unit $\text{m}^3/\text{s}$; $1\ \text{L/s} = 10^{-3}\ \text{m}^3/\text{s}$.
- $v$ is the speed normal to the section (average speed over a real pipe's section).
- Mass flow rate $= \rho Q$, in kg/s.

### Circular pipes
$$\frac{v_2}{v_1} = \frac{A_1}{A_2} = \left(\frac{d_1}{d_2}\right)^2$$
Halving the diameter quadruples the speed. Streamlines crowd together where the flow is fast.

### Branching
$$Av = A_1 v_1 + A_2 v_2 + \dots$$
For $n$ identical branches of area $a$: $Av = n\,a\,v_b$.

### Falling stream from a tap
Each element falls freely: $v^2 = v_0^2 + 2gh$. Continuity, $A_0 v_0 = Av$, then gives
$$d = d_0\sqrt{\frac{v_0}{v}} = d_0\left(\frac{v_0^2}{v_0^2 + 2gh}\right)^{1/4}$$

### Compressible flow
Use $\rho A v = \text{constant}$. A gas whose density falls must speed up (or spread into a larger area) to carry the same mass per second.

### Common mistakes
- Using $v \propto 1/d$ instead of $v \propto 1/d^2$.
- Comparing diameters instead of areas in branching problems, or forgetting the number of branches.
- Leaving areas in $\text{cm}^2$ while speeds are in m/s and asking for $Q$ in $\text{m}^3/\text{s}$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$).
- Assuming a nozzle increases the flow rate: it increases the exit speed; $Q$ is set by the supply.
- Averaging the end speeds of a tapering pipe to get the speed in the middle: find the middle area and apply $Av = Q$.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-continuity-p1",
      subtopic: "varying-cross-section",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Water flows steadily through a horizontal pipe whose internal diameter narrows from $4.0\ \text{cm}$ to $2.0\ \text{cm}$. The speed of the water in the wide part is $0.50\ \text{m/s}$. Its speed in the narrow part is:`,
      options: [
        { id: "A", text: md`$1.0\ \text{m/s}$` },
        { id: "B", text: md`$2.0\ \text{m/s}$` },
        { id: "C", text: md`$0.125\ \text{m/s}$` },
        { id: "D", text: md`$0.25\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        md`The volume flow rate $Av$ is the same in both parts.`,
        md`$v_2 = v_1 (d_1/d_2)^2$.`,
      ],
      solution: md`$$v_2 = v_1\frac{A_1}{A_2} = v_1\left(\frac{d_1}{d_2}\right)^2 = 0.50 \times \left(\frac{4.0}{2.0}\right)^2 = 0.50 \times 4 = 2.0\ \text{m/s}.$$`,
      commonMistakes: [
        md`Using the ratio of diameters instead of areas, giving $1.0\ \text{m/s}$.`,
        "Thinking the water slows down in the narrow part (0.125 or 0.25 m/s).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-continuity-p2",
      subtopic: "branching-pipes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "m/s",
      stem: md`A garden hose of internal cross-sectional area $2.0\ \text{cm}^2$ carries water at $1.5\ \text{m/s}$ to a sprinkler head that has $20$ holes, each of cross-sectional area $0.010\ \text{cm}^2$. The flow is steady and all the water leaves through the holes. Find the speed, in m/s, with which the water leaves each hole.`,
      answer: 15,
      hints: [
        md`The volume flow rate in the hose equals the total flow rate out of all 20 holes.`,
        md`Total hole area $= 20 \times 0.010\ \text{cm}^2 = 0.20\ \text{cm}^2$.`,
      ],
      solution: md`Continuity with the total exit area:

$$A_{\text{hose}}\,v_{\text{hose}} = 20\,a\,v \quad\Rightarrow\quad v = \frac{2.0 \times 1.5}{20 \times 0.010} = \frac{3.0}{0.20} = 15\ \text{m/s}.$$

(The areas are both in $\text{cm}^2$, so the unit cancels.)`,
      commonMistakes: [
        "Using the area of a single hole, which gives 300 m/s.",
        "Mixing cm² and m² in the same ratio.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-continuity-p3",
      subtopic: "branching-pipes",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A main water pipe of internal diameter $6.0\ \text{cm}$ carries water at $1.0\ \text{m/s}$. It divides into three identical branch pipes, each of internal diameter $2.0\ \text{cm}$. The speed of water in each branch is:`,
      options: [
        { id: "A", text: md`$1.0\ \text{m/s}$` },
        { id: "B", text: md`$3.0\ \text{m/s}$` },
        { id: "C", text: md`$9.0\ \text{m/s}$` },
        { id: "D", text: md`$0.33\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "Compare the area of the main pipe with the total area of the three branches.",
        md`Main area $\propto 6^2 = 36$; each branch $\propto 2^2 = 4$, so the three branches together $\propto 12$.`,
      ],
      solution: md`Continuity: $A_{\text{main}}v_{\text{main}} = 3A_{\text{b}}v_{\text{b}}$, so

$$v_{\text{b}} = \frac{A_{\text{main}}}{3A_{\text{b}}}\,v_{\text{main}} = \frac{6.0^2}{3 \times 2.0^2} \times 1.0 = \frac{36}{12} = 3.0\ \text{m/s}.$$`,
      commonMistakes: [
        "Forgetting that the flow is shared among three branches, which gives 9.0 m/s.",
        md`Adding diameters ($3 \times 2 = 6\ \text{cm}$) and concluding the speed is unchanged.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-continuity-p4",
      subtopic: "falling-stream",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      unit: "cm",
      stem: md`Water flows steadily out of a vertical tap of internal diameter $1.0\ \text{cm}$, leaving the mouth with a speed of $1.0\ \text{m/s}$. Neglecting air resistance and surface tension and taking $g = 10\ \text{m/s}^2$, find how far below the mouth of the tap (in cm) the diameter of the stream has decreased to $0.50\ \text{cm}$.`,
      answer: 75,
      hints: [
        md`If the diameter halves, the area becomes one quarter. What does continuity then say about the speed?`,
        md`The speed must be $4.0\ \text{m/s}$. Use $v^2 = v_0^2 + 2gh$ to find $h$.`,
      ],
      solution: md`**Continuity.** $A_0 v_0 = A v$ with $A = A_0/4$, so $v = 4v_0 = 4.0\ \text{m/s}$.

**Free fall.** Each element of water falls freely:

$$v^2 = v_0^2 + 2gh \quad\Rightarrow\quad h = \frac{v^2 - v_0^2}{2g} = \frac{16 - 1}{20} = 0.75\ \text{m} = 75\ \text{cm}.$$`,
      commonMistakes: [
        md`Taking $v = 2v_0$ (speed inversely proportional to diameter), which gives $h = 15\ \text{cm}$.`,
        md`Forgetting the initial speed and using $h = v^2/(2g) = 80\ \text{cm}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-continuity-p5",
      subtopic: "varying-cross-section",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A horizontal pipe tapers so that its internal diameter decreases uniformly (linearly with distance) from $4.0\ \text{cm}$ at the inlet to $2.0\ \text{cm}$ at the outlet. Water enters at $0.50\ \text{m/s}$ and the flow is steady. The speed of the water halfway along the pipe is closest to:`,
      options: [
        { id: "A", text: md`$0.80\ \text{m/s}$` },
        { id: "B", text: md`$0.89\ \text{m/s}$` },
        { id: "C", text: md`$1.25\ \text{m/s}$` },
        { id: "D", text: md`$0.67\ \text{m/s}$` },
      ],
      correct: "B",
      hints: [
        "The diameter, not the area or the speed, varies linearly along the pipe. What is the diameter halfway?",
        md`Halfway the diameter is $3.0\ \text{cm}$. Apply $v = v_1 (d_1/d)^2$.`,
      ],
      solution: md`Since the diameter varies linearly, halfway along it is $\tfrac12(4.0 + 2.0) = 3.0\ \text{cm}$. Continuity gives

$$v = v_1\left(\frac{d_1}{d}\right)^2 = 0.50 \times \left(\frac{4.0}{3.0}\right)^2 = 0.50 \times \frac{16}{9} \approx 0.89\ \text{m/s}.$$

(The outlet speed is $0.50 \times 4 = 2.0\ \text{m/s}$, but the speed does not vary linearly along the pipe, so the halfway speed is not the average of $0.50$ and $2.0$.)`,
      commonMistakes: [
        md`Averaging the inlet and outlet speeds: $\tfrac12(0.50 + 2.0) = 1.25\ \text{m/s}$.`,
        md`Averaging the inlet and outlet areas instead of the diameters, which gives $0.80\ \text{m/s}$.`,
        md`Using the diameter ratio instead of its square, which gives $0.67\ \text{m/s}$.`,
      ],
    },
  ],
};
