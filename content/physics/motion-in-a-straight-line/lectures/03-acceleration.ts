import { md, type LectureContent } from "../../../types";

export const accelerationLecture: LectureContent = {
  title: "Acceleration",
  summary: md`Average and instantaneous acceleration, reading acceleration from a velocity–time graph, the sign rule that decides whether an object is speeding up or slowing down, and why zero velocity does not mean zero acceleration.`,
  scenes: [
    {
      id: "intro",
      title: "Acceleration",
      layout: "title",
      subtitle: "Motion in a Straight Line · Lecture 3 of 8",
      items: [],
      cues: [
        {
          id: "welcome",
          narration:
            "Welcome back. Velocity tells us how fast position changes. Today we go one level deeper and ask how fast velocity itself changes. That rate is called acceleration.",
        },
        {
          id: "goals",
          narration:
            "By the end you will be able to calculate average and instantaneous acceleration, read acceleration off a velocity time graph, and decide, with one simple rule, whether an object is speeding up or slowing down.",
        },
      ],
    },
    {
      id: "average",
      title: "Average acceleration",
      layout: "split",
      items: [
        { id: "aavg-eq", kind: "equation", latex: String.raw`a_{\text{avg}} = \frac{\Delta v}{\Delta t} = \frac{v_f - v_i}{t_f - t_i}`, emphasis: true },
        {
          id: "aavg-props",
          kind: "bullets",
          items: [
            md`Unit: $\text{m/s}$ per second $= \text{m/s}^2$`,
            md`Signed: the sign gives its direction`,
            md`Convert first: $18 \to 54\ \text{km/h}$ is $5 \to 15\ \text{m/s}$`,
          ],
        },
        {
          id: "rebound-calc",
          kind: "derivation",
          steps: [
            { latex: String.raw`\Delta v = (-8) - (+12)`, note: "final minus initial" },
            { latex: String.raw`\Delta v = -20\ \text{m/s}`, note: "not −4 m/s" },
          ],
        },
        {
          id: "rebound",
          kind: "track",
          min: -15,
          max: 15,
          unit: "m/s",
          ticks: [-15, -10, -5, 0, 5, 10, 15],
          markers: [{ x: 0, label: "v = 0" }],
          arrows: [
            { from: 0, to: 12, label: "before: +12 m/s" },
            { from: 0, to: -8, label: "after: −8 m/s" },
          ],
        },
      ],
      cues: [
        {
          id: "aavg-define",
          narration:
            "If the velocity changes from v i to v f during a time interval delta t, the average acceleration is the change in velocity divided by the time taken.",
          show: ["aavg-eq"],
          focus: "aavg-eq",
        },
        {
          id: "aavg-unit",
          narration: "Its unit is metres per second, per second, which we write as metres per second squared.",
          show: ["aavg-props"],
          steps: { "aavg-props": 1 },
        },
        {
          id: "aavg-sign",
          narration: "Like velocity, acceleration is signed in one dimension. Its sign tells you its direction along the axis you chose.",
          steps: { "aavg-props": 2 },
        },
        {
          id: "aavg-convert",
          narration:
            "And always convert to consistent units first. A change from eighteen to fifty four kilometres per hour is a change from five to fifteen metres per second.",
          steps: { "aavg-props": 3 },
        },
        {
          id: "rebound-before",
          narration:
            "Here is a classic trap. A ball hits a wall at twelve metres per second and bounces back at eight metres per second. Take its initial direction as positive.",
          show: ["rebound"],
          steps: { rebound: 1 },
          focus: "rebound",
        },
        {
          id: "rebound-after",
          narration:
            "After the bounce, the velocity is minus eight. So the change in velocity is minus eight minus plus twelve, which is minus twenty metres per second, not minus four. A change of direction is a change of velocity.",
          show: ["rebound-calc"],
          steps: { rebound: 2, "rebound-calc": 2 },
        },
      ],
    },
    {
      id: "instantaneous",
      title: "Instantaneous acceleration",
      layout: "board",
      items: [
        {
          id: "ainst-eq",
          kind: "equation",
          latex: String.raw`a = \lim_{\Delta t \to 0} \frac{\Delta v}{\Delta t} = \frac{dv}{dt} = \frac{d^2 x}{dt^2}`,
          emphasis: true,
        },
        {
          id: "vt-rules",
          kind: "bullets",
          items: [
            md`Rising v–t graph: $a > 0$`,
            md`Falling v–t graph: $a < 0$`,
            md`Horizontal v–t graph: $a = 0$, constant velocity`,
            md`Straight, sloping v–t line: **constant** acceleration`,
          ],
        },
        {
          id: "curvature",
          kind: "callout",
          tone: "tip",
          markdown: md`On an **x–t** graph, acceleration shows up as **curvature**: concave up where $a > 0$, concave down where $a < 0$.`,
        },
      ],
      cues: [
        {
          id: "ainst-define",
          narration:
            "Shrink the interval, and we get the instantaneous acceleration: the limit of delta v over delta t, which is d v by d t. It is also the second derivative of position with respect to time.",
          show: ["ainst-eq"],
          focus: "ainst-eq",
        },
        {
          id: "ainst-slope",
          narration: "Just as velocity is the slope of the position time graph, acceleration is the slope of the velocity time graph.",
          focus: "ainst-eq",
        },
        {
          id: "rising-falling",
          narration: "So if the velocity time graph rises, the acceleration is positive. If it falls, the acceleration is negative.",
          show: ["vt-rules"],
          steps: { "vt-rules": 2 },
        },
        {
          id: "flat-straight",
          narration:
            "A horizontal velocity time graph means zero acceleration, which is constant velocity. And a straight, sloping line means constant acceleration, the case we study in the next lecture.",
          steps: { "vt-rules": 4 },
        },
        {
          id: "curvature",
          narration:
            "On a position time graph, acceleration shows up as curvature. The graph bends upward where the acceleration is positive, and downward where it is negative.",
          show: ["curvature"],
        },
      ],
    },
    {
      id: "metro",
      title: "Worked example: a metro train",
      layout: "split",
      items: [
        {
          id: "metro-problem",
          kind: "text",
          markdown: md`A metro train starts from rest, reaches $12\ \text{m/s}$ at $t = 4\ \text{s}$, cruises until $t = 10\ \text{s}$, then brakes uniformly to rest at $t = 14\ \text{s}$. Find the acceleration in each stage.`,
        },
        {
          id: "metro-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \frac{12 - 0}{4} = +3\ \text{m/s}^2`, note: "0–4 s: speeding up" },
            { latex: String.raw`a = \frac{12 - 12}{6} = 0`, note: "4–10 s: constant velocity" },
          ],
        },
        {
          id: "metro-plot",
          kind: "plot",
          plot: {
            title: "Velocity of the metro train",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 14],
            yDomain: [0, 15],
            series: [{ label: "v(t)", points: [[0, 0], [4, 12], [10, 12], [14, 0]] }],
            annotations: [
              { x: 2, y: 6, text: "slope +3" },
              { x: 7, y: 12, text: "slope 0" },
              { x: 12, y: 6, text: "slope −3" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "metro-problem",
          narration:
            "Let's read a real graph. A metro train starts from rest, reaches twelve metres per second at four seconds, cruises until ten seconds, and then brakes uniformly to rest at fourteen seconds.",
          show: ["metro-problem", "metro-plot"],
          steps: { "metro-plot": 1 },
        },
        {
          id: "metro-1",
          narration:
            "Each stage is a straight segment, so its slope is the acceleration in that stage. From zero to four seconds: twelve divided by four, which is plus three metres per second squared.",
          show: ["metro-steps"],
          steps: { "metro-steps": 1 },
        },
        { id: "metro-2", narration: "From four to ten seconds the graph is flat, so the acceleration is zero.", steps: { "metro-steps": 2 } },
      ],
    },
    {
      id: "metro-continued",
      title: "Worked example: a metro train (continued)",
      layout: "split",
      items: [
        {
          id: "metro-recap",
          kind: "text",
          markdown: md`**So far:** $a = +3\ \text{m/s}^2$ from $0$ to $4$ s, then $a = 0$ until $10$ s. Now the braking stage, from $12\ \text{m/s}$ to rest at $14$ s.`,
        },
        {
          id: "metro-steps-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \frac{0 - 12}{4} = -3\ \text{m/s}^2`, note: "10–14 s: v > 0, so slowing down" },
            { latex: String.raw`a_{\text{avg}} = \frac{0 - 0}{14} = 0`, note: "whole trip: averages hide detail" },
          ],
        },
        {
          id: "metro-plot-2",
          kind: "plot",
          plot: {
            title: "Velocity of the metro train",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 14],
            yDomain: [0, 15],
            series: [{ label: "v(t)", points: [[0, 0], [4, 12], [10, 12], [14, 0]] }],
            annotations: [
              { x: 2, y: 6, text: "slope +3" },
              { x: 7, y: 12, text: "slope 0" },
              { x: 12, y: 6, text: "slope −3" },
            ],
          },
        },
      ],
      cues: [
        {
          id: "metro-3",
          narration:
            "From ten to fourteen seconds: zero minus twelve, divided by four, which is minus three metres per second squared. The velocity is still positive, so the train is slowing down.",
          show: ["metro-recap", "metro-plot-2", "metro-steps-2"],
          steps: { "metro-plot-2": 1, "metro-steps-2": 1 },
        },
        {
          id: "metro-4",
          narration:
            "Over the whole fourteen seconds, the average acceleration is zero, even though the train clearly sped up and slowed down. Averages hide detail.",
          steps: { "metro-steps-2": 2 },
        },
      ],
    },
    {
      id: "sign-rule",
      title: "Speeding up or slowing down?",
      layout: "board",
      items: [
        {
          id: "sign-trap",
          kind: "callout",
          tone: "warning",
          markdown: md`The sign of $a$ alone does **not** tell you whether an object is speeding up.`,
        },
        {
          id: "sign-cases",
          kind: "bullets",
          items: [
            md`$v > 0,\ a > 0$: speeding up`,
            md`$v < 0,\ a < 0$: speeding up`,
            md`$v > 0,\ a < 0$: slowing down`,
            md`$v < 0,\ a > 0$: slowing down`,
          ],
        },
        {
          id: "sign-eq",
          kind: "equation",
          latex: String.raw`a\,v > 0 \Rightarrow \text{speeding up}, \qquad a\,v < 0 \Rightarrow \text{slowing down}`,
          emphasis: true,
        },
      ],
      cues: [
        {
          id: "trap",
          narration: "Now the most common mistake in this chapter. A negative acceleration does not automatically mean the object is slowing down.",
          show: ["sign-trap"],
        },
        {
          id: "same-signs",
          narration:
            "What matters is whether the acceleration points with the velocity, or against it. If both are positive, or both are negative, the speed increases.",
          show: ["sign-cases"],
          steps: { "sign-cases": 2 },
        },
        { id: "opposite-signs", narration: "If they have opposite signs, the speed decreases.", steps: { "sign-cases": 4 } },
        {
          id: "product-rule",
          narration:
            "So here is the rule. If the product of a and v is positive, the object is speeding up. If the product is negative, it is slowing down.",
          show: ["sign-eq"],
          focus: "sign-eq",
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
          prompt: md`A car is moving in the $-x$ direction, and its acceleration is $+2\ \text{m/s}^2$. At this instant the car is:`,
          options: [
            { id: "A", text: "speeding up" },
            { id: "B", text: "slowing down" },
            { id: "C", text: "moving at constant speed" },
            { id: "D", text: "impossible to say from this information" },
          ],
          correctOptionId: "B",
          explanation: md`$v < 0$ and $a > 0$, so $a\,v < 0$: the acceleration opposes the motion and the car is slowing down.`,
        },
      ],
      cues: [
        {
          id: "q-ask",
          narration:
            "Your turn. A car is moving in the negative x direction, and its acceleration is plus two metres per second squared. Is it speeding up or slowing down? Pause and decide.",
          show: ["car-q"],
          pause: true,
        },
        {
          id: "q-answer",
          narration:
            "The answer is B, slowing down. The velocity is negative and the acceleration is positive, so their product is negative. The acceleration opposes the motion.",
          steps: { "car-q": 1 },
        },
      ],
    },
    {
      id: "independent",
      title: "Zero velocity, non-zero acceleration",
      layout: "board",
      items: [
        { id: "indep-key", kind: "callout", tone: "key", markdown: md`At any instant, **velocity and acceleration are independent**.` },
        {
          id: "indep-cases",
          kind: "bullets",
          items: [
            md`$v = 0$ but $a \neq 0$: a ball at the top of its flight`,
            md`$v \neq 0$ but $a = 0$: a car cruising steadily at $72\ \text{km/h}$`,
            md`$v$ passes through zero while $a \neq 0$: the object **reverses**`,
          ],
        },
      ],
      cues: [
        {
          id: "indep-intro",
          narration: "Velocity and acceleration are independent at any instant. Knowing one of them tells you nothing about the other.",
          show: ["indep-key"],
        },
        {
          id: "indep-ball",
          narration:
            "Throw a ball straight up. At the top it stops for an instant, yet gravity is still pulling it downward. If the acceleration were zero there, the ball would stay at the top forever.",
          show: ["indep-cases"],
          steps: { "indep-cases": 1 },
        },
        {
          id: "indep-car",
          narration: "The opposite case: a car cruising at a steady seventy two kilometres per hour on a straight road has a large velocity, but zero acceleration.",
          steps: { "indep-cases": 2 },
        },
        {
          id: "indep-reverse",
          narration: "And when the velocity passes through zero while the acceleration is not zero, the object reverses its direction at that instant.",
          steps: { "indep-cases": 3 },
        },
      ],
    },
    {
      id: "reversal",
      title: "Worked example: a reversal in numbers",
      layout: "split",
      items: [
        {
          id: "rev-problem",
          kind: "text",
          markdown: md`A particle has $v = 8$ m/s at $t = 0$, $2$ m/s at $t = 2$ s and $-7$ m/s at $t = 5$ s. Its acceleration is constant. When does it stop, and what happens next?`,
        },
        {
          id: "rev-steps",
          kind: "derivation",
          steps: [
            { latex: String.raw`a = \frac{-7 - 8}{5 - 0} = -3\ \text{m/s}^2` },
            { latex: String.raw`v = 8 - 3t` },
          ],
        },
        {
          id: "rev-plot",
          kind: "plot",
          plot: {
            title: "Velocity of the particle",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 5],
            yDomain: [-8, 10],
            series: [{ label: "v = 8 − 3t", expr: "8 - 3*x" }],
            annotations: [{ x: 2.67, y: 0, text: "v = 0, turns back" }],
          },
        },
      ],
      cues: [
        {
          id: "rev-problem",
          narration:
            "Let's see a reversal in numbers. A particle's velocity is eight metres per second at time zero, two at two seconds, and minus seven at five seconds. Its acceleration is constant.",
          show: ["rev-problem"],
        },
        {
          id: "rev-a",
          narration: "The acceleration is minus seven minus eight, divided by five, which is minus three metres per second squared.",
          show: ["rev-steps"],
          steps: { "rev-steps": 1 },
        },
        {
          id: "rev-v",
          narration: "With a constant acceleration of minus three, the velocity is eight minus three t. Its graph against time is a straight line sloping down.",
          show: ["rev-plot"],
          steps: { "rev-steps": 2, "rev-plot": 1 },
        },
      ],
    },
    {
      id: "reversal-continued",
      title: "Worked example: a reversal in numbers (continued)",
      layout: "split",
      items: [
        { id: "rev-recap", kind: "text", markdown: md`**So far:** $v = 8 - 3t$, with $a = -3\ \text{m/s}^2$ throughout. When does it stop, and what happens next?` },
        {
          id: "rev-steps-2",
          kind: "derivation",
          steps: [
            { latex: String.raw`v = 0 \Rightarrow t = \tfrac{8}{3} \approx 2.67\,\text{s}`, note: "the particle turns back" },
            { latex: String.raw`t < \tfrac{8}{3}:\ v > 0,\ a < 0`, note: "slowing down" },
            { latex: String.raw`t > \tfrac{8}{3}:\ v < 0,\ a < 0`, note: "speeding up in the −x direction" },
          ],
        },
        {
          id: "rev-plot-2",
          kind: "plot",
          plot: {
            title: "Velocity of the particle",
            xLabel: "t (s)",
            yLabel: "v (m/s)",
            xDomain: [0, 5],
            yDomain: [-8, 10],
            series: [{ label: "v = 8 − 3t", expr: "8 - 3*x" }],
            annotations: [{ x: 2.67, y: 0, text: "v = 0, turns back" }],
          },
        },
      ],
      cues: [
        {
          id: "rev-zero",
          narration: "Setting the velocity to zero gives t equals eight thirds, about two point six seven seconds. That is the instant the particle turns back.",
          show: ["rev-recap", "rev-plot-2", "rev-steps-2"],
          steps: { "rev-plot-2": 1, "rev-steps-2": 1 },
          focus: "rev-plot-2",
        },
        {
          id: "rev-before",
          narration: "Before that instant, the velocity is positive and the acceleration negative, so the particle slows down.",
          steps: { "rev-steps-2": 2 },
        },
        {
          id: "rev-after",
          narration:
            "After it, both are negative, so the particle speeds up in the negative direction. The acceleration never changed, yet the behaviour did, because the velocity changed sign.",
          steps: { "rev-steps-2": 3 },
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
            md`Average acceleration $a_{\text{avg}} = \Delta v / \Delta t$; a reversal changes the sign of $v$`,
            md`Instantaneous $a = dv/dt$ is the slope of the v–t graph`,
            md`Speeding up when $a\,v > 0$, slowing down when $a\,v < 0$`,
            md`$v = 0$ does not mean $a = 0$, and $a = 0$ does not mean $v = 0$`,
            md`$v$ passing through zero with $a \neq 0$ means a reversal`,
          ],
        },
      ],
      cues: [
        {
          id: "sum-1",
          narration: "To summarise. Average acceleration is the change in velocity divided by the time taken, and remember that a reversal changes the sign of the velocity.",
          show: ["sum"],
          steps: { sum: 1 },
        },
        { id: "sum-2", narration: "Instantaneous acceleration is d v by d t, the slope of the velocity time graph.", steps: { sum: 2 } },
        {
          id: "sum-3",
          narration: "An object speeds up when a times v is positive, and slows down when a times v is negative. The sign of a alone is not enough.",
          steps: { sum: 3 },
        },
        { id: "sum-4", narration: "Zero velocity does not mean zero acceleration, and zero acceleration does not mean zero velocity.", steps: { sum: 4 } },
        {
          id: "sum-5",
          narration:
            "And when the velocity passes through zero while the acceleration is not zero, the object reverses. In the next lecture we derive the equations of uniformly accelerated motion. Before that, try the practice questions on acceleration.",
          steps: { sum: 5 },
        },
      ],
    },
  ],
};
