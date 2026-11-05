import { md, type LectureContent } from "../../../types";

export const freeFallLecture: LectureContent = {
  title: "Motion Under Gravity",
  summary: md`Vertical motion as uniformly accelerated motion with acceleration $g$ downward: free fall from rest and Galileo's odd numbers, the symmetry of a vertical throw, a ball thrown up from a tower, and a packet released from a rising balloon.`,
  scenes: [
    {
      id: "intro",
      title: "Motion Under Gravity",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 6 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. Throw a ball up, drop a stone from a bridge, let go of a packet from a rising balloon. Every one of these is uniformly accelerated motion, and they all share the same acceleration.",
        },
        {
          id: "goals",
          narration:
            "In this lecture you will apply the equations of motion to vertical motion, see the beautiful symmetry of a vertical throw, and learn the one sign convention that keeps these problems from going wrong.",
        },
      ],
    },
    {
      id: "one-g",
      title: "One acceleration for every falling body",
      layout: "board",
      items: [
        {
          id: "g-facts",
          kind: "bullets",
          items: [
            md`Near the Earth, every body falls with the same acceleration $g \approx 9.8\ \text{m/s}^2$`,
            md`With **upward positive**: $a = -g$`,
            md`With **downward positive**: $a = +g$`,
          ],
        },
        { id: "up-eqs", kind: "equation", latex: String.raw`v = u - gt,\quad y = ut - \tfrac12 g t^2,\quad v^2 = u^2 - 2gy`, label: "upward taken as positive", emphasis: true },
        { id: "always-g", kind: "callout", tone: "key", markdown: md`The acceleration is $g$ downward **at every instant**: going up, at the top, and coming down.` },
      ],
      cues: [
        {
          id: "same-g",
          narration:
            "Near the surface of the Earth, if air resistance is negligible, every body falls with the same constant acceleration, g, about nine point eight metres per second squared, pointing straight down.",
          show: ["g-facts"],
          steps: { "g-facts": 1 },
        },
        {
          id: "use-given",
          narration: "JEE problems usually say, take g as ten metres per second squared. Whatever value the question gives, use exactly that value.",
        },
        {
          id: "upward-positive",
          narration: "Because g is constant, vertical motion is just uniformly accelerated motion along a vertical line. If you take upward as positive, the acceleration is minus g.",
          steps: { "g-facts": 2 },
        },
        {
          id: "downward-positive",
          narration: "If the body only falls, it is often easier to take downward as positive. Then the acceleration is plus g. Either choice works, as long as you never mix them.",
          steps: { "g-facts": 3 },
        },
        {
          id: "equations",
          narration:
            "With upward positive, the familiar equations become: v equals u minus g t, y equals u t minus one half g t squared, and v squared equals u squared minus two g y.",
          show: ["up-eqs"],
          focus: "up-eqs",
        },
        {
          id: "every-instant",
          narration:
            "And remember this above everything else. The acceleration is g downward at every instant of the flight: on the way up, at the very top, and on the way down.",
          show: ["always-g"],
        },
      ],
    },
    {
      id: "from-rest",
      title: "Free fall from rest and Galileo's odd numbers",
      layout: "split",
      items: [
        { id: "rest-eqs", kind: "equation", latex: String.raw`h = \tfrac12 g t^2,\qquad v = g t,\qquad v^2 = 2 g h`, label: "from rest, downward positive", emphasis: true },
        { id: "odd-ratio", kind: "text", markdown: md`Distances fallen in successive seconds are in the ratio $1 : 3 : 5 : 7 : \dots$ — **Galileo's law of odd numbers**.` },
        { id: "nth-second", kind: "equation", latex: String.raw`s_n = \frac{g}{2}(2n - 1)`, label: "distance fallen in the n-th second" },
        {
          id: "cliff",
          kind: "track",
          orientation: "vertical",
          min: 0,
          max: 45,
          unit: "m",
          ticks: [0, 15, 30, 45],
          markers: [
            { x: 45, label: "t = 0 (released)" },
            { x: 40, label: "t = 1 s" },
            { x: 25, label: "t = 2 s" },
            { x: 0, label: "t = 3 s (ground)" },
          ],
          arrows: [
            { from: 45, to: 40, label: "5 m" },
            { from: 40, to: 25, label: "15 m" },
            { from: 25, to: 0, label: "25 m" },
          ],
        },
      ],
      cues: [
        {
          id: "release",
          narration:
            "Start with the simplest case, a body released from rest. Take downward as positive, so the acceleration is plus g and the initial velocity is zero.",
        },
        {
          id: "rest-equations",
          narration: "The equations simplify nicely. The distance fallen, h, equals one half g t squared. The speed is g t. And v squared equals two g h.",
          show: ["rest-eqs"],
          focus: "rest-eqs",
        },
        {
          id: "first-second",
          narration:
            "Let's drop a stone from the top of a cliff forty five metres high, with g equal to ten metres per second squared. In the first second, it falls five metres.",
          show: ["cliff"],
          steps: { cliff: 1 },
        },
        {
          id: "next-seconds",
          narration:
            "In the second second it falls fifteen metres, and in the third second, twenty five metres. So it reaches the ground after exactly three seconds, at a speed of g times t, which is thirty metres per second.",
          steps: { cliff: 3 },
          focus: "cliff",
        },
        {
          id: "odd-numbers",
          narration:
            "Now look at those numbers: five, fifteen, twenty five. They are in the ratio one to three to five. This pattern, the odd numbers, holds for any body falling from rest. It is called Galileo's law of odd numbers.",
          show: ["odd-ratio"],
        },
        {
          id: "nth",
          narration: "In general, the distance covered during the n th second is g over two, times two n minus one. For the third second with g equal to ten, that is five times five, which is twenty five metres.",
          show: ["nth-second"],
          focus: "nth-second",
        },
      ],
    },
    {
      id: "symmetry",
      title: "Throwing straight up: the symmetry of the flight",
      layout: "split",
      items: [
        {
          id: "throw-results",
          kind: "bullets",
          items: [
            md`Time to the top: $t_{\text{up}} = u/g$`,
            md`Maximum height: $H = u^2/2g$`,
            md`Back at launch level after $T = 2u/g$`,
            md`Same **speed** at the same height, going up or coming down`,
          ],
        },
        {
          id: "throw-plot",
          kind: "plot",
          plot: {
            title: "Height of a ball thrown up at 20 m/s (g = 10 m/s²)",
            xLabel: "t (s)",
            yLabel: "y (m)",
            xDomain: [0, 4],
            yDomain: [0, 25],
            series: [{ label: "y = 20t − 5t²", expr: "20*x - 5*x^2" }],
            annotations: [{ x: 2, y: 20, text: "top: v = 0, a = −g" }],
          },
        },
      ],
      cues: [
        {
          id: "throw",
          narration:
            "Now throw a ball straight up with speed u, and take upward as positive. It slows down by g every second, so it rises until its velocity becomes zero. That takes a time u over g.",
          show: ["throw-results"],
          steps: { "throw-results": 1 },
        },
        {
          id: "height",
          narration: "Put v equal to zero in v squared equals u squared minus two g y, and you get the maximum height: u squared over two g.",
          steps: { "throw-results": 2 },
        },
        {
          id: "flight",
          narration: "It comes back to the launch level after a total time of two u over g. Exactly twice the time it took to go up.",
          steps: { "throw-results": 3 },
        },
        {
          id: "graph",
          narration:
            "Here is the height of a ball thrown up at twenty metres per second, with g equal to ten. It rises for two seconds to a peak of twenty metres, and lands back after four seconds.",
          show: ["throw-plot"],
          steps: { "throw-plot": 1 },
        },
        {
          id: "mirror",
          narration:
            "See how the curve is a perfect mirror image about the top. The time going up equals the time coming down, and at any height the ball has the same speed in both directions. Only the direction of motion differs.",
          steps: { "throw-results": 4 },
          focus: "throw-plot",
        },
      ],
    },
    {
      id: "check",
      title: "Check yourself",
      layout: "board",
      items: [
        {
          id: "top-q",
          kind: "question",
          prompt: md`A ball is thrown vertically upward. At the highest point of its path, which statement is correct?`,
          options: [
            { id: "A", text: md`Velocity is zero and acceleration is zero` },
            { id: "B", text: md`Velocity is zero and acceleration is $g$ downward` },
            { id: "C", text: md`Velocity is $g$ downward and acceleration is zero` },
            { id: "D", text: md`Velocity is maximum and acceleration is zero` },
          ],
          correctOptionId: "B",
          explanation: md`The ball is momentarily at rest, but gravity still acts. If the acceleration were zero at the top, the velocity would stay zero and the ball would hang in the air.`,
        },
      ],
      cues: [
        {
          id: "ask",
          narration: "A quick check. At the highest point of a vertical throw, what are the velocity and the acceleration? Pause and choose before you continue.",
          show: ["top-q"],
          pause: true,
        },
        {
          id: "answer",
          narration:
            "The answer is B. The velocity is zero for an instant, but the acceleration is still g downward. If the acceleration were zero at the top, the velocity would stay zero, and the ball would simply hang in the air.",
          steps: { "top-q": 1 },
        },
      ],
    },
    {
      id: "tower",
      title: "Worked example: thrown up from a tower",
      layout: "split",
      items: [
        {
          id: "tower-problem",
          kind: "text",
          markdown: md`A ball is thrown up at $20\ \text{m/s}$ from the top of a $25\ \text{m}$ tower. Find its maximum height above the ground, the time to reach the ground, and its speed there. Take $g = 10\ \text{m/s}^2$.`,
        },
        {
          id: "tower-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`H = \frac{u^2}{2g} = \frac{400}{20} = 20\ \text{m}`, note: "above the tower: 45 m above the ground" },
            { latex: String.raw`-25 = 20t - 5t^2`, note: "origin at the top, ground at y = −25 m" },
          ],
        },
        {
          id: "tower-track",
          kind: "track",
          orientation: "vertical",
          min: 0,
          max: 50,
          unit: "m",
          ticks: [0, 25, 45],
          markers: [
            { x: 0, label: "Ground" },
            { x: 25, label: "Top of tower" },
            { x: 45, label: "Highest point" },
          ],
          arrows: [
            { from: 25, to: 45, label: "up 20 m" },
            { from: 45, to: 0, label: "down 45 m" },
          ],
        },
      ],
      cues: [
        {
          id: "problem",
          narration:
            "A harder one, very much in the JEE style. A ball is thrown up at twenty metres per second from the top of a tower twenty five metres high. Find its greatest height above the ground, the time to reach the ground, and its speed there.",
          show: ["tower-problem"],
        },
        {
          id: "max-height",
          narration:
            "Take upward as positive, with the origin at the top of the tower. The ball rises u squared over two g, which is four hundred over twenty, or twenty metres above the tower. So its greatest height is forty five metres above the ground.",
          show: ["tower-steps", "tower-track"],
          steps: { "tower-steps": 1, "tower-track": 1 },
        },
        {
          id: "one-equation",
          narration:
            "Here is the key idea. We do not split the flight into an up part and a down part. The ground is at y equals minus twenty five metres, so we use one equation for the whole flight.",
          steps: { "tower-steps": 2, "tower-track": 2 },
        },
      ],
    },
    {
      id: "tower-2",
      title: "Worked example: thrown up from a tower (continued)",
      layout: "board",
      items: [
        {
          id: "tower-recap",
          kind: "text",
          markdown: md`Thrown up at $20\ \text{m/s}$ from the top of a $25\ \text{m}$ tower, with upward positive.`,
        },
        {
          id: "tower-solve",
          kind: "derivation",
          steps: [
            { latex: String.raw`-25 = 20t - 5t^2`, note: "origin at the top, ground at y = −25 m" },
            { latex: String.raw`t^2 - 4t - 5 = 0 \;\Rightarrow\; (t - 5)(t + 1) = 0` },
            { latex: String.raw`t = 5\ \text{s}`, note: "reject the negative root" },
            { latex: String.raw`v = 20 - 10(5) = -30\ \text{m/s}`, note: "30 m/s downward" },
          ],
        },
      ],
      cues: [
        {
          id: "quadratic",
          narration: "Rearranging gives t squared minus four t minus five equals zero, which factorises as t minus five, times t plus one.",
          show: ["tower-recap", "tower-solve"],
          steps: { "tower-solve": 2 },
        },
        {
          id: "root",
          narration: "Time cannot be negative here, so the ball reaches the ground after five seconds.",
          steps: { "tower-solve": 3 },
        },
        {
          id: "speed",
          narration:
            "Its velocity then is twenty minus ten times five, which is minus thirty metres per second. The minus sign simply tells us it is moving downward, at thirty metres per second.",
          steps: { "tower-solve": 4 },
        },
      ],
    },
    {
      id: "balloon",
      title: "Released from a moving balloon",
      layout: "split",
      items: [
        {
          id: "carrier-rule",
          kind: "text",
          markdown: md`A body released from a moving carrier **starts with the carrier's velocity**. After release, its acceleration is $g$ downward.`,
        },
        {
          id: "balloon-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`u = +5\ \text{m/s}`, note: "the packet starts moving up" },
            { latex: String.raw`a = -10\ \text{m/s}^2`, note: "only gravity after release" },
            { latex: String.raw`-30 = 5t - 5t^2`, note: "ground is 30 m below the release point" },
          ],
        },
        {
          id: "balloon-track",
          kind: "track",
          orientation: "vertical",
          min: 0,
          max: 35,
          unit: "m",
          ticks: [0, 10, 20, 30],
          markers: [
            { x: 0, label: "Ground" },
            { x: 30, label: "Released here" },
            { x: 31.25, label: "Top of packet's path" },
          ],
          arrows: [
            { from: 30, to: 31.25, label: "up 1.25 m" },
            { from: 31.25, to: 0, label: "down 31.25 m" },
          ],
        },
      ],
      cues: [
        {
          id: "carrier",
          narration:
            "One more situation that JEE loves. When a body is released from a moving lift or balloon, it starts with the velocity of that carrier. After release, only gravity acts on it, whatever the carrier does next.",
          show: ["carrier-rule"],
        },
        {
          id: "setup",
          narration:
            "A balloon is rising steadily at five metres per second. When it is thirty metres above the ground, a packet is released. At that instant the packet is moving upward at five metres per second.",
          show: ["balloon-steps", "balloon-track"],
          steps: { "balloon-steps": 2 },
        },
        {
          id: "rises",
          narration: "So the packet first rises a little, one point two five metres, stops, and then falls all the way down.",
          steps: { "balloon-track": 2 },
          focus: "balloon-track",
        },
        {
          id: "equation",
          narration: "Take upward as positive with the origin at the release point. The ground is at minus thirty metres, so minus thirty equals five t minus five t squared.",
          steps: { "balloon-steps": 3 },
        },
      ],
    },
    {
      id: "balloon-2",
      title: "Released from a moving balloon (continued)",
      layout: "board",
      items: [
        {
          id: "balloon-recap",
          kind: "text",
          markdown: md`Released $30\ \text{m}$ above the ground, moving **up** at $5\ \text{m/s}$ (upward positive).`,
        },
        {
          id: "balloon-solve",
          kind: "derivation",
          steps: [
            { latex: String.raw`-30 = 5t - 5t^2`, note: "ground is 30 m below the release point" },
            { latex: String.raw`t^2 - t - 6 = 0 \;\Rightarrow\; (t - 3)(t + 2) = 0` },
            { latex: String.raw`t = 3\ \text{s}`, note: "reject the negative root" },
          ],
        },
        { id: "balloon-trap", kind: "callout", tone: "warning", markdown: md`Assuming a start from rest gives $\sqrt{6} \approx 2.45\ \text{s}$ — a common wrong answer.` },
      ],
      cues: [
        {
          id: "solve",
          narration: "That gives t squared minus t minus six equals zero, or t minus three, times t plus two. The packet reaches the ground after three seconds.",
          show: ["balloon-recap", "balloon-solve"],
          steps: { "balloon-solve": 3 },
        },
        {
          id: "trap",
          narration:
            "If you had treated the packet as starting from rest, you would get the square root of six, about two point four five seconds. That is the most common wrong answer to this kind of question.",
          show: ["balloon-trap"],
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
            md`Vertical motion: $a = g$ downward throughout, even at the top`,
            md`Pick one sign convention (usually upward positive, $a = -g$) for the whole flight`,
            md`Thrown up: $t_{\text{up}} = u/g$, $H = u^2/2g$, $T = 2u/g$; the motion is symmetric`,
            md`From rest, distances in successive seconds are in the ratio $1 : 3 : 5 : \dots$`,
            md`A body released from a moving carrier starts with the carrier's velocity`,
          ],
        },
      ],
      cues: [
        { id: "s1", narration: "Let's pull it together. Vertical motion has acceleration g downward throughout, even at the very top.", show: ["sum"], steps: { sum: 1 } },
        { id: "s2", narration: "Choose one sign convention, usually upward positive, and use it for the entire flight. Then a single equation covers the whole motion.", steps: { sum: 2 } },
        {
          id: "s3",
          narration: "For a body thrown up with speed u: time to the top is u over g, maximum height is u squared over two g, and it returns after two u over g, symmetrically.",
          steps: { sum: 3 },
        },
        { id: "s4", narration: "From rest, distances covered in successive seconds follow the odd numbers: one, three, five, and so on.", steps: { sum: 4 } },
        {
          id: "s5",
          narration:
            "And a body released from a moving carrier starts with the carrier's velocity. Next, we will look at the same motions from a moving point of view, with relative velocity. First, try the practice questions on this topic.",
          steps: { sum: 5 },
        },
      ],
    },
  ],
};
