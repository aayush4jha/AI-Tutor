import { md } from "../../types";

export const formulaSheet = md`## Units and Measurements — Formula Sheet

## 1. SI units: fundamental and derived

**Measurement:** $Q = nu$. The quantity is fixed, so $n_1u_1 = n_2u_2$: a smaller unit gives a larger number.

| Base quantity | Unit | Symbol |
|---|---|---|
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Thermodynamic temperature | kelvin | K |
| Amount of substance | mole | mol |
| Luminous intensity | candela | cd |

The kilogram (not the gram) is the base unit of mass; current (not charge) is the base electrical quantity. Radian and steradian are dimensionless derived units.

| Derived unit | Base units |
|---|---|
| $1\ \text{N}$ | $\text{kg m s}^{-2}$ |
| $1\ \text{J} = 1\ \text{N m} = 1\ \text{W s} = 1\ \text{Pa m}^3$ | $\text{kg m}^2\,\text{s}^{-2}$ |
| $1\ \text{W} = 1\ \text{J/s}$ | $\text{kg m}^2\,\text{s}^{-3}$ |
| $1\ \text{Pa} = 1\ \text{N/m}^2$ | $\text{kg m}^{-1}\,\text{s}^{-2}$ |
| $1\ \text{C} = 1\ \text{A s}$ | $\text{A s}$ |
| $1\ \text{V} = 1\ \text{W/A}$ | $\text{kg m}^2\,\text{s}^{-3}\,\text{A}^{-1}$ |

**Conversions** (a prefix is raised to the power of its unit):

- $1\ \text{m}^2 = 10^4\ \text{cm}^2$; $1\ \text{m}^3 = 10^6\ \text{cm}^3 = 10^3\ \text{L}$.
- $1\ \text{N} = 10^5\ \text{dyn}$; $1\ \text{J} = 10^7\ \text{erg}$; $1\ \text{kWh} = 3.6 \times 10^6\ \text{J}$.
- $1\ \text{km/h} = \tfrac{5}{18}\ \text{m/s}$; $1\ \text{g/cm}^3 = 10^3\ \text{kg/m}^3$.

**Practical lengths:** $1\ \text{fm} = 10^{-15}\ \text{m}$; $1\ \text{Å} = 10^{-10}\ \text{m}$; $1\ \text{AU} = 1.496 \times 10^{11}\ \text{m}$; $1\ \text{ly} = 9.46 \times 10^{15}\ \text{m}$; $1\ \text{pc} = 3.09 \times 10^{16}\ \text{m} = 3.26\ \text{ly}$.

**Parallax:** $D = b/\theta$ for a small angle $\theta$ in radians; $1\ \text{arcsecond} = 4.85 \times 10^{-6}\ \text{rad}$.

## 2. Least count and significant figures

| Instrument | Least count |
|---|---|
| Vernier calipers ($n$ VSD $= (n-1)$ MSD) | $\text{LC} = 1\ \text{MSD} - 1\ \text{VSD} = \dfrac{1\ \text{MSD}}{n}$ |
| Screw gauge (pitch $p$, $N$ circular divisions) | $\text{LC} = \dfrac{p}{N}$ |

- Reading $=$ MSR $+$ (coinciding division) $\times$ LC.
- **True reading $=$ observed reading $-$ zero error** (zero error with its sign).
- Vernier zero to the right of the main zero, $k$-th division coinciding: zero error $= +k\,\text{LC}$. To the left: $-(n - k)\,\text{LC}$.
- Screw gauge, circular zero past the reference line with the $(N - k)$-th division on it: zero error $= -k\,\text{LC}$.

**Significant figures:**

- Leading zeros are not significant; zeros between digits and trailing zeros after a decimal point are.
- Changing units does not change the count; use scientific notation to remove ambiguity.
- $\times$, $\div$: fewest significant figures. $+$, $-$: fewest decimal places.
- Exact numbers ($2$, $\pi$, $\tfrac43$, counts) never limit precision.
- Rounding an exact 5: make the last kept digit even.

## 3. Errors in measurement

- Mean: $a_{\text{mean}} = \dfrac{1}{n}\sum a_i$. Mean absolute error: $\Delta a_{\text{mean}} = \dfrac{1}{n}\sum \lvert a_{\text{mean}} - a_i \rvert$.
- Relative error $= \dfrac{\Delta a_{\text{mean}}}{a_{\text{mean}}}$; percentage error $=$ relative error $\times 100\%$.
- A single reading: absolute error $=$ least count (unless stated otherwise).
- Systematic errors (same sign every time) are removed by correction; random errors are reduced by averaging.

**Maximum error (errors always add):**

| Result | Error |
|---|---|
| $Z = A \pm B$ | $\Delta Z = \Delta A + \Delta B$ |
| $Z = AB$ or $A/B$ | $\dfrac{\Delta Z}{Z} = \dfrac{\Delta A}{A} + \dfrac{\Delta B}{B}$ |
| $Z = \dfrac{A^p B^q}{C^r}$ | $\dfrac{\Delta Z}{Z} = p\dfrac{\Delta A}{A} + q\dfrac{\Delta B}{B} + r\dfrac{\Delta C}{C}$ |

- Pendulum: $\dfrac{\Delta g}{g} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta T}{T}$; for $n$ oscillations timed together, $\dfrac{\Delta T}{T} = \dfrac{\Delta t}{t}$.
- Young's modulus $Y = \dfrac{4MgL}{\pi d^2 \ell}$: $\dfrac{\Delta Y}{Y} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta d}{d} + \dfrac{\Delta \ell}{\ell}$.
- Resistivity $\rho = \dfrac{\pi d^2 R}{4L}$: $\dfrac{\Delta\rho}{\rho} = 2\dfrac{\Delta d}{d} + \dfrac{\Delta R}{R} + \dfrac{\Delta L}{L}$.

## 4. Dimensions of physical quantities

| Dimensions | Quantities |
|---|---|
| $[\mathrm{L T^{-1}}]$ | velocity, speed |
| $[\mathrm{L T^{-2}}]$ | acceleration, $g$ |
| $[\mathrm{M L T^{-2}}]$ | force, weight |
| $[\mathrm{M L T^{-1}}]$ | momentum, impulse |
| $[\mathrm{M L^2 T^{-2}}]$ | work, energy, torque |
| $[\mathrm{M L^2 T^{-3}}]$ | power |
| $[\mathrm{M L^{-1} T^{-2}}]$ | pressure, stress, Young's modulus, energy per unit volume |
| $[\mathrm{M L^2 T^{-1}}]$ | angular momentum, Planck constant |
| $[\mathrm{M L^2}]$ | moment of inertia |
| $[\mathrm{T^{-1}}]$ | frequency, angular velocity, velocity gradient |
| $[\mathrm{M T^{-2}}]$ | surface tension, spring constant, energy per unit area |
| $[\mathrm{M L^{-1} T^{-1}}]$ | coefficient of viscosity |
| $[\mathrm{M^{-1} L^3 T^{-2}}]$ | gravitational constant $G$ |
| $[\mathrm{L^2 T^{-2}}]$ | gravitational potential, latent heat |
| $[\mathrm{L^2 T^{-2} K^{-1}}]$ | specific heat capacity |
| $[\mathrm{M L^2 T^{-2} K^{-1} mol^{-1}}]$ | gas constant $R$ |
| $[\mathrm{A T}]$ | charge |
| $[\mathrm{M L^2 T^{-3} A^{-1}}]$ | potential difference |
| dimensionless | angle, strain, refractive index, relative density, coefficient of friction |

- Added terms have the same dimensions; arguments of $\sin$, $\cos$, $\exp$, $\ln$ are dimensionless.
- Van der Waals, one mole, $(p + a/V^2)(V - b) = RT$: $[a] = [\mathrm{M L^5 T^{-2}}]$, $[b] = [\mathrm{L^3}]$.

## 5. Dimensional analysis and its applications

- **Homogeneity:** inconsistent dimensions mean an equation is wrong; consistent dimensions do not prove it right.
- **Deriving:** assume $Q = k\,A^a B^b C^c$, equate powers of M, L, T (at most three unknowns).
- Results: $T = k\sqrt{l/g}$; $F = k\eta r v$ (Stokes, $k = 6\pi$); $f = \dfrac{k}{l}\sqrt{F/\mu}$; spring–mass $T = C\sqrt{m/k}$.
- **Converting** a quantity of dimensions $[\mathrm{M^a L^b T^c}]$:

$$n_2 = n_1 \left[\frac{M_1}{M_2}\right]^a \left[\frac{L_1}{L_2}\right]^b \left[\frac{T_1}{T_2}\right]^c$$

- **New base quantities** $F$, $V$, $T$: $L = VT$, $M = FV^{-1}T$. With $c$, $G$, $h$: mass $\sqrt{hc/G}$, length $\sqrt{hG/c^3}$, time $\sqrt{hG/c^5}$.
- **Limitations:** no dimensionless constants; no sums, trigonometric or exponential forms; cannot tell work from torque or a vector from a scalar.
`;
