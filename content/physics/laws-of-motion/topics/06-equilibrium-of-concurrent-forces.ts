import { md, type TopicContent } from "../../../types";

export const equilibriumOfConcurrentForces: TopicContent = {
  slug: "equilibrium-of-concurrent-forces",
  name: "Equilibrium of concurrent forces",
  difficulty: 3,
  estimatedMinutes: 60,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "equilibrium of concurrent forces",
    jee_advanced: "(implied by) Newton's laws of motion",
  },
  prerequisites: ["force-inertia-first-law"],
  subtopics: [
    { slug: "conditions", name: "Condition for equilibrium" },
    { slug: "resolving-forces", name: "Solving by components" },
    { slug: "lamis-theorem", name: "Triangle of forces and Lami's theorem" },
  ],
  objectives: [
    "State the condition for equilibrium of concurrent forces and write it in component form.",
    "Calculate unknown tensions and normal forces by resolving forces along convenient axes.",
    "Apply Lami's theorem and the triangle of forces to a body in equilibrium under three forces.",
    "Decide whether three given forces can keep a particle in equilibrium.",
  ],
  misconceptions: [
    "Writing the normal force on an incline as mg cos θ even when another force (such as a horizontal push) has a component perpendicular to the incline.",
    "Pairing each force in Lami's theorem with the wrong angle. Each force goes with the sine of the angle between the other two forces.",
    "Assuming that the tensions in two strings holding a weight must add up to the weight. Only their vertical components do.",
    "Believing any three forces can balance if they are arranged suitably. Their magnitudes must satisfy the triangle inequality.",
  ],
  keyFormulas: [
    { latex: String.raw`\sum \vec F_i = 0 \iff \sum F_x = 0,\ \sum F_y = 0`, description: "Equilibrium of concurrent forces" },
    { latex: String.raw`\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}`, description: "Lami's theorem; alpha is the angle between F2 and F3, and so on" },
    { latex: String.raw`F = mg\tan\theta,\quad N = \frac{mg}{\cos\theta}`, description: "Block on a smooth incline held by a horizontal force" },
    { latex: String.raw`|F_1 - F_2| \le F_3 \le F_1 + F_2`, description: "Condition for three forces to be able to balance" },
  ],
  lesson: {
    title: "Equilibrium of Concurrent Forces",
    overview: md`A street lamp hanging from two wires, a picture on a wall, a block held still on a smooth ramp: in each case several forces act on a body that does not accelerate. When all the forces pass through one point, the body can be treated as a particle and its equilibrium reduces to one statement: the forces add to zero. In this lesson you will turn that statement into equations by resolving forces, learn the elegant shortcut of Lami's theorem for three forces, and practise the standard set-ups that appear again and again in JEE problems.`,
    sections: [
      {
        kind: "concept",
        id: "conditions",
        title: "Concurrent forces and the condition for equilibrium",
        markdown: md`Forces are **concurrent** when their lines of action all pass through a single point. For a small body (a particle), or a knot where several strings meet, every force is concurrent automatically. Concurrent forces can make a body accelerate but cannot make it rotate, so the only requirement for equilibrium is the first law:

$$\vec F_1 + \vec F_2 + \dots + \vec F_n = 0.$$

In components (choose any two perpendicular axes in the plane of the forces):

$$\sum F_x = 0, \qquad \sum F_y = 0.$$

Equilibrium means **zero acceleration**, so it covers both a body at rest (static equilibrium) and a body moving with constant velocity.

**Special cases.**

- **Two forces** balance only if they are equal in magnitude, opposite in direction, and along the same line.
- **Three forces** in equilibrium must be **coplanar**, and when drawn head to tail they form a **closed triangle**. Hence any one force equals the resultant of the other two, reversed.
- From the triangle, three forces of given magnitudes can balance only if each is no larger than the sum of the other two:

$$|F_1 - F_2| \le F_3 \le F_1 + F_2.$$

So forces of $3$, $4$ and $8\ \text{N}$ can never balance, while $3$, $4$ and $5\ \text{N}$ can (at right angles, in fact).`,
      },
      {
        kind: "concept",
        id: "resolving-forces",
        title: "Solving by components",
        markdown: md`The component method works for any number of forces.

1. **Draw the free-body diagram** of the particle or knot, with every force and the angles given.
2. **Choose axes to simplify.** Put an axis along an unknown force so that it has no component on the other axis; on an incline, take axes along and perpendicular to the surface.
3. **Resolve** each force: a force $F$ at angle $\theta$ to the $x$-axis has components $F\cos\theta$ and $F\sin\theta$.
4. **Set $\sum F_x = 0$ and $\sum F_y = 0$**, and solve the two equations.

**Standard set-up 1: a weight pulled aside.** A bob of weight $mg$ hangs on a string and is pulled by a horizontal force $F$ until the string makes angle $\theta$ with the vertical:

$$T\cos\theta = mg, \quad T\sin\theta = F \quad\Rightarrow\quad F = mg\tan\theta, \quad T = \frac{mg}{\cos\theta}.$$

**Standard set-up 2: a block on a smooth incline held by a horizontal force.** Forces: $mg$ down, $N$ perpendicular to the incline, $F$ horizontal. Resolving horizontally and vertically:

$$N\cos\theta = mg, \quad N\sin\theta = F \quad\Rightarrow\quad N = \frac{mg}{\cos\theta}, \quad F = mg\tan\theta.$$

Here $N$ is **greater** than $mg\cos\theta$, because the horizontal push presses the block into the incline. The result $N = mg\cos\theta$ holds only when nothing but gravity, the normal force and forces along the incline act.

**Standard set-up 3: a sphere hanging against a smooth wall.** If the string makes angle $\theta$ with the wall: $T = \dfrac{mg}{\cos\theta}$ and the wall's push is $N = mg\tan\theta$ (same algebra as set-up 1).`,
      },
      {
        kind: "concept",
        id: "lamis-theorem",
        title: "The triangle of forces and Lami's theorem",
        markdown: md`When exactly three concurrent forces keep a body in equilibrium, drawing them head to tail gives a closed triangle. Applying the sine rule to that triangle gives **Lami's theorem**:

$$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma},$$

where $\alpha$ is the angle **between $F_2$ and $F_3$** (the two forces other than $F_1$), $\beta$ is the angle between $F_3$ and $F_1$, and $\gamma$ is the angle between $F_1$ and $F_2$. The three angles are measured between the forces as drawn from the common point, so $\alpha + \beta + \gamma = 360^\circ$.

**Why it works.** In the closed triangle each interior angle is $180^\circ$ minus the angle between the corresponding pair of forces at the point, and $\sin(180^\circ - x) = \sin x$. The sine rule for the triangle then becomes Lami's theorem.

**How to use it safely.** Pair each force with the angle **opposite** it, that is the angle between the *other two*. A quick check: the largest force goes with the largest sine.

Lami's theorem is fastest when the angles between the forces are known. With more than three forces, or awkward angles, use components.`,
      },
      {
        kind: "example",
        id: "example-lamp",
        title: "Worked example: a lamp on two wires",
        problem: md`A lamp of mass $10\ \text{kg}$ hangs from a knot joined to two wires. One wire makes an angle of $30^\circ$ with the horizontal ceiling and the other makes $60^\circ$ with it, on the other side. Find the tension in each wire. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Let $T_1$ be the tension in the wire at $30^\circ$ and $T_2$ that in the wire at $60^\circ$. The weight is $W = 100\ \text{N}$.

**Components** (at the knot):

$$\text{horizontal: } T_1\cos30^\circ = T_2\cos60^\circ \quad\Rightarrow\quad T_2 = \sqrt3\,T_1,$$

$$\text{vertical: } T_1\sin30^\circ + T_2\sin60^\circ = 100 \quad\Rightarrow\quad \frac{T_1}{2} + \frac{3T_1}{2} = 100.$$

So $T_1 = 50\ \text{N}$ and $T_2 = 50\sqrt3 \approx 86.6\ \text{N}$.

**Check with Lami's theorem.** The wires are at $90^\circ$ to each other. The angle between $T_2$ and the downward weight is $90^\circ + 60^\circ = 150^\circ$, and between $T_1$ and the weight is $90^\circ + 30^\circ = 120^\circ$:

$$\frac{T_1}{\sin150^\circ} = \frac{T_2}{\sin120^\circ} = \frac{W}{\sin90^\circ} \quad\Rightarrow\quad T_1 = 100 \times 0.5 = 50\ \text{N}, \quad T_2 = 100 \times 0.866 = 86.6\ \text{N}. \ \checkmark$$

Notice that $T_1 + T_2 \approx 137\ \text{N}$ exceeds the weight; only the **vertical components** add up to $100\ \text{N}$. The steeper wire carries the larger tension.`,
      },
      {
        kind: "example",
        id: "example-sphere-wall",
        title: "Worked example: a ball against a smooth wall",
        problem: md`A ball of mass $2\ \text{kg}$ hangs from a string attached to a smooth vertical wall and rests against the wall. The string makes an angle of $30^\circ$ with the wall. Find the tension in the string and the force exerted by the wall on the ball. Take $g = 10\ \text{m/s}^2$.`,
        solution: md`Three forces act on the ball and all pass through its centre: the weight $mg = 20\ \text{N}$ down, the tension $T$ along the string (at $30^\circ$ to the vertical), and the normal force $N$ from the smooth wall, horizontal and away from the wall.

$$\text{vertical: } T\cos30^\circ = 20 \quad\Rightarrow\quad T = \frac{20}{0.866} \approx 23.1\ \text{N},$$

$$\text{horizontal: } N = T\sin30^\circ = 20\tan30^\circ \approx 11.5\ \text{N}.$$

A longer string (smaller angle with the wall) would reduce both: as $\theta \to 0$, $T \to mg$ and $N \to 0$.`,
      },
      {
        kind: "check",
        id: "check-three-forces",
        title: "Quick check",
        prompt: md`Three forces of magnitudes $3\ \text{N}$, $4\ \text{N}$ and $8\ \text{N}$ act on a particle. Can they keep the particle in equilibrium?`,
        options: [
          { id: "A", text: "Yes, if they are suitably directed in one plane." },
          { id: "B", text: "Yes, but only if the 3 N and 4 N forces are at right angles." },
          { id: "C", text: "No, because the largest force is greater than the sum of the other two." },
          { id: "D", text: "No, because three forces can never balance unless they are equal." },
        ],
        correctOptionId: "C",
        explanation: md`For equilibrium the three forces must form a closed triangle, so each must be at most the sum of the other two. The resultant of $3\ \text{N}$ and $4\ \text{N}$ can be anywhere from $1\ \text{N}$ to $7\ \text{N}$, never $8\ \text{N}$. So no arrangement balances the $8\ \text{N}$ force. (At right angles the resultant is $5\ \text{N}$, which would balance a $5\ \text{N}$ force, not $8\ \text{N}$.)`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Concurrent forces act through one point; equilibrium requires $\sum \vec F = 0$, i.e. $\sum F_x = 0$ and $\sum F_y = 0$.
- Three forces in equilibrium are coplanar and form a closed triangle; they can balance only if $|F_1 - F_2| \le F_3 \le F_1 + F_2$.
- **Lami's theorem:** $\dfrac{F_1}{\sin\alpha} = \dfrac{F_2}{\sin\beta} = \dfrac{F_3}{\sin\gamma}$, each force with the angle between the other two.
- Choose axes along unknowns or along the incline to cut the algebra.
- Pulled-aside bob or ball against a wall: $F$ (or $N$) $= mg\tan\theta$, $T = mg/\cos\theta$.
- Smooth incline with a horizontal force: $N = mg/\cos\theta$, not $mg\cos\theta$.
- Tensions in supporting strings do not simply add to the weight; their vertical components do.`,
      },
    ],
  },
  notes: md`## Equilibrium of concurrent forces

### Condition
Concurrent forces (lines of action through one point) are in equilibrium when
$$\sum \vec F = 0 \iff \sum F_x = 0,\ \ \sum F_y = 0\ \ (\text{and } \sum F_z = 0).$$
Equilibrium means $\vec a = 0$: at rest or moving with constant velocity.

### Two and three forces
- Two forces: equal, opposite, collinear.
- Three forces: coplanar; head to tail they form a closed triangle; each equals the reversed resultant of the other two.
- Three magnitudes can balance only if $|F_1 - F_2| \le F_3 \le F_1 + F_2$.

### Lami's theorem
$$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$$
$\alpha$ = angle between $F_2$ and $F_3$, $\beta$ = angle between $F_3$ and $F_1$, $\gamma$ = angle between $F_1$ and $F_2$ (all at the common point). Derived from the sine rule for the force triangle. Use only for exactly three forces.

### Standard results
| Set-up | Results |
|---|---|
| Bob pulled aside by horizontal $F$, string at $\theta$ to vertical | $F = mg\tan\theta$, $T = mg/\cos\theta$ |
| Ball against a smooth wall, string at $\theta$ to the wall | $N = mg\tan\theta$, $T = mg/\cos\theta$ |
| Smooth incline, block held by a horizontal force | $F = mg\tan\theta$, $N = mg/\cos\theta$ |
| Smooth incline, block held by a force along the incline | $F = mg\sin\theta$, $N = mg\cos\theta$ |
| Weight on two strings at $\theta_1$, $\theta_2$ to the horizontal | $T_1\cos\theta_1 = T_2\cos\theta_2$, $T_1\sin\theta_1 + T_2\sin\theta_2 = W$ |

Two strings perpendicular to each other: each tension $= W \times$ cosine of that string's angle with the vertical.

### Useful values
$\sin 37^\circ \approx 0.6$, $\cos 37^\circ \approx 0.8$, $\tan 37^\circ \approx 0.75$; $\sin 30^\circ = 0.5$, $\cos 30^\circ = \tfrac{\sqrt3}{2}$.

### Common mistakes
- Using $N = mg\cos\theta$ when an extra force presses the block into the incline.
- Pairing a force with the wrong angle in Lami's theorem.
- Adding tensions as if they were all vertical.
- Mixing up angles measured from the horizontal and from the vertical.`,
  practice: [
    {
      key: "laws-of-motion-equilibrium-p1",
      subtopic: "conditions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following sets of three forces acting on a particle can keep it in equilibrium?`,
      options: [
        { id: "A", text: md`$2\ \text{N}$, $3\ \text{N}$, $6\ \text{N}$` },
        { id: "B", text: md`$4\ \text{N}$, $5\ \text{N}$, $10\ \text{N}$` },
        { id: "C", text: md`$5\ \text{N}$, $7\ \text{N}$, $11\ \text{N}$` },
        { id: "D", text: md`$1\ \text{N}$, $2\ \text{N}$, $4\ \text{N}$` },
      ],
      correct: "C",
      hints: [
        "Three balanced forces must form a closed triangle when drawn head to tail.",
        "Check whether the largest force is at most the sum of the other two.",
      ],
      solution: md`Three forces can balance only if the largest does not exceed the sum of the other two.

- A: $6 > 2 + 3 = 5$. ✗
- B: $10 > 4 + 5 = 9$. ✗
- C: $11 \le 5 + 7 = 12$. ✓
- D: $4 > 1 + 2 = 3$. ✗

Only set C can form a closed triangle.`,
      commonMistakes: ["Checking only that the forces are different, or comparing the smallest force with the others."],
    },
    {
      key: "laws-of-motion-equilibrium-p2",
      subtopic: "resolving-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`A block of mass $5\ \text{kg}$ hangs from a light string. A horizontal force $F$ pulls the block aside until it rests with the string at $37^\circ$ to the vertical. What is $F$? (Take $g = 10\ \text{m/s}^2$, $\sin37^\circ = 0.6$ and $\cos37^\circ = 0.8$.)`,
      options: [
        { id: "A", text: md`$30\ \text{N}$` },
        { id: "B", text: md`$37.5\ \text{N}$` },
        { id: "C", text: md`$40\ \text{N}$` },
        { id: "D", text: md`$66.7\ \text{N}$` },
      ],
      correct: "B",
      hints: [
        "Three forces act: the weight, the tension along the string and the horizontal force F.",
        md`Vertical: $T\cos37^\circ = mg$. Horizontal: $T\sin37^\circ = F$. Divide.`,
      ],
      solution: md`Resolving at the block:

$$T\cos37^\circ = mg, \qquad T\sin37^\circ = F.$$

Dividing,

$$F = mg\tan37^\circ = 50 \times \frac{0.6}{0.8} = 37.5\ \text{N}.$$

(The tension is $T = 50/0.8 = 62.5\ \text{N}$.)`,
      commonMistakes: [
        md`Choosing A: $mg\sin37^\circ$, as if the string were the only reference direction.`,
        md`Choosing C: $mg\cos37^\circ$.`,
        md`Choosing D: $mg/\tan37^\circ$, with the angle measured from the wrong line.`,
      ],
    },
    {
      key: "laws-of-motion-equilibrium-p3",
      subtopic: "resolving-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 47.04,
      tolerance: 0.24,
      unit: "N",
      stem: md`A body of mass $6\ \text{kg}$ hangs from a knot. Two light strings from the knot go up to a horizontal ceiling, one making an angle of $37^\circ$ with the ceiling and the other $53^\circ$, on opposite sides. Find the tension, in newtons, in the string that makes $53^\circ$ with the ceiling, correct to two decimal places. (Take $g = 9.8\ \text{m/s}^2$, $\sin37^\circ = \cos53^\circ = 0.6$ and $\cos37^\circ = \sin53^\circ = 0.8$.)`,
      hints: [
        md`Horizontal balance: $T_1\cos37^\circ = T_2\cos53^\circ$, so $T_2 = \tfrac{4}{3}T_1$.`,
        md`Vertical balance: $T_1\sin37^\circ + T_2\sin53^\circ = 6g$.`,
      ],
      solution: md`Let $T_1$ be the tension in the $37^\circ$ string and $T_2$ in the $53^\circ$ string. The weight is $W = 6 \times 9.8 = 58.8\ \text{N}$.

$$\text{horizontal: } 0.8\,T_1 = 0.6\,T_2 \quad\Rightarrow\quad T_1 = 0.75\,T_2,$$

$$\text{vertical: } 0.6\,T_1 + 0.8\,T_2 = 58.8 \quad\Rightarrow\quad (0.45 + 0.8)\,T_2 = 58.8 \quad\Rightarrow\quad T_2 = \frac{58.8}{1.25} = 47.04\ \text{N}.$$

Then $T_1 = 35.28\ \text{N}$. Since $37^\circ + 53^\circ = 90^\circ$, the strings are perpendicular, and Lami's theorem gives the same result at once: $T_2 = W\sin53^\circ = 58.8 \times 0.8 = 47.04\ \text{N}$.`,
      commonMistakes: [
        md`Swapping the strings and giving $35.28\ \text{N}$: the steeper string carries the larger tension.`,
        md`Using $g = 10\ \text{m/s}^2$ instead of the value given, which gives $48\ \text{N}$.`,
      ],
    },
    {
      key: "laws-of-motion-equilibrium-p4",
      subtopic: "lamis-theorem",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Three concurrent coplanar forces $P$, $Q$ and $R$ keep a particle in equilibrium. The angle between $Q$ and $R$ is $150^\circ$, the angle between $R$ and $P$ is $120^\circ$, and the angle between $P$ and $Q$ is $90^\circ$. What is the ratio $P : Q : R$?`,
      options: [
        { id: "A", text: md`$1 : \sqrt3 : 2$` },
        { id: "B", text: md`$2 : 1 : \sqrt3$` },
        { id: "C", text: md`$\sqrt3 : 1 : 2$` },
        { id: "D", text: md`$2 : \sqrt3 : 1$` },
      ],
      correct: "A",
      hints: [
        "In Lami's theorem, each force goes with the sine of the angle between the other two forces.",
        md`$\dfrac{P}{\sin150^\circ} = \dfrac{Q}{\sin120^\circ} = \dfrac{R}{\sin90^\circ}$.`,
      ],
      solution: md`By Lami's theorem, pairing each force with the angle between the other two:

$$\frac{P}{\sin150^\circ} = \frac{Q}{\sin120^\circ} = \frac{R}{\sin90^\circ}.$$

So

$$P : Q : R = \sin150^\circ : \sin120^\circ : \sin90^\circ = \frac12 : \frac{\sqrt3}{2} : 1 = 1 : \sqrt3 : 2.$$

Check: $150^\circ + 120^\circ + 90^\circ = 360^\circ$. ✓ Also $P^2 + Q^2 = 1 + 3 = 4 = R^2$, consistent with $P$ and $Q$ at right angles having a resultant equal to $R$.`,
      commonMistakes: [
        md`Choosing B: pairing each force with an angle it is part of ($P$ with $90^\circ$, $Q$ with $150^\circ$, $R$ with $120^\circ$).`,
        md`Choosing C: pairing $P$ with the $R$–$P$ angle and $Q$ with the $Q$–$R$ angle.`,
        "Choosing D: writing the correct ratio in reverse order (R : Q : P).",
      ],
    },
    {
      key: "laws-of-motion-equilibrium-p5",
      subtopic: "resolving-forces",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      unit: "N",
      stem: md`A block of mass $12\ \text{kg}$ is held at rest on a smooth plane inclined at $37^\circ$ to the horizontal by a horizontal force $F$. Find the normal force, in newtons, exerted by the incline on the block. (Take $g = 10\ \text{m/s}^2$, $\sin37^\circ = 0.6$ and $\cos37^\circ = 0.8$.)`,
      answer: 150,
      hints: [
        md`Three forces act: $mg$ down, $F$ horizontal and $N$ perpendicular to the incline. $N$ makes $37^\circ$ with the vertical.`,
        md`Resolve vertically: $N\cos37^\circ = mg$. Do not use $N = mg\cos37^\circ$.`,
      ],
      solution: md`The normal force is perpendicular to the incline, so it makes $37^\circ$ with the vertical. Resolving horizontally and vertically (the horizontal force then has no vertical component):

$$\text{vertical: } N\cos37^\circ = mg \quad\Rightarrow\quad N = \frac{120}{0.8} = 150\ \text{N},$$

$$\text{horizontal: } N\sin37^\circ = F \quad\Rightarrow\quad F = 150 \times 0.6 = 90\ \text{N}.$$

Check along the incline: $F\cos37^\circ = 72\ \text{N}$ up the slope balances $mg\sin37^\circ = 72\ \text{N}$ down it. ✓ Perpendicular to it: $N = mg\cos37^\circ + F\sin37^\circ = 96 + 54 = 150\ \text{N}$. ✓`,
      commonMistakes: [
        md`Answering $96\ \text{N}$ ($mg\cos37^\circ$): the horizontal force also presses the block into the incline.`,
        md`Answering $90\ \text{N}$, which is $F$, not $N$.`,
      ],
    },
  ],
};
