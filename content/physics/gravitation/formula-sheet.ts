import { md } from "../../types";

export const formulaSheet = md`## Gravitation — Formula Sheet

**Constants and Earth data (JEE values).** $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$; $g = 9.8\ \text{m/s}^2$ (or $10\ \text{m/s}^2$ if the problem says so); $R_E = 6400\ \text{km} = 6.4 \times 10^6\ \text{m}$; $M_E \approx 6.0 \times 10^{24}\ \text{kg}$; $GM_E = gR_E^2 \approx 4.0 \times 10^{14}\ \text{m}^3/\text{s}^2$. Sidereal day $\approx 86\,164\ \text{s}$ (23 h 56 min); many problems use $24\ \text{h}$.

**Sign convention.** Potential and potential energy are zero at infinity, so they are negative everywhere else. The field points towards decreasing potential. $r$ is always measured from the **centre** of a spherical body; height $h = r - R$.

## 1. Universal law of gravitation

| Quantity | Formula | Remember |
|---|---|---|
| Force between point masses | $F = \dfrac{Gm_1m_2}{r^2}$ | Attractive, along the line joining them |
| Vector form (force on $m_2$) | $\vec{F}_{12} = -\dfrac{Gm_1m_2}{r^3}\,\vec{r}_{12}$ | $\vec{r}_{12}$ points from $m_1$ to $m_2$; $\vec{F}_{21} = -\vec{F}_{12}$ |
| Dimensions of $G$ | $[\text{M}^{-1}\text{L}^3\text{T}^{-2}]$ | $G$ is universal; $g$ is local |
| Superposition | $\vec{F} = \sum_i \vec{F}_i$ | Add as vectors, each with its own distance |
| Neutral point between $m_1$, $m_2$ ($d$ apart) | $x = \dfrac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}\,d$ from $m_1$ | Nearer the smaller mass |

- Shell theorem: a uniform shell attracts an outside particle as a point mass at its centre and exerts zero force inside. A uniform sphere acts as a point mass for outside points.
- Three equal masses, equilateral triangle of side $a$: force on each $= \sqrt3\,Gm^2/a^2$. Square of side $a$: $\left(\sqrt2 + \tfrac12\right)Gm^2/a^2$.
- Sphere with a cavity: (full sphere) $-$ (filled cavity); a cavity of radius $R/2$ in a uniform sphere has mass $M/8$.

## 2. Acceleration due to gravity

| Situation | Formula | Valid when |
|---|---|---|
| Surface | $g = \dfrac{GM}{R^2} = \dfrac43\pi G\rho R$ | Spherically symmetric planet |
| Height $h$ (exact) | $g_h = g\left(\dfrac{R}{R + h}\right)^2$ | Any height |
| Height $h$ (approximate) | $g_h \approx g\left(1 - \dfrac{2h}{R}\right)$ | Only $h \ll R$ |
| Depth $d$ | $g_d = g\left(1 - \dfrac{d}{R}\right)$ | Uniform density; exact |
| Latitude $\lambda$, with rotation | $g' \approx g - \omega^2R\cos^2\lambda$ | First order in $\omega^2$ |
| Equator, with rotation | $g' = g - \omega^2R$ | Exact for a sphere |

- $g$ is maximum at the surface; $g = 0$ at the centre; $g \propto r$ inside, $g \propto 1/r^2$ outside.
- Same small change in $g$: depth $d = 2h$ matches height $h$.
- Earth's rotation: $\omega = 7.27 \times 10^{-5}\ \text{rad/s}$ (24 h); $\omega^2R \approx 0.034\ \text{m/s}^2$. No reduction at the poles.
- Apparent weight zero at the equator if $\omega = \sqrt{g/R}$ (day of about $84.6\ \text{min}$).
- Mass of the Earth: $M = gR^2/G$.

## 3. Kepler's laws

| Law | Statement or formula | Remember |
|---|---|---|
| Orbits | Ellipse with the Sun at one focus | $r_p = a(1 - e)$, $r_a = a(1 + e)$, $a = \tfrac12(r_p + r_a)$ |
| Areas | $\dfrac{dA}{dt} = \dfrac{L}{2m} = \text{constant}$ | Conservation of angular momentum (central force) |
| Periods | $T^2 = \dfrac{4\pi^2}{GM}a^3$ | Use the semi-major axis; independent of the orbiting mass ($m \ll M$) |

- At perihelion and aphelion: $v_p r_p = v_a r_a$; angular speeds $\omega_p/\omega_a = (r_a/r_p)^2$.
- Same central body: $T_1/T_2 = (a_1/a_2)^{3/2}$. Sun's planets in years and AU: $T^2 = a^3$.
- Speeds in an ellipse: $v_p = \sqrt{\dfrac{2GMr_a}{r_p(r_p + r_a)}}$, $v_a = \sqrt{\dfrac{2GMr_p}{r_a(r_p + r_a)}}$; total energy $E = -\dfrac{GMm}{2a}$.
- Mass of a central body: $M = \dfrac{4\pi^2 r^3}{GT^2}$.

## 4. Gravitational field and potential

- Field $\vec{E} = \vec{F}/m$ (N/kg $=$ m/s², vector). Potential $V$: work per unit mass to bring a test mass slowly from infinity (J/kg, scalar).
- Point mass: $E = \dfrac{GM}{r^2}$ (towards $M$), $V = -\dfrac{GM}{r}$.
- $E_r = -\dfrac{dV}{dr}$; $E_x = -\dfrac{\partial V}{\partial x}$, and so on; $V_B - V_A = -\displaystyle\int_A^B \vec{E}\cdot d\vec{r}$.

| Body (mass $M$, radius $R$) | $E$ | $V$ |
|---|---|---|
| Shell, $r \ge R$ | $GM/r^2$ | $-GM/r$ |
| Shell, $r < R$ | $0$ | $-GM/R$ |
| Solid sphere, $r \ge R$ | $GM/r^2$ | $-GM/r$ |
| Solid sphere, $r < R$ | $GMr/R^3$ | $-\dfrac{GM}{2R^3}(3R^2 - r^2)$ |
| Ring, on axis at distance $x$ | $\dfrac{GMx}{(R^2 + x^2)^{3/2}}$ | $-\dfrac{GM}{\sqrt{R^2 + x^2}}$ |

- Solid sphere: $V_{\text{centre}} = -\dfrac{3GM}{2R} = 1.5\,V_{\text{surface}}$.
- Ring: $E = 0$ and $V = -GM/R$ at the centre; $E_{\max} = \dfrac{2GM}{3\sqrt3\,R^2}$ at $x = R/\sqrt2$.
- Zero field means constant potential, not zero potential.

## 5. Gravitational potential energy

- Two point masses: $U = -\dfrac{GMm}{r}$; $U = mV$; $F_r = -dU/dr$.
- System: $U = -G\displaystyle\sum_{i<j}\dfrac{m_im_j}{r_{ij}}$, each pair once ($n(n-1)/2$ pairs). Triangle of three masses $m$: $-3Gm^2/a$. Square of four: $-(4 + \sqrt2)Gm^2/a$.
- Minimum work to change a configuration $= U_f - U_i$; to separate completely $= -U_i$.
- Raising $m$ from the surface to height $h$: $\Delta U = \dfrac{GMmh}{R(R + h)} = \dfrac{mgh}{1 + h/R}$; $\approx mgh$ only for $h \ll R$; $= mgR/2$ for $h = R$; $\to mgR$ as $h \to \infty$.
- Energy conservation: $\tfrac12 mv_1^2 - \dfrac{GMm}{r_1} = \tfrac12 mv_2^2 - \dfrac{GMm}{r_2}$.
- Vertical launch at speed $v < v_e$: maximum height $h = \dfrac{Rv^2}{2gR - v^2} = \dfrac{Rv^2}{v_e^2 - v^2}$.

## 6. Escape velocity

| Quantity | Formula | Remember |
|---|---|---|
| From the surface | $v_e = \sqrt{\dfrac{2GM}{R}} = \sqrt{2gR}$ | Earth: $11.2\ \text{km/s}$; Moon: about $2.4\ \text{km/s}$ |
| In terms of density | $v_e = R\sqrt{\dfrac{8\pi G\rho}{3}}$ | Same density: $v_e \propto R$ |
| From distance $r$ (height $h$) | $v_e = \sqrt{\dfrac{2GM}{r}} = \sqrt{\dfrac{2GM}{R + h}}$ | Smaller than at the surface |
| Speed far away | $v_\infty = \sqrt{v^2 - v_e^2}$ | Squares subtract, not speeds |
| Relation to orbital speed | $v_e = \sqrt2\,v_o$ | At the same distance |

- Independent of the projectile's mass and of the launch direction (no air, no rotation).
- Minimum escape energy from the surface: $GMm/R = mgR$. From the centre of a uniform planet: $\tfrac32 GMm/R$ (speed $\sqrt{3/2}\,v_e$).
- Fate: $E < 0$ bound; $E = 0$ just escapes; $E > 0$ escapes with spare speed.

## 7. Satellites in circular orbits

| Quantity | Formula | Near the Earth's surface |
|---|---|---|
| Orbital speed | $v_o = \sqrt{\dfrac{GM}{r}} = \sqrt{\dfrac{gR^2}{R + h}}$ | $\sqrt{gR} \approx 7.92\ \text{km/s}$ |
| Period | $T = 2\pi\sqrt{\dfrac{r^3}{GM}}$ | $2\pi\sqrt{R/g} \approx 84.6\ \text{min}$ |
| Angular momentum | $L = m\sqrt{GMr}$ | $L \propto \sqrt r$ |
| Kinetic energy | $K = \dfrac{GMm}{2r}$ | $K = -E$ |
| Potential energy | $U = -\dfrac{GMm}{r}$ | $U = 2E = -2K$ |
| Total energy | $E = -\dfrac{GMm}{2r}$ | Binding energy $= GMm/2r$ |

- Independent of the satellite's mass. Higher orbit: smaller $v$ and $K$; larger $T$, $L$, $U$ and $E$.
- Ground to orbit of radius $r$ (no rotation): $\Delta E = GMm\left(\dfrac1R - \dfrac{1}{2r}\right)$; for $r = 2R$, $\tfrac34 mgR$.
- Orbit $r_1 \to r_2$: $\Delta E = \dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$. Orbit to escape: $\dfrac{GMm}{2r}$.
- Air drag: $E$ decreases, $r$ decreases, speed **increases**.
- Weightlessness in orbit is free fall, not absence of gravity.

## 8. Geostationary orbits

- Conditions: period equal to the Earth's rotation period (sidereal day), west to east, circular, in the equatorial plane. Geosynchronous: the period condition only.
- Radius $r = \left(\dfrac{GMT^2}{4\pi^2}\right)^{1/3} \approx 4.22 \times 10^7\ \text{m} \approx 6.6R$; height $h \approx 3.58 \times 10^7\ \text{m}$ ($\approx 5.6R$).
- Speed $v = \left(\dfrac{2\pi GM}{T}\right)^{1/3} \approx 3.07\ \text{km/s}$; angular velocity $7.29 \times 10^{-5}\ \text{rad/s}$.
- Visible region: $\cos\theta = R/r$, $\theta \approx 81.3^\circ$ (highest latitude served); fraction of surface $\tfrac12(1 - \cos\theta) \approx 42\%$; three satellites cover all but the polar caps.
- Round-trip signal delay $\approx 2h/c \approx 0.24\ \text{s}$.
- Polar satellites: low (about $500$–$900\ \text{km}$), period about $100\ \text{min}$, pass over the poles; used for mapping and remote sensing.

## When to use which result

| Situation | Use |
|---|---|
| Height comparable with $R$ | Exact $1/r^2$ and $1/r$ forms, never $g(1 - 2h/R)$ or $mgh$ |
| Two orbits around the same body | Ratios: $T \propto r^{3/2}$, $v \propto r^{-1/2}$ |
| Speeds at the ends of an ellipse | Angular momentum and energy together |
| Field of a symmetric arrangement | Potential first (a scalar), then $E = -dV/dr$ |
| Launch, escape, orbit change | Total energy: $\tfrac12 mv^2 - GMm/r$ |
`;
