import { md, type TopicContent } from "../../../types";

export const hookesLaw: TopicContent = {
  slug: "hookes-law",
  name: "Hooke's law",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Hooke's Law",
    jee_advanced: "Hooke's law",
  },
  prerequisites: ["elastic-behaviour-stress-strain"],
  subtopics: [
    { slug: "statement", name: "Statement and range of Hooke's law" },
    { slug: "wire-as-spring", name: "A stretched wire as a spring" },
    { slug: "combinations", name: "Wires in series and in parallel" },
    { slug: "elastic-energy", name: "Elastic potential energy" },
  ],
  objectives: [
    "State Hooke's law in its stress-strain form and identify the range over which it holds.",
    "Model a stretched wire as a spring of force constant k = YA/L, and combine wires in series and in parallel.",
    "Derive the work done in stretching a wire, U = ½FΔL, and the energy density ½ × stress × strain.",
    "Calculate the elastic energy stored, and the extension produced when a load is released suddenly rather than lowered gently.",
  ],
  misconceptions: [
    "Applying Hooke's law all the way to the breaking point: it holds only up to the proportional limit.",
    "Writing the stored energy as FΔL instead of ½FΔL: the force grows from zero to F as the wire stretches, so the average force is F/2.",
    "Thinking the force constant k of a wire is a property of the material alone: k = YA/L depends on the wire's dimensions, while the modulus Y does not.",
    "Assuming a load released suddenly produces the same maximum extension as one lowered gently: released suddenly, it overshoots to twice the equilibrium extension.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{stress} = E \times \text{strain}`, description: "Hooke's law, valid up to the proportional limit; E is the modulus of elasticity for that kind of stress" },
    { latex: String.raw`F = k\,\Delta L,\qquad k = \frac{YA}{L}`, description: "A wire of length L and area A behaves as a spring of force constant k" },
    { latex: String.raw`\frac{1}{k_{\text{s}}} = \frac{1}{k_1} + \frac{1}{k_2},\qquad k_{\text{p}} = k_1 + k_2`, description: "Wires (springs) joined end to end, and side by side sharing the load with equal extension" },
    { latex: String.raw`U = \tfrac12 F\,\Delta L = \tfrac12 k\,\Delta L^2 = \frac{F^2 L}{2AY}`, description: "Elastic potential energy stored in a stretched wire" },
    { latex: String.raw`u = \tfrac12\,\text{stress} \times \text{strain} = \frac{\text{stress}^2}{2Y} = \tfrac12 Y\,\text{strain}^2`, description: "Elastic energy stored per unit volume" },
  ],
  lesson: {
    title: "Hooke's Law",
    overview: md`For small deformations, solids behave like springs: double the force and you double the stretch. This simple proportionality, discovered by Robert Hooke in the 1670s, is the foundation of every elastic modulus in this chapter. In this lesson you will state Hooke's law carefully, see that a loaded wire is just a very stiff spring, combine wires the way you combine springs, and calculate the energy a stretched wire stores, including why a load dropped onto a wire stretches it twice as far as one lowered gently.`,
    sections: [
      {
        kind: "concept",
        id: "statement",
        title: "Stress is proportional to strain",
        markdown: md`**Hooke's law:** for small deformations, the stress in a body is proportional to the strain it produces.

$$\text{stress} = E \times \text{strain}.$$

The constant of proportionality $E$ is called the **modulus of elasticity**. Because strain is dimensionless, $E$ has the same unit as stress, the pascal. Each kind of stress has its own modulus:

| Stress and strain | Modulus | Topic |
|---|---|---|
| tensile or compressive, $\Delta L/L$ | Young's modulus $Y$ | next topic |
| hydraulic, $\Delta V/V$ | bulk modulus $B$ | later topic |
| shearing, $\theta$ | modulus of rigidity $G$ | later topic |

**Range of validity.** Hooke's law is the straight part OA of the stress-strain curve and holds only up to the **proportional limit**. Beyond it the curve bends, and the ratio stress/strain is no longer constant.

**Why it works.** Near its equilibrium separation, the force between two atoms is (to a good approximation) proportional to the small change in separation, just as for a spring. A wire is a huge number of such atomic springs in series and in parallel, so its overall response is linear too, provided the atoms are not pulled far from equilibrium.

A modulus is a property of the **material** at a given temperature. A thick steel rod and a thin steel wire have the same modulus; the rod simply has a smaller stress for the same force.`,
      },
      {
        kind: "concept",
        id: "wire-as-spring",
        title: "A stretched wire is a stiff spring",
        markdown: md`For a wire of natural length $L$ and cross-section $A$ under tension $F$, Hooke's law with Young's modulus $Y$ reads

$$\frac{F}{A} = Y\,\frac{\Delta L}{L} \quad\Rightarrow\quad F = \left(\frac{YA}{L}\right)\Delta L = k\,\Delta L.$$

So the wire obeys $F = k\,\Delta L$ with force constant

$$k = \frac{YA}{L}.$$

A wire is stiffer if it is thicker ($k \propto A$) or shorter ($k \propto 1/L$). For a steel wire ($Y = 2.0 \times 10^{11}\ \text{Pa}$) $2.0\ \text{m}$ long with $A = 1.0\ \text{mm}^2$,

$$k = \frac{(2.0 \times 10^{11})(1.0 \times 10^{-6})}{2.0} = 1.0 \times 10^{5}\ \text{N/m},$$

so a $10\ \text{kg}$ load ($100\ \text{N}$ with $g = 10\ \text{m/s}^2$) stretches it by only $1.0\ \text{mm}$.

**Combinations.** Because wires behave as springs, they combine like springs.

- **In series** (joined end to end, same tension, extensions add): $\dfrac{1}{k_{\text{s}}} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$.
- **In parallel** (side by side, same extension, tensions add): $k_{\text{p}} = k_1 + k_2$.

Two useful consequences: cutting a wire in half doubles its $k$; folding a wire in half (two strands of length $L/2$ side by side) makes $k$ four times larger, so the same load produces a quarter of the extension.`,
      },
      {
        kind: "concept",
        id: "elastic-energy",
        title: "Energy stored in a stretched wire",
        markdown: md`To stretch a wire slowly, you must apply a force equal to its tension, $F = kx$, at each extension $x$. The work done in stretching it from $0$ to $\Delta L$ is

$$W = \int_0^{\Delta L} kx\,dx = \tfrac12 k\,\Delta L^2.$$

Since the final force is $F = k\,\Delta L$, this is

$$U = \tfrac12 F\,\Delta L = \tfrac12 k\,\Delta L^2 = \frac{F^2 L}{2AY}.$$

The factor $\tfrac12$ appears because the force rises steadily from $0$ to $F$: on the $F$ vs $\Delta L$ graph, the work is the area of a triangle, not a rectangle. This work is stored as **elastic potential energy** and is returned when the wire contracts (within the elastic limit).

**Energy per unit volume.** Divide by the volume $AL$:

$$u = \frac{U}{AL} = \frac12 \cdot \frac{F}{A} \cdot \frac{\Delta L}{L} = \tfrac12\,\text{stress} \times \text{strain}.$$

Using stress $= Y \times$ strain, this can also be written $\dfrac{\text{stress}^2}{2Y}$ or $\tfrac12 Y\,\text{strain}^2$. The units check: $\text{Pa} = \text{N/m}^2 = \text{J/m}^3$.

Notice what the forms tell you. For a **given stress**, a material with a smaller $Y$ stores more energy per unit volume, which is why rubber in a catapult (a gulel) stores far more energy than a steel rod would at the same stress.`,
        plot: {
          title: "Force-extension graph of a wire with k = 1.0 × 10⁵ N/m",
          xLabel: "extension (mm)",
          yLabel: "tension (N)",
          xDomain: [0, 1.2],
          yDomain: [0, 120],
          series: [{ label: "F = k ΔL", expr: "100 * x" }],
          annotations: [
            { x: 1, y: 100, text: "F = 100 N at ΔL = 1.0 mm" },
            { x: 0.7, y: 25, text: "area = ½FΔL = 0.05 J" },
          ],
        },
      },
      {
        kind: "example",
        id: "example-energy-in-a-wire",
        title: "Worked example: energy stored in a loaded wire",
        problem: md`A steel wire ($Y = 2.0 \times 10^{11}\ \text{Pa}$) of length $2.0\ \text{m}$ and cross-sectional area $1.0\ \text{mm}^2$ carries a $10\ \text{kg}$ load. Taking $g = 10\ \text{m/s}^2$, find (a) the extension, (b) the elastic energy stored and (c) the energy stored per unit volume, computed two ways.`,
        solution: md`**(a)** $F = 10 \times 10 = 100\ \text{N}$ and $A = 1.0 \times 10^{-6}\ \text{m}^2$:

$$\Delta L = \frac{FL}{AY} = \frac{100 \times 2.0}{(1.0 \times 10^{-6})(2.0 \times 10^{11})} = 1.0 \times 10^{-3}\ \text{m} = 1.0\ \text{mm}.$$

**(b)**

$$U = \tfrac12 F\,\Delta L = \tfrac12 \times 100 \times 1.0 \times 10^{-3} = 0.050\ \text{J}.$$

**(c)** From the total: the volume is $AL = 2.0 \times 10^{-6}\ \text{m}^3$, so

$$u = \frac{0.050}{2.0 \times 10^{-6}} = 2.5 \times 10^{4}\ \text{J/m}^3.$$

From stress and strain: stress $= 100 / (1.0 \times 10^{-6}) = 1.0 \times 10^{8}\ \text{Pa}$ and strain $= 1.0 \times 10^{-3}/2.0 = 5.0 \times 10^{-4}$, so

$$u = \tfrac12 (1.0 \times 10^{8})(5.0 \times 10^{-4}) = 2.5 \times 10^{4}\ \text{J/m}^3. \checkmark$$`,
      },
      {
        kind: "example",
        id: "example-gentle-vs-sudden",
        title: "Worked example: lowered gently or released suddenly",
        problem: md`A $5.0\ \text{kg}$ load is hung from the wire of the previous example ($k = 1.0 \times 10^{5}\ \text{N/m}$). Take $g = 10\ \text{m/s}^2$.

(a) The load is lowered gently by hand until it hangs at rest. Find the extension, the elastic energy stored and the gravitational potential energy lost by the load.

(b) Instead, the load is attached to the unstretched wire and released from rest. Find the maximum extension.`,
        solution: md`**(a) Gentle lowering.** At equilibrium, $kx_0 = mg$:

$$x_0 = \frac{mg}{k} = \frac{50}{1.0 \times 10^{5}} = 5.0 \times 10^{-4}\ \text{m} = 0.50\ \text{mm}.$$

Elastic energy stored: $\tfrac12 k x_0^2 = \tfrac12 (1.0 \times 10^{5})(5.0 \times 10^{-4})^2 = 0.0125\ \text{J}$.

Gravitational energy lost: $mgx_0 = 50 \times 5.0 \times 10^{-4} = 0.025\ \text{J}$.

Only **half** of the gravitational energy is stored in the wire. The other half is absorbed by the hand, which pushed up on the load all the way down.

**(b) Sudden release.** Nothing else does work, so at the lowest point (where the load is momentarily at rest) all the gravitational energy lost is stored in the wire:

$$mg\,x_{\max} = \tfrac12 k x_{\max}^2 \quad\Rightarrow\quad x_{\max} = \frac{2mg}{k} = 1.0\ \text{mm}.$$

The extension overshoots to **twice** the equilibrium value, and so does the stress. The load then oscillates about $x_0 = 0.50\ \text{mm}$ until internal friction damps the motion. This is why a load jerked onto a cable can snap it even when the same load hung gently is safe.`,
      },
      {
        kind: "check",
        id: "check-tripled-load",
        title: "Quick check",
        prompt: md`A wire obeys Hooke's law. The load on it is tripled, staying within the proportional limit. The elastic energy stored in the wire becomes:`,
        options: [
          { id: "A", text: "3 times as large" },
          { id: "B", text: "9 times as large" },
          { id: "C", text: "6 times as large" },
          { id: "D", text: md`$\sqrt{3}$ times as large` },
        ],
        correctOptionId: "B",
        explanation: md`Tripling the load triples the extension ($\Delta L \propto F$). The energy $U = \tfrac12 F\,\Delta L$ contains both, so it grows by $3 \times 3 = 9$. Equivalently, $U = F^2 L / (2AY) \propto F^2$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Hooke's law:** stress $= E \times$ strain, up to the proportional limit. $E$ (unit Pa) is a property of the material: $Y$, $B$ or $G$ according to the type of stress.
- A wire is a spring: $F = k\,\Delta L$ with $k = YA/L$. Series: $1/k = 1/k_1 + 1/k_2$; parallel: $k = k_1 + k_2$.
- Stored energy: $U = \tfrac12 F\,\Delta L = \tfrac12 k\,\Delta L^2 = F^2L/(2AY)$, the area under the force-extension graph.
- Energy density: $u = \tfrac12\,\text{stress} \times \text{strain} = \text{stress}^2/(2Y)$.
- Gently lowered load: only half the gravitational energy lost is stored. Suddenly released load: maximum extension (and stress) is twice the equilibrium value.`,
      },
    ],
  },
  notes: md`## Hooke's law

### Statement
Within the proportional limit, stress is proportional to strain:
$$\text{stress} = E \times \text{strain}$$
$E$ is the modulus of elasticity (Pa). Longitudinal: Young's modulus $Y$; volume: bulk modulus $B$; shear: modulus of rigidity $G$. A modulus depends on the material (and temperature), not on the size or shape of the body.

### Wire as a spring
$$F = \frac{YA}{L}\,\Delta L = k\,\Delta L, \qquad k = \frac{YA}{L}$$
- $k \propto A$ and $k \propto 1/L$.
- Series (same tension): $\dfrac{1}{k} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$. Parallel (same extension): $k = k_1 + k_2$.
- Cut a wire in half: $k$ doubles. Fold it in half: $k$ becomes $4k$.
- Two wires of equal length holding a horizontal rod share the load in proportion to their $YA$.

### Elastic potential energy
$$U = \tfrac12 F\,\Delta L = \tfrac12 k\,\Delta L^2 = \frac{F^2L}{2AY}$$
This is the area under the $F$ vs $\Delta L$ graph (a triangle).

Energy per unit volume:
$$u = \tfrac12\,\text{stress} \times \text{strain} = \frac{\text{stress}^2}{2Y} = \tfrac12 Y\,\text{strain}^2$$

Scaling: same load, $U \propto L/A$; stretching from $x$ to $2x$ needs three times the work of stretching from $0$ to $x$.

### Gentle versus sudden loading
| | Gently lowered | Released from rest at natural length |
|---|---|---|
| Extension | $x_0 = mg/k$ (final) | $x_{\max} = 2mg/k$ (momentary) |
| Max stress | $mg/A$ | $2mg/A$ |
| Energy | half of $mgx_0$ stored, half to the hand | all of $mgx_{\max}$ stored at the lowest point |

### Common mistakes
- Using $F\,\Delta L$ instead of $\tfrac12 F\,\Delta L$.
- Using Hooke's law beyond the proportional limit.
- Treating $k$ as a material constant.
- Forgetting to convert $\text{mm}^2$ to $\text{m}^2$ ($1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$).`,
  practice: [
    {
      key: "mechanical-properties-of-solids-hooke-p1",
      subtopic: "statement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A steel wire is loaded well within its proportional limit. If the load is doubled (still within the limit), which of the following happens?`,
      options: [
        { id: "A", text: "The stress doubles but the strain stays the same." },
        { id: "B", text: "Both the stress and the strain double, and Young's modulus is unchanged." },
        { id: "C", text: "Both the stress and the strain double, so Young's modulus doubles." },
        { id: "D", text: "The strain doubles but the stress stays the same, because the area is unchanged." },
      ],
      correct: "B",
      hints: [
        "Stress depends on the load and the area. What does Hooke's law say about strain?",
        "Is Young's modulus a property of the material or of the loading?",
      ],
      solution: md`Stress $= F/A$ doubles because $F$ doubles. By Hooke's law, strain $=$ stress$/Y$, so the strain doubles too. Their ratio, Young's modulus, is a property of steel and stays the same. Option B.`,
      commonMistakes: [
        "Thinking the modulus changes with the load: it is the constant ratio of stress to strain.",
        "Confusing the area (unchanged) with the stress (force per area, which does change).",
      ],
    },
    {
      key: "mechanical-properties-of-solids-hooke-p2",
      subtopic: "wire-as-spring",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A metal wire obeying Hooke's law is $2.0020\ \text{m}$ long when the tension in it is $20\ \text{N}$ and $2.0030\ \text{m}$ long when the tension is $30\ \text{N}$. What is its natural (unstretched) length?`,
      options: [
        { id: "A", text: md`$2.0000\ \text{m}$` },
        { id: "B", text: md`$2.0010\ \text{m}$` },
        { id: "C", text: md`$2.0025\ \text{m}$` },
        { id: "D", text: md`$1.9990\ \text{m}$` },
      ],
      correct: "A",
      hints: [
        md`Write $L = L_0 + F/k$ for each reading: two equations in $L_0$ and $k$.`,
        md`An extra $10\ \text{N}$ adds $1.0\ \text{mm}$. How much does the full $20\ \text{N}$ add?`,
      ],
      solution: md`By Hooke's law, $L = L_0 + F/k$:

$$2.0020 = L_0 + \frac{20}{k}, \qquad 2.0030 = L_0 + \frac{30}{k}.$$

Subtracting, $10/k = 0.0010\ \text{m}$, so $k = 1.0 \times 10^{4}\ \text{N/m}$ and the extension at $20\ \text{N}$ is $20/k = 0.0020\ \text{m}$. Hence

$$L_0 = 2.0020 - 0.0020 = 2.0000\ \text{m}.$$

In general, $L_0 = \dfrac{F_2 L_1 - F_1 L_2}{F_2 - F_1} = \dfrac{30(2.0020) - 20(2.0030)}{10} = 2.0000\ \text{m}$.`,
      commonMistakes: [
        "Subtracting only one 1 mm step from the 20 N reading (2.0010 m).",
        "Averaging the two readings (2.0025 m), which is the length at 25 N, not at zero tension.",
      ],
    },
    {
      key: "mechanical-properties-of-solids-hooke-p3",
      subtopic: "combinations",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 4,
      stem: md`Two wires of the same material and the same length, with diameters in the ratio $1 : 2$, are joined end to end and hung vertically with a load at the bottom. Neglecting the weights of the wires, find the ratio of the elastic energy stored in the thinner wire to that stored in the thicker wire.`,
      hints: [
        "Joined end to end, both wires carry the same tension.",
        md`With the same $F$, $L$ and $Y$, the energy $U = \dfrac{F^2 L}{2AY}$ is proportional to $1/A$.`,
      ],
      solution: md`In series, both wires carry the same tension $F$. For each,

$$U = \frac{F^2 L}{2AY} \propto \frac{1}{A} \propto \frac{1}{d^2}.$$

$$\frac{U_{\text{thin}}}{U_{\text{thick}}} = \frac{d_{\text{thick}}^2}{d_{\text{thin}}^2} = \frac{4}{1} = 4.$$

The thinner wire stretches four times as much under the same force, so it stores four times the energy.`,
      commonMistakes: [
        md`Using $U = \tfrac12 k\,\Delta L^2$ and assuming equal extensions; in series the forces, not the extensions, are equal.`,
        "Taking the area proportional to the diameter and answering 2.",
      ],
    },
    {
      key: "mechanical-properties-of-solids-hooke-p4",
      subtopic: "elastic-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      answer: 8,
      unit: "× 10⁷ Pa",
      stem: md`A $2.0\ \text{kg}$ block is attached to the lower end of a vertical steel wire of length $2.0\ \text{m}$ and cross-sectional area $0.50\ \text{mm}^2$ ($Y = 2.0 \times 10^{11}\ \text{Pa}$) while the wire is unstretched, and is then released from rest. Taking $g = 10\ \text{m/s}^2$ and neglecting the mass of the wire, find the maximum tensile stress in the wire during the motion, in units of $10^{7}\ \text{Pa}$.`,
      hints: [
        "At the lowest point the block is momentarily at rest. Apply energy conservation between release and that point.",
        md`$mg\,x_{\max} = \tfrac12 k x_{\max}^2$ gives $x_{\max} = 2mg/k$. The tension there is $k x_{\max}$.`,
      ],
      solution: md`The force constant is

$$k = \frac{YA}{L} = \frac{(2.0 \times 10^{11})(0.50 \times 10^{-6})}{2.0} = 5.0 \times 10^{4}\ \text{N/m}.$$

Energy conservation from release to the lowest point (speed zero at both):

$$mg\,x_{\max} = \tfrac12 k x_{\max}^2 \quad\Rightarrow\quad x_{\max} = \frac{2mg}{k} = \frac{40}{5.0 \times 10^{4}} = 8.0 \times 10^{-4}\ \text{m}.$$

The tension at that instant is $k x_{\max} = 2mg = 40\ \text{N}$, so the maximum stress is

$$\sigma_{\max} = \frac{2mg}{A} = \frac{40}{0.50 \times 10^{-6}} = 8.0 \times 10^{7}\ \text{Pa}.$$

The answer is $8$. Note that $Y$ and $L$ cancel: a suddenly released load always produces twice the static stress.`,
      commonMistakes: [
        md`Using the equilibrium tension $mg$ and answering $4$: the block overshoots its equilibrium position.`,
        md`Forgetting that $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.`,
      ],
    },
    {
      key: "mechanical-properties-of-solids-hooke-p5",
      subtopic: "elastic-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A steel wire of length $4.0\ \text{m}$ ($Y = 2.0 \times 10^{11}\ \text{Pa}$) is stretched by $1.2\ \text{mm}$. What is the elastic energy stored per unit volume of the wire?`,
      options: [
        { id: "A", text: md`$9.0 \times 10^{3}\ \text{J/m}^3$` },
        { id: "B", text: md`$1.8 \times 10^{4}\ \text{J/m}^3$` },
        { id: "C", text: md`$9.0 \times 10^{9}\ \text{J/m}^3$` },
        { id: "D", text: md`$3.0 \times 10^{7}\ \text{J/m}^3$` },
      ],
      correct: "A",
      hints: [
        "Find the strain first, being careful with units, then use Hooke's law for the stress.",
        md`$u = \tfrac12\,\text{stress} \times \text{strain} = \tfrac12 Y\,\text{strain}^2$.`,
      ],
      solution: md`Strain: $\dfrac{\Delta L}{L} = \dfrac{1.2 \times 10^{-3}}{4.0} = 3.0 \times 10^{-4}$.

Stress: $Y \times \text{strain} = (2.0 \times 10^{11})(3.0 \times 10^{-4}) = 6.0 \times 10^{7}\ \text{Pa}$.

$$u = \tfrac12 (6.0 \times 10^{7})(3.0 \times 10^{-4}) = 9.0 \times 10^{3}\ \text{J/m}^3.$$`,
      commonMistakes: [
        md`Dropping the $\tfrac12$ and getting $1.8 \times 10^{4}\ \text{J/m}^3$.`,
        md`Dividing $1.2$ (in mm) by $4.0$ (in m), giving a strain of $0.3$ and $u = 9.0 \times 10^{9}\ \text{J/m}^3$.`,
        md`Taking half the stress, $3.0 \times 10^{7}$, and forgetting to multiply by the strain.`,
      ],
    },
  ],
};
