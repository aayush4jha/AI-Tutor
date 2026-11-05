import { md, type LectureContent } from "../../../types";

export const variableAccelerationLecture: LectureContent = {
  title: "Non-uniform Acceleration: Calculus Methods",
  summary: md`Why the constant-acceleration equations fail when $a$ varies, and the calculus that replaces them: differentiating $x(t)$, integrating $a(t)$ with initial conditions, the forms $a = dv/dt$ and $a = v\,dv/dx$, and distance when the particle turns back.`,
  scenes: [
    {
      id: "intro",
      title: "Non-uniform Acceleration: Calculus Methods",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 8 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome to the last lecture of Motion in a Straight Line. Today we drop the one assumption we have leaned on all chapter: that the acceleration stays constant.",
        },
        {
          id: "goals",
          narration:
            "By the end, you will be able to differentiate a position function, integrate an acceleration with the right starting values, handle acceleration that depends on velocity or position, and find distance when a particle turns back.",
        },
      ],
    },
    {
      id: "from-position",
      title: "From position to velocity and acceleration",
      layout: "board",
      items: [
        {
          id: "warn",
          kind: "callout",
          tone: "warning",
          markdown: md`$v = u + at$ and $s = ut + \tfrac12 at^2$ are valid **only** when the acceleration $a$ is constant.`,
        },
        {
          id: "defs",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = \frac{dx}{dt}`, note: "slope of the position-time graph" },
            { latex: String.raw`a = \frac{dv}{dt} = \frac{d^2x}{dt^2}`, note: "differentiate once more" },
          ],
        },
      ],
      cues: [
        {
          id: "why-fail",
          narration:
            "Every equation you have used so far, v equals u plus a t, and s equals u t plus half a t squared, quietly assumes that the acceleration never changes.",
          show: ["warn"],
          focus: "warn",
        },
        {
          id: "real-motion",
          narration:
            "Real motion is rarely that tidy. A car easing off the accelerator, or a boat coasting on water, has a changing acceleration. There the old equations give wrong answers, so we need calculus.",
        },
        {
          id: "velocity-def",
          narration: "The key idea is simple. Velocity is the rate of change of position, so v equals d x by d t. On a graph, that is the slope of position against time.",
          show: ["defs"],
          steps: { defs: 1 },
        },
        {
          id: "accel-def",
          narration:
            "Acceleration is the rate of change of velocity, so a equals d v by d t. Differentiate position once to get velocity, and once more to get acceleration.",
          steps: { defs: 2 },
          focus: "defs",
        },
      ],
    },
    {
      id: "derivative-facts",
      title: "What the derivatives tell you",
      layout: "board",
      items: [
        {
          id: "defs-recall",
          kind: "equation",
          latex: String.raw`v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt}`,
        },
        {
          id: "facts",
          kind: "bullets",
          items: [
            md`$v = 0$: momentarily at rest, and a **turning point** if $v$ changes sign`,
            md`$a = 0$: the velocity is at a maximum or a minimum`,
            md`Power rule: $\dfrac{d}{dt}\,t^n = n\,t^{n-1}$`,
          ],
        },
      ],
      cues: [
        {
          id: "facts-rest",
          narration: "Two facts make these derivatives powerful. Where v is zero, the particle is momentarily at rest. If v changes sign there, it is a turning point.",
          show: ["defs-recall", "facts"],
          steps: { facts: 1 },
        },
        {
          id: "facts-extreme",
          narration: "Where a is zero, the velocity has stopped growing or shrinking, so at that instant the velocity is at a maximum or a minimum.",
          steps: { facts: 2 },
        },
        {
          id: "power-rule",
          narration: "For polynomial positions, the power rule is all you need. The derivative of t to the power n is n times t to the power n minus one.",
          steps: { facts: 3 },
        },
      ],
    },
    {
      id: "cubic",
      title: "Worked example: a cubic position function",
      layout: "board",
      items: [
        {
          id: "cubic-problem",
          kind: "text",
          markdown: md`$x = 2t^3 - 9t^2 + 12t + 1$ (metres, seconds). Find $v$ and $a$, when the particle is at rest, and when $a = 0$.`,
        },
        {
          id: "cubic-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = \frac{dx}{dt} = 6t^2 - 18t + 12 = 6(t - 1)(t - 2)` },
            { latex: String.raw`a = \frac{dv}{dt} = 12t - 18`, note: "depends on t: not uniform" },
          ],
        },
      ],
      cues: [
        {
          id: "cubic-problem",
          narration:
            "Let's try one. A particle's position is x equals two t cubed, minus nine t squared, plus twelve t, plus one, in metres and seconds. We want its velocity and acceleration, when it stops, and when its acceleration is zero.",
          show: ["cubic-problem"],
        },
        {
          id: "cubic-v",
          narration:
            "Differentiate term by term. The velocity is six t squared minus eighteen t plus twelve, which factorises neatly as six times t minus one, times t minus two.",
          show: ["cubic-steps"],
          steps: { "cubic-steps": 1 },
        },
        {
          id: "cubic-a",
          narration: "Differentiate again, and the acceleration is twelve t minus eighteen. It depends on time, so this motion is not uniformly accelerated.",
          steps: { "cubic-steps": 2 },
        },
      ],
    },
    {
      id: "cubic-turning",
      title: "Worked example: a cubic position function (continued)",
      layout: "split",
      items: [
        {
          id: "cubic-given",
          kind: "text",
          markdown: md`**So far:** $v = 6(t - 1)(t - 2)$ and $a = 12t - 18$.`,
        },
        {
          id: "cubic-steps-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = 0 \text{ at } t = 1\ \text{s},\ 2\ \text{s}`, note: "v changes sign at both" },
            { latex: String.raw`x(1) = 6\ \text{m}, \qquad x(2) = 5\ \text{m}` },
            { latex: String.raw`a = 12t - 18 = 0 \text{ at } t = 1.5\ \text{s}` },
            { latex: String.raw`v(1.5) = -1.5\ \text{m/s}`, note: "the most negative velocity" },
          ],
        },
        {
          id: "cubic-plot",
          kind: "plot",
          plot: {
            title: "x = 2t³ − 9t² + 12t + 1",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 3],
            yDomain: [0, 11],
            series: [{ label: "x(t)", expr: "2*x^3 - 9*x^2 + 12*x + 1" }],
            annotations: [
              { x: 1, y: 6, text: "turns back, v = 0" },
              { x: 2, y: 5, text: "turns forward, v = 0" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "cubic-rest",
          narration: "The velocity is zero at one second and again at two seconds. At both instants the velocity changes sign, so both are turning points.",
          show: ["cubic-given", "cubic-steps-2"],
          steps: { "cubic-steps-2": 1 },
        },
        {
          id: "cubic-positions",
          narration:
            "Substitute back. At one second the particle is at six metres, and at two seconds it is at five metres. So it moves forward to six metres, back to five, and then forward again.",
          steps: { "cubic-steps-2": 2, "cubic-plot": 1 },
          show: ["cubic-plot"],
        },
        {
          id: "cubic-a-zero",
          narration:
            "Finally, the acceleration is zero at one and a half seconds. That is exactly where the velocity is most negative, minus one point five metres per second, while the particle is moving backwards.",
          steps: { "cubic-steps-2": 4 },
          focus: "cubic-plot",
        },
      ],
    },
    {
      id: "integrate",
      title: "From acceleration back to velocity and position",
      layout: "board",
      items: [
        {
          id: "int-eqs",
          kind: "derivation",
          steps: [
            { latex: String.raw`v(t) = v_0 + \int_0^t a\,dt'`, note: "initial velocity built in" },
            { latex: String.raw`x(t) = x_0 + \int_0^t v\,dt'`, note: "initial position built in" },
          ],
        },
        {
          id: "limits",
          kind: "callout",
          tone: "key",
          markdown: md`Integrate with **limits** from the initial instant. The initial conditions are then built in, and the constant of integration cannot be forgotten.`,
        },
      ],
      cues: [
        {
          id: "reverse",
          narration:
            "Now go the other way. If you know the acceleration as a function of time, integrate it to get the velocity, and then integrate the velocity to get the position.",
        },
        {
          id: "int-v",
          narration: "The velocity at time t equals the initial velocity, plus the integral of a with respect to t, from zero to t.",
          show: ["int-eqs"],
          steps: { "int-eqs": 1 },
        },
        {
          id: "int-x",
          narration: "In the same way, the position at time t equals the initial position, plus the integral of v with respect to t, from zero to t.",
          steps: { "int-eqs": 2 },
        },
        {
          id: "limits",
          narration:
            "Writing the integrals with limits like this is a habit worth keeping. The starting values are built in, so you can never drop the constant of integration, which is one of the most common mistakes in this topic.",
          show: ["limits"],
        },
      ],
    },
    {
      id: "constant-a",
      title: "Constant acceleration: a special case",
      layout: "board",
      items: [
        { id: "const-intro", kind: "text", markdown: md`Put a **constant** acceleration $a$ into the two integrals:` },
        {
          id: "special",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = v_0 + \int_0^t a\,dt' = v_0 + at`, note: "a is constant" },
            { latex: String.raw`x = x_0 + \int_0^t (v_0 + at')\,dt' = x_0 + v_0 t + \tfrac12 a t^2`, note: "the special case you already know" },
          ],
        },
      ],
      cues: [
        {
          id: "special-case",
          narration: "And notice: if the acceleration is constant, these integrals give back exactly the equations you already know. They are just a special case.",
          show: ["const-intro", "special"],
          steps: { special: 2 },
        },
      ],
    },
    {
      id: "decreasing",
      title: "Worked example: acceleration that decreases with time",
      layout: "board",
      items: [
        {
          id: "dec-problem",
          kind: "text",
          markdown: md`Starting from rest at the origin, $a = (4 - 2t)\ \text{m/s}^2$. Find the maximum velocity, and the position when the particle next comes to rest.`,
        },
        {
          id: "dec-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = \int_0^t (4 - 2t')\,dt' = 4t - t^2`, note: "starts from rest" },
            { latex: String.raw`x = \int_0^t (4t' - t'^2)\,dt' = 2t^2 - \frac{t^3}{3}`, note: "starts at the origin" },
          ],
        },
      ],
      cues: [
        {
          id: "dec-problem",
          narration:
            "Second example. A particle starts from rest at the origin, and its acceleration is four minus two t, in metres per second squared. Find its maximum velocity, and its position when it next comes to rest.",
          show: ["dec-problem"],
        },
        {
          id: "dec-v",
          narration: "Integrate the acceleration from zero to t. It started from rest, so there is nothing to add, and the velocity is four t minus t squared.",
          show: ["dec-steps"],
          steps: { "dec-steps": 1 },
        },
        {
          id: "dec-x",
          narration: "Integrate again, starting from the origin. The position is two t squared minus t cubed over three.",
          steps: { "dec-steps": 2 },
        },
      ],
    },
    {
      id: "decreasing-rest",
      title: "Worked example: decreasing acceleration (continued)",
      layout: "split",
      items: [
        {
          id: "dec-given",
          kind: "text",
          markdown: md`**So far:** $a = 4 - 2t$, $\;v = 4t - t^2$, $\;x = 2t^2 - t^3/3$`,
        },
        {
          id: "dec-steps-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = 4 - 2t = 0 \text{ at } t = 2\ \text{s}` },
            { latex: String.raw`v_{\max} = v(2) = 8 - 4 = 4\ \text{m/s}` },
            { latex: String.raw`v = t(4 - t) = 0 \text{ again at } t = 4\ \text{s}` },
            { latex: String.raw`x(4) = 32 - \frac{64}{3} = \frac{32}{3} \approx 10.67\ \text{m}` },
          ],
        },
        {
          id: "dec-plot",
          kind: "plot",
          plot: {
            title: "v = 4t − t²",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 4],
            yDomain: [0, 5],
            series: [{ label: "v(t)", expr: "4*x - x^2" }],
            annotations: [{ x: 2, y: 4, text: "maximum: a = 0" }],
          },
        },
      ],
      cues: [
        {
          id: "dec-max",
          narration:
            "The velocity is greatest when the acceleration is zero, at two seconds. At that instant the velocity is eight minus four, which is four metres per second.",
          steps: { "dec-steps-2": 2, "dec-plot": 1 },
          show: ["dec-given", "dec-steps-2", "dec-plot"],
        },
        {
          id: "dec-rest",
          narration: "The velocity, t times four minus t, is zero again at four seconds. That is when the particle next comes to rest.",
          steps: { "dec-steps-2": 3 },
        },
        {
          id: "dec-pos",
          narration: "Its position then is thirty two minus sixty four over three, which is thirty two over three, about ten point six seven metres.",
          steps: { "dec-steps-2": 4 },
        },
        {
          id: "dec-warning",
          narration:
            "Using s equals u t plus half a t squared here would give the wrong answer, because the acceleration keeps changing.",
          focus: "dec-steps-2",
        },
      ],
    },
    {
      id: "check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "accel-q",
          kind: "question",
          prompt: md`The position of a particle is $x = 3t^2 - t^3$ (SI units). What is its acceleration at $t = 1\ \text{s}$?`,
          options: [
            { id: "A", text: md`$0$` },
            { id: "B", text: md`$3\ \text{m/s}^2$` },
            { id: "C", text: md`$6\ \text{m/s}^2$` },
            { id: "D", text: md`$-6\ \text{m/s}^2$` },
          ],
          correctOptionId: "A",
          explanation: md`$v = 6t - 3t^2$ and $a = 6 - 6t$, so $a(1) = 0$. The value $3$ is the velocity at $t = 1\ \text{s}$, and $6\ \text{m/s}^2$ is the acceleration at $t = 0$.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration:
            "Quick check. A particle's position is x equals three t squared minus t cubed. What is its acceleration at one second? Differentiate twice, then pause and choose.",
          show: ["accel-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is A, zero. The velocity is six t minus three t squared, and the acceleration is six minus six t, which is zero at one second. If you chose three, that was the velocity, not the acceleration.",
          steps: { "accel-q": 1 },
        },
      ],
    },
    {
      id: "v-or-x",
      title: "When acceleration depends on velocity or position",
      layout: "board",
      items: [
        {
          id: "forms",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \frac{dv}{dt} \;\Rightarrow\; dt = \frac{dv}{a(v)}`, note: "for questions about time" },
            { latex: String.raw`a = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx}`, note: "chain rule" },
            { latex: String.raw`v\,dv = a\,dx`, note: "for questions about distance or position" },
          ],
        },
        {
          id: "choose",
          kind: "bullets",
          items: [
            md`Asked about **time**, and $a$ depends on $v$: use $a = dv/dt$`,
            md`Asked about **distance**, or $a$ depends on $x$: use $a = v\,dv/dx$`,
          ],
        },
      ],
      cues: [
        {
          id: "v-or-x-intro",
          narration:
            "Sometimes the acceleration is given as a function of velocity, as with a resistive force, or of position, as with a spring. Then you cannot simply integrate with respect to time.",
        },
        {
          id: "form-time",
          narration: "The first trick: write a as d v by d t, and separate the variables. Then d t equals d v divided by a of v, and you can integrate both sides.",
          show: ["forms"],
          steps: { forms: 1 },
        },
        {
          id: "form-chain",
          narration: "The second trick uses the chain rule. d v by d t equals d v by d x, times d x by d t. And d x by d t is just v, so a equals v times d v by d x.",
          steps: { forms: 2 },
        },
        {
          id: "form-distance",
          narration: "Rearranged, v d v equals a d x. This links velocity directly to position, with no time anywhere in sight.",
          steps: { forms: 3 },
          focus: "forms",
        },
        {
          id: "choose",
          narration:
            "So how do you choose? If the question asks about time, use d v by d t. If it asks about distance or position, or the acceleration depends on x, use v d v by d x.",
          show: ["choose"],
          steps: { choose: 2 },
        },
      ],
    },
    {
      id: "boat",
      title: "Worked example: coasting against resistance",
      layout: "split",
      items: [
        {
          id: "boat-problem",
          kind: "text",
          markdown: md`A boat at $10\ \text{m/s}$ switches off its engine; the water gives it $a = -2v$ (SI units). Find $v(t)$, the total distance it coasts, and its speed after $3\ \text{m}$.`,
        },
        {
          id: "boat-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`\frac{dv}{dt} = -2v`, note: "time asked: use dv/dt" },
            { latex: String.raw`\int_{10}^{v} \frac{dv}{v} = -2\int_0^t dt`, note: "separate and integrate" },
            { latex: String.raw`v = 10\,e^{-2t}`, note: "never exactly zero" },
          ],
        },
        {
          id: "boat-plot",
          kind: "plot",
          plot: {
            title: "Speed of the coasting boat",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 3],
            yDomain: [0, 10],
            series: [{ label: "v = 10 e^(−2t)", expr: "10*exp(-2*x)" }],
          },
        },
      ],
      cues: [
        {
          id: "boat-problem",
          narration:
            "Here is a classic JEE Advanced situation. A motorboat moving at ten metres per second switches off its engine, and the water gives it an acceleration of minus two v. How does its speed change, and how far does it coast?",
          show: ["boat-problem"],
        },
        {
          id: "boat-time",
          narration:
            "Speed as a function of time involves time, so use d v by d t equals minus two v. Separate the variables, d v over v on one side and minus two d t on the other, and integrate from the starting speed of ten.",
          show: ["boat-steps"],
          steps: { "boat-steps": 2 },
        },
        {
          id: "boat-exp",
          narration: "The result is v equals ten times e to the power minus two t. The speed keeps falling, but it never actually reaches zero in any finite time.",
          steps: { "boat-steps": 3, "boat-plot": 1 },
          show: ["boat-plot"],
        },
      ],
    },
    {
      id: "boat-coast",
      title: "Worked example: coasting against resistance (continued)",
      layout: "split",
      items: [
        {
          id: "boat-given",
          kind: "text",
          markdown: md`**So far:** $u = 10\ \text{m/s}$, $\;a = -2v$, and in time $v = 10\,e^{-2t}$.`,
        },
        {
          id: "boat-steps-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`v\,\frac{dv}{dx} = -2v`, note: "distance asked: use v dv/dx" },
            { latex: String.raw`\frac{dv}{dx} = -2`, note: "the v cancels" },
            { latex: String.raw`v = 10 - 2x \;\Rightarrow\; v \to 0 \text{ as } x \to 5\ \text{m}` },
            { latex: String.raw`x = 3\ \text{m}: \quad v = 10 - 6 = 4\ \text{m/s}` },
          ],
        },
        {
          id: "boat-plot-2",
          kind: "plot",
          plot: {
            title: "Speed of the coasting boat",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 3],
            yDomain: [0, 10],
            series: [{ label: "v = 10 e^(−2t)", expr: "10*exp(-2*x)" }],
          },
        },
      ],
      cues: [
        {
          id: "boat-distance",
          narration:
            "For the distance, switch to v d v by d x. The v cancels on both sides, leaving d v by d x equals minus two, so the speed drops steadily with distance.",
          show: ["boat-given", "boat-steps-2", "boat-plot-2"],
          steps: { "boat-steps-2": 2 },
        },
        {
          id: "boat-total",
          narration: "Integrating from the start, v equals ten minus two x. The speed approaches zero as x approaches five metres, so the boat coasts a total of five metres.",
          steps: { "boat-steps-2": 3 },
        },
        {
          id: "boat-three",
          narration: "After three metres, its speed is ten minus six, four metres per second.",
          steps: { "boat-steps-2": 4 },
        },
        {
          id: "boat-paradox",
          narration:
            "A finite distance covered in an infinite time sounds strange, but it is perfectly consistent. The boat simply gets slower and slower as it creeps towards the five metre mark.",
          focus: "boat-plot-2",
        },
      ],
    },
    {
      id: "turning",
      title: "Turning points and distance travelled",
      layout: "board",
      items: [
        {
          id: "distance-eq",
          kind: "equation",
          latex: String.raw`\text{distance} = \int_{t_1}^{t_2} |v|\,dt`,
          label: "integrate the speed, not the velocity",
        },
        {
          id: "method",
          kind: "bullets",
          items: [
            md`Solve $v = 0$ to find the turning points`,
            md`Find $x$ at the start, at each turning point and at the end`,
            md`Add the **magnitudes** of the successive changes in $x$`,
          ],
        },
      ],
      cues: [
        {
          id: "distance-idea",
          narration:
            "One last tool: distance when the velocity changes sign. Distance is the integral of the speed, the size of v, so backward motion must never cancel forward motion.",
          show: ["distance-eq"],
        },
        {
          id: "method-1",
          narration: "The method has three steps. First, solve v equals zero to find the turning points.",
          show: ["method"],
          steps: { method: 1 },
        },
        {
          id: "method-2",
          narration: "Then find x at the start, at each turning point, and at the end. Finally, add the sizes of the successive changes in x.",
          steps: { method: 3 },
        },
      ],
    },
    {
      id: "turning-example",
      title: "Worked example: distance when the particle turns back",
      layout: "split",
      items: [
        {
          id: "turn-given",
          kind: "text",
          markdown: md`**Example:** $x = 6t - t^2$, from $t = 0$ to $5\ \text{s}$`,
        },
        {
          id: "turn-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`x = 6t - t^2 \;\Rightarrow\; v = 6 - 2t` },
            { latex: String.raw`v = 0 \text{ at } t = 3\ \text{s}`, note: "the turning point" },
            { latex: String.raw`x(3) = 18 - 9 = 9\ \text{m}` },
            { latex: String.raw`x(5) = 30 - 25 = 5\ \text{m}` },
            { latex: String.raw`s = |9 - 0| + |5 - 9| = 13\ \text{m}` },
            { latex: String.raw`\Delta x = 5 - 0 = 5\ \text{m}`, note: "displacement, not distance" },
          ],
        },
        {
          id: "turn-plot",
          kind: "plot",
          plot: {
            title: "x = 6t − t²: the particle turns back at t = 3 s",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 6],
            yDomain: [0, 10],
            series: [{ label: "x(t)", expr: "6*x - x^2" }],
            annotations: [
              { x: 3, y: 9, text: "turning point, v = 0" },
              { x: 5, y: 5, text: "x(5) = 5 m" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "turn-v",
          narration: "Take x equals six t minus t squared, from zero to five seconds. Differentiating, the velocity is six minus two t.",
          show: ["turn-given", "turn-steps"],
          steps: { "turn-steps": 1 },
        },
        {
          id: "turn-point",
          narration: "The velocity is zero at three seconds, where x is nine metres. Before that the particle moves forward, and after that it comes back.",
          steps: { "turn-steps": 3, "turn-plot": 1 },
          show: ["turn-plot"],
        },
        {
          id: "turn-end",
          narration: "At five seconds, x is thirty minus twenty five, which is five metres.",
          steps: { "turn-steps": 4 },
        },
        {
          id: "turn-add",
          narration:
            "So the distance is nine metres out plus four metres back, thirteen metres in total, while the displacement is only five metres. Never take the final position minus the initial position as the distance when the particle turns back in between.",
          steps: { "turn-steps": 6 },
          focus: "turn-steps",
        },
      ],
    },
    {
      id: "summary",
      title: "Summary",
      layout: "board",
      items: [
        {
          id: "sum",
          kind: "bullets",
          items: [
            md`Differentiate: $v = \dfrac{dx}{dt}$, $a = \dfrac{dv}{dt}$`,
            md`Integrate with limits so the initial conditions are built in`,
            md`$a$ depends on $v$ and time is asked: use $a = \dfrac{dv}{dt}$`,
            md`Distance asked, or $a$ depends on $x$: use $a = v\,\dfrac{dv}{dx}$`,
            md`For distance, split at every zero of $v$ and add magnitudes`,
            md`Never use the constant-acceleration equations when $a$ varies`,
          ],
        },
      ],
      cues: [
        {
          id: "sum-1",
          narration: "Let's pull it together. To go from position to velocity and acceleration, differentiate.",
          show: ["sum"],
          steps: { sum: 1 },
        },
        {
          id: "sum-2",
          narration: "To go back, integrate with limits from the initial instant, so the starting values are built in.",
          steps: { sum: 2 },
        },
        {
          id: "sum-3",
          narration:
            "When the acceleration depends on velocity and the question is about time, use d v by d t. When it is about distance, or the acceleration depends on position, use v d v by d x.",
          steps: { sum: 4 },
        },
        {
          id: "sum-4",
          narration:
            "For distance, split the interval at every zero of the velocity and add the sizes of the pieces. And never use the constant acceleration equations when the acceleration varies.",
          steps: { sum: 6 },
        },
        {
          id: "sum-close",
          narration:
            "That completes Motion in a Straight Line. Work through the practice questions on this topic, then take the chapter test to see how the whole chapter holds up under exam conditions.",
        },
      ],
    },
  ],
};
