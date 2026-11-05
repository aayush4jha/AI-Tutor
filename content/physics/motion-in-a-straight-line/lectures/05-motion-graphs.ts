import { md, type LectureContent } from "../../../types";

export const motionGraphsLecture: LectureContent = {
  title: "Graphs of Motion (x–t, v–t, a–t)",
  summary: md`Read any motion graph with two operations: slope gives the next quantity down the chain, and area gives the change in the quantity above it. Separate displacement from distance using signed areas, and spot graphs no real particle could produce.`,
  scenes: [
    {
      id: "intro",
      title: "Graphs of Motion",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 5 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. A single graph can hold an entire motion, and JEE uses graphs constantly, sometimes as the question itself, and sometimes as the fastest route to an answer.",
        },
        {
          id: "goals",
          narration:
            "In this lecture you will learn just two operations that unlock every motion graph: slope, and area. By the end, you will read velocity, acceleration, displacement and distance straight off a graph, and you will spot graphs that no real particle could produce.",
        },
      ],
    },
    {
      id: "x-t",
      title: "Position–time graphs: velocity is the slope",
      layout: "split",
      items: [
        { id: "xt-eq", kind: "equation", latex: String.raw`v = \frac{dx}{dt} = \text{slope of the } x\text{–}t \text{ graph}`, emphasis: true },
        {
          id: "xt-rules",
          kind: "bullets",
          items: [
            md`Straight line: **constant** velocity; steeper means faster`,
            md`Sloping down: **negative** velocity, motion along $-x$`,
            md`Horizontal: the particle is **at rest**`,
          ],
        },
        {
          id: "xt-plot",
          kind: "plot",
          plot: {
            title: "Uniform velocity: a straight line",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 6],
            yDomain: [0, 40],
            series: [{ label: "x = 5t", expr: "5*x" }],
          },
        },
      ],
      cues: [
        {
          id: "slope",
          narration:
            "Start with the position time graph. At any instant, the slope of the graph is the instantaneous velocity: v equals d x by d t. Everything else follows from that one sentence.",
          show: ["xt-eq"],
          focus: "xt-eq",
        },
        {
          id: "line",
          narration:
            "This straight line climbs five metres every second, so its slope, and the velocity, is a constant five metres per second. A straight line always means constant velocity, and a steeper line means a larger speed.",
          show: ["xt-plot", "xt-rules"],
          steps: { "xt-plot": 1, "xt-rules": 1 },
          focus: "xt-plot",
        },
        {
          id: "down-flat",
          narration:
            "If the line slopes downward, the velocity is negative, so the particle is moving along minus x. And a horizontal line has zero slope: the particle is at rest.",
          steps: { "xt-rules": 3 },
        },
      ],
    },
    {
      id: "x-t-curves",
      title: "Curved position–time graphs",
      layout: "split",
      items: [
        { id: "xt-curve-recap", kind: "text", markdown: md`Velocity is still the **slope**. On a curve the slope changes, so the velocity changes.` },
        {
          id: "xt-curve-rules",
          kind: "bullets",
          items: [md`Curving up: slope increasing, so $a > 0$`, md`Curving down: slope decreasing, so $a < 0$`],
        },
        { id: "chord", kind: "callout", tone: "tip", markdown: md`The slope of a **chord** between two points gives the **average** velocity over that interval.` },
        {
          id: "xt-curve-plot",
          kind: "plot",
          plot: {
            title: "Uniform velocity (line) and uniform acceleration from rest (parabola)",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 6],
            yDomain: [0, 40],
            series: [
              { label: "x = 5t", expr: "5*x" },
              { label: "x = t²", expr: "x^2", dashed: true },
            ],
          },
        },
      ],
      cues: [
        {
          id: "curve",
          narration:
            "Now the dashed curve, x equals t squared. Its slope keeps increasing, so the velocity keeps increasing: the particle is accelerating in the positive direction. A curve that bends upward means positive acceleration, and one that bends downward means negative acceleration.",
          show: ["xt-curve-plot", "xt-curve-recap", "xt-curve-rules"],
          steps: { "xt-curve-plot": 2, "xt-curve-rules": 2 },
          focus: "xt-curve-plot",
        },
        {
          id: "chord",
          narration:
            "One more tool. Join any two points on the curve with a straight chord. The slope of that chord is the average velocity between those two instants.",
          show: ["chord"],
        },
      ],
    },
    {
      id: "v-t",
      title: "Velocity–time graphs: slope and signed area",
      layout: "split",
      items: [
        {
          id: "vt-rules",
          kind: "bullets",
          items: [
            md`**Slope** $=$ acceleration, $a = \dfrac{dv}{dt}$`,
            md`**Area** $=$ displacement, $\Delta x = \displaystyle\int v\,dt$`,
            md`Area **below** the time axis counts as **negative**`,
            md`Distance adds the **magnitudes** of all the areas`,
          ],
        },
        {
          id: "vt-plot",
          kind: "plot",
          plot: {
            title: "v = 10 − 5t: positive and negative areas",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 4],
            yDomain: [-12, 12],
            series: [{ label: "v(t)", expr: "10 - 5*x" }],
            annotations: [
              { x: 0, y: 10, text: "u = 10 m/s" },
              { x: 2, y: 0, text: "v = 0, turns back" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "two-things",
          narration:
            "A velocity time graph carries two pieces of information. First, its slope is the acceleration: a equals d v by d t.",
          show: ["vt-rules"],
          steps: { "vt-rules": 1 },
        },
        {
          id: "area",
          narration: "Second, the area between the graph and the time axis is the displacement. Area here means velocity times time, which is exactly a displacement.",
          steps: { "vt-rules": 2 },
        },
        {
          id: "example-graph",
          narration:
            "Here is v equals ten minus five t. The particle starts at ten metres per second, slows down, stops at two seconds, and then moves backwards with increasing speed.",
          show: ["vt-plot"],
          steps: { "vt-plot": 1 },
          focus: "vt-plot",
        },
        {
          id: "signed",
          narration:
            "This is the key idea. The area is signed. Area above the time axis is positive displacement. Area below it, where the velocity is negative, is negative displacement.",
          steps: { "vt-rules": 3 },
          focus: "vt-plot",
        },
        {
          id: "distance",
          narration:
            "Distance travelled is different. For distance, you add the sizes of all the areas, ignoring their signs. So always find where the graph crosses the time axis before you compute a distance.",
          steps: { "vt-rules": 4 },
        },
      ],
    },
    {
      id: "signed-area",
      title: "Worked example: displacement versus distance",
      layout: "split",
      items: [
        { id: "sa-problem", kind: "text", markdown: md`$v = 10 - 5t$ (m/s) for $0 \le t \le 4$ s. Find the acceleration, the displacement and the distance.` },
        {
          id: "sa-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \text{slope} = \frac{-10 - 10}{4 - 0} = -5\ \text{m/s}^2` },
            { latex: String.raw`v = 0 \text{ at } t = 2\ \text{s}`, note: "split the area here" },
          ],
        },
        {
          id: "sa-plot",
          kind: "plot",
          plot: {
            title: "v = 10 − 5t over the first four seconds",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 4],
            yDomain: [-12, 12],
            series: [{ label: "v(t)", expr: "10 - 5*x" }],
            annotations: [{ x: 2, y: 0, text: "v = 0 at t = 2 s" }],
          },
        },
      ],
      cues: [
        {
          id: "sa-problem",
          narration:
            "Let's make this concrete. For this same graph, over the first four seconds, find the acceleration, the displacement, and the distance travelled.",
          show: ["sa-problem", "sa-plot"],
          steps: { "sa-plot": 1 },
        },
        {
          id: "accel",
          narration:
            "The acceleration is the slope. The velocity changes from plus ten to minus ten in four seconds, so the slope is minus twenty over four: minus five metres per second squared.",
          show: ["sa-steps"],
          steps: { "sa-steps": 1 },
        },
        {
          id: "cross",
          narration: "Before any area, find where the graph crosses the time axis. Ten minus five t equals zero at two seconds, so we split the area there.",
          steps: { "sa-steps": 2 },
          focus: "sa-plot",
        },
      ],
    },
    {
      id: "signed-area-2",
      title: "Worked example: displacement vs distance (continued)",
      layout: "split",
      items: [
        { id: "sa-recap", kind: "text", markdown: md`$v = 10 - 5t$ crosses zero at $t = 2$ s, splitting the area into two triangles.` },
        {
          id: "sa-areas",
          kind: "derivation",
          steps: [
            { latex: String.raw`\tfrac12(2)(10) = 10\ \text{m}`, note: "area of each triangle" },
            { latex: String.raw`\Delta x = +10 - 10 = 0`, note: "signed areas: one above, one below" },
            { latex: String.raw`\text{distance} = |{+10}| + |{-10}| = 20\ \text{m}` },
          ],
        },
        {
          id: "sa-areas-plot",
          kind: "plot",
          plot: {
            title: "Two triangles of equal area",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 4],
            yDomain: [-12, 12],
            series: [{ label: "v(t)", expr: "10 - 5*x" }],
            annotations: [
              { x: 1, y: 3, text: "+10 m" },
              { x: 3, y: -3, text: "−10 m" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "displacement",
          narration:
            "Each piece is a triangle with base two seconds and height ten metres per second, so each has an area of ten metres. One is above the axis and one below, so the displacement is plus ten minus ten: zero. The particle ends where it started.",
          show: ["sa-recap", "sa-areas-plot", "sa-areas"],
          steps: { "sa-areas-plot": 1, "sa-areas": 2 },
        },
        {
          id: "sa-distance",
          narration: "But the distance adds the sizes: ten plus ten, which is twenty metres. Same graph, two very different answers, depending on what the question asks.",
          steps: { "sa-areas": 3 },
        },
      ],
    },
    {
      id: "a-t",
      title: "Acceleration–time graphs and the chain",
      layout: "board",
      items: [
        { id: "at-eq", kind: "equation", latex: String.raw`\Delta v = \int_{t_1}^{t_2} a\,dt = \text{area under the } a\text{–}t \text{ graph}`, emphasis: true },
        {
          id: "chain",
          kind: "bullets",
          items: [
            md`$x$–$t$: **slope** gives $v$`,
            md`$v$–$t$: **slope** gives $a$, **area** gives $\Delta x$`,
            md`$a$–$t$: **area** gives $\Delta v$`,
          ],
        },
        { id: "start-value", kind: "callout", tone: "warning", markdown: md`Area gives only a **change**. To find $v$ or $x$ itself, you also need the starting value.` },
      ],
      cues: [
        {
          id: "area-at",
          narration:
            "On an acceleration time graph, the area under the graph is the change in velocity. Acceleration times time is a change in velocity, just as velocity times time was a displacement.",
          show: ["at-eq"],
          focus: "at-eq",
        },
        {
          id: "chain",
          narration:
            "So the three graphs form a chain. Taking the slope moves you down the chain: position gives velocity, and velocity gives acceleration.",
          show: ["chain"],
          steps: { chain: 2 },
        },
        {
          id: "chain-up",
          narration: "Taking the area moves you back up: the area under acceleration is the change in velocity, and the area under velocity is the displacement.",
          steps: { chain: 3 },
        },
        {
          id: "change-only",
          narration:
            "But notice the word change. An acceleration graph tells you how much the velocity changed, not what it is. To find the velocity itself, you also need its starting value. The same goes for position.",
          show: ["start-value"],
        },
      ],
    },
    {
      id: "journey",
      title: "Worked example: from v–t to a–t",
      layout: "split",
      items: [
        { id: "j-problem", kind: "text", markdown: md`A car starts from rest, reaches $20$ m/s in $5$ s, cruises for $10$ s, then brakes uniformly to rest in $4$ s.` },
        {
          id: "j-slopes",
          kind: "bullets",
          items: [
            md`Speeding up: $a_1 = \tfrac{20}{5} = +4\ \text{m/s}^2$`,
            md`Cruising: $a_2 = 0$`,
            md`Braking: $a_3 = -\tfrac{20}{4} = -5\ \text{m/s}^2$`,
          ],
        },
        {
          id: "j-vt",
          kind: "plot",
          plot: {
            title: "v–t graph of the car",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 20],
            yDomain: [0, 25],
            series: [{ label: "v(t)", points: [[0, 0], [5, 20], [15, 20], [19, 0]] }],
          },
        },
      ],
      cues: [
        {
          id: "journey-problem",
          narration:
            "Now a full journey. A car starts from rest, reaches twenty metres per second in five seconds, cruises for ten seconds, and then brakes uniformly to rest in four seconds. Here is its velocity time graph.",
          show: ["j-problem", "j-vt"],
          steps: { "j-vt": 1 },
        },
        {
          id: "slopes",
          narration:
            "Read the accelerations as slopes. Speeding up: twenty over five, so plus four metres per second squared. Cruising: zero. Braking: minus twenty over four, so minus five metres per second squared.",
          show: ["j-slopes"],
          steps: { "j-slopes": 3 },
        },
      ],
    },
    {
      id: "journey-at",
      title: "Worked example: the car's a–t graph",
      layout: "split",
      items: [
        { id: "j-at-recap", kind: "text", markdown: md`**Slopes of the $v$–$t$ graph:** $+4$, then $0$, then $-5\ \text{m/s}^2$.` },
        { id: "j-at-check", kind: "equation", latex: String.raw`\Delta v = 4(5) + 0 - 5(4) = 0`, label: "net a–t area is zero: the car starts and ends at rest" },
        {
          id: "j-at",
          kind: "plot",
          plot: {
            title: "a–t graph of the car",
            xLabel: "t (s)",
            yLabel: "a (m/s²)",
            xDomain: [0, 20],
            yDomain: [-6, 6],
            series: [{ label: "a(t)", points: [[0, 4], [5, 4], [5, 0], [15, 0], [15, -5], [19, -5]] }],
          },
        },
      ],
      cues: [
        {
          id: "at-graph",
          narration:
            "Draw those as an acceleration time graph, and you get three flat steps: plus four, then zero, then minus five. Check it: the net area is twenty minus twenty, which is zero. That matches, because the car starts and ends at rest.",
          show: ["j-at-recap", "j-at", "j-at-check"],
          steps: { "j-at": 1 },
          focus: "j-at",
        },
      ],
    },
    {
      id: "journey-area",
      title: "Worked example: the car's distance",
      layout: "split",
      items: [
        { id: "j-dist-recap", kind: "text", markdown: md`Same car. Distance $=$ **area under the $v$–$t$ graph**: a triangle, a rectangle and a triangle.` },
        {
          id: "j-dist",
          kind: "derivation",
          steps: [
            { latex: String.raw`s = \tfrac12(5)(20) + (10)(20) + \tfrac12(4)(20)` },
            { latex: String.raw`s = 50 + 200 + 40 = 290\ \text{m}` },
          ],
        },
        {
          id: "j-vt-area",
          kind: "plot",
          plot: {
            title: "v–t graph of the car",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 20],
            yDomain: [0, 25],
            series: [{ label: "v(t)", points: [[0, 0], [5, 20], [15, 20], [19, 0]] }],
          },
        },
      ],
      cues: [
        {
          id: "journey-distance",
          narration:
            "For the distance, use the area under the velocity graph. The whole graph is above the axis, so no signs to worry about: a triangle, a rectangle, and another triangle.",
          show: ["j-dist-recap", "j-vt-area", "j-dist"],
          steps: { "j-vt-area": 1, "j-dist": 1 },
          focus: "j-vt-area",
        },
        {
          id: "total",
          narration: "Fifty, plus two hundred, plus forty: the car travels two hundred and ninety metres. No equations of motion needed, only areas.",
          steps: { "j-dist": 2 },
        },
      ],
    },
    {
      id: "impossible",
      title: "Check yourself: can this graph be real?",
      layout: "board",
      items: [
        {
          id: "real-q",
          kind: "question",
          prompt: md`Which of these graphs can represent a real motion along a straight line?`,
          options: [
            { id: "A", text: "A speed–time graph that dips below the time axis" },
            { id: "B", text: "A distance–time graph that slopes downward for a while" },
            { id: "C", text: "A velocity–time graph that crosses the time axis" },
            { id: "D", text: "A position–time graph shaped like a circle" },
          ],
          correctOptionId: "C",
          explanation: md`Velocity can change sign: the particle simply turns around. Speed is never negative, distance travelled never decreases, and a circle puts the particle in two places at one instant.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration:
            "Your turn. Some graphs look harmless but describe motion that cannot happen. Which of these four can represent a real motion along a straight line? Pause and decide before you continue.",
          show: ["real-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is C. A velocity time graph may cross the time axis: that just means the particle turns around. Speed can never be negative, and distance travelled can never decrease, so A and B are impossible.",
          steps: { "real-q": 1 },
        },
        {
          id: "circle",
          narration: "And a circle on a position time graph would put the particle at two positions at the same instant. No real particle can do that.",
          focus: "real-q",
        },
      ],
    },
    {
      id: "red-flags",
      title: "Red flags: graphs no particle can produce",
      layout: "board",
      items: [
        {
          id: "red-flags",
          kind: "bullets",
          items: [
            md`Two positions at one instant`,
            md`A vertical jump in $x$ or $v$`,
            md`A negative speed or distance`,
            md`A distance that decreases`,
            md`Time running backwards`,
          ],
        },
        { id: "reject", kind: "callout", tone: "warning", markdown: md`A graph showing **any** of these describes a motion that cannot happen. Reject it.` },
      ],
      cues: [
        {
          id: "flags",
          narration:
            "Keep this list of red flags in mind: two positions at one instant, a vertical jump in position or velocity, a negative speed or distance, a distance that decreases, or time running backwards.",
          show: ["red-flags", "reject"],
          steps: { "red-flags": 5 },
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
            md`**Slope** moves down the chain: $x$–$t$ gives $v$, $v$–$t$ gives $a$`,
            md`**Area** moves up the chain: $v$–$t$ gives $\Delta x$, $a$–$t$ gives $\Delta v$`,
            md`Areas below the time axis are negative; distance adds magnitudes`,
            md`Uniform acceleration: $a$–$t$ flat, $v$–$t$ straight, $x$–$t$ a parabola`,
            md`Reject graphs with two positions at once, vertical jumps, or negative distance`,
          ],
        },
      ],
      cues: [
        { id: "s1", narration: "Let's summarise. Slope moves you down the chain: the slope of position gives velocity, and the slope of velocity gives acceleration.", show: ["sum"], steps: { sum: 1 } },
        { id: "s2", narration: "Area moves you up the chain: the area under velocity gives displacement, and the area under acceleration gives the change in velocity.", steps: { sum: 2 } },
        {
          id: "s3",
          narration: "Areas below the time axis count as negative displacement. For distance, add the sizes, and always find where the velocity becomes zero first.",
          steps: { sum: 3 },
        },
        {
          id: "s4",
          narration:
            "For uniform acceleration, the acceleration graph is flat, the velocity graph is a straight line, and the position graph is a parabola. And reject any graph that no real particle could produce.",
          steps: { sum: 5 },
        },
        {
          id: "s5",
          narration:
            "In the next lecture we apply everything so far to the most famous constant acceleration of all: motion under gravity. Before that, try the practice questions for this topic.",
          focus: "sum",
        },
      ],
    },
  ],
};
