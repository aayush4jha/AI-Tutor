import { md, type TopicContent } from "../../../types";

export const kineticAndPotentialEnergy: TopicContent = {
  slug: "kinetic-and-potential-energy",
  name: "Kinetic and potential energy",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "kinetic and potential energies",
    jee_advanced: "Kinetic and potential energy",
  },
  prerequisites: ["work-by-constant-and-variable-force"],
  subtopics: [
    { slug: "kinetic-energy", name: "Kinetic energy" },
    { slug: "momentum-relation", name: "Kinetic energy and momentum" },
    { slug: "gravitational-pe", name: "Gravitational potential energy near the Earth" },
    { slug: "extended-bodies", name: "Potential energy of chains, rods and liquids" },
  ],
  objectives: [
    "Derive the expression K = ½mv² from the work needed to bring a body from rest to speed v.",
    "Relate kinetic energy to momentum through K = p²/2m and use it to compare bodies with equal momenta or equal kinetic energies.",
    "Calculate changes in gravitational potential energy near the Earth's surface with any choice of reference level.",
    "Find the potential energy change of an extended body (chain, rod, liquid column) from the height of its centre of mass.",
  ],
  misconceptions: [
    "Treating the value of potential energy as meaningful in itself: only changes in potential energy are physical, and U can be negative depending on the reference level.",
    "Thinking kinetic energy can be negative or depends on the direction of motion: K = ½mv² is never negative and depends only on speed.",
    "Expecting kinetic energy to double when momentum doubles: K = p²/2m, so it becomes four times as large.",
    "Using the full length of a hanging chain as the height change instead of the height change of its centre of mass.",
  ],
  keyFormulas: [
    { latex: String.raw`K = \tfrac{1}{2}mv^2`, description: "Kinetic energy of a body of mass m moving with speed v" },
    { latex: String.raw`K = \frac{p^2}{2m}, \quad p = \sqrt{2mK}`, description: "Kinetic energy and momentum" },
    { latex: String.raw`\Delta U = -W_{\text{conservative}}`, description: "Change in potential energy defined by the work of the conservative force" },
    { latex: String.raw`\Delta U = mg\,\Delta h`, description: "Gravitational PE change near the Earth's surface (Δh ≪ Earth's radius)" },
    { latex: String.raw`U = Mg\,h_{\text{cm}}`, description: "Gravitational PE of an extended body: use the height of its centre of mass" },
  ],
  lesson: {
    title: "Kinetic and Potential Energy",
    overview: md`Energy is the capacity to do work. A moving cricket ball can break a window: that is kinetic energy, energy of motion. A raised hammer can drive a nail when it falls: that is potential energy, energy stored in the arrangement of a system. In this lesson you will derive the formula for kinetic energy from the definition of work, connect it to momentum, and learn how to compute potential energy changes for point masses and for extended bodies like chains and water columns.`,
    sections: [
      {
        kind: "concept",
        id: "kinetic-energy",
        title: "Kinetic energy from work",
        markdown: md`How much work must a net force do to take a body of mass $m$ from rest to speed $v$? Let the net force $F$ act along the $x$-axis. Using Newton's second law with $a = \dfrac{dv}{dt} = \dfrac{dv}{dx}\dfrac{dx}{dt} = v\dfrac{dv}{dx}$,

$$W = \int F\,dx = \int m v\frac{dv}{dx}\,dx = \int_0^v m v\,dv = \tfrac12 m v^2.$$

This quantity is the **kinetic energy**:

$$K = \tfrac12 m v^2.$$

Notice the derivation works even if the force varies, because we never assumed $F$ was constant.

Properties to remember:

- $K \ge 0$ always, and $K = 0$ only when the body is at rest.
- $K$ is a **scalar** that depends on the **speed**, not the direction. A ball moving at $10\ \text{m/s}$ north and one moving at $10\ \text{m/s}$ east have the same kinetic energy.
- $K$ depends on the frame: a passenger sitting in a moving train has zero kinetic energy in the train's frame but a large one in the platform's frame. Always use one frame throughout a problem.
- Because $K \propto v^2$, doubling the speed quadruples the kinetic energy. A car at $100\ \text{km/h}$ carries four times the kinetic energy it has at $50\ \text{km/h}$, which is why high-speed crashes are so much more destructive.`,
      },
      {
        kind: "concept",
        id: "momentum-relation",
        title: "Kinetic energy and momentum",
        markdown: md`Since $p = mv$, we can write $v = p/m$ and

$$K = \tfrac12 m\left(\frac{p}{m}\right)^2 = \frac{p^2}{2m}, \qquad p = \sqrt{2mK}.$$

This form answers comparison questions quickly.

| Bodies have equal… | Then | Lighter body has |
|---|---|---|
| momentum $p$ | $K \propto \dfrac{1}{m}$ | **more** kinetic energy |
| kinetic energy $K$ | $p \propto \sqrt{m}$ | **less** momentum |

**Percentage changes.** If momentum is multiplied by a factor $n$, kinetic energy is multiplied by $n^2$ (same mass). If $p$ increases by $20\%$, then $K$ becomes $(1.2)^2 = 1.44$ times as large: an increase of $44\%$. Conversely, if $K$ increases by $300\%$ (becomes 4 times), $p$ becomes $\sqrt{4} = 2$ times: an increase of $100\%$.

For small changes, $\dfrac{\Delta K}{K} \approx 2\dfrac{\Delta p}{p}$, but use the exact factor $n^2$ whenever the change is not small.`,
      },
      {
        kind: "check",
        id: "check-equal-ke",
        title: "Quick check",
        prompt: md`Two bodies of masses $1\ \text{kg}$ and $4\ \text{kg}$ have equal kinetic energies. What is the ratio of their momenta, $p_1 : p_2$?`,
        options: [
          { id: "A", text: md`$1 : 2$` },
          { id: "B", text: md`$2 : 1$` },
          { id: "C", text: md`$1 : 4$` },
          { id: "D", text: md`$4 : 1$` },
        ],
        correctOptionId: "A",
        explanation: md`With equal $K$, $p = \sqrt{2mK} \propto \sqrt{m}$, so $p_1 : p_2 = \sqrt{1} : \sqrt{4} = 1 : 2$. The heavier body has more momentum, even though its speed is half that of the lighter one.`,
      },
      {
        kind: "concept",
        id: "potential-energy",
        title: "Potential energy: stored by position",
        markdown: md`When you lift a school bag of mass $m$ slowly through a height $h$, you do work $mgh$ on it, while gravity does work $-mgh$. The bag's speed has not changed, so this energy has not become kinetic. It is **stored** in the bag–Earth system, ready to come back as kinetic energy if the bag falls. We call it **gravitational potential energy**.

The general definition: for a conservative force (one whose work does not depend on the path, such as gravity or a spring force), the change in potential energy is the negative of the work done by that force,

$$\Delta U = U_f - U_i = -W_{\text{conservative}}.$$

For gravity near the Earth's surface, $W_g = -mg\,\Delta h$, so

$$\Delta U = mg\,\Delta h.$$

**Only differences matter.** We are free to choose where $U = 0$ (the *reference level*): the floor, the table top, the top of a cliff. Changing the reference adds the same constant to every value of $U$ and leaves every $\Delta U$ unchanged. A body below the reference level has negative $U$; that is perfectly acceptable.

For example, a $0.5\ \text{kg}$ ball on a balcony $15\ \text{m}$ above the ground:

- reference at the ground: $U = 0.5 \times 10 \times 15 = 75\ \text{J}$ on the balcony, $0$ at the ground;
- reference at the balcony: $U = 0$ on the balcony, $-75\ \text{J}$ at the ground.

Either way, the potential energy *falls by* $75\ \text{J}$ when the ball drops from the balcony to the ground ($g = 10\ \text{m/s}^2$).

The formula $mg\,\Delta h$ assumes $g$ is constant, so it holds only for heights much smaller than the Earth's radius. For large heights the gravitation chapter gives $U = -GMm/r$.`,
      },
      {
        kind: "concept",
        id: "extended-bodies",
        title: "Extended bodies: use the centre of mass",
        markdown: md`A chain, a rod or a column of water is not a point, so different parts rise by different amounts. Adding up $g\,h\,dm$ for every small piece gives

$$U = \int g\,h\,dm = Mg\,h_{\text{cm}},$$

because $\int h\,dm = M h_{\text{cm}}$ by the definition of the centre of mass. So **the potential energy of an extended body is the same as if all its mass sat at its centre of mass**, and $\Delta U = Mg\,\Delta h_{\text{cm}}$.

Standard uses:

- **Rod raised from lying flat to standing on one end** (length $L$): its centre rises by $L/2$, so the work needed is $MgL/2$.
- **Part of a chain hanging over a table edge:** only the hanging part has changed height. If length $l$ of mass $m'$ hangs, its centre of mass is $l/2$ below the table top, so the work to pull it back slowly is $m' g\,(l/2)$.
- **Liquid columns:** a column of height $h$ standing on the base has its centre of mass at $h/2$, so $U = (\rho A h)\,g\,(h/2) = \tfrac12 \rho A g h^2$.`,
      },
      {
        kind: "example",
        id: "example-chain",
        title: "Worked example: pulling a chain back onto a table",
        problem: md`A uniform chain of mass $6\ \text{kg}$ and length $2\ \text{m}$ lies on a smooth horizontal table with half its length hanging vertically over the edge. How much work must be done to pull the hanging part slowly back onto the table? Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Only the hanging part changes height. Its length is $1\ \text{m}$, so its mass is

$$m' = \frac{6}{2} \times 1 = 3\ \text{kg}.$$

Its centre of mass is at the midpoint of the hanging piece, $0.5\ \text{m}$ below the table top. Pulling it slowly onto the table raises this centre of mass by $0.5\ \text{m}$ without changing the kinetic energy, so the work done equals the gain in potential energy:

$$W = m' g\,\Delta h_{\text{cm}} = 3 \times 10 \times 0.5 = 15\ \text{J}.$$

**Check by integration.** Let $y$ be the length still hanging; the force needed to hold it is $\lambda g y$ with $\lambda = 3\ \text{kg/m}$. Then $W = \int_0^1 \lambda g y\,dy = \tfrac12 \lambda g = \tfrac12 \times 3 \times 10 = 15\ \text{J}$. ✓

Using the full mass ($6\ \text{kg}$) or the full hanging length ($1\ \text{m}$) as $\Delta h$ would double the answer.`,
      },
      {
        kind: "example",
        id: "example-percent-change",
        title: "Worked example: percentage changes",
        problem: md`(a) The momentum of a body increases by $20\%$. By what percentage does its kinetic energy increase? (b) The kinetic energy of another body increases by $300\%$. By what percentage does its momentum increase? (The masses do not change.)`,
        solution: md`Use $K = \dfrac{p^2}{2m}$, so $K \propto p^2$ for a fixed mass.

**(a)** $p' = 1.2\,p$, so $K' = (1.2)^2 K = 1.44\,K$. The kinetic energy increases by $44\%$, not $40\%$; the small-change rule $\Delta K/K \approx 2\,\Delta p/p$ is only approximate.

**(b)** An increase of $300\%$ means $K' = K + 3K = 4K$. Then $p' = \sqrt{4}\,p = 2p$, an increase of $100\%$.

The common slip in (b) is to read "increases by $300\%$" as "becomes $3$ times", which would give $p' = \sqrt{3}\,p$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $K = \tfrac12 mv^2 \ge 0$; it depends on speed only and on the frame of reference.
- $K = \dfrac{p^2}{2m}$: equal momenta means $K \propto 1/m$; equal kinetic energies means $p \propto \sqrt{m}$.
- Momentum multiplied by $n$ multiplies $K$ by $n^2$.
- $\Delta U = -W_{\text{conservative}}$; near the Earth, $\Delta U = mg\,\Delta h$.
- The reference level for $U$ is arbitrary; only differences are physical, and $U$ may be negative.
- For an extended body, $U = Mg\,h_{\text{cm}}$: track the centre of mass.`,
      },
    ],
  },
  notes: md`## Kinetic and potential energy

### Kinetic energy
$$K = \tfrac12 mv^2$$
Derived from $W = \int F\,dx = \int mv\,dv$; holds for any force law. Scalar, never negative, depends on speed only; its value depends on the frame of reference.

### Kinetic energy and momentum
$$K = \frac{p^2}{2m}, \qquad p = \sqrt{2mK}$$
- Equal $p$: $K_1 : K_2 = m_2 : m_1$ (lighter body has more $K$).
- Equal $K$: $p_1 : p_2 = \sqrt{m_1} : \sqrt{m_2}$.
- $p \to np$ gives $K \to n^2K$. Example: $p$ up $20\%$ means $K$ up $44\%$; $K$ up $300\%$ means $p$ up $100\%$.

### Potential energy
Defined only for conservative forces:
$$\Delta U = U_f - U_i = -W_{\text{conservative}}$$
Near the Earth's surface (height $\ll$ Earth's radius):
$$\Delta U = mg\,\Delta h$$
- Choose the reference level ($U = 0$) freely; differences do not depend on it.
- $U < 0$ below the reference level.
- Potential energy belongs to the **system** (body + Earth), though we often say "the body's PE".

### Extended bodies
$$U = Mg\,h_{\text{cm}}, \qquad \Delta U = Mg\,\Delta h_{\text{cm}}$$
- Rod of length $L$ raised from horizontal to vertical: $W = MgL/2$.
- Chain with length $l$ (mass $m'$) hanging over a table: work to pull it up $= m'g\,l/2$.
- Liquid column of height $h$, area $A$: $U = \tfrac12 \rho A g h^2$ about its base.

### Units
Joule. $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$; $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$.

### Common mistakes
- Forgetting the factor $\tfrac12$ in $K$, or squaring momentum changes incorrectly.
- Using km/h without converting to m/s.
- Using the full length of a chain or rod instead of the centre-of-mass height change.
- Treating "increases by $300\%$" as "becomes 3 times".`,
  practice: [
    {
      key: "work-energy-and-power-ke-pe-p1",
      subtopic: "kinetic-energy",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A fast bowler delivers a cricket ball of mass $160\ \text{g}$ at $144\ \text{km/h}$. What is the kinetic energy of the ball?`,
      options: [
        { id: "A", text: md`$128\ \text{J}$` },
        { id: "B", text: md`$256\ \text{J}$` },
        { id: "C", text: md`$1659\ \text{J}$` },
        { id: "D", text: md`$3.2\ \text{J}$` },
      ],
      correct: "A",
      hints: [
        md`Convert to SI units first: grams to kilograms and km/h to m/s (multiply by $\tfrac{5}{18}$).`,
        md`$v = 40\ \text{m/s}$ and $m = 0.16\ \text{kg}$; use $K = \tfrac12 mv^2$.`,
      ],
      solution: md`$m = 0.16\ \text{kg}$ and $v = 144 \times \tfrac{5}{18} = 40\ \text{m/s}$.

$$K = \tfrac12 mv^2 = \tfrac12 \times 0.16 \times 40^2 = 0.08 \times 1600 = 128\ \text{J}.$$`,
      commonMistakes: [
        md`Choosing 256 J: the factor $\tfrac12$ was dropped.`,
        md`Choosing 1659 J: the speed was used in km/h ($\tfrac12 \times 0.16 \times 144^2$).`,
        md`Choosing 3.2 J: $v$ was not squared.`,
      ],
    },
    {
      key: "work-energy-and-power-ke-pe-p2",
      subtopic: "momentum-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`The linear momentum of a body of fixed mass increases by $50\%$. By what percentage does its kinetic energy increase?`,
      options: [
        { id: "A", text: md`$50\%$` },
        { id: "B", text: md`$125\%$` },
        { id: "C", text: md`$100\%$` },
        { id: "D", text: md`$225\%$` },
      ],
      correct: "B",
      hints: [
        md`Write $K$ in terms of $p$: $K = p^2/2m$.`,
        md`The new momentum is $1.5p$. What is the new kinetic energy as a multiple of the old one?`,
      ],
      solution: md`With $K = \dfrac{p^2}{2m}$ and $p' = 1.5\,p$:

$$K' = (1.5)^2 K = 2.25\,K.$$

The increase is $2.25K - K = 1.25K$, that is, $125\%$.`,
      commonMistakes: [
        md`Choosing 225%: that is the *new* kinetic energy as a percentage of the old, not the increase.`,
        md`Choosing 100%: using the small-change rule $\Delta K/K \approx 2\,\Delta p/p$ for a large change.`,
      ],
    },
    {
      key: "work-energy-and-power-ke-pe-p3",
      subtopic: "extended-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      answer: 8,
      unit: "J",
      stem: md`A uniform chain of length $2\ \text{m}$ and mass $5\ \text{kg}$ lies on a smooth horizontal table with $0.8\ \text{m}$ of its length hanging vertically over the edge. Find the minimum work, in joules, needed to pull the hanging part back onto the table. Take $g = 10\ \text{m/s}^2$.`,
      hints: [
        "Only the hanging part changes its height. What is its mass?",
        md`The hanging part's centre of mass is half its length below the table top. The minimum work equals the rise in potential energy (pull slowly, so no kinetic energy is added).`,
      ],
      solution: md`Mass per unit length: $\lambda = \dfrac{5}{2} = 2.5\ \text{kg/m}$, so the hanging part has mass $m' = 2.5 \times 0.8 = 2\ \text{kg}$.

Its centre of mass is $0.4\ \text{m}$ below the table top. Pulling it up slowly adds no kinetic energy, so the minimum work equals the gain in potential energy:

$$W = m' g\,\Delta h_{\text{cm}} = 2 \times 10 \times 0.4 = 8\ \text{J}.$$

**Check by integration:** with $y$ the length still hanging, the pulling force is $\lambda g y$, and $W = \displaystyle\int_0^{0.8} \lambda g y\,dy = \tfrac12 (2.5)(10)(0.8)^2 = 8\ \text{J}$.`,
      commonMistakes: [
        md`Using the full hanging length, $0.8\ \text{m}$, as the height change (gives 16 J) instead of the centre-of-mass rise of $0.4\ \text{m}$.`,
        md`Using the mass of the whole chain (gives 20 J).`,
      ],
    },
    {
      key: "work-energy-and-power-ke-pe-p4",
      subtopic: "momentum-relation",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A $2\ \text{kg}$ block and an $8\ \text{kg}$ block move with momenta of equal magnitude. Their total kinetic energy is $100\ \text{J}$. What is the kinetic energy of the $2\ \text{kg}$ block?`,
      options: [
        { id: "A", text: md`$20\ \text{J}$` },
        { id: "B", text: md`$50\ \text{J}$` },
        { id: "C", text: md`$66.7\ \text{J}$` },
        { id: "D", text: md`$80\ \text{J}$` },
      ],
      correct: "D",
      hints: [
        md`For equal momenta, use $K = p^2/2m$: how does $K$ depend on $m$?`,
        md`$K_2 : K_8 = 8 : 2 = 4 : 1$. Share $100\ \text{J}$ in this ratio.`,
      ],
      solution: md`With equal $p$, $K = \dfrac{p^2}{2m} \propto \dfrac{1}{m}$, so

$$\frac{K_{2\,\text{kg}}}{K_{8\,\text{kg}}} = \frac{8}{2} = 4.$$

Sharing $100\ \text{J}$ in the ratio $4 : 1$: $K_{2\,\text{kg}} = \tfrac45 \times 100 = 80\ \text{J}$ and $K_{8\,\text{kg}} = 20\ \text{J}$.

The lighter block has the larger kinetic energy because, for the same momentum, it moves four times as fast.`,
      commonMistakes: [
        md`Choosing 20 J: taking $K \propto m$ for equal momenta.`,
        md`Choosing 66.7 J: taking $K \propto 1/\sqrt{m}$, a ratio of $2 : 1$.`,
        "Choosing 50 J: assuming equal momenta means equal kinetic energies.",
      ],
    },
    {
      key: "work-energy-and-power-ke-pe-p5",
      subtopic: "extended-bodies",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 17.64,
      tolerance: 0.09,
      unit: "J",
      stem: md`Two identical cylindrical vessels, each of base area $0.02\ \text{m}^2$, stand side by side on the same level floor. One contains water to a height of $0.9\ \text{m}$ and the other to a height of $0.3\ \text{m}$. The vessels are connected at their bases by a thin pipe of negligible volume, and the water levels become equal. Find the loss in gravitational potential energy of the water, in joules, correct to two decimal places. (Density of water $= 1000\ \text{kg/m}^3$, $g = 9.8\ \text{m/s}^2$.)`,
      hints: [
        md`A column of height $h$ on base area $A$ has mass $\rho A h$ and its centre of mass at $h/2$, so $U = \tfrac12 \rho A g h^2$ measured from the base.`,
        md`The total volume is conserved, so each final height is $\tfrac12(0.9 + 0.3) = 0.6\ \text{m}$. Compare $\tfrac12\rho A g(h_1^2 + h_2^2)$ before and after.`,
      ],
      solution: md`Take the floor as the reference level. A column of height $h$ has $U = (\rho A h)\,g\,\dfrac{h}{2} = \tfrac12 \rho A g h^2$.

**Initial:**
$$U_i = \tfrac12 \rho A g\,(0.9^2 + 0.3^2) = \tfrac12 \rho A g\,(0.81 + 0.09) = 0.45\,\rho A g.$$

**Final:** volume is conserved, so each height is $0.6\ \text{m}$:
$$U_f = \tfrac12 \rho A g\,(0.6^2 + 0.6^2) = 0.36\,\rho A g.$$

**Loss:**
$$U_i - U_f = 0.09\,\rho A g = 0.09 \times 1000 \times 0.02 \times 9.8 = 17.64\ \text{J}.$$

The lost potential energy is dissipated as heat by viscous forces while the water sloshes and settles.`,
      commonMistakes: [
        md`Taking the whole column's mass to be at its top ($\rho A g h^2$) instead of at its centre of mass ($h/2$), which doubles the answer.`,
        md`Using $g = 10\ \text{m/s}^2$ when the question specifies $9.8\ \text{m/s}^2$.`,
      ],
    },
  ],
};
