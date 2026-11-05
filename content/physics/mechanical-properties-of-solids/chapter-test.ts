import { md, type TestContent } from "../../types";

const BOTH = ["jee_main", "jee_advanced"] as const;

export const chapterTest: TestContent = {
  slug: "mechanical-properties-of-solids-chapter-test",
  title: "Chapter Test: Mechanical Properties of Solids",
  description: md`A 60-minute timed test on all four topics of the chapter: stress and strain, Hooke's law, Young's modulus, and the bulk modulus and modulus of rigidity. It follows the JEE Main format, with a JEE Advanced-style section at the end.`,
  durationMinutes: 60,
  instructions: md`### Before you begin

- The test has **18 questions** in three sections and lasts **60 minutes**. The timer starts when you press *Start* and cannot be paused.
- Your answers are saved automatically. When time runs out, the test is submitted with the answers saved so far.
- Take $g = 10\ \text{m/s}^2$ unless a question says otherwise. Treat wires as light unless their mass is given.

### Marking scheme

| Section | Questions | Correct | Incorrect | Not answered |
|---|---|---|---|---|
| A — Single correct | 10 | $+4$ | $-1$ | $0$ |
| B — Numerical value | 5 | $+4$ | $-1$ | $0$ |
| C — One or more correct | 3 | up to $+4$ | $-2$ | $0$ |

**Section B.** Enter a number in the unit asked for. Where a question asks for a rounded value, answers within the stated tolerance are accepted.

**Section C (JEE Advanced partial marking).** One or more of the four options may be correct. For each question:

- **+4** if you choose exactly all the correct options;
- **+3** if all four options are correct but you choose only three of them;
- **+2** if three or more options are correct but you choose only two, and both are correct;
- **+1** if two or more options are correct but you choose only one, and it is correct;
- **0** if you choose no option;
- **−2** in every other case (for example, if you choose any incorrect option).

The organising IIT announces the exact scheme in each year's paper, so it can change. Guessing is penalised in every section: skip a question rather than guess blindly.`,
  sections: [
    {
      title: "Section A — Single correct",
      instructions: md`Each question has four options, of which **exactly one** is correct. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "mechanical-properties-of-solids-ct-q1",
          topic: "elastic-behaviour-stress-strain",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`A copper wire is loaded until the stress in it lies between its elastic limit and its ultimate tensile strength, and the load is then removed completely. The wire:`,
          options: [
            { id: "A", text: "returns to its original length, because the stress was below the ultimate tensile strength" },
            { id: "B", text: "remains permanently longer than its original length" },
            { id: "C", text: "breaks as soon as the load is removed" },
            { id: "D", text: "becomes slightly shorter than its original length" },
          ],
          correct: "B",
          hints: [
            "Which region of the stress-strain curve lies between the elastic limit and the ultimate tensile strength?",
            "In the plastic region, unloading follows a line roughly parallel to the initial straight part.",
          ],
          solution: md`Between the elastic limit (yield point) and the ultimate tensile strength lies the **plastic region**. When the load is removed there, the wire contracts along a line roughly parallel to the initial straight part of the curve, but this line meets the strain axis at a non-zero strain. The wire keeps a **permanent set**: it stays longer than it was. Full recovery happens only if the stress never exceeds the elastic limit.`,
          commonMistakes: [
            "Confusing the ultimate tensile strength with the elastic limit: recovery is guaranteed only below the elastic limit.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q2",
          topic: "elastic-behaviour-stress-strain",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`Which of the following quantities has the same dimensions as stress?`,
          options: [
            { id: "A", text: "Energy per unit volume" },
            { id: "B", text: "Force per unit length" },
            { id: "C", text: "Momentum per unit area" },
            { id: "D", text: "Power per unit area" },
          ],
          correct: "A",
          hints: [
            md`Stress is force per unit area, with dimensions $[\text{M}\text{L}^{-1}\text{T}^{-2}]$.`,
            md`Energy has dimensions $[\text{M}\text{L}^{2}\text{T}^{-2}]$. Divide by a volume.`,
          ],
          solution: md`Stress $= F/A$ has dimensions $[\text{M}\text{L}\text{T}^{-2}]/[\text{L}^2] = [\text{M}\text{L}^{-1}\text{T}^{-2}]$.

- **A:** $[\text{M}\text{L}^{2}\text{T}^{-2}]/[\text{L}^3] = [\text{M}\text{L}^{-1}\text{T}^{-2}]$. Same.
- **B:** $[\text{M}\text{L}\text{T}^{-2}]/[\text{L}] = [\text{M}\text{T}^{-2}]$.
- **C:** $[\text{M}\text{L}\text{T}^{-1}]/[\text{L}^2] = [\text{M}\text{L}^{-1}\text{T}^{-1}]$.
- **D:** $[\text{M}\text{L}^{2}\text{T}^{-3}]/[\text{L}^2] = [\text{M}\text{T}^{-3}]$.

This is why the elastic energy density $\tfrac12\,\text{stress} \times \text{strain}$ comes out in $\text{J/m}^3 = \text{Pa}$.`,
          commonMistakes: ["Choosing B: force per unit length is the unit of surface tension, not of stress."],
        },
        {
          key: "mechanical-properties-of-solids-ct-q3",
          topic: "elastic-behaviour-stress-strain",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A goods lift of total mass $800\ \text{kg}$ in a warehouse hangs from a steel cable of cross-sectional area $2.0\ \text{cm}^2$. For safety, the stress in the cable must never exceed $6.0 \times 10^{7}\ \text{Pa}$. What is the greatest upward acceleration the lift may be given? (Neglect the mass of the cable.)`,
          options: [
            { id: "A", text: md`$5.0\ \text{m/s}^2$` },
            { id: "B", text: md`$15\ \text{m/s}^2$` },
            { id: "C", text: md`$25\ \text{m/s}^2$` },
            { id: "D", text: md`$140\ \text{m/s}^2$` },
          ],
          correct: "A",
          hints: [
            "The largest allowed tension is the safe stress times the area.",
            md`For upward acceleration $a$: $T - mg = ma$.`,
          ],
          solution: md`Largest allowed tension: $T_{\max} = (6.0 \times 10^{7})(2.0 \times 10^{-4}) = 1.2 \times 10^{4}\ \text{N}$.

Newton's second law for the lift: $T - mg = ma$, so

$$a_{\max} = \frac{T_{\max}}{m} - g = \frac{1.2 \times 10^{4}}{800} - 10 = 15 - 10 = 5.0\ \text{m/s}^2.$$`,
          commonMistakes: [
            md`Forgetting the weight and answering $T/m = 15\ \text{m/s}^2$.`,
            md`Converting $2.0\ \text{cm}^2$ as $2.0 \times 10^{-3}\ \text{m}^2$.`,
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q4",
          topic: "hookes-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 75,
          type: "single_correct",
          stem: md`A wire obeying Hooke's law is stretched slowly from its natural length by an extension $x$, which needs work $W$. How much more work is needed to stretch it slowly from extension $x$ to extension $2x$?`,
          options: [
            { id: "A", text: md`$W$` },
            { id: "B", text: md`$2W$` },
            { id: "C", text: md`$3W$` },
            { id: "D", text: md`$4W$` },
          ],
          correct: "C",
          hints: [
            md`The stored energy at extension $x$ is $\tfrac12 kx^2$.`,
            "The extra work is the difference between the energies at 2x and at x.",
          ],
          solution: md`$W = \tfrac12 kx^2$. At extension $2x$ the stored energy is $\tfrac12 k(2x)^2 = 4W$. The extra work is

$$4W - W = 3W.$$

On the force-extension graph, the second stretch covers a trapezium three times the area of the first triangle, because the force is larger throughout it.`,
          commonMistakes: [
            md`Answering $W$ by assuming equal extensions need equal work: the force is larger during the second stretch.`,
            md`Answering $4W$: that is the total work from $0$ to $2x$, not the extra work.`,
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q5",
          topic: "hookes-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Two wires of the same material and the same length have radii $r$ and $2r$. Each carries the same load, within the proportional limit. What is the ratio of the elastic energy stored **per unit volume** in the thinner wire to that in the thicker wire?`,
          options: [
            { id: "A", text: md`$16 : 1$` },
            { id: "B", text: md`$4 : 1$` },
            { id: "C", text: md`$1 : 16$` },
            { id: "D", text: md`$2 : 1$` },
          ],
          correct: "A",
          hints: [
            md`Energy density $u = \dfrac{\text{stress}^2}{2Y}$.`,
            md`For the same load, stress $\propto 1/r^2$.`,
          ],
          solution: md`For the same load, the stress in the thinner wire is $(2r)^2/r^2 = 4$ times larger. The energy density is

$$u = \frac{\text{stress}^2}{2Y} \quad\Rightarrow\quad \frac{u_{\text{thin}}}{u_{\text{thick}}} = 4^2 = 16.$$

(The **total** energy ratio is $4 : 1$, because the thinner wire has a quarter of the volume.)`,
          commonMistakes: [md`Choosing $4 : 1$: that is the ratio of the total energies, $U = F^2L/(2AY) \propto 1/r^2$, not of the energies per unit volume.`],
        },
        {
          key: "mechanical-properties-of-solids-ct-q6",
          topic: "youngs-modulus",
          exams: [...BOTH],
          difficulty: 2,
          estimatedSeconds: 60,
          type: "single_correct",
          stem: md`The Young's modulus of a perfectly rigid body would be:`,
          options: [
            { id: "A", text: "zero" },
            { id: "B", text: "infinite" },
            { id: "C", text: "equal to the stress applied to it" },
            { id: "D", text: "dependent on the load applied" },
          ],
          correct: "B",
          hints: [
            "What strain does a perfectly rigid body show under any stress?",
            md`$Y = \text{stress}/\text{strain}$.`,
          ],
          solution: md`A perfectly rigid body does not deform, so its strain is zero for any finite stress. Then $Y = \text{stress}/\text{strain} \to \infty$. Real materials have large but finite $Y$; the more rigid the material, the larger its Young's modulus.`,
          commonMistakes: ["Choosing zero, by reading zero strain as zero modulus."],
        },
        {
          key: "mechanical-properties-of-solids-ct-q7",
          topic: "youngs-modulus",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`Wire P has length $L$ and radius $2r$; wire Q, of the same material, has length $2L$ and radius $r$. What is the ratio of the load on P to the load on Q that gives the two wires equal extensions?`,
          options: [
            { id: "A", text: md`$8 : 1$` },
            { id: "B", text: md`$4 : 1$` },
            { id: "C", text: md`$2 : 1$` },
            { id: "D", text: md`$1 : 8$` },
          ],
          correct: "A",
          hints: [
            md`From $\Delta L = \dfrac{FL}{\pi r^2 Y}$, the load for a given extension is $F = \dfrac{\pi r^2 Y \Delta L}{L}$.`,
            md`So $F \propto r^2/L$.`,
          ],
          solution: md`For equal $\Delta L$ and the same $Y$, $F \propto r^2/L$:

$$\frac{F_P}{F_Q} = \frac{(2r)^2/L}{r^2/(2L)} = \frac{4}{1/2} = 8.$$

The ratio is $8 : 1$.`,
          commonMistakes: [
            md`Using $r$ instead of $r^2$ (or ignoring the lengths), which gives $4 : 1$.`,
            "Ignoring the radii, which gives 2 : 1.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q8",
          topic: "youngs-modulus",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "single_correct",
          stem: md`A uniform rod of length $L$, cross-sectional area $A$ and Young's modulus $Y$ lies on a smooth horizontal floor. A constant horizontal force $F$ is applied to one end, along the rod, and the rod accelerates. Once the motion is steady, the elongation of the rod is:`,
          options: [
            { id: "A", text: md`$\dfrac{FL}{AY}$` },
            { id: "B", text: md`$\dfrac{FL}{2AY}$` },
            { id: "C", text: md`$\dfrac{2FL}{AY}$` },
            { id: "D", text: md`zero, because nothing holds the other end` },
          ],
          correct: "B",
          hints: [
            "Every part of the rod has the same acceleration a = F/M. What force must the material behind a given section provide?",
            md`At a distance $x$ from the free (rear) end, the tension accelerates the length $x$ behind it: $T(x) = Fx/L$.`,
          ],
          solution: md`The rod accelerates at $a = F/M$. Consider the section a distance $x$ from the rear (free) end. The tension there must accelerate the piece of mass $Mx/L$ behind it:

$$T(x) = \frac{Mx}{L} \cdot \frac{F}{M} = \frac{Fx}{L}.$$

The tension rises linearly from $0$ at the rear to $F$ at the front. A small element $dx$ stretches by $\dfrac{T(x)\,dx}{AY}$, so

$$\Delta L = \int_0^L \frac{Fx}{LAY}\,dx = \frac{FL}{2AY}.$$

It is the same mathematics as a wire stretched by its own weight: on average the rod carries half the applied force.`,
          commonMistakes: [
            md`Assuming the whole rod carries tension $F$, as if its far end were fixed.`,
            "Thinking a freely accelerating rod cannot stretch: its rear must be pulled along by the material in front of it.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q9",
          topic: "bulk-modulus-and-modulus-of-rigidity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A solid rubber ball is lowered into a deep freshwater reservoir. The bulk modulus of the rubber is $2.0 \times 10^{9}\ \text{Pa}$. At what depth has the extra pressure due to the water above the ball reduced its volume by $0.050\%$? (Density of water $1000\ \text{kg/m}^3$.)`,
          options: [
            { id: "A", text: md`$100\ \text{m}$` },
            { id: "B", text: md`$1000\ \text{m}$` },
            { id: "C", text: md`$10\ \text{m}$` },
            { id: "D", text: md`$10\ \text{km}$` },
          ],
          correct: "A",
          hints: [
            md`$0.050\% = 5.0 \times 10^{-4}$. The required pressure is $\Delta p = B\,|\Delta V|/V$.`,
            md`Then $\Delta p = \rho g h$.`,
          ],
          solution: md`$$\Delta p = B\,\frac{|\Delta V|}{V} = (2.0 \times 10^{9})(5.0 \times 10^{-4}) = 1.0 \times 10^{6}\ \text{Pa}.$$

$$h = \frac{\Delta p}{\rho g} = \frac{1.0 \times 10^{6}}{1000 \times 10} = 100\ \text{m}.$$`,
          commonMistakes: [
            md`Converting $0.050\%$ to $5.0 \times 10^{-3}$, which gives $1000\ \text{m}$.`,
            md`Using $0.050$ itself as the fraction, which gives $10\ \text{km}$.`,
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q10",
          topic: "bulk-modulus-and-modulus-of-rigidity",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "single_correct",
          stem: md`A metal cube of edge $20\ \text{cm}$ has its lower face fixed. A tangential force of $4.0 \times 10^{5}\ \text{N}$ applied uniformly over its upper face displaces that face by $0.025\ \text{mm}$ relative to the lower face. The modulus of rigidity of the metal is:`,
          options: [
            { id: "A", text: md`$8.0 \times 10^{10}\ \text{Pa}$` },
            { id: "B", text: md`$1.6 \times 10^{10}\ \text{Pa}$` },
            { id: "C", text: md`$4.0 \times 10^{11}\ \text{Pa}$` },
            { id: "D", text: md`$8.0 \times 10^{6}\ \text{Pa}$` },
          ],
          correct: "A",
          hints: [
            md`Shearing stress $=$ force over the area of the upper face, $(0.20\ \text{m})^2$.`,
            md`Shear strain $= \Delta x/L$ with $L = 0.20\ \text{m}$.`,
          ],
          solution: md`Shearing stress: $\dfrac{4.0 \times 10^{5}}{(0.20)^2} = 1.0 \times 10^{7}\ \text{Pa}$.

Shear strain: $\dfrac{0.025 \times 10^{-3}}{0.20} = 1.25 \times 10^{-4}$.

$$G = \frac{1.0 \times 10^{7}}{1.25 \times 10^{-4}} = 8.0 \times 10^{10}\ \text{Pa},$$

close to the value for steel.`,
          commonMistakes: [
            md`Using the edge ($0.20\ \text{m}$) as the area, which gives $1.6 \times 10^{10}\ \text{Pa}$.`,
            md`Using the displacement itself as the strain, which gives $4.0 \times 10^{11}\ \text{Pa}$.`,
            md`Leaving the area as $400\ \text{cm}^2$ in SI arithmetic, which gives $8.0 \times 10^{6}\ \text{Pa}$.`,
          ],
        },
      ],
    },
    {
      title: "Section B — Numerical value",
      instructions: md`Enter a numerical answer in the unit asked for. $+4$ for a correct answer, $-1$ for an incorrect answer, $0$ if not answered.`,
      marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" },
      questions: [
        {
          key: "mechanical-properties-of-solids-ct-q11",
          topic: "elastic-behaviour-stress-strain",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          answer: 450,
          unit: "N",
          stem: md`A copper wire $1.0\ \text{mm}$ in diameter and $1.0\ \text{m}$ long breaks when the tension in it reaches $200\ \text{N}$. Find the tension, in newtons, at which a copper wire $1.5\ \text{mm}$ in diameter and $2.0\ \text{m}$ long will break.`,
          hints: [
            "Breaking occurs at a fixed breaking stress, which is a property of copper.",
            md`Breaking force $=$ breaking stress $\times$ area, so it scales as $d^2$. Does the length matter?`,
          ],
          solution: md`The breaking stress is the same for both wires, so the breaking force is proportional to the cross-sectional area, that is, to $d^2$. The length does not matter.

$$F_2 = F_1\left(\frac{d_2}{d_1}\right)^2 = 200 \times (1.5)^2 = 450\ \text{N}.$$`,
          commonMistakes: [
            "Multiplying by the length ratio as well: a longer wire stretches more but breaks at the same force.",
            "Scaling with the diameter instead of its square (300 N).",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q12",
          topic: "hookes-law",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 150,
          type: "integer",
          answer: 400,
          unit: "mJ",
          stem: md`A steel wire ($Y = 2.0 \times 10^{11}\ \text{Pa}$) of length $2.0\ \text{m}$ is joined end to end with a brass wire ($Y = 1.0 \times 10^{11}\ \text{Pa}$) of length $1.0\ \text{m}$. Both have a cross-sectional area of $1.0\ \text{mm}^2$. The composite wire hangs vertically and carries a $20\ \text{kg}$ load. Find the total elastic energy stored in the two wires, in millijoules.`,
          hints: [
            md`Both wires carry the same tension, $200\ \text{N}$.`,
            md`Find each extension from $\Delta L = FL/(AY)$, then $U = \tfrac12 F(\Delta L_1 + \Delta L_2)$.`,
          ],
          solution: md`Tension in both wires: $F = 20 \times 10 = 200\ \text{N}$; $A = 1.0 \times 10^{-6}\ \text{m}^2$.

$$\Delta L_{\text{steel}} = \frac{200 \times 2.0}{(1.0 \times 10^{-6})(2.0 \times 10^{11})} = 2.0 \times 10^{-3}\ \text{m}, \qquad \Delta L_{\text{brass}} = \frac{200 \times 1.0}{(1.0 \times 10^{-6})(1.0 \times 10^{11})} = 2.0 \times 10^{-3}\ \text{m}.$$

$$U = \tfrac12 F(\Delta L_{\text{steel}} + \Delta L_{\text{brass}}) = \tfrac12 \times 200 \times 4.0 \times 10^{-3} = 0.40\ \text{J} = 400\ \text{mJ}.$$`,
          commonMistakes: [
            md`Leaving out the $\tfrac12$ and getting $800\ \text{mJ}$.`,
            "Giving the two wires different tensions: in series the tension is the same throughout.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q13",
          topic: "youngs-modulus",
          exams: [...BOTH],
          difficulty: 3,
          estimatedSeconds: 90,
          type: "integer",
          answer: 48,
          unit: "N",
          stem: md`A steel wire of cross-sectional area $1.0\ \text{mm}^2$ is fixed between two rigid supports so that it is just taut, with zero tension, at $35\ ^\circ\text{C}$. Find the tension in the wire, in newtons, when the temperature falls to $15\ ^\circ\text{C}$. For steel, $Y = 2.0 \times 10^{11}\ \text{Pa}$ and $\alpha = 1.2 \times 10^{-5}\ \text{K}^{-1}$. Neglect any movement of the supports.`,
          hints: [
            "On cooling, the wire would contract freely. The supports prevent this, so the wire is stretched.",
            md`Tension $= YA\alpha\,\Delta T$.`,
          ],
          solution: md`The wire would contract by $\alpha L\,\Delta T$, but the supports keep its length fixed, so it is under a tensile strain $\alpha\,\Delta T$:

$$T = YA\alpha\,\Delta T = (2.0 \times 10^{11})(1.0 \times 10^{-6})(1.2 \times 10^{-5})(20) = 48\ \text{N}.$$`,
          commonMistakes: [
            "Expecting the length of the wire to be needed: it cancels.",
            md`Converting $1.0\ \text{mm}^2$ as $10^{-3}\ \text{m}^2$.`,
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q14",
          topic: "bulk-modulus-and-modulus-of-rigidity",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 150,
          type: "numerical",
          answer: 13.5,
          tolerance: 0.1,
          unit: "MPa",
          stem: md`A liquid completely fills a rigid, sealed steel container. The liquid has bulk modulus $2.5 \times 10^{10}\ \text{Pa}$ and coefficient of volume expansion $1.8 \times 10^{-4}\ \text{K}^{-1}$. The container is heated by $3.0\ \text{K}$. Neglecting the expansion of the container, find the rise in the pressure of the liquid, in megapascals, to one decimal place.`,
          hints: [
            md`If free, the liquid would expand by the fraction $\gamma\,\Delta T$.`,
            md`The container squeezes it back by that fraction, which requires a pressure rise $\Delta p = B \times \gamma\,\Delta T$.`,
          ],
          solution: md`Free expansion would increase the volume by the fraction

$$\frac{\Delta V}{V} = \gamma\,\Delta T = (1.8 \times 10^{-4})(3.0) = 5.4 \times 10^{-4}.$$

The rigid container keeps the volume fixed, so the liquid must be compressed by this fraction. The pressure needed is

$$\Delta p = B\,\frac{\Delta V}{V} = (2.5 \times 10^{10})(5.4 \times 10^{-4}) = 1.35 \times 10^{7}\ \text{Pa} = 13.5\ \text{MPa}.$$

That is over $130$ atmospheres for a $3\ \text{K}$ rise, which is why liquid-filled thermometers and sealed pipes always leave space for expansion.`,
          commonMistakes: [
            md`Treating $\gamma$ as a linear coefficient and multiplying by 3, which gives $40.5\ \text{MPa}$.`,
            "Dividing by B instead of multiplying.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q15",
          topic: "hookes-law",
          exams: [...BOTH],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "integer",
          answer: 80,
          unit: "cm",
          stem: md`A light rigid rod $1.2\ \text{m}$ long hangs horizontally from two vertical wires A and B attached at its two ends. The wires are of the same material and the same natural length; A has a cross-sectional area of $1.0\ \text{mm}^2$ and B of $2.0\ \text{mm}^2$, and their upper ends are fixed at the same height. At what distance from the end attached to A, in centimetres, must a load be hung so that the rod stays horizontal?`,
          hints: [
            "For the rod to stay horizontal, both wires must stretch by the same amount.",
            md`Equal extensions mean tensions in proportion to $k = YA/L$, so $T_B = 2T_A$. Then balance torques about the load.`,
          ],
          solution: md`The rod stays horizontal only if both wires have the same extension. With the same $Y$ and $L$, each wire's force constant is proportional to its area, so

$$\frac{T_B}{T_A} = \frac{A_B}{A_A} = 2.$$

Let the load hang a distance $x$ from A. Taking torques about the point where the load hangs (the rod is light):

$$T_A\,x = T_B\,(1.2 - x) \quad\Rightarrow\quad x = 2(1.2 - x) \quad\Rightarrow\quad x = 0.80\ \text{m} = 80\ \text{cm}.$$

The load hangs nearer the stiffer wire B, which takes two-thirds of it.`,
          commonMistakes: [
            "Hanging the load at the middle: that gives equal tensions and hence unequal extensions.",
            "Putting the load nearer the thinner wire (40 cm from A), which reverses the torque balance.",
          ],
        },
      ],
    },
    {
      title: "Section C — One or more correct (JEE Advanced style)",
      instructions: md`Each question has four options, of which **one or more** may be correct. JEE Advanced partial marking applies (see the instructions): up to $+4$, and $-2$ if any incorrect option is chosen.`,
      marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" },
      questions: [
        {
          key: "mechanical-properties-of-solids-ct-q16",
          topic: "elastic-behaviour-stress-strain",
          exams: ["jee_advanced"],
          difficulty: 3,
          estimatedSeconds: 120,
          type: "multiple_correct",
          stem: md`Which of the following statements about stress-strain behaviour is/are correct?`,
          options: [
            { id: "A", text: "A wire stressed beyond its elastic limit and then unloaded does not return to its original length." },
            { id: "B", text: "Rubber obeys Hooke's law over the whole range of strain in which it recovers its length." },
            { id: "C", text: "For a brittle material, the fracture point lies close to the elastic limit." },
            { id: "D", text: "The ultimate tensile strength is the stress at the end of the straight part of the stress-strain curve." },
          ],
          correct: ["A", "C"],
          hints: [
            "Recall the order of the labelled points on the curve: proportional limit, elastic limit, ultimate tensile strength, fracture.",
            "Does rubber's stress-strain curve have a straight part?",
          ],
          solution: md`- **A — correct.** Beyond the elastic limit the wire is in the plastic region and keeps a permanent set when unloaded.
- **B — incorrect.** Rubber is an elastomer: it recovers from large strains, but its stress-strain curve is not a straight line, so it does not obey Hooke's law over that range.
- **C — correct.** A brittle material has almost no plastic region; it fractures soon after the elastic limit.
- **D — incorrect.** The end of the straight part is the **proportional limit**. The ultimate tensile strength is the maximum stress on the curve, reached well into the plastic region.`,
          commonMistakes: [
            "Equating recoverable (elastic) behaviour with linear (Hookean) behaviour.",
            "Mixing up the proportional limit and the ultimate tensile strength.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q17",
          topic: "youngs-modulus",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 180,
          type: "multiple_correct",
          stem: md`Wire P has length $L$ and radius $r$. Wire Q, of the same material, has length $2L$ and radius $2r$. Each carries the same load $F$, within the proportional limit. Which of the following is/are correct?`,
          options: [
            { id: "A", text: "The extension of Q is half the extension of P." },
            { id: "B", text: "The stress in Q is one-quarter of the stress in P." },
            { id: "C", text: "The strain in Q is one-quarter of the strain in P." },
            { id: "D", text: "The elastic energy stored in Q is twice that stored in P." },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`Stress $\propto F/r^2$; strain $=$ stress$/Y$; extension $=$ strain $\times$ length.`,
            md`Energy stored $= \tfrac12 F\,\Delta L$, with the same $F$ for both.`,
          ],
          solution: md`- **B — correct.** Stress $= F/(\pi r^2)$; Q has four times the area, so a quarter of the stress.
- **C — correct.** Same material, so strain $=$ stress$/Y$ is also a quarter.
- **A — correct.** Extension $=$ strain $\times$ length $= \tfrac14 \times 2 = \tfrac12$ of P's. (Directly: $\Delta L \propto L/r^2 = 2/4$.)
- **D — incorrect.** $U = \tfrac12 F\,\Delta L$ with the same $F$, so $U_Q = \tfrac12 U_P$, not $2U_P$.`,
          commonMistakes: [
            "Assuming the longer wire must stretch more, without accounting for its larger area.",
            "Scaling the energy with the volume of the wire: for the same load, the energy follows the extension.",
          ],
        },
        {
          key: "mechanical-properties-of-solids-ct-q18",
          topic: "bulk-modulus-and-modulus-of-rigidity",
          exams: ["jee_advanced"],
          difficulty: 4,
          estimatedSeconds: 210,
          type: "multiple_correct",
          stem: md`A metal cube of edge $10\ \text{cm}$ has bulk modulus $1.0 \times 10^{11}\ \text{Pa}$ and modulus of rigidity $4.0 \times 10^{10}\ \text{Pa}$. In experiment (i), it is placed in a chamber where the pressure is raised by $3.0 \times 10^{7}\ \text{Pa}$. In experiment (ii), with no extra pressure, its lower face is fixed and a tangential force of $2.0 \times 10^{5}\ \text{N}$ is applied uniformly over its upper face. Which of the following is/are correct?`,
          options: [
            { id: "A", text: md`In (i), the volume of the cube decreases by $3.0 \times 10^{-4}$ of its original volume.` },
            { id: "B", text: md`In (i), each edge of the cube becomes shorter by $10\ \mu\text{m}$.` },
            { id: "C", text: md`In (ii), the shear strain is $5.0 \times 10^{-4}$.` },
            { id: "D", text: md`In (ii), the upper face moves by $0.50\ \text{mm}$ relative to the lower face.` },
          ],
          correct: ["A", "B", "C"],
          hints: [
            md`(i): $|\Delta V|/V = \Delta p/B$, and for a cube $\Delta a/a = \tfrac13\,\Delta V/V$.`,
            md`(ii): shearing stress $= F/a^2$, strain $=$ stress$/G$, shift $=$ strain $\times a$.`,
          ],
          solution: md`**(i)** $\dfrac{|\Delta V|}{V} = \dfrac{3.0 \times 10^{7}}{1.0 \times 10^{11}} = 3.0 \times 10^{-4}$, so **A is correct**. Each edge shrinks by one-third of this fraction: $\Delta a = (1.0 \times 10^{-4})(0.10\ \text{m}) = 1.0 \times 10^{-5}\ \text{m} = 10\ \mu\text{m}$, so **B is correct**.

**(ii)** Shearing stress $= \dfrac{2.0 \times 10^{5}}{(0.10)^2} = 2.0 \times 10^{7}\ \text{Pa}$, so the strain is $\dfrac{2.0 \times 10^{7}}{4.0 \times 10^{10}} = 5.0 \times 10^{-4}$: **C is correct**. The upper face moves by $(5.0 \times 10^{-4})(0.10) = 5.0 \times 10^{-5}\ \text{m} = 0.050\ \text{mm}$, not $0.50\ \text{mm}$, so **D is incorrect**.`,
          commonMistakes: [
            md`Taking the change in edge as the full volume fraction times the edge ($30\ \mu\text{m}$).`,
            "Slipping a factor of 10 when converting metres to millimetres in D.",
          ],
        },
      ],
    },
  ],
};
