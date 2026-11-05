import { md, type TopicContent } from "../../../types";

export const heatWorkAndInternalEnergy: TopicContent = {
  slug: "heat-work-and-internal-energy",
  name: "Heat, work and internal energy",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "heat, work and internal energy",
    jee_advanced: "Equivalence of heat and work",
  },
  prerequisites: ["thermal-equilibrium-and-zeroth-law"],
  subtopics: [
    { slug: "internal-energy", name: "Internal energy as a state function" },
    { slug: "heat-and-work", name: "Heat and work as modes of energy transfer" },
    { slug: "pv-work", name: "Work as the area under a P–V curve" },
    { slug: "mechanical-equivalent", name: "Equivalence of heat and work" },
  ],
  objectives: [
    "Distinguish internal energy, a state variable, from heat and work, which are energy transfers that depend on the path.",
    "Calculate the internal energy of an ideal gas from its number of degrees of freedom and its temperature.",
    "Calculate the work done by a gas as the signed area under its P–V curve.",
    "Use the mechanical equivalent of heat to solve problems in which mechanical work becomes internal energy.",
  ],
  misconceptions: [
    "Saying a body 'contains heat'. A body has internal energy; heat and work are only names for energy while it is being transferred.",
    "Thinking the internal energy of an ideal gas depends on its pressure or volume. For a fixed amount of ideal gas it depends on temperature alone.",
    "Counting the kinetic energy of a moving container as internal energy of the gas. Internal energy is measured in the frame in which the gas as a whole is at rest.",
    "Assuming the work done by a gas is the same for every path between two states. It equals the area under the path, which changes with the path.",
  ],
  keyFormulas: [
    { latex: String.raw`U = \frac{f}{2}\,nRT`, description: "Internal energy of n moles of ideal gas with f degrees of freedom per molecule" },
    { latex: String.raw`\Delta U = nC_v\,\Delta T,\quad C_v = \frac{f}{2}R`, description: "Change in internal energy of an ideal gas for any process" },
    { latex: String.raw`W = \int_{V_1}^{V_2} P\,dV`, description: "Work done by a gas: area under the P–V curve (positive for expansion)" },
    { latex: String.raw`W = P\,(V_2 - V_1)`, description: "Work done by a gas at constant pressure" },
    { latex: String.raw`W = JH,\quad J = 4.186\ \text{J/cal}`, description: "Mechanical equivalent of heat: work W in joules, heat H in calories" },
  ],
  lesson: {
    title: "Heat, Work and Internal Energy",
    overview: md`A cup of tea can be warmed on a stove or by stirring it hard for a long time; at the end you cannot tell which was done. This lesson builds the three ideas the first law of thermodynamics is made of. **Internal energy** is the energy stored in the random motion and interactions of molecules, and it depends only on the state of the system. **Heat** and **work** are two ways of changing it, and how much of each is involved depends on the path taken. You will calculate the internal energy of an ideal gas, find work as an area on a P–V diagram, and see how Joule showed that heat and work are the same kind of quantity.`,
    sections: [
      {
        kind: "concept",
        id: "internal-energy",
        title: "Internal energy",
        markdown: md`Every body is made of molecules in ceaseless random motion. The **internal energy** $U$ of a system is the sum of

- the kinetic energies of the molecules (translation, rotation and vibration), measured in the frame in which the system as a whole is at rest, and
- the potential energies of their mutual interactions.

The kinetic energy of the system's motion as a whole is **not** part of $U$. A cylinder of gas on a train moving at $100\ \text{km/h}$ has the same internal energy as the same cylinder at rest on the platform, if the gas has the same temperature.

**Internal energy is a state variable.** Its value depends only on the present state ($P$, $V$, $T$) and not on how the system got there. So $\Delta U$ between two states is the same along every path.

**Ideal gas.** In an ideal gas the molecules do not interact (except in collisions), so there is no potential-energy term and $U$ is purely kinetic. Kinetic theory shows that each degree of freedom of a molecule carries an average energy $\tfrac12 k_B T$. For $n$ moles with $f$ degrees of freedom per molecule:

$$U = \frac{f}{2}\,nRT.$$

| Gas | $f$ (room temperature) | $U$ |
|---|---|---|
| Monatomic (He, Ar) | $3$ | $\tfrac32 nRT$ |
| Diatomic ($\text{O}_2$, $\text{N}_2$, air) | $5$ | $\tfrac52 nRT$ |

So for a fixed amount of ideal gas, **$U$ depends only on $T$**, and for any process whatsoever

$$\Delta U = nC_v\,\Delta T, \qquad C_v = \frac{f}{2}R.$$`,
      },
      {
        kind: "concept",
        id: "heat-and-work",
        title: "Heat and work: two ways to transfer energy",
        markdown: md`There are two ways to change the internal energy of a system.

- **Heat** $Q$: energy that flows because of a **temperature difference** between the system and its surroundings, such as a flame below a vessel or warm air around a cold bottle.
- **Work** $W$: energy transferred by any other means, typically a **force acting through a displacement**: a piston pushed in, a paddle stirring a liquid, a current driven through a resistor.

Consider water in a closed vessel. You can raise its temperature from $25\ ^\circ\text{C}$ to $30\ ^\circ\text{C}$ by heating it, or by churning it with a paddle. The final state is identical, and nothing about the water records which method was used. So there is no such thing as "the heat in the water" or "the work in the water": only the internal energy $U$ belongs to the state.

That is the key distinction:

| Quantity | Belongs to | Depends on |
|---|---|---|
| Internal energy $U$ | a **state** | the state only |
| Heat $Q$, work $W$ | a **process** | the path between states |

In thermodynamics we write small amounts of heat and work as $dQ$ and $dW$, but remember that they are not changes of any state function; only $dU$ is.`,
      },
      {
        kind: "concept",
        id: "pv-work",
        title: "Work done by a gas: area on the P–V diagram",
        markdown: md`Let a gas at pressure $P$ push a piston of area $A$ outward through a small distance $dx$, slowly enough that the pressure stays uniform throughout the gas (a **quasi-static** process). The force on the piston is $PA$, so the work done **by the gas** is

$$dW = PA\,dx = P\,dV.$$

For a finite change,

$$W = \int_{V_1}^{V_2} P\,dV = \text{area under the } P\text{–}V \text{ curve}.$$

- **Expansion** ($V_2 > V_1$): $W > 0$, the gas does work on the surroundings.
- **Compression** ($V_2 < V_1$): $W < 0$, the surroundings do work on the gas.
- **Constant volume**: $W = 0$, however much the pressure changes.
- **Constant pressure**: $W = P(V_2 - V_1)$.

The graph shows two paths between the same states A ($3 \times 10^5\ \text{Pa}$, $1\ \text{L}$) and B ($1 \times 10^5\ \text{Pa}$, $3\ \text{L}$). Along the upper path the gas first expands at the high pressure and then cools at constant volume; along the lower path it first cools at constant volume and then expands at the low pressure. The areas, and so the works, are different: **work depends on the path.**

Units: $1\ \text{L} = 10^{-3}\ \text{m}^3$, and $1\ \text{kPa} \times 1\ \text{L} = 1\ \text{J}$.`,
        plot: {
          title: "Two paths from A to B",
          xLabel: "V (L)",
          yLabel: "P (10^5 Pa)",
          xDomain: [0, 4],
          yDomain: [0, 4],
          series: [
            { label: "upper path A → C → B", points: [[1, 3], [3, 3], [3, 1]] },
            { label: "lower path A → D → B", points: [[1, 3], [1, 1], [3, 1]], dashed: true },
          ],
          annotations: [
            { x: 1, y: 3, text: "A" },
            { x: 3, y: 3, text: "C" },
            { x: 3, y: 1, text: "B" },
            { x: 1, y: 1, text: "D" },
          ],
        },
      },
      {
        kind: "concept",
        id: "mechanical-equivalent",
        title: "The equivalence of heat and work",
        markdown: md`Until the nineteenth century, heat was thought to be a fluid ("caloric") measured in its own unit, the **calorie**: the heat needed to warm $1\ \text{g}$ of water by $1\ ^\circ\text{C}$. Rumford noticed that boring cannon barrels produced heat without limit, which a conserved fluid could not do.

**Joule's experiment** settled the question. Falling weights turned a paddle wheel inside an insulated vessel of water. The paddles did a measured amount of mechanical work $W$ on the water, and the water's temperature rose as though it had received heat $H$. Whatever the arrangement, the ratio was the same:

$$W = JH, \qquad J = 4.186\ \text{J/cal}.$$

$J$ is called the **mechanical equivalent of heat**. A fixed amount of work always produces the same heating effect, so heat and work are two forms of **energy transfer** and can be measured in the same unit. Today the joule is used for both, and $J$ is just the conversion factor $1\ \text{cal} = 4.186\ \text{J}$.

Whenever mechanical energy disappears through friction, an inelastic impact or stirring, the same amount of energy appears as internal energy. If a mass $m$ of material with specific heat $c$ (in $\text{J kg}^{-1}\,\text{K}^{-1}$) absorbs it all,

$$\Delta T = \frac{W}{mc}.$$

If $c$ is given in $\text{cal g}^{-1}\,^\circ\text{C}^{-1}$, convert with $J$ (and grams to kilograms) first.`,
      },
      {
        kind: "example",
        id: "example-waterfall",
        title: "Worked example: is the water warmer at the foot of a waterfall?",
        problem: md`Water plunges $253\ \text{m}$ down a waterfall, about the height of Jog Falls in Karnataka. If all the gravitational potential energy lost by the water became internal energy of the water itself, by how much would its temperature rise? Take $g = 9.8\ \text{m/s}^2$ and the specific heat of water as $4200\ \text{J kg}^{-1}\,\text{K}^{-1}$.`,
        solution: md`Consider a mass $m$ of water. The work done on it by gravity in the fall is $mgh$. When the water is brought to rest in the pool, this energy is dissipated as internal energy: $mgh = mc\,\Delta T$. The mass cancels:

$$\Delta T = \frac{gh}{c} = \frac{9.8 \times 253}{4200} = 0.59\ \text{K}.$$

So the water at the foot could be at most about $0.6\ ^\circ\text{C}$ warmer. In practice the rise is smaller, because spray evaporates and some energy is carried off as sound and to the air. Joule himself is said to have tried to measure this effect on his honeymoon in the Alps. The tiny result shows how large $J$ is: a lot of mechanical work makes only a little heating.`,
      },
      {
        kind: "example",
        id: "example-two-paths",
        title: "Worked example: same end points, different work",
        problem: md`An ideal gas is taken from state A ($3 \times 10^5\ \text{Pa}$, $1.0\ \text{L}$) to state B ($1 \times 10^5\ \text{Pa}$, $3.0\ \text{L}$) along the two paths in the graph above. Find the work done by the gas along each path, and the change in its internal energy.`,
        solution: md`**Upper path A → C → B.** A → C is at constant pressure $3 \times 10^5\ \text{Pa}$ from $1.0\ \text{L}$ to $3.0\ \text{L}$; C → B is at constant volume (no work):

$$W_1 = (3 \times 10^5)(3.0 - 1.0) \times 10^{-3} + 0 = 600\ \text{J}.$$

**Lower path A → D → B.** A → D is at constant volume (no work); D → B is at constant pressure $1 \times 10^5\ \text{Pa}$:

$$W_2 = 0 + (1 \times 10^5)(3.0 - 1.0) \times 10^{-3} = 200\ \text{J}.$$

**Internal energy.** $P_AV_A = 3 \times 10^5 \times 10^{-3} = 300\ \text{J}$ and $P_BV_B = 1 \times 10^5 \times 3 \times 10^{-3} = 300\ \text{J}$. Since $PV = nRT$, the temperatures at A and B are equal, and for an ideal gas $U$ depends only on $T$:

$$\Delta U = 0 \text{ along both paths}.$$

The work differs by a factor of 3 between the paths while $\Delta U$ is the same. In the next topic, the first law will show that the heat absorbed must therefore also differ between the paths.`,
      },
      {
        kind: "check",
        id: "check-state-function",
        title: "Quick check",
        prompt: md`An ideal gas is taken from state A to state B by two different quasi-static paths. Which quantity is **necessarily** the same for both paths?`,
        options: [
          { id: "A", text: "The work done by the gas" },
          { id: "B", text: "The heat absorbed by the gas" },
          { id: "C", text: "The change in internal energy of the gas" },
          { id: "D", text: "The area under the path on the P–V diagram" },
        ],
        correctOptionId: "C",
        explanation: md`Internal energy is a state variable, so $\Delta U = U_B - U_A$ depends only on the end states. Work equals the area under the path on the P–V diagram, so options A and D change with the path, and the heat absorbed changes with it too.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Internal energy** $U$: molecular kinetic and potential energy, measured in the system's rest frame. It is a **state variable**.
- **Ideal gas:** $U = \tfrac{f}{2}nRT$ depends only on $T$; $\Delta U = nC_v\Delta T$ for **any** process, with $C_v = \tfrac{f}{2}R$ ($f = 3$ monatomic, $f = 5$ diatomic).
- **Heat** is energy transferred because of a temperature difference; **work** is energy transferred by any other means. Both depend on the path.
- Work done **by** a gas: $W = \int P\,dV$, the area under the P–V curve; positive in expansion, negative in compression, zero at constant volume.
- **Joule:** $W = JH$ with $J = 4.186\ \text{J/cal}$; heat and work are both energy.
- Dissipated mechanical energy becomes internal energy: $\Delta T = W/(mc)$.`,
      },
    ],
  },
  notes: md`## Heat, work and internal energy

### Internal energy
- $U$ = total kinetic energy of random molecular motion + potential energy of molecular interactions, in the frame where the body as a whole is at rest. Bulk kinetic energy is not included.
- $U$ is a **state function**: $\Delta U$ depends only on the initial and final states.
- **Ideal gas** (no intermolecular forces): $U = \dfrac{f}{2}nRT$, a function of $T$ only.
  - Monatomic: $f = 3$, $U = \tfrac32 nRT$, $C_v = \tfrac32 R$.
  - Diatomic at room temperature: $f = 5$, $U = \tfrac52 nRT$, $C_v = \tfrac52 R$.
- For an ideal gas, in **every** process: $\Delta U = nC_v\Delta T$.

### Heat and work
- **Heat**: energy transfer driven by a temperature difference.
- **Work**: energy transfer by other means (moving piston, stirring, electrical).
- Both are path functions; a body never "contains" heat or work.

### Work done by a gas
$$W = \int_{V_1}^{V_2} P\,dV = \text{area under the } P\text{–}V \text{ curve}$$

| Process | Work done by the gas |
|---|---|
| Constant volume | $0$ |
| Constant pressure | $P(V_2 - V_1)$ |
| Straight line on P–V | trapezium area $\tfrac12(P_1 + P_2)(V_2 - V_1)$ |

Sign: $W > 0$ for expansion, $W < 0$ for compression. Valid for quasi-static processes, where $P$ is the gas's own pressure.

Unit check: $1\ \text{kPa} \times 1\ \text{L} = 1\ \text{J}$; $1\ \text{atm} \times 1\ \text{L} \approx 101.3\ \text{J}$.

### Equivalence of heat and work
Joule's paddle-wheel experiment: work $W$ done on water always produces the same heating as heat $H$, with
$$W = JH, \quad J = 4.186\ \text{J/cal}.$$
Heat is energy; $J$ is only a unit conversion. Dissipated work heating a body of mass $m$ and specific heat $c$: $\Delta T = W/(mc)$. Falling water: $\Delta T = gh/c$.

### Common mistakes
- Treating $W$ or $Q$ as state functions.
- Using $\Delta U = nC_p\Delta T$; for an ideal gas it is always $nC_v\Delta T$.
- Mixing calories and joules, or grams and kilograms, in $W = mc\Delta T$.
- Including the kinetic energy of the container's motion in $U$.`,
  practice: [
    {
      key: "thermodynamics-heat-work-p1",
      subtopic: "internal-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`What is the internal energy of $3$ mol of helium gas at $27\ ^\circ\text{C}$? Treat helium as an ideal monatomic gas and take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$.`,
      options: [
        { id: "A", text: md`$11.2\ \text{kJ}$` },
        { id: "B", text: md`$18.7\ \text{kJ}$` },
        { id: "C", text: md`$1.01\ \text{kJ}$` },
        { id: "D", text: md`$7.48\ \text{kJ}$` },
      ],
      correct: "A",
      hints: [
        md`A monatomic gas has $f = 3$, so $U = \tfrac32 nRT$.`,
        md`Convert the temperature to kelvin: $T = 300\ \text{K}$.`,
      ],
      solution: md`For an ideal monatomic gas, $U = \tfrac{3}{2}nRT$ with $T = 27 + 273 = 300\ \text{K}$:

$$U = \frac{3}{2} \times 3 \times 8.31 \times 300 = 11\,218.5\ \text{J} \approx 11.2\ \text{kJ}.$$`,
      commonMistakes: [
        md`Choosing B: using $f = 5$ (diatomic) for helium.`,
        md`Choosing C: using $T = 27$ instead of $300\ \text{K}$.`,
        md`Choosing D: writing $U = nRT$, which drops the factor $f/2$.`,
      ],
    },
    {
      key: "thermodynamics-heat-work-p2",
      subtopic: "heat-and-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Water is sealed in a well-insulated flask and the flask is shaken vigorously for several minutes. The temperature of the water rises slightly. Which statement best describes what happened?`,
      options: [
        { id: "A", text: "Heat was supplied to the water, which increased its internal energy." },
        { id: "B", text: "Work was done on the water, which increased its internal energy." },
        { id: "C", text: "The temperature rose, but the internal energy of the water did not change." },
        { id: "D", text: "No energy was transferred to the water, because the flask is insulated." },
      ],
      correct: "B",
      hints: [
        "Heat is energy transferred because of a temperature difference. Was there a hotter body in contact with the water?",
        "Shaking makes the walls push the water around. Which mode of energy transfer is that?",
      ],
      solution: md`The insulation prevents any heat flow, and no hotter body was in contact with the water. Instead, the moving walls of the flask pushed the water around, doing **work** on it. The organised motion was dissipated into random molecular motion, so the internal energy, and with it the temperature, rose. This is Joule's paddle-wheel experiment in miniature: work can produce exactly the same change of state as heating.`,
      commonMistakes: [
        "Choosing A: a rise in temperature does not by itself mean heat was supplied; work can cause it.",
        "Choosing D: insulation blocks heat, not work.",
      ],
    },
    {
      key: "thermodynamics-heat-work-p3",
      subtopic: "mechanical-equivalent",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 79.6,
      tolerance: 0.4,
      unit: "°C",
      stem: md`A lead bullet moving at $200\ \text{m/s}$ hits a steel plate and stops. Half of its kinetic energy becomes internal energy of the bullet. The specific heat of lead is $0.030\ \text{cal g}^{-1}\,^\circ\text{C}^{-1}$ and $J = 4.186\ \text{J/cal}$. Find the rise in temperature of the bullet, in $^\circ\text{C}$, correct to one decimal place. (Assume the bullet does not melt.)`,
      hints: [
        md`Convert the specific heat to $\text{J kg}^{-1}\,\text{K}^{-1}$: multiply by $J$ and by $1000\ \text{g/kg}$.`,
        md`$\tfrac12 \times \tfrac12 mv^2 = mc\,\Delta T$, and the mass cancels.`,
      ],
      solution: md`Convert the specific heat:

$$c = 0.030\ \frac{\text{cal}}{\text{g}\,^\circ\text{C}} \times 4.186\ \frac{\text{J}}{\text{cal}} \times 1000\ \frac{\text{g}}{\text{kg}} = 125.58\ \text{J kg}^{-1}\,\text{K}^{-1}.$$

Half the kinetic energy heats the bullet:

$$\frac12\left(\frac12 mv^2\right) = mc\,\Delta T \quad\Rightarrow\quad \Delta T = \frac{v^2}{4c} = \frac{(200)^2}{4 \times 125.58} = \frac{40\,000}{502.32} = 79.6\ ^\circ\text{C}.$$`,
      commonMistakes: [
        md`Forgetting the factor $\tfrac12$ for the fraction absorbed: $159.3\ ^\circ\text{C}$.`,
        md`Leaving the specific heat in calories, or in grams, which gives an answer wrong by a factor of about $4$ or $1000$.`,
      ],
    },
    {
      key: "thermodynamics-heat-work-p4",
      subtopic: "pv-work",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`An ideal gas expands quasi-statically from state A ($100\ \text{kPa}$, $1.0\ \text{L}$) to state B ($400\ \text{kPa}$, $4.0\ \text{L}$) along a straight line on the P–V diagram. How much work does the gas do?`,
      options: [
        { id: "A", text: md`$750\ \text{J}$` },
        { id: "B", text: md`$1200\ \text{J}$` },
        { id: "C", text: md`$300\ \text{J}$` },
        { id: "D", text: md`$450\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        "The work is the area under the straight line between the two states, down to the V axis.",
        md`That region is a trapezium with parallel sides $100\ \text{kPa}$ and $400\ \text{kPa}$ and width $3.0\ \text{L}$.`,
      ],
      solution: md`The area under a straight-line path is a trapezium:

$$W = \frac{P_A + P_B}{2}\,(V_B - V_A) = \frac{100 + 400}{2}\ \text{kPa} \times 3.0\ \text{L} = 250 \times 3.0\ \text{J} = 750\ \text{J},$$

using $1\ \text{kPa} \times 1\ \text{L} = 10^3\ \text{Pa} \times 10^{-3}\ \text{m}^3 = 1\ \text{J}$. The work is positive because the gas expands.`,
      commonMistakes: [
        md`Choosing B: using the final pressure for the whole expansion, $400 \times 3.0$.`,
        md`Choosing C: using the initial pressure for the whole expansion, $100 \times 3.0$.`,
        md`Choosing D: counting only the triangle above the $100\ \text{kPa}$ level and leaving out the rectangle beneath it.`,
      ],
    },
    {
      key: "thermodynamics-heat-work-p5",
      subtopic: "internal-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 7.7,
      tolerance: 0.04,
      unit: "K",
      stem: md`A thermally insulated container of negligible heat capacity holds oxygen gas and moves at $100\ \text{m/s}$. It is suddenly stopped. Assume that all the kinetic energy of the bulk motion of the gas becomes internal energy of the gas. Treat oxygen as an ideal diatomic gas of molar mass $32\ \text{g/mol}$ and take $R = 8.31\ \text{J mol}^{-1}\,\text{K}^{-1}$. Find the rise in the temperature of the gas, in kelvin, correct to two decimal places.`,
      hints: [
        md`While the container moves, the gas's bulk kinetic energy $\tfrac12 (nM)v^2$ is not part of its internal energy. After the stop, it is.`,
        md`Set $\tfrac12 nMv^2 = nC_v\,\Delta T$ with $C_v = \tfrac52 R$ and $M = 0.032\ \text{kg/mol}$.`,
      ],
      solution: md`For $n$ moles of molar mass $M$, the kinetic energy of bulk motion is $\tfrac12 nMv^2$. After the container stops, the ordered motion is randomised by collisions with the walls and between molecules, and this energy appears as internal energy, $\Delta U = nC_v\,\Delta T$, with $C_v = \tfrac52 R$ for a diatomic gas:

$$\frac12 nMv^2 = n\,\frac52 R\,\Delta T \quad\Rightarrow\quad \Delta T = \frac{Mv^2}{5R} = \frac{0.032 \times (100)^2}{5 \times 8.31} = \frac{320}{41.55} = 7.70\ \text{K}.$$

The number of moles cancels, so the answer does not depend on how much gas there is.`,
      commonMistakes: [
        md`Using $C_v = \tfrac32 R$ (monatomic): $12.84\ \text{K}$.`,
        md`Using $C_p = \tfrac72 R$: the volume of the container is fixed, so the energy goes into $nC_v\Delta T$; this gives $5.50\ \text{K}$.`,
        md`Using $M = 32$ instead of $0.032\ \text{kg/mol}$.`,
      ],
    },
  ],
};
