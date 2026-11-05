import { md, type TopicContent } from "../../../types";

export const diffusionOfGases: TopicContent = {
  slug: "diffusion-of-gases",
  name: "Diffusion of gases",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "Diffusion of gases",
  },
  prerequisites: ["gas-laws-and-ideal-gas-equation", "daltons-law-of-partial-pressures"],
  subtopics: [
    { slug: "grahams-law", name: "Diffusion, effusion and Graham's law" },
    { slug: "rates-and-times", name: "Rates, times and the effect of pressure" },
    { slug: "applications", name: "Molar mass, the meeting point of two gases, and isotope enrichment" },
  ],
  objectives: [
    "Distinguish diffusion from effusion and state Graham's law in its molar-mass and density forms.",
    "Calculate relative rates, effusion times and unknown molar masses from Graham's law, including gases at different partial pressures.",
    "Locate the point where two gases released at opposite ends of a tube first meet.",
    "Explain how repeated effusion enriches the lighter component of a mixture, as in uranium enrichment.",
  ],
  misconceptions: [
    "Thinking the heavier gas diffuses faster, or that the rate is proportional to M: the rate is inversely proportional to the square root of M.",
    "Dropping the square root and using rate ∝ 1/M.",
    "Using the rate ratio for a ratio of times without inverting it: for equal volumes effused, time is proportional to the square root of M.",
    "Ignoring the partial pressures when a mixture effuses: the rate of each gas is proportional to p/√M, not to 1/√M alone.",
  ],
  keyFormulas: [
    { latex: String.raw`\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}}`, description: "Graham's law at the same temperature and pressure" },
    { latex: String.raw`r \propto \frac{p}{\sqrt{M}}`, description: "Effusion rate (moles per second) at different partial pressures, same T and opening" },
    { latex: String.raw`\frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}`, description: "Times to effuse equal volumes (or equal amounts)" },
    { latex: String.raw`\frac{x_1}{x_2} = \sqrt{\frac{M_2}{M_1}}`, description: "Distances travelled in the same time by two gases in a tube" },
  ],
  lesson: {
    title: "Diffusion of Gases and Graham's Law",
    overview: md`Light an incense stick in one corner of a room and within minutes it can be smelt across the room. A balloon filled with helium goes limp faster than one filled with air. Both effects come from the random motion of gas molecules, and both depend on how heavy the molecules are. In this lesson you will meet Graham's law, which says that lighter gases spread and leak faster in proportion to $1/\sqrt{M}$, and use it to find molar masses, predict where two gases meet in a tube, and see how uranium is enriched.`,
    sections: [
      {
        kind: "concept",
        id: "diffusion-and-effusion",
        title: "Diffusion and effusion",
        markdown: md`**Diffusion** is the spontaneous mixing of one gas with another because of the random motion of their molecules. No stirring is needed: given time, any two gases mix completely, because a uniform mixture has far more possible arrangements than a separated one.

**Effusion** is the escape of a gas through a tiny hole into a vacuum (or a region of lower pressure). The hole must be smaller than the average distance a molecule travels between collisions, so molecules pass through one at a time, without flowing as a stream.

Diffusion is slowed by countless collisions with other molecules; effusion is not. But both are faster for faster molecules, and at a given temperature lighter molecules move faster. Thomas Graham measured these rates in the 1830s and 1840s.

**Graham's law.** At the same temperature and pressure, the rate of diffusion or effusion of a gas is inversely proportional to the square root of its molar mass (or of its density, since $\rho \propto M$ at fixed $T$ and $p$):

$$r \propto \frac{1}{\sqrt{M}} \quad\Longrightarrow\quad \frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}} .$$

**Why the square root?** At a given temperature every gas has the same average kinetic energy, $\tfrac12 mu^2$. So $u^2 \propto 1/m$, and the molecular speed $u \propto 1/\sqrt{m}$. The rate at which molecules reach and pass through a hole is proportional to their speed. (The topic on molecular speeds makes this exact.)

Hydrogen ($M = 2$) effuses $\sqrt{32/2} = 4$ times as fast as oxygen ($M = 32$).`,
      },
      {
        kind: "concept",
        id: "rates-and-times",
        title: "Rates, times and partial pressures",
        markdown: md`**What "rate" means.** Rate is the amount of gas passing per unit time: moles per second, or volume per second when the volumes are measured at the same $T$ and $p$. Graham's ratio applies to either, as long as both gases are treated alike.

**Times.** If equal volumes (or equal amounts) of two gases effuse through the same hole, the time taken is inversely proportional to the rate:

$$\frac{t_1}{t_2} = \frac{r_2}{r_1} = \sqrt{\frac{M_1}{M_2}} .$$

The heavier gas takes **longer**. A common slip is to use the rate formula for a ratio of times without inverting it.

When both the volumes and the times differ, compute each rate as $r = V/t$ first, then apply Graham's law to the rates.

**Different pressures.** The number of molecules reaching a hole per second is proportional to how many there are per unit volume (that is, to the partial pressure $p$) and to their speed ($\propto 1/\sqrt{M}$). So at the same temperature and through the same hole,

$$r \propto \frac{p}{\sqrt{M}} \quad\Longrightarrow\quad \frac{r_1}{r_2} = \frac{p_1}{p_2}\sqrt{\frac{M_2}{M_1}} .$$

This is the form to use when a **mixture** effuses: each component escapes at a rate set by its own partial pressure. The gas that first escapes from a mixture is therefore richer in the lighter component than the mixture itself.`,
      },
      {
        kind: "example",
        id: "example-unknown-gas",
        title: "Worked example: identifying a gas by effusion",
        problem: md`Under identical conditions, $50\ \text{mL}$ of oxygen effuses through a pinhole in $25\ \text{s}$, while $50\ \text{mL}$ of an unknown gas $\ce{X}$ takes $50\ \text{s}$ to effuse through the same pinhole. Find the molar mass of $\ce{X}$ and suggest what it could be.`,
        solution: md`The volumes are equal, so the time is proportional to $\sqrt{M}$:

$$\frac{t_{\ce{X}}}{t_{\ce{O2}}} = \sqrt{\frac{M_{\ce{X}}}{M_{\ce{O2}}}} \quad\Longrightarrow\quad \frac{50}{25} = \sqrt{\frac{M_{\ce{X}}}{32}} .$$

Squaring, $M_{\ce{X}} = 32 \times 2^2 = 128\ \text{g mol}^{-1}$.

$\ce{X}$ takes twice as long, so it is four times as heavy as oxygen. A gas with $M \approx 128$ is hydrogen iodide, $\ce{HI}$ ($1 + 127 = 128$).

**Check the direction.** The heavier gas took longer, and $M_{\ce{X}} > M_{\ce{O2}}$. ✓`,
      },
      {
        kind: "check",
        id: "check-h2-o2",
        title: "Quick check",
        prompt: md`At the same temperature and pressure, the ratio of the rates of effusion of $\ce{H2}$ and $\ce{O2}$, $r(\ce{H2}) : r(\ce{O2})$, is:`,
        options: [
          { id: "A", text: md`$4 : 1$` },
          { id: "B", text: md`$1 : 4$` },
          { id: "C", text: md`$16 : 1$` },
          { id: "D", text: md`$1 : 16$` },
        ],
        correctOptionId: "A",
        explanation: md`$$\frac{r(\ce{H2})}{r(\ce{O2})} = \sqrt{\frac{M(\ce{O2})}{M(\ce{H2})}} = \sqrt{\frac{32}{2}} = 4.$$

The lighter gas is faster. $16 : 1$ is the ratio of the molar masses, without the square root.`,
      },
      {
        kind: "concept",
        id: "meeting-point-and-enrichment",
        title: "Where two gases meet, and enrichment by effusion",
        markdown: md`**The white ring.** Cotton wool soaked in concentrated ammonia is placed at one end of a long glass tube and cotton wool soaked in concentrated hydrochloric acid at the other. $\ce{NH3}$ and $\ce{HCl}$ gases diffuse towards each other, and where they first meet a white ring of solid $\ce{NH4Cl}$ forms:

$$\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$$

Both gases start at the same time and travel until they meet, so the distances they cover are in the ratio of their rates:

$$\frac{x_{\ce{NH3}}}{x_{\ce{HCl}}} = \sqrt{\frac{M_{\ce{HCl}}}{M_{\ce{NH3}}}} = \sqrt{\frac{36.5}{17}} = 1.47 .$$

The ring forms **closer to the HCl end**, because the lighter ammonia travels further. (In practice the gases diffuse through air, which slows both; the ratio still follows Graham's law.)

**Enrichment.** Natural uranium is about $0.7\%$ $\ce{^{235}U}$ and $99.3\%$ $\ce{^{238}U}$. Converted to the gas $\ce{UF6}$, the two isotopes give molecules of molar mass about $349.0$ and $352.0\ \text{g mol}^{-1}$. The lighter molecules effuse faster by a factor of only

$$\sqrt{\frac{352.0}{349.0}} = 1.0043 .$$

Each effusion stage multiplies the ratio $n(\ce{^{235}UF6}) : n(\ce{^{238}UF6})$ by about $1.0043$, so the gas must pass through more than a thousand stages in series to reach the few per cent of $\ce{^{235}U}$ that reactor fuel needs. The same idea, with a much larger factor, separates $\ce{H2}$ from $\ce{D2}$.

After $k$ stages, each with enrichment factor $\alpha = \sqrt{M_{\text{heavy}}/M_{\text{light}}}$, the ratio has been multiplied by $\alpha^k$.`,
      },
      {
        kind: "example",
        id: "example-white-ring",
        title: "Worked example: locating the white ring",
        problem: md`In the experiment described above, the glass tube is $100\ \text{cm}$ long. How far from the ammonia end does the ring of $\ce{NH4Cl}$ first form? (Take $M(\ce{NH3}) = 17$ and $M(\ce{HCl}) = 36.5\ \text{g mol}^{-1}$.)`,
        solution: md`Let the ring form a distance $x$ from the $\ce{NH3}$ end, so the $\ce{HCl}$ travels $100 - x$. In the same time, the distances are in the ratio of the rates:

$$\frac{x}{100 - x} = \sqrt{\frac{36.5}{17}} = 1.465 .$$

Solving,

$$x = \frac{100 \times 1.465}{1 + 1.465} = 59.4\ \text{cm}.$$

The ring forms $59.4\ \text{cm}$ from the ammonia end, that is $40.6\ \text{cm}$ from the hydrochloric acid end. It is not in the middle, because the lighter $\ce{NH3}$ diffuses faster.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Diffusion is mixing by random motion; effusion is escape through a tiny hole.
- Graham's law (same $T$, $p$): $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}} = \sqrt{\dfrac{d_2}{d_1}}$. Lighter gases are faster.
- Times for equal volumes: $\dfrac{t_1}{t_2} = \sqrt{\dfrac{M_1}{M_2}}$. The heavier gas takes longer.
- Different partial pressures: $r \propto p/\sqrt{M}$.
- Two gases from opposite ends of a tube meet closer to the end of the heavier gas: $x_1/x_2 = \sqrt{M_2/M_1}$.
- Each effusion stage enriches the lighter component by the factor $\sqrt{M_{\text{heavy}}/M_{\text{light}}}$; after $k$ stages, by its $k$th power.`,
      },
    ],
  },
  notes: md`## Diffusion of gases

### Definitions
- **Diffusion:** spontaneous intermixing of gases by random molecular motion.
- **Effusion:** escape of gas molecules through a pinhole smaller than the mean free path, into vacuum or lower pressure.

### Graham's law (same $T$ and $p$)
$$\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}}$$
Origin: equal average kinetic energy at equal $T$ means $u \propto 1/\sqrt{M}$.

### Working with rates
- Rate $= \dfrac{\text{volume (or moles) effused}}{\text{time}}$.
- Equal volumes: $\dfrac{t_1}{t_2} = \sqrt{\dfrac{M_1}{M_2}}$.
- Unequal volumes and times: find $r_1 = V_1/t_1$ and $r_2 = V_2/t_2$ first.
- Different partial pressures (same $T$, same hole):
$$\frac{r_1}{r_2} = \frac{p_1}{p_2}\sqrt{\frac{M_2}{M_1}}$$
- Composition of the first gas to effuse from a mixture: $\dfrac{n_1}{n_2}\Big|_{\text{effused}} = \dfrac{p_1}{p_2}\sqrt{\dfrac{M_2}{M_1}}$.

### Meeting point in a tube of length $L$
$$\frac{x_1}{x_2} = \sqrt{\frac{M_2}{M_1}}, \qquad x_1 = L\,\frac{\sqrt{M_2}}{\sqrt{M_1} + \sqrt{M_2}}$$
For $\ce{NH3}$ and $\ce{HCl}$, the $\ce{NH4Cl}$ ring forms nearer the $\ce{HCl}$ end.

### Enrichment
Enrichment factor per stage $\alpha = \sqrt{M_{\text{heavy}}/M_{\text{light}}}$. After $k$ stages the light : heavy ratio is multiplied by $\alpha^k$. For $\ce{UF6}$, $\alpha \approx 1.0043$; for $\ce{H2}/\ce{D2}$, $\alpha = \sqrt{2}$.

### Common mistakes
- Forgetting the square root.
- Inverting the ratio, so that the heavier gas comes out faster.
- Using the rate ratio for a ratio of times.
- Ignoring partial pressures for a mixture.
- Placing the meeting point nearer the lighter gas's end.`,
  practice: [
    {
      key: "states-of-matter-gases-and-liquids-diffusion-p1",
      subtopic: "grahams-law",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`At the same temperature and pressure, the ratio of the rate of effusion of methane to that of sulfur dioxide, $r(\ce{CH4}) : r(\ce{SO2})$, is:`,
      options: [
        { id: "A", text: md`$2 : 1$` },
        { id: "B", text: md`$1 : 2$` },
        { id: "C", text: md`$4 : 1$` },
        { id: "D", text: md`$\sqrt{2} : 1$` },
      ],
      correct: "A",
      hints: [
        md`$M(\ce{CH4}) = 16$ and $M(\ce{SO2}) = 64\ \text{g mol}^{-1}$.`,
        md`Use $\dfrac{r_1}{r_2} = \sqrt{\dfrac{M_2}{M_1}}$; the lighter gas is faster.`,
      ],
      solution: md`$$\frac{r(\ce{CH4})}{r(\ce{SO2})} = \sqrt{\frac{M(\ce{SO2})}{M(\ce{CH4})}} = \sqrt{\frac{64}{16}} = 2 .$$

So $r(\ce{CH4}) : r(\ce{SO2}) = 2 : 1$.`,
      commonMistakes: [
        md`Forgetting the square root ($4 : 1$).`,
        md`Inverting the ratio, so that the heavier gas is faster ($1 : 2$).`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-diffusion-p2",
      subtopic: "rates-and-times",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "numerical",
      answer: 33.2,
      tolerance: 0.2,
      unit: "s",
      stem: md`$100\ \text{mL}$ of helium effuses through a small hole in $10.0\ \text{s}$. Under the same conditions, how long will $100\ \text{mL}$ of carbon dioxide take to effuse through the same hole? Give your answer in seconds, correct to one decimal place. (Take $M(\ce{He}) = 4$ and $M(\ce{CO2}) = 44\ \text{g mol}^{-1}$.)`,
      hints: [
        "For equal volumes, the time is inversely proportional to the rate.",
        md`$\dfrac{t(\ce{CO2})}{t(\ce{He})} = \sqrt{\dfrac{M(\ce{CO2})}{M(\ce{He})}} = \sqrt{11}$.`,
      ],
      solution: md`For equal volumes, $t \propto \sqrt{M}$:

$$t(\ce{CO2}) = t(\ce{He})\sqrt{\frac{M(\ce{CO2})}{M(\ce{He})}} = 10.0 \times \sqrt{\frac{44}{4}} = 10.0 \times 3.317 = 33.2\ \text{s}.$$

The heavier gas takes longer, as expected.`,
      commonMistakes: [
        md`Inverting the ratio: $10.0/3.317 = 3.0\ \text{s}$ would make the heavier gas faster.`,
        md`Leaving out the square root: $10.0 \times 11 = 110\ \text{s}$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-diffusion-p3",
      subtopic: "rates-and-times",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A vessel contains a mixture of oxygen and helium in which the partial pressure of oxygen is four times that of helium. The mixture begins to effuse through a pinhole. The initial ratio of the rates of effusion (in moles per second) of oxygen to helium is:`,
      options: [
        { id: "A", text: md`$\sqrt{2} : 1$` },
        { id: "B", text: md`$1 : 2\sqrt{2}$` },
        { id: "C", text: md`$8\sqrt{2} : 1$` },
        { id: "D", text: md`$1 : 2$` },
      ],
      correct: "A",
      hints: [
        md`Each gas effuses at a rate proportional to its own partial pressure and to $1/\sqrt{M}$.`,
        md`$\dfrac{r(\ce{O2})}{r(\ce{He})} = \dfrac{p(\ce{O2})}{p(\ce{He})}\sqrt{\dfrac{M(\ce{He})}{M(\ce{O2})}} = 4\sqrt{\dfrac{4}{32}}$.`,
      ],
      solution: md`For effusion at the same temperature through the same hole, $r \propto p/\sqrt{M}$:

$$\frac{r(\ce{O2})}{r(\ce{He})} = \frac{p(\ce{O2})}{p(\ce{He})}\sqrt{\frac{M(\ce{He})}{M(\ce{O2})}} = 4 \times \sqrt{\frac{4}{32}} = \frac{4}{2\sqrt{2}} = \sqrt{2} .$$

So the ratio is $\sqrt{2} : 1$. Oxygen molecules are four times as numerous but each is $2\sqrt{2}$ times slower.`,
      commonMistakes: [
        md`Ignoring the partial pressures ($1 : 2\sqrt{2}$).`,
        md`Inverting the square-root factor ($4 \times \sqrt{8} = 8\sqrt{2}$).`,
        md`Using $1/M$ instead of $1/\sqrt{M}$: $4 \times \tfrac{4}{32} = \tfrac{1}{2}$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-diffusion-p4",
      subtopic: "applications",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`Ammonia gas and hydrogen bromide gas are released at the same moment from opposite ends of a $100\ \text{cm}$ glass tube. A white deposit of $\ce{NH4Br}$ first forms where the gases meet. Its distance from the ammonia end is closest to: (Take $M(\ce{NH3}) = 17$ and $M(\ce{HBr}) = 81\ \text{g mol}^{-1}$.)`,
      options: [
        { id: "A", text: md`$31.4\ \text{cm}$` },
        { id: "B", text: md`$50.0\ \text{cm}$` },
        { id: "C", text: md`$68.6\ \text{cm}$` },
        { id: "D", text: md`$82.7\ \text{cm}$` },
      ],
      correct: "C",
      hints: [
        "In the same time, each gas travels a distance proportional to its rate of diffusion.",
        md`$\dfrac{x(\ce{NH3})}{x(\ce{HBr})} = \sqrt{\dfrac{81}{17}}$ and $x(\ce{NH3}) + x(\ce{HBr}) = 100\ \text{cm}$.`,
      ],
      solution: md`$$\frac{x(\ce{NH3})}{x(\ce{HBr})} = \sqrt{\frac{81}{17}} = 2.183 .$$

With $x(\ce{NH3}) + x(\ce{HBr}) = 100\ \text{cm}$:

$$x(\ce{NH3}) = \frac{100 \times 2.183}{1 + 2.183} = 68.6\ \text{cm}.$$

The deposit forms nearer the $\ce{HBr}$ end, because the lighter ammonia travels further.`,
      commonMistakes: [
        md`Giving the distance from the wrong end ($31.4\ \text{cm}$).`,
        md`Dropping the square root, $x(\ce{NH3})/x(\ce{HBr}) = 81/17$, which gives $82.7\ \text{cm}$.`,
      ],
    },
    {
      key: "states-of-matter-gases-and-liquids-diffusion-p5",
      subtopic: "applications",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      answer: 6,
      stem: md`An equimolar mixture of $\ce{H2}$ and $\ce{D2}$ is enriched by repeated effusion: in each stage, the first small portion of gas to effuse is collected and used as the feed for the next stage. Assume each stage multiplies the mole ratio $n(\ce{H2}) : n(\ce{D2})$ by the ideal Graham factor. What is the minimum number of stages needed for the collected gas to have $n(\ce{H2}) : n(\ce{D2})$ of at least $8 : 1$? (Take $M(\ce{H2}) = 2$ and $M(\ce{D2}) = 4\ \text{g mol}^{-1}$.)`,
      hints: [
        md`The enrichment factor per stage is $\sqrt{M(\ce{D2})/M(\ce{H2})}$.`,
        md`After $k$ stages, starting from $1 : 1$, the ratio is $(\sqrt{2})^k : 1$. Solve $(\sqrt{2})^k \ge 8$.`,
      ],
      solution: md`The first gas to effuse from a mixture has

$$\frac{n(\ce{H2})}{n(\ce{D2})}\bigg|_{\text{effused}} = \frac{n(\ce{H2})}{n(\ce{D2})}\bigg|_{\text{feed}} \times \sqrt{\frac{M(\ce{D2})}{M(\ce{H2})}} ,$$

so each stage multiplies the ratio by $\alpha = \sqrt{4/2} = \sqrt{2}$. Starting from $1 : 1$, after $k$ stages the ratio is $(\sqrt{2})^k = 2^{k/2}$.

$$2^{k/2} \ge 8 = 2^3 \quad\Longrightarrow\quad k \ge 6 .$$

Six stages are needed: $(\sqrt{2})^6 = 8$.`,
      commonMistakes: [
        md`Using the factor $M(\ce{D2})/M(\ce{H2}) = 2$ without the square root, which gives 3 stages.`,
        md`Adding the factor each stage instead of multiplying by it.`,
      ],
    },
  ],
};
