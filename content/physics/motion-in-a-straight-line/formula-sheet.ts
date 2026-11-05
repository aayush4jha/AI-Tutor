import { md } from "../../types";

export const formulaSheet = md`## Motion in a Straight Line — Formula Sheet

**Sign convention.** Fix an origin and a positive direction once per problem and never change them. Position $x$, displacement $\Delta x$, velocity $v$, acceleration $a$ and $g$ all carry signs. Speed and path length are never negative.

### 1. Position, path length and displacement

| Quantity | Formula | Remember |
|---|---|---|
| Displacement | $\Delta x = x_f - x_i$ | Signed; independent of the origin |
| Path length | $s = \sum_k \lvert \Delta x_k \rvert$ | Split the motion at every reversal |
| Key inequality | $\lvert \Delta x \rvert \le s$ | Equality only if the motion never reverses |

### 2. Speed and velocity

- Average velocity $\bar v = \dfrac{\Delta x}{\Delta t}$; average speed $= \dfrac{s}{\Delta t}$; always average speed $\ge |\bar v|$.
- Instantaneous velocity $v = \dfrac{dx}{dt}$ (slope of the $x$–$t$ graph); instantaneous speed $= |v|$.
- Equal **distances** at speeds $v_1$ and $v_2$: $\bar v = \dfrac{2 v_1 v_2}{v_1 + v_2}$ (harmonic mean).
- Equal **time intervals** at speeds $v_1$ and $v_2$: $\bar v = \dfrac{v_1 + v_2}{2}$ (arithmetic mean).
- General rule: $\bar v = \dfrac{\text{total distance}}{\text{total time}}$ — never average the speeds blindly.

### 3. Acceleration

- Average acceleration $\bar a = \dfrac{\Delta v}{\Delta t}$; instantaneous $a = \dfrac{dv}{dt} = \dfrac{d^2 x}{dt^2}$.
- **Speeding up** when $v$ and $a$ have the same sign; **slowing down** when they have opposite signs. The sign of $a$ alone tells you nothing about speeding up.
- Units: $\text{m/s}^2$. Convert km/h to m/s by multiplying by $\dfrac{5}{18}$.

### 4. Uniformly accelerated motion (constant $a$ only)

| Equation | Quantity it does not contain |
|---|---|
| $v = u + at$ | $s$ |
| $s = ut + \tfrac{1}{2}at^2$ | $v$ |
| $v^2 = u^2 + 2as$ | $t$ |
| $s = \tfrac{1}{2}(u + v)\,t$ | $a$ |
| $s = vt - \tfrac{1}{2}at^2$ | $u$ |

Here $s$ is the **displacement**, not the path length.

- Displacement in the $n$th second: $s_n = u + \dfrac{a}{2}(2n - 1)$.
- Starting from rest, displacements in successive equal intervals are in the ratio $1 : 3 : 5 : 7 : \dots$
- Velocity at the midpoint of a stretch: $v_{\text{mid}} = \sqrt{\dfrac{u^2 + v^2}{2}}$; velocity at the mid-instant: $\dfrac{u + v}{2}$.
- Braking distance under deceleration of magnitude $a$: $d = \dfrac{u^2}{2a}$, so $d \propto u^2$. Add the reaction distance $u\,t_{\text{reaction}}$ for the total stopping distance.

### 5. Motion graphs

| Graph | Slope gives | Area under the curve gives |
|---|---|---|
| $x$–$t$ | velocity $v$ | — (no physical meaning) |
| $v$–$t$ | acceleration $a$ | displacement $\Delta x$ (area below the axis counts negative) |
| $a$–$t$ | rate of change of acceleration | change in velocity $\Delta v$ |

- Path length from a $v$–$t$ graph = total area, counting regions below the time axis as **positive**.
- The particle reverses direction where the $v$–$t$ graph crosses the time axis, i.e. where the $x$–$t$ graph has a turning point.
- $x$–$t$ graph: straight line means $a = 0$; concave up means $a > 0$; concave down means $a < 0$.
- A physical $x$–$t$ graph is never vertical and never has a sharp corner (velocity cannot change instantly).

### 6. Motion under gravity (air resistance neglected)

Take upward as positive, so $a = -g$. Use the value of $g$ stated in the problem ($9.8$ or $10\ \text{m/s}^2$).

| Body thrown straight up with speed $u$ | Result |
|---|---|
| Maximum height | $H = \dfrac{u^2}{2g}$ |
| Time to reach the top | $t_{\text{up}} = \dfrac{u}{g}$ |
| Time of flight back to the launch level | $T = \dfrac{2u}{g}$ |
| Speed on returning to the launch level | $u$, directed downward |
| The two instants at height $h$ above launch | $t_1 + t_2 = \dfrac{2u}{g}$, $t_1 t_2 = \dfrac{2h}{g}$, $t_2 - t_1 = \dfrac{2\sqrt{u^2 - 2gh}}{g}$ |

- Dropped from rest through height $h$: $t = \sqrt{\dfrac{2h}{g}}$, $v = \sqrt{2gh}$.
- Distance fallen in the $n$th second from rest: $\dfrac{g}{2}(2n - 1)$.
- Launched from a height: write $y(t) = y_0 + ut - \tfrac{1}{2}gt^2$ with a single origin, solve the quadratic and reject the negative root.

### 7. Relative velocity in one dimension

- Velocity of $A$ relative to $B$: $v_{AB} = v_A - v_B$; also $v_{BA} = -v_{AB}$ and $a_{AB} = a_A - a_B$.
- Moving in the same direction: relative speed $= |v_A - v_B|$. Moving in opposite directions: relative speed $= |v_A| + |v_B|$.
- Time for two trains of lengths $L_1$ and $L_2$ to cross: $t = \dfrac{L_1 + L_2}{v_{\text{rel}}}$.
- Two bodies in free fall have $a_{AB} = 0$, so their relative motion is uniform: the gap between them changes at a constant rate.
- With constant relative acceleration, apply the equations of Section 4 to relative quantities.

### 8. Non-uniform acceleration (calculus methods)

| Given | Method |
|---|---|
| $x(t)$ | $v = \dfrac{dx}{dt}$, $a = \dfrac{dv}{dt}$ |
| $a(t)$ | $v = u + \displaystyle\int_0^t a\,dt$, then $x = x_0 + \displaystyle\int_0^t v\,dt$ |
| $a(v)$ | $dt = \dfrac{dv}{a(v)}$ for time; $dx = \dfrac{v\,dv}{a(v)}$ for distance |
| $a(x)$ | $a = v\dfrac{dv}{dx}$, so $\displaystyle\int v\,dv = \int a(x)\,dx$ |

- Path length $= \displaystyle\int_{t_1}^{t_2} |v|\,dt$: find where $v = 0$ and split the integral there.
- The constant-acceleration equations of Section 4 are **wrong** when $a$ varies.

### When to use which equation

| Situation | Use |
|---|---|
| $u$, $a$, $t$ known; need $v$ | $v = u + at$ |
| Time neither given nor asked | $v^2 = u^2 + 2as$ |
| Acceleration neither given nor asked | $s = \tfrac{1}{2}(u + v)\,t$ |
| Distance in one particular second | $s_n = u + \dfrac{a}{2}(2n - 1)$ |
| Acceleration depends on $t$, $v$ or $x$ | Calculus (Section 8) |
| Two moving bodies, meeting or overtaking | Relative motion (Section 7) |
| A graph is given | Slope and area rules (Section 5) |
`;
