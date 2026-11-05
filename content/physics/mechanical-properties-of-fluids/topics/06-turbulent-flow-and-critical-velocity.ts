import { md, type TopicContent } from "../../../types";

export const turbulentFlowAndCriticalVelocity: TopicContent = {
  slug: "turbulent-flow-and-critical-velocity",
  name: "Turbulent flow and critical velocity",
  difficulty: 2,
  estimatedMinutes: 40,
  exams: ["jee_main"],
  officialText: {
    jee_main: "turbulent flow, critical velocity",
  },
  prerequisites: ["streamline-flow", "viscosity-and-stokes-law"],
  subtopics: [
    { slug: "laminar-vs-turbulent", name: "Laminar and turbulent flow" },
    { slug: "reynolds-number", name: "Reynolds number" },
    { slug: "critical-velocity", name: "Critical velocity" },
  ],
  objectives: [
    "Distinguish streamline (laminar) flow from turbulent flow by what happens to the velocity at a fixed point.",
    "Calculate the Reynolds number of a flow and use it to predict whether the flow is streamline, unsteady or turbulent.",
    "Derive the dependence of the critical velocity on viscosity, density and pipe diameter by dimensional analysis.",
    "Predict how the Reynolds number changes when the speed, diameter or flow rate of a pipe flow changes.",
  ],
  misconceptions: [
    "Thinking that a more viscous liquid becomes turbulent more easily: viscosity damps disturbances, so a larger viscosity raises the critical velocity.",
    "Putting the pipe radius instead of the diameter into the Reynolds number: the NCERT thresholds 1000 and 2000 are for the diameter.",
    "Believing turbulence depends on speed alone: it depends on the combination of density, speed, diameter and viscosity in the Reynolds number.",
    "Assuming that narrowing a pipe at a fixed flow rate makes the flow calmer: the speed rises as the inverse square of the diameter, so the Reynolds number increases.",
  ],
  keyFormulas: [
    { latex: String.raw`R_e = \frac{\rho v D}{\eta}`, description: "Reynolds number for flow of speed v in a pipe of diameter D" },
    { latex: String.raw`v_c = \frac{R_e\,\eta}{\rho D}`, description: "Critical velocity, with the critical Reynolds number of the regime boundary" },
    { latex: String.raw`R_e = \frac{4\rho Q}{\pi \eta D}`, description: "Reynolds number in terms of the volume flow rate Q" },
  ],
  lesson: {
    title: "Turbulent Flow and Critical Velocity",
    overview: md`Open a tap slightly and the water falls as a smooth, glassy rope; open it fully and the stream turns rough and frothy. The first flow is streamline, the second is turbulent. In this lesson you will see what physically changes between the two, meet the Reynolds number that predicts which one you will get, and find the critical velocity at which a smooth flow breaks up.`,
    sections: [
      {
        kind: "concept",
        id: "two-kinds-of-flow",
        title: "Two kinds of flow",
        markdown: md`In **streamline** (laminar) flow the fluid moves in smooth layers that slide past one another. The velocity at any fixed point stays the same in time, streamlines never cross, and neighbouring layers hardly mix.

In **turbulent** flow the velocity at a fixed point fluctuates randomly, in both magnitude and direction. The fluid breaks into eddies and swirls, and different parts mix vigorously.

You see both every day:

- Smoke from an incense stick rises as a thin, straight thread for a few centimetres, then suddenly breaks into swirls as it speeds up.
- A slow tap gives a clear, smooth stream; a fully open tap gives a rough, frothy one.
- A river in the dry season flows smoothly; the same river in monsoon flood churns with eddies.
- Behind a fast truck on a highway, the air swirls in a turbulent wake.

**Why it matters.** Turbulence turns a lot of the fluid's kinetic energy into heat through the many small eddies. So pushing a given flow rate through a pipe needs a much larger pressure difference when the flow is turbulent. On the other hand, turbulence mixes fluids well, which helps in engines and heat exchangers.

Turbulent flow is not steady, so the ideal-fluid results of this chapter (continuity in its simple form along a streamline, Bernoulli's equation) apply cleanly only to streamline flow.`,
      },
      {
        kind: "concept",
        id: "reynolds-number",
        title: "The Reynolds number",
        markdown: md`In 1883 Osborne Reynolds injected a thin thread of dye into water flowing through a glass tube. At low speed the dye stayed a straight thread. As the speed was raised, the thread began to waver and then suddenly broke up and coloured the whole tube. He found that the change did not depend on speed alone, but on one combination of quantities:

$$R_e = \frac{\rho v D}{\eta},$$

where $\rho$ is the density of the fluid, $v$ its average speed, $D$ the diameter of the pipe and $\eta$ the coefficient of viscosity.

**What it measures.** Think of a lump of fluid of size $D$ moving at speed $v$.

- The inertial effect (momentum carried per unit area per second) is of order $\rho v^2$.
- The viscous stress is of order $\eta \times (\text{velocity gradient}) \approx \eta \dfrac{v}{D}$.

Their ratio is

$$\frac{\rho v^2}{\eta v / D} = \frac{\rho v D}{\eta} = R_e.$$

So $R_e$ compares the inertia that tends to throw the fluid into eddies with the viscous friction that smooths them out. Large $R_e$ means inertia wins and the flow becomes turbulent.

**It has no units.** With $[\rho] = \text{M L}^{-3}$, $[v] = \text{L T}^{-1}$, $[D] = \text{L}$ and $[\eta] = \text{M L}^{-1}\text{T}^{-1}$:

$$[R_e] = \frac{\text{M L}^{-3}\cdot \text{L T}^{-1}\cdot \text{L}}{\text{M L}^{-1}\text{T}^{-1}} = \text{M}^0\text{L}^0\text{T}^0.$$

**The NCERT thresholds** for flow in a circular pipe (with $D$ the diameter) are:

| Reynolds number | Type of flow |
|---|---|
| $R_e < 1000$ | streamline (laminar) |
| $1000 < R_e < 2000$ | unsteady: may switch between the two |
| $R_e > 2000$ | turbulent |

These are rough guides, not sharp laws: the exact switch depends on how smooth the pipe is and how disturbed the fluid is at the entrance. In a numerical problem, use whatever thresholds the question states.

**Reading the formula.** Turbulence is favoured by high speed, a wide pipe, a dense fluid and low viscosity. That is why water in a household pipe is usually turbulent, while honey poured from a spoon is always streamline.`,
      },
      {
        kind: "example",
        id: "example-water-and-honey",
        title: "Worked example: water in a pipe and honey in a tube",
        problem: md`(a) Water ($\rho = 1000\ \text{kg/m}^3$, $\eta = 1.0 \times 10^{-3}\ \text{Pa s}$) flows at $1.0\ \text{m/s}$ through a pipe of diameter $1.5\ \text{cm}$. (b) Honey ($\rho = 1400\ \text{kg/m}^3$, $\eta = 10\ \text{Pa s}$) flows at $0.10\ \text{m/s}$ through a tube of diameter $1.0\ \text{cm}$. Find the Reynolds number in each case and state the type of flow, using the NCERT thresholds.`,
        solution: md`Convert the diameters to metres first: $1.5\ \text{cm} = 0.015\ \text{m}$ and $1.0\ \text{cm} = 0.010\ \text{m}$.

**(a) Water.**

$$R_e = \frac{\rho v D}{\eta} = \frac{1000 \times 1.0 \times 0.015}{1.0 \times 10^{-3}} = 1.5 \times 10^4.$$

This is far above 2000, so the flow is **turbulent**.

**(b) Honey.**

$$R_e = \frac{1400 \times 0.10 \times 0.010}{10} = 0.14.$$

This is far below 1000, so the flow is **streamline**.

The honey is denser than the water, yet its flow is calmer by a factor of about $10^5$ in $R_e$, because its viscosity is $10^4$ times larger and it moves more slowly in a narrower tube.`,
      },
      {
        kind: "concept",
        id: "critical-velocity",
        title: "Critical velocity",
        markdown: md`For a given fluid in a given pipe, the **critical velocity** $v_c$ is the speed at which the flow stops being streamline and becomes turbulent. Setting $R_e$ equal to its critical value gives

$$v_c = \frac{R_e\,\eta}{\rho D}.$$

**Derivation by dimensional analysis.** Suppose $v_c$ depends only on $\eta$, $\rho$ and $D$:

$$v_c = k\,\eta^x \rho^y D^z,$$

with $k$ a dimensionless number. Equating dimensions,

$$\text{L T}^{-1} = (\text{M L}^{-1}\text{T}^{-1})^x\,(\text{M L}^{-3})^y\,\text{L}^z.$$

- Powers of T: $-1 = -x$, so $x = 1$.
- Powers of M: $0 = x + y$, so $y = -1$.
- Powers of L: $1 = -x - 3y + z = -1 + 3 + z$, so $z = -1$.

Hence $v_c = k\,\dfrac{\eta}{\rho D}$. The dimensionless constant $k$ is exactly the critical Reynolds number, which experiment must supply.

**What this tells you.**

- $v_c \propto \eta$: a more viscous fluid can flow faster before turning turbulent.
- $v_c \propto 1/\rho$: a denser fluid turns turbulent sooner.
- $v_c \propto 1/D$: a wider pipe turns turbulent at a lower speed.

**Flow rate form.** In a pipe of diameter $D$ carrying a volume flow rate $Q$, the average speed is $v = \dfrac{Q}{\pi D^2/4}$, so

$$R_e = \frac{\rho D}{\eta}\cdot\frac{4Q}{\pi D^2} = \frac{4\rho Q}{\pi \eta D}.$$

At a **fixed flow rate**, a narrower pipe has a **larger** Reynolds number, because the speed rises as $1/D^2$ while $R_e$ contains only one power of $D$. This is why fitting a narrow nozzle to a hose makes the jet more turbulent, and why blood flowing through an artery narrowed by a blood-pressure cuff becomes turbulent and produces the sounds a doctor hears through the stethoscope.`,
      },
      {
        kind: "example",
        id: "example-critical-velocity",
        title: "Worked example: oil and water in the same pipe",
        problem: md`Taking the flow to become turbulent at $R_e = 2000$, find the critical velocity in a pipe of diameter $5.0\ \text{cm}$ for (a) an oil with $\rho = 900\ \text{kg/m}^3$ and $\eta = 0.10\ \text{Pa s}$, and (b) water with $\rho = 1000\ \text{kg/m}^3$ and $\eta = 1.0 \times 10^{-3}\ \text{Pa s}$.`,
        solution: md`Use $v_c = \dfrac{R_e\,\eta}{\rho D}$ with $D = 0.050\ \text{m}$.

**(a) Oil.**

$$v_c = \frac{2000 \times 0.10}{900 \times 0.050} = \frac{200}{45} \approx 4.4\ \text{m/s}.$$

**(b) Water.**

$$v_c = \frac{2000 \times 1.0 \times 10^{-3}}{1000 \times 0.050} = \frac{2}{50} = 0.040\ \text{m/s}.$$

Water turns turbulent at only $4\ \text{cm/s}$ in this pipe, while the viscous oil stays streamline up to about $4.4\ \text{m/s}$, more than a hundred times faster. Viscosity is the stabilising influence.`,
      },
      {
        kind: "check",
        id: "check-nozzle",
        title: "Quick check",
        prompt: md`Water flows through a garden hose at a fixed volume flow rate. The hose is fitted with a nozzle whose diameter is half that of the hose. Compared with the flow in the hose, the Reynolds number of the flow in the nozzle is:`,
        options: [
          { id: "A", text: "half as large" },
          { id: "B", text: "unchanged" },
          { id: "C", text: "twice as large" },
          { id: "D", text: "four times as large" },
        ],
        correctOptionId: "C",
        explanation: md`At fixed $Q$, $R_e = \dfrac{4\rho Q}{\pi \eta D} \propto \dfrac{1}{D}$. Halving $D$ doubles $R_e$. (The speed becomes four times larger, but $R_e = \rho v D/\eta$ also contains $D$ once, so the net factor is $4 \times \tfrac12 = 2$.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Streamline flow:** velocity at each point constant in time, smooth layers, little mixing. **Turbulent flow:** velocity at a point fluctuates randomly, eddies, strong mixing and large energy loss.
- **Reynolds number** $R_e = \dfrac{\rho v D}{\eta}$ is dimensionless; it compares inertial effects with viscous ones.
- NCERT thresholds for a pipe of diameter $D$: below 1000 streamline, 1000 to 2000 unsteady, above 2000 turbulent.
- **Critical velocity** $v_c = \dfrac{R_e\,\eta}{\rho D}$: rises with viscosity, falls with density and pipe diameter. Dimensional analysis gives the form $\eta/(\rho D)$; experiment gives the number.
- At fixed flow rate, $R_e = \dfrac{4\rho Q}{\pi \eta D}$, so a narrower pipe means a larger $R_e$.`,
      },
    ],
  },
  notes: md`## Turbulent flow and critical velocity

### Two regimes
- **Streamline (laminar):** the velocity at any fixed point is constant in time; layers slide smoothly; streamlines never cross.
- **Turbulent:** the velocity at a fixed point changes randomly in magnitude and direction; eddies form; much kinetic energy is dissipated as heat; fluids mix strongly.
- Examples of turbulence: smoke from an incense stick after the first few centimetres, a fully open tap, a river in flood, the wake behind a fast vehicle.

### Reynolds number
$$R_e = \frac{\rho v D}{\eta}$$
- $\rho$ = density, $v$ = average speed, $D$ = **diameter** of the pipe, $\eta$ = coefficient of viscosity.
- Dimensionless: it is the ratio of inertial effects ($\sim \rho v^2$) to viscous stress ($\sim \eta v/D$).
- NCERT thresholds: $R_e < 1000$ streamline; $1000$ to $2000$ unsteady; $R_e > 2000$ turbulent. These are approximate; use the values a question gives.

### Critical velocity
$$v_c = \frac{R_e\,\eta}{\rho D}$$
- From dimensional analysis, $v_c = k\,\eta^1\rho^{-1}D^{-1}$; the constant $k$ is the critical Reynolds number.
- More viscous fluid: larger $v_c$ (harder to make turbulent).
- Denser fluid or wider pipe: smaller $v_c$ (easier to make turbulent).

### In terms of flow rate
With $v = 4Q/(\pi D^2)$:
$$R_e = \frac{4\rho Q}{\pi\eta D}$$
At fixed $Q$, narrowing the pipe increases $R_e$ (proportional to $1/D$).

### Typical numbers
- Water: $\eta \approx 1.0 \times 10^{-3}\ \text{Pa s}$ at room temperature, so in a 1 cm pipe $v_c$ is only about 10 to 20 cm/s. Most plumbing flow is turbulent.
- Viscosity of a liquid falls as it warms, so warming a liquid lowers its critical velocity.

### Common mistakes
- Using the radius instead of the diameter in $R_e$, which halves it.
- Forgetting to convert centimetres to metres.
- Thinking higher viscosity promotes turbulence; it suppresses it.
- Applying Bernoulli's equation to strongly turbulent flow.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-turbulent-p1",
      subtopic: "reynolds-number",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Water ($\rho = 1000\ \text{kg/m}^3$, $\eta = 1.0 \times 10^{-3}\ \text{Pa s}$) flows with an average speed of $0.15\ \text{m/s}$ through a pipe of diameter $2.0\ \text{cm}$. Taking $R_e < 1000$ as streamline, $1000$ to $2000$ as unsteady and $R_e > 2000$ as turbulent, what are the Reynolds number and the type of flow?`,
      options: [
        { id: "A", text: md`$R_e = 3000$, turbulent` },
        { id: "B", text: md`$R_e = 1500$, unsteady` },
        { id: "C", text: md`$R_e = 3.0 \times 10^5$, turbulent` },
        { id: "D", text: md`$R_e = 3.3 \times 10^{-4}$, streamline` },
      ],
      correct: "A",
      hints: [
        md`Use $R_e = \rho v D/\eta$ with $D$ the diameter, in metres.`,
        md`$D = 0.020\ \text{m}$; compute $1000 \times 0.15 \times 0.020 / (1.0 \times 10^{-3})$.`,
      ],
      solution: md`$$R_e = \frac{\rho v D}{\eta} = \frac{1000 \times 0.15 \times 0.020}{1.0 \times 10^{-3}} = 3000.$$

Since $3000 > 2000$, the flow is **turbulent**.`,
      commonMistakes: [
        md`Using the radius $1.0\ \text{cm}$ instead of the diameter, which gives 1500 and the wrong regime.`,
        md`Leaving the diameter in centimetres, which gives $3.0 \times 10^5$.`,
        md`Inverting the ratio to $\eta/(\rho v D)$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-turbulent-p2",
      subtopic: "critical-velocity",
      exams: ["jee_main"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The critical velocity at which the flow of a liquid through a tube changes from streamline to turbulent is:`,
      options: [
        { id: "A", text: "directly proportional to the density of the liquid" },
        { id: "B", text: "directly proportional to the viscosity of the liquid and inversely proportional to the diameter of the tube" },
        { id: "C", text: "independent of the viscosity of the liquid" },
        { id: "D", text: "directly proportional to the diameter of the tube" },
      ],
      correct: "B",
      hints: [
        md`Start from $R_e = \rho v D/\eta$ and solve for $v$ at the critical Reynolds number.`,
        md`$v_c = R_e\,\eta/(\rho D)$. Which quantities are upstairs and which downstairs?`,
      ],
      solution: md`Setting the Reynolds number to its critical value,

$$v_c = \frac{R_e\,\eta}{\rho D}.$$

So $v_c \propto \eta$ and $v_c \propto 1/D$ (and $v_c \propto 1/\rho$). Only option B is correct. Viscosity damps eddies, so a more viscous liquid can move faster before turning turbulent; a wider tube makes turbulence easier.`,
      commonMistakes: [
        "Thinking that viscosity, being a kind of friction, makes the flow more turbulent.",
        md`Reading $R_e = \rho v D/\eta$ as $v \propto \rho D$ instead of $v \propto 1/(\rho D)$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-turbulent-p3",
      subtopic: "critical-velocity",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "cm/s",
      stem: md`Water ($\rho = 1000\ \text{kg/m}^3$, $\eta = 1.0 \times 10^{-3}\ \text{Pa s}$) flows through a tube of internal diameter $1.0\ \text{cm}$. Taking the flow to become turbulent when the Reynolds number exceeds $2000$, find the critical velocity in $\text{cm/s}$.`,
      answer: 20,
      hints: [
        md`Rearrange $R_e = \rho v D/\eta$ for $v$.`,
        md`$v_c = \dfrac{2000 \times 1.0 \times 10^{-3}}{1000 \times 0.010}$ in m/s; then convert to cm/s.`,
      ],
      solution: md`$$v_c = \frac{R_e\,\eta}{\rho D} = \frac{2000 \times 1.0 \times 10^{-3}}{1000 \times 0.010} = 0.20\ \text{m/s} = 20\ \text{cm/s}.$$

Even a gentle 20 cm/s is enough to make water in a 1 cm tube turbulent.`,
      commonMistakes: [
        md`Using the radius $0.5\ \text{cm}$, which doubles the answer to 40.`,
        "Giving the answer in m/s (0.2) when cm/s is asked.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-turbulent-p4",
      subtopic: "critical-velocity",
      exams: ["jee_main"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`The critical velocity $v_c$ of a liquid flowing in a tube is assumed to depend only on the coefficient of viscosity $\eta$, the density $\rho$ of the liquid and the diameter $D$ of the tube, as $v_c = k\,\eta^x \rho^y D^z$ with $k$ dimensionless. Dimensional analysis gives $(x, y, z)$ as:`,
      options: [
        { id: "A", text: md`$(1, -1, -1)$` },
        { id: "B", text: md`$(-1, 1, 1)$` },
        { id: "C", text: md`$(1, 1, -1)$` },
        { id: "D", text: md`$(1, -1, 1)$` },
      ],
      correct: "A",
      hints: [
        md`Write the dimensions: $[\eta] = \text{M L}^{-1}\text{T}^{-1}$, $[\rho] = \text{M L}^{-3}$, $[D] = \text{L}$, $[v_c] = \text{L T}^{-1}$.`,
        "Match the powers of T first (only η contains T), then M, then L.",
      ],
      solution: md`$$\text{L T}^{-1} = (\text{M L}^{-1}\text{T}^{-1})^x\,(\text{M L}^{-3})^y\,\text{L}^z$$

- T: $-1 = -x \Rightarrow x = 1$.
- M: $0 = x + y \Rightarrow y = -1$.
- L: $1 = -x - 3y + z = -1 + 3 + z \Rightarrow z = -1$.

So $v_c = k\,\dfrac{\eta}{\rho D}$, i.e. $(x, y, z) = (1, -1, -1)$. The constant $k$ is the critical Reynolds number.`,
      commonMistakes: [
        md`Choosing $(-1, 1, 1)$: that is the Reynolds number's dependence on $\rho$, $D$ and $\eta$ inverted, not that of $v_c$.`,
        md`Sign slip in the L equation: $-3y$ with $y = -1$ is $+3$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-turbulent-p5",
      subtopic: "reynolds-number",
      exams: ["jee_main"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 15.71,
      tolerance: 0.08,
      unit: "cm³/s",
      stem: md`Water ($\rho = 1000\ \text{kg/m}^3$, $\eta = 1.0 \times 10^{-3}\ \text{Pa s}$) is to flow through a pipe of internal diameter $2.0\ \text{cm}$ with streamline flow, taken to mean $R_e \le 1000$ (with $R_e$ based on the diameter and the average speed). Find the largest volume flow rate the pipe can carry, in $\text{cm}^3/\text{s}$, correct to two decimal places.`,
      hints: [
        md`First find the largest average speed allowed by $R_e = \rho v D/\eta \le 1000$.`,
        md`Then $Q = \left(\dfrac{\pi D^2}{4}\right) v$. Equivalently $Q = \dfrac{\pi \eta D R_e}{4\rho}$.`,
      ],
      solution: md`Largest speed:

$$v = \frac{R_e\,\eta}{\rho D} = \frac{1000 \times 1.0 \times 10^{-3}}{1000 \times 0.020} = 0.050\ \text{m/s}.$$

Cross-sectional area: $A = \dfrac{\pi D^2}{4} = \dfrac{\pi (0.020)^2}{4} = 3.1416 \times 10^{-4}\ \text{m}^2$.

$$Q = Av = 3.1416 \times 10^{-4} \times 0.050 = 1.5708 \times 10^{-5}\ \text{m}^3/\text{s} \approx 15.71\ \text{cm}^3/\text{s}.$$

That is less than one litre per minute: streamline flow of water in ordinary pipes needs very small flow rates.`,
      alternativeSolution: md`From $R_e = \dfrac{4\rho Q}{\pi\eta D}$, $\ Q = \dfrac{\pi \eta D R_e}{4\rho} = \dfrac{\pi \times 10^{-3} \times 0.020 \times 1000}{4 \times 1000} = 1.571 \times 10^{-5}\ \text{m}^3/\text{s}$.`,
      commonMistakes: [
        md`Using $A = \pi D^2$ instead of $\pi D^2/4$, which gives a flow rate four times too large.`,
        md`Converting $\text{m}^3$ to $\text{cm}^3$ with a factor $10^4$ instead of $10^6$.`,
      ],
    },
  ],
};
