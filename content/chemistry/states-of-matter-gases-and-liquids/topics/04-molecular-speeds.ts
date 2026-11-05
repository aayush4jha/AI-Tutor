import { md, type TopicContent } from "../../../types";

export const molecularSpeeds: TopicContent = {
  slug: "molecular-speeds",
  name: "Average, rms and most probable speeds",
  difficulty: 3,
  estimatedMinutes: 70,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Kinetic theory of gases, average, root mean square and most probable velocities and their relation with temperature",
  },
  prerequisites: ["gas-laws-and-ideal-gas-equation"],
  subtopics: [
    { slug: "kinetic-gas-equation", name: "Postulates and the kinetic gas equation" },
    { slug: "maxwell-distribution", name: "Maxwell distribution of molecular speeds" },
    { slug: "three-speeds", name: "Most probable, average and rms speeds" },
  ],
  objectives: [
    "State the postulates of the kinetic theory of gases and derive pV = (1/3) m N u_rms² from them.",
    "Show that the average translational kinetic energy is (3/2)RT per mole and depends only on the temperature.",
    "Calculate the most probable, average and root mean square speeds of a gas, and use the ratio 1 : 1.128 : 1.225.",
    "Describe how the Maxwell distribution of speeds changes with temperature and with molar mass.",
  ],
  misconceptions: [
    "Using the molar mass in g/mol in u = √(3RT/M) with R = 8.314 J/(K mol): M must be in kg/mol to get m/s.",
    "Believing all molecules of a gas move at the same speed: speeds are spread over a wide distribution.",
    "Thinking that at the same temperature a heavier gas has a larger average kinetic energy: the average kinetic energy depends only on T.",
    "Thinking the peak of the Maxwell curve rises when the gas is heated: it moves to higher speed and becomes lower and broader, because the area stays the same.",
  ],
  keyFormulas: [
    { latex: String.raw`pV = \tfrac{1}{3}\, m N u_{\text{rms}}^2`, description: "Kinetic gas equation" },
    { latex: String.raw`\bar{E}_k = \tfrac{3}{2}RT\ \text{per mole} = \tfrac{3}{2}k_BT\ \text{per molecule}`, description: "Average translational kinetic energy" },
    { latex: String.raw`u_{\text{rms}} = \sqrt{\frac{3RT}{M}}`, description: "Root mean square speed (M in kg/mol)" },
    { latex: String.raw`u_{\text{av}} = \sqrt{\frac{8RT}{\pi M}}`, description: "Average (mean) speed" },
    { latex: String.raw`u_{\text{mp}} = \sqrt{\frac{2RT}{M}}`, description: "Most probable speed" },
    { latex: String.raw`u_{\text{mp}} : u_{\text{av}} : u_{\text{rms}} = 1 : 1.128 : 1.225`, description: "Ratio of the three speeds for any gas at any temperature" },
  ],
  lesson: {
    title: "Kinetic Theory and Molecular Speeds",
    overview: md`The gas laws describe what gases do; the kinetic theory explains why. Picture a gas as a huge number of tiny molecules flying about and bouncing off the walls. From that picture alone you can derive Boyle's law, discover that temperature measures the average kinetic energy of the molecules, and calculate how fast nitrogen molecules in this room are moving (about 500 m/s). In this lesson you will build the theory, meet the Maxwell distribution of speeds, and learn the three "typical" speeds that JEE asks about.`,
    sections: [
      {
        kind: "concept",
        id: "postulates",
        title: "The postulates of kinetic theory",
        markdown: md`The kinetic molecular theory models an ideal gas with a few assumptions:

1. A gas consists of a very large number of identical molecules whose own volume is negligible compared with the volume of the container (they behave as point masses).
2. The molecules move randomly in straight lines, in all directions, with a range of speeds.
3. There are no attractive or repulsive forces between molecules except during collisions.
4. Collisions between molecules, and with the walls, are perfectly elastic: total kinetic energy is conserved.
5. Pressure is the result of molecules colliding with the walls of the container.
6. The average kinetic energy of the molecules is proportional to the absolute temperature.

Assumptions 1 and 3 are the ones that fail for real gases at high pressure and low temperature. They are the starting point for the van der Waals equation in a later topic.`,
      },
      {
        kind: "concept",
        id: "kinetic-gas-equation",
        title: "Deriving the kinetic gas equation",
        markdown: md`Take a cube of edge $l$ (volume $V = l^3$) containing $N$ molecules, each of mass $m$. Follow one molecule with velocity components $(u_x, u_y, u_z)$.

**One collision.** When it hits the wall perpendicular to $x$, $u_x$ reverses. Its momentum changes by $m u_x - (-m u_x) = 2mu_x$.

**Collision rate.** It must cross to the opposite wall and back, a distance $2l$, before hitting the same wall again. That takes $2l/u_x$, so it strikes this wall $u_x/2l$ times per second.

**Force from one molecule.** Rate of change of momentum $= 2mu_x \times \dfrac{u_x}{2l} = \dfrac{mu_x^2}{l}$.

**All molecules.** Adding over $N$ molecules, with $\overline{u_x^2}$ the mean of $u_x^2$:

$$F = \frac{mN\overline{u_x^2}}{l}, \qquad p = \frac{F}{l^2} = \frac{mN\overline{u_x^2}}{V}.$$

**Random directions.** No direction is special, so $\overline{u_x^2} = \overline{u_y^2} = \overline{u_z^2}$. Since $u^2 = u_x^2 + u_y^2 + u_z^2$, each equals $\tfrac13\overline{u^2}$. Writing $u_{\text{rms}}^2 = \overline{u^2}$:

$$pV = \tfrac{1}{3}\,mN\,u_{\text{rms}}^2 .$$

**Connecting with temperature.** Compare with $pV = nRT$. The total mass is $mN = nM$, so $\tfrac13 nM u_{\text{rms}}^2 = nRT$, giving

$$u_{\text{rms}} = \sqrt{\frac{3RT}{M}}, \qquad \tfrac12 M u_{\text{rms}}^2 = \tfrac32 RT .$$

The average translational kinetic energy is $\tfrac32 RT$ per mole, or $\tfrac32 k_BT$ per molecule, with $k_B = R/N_A = 1.381 \times 10^{-23}\ \text{J K}^{-1}$. **It depends only on the temperature**, not on the identity of the gas. At the same temperature, a hydrogen molecule and a carbon dioxide molecule have the same average kinetic energy; the lighter one simply moves faster.

Two forms are often handy. Using the density $\rho = mN/V$, $p = \tfrac13\rho u_{\text{rms}}^2$, so $u_{\text{rms}} = \sqrt{3p/\rho}$. And at constant $T$, $u_{\text{rms}}$ is fixed, so $pV$ is constant: Boyle's law falls out of the theory.

**Units.** With $R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$, the molar mass must be in $\text{kg mol}^{-1}$ (for $\ce{N2}$, $M = 0.028\ \text{kg mol}^{-1}$) to give a speed in $\text{m s}^{-1}$.`,
      },
      {
        kind: "check",
        id: "check-rms-temperature",
        title: "Quick check",
        prompt: md`The temperature of a gas is raised from $300\ \text{K}$ to $1200\ \text{K}$. Its root mean square speed:`,
        options: [
          { id: "A", text: "doubles" },
          { id: "B", text: "becomes four times as large" },
          { id: "C", text: md`increases by a factor of $\sqrt{2}$` },
          { id: "D", text: "does not change" },
        ],
        correctOptionId: "A",
        explanation: md`$u_{\text{rms}} = \sqrt{3RT/M} \propto \sqrt{T}$. The temperature is multiplied by $4$, so the speed is multiplied by $\sqrt{4} = 2$. It is the **average kinetic energy** that becomes four times as large.`,
      },
      {
        kind: "concept",
        id: "maxwell-distribution",
        title: "The Maxwell distribution of speeds",
        markdown: md`Collisions constantly exchange energy, so at any instant the molecules have a wide range of speeds. James Clerk Maxwell and Ludwig Boltzmann worked out the fraction of molecules with each speed. The graph below shows that fraction (per unit speed) for nitrogen at two temperatures.

Read the curve this way: the **area** under it between two speeds is the fraction of molecules with speeds in that range. The total area is always $1$ (all the molecules).

Features to remember:

- The curve starts at zero (very few molecules are almost at rest), rises to a peak, and has a long tail at high speeds.
- The peak is at the **most probable speed** $u_{\text{mp}}$, the speed possessed by the largest fraction of molecules.
- Because of the long tail, the **average speed** $u_{\text{av}}$ lies to the right of the peak, and the **rms speed** $u_{\text{rms}}$ lies further right still.
- **Raising the temperature** moves the peak to higher speed. Since the area must stay $1$, the curve becomes **lower and broader**. More molecules now have high speeds, which is why reactions speed up so sharply on heating.
- **At the same temperature, a lighter gas** has a curve like a hotter heavy gas: peak at higher speed, lower and broader. Only $T/M$ matters.`,
        plot: {
          title: "Maxwell distribution for N₂",
          xLabel: "speed u (m/s)",
          yLabel: "fraction per unit speed (10⁻³ s/m)",
          xDomain: [0, 2000],
          yDomain: [0, 2.2],
          series: [
            { label: "300 K", expr: "1000 * 4 * pi * (5.613e-6 / pi)^1.5 * x^2 * exp(-5.613e-6 * x^2)" },
            { label: "1000 K", expr: "1000 * 4 * pi * (1.684e-6 / pi)^1.5 * x^2 * exp(-1.684e-6 * x^2)" },
          ],
          annotations: [
            { x: 422, y: 1.97, text: "u_mp = 422 m/s (300 K)" },
            { x: 771, y: 1.08, text: "u_mp = 771 m/s (1000 K)" },
          ],
        },
      },
      {
        kind: "concept",
        id: "three-speeds",
        title: "Three typical speeds",
        markdown: md`Three different averages are used, and each has its own formula:

| Speed | Definition | Formula |
|---|---|---|
| Most probable, $u_{\text{mp}}$ | speed at the peak of the distribution | $\sqrt{\dfrac{2RT}{M}}$ |
| Average, $u_{\text{av}}$ | ordinary mean of all the speeds | $\sqrt{\dfrac{8RT}{\pi M}}$ |
| Root mean square, $u_{\text{rms}}$ | square root of the mean of the squares of the speeds | $\sqrt{\dfrac{3RT}{M}}$ |

The rms speed is the one tied directly to kinetic energy and pressure. For a feel for the difference between the averages, take five molecules with speeds $1, 2, 3, 4, 5\ \text{m s}^{-1}$: the mean speed is $3\ \text{m s}^{-1}$, but the rms speed is $\sqrt{(1 + 4 + 9 + 16 + 25)/5} = \sqrt{11} = 3.32\ \text{m s}^{-1}$. Squaring gives extra weight to the fast molecules, so $u_{\text{rms}} \ge u_{\text{av}}$ always.

**The ratio.** Dividing the three formulas by $\sqrt{RT/M}$ gives $\sqrt{2} : \sqrt{8/\pi} : \sqrt{3}$, that is

$$u_{\text{mp}} : u_{\text{av}} : u_{\text{rms}} = 1 : 1.128 : 1.225,$$

the same for every gas at every temperature, with $u_{\text{rms}} > u_{\text{av}} > u_{\text{mp}}$.

**Dependence on $T$ and $M$.** All three speeds are proportional to $\sqrt{T/M}$. To compare two situations, write

$$\frac{u_1}{u_2} = \sqrt{\frac{T_1/M_1}{T_2/M_2}}$$

for speeds of the same kind, and include the numerical factors ($2$, $8/\pi$, $3$) when comparing speeds of different kinds.`,
      },
      {
        kind: "example",
        id: "example-oxygen-speeds",
        title: "Worked example: the three speeds of oxygen",
        problem: md`Calculate the most probable, average and rms speeds of oxygen molecules at $27\ ^\circ\text{C}$. (Take $R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$.)`,
        solution: md`Use SI units throughout: $T = 300\ \text{K}$ and $M = 32\ \text{g mol}^{-1} = 0.032\ \text{kg mol}^{-1}$. First,

$$\frac{RT}{M} = \frac{8.314 \times 300}{0.032} = 7.794 \times 10^4\ \text{m}^2\,\text{s}^{-2}.$$

(Check the units: $\text{J kg}^{-1} = \text{m}^2\,\text{s}^{-2}$.)

$$u_{\text{mp}} = \sqrt{2 \times 7.794 \times 10^4} = 395\ \text{m s}^{-1}$$

$$u_{\text{av}} = \sqrt{\frac{8}{\pi} \times 7.794 \times 10^4} = 446\ \text{m s}^{-1}$$

$$u_{\text{rms}} = \sqrt{3 \times 7.794 \times 10^4} = 484\ \text{m s}^{-1}$$

Check the ratio: $446/395 = 1.13$ and $484/395 = 1.23$. ✓ Oxygen molecules in the air around you move at roughly the speed of a rifle bullet.`,
      },
      {
        kind: "example",
        id: "example-equal-speeds",
        title: "Worked example: matching speeds of two gases",
        problem: md`At what temperature will the rms speed of $\ce{SO2}$ molecules equal the most probable speed of $\ce{O2}$ molecules at $300\ \text{K}$?`,
        solution: md`Set the two expressions equal, keeping the different numerical factors:

$$\sqrt{\frac{3RT}{M_{\ce{SO2}}}} = \sqrt{\frac{2R(300)}{M_{\ce{O2}}}} \quad\Longrightarrow\quad \frac{3T}{64} = \frac{2 \times 300}{32}.$$

$$T = \frac{2 \times 300 \times 64}{32 \times 3} = 400\ \text{K}.$$

The units of $M$ cancel because they appear on both sides, so here g/mol is fine. $\ce{SO2}$ is twice as heavy, which on its own would need twice the temperature ($600\ \text{K}$); but the rms speed has the larger factor $3$ (against $2$), which brings it down to $400\ \text{K}$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Kinetic theory: point molecules, random motion, no forces between them, elastic collisions; pressure comes from wall collisions.
- $pV = \tfrac13 mNu_{\text{rms}}^2$, equivalently $p = \tfrac13\rho u_{\text{rms}}^2$.
- Average translational kinetic energy $= \tfrac32 RT$ per mole $= \tfrac32 k_BT$ per molecule, the same for every gas at a given $T$.
- $u_{\text{mp}} = \sqrt{2RT/M}$, $u_{\text{av}} = \sqrt{8RT/\pi M}$, $u_{\text{rms}} = \sqrt{3RT/M}$, in the ratio $1 : 1.128 : 1.225$. Use $M$ in kg/mol with $R = 8.314$.
- All speeds scale as $\sqrt{T/M}$.
- Maxwell curve: area $= 1$. Heating, or a lighter gas, moves the peak right and makes it lower and broader.`,
      },
    ],
  },
  notes: md`## Kinetic theory and molecular speeds

### Postulates (ideal gas)
Point molecules; random straight-line motion; no intermolecular forces; perfectly elastic collisions; pressure from wall collisions; average kinetic energy $\propto T$.

### Kinetic gas equation
$$pV = \tfrac13 mNu_{\text{rms}}^2 = \tfrac13 nMu_{\text{rms}}^2, \qquad p = \tfrac13\rho u_{\text{rms}}^2$$
Derivation: momentum change $2mu_x$ per collision, $u_x/2l$ collisions per second, so force $mu_x^2/l$; sum over molecules; $\overline{u_x^2} = \tfrac13\overline{u^2}$.

### Kinetic energy and temperature
$$\bar E_k = \tfrac32 RT\ \text{(per mol)}, \qquad \bar\varepsilon_k = \tfrac32 k_BT\ \text{(per molecule)}, \qquad k_B = \frac{R}{N_A} = 1.381 \times 10^{-23}\ \text{J K}^{-1}$$
Independent of the nature of the gas. For $n$ mol: $\tfrac32 nRT$.

### The three speeds
| | Formula | Relative value |
|---|---|---|
| $u_{\text{mp}}$ | $\sqrt{2RT/M}$ | $1$ |
| $u_{\text{av}}$ | $\sqrt{8RT/\pi M}$ | $1.128$ |
| $u_{\text{rms}}$ | $\sqrt{3RT/M}$ | $1.225$ |

Also $u_{\text{rms}} = \sqrt{3p/\rho}$ and $u_{\text{rms}} = \sqrt{3k_BT/m}$. All $\propto \sqrt{T/M}$. Use $M$ in $\text{kg mol}^{-1}$ with $R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$.

Typical values at $300\ \text{K}$: $\ce{N2}$ $u_{\text{rms}} \approx 517\ \text{m s}^{-1}$; $\ce{O2}$ $\approx 484\ \text{m s}^{-1}$; $\ce{H2}$ $\approx 1934\ \text{m s}^{-1}$.

### Maxwell distribution
- Area under the curve $= 1$ (the fraction of molecules).
- Peak at $u_{\text{mp}}$; long high-speed tail; $u_{\text{mp}} < u_{\text{av}} < u_{\text{rms}}$.
- Higher $T$ or lower $M$: peak shifts right, gets lower and broader.

### Common mistakes
- Using $M$ in g/mol with $R = 8.314$ (speeds come out $\sqrt{1000} \approx 31.6$ times too small).
- Confusing the factors 2, $8/\pi$ and 3.
- Saying kinetic energy depends on $M$ at a given $T$.
- Thinking the Maxwell peak rises with temperature.
- Using Celsius temperature.`,
  practice: [
    {
      key: "states-of-matter-gases-and-liquids-speeds-p1",
      subtopic: "three-speeds",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`For any ideal gas at a given temperature, the ratio $u_{\text{mp}} : u_{\text{av}} : u_{\text{rms}}$ of the most probable, average and root mean square speeds is:`,
      options: [
        { id: "A", text: md`$1 : 1.128 : 1.225$` },
        { id: "B", text: md`$1.225 : 1.128 : 1$` },
        { id: "C", text: md`$1 : 1.225 : 1.128$` },
        { id: "D", text: md`$1 : 1.414 : 1.732$` },
      ],
      correct: "A",
      hints: [
        md`Write each speed as a number times $\sqrt{RT/M}$: the numbers are $\sqrt{2}$, $\sqrt{8/\pi}$ and $\sqrt{3}$.`,
        md`Divide each by $\sqrt{2}$.`,
      ],
      solution: md`$$u_{\text{mp}} : u_{\text{av}} : u_{\text{rms}} = \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} = 1.414 : 1.596 : 1.732 .$$

Dividing by $1.414$ gives $1 : 1.128 : 1.225$. The most probable speed is the smallest and the rms speed the largest.`,
      commonMistakes: [
        "Reversing the order: the most probable speed (the peak) is the smallest of the three.",
        md`Swapping $u_{\text{av}}$ and $u_{\text{rms}}$, or remembering the factors as $1$, $2$, $3$ under the root ($1 : 1.414 : 1.732$) instead of $2$, $8/\pi$, $3$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-speeds-p2",
      subtopic: "three-speeds",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 517,
      tolerance: 3,
      unit: "m/s",
      stem: md`Calculate the root mean square speed of nitrogen molecules at $27\ ^\circ\text{C}$, in $\text{m s}^{-1}$, to the nearest integer. (Take $R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$ and $M(\ce{N2}) = 28\ \text{g mol}^{-1}$.)`,
      hints: [
        md`Use $u_{\text{rms}} = \sqrt{3RT/M}$ with $T$ in kelvin.`,
        md`With $R$ in $\text{J K}^{-1}\,\text{mol}^{-1}$, write $M = 0.028\ \text{kg mol}^{-1}$.`,
      ],
      solution: md`$$u_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3 \times 8.314 \times 300}{0.028}} = \sqrt{2.672 \times 10^5} = 517\ \text{m s}^{-1}.$$`,
      commonMistakes: [
        md`Using $M = 28$ instead of $0.028\ \text{kg mol}^{-1}$, which gives about $16\ \text{m s}^{-1}$.`,
        md`Using $T = 27$ instead of $300\ \text{K}$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-speeds-p3",
      subtopic: "kinetic-gas-equation",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`What is the total translational kinetic energy of $2.0\ \text{mol}$ of helium at $27\ ^\circ\text{C}$? (Take $R = 8.314\ \text{J K}^{-1}\,\text{mol}^{-1}$.)`,
      options: [
        { id: "A", text: md`$3.74\ \text{kJ}$` },
        { id: "B", text: md`$4.99\ \text{kJ}$` },
        { id: "C", text: md`$7.48\ \text{kJ}$` },
        { id: "D", text: md`$0.67\ \text{kJ}$` },
      ],
      correct: "C",
      hints: [
        md`The average translational kinetic energy per mole is $\tfrac32 RT$, whatever the gas.`,
        md`Multiply by the number of moles and use $T = 300\ \text{K}$.`,
      ],
      solution: md`$$E_k = \tfrac32 nRT = \tfrac32 \times 2.0 \times 8.314 \times 300 = 7483\ \text{J} \approx 7.48\ \text{kJ}.$$

The molar mass of helium is not needed: kinetic energy depends only on the amount and the temperature.`,
      commonMistakes: [
        md`Giving the value for one mole ($3.74\ \text{kJ}$).`,
        md`Using $nRT$ instead of $\tfrac32 nRT$ ($4.99\ \text{kJ}$).`,
        md`Using $T = 27$ ($0.67\ \text{kJ}$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-speeds-p4",
      subtopic: "maxwell-distribution",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "multiple_correct",
      stem: md`Which of the following statements about the Maxwell distribution of molecular speeds is/are correct?`,
      options: [
        { id: "A", text: "When the temperature is raised, the peak of the curve moves to a higher speed and becomes lower." },
        { id: "B", text: "When the temperature is raised, the total area under the curve increases." },
        { id: "C", text: md`At the same temperature, the curve for $\ce{H2}$ peaks at a higher speed and is broader than the curve for $\ce{O2}$.` },
        { id: "D", text: md`For a given gas at a given temperature, $u_{\text{rms}} > u_{\text{av}} > u_{\text{mp}}$.` },
      ],
      correct: ["A", "C", "D"],
      hints: [
        "The area under the curve is the fraction of molecules with any speed at all. Can that change?",
        md`The shape depends only on $T/M$. A lighter gas behaves like a heavier gas at a higher temperature.`,
      ],
      solution: md`- **A — correct.** $u_{\text{mp}} = \sqrt{2RT/M}$ increases with $T$. The curve spreads out, and since its area is fixed, the peak must get lower.
- **B — incorrect.** The area is the total fraction of molecules, which is always $1$.
- **C — correct.** The curve depends on $T/M$. $\ce{H2}$ ($M = 2$) at a given $T$ looks like $\ce{O2}$ at sixteen times that temperature: peak four times faster, lower and broader.
- **D — correct.** The ratio is $1.225 : 1.128 : 1$ for $u_{\text{rms}} : u_{\text{av}} : u_{\text{mp}}$.`,
      commonMistakes: [
        "Marking B: heating does not create molecules; it redistributes them to higher speeds.",
        "Thinking the peak rises with temperature because the molecules have more energy.",
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-speeds-p5",
      subtopic: "three-speeds",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`At temperature $T$, the rms speed of the molecules in a sample of hydrogen gas is $u$. The sample is heated to $2T$, at which all the $\ce{H2}$ molecules dissociate into $\ce{H}$ atoms. The rms speed of the hydrogen atoms at $2T$ is:`,
      options: [
        { id: "A", text: md`$u$` },
        { id: "B", text: md`$\sqrt{2}\,u$` },
        { id: "C", text: md`$2u$` },
        { id: "D", text: md`$4u$` },
      ],
      correct: "C",
      hints: [
        md`$u_{\text{rms}} \propto \sqrt{T/M}$. Two things change: the temperature and the mass of the moving particle.`,
        md`An $\ce{H}$ atom has half the molar mass of $\ce{H2}$.`,
      ],
      solution: md`$$\frac{u'}{u} = \sqrt{\frac{T'/M'}{T/M}} = \sqrt{\frac{2T/(M/2)}{T/M}} = \sqrt{4} = 2 .$$

So the rms speed of the atoms is $2u$. Doubling $T$ alone gives $\sqrt{2}$; halving the mass gives another $\sqrt{2}$.`,
      commonMistakes: [
        md`Allowing for only the temperature change ($\sqrt{2}\,u$) and forgetting that the particles are now lighter.`,
        md`Forgetting the square root ($4u$).`,
      ],
    },
  ],
};
