import { md } from "../../types";

export const formulaSheet = md`## Centre of Mass and System of Particles — Formula Sheet

**Conventions.** Positions, velocities and momenta are vectors: work one component at a time and keep signs. The centre of mass is a physical point; its coordinates depend on the origin you choose, but the point does not. In momentum problems, use velocities relative to the ground unless you deliberately change frame.

### 1. Centre of mass of discrete particles

| Quantity | Formula | Notes |
|---|---|---|
| Two particles | $\vec{r}_{\text{cm}} = \dfrac{m_1\vec{r}_1 + m_2\vec{r}_2}{m_1 + m_2}$ | Lies on the joining line, nearer the heavier mass |
| Inverse-ratio rule | $m_1r_1 = m_2r_2$ | $r_1 = \dfrac{m_2d}{m_1 + m_2}$, $r_2 = \dfrac{m_1d}{m_1 + m_2}$ |
| Many particles | $x_{\text{cm}} = \dfrac{\sum m_ix_i}{\sum m_i}$ | Same for $y$ and $z$ |
| Shift of the centre of mass | $\Delta\vec{r}_{\text{cm}} = \dfrac{\sum m_i\,\Delta\vec{r}_i}{\sum m_i}$ | Fixed if $\sum m_i\,\Delta\vec{r}_i = 0$ |

- Any group of particles may be replaced by its total mass at its own centre of mass.
- Equal masses at the vertices of a regular polygon: the geometric centre.

### 2. Centre of mass of rigid bodies

$$\vec{r}_{\text{cm}} = \frac{1}{M}\int \vec{r}\,dm, \qquad dm = \lambda\,dx = \sigma\,dA = \rho\,dV$$

| Uniform body | Centre of mass (along the symmetry axis) |
|---|---|
| Rod of length $L$ | midpoint |
| Arc of radius $R$, angle $2\alpha$ | $\dfrac{R\sin\alpha}{\alpha}$ from the centre |
| Semicircular ring | $\dfrac{2R}{\pi}$ from the centre |
| Quarter ring | $\dfrac{2\sqrt{2}R}{\pi}$ from the centre, on the bisector |
| Sector of angle $2\alpha$ | $\dfrac{2R\sin\alpha}{3\alpha}$ from the centre |
| Semicircular disc | $\dfrac{4R}{3\pi}$ from the centre |
| Triangular plate | centroid, $h/3$ above the base |
| Solid hemisphere | $\dfrac{3R}{8}$ from the flat face |
| Hollow hemisphere | $\dfrac{R}{2}$ from the open face |
| Solid cone, height $h$ | $\dfrac{h}{4}$ above the base |
| Hollow cone (curved surface) | $\dfrac{h}{3}$ above the base |

- **Cavity (negative mass):** $x_{\text{cm}} = \dfrac{M_1x_1 - M_2x_2}{M_1 - M_2}$; the centre of mass moves away from the hole. Divide by the **remaining** mass.
- Uniform material: mass $\propto$ length, area or volume.
- **Non-uniform rod:** $x_{\text{cm}} = \dfrac{\int x\lambda\,dx}{\int\lambda\,dx}$; for $\lambda \propto x^n$ from $x = 0$, $x_{\text{cm}} = \dfrac{n + 1}{n + 2}L$.

### 3. Motion of the centre of mass

$$\vec{v}_{\text{cm}} = \frac{\sum m_i\vec{v}_i}{M}, \qquad \vec{a}_{\text{cm}} = \frac{\sum m_i\vec{a}_i}{M}, \qquad \vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}$$

- Internal forces cancel in pairs; they cannot accelerate the centre of mass.
- $\vec{F}_{\text{ext}} = 0$ (or zero along one direction): $v_{\text{cm}}$ constant (along that direction).
- Starting from rest with no external force: $\sum m_i\,\Delta\vec{r}_i = 0$ (ground-frame displacements).
- Person of mass $m$ walks length $L$ on a boat of mass $M$: boat moves $\dfrac{mL}{M + m}$ the other way.
- Bodies attracting each other from rest meet at their centre of mass.
- Exploding projectile: the centre of mass stays on the original parabola until a fragment lands. Fragments landing together: $\sum m_ix_i = M \times$(original range).

### 4. Linear momentum of a system

| Quantity | Formula | Notes |
|---|---|---|
| Total momentum | $\vec{P} = \sum m_i\vec{v}_i = M\vec{v}_{\text{cm}}$ | |
| Second law for a system | $\dfrac{d\vec{P}}{dt} = \vec{F}_{\text{ext}}$ | Conservation when $\vec{F}_{\text{ext}} = 0$, component-wise |
| Impulse | $\vec{J} = \displaystyle\int\vec{F}\,dt = \Delta\vec{p}$ | Unit N s; area under the $F$–$t$ graph |
| Average force | $F_{\text{avg}} = \dfrac{\Delta p}{\Delta t}$ | Rebound: $\lvert\Delta p\rvert = m(v_1 + v_2)$ |
| Recoil | $MV = mv$ | $\dfrac{K_{\text{bullet}}}{K_{\text{gun}}} = \dfrac{M}{m}$ |
| Two fragments from rest | $\dfrac{K_1}{K_2} = \dfrac{m_2}{m_1}$ | Equal and opposite momenta |
| Machine gun ($n$ bullets per second) | $F = nmv$ | Force to hold the gun |
| Conveyor belt | $F = v\,\dfrac{dm}{dt}$, $P = v^2\dfrac{dm}{dt}$ | Half of $P$ is dissipated |
| Rocket thrust | $F = u\left\lvert\dfrac{dm}{dt}\right\rvert$ | $u$ relative to the rocket |
| Rocket in free space | $v = u\ln\dfrac{m_0}{m}$ | From rest |

- Three fragments from rest: momenta form a closed triangle, so the velocities are coplanar.
- Velocity $u$ relative to a body that moves at $V$ (just after separation) is $V + u$ in the ground frame.
- Sand leaking vertically (relative to the cart) from a cart on a smooth track: the cart's speed is unchanged.
- During a short impact, finite external forces such as gravity can be neglected.

### Which tool to use

| Situation | Use |
|---|---|
| Locate the balance point of particles or a body | Section 1 or 2 |
| A hole or a removed piece | Negative-mass formula |
| Parts move but nothing external pushes | $\sum m_i\Delta x_i = 0$ or momentum conservation |
| Projectile bursts in flight | Centre of mass keeps the original trajectory |
| Speed given relative to a moving body | Convert to ground frame, then conserve momentum |
| Large force over a short time | Impulse $= \Delta p$ |
| Mass added or ejected continuously | $F = v_{\text{rel}}\,dm/dt$ |
`;
