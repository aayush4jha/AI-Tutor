import { md, type TopicContent } from "../../../types";

export const power: TopicContent = {
  slug: "power",
  name: "Power",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "power",
    jee_advanced: "Work and power",
  },
  prerequisites: ["work-by-constant-and-variable-force", "work-energy-theorem"],
  subtopics: [
    { slug: "average-and-instantaneous", name: "Average and instantaneous power" },
    { slug: "force-times-velocity", name: "Power as force times velocity" },
    { slug: "engines-and-pumps", name: "Vehicles, pumps and efficiency" },
    { slug: "constant-power", name: "Motion at constant power" },
  ],
  objectives: [
    "Distinguish average power from instantaneous power and calculate each.",
    "Derive and use P = F·v, including the sign of power when force and velocity are not parallel.",
    "Solve problems on lifts, pumps and vehicles, including efficiency and the maximum speed at a given engine power.",
    "Analyse motion of a body driven at constant power, showing that v ∝ t^(1/2) and x ∝ t^(3/2) from rest.",
  ],
  misconceptions: [
    "Calling the kilowatt-hour a unit of power: it is a unit of energy, equal to 3.6 × 10⁶ J.",
    "Assuming the power delivered by gravity to a projectile is constant: P = m g·v changes with the vertical velocity and is zero at the top of the path.",
    "Taking average power as the mean of the initial and final instantaneous powers in every case: that is true only when the power changes linearly with time.",
    "Thinking a car at its maximum speed has zero engine force: the engine force then equals the total resistive force, and the net force is zero.",
  ],
  keyFormulas: [
    { latex: String.raw`P_{\text{avg}} = \frac{W}{\Delta t}`, description: "Average power over a time interval" },
    { latex: String.raw`P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta`, description: "Instantaneous power of a force" },
    { latex: String.raw`v_{\max} = \frac{P}{F_{\text{resistive}}}`, description: "Top speed of a vehicle at engine power P on a level road" },
    { latex: String.raw`\eta = \frac{P_{\text{out}}}{P_{\text{in}}}`, description: "Efficiency of a machine" },
    { latex: String.raw`v = \sqrt{\frac{2Pt}{m}}, \quad x = \frac{2}{3}\sqrt{\frac{2P}{m}}\;t^{3/2}`, description: "Constant power from rest, no resistance" },
  ],
  lesson: {
    title: "Power",
    overview: md`Two cranes can lift the same load to the same height, but the one that does it faster is more powerful. Power measures how quickly work is done or energy is transferred. In this lesson you will define average and instantaneous power, derive the very useful result $P = \vec{F}\cdot\vec{v}$, apply it to vehicles, lifts and pumps, and work out how a body moves when it is driven at constant power.`,
    sections: [
      {
        kind: "concept",
        id: "definition-of-power",
        title: "Average and instantaneous power",
        markdown: md`If a force does work $W$ in a time $\Delta t$, its **average power** over that interval is

$$P_{\text{avg}} = \frac{W}{\Delta t}.$$

The **instantaneous power** is the rate at that instant:

$$P = \frac{dW}{dt}.$$

**Units.** $1\ \text{W} = 1\ \text{J/s}$; dimensions $[ML^2T^{-3}]$. Engines are often rated in horsepower: $1\ \text{hp} = 746\ \text{W}$.

**The kilowatt-hour** is energy, not power: it is the energy delivered in one hour at a power of $1\ \text{kW}$,

$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3.6 \times 10^6\ \text{J}.$$

The "unit" on your electricity bill is one kilowatt-hour. A $1.5\ \text{kW}$ geyser running for 2 hours uses $3\ \text{kWh}$, that is, 3 units.

Power, like work, is a scalar, and it can be negative: friction on a sliding block removes energy, so its power is negative.`,
      },
      {
        kind: "concept",
        id: "force-times-velocity",
        title: "Power as force times velocity",
        markdown: md`In a tiny time $dt$ the body moves through $d\vec{r} = \vec{v}\,dt$, and the force does work $dW = \vec{F}\cdot d\vec{r}$. Dividing by $dt$:

$$P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta.$$

This is the most used formula in the topic.

- **A force perpendicular to the velocity has zero power**, so it does no work at that instant. Gravity on a projectile at the top of its path delivers zero power.
- **Gravity on a falling body.** A stone dropped from rest has $v = gt$ downward, so gravity's power is $P = mg \cdot gt = mg^2 t$, which grows linearly with time. Because $P$ is linear in $t$, the average power over the first $t$ seconds is half the final power.
- **Vehicles.** An engine delivering power $P$ at speed $v$ produces a driving force $F = P/v$. At low speed the available force is large; at high speed it is small. On a level road with total resistance $f$, the car accelerates until $P/v = f$, so its **maximum speed** is

$$v_{\max} = \frac{P}{f}.$$

Going up a slope of angle $\theta$, the engine must also overcome $mg\sin\theta$, so $v_{\max} = \dfrac{P}{f + mg\sin\theta}$.`,
      },
      {
        kind: "example",
        id: "example-car-on-slope",
        title: "Worked example: a car climbing a slope",
        problem: md`A car of mass $1200\ \text{kg}$ climbs a straight road that rises $1\ \text{m}$ for every $20\ \text{m}$ along the road, at a steady $54\ \text{km/h}$. The total resistive force from air and rolling friction is $600\ \text{N}$. What power does the engine deliver? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`"Rises 1 m for every 20 m along the road" means $\sin\theta = \dfrac{1}{20} = 0.05$. Convert the speed: $v = 54 \times \tfrac{5}{18} = 15\ \text{m/s}$.

The speed is constant, so the net force is zero. The driving force $F$ balances the component of gravity down the slope and the resistance:

$$F = mg\sin\theta + f = 1200 \times 10 \times 0.05 + 600 = 600 + 600 = 1200\ \text{N}.$$

$$P = Fv = 1200 \times 15 = 18\,000\ \text{W} = 18\ \text{kW}.$$

Half of this power goes into raising the car's potential energy and half is dissipated by the resistive forces.`,
      },
      {
        kind: "check",
        id: "check-gravity-power",
        title: "Quick check",
        prompt: md`A ball is projected at an angle to the horizontal and follows a parabolic path (air resistance neglected). At the highest point of the path, the power delivered to the ball by gravity is:`,
        options: [
          { id: "A", text: md`maximum, because the ball is highest` },
          { id: "B", text: md`$mgu\cos\theta$, where $u\cos\theta$ is the horizontal speed` },
          { id: "C", text: md`zero` },
          { id: "D", text: md`$mgH/T$, where $H$ is the maximum height and $T$ the time of flight` },
        ],
        correctOptionId: "C",
        explanation: md`$P = \vec{F}\cdot\vec{v}$. At the top the velocity is horizontal and gravity is vertical, so $\theta = 90^\circ$ and $P = 0$. On the way up gravity's power is negative (it slows the ball); on the way down it is positive.`,
      },
      {
        kind: "concept",
        id: "pumps-and-efficiency",
        title: "Lifts, pumps and efficiency",
        markdown: md`Many problems ask for the power to raise mass at a steady rate. If a mass $m$ is lifted through height $h$ in time $t$ and also given a speed $v$ (as when a pump ejects water from a pipe),

$$P = \frac{mgh + \tfrac12 mv^2}{t} = \frac{dm}{dt}\left(gh + \tfrac12 v^2\right).$$

**Water jets.** A nozzle of cross-section $A$ ejecting water at speed $v$ sends out mass at the rate $\dfrac{dm}{dt} = \rho A v$, so the kinetic power alone is $\tfrac12 \rho A v^3$: doubling the jet speed needs eight times the power.

**Efficiency.** No real machine converts all its input into useful output:

$$\eta = \frac{P_{\text{out}}}{P_{\text{in}}} < 1, \qquad P_{\text{in}} = \frac{P_{\text{out}}}{\eta}.$$

If you need $2.5\ \text{kW}$ of useful power from a motor of efficiency $80\%$, the motor must draw $2.5/0.8 = 3.125\ \text{kW}$.`,
      },
      {
        kind: "example",
        id: "example-pump",
        title: "Worked example: a pump on a farm",
        problem: md`A pump on a farm lifts $600\ \text{kg}$ of water per minute through a height of $20\ \text{m}$ and delivers it through a pipe at a speed of $10\ \text{m/s}$. (a) What useful power does the pump deliver? (b) If the pump's efficiency is $80\%$, what electrical power does it draw? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`In one minute ($60\ \text{s}$) the pump gives $600\ \text{kg}$ of water both potential and kinetic energy:

$$\Delta U = mgh = 600 \times 10 \times 20 = 120\,000\ \text{J}, \qquad \Delta K = \tfrac12 mv^2 = \tfrac12 \times 600 \times 100 = 30\,000\ \text{J}.$$

**(a)**
$$P_{\text{out}} = \frac{120\,000 + 30\,000}{60} = 2500\ \text{W} = 2.5\ \text{kW}.$$

**(b)**
$$P_{\text{in}} = \frac{P_{\text{out}}}{\eta} = \frac{2500}{0.8} = 3125\ \text{W} \approx 3.1\ \text{kW}.$$

Forgetting the kinetic energy of the outgoing water would give only $2\ \text{kW}$ in (a).`,
      },
      {
        kind: "concept",
        id: "constant-power",
        title: "Motion at constant power",
        markdown: md`Suppose an engine delivers constant power $P$ to a body of mass $m$ that starts from rest, with no resistance. Then the work done in time $t$ is $Pt$, and the work-energy theorem gives

$$\tfrac12 mv^2 = Pt \quad\Rightarrow\quad v = \sqrt{\frac{2Pt}{m}} \propto t^{1/2}.$$

Integrating once more,

$$x = \int_0^t v\,dt = \sqrt{\frac{2P}{m}}\cdot\frac{2}{3}\,t^{3/2} \propto t^{3/2}.$$

The acceleration $a = \dfrac{dv}{dt} \propto t^{-1/2}$ decreases with time, and the force $F = P/v$ decreases as the body speeds up. The graph shows $v$ against $t$ for $2P/m = 4\ \text{W/kg}$: a rapid start that flattens out, very different from the straight line of constant force.

Exam shortcut: under constant power, $v^3 \propto x$ (because $P = Fv = mv^2\,\dfrac{dv}{dx}$ gives $\int mv^2\,dv = \int P\,dx$, so $\tfrac13 mv^3 = Px$).`,
        plot: {
          title: "Constant power from rest: v = √(2Pt/m)",
          xLabel: "t (s)",
          yLabel: "v (m/s)",
          xDomain: [0, 9],
          yDomain: [0, 7],
          series: [{ label: "v = 2√t", expr: "2*sqrt(x)" }],
          annotations: [
            { x: 4, y: 4, text: "v = 4 m/s at t = 4 s" },
            { x: 9, y: 6, text: "v = 6 m/s at t = 9 s" },
          ],
        },
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $P_{\text{avg}} = W/\Delta t$; $P = dW/dt = \vec{F}\cdot\vec{v}$. Unit: watt; $1\ \text{hp} = 746\ \text{W}$; $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$ is energy.
- A force perpendicular to the velocity has zero power.
- Gravity on a falling body: $P = mg^2t$, linear in time.
- Steady speed: engine force balances resistance and gravity's component; $P = Fv$; top speed $v_{\max} = P/(f + mg\sin\theta)$.
- Pumps: $P = \dfrac{dm}{dt}(gh + \tfrac12 v^2)$; jets: $\tfrac12 \rho A v^3$; input $= $ output $/\,\eta$.
- Constant power from rest: $v \propto t^{1/2}$, $x \propto t^{3/2}$, $v^3 \propto x$.`,
      },
    ],
  },
  notes: md`## Power

### Definitions
$$P_{\text{avg}} = \frac{W}{\Delta t}, \qquad P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta$$
Scalar; unit watt ($1\ \text{W} = 1\ \text{J/s}$), dimensions $[ML^2T^{-3}]$; $1\ \text{hp} = 746\ \text{W}$.
$1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$ is a unit of **energy** (one "unit" of electricity).

### Signs
- $P > 0$: the force feeds energy in. $P < 0$: it takes energy out (friction, gravity on a rising body).
- $P = 0$ when $\vec{F} \perp \vec{v}$ (gravity at the top of a projectile's path; centripetal force).

### Standard results
- Gravity on a body falling from rest: $P = mg^2 t$; average over the first $t$ seconds $= \tfrac12 mg^2 t$.
- Constant force on a body from rest: $P = F \cdot \dfrac{F}{m}t \propto t$.
- Lifting at steady speed: $P = mgv$.
- Vehicle: driving force $F = P/v$. Top speed on level road $v_{\max} = P/f$; up a slope $v_{\max} = \dfrac{P}{f + mg\sin\theta}$.
- Pump raising and ejecting water: $P = \dfrac{dm}{dt}\left(gh + \tfrac12 v^2\right)$.
- Water jet from nozzle of area $A$: $P = \tfrac12 \rho A v^3$.
- Efficiency $\eta = P_{\text{out}}/P_{\text{in}}$, so $P_{\text{in}} = P_{\text{out}}/\eta$.

### Constant power from rest (no resistance)
$$v = \sqrt{\frac{2Pt}{m}}, \qquad x = \frac{2}{3}\sqrt{\frac{2P}{m}}\,t^{3/2}, \qquad v^3 = \frac{3Px}{m}$$
So $v \propto t^{1/2}$, $x \propto t^{3/2}$, $a \propto t^{-1/2}$.

### Common mistakes
- Treating kWh as power.
- Averaging initial and final power when $P$ is not linear in $t$.
- Forgetting the kinetic energy given to pumped water.
- Dividing by the efficiency when you should multiply (or the reverse).
- Forgetting $mg\sin\theta$ when a vehicle climbs.`,
  practice: [
    {
      key: "work-energy-and-power-power-p1",
      subtopic: "average-and-instantaneous",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A crane at a construction site lifts a load of $500\ \text{kg}$ vertically through $12\ \text{m}$ at constant speed in $20\ \text{s}$. What power does the crane deliver to the load? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$300\ \text{W}$` },
        { id: "B", text: md`$3\ \text{kW}$` },
        { id: "C", text: md`$30\ \text{kW}$` },
        { id: "D", text: md`$60\ \text{kW}$` },
      ],
      correct: "B",
      hints: [
        "At constant speed the crane's work equals the gain in potential energy.",
        md`$P = \dfrac{mgh}{t}$.`,
      ],
      solution: md`$$P = \frac{mgh}{t} = \frac{500 \times 10 \times 12}{20} = \frac{60\,000}{20} = 3000\ \text{W} = 3\ \text{kW}.$$

Equivalently, the crane's force is $mg = 5000\ \text{N}$ and the speed is $12/20 = 0.6\ \text{m/s}$, so $P = Fv = 3000\ \text{W}$.`,
      commonMistakes: [
        md`Choosing 300 W: $g$ was left out (mass used as weight).`,
        md`Choosing 60 kW: that is the work done, $60\ \text{kJ}$, not divided by the time.`,
        "Choosing 30 kW: a slip of a power of ten in the division.",
      ],
    },
    {
      key: "work-energy-and-power-power-p2",
      subtopic: "force-times-velocity",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A stone of mass $2\ \text{kg}$ is dropped from rest from the top of a tall cliff. Neglecting air resistance, what is the power delivered to it by gravity at $t = 3\ \text{s}$? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$60\ \text{W}$` },
        { id: "B", text: md`$300\ \text{W}$` },
        { id: "C", text: md`$600\ \text{W}$` },
        { id: "D", text: md`$900\ \text{W}$` },
      ],
      correct: "C",
      hints: [
        md`Instantaneous power is $P = Fv$ when the force and velocity are parallel.`,
        md`At $t = 3\ \text{s}$, $v = gt = 30\ \text{m/s}$.`,
      ],
      solution: md`At $t = 3\ \text{s}$ the stone's speed is $v = gt = 30\ \text{m/s}$, downward, parallel to its weight $mg = 20\ \text{N}$.

$$P = mg\,v = 20 \times 30 = 600\ \text{W}.$$

The *average* power over the first $3\ \text{s}$ is half of this, $300\ \text{W}$, because $P = mg^2t$ grows linearly with time (check: gravity does $mgh = 20 \times 45 = 900\ \text{J}$ in $3\ \text{s}$).`,
      commonMistakes: [
        "Choosing 300 W: that is the average power over the first 3 s, not the instantaneous power at 3 s.",
        "Choosing 900 W: that is the work done (900 J) in 3 s, not a power.",
        md`Choosing 60 W: the mass was multiplied by the speed without $g$.`,
      ],
    },
    {
      key: "work-energy-and-power-power-p3",
      subtopic: "engines-and-pumps",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 20,
      unit: "m/s",
      stem: md`A car of mass $1000\ \text{kg}$ has an engine whose maximum power output is $60\ \text{kW}$. The resistive force on the car is constant at $2000\ \text{N}$. Find the maximum steady speed, in m/s, at which the car can climb a straight slope inclined at angle $\theta$ to the horizontal with $\sin\theta = 0.1$. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        "At the maximum steady speed the net force on the car is zero.",
        md`Driving force $= f + mg\sin\theta$, and $P = Fv$.`,
      ],
      solution: md`At steady speed the driving force balances the resistance and the component of gravity down the slope:

$$F = f + mg\sin\theta = 2000 + 1000 \times 10 \times 0.1 = 3000\ \text{N}.$$

With the engine at full power,

$$v_{\max} = \frac{P}{F} = \frac{60\,000}{3000} = 20\ \text{m/s}\ \ (= 72\ \text{km/h}).$$

On a level road the same car could reach $60\,000/2000 = 30\ \text{m/s}$.`,
      commonMistakes: [
        "Answering 30 m/s: the component of gravity along the slope was forgotten.",
        md`Using $mg\cos\theta$ instead of $mg\sin\theta$ for the component along the slope.`,
      ],
    },
    {
      key: "work-energy-and-power-power-p4",
      subtopic: "engines-and-pumps",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`An electric motor of input power $5\ \text{kW}$ and efficiency $60\%$ drives a pump that fills an overhead tank with $9000\ \text{kg}$ of water. The water is raised through an average height of $15\ \text{m}$; ignore the kinetic energy of the water. How long does it take to fill the tank? Take $g = 10\ \text{m/s}^2$.`,
      options: [
        { id: "A", text: md`$2.7\ \text{min}$` },
        { id: "B", text: md`$4.5\ \text{min}$` },
        { id: "C", text: md`$7.5\ \text{min}$` },
        { id: "D", text: md`$12.5\ \text{min}$` },
      ],
      correct: "C",
      hints: [
        "Only 60% of the motor's input power reaches the water.",
        md`Useful power $= 0.6 \times 5000 = 3000\ \text{W}$; energy needed $= mgh$.`,
      ],
      solution: md`Energy needed:

$$mgh = 9000 \times 10 \times 15 = 1.35 \times 10^6\ \text{J}.$$

Useful power: $P_{\text{out}} = \eta P_{\text{in}} = 0.6 \times 5000 = 3000\ \text{W}$.

$$t = \frac{1.35 \times 10^6}{3000} = 450\ \text{s} = 7.5\ \text{min}.$$`,
      commonMistakes: [
        md`Choosing 4.5 min: the full $5\ \text{kW}$ was used, ignoring the efficiency.`,
        md`Choosing 2.7 min: the input power was divided by the efficiency instead of multiplied.`,
        md`Choosing 12.5 min: the efficiency was applied twice ($0.6 \times 0.6$).`,
      ],
    },
    {
      key: "work-energy-and-power-power-p5",
      subtopic: "constant-power",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 10.67,
      tolerance: 0.05,
      unit: "m",
      stem: md`A body of mass $2\ \text{kg}$ starts from rest on a smooth horizontal surface and is driven by a machine that delivers a constant power of $4\ \text{W}$ to it. Find the distance it covers in the first $4\ \text{s}$, in metres, correct to two decimal places.`,
      hints: [
        md`The work done in time $t$ is $Pt$. Use the work-energy theorem to find $v(t)$.`,
        md`$v = \sqrt{2Pt/m} = 2\sqrt{t}$. Integrate $v$ from $0$ to $4\ \text{s}$.`,
      ],
      solution: md`In time $t$ the machine does work $Pt$, so

$$\tfrac12 mv^2 = Pt \quad\Rightarrow\quad v = \sqrt{\frac{2Pt}{m}} = \sqrt{\frac{2 \times 4\,t}{2}} = 2\sqrt{t}\ \text{m/s}.$$

$$x = \int_0^4 2\,t^{1/2}\,dt = 2 \cdot \frac{2}{3}\,t^{3/2}\Big|_0^4 = \frac{4}{3} \times 8 = \frac{32}{3} \approx 10.67\ \text{m}.$$

Check with $v^3 = 3Px/m$: at $t = 4\ \text{s}$, $v = 4\ \text{m/s}$, so $x = \dfrac{mv^3}{3P} = \dfrac{2 \times 64}{12} = 10.67\ \text{m}$. ✓`,
      alternativeSolution: md`Use $P = Fv = mv^2\dfrac{dv}{dx}$, which gives $\tfrac13 mv^3 = Px$. The speed at $4\ \text{s}$ follows from $\tfrac12 mv^2 = Pt = 16\ \text{J}$: $v = 4\ \text{m/s}$. Then $x = \dfrac{mv^3}{3P} = \dfrac{2 \times 64}{3 \times 4} \approx 10.67\ \text{m}$.`,
      commonMistakes: [
        md`Assuming constant acceleration: using the final speed $4\ \text{m/s}$ with $x = \tfrac12 vt = 8\ \text{m}$.`,
        md`Multiplying the final speed by the time ($16\ \text{m}$).`,
      ],
    },
  ],
};
