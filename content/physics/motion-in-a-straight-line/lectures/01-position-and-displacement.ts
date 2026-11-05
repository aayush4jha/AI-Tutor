import { md, type LectureContent } from "../../../types";

export const positionAndDisplacementLecture: LectureContent = {
  title: "Position, Path Length and Displacement",
  summary: md`How to describe where something is with a frame of reference, why displacement and path length are different quantities, and how to compute both when the motion turns back.`,
  scenes: [
    {
      id: "intro",
      title: "Position, Path Length and Displacement",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 1 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome. This is the first lecture in Motion in a Straight Line. It is short, but it matters: almost every kinematics problem in JEE quietly depends on the ideas in the next few minutes.",
        },
        {
          id: "goals",
          narration:
            "By the end, you will be able to describe where an object is using a frame of reference, tell the difference between path length and displacement, and compute both, even when the motion turns back.",
        },
      ],
    },
    {
      id: "frame",
      title: "Where is it? A frame of reference",
      layout: "split",
      items: [
        {
          id: "frame-parts",
          kind: "bullets",
          items: [md`An **origin** $O$, the point we call $x = 0$`, md`A **positive direction** along the line`, md`A **clock** to measure time $t$`],
        },
        { id: "choose", kind: "callout", tone: "tip", markdown: md`State your origin and positive direction, and never change them halfway through a problem.` },
        {
          id: "street",
          kind: "track",
          min: -300,
          max: 400,
          unit: "m",
          ticks: [-300, -200, -100, 0, 100, 200, 300, 400],
          markers: [
            { x: -200, label: "Shop" },
            { x: 0, label: "Bus stop O" },
            { x: 300, label: "School" },
          ],
        },
      ],
      cues: [
        {
          id: "relative",
          narration:
            "Motion only makes sense relative to something. A passenger sitting in a moving train is at rest relative to the train, but moving relative to the platform. So before writing any equation, we fix a frame of reference.",
        },
        {
          id: "origin",
          narration: "For motion along a straight line, a frame of reference has three parts. First, an origin: the point we decide to call x equals zero.",
          show: ["frame-parts"],
          steps: { "frame-parts": 1 },
        },
        {
          id: "direction-clock",
          narration: "Second, a positive direction along the line. And third, a clock to measure time.",
          steps: { "frame-parts": 3 },
        },
        {
          id: "street",
          narration: "Let's put a street on a number line. We place the origin at a bus stop, and we take east as the positive direction.",
          show: ["street"],
          focus: "street",
        },
        {
          id: "signed",
          narration:
            "Now the school, three hundred metres east, is at x equals plus three hundred metres. The shop, two hundred metres west, is at x equals minus two hundred metres. Position is simply a signed number.",
          focus: "street",
        },
        {
          id: "choose",
          narration:
            "The choice of origin and direction is yours. Pick whatever makes the arithmetic easiest, say it clearly, and never change it halfway through a problem.",
          show: ["choose"],
        },
      ],
    },
    {
      id: "displacement",
      title: "Displacement: the net change in position",
      layout: "split",
      items: [
        { id: "disp-eq", kind: "equation", latex: String.raw`\Delta x = x_f - x_i`, emphasis: true },
        {
          id: "disp-props",
          kind: "bullets",
          items: [md`The sign gives the **direction** of the net change`, md`Depends only on the **end points**, not the route`, md`Does **not** depend on where the origin is`],
        },
        {
          id: "disp-track",
          kind: "track",
          min: 0,
          max: 400,
          unit: "m",
          ticks: [0, 100, 200, 300, 400],
          markers: [
            { x: 0, label: "Start O" },
            { x: 360, label: "P" },
          ],
          arrows: [{ from: 0, to: 360, label: "Δx = +360 m" }],
        },
      ],
      cues: [
        {
          id: "define",
          narration:
            "Suppose an object moves from an initial position, x i, to a final position, x f. Its displacement, written delta x, is the final position minus the initial position.",
          show: ["disp-eq"],
          focus: "disp-eq",
        },
        {
          id: "sign",
          narration: "If delta x is positive, the net change is along the positive direction. If it is negative, the net change is along the negative direction.",
          show: ["disp-props"],
          steps: { "disp-props": 1 },
        },
        {
          id: "route",
          narration: "Notice what displacement ignores. It only looks at where you started and where you ended. The route in between does not matter at all.",
          steps: { "disp-props": 2 },
        },
        {
          id: "origin-free",
          narration:
            "It also does not care where you put the origin. Shift the origin by any amount, and both positions shift by that same amount, so their difference stays the same.",
          steps: { "disp-props": 3 },
        },
        {
          id: "example",
          narration: "For example, a car that drives from the origin to a point P at plus three hundred and sixty metres has a displacement of plus three hundred and sixty metres.",
          show: ["disp-track"],
          steps: { "disp-track": 1 },
          focus: "disp-track",
        },
      ],
    },
    {
      id: "path-length",
      title: "Path length: the ground actually covered",
      layout: "split",
      items: [
        { id: "pl-def", kind: "text", markdown: md`**Path length** (distance travelled) is the total length of the route. It is a scalar and is **never negative**.` },
        { id: "pl-eq", kind: "equation", latex: String.raw`s = |\Delta x_1| + |\Delta x_2| + \cdots` },
        {
          id: "car-plot",
          kind: "plot",
          plot: {
            title: "Position of the car against time",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 30],
            yDomain: [0, 400],
            series: [{ label: "x(t)", points: [[0, 0], [18, 360], [30, 240]] }],
            annotations: [
              { x: 18, y: 360, text: "turns back at P" },
              { x: 30, y: 240, text: "stops at Q" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "pl-define",
          narration: "Path length is a different quantity. It is the total length of the route actually followed, sometimes called the distance travelled. It is a scalar, and it is never negative.",
          show: ["pl-def"],
        },
        {
          id: "split",
          narration:
            "If the motion never reverses, the path length equals the size of the displacement. If it does reverse, split the motion at every turning point, and add up the size of each piece.",
          show: ["pl-eq"],
          focus: "pl-eq",
        },
        {
          id: "graph",
          narration:
            "Here is the position of our car against time. It drives out to P, at three hundred and sixty metres, then turns back, and stops at Q, at two hundred and forty metres.",
          show: ["car-plot"],
          steps: { "car-plot": 1 },
        },
        {
          id: "turning",
          narration: "On a graph, a reversal is easy to spot: the position stops increasing and starts decreasing. That turning point is exactly where you must split the motion.",
          focus: "car-plot",
        },
      ],
    },
    {
      id: "example",
      title: "Worked example: the car that turns back",
      layout: "split",
      items: [
        {
          id: "ex-problem",
          kind: "text",
          markdown: md`A car goes from $O$ ($x = 0$) to $P$ ($x = +360$ m), then back to $Q$ ($x = +240$ m). Find the displacement and the path length for $O \to P \to Q$.`,
        },
        {
          id: "ex-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`\Delta x = x_Q - x_O`, note: "only the end points matter" },
            { latex: String.raw`\Delta x = 240 - 0 = +240\ \text{m}` },
          ],
        },
        {
          id: "ex-track",
          kind: "track",
          min: 0,
          max: 400,
          unit: "m",
          ticks: [0, 100, 200, 300, 400],
          markers: [
            { x: 0, label: "O" },
            { x: 240, label: "Q" },
            { x: 360, label: "P" },
          ],
          arrows: [{ from: 0, to: 240, label: "Δx = +240 m" }],
        },
      ],
      cues: [
        {
          id: "problem",
          narration:
            "Let's work it through properly. A car goes from O to P, at plus three hundred and sixty metres, then back to Q, at plus two hundred and forty metres. Find the displacement and the path length.",
          show: ["ex-problem"],
        },
        {
          id: "displacement",
          narration:
            "Displacement first. Only the end points matter: the final position Q minus the initial position O. That is two hundred and forty minus zero, so plus two hundred and forty metres.",
          show: ["ex-steps", "ex-track"],
          steps: { "ex-steps": 2, "ex-track": 1 },
        },
      ],
    },
    {
      id: "example-path",
      title: "Worked example: the car that turns back (continued)",
      layout: "split",
      items: [
        { id: "ex-given", kind: "text", markdown: md`**So far:** $\Delta x = +240$ m. The car reverses at $P$, so split the path there.` },
        {
          id: "ex-path",
          kind: "derivation",
          steps: [
            { latex: String.raw`s = |360 - 0| + |240 - 360|` },
            { latex: String.raw`s = 360 + 120 = 480\ \text{m}` },
            { latex: String.raw`|\Delta x| = 240\ \text{m} < s = 480\ \text{m}` },
          ],
        },
        {
          id: "ex-path-track",
          kind: "track",
          min: 0,
          max: 400,
          unit: "m",
          ticks: [0, 100, 200, 300, 400],
          markers: [
            { x: 0, label: "O" },
            { x: 240, label: "Q" },
            { x: 360, label: "P" },
          ],
          arrows: [
            { from: 0, to: 360, label: "360 m out" },
            { from: 360, to: 240, label: "120 m back" },
          ],
        },
      ],
      cues: [
        {
          id: "out",
          narration: "Now the path length. The car reverses at P, so we split the motion there. The trip out is three hundred and sixty metres.",
          show: ["ex-given", "ex-path", "ex-path-track"],
          steps: { "ex-path": 1, "ex-path-track": 1 },
        },
        {
          id: "back",
          narration: "The trip back, from P to Q, is one hundred and twenty metres. Adding the two pieces gives four hundred and eighty metres.",
          steps: { "ex-path": 2, "ex-path-track": 2 },
        },
        {
          id: "compare",
          narration:
            "So the size of the displacement, two hundred and forty metres, is less than the path length, four hundred and eighty metres. That gap exists only because the car turned back.",
          steps: { "ex-path": 3 },
        },
      ],
    },
    {
      id: "check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "walk-q",
          kind: "question",
          prompt: md`Taking east as positive, a student walks 4 m east and then 7 m west along a straight corridor. What is the displacement?`,
          options: [
            { id: "A", text: md`$+3$ m` },
            { id: "B", text: md`$-3$ m` },
            { id: "C", text: md`$11$ m` },
            { id: "D", text: md`$-11$ m` },
          ],
          correctOptionId: "B",
          explanation: md`$\Delta x = (+4) + (-7) = -3$ m, which is 3 m west. 11 m is the path length, not the displacement.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration:
            "Your turn. Taking east as positive, a student walks four metres east and then seven metres west. What is the displacement? Pause and decide before you continue.",
          show: ["walk-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is B, minus three metres. Add the signed changes: plus four, then minus seven, gives minus three, which means three metres west. If you chose eleven metres, you found the path length instead.",
          steps: { "walk-q": 1 },
        },
      ],
    },
    {
      id: "rule",
      title: "The rule that always holds",
      layout: "board",
      items: [
        { id: "ineq", kind: "equation", latex: String.raw`|\Delta x| \le s`, emphasis: true, label: "equality only if the motion never reverses" },
        { id: "zero-disp", kind: "callout", tone: "warning", markdown: md`**Zero displacement does not mean no motion.** A round trip has $\Delta x = 0$ but $s > 0$.` },
        {
          id: "jee-tip",
          kind: "callout",
          tone: "tip",
          markdown: md`When positions are given only at certain instants, check that the question rules out reversals **between** readings before adding up path length.`,
        },
      ],
      cues: [
        {
          id: "rule",
          narration:
            "Here is one rule that always holds. The size of the displacement can never be more than the path length, because a straight line is the shortest route between two points.",
          show: ["ineq"],
          focus: "ineq",
        },
        { id: "equality", narration: "The two are equal only when the motion never reverses direction.", focus: "ineq" },
        {
          id: "trap",
          narration: "A common trap: zero displacement does not mean the object did not move. A full round trip has zero displacement, but plenty of path length.",
          show: ["zero-disp"],
        },
        {
          id: "habit",
          narration:
            "And a habit worth building for JEE. When positions are given only at certain instants, check whether the question says there is no reversal between the readings. Without that, you cannot find the path length from the table.",
          show: ["jee-tip"],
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
            md`Fix an origin, a positive direction and a clock first`,
            md`Position $x$ is signed and depends on the origin`,
            md`Displacement $\Delta x = x_f - x_i$ depends only on the end points`,
            md`Path length adds the sizes of the pieces between turning points`,
            md`$|\Delta x| \le s$, with equality only when there is no reversal`,
          ],
        },
      ],
      cues: [
        { id: "s1", narration: "Let's summarise. Before any equation, fix an origin, a positive direction, and a clock.", show: ["sum"], steps: { sum: 1 } },
        { id: "s2", narration: "Position is a signed number, and it depends on where you put the origin.", steps: { sum: 2 } },
        {
          id: "s3",
          narration: "Displacement is the final position minus the initial position. It depends only on the end points: not on the route, and not on the origin.",
          steps: { sum: 3 },
        },
        { id: "s4", narration: "Path length adds up the sizes of the pieces between turning points, and it is never negative.", steps: { sum: 4 } },
        {
          id: "s5",
          narration:
            "And the size of the displacement is always less than or equal to the path length. In the next lecture we bring time into the picture, with speed and velocity. Before that, try the practice questions for this topic.",
          steps: { sum: 5 },
        },
      ],
    },
  ],
};
