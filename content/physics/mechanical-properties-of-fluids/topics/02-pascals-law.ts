import { md, type TopicContent } from "../../../types";

export const pascalsLaw: TopicContent = {
  slug: "pascals-law",
  name: "Pascal's law and its applications",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Pascal's law and its applications",
    jee_advanced: "Pascal's law",
  },
  prerequisites: ["pressure-in-a-fluid"],
  subtopics: [
    { slug: "pascals-principle", name: "Statement of Pascal's law" },
    { slug: "hydraulic-machines", name: "Hydraulic lift, press and brakes" },
    { slug: "work-and-levels", name: "Work, energy and pistons at different levels" },
  ],
  objectives: [
    "State Pascal's law and explain it from the relation p = p0 + ρgh.",
    "Calculate the force multiplication of a hydraulic lift, press or brake system from the piston areas or diameters.",
    "Show that a hydraulic machine conserves work, and relate the distances moved by the two pistons.",
    "Include the hydrostatic term ρgh when the pistons of a hydraulic machine are at different levels.",
  ],
  misconceptions: [
    "Believing a hydraulic lift multiplies work or energy: it multiplies force, but the larger piston moves a proportionally smaller distance.",
    "Thinking the force, rather than the pressure, is transmitted unchanged: the pressure increase is the same everywhere, so the force on each piston is proportional to its area.",
    "Using the ratio of diameters instead of the ratio of areas: the force ratio goes as the square of the diameter ratio.",
    "Assuming the force on the small piston is shared out among several output cylinders: each output cylinder receives the full pressure.",
  ],
  keyFormulas: [
    { latex: String.raw`\Delta p_{\text{everywhere}} = \Delta p_{\text{applied}}`, description: "Pascal's law: a pressure change in an enclosed fluid at rest reaches every point unchanged" },
    { latex: String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2} \;\Rightarrow\; F_2 = F_1 \frac{A_2}{A_1} = F_1 \left(\frac{d_2}{d_1}\right)^2`, description: "Hydraulic lift with both pistons at the same level" },
    { latex: String.raw`A_1 x_1 = A_2 x_2, \quad F_1 x_1 = F_2 x_2`, description: "Volume conservation and work conservation in an ideal hydraulic machine" },
    { latex: String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2} + \rho g h`, description: "Pistons at different levels, piston 2 a height h above piston 1" },
  ],
  lesson: {
    title: "Pascal's Law and its Applications",
    overview: md`Press on the cork of a bottle full of water and the extra pressure appears, undiminished, at every point of the water, right down to the bottom. This is Pascal's law. It lets a mechanic lift a car with one hand and lets your foot stop a speeding bus. In this lesson you will see why the law follows from $p = p_0 + \rho g h$, calculate the force multiplication of hydraulic machines, check that no work is created, and handle machines whose pistons are at different heights.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "Pascal's law",
        markdown: md`**Pascal's law.** *A change in the pressure applied to an enclosed incompressible fluid at rest is transmitted undiminished to every point of the fluid and to the walls of its container.*

**Why it is true.** Inside a liquid at rest, the pressure at depth $h$ below a point where the pressure is $p_A$ is

$$p = p_A + \rho g h.$$

The term $\rho g h$ depends only on the depth and the density. If a piston increases $p_A$ by $\Delta p$, and the liquid (being incompressible) does not change its density, then every pressure in the liquid rises by exactly the same $\Delta p$. Nothing is "used up" on the way.

**What is transmitted is pressure, not force.** The extra force on any surface in contact with the fluid is $\Delta p$ times that surface's area. A small force on a small area creates a pressure change that, acting on a large area, produces a large force.

Two related facts are worth keeping together:

- At any point in a fluid at rest, the pressure is the same in all directions.
- Within one continuous fluid at rest, points at the same level are at the same pressure, however the container is shaped and however the points are connected.

If gravity is negligible (for example in a gas-filled vessel, or in a liquid when the heights involved are small and the applied pressures are large), the pressure is simply the same throughout the fluid.`,
      },
      {
        kind: "concept",
        id: "hydraulic-machines",
        title: "Hydraulic lift, press and brakes",
        markdown: md`A **hydraulic lift** has two cylinders joined by a pipe and filled with oil, with a small piston of area $A_1$ and a large piston of area $A_2$ at the same level. Push the small piston with force $F_1$: the pressure increase is $F_1/A_1$, and by Pascal's law the same increase acts on the large piston. So the large piston can support a load

$$F_2 = \frac{F_1}{A_1} A_2 \quad\Rightarrow\quad \frac{F_2}{F_1} = \frac{A_2}{A_1} = \left(\frac{d_2}{d_1}\right)^2.$$

The force multiplication (the mechanical advantage) equals the **area** ratio, which is the **square** of the diameter ratio. A piston with ten times the diameter gives a hundredfold force.

**Hydraulic press.** The same arrangement, with the large piston pressing against a fixed plate, is used to compress cotton bales, shape metal sheets and extract oil from seeds.

**Hydraulic brakes.** The brake pedal pushes (through a lever) on a narrow piston in the master cylinder. The brake fluid carries the pressure through pipes to wider pistons in the wheel cylinders, which press the brake pads against the drums or discs. Two consequences of Pascal's law make brakes work well:

- every wheel cylinder receives the **same pressure**, so braking is even on all wheels;
- the force on each wheel cylinder is the full pressure times **its own area**; the pedal force is not divided among the wheels.

Air bubbles in the brake fluid ruin this, because a gas is compressible: pushing the pedal then squeezes the bubbles instead of moving the pistons. That is why mechanics "bleed" the brakes.`,
      },
      {
        kind: "example",
        id: "example-car-lift",
        title: "Worked example: lifting a car",
        problem: md`At a service station, a car of mass $1500\ \text{kg}$ rests on the large piston of a hydraulic lift, of radius $15\ \text{cm}$. The small piston has radius $1.5\ \text{cm}$. Both pistons are at the same level and their masses are negligible. (a) What force on the small piston holds the car up? (b) How far must the small piston be pushed down, in total, to raise the car by $10\ \text{cm}$? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** The weight of the car is $F_2 = 1500 \times 10 = 15000\ \text{N}$. The pressures at the two pistons are equal:

$$F_1 = F_2 \frac{A_1}{A_2} = F_2 \left(\frac{r_1}{r_2}\right)^2 = 15000 \times \left(\frac{1.5}{15}\right)^2 = 15000 \times 0.01 = 150\ \text{N}.$$

That is about the weight of a $15\ \text{kg}$ bag: easy for one person.

**(b)** The oil is incompressible, so the volume pushed out of the small cylinder enters the large one:

$$A_1 x_1 = A_2 x_2 \quad\Rightarrow\quad x_1 = x_2 \frac{A_2}{A_1} = 0.10 \times 100 = 10\ \text{m}.$$

In practice the small piston is a pump that makes many short strokes, with valves that stop the oil flowing back. Check the work: $F_1 x_1 = 150 \times 10 = 1500\ \text{J}$, and $F_2 x_2 = 15000 \times 0.10 = 1500\ \text{J}$. The force is multiplied by 100 and the distance is divided by 100.`,
      },
      {
        kind: "concept",
        id: "work-and-energy",
        title: "No free lunch: work in a hydraulic machine",
        markdown: md`When the small piston moves down by $x_1$, a volume $A_1 x_1$ of liquid is pushed out of its cylinder. The liquid is incompressible, so the same volume enters the large cylinder, which rises by $x_2$:

$$A_1 x_1 = A_2 x_2 \quad\Rightarrow\quad \frac{x_2}{x_1} = \frac{A_1}{A_2}.$$

Multiply this by $F_2/F_1 = A_2/A_1$:

$$F_1 x_1 = F_2 x_2.$$

The work done on the small piston equals the work done by the large piston (ignoring friction and the change in height of the oil). A hydraulic machine, like a lever, trades distance for force; it never creates energy. With friction, the output work is less than the input work.

**Pistons at different levels.** If the pistons are not level, the hydrostatic term must be included. Let piston 2 be a height $h$ above piston 1, in a liquid of density $\rho$. Pressure decreases going up, so

$$\frac{F_1}{A_1} = \frac{F_2}{A_2} + \rho g h.$$

The input piston has to supply the extra pressure needed to hold up the column of liquid between the two levels. If piston 2 were *below* piston 1, the sign of $\rho g h$ would reverse. For a car lift with oil and a height difference of a metre or so, $\rho g h \approx 10^4\ \text{Pa}$, small compared with typical working pressures of a few times $10^5\ \text{Pa}$ but not always negligible.`,
      },
      {
        kind: "example",
        id: "example-different-levels",
        title: "Worked example: pistons at different heights",
        problem: md`In a hydraulic lift filled with oil of density $900\ \text{kg/m}^3$, the small piston has area $10\ \text{cm}^2$ and the large piston has area $1000\ \text{cm}^2$. The large piston carries a load of $500\ \text{kg}$ and its face is $0.50\ \text{m}$ higher than the face of the small piston. Find the force needed on the small piston to hold the load at rest. Neglect the masses of the pistons and take $g = 10\ \text{m/s}^2$.`,
        solution: md`Pressure just under the large piston:

$$p_2 = \frac{F_2}{A_2} = \frac{500 \times 10}{0.100} = 5.0 \times 10^4\ \text{Pa}.$$

The small piston is $0.50\ \text{m}$ lower, so the pressure there is larger by $\rho g h$:

$$p_1 = p_2 + \rho g h = 5.0 \times 10^4 + 900 \times 10 \times 0.50 = 5.45 \times 10^4\ \text{Pa}.$$

$$F_1 = p_1 A_1 = 5.45 \times 10^4 \times 10 \times 10^{-4} = 54.5\ \text{N}.$$

If the height difference were ignored, the answer would be $50\ \text{N}$: the extra $4.5\ \text{N}$ holds up the oil column between the two levels. (All pressures here are gauge pressures; the atmosphere pushes on the outer face of both pistons and cancels.)`,
      },
      {
        kind: "check",
        id: "check-diameter",
        title: "Quick check",
        prompt: md`In a hydraulic press, the diameter of the large piston is doubled while the small piston and the force applied to it are unchanged. The force exerted by the large piston becomes:`,
        options: [
          { id: "A", text: "unchanged, because Pascal's law transmits the force undiminished" },
          { id: "B", text: "twice as large" },
          { id: "C", text: "four times as large" },
          { id: "D", text: "half as large, because the pressure is spread over a larger area" },
        ],
        correctOptionId: "C",
        explanation: md`The pressure increase, $F_1/A_1$, is unchanged and is transmitted undiminished. The output force is this pressure times the area of the large piston, and area goes as diameter squared: doubling $d_2$ multiplies $A_2$, and so $F_2$, by $2^2 = 4$. (The large piston would then move only a quarter as far for the same input stroke.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Pascal's law:** a change in pressure applied to an enclosed incompressible fluid at rest is transmitted undiminished to every point and to the walls. It follows from $p = p_A + \rho g h$.
- Pressure is transmitted, not force: the force on each surface is $\Delta p$ times its own area.
- Hydraulic lift (pistons level): $F_2/F_1 = A_2/A_1 = (d_2/d_1)^2$.
- Volume conservation $A_1 x_1 = A_2 x_2$ gives work conservation $F_1 x_1 = F_2 x_2$: force is multiplied, energy is not.
- Pistons at different levels: $F_1/A_1 = F_2/A_2 + \rho g h$ when piston 2 is a height $h$ above piston 1.
- Hydraulic brakes give equal pressure at every wheel cylinder; air bubbles spoil them because gases are compressible.`,
      },
    ],
  },
  notes: md`## Pascal's law

### Statement
A change in pressure applied to an enclosed incompressible fluid at rest is transmitted **undiminished** to every part of the fluid and to the walls of the container.

**Reason:** $p = p_A + \rho g h$. Raising $p_A$ by $\Delta p$ raises the pressure at every depth by the same $\Delta p$, since $\rho$ (incompressible) and $h$ are unchanged.

Related facts: the pressure at a point is the same in all directions; points at the same level in one continuous fluid at rest are at the same pressure.

### Hydraulic lift and press (pistons at the same level)
$$\frac{F_1}{A_1} = \frac{F_2}{A_2} \quad\Rightarrow\quad F_2 = F_1\frac{A_2}{A_1} = F_1\left(\frac{d_2}{d_1}\right)^2$$
Mechanical advantage = area ratio = (diameter ratio)$^2$.

### Distances and work
- Incompressible liquid: $A_1 x_1 = A_2 x_2$, so the large piston moves less.
- Hence $F_1 x_1 = F_2 x_2$: input work = output work (ideal machine). Force is multiplied, energy is not.
- A pump lift with stroke length $s$ needs $x_1/s$ strokes.

### Pistons at different levels
With piston 2 a height $h$ above piston 1 (liquid density $\rho$):
$$\frac{F_1}{A_1} = \frac{F_2}{A_2} + \rho g h$$
Reverse the sign of $\rho g h$ if piston 2 is lower. Atmospheric pressure acts on the outer faces of both pistons and cancels, so use gauge pressures.

### Hydraulic brakes
- Pedal (through a lever) → narrow master cylinder → brake fluid → wider wheel cylinders.
- Every wheel cylinder gets the same pressure; the force on each is that pressure times its own area. The force is **not** divided among the wheels.
- Air in the lines makes the brakes "spongy": gas is compressible.

### Common mistakes
- Using the diameter ratio instead of its square.
- Claiming the lift multiplies work.
- Sharing the input force among several output pistons.
- Dropping the $\rho g h$ term when the pistons are at different heights, or adding it with the wrong sign.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-pascal-p1",
      subtopic: "hydraulic-machines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The pistons of a hydraulic press have diameters $2.0\ \text{cm}$ and $20\ \text{cm}$ and are at the same level. A force of $50\ \text{N}$ is applied to the smaller piston. What force does the larger piston exert?`,
      options: [
        { id: "A", text: md`$500\ \text{N}$` },
        { id: "B", text: md`$50\ \text{N}$` },
        { id: "C", text: md`$5000\ \text{N}$` },
        { id: "D", text: md`$0.5\ \text{N}$` },
      ],
      correct: "C",
      hints: [
        "Pascal's law transmits the pressure, so F/A is the same at both pistons.",
        "The area ratio is the square of the diameter ratio.",
      ],
      solution: md`Equal pressures at the two pistons:

$$F_2 = F_1 \frac{A_2}{A_1} = F_1 \left(\frac{d_2}{d_1}\right)^2 = 50 \times \left(\frac{20}{2.0}\right)^2 = 50 \times 100 = 5000\ \text{N}.$$`,
      commonMistakes: [
        "Using the diameter ratio (10) instead of the area ratio (100), which gives 500 N.",
        "Thinking the force itself is transmitted unchanged (50 N).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pascal-p2",
      subtopic: "hydraulic-machines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`In a car's hydraulic braking system, the pedal lever multiplies the driver's push by a factor of 4 before it acts on the master-cylinder piston, of diameter $1.0\ \text{cm}$. The brake fluid connects this to four identical wheel cylinders, each with a piston of diameter $2.5\ \text{cm}$. The driver pushes the pedal with $100\ \text{N}$. Neglecting friction and the height differences in the pipes, what force acts on the piston of **each** wheel cylinder?`,
      options: [
        { id: "A", text: md`$625\ \text{N}$` },
        { id: "B", text: md`$2500\ \text{N}$` },
        { id: "C", text: md`$1000\ \text{N}$` },
        { id: "D", text: md`$64\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        "First find the force on the master-cylinder piston, then the pressure it creates.",
        "Each wheel cylinder receives the full pressure. The force on it is that pressure times its own area; nothing is divided by four.",
      ],
      solution: md`Force on the master piston: $F_1 = 4 \times 100 = 400\ \text{N}$.

By Pascal's law the same pressure $F_1/A_1$ reaches every wheel cylinder, so the force on each wheel piston is

$$F_{\text{wheel}} = F_1 \frac{A_{\text{wheel}}}{A_1} = 400 \times \left(\frac{2.5}{1.0}\right)^2 = 400 \times 6.25 = 2500\ \text{N}.$$

All four wheel pistons feel $2500\ \text{N}$ each. The master piston moves further than the wheel pistons to supply the fluid for all four, which is how the work balances.`,
      commonMistakes: [
        "Dividing among the four wheels (625 N): pressure, not force, is transmitted to each cylinder.",
        "Using the diameter ratio 2.5 instead of its square (1000 N).",
        "Inverting the area ratio (64 N).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pascal-p3",
      subtopic: "work-and-levels",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`A hand-operated hydraulic jack has a pump piston of area $10\ \text{cm}^2$ and a load piston of area $500\ \text{cm}^2$, at the same level. Each stroke pushes the pump piston down by $5.0\ \text{cm}$, and valves prevent the oil from flowing back. How many strokes are needed to raise a load of $400\ \text{kg}$ by $2.0\ \text{cm}$? (Neglect friction; $g = 10\ \text{m/s}^2$.)`,
      answer: 20,
      hints: [
        md`The oil is incompressible: the volume pushed out by the pump piston equals the volume that enters below the load piston, $A_1 x_1 = A_2 x_2$.`,
        "Find the total distance the pump piston must travel, then divide by the stroke length.",
      ],
      solution: md`Volume needed under the load piston: $A_2 x_2 = 500\ \text{cm}^2 \times 2.0\ \text{cm} = 1000\ \text{cm}^3$.

Total pump-piston travel: $x_1 = \dfrac{1000\ \text{cm}^3}{10\ \text{cm}^2} = 100\ \text{cm}$.

Number of strokes $= \dfrac{100}{5.0} = 20$.

Check with work: the force on the pump piston is $\dfrac{400 \times 10}{50} = 80\ \text{N}$, so the input work is $80 \times 1.00 = 80\ \text{J}$, equal to the gain in potential energy of the load, $4000 \times 0.020 = 80\ \text{J}$. (The mass of the load does not affect the number of strokes.)`,
      commonMistakes: [
        "Multiplying instead of dividing by the area ratio when converting the load's rise into the pump-piston travel.",
        "Thinking the number of strokes depends on the load: it fixes the force needed, not the volume of oil.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pascal-p4",
      subtopic: "work-and-levels",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A hydraulic lift contains oil of density $800\ \text{kg/m}^3$. The input piston has area $5.0\ \text{cm}^2$ and the output piston has area $250\ \text{cm}^2$. The output piston carries a load of $1000\ \text{kg}$, and its face is $1.0\ \text{m}$ **above** the face of the input piston. Neglecting the masses of the pistons and friction, what force on the input piston holds the load at rest? ($g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$196\ \text{N}$` },
        { id: "B", text: md`$200\ \text{N}$` },
        { id: "C", text: md`$204\ \text{N}$` },
        { id: "D", text: md`$400\ \text{N}$` },
      ],
      correct: "C",
      hints: [
        "Find the gauge pressure under the output piston from the load.",
        md`The input piston is $1.0\ \text{m}$ lower, so the pressure there is larger by $\rho g h$. Multiply that pressure by the input area.`,
      ],
      solution: md`Gauge pressure under the output piston:

$$p_2 = \frac{1000 \times 10}{250 \times 10^{-4}} = 4.0 \times 10^5\ \text{Pa}.$$

The input piston is $1.0\ \text{m}$ lower, so

$$p_1 = p_2 + \rho g h = 4.0 \times 10^5 + 800 \times 10 \times 1.0 = 4.08 \times 10^5\ \text{Pa}.$$

$$F_1 = p_1 A_1 = 4.08 \times 10^5 \times 5.0 \times 10^{-4} = 204\ \text{N}.$$`,
      commonMistakes: [
        "Ignoring the height difference (200 N).",
        "Subtracting ρgh because the output piston is higher (196 N): pressure is larger at the lower point.",
        md`Adding the hydrostatic pressure times the output area, $\rho g h A_2 = 200\ \text{N}$, to the input force (400 N): the extra pressure acts on the input piston's own area.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pascal-p5",
      subtopic: "pascals-principle",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For an ideal (frictionless) hydraulic lift whose pistons are at the same level and which is filled with an incompressible liquid, which statement is correct?`,
      options: [
        { id: "A", text: "It multiplies both the force and the work done, by the ratio of the piston areas." },
        { id: "B", text: "The pressure under the large piston is greater than the pressure under the small piston, by the ratio of their areas." },
        { id: "C", text: "It multiplies the force by the ratio of the areas, while the large piston moves a smaller distance, so the work output equals the work input." },
        { id: "D", text: "It works equally well if the liquid is replaced by air, since Pascal's law applies to all fluids." },
      ],
      correct: "C",
      hints: [
        "What is the same at the two pistons: force, pressure or work?",
        "An incompressible liquid moves the same volume through both cylinders.",
      ],
      solution: md`By Pascal's law the **pressure** is the same under both pistons (so B is wrong), and the forces are in the ratio of the areas, $F_2/F_1 = A_2/A_1$. Volume conservation, $A_1 x_1 = A_2 x_2$, makes the large piston move less, and together these give $F_1 x_1 = F_2 x_2$: work is conserved, not multiplied (so A is wrong). With air, much of each input stroke would go into compressing the gas, so the load piston would rise far less than $A_1 x_1/A_2$ and the lift would be spongy and wasteful (so D is wrong). The correct option is **C**.`,
      commonMistakes: [
        "Thinking a machine that multiplies force must also multiply energy.",
        "Confusing equal pressures with equal forces.",
      ],
    },
  ],
};
