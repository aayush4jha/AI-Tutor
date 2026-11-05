import { md, type TopicContent } from "../../../types";

export const buoyancy: TopicContent = {
  slug: "buoyancy",
  name: "Buoyancy",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Buoyancy",
  },
  prerequisites: ["pressure-in-a-fluid"],
  subtopics: [
    { slug: "archimedes-principle", name: "Archimedes' principle" },
    { slug: "floating-bodies", name: "Floating and the fraction submerged" },
    { slug: "tension-and-level-changes", name: "Strings, lifts and level changes" },
  ],
  objectives: [
    "Derive Archimedes' principle from the variation of pressure with depth.",
    "Calculate apparent weight, relative density and the fraction of a floating body that is submerged, including a body floating across two liquids.",
    "Analyse bodies held by strings or spring balances in a liquid, and buoyancy in an accelerating lift.",
    "Predict how the liquid level in a container changes when floating bodies melt, sink or are moved.",
  ],
  misconceptions: [
    "Believing the buoyant force depends on the weight or material of the body: it depends only on the volume submerged and the density of the liquid.",
    "Thinking the buoyant force increases as a fully submerged body goes deeper: for an incompressible liquid it is the same at every depth.",
    "Assuming that a floating body in an upward-accelerating lift floats higher: weight and buoyant force both scale with g + a, so the fraction submerged is unchanged.",
    "Expecting the water level to rise when floating ice melts: floating ice already displaces its own weight of water, so the level stays the same.",
  ],
  keyFormulas: [
    { latex: String.raw`F_B = \rho_{\ell}\, V_{\text{sub}}\, g`, description: "Archimedes' principle: buoyant force equals the weight of liquid displaced" },
    { latex: String.raw`W_{\text{app}} = W - \rho_{\ell} V g`, description: "Apparent weight of a body fully immersed in a liquid" },
    { latex: String.raw`\text{RD} = \frac{W}{W - W_{\text{water}}}`, description: "Relative density from the weights in air and in water" },
    { latex: String.raw`\frac{V_{\text{sub}}}{V} = \frac{\rho_b}{\rho_{\ell}}`, description: "Fraction submerged for a body floating in one liquid" },
    { latex: String.raw`\rho_b V = \rho_1 V_1 + \rho_2 V_2`, description: "Body floating across two immiscible liquids (V1 + V2 = V)" },
  ],
  lesson: {
    title: "Buoyancy and Archimedes' Principle",
    overview: md`A steel ship floats, a stone feels lighter under water, and a helium balloon tugs at its string. All three are explained by one fact: the pressure in a fluid is larger at greater depth, so a submerged body is pushed up harder on its bottom than down on its top. In this lesson you will derive Archimedes' principle from this pressure difference, use it to find apparent weights, densities and floating depths, and then tackle the problems JEE Advanced likes best: strings, lifts and changes in water level.`,
    sections: [
      {
        kind: "concept",
        id: "origin-of-buoyancy",
        title: "Where the buoyant force comes from",
        markdown: md`Take a cube of side $a$ held fully under water, with its top face at depth $h$ in a liquid of density $\rho_{\ell}$.

- The forces on the four vertical faces cancel in pairs (equal depths, opposite directions).
- The top face is pushed down with force $(p_0 + \rho_{\ell} g h)\, a^2$.
- The bottom face is pushed up with force $(p_0 + \rho_{\ell} g (h + a))\, a^2$.

The net upward force is

$$F_B = \rho_{\ell}\, g\, a \cdot a^2 = \rho_{\ell}\, V\, g,$$

the weight of a volume $V$ of liquid. Atmospheric pressure and the depth $h$ have both cancelled.

**Any shape.** Imagine the body replaced by liquid of the same shape. That "liquid body" would be in equilibrium, so the surrounding liquid must push up on it with a force equal to its weight, $\rho_{\ell} V_{\text{sub}} g$. The surrounding liquid does not know what is inside the surface, so it pushes on the real body with exactly the same force. This gives **Archimedes' principle**:

*A body wholly or partly immersed in a fluid experiences an upward force equal to the weight of the fluid it displaces.*

$$F_B = \rho_{\ell}\, V_{\text{sub}}\, g.$$

- The buoyant force acts through the **centre of buoyancy**, the centre of mass of the displaced liquid (not necessarily the body's own centre of mass).
- It depends on the submerged volume and the liquid's density only, not on the body's material, mass or depth.
- It exists only because pressure increases with depth. If the liquid is in free fall, the pressure difference vanishes and so does the buoyant force.`,
      },
      {
        kind: "concept",
        id: "apparent-weight",
        title: "Apparent weight and relative density",
        markdown: md`A body of weight $W = \rho_b V g$ hung from a spring balance and fully immersed reads less:

$$W_{\text{app}} = W - F_B = (\rho_b - \rho_{\ell})\, V g.$$

The **loss of weight**, $W - W_{\text{app}}$, equals the weight of liquid displaced.

**Relative density.** The relative density (specific gravity) of a substance is $\text{RD} = \rho_b/\rho_{\text{water}}$, a pure number. Weigh the body in air ($W$) and fully immersed in water ($W_w$):

$$\text{RD} = \frac{\rho_b}{\rho_{\text{water}}} = \frac{\rho_b V g}{\rho_{\text{water}} V g} = \frac{W}{W - W_w}.$$

**Density of a liquid.** Weigh the same sinker in water ($W_w$) and in the liquid ($W_{\ell}$). The losses of weight are proportional to the densities, because the displaced volume is the same:

$$\frac{\rho_{\ell}}{\rho_{\text{water}}} = \frac{W - W_{\ell}}{W - W_w}.$$

This is how Archimedes is said to have checked King Hiero's crown: a crown of pure gold (RD about 19.3) loses only about one-nineteenth of its weight in water; a crown with silver mixed in loses more.`,
      },
      {
        kind: "concept",
        id: "floating",
        title: "Floating bodies",
        markdown: md`A body floats in equilibrium when the buoyant force on its submerged part balances its weight:

$$\rho_b V g = \rho_{\ell} V_{\text{sub}} g \quad\Rightarrow\quad \frac{V_{\text{sub}}}{V} = \frac{\rho_b}{\rho_{\ell}}.$$

- If $\rho_b < \rho_{\ell}$ the body floats with this fraction submerged; if $\rho_b > \rho_{\ell}$ it sinks (unless it is hollow, like a ship, so that its **average** density is smaller).
- Ice ($917\ \text{kg/m}^3$) in sea water ($1025\ \text{kg/m}^3$) floats with $917/1025 \approx 0.89$ of its volume submerged: only about a tenth of an iceberg shows.
- A floating body displaces **its own weight** of liquid, whatever its shape.

**Across two liquids.** A block floating at the interface of two immiscible liquids (a light liquid of density $\rho_1$ on top of a denser one of density $\rho_2$) has volume $V_1$ in the upper liquid and $V_2$ in the lower. Both liquids push up on it (the upper liquid's pressure is transmitted to the lower liquid, which is why its contribution counts), so

$$\rho_b V = \rho_1 V_1 + \rho_2 V_2, \qquad V_1 + V_2 = V.$$

This needs $\rho_1 < \rho_b < \rho_2$. For a block of uniform cross-section, the volumes can be replaced by lengths.`,
      },
      {
        kind: "example",
        id: "example-floating-cube",
        title: "Worked example: a floating wooden cube",
        problem: md`A wooden cube of side $20\ \text{cm}$ and density $700\ \text{kg/m}^3$ floats in water. (a) How deep is its lower face below the water surface? (b) What is the smallest mass that, placed centrally on top of the cube, makes the cube just fully submerged? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`**(a)** Fraction submerged $= \rho_b/\rho_w = 700/1000 = 0.70$. The cube has a uniform cross-section, so the submerged depth is $0.70 \times 20 = 14\ \text{cm}$.

**(b)** When the cube is just fully submerged, the buoyant force is $\rho_w V g$ and it must support the cube plus the extra mass $m$:

$$\rho_w V g = \rho_b V g + m g \quad\Rightarrow\quad m = (\rho_w - \rho_b) V = (1000 - 700)(0.20)^3 = 300 \times 0.008 = 2.4\ \text{kg}.$$

The extra mass rests on top, out of the water, so it displaces nothing itself.`,
      },
      {
        kind: "example",
        id: "example-two-liquids",
        title: "Worked example: a block at an oil–water interface",
        problem: md`A layer of oil of density $800\ \text{kg/m}^3$ floats on water. A cube of side $10\ \text{cm}$ and density $920\ \text{kg/m}^3$ is placed in the container and settles with its top face just covered by the oil (the oil layer is deeper than the part of the cube above the water). How much of the cube's height is in the water?`,
        solution: md`Let $x$ be the height in water; the remaining $(10 - x)$ cm is in oil. With a uniform cross-section $A$, balance the weight against the two buoyant contributions:

$$\rho_b (10) A g = \rho_w x A g + \rho_o (10 - x) A g.$$

$$920 \times 10 = 1000 x + 800 (10 - x) \quad\Rightarrow\quad 9200 = 8000 + 200 x \quad\Rightarrow\quad x = 6.0\ \text{cm}.$$

So $6\ \text{cm}$ of the cube is in the water and $4\ \text{cm}$ in the oil. Without the oil, it would float with $0.92 \times 10 = 9.2\ \text{cm}$ in water: the oil's upward push lifts it.`,
      },
      {
        kind: "concept",
        id: "strings-lifts-levels",
        title: "Strings, lifts and changes in level",
        markdown: md`**Strings and spring balances.** Draw the free-body diagram of the body; the buoyant force is just one more force on it.

- A light body (density $\rho_b < \rho_{\ell}$) tied by a string to the bottom of a tank, fully submerged: $T = F_B - W = (\rho_{\ell} - \rho_b) V g$.
- A dense body hung from a spring balance, fully submerged: reading $T = W - F_B = (\rho_b - \rho_{\ell}) V g$.

**Lifts.** In a lift accelerating upward at $a$, the effective gravity is $g + a$ (see the previous topic): the pressure gradient, and so the buoyant force, becomes $\rho_{\ell} V_{\text{sub}} (g + a)$. For a floating body, Newton's second law in the ground frame gives $\rho_{\ell} V_{\text{sub}}(g + a) - m g = m a$, so $\rho_{\ell} V_{\text{sub}} = m$ again: **the fraction submerged is unchanged**. Tensions and spring-balance readings, however, are all multiplied by $(g + a)/g$. In free fall the buoyant force vanishes.

**Changes in level.** For a container of liquid with vertical walls, the level is set by the volume of liquid plus the total volume displaced below the surface. Compare the displaced volume before and after.

- Floating ice displaces its own weight of water, $m/\rho_w$; when it melts it becomes exactly that volume of water. **The level does not change.**
- An object floating (directly, or on a boat) displaces $m/\rho_w$; if it is thrown in and sinks, it displaces only its own volume $m/\rho_b$. If $\rho_b > \rho_w$, the displaced volume decreases and **the level falls**.
- An object of density less than that of water, moved from the boat into the water, still floats and still displaces $m/\rho_w$: **no change**.`,
      },
      {
        kind: "check",
        id: "check-ice-melts",
        title: "Quick check",
        prompt: md`A cube of pure ice floats in a glass filled with water right up to the brim. As the ice melts completely (ignore evaporation and any temperature change of the water's density), the water:`,
        options: [
          { id: "A", text: "overflows, because the ice above the surface adds water when it melts" },
          { id: "B", text: "falls below the brim, because ice is less dense than water" },
          { id: "C", text: "stays exactly at the brim" },
          { id: "D", text: "overflows or falls depending on the size of the ice cube" },
        ],
        correctOptionId: "C",
        explanation: md`While floating, the ice displaces a volume of water $m/\rho_w$ equal in weight to the ice. On melting, the ice becomes water of mass $m$, which occupies exactly $m/\rho_w$, filling the "hole" it used to make. The level is unchanged, whatever the size of the cube. (If the ice contained a pebble, the level would fall; if it contained an air bubble, it would still be unchanged.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Buoyancy comes from the increase of pressure with depth. Archimedes: $F_B = \rho_{\ell} V_{\text{sub}} g$, acting at the centre of buoyancy.
- Apparent weight $W - \rho_{\ell} V g$; relative density $= W/(W - W_w)$; liquid density ratio $= (W - W_{\ell})/(W - W_w)$.
- Floating: $V_{\text{sub}}/V = \rho_b/\rho_{\ell}$; a floating body displaces its own weight of liquid.
- Two liquids: $\rho_b V = \rho_1 V_1 + \rho_2 V_2$.
- String holding a light body under water: $T = (\rho_{\ell} - \rho_b)Vg$; spring balance holding a dense body: $T = (\rho_b - \rho_{\ell})Vg$.
- In a lift with upward acceleration $a$, replace $g$ by $g + a$ everywhere; the fraction submerged of a floating body does not change.
- Level problems: compare the total displaced volume before and after. Melting floating ice: no change; a dense object moved from a boat into the water: level falls.`,
      },
    ],
  },
  notes: md`## Buoyancy

### Archimedes' principle
A body wholly or partly immersed in a fluid experiences an upward force equal to the weight of the fluid displaced:
$$F_B = \rho_{\ell} V_{\text{sub}} g$$
**Origin:** pressure on the bottom exceeds pressure on the top. For a cube of side $a$: $\Delta p \cdot a^2 = \rho_{\ell} g a \cdot a^2$. Atmospheric pressure and depth cancel.
- Acts at the **centre of buoyancy** (centroid of the displaced volume).
- Independent of the body's mass, material and (for an incompressible liquid) depth.
- Vanishes in free fall.

### Apparent weight and relative density
- $W_{\text{app}} = W - \rho_{\ell} V g = (\rho_b - \rho_{\ell}) V g$.
- Loss of weight = weight of liquid displaced.
- $\text{RD} = \dfrac{W}{W - W_w}$; $\dfrac{\rho_{\ell}}{\rho_w} = \dfrac{W - W_{\ell}}{W - W_w}$.

### Floating
- Condition: weight = buoyant force on the submerged part.
- $\dfrac{V_{\text{sub}}}{V} = \dfrac{\rho_b}{\rho_{\ell}}$; a floating body displaces its own weight.
- Floats if average density $< \rho_{\ell}$ (ships are hollow).
- Two immiscible liquids: $\rho_b V = \rho_1 V_1 + \rho_2 V_2$, with $V_1 + V_2 = V$ and $\rho_1 < \rho_b < \rho_2$.

### Strings and spring balances
- Light body tied under water: $T = (\rho_{\ell} - \rho_b) V g$.
- Dense body on a spring balance, immersed: reading $= (\rho_b - \rho_{\ell}) V g$.
- If the string is cut, the initial acceleration of the body is $T/m$ (neglecting viscous drag).

### Accelerating containers
Upward acceleration $a$: replace $g$ by $g + a$. Buoyant force, tensions and balance readings all scale by $(g + a)/g$; the **fraction submerged is unchanged**. Free fall: no buoyancy.

### Level changes (vertical-walled container)
Track the total displaced volume.
- Floating ice melts: **no change**.
- Dense object (density $> \rho_w$) moved from a boat into the water: level **falls** by $\dfrac{m}{A}\left(\dfrac{1}{\rho_w} - \dfrac{1}{\rho_b}\right)$.
- Object less dense than water moved from boat to water: no change.

### Common mistakes
- Using the body's density, or its full volume, in $F_B$ for a partly submerged body.
- Forgetting the upper liquid's buoyant contribution in two-liquid problems.
- Believing a floating body rises in an upward-accelerating lift.
- Expecting melting ice to raise the level.`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-buoyancy-p1",
      subtopic: "archimedes-principle",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A metal block weighs $60\ \text{N}$ in air and $40\ \text{N}$ when fully immersed in water, hanging from a spring balance. What is the relative density of the metal?`,
      options: [
        { id: "A", text: md`$1.5$` },
        { id: "B", text: md`$3.0$` },
        { id: "C", text: md`$2.0$` },
        { id: "D", text: md`$0.33$` },
      ],
      correct: "B",
      hints: [
        "The loss of weight in water equals the weight of water having the same volume as the block.",
        md`$\text{RD} = \dfrac{\text{weight in air}}{\text{loss of weight in water}}$.`,
      ],
      solution: md`Loss of weight $= 60 - 40 = 20\ \text{N}$ = weight of an equal volume of water. So

