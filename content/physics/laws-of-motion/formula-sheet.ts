import { md } from "../../types";

export const formulaSheet = md`**Laws of Motion — Formula Sheet.** Use SI units throughout. Take $g = 9.8\ \text{m/s}^2$ or $10\ \text{m/s}^2$ as the problem states. Fix a positive direction (or axes) for each body before writing any equation, and draw a free-body diagram with **real forces only** (in an inertial frame).

## 1. Force, inertia and Newton's first law

- Net force: $\vec F_{\text{net}} = \sum_i \vec F_i$, added as vectors (by components). Unit: $1\ \text{N} = 1\ \text{kg m/s}^2$.
- Weight: $W = mg$, vertically downward. Mass (kg) measures inertia; weight (N) is a force.
- **First law:** $\vec F_{\text{net}} = 0 \iff \vec v = \text{constant}$ (in an inertial frame). Rest is the case $\vec v = 0$.
- Constant velocity $\Rightarrow$ $\sum F_x = 0$, $\sum F_y = 0$: lift at steady speed $T = mg$; terminal speed: drag $= mg$; steady car: driving force $=$ resistance.
- Motion along a curve, even at constant speed, is **not** constant velocity.

## 2. Momentum and Newton's second law

| Quantity | Formula | Notes |
|---|---|---|
| Linear momentum | $\vec p = m\vec v$ | vector, $\text{kg m/s}$ |
| Second law | $\vec F_{\text{net}} = \dfrac{d\vec p}{dt}$ | general form |
| Constant mass | $\vec F_{\text{net}} = m\vec a$ | apply along each axis |
| Mass added at rate $dm/dt$ at speed $v$ | $F = v\,\dfrac{dm}{dt}$ | e.g. conveyor belt |

- **Lift** (up positive, acceleration $a$): scale reading $N = m(g + a)$. Up-accelerating: $N > mg$; down-accelerating: $N < mg$; free fall: $N = 0$.
- **Atwood machine** ($m_1 > m_2$): $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$, $T = \dfrac{2m_1m_2g}{m_1 + m_2}$; pulley support force $2T$.
- **Block $m_1$ on a smooth table, hanging $m_2$:** $a = \dfrac{m_2g}{m_1 + m_2}$, $T = \dfrac{m_1m_2g}{m_1 + m_2}$.
- **Block $m_1$ on a smooth incline $\theta$, hanging $m_2$:** $a = \dfrac{(m_2 - m_1\sin\theta)g}{m_1 + m_2}$.
- Ideal string: same tension throughout; connected bodies share the magnitude of acceleration.

## 3. Impulse

- Impulse: $\vec J = \displaystyle\int \vec F\,dt$ $=$ area under the $F$–$t$ graph; constant force: $\vec J = \vec F\,\Delta t$. Unit $\text{N s} = \text{kg m/s}$.
- **Impulse–momentum theorem:** $\vec J_{\text{net}} = \Delta\vec p = m\vec v - m\vec u$.
- Average force: $\vec F_{\text{avg}} = \Delta \vec p / \Delta t$. Same $\Delta p$, longer $\Delta t$ $\Rightarrow$ smaller force (catching, cushions, airbags).

| Case | $\lvert\Delta \vec p\rvert$ |
|---|---|
| Stopped from speed $v$ | $mv$ |
| Straight rebound, same speed | $2mv$ |
| Straight rebound, speed $v \to v'$ | $m(v + v')$ |
| Smooth wall, angle $\theta$ to the normal, same speed | $2mv\cos\theta$ (along the normal) |

- Bounce on a floor with contact time $\Delta t$: $N_{\text{avg}} = \dfrac{m(v_1 + v_2)}{\Delta t} + mg$, with $v = \sqrt{2gh}$ for each height.
- Gun firing $n$ bullets per second (mass $m$, speed $v$): average force $nmv$.

## 4. Newton's third law

- $\vec F_{AB} = -\vec F_{BA}$: equal magnitude, opposite direction, same line, same type, **different bodies**, simultaneous.
- Partner of "force on X by Y" is "force on Y by X". Weight and normal force on a resting body are **not** a pair.
- System of bodies moving together: internal forces cancel, $\vec F_{\text{ext}} = M\vec a$.
- Blocks in contact on a smooth floor, $F$ on the first: contact force $=$ (mass ahead of the contact) $\times \dfrac{F}{M}$.
- Rope of mass $m_r$ pulling block $M$ with force $F$: tension falls from $F$ at the pulled end to $\dfrac{MF}{M + m_r}$ at the block.
- Person (mass $m$) on a platform (mass $M$) hauling a rope over a fixed pulley: $2T - (M + m)g = (M + m)a$.

## 5. Conservation of linear momentum

- $\vec F_{\text{ext}} = \dfrac{d\vec P}{dt}$; if $\vec F_{\text{ext}} = 0$, $\vec P = \sum m_i\vec v_i$ is constant. Holds per component.
- Short collisions and explosions: external impulses are negligible, so $\vec P$ is conserved across the event.
- Recoil: $V = -\dfrac{mv}{M}$. Explosion from rest into two: $m_1v_1 = m_2v_2$, $\dfrac{K_1}{K_2} = \dfrac{m_2}{m_1}$.
- Bodies sticking together: $\vec v = \dfrac{m_1\vec u_1 + m_2\vec u_2}{m_1 + m_2}$; kinetic energy is lost. Target at rest: $\dfrac{K_{\text{after}}}{K_{\text{before}}} = \dfrac{m_1}{m_1 + m_2}$.
- Person $m$ walking the length $L$ of a boat $M$ (no water drag): boat moves $\dfrac{mL}{m + M}$ backward.
- Kinetic energy increases in explosions and decreases in sticking collisions; momentum is conserved in both. Convert relative velocities to the ground frame first.

## 6. Equilibrium of concurrent forces

- $\sum \vec F = 0 \iff \sum F_x = 0,\ \sum F_y = 0$.
- Three forces in equilibrium: coplanar, closed triangle, and $|F_1 - F_2| \le F_3 \le F_1 + F_2$.
- **Lami's theorem:** $\dfrac{F_1}{\sin\alpha} = \dfrac{F_2}{\sin\beta} = \dfrac{F_3}{\sin\gamma}$, where $\alpha$ is the angle between $F_2$ and $F_3$, etc.

| Set-up | Result |
|---|---|
| Bob pulled aside by horizontal $F$ (string at $\theta$ to vertical) | $F = mg\tan\theta$, $T = mg/\cos\theta$ |
| Ball against a smooth wall (string at $\theta$ to wall) | $N = mg\tan\theta$, $T = mg/\cos\theta$ |
| Smooth incline, horizontal holding force | $F = mg\tan\theta$, $N = mg/\cos\theta$ |
| Smooth incline, holding force along the incline | $F = mg\sin\theta$, $N = mg\cos\theta$ |

## 7. Inertial and accelerated frames (JEE Advanced)

- Inertial frame: first law holds; frames moving at constant velocity relative to it are also inertial.
- In a frame with acceleration $\vec a_0$: add the **pseudo force** $-m\vec a_0$ (opposite to $\vec a_0$, no reaction partner). Then $\sum \vec F_{\text{real}} - m\vec a_0 = m\vec a_{\text{rel}}$.
- Effective gravity: $\vec g_{\text{eff}} = \vec g - \vec a_0$. Lift up: $g + a_0$; lift down: $g - a_0$; free fall: $0$.
- Bob in a vehicle with horizontal $a_0$: $\tan\theta = a_0/g$ (tilted opposite to $\vec a_0$), $T = m\sqrt{g^2 + a_0^2}$.
- Block at rest on a smooth wedge of angle $\theta$: $a_0 = g\tan\theta$, $N = mg/\cos\theta$.
- Never use a pseudo force in the ground frame.

## 8. Static and kinetic friction

- Static: $0 \le f_s \le \mu_s N$, self-adjusting. Kinetic: $f_k = \mu_k N$, usually $\mu_k < \mu_s$.
- Friction opposes **relative** motion (or its tendency); independent of apparent area; $f_k$ nearly independent of speed.
- Find $N$ from the perpendicular equation: pull at $\theta$ above horizontal gives $N = mg - F\sin\theta$.
- Angle of friction and angle of repose: $\tan\lambda = \tan\theta_r = \mu_s$. Constant-speed slide down: $\tan\theta = \mu_k$.
- Rough incline: down $a = g(\sin\theta - \mu_k\cos\theta)$; up, deceleration $g(\sin\theta + \mu_k\cos\theta)$.
- Least pull on a level floor: $F_{\min} = \dfrac{\mu mg}{\sqrt{1 + \mu^2}}$ at $\tan\theta = \mu$.
- Stacked $m_1$ on $m_2$ (smooth floor): force on the lower block, together while $F \le (m_1 + m_2)\mu_s g$; force on the upper block, together while $F \le \mu_s m_1g\,\dfrac{m_1 + m_2}{m_2}$.
- **Method:** assume no slip, find the friction needed, compare with $\mu_s N$; if exceeded, use $\mu_k N$.

## 9. Rolling friction (JEE Main)

- Caused by deformation: the normal force acts a distance $d$ ahead of the point below the axle.
- $f_r = \mu_r N$, with $\mu_r = \dfrac{d}{R}$ for a wheel of radius $R$ (larger wheels roll more easily).
- Usual order for the same surfaces and load: $f_r \ll f_k < f_{s,\max}$; $\mu_r \approx 0.001$ (steel on rail) to $0.02$ (tyre on road).
- Coasting on a level road (light wheels, no drag): deceleration $\mu_r g$, stopping distance $\dfrac{u^2}{2\mu_r g}$.

## 10. Centripetal force; level and banked roads

- Net inward force for uniform circular motion: $F_c = \dfrac{mv^2}{r} = m\omega^2 r$, supplied by real forces.
- Conical pendulum (length $L$, angle $\theta$ to the vertical): $T\cos\theta = mg$, $T = m\omega^2 L$, period $2\pi\sqrt{\dfrac{L\cos\theta}{g}}$.
- Level road: $v_{\max} = \sqrt{\mu_s rg}$, independent of mass.
- Banked road, no friction: $\tan\theta = \dfrac{v_0^2}{rg}$, $N = \dfrac{mg}{\cos\theta}$.
- Banked road with friction:

$$v_{\max}^2 = rg\,\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}, \qquad v_{\min}^2 = rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}.$$

- Friction acts down the slope above $v_0$, up the slope below $v_0$; $v_{\min} = 0$ if $\mu_s \ge \tan\theta$.
- Convert km/h to m/s by multiplying by $\dfrac{5}{18}$.

## Useful values

$\sin30^\circ = 0.5$, $\cos30^\circ = \tfrac{\sqrt3}{2} \approx 0.866$, $\tan30^\circ = \tfrac{1}{\sqrt3} \approx 0.577$; $\sin37^\circ \approx 0.6$, $\cos37^\circ \approx 0.8$, $\tan37^\circ \approx 0.75$; $\sin53^\circ \approx 0.8$, $\cos53^\circ \approx 0.6$.
`;
