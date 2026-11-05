import { md } from "../../types";

export const formulaSheet = md`## Mechanical Properties of Solids — Formula Sheet

**Units.** Stress and every elastic modulus are in pascal ($1\ \text{Pa} = 1\ \text{N/m}^2$, dimensions $[\text{M}\text{L}^{-1}\text{T}^{-2}]$). Strain has no unit. Convert areas carefully: $1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$, $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$; for a wire, $A = \pi r^2 = \pi d^2/4$.

### 1. Elastic behaviour, stress and strain

| Quantity | Formula | Remember |
|---|---|---|
| Stress | $\sigma = \dfrac{F}{A}$ | Tensile/compressive: area perpendicular to $F$. Shearing: area parallel to $F$. Hydraulic: $\sigma = \Delta p$ |
| Longitudinal strain | $\dfrac{\Delta L}{L}$ | Change in length over original length |
| Shear strain | $\theta \approx \tan\theta = \dfrac{\Delta x}{L}$ | $L$ = distance between the sheared faces; $\theta$ in radians |
| Volume strain | $\dfrac{\Delta V}{V}$ | Negative when compressed |

- Stress-strain curve of a metal: proportional limit → elastic limit (yield point) → plastic region (permanent set on unloading) → ultimate tensile strength → fracture.
- Ductile: long plastic region. Brittle: fractures just past the elastic limit. Elastomer (rubber): large elastic strain, no straight part.
- Breaking force $=$ breaking stress $\times$ area: proportional to $d^2$, independent of length.
- Uniform wire hanging under its own weight: greatest stress $\rho g L$ at the top; longest possible wire $L_{\max} = \dfrac{\sigma_{\text{b}}}{\rho g}$ (independent of area).

### 2. Hooke's law

- Within the proportional limit: $\text{stress} = E \times \text{strain}$, where $E$ is the modulus for that kind of stress ($Y$, $B$ or $G$). A modulus is a property of the material, not of the specimen's size.
- A wire is a spring: $F = k\,\Delta L$ with $k = \dfrac{YA}{L}$.
- Series (same tension, extensions add): $\dfrac{1}{k} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$. Parallel (same extension, tensions add): $k = k_1 + k_2$.
- Cutting a wire in half doubles $k$; folding it in half multiplies $k$ by 4.
- Elastic potential energy: $U = \tfrac12 F\,\Delta L = \tfrac12 k\,\Delta L^2 = \dfrac{F^2L}{2AY}$ (area under the $F$ vs $\Delta L$ graph).
- Energy per unit volume: $u = \tfrac12\,\text{stress} \times \text{strain} = \dfrac{\text{stress}^2}{2Y} = \tfrac12 Y\,\text{strain}^2$ (unit $\text{J/m}^3 = \text{Pa}$).
- Load lowered gently: extension $mg/k$; only half the gravitational energy lost is stored. Load released from rest at natural length: maximum extension $2mg/k$, maximum stress $2mg/A$.

### 3. Young's modulus

| Result | Formula | Conditions |
|---|---|---|
| Definition | $Y = \dfrac{F/A}{\Delta L/L} = \dfrac{FL}{A\,\Delta L}$ | Tension or compression, within the proportional limit |
| Extension | $\Delta L = \dfrac{FL}{\pi r^2 Y}$ | $\Delta L \propto L/r^2$ for the same material and load |
| Drawn wire | $\Delta L \propto L^2$ | Same load, volume unchanged ($A \propto 1/L$) |
| Wires end to end | $\Delta L = F\left(\dfrac{L_1}{A_1Y_1} + \dfrac{L_2}{A_2Y_2}\right)$ | Light wires, same tension |
| Own weight | $\Delta L = \dfrac{\rho g L^2}{2Y} = \dfrac{MgL}{2AY}$ | Uniform wire of mass $M$ hanging from its top |
| Own weight plus load $m$ | $\Delta L = \dfrac{(m + M/2)gL}{AY}$ | Tension varies linearly along the wire |
| Rod pulled on a smooth floor | $\Delta L = \dfrac{FL}{2AY}$ | Force $F$ at one end, rod accelerating |
| Searle's method | $Y = \dfrac{gL}{\pi r^2 s}$ | $s$ = slope of extension vs load-mass graph |
| Thermal stress | $\sigma = Y\alpha\,\Delta T$, $\ F = YA\alpha\,\Delta T$ | Expansion fully prevented; independent of length |

- Typical values: steel $2.0 \times 10^{11}$, copper $1.2 \times 10^{11}$, aluminium $7.0 \times 10^{10}\ \text{Pa}$. A perfectly rigid body would have $Y = \infty$.
- Searle's apparatus: a reference wire cancels sag of the support and temperature changes; a long thin wire gives a measurable extension; the error in $r$ counts twice.
- Clamped rod heated: compression. Wire fixed taut and cooled: tension.

### 4. Bulk modulus and modulus of rigidity

| Quantity | Formula | Remember |
|---|---|---|
| Bulk modulus | $B = -\dfrac{\Delta p}{\Delta V/V}$ | Positive; the minus sign cancels the negative $\Delta V$ |
| Compressibility | $k = \dfrac{1}{B}$ | Unit $\text{Pa}^{-1}$ |
| Density change | $\dfrac{\Delta\rho}{\rho} = \dfrac{\Delta p}{B}$ | Mass fixed, small changes |
| Sphere or cube | $\dfrac{\Delta V}{V} = 3\,\dfrac{\Delta r}{r}$ | Linear size changes by a third of the volume fraction |
| Pressure at depth | $\Delta p = \rho g h$ | Extra pressure that compresses a body lowered to depth $h$ |
| Liquid heated in a rigid vessel | $\Delta p = B\gamma\,\Delta T$ | $\gamma$ = coefficient of volume expansion |
| Modulus of rigidity | $G = \dfrac{F/A}{\theta} = \dfrac{FL}{A\,\Delta x}$ | $A$ = face on which $F$ acts tangentially; shape changes, volume does not |

- Bulk moduli: steel $1.6 \times 10^{11}$, water $2.2 \times 10^{9}$, air about $1.0 \times 10^{5}\ \text{Pa}$ (at 1 atm, constant temperature). Solids are least compressible, gases most.
- For metals $G \approx Y/3$ (steel: $G = 8.4 \times 10^{10}\ \text{Pa}$).
- Solids have $Y$, $B$ and $G$. Liquids and gases have only $B$; their modulus of rigidity is zero.

### Which modulus to use

| Deformation | Stress | Strain | Modulus |
|---|---|---|---|
| Stretching or compressing along a length | $F/A$ (normal) | $\Delta L/L$ | $Y$ |
| Squeezing equally from all sides | $\Delta p$ | $\Delta V/V$ | $B$ |
| Sliding one face sideways | $F/A$ (tangential) | $\theta = \Delta x/L$ | $G$ |
`;