$$\text{RD} = \frac{\rho_b}{\rho_w} = \frac{\rho_b V g}{\rho_w V g} = \frac{60}{20} = 3.0.$$`,
      commonMistakes: [
        "Dividing the weight in air by the weight in water (1.5).",
        "Inverting the ratio (0.33): a body that sinks must have RD greater than 1.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-buoyancy-p2",
      subtopic: "floating-bodies",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A layer of oil of density $800\ \text{kg/m}^3$ floats on water in a beaker. A solid block of uniform cross-section and density $850\ \text{kg/m}^3$ floats at the interface, with its top face just covered by the oil. What fraction of the block's volume is in the water?`,
      options: [
        { id: "A", text: md`$0.25$` },
        { id: "B", text: md`$0.75$` },
        { id: "C", text: md`$0.85$` },
        { id: "D", text: md`$0.05$` },
      ],
      correct: "A",
      hints: [
        "Both liquids exert a buoyant force on the block: oil on the part in oil, water on the part in water.",
        md`With a fraction $x$ in water: $850 = 1000x + 800(1 - x)$.`,
      ],
      solution: md`Let a fraction $x$ of the volume $V$ be in water and $(1 - x)$ in oil. For equilibrium,

$$\rho_b V g = \rho_w x V g + \rho_o (1 - x) V g \quad\Rightarrow\quad 850 = 1000x + 800(1 - x) = 800 + 200x.$$

$$x = \frac{50}{200} = 0.25.$$

One quarter of the block is in the water and three quarters in the oil. This makes sense: the block is only slightly denser than the oil, so most of it sits in the oil.`,
      commonMistakes: [
        "Giving 0.75, which is the fraction in the oil.",
        "Ignoring the buoyant force of the oil and using 850/1000 = 0.85.",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-buoyancy-p3",
      subtopic: "tension-and-level-changes",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`A beaker of water stands on the floor of a lift. A wooden block floats in the water, and a stone hangs from a spring balance, fully submerged without touching the beaker. The lift, initially at rest, starts moving up with a constant acceleration $a$. Once everything has settled, which of the following is/are correct?`,
      options: [
        { id: "A", text: "The fraction of the block's volume below the water surface is the same as when the lift was at rest." },
        { id: "B", text: "The buoyant force on the block is larger than when the lift was at rest." },
        { id: "C", text: "The gauge pressure at the bottom of the beaker is larger than when the lift was at rest." },
        { id: "D", text: "The reading of the spring balance is unchanged, because the extra weight of the stone is cancelled by the extra buoyant force." },
      ],
      correct: ["A", "B", "C"],
      hints: [
        md`In the lift's frame, the effective gravity is $g + a$. Replace $g$ by $g + a$ in every formula.`,
        "For the block, both the weight-like term and the buoyant force scale with g + a. For the stone, the balance reads the difference of two quantities that both scale with g + a.",
      ],
      solution: md`With effective gravity $g_{\text{eff}} = g + a$:

- **A — correct.** Equilibrium of the block in the lift's frame: $\rho_w V_{\text{sub}}\, g_{\text{eff}} = m\, g_{\text{eff}}$, so $V_{\text{sub}} = m/\rho_w$, independent of $g_{\text{eff}}$.
- **B — correct.** The buoyant force is $\rho_w V_{\text{sub}} (g + a) = m(g + a)$, larger than $mg$. It must be, because it now has to give the block an upward acceleration as well as support it.
- **C — correct.** The water depth is unchanged (no change in displaced volume), and $p_{\text{gauge}} = \rho_w (g + a) h$ is larger.
- **D — incorrect.** The reading is $(\rho_s - \rho_w) V (g + a)$, which is larger by the factor $(g + a)/g$. Both the "weight" and the buoyant force increase in the same proportion, so their difference increases too.`,
      commonMistakes: [
        "Thinking the block floats higher because the buoyant force has increased: its effective weight has increased in the same proportion.",
        "Believing the extra buoyancy exactly cancels the extra weight of the stone (option D).",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-buoyancy-p4",
      subtopic: "tension-and-level-changes",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      unit: "mm",
      stem: md`A boat floats in a swimming pool with vertical walls and a water surface area of $10\ \text{m}^2$. A stone of mass $50\ \text{kg}$ and density $2500\ \text{kg/m}^3$ is in the boat. The stone is thrown overboard and sinks to the bottom of the pool. Find the magnitude of the change in the water level of the pool, in millimetres. (Density of water $= 1000\ \text{kg/m}^3$.)`,
      answer: 3,
      hints: [
        "The level is fixed by the total volume displaced below the water surface. Compare it before and after.",
        md`In the boat, the stone causes an extra displacement of $m/\rho_w$; at the bottom it displaces only its own volume $m/\rho_s$.`,
      ],
      solution: md`**Before.** The boat carries the stone, so the stone's weight is supported by buoyancy: it adds a displaced volume

$$\frac{m}{\rho_w} = \frac{50}{1000} = 0.050\ \text{m}^3.$$

**After.** On the bottom, the stone displaces only its own volume:

$$\frac{m}{\rho_s} = \frac{50}{2500} = 0.020\ \text{m}^3.$$

The boat itself displaces the same volume as before (its own weight of water). So the total displaced volume falls by $0.050 - 0.020 = 0.030\ \text{m}^3$, and the level **falls** by

$$\Delta h = \frac{0.030}{10} = 3.0 \times 10^{-3}\ \text{m} = 3\ \text{mm}.$$`,
      commonMistakes: [
        "Thinking the level rises because the stone now sits in the water: it displaced more water while it was floating in the boat.",
        md`Using only the stone's volume, $0.020/10\ \text{m} = 2\ \text{mm}$, or only $m/\rho_w$ (5 mm), instead of their difference.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-buoyancy-p5",
      subtopic: "tension-and-level-changes",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A wooden ball of volume $2.0 \times 10^{-3}\ \text{m}^3$ and density $600\ \text{kg/m}^3$ is tied by a light string to the bottom of a tank of water, so that the ball is fully submerged and at rest. What is the tension in the string? ($g = 10\ \text{m/s}^2$.)`,
      options: [
        { id: "A", text: md`$12\ \text{N}$` },
        { id: "B", text: md`$20\ \text{N}$` },
        { id: "C", text: md`$8.0\ \text{N}$` },
        { id: "D", text: md`$32\ \text{N}$` },
      ],
      correct: "C",
      hints: [
        "Three forces act on the ball: buoyancy (up), weight (down) and tension (down, towards the bottom of the tank).",
        md`$F_B = \rho_w V g$ and $W = \rho_b V g$.`,
      ],
      solution: md`Buoyant force: $F_B = 1000 \times 2.0 \times 10^{-3} \times 10 = 20\ \text{N}$.

Weight: $W = 600 \times 2.0 \times 10^{-3} \times 10 = 12\ \text{N}$.

The string pulls the ball down, so equilibrium gives $F_B = W + T$:

$$T = 20 - 12 = 8.0\ \text{N}.$$

(If the string is cut, the ball starts upward with acceleration $T/m = 8.0/1.2 \approx 6.7\ \text{m/s}^2$, before viscous drag builds up.)`,
      commonMistakes: [
        "Taking the tension equal to the weight (12 N) or to the buoyant force (20 N).",
        "Adding the weight and the buoyant force (32 N), as if the string pulled upward.",
      ],
    },
  ],
};
