import { md } from "../../types";

export const formulaSheet = md`## Work, Energy and Power — Formula Sheet

**Conventions.** Work and power are scalars with signs: positive when a force feeds energy into a body, negative when it takes energy out. Kinetic energy is never negative; potential energy is defined up to a constant, so only changes matter. Use SI units throughout ($1\ \text{J} = 1\ \text{N m}$, $1\ \text{W} = 1\ \text{J/s}$) and the value of $g$ stated in the problem.

### 1. Work by constant and variable forces

| Quantity | Formula | Conditions and notes |
|---|---|---|
| Constant force | $W = \vec{F}\cdot\vec{d} = Fd\cos\theta$ | $\theta$ is the angle between force and displacement |
| Component form | $W = F_x\Delta x + F_y\Delta y + F_z\Delta z$ | Path does not matter for a constant force |
| Variable force (1D) | $W = \displaystyle\int_{x_1}^{x_2} F\,dx$ | Signed area under the $F$–$x$ graph; area below the axis is negative |
| Variable force (path) | $W = \displaystyle\int (F_x\,dx + F_y\,dy + F_z\,dz)$ | Evaluate along the actual path; on $y = f(x)$ put $dy = f'(x)\,dx$ |
| Gravity | $W_g = -mg\,\Delta h$ | Any path; $\Delta h$ is the rise |
| Kinetic friction | $W_f = -f\,s$ | $s$ = path length |

- Zero work: force perpendicular to the velocity (normal force on a fixed surface, centripetal tension), or no displacement.
- Units: $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$, $1\ \text{erg} = 10^{-7}\ \text{J}$.

### 2. Kinetic and potential energy

- $K = \tfrac12 mv^2 = \dfrac{p^2}{2m}$, $\ p = \sqrt{2mK}$. Equal $p$: $K \propto 1/m$. Equal $K$: $p \propto \sqrt{m}$. $p \to np$ gives $K \to n^2K$.
- $\Delta U = -W_{\text{conservative}}$; near the Earth $\Delta U = mg\,\Delta h$ (height $\ll$ Earth's radius).
- Extended body: $U = Mg\,h_{\text{cm}}$. Chain with length $l$ (mass $m'$) hanging over a table edge: work to pull it up $= m'gl/2$. Liquid column of height $h$: $U = \tfrac12\rho Agh^2$ about its base.

### 3. Work-energy theorem

$$W_{\text{net}} = K_f - K_i$$

- Valid for any forces on a particle; include the work of every force.
- Sliding to rest on a rough level floor: $d = \dfrac{u^2}{2\mu g}$.
- Average resistive force over distance $d$: $F = \dfrac{\Delta K}{d}$.
- Under a variable force, the speed is maximum where $F_{\text{net}} = 0$.

### 4. Power

| Quantity | Formula | Notes |
|---|---|---|
| Average power | $P_{\text{avg}} = W/\Delta t$ | |
| Instantaneous power | $P = \vec{F}\cdot\vec{v} = Fv\cos\theta$ | Zero when $\vec{F} \perp \vec{v}$ |
| Top speed of a vehicle | $v_{\max} = \dfrac{P}{f + mg\sin\theta}$ | $\theta = 0$ on a level road |
| Pump | $P = \dfrac{dm}{dt}\left(gh + \tfrac12 v^2\right)$ | Include the outlet kinetic energy |
| Water jet | $P = \tfrac12\rho Av^3$ | Mass flow rate $\rho Av$ |
| Efficiency | $\eta = P_{\text{out}}/P_{\text{in}}$ | $P_{\text{in}} = P_{\text{out}}/\eta$ |

- Constant power from rest, no resistance: $v = \sqrt{2Pt/m} \propto t^{1/2}$, $x \propto t^{3/2}$, $v^3 = 3Px/m$.
- Gravity on a body falling from rest: $P = mg^2t$. $1\ \text{hp} = 746\ \text{W}$.

### 5. Potential energy of a spring

- Hooke's law $F = -kx$, with $x$ from the natural length.
- $U = \tfrac12 kx^2 = \dfrac{F^2}{2k}$ (positive for stretch and compression).
- Work by the spring from $x_1$ to $x_2$: $\tfrac12 k(x_1^2 - x_2^2)$. Never $\tfrac12 k(x_2 - x_1)^2$.
- Block of speed $v$ into a spring (smooth): $x_{\max} = v\sqrt{m/k}$. Mass released at natural length on a vertical spring: $x_{\max} = 2mg/k$ (twice the equilibrium value).
- Parallel: $k_1 + k_2$. Series: $\dfrac{k_1k_2}{k_1 + k_2}$. Cut spring: $kL$ is constant.

### 6. Conservative and non-conservative forces

- Conservative: $\oint \vec{F}\cdot d\vec{r} = 0$; work independent of path (gravity, spring, electrostatic). Non-conservative: friction, drag.
- $F = -\dfrac{dU}{dx}$; in 3D $F_x = -\dfrac{\partial U}{\partial x}$, $F_y = -\dfrac{\partial U}{\partial y}$, $F_z = -\dfrac{\partial U}{\partial z}$.
- Equilibrium where $dU/dx = 0$: minimum ($U'' > 0$) stable, maximum ($U'' < 0$) unstable, flat neutral.
- Motion confined to $U(x) \le E$; turning points where $U(x) = E$.

### 7. Conservation of mechanical energy

$$K_i + U_i + W_{nc} = K_f + U_f$$

- $W_{nc} = 0$ (only conservative forces do work) gives $K + U = \text{constant}$.
- Vertical drop $h$, any smooth path: $v = \sqrt{u^2 + 2gh}$.
- Pendulum from $\theta_0$: $v_{\text{bottom}} = \sqrt{2gL(1 - \cos\theta_0)}$.
- Block dropped from height $h$ onto a vertical spring: $mg(h + x) = \tfrac12 kx^2$.
- Chain of length $L$ with $l$ hanging, released on a smooth table: $v = \sqrt{g(L^2 - l^2)/L}$.

### 8. Motion in a vertical circle ($\theta$ from the lowest point, $u$ = speed at the bottom)

| Result | Formula |
|---|---|
| Speed at angle $\theta$ | $v^2 = u^2 - 2gr(1 - \cos\theta)$ |
| Tension | $T = \dfrac{mv^2}{r} + mg\cos\theta$ |
| Tension difference | $T_{\text{bottom}} - T_{\text{top}} = 6mg$ |
| String: complete circle | $u \ge \sqrt{5gr}$, $v_{\text{top}} \ge \sqrt{gr}$ |
| Rod or tube: complete circle | $u \ge \sqrt{4gr}$ |
| String slackens ($2gr < u^2 < 5gr$) | $h = \dfrac{u^2 + gr}{3g}$, $\cos\theta = \dfrac{2gr - u^2}{3gr}$ |
| Oscillates | $u^2 \le 2gr$ |

- Loop-the-loop from rest on a smooth track: release height at least $2.5R$.
- Particle sliding from the top of a smooth sphere leaves at $\cos\theta = 2/3$ ($\theta$ from the vertical).

### 9. Collisions

- Momentum is always conserved (negligible external impulse); kinetic energy only if elastic.
- $e = \dfrac{v_2 - v_1}{u_1 - u_2}$ (signed, along the line of impact). $e = 1$ elastic; $e = 0$ perfectly inelastic.
- $v_1 = \dfrac{(m_1 - em_2)u_1 + (1 + e)m_2u_2}{m_1 + m_2}$, $\ v_2 = \dfrac{(m_2 - em_1)u_2 + (1 + e)m_1u_1}{m_1 + m_2}$.
- Elastic, $u_2 = 0$: $v_1 = \dfrac{m_1 - m_2}{m_1 + m_2}u_1$, $v_2 = \dfrac{2m_1}{m_1 + m_2}u_1$. Equal masses exchange velocities.
- KE lost: $\tfrac12\dfrac{m_1m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2$.
- Bouncing: rebound height $e^2h$; total distance $h\dfrac{1 + e^2}{1 - e^2}$.
- Ballistic pendulum: $v = \dfrac{m + M}{m}\sqrt{2gh}$ (momentum for the impact, energy for the swing).
- 2D: conserve $p_x$, $p_y$. Smooth spheres: tangential components unchanged; 1D rules along the line of centres. Elastic, equal masses, one at rest, glancing: final velocities at $90^\circ$.

### Which tool to use

| Situation | Use |
|---|---|
| Speed after a known path, no friction | Conservation of mechanical energy |
| Friction or applied force does work | $W_{nc} = \Delta K + \Delta U$ |
| Force depends on position | $W = \int F\,dx$ and the work-energy theorem |
| Rate of doing work, vehicles, pumps | $P = Fv$ |
| Short impact between bodies | Momentum (always) and $e$ (along the line of impact) |
| Circular motion in a vertical plane | Energy for the speed plus the radial equation for the tension |
`;
