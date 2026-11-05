import { md } from "../../types";

export const formulaSheet = md`## Motion in a Plane — Formula Sheet

**Conventions.** Use perpendicular axes with unit vectors $\hat i$ ($+x$) and $\hat j$ ($+y$). Measure angles anticlockwise from $+x$ unless a problem says otherwise. For projectiles take $y$ vertically **up**, so $a_y = -g$; use the value of $g$ the problem states ($9.8$ or $10\ \text{m/s}^2$). Angles in $\omega$, $\theta = s/r$ and circular-motion formulas are in **radians**.

## 1. Vectors for motion in a plane

| Quantity | Formula | Conditions and notes |
|---|---|---|
| Resultant of two vectors | $R = \sqrt{A^2 + B^2 + 2AB\cos\theta}$ | $\theta$ = angle between them drawn tail to tail |
| Direction of resultant | $\tan\alpha = \dfrac{B\sin\theta}{A + B\cos\theta}$ | $\alpha$ measured from $\vec A$ |
| Range of resultant | $\lvert A - B \rvert \le R \le A + B$ | Extremes at $180^\circ$ and $0^\circ$ |
| Difference | $\lvert \vec A - \vec B \rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}$ | Same $\theta$ as above |
| Equal magnitudes | sum $= 2A\cos\dfrac{\theta}{2}$, difference $= 2A\sin\dfrac{\theta}{2}$ | Sum $= A$ when $\theta = 120^\circ$ |
| Components | $A_x = A\cos\theta$, $A_y = A\sin\theta$ | Check the quadrant when going back |
| Magnitude | $A = \sqrt{A_x^2 + A_y^2}$ | |
| Unit vector | $\hat A = \vec A / A$ | Magnitude 1, no unit |
| Scalar product | $\vec A \cdot \vec B = AB\cos\theta = A_xB_x + A_yB_y$ | Zero if perpendicular |
| Component of $\vec A$ along $\vec B$ | $\dfrac{\vec A \cdot \vec B}{B}$ | Negative if $\theta > 90^\circ$ |

- $\lvert \vec A + \vec B \rvert = \lvert \vec A - \vec B \rvert$ means $\vec A \perp \vec B$.

## 2. Position, velocity and acceleration in 2D

- Position $\vec r = x\,\hat i + y\,\hat j$; displacement $\Delta\vec r = \vec r_2 - \vec r_1$ (path-independent).
- Average velocity $\vec v_{\text{avg}} = \Delta\vec r/\Delta t$; average speed $=$ path length$/\Delta t \ge \lvert \vec v_{\text{avg}} \rvert$.
- $\vec v = \dfrac{dx}{dt}\,\hat i + \dfrac{dy}{dt}\,\hat j$ is **tangent to the path**; $\vec a = \dfrac{dv_x}{dt}\,\hat i + \dfrac{dv_y}{dt}\,\hat j$.
- Rate of change of speed (tangential acceleration): $a_t = \dfrac{dv}{dt} = \dfrac{\vec a \cdot \vec v}{v}$; normal part $a_n = \sqrt{a^2 - a_t^2}$ turns the velocity.
- Radius of curvature: $\rho = v^2/a_n$.

**Constant $\vec a$ only** (apply along $x$ and $y$ separately; they share only $t$):

$$\vec v = \vec u + \vec a\,t, \qquad \vec r = \vec r_0 + \vec u\,t + \tfrac12\vec a\,t^2, \qquad v^2 = u^2 + 2\,\vec a \cdot (\vec r - \vec r_0)$$

- Path: eliminate $t$; a straight line if $\vec u \parallel \vec a$, otherwise a parabola.
- Minimum speed occurs when $\vec v \perp \vec a$, at $t = -\vec u \cdot \vec a / a^2$ (if positive).
- Variable $\vec a$: integrate each component separately.

## 3. Projectile motion (no air resistance)

Launch speed $u$ at angle $\theta$ above the horizontal, origin at the launch point.

$$x = (u\cos\theta)\,t, \qquad y = (u\sin\theta)\,t - \tfrac12 gt^2, \qquad v_x = u\cos\theta, \qquad v_y = u\sin\theta - gt$$

| Level ground (lands at launch height) | Formula |
|---|---|
| Time of flight | $T = \dfrac{2u\sin\theta}{g}$ |
| Maximum height | $H = \dfrac{u^2\sin^2\theta}{2g}$ |
| Range | $R = \dfrac{u^2\sin 2\theta}{g}$ |
| Greatest range | $R_{\max} = \dfrac{u^2}{g}$ at $\theta = 45^\circ$, with $H = R_{\max}/4$ |
| Trajectory | $y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta} = x\tan\theta\left(1 - \dfrac{x}{R}\right)$ |

- Speed at height $y$: $v^2 = u^2 - 2gy$ (independent of $\theta$).
- At the top: velocity $u\cos\theta$ (horizontal), acceleration $g$ downward.
- Complementary angles $\theta$ and $90^\circ - \theta$: equal $R$; $T_1T_2 = 2R/g$; $H_1 + H_2 = u^2/(2g)$; $R = 4\sqrt{H_1H_2}$.
- $R = 4H\cot\theta$.
- **Horizontal launch from height $h$:** $t = \sqrt{2h/g}$, $x = u\sqrt{2h/g}$, landing speed $\sqrt{u^2 + 2gh}$, path $y = -gx^2/(2u^2)$.
- **Angled launch from height $h$:** solve $-h = (u\sin\theta)t - \tfrac12 gt^2$; take the positive root. The level-ground $T$ and $R$ do **not** apply.

## 4. Uniform circular motion

| Quantity | Formula | Notes |
|---|---|---|
| Angle | $\theta = s/r$ | Radians |
| Angular velocity | $\omega = \dfrac{2\pi}{T} = 2\pi\nu$ | From rpm: $\omega = 2\pi N/60$ |
| Speed | $v = \omega r$ | Tangent to the circle |
| Centripetal acceleration | $a_c = \dfrac{v^2}{r} = \omega^2 r = \dfrac{4\pi^2 r}{T^2}$ | Towards the centre: $\vec a = -\omega^2\vec r$ |
| Change in velocity over $\Delta\theta$ | $\lvert \Delta\vec v \rvert = 2v\sin\dfrac{\Delta\theta}{2}$ | $\sqrt{2}\,v$ for a quarter turn, $2v$ for a half turn |
| Average acceleration over an arc | $\dfrac{\lvert \Delta\vec v \rvert}{\Delta t}$, with $\Delta t = \dfrac{r\Delta\theta}{v}$ | Half circle: $\dfrac{2v^2}{\pi r}$; always $< v^2/r$ |

- Constant: speed, $\omega$, $\lvert \vec a \rvert$. Not constant: $\vec v$ and $\vec a$ (their directions rotate).

## 5. Relative velocity in two dimensions

- $\vec v_{AB} = \vec v_A - \vec v_B$ (velocity of $A$ as seen from $B$); $\vec v_{BA} = -\vec v_{AB}$; $\vec a_{AB} = \vec a_A - \vec a_B$.
- Ground velocity $=$ velocity relative to the medium (water, air) $+$ velocity of the medium.

**River** of width $d$, current $u$, boat speed $v$ relative to water, heading $\alpha$ upstream from straight across: $t = \dfrac{d}{v\cos\alpha}$, drift $= (u - v\sin\alpha)\,t$.

| Goal | Heading | Time | Drift |
|---|---|---|---|
| Shortest time | straight across | $d/v$ | $ud/v$ |
| Shortest path ($v > u$) | $\sin\alpha = u/v$ upstream | $d/\sqrt{v^2 - u^2}$ | $0$ |
| Least drift ($v < u$) | $\sin\alpha = v/u$ upstream | $d/(v\cos\alpha)$ | $d\sqrt{u^2 - v^2}/v$ |

**Rain:** $\vec v_{\text{rain, man}} = \vec v_{\text{rain}} - \vec v_{\text{man}}$. Vertical rain $v_r$ and man moving at $v_m$: rain appears at $\tan^{-1}(v_m/v_r)$ from the vertical, from the front; tilt the umbrella forward.

**Closest approach** (constant velocities), with $\vec r_0 = \vec r_B - \vec r_A = (x_0, y_0)$ and $\vec v = \vec v_B - \vec v_A$:

$$d_{\min} = \frac{\lvert x_0 v_y - y_0 v_x \rvert}{v}, \qquad t^* = -\frac{\vec r_0 \cdot \vec v}{v^2}$$

- If $t^* < 0$ the bodies are already separating. Collision when $\vec v$ is antiparallel to $\vec r_0$ (constant bearing).

## Which tool to use

| Situation | Use |
|---|---|
| Several displacements or forces to combine | Components (Section 1) |
| $\vec r(t)$ given | Differentiate each component (Section 2) |
| Constant acceleration not along an axis | Vector equations, axis by axis (Section 2) |
| Only gravity acts | Projectile equations; level-ground formulas only if it lands at launch height (Section 3) |
| Constant speed on a circle | $a = v^2/r$ towards the centre; $\lvert\Delta\vec v\rvert = 2v\sin(\Delta\theta/2)$ for arcs (Section 4) |
| Boats, aircraft, rain, two moving bodies | Relative velocity (Section 5) |
`;
