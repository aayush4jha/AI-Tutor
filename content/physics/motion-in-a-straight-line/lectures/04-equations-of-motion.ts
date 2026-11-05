import { md, type LectureContent } from "../../../types";

export const equationsOfMotionLecture: LectureContent = {
  title: "Equations of Uniformly Accelerated Motion",
  summary: md`Derive the equations of uniformly accelerated motion from the v–t graph, learn to pick the right one in seconds, and apply them to braking, the distance covered in a particular second, and motion that turns back.`,
  scenes: [
    {
      id: "intro",
      title: "Equations of Uniformly Accelerated Motion",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 4 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. In this lecture we build the most used tool in all of JEE kinematics: the equations of uniformly accelerated motion. But we will not just memorise them. We will derive them, so you never have to trust your memory in the exam hall.",
        },
        {
          id: "goals",
          narration:
            "By the end, you will be able to derive the equations from a velocity time graph, choose the right equation in seconds, and use them for braking problems, the distance in a particular second, and motion that turns back.",
        },
      ],
    },
    {
      id: "conditions",
      title: "When the equations apply",
      layout: "board",
      items: [
        { id: "constant-a", kind: "callout", tone: "key", markdown: md`Valid **only when the acceleration is constant** — in magnitude *and* direction — over the whole interval.` },
        {
          id: "symbols",
          kind: "bullets",
          items: [
            md`$u$: velocity at the start, $t = 0$`,
            md`$v$: velocity at time $t$`,
            md`$a$: the constant acceleration`,
            md`$s$: **displacement** from $t = 0$ to time $t$`,
            md`$t$: time elapsed`,
          ],
        },
        { id: "signed", kind: "callout", tone: "warning", markdown: md`$u$, $v$, $a$, $s$ are **signed**: fix the positive direction first, then sign every value.` },
      ],
      cues: [
        {
          id: "condition",
          narration:
            "First, the fine print. Everything in this lecture works only when the acceleration is constant, in size and in direction, for the whole interval. If the acceleration changes partway, you apply the equations separately to each stage.",
          show: ["constant-a"],
          focus: "constant-a",
        },
        {
          id: "five",
          narration: "Five quantities appear. u is the velocity at the start, and v is the velocity at time t.",
          show: ["symbols"],
          steps: { symbols: 2 },
        },
        {
          id: "five-more",
          narration: "a is the constant acceleration, s is the displacement from the start up to time t, and t is the time elapsed.",
          steps: { symbols: 5 },
        },
        {
          id: "signs",
          narration:
            "Four of these, u, v, a and s, carry signs. So before writing a single equation, choose a positive direction, and give every number its correct sign. Most wrong answers in this chapter come from skipping this step.",
          show: ["signed"],
        },
      ],
    },
    {
      id: "derive",
      title: "Deriving them from the v–t graph",
      layout: "split",
      items: [
        {
          id: "steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \frac{v - u}{t}`, note: "slope of the line" },
            { latex: String.raw`v = u + at`, note: "rearrange" },
            { latex: String.raw`s = \frac{(u + v)\,t}{2}`, note: "area of the trapezium" },
            { latex: String.raw`s = ut + \tfrac{1}{2}at^2`, note: "eliminate v" },
            { latex: String.raw`v^2 = u^2 + 2as`, note: "eliminate t" },
          ],
        },
        {
          id: "vt-plot",
          kind: "plot",
          plot: {
            title: "v–t graph for u = 4 m/s, a = 2 m/s²",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 6],
            yDomain: [0, 18],
            series: [
              { label: "v = u + at", points: [[0, 4], [6, 16]] },
              { label: "v = u", points: [[0, 4], [6, 4]], dashed: true },
            ],
            annotations: [
              { x: 3, y: 2, text: "rectangle: ut" },
              { x: 4.5, y: 8, text: "triangle: ½at²" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "graph",
          narration:
            "With constant acceleration, the velocity time graph is a straight line. It starts at u, and its slope is a. Here, the velocity starts at four metres per second and rises by two metres per second every second.",
          show: ["vt-plot"],
          steps: { "vt-plot": 1 },
          focus: "vt-plot",
        },
        {
          id: "first",
          narration:
            "Slope is rise over run. The rise is v minus u, the run is t, so a equals v minus u over t. Rearrange, and you have the first equation: v equals u plus a t.",
          show: ["steps"],
          steps: { steps: 2 },
        },
        {
          id: "area",
          narration:
            "Next, the area under a velocity time graph is the displacement. The region under our line is a trapezium with parallel sides u and v, and width t. So s equals u plus v, times t, divided by two.",
          steps: { steps: 3 },
        },
        {
          id: "second",
          narration:
            "Now replace v with u plus a t and simplify. You get s equals u t plus one half a t squared. The graph shows both pieces: the rectangle of height u gives u t, and the triangle on top gives one half a t squared.",
          steps: { steps: 4, "vt-plot": 2 },
          focus: "vt-plot",
        },
        {
          id: "check-area",
          narration:
            "In our graph, after six seconds, the rectangle is twenty four metres and the triangle is thirty six metres, so the displacement is sixty metres. The trapezium formula gives the same: four plus sixteen, times six, over two.",
          focus: "vt-plot",
        },
        {
          id: "third",
          narration:
            "Finally, take t from the first equation, v minus u over a, and put it into the trapezium formula. The product u plus v times v minus u becomes v squared minus u squared, and you get v squared equals u squared plus two a s.",
          steps: { steps: 5 },
        },
      ],
    },
    {
      id: "choose",
      title: "Which equation should you use?",
      layout: "board",
      items: [
        { id: "rule", kind: "text", markdown: md`Each equation leaves out **one** of $u, v, a, s, t$. Use the one that omits the quantity you are **neither given nor asked for**.` },
        {
          id: "table",
          kind: "bullets",
          items: [
            md`$v = u + at$ — no $s$`,
            md`$s = ut + \tfrac12 at^2$ — no $v$`,
            md`$v^2 = u^2 + 2as$ — no $t$`,
            md`$s = \tfrac12 (u + v)\,t$ — no $a$`,
          ],
        },
        { id: "example", kind: "callout", tone: "tip", markdown: md`"A car stops from 20 m/s in 40 m. Find the deceleration." No $t$ anywhere, so use $v^2 = u^2 + 2as$.` },
      ],
      cues: [
        {
          id: "rule",
          narration:
            "Here is the trick for choosing quickly. Each equation leaves out exactly one of the five quantities. List what you are given and what you are asked for. The quantity that is in neither list tells you which equation to use.",
          show: ["rule"],
        },
        {
          id: "pairs",
          narration: "v equals u plus a t has no displacement in it. And s equals u t plus one half a t squared has no final velocity.",
          show: ["table"],
          steps: { table: 2 },
        },
        {
          id: "pairs-more",
          narration: "v squared equals u squared plus two a s has no time. And the average velocity form, s equals one half of u plus v, times t, has no acceleration.",
          steps: { table: 4 },
        },
        {
          id: "example",
          narration:
            "For example: a car stops from twenty metres per second in forty metres, find the deceleration. Time appears nowhere, so go straight to v squared equals u squared plus two a s. No detour through time needed.",
          show: ["example"],
        },
      ],
    },
    {
      id: "braking",
      title: "Worked example: stopping a car",
      layout: "split",
      items: [
        {
          id: "problem",
          kind: "text",
          markdown: md`A car moves at $72$ km/h. The driver's reaction time is $0.5$ s, then the brakes give a constant deceleration of $5\ \text{m/s}^2$. Find the braking time, the braking distance and the total stopping distance.`,
        },
        {
          id: "solve",
          kind: "derivation",
          steps: [
            { latex: String.raw`u = 72 \times \tfrac{5}{18} = 20\ \text{m/s}`, note: "convert to m/s first" },
            { latex: String.raw`s_{\text{r}} = 20 \times 0.5 = 10\ \text{m}`, note: "reaction distance: no braking yet" },
          ],
        },
        {
          id: "road",
          kind: "track",
          min: 0,
          max: 60,
          unit: "m",
          ticks: [0, 10, 20, 30, 40, 50, 60],
          markers: [
            { x: 0, label: "Sees obstacle" },
            { x: 10, label: "Brakes on" },
            { x: 50, label: "Stops" },
          ],
          arrows: [
            { from: 0, to: 10, label: "reaction 10 m" },
            { from: 10, to: 50, label: "braking 40 m" },
          ],
        },
      ],
      cues: [
        {
          id: "problem",
          narration:
            "Let's put this to work. A car is moving at seventy two kilometres per hour. The driver takes half a second to react, and then the brakes produce a constant deceleration of five metres per second squared. How far does the car travel before it stops?",
          show: ["problem"],
        },
        {
          id: "convert",
          narration:
            "Take the direction of motion as positive, and convert to metres per second first. Multiply by five over eighteen: seventy two kilometres per hour is twenty metres per second.",
          show: ["solve", "road"],
          steps: { solve: 1 },
        },
        {
          id: "reaction",
          narration:
            "During the reaction time the brakes are not yet on, so the car keeps moving at twenty metres per second. In half a second it covers ten metres. Students forget this part surprisingly often.",
          steps: { solve: 2, road: 1 },
        },
      ],
    },
    {
      id: "braking-continued",
      title: "Worked example: stopping a car (continued)",
      layout: "split",
      items: [
        {
          id: "braking-recap",
          kind: "text",
          markdown: md`**So far:** $u = 20\ \text{m/s}$, and the car covers $10\ \text{m}$ before braking.

**Now braking:** $a = -5\ \text{m/s}^2$ until $v = 0$.`,
        },
        {
          id: "solve-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`0 = 20 - 5t \Rightarrow t = 4\ \text{s}`, note: "v = u + at with a = −5" },
            { latex: String.raw`0 = 20^2 + 2(-5)s`, note: "v² = u² + 2as: no t needed" },
            { latex: String.raw`s = \tfrac{400}{10} = 40\ \text{m}`, note: "braking distance" },
            { latex: String.raw`s_{\text{total}} = 10 + 40 = 50\ \text{m}` },
          ],
        },
        {
          id: "road-2",
          kind: "track",
          min: 0,
          max: 60,
          unit: "m",
          ticks: [0, 10, 20, 30, 40, 50, 60],
          markers: [
            { x: 0, label: "Sees obstacle" },
            { x: 10, label: "Brakes on" },
            { x: 50, label: "Stops" },
          ],
          arrows: [
            { from: 0, to: 10, label: "reaction 10 m" },
            { from: 10, to: 50, label: "braking 40 m" },
          ],
        },
      ],
      cues: [
        {
          id: "time",
          narration:
            "Now braking. The acceleration is minus five, because the car slows down while moving in the positive direction. Using v equals u plus a t, zero equals twenty minus five t, so braking takes four seconds.",
          show: ["braking-recap", "road-2", "solve-2"],
          steps: { "road-2": 1, "solve-2": 1 },
        },
        {
          id: "distance",
          narration:
            "For the braking distance we do not even need the time. With v squared equals u squared plus two a s: zero equals four hundred minus ten s, so s is forty metres.",
          steps: { "solve-2": 3, "road-2": 2 },
        },
        {
          id: "total",
          narration: "The total stopping distance is ten metres of reaction plus forty metres of braking: fifty metres in all.",
          steps: { "solve-2": 4 },
          focus: "road-2",
        },
      ],
    },
    {
      id: "speed-check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "double-q",
          kind: "question",
          prompt: md`The same car brakes with the same constant deceleration, but from twice the initial speed. Ignoring reaction time, the braking distance becomes:`,
          options: [
            { id: "A", text: "the same" },
            { id: "B", text: "twice as large" },
            { id: "C", text: "four times as large" },
            { id: "D", text: "half as large" },
          ],
          correctOptionId: "C",
          explanation: md`Braking distance $s = \dfrac{u^2}{2|a|}$ is proportional to $u^2$. Doubling $u$ multiplies $s$ by $4$: from $20$ m/s it was $40$ m, from $40$ m/s it is $160$ m.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration:
            "Your turn. The same car, with the same brakes, now starts braking at twice the speed. Ignoring reaction time, what happens to the braking distance? Pause and decide before you continue.",
          show: ["double-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is C, four times as large. From v squared equals u squared plus two a s, the braking distance is u squared over two a, so it grows as the square of the speed. At forty metres per second, the car needs one hundred and sixty metres, not eighty.",
          steps: { "double-q": 1 },
        },
      ],
    },
    {
      id: "nth-second",
      title: "The distance covered in the nth second",
      layout: "split",
      items: [
        {
          id: "nth",
          kind: "derivation",
          steps: [
            { latex: String.raw`s_n = s(n) - s(n-1)`, note: "from t = n − 1 to t = n" },
            { latex: String.raw`s_n = u + \frac{a}{2}(2n - 1)` },
            { latex: String.raw`u = 0,\ a = 4\ \text{m/s}^2,\ n = 3` },
            { latex: String.raw`s_3 = 0 + \frac{4}{2}(2 \times 3 - 1) = 10\ \text{m}` },
            { latex: String.raw`s_1 : s_2 : s_3 = 1 : 3 : 5`, note: "starting from rest: the odd numbers" },
          ],
        },
        {
          id: "seconds",
          kind: "track",
          min: 0,
          max: 20,
          unit: "m",
          ticks: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
          markers: [
            { x: 0, label: "t = 0" },
            { x: 2, label: "1 s" },
            { x: 8, label: "2 s" },
            { x: 18, label: "3 s" },
          ],
          arrows: [
            { from: 0, to: 2, label: "2 m" },
            { from: 2, to: 8, label: "6 m" },
            { from: 8, to: 18, label: "10 m" },
          ],
        },
      ],
      cues: [
        {
          id: "meaning",
          narration:
            "A favourite JEE question asks for the distance covered in a particular second, say the third second. That means the interval from t equals two to t equals three. So we subtract: the displacement up to n seconds, minus the displacement up to n minus one seconds.",
          show: ["nth"],
          steps: { nth: 1 },
        },
        {
          id: "formula",
          narration:
            "Expand both with s equals u t plus one half a t squared, and most terms cancel. What remains is s n equals u plus a over two, times two n minus one.",
          steps: { nth: 2 },
        },
        {
          id: "nth-example",
          narration:
            "Try it. A body starts from rest with an acceleration of four metres per second squared. In the third second, it covers zero plus two times five, which is ten metres.",
          steps: { nth: 4 },
        },
        {
          id: "picture",
          narration:
            "Look at the positions: two metres after one second, eight after two seconds, eighteen after three seconds. So the body covers two, then six, then ten metres in successive seconds. The third second checks out at ten metres.",
          show: ["seconds"],
          steps: { seconds: 3 },
          focus: "seconds",
        },
        {
          id: "odd",
          narration:
            "Two, six and ten are in the ratio one to three to five. Starting from rest, the distances in successive seconds always follow the odd numbers. Galileo found this pattern by rolling balls down a slope.",
          steps: { nth: 5 },
        },
      ],
    },
    {
      id: "reversal",
      title: "When the velocity reverses",
      layout: "split",
      items: [
        { id: "rev-problem", kind: "text", markdown: md`$u = +12$ m/s and $a = -4\ \text{m/s}^2$. Find the displacement and the path length in the first $5$ s.` },
        {
          id: "rev-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`s = 12(5) + \tfrac12(-4)(25)` },
            { latex: String.raw`s = 60 - 50 = +10\ \text{m}`, note: "displacement" },
            { latex: String.raw`12 - 4t = 0 \Rightarrow t = 3\ \text{s}`, note: "v = 0: it turns back here" },
            { latex: String.raw`\text{path} = 18 + (18 - 10) = 26\ \text{m}` },
          ],
        },
        {
          id: "rev-plot",
          kind: "plot",
          plot: {
            title: "x = 12t − 2t²",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 5],
            yDomain: [0, 20],
            series: [{ label: "x(t)", expr: "12*x - 2*x^2" }],
            annotations: [
              { x: 3, y: 18, text: "turns back at t = 3 s" },
              { x: 5, y: 10, text: "x = 10 m" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "setup",
          narration:
            "One more warning. The s in these equations is always displacement, never path length. Consider a particle with an initial velocity of plus twelve metres per second and an acceleration of minus four metres per second squared.",
          show: ["rev-problem"],
        },
        {
          id: "displacement",
          narration:
            "In five seconds, s equals twelve times five, plus one half times minus four times twenty five. That is sixty minus fifty: a displacement of plus ten metres.",
          show: ["rev-steps", "rev-plot"],
          steps: { "rev-steps": 2, "rev-plot": 1 },
        },
        {
          id: "turn",
          narration:
            "But u and a have opposite signs, so check for a turn. The velocity, twelve minus four t, becomes zero at three seconds. The graph shows it: the particle goes out to eighteen metres, then comes back.",
          steps: { "rev-steps": 3 },
          focus: "rev-plot",
        },
        {
          id: "path",
          narration:
            "So the path length is eighteen metres out, plus eight metres back to the ten metre mark: twenty six metres. Whenever u and a have opposite signs, find the turning time before you compute a path length.",
          steps: { "rev-steps": 4 },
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
            md`Valid only for **constant acceleration**; split the motion into stages otherwise`,
            md`$v = u + at$, $\ s = ut + \tfrac12 at^2$, $\ v^2 = u^2 + 2as$, $\ s = \tfrac12(u + v)t$`,
            md`Choose the equation that omits the quantity you neither know nor need`,
            md`Braking distance $= u^2/(2|a|)$ grows as $u^2$; add reaction distance`,
            md`$s_n = u + \tfrac{a}{2}(2n - 1)$; from rest the ratio is $1 : 3 : 5$`,
            md`$s$ is displacement: find the turning time before computing path length`,
          ],
        },
      ],
      cues: [
        { id: "s1", narration: "Let's summarise. These equations hold only for constant acceleration. If the acceleration changes, split the motion into stages.", show: ["sum"], steps: { sum: 1 } },
        {
          id: "s2",
          narration: "The four equations all come from one straight line on a velocity time graph: its slope and the area under it.",
          steps: { sum: 2 },
        },
        { id: "s3", narration: "To choose one, find the quantity that is neither given nor asked for, and use the equation without it.", steps: { sum: 3 } },
        {
          id: "s4",
          narration:
            "Braking distance grows as the square of the speed, and total stopping distance adds the reaction distance. In the nth second, the displacement is u plus a over two, times two n minus one.",
          steps: { sum: 5 },
        },
        {
          id: "s5",
          narration:
            "And s is always displacement, so look for a turning point before you find a path length. In the next lecture, we read all of this straight off graphs of motion. Before that, try the practice questions for this topic.",
          steps: { sum: 6 },
        },
      ],
    },
  ],
};
