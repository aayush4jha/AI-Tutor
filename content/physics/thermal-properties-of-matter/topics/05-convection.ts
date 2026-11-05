import { md, type TopicContent } from "../../../types";

export const convection: TopicContent = {
  slug: "convection",
  name: "Convection",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "convection",
    jee_advanced: "Elementary concepts of convection",
  },
  prerequisites: ["heat-conduction"],
  subtopics: [
    { slug: "mechanism", name: "How convection currents form" },
    { slug: "natural-and-forced", name: "Natural and forced convection" },
    { slug: "convection-in-nature", name: "Convection in nature" },
    { slug: "convective-heat-transfer", name: "Rate of convective heat transfer" },
  ],
  objectives: [
    "Explain how density differences and buoyancy set up convection currents in a fluid heated from below.",
    "Distinguish natural convection from forced convection, with examples of each.",
    "Explain sea and land breezes, the monsoon and the freezing of lakes from the top using convection.",
    "Calculate convective heat-transfer rates using P = hAΔT and the energy carried by a flowing fluid, P = (dm/dt)cΔT.",
  ],
  misconceptions: [
    "Saying \"heat rises\". Heat does not rise; warm fluid rises because it is less dense than the cooler fluid around it and the buoyant force on it exceeds its weight.",
    "Thinking convection can occur in solids. It needs bulk motion of matter, so it happens only in liquids and gases.",
    "Expecting natural convection in an orbiting spacecraft. In free fall there is no effective gravity, so there is no buoyancy and no natural convection.",
    "Believing a ceiling fan cools the air in a room. It only moves the air; it cools you by forced convection (and faster evaporation of sweat) from your skin.",
  ],
  keyFormulas: [
    { latex: String.raw`P = hA\,(T_s - T_f)`, description: "Convective heat-transfer rate from a surface at T_s to a fluid at T_f (h is the convective heat-transfer coefficient)" },
    { latex: String.raw`P = \frac{dm}{dt}\,c\,\Delta T`, description: "Rate at which a fluid flowing at mass rate dm/dt carries heat while its temperature changes by ΔT" },
    { latex: String.raw`F_{\text{net}} = (\rho_f - \rho)\,V g`, description: "Net upward force on a parcel of fluid of density ρ and volume V surrounded by fluid of density ρ_f" },
  ],
  lesson: {
    title: "Convection",
    overview: md`Water and air are poor conductors of heat, yet a pot of water on a gas stove heats right through in a few minutes and a room heater warms a whole room. The reason is **convection**: the fluid itself moves and carries its thermal energy with it. In this lesson you will see why heated fluid rises, how convection currents form, the difference between natural and forced convection, how convection drives sea breezes and the Indian monsoon, and how to estimate convective heat-transfer rates.`,
    sections: [
      {
        kind: "concept",
        id: "mechanism",
        title: "How convection currents form",
        markdown: md`**Convection** is the transfer of heat by the **bulk motion of a fluid** (a liquid or a gas). In conduction, energy passes from molecule to molecule while the material stays in place; in convection, the warm material itself travels from one place to another.

Follow a pan of water on a stove:

1. The water at the bottom is heated by conduction through the base of the pan. Its temperature rises and it **expands**, so its density $\rho$ falls.
2. A parcel of this warm water, of volume $V$, is surrounded by cooler, denser water of density $\rho_f$. By Archimedes' principle the buoyant force on it is $\rho_f V g$, while its weight is only $\rho V g$. The net upward force is
$$F_{\text{net}} = (\rho_f - \rho)\,V g,$$
so the warm water rises.
3. Cooler, denser water from the top sinks to take its place, is heated in turn, and rises.

The result is a continuous circulation called a **convection current**, which carries energy from the bottom to the top far faster than conduction through water could.

Three conditions are needed for this **natural (free) convection**:

- a **fluid**, because the matter must be free to move (there is no convection in solids);
- a **density difference**, produced by thermal expansion;
- **gravity**, which turns the density difference into a buoyant force. In an orbiting spacecraft everything is in free fall, there is no buoyancy, and natural convection stops. A candle flame there becomes a dim blue sphere, because hot combustion products are not carried away and fresh oxygen is not drawn in.

This is also why fluids should be heated **from below** and cooled **from above**: a heater near the floor sends warm air up through the room, and an air conditioner high on the wall sends cool, dense air down.`,
      },
      {
        kind: "concept",
        id: "natural-and-forced",
        title: "Natural and forced convection",
        markdown: md`In **natural convection** the fluid moves only because of buoyancy. In **forced convection** a fan, a pump or a wind drives the fluid past the hot or cold surface.

| Natural convection | Forced convection |
|---|---|
| Hot air rising from a tawa or a heater | Ceiling fan blowing over your skin |
| Water circulating in a pan on a stove | Water pumped through a car radiator |
| Sea and land breezes | Blood pumped through the body |
| Smoke rising up a chimney | Hair dryer, laptop cooling fan |

**Rate of convective heat transfer.** For a surface at temperature $T_s$ in a fluid whose bulk temperature is $T_f$, experiments show that the rate of heat transfer is roughly proportional to the surface area $A$ and to the temperature difference:

$$P = hA\,(T_s - T_f).$$

Here $h$ is the **convective heat-transfer coefficient**, in $\text{W m}^{-2}\,\text{K}^{-1}$. It is not a property of the material alone: it depends on the fluid, its speed, and the shape of the surface. Typical values are about $5$ to $25\ \text{W m}^{-2}\,\text{K}^{-1}$ for still air, $10$ to $200$ for air blown by a fan, and hundreds to thousands for flowing water. Forced convection increases $h$, often several times over, because moving fluid keeps sweeping the warmed (or cooled) layer away from the surface.

**Heat carried by a flowing fluid.** When a fluid flows at a mass rate $\dfrac{dm}{dt}$ and its temperature changes by $\Delta T$ between where it enters and where it leaves, energy is carried away at the rate

$$P = \frac{dm}{dt}\,c\,\Delta T,$$

where $c$ is its specific heat capacity. This is how a car radiator, a water-cooled computer or an instant water heater (geyser) is designed.`,
      },
      {
        kind: "example",
        id: "example-ceiling-fan",
        title: "Worked example: why a ceiling fan feels cool",
        problem: md`On a summer afternoon in Nagpur, a person with a skin surface area of $1.6\ \text{m}^2$ and a skin temperature of $34^\circ\text{C}$ sits in a room where the air is at $25^\circ\text{C}$. In still air the convective heat-transfer coefficient is $5\ \text{W m}^{-2}\,\text{K}^{-1}$; with the ceiling fan on it becomes $20\ \text{W m}^{-2}\,\text{K}^{-1}$. Find the rate of heat loss from the skin by convection in each case. Does the fan change the temperature of the air?`,
        solution: md`Use $P = hA\,(T_s - T_f)$. The temperature difference is $34 - 25 = 9^\circ\text{C} = 9\ \text{K}$ (a difference in Celsius equals the same difference in kelvin).

**Still air:**
$$P_1 = 5 \times 1.6 \times 9 = 72\ \text{W}.$$

**Fan on:**
$$P_2 = 20 \times 1.6 \times 9 = 288\ \text{W}.$$

The fan does not cool the air at all; if anything, its motor warms the room slightly. It quadruples the rate of convective heat loss by constantly replacing the thin layer of air warmed by the skin with fresh air at $25^\circ\text{C}$. (It also speeds up the evaporation of sweat, which cools the skin further.) When the room air is hotter than the skin, as on a $45^\circ\text{C}$ day, the same fan **adds** heat to the body by convection.`,
      },
      {
        kind: "concept",
        id: "convection-in-nature",
        title: "Convection in nature: breezes, the monsoon and frozen lakes",
        markdown: md`**Sea breeze and land breeze.** Land has a much smaller specific heat capacity than water, and the Sun's heat is absorbed only in a thin top layer of soil, whereas sea water mixes and spreads it through a great depth. So on a sunny day the land warms faster than the sea.

- **Day:** air above the hot land expands and rises; cooler, denser air from over the sea flows in to replace it. Near the ground the breeze blows **from sea to land** (a sea breeze), and a return flow from land to sea runs at a height.
- **Night:** the land cools faster than the sea. Air above the warmer sea now rises, and near the ground the breeze blows **from land to sea** (a land breeze).

**The monsoon** is the same effect on the scale of a subcontinent and a season. In May and June the Indian landmass becomes very hot, a region of low pressure forms over it, and moist winds from the Indian Ocean blow in over the land, rising and cooling to give the south-west monsoon rains. In winter the pattern reverses and dry winds blow from land to sea.

**Why lakes freeze from the top.** Water is densest at about $4^\circ\text{C}$. As a lake cools in winter, the cold surface water sinks and convection mixes the lake until all of it reaches $4^\circ\text{C}$. Below $4^\circ\text{C}$ water *expands* on cooling, so the colder surface water is now less dense and stays on top: convection stops. The surface freezes first, the ice floats, and the water below stays between $0^\circ\text{C}$ (just under the ice) and $4^\circ\text{C}$ (at the bottom). Further heat loss is only by slow conduction through the ice and water, which is why fish survive the winter.

Other examples: trade winds (warm air rising at the equator), chimneys and the draught they create, and the circulation in a hot-water system with the heater at the bottom.`,
      },
      {
        kind: "check",
        id: "check-space-station",
        title: "Quick check",
        prompt: md`A cup of hot tea on the International Space Station, in orbit around the Earth, cools much more slowly than the same cup on a table on Earth. The main reason is that on the space station:`,
        options: [
          { id: "A", text: "there is no air inside the station, so no convection can occur" },
          { id: "B", text: "everything is in free fall, so warm air is not pushed up by buoyancy and natural convection does not occur" },
          { id: "C", text: "the air in the station is too cold for convection currents to form" },
          { id: "D", text: "radiation is the only way heat can travel in space, even inside the station" },
        ],
        correctOptionId: "B",
        explanation: md`The station is full of air, so A is wrong, and conduction and radiation still work, so D is wrong. Natural convection needs a buoyant force, $F_{\text{net}} = (\rho_f - \rho)Vg$, and in free fall the effective $g$ is zero. Warm air around the cup is not carried away, so a warm insulating layer builds up around it. (Astronauts rely on fans, that is, forced convection, to ventilate the station.)`,
      },
      {
        kind: "example",
        id: "example-radiator",
        title: "Worked example: cooling a car engine",
        problem: md`A car engine must get rid of heat at a rate of $30\ \text{kW}$ through its radiator. Coolant (take it to be water, $c = 4200\ \text{J kg}^{-1}\,\text{K}^{-1}$) enters the radiator at $95^\circ\text{C}$ and leaves it at $85^\circ\text{C}$. At what mass rate must the pump circulate the coolant? If the pump slows so that the flow rate halves, what happens to the temperature drop across the radiator, assuming the same heat must be removed?`,
        solution: md`The water carries heat away at $P = \dfrac{dm}{dt}\,c\,\Delta T$, with $\Delta T = 95 - 85 = 10\ \text{K}$:

$$\frac{dm}{dt} = \frac{P}{c\,\Delta T} = \frac{30\,000}{4200 \times 10} \approx 0.71\ \text{kg/s}.$$

That is about $0.7$ litre of coolant every second.

If the flow rate halves while $P$ stays $30\ \text{kW}$, then $\Delta T = \dfrac{P}{(dm/dt)\,c}$ doubles to $20\ \text{K}$: the water must enter much hotter or leave much cooler. In practice the engine would run hotter. Pumping (forced convection) is what lets a small radiator handle such a large heat flow; natural convection of the coolant alone would be far too slow.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Convection is heat transfer by the **bulk motion of a fluid**; it does not occur in solids.
- **Natural convection:** heated fluid expands, becomes less dense and rises under buoyancy, $F_{\text{net}} = (\rho_f - \rho)Vg$; cooler fluid sinks to replace it. It needs a fluid, a density difference and gravity, so it stops in free fall.
- **Forced convection:** a fan or pump moves the fluid; it raises the heat-transfer coefficient $h$.
- Convective heat-transfer rate: $P = hA\,(T_s - T_f)$; heat carried by a flowing fluid: $P = \dfrac{dm}{dt}\,c\,\Delta T$.
- Heat fluids from below and cool them from above.
- Sea breeze by day (sea to land), land breeze by night (land to sea); the monsoon is a seasonal version driven by the hot landmass.
- Lakes freeze from the top because convection stops once the water reaches $4^\circ\text{C}$, its densest state.`,
      },
    ],
  },
  notes: md`## Convection

### Definition
Transfer of heat by the **bulk movement of a fluid** (liquid or gas). The warm matter itself travels, carrying its internal energy. Not possible in solids.

### Mechanism of natural convection
- Fluid near a hot surface warms, expands and becomes less dense.
- Net upward force on a parcel of volume $V$ and density $\rho$ in fluid of density $\rho_f$:
$$F_{\text{net}} = (\rho_f - \rho)\,Vg$$
- Warm fluid rises, cool fluid sinks: a **convection current**.
- Needs a fluid, a density difference and **gravity**. No natural convection in an orbiting spacecraft (free fall).

### Natural versus forced
- **Natural (free):** driven by buoyancy alone (rising air above a heater, sea breeze).
- **Forced:** driven by a fan, pump or wind (ceiling fan, car radiator, blood circulation). Gives a larger heat-transfer coefficient.

### Rates
$$P = hA\,(T_s - T_f)$$
- $h$ = convective heat-transfer coefficient ($\text{W m}^{-2}\,\text{K}^{-1}$); depends on the fluid, its speed and the geometry.
- $T_s - T_f$ may be taken in $^\circ\text{C}$ or K (a difference is the same in both), but never use a ratio of Celsius temperatures where absolute temperature is needed.

Heat carried by a fluid flowing at mass rate $dm/dt$:
$$P = \frac{dm}{dt}\,c\,\Delta T$$

### Convection in nature
- **Sea breeze (day):** land heats faster (lower specific heat), air over land rises, surface wind blows **sea → land**.
- **Land breeze (night):** land cools faster, surface wind blows **land → sea**.
- **Monsoon:** seasonal sea breeze on the scale of the subcontinent.
- **Trade winds:** air rises at the hot equator and is replaced by surface winds from higher latitudes.
- **Lakes freeze from the top:** water is densest at $4^\circ\text{C}$; once the whole lake reaches $4^\circ\text{C}$, colder water floats and convection stops. Under the ice: $0^\circ\text{C}$ at the top rising to $4^\circ\text{C}$ at the bottom.

### Practical rules
- Heaters low, coolers (AC, freezer compartment) high.
- Ventilators near the ceiling let warm stale air out.

### Common mistakes
- Saying "heat rises" instead of "warm, less dense fluid rises".
- Claiming a fan cools the air; it increases convective (and evaporative) loss from the skin.
- Forgetting that natural convection needs gravity.
- Mixing up the direction of sea and land breezes.`,
  practice: [
    {
      key: "thermal-properties-of-matter-convection-p1",
      subtopic: "convection-in-nature",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`On a sunny afternoon at Marina Beach in Chennai, the breeze near the ground blows:`,
      options: [
        { id: "A", text: "from the sea to the land, because the land warms faster and the air above it rises" },
        { id: "B", text: "from the land to the sea, because the land warms faster and warm air flows towards cooler regions" },
        { id: "C", text: "from the sea to the land, because the sea warms faster and pushes air towards the land" },
        { id: "D", text: "from the land to the sea, because water has a larger specific heat and attracts warm air" },
      ],
      correct: "A",
      hints: [
        "Which warms up faster in sunlight, land or sea water? Compare their specific heat capacities.",
        "Over the warmer surface the air expands and rises. Which air moves in, near the ground, to replace it?",
      ],
      solution: md`Land has a much lower specific heat capacity than water, and only a thin layer of soil is heated, so by afternoon the land is warmer than the sea. Air over the land expands, becomes less dense and rises. Cooler, denser air from over the sea flows in along the ground to replace it: a **sea breeze**, from sea to land. (At night the land cools faster and the surface breeze reverses: a land breeze.)`,
      commonMistakes: [
        "Thinking warm surface air flows towards the cold region. Near the ground the flow is towards the warm region, where air is rising.",
        "Believing the sea warms faster than the land; water's large specific heat makes it warm and cool slowly.",
      ],
    },
    {
      key: "thermal-properties-of-matter-convection-p2",
      subtopic: "mechanism",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In an old-style refrigerator, the freezer compartment is placed at the top, and it keeps the whole cabinet cool. Which statement best explains this design?`,
      options: [
        { id: "A", text: "Air cooled near the freezer becomes denser and sinks, and warmer air rises to take its place, so a convection current cools the whole cabinet." },
        { id: "B", text: "Cold rises, so a freezer at the bottom would cool only the top shelves." },
        { id: "C", text: "The metal shelves conduct the cold downwards, which is fastest when the freezer is at the top." },
        { id: "D", text: "Heat rises, so the top of the cabinet is the warmest region and needs the most cooling." },
      ],
      correct: "A",
      hints: [
        "What happens to the density of air when it is cooled?",
        "Cooling a fluid from above sets up a circulation. Which way does the cooled air move?",
      ],
      solution: md`Air next to the cold freezer contracts and becomes denser than the surrounding air. It sinks to the bottom of the cabinet, and the warmer, less dense air below is pushed up towards the freezer, where it is cooled in turn. This **convection current** circulates air through the whole cabinet. A freezer at the bottom would cool only the air already there, which would stay at the bottom. Fluids are cooled from above and heated from below for exactly this reason.`,
      commonMistakes: [
        "Saying \"cold rises\" or \"heat rises\": it is warm (less dense) fluid that rises and cool (denser) fluid that sinks.",
        "Attributing the cooling to conduction through the shelves; air is moved by convection, and conduction through air is very slow.",
      ],
    },
    {
      key: "thermal-properties-of-matter-convection-p3",
      subtopic: "convective-heat-transfer",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 2.14,
      tolerance: 0.01,
      unit: "L/min",
      stem: md`An instant electric water heater (geyser) delivers $3.0\ \text{kW}$ to water flowing steadily through it. Water enters at $20^\circ\text{C}$. At what flow rate, in litres per minute, does the water leave at $40^\circ\text{C}$? Assume all the electrical energy goes into the water, take the specific heat of water as $4200\ \text{J kg}^{-1}\,\text{K}^{-1}$ and the mass of $1$ litre of water as $1\ \text{kg}$. Give your answer to two decimal places.`,
      hints: [
        md`Energy is carried away by the moving water at the rate $P = \dfrac{dm}{dt}\,c\,\Delta T$.`,
        md`Find $\dfrac{dm}{dt}$ in kg/s with $\Delta T = 20\ \text{K}$, then multiply by 60 to get kg per minute.`,
      ],
      solution: md`At steady state the heater power equals the rate at which the flowing water carries away energy:

$$P = \frac{dm}{dt}\,c\,\Delta T \quad\Rightarrow\quad \frac{dm}{dt} = \frac{3000}{4200 \times (40 - 20)} = 0.0357\ \text{kg/s}.$$

Per minute: $0.0357 \times 60 = 2.142\ \text{kg/min}$, that is about $2.14$ litres per minute.

A slower flow gives hotter water: halving the flow rate doubles the temperature rise.`,
      commonMistakes: [
        md`Using $\Delta T = 40\ \text{K}$ (the outlet temperature) instead of the rise of $20\ \text{K}$, which gives $1.07$.`,
        "Leaving the answer in kg/s (0.036) instead of converting to litres per minute.",
      ],
    },
    {
      key: "thermal-properties-of-matter-convection-p4",
      subtopic: "convective-heat-transfer",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A hot plate at $80^\circ\text{C}$ in still air at $30^\circ\text{C}$ loses heat by convection at $100\ \text{W}$. Assuming the convective heat-transfer coefficient stays the same and radiation is negligible, at what rate does it lose heat by convection when its temperature has fallen to $55^\circ\text{C}$?`,
      options: [
        { id: "A", text: md`$50\ \text{W}$` },
        { id: "B", text: md`$68.75\ \text{W}$` },
        { id: "C", text: md`$92.9\ \text{W}$` },
        { id: "D", text: md`$25\ \text{W}$` },
      ],
      correct: "A",
      hints: [
        md`The rate depends on the temperature **difference** $T_s - T_f$, not on $T_s$ itself.`,
        md`The difference falls from $50\ \text{K}$ to $25\ \text{K}$.`,
      ],
      solution: md`With $P = hA\,(T_s - T_f)$ and $hA$ unchanged, $P$ is proportional to the temperature difference:

$$\frac{P_2}{P_1} = \frac{55 - 30}{80 - 30} = \frac{25}{50} = \frac12 \quad\Rightarrow\quad P_2 = 50\ \text{W}.$$`,
      commonMistakes: [
        md`Taking the ratio of the plate temperatures in Celsius, $\tfrac{55}{80} \times 100 = 68.75\ \text{W}$.`,
        md`Taking the ratio of absolute temperatures, $\tfrac{328}{353} \times 100 \approx 92.9\ \text{W}$; convective loss depends on the difference, not on $T$ itself.`,
        md`Squaring the ratio of differences, giving $25\ \text{W}$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-convection-p5",
      subtopic: "natural-and-forced",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      answer: 50,
      unit: "°C",
      stem: md`A power transistor is bolted to a finned heat sink in a cabinet where the air is at $35^\circ\text{C}$. Heat leaves the heat sink only by convection, at a rate proportional to the temperature difference between the sink and the air. With the cooling fan off, the transistor dissipates $10\ \text{W}$ and the heat sink settles at $75^\circ\text{C}$. Switching the fan on makes the convective heat-transfer coefficient $4$ times larger. With the fan on, the transistor dissipates $15\ \text{W}$. Find the new steady temperature of the heat sink, in $^\circ\text{C}$.`,
      hints: [
        md`At steady state the power dissipated equals the convective loss: $P = hA\,(T_s - T_f)$. Use the fan-off data to find $hA$.`,
        md`Fan off: $hA = \dfrac{10}{75 - 35} = 0.25\ \text{W/K}$. Fan on: $hA = 1.0\ \text{W/K}$.`,
      ],
      solution: md`At steady state, heat generated = heat removed by convection.

**Fan off:**
$$hA = \frac{P}{T_s - T_f} = \frac{10}{75 - 35} = 0.25\ \text{W/K}.$$

**Fan on:** $hA$ becomes $4 \times 0.25 = 1.0\ \text{W/K}$, so

$$T_s - T_f = \frac{15}{1.0} = 15\ \text{K} \quad\Rightarrow\quad T_s = 35 + 15 = 50^\circ\text{C}.$$

Even though the transistor now produces 50% more heat, forced convection keeps it $25^\circ\text{C}$ cooler.`,
      commonMistakes: [
        md`Forgetting the fan: $15/0.25 = 60\ \text{K}$, giving $95^\circ\text{C}$.`,
        md`Scaling the sink temperature itself instead of the temperature difference, e.g. $75 \times \tfrac{15}{10} \times \tfrac14 \approx 28^\circ\text{C}$, which is below the air temperature and therefore impossible.`,
        "Reporting the temperature difference (15) instead of the sink temperature.",
      ],
    },
  ],
};
