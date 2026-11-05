import { md, type TopicContent } from "../../../types";

export const pressureInAFluid: TopicContent = {
  slug: "pressure-in-a-fluid",
  name: "Pressure due to a fluid column",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Pressure due to a fluid column ... effect of gravity on fluid pressure",
    jee_advanced: "Pressure in a fluid",
  },
  prerequisites: [],
  subtopics: [
    { slug: "pressure-and-units", name: "Pressure and its units" },
    { slug: "hydrostatic-pressure", name: "Pressure at a depth" },
    { slug: "manometers-and-barometers", name: "Manometers and barometers" },
    { slug: "accelerated-fluids", name: "Fluids in accelerated containers" },
  ],
  objectives: [
    "Derive the relation p = p0 + ρgh from the equilibrium of a column of fluid.",
    "Distinguish absolute pressure from gauge pressure and convert between Pa, atm, bar and mm of mercury.",
    "Calculate pressures in U-tubes, manometers and barometers, and the force a liquid exerts on a vertical wall.",
    "Apply the effective-gravity idea to liquids in containers accelerating vertically or horizontally.",
  ],
  misconceptions: [
    "Thinking the pressure at the bottom of a vessel depends on the amount of liquid or the shape of the vessel: it depends only on the depth (the hydrostatic paradox).",
    "Treating pressure as a vector with a direction: pressure at a point is a scalar; the force it produces on a surface acts along the normal to that surface.",
    "Forgetting atmospheric pressure when an absolute pressure is asked, or adding it when the question asks for gauge pressure.",
    "Equating pressures at the same level in a U-tube across two different liquids: the equal-level rule holds only within one continuous liquid at rest.",
  ],
  keyFormulas: [
    { latex: String.raw`p = \frac{F_{\perp}}{A}`, description: "Pressure is normal force per unit area (unit: pascal, 1 Pa = 1 N/m²)" },
    { latex: String.raw`p = p_0 + \rho g h`, description: "Absolute pressure at depth h below a free surface at pressure p0" },
    { latex: String.raw`p_{\text{gauge}} = p - p_0 = \rho g h`, description: "Gauge pressure: excess over atmospheric pressure" },
    { latex: String.raw`F = \tfrac{1}{2}\rho g w H^2`, description: "Net horizontal force of a liquid of depth H on a vertical wall of width w (gauge)" },
    { latex: String.raw`p = p_0 + \rho (g + a) h`, description: "Pressure at depth h in a container accelerating upward at a" },
    { latex: String.raw`\tan\theta = \frac{a}{g}`, description: "Tilt of the free surface in a container accelerating horizontally at a" },
  ],
  lesson: {
    title: "Pressure due to a Fluid Column",
    overview: md`A fluid at rest pushes on every surface it touches, and it pushes harder the deeper you go. In this lesson you will define pressure, derive the most-used result of fluid statics, $p = p_0 + \rho g h$, from the balance of forces on a column of fluid, and use it to read barometers and manometers, to find the force on a dam, and to see what happens to the pressure in a bucket of water carried in a lift or a lorry that is accelerating.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-pressure",
        title: "What pressure is",
        markdown: md`A fluid at rest cannot sustain a tangential (shear) force: if it could not flow away from one, it would not be a fluid. So the only force a resting fluid exerts on a surface is **normal** to that surface. We define the pressure as the normal force per unit area:

$$p = \frac{F_{\perp}}{A}, \qquad p = \frac{dF_{\perp}}{dA}\ \text{at a point}.$$

**Pressure is a scalar.** Take a tiny wedge of fluid at rest and balance the forces on its faces. As the wedge shrinks to a point, its weight (proportional to volume) becomes negligible compared with the surface forces (proportional to area), and the balance forces the pressure on every face to be equal. So at a given point the pressure is the same in all directions; it has no direction of its own. The *force* it produces on a particular surface has a direction: along the normal to that surface, pushing into it.

**Units.**

| Unit | Value in pascal |
|---|---|
| $1\ \text{Pa} = 1\ \text{N/m}^2$ | $1$ |
| $1\ \text{bar}$ | $10^5\ \text{Pa}$ |
| $1\ \text{atm}$ (standard atmosphere) | $1.013 \times 10^5\ \text{Pa}$ |
| $1\ \text{mm of Hg}$ ($= 1\ \text{torr}$) | $133.3\ \text{Pa}$ |

So $1\ \text{atm} = 760\ \text{mm of Hg} = 76\ \text{cm of Hg}$. Small areas give large pressures: a $50\ \text{N}$ push on a knife edge of $10\ \text{cm} \times 0.2\ \text{mm}$ gives $2.5 \times 10^6\ \text{Pa}$, about 25 atmospheres, which is why a sharp knife cuts.`,
      },
      {
        kind: "concept",
        id: "pressure-at-depth",
        title: "Pressure at a depth: p = p0 + ρgh",
        markdown: md`Consider a vertical cylinder of liquid of cross-section $A$ inside a liquid of density $\rho$ at rest. Its top face is at depth $h_1$ (pressure $p_1$) and its bottom face at depth $h_2$ (pressure $p_2$). The sideways forces on the curved surface cancel in pairs. Vertically, three forces act:

- downward push on the top face, $p_1 A$;
- weight of the cylinder, $\rho A (h_2 - h_1) g$;
- upward push on the bottom face, $p_2 A$.

The cylinder is in equilibrium, so

$$p_2 A = p_1 A + \rho g A (h_2 - h_1) \quad\Rightarrow\quad p_2 - p_1 = \rho g (h_2 - h_1).$$

Put the top face at the free surface, where the pressure is the atmospheric pressure $p_0$, and call the depth $h$:

$$p = p_0 + \rho g h.$$

(The liquid is taken as incompressible, so $\rho$ is the same at all depths.)

**Consequences.**

- **Same depth, same pressure.** Within one continuous liquid at rest, all points at the same horizontal level are at the same pressure. A horizontal cylinder with no change in height has no net horizontal force, so its end pressures must be equal.
- **Hydrostatic paradox.** The pressure at the base depends only on the depth, not on the shape of the vessel or the amount of liquid. Three vessels with equal base areas filled to the same height have the same base pressure and the same force on the base, even though they hold different weights of water: the slanting walls take up the difference.
- **Gauge pressure.** Instruments such as tyre gauges read the excess over atmospheric pressure, $p_{\text{gauge}} = p - p_0 = \rho g h$. The pressure $p$ itself is called the **absolute** pressure.

In water ($\rho = 1000\ \text{kg/m}^3$, $g = 10\ \text{m/s}^2$) the pressure rises by $10^4\ \text{Pa}$ per metre, so at $10\ \text{m}$ depth it is already $2 \times 10^5\ \text{Pa}$, about twice atmospheric. The graph shows this straight-line rise.`,
        plot: {
          title: "Absolute pressure in water (p0 = 100 kPa, g = 10 m/s²)",
          xLabel: "depth h (m)",
          yLabel: "p (kPa)",
          xDomain: [0, 10],
          yDomain: [0, 220],
          series: [
            { label: "absolute pressure p0 + ρgh", expr: "100 + 10 * x" },
            { label: "gauge pressure ρgh", expr: "10 * x", dashed: true },
          ],
          annotations: [
            { x: 0, y: 100, text: "p0 at the surface" },
            { x: 10, y: 200, text: "about 2 atm at 10 m" },
          ],
        },
      },
      {
        kind: "concept",
        id: "manometers-barometers",
        title: "Barometers, manometers and U-tubes",
        markdown: md`**Mercury barometer.** A long tube filled with mercury is inverted into a dish of mercury. The mercury falls until the column is supported by the atmosphere; the space above it is nearly a vacuum ($p \approx 0$). Points at the level of the dish surface, inside and outside the tube, are at the same pressure, so

$$p_0 = \rho_{\text{Hg}}\, g\, h.$$

At sea level $h \approx 0.76\ \text{m}$: $13600 \times 9.8 \times 0.76 \approx 1.013 \times 10^5\ \text{Pa}$. A water barometer would need a column $13.6$ times taller, about $10.3\ \text{m}$. The column height depends on the liquid; the pressure it represents does not.

**Open-tube manometer.** A U-tube holding a liquid of density $\rho$ connects a gas container to the open air. If the liquid in the open arm stands $h$ higher than in the arm joined to the gas, then

$$p_{\text{gas}} = p_0 + \rho g h, \qquad p_{\text{gauge}} = \rho g h.$$

If the open arm is lower, the gas is below atmospheric pressure and $h$ enters with a minus sign.

**Two immiscible liquids in a U-tube.** The equal-level rule may be used only inside one continuous liquid. So draw the horizontal line through the **interface** between the two liquids. Below that line both arms hold the same liquid, so the pressures at that level are equal:

$$p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2 \quad\Rightarrow\quad \rho_1 h_1 = \rho_2 h_2,$$

where $h_1$ and $h_2$ are the heights of the two free surfaces above the interface level. The lighter liquid stands taller.`,
      },
      {
        kind: "example",
        id: "example-manometer",
        title: "Worked example: reading a manometer",
        problem: md`A gas cylinder is connected to an open-tube mercury manometer. The mercury in the open arm stands $15\ \text{cm}$ higher than in the arm connected to the cylinder. The atmospheric pressure is $76\ \text{cm of Hg}$ $= 1.013 \times 10^5\ \text{Pa}$. Find the gauge pressure and the absolute pressure of the gas, in cm of Hg and in pascal.`,
        solution: md`Draw a horizontal line through the mercury surface in the arm connected to the gas. In the open arm, the point at this level lies $15\ \text{cm}$ below the open mercury surface. Both points are in the same continuous mercury, so they are at the same pressure:

$$p_{\text{gas}} = p_0 + \rho_{\text{Hg}}\, g\,(0.15\ \text{m}).$$

**Gauge pressure:** $15\ \text{cm of Hg}$. In pascal, scaling from the atmosphere, $\dfrac{15}{76} \times 1.013 \times 10^5 \approx 2.0 \times 10^4\ \text{Pa}$.

**Absolute pressure:** $76 + 15 = 91\ \text{cm of Hg}$, which is

$$\frac{91}{76} \times 1.013 \times 10^5 \approx 1.21 \times 10^5\ \text{Pa}.$$

(Directly, $13600 \times 9.8 \times 0.91 \approx 1.21 \times 10^5\ \text{Pa}$.) The gas pressure is about $1.2\ \text{atm}$.`,
      },
      {
        kind: "concept",
        id: "force-on-wall",
        title: "Force on a vertical wall",
        markdown: md`On a vertical wall the pressure is not uniform: it grows linearly from $p_0$ at the surface to $p_0 + \rho g H$ at the bottom. Atmospheric pressure acts on the dry side of a dam as well, so the **net** force comes from the gauge pressure alone.

Split the wetted part of a wall of width $w$ into horizontal strips of height $dy$ at depth $y$. Each strip feels a force $\rho g y\, w\, dy$, so

$$F = \int_0^H \rho g y\, w\, dy = \tfrac{1}{2}\rho g w H^2.$$

Equivalently, because the gauge pressure rises linearly, the force equals the **average** gauge pressure $\tfrac{1}{2}\rho g H$ times the wetted area $wH$.

Two points to notice:

- The force grows as $H^2$: double the depth of water behind a dam and the push on it is four times as large.
- The resultant acts at a depth of $\tfrac{2}{3}H$, that is, $\tfrac{1}{3}H$ above the base, because more of the force is concentrated near the bottom. This is why dams are built much thicker at the base.`,
      },
      {
        kind: "concept",
        id: "accelerated-containers",
        title: "Effect of gravity: fluids in accelerated containers",
        markdown: md`The term $\rho g h$ is there because the fluid above must be held up against gravity. If the container accelerates, the fluid must also be given that acceleration, and the pressure changes accordingly.

**Vertical acceleration.** Let a bucket accelerate upward at $a$. For the column of height $h$ above a point, Newton's second law gives $(p - p_0)A - \rho A h g = \rho A h\, a$, so

$$p = p_0 + \rho (g + a) h.$$

For downward acceleration replace $a$ by $-a$. In free fall ($a = g$ downward) the gauge pressure is zero everywhere: water would not spurt out of a hole in the side of a falling bucket.

**Horizontal acceleration.** Let a tank accelerate horizontally at $a$. A horizontal tube of liquid of length $L$ along the motion needs a net forward force $\rho A L\, a$, so the pressure at the rear is larger than at the front by $\rho a L$. The free surface, being a surface of constant pressure ($p_0$), therefore tilts: it rises at the rear and falls at the front, at an angle

$$\tan\theta = \frac{a}{g}.$$

**Effective gravity.** Both results follow from one idea: in the container's frame the fluid behaves as if gravity were $\vec{g}_{\text{eff}} = \vec{g} - \vec{a}$. The free surface is perpendicular to $\vec{g}_{\text{eff}}$, and the pressure increases with depth measured along $\vec{g}_{\text{eff}}$ at the rate $\rho\, g_{\text{eff}}$. For an incompressible liquid in a tank of uniform cross-section, the volume is unchanged, so the tilted surface pivots about the middle of the tank.`,
      },
      {
        kind: "example",
        id: "example-lift",
        title: "Worked example: a bucket in a lift",
        problem: md`A bucket of water stands on the floor of a lift. Find the gauge pressure at a point $0.50\ \text{m}$ below the water surface when the lift (a) is at rest, (b) accelerates upward at $2\ \text{m/s}^2$, (c) accelerates downward at $2\ \text{m/s}^2$, and (d) falls freely. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Use $p_{\text{gauge}} = \rho\, g_{\text{eff}}\, h$ with $\rho = 1000\ \text{kg/m}^3$ and $h = 0.50\ \text{m}$.

**(a)** $g_{\text{eff}} = 10\ \text{m/s}^2$: $\ p_{\text{gauge}} = 1000 \times 10 \times 0.50 = 5000\ \text{Pa}$.

**(b)** Upward acceleration: $g_{\text{eff}} = g + a = 12\ \text{m/s}^2$: $\ p_{\text{gauge}} = 1000 \times 12 \times 0.50 = 6000\ \text{Pa}$.

**(c)** Downward acceleration: $g_{\text{eff}} = g - a = 8\ \text{m/s}^2$: $\ p_{\text{gauge}} = 1000 \times 8 \times 0.50 = 4000\ \text{Pa}$.

**(d)** Free fall: $g_{\text{eff}} = 0$, so $p_{\text{gauge}} = 0$.

What matters is the direction of the **acceleration**, not of the velocity: a lift moving down but slowing down has an upward acceleration and gives case (b).`,
      },
      {
        kind: "check",
        id: "check-free-fall",
        title: "Quick check",
        prompt: md`An open can of water has a small hole in its side, below the water level. While the can is held at rest, water spurts out of the hole. If the can is dropped and falls freely (air resistance negligible), then during the fall:`,
        options: [
          { id: "A", text: "water spurts out faster, because the water is now accelerating" },
          { id: "B", text: "water stops flowing out, because the gauge pressure inside becomes zero" },
          { id: "C", text: "water spurts out at the same rate, because the depth of the hole is unchanged" },
          { id: "D", text: "air is sucked in through the hole, because the pressure inside falls below atmospheric" },
        ],
        correctOptionId: "B",
        explanation: md`In free fall $g_{\text{eff}} = g - g = 0$, so $p = p_0 + \rho\, g_{\text{eff}}\, h = p_0$ at every depth. With no excess pressure inside, nothing pushes the water out (and nothing pushes air in). The depth of the hole is unchanged, but the term $\rho g h$ exists only because the liquid above must be supported, and a freely falling liquid needs no support.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Pressure $p = F_{\perp}/A$ is a scalar; a resting fluid pushes normally on every surface. $1\ \text{atm} = 1.013 \times 10^5\ \text{Pa} = 76\ \text{cm of Hg}$; $1\ \text{bar} = 10^5\ \text{Pa}$.
- From the equilibrium of a fluid column: $p = p_0 + \rho g h$. Gauge pressure is $\rho g h$; absolute pressure includes $p_0$.
- Same level in one continuous liquid at rest means same pressure. The base pressure is independent of the vessel's shape (hydrostatic paradox).
- Barometer: $p_0 = \rho g h$. U-tube with two immiscible liquids: $\rho_1 h_1 = \rho_2 h_2$, heights measured from the interface level.
- Force on a vertical wall: $F = \tfrac12 \rho g w H^2$, acting $H/3$ above the base.
- Accelerating container: use $\vec{g}_{\text{eff}} = \vec{g} - \vec{a}$. Vertical: $p = p_0 + \rho(g + a)h$; free fall gives zero gauge pressure. Horizontal: the surface tilts with $\tan\theta = a/g$, rising at the rear.`,
      },
    ],
  },
  notes: md`## Pressure due to a fluid column

### Definition
$p = \dfrac{F_{\perp}}{A}$, the normal force per unit area. A fluid at rest exerts only normal forces. Pressure at a point is the same in all directions: it is a **scalar**.

**Units:** $1\ \text{Pa} = 1\ \text{N/m}^2$; $1\ \text{bar} = 10^5\ \text{Pa}$; $1\ \text{atm} = 1.013 \times 10^5\ \text{Pa} = 760\ \text{mm of Hg}$; $1\ \text{torr} = 1\ \text{mm of Hg} \approx 133\ \text{Pa}$.

### Variation with depth
Balancing forces on a vertical column of cross-section $A$:
$$p_2 - p_1 = \rho g (h_2 - h_1), \qquad p = p_0 + \rho g h.$$
- **Absolute pressure** $p$; **gauge pressure** $p - p_0 = \rho g h$.
- Points at the same level in one continuous liquid at rest have equal pressure.
- **Hydrostatic paradox:** base pressure depends only on depth, not on vessel shape or the amount of liquid.
- Water ($g = 10\ \text{m/s}^2$): about $10^4\ \text{Pa}$ per metre, i.e. 1 atm per $10\ \text{m}$.

### Barometer and manometer
- Barometer: $p_0 = \rho_{\text{Hg}} g h$, with $h \approx 76\ \text{cm}$ at sea level; water would need about $10.3\ \text{m}$.
- Open-tube manometer: $p_{\text{gas}} = p_0 + \rho g h$, with $h$ the height of the open-arm surface above the gas-side surface.
- Two immiscible liquids in a U-tube: $\rho_1 h_1 = \rho_2 h_2$, heights measured above the **interface** level.

### Force on a vertical wall
$$F = \tfrac{1}{2}\rho g w H^2$$
(gauge; atmospheric pressure acts on both sides). It acts $H/3$ above the base and grows as $H^2$.

### Accelerating containers
Effective gravity $\vec{g}_{\text{eff}} = \vec{g} - \vec{a}$.
- Upward acceleration $a$: $p = p_0 + \rho(g + a)h$. Downward: $\rho(g - a)h$. Free fall: gauge pressure zero.
- Horizontal acceleration $a$: free surface tilts with $\tan\theta = a/g$, higher at the rear; pressure along a horizontal line rises towards the rear at the rate $\rho a$ per metre.
- In a tank of uniform cross-section the tilted surface pivots about the middle (volume is conserved).

### Common mistakes
- Adding $p_0$ when gauge pressure is asked, or leaving it out when absolute pressure is asked.
- Using the equal-level rule across two different liquids.
- Using the full depth $H$ instead of the average depth $H/2$ for the force on a wall.
- Using the direction of velocity instead of acceleration in a lift.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-pressure-p1",
      subtopic: "hydrostatic-pressure",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Three open vessels P, Q and R have bases of equal area. P widens towards the top, Q is a straight cylinder and R narrows towards the top. All three stand on a level table and are filled with water to the same height. Which statement is correct?`,
      options: [
        { id: "A", text: "The water pressure at the base and the force of the water on the base are the same in all three vessels." },
        { id: "B", text: "The pressure at the base is greatest in P, because P holds the most water." },
        { id: "C", text: "The pressure at the base is the same in all three, but the force on the base is greatest in P." },
        { id: "D", text: "In each vessel the force of the water on the base equals the weight of the water in that vessel." },
      ],
      correct: "A",
      hints: [
        md`What does $p = p_0 + \rho g h$ depend on? Does the shape of the vessel appear anywhere?`,
        "Force on the base = pressure at the base × base area. Both factors are the same for the three vessels.",
      ],
      solution: md`The pressure at the base is $p = p_0 + \rho g h$, which depends only on the depth $h$, and $h$ is the same for all three. The base areas are equal, so the force on the base, $pA$, is also the same. This is the **hydrostatic paradox**.

The weights of water are different (P holds the most, R the least). The difference is taken by the slanting walls: in P they support part of the water's weight, and in R the water pushes up on the inward-sloping walls, so the walls push down on the water. So statement D is true only for the cylinder Q. The correct option is **A**.`,
      commonMistakes: [
        "Assuming more water must mean more pressure at the base.",
        "Equating the force on the base with the weight of the water, which is true only for a vessel with vertical walls.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pressure-p2",
      subtopic: "hydrostatic-pressure",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      unit: "MN",
      stem: md`A reservoir holds water to a depth of $20\ \text{m}$ behind a vertical rectangular dam wall that is $50\ \text{m}$ wide. Atmospheric pressure acts on both faces of the wall. Find the net horizontal force exerted by the water on the wall, in meganewtons (MN). Take $g = 10\ \text{m/s}^2$ and the density of water as $1000\ \text{kg/m}^3$.`,
      answer: 100,
      hints: [
        "The gauge pressure is not uniform over the wall: it rises linearly from zero at the surface to ρgH at the base.",
        md`Integrate $\rho g y\, w\, dy$ from $0$ to $H$, or use the average gauge pressure $\tfrac12 \rho g H$ times the area $wH$.`,
      ],
      solution: md`Atmospheric pressure acts on both faces, so only the gauge pressure produces a net force. At depth $y$ the gauge pressure is $\rho g y$; a strip of height $dy$ feels $\rho g y\, w\, dy$:

$$F = \int_0^H \rho g y\, w\, dy = \tfrac12 \rho g w H^2 = \tfrac12 (1000)(10)(50)(20)^2 = 1.0 \times 10^8\ \text{N}.$$

So $F = 100\ \text{MN}$.`,
      commonMistakes: [
        md`Using the pressure at the base for the whole wall: $\rho g H \cdot wH = 200\ \text{MN}$, twice the correct value.`,
        "Including atmospheric pressure, which acts on the dry face as well and cancels.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pressure-p3",
      subtopic: "manometers-and-barometers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A U-tube open at both ends contains water. Oil of density $800\ \text{kg/m}^3$, which does not mix with water, is poured into the left arm until the oil column is $10.0\ \text{cm}$ long. When everything is at rest, how far is the top of the oil column above the water surface in the right arm?`,
      options: [
        { id: "A", text: md`$8.0\ \text{cm}$` },
        { id: "B", text: md`$2.0\ \text{cm}$` },
        { id: "C", text: md`$12.5\ \text{cm}$` },
        { id: "D", text: md`$2.5\ \text{cm}$` },
      ],
      correct: "B",
      hints: [
        "Draw a horizontal line through the oil–water interface in the left arm. Below this line both arms contain only water.",
        md`At that level, $p_0 + \rho_{\text{oil}} g (0.10) = p_0 + \rho_{\text{w}} g h$, where $h$ is the height of the right-arm water surface above the interface.`,
      ],
      solution: md`Points on the horizontal line through the interface are in continuous water, so they are at the same pressure:

$$\rho_{\text{oil}}\, g\, (10.0\ \text{cm}) = \rho_{\text{w}}\, g\, h \quad\Rightarrow\quad h = \frac{800}{1000} \times 10.0 = 8.0\ \text{cm}.$$

So the right-arm water surface is $8.0\ \text{cm}$ above the interface, while the top of the oil is $10.0\ \text{cm}$ above it. The difference is

$$10.0 - 8.0 = 2.0\ \text{cm}.$$`,
      commonMistakes: [
        "Giving 8.0 cm, the height of the water surface above the interface, instead of the difference asked for.",
        md`Inverting the density ratio, $h = 10.0/0.8 = 12.5\ \text{cm}$: the lighter liquid must stand taller, not shorter.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pressure-p4",
      subtopic: "manometers-and-barometers",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`At a hill station a mercury barometer reads $70.0\ \text{cm}$. If a water barometer were used at the same place, what would be the height of its water column? (Density of mercury $= 13.6$ times that of water; neglect the vapour pressure of water.)`,
      options: [
        { id: "A", text: md`$5.15\ \text{cm}$` },
        { id: "B", text: md`$9.52\ \text{m}$` },
        { id: "C", text: md`$10.3\ \text{m}$` },
        { id: "D", text: md`$70.0\ \text{cm}$` },
      ],
      correct: "B",
      hints: [
        md`Both columns balance the same atmospheric pressure: $\rho_{\text{Hg}} g h_{\text{Hg}} = \rho_{\text{w}} g h_{\text{w}}$.`,
        "A less dense liquid needs a taller column to exert the same pressure.",
      ],
      solution: md`The atmosphere supports both columns, so

$$\rho_{\text{w}}\, g\, h_{\text{w}} = \rho_{\text{Hg}}\, g\, h_{\text{Hg}} \quad\Rightarrow\quad h_{\text{w}} = 13.6 \times 0.700\ \text{m} = 9.52\ \text{m}.$$`,
      commonMistakes: [
        md`Dividing instead of multiplying by 13.6, which gives $5.15\ \text{cm}$.`,
        md`Quoting $10.3\ \text{m}$, the water-barometer height at sea level, and ignoring the lower pressure on the hill.`,
        "Thinking the column height is the same for every liquid.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-pressure-p5",
      subtopic: "accelerated-fluids",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "kPa",
      stem: md`An open rectangular tank, $4.0\ \text{m}$ long and $2.5\ \text{m}$ high, contains water to a depth of $1.5\ \text{m}$. It is mounted on a lorry that accelerates uniformly at $2.0\ \text{m/s}^2$ along the length of the tank. Once the water has settled into its new steady shape, find the gauge pressure at the bottom of the rear wall, in kPa. Take $g = 10\ \text{m/s}^2$.`,
      answer: 19,
      hints: [
        md`The free surface tilts so that $\tan\theta = a/g$, rising at the rear.`,
        "The volume of water is unchanged, so the surface pivots about the middle of the tank. How much does it rise at the rear wall, 2.0 m from the middle?",
      ],
      solution: md`**Tilt.** In the lorry's frame the effective gravity has a backward component $a$, so the free surface makes an angle $\theta$ with the horizontal where

$$\tan\theta = \frac{a}{g} = \frac{2.0}{10} = 0.20.$$

**Depth at the rear.** The water volume is unchanged, so the surface pivots about the middle of the tank. The rear wall is $2.0\ \text{m}$ from the middle, so the surface rises there by $2.0 \times 0.20 = 0.40\ \text{m}$. The depth at the rear wall becomes $1.5 + 0.40 = 1.9\ \text{m}$ (less than the $2.5\ \text{m}$ height, so nothing spills).

**Pressure.** Vertically there is no acceleration, so the gauge pressure at the bottom of the rear wall is

$$p_{\text{gauge}} = \rho g\, (1.9) = 1000 \times 10 \times 1.9 = 1.9 \times 10^4\ \text{Pa} = 19\ \text{kPa}.$$

(At the front wall it is $\rho g (1.1) = 11\ \text{kPa}$; the difference, $8\ \text{kPa}$, equals $\rho a L = 1000 \times 2.0 \times 4.0$, as it must.)`,
      commonMistakes: [
        "Ignoring the tilt and giving 15 kPa.",
        md`Letting the surface rise by $L \tan\theta = 0.80\ \text{m}$ at the rear (pivoting about the front wall), which gives 23 kPa and violates conservation of volume.`,
        "Putting the raised water at the front: the liquid piles up at the rear, opposite to the acceleration.",
      ],
    },
  ],
};
