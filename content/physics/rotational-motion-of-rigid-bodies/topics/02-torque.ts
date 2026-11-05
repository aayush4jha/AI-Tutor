import { md, type TopicContent } from "../../../types";

export const torque: TopicContent = {
  slug: "torque",
  name: "Torque and moment of a force",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "moment of a force, torque",
    jee_advanced: "Torque",
  },
  prerequisites: ["basic-concepts-of-rotation"],
  subtopics: [
    { slug: "torque-vector", name: "Torque as a cross product" },
    { slug: "moment-arm", name: "Moment arm and line of action" },
    { slug: "couple", name: "Couples" },
    { slug: "torque-about-axis", name: "Torque about a point and about an axis" },
  ],
  objectives: [
    "Calculate the torque of a force about a point using the cross product, the moment arm or the perpendicular component of the force.",
    "Determine the direction of a torque using the right-hand rule and the sign of its components.",
    "Show that the torque of a couple is the same about every point.",
    "Distinguish the torque about a point from the torque about an axis, and compute the latter as a component.",
  ],
  misconceptions: [
    "Taking torque as force times the distance to the point of application, whatever the direction of the force: only the perpendicular distance to the line of action (the moment arm) counts.",
    "Treating torque as a property of the force alone: the same force has different torques about different points.",
    "Thinking a force whose line of action passes through the axis can still turn the body: its moment arm, and so its torque, is zero.",
    "Writing $\\vec{F} \\times \\vec{r}$ instead of $\\vec{r} \\times \\vec{F}$, which reverses the sign of the torque.",
  ],
  keyFormulas: [
    { latex: String.raw`\vec{\tau} = \vec{r} \times \vec{F}`, description: "Torque about the origin of r (r drawn from the point to where F acts)" },
    { latex: String.raw`\tau = rF\sin\theta = r_\perp F = rF_\perp`, description: "Magnitude of torque using the angle, the moment arm or the perpendicular component" },
    { latex: String.raw`\tau_z = xF_y - yF_x`, description: "z-component of torque for a force in the xy-plane" },
    { latex: String.raw`\tau_{\text{couple}} = Fd`, description: "Torque of a couple (d = perpendicular distance between the two forces)" },
    { latex: String.raw`\tau_{\text{axis}} = \vec{\tau}_O \cdot \hat{n}`, description: "Torque about an axis through O along the unit vector n" },
  ],
  lesson: {
    title: "Torque and Moment of a Force",
    overview: md`A force can push a body along, but it can also turn it. You open a door by pushing at the handle, not near the hinges; a mechanic loosens a nut with a long spanner, not with fingers. The turning effect of a force is called its **torque** or **moment**. In this lesson you will define torque as a vector, compute it three equivalent ways, find its direction, meet the couple (a pure turning effect with no net force), and learn how the torque about an axis follows from the torque about a point on that axis.`,
    sections: [
      {
        kind: "concept",
        id: "what-torque-measures",
        title: "What decides the turning effect",
        markdown: md`Push a door at its handle, perpendicular to the door, and it swings easily. Push with the same force halfway to the hinges and it turns more slowly. Push along the plane of the door, straight towards the hinges, and it does not turn at all. Three things matter:

1. the **size** of the force $F$;
2. **where** it acts, through the position vector $\vec{r}$ from the hinge (the reference point) to the point of application;
3. the **direction** of the force relative to $\vec{r}$.

All three are captured by the **torque** about a point O:

$$\vec{\tau} = \vec{r} \times \vec{F},$$

where $\vec{r}$ is drawn **from O to the point where the force acts**. Its magnitude is

$$\tau = rF\sin\theta,$$

with $\theta$ the angle between $\vec{r}$ and $\vec{F}$. The unit is the newton metre (N m). Although N m is dimensionally the same as the joule, torque is not energy; never write a torque in joules.

The magnitude can be grouped in two useful ways:

- $\tau = (r\sin\theta)F = r_\perp F$, where $r_\perp$ is the **moment arm**: the perpendicular distance from O to the **line of action** of the force.
- $\tau = r(F\sin\theta) = rF_\perp$, where $F_\perp$ is the component of $\vec{F}$ perpendicular to $\vec{r}$.

The moment-arm form explains the door: a force along the door has a line of action through the hinge, so $r_\perp = 0$ and $\tau = 0$. It also shows that sliding a force along its own line of action does not change its torque.`,
      },
      {
        kind: "concept",
        id: "direction-and-components",
        title: "Direction of torque and the component formula",
        markdown: md`Torque is a vector perpendicular to both $\vec{r}$ and $\vec{F}$. By the right-hand rule, curl your fingers from $\vec{r}$ towards $\vec{F}$; your thumb gives $\vec{\tau}$. For forces in the $xy$-plane, the torque is along $\pm\hat{k}$: anticlockwise turning (seen from $+z$) is $+\hat{k}$, clockwise is $-\hat{k}$.

In components, with $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ and $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$:

$$
\vec{\tau} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ x & y & z \\ F_x & F_y & F_z \end{vmatrix}
= (yF_z - zF_y)\hat{i} + (zF_x - xF_z)\hat{j} + (xF_y - yF_x)\hat{k}.
$$

For a force in the $xy$-plane, only $\tau_z = xF_y - yF_x$ survives. Read it as "the $F_y$ part pushes anticlockwise with arm $x$, and the $F_x$ part pushes clockwise with arm $y$".

**Torque about a point other than the origin.** About a point A with position $\vec{r}_A$, use $\vec{r} - \vec{r}_A$:

$$\vec{\tau}_A = (\vec{r} - \vec{r}_A) \times \vec{F}.$$

**Many forces.** The total torque is the vector sum of the individual torques, each about the same point. The torque of gravity on an extended body equals the torque of the total weight acting at the centre of gravity, which coincides with the centre of mass in a uniform field.`,
      },
      {
        kind: "concept",
        id: "couples",
        title: "Couples: turning without pushing",
        markdown: md`A **couple** is a pair of equal and opposite forces whose lines of action are different (parallel but separated). Your two hands on a steering wheel, or your fingers turning a tap, apply a couple.

The net force of a couple is zero, so it produces no acceleration of the centre of mass. But its torque is not zero. Let $\vec{F}$ act at $\vec{r}_1$ and $-\vec{F}$ at $\vec{r}_2$. About any point O:

$$\vec{\tau} = \vec{r}_1 \times \vec{F} + \vec{r}_2 \times (-\vec{F}) = (\vec{r}_1 - \vec{r}_2) \times \vec{F}.$$

The vector $\vec{r}_1 - \vec{r}_2$ joins the two points of application and **does not depend on O**. So the torque of a couple is the same about every point, and its magnitude is

$$\tau = Fd,$$

where $d$ is the perpendicular distance between the two lines of action.

The same argument gives a more general result: **if the net force on a body is zero, the net torque is the same about every point.** This is why, in equilibrium problems, you may take torques about whichever point is most convenient.`,
      },
      {
        kind: "concept",
        id: "torque-about-axis",
        title: "Torque about an axis",
        markdown: md`A door or a wheel can turn only about its fixed axis. What matters for such a body is the **torque about the axis**: the component, along the axis, of the torque about any point O on the axis,

$$\tau_{\text{axis}} = \vec{\tau}_O \cdot \hat{n},$$

where $\hat{n}$ is a unit vector along the axis. The answer is the same whichever point O on the axis you choose (the components perpendicular to the axis change with O, but they only load the bearings).

Two quick consequences:

- A force **parallel** to the axis has zero torque about it (pulling a door handle upward does not swing the door).
- A force whose line of action **intersects** the axis has zero torque about it (pushing a door straight towards its hinges).

Only the part of the force perpendicular to the axis, acting with a moment arm measured from the axis, can rotate the body. For a body in the $xy$-plane rotating about the $z$-axis, the torque about the axis is just $\tau_z = xF_y - yF_x$.`,
      },
      {
        kind: "example",
        id: "example-cross-product",
        title: "Worked example: torque from components",
        problem: md`A force $\vec{F} = (2\hat{i} + 3\hat{j} - \hat{k})\ \text{N}$ acts at the point $\vec{r} = (\hat{i} - \hat{j} + 2\hat{k})\ \text{m}$. Find (a) the torque about the origin and its magnitude, and (b) the torque about the $z$-axis.`,
        solution: md`**(a)** Expand the determinant:

$$
\vec{\tau} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -1 & 2 \\ 2 & 3 & -1 \end{vmatrix}.
$$

- $\hat{i}$: $(-1)(-1) - (2)(3) = 1 - 6 = -5$
- $\hat{j}$: $-[(1)(-1) - (2)(2)] = -(-1 - 4) = +5$
- $\hat{k}$: $(1)(3) - (-1)(2) = 3 + 2 = 5$

$$\vec{\tau} = (-5\hat{i} + 5\hat{j} + 5\hat{k})\ \text{N m},\qquad |\vec{\tau}| = 5\sqrt{3} \approx 8.66\ \text{N m}.$$

Check: $\vec{\tau} \cdot \vec{F} = -10 + 15 - 5 = 0$ and $\vec{\tau} \cdot \vec{r} = -5 - 5 + 10 = 0$, so $\vec{\tau}$ is perpendicular to both, as it must be.

**(b)** The $z$-axis passes through the origin, so the torque about it is $\vec{\tau} \cdot \hat{k} = 5\ \text{N m}$ (anticlockwise as seen from $+z$).`,
      },
      {
        kind: "example",
        id: "example-moment-arm",
        title: "Worked example: a spanner at an angle",
        problem: md`A mechanic pulls with a force of $80\ \text{N}$ on the end of a spanner $25\ \text{cm}$ long. The force makes an angle of $60^\circ$ with the spanner. Find the torque about the nut, and the smallest force that would give the same torque.`,
        solution: md`Here $r = 0.25\ \text{m}$ and $\theta = 60^\circ$ between $\vec{r}$ (along the spanner) and $\vec{F}$.

$$\tau = rF\sin\theta = 0.25 \times 80 \times \sin 60^\circ = 20 \times 0.866 \approx 17.3\ \text{N m}.$$

Equivalently, the moment arm is $r_\perp = 0.25\sin 60^\circ \approx 0.217\ \text{m}$, and $0.217 \times 80 \approx 17.3\ \text{N m}$.

The force is smallest when it is perpendicular to the spanner ($\sin\theta = 1$):

$$F_{\min} = \frac{\tau}{r} = \frac{17.3}{0.25} \approx 69\ \text{N}.$$

Pulling perpendicular to the spanner is the most efficient direction, and a longer spanner reduces the force needed further.`,
      },
      {
        kind: "check",
        id: "check-couple",
        title: "Quick check",
        prompt: md`A driver turns a steering wheel of diameter $0.40\ \text{m}$ by applying two forces of $30\ \text{N}$ each, tangential to the rim, in opposite directions at the two ends of a diameter. What is the torque of this pair of forces about the point on the rim where one hand grips?`,
        options: [
          { id: "A", text: md`$6\ \text{N m}$` },
          { id: "B", text: md`$12\ \text{N m}$` },
          { id: "C", text: md`$0$, because the net force is zero` },
          { id: "D", text: md`$24\ \text{N m}$` },
        ],
        correctOptionId: "B",
        explanation: md`The two forces form a couple. Its torque is the same about every point and equals $Fd$, where $d = 0.40\ \text{m}$ is the perpendicular distance between the lines of action: $\tau = 30 \times 0.40 = 12\ \text{N m}$. About the gripping hand, that hand's force has zero arm and the other force has arm $0.40\ \text{m}$, which again gives $12\ \text{N m}$. A zero net force does not mean zero torque.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Torque about O: $\vec{\tau} = \vec{r} \times \vec{F}$, with $\vec{r}$ from O to the point of application. Unit N m.
- Magnitude $\tau = rF\sin\theta = r_\perp F = rF_\perp$; the moment arm $r_\perp$ is the perpendicular distance from O to the line of action.
- Components: $\tau_z = xF_y - yF_x$; anticlockwise (seen from $+z$) is positive.
- A couple has zero net force and torque $Fd$ about **every** point. More generally, zero net force means the torque is independent of the reference point.
- Torque about an axis $=$ component along the axis of the torque about any point on it; forces parallel to or meeting the axis give zero.`,
      },
    ],
  },
  notes: md`## Torque and moment of a force

### Definition
Torque (moment) of a force about a point O:
$$\vec{\tau} = \vec{r} \times \vec{F}$$
where $\vec{r}$ runs **from O to the point of application** of $\vec{F}$. SI unit: N m (not J). Dimensions $[\text{ML}^2\text{T}^{-2}]$.

### Three ways to get the magnitude
$$\tau = rF\sin\theta = r_\perp F = rF_\perp$$
- $r_\perp$ (moment arm): perpendicular distance from O to the line of action.
- $F_\perp$: component of $\vec{F}$ perpendicular to $\vec{r}$.
- A force can slide along its line of action without changing its torque.
- Zero torque if the line of action passes through O.

### Components
$$\vec{\tau} = (yF_z - zF_y)\hat{i} + (zF_x - xF_z)\hat{j} + (xF_y - yF_x)\hat{k}$$
In-plane forces: $\tau_z = xF_y - yF_x$ (positive = anticlockwise seen from $+z$).
About point A: $\vec{\tau}_A = (\vec{r} - \vec{r}_A) \times \vec{F}$.

Distance of the origin from the line $ax + by = c$: $|c|/\sqrt{a^2 + b^2}$, useful for the moment arm.

### Couple
Equal, opposite, non-collinear forces. Net force zero; torque $\tau = Fd$ ($d$ = perpendicular separation of the lines of action), the **same about every point**. If $\sum\vec{F} = 0$, $\sum\vec{\tau}$ is independent of the reference point.

### Torque about an axis
$$\tau_{\text{axis}} = \vec{\tau}_O \cdot \hat{n}\quad(O \text{ any point on the axis})$$
Forces parallel to the axis, or whose lines of action cross the axis, have zero torque about it.

### Gravity
The torque of gravity on a body equals that of its total weight acting at the centre of gravity (= centre of mass in a uniform field).

### Common mistakes
- Using the distance to the point of application instead of the moment arm.
- Reversing the cross product ($\vec{F} \times \vec{r}$), flipping the sign.
- Mixing reference points within one torque sum.
- Concluding that zero net force means zero torque.`,
  practice: [
    {
      key: "rotational-motion-of-rigid-bodies-torque-p1",
      subtopic: "moment-arm",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`A force of $50\ \text{N}$ is applied to a door at a point $0.80\ \text{m}$ from the line of the hinges. The force is horizontal and makes an angle of $30^\circ$ with the plane of the door. What is the magnitude of the torque about the hinge axis?`,
      options: [
        { id: "A", text: md`$40\ \text{N m}$` },
        { id: "B", text: md`$34.6\ \text{N m}$` },
        { id: "C", text: md`$20\ \text{N m}$` },
        { id: "D", text: md`$0$, because the force is not perpendicular to the door` },
      ],
      correct: "C",
      hints: [
        md`The position vector from the hinge line to the point of application lies in the plane of the door. What is the angle between $\vec{r}$ and $\vec{F}$?`,
        md`Use $\tau = rF\sin\theta$ with $\theta = 30^\circ$.`,
      ],
      solution: md`The vector $\vec{r}$ from the hinge axis to the point of application lies along the door, so the angle between $\vec{r}$ and $\vec{F}$ is $30^\circ$:

$$\tau = rF\sin 30^\circ = 0.80 \times 50 \times 0.5 = 20\ \text{N m}.$$

Only the component of the force perpendicular to the door, $50\sin 30^\circ = 25\ \text{N}$, turns it.`,
      commonMistakes: [
        "Choosing 40 N m: ignoring the angle and using the full force.",
        md`Choosing 34.6 N m: using $\cos 30^\circ$, the component along the door, which has zero moment arm.`,
        "Choosing 0: any force with a component perpendicular to the door produces a torque.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-torque-p2",
      subtopic: "torque-vector",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A force $\vec{F} = (4\hat{i} - 3\hat{j})\ \text{N}$ acts at the point $P(3\ \text{m}, 2\ \text{m}, 0)$. What is the torque of this force about the point $A(1\ \text{m}, -1\ \text{m}, 0)$?`,
      options: [
        { id: "A", text: md`$-18\hat{k}\ \text{N m}$` },
        { id: "B", text: md`$+18\hat{k}\ \text{N m}$` },
        { id: "C", text: md`$-17\hat{k}\ \text{N m}$` },
        { id: "D", text: md`$+6\hat{k}\ \text{N m}$` },
      ],
      correct: "A",
      hints: [
        md`The position vector must run from A to P: $\vec{r} = \vec{r}_P - \vec{r}_A$.`,
        md`For in-plane vectors, $\tau_z = xF_y - yF_x$.`,
      ],
      solution: md`$\vec{r} = \vec{r}_P - \vec{r}_A = (3 - 1)\hat{i} + (2 - (-1))\hat{j} = 2\hat{i} + 3\hat{j}$ m.

$$\tau_z = xF_y - yF_x = (2)(-3) - (3)(4) = -6 - 12 = -18\ \text{N m}.$$

So $\vec{\tau}_A = -18\hat{k}\ \text{N m}$: the force turns the body clockwise about A, as seen from $+z$.`,
      commonMistakes: [
        md`Choosing $+18\hat{k}$: computing $\vec{F} \times \vec{r}$, or using $\vec{r}_A - \vec{r}_P$.`,
        md`Choosing $-17\hat{k}$: taking the torque about the origin instead of about A.`,
        md`Choosing $+6\hat{k}$: writing $xF_y + yF_x$ instead of $xF_y - yF_x$.`,
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-torque-p3",
      subtopic: "moment-arm",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      unit: "N m",
      stem: md`A force of magnitude $10\ \text{N}$ acts in the $xy$-plane along the line $3x + 4y = 12$, where $x$ and $y$ are in metres. Find the magnitude of its torque about the origin, in N m.`,
      answer: 24,
      hints: [
        "You do not need the point of application: any point on the line of action gives the same torque.",
        md`The moment arm is the perpendicular distance of the origin from the line, $|c|/\sqrt{a^2 + b^2}$ for $ax + by = c$.`,
      ],
      solution: md`The moment arm is the perpendicular distance from the origin to the line of action:

$$r_\perp = \frac{|12|}{\sqrt{3^2 + 4^2}} = \frac{12}{5} = 2.4\ \text{m}.$$

$$\tau = r_\perp F = 2.4 \times 10 = 24\ \text{N m}.$$

Check with a point: the line passes through $(4, 0)$ with direction $(4, -3)/5$, so $\vec{F} = (8, -6)$ N (one of the two senses). Then $\tau_z = 4(-6) - 0(8) = -24$ N m, magnitude 24 N m.`,
      commonMistakes: [
        md`Using the distance from the origin to an intercept, such as $4\ \text{m}$ or $3\ \text{m}$, instead of the perpendicular distance.`,
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-torque-p4",
      subtopic: "couple",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "single_correct",
      stem: md`A square plate ABCD of side $2\ \text{m}$ lies in a horizontal plane. Four horizontal forces act along its sides in the sense A→B→C→D→A: $10\ \text{N}$ along AB, $20\ \text{N}$ along BC, $10\ \text{N}$ along CD and $20\ \text{N}$ along DA. What is the magnitude of the net torque about corner A?`,
      options: [
        { id: "A", text: md`$60\ \text{N m}$` },
        { id: "B", text: md`$40\ \text{N m}$` },
        { id: "C", text: md`$120\ \text{N m}$` },
        { id: "D", text: md`$0$` },
      ],
      correct: "A",
      hints: [
        "Which forces have lines of action passing through A?",
        "The forces along BC and CD each have a moment arm equal to the side of the square, and both turn the plate the same way.",
      ],
      solution: md`The forces along AB and DA pass through A, so they have no torque about A.

- Force along BC ($20\ \text{N}$): its line BC is $2\ \text{m}$ from A. Torque $= 20 \times 2 = 40\ \text{N m}$.
- Force along CD ($10\ \text{N}$): its line CD is $2\ \text{m}$ from A. Torque $= 10 \times 2 = 20\ \text{N m}$.

Both turn the plate in the same sense (the sense A→B→C→D), so the net torque is $60\ \text{N m}$.

**Check:** the net force is zero (AB and CD cancel, BC and DA cancel), so the torque must be the same about every point. About the centre, each force has arm $1\ \text{m}$: $(10 + 20 + 10 + 20) \times 1 = 60\ \text{N m}$. ✓`,
      commonMistakes: [
        "Choosing 40 N m: forgetting the force along CD.",
        "Choosing 120 N m: multiplying every force by the side length, including the two forces that pass through A.",
        "Choosing 0: zero net force does not mean zero torque.",
      ],
    },
    {
      key: "rotational-motion-of-rigid-bodies-torque-p5",
      subtopic: "torque-about-axis",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 1.67,
      tolerance: 0.01,
      unit: "N m",
      stem: md`A force $\vec{F} = (2\hat{i} - \hat{j} + 3\hat{k})\ \text{N}$ acts at the point $(1\ \text{m}, 2\ \text{m}, -1\ \text{m})$. Find the magnitude of its torque about the axis that passes through the origin in the direction of the vector $2\hat{i} + \hat{j} + 2\hat{k}$. Give your answer in N m, correct to two decimal places.`,
      hints: [
        "First find the torque about a point on the axis (the origin), then take its component along the axis.",
        md`The unit vector along the axis is $\hat{n} = \tfrac{1}{3}(2\hat{i} + \hat{j} + 2\hat{k})$.`,
      ],
      solution: md`Torque about the origin:

$$
\vec{\tau}_O = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -1 \\ 2 & -1 & 3 \end{vmatrix}
= (6 - 1)\hat{i} - (3 + 2)\hat{j} + (-1 - 4)\hat{k} = 5\hat{i} - 5\hat{j} - 5\hat{k}\ \text{N m}.
$$

The axis has $|2\hat{i} + \hat{j} + 2\hat{k}| = 3$, so $\hat{n} = \tfrac{1}{3}(2, 1, 2)$:

$$\tau_{\text{axis}} = \vec{\tau}_O \cdot \hat{n} = \frac{5(2) - 5(1) - 5(2)}{3} = -\frac{5}{3} \approx -1.67\ \text{N m}.$$

The magnitude is $1.67\ \text{N m}$ (the minus sign means the turning is clockwise when viewed looking back along $\hat{n}$).`,
      commonMistakes: [
        md`Reporting $|\vec{\tau}_O| = 5\sqrt{3}\ \text{N m}$, the torque about the point rather than about the axis.`,
        md`Forgetting to divide by $|2\hat{i} + \hat{j} + 2\hat{k}| = 3$, giving $5\ \text{N m}$.`,
      ],
    },
  ],
};
