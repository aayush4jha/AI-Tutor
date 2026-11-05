import { md, type LectureContent } from "../../../types";

export const relativeVelocityLecture: LectureContent = {
  title: "Relative Velocity in One Dimension",
  summary: md`Describing motion as seen from another moving body: relative position, velocity and acceleration, overtaking and crossing trains, meeting and chase problems, and why two freely falling bodies move uniformly relative to each other.`,
  scenes: [
    {
      id: "intro",
      title: "Relative Velocity in One Dimension",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 7 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. How fast does an overtaking train seem to move to a passenger in the slower train? When will a police car catch a speeding truck? These questions look messy, until you change your point of view.",
        },
        {
          id: "goals",
          narration:
            "The trick is to stop describing both bodies from the ground, and instead sit on one of them. In this lecture you will learn relative position, velocity and acceleration, and use them to solve chase, crossing and free fall problems in a few lines.",
        },
      ],
    },
    {
      id: "definitions",
      title: "Sit on one of the bodies",
      layout: "split",
      items: [
        {
          id: "rel-defs",
          kind: "derivation",
          steps: [
            { latex: String.raw`x_{AB} = x_A - x_B`, note: "position of A as seen from B" },
            { latex: String.raw`v_{AB} = v_A - v_B`, note: "differentiate once" },
            { latex: String.raw`a_{AB} = a_A - a_B`, note: "and once more" },
          ],
        },
        {
          id: "sign-rules",
          kind: "bullets",
          items: [md`Fix a positive direction first`, md`Keep every **sign**, then subtract`, md`$v_{BA} = -v_{AB}$: same speed, opposite way`],
        },
        {
          id: "ab-track",
          kind: "track",
          min: 0,
          max: 100,
          unit: "m",
          ticks: [0, 20, 40, 60, 80, 100],
          markers: [
            { x: 30, label: "B" },
            { x: 80, label: "A" },
          ],
          arrows: [{ from: 30, to: 80, label: "A is 50 m ahead of B" }],
        },
      ],
      cues: [
        {
          id: "setup",
          narration:
            "Let two bodies, A and B, move along the same line, with positions x A and x B measured from the ground. Suppose A is at eighty metres and B is at thirty metres.",
          show: ["ab-track"],
        },
        {
          id: "position",
          narration:
            "The position of A relative to B is x A minus x B. Here that is plus fifty metres. It is exactly what an observer riding on B would measure: A is fifty metres ahead.",
          show: ["rel-defs"],
          steps: { "rel-defs": 1, "ab-track": 1 },
        },
        {
          id: "velocity",
          narration:
            "Differentiate with respect to time, and you get the velocity of A relative to B: v A minus v B. Differentiate again for the relative acceleration: a A minus a B.",
          steps: { "rel-defs": 3 },
        },
        {
          id: "signs",
          narration:
            "All of these carry signs. So the rule is simple: fix a positive direction first, write every velocity with its sign, and only then subtract.",
          show: ["sign-rules"],
          steps: { "sign-rules": 2 },
        },
        {
          id: "symmetric",
          narration:
            "Notice that the velocity of B relative to A is just the negative of the velocity of A relative to B. Each observer sees the other moving at the same speed, in the opposite direction.",
          steps: { "sign-rules": 3 },
        },
      ],
    },
    {
      id: "same-opposite",
      title: "Same direction versus opposite directions",
      layout: "board",
      items: [
        {
          id: "cases",
          kind: "derivation",
          steps: [
            { latex: String.raw`v_{AB} = (+20) - (+15) = +5\ \text{m/s}`, note: "same direction: the difference of speeds" },
            { latex: String.raw`v_{AB} = (+20) - (-15) = +35\ \text{m/s}`, note: "opposite directions: the sum of speeds" },
          ],
        },
        { id: "one-formula", kind: "callout", tone: "key", markdown: md`$v_{AB} = v_A - v_B$ handles **both** cases automatically — if you keep the signs.` },
      ],
      cues: [
        {
          id: "same",
          narration:
            "Take right as positive. If A moves right at twenty metres per second and B moves right at fifteen, A relative to B is twenty minus fifteen, plus five metres per second. From B, A only creeps ahead.",
          show: ["cases"],
          steps: { cases: 1 },
        },
        {
          id: "opposite",
          narration:
            "Now let B move left at fifteen metres per second. Its velocity is minus fifteen. A relative to B becomes twenty minus minus fifteen, which is plus thirty five metres per second. From B, A rushes past.",
          steps: { cases: 2 },
        },
        {
          id: "rule",
          narration:
            "So in the same direction, the relative speed is the difference of the speeds, and in opposite directions it is the sum. But you never need to remember two rules. One formula, with signs, does both.",
          show: ["one-formula"],
        },
      ],
    },
    {
      id: "trains",
      title: "Worked example: overtaking and crossing trains",
      layout: "split",
      items: [
        {
          id: "train-problem",
          kind: "text",
          markdown: md`Train $A$: $200\ \text{m}$, $20\ \text{m/s}$. Train $B$: $300\ \text{m}$, $15\ \text{m/s}$. Time for $A$ to pass $B$: (a) same way, (b) opposite ways?`,
        },
        {
          id: "train-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`d_{\text{rel}} = L_A + L_B`, note: "relative distance: the sum of the lengths" },
            { latex: String.raw`d_{\text{rel}} = 200 + 300 = 500\ \text{m}` },
            { latex: String.raw`\text{(a)}\ v_{AB} = 20 - 15 = 5\ \text{m/s}` },
            { latex: String.raw`t = \frac{500}{5} = 100\ \text{s}` },
          ],
        },
        {
          id: "train-track",
          kind: "track",
          min: -200,
          max: 300,
          unit: "m",
          ticks: [-200, -100, 0, 100, 200, 300],
          markers: [
            { x: -200, label: "Rear of A" },
            { x: 0, label: "Front of A · rear of B" },
            { x: 300, label: "Front of B" },
          ],
          arrows: [{ from: -200, to: 300, label: "rear of A moves 500 m" }],
        },
      ],
      cues: [
        {
          id: "trains-problem",
          narration:
            "Let's use this on a classic. Train A is two hundred metres long and moves at twenty metres per second. Train B is three hundred metres long and moves at fifteen. How long does A take to pass B completely?",
          show: ["train-problem"],
        },
        {
          id: "frame",
          narration:
            "Sit on train B, so B is at rest. Passing starts when the front of A reaches the rear of B, and ends when the rear of A clears the front of B.",
          show: ["train-track"],
          focus: "train-track",
        },
        {
          id: "distance",
          narration:
            "In that time, the rear of A must travel the whole length of A plus the whole length of B, relative to B. That is two hundred plus three hundred, five hundred metres.",
          show: ["train-steps"],
          steps: { "train-steps": 2, "train-track": 1 },
        },
        {
          id: "same-dir",
          narration: "If both trains move the same way, the relative speed is twenty minus fifteen, five metres per second.",
          steps: { "train-steps": 3 },
        },
        {
          id: "same-time",
          narration: "So the time is five hundred divided by five, one hundred seconds. Overtaking a train that is almost as fast as you takes a long time.",
          steps: { "train-steps": 4 },
        },
      ],
    },
    {
      id: "trains-crossing",
      title: "Worked example: crossing trains (continued)",
      layout: "board",
      items: [
        {
          id: "crossing-given",
          kind: "text",
          markdown: md`Same trains ($A$: $200\ \text{m}$, $20\ \text{m/s}$; $B$: $300\ \text{m}$, $15\ \text{m/s}$), now moving **towards each other**.`,
        },
        {
          id: "crossing-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`d_{\text{rel}} = 200 + 300 = 500\ \text{m}`, note: "relative distance: unchanged" },
            { latex: String.raw`\text{(b)}\ v_{AB} = 20 - (-15) = 35\ \text{m/s}` },
            { latex: String.raw`t = \frac{500}{35} \approx 14.3\ \text{s}` },
          ],
        },
      ],
      cues: [
        {
          id: "opposite-dir",
          narration:
            "If they move towards each other, the relative speed is twenty plus fifteen, thirty five metres per second. Five hundred divided by thirty five is about fourteen point three seconds. Crossing is quick.",
          show: ["crossing-given", "crossing-steps"],
          steps: { "crossing-steps": 3 },
        },
      ],
    },
    {
      id: "check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "car-q",
          kind: "question",
          prompt: md`Taking east as positive, a car moves east at $60\ \text{km/h}$ and a truck moves west at $40\ \text{km/h}$ on the same straight road. What is the velocity of the car relative to the truck?`,
          options: [
            { id: "A", text: md`$+20\ \text{km/h}$` },
            { id: "B", text: md`$-20\ \text{km/h}$` },
            { id: "C", text: md`$+100\ \text{km/h}$` },
            { id: "D", text: md`$-100\ \text{km/h}$` },
          ],
          correctOptionId: "C",
          explanation: md`$v_{\text{car,truck}} = (+60) - (-40) = +100\ \text{km/h}$: the truck driver sees the car approaching at $100\ \text{km/h}$, moving east.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration:
            "Your turn. With east as positive, a car moves east at sixty kilometres per hour and a truck moves west at forty. What is the velocity of the car relative to the truck? Pause and decide.",
          show: ["car-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is C, plus one hundred kilometres per hour. The truck's velocity is minus forty, so sixty minus minus forty gives plus one hundred. The truck driver sees the car coming at one hundred kilometres per hour.",
          steps: { "car-q": 1 },
        },
      ],
    },
    {
      id: "meeting",
      title: "Meeting problems: the gap closes at the relative speed",
      layout: "split",
      items: [
        { id: "meet-eq", kind: "equation", latex: String.raw`t_{\text{meet}} = \frac{\text{initial separation}}{\text{relative speed of approach}}`, emphasis: true },
        { id: "meet-note", kind: "text", markdown: md`Cyclists $300\ \text{m}$ apart ride towards each other at $20$ and $10\ \text{m/s}$: relative speed $30\ \text{m/s}$, so they meet after $10\ \text{s}$ at $x = 200\ \text{m}$.` },
        {
          id: "meet-plot",
          kind: "plot",
          plot: {
            title: "x–t graphs of two cyclists approaching each other",
            xLabel: "t (s)",
            yLabel: "x (m)",
            xDomain: [0, 15],
            yDomain: [0, 300],
            series: [
              { label: "A: x = 20t", expr: "20*x" },
              { label: "B: x = 300 − 10t", expr: "300 - 10*x", dashed: true },
            ],
            annotations: [{ x: 10, y: 200, text: "they meet at t = 10 s" }],
          },
        },
      ],
      cues: [
        {
          id: "closing",
          narration:
            "When two bodies approach each other, the gap between them closes at their relative speed. If that relative speed is constant, the time to meet is just the initial separation divided by the relative speed.",
          show: ["meet-eq"],
          focus: "meet-eq",
        },
        {
          id: "cyclist-a",
          narration: "Two cyclists start three hundred metres apart. Cyclist A starts at the origin and rides forward at twenty metres per second.",
          show: ["meet-plot"],
          steps: { "meet-plot": 1 },
        },
        {
          id: "cyclist-b",
          narration: "Cyclist B starts at three hundred metres and rides back towards A at ten metres per second.",
          steps: { "meet-plot": 2 },
        },
        {
          id: "meet",
          narration:
            "Their relative speed is twenty plus ten, thirty metres per second, so they meet after three hundred divided by thirty, ten seconds. By then A has covered two hundred metres. That is exactly where the two lines cross.",
          show: ["meet-note"],
          focus: "meet-plot",
        },
      ],
    },
    {
      id: "chase",
      title: "Worked example: a chase from rest",
      layout: "split",
      items: [
        {
          id: "chase-problem",
          kind: "text",
          markdown: md`Car $A$ starts from rest ($2\ \text{m/s}^2$) as car $B$ passes it at a steady $10\ \text{m/s}$. When does $A$ catch $B$? What is the largest gap?`,
        },
        {
          id: "chase-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`u_{AB} = 0 - 10 = -10\ \text{m/s}` },
            { latex: String.raw`a_{AB} = 2 - 0 = 2\ \text{m/s}^2` },
            { latex: String.raw`x_{AB} = -10t + \tfrac12(2)t^2 = t^2 - 10t` },
            { latex: String.raw`x_{AB} = 0 \;\Rightarrow\; t = 10\ \text{s}`, note: "A catches B" },
          ],
        },
        {
          id: "gap-plot",
          kind: "plot",
          plot: {
            title: "Position of A relative to B",
            xLabel: "t (s)",
            yLabel: "x_AB (m)",
            xDomain: [0, 10],
            yDomain: [-30, 5],
            series: [{ label: "x_AB = t² − 10t", expr: "x^2 - 10*x" }],
            annotations: [
              { x: 5, y: -25, text: "largest gap: 25 m" },
              { x: 10, y: 0, text: "caught at 10 s" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "chase-problem",
          narration:
            "Now a chase with acceleration. Car A starts from rest, accelerating at two metres per second squared, just as car B passes it at a steady ten metres per second. When does A catch B, and what is the biggest gap before that?",
          show: ["chase-problem"],
        },
        {
          id: "relative-start",
          narration:
            "Sit on car B. Relative to B, car A starts with velocity zero minus ten, which is minus ten metres per second, and has acceleration two minus zero, plus two metres per second squared.",
          show: ["chase-steps"],
          steps: { "chase-steps": 2 },
        },
        {
          id: "relative-position",
          narration:
            "Use the usual equation, but with relative quantities. The position of A relative to B is minus ten t plus t squared. Here it is on a graph: A first drops behind, then comes back.",
          show: ["gap-plot"],
          steps: { "chase-steps": 3, "gap-plot": 1 },
        },
        {
          id: "catch",
          narration: "A catches B when the relative position is zero again. t squared minus ten t equals zero gives t equals ten seconds.",
          steps: { "chase-steps": 4 },
        },
      ],
    },
    {
      id: "chase-gap",
      title: "Worked example: a chase from rest (continued)",
      layout: "split",
      items: [
        {
          id: "chase-given",
          kind: "text",
          markdown: md`**So far:** relative to $B$, car $A$ has $u_{AB} = -10\ \text{m/s}$ and $a_{AB} = 2\ \text{m/s}^2$.`,
        },
        {
          id: "gap-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`x_{AB} = t^2 - 10t`, note: "caught at t = 10 s" },
            { latex: String.raw`v_{AB} = -10 + 2t = 0` },
            { latex: String.raw`t = 5\ \text{s}`, note: "equal velocities" },
            { latex: String.raw`x_{AB}(5) = 25 - 50 = -25\ \text{m}` },
            { latex: String.raw`|x_{AB}|_{\max} = 25\ \text{m}`, note: "the largest gap" },
          ],
        },
        {
          id: "gap-plot-2",
          kind: "plot",
          plot: {
            title: "Position of A relative to B",
            xLabel: "t (s)",
            yLabel: "x_AB (m)",
            xDomain: [0, 10],
            yDomain: [-30, 5],
            series: [{ label: "x_AB = t² − 10t", expr: "x^2 - 10*x" }],
            annotations: [
              { x: 5, y: -25, text: "largest gap: 25 m" },
              { x: 10, y: 0, text: "caught at 10 s" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "max-gap",
          narration:
            "The gap is largest when the relative velocity is zero, which means the two cars have equal velocities. Minus ten plus two t equals zero gives five seconds.",
          show: ["chase-given", "gap-steps", "gap-plot-2"],
          steps: { "gap-steps": 3, "gap-plot-2": 1 },
          focus: "gap-plot-2",
        },
        {
          id: "gap-value",
          narration:
            "At five seconds the relative position is twenty five minus fifty, minus twenty five. So the largest gap is twenty five metres. Before that B is faster and the gap grows. After it, A is faster and the gap shrinks.",
          steps: { "gap-steps": 5 },
        },
      ],
    },
    {
      id: "free-fall",
      title: "Two bodies under gravity",
      layout: "split",
      items: [
        { id: "zero-a", kind: "equation", latex: String.raw`a_{AB} = (-g) - (-g) = 0`, emphasis: true, label: "both in free fall" },
        { id: "uniform", kind: "text", markdown: md`Their **relative velocity is constant**: seen from one body, the other moves uniformly, as if gravity were switched off.` },
        {
          id: "stones-problem",
          kind: "text",
          markdown: md`One stone is dropped from a $60\ \text{m}$ tower as another is thrown up from its foot at $30\ \text{m/s}$. When and where do they meet?`,
        },
        {
          id: "stones-track",
          kind: "track",
          orientation: "vertical",
          min: 0,
          max: 60,
          unit: "m",
          ticks: [0, 20, 40, 60],
          markers: [
            { x: 0, label: "Foot: thrown up" },
            { x: 60, label: "Top: dropped" },
          ],
        },
      ],
      cues: [
        {
          id: "zero",
          narration:
            "Here is a result that saves a lot of work. If two bodies are both in free fall, each has acceleration g downward. So their relative acceleration is minus g minus minus g, which is zero.",
          show: ["zero-a"],
          focus: "zero-a",
        },
        {
          id: "uniform",
          narration:
            "Zero relative acceleration means constant relative velocity. Seen from one stone, the other moves in a straight line at constant speed, as if gravity had been switched off.",
          show: ["uniform"],
        },
        {
          id: "stones",
          narration:
            "A stone is dropped from the top of a sixty metre tower. At the same instant, another stone is thrown up from the foot of the tower at thirty metres per second. When and where do they meet? Take g as ten.",
          show: ["stones-problem", "stones-track"],
        },
      ],
    },
    {
      id: "stones",
      title: "Worked example: where the two stones meet",
      layout: "split",
      items: [
        {
          id: "stones-given",
          kind: "text",
          markdown: md`**Given:** gap $60\ \text{m}$, $u = 30\ \text{m/s}$ up. Both are in free fall, so $a_{AB} = 0$ and the approach speed stays constant.`,
        },
        {
          id: "stones-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`v_{\text{approach}} = 30 - 0 = 30\ \text{m/s}` },
            { latex: String.raw`t = \frac{60}{30} = 2\ \text{s}` },
            { latex: String.raw`s = \tfrac12(10)(2)^2 = 20\ \text{m}`, note: "the dropped stone falls" },
            { latex: String.raw`h = 60 - 20 = 40\ \text{m}`, note: "they meet 40 m above the ground" },
          ],
        },
        {
          id: "stones-track-2",
          kind: "track",
          orientation: "vertical",
          min: 0,
          max: 60,
          unit: "m",
          ticks: [0, 20, 40, 60],
          markers: [
            { x: 0, label: "Foot: thrown up" },
            { x: 40, label: "They meet" },
            { x: 60, label: "Top: dropped" },
          ],
          arrows: [
            { from: 60, to: 40, label: "falls 20 m" },
            { from: 0, to: 40, label: "rises 40 m" },
          ],
        },
      ],
      cues: [
        {
          id: "approach",
          narration: "Relative to the dropped stone, the thrown stone approaches at thirty minus zero, thirty metres per second, and that stays constant while both are in the air.",
          show: ["stones-given", "stones-track-2", "stones-steps"],
          steps: { "stones-steps": 1 },
        },
        {
          id: "time",
          narration: "The gap is sixty metres, so they meet after sixty divided by thirty, two seconds.",
          steps: { "stones-steps": 2 },
        },
        {
          id: "where",
          narration:
            "In two seconds the dropped stone falls one half times ten times two squared, twenty metres. So they meet forty metres above the ground. Check with the thrown stone: sixty minus twenty, also forty metres.",
          steps: { "stones-steps": 4, "stones-track-2": 2 },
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
            md`$x_{AB} = x_A - x_B$, $v_{AB} = v_A - v_B$, $a_{AB} = a_A - a_B$ — always keep signs`,
            md`Same direction: difference of speeds; opposite directions: sum of speeds`,
            md`Overtaking or crossing: the relative distance is the sum of the lengths`,
            md`Constant relative velocity: time = separation ÷ relative speed`,
            md`Two bodies in free fall: zero relative acceleration, uniform relative motion`,
          ],
        },
      ],
      cues: [
        {
          id: "s1",
          narration: "Let's summarise. Relative position, velocity and acceleration are all just differences: A minus B. Fix a direction and keep every sign.",
          show: ["sum"],
          steps: { sum: 1 },
        },
        { id: "s2", narration: "In the same direction, relative speed is the difference of the speeds. In opposite directions, it is the sum.", steps: { sum: 2 } },
        { id: "s3", narration: "When one train passes another completely, the relative distance to cover is the sum of their lengths.", steps: { sum: 3 } },
        { id: "s4", narration: "With a constant relative velocity, the time to meet is the separation divided by the relative speed. With acceleration, write the relative position as a function of time.", steps: { sum: 4 } },
        {
          id: "s5",
          narration:
            "And two bodies in free fall have zero relative acceleration, so their relative motion is uniform. In the final lecture of this chapter, we handle accelerations that change with time, using calculus. Before that, try the practice questions.",
          steps: { sum: 5 },
        },
      ],
    },
  ],
};
