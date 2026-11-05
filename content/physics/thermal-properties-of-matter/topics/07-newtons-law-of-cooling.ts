import { md, type TopicContent } from "../../../types";

export const newtonsLawOfCooling: TopicContent = {
  slug: "newtons-law-of-cooling",
  name: "Newton's law of cooling",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Newton's law of cooling",
  },
  prerequisites: ["specific-heat-and-calorimetry", "thermal-radiation"],
  subtopics: [
    { slug: "statement-and-derivation", name: "Statement and derivation from Stefan's law" },
    { slug: "exact-form", name: "Exact exponential form" },
    { slug: "average-form", name: "Average-temperature (approximate) form" },
    { slug: "cooling-curves", name: "Cooling curves and comparing bodies" },
  ],
  objectives: [
    "Derive Newton's law of cooling from the Stefan–Boltzmann law for a small temperature excess, and state the conditions under which it holds.",
    "Solve cooling problems with the exact exponential form, T − T₀ = (Tᵢ − T₀)e^(−Kt).",
    "Apply the average-temperature form to cooling over a temperature interval, and judge when it is accurate.",
    "Interpret cooling curves and use the method of cooling to compare specific heat capacities.",
  ],
  misconceptions: [
    "Thinking a body cools through equal temperature steps in equal times. The rate of cooling falls as the excess temperature falls, so each successive equal drop takes longer.",
    "Using the body's own temperature instead of its excess over the surroundings: the rate is proportional to T − T₀, not to T.",
    "Applying Newton's law to large temperature differences, such as a red-hot ball cooling in a room. It is an approximation valid only when T − T₀ is small compared with T₀.",
    "Believing that the rate of fall of temperature depends only on the surface. It depends on surface area divided by heat capacity, A/(mc), so a large solid sphere cools more slowly than a small one of the same material.",
  ],
  keyFormulas: [
    { latex: String.raw`\frac{dQ}{dt} = -k\,(T - T_0)`, description: "Rate of heat loss proportional to the excess temperature (small T − T₀)" },
    { latex: String.raw`\frac{dT}{dt} = -K\,(T - T_0), \quad K = \frac{k}{mc}`, description: "Rate of fall of temperature of a body of mass m and specific heat c" },
    { latex: String.raw`k = 4e\sigma A T_0^3`, description: "Cooling constant when the heat loss is by radiation alone" },
    { latex: String.raw`T - T_0 = (T_i - T_0)\,e^{-Kt}`, description: "Exact solution: the excess temperature decays exponentially" },
    { latex: String.raw`\frac{T_1 - T_2}{t} = K\left[\frac{T_1 + T_2}{2} - T_0\right]`, description: "Average-temperature (approximate) form for cooling from T₁ to T₂ in time t" },
  ],
  lesson: {
    title: "Newton's Law of Cooling",
    overview: md`A cup of chai left on the table cools quickly at first and then more and more slowly as it approaches room temperature. Newton noticed that the rate of cooling is proportional to how much hotter the body is than its surroundings. In this lesson you will derive this law from the Stefan–Boltzmann law, solve it exactly to get an exponential cooling curve, learn the quick average-temperature approximation used in many problems, and use cooling to compare the specific heats of liquids.`,
    sections: [
      {
        kind: "concept",
        id: "statement-and-derivation",
        title: "The law and where it comes from",
        markdown: md`**Newton's law of cooling:** the rate at which a body loses heat is proportional to the difference between its temperature $T$ and the temperature $T_0$ of its surroundings, provided the difference is small:

$$\frac{dQ}{dt} = -k\,(T - T_0).$$

Here $T - T_0$ is called the **excess temperature**, and $k$ depends on the surface area and the nature of the surface.

**Derivation from Stefan's law.** A body of area $A$ and emissivity $e$ loses heat by radiation at the net rate

$$P_{\text{net}} = e\sigma A\,(T^4 - T_0^4) = e\sigma A\,(T - T_0)(T + T_0)(T^2 + T_0^2).$$

If $T - T_0$ is small compared with $T_0$, then $T + T_0 \approx 2T_0$ and $T^2 + T_0^2 \approx 2T_0^2$, so

$$P_{\text{net}} \approx 4e\sigma A T_0^3\,(T - T_0).$$

The net loss is proportional to the excess temperature, with $k = 4e\sigma A T_0^3$. (Convective loss in still air, $hA\,(T - T_0)$, has the same form, so the law also holds when both processes act.)

**How good is the approximation?** For surroundings at $300\ \text{K}$, the exact radiative loss exceeds the linear estimate by about 5% when $T - T_0 = 10\ \text{K}$ and about 10% when $T - T_0 = 20\ \text{K}$. So the law is used for excesses of a few tens of kelvin at most.

**Rate of fall of temperature.** If the body has mass $m$ and specific heat $c$, then $dQ = mc\,dT$, so

$$\frac{dT}{dt} = -K\,(T - T_0), \qquad K = \frac{k}{mc} = \frac{4e\sigma A T_0^3}{mc}.$$

The law assumes the body's temperature is uniform throughout and the surroundings stay at a fixed $T_0$.`,
      },
      {
        kind: "concept",
        id: "exact-form",
        title: "The exact solution: exponential cooling",
        markdown: md`Write $\theta = T - T_0$ for the excess temperature. Since $T_0$ is constant, $d\theta/dt = dT/dt$, and the law becomes

$$\frac{d\theta}{dt} = -K\theta \quad\Rightarrow\quad \int_{\theta_i}^{\theta} \frac{d\theta}{\theta} = -K\int_0^t dt \quad\Rightarrow\quad \ln\frac{\theta}{\theta_i} = -Kt.$$

So

$$T - T_0 = (T_i - T_0)\,e^{-Kt}.$$

The excess temperature decays **exponentially**. Useful consequences:

- In each equal interval of time, the excess falls by the **same factor**. If the excess halves in $6\ \text{min}$, it halves again in the next $6\ \text{min}$. The time for the excess to halve is $t_{1/2} = \dfrac{\ln 2}{K}$.
- The time to cool from $T_1$ to $T_2$ is $t = \dfrac{1}{K}\ln\dfrac{T_1 - T_0}{T_2 - T_0}$.
- Equal temperature drops take **longer and longer**: cooling from $80^\circ\text{C}$ to $70^\circ\text{C}$ is faster than from $70^\circ\text{C}$ to $60^\circ\text{C}$.
- The body approaches $T_0$ but, in this model, never quite reaches it.

The plot shows a body starting at $85^\circ\text{C}$ in a room at $25^\circ\text{C}$ with $K = 0.1\ \text{min}^{-1}$: the excess of $60\ \text{K}$ drops to about $22\ \text{K}$ after $10\ \text{min}$ and $8\ \text{K}$ after $20\ \text{min}$.`,
        plot: {
          title: "Cooling curve: T = 25 + 60e^(−0.1t)",
          xLabel: "t (min)",
          yLabel: "T (°C)",
          xDomain: [0, 40],
          yDomain: [20, 90],
          series: [
            { label: "body temperature", expr: "25 + 60*exp(-0.1*x)" },
            { label: "room temperature", points: [[0, 25], [40, 25]], dashed: true },
          ],
          annotations: [
            { x: 0, y: 85, text: "85 °C" },
            { x: 10, y: 47.1, text: "47.1 °C" },
            { x: 20, y: 33.1, text: "33.1 °C" },
          ],
        },
      },
      {
        kind: "concept",
        id: "average-form",
        title: "The average-temperature form",
        markdown: md`Many problems give the time taken to cool from $T_1$ to $T_2$ and ask about another interval. A quick approximation replaces the instantaneous rate by the average rate over the interval and the instantaneous excess by the excess at the **average temperature**:

$$\frac{T_1 - T_2}{t} = K\left[\frac{T_1 + T_2}{2} - T_0\right].$$

This is accurate when the drop $T_1 - T_2$ is small compared with the excess, because then the temperature falls almost linearly during the interval.

**How the two forms compare.** Write the excesses as $\theta_1$ and $\theta_2$. The average form gives

$$\frac{\theta_2}{\theta_1} = \frac{1 - Kt/2}{1 + Kt/2},$$

while the exact form gives $\dfrac{\theta_2}{\theta_1} = e^{-Kt}$. These agree closely when $Kt$ is small. Both predict that equal time intervals multiply the excess by a constant factor, so for **equal intervals** the two forms give the same answer once $K$ is fitted to the data. For **unequal** intervals and large drops they differ, and the exact form is the correct one.

**Which to use?** If a problem says "approximately" or "using the average temperature", use the average form. If it asks for an exact result, or the temperature drop is large compared with the excess, use the exponential form.`,
      },
      {
        kind: "example",
        id: "example-chai",
        title: "Worked example: a cooling cup of chai",
        problem: md`A cup of chai cools from $80^\circ\text{C}$ to $70^\circ\text{C}$ in $4.0\ \text{min}$ in a room at $20^\circ\text{C}$. Using the average-temperature form of Newton's law of cooling, find how long it takes to cool from $70^\circ\text{C}$ to $60^\circ\text{C}$. Then compare with the exact exponential form.`,
        solution: md`**Average form.** First interval: average temperature $75^\circ\text{C}$, excess $55\ \text{K}$:

$$\frac{80 - 70}{4.0} = K(75 - 20) \quad\Rightarrow\quad K = \frac{2.5}{55} = 0.0455\ \text{min}^{-1}.$$

Second interval: average temperature $65^\circ\text{C}$, excess $45\ \text{K}$:

$$\frac{70 - 60}{t} = K(65 - 20) \quad\Rightarrow\quad t = \frac{10}{0.0455 \times 45} = 4.0 \times \frac{55}{45} \approx 4.89\ \text{min}.$$

**Exact form.** From the first interval, $K = \dfrac{1}{4.0}\ln\dfrac{60}{50} = 0.0456\ \text{min}^{-1}$. Then

$$t = \frac{1}{K}\ln\frac{50}{40} = \frac{0.2231}{0.0456} \approx 4.90\ \text{min}.$$

The two answers differ by less than 0.2%, because each $10\ \text{K}$ drop is small compared with an excess of about $50\ \text{K}$. Either way, the second $10^\circ\text{C}$ drop takes longer than the first.`,
      },
      {
        kind: "check",
        id: "check-log-graph",
        title: "Quick check",
        prompt: md`A body cools in a room at a constant temperature $T_0$ and obeys Newton's law of cooling exactly. A graph of $\ln(T - T_0)$ against time $t$ is:`,
        options: [
          { id: "A", text: "a straight line with a negative slope" },
          { id: "B", text: "an exponentially decaying curve" },
          { id: "C", text: "a straight line through the origin with a positive slope" },
          { id: "D", text: "a parabola opening downwards" },
        ],
        correctOptionId: "A",
        explanation: md`From $T - T_0 = (T_i - T_0)e^{-Kt}$, taking logarithms gives $\ln(T - T_0) = \ln(T_i - T_0) - Kt$: a straight line with slope $-K$ and intercept $\ln(T_i - T_0)$. The curve of $T$ itself against $t$ is the exponential (option B); plotting the logarithm straightens it.`,
      },
      {
        kind: "concept",
        id: "cooling-curves",
        title: "Comparing bodies: the method of cooling",
        markdown: md`From $\dfrac{dT}{dt} = -\dfrac{k}{mc}(T - T_0)$, at the same excess temperature the **rate of fall of temperature** is proportional to $\dfrac{A}{mc}$ for bodies with the same surface finish.

- **Size.** For solid spheres of the same material, $A \propto r^2$ and $m \propto r^3$, so the rate of fall of temperature $\propto 1/r$. A large sphere cools more slowly than a small one, which is why a big pot of dal stays hot longer than a small katori of it.
- **Heat loss rate versus rate of fall.** The rate of *heat loss*, $k(T - T_0)$, depends on the surface; the rate of fall of *temperature* also depends on the heat capacity.

**Specific heat by the method of cooling.** Fill the same calorimeter (heat capacity $C_{\text{cal}}$) to the same level, first with a mass $m_1$ of water and then with a mass $m_2$ of another liquid. Exposed surface, surroundings and temperature range are the same, so the rate of heat loss is the same at each temperature. If they take times $t_1$ and $t_2$ to cool over the same range $\Delta T$,

$$\frac{(m_1 c_1 + C_{\text{cal}})\,\Delta T}{t_1} = \frac{(m_2 c_2 + C_{\text{cal}})\,\Delta T}{t_2}.$$

The liquid with the smaller heat capacity cools faster.

**Reading graphs.** Three standard graphs for a body obeying the law:

| Plot | Shape |
|---|---|
| $T$ against $t$ | exponential decay towards $T_0$ |
| $\ln(T - T_0)$ against $t$ | straight line, slope $-K$ |
| rate of cooling $-dT/dt$ against $T - T_0$ | straight line through the origin, slope $K$ |

If $-dT/dt$ is plotted against $T$ itself, the line cuts the temperature axis at $T = T_0$, not at the origin.`,
      },
      {
        kind: "example",
        id: "example-exact-vs-average",
        title: "Worked example: when the two forms disagree",
        problem: md`A metal block cools from $90^\circ\text{C}$ to $60^\circ\text{C}$ in $10\ \text{min}$ in a room at $30^\circ\text{C}$. Find the time it takes to cool from $60^\circ\text{C}$ to $40^\circ\text{C}$, (a) using the exact exponential form of Newton's law of cooling and (b) using the average-temperature form.`,
        solution: md`**(a) Exact form.** The excess falls from $60\ \text{K}$ to $30\ \text{K}$ in $10\ \text{min}$, so it halves every $10\ \text{min}$:

$$K = \frac{\ln 2}{10} = 0.0693\ \text{min}^{-1}.$$

From $60^\circ\text{C}$ to $40^\circ\text{C}$ the excess falls from $30\ \text{K}$ to $10\ \text{K}$:

$$t = \frac{1}{K}\ln\frac{30}{10} = \frac{10\ln 3}{\ln 2} \approx 15.8\ \text{min}.$$

**(b) Average form.** First interval: $\dfrac{90 - 60}{10} = K(75 - 30)$, so $K = \dfrac{1}{15}\ \text{min}^{-1}$. Second interval, average temperature $50^\circ\text{C}$:

$$\frac{60 - 40}{t} = \frac{1}{15}(50 - 30) \quad\Rightarrow\quad t = 15\ \text{min}.$$

The answers differ by about 5%, because the drops ($30\ \text{K}$, then $20\ \text{K}$) are not small compared with the excesses ($60\ \text{K}$, then $30\ \text{K}$). In such cases the exact form is the reliable one, which is why a problem must tell you which form it expects.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Newton's law: $\dfrac{dQ}{dt} = -k\,(T - T_0)$, valid for a small excess temperature, uniform body temperature and constant surroundings.
- From Stefan's law: $e\sigma A(T^4 - T_0^4) \approx 4e\sigma A T_0^3\,(T - T_0)$, so $k = 4e\sigma A T_0^3$ for radiative loss.
- Rate of fall of temperature: $\dfrac{dT}{dt} = -K(T - T_0)$ with $K = \dfrac{k}{mc}$.
- Exact form: $T - T_0 = (T_i - T_0)e^{-Kt}$; equal times multiply the excess by equal factors; $t_{1/2} = \ln 2/K$.
- Average form: $\dfrac{T_1 - T_2}{t} = K\left[\dfrac{T_1 + T_2}{2} - T_0\right]$; accurate for small drops.
- Equal temperature drops take longer and longer.
- Same material and finish: rate of fall of temperature $\propto A/(mc) \propto 1/r$ for spheres.
- Method of cooling: $\dfrac{m_1 c_1 + C_{\text{cal}}}{t_1} = \dfrac{m_2 c_2 + C_{\text{cal}}}{t_2}$ for the same calorimeter, level and temperature range.`,
      },
    ],
  },
  notes: md`## Newton's law of cooling

### Statement
For a small excess temperature $T - T_0$ over constant surroundings,
$$\frac{dQ}{dt} = -k\,(T - T_0), \qquad \frac{dT}{dt} = -K\,(T - T_0), \quad K = \frac{k}{mc}$$

### Derivation from Stefan's law
$$e\sigma A(T^4 - T_0^4) = e\sigma A(T - T_0)(T + T_0)(T^2 + T_0^2) \approx 4e\sigma A T_0^3\,(T - T_0)$$
So $k = 4e\sigma A T_0^3$ (radiation only). Error: about 5% for a $10\ \text{K}$ excess and 10% for $20\ \text{K}$ at $T_0 = 300\ \text{K}$.

**Conditions:** small $T - T_0$; uniform body temperature; fixed $T_0$; loss by radiation and/or still-air convection.

### Exact form
$$T - T_0 = (T_i - T_0)\,e^{-Kt}, \qquad t = \frac{1}{K}\ln\frac{T_1 - T_0}{T_2 - T_0}$$
- Excess halves in $t_{1/2} = \ln 2 / K$, again and again.
- $\ln(T - T_0)$ against $t$: straight line, slope $-K$.

### Average (approximate) form
$$\frac{T_1 - T_2}{t} = K\left[\frac{T_1 + T_2}{2} - T_0\right]$$
- Good when $T_1 - T_2$ is small compared with the excess.
- Gives $\theta_2/\theta_1 = (1 - Kt/2)/(1 + Kt/2)$, close to $e^{-Kt}$ for small $Kt$.
- Use the form the question asks for; for large drops prefer the exact form.

### Comparing bodies
- Rate of fall of temperature $\propto \dfrac{A}{mc}$ (same surface, same excess).
- Solid spheres of one material: rate $\propto 1/r$; small spheres cool faster.

### Method of cooling (specific heat of a liquid)
Same calorimeter, same level, same temperature range:
$$\frac{m_1 c_1 + C_{\text{cal}}}{t_1} = \frac{m_2 c_2 + C_{\text{cal}}}{t_2}$$

### Graphs
- $T$ vs $t$: exponential decay to $T_0$.
- $-dT/dt$ vs $(T - T_0)$: straight line through the origin.
- $-dT/dt$ vs $T$: straight line meeting the axis at $T = T_0$.

### Common mistakes
- Using $T$ instead of the excess $T - T_0$.
- Expecting equal drops in equal times.
- Forgetting the calorimeter's heat capacity in the method of cooling.
- Applying the law to very large excesses.
- Mixing the exact and average forms within one problem.`,
  practice: [
    {
      key: "thermal-properties-of-matter-cooling-p1",
      subtopic: "statement-and-derivation",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A body obeying Newton's law of cooling is placed in a room at $20^\circ\text{C}$. When the body is at $60^\circ\text{C}$, its temperature is falling at $3.0^\circ\text{C}$ per minute. At what rate is its temperature falling when it is at $40^\circ\text{C}$?`,
      options: [
        { id: "A", text: md`$1.5^\circ\text{C}$ per minute` },
        { id: "B", text: md`$2.0^\circ\text{C}$ per minute` },
        { id: "C", text: md`$0.75^\circ\text{C}$ per minute` },
        { id: "D", text: md`$2.82^\circ\text{C}$ per minute` },
      ],
      correct: "A",
      hints: [
        "The rate of cooling is proportional to the excess temperature over the surroundings, not to the body's temperature.",
        md`The excess falls from $40\ \text{K}$ to $20\ \text{K}$.`,
      ],
      solution: md`$\dfrac{dT}{dt} = -K(T - T_0)$, so the rate is proportional to the excess:

$$\frac{\text{rate at } 40^\circ\text{C}}{\text{rate at } 60^\circ\text{C}} = \frac{40 - 20}{60 - 20} = \frac12 \quad\Rightarrow\quad \text{rate} = 1.5^\circ\text{C per minute}.$$`,
      commonMistakes: [
        md`Using the ratio of body temperatures in Celsius, $\tfrac{40}{60} \times 3.0 = 2.0$.`,
        md`Using the ratio of absolute temperatures, $\tfrac{313}{333} \times 3.0 \approx 2.82$.`,
        md`Squaring the ratio of excesses, $\tfrac14 \times 3.0 = 0.75$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-cooling-p2",
      subtopic: "average-form",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      answer: 7,
      unit: "min",
      stem: md`A beaker of hot liquid cools from $70^\circ\text{C}$ to $60^\circ\text{C}$ in $5$ minutes in a room at $30^\circ\text{C}$. Using the average-temperature (approximate) form of Newton's law of cooling, find the time, in minutes, it takes to cool from $60^\circ\text{C}$ to $50^\circ\text{C}$.`,
      hints: [
        md`Use $\dfrac{T_1 - T_2}{t} = K\left[\dfrac{T_1 + T_2}{2} - T_0\right]$ for each interval.`,
        md`The average excesses are $65 - 30 = 35\ \text{K}$ and $55 - 30 = 25\ \text{K}$. Divide one equation by the other.`,
      ],
      solution: md`First interval (average temperature $65^\circ\text{C}$):

$$\frac{70 - 60}{5} = K(65 - 30) \quad\Rightarrow\quad K = \frac{2}{35}\ \text{min}^{-1}.$$

Second interval (average temperature $55^\circ\text{C}$):

$$\frac{60 - 50}{t} = \frac{2}{35}(55 - 30) = \frac{50}{35} \quad\Rightarrow\quad t = \frac{10 \times 35}{50} = 7\ \text{min}.$$

The same $10^\circ\text{C}$ drop takes longer because the excess temperature is smaller.`,
      commonMistakes: [
        "Assuming equal temperature drops take equal times (5 min).",
        md`Using the average temperature itself instead of the average excess, which gives $K = \tfrac{2}{65}$ and $t \approx 5.9\ \text{min}$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-cooling-p3",
      subtopic: "exact-form",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A hot body in a room cools according to the exact exponential form of Newton's law of cooling. Its excess temperature over the room halves every $6.0\ \text{min}$. How long does the excess take to fall from $80\ \text{K}$ to $10\ \text{K}$?`,
      options: [
        { id: "A", text: md`$18\ \text{min}$` },
        { id: "B", text: md`$10.5\ \text{min}$` },
        { id: "C", text: md`$24\ \text{min}$` },
        { id: "D", text: md`$48\ \text{min}$` },
      ],
      correct: "A",
      hints: [
        md`In the exact form, the excess falls by the same factor in each equal interval of time.`,
        md`How many halvings take $80\ \text{K}$ down to $10\ \text{K}$?`,
      ],
      solution: md`The excess decays as $\theta = \theta_i e^{-Kt}$, so it halves every $6.0\ \text{min}$ throughout:

$$80 \to 40 \to 20 \to 10\ \text{K}: \quad 3 \text{ halvings} = 3 \times 6.0 = 18\ \text{min}.$$

Equivalently, $t = \dfrac{\ln(80/10)}{\ln 2} \times 6.0 = 3 \times 6.0 = 18\ \text{min}$.`,
      commonMistakes: [
        md`Assuming the initial rate continues: $40\ \text{K}$ in the first $6\ \text{min}$ suggests $70\ \text{K}$ in $10.5\ \text{min}$, but the rate falls as the body cools.`,
        "Counting four halvings instead of three (24 min).",
        md`Treating time as proportional to the ratio of excesses: $8 \times 6.0 = 48\ \text{min}$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-cooling-p4",
      subtopic: "cooling-curves",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "single_correct",
      stem: md`A calorimeter of heat capacity $60\ \text{J K}^{-1}$ is filled to a mark with $0.10\ \text{kg}$ of water (specific heat $4200\ \text{J kg}^{-1}\,\text{K}^{-1}$), heated, and allowed to cool in a room; it takes $240\ \text{s}$ to cool from $60^\circ\text{C}$ to $50^\circ\text{C}$. It is then emptied, filled to the same mark with $0.090\ \text{kg}$ of an oil, and takes $120\ \text{s}$ to cool from $60^\circ\text{C}$ to $50^\circ\text{C}$ in the same room. What is the specific heat capacity of the oil?`,
      options: [
        { id: "A", text: md`$2000\ \text{J kg}^{-1}\,\text{K}^{-1}$` },
        { id: "B", text: md`$2333\ \text{J kg}^{-1}\,\text{K}^{-1}$` },
        { id: "C", text: md`$2667\ \text{J kg}^{-1}\,\text{K}^{-1}$` },
        { id: "D", text: md`$10\,000\ \text{J kg}^{-1}\,\text{K}^{-1}$` },
      ],
      correct: "A",
      hints: [
        "Same calorimeter, same level, same room and same temperature range: the rate of heat loss is the same in both experiments.",
        md`Heat lost $= (mc + C_{\text{cal}})\,\Delta T$. Equate $\dfrac{(mc + C_{\text{cal}})\,\Delta T}{t}$ for the two liquids.`,
      ],
      solution: md`The exposed surface, surroundings and temperature range are identical, so by Newton's law the rate of heat loss is the same in both runs. With $\Delta T = 10\ \text{K}$ in each case,

$$\frac{(0.10 \times 4200 + 60)\times 10}{240} = \frac{(0.090\,c + 60)\times 10}{120}.$$

The left side is $\dfrac{4800}{240} = 20\ \text{W}$, the common rate of heat loss. So

$$(0.090\,c + 60) \times 10 = 20 \times 120 = 2400 \quad\Rightarrow\quad 0.090\,c = 180 \quad\Rightarrow\quad c = 2000\ \text{J kg}^{-1}\,\text{K}^{-1}.$$`,
      commonMistakes: [
        md`Ignoring the calorimeter in both runs: $0.090\,c = 420 \times \tfrac{120}{240}$ gives $2333$.`,
        md`Including the calorimeter for water but forgetting to subtract it for the oil: $\tfrac{240}{0.090} \approx 2667$.`,
        md`Inverting the time ratio (the oil cools faster, so it has the smaller heat capacity): this gives $10\,000$.`,
      ],
    },
    {
      key: "thermal-properties-of-matter-cooling-p5",
      subtopic: "cooling-curves",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "multiple_correct",
      stem: md`Which of the following statements about Newton's law of cooling is/are correct? Assume the surroundings are at a constant $25^\circ\text{C}$ and the excess temperatures involved are small.`,
      options: [
        { id: "A", text: md`For a body losing heat by radiation alone, the law follows from the Stefan–Boltzmann law, and the constant $k$ in $\dfrac{dQ}{dt} = -k(T - T_0)$ is proportional to $T_0^3$, where $T_0$ is the absolute temperature of the surroundings.` },
        { id: "B", text: md`Two solid spheres of the same material and surface finish, of radii $r$ and $2r$, are at the same temperature. The initial rate of fall of temperature of the larger sphere is half that of the smaller one.` },
        { id: "C", text: md`A body takes the same time to cool from $80^\circ\text{C}$ to $70^\circ\text{C}$ as from $70^\circ\text{C}$ to $60^\circ\text{C}$.` },
        { id: "D", text: md`A graph of the rate of cooling $-dT/dt$ against the body temperature $T$ (in $^\circ\text{C}$) is a straight line passing through the origin.` },
      ],
      correct: ["A", "B"],
      hints: [
        md`Factorise $T^4 - T_0^4$ and approximate for $T$ close to $T_0$.`,
        md`The rate of fall of temperature is $\dfrac{k(T - T_0)}{mc}$, with $k \propto A$. How do $A$ and $m$ scale with $r$? For D, where is the rate zero?`,
      ],
      solution: md`- **A — correct.** $e\sigma A(T^4 - T_0^4) \approx 4e\sigma A T_0^3\,(T - T_0)$ for small $T - T_0$, so $k = 4e\sigma A T_0^3 \propto T_0^3$.
- **B — correct.** $\dfrac{dT}{dt} = -\dfrac{k}{mc}(T - T_0)$ with $k \propto A \propto r^2$ and $m \propto r^3$, so the rate $\propto 1/r$. Doubling the radius halves it.
- **C — incorrect.** The excess over $25^\circ\text{C}$ is smaller in the second interval, so the body cools more slowly and the second drop takes longer.
- **D — incorrect.** $-dT/dt = K(T - 25)$ is a straight line, but it is zero at $T = 25^\circ\text{C}$, not at $T = 0^\circ\text{C}$. It passes through the origin only when plotted against the excess $T - T_0$.`,
      commonMistakes: [
        "Rejecting B by assuming bodies of the same material cool at the same rate regardless of size.",
        "Marking D by confusing the body temperature with the excess temperature.",
      ],
    },
  ],
};
