import { md, type TopicContent } from "../../../types";

export const secondLawReversibleIrreversible: TopicContent = {
  slug: "second-law-reversible-irreversible",
  name: "Second law; reversible and irreversible processes",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "The second law of thermodynamics: reversible and irreversible processes",
    jee_advanced: "Second law of thermodynamics, reversible and irreversible processes",
  },
  prerequisites: ["first-law-of-thermodynamics"],
  subtopics: [
    { slug: "heat-engines", name: "Heat engines and efficiency" },
    { slug: "refrigerators", name: "Refrigerators and heat pumps" },
    { slug: "statements", name: "Kelvin–Planck and Clausius statements" },
    { slug: "reversibility", name: "Reversible and irreversible processes" },
  ],
  objectives: [
    "Calculate the efficiency of a heat engine from η = W/Q_H = 1 − Q_C/Q_H using the first law over a cycle.",
    "Calculate the coefficient of performance of a refrigerator and of a heat pump, and relate the two.",
    "State the Kelvin–Planck and Clausius forms of the second law and explain why a violation of one implies a violation of the other.",
    "Distinguish reversible from irreversible processes and identify the features (friction, finite temperature differences, sudden changes) that make a process irreversible.",
  ],
  misconceptions: [
    "Believing a perfect engine (100% efficient) is only an engineering challenge. The second law forbids converting heat from a single reservoir entirely into work in a cycle.",
    "Thinking a refrigerator destroys heat or that leaving its door open cools the kitchen. It moves heat from inside to the room and adds the work input, so the kitchen gets warmer.",
    "Assuming a coefficient of performance cannot exceed 1, like an efficiency. A refrigerator or heat pump moves more heat than the work it uses, so COP values of 3 to 6 are normal.",
    "Calling any slow process reversible. A slow process with friction, or with heat flowing across a finite temperature difference, is still irreversible.",
  ],
  keyFormulas: [
    { latex: String.raw`W = Q_H - Q_C`, description: "First law over one cycle (magnitudes)" },
    { latex: String.raw`\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}`, description: "Efficiency of a heat engine; η < 1 by the second law" },
    { latex: String.raw`\beta = \frac{Q_C}{W} = \frac{Q_C}{Q_H - Q_C}`, description: "Coefficient of performance of a refrigerator" },
    { latex: String.raw`\text{COP}_{\text{hp}} = \frac{Q_H}{W} = 1 + \beta`, description: "Coefficient of performance of a heat pump" },
    { latex: String.raw`\Delta S = \frac{Q_{\text{rev}}}{T}`, description: "Entropy change for reversible heat transfer at constant temperature T" },
  ],
  lesson: {
    title: "The Second Law of Thermodynamics",
    overview: md`The first law says energy is conserved, but it says nothing about which way processes go. A hot cup of chai cools in a room; the room never spontaneously heats the chai back up, even though that would conserve energy just as well. A ship cannot cruise across the Indian Ocean by drawing heat from the sea and turning all of it into work. The second law of thermodynamics captures these one-way rules. In this lesson you will meet heat engines, refrigerators and heat pumps, state the second law in its two classic forms, show that they are equivalent, and learn what makes a process reversible or irreversible.`,
    sections: [
      {
        kind: "concept",
        id: "heat-engines",
        title: "Heat engines and their efficiency",
        markdown: md`A **heat engine** is a device that takes a working substance (steam, a gas mixture in a cylinder) through a **cycle**, absorbing heat and delivering work over and over. Every heat engine has three parts:

1. a **hot reservoir** (source) at temperature $T_H$: the furnace, or burning fuel;
2. the **working substance**, which absorbs heat $Q_H$ from the source, does work $W$, and rejects heat $Q_C$;
3. a **cold reservoir** (sink) at temperature $T_C$: the atmosphere, a river, a cooling tower.

In this topic $Q_H$, $Q_C$ and $W$ denote **magnitudes** (all positive), and the directions are stated in words.

**First law over a cycle.** The working substance returns to its initial state, so $\Delta U = 0$ over a cycle. The net heat absorbed equals the net work done:

$$W = Q_H - Q_C.$$

**Efficiency** is the fraction of the heat absorbed that comes out as work:

$$\eta = \frac{W}{Q_H} = \frac{Q_H - Q_C}{Q_H} = 1 - \frac{Q_C}{Q_H}.$$

The first law alone would allow $Q_C = 0$ and $\eta = 1$. In practice every engine rejects heat: a petrol car engine has $\eta \approx 0.25$ to $0.30$, a diesel truck engine about $0.35$ to $0.40$, and a large thermal power station about $0.35$ to $0.40$. The second law says this is not a failure of engineering. An engine **must** reject some heat to a colder body.`,
      },
      {
        kind: "example",
        id: "example-engine",
        title: "Worked example: an engine's heat budget",
        problem: md`A heat engine has an efficiency of $25\%$ and rejects $900\ \text{J}$ of heat to the atmosphere in each cycle. Find (a) the heat absorbed from the source per cycle and (b) the work done per cycle. (c) If the engine completes $20$ cycles per second, what is its mechanical power output?`,
        solution: md`**(a)** From $\eta = 1 - Q_C/Q_H$,

$$\frac{Q_C}{Q_H} = 1 - 0.25 = 0.75 \quad\Rightarrow\quad Q_H = \frac{900}{0.75} = 1200\ \text{J}.$$

**(b)** First law over a cycle:

$$W = Q_H - Q_C = 1200 - 900 = 300\ \text{J}.$$

Check: $W/Q_H = 300/1200 = 0.25$. ✓

**(c)** Power $= 300\ \text{J} \times 20\ \text{s}^{-1} = 6000\ \text{W} = 6\ \text{kW}$.

Three quarters of the heat from the fuel goes into the surroundings. This is why power stations need cooling towers.`,
      },
      {
        kind: "concept",
        id: "refrigerators",
        title: "Refrigerators and heat pumps",
        markdown: md`Run a heat engine backwards and you get a **refrigerator**. The working substance (the refrigerant) absorbs heat $Q_C$ from the cold space, work $W$ is done on it by an external agent (the electric compressor), and it rejects heat $Q_H$ to the warmer surroundings. Over a cycle, $\Delta U = 0$, so

$$Q_H = Q_C + W.$$

The kitchen receives both the heat pulled out of the food **and** the electrical work. That is why a refrigerator with its door left open warms the kitchen.

**Coefficient of performance.** For a refrigerator, what we want is $Q_C$ and what we pay for is $W$:

$$\beta = \frac{Q_C}{W} = \frac{Q_C}{Q_H - Q_C}.$$

Unlike an efficiency, $\beta$ is normally greater than 1: a household refrigerator moves several joules of heat for each joule of electricity. An air conditioner in a Delhi summer is a refrigerator whose cold space is the room and whose hot reservoir is the outdoor air.

**Heat pump.** The same machine used to **warm** a building (pumping heat from cold outdoor air into the house) is called a heat pump. Now the useful output is $Q_H$:

$$\text{COP}_{\text{hp}} = \frac{Q_H}{W} = \frac{Q_C + W}{W} = 1 + \beta.$$

A heat pump always delivers more heat than an electric heater using the same electricity, because it adds heat taken from outside to the electrical energy.

**Be careful with "COP".** Always check whether a stated coefficient of performance means $Q_C/W$ (cooling) or $Q_H/W$ (heating). They differ by exactly 1.`,
      },
      {
        kind: "example",
        id: "example-refrigerator",
        title: "Worked example: a kitchen refrigerator",
        problem: md`A refrigerator has a coefficient of performance $\beta = 5$. It removes heat from its interior at a rate of $250\ \text{W}$. Find (a) the electrical power it draws and (b) the rate at which it delivers heat to the kitchen. (c) If the same machine were used as a heat pump between the same temperatures, what would its heating COP be?`,
        solution: md`Work with rates (power) instead of energies per cycle; the relations are the same.

**(a)** $\beta = Q_C/W$, so

$$P_{\text{in}} = \frac{250\ \text{W}}{5} = 50\ \text{W}.$$

**(b)** First law over each cycle: $Q_H = Q_C + W$, so heat is delivered to the kitchen at

$$250 + 50 = 300\ \text{W}.$$

**(c)** $\text{COP}_{\text{hp}} = Q_H/W = 300/50 = 6 = 1 + \beta$.

The kitchen gains $300 - 250 = 50\ \text{W}$ net, exactly the electrical power: the refrigerator heats the kitchen as a whole.`,
      },
      {
        kind: "concept",
        id: "statements",
        title: "Two statements of the second law",
        markdown: md`**Kelvin–Planck statement.** No process is possible whose **sole** result is the absorption of heat from a reservoir and its complete conversion into work.

In other words, no cyclic engine can have $\eta = 1$; it must reject some heat to a colder reservoir. The word *sole* matters: an ideal gas expanding isothermally does convert all the heat it absorbs into work, but it ends up at a larger volume, so that is not the only result. To repeat the process you must compress the gas again, and that is where heat has to be rejected.

**Clausius statement.** No process is possible whose **sole** result is the transfer of heat from a colder body to a hotter body.

A refrigerator does move heat from cold to hot, but only with work supplied from outside; that work is the "other result". Heat flows from cold to hot only when it is made to.

**The two statements are equivalent.** If one could be broken, so could the other.

- *Suppose a device breaks Clausius*: it moves heat $Q_C$ from the cold reservoir to the hot one with no work. Run an ordinary engine alongside it that takes $Q_H$ from the hot reservoir, does work $W$, and rejects $Q_C$ to the cold reservoir. Combined, the cold reservoir has no net change, and the hot reservoir has given up $Q_H - Q_C$, which has been turned entirely into work $W$. That breaks Kelvin–Planck.
- *Suppose an engine breaks Kelvin–Planck*: it turns heat $Q$ from the hot reservoir entirely into work $W = Q$. Use $W$ to drive an ordinary refrigerator that takes $Q_C$ from the cold reservoir and delivers $Q_C + W$ to the hot one. Combined, heat $Q_C$ has passed from cold to hot with nothing else happening. That breaks Clausius.

So the second law is a single law, and either statement can be used. A machine that would break it (say, a ship driven by heat from the sea alone) is called a **perpetual motion machine of the second kind**. It would not violate energy conservation, but it is still impossible.`,
      },
      {
        kind: "concept",
        id: "reversibility",
        title: "Reversible and irreversible processes",
        markdown: md`A process is **reversible** if it can be run backwards so that **both the system and its surroundings** return exactly to their initial states, with no change anywhere else in the universe. Otherwise it is **irreversible**.

**Conditions for reversibility.**

1. The process is **quasi-static**: the system passes through a continuous sequence of equilibrium states, so it can be stopped and reversed at any stage by an infinitesimal change.
2. There are **no dissipative effects**: no friction, viscosity, electrical resistance or inelastic deformation, which turn work irrecoverably into internal energy.
3. Heat flows only across an **infinitesimal temperature difference**.

**Irreversible processes** (all real ones are, to some degree):

- free expansion of a gas into a vacuum;
- heat conduction from a hot body to a cold one across a finite temperature difference;
- friction, for example a block sliding to rest on a rough floor;
- mixing of two different gases, diffusion of ink in water, dissolving sugar in tea;
- sudden (non-quasi-static) compression or expansion, combustion, explosions;
- stirring water so that work raises its temperature, as in Joule's experiment.

**Idealised reversible processes:** a slow isothermal expansion of a gas in a frictionless cylinder in contact with a reservoir; a slow adiabatic compression with a frictionless piston; melting of ice at $0^\circ\text{C}$ by a reservoir only infinitesimally warmer.

Reversible processes matter because they give the **limit** of what is possible: no engine working between two given reservoirs can be more efficient than a reversible one (the Carnot engine of the next topic).

**A first look at entropy.** The direction of natural processes is measured by **entropy** $S$. When heat $Q$ is transferred reversibly at constant temperature $T$, the entropy of the system changes by $\Delta S = Q_{\text{rev}}/T$. For example, $1\ \text{kg}$ of ice melting at $273\ \text{K}$ (latent heat $3.36 \times 10^5\ \text{J/kg}$) gains about $1231\ \text{J/K}$. In any process in an isolated system, the total entropy stays constant if the process is reversible and increases if it is irreversible; it never decreases. This is a third way of stating the second law.`,
      },
      {
        kind: "check",
        id: "check-irreversible",
        title: "Quick check",
        prompt: md`Which of the following processes is irreversible?`,
        options: [
          { id: "A", text: "A gas expanding very slowly and isothermally in a frictionless cylinder, in contact with a large reservoir" },
          { id: "B", text: "A gas expanding freely into an evacuated chamber when a partition is removed" },
          { id: "C", text: "A gas compressed very slowly and adiabatically by a frictionless, insulated piston" },
          { id: "D", text: md`Ice melting at $0^\circ\text{C}$ in contact with a reservoir that is only infinitesimally warmer than $0^\circ\text{C}$` },
        ],
        correctOptionId: "B",
        explanation: md`In a free expansion the gas rushes through non-equilibrium states, and it never returns to the smaller volume on its own: to restore it you must compress it, which needs work from outside and leaves a change in the surroundings. The other three are quasi-static with no friction and only infinitesimal temperature differences, so each can be retraced by an infinitesimal change in conditions.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Heat engine: $W = Q_H - Q_C$, $\eta = W/Q_H = 1 - Q_C/Q_H$, always less than 1.
- Refrigerator: $Q_H = Q_C + W$, $\beta = Q_C/W$; heat pump: $\text{COP}_{\text{hp}} = Q_H/W = 1 + \beta$. COP values above 1 are normal.
- Kelvin–Planck: heat from one reservoir cannot be turned entirely into work in a cycle. Clausius: heat cannot pass from cold to hot with no other effect. Each implies the other.
- Reversible process: quasi-static, no dissipation, heat flow only across infinitesimal temperature differences. All real processes are irreversible.
- Irreversible examples: free expansion, heat flow across a finite temperature difference, friction, mixing, sudden changes.
- Entropy: $\Delta S = Q_{\text{rev}}/T$; the entropy of an isolated system never decreases.`,
      },
    ],
  },
  notes: md`## Second law of thermodynamics

### Why it is needed
The first law (energy conservation) allows processes never observed: heat flowing by itself from cold to hot, or heat from the sea turned entirely into work. The second law states which direction natural processes take.

### Heat engine (magnitudes $Q_H$, $Q_C$, $W$)
Absorbs $Q_H$ from the source at $T_H$, does work $W$, rejects $Q_C$ to the sink at $T_C$. Over a cycle $\Delta U = 0$:
$$W = Q_H - Q_C, \qquad \eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H} < 1$$

### Refrigerator and heat pump
Work $W$ is supplied; heat $Q_C$ is extracted from the cold space; $Q_H = Q_C + W$ is rejected to the hot surroundings.
$$\beta = \frac{Q_C}{W}, \qquad \text{COP}_{\text{hp}} = \frac{Q_H}{W} = 1 + \beta$$
Both can exceed 1. Check which COP a problem means.

### Statements of the second law
- **Kelvin–Planck:** no process has as its sole result the absorption of heat from a reservoir and its complete conversion into work.
- **Clausius:** no process has as its sole result the transfer of heat from a colder to a hotter body.
- **Equivalent:** a Clausius-violator plus an ordinary engine makes a perfect engine; a perfect engine driving an ordinary refrigerator makes a Clausius-violator.
- A perpetual motion machine of the second kind conserves energy but breaks the second law.

### Reversible and irreversible processes
**Reversible:** system and surroundings can both be restored exactly. Requires
1. quasi-static change,
2. no friction or other dissipation,
3. heat flow only across infinitesimal temperature differences.

**Irreversible:** free expansion, heat conduction across finite $\Delta T$, friction, mixing and diffusion, sudden compression, combustion. Every real process is irreversible; reversible processes are idealised limits that give the best possible performance.

### Entropy (introduction)
$$\Delta S = \frac{Q_{\text{rev}}}{T}$$
The total entropy of an isolated system never decreases: constant for reversible processes, increasing for irreversible ones.

### Common mistakes
- Writing $\eta = Q_C/Q_H$ or $W/Q_C$.
- Forgetting that the kitchen receives $Q_C + W$, not $Q_C$.
- Confusing $\beta$ (cooling COP) with $\text{COP}_{\text{hp}}$ (heating COP).
- Thinking an isothermal expansion violates Kelvin–Planck: it is not a cycle, so complete conversion is not its sole result.
- Treating "slow" as the same as "reversible".`,
  practice: [
    {
      key: "thermodynamics-second-law-p1",
      subtopic: "heat-engines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In each cycle, a heat engine absorbs $2000\ \text{J}$ of heat from its source and rejects $1500\ \text{J}$ to its sink. What is its efficiency?`,
      options: [
        { id: "A", text: md`$25\%$` },
        { id: "B", text: md`$75\%$` },
        { id: "C", text: md`$33.3\%$` },
        { id: "D", text: md`$14.3\%$` },
      ],
      correct: "A",
      hints: [
        md`The work done per cycle is $W = Q_H - Q_C$.`,
        md`Efficiency is the work divided by the heat **absorbed**: $\eta = W/Q_H$.`,
      ],
      solution: md`$$W = Q_H - Q_C = 2000 - 1500 = 500\ \text{J}, \qquad \eta = \frac{W}{Q_H} = \frac{500}{2000} = 0.25 = 25\%.$$`,
      commonMistakes: [
        md`Choosing $75\%$: that is $Q_C/Q_H$, the fraction of heat **rejected**.`,
        md`Choosing $33.3\%$: dividing the work by the heat rejected, $500/1500$.`,
        md`Choosing $14.3\%$: dividing the work by $Q_H + Q_C$.`,
      ],
    },
    {
      key: "thermodynamics-second-law-p2",
      subtopic: "statements",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`An inventor claims a device for ships that, in each cycle, takes $1000\ \text{J}$ of heat from the sea (a single reservoir at one temperature) and delivers $1000\ \text{J}$ of work, returning to its initial state with no other effect. The claim is:`,
      options: [
        { id: "A", text: "against the first law of thermodynamics only" },
        { id: "B", text: "against the second law of thermodynamics (Kelvin–Planck statement), but consistent with the first law" },
        { id: "C", text: "against both the first and the second laws of thermodynamics" },
        { id: "D", text: "consistent with both laws, because the sea is an enormous reservoir of heat" },
      ],
      correct: "B",
      hints: [
        "Check energy first: is any energy created or destroyed?",
        "Now check the Kelvin–Planck statement: can a cyclic device turn heat from a single reservoir entirely into work?",
      ],
      solution: md`**First law:** $1000\ \text{J}$ of heat in, $1000\ \text{J}$ of work out, and $\Delta U = 0$ over the cycle. Energy is conserved, so the first law is satisfied.

**Second law:** the device works in a cycle and its **sole** result is that heat taken from a single reservoir is converted completely into work. This is exactly what the Kelvin–Planck statement forbids. The claim describes a perpetual motion machine of the second kind, however large the sea is.`,
      commonMistakes: [
        "Thinking that any impossible machine must violate energy conservation. This one conserves energy but breaks the second law.",
        "Believing a very large reservoir changes the conclusion: Kelvin–Planck applies to a reservoir of any size.",
      ],
    },
    {
      key: "thermodynamics-second-law-p3",
      subtopic: "refrigerators",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 840,
      unit: "kJ",
      stem: md`A refrigerator with a coefficient of performance $\beta = Q_C/W = 4.0$ converts $2.0\ \text{kg}$ of water at $0^\circ\text{C}$ into ice at $0^\circ\text{C}$. The latent heat of fusion of ice is $3.36 \times 10^5\ \text{J/kg}$. How much heat, in kJ, does the refrigerator release into the kitchen during this process?`,
      hints: [
        md`The heat removed from the water is $Q_C = mL$.`,
        md`Find the work from $W = Q_C/\beta$, then use $Q_H = Q_C + W$.`,
      ],
      solution: md`Heat extracted from the water:

$$Q_C = mL = 2.0 \times 3.36 \times 10^5 = 6.72 \times 10^5\ \text{J} = 672\ \text{kJ}.$$

Work (electrical energy) supplied:

$$W = \frac{Q_C}{\beta} = \frac{672}{4.0} = 168\ \text{kJ}.$$

Heat released into the kitchen:

$$Q_H = Q_C + W = 672 + 168 = 840\ \text{kJ}.$$`,
      commonMistakes: [
        md`Answering $672\ \text{kJ}$: forgetting that the electrical work also ends up as heat in the kitchen.`,
        md`Answering $168\ \text{kJ}$: that is the electrical energy used, not the heat released.`,
        md`Answering $504\ \text{kJ}$: subtracting the work instead of adding it.`,
      ],
    },
    {
      key: "thermodynamics-second-law-p4",
      subtopic: "refrigerators",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A heat pump keeps a house in Shimla warm in winter by pumping heat in from the cold outdoor air. Its heating coefficient of performance (heat delivered into the house divided by work supplied) is $3.5$. To deliver heat into the house at a rate of $7.0\ \text{kW}$, what electrical power must it draw?`,
      options: [
        { id: "A", text: md`$2.0\ \text{kW}$` },
        { id: "B", text: md`$7.0\ \text{kW}$` },
        { id: "C", text: md`$24.5\ \text{kW}$` },
        { id: "D", text: md`$1.56\ \text{kW}$` },
      ],
      correct: "A",
      hints: [
        md`The stated COP is $Q_H/W$, the heating COP.`,
        md`$W = Q_H / \text{COP}_{\text{hp}}$.`,
      ],
      solution: md`The heating COP is defined as $Q_H/W$, so

$$P_{\text{in}} = \frac{7.0\ \text{kW}}{3.5} = 2.0\ \text{kW}.$$

The remaining $5.0\ \text{kW}$ is heat drawn from the outdoor air. An electric heater would need the full $7.0\ \text{kW}$ of electricity.`,
      commonMistakes: [
        md`Choosing $7.0\ \text{kW}$: treating the heat pump as a resistance heater, which turns each joule of electricity into one joule of heat.`,
        md`Choosing $24.5\ \text{kW}$: multiplying by the COP instead of dividing.`,
        md`Choosing $1.56\ \text{kW}$: reading 3.5 as the cooling COP $Q_C/W$, so that $Q_H = 4.5W$.`,
      ],
    },
    {
      key: "thermodynamics-second-law-p5",
      subtopic: "heat-engines",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1.9,
      tolerance: 0.01,
      unit: "kJ",
      stem: md`A house is heated as follows. Heat from a gas furnace runs a heat engine of efficiency $30\%$. The heat rejected by the engine is delivered into the house. All of the engine's work drives a heat pump that takes heat from the outdoor air and delivers heat into the house, with a heating coefficient of performance (heat delivered divided by work supplied) of $4.0$. For every $1.00\ \text{kJ}$ of heat the engine takes from the furnace, how much heat reaches the house? Give your answer in kJ, to two decimal places.`,
      hints: [
        md`Engine: $W = \eta Q_H$ and the rejected heat is $Q_H - W$. Both of these have a destination.`,
        md`Heat pump: heat delivered $= \text{COP}_{\text{hp}} \times W$. Add it to the engine's rejected heat.`,
      ],
      solution: md`**Engine.** For $Q_H = 1.00\ \text{kJ}$ from the furnace:

$$W = 0.30 \times 1.00 = 0.30\ \text{kJ}, \qquad Q_{\text{rejected}} = 1.00 - 0.30 = 0.70\ \text{kJ}\ (\text{into the house}).$$

**Heat pump.** Driven by $W = 0.30\ \text{kJ}$ with heating COP $4.0$:

$$Q_{\text{hp}} = 4.0 \times 0.30 = 1.20\ \text{kJ}\ (\text{into the house}).$$

Of this, $0.30\ \text{kJ}$ is the engine's work and $0.90\ \text{kJ}$ is heat taken from the outdoor air.

**Total heat into the house:**

$$0.70 + 1.20 = 1.90\ \text{kJ}.$$

The house receives more heat than the fuel supplies. No law is broken: energy is conserved ($1.00\ \text{kJ}$ from the furnace plus $0.90\ \text{kJ}$ from outdoors), and the extra heat is moved from cold to hot only by spending work, as the Clausius statement requires.`,
      commonMistakes: [
        md`Answering $1.20\ \text{kJ}$: forgetting that the heat rejected by the engine also warms the house.`,
        md`Answering $1.60\ \text{kJ}$: treating 4.0 as the cooling COP and using $3.0$ for the heat delivered per unit work.`,
        md`Answering $1.00\ \text{kJ}$ on the belief that no scheme can deliver more heat than the fuel releases.`,
      ],
    },
  ],
};
