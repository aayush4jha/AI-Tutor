import { md, type TopicContent } from "../../../types";

export const surfaceEnergyAndSurfaceTension: TopicContent = {
  slug: "surface-energy-and-surface-tension",
  name: "Surface energy and surface tension",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Surface energy and surface tension",
    jee_advanced: "Surface energy and surface tension",
  },
  prerequisites: [],
  subtopics: [
    { slug: "molecular-picture", name: "Molecular origin of surface tension" },
    { slug: "surface-tension-force", name: "Surface tension as force per unit length" },
    { slug: "surface-energy", name: "Surface energy and work done on films" },
    { slug: "drop-energy", name: "Splitting and merging drops" },
  ],
  objectives: [
    "Explain surface tension in terms of the unbalanced cohesive forces on molecules at a liquid surface.",
    "Calculate surface-tension forces on wires, frames and rings, counting every surface of a film.",
    "Derive the equality of surface energy per unit area and surface tension, and use it to find the work done in forming films and bubbles.",
    "Calculate the energy needed to split a drop into droplets, or released when droplets merge.",
  ],
  misconceptions: [
    "Forgetting that a soap film has two surfaces, so the force on a wire of length L is 2TL and the area created is twice the area of the frame.",
    "Thinking surface tension increases when the surface is stretched, as in a rubber sheet: for a liquid it is independent of the area, because new molecules move into the surface.",
    "Believing that splitting a drop into droplets releases energy: the total surface area increases, so work must be done on the liquid.",
    "Assuming detergents raise surface tension because they help water 'grip' dirt: they lower it, which lets water spread and wet surfaces.",
  ],
  keyFormulas: [
    { latex: String.raw`T = \frac{F}{L}`, description: "Surface tension: force per unit length across a line in the surface (N/m)" },
    { latex: String.raw`W = T\,\Delta A`, description: "Work done (isothermally) in increasing the surface area by ΔA; surface energy per unit area equals T" },
    { latex: String.raw`F = 2TL`, description: "Force exerted by a film (two surfaces) on a wire of length L" },
    { latex: String.raw`W = 8\pi r^2 T`, description: "Work done in blowing a soap bubble of radius r (two surfaces)" },
    { latex: String.raw`W = 4\pi R^2 T\left(n^{1/3} - 1\right)`, description: "Work needed to split a drop of radius R into n identical droplets" },
  ],
  lesson: {
    title: "Surface Energy and Surface Tension",
    overview: md`A steel needle laid gently on water floats, a pond skater walks on the surface of a pond, and raindrops pull themselves into near-perfect spheres. In each case the liquid surface behaves like a stretched elastic skin. In this lesson you will see why molecules at a surface are special, define surface tension as a force per unit length and as an energy per unit area, and use these ideas for films, soap bubbles and drops that split or merge.`,
    sections: [
      {
        kind: "concept",
        id: "molecular-picture",
        title: "Why a surface is different",
        markdown: md`Molecules of a liquid attract one another (cohesive forces). These forces act only over a very short distance, a few molecular diameters.

- A molecule **deep inside** the liquid is surrounded on all sides by neighbours. The attractions balance, and the net force on it is zero.
- A molecule **at the surface** has neighbours below and beside it, but very few above (only vapour). The attractions no longer balance: there is a net **inward** pull.

To bring a molecule from the interior to the surface, work must be done against this inward pull. So surface molecules have **extra potential energy**, and a liquid surface carries energy in proportion to its area.

A system settles into the state of least potential energy, so a liquid tends to **reduce its surface area** as far as other forces allow:

- Small drops and bubbles are spherical, because a sphere has the least surface area for a given volume.
- Mercury spilled on a table breaks into round beads.
- When a paint brush is lifted out of water, its hairs cling together, reducing the water surface between them.

Because the surface "wants" to shrink, it acts like a stretched membrane. A needle or a razor blade laid gently on water depresses the surface slightly, and the tension of the curved surface supports its weight. A drop of detergent near the needle lowers the surface tension and the needle sinks.`,
      },
      {
        kind: "concept",
        id: "force-per-length",
        title: "Surface tension as a force per unit length",
        markdown: md`Imagine a line of length $L$ drawn on a liquid surface. The surface on each side pulls on the other across this line, tangent to the surface and perpendicular to the line. The **surface tension** $T$ is this force per unit length:

$$T = \frac{F}{L}.$$

Its unit is $\text{N/m}$ and its dimensions are $[\text{M T}^{-2}]$. For a given liquid it depends on temperature and purity but **not on the area** of the surface: stretching the surface simply brings more molecules into it.

**A film on a frame.** Dip a rectangular wire frame, one side of which is a light wire that can slide, into soap solution. A film forms, and it pulls the sliding wire inward. The film has **two surfaces** (front and back), and each pulls along the whole length $L$ of the wire, so the force on the wire is

$$F = 2TL.$$

**Typical values** near room temperature:

| Liquid | $T$ (N/m) |
|---|---|
| Water | about $0.072$ |
| Soap solution | about $0.025$ to $0.03$ |
| Mercury | about $0.4$ to $0.5$ |

**What changes $T$.**

- **Temperature:** surface tension **decreases** as the temperature rises (the molecules' greater kinetic energy weakens the effect of cohesion), and vanishes at the critical temperature. Hot water cleans better partly for this reason.
- **Impurities:** soap and detergent molecules gather at the surface and **lower** $T$ sharply, so water spreads into fabric and dirt. A highly soluble salt such as common salt slightly **raises** the surface tension of water.`,
      },
      {
        kind: "concept",
        id: "surface-energy",
        title: "Surface energy",
        markdown: md`Go back to the frame with the sliding wire. To pull the wire outward slowly through a small distance $\Delta x$, you must apply a force $2TL$, so you do work

$$W = 2TL\,\Delta x.$$

The film's area has grown by $L\,\Delta x$ on **each** of its two surfaces, so the total new surface area is $\Delta A = 2L\,\Delta x$. Hence

$$W = T\,\Delta A.$$

The work done per unit area of new surface (at constant temperature) is the **surface energy** per unit area, and it is numerically equal to the surface tension:

$$\text{surface energy per unit area} = T, \qquad 1\ \text{N/m} = 1\ \text{J/m}^2.$$

**Counting surfaces is the whole game.**

| Object | Surfaces | Surface area |
|---|---|---|
| Liquid drop of radius $r$ | one (outside) | $4\pi r^2$ |
| Soap bubble of radius $r$ | two (inside and outside of the thin film) | $2 \times 4\pi r^2 = 8\pi r^2$ |
| Air bubble of radius $r$ inside a liquid | one | $4\pi r^2$ |
| Film on a frame of area $S$ | two | $2S$ |

So the work done in blowing a soap bubble of radius $r$ (starting from a negligible film) is $W = 8\pi r^2 T$, and enlarging it from radius $r_1$ to $r_2$ needs $W = 8\pi T(r_2^2 - r_1^2)$.`,
      },
      {
        kind: "example",
        id: "example-soap-bubble",
        title: "Worked example: blowing a soap bubble",
        problem: md`Find the work done in blowing a soap bubble of radius $3.0\ \text{cm}$, if the surface tension of the soap solution is $0.025\ \text{N/m}$. How would the answer change for a drop of the same solution of the same radius?`,
        solution: md`The bubble's thin film has two surfaces, each of area $4\pi r^2$:

$$\Delta A = 2 \times 4\pi r^2 = 8\pi (0.030)^2 = 2.26 \times 10^{-2}\ \text{m}^2.$$

$$W = T\,\Delta A = 0.025 \times 2.26 \times 10^{-2} \approx 5.7 \times 10^{-4}\ \text{J} = 0.57\ \text{mJ}.$$

A drop has only one surface, so the surface energy of a drop of the same radius is half as much, about $0.28\ \text{mJ}$. (Bubbles in a liquid also have one surface.)`,
      },
      {
        kind: "concept",
        id: "splitting-and-merging",
        title: "Splitting and merging drops",
        markdown: md`**Splitting.** A drop of radius $R$ is broken into $n$ identical droplets of radius $r$. The volume is unchanged:

$$\tfrac43 \pi R^3 = n \cdot \tfrac43 \pi r^3 \quad\Rightarrow\quad r = \frac{R}{n^{1/3}}.$$

The total surface area becomes

$$n \cdot 4\pi r^2 = n \cdot 4\pi \frac{R^2}{n^{2/3}} = 4\pi R^2\, n^{1/3},$$

larger than the original $4\pi R^2$ by a factor $n^{1/3}$. The work needed (at constant temperature) is

$$W = T\,\Delta A = 4\pi R^2 T\left(n^{1/3} - 1\right).$$

This is why spraying a liquid into a fine mist takes energy: the many tiny droplets have far more surface than one drop.

**Merging.** When $n$ droplets of radius $r$ coalesce into one drop of radius $R = n^{1/3} r$, the area **decreases**, and energy

$$E = 4\pi T\left(n r^2 - R^2\right)$$

is **released**, mostly as heat. If all of it heats the drop (mass $\tfrac43 \pi R^3 \rho$, specific heat $s$), the temperature rises by

$$\Delta\theta = \frac{3T}{\rho s}\left(\frac{1}{r} - \frac{1}{R}\right).$$

For ordinary raindrops this is a tiny fraction of a kelvin.`,
      },
      {
        kind: "example",
        id: "example-spray",
        title: "Worked example: making a mist",
        problem: md`A water drop of radius $2.0\ \text{mm}$ is sprayed into $1000$ identical droplets. Taking the surface tension of water as $0.072\ \text{N/m}$, find the radius of each droplet and the work done, assuming the temperature stays constant.`,
        solution: md`**Radius:** $r = \dfrac{R}{n^{1/3}} = \dfrac{2.0\ \text{mm}}{10} = 0.20\ \text{mm}$.

**Work:** with $n^{1/3} = 10$,

$$W = 4\pi R^2 T\left(n^{1/3} - 1\right) = 4\pi (2.0 \times 10^{-3})^2 \times 0.072 \times 9 \approx 3.3 \times 10^{-5}\ \text{J}.$$

Check by areas: before, $4\pi R^2 = 5.03 \times 10^{-5}\ \text{m}^2$; after, ten times that, $5.03 \times 10^{-4}\ \text{m}^2$. The increase, $4.52 \times 10^{-4}\ \text{m}^2$, times $T$ gives $3.3 \times 10^{-5}\ \text{J}$.`,
      },
      {
        kind: "check",
        id: "check-units",
        title: "Quick check",
        prompt: md`The SI unit of surface tension, $\text{N/m}$, is equivalent to:`,
        options: [
          { id: "A", text: md`$\text{J/m}^2$` },
          { id: "B", text: md`$\text{N/m}^2$` },
          { id: "C", text: md`$\text{J/m}$` },
          { id: "D", text: md`$\text{J m}^2$` },
        ],
        correctOptionId: "A",
        explanation: md`$\text{N/m} = \dfrac{\text{N m}}{\text{m}^2} = \text{J/m}^2$. This is no coincidence: surface tension is also the surface energy per unit area, $T = W/\Delta A$. $\text{N/m}^2$ is the unit of pressure, a different quantity.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Surface molecules feel a net inward pull, so a surface has extra energy and liquids minimise their surface area; small drops are spherical.
- **Surface tension** $T = F/L$ (N/m), tangent to the surface and perpendicular to the line; independent of area; decreases with temperature; lowered by detergents.
- **Surface energy** per unit area $= T$ (J/m²): $W = T\,\Delta A$ at constant temperature.
- **Count surfaces:** drop and air bubble in a liquid have one; a soap bubble or a film on a frame has two. Film on a wire: $F = 2TL$; soap bubble: $W = 8\pi r^2 T$.
- **Splitting** a drop into $n$ droplets: $r = R/n^{1/3}$ and $W = 4\pi R^2 T(n^{1/3} - 1)$. **Merging** releases $4\pi T(nr^2 - R^2)$.`,
      },
    ],
  },
  notes: md`## Surface energy and surface tension

### Molecular picture
Cohesive forces act over a few molecular diameters. An interior molecule feels no net force; a surface molecule feels a net **inward** pull. Surface molecules therefore have extra potential energy, and liquids minimise their surface area (drops are spherical).

### Surface tension
$$T = \frac{F}{L}$$
- Force per unit length across any line in the surface, tangent to the surface and perpendicular to the line.
- Unit N/m; dimensions $[\text{M T}^{-2}]$.
- Independent of the area of the surface.
- Decreases as temperature rises (zero at the critical temperature).
- Lowered by soap and detergents; slightly raised by highly soluble salts.
- Water about $0.072\ \text{N/m}$ at room temperature.

### Surface energy
$$W = T\,\Delta A \qquad (\text{isothermal})$$
Surface energy per unit area equals $T$; $1\ \text{N/m} = 1\ \text{J/m}^2$.

### Counting surfaces
| Object | Area to use |
|---|---|
| Drop, radius $r$ | $4\pi r^2$ |
| Air bubble in liquid | $4\pi r^2$ |
| Soap bubble | $8\pi r^2$ |
| Film on frame of area $S$ | $2S$ |

- Force of a film on a sliding wire of length $L$: $F = 2TL$.
- Ring of radius $r$ pulled out of a liquid: surface force $2(2\pi r)T$ (inner and outer edges).
- Blowing a soap bubble to radius $r$: $W = 8\pi r^2 T$; from $r_1$ to $r_2$: $8\pi T(r_2^2 - r_1^2)$.

### Splitting and merging
- Volume conserved: $R^3 = n r^3$.
- Splitting $R \to n$ droplets: $W = 4\pi R^2 T(n^{1/3} - 1)$ (work needed).
- Merging $n$ droplets into one: energy released $4\pi T(n r^2 - R^2)$; temperature rise $\Delta\theta = \dfrac{3T}{\rho s}\left(\dfrac1r - \dfrac1R\right)$.

### Common mistakes
- Forgetting the second surface of a film or soap bubble.
- Using $n$ instead of $n^{1/3}$ for the area factor when a drop splits.
- Mixing cm and m in $L$ or $r$.
- Thinking that splitting releases energy (it absorbs it) or that merging absorbs it (it releases it).`,
  practice: [
    {
      key: "mechanical-properties-of-fluids-surface-tension-p1",
      subtopic: "surface-tension-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A soap film is formed on a rectangular wire frame, one side of which is a light wire of length $5.0\ \text{cm}$ that can slide freely. The surface tension of the soap solution is $0.030\ \text{N/m}$. Neglecting gravity, what force must be applied to the sliding wire to keep it in equilibrium?`,
      options: [
        { id: "A", text: md`$1.5 \times 10^{-3}\ \text{N}$` },
        { id: "B", text: md`$3.0 \times 10^{-3}\ \text{N}$` },
        { id: "C", text: md`$0.30\ \text{N}$` },
        { id: "D", text: md`$0.15\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        "How many surfaces does a soap film have?",
        md`$F = 2TL$ with $L$ in metres.`,
      ],
      solution: md`The film has two surfaces, each pulling along the whole length of the wire:

$$F = 2TL = 2 \times 0.030 \times 0.050 = 3.0 \times 10^{-3}\ \text{N}.$$`,
      commonMistakes: [
        md`Counting only one surface: $TL = 1.5 \times 10^{-3}\ \text{N}$.`,
        md`Leaving $L$ in centimetres, which gives $0.30\ \text{N}$ (or $0.15\ \text{N}$ with one surface).`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-surface-tension-p2",
      subtopic: "molecular-picture",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which one of the following statements about the surface tension of a liquid is correct?`,
      options: [
        { id: "A", text: "Adding detergent to water increases its surface tension." },
        { id: "B", text: "The surface tension of a liquid generally decreases as its temperature rises." },
        { id: "C", text: "The surface tension of a liquid increases when the area of its surface is increased." },
        { id: "D", text: "Surface tension has the same SI unit as pressure." },
      ],
      correct: "B",
      hints: [
        "Think about what happens to the effect of cohesive forces when the molecules move faster.",
        "When a liquid surface is stretched, do the surface molecules move further apart, or do new molecules come up from inside?",
      ],
      solution: md`- **A — false.** Detergent molecules collect at the surface and **lower** the surface tension.
- **B — true.** As temperature rises, the molecules' kinetic energy increases and cohesion is less effective, so $T$ falls (reaching zero at the critical temperature).
- **C — false.** When a liquid surface is enlarged, molecules from the interior move into it; the surface is not stretched like rubber, so $T$ does not depend on the area.
- **D — false.** Surface tension is in $\text{N/m}$ (equivalently $\text{J/m}^2$); pressure is in $\text{N/m}^2$.`,
      commonMistakes: [
        "Picturing the surface as a rubber sheet whose tension grows as it is stretched.",
        "Confusing N/m with N/m².",
      ],
    },
    {
      key: "mechanical-properties-of-fluids-surface-tension-p3",
      subtopic: "surface-tension-force",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 38.1,
      tolerance: 0.2,
      unit: "mN",
      stem: md`A thin circular wire ring of radius $2.0\ \text{cm}$ and mass $2.0\ \text{g}$ rests horizontally on the surface of water, whose surface tension is $0.072\ \text{N/m}$. It is pulled vertically upward. Just before it breaks free, the water surface pulls vertically downward on both the inner and the outer edge of the ring. Taking $g = 10\ \text{m/s}^2$, find the upward force needed just to detach the ring, in mN, correct to one decimal place.`,
      hints: [
        md`The surface acts along two circles, each of circumference $2\pi r$ (the wire is thin).`,
        md`$F = mg + 2(2\pi r)T$. Remember $2.0\ \text{g} = 2.0 \times 10^{-3}\ \text{kg}$.`,
      ],
      solution: md`**Weight:** $mg = 2.0 \times 10^{-3} \times 10 = 0.020\ \text{N}$.

**Surface-tension force:** two edges, each of length $2\pi r$:

$$F_s = 2 \times 2\pi r \times T = 4\pi \times 0.020 \times 0.072 = 0.0181\ \text{N}.$$

**Total:**

$$F = mg + F_s = 0.0200 + 0.0181 = 0.0381\ \text{N} \approx 38.1\ \text{mN}.$$

This is the principle of the ring method for measuring surface tension.`,
      commonMistakes: [
        md`Counting only one edge, which gives $29.0\ \text{mN}$.`,
        md`Forgetting the weight of the ring, which gives $18.1\ \text{mN}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-surface-tension-p4",
      subtopic: "drop-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`A water drop of radius $1.0\ \text{mm}$ is broken up isothermally into $125$ identical droplets. The surface tension of water is $0.072\ \text{N/m}$. The work required is closest to:`,
      options: [
        { id: "A", text: md`$3.6 \times 10^{-6}\ \text{J}$` },
        { id: "B", text: md`$4.5 \times 10^{-6}\ \text{J}$` },
        { id: "C", text: md`$1.1 \times 10^{-4}\ \text{J}$` },
        { id: "D", text: md`$7.2 \times 10^{-6}\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`Volume is conserved: $R^3 = 125\,r^3$, so $r = R/5$.`,
        md`The new total area is $125 \times 4\pi r^2 = 5 \times 4\pi R^2$. The work is $T$ times the **increase** in area.`,
      ],
      solution: md`With $n = 125$, $n^{1/3} = 5$ and $r = R/5$. The total area grows from $4\pi R^2$ to $5 \times 4\pi R^2$, an increase of $4 \times 4\pi R^2$. So

$$W = 4\pi R^2 T\left(n^{1/3} - 1\right) = 4\pi (1.0 \times 10^{-3})^2 \times 0.072 \times 4 \approx 3.6 \times 10^{-6}\ \text{J}.$$`,
      commonMistakes: [
        md`Using the final area instead of the increase in area ($n^{1/3}$ instead of $n^{1/3} - 1$), which gives $4.5 \times 10^{-6}\ \text{J}$.`,
        md`Taking the area factor as $n - 1 = 124$, which gives $1.1 \times 10^{-4}\ \text{J}$.`,
        md`Counting two surfaces, as for a soap bubble, which gives $7.2 \times 10^{-6}\ \text{J}$.`,
      ],
    },
    {
      key: "mechanical-properties-of-fluids-surface-tension-p5",
      subtopic: "drop-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "numerical",
      answer: 43.4,
      tolerance: 0.2,
      unit: "μJ",
      stem: md`Sixty-four identical water droplets, each of radius $1.0\ \text{mm}$, coalesce into a single drop at constant temperature. The surface tension of water is $0.072\ \text{N/m}$. Find the surface energy released, in microjoules, to one decimal place.`,
      hints: [
        md`Volume is conserved: $R^3 = 64\,r^3$, so $R = 4r = 4.0\ \text{mm}$.`,
        md`Energy released $= T \times (\text{area before} - \text{area after}) = 4\pi T\,(64 r^2 - R^2)$.`,
      ],
      solution: md`**Radius of the big drop:** $R = 64^{1/3} r = 4 \times 1.0\ \text{mm} = 4.0\ \text{mm}$.

**Areas:** before, $64 \times 4\pi r^2 = 4\pi \times 64 \times 10^{-6}\ \text{m}^2$; after, $4\pi R^2 = 4\pi \times 16 \times 10^{-6}\ \text{m}^2$.

**Energy released:**

$$E = 4\pi T\,(64 r^2 - R^2) = 4\pi \times 0.072 \times 48 \times 10^{-6} \approx 4.34 \times 10^{-5}\ \text{J} \approx 43.4\ \mu\text{J}.$$

The area falls to a quarter of its original value, so three quarters of the original surface energy is released, mostly as heat.`,
      commonMistakes: [
        "Assuming the radius of the big drop is 64 times the droplet radius (adding radii instead of volumes).",
        md`Reporting the surface energy of the final drop ($14\ \mu\text{J}$) instead of the energy released.`,
      ],
    },
  ],
};
