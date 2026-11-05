import { md, type LectureContent } from "../../../types";

export const speedAndVelocityLecture: LectureContent = {
  title: "Speed and Velocity",
  summary: md`Average velocity and average speed and why they differ, instantaneous velocity as the slope of the position–time graph, uniform versus non-uniform motion, and the averaging results for journeys split into two parts.`,
  scenes: [
    {
      id: "intro",
      title: "Speed and Velocity",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 2 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. In the last lecture we learned to describe where an object is. Now we ask the next question: how fast is it getting there, and in which direction?",
        },
        {
          id: "goals",
          narration:
            "By the end of this lecture you will be able to calculate average velocity and average speed, explain why they can differ, read instantaneous velocity off a position time graph, and handle journeys split into two parts.",
        },
      ],
    },
    {
      id: "averages",
      title: "Average velocity and average speed",
      layout: "board",
      items: [
        { id: "vavg-eq", kind: "equation", latex: String.raw`v_{\text{avg}} = \frac{\Delta x}{\Delta t} = \frac{x_f - x_i}{t_f - t_i}`, emphasis: true },
        {
          id: "speed-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`\text{average speed} = \frac{s}{\Delta t}`, note: "s = path length, never negative" },
            { latex: String.raw`\text{average speed} \ \ge\ |v_{\text{avg}}|`, note: "equal only if the motion never reverses" },
          ],
        },
        { id: "units", kind: "callout", tone: "tip", markdown: md`$1\ \text{km/h} = \tfrac{5}{18}\ \text{m/s}$. Convert before you calculate, never halfway through.` },
      ],
      cues: [
        {
          id: "vavg-define",
          narration:
            "Average velocity is displacement divided by the time taken: final position minus initial position, divided by final time minus initial time.",
          show: ["vavg-eq"],
          focus: "vavg-eq",
        },
        {
          id: "vavg-sign",
          narration:
            "Because it is built from displacement, average velocity carries a sign. A negative average velocity simply means the net change in position was along the negative direction.",
          focus: "vavg-eq",
        },
        {
          id: "speed-define",
          narration:
            "Average speed uses the path length instead. It is the total distance covered divided by the time taken, so it can never be negative.",
          show: ["speed-steps"],
          steps: { "speed-steps": 1 },
          focus: "speed-steps",
        },
        {
          id: "ineq",
          narration:
            "Since path length is never less than the size of the displacement, average speed is never less than the size of the average velocity. The two are equal only if the motion never reverses.",
          steps: { "speed-steps": 2 },
          focus: "speed-steps",
        },
        {
          id: "units",
          narration:
            "One practical point. The SI unit is metres per second, and one kilometre per hour is five eighteenths of a metre per second. Convert at the start, never in the middle of a calculation.",
          show: ["units"],
        },
      ],
    },
    {
      id: "cyclist",
      title: "Worked example: a cyclist who turns back",
      layout: "split",
      items: [
        {
          id: "cy-problem",
          kind: "text",
          markdown: md`A cyclist rides 3 km east in 10 min, then turns and rides 1 km west in 5 min. Taking east as positive, find the average velocity and the average speed, in km/h.`,
        },
        {
          id: "cy-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`\Delta t = 15\ \text{min} = 0.25\ \text{h}` },
            { latex: String.raw`\Delta x = (+3) + (-1) = +2\ \text{km}` },
          ],
        },
        {
          id: "cy-track",
          kind: "track",
          min: 0,
          max: 4,
          unit: "km",
          ticks: [0, 1, 2, 3, 4],
          markers: [
            { x: 0, label: "Start" },
            { x: 2, label: "Finish" },
            { x: 3, label: "Turns back" },
          ],
          arrows: [
            { from: 0, to: 3, label: "3 km east" },
            { from: 3, to: 2, label: "1 km west" },
          ],
        },
      ],
      cues: [
        {
          id: "cy-problem",
          narration:
            "Let's try an example. A cyclist rides three kilometres east in ten minutes, then turns and rides one kilometre west in five minutes. Taking east as positive, find the average velocity and the average speed.",
          show: ["cy-problem", "cy-track"],
          steps: { "cy-track": 2 },
        },
        {
          id: "cy-time",
          narration: "First, the total time. Ten minutes plus five minutes is fifteen minutes, which is a quarter of an hour.",
          show: ["cy-steps"],
          steps: { "cy-steps": 1 },
        },
        {
          id: "cy-disp",
          narration: "The net displacement is plus three, then minus one, which gives plus two kilometres.",
          steps: { "cy-steps": 2 },
        },
      ],
    },
    {
      id: "cyclist-speed",
      title: "Worked example: a cyclist who turns back (continued)",
      layout: "board",
      items: [
        { id: "cy-given", kind: "text", markdown: md`**So far:** 3 km east, then 1 km west, in $\Delta t = 0.25$ h, so $\Delta x = +2$ km.` },
        {
          id: "cy-speed-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`v_{\text{avg}} = \frac{2}{0.25} = +8\ \text{km/h}`, note: "8 km/h east" },
            { latex: String.raw`s = 3 + 1 = 4\ \text{km}`, note: "path length" },
            { latex: String.raw`\text{average speed} = \frac{4}{0.25} = 16\ \text{km/h}`, note: "double, because the cyclist reversed" },
          ],
        },
      ],
      cues: [
        {
          id: "cy-vel",
          narration: "So the average velocity is two kilometres divided by a quarter of an hour: plus eight kilometres per hour, directed east.",
          show: ["cy-given", "cy-speed-steps"],
          steps: { "cy-speed-steps": 1 },
        },
        {
          id: "cy-path",
          narration: "For the average speed we need the path length instead: three plus one, which is four kilometres.",
          steps: { "cy-speed-steps": 2 },
        },
        {
          id: "cy-speed",
          narration:
            "Four kilometres divided by a quarter of an hour gives sixteen kilometres per hour. That is double the size of the average velocity, and the only reason is that the cyclist turned back.",
          steps: { "cy-speed-steps": 3 },
        },
      ],
    },
    {
      id: "instantaneous",
      title: "Instantaneous velocity: the slope of the tangent",
      layout: "split",
      items: [
        { id: "inst-eq", kind: "equation", latex: String.raw`v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}`, emphasis: true },
        {
          id: "tangent-rule",
          kind: "text",
          markdown: md`**Instantaneous velocity** is the slope of the **tangent** to the x–t graph. Instantaneous speed is $|v|$.`,
        },
        {
          id: "tangent-plot",
          kind: "plot",
          plot: {
            title: "Position x = t² and its tangent at t = 2 s",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 4],
            yDomain: [0, 16],
            series: [
              { label: "x(t) = t²", expr: "x^2" },
              { label: "tangent at t = 2 s", expr: "4*x - 4", from: 1, to: 3, dashed: true },
            ],
            annotations: [{ x: 2, y: 4, text: "slope = 4 m/s" }],
          },
        },
      ],
      cues: [
        {
          id: "speedometer",
          narration:
            "A speedometer does not show an average over the whole trip. It shows how fast you are going right now. To capture that idea, we shrink the time interval.",
        },
        {
          id: "limit",
          narration:
            "Instantaneous velocity is the limit of delta x over delta t, as delta t goes to zero. In calculus notation, it is d x by d t.",
          show: ["inst-eq"],
          focus: "inst-eq",
        },
        {
          id: "chord",
          narration: "Here is the graph of x equals t squared. Delta x over delta t is the slope of a chord joining two points on this curve.",
          show: ["tangent-plot"],
          steps: { "tangent-plot": 1 },
        },
        {
          id: "tangent",
          narration:
            "As the interval shrinks, the chord turns into the tangent. At t equals two seconds, the tangent has a slope of four metres per second, which is exactly d x by d t, two t, at t equals two.",
          steps: { "tangent-plot": 2 },
          focus: "tangent-plot",
        },
        {
          id: "slope-rule",
          narration:
            "So instantaneous velocity is the slope of the tangent. A steeper tangent means faster motion, a downward slope means negative velocity, and a flat tangent means the object is momentarily at rest.",
          show: ["tangent-rule"],
        },
      ],
    },
    {
      id: "uniform",
      title: "Uniform and non-uniform motion",
      layout: "split",
      items: [
        {
          id: "uni-bullets",
          kind: "bullets",
          items: [
            md`**Uniform:** constant velocity, a straight-line x–t graph`,
            md`**Non-uniform:** changing velocity, a curved x–t graph`,
            md`Uniform means equal displacements in **every** pair of equal intervals, however small`,
          ],
        },
        {
          id: "uni-plot",
          kind: "plot",
          plot: {
            title: "Straight line versus curve",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 4],
            yDomain: [0, 16],
            series: [
              { label: "uniform: x = 3t", expr: "3*x" },
              { label: "non-uniform: x = t²", expr: "x^2" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "uni",
          narration:
            "Motion is uniform when the velocity is constant. Then the position time graph is a straight line, and the average velocity over any interval equals the instantaneous velocity.",
          show: ["uni-bullets", "uni-plot"],
          steps: { "uni-bullets": 1, "uni-plot": 1 },
        },
        {
          id: "nonuni",
          narration: "If the velocity changes, the motion is non-uniform, and the graph curves. Now the average velocity depends on which interval you choose.",
          steps: { "uni-bullets": 2, "uni-plot": 2 },
        },
        {
          id: "every",
          narration:
            "Be careful with the definition. Uniform means equal displacements in every pair of equal intervals, however small. A car can cover ten metres in each whole second while still speeding up and slowing down within each second.",
          steps: { "uni-bullets": 3 },
        },
      ],
    },
    {
      id: "two-parts",
      title: "Journeys in two parts: equal distances",
      layout: "board",
      items: [
        {
          id: "means",
          kind: "derivation",
          steps: [
            { latex: String.raw`\bar{v} = \frac{2d}{d/v_1 + d/v_2}`, note: "two equal distances d" },
            { latex: String.raw`\bar{v} = \frac{2 v_1 v_2}{v_1 + v_2}`, note: "harmonic mean" },
          ],
        },
      ],
      cues: [
        {
          id: "tp-intro",
          narration: "JEE loves journeys in two parts. Suppose a distance d is covered at speed v one, and then another equal distance d at speed v two.",
        },
        {
          id: "tp-equal-distance",
          narration:
            "The times taken are d over v one, and d over v two. So the average speed is the total distance, two d, divided by the sum of those two times.",
          show: ["means"],
          steps: { means: 1 },
        },
        {
          id: "tp-harmonic",
          narration: "The d cancels, leaving two v one v two, divided by v one plus v two. This is called the harmonic mean of the two speeds.",
          steps: { means: 2 },
        },
      ],
    },
    {
      id: "two-parts-times",
      title: "Journeys in two parts: equal times",
      layout: "board",
      items: [
        { id: "means-recap", kind: "text", markdown: md`**Equal distances:** $\bar{v} = \dfrac{2 v_1 v_2}{v_1 + v_2}$, the harmonic mean.` },
        {
          id: "means-times",
          kind: "derivation",
          steps: [
            { latex: String.raw`\bar{v} = \frac{v_1 T + v_2 T}{2T}`, note: "two equal times T" },
            { latex: String.raw`\bar{v} = \frac{v_1 + v_2}{2}`, note: "arithmetic mean" },
          ],
        },
        { id: "rule", kind: "callout", tone: "key", markdown: md`Never just average the speeds. Always use **total distance ÷ total time**.` },
      ],
      cues: [
        {
          id: "tp-equal-time",
          narration:
            "Now suppose instead that you spend equal times, T each, at the two speeds. The total distance is v one T plus v two T, covered in a time of two T.",
          show: ["means-recap", "means-times"],
          steps: { "means-times": 1 },
        },
        { id: "tp-arithmetic", narration: "That simplifies to v one plus v two, over two: the ordinary arithmetic mean.", steps: { "means-times": 2 } },
        {
          id: "tp-rule",
          narration:
            "Which one applies depends on the question, so never memorise an average of speeds. Go back to total distance divided by total time, every single time.",
          show: ["rule"],
        },
      ],
    },
    {
      id: "halves",
      title: "Worked example: 40 and 60 km/h",
      layout: "board",
      items: [
        {
          id: "halves-problem",
          kind: "text",
          markdown: md`A car covers the first half of a journey at $40\ \text{km/h}$ and the second half at $60\ \text{km/h}$. Find its average speed. What if the *times* were equal instead?`,
        },
        {
          id: "halves-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`\bar{v} = \frac{2 \times 40 \times 60}{40 + 60} = 48\ \text{km/h}`, note: "equal distances" },
            { latex: String.raw`\frac{120}{60/40 + 60/60} = \frac{120}{2.5} = 48\ \text{km/h}`, note: "check with a 120 km trip" },
            { latex: String.raw`\bar{v} = \frac{40 + 60}{2} = 50\ \text{km/h}`, note: "equal times" },
          ],
        },
      ],
      cues: [
        {
          id: "h-problem",
          narration:
            "Let's apply this. A car covers the first half of a journey at forty kilometres per hour, and the second half at sixty. What is its average speed?",
          show: ["halves-problem"],
        },
        {
          id: "h-harmonic",
          narration:
            "The halves are equal distances, so we use the harmonic mean: two times forty times sixty, divided by one hundred, which is forty eight kilometres per hour.",
          show: ["halves-steps"],
          steps: { "halves-steps": 1 },
        },
        {
          id: "h-check",
          narration:
            "Let's check from first principles with a trip of one hundred and twenty kilometres. Sixty kilometres at forty takes one and a half hours, and sixty at sixty takes one hour. One hundred and twenty divided by two and a half is forty eight.",
          steps: { "halves-steps": 2 },
        },
        {
          id: "h-times",
          narration:
            "If the car had instead spent equal times at the two speeds, the answer would be the plain average, fifty. The equal distance answer is lower because the car spends longer at the slower speed.",
          steps: { "halves-steps": 3 },
        },
      ],
    },
    {
      id: "check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "bus-q",
          kind: "question",
          prompt: md`A bus travels from town A to town B along a straight road at $30\ \text{km/h}$ and returns along the same road at $20\ \text{km/h}$. What is its average speed for the round trip?`,
          options: [
            { id: "A", text: md`$25\ \text{km/h}$` },
            { id: "B", text: md`$24\ \text{km/h}$` },
            { id: "C", text: md`$0\ \text{km/h}$` },
            { id: "D", text: md`$50\ \text{km/h}$` },
          ],
          correctOptionId: "B",
          explanation: md`Equal distances, so use the harmonic mean: $\dfrac{2 \times 30 \times 20}{30 + 20} = 24\ \text{km/h}$. Zero is the average *velocity*; 25 km/h wrongly assumes equal times.`,
        },
      ],
      cues: [
        {
          id: "q-ask",
          narration:
            "Your turn. A bus travels from town A to town B at thirty kilometres per hour, and returns along the same road at twenty. What is its average speed for the round trip? Pause and work it out.",
          show: ["bus-q"],
          pause: true,
        },
        {
          id: "q-answer",
          narration:
            "The answer is B, twenty four kilometres per hour. The two legs are equal distances, so use the harmonic mean: two times thirty times twenty, over fifty. Zero is the average velocity, and twenty five wrongly assumes equal times.",
          steps: { "bus-q": 1 },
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
            md`Average velocity $= \Delta x / \Delta t$ is signed; average speed $= s / \Delta t$ is never negative`,
            md`Average speed $\ge |v_{\text{avg}}|$, equal only when the motion never reverses`,
            md`Instantaneous velocity $v = dx/dt$ is the slope of the tangent to the x–t graph`,
            md`Straight x–t line: uniform motion; a curve: non-uniform motion`,
            md`Equal distances: $\dfrac{2v_1v_2}{v_1 + v_2}$; equal times: $\dfrac{v_1 + v_2}{2}$`,
          ],
        },
      ],
      cues: [
        {
          id: "sum-1",
          narration:
            "To summarise. Average velocity is displacement over time, and it carries a sign. Average speed is path length over time, and it is never negative.",
          show: ["sum"],
          steps: { sum: 1 },
        },
        {
          id: "sum-2",
          narration: "Average speed is never less than the size of the average velocity, and the two match only when the motion never reverses.",
          steps: { sum: 2 },
        },
        { id: "sum-3", narration: "Instantaneous velocity is d x by d t, the slope of the tangent to the position time graph.", steps: { sum: 3 } },
        { id: "sum-4", narration: "A straight position time graph means uniform motion. A curve means the velocity is changing.", steps: { sum: 4 } },
        {
          id: "sum-5",
          narration:
            "For two equal distances use the harmonic mean, and for two equal times the arithmetic mean. In the next lecture we ask how fast velocity itself changes, which is acceleration. First, try the practice questions on this topic.",
          steps: { sum: 5 },
        },
      ],
    },
  ],
};
