import { md } from "../../types";

export const formulaSheet = md`## Chemical Thermodynamics — Formula Sheet

**Sign convention (IUPAC, NCERT).** $q > 0$ when heat is absorbed by the system; $w > 0$ when work is done **on** the system. $\Delta U = q + w$. (Physics books write $\Delta U = Q - W$ with $W$ the work done *by* the gas.)

**Constants and units.** $R = 8.314\ \text{J K}^{-1}\text{mol}^{-1} = 0.08314\ \text{L bar K}^{-1}\text{mol}^{-1}$; $1\ \text{L bar} = 100\ \text{J}$; $1\ \text{L atm} = 101.3\ \text{J}$; $RT = 2.478\ \text{kJ mol}^{-1}$ at $298\ \text{K}$; $\ln x = 2.303\log x$. Always use kelvin, and convert kJ ↔ J before combining $\Delta H$ with $T\Delta S$.

## 1. System, properties and state functions

- Open (matter + energy), closed (energy only), isolated (neither).
- Extensive: $m$, $V$, $n$, $U$, $H$, $S$, $G$, $C$. Intensive: $T$, $p$, density, concentration, molar and specific quantities. Extensive ÷ extensive = intensive.
- State function: $\Delta X = X_\text{final} - X_\text{initial}$ for every path; $\oint dX = 0$ over a cycle. Path functions: $q$, $w$.
- Isothermal ($T$ const), adiabatic ($q = 0$), isobaric ($p$ const), isochoric ($V$ const), cyclic ($\Delta U = \Delta H = 0$).

## 2. First law, work and heat

| Quantity | Formula | Condition |
|---|---|---|
| First law | $\Delta U = q + w$ | closed system |
| Work, constant external pressure | $w = -p_\text{ext}\Delta V$ | irreversible or isobaric |
| Free expansion | $w = 0$ | $p_\text{ext} = 0$ |
| Reversible isothermal work | $w = -nRT\ln\dfrac{V_2}{V_1} = nRT\ln\dfrac{p_2}{p_1}$ | ideal gas |
| Ideal gas, any process | $\Delta U = nC_{V,\text{m}}\Delta T$ | $U$ depends on $T$ only |
| Adiabatic | $q = 0$, $\Delta U = w$ | expansion cools the gas |

- Isothermal ideal gas: $\Delta U = 0$, $q = -w$.
- Work done by the gas in expansion: reversible > multi-step > single-step. Work needed for compression: reversible is the minimum.
- Adiabatic expansion against constant $p_\text{ext}$: $nC_{V,\text{m}}(T_2 - T_1) = -p_\text{ext}(V_2 - V_1)$.

## 3. Enthalpy and heat capacity

- $H = U + pV$; $\Delta H = q_p$ (constant $p$), $\Delta U = q_V$ (constant $V$).
- $\Delta H = \Delta U + \Delta n_\text{g}RT$, with $\Delta n_\text{g}$ = moles of gaseous products − moles of gaseous reactants (ignore solids and liquids).
- $q = C\Delta T = nC_\text{m}\Delta T = mc\Delta T$. Water: $c = 4.18\ \text{J K}^{-1}\text{g}^{-1}$, $C_\text{m} = 75.3\ \text{J K}^{-1}\text{mol}^{-1}$.
- Ideal gas: $C_{p,\text{m}} - C_{V,\text{m}} = R$; $\Delta H = nC_{p,\text{m}}\Delta T$ for any process.

| Ideal gas | $C_{V,\text{m}}$ | $C_{p,\text{m}}$ |
|---|---|---|
| Monatomic | $\tfrac32 R$ | $\tfrac52 R$ |
| Diatomic (near room $T$) | $\tfrac52 R$ | $\tfrac72 R$ |

- Standard state: pure substance at $1\ \text{bar}$ (solutes at unit concentration), at a stated temperature (usually $298\ \text{K}$).
- Bomb calorimeter (constant $V$) gives $\Delta U$; coffee-cup calorimeter (constant $p$) gives $\Delta H$; $q_\text{reaction} = -C_\text{cal}\Delta T$.

## 4. Hess's law

- $\Delta_\text{r}H = \Delta H_1 + \Delta H_2 + \cdots$ for any route (H is a state function).
- Reverse an equation: change the sign of $\Delta H$. Multiply by $k$: multiply $\Delta H$ by $k$.
- From combustion data: $\Delta_\text{r}H = \sum\Delta_\text{c}H(\text{reactants}) - \sum\Delta_\text{c}H(\text{products})$.

## 5. Named enthalpy changes

- $\Delta_\text{r}H^\circ = \sum\nu\Delta_\text{f}H^\circ(\text{products}) - \sum\nu\Delta_\text{f}H^\circ(\text{reactants})$; $\Delta_\text{f}H^\circ = 0$ for elements in their reference states ($\ce{C(graphite)}$, $\ce{O2(g)}$, $\ce{Br2(l)}$, …).
- $\Delta_\text{c}H^\circ$: one mole burnt completely to $\ce{CO2(g)}$ and $\ce{H2O(l)}$; always negative.
- $\Delta_\text{sub}H = \Delta_\text{fus}H + \Delta_\text{vap}H$ (same $T$). Water: $\Delta_\text{fus}H = 6.01$, $\Delta_\text{vap}H = 40.79\ \text{kJ mol}^{-1}$ ($44.0$ at $298\ \text{K}$).
- Gas-phase estimate: $\Delta_\text{r}H \approx \sum\text{BE}(\text{bonds broken}) - \sum\text{BE}(\text{bonds formed})$. Atomise solids first (graphite $\approx 717\ \text{kJ mol}^{-1}$).
- Lattice enthalpy (NCERT): $\ce{MX(s) -> M+(g) + X-(g)}$, positive.
- Born–Haber (MX): $\Delta_\text{f}H = \Delta_\text{sub}H(\text{M}) + \Delta_\text{i}H(\text{M}) + \tfrac12\Delta_\text{bond}H(\ce{X2}) + \Delta_\text{eg}H(\text{X}) - \Delta_\text{lattice}H$.
- $\Delta_\text{sol}H = \Delta_\text{lattice}H + \Delta_\text{hyd}H$ (hydration enthalpies negative).

## 6. Entropy and the second law

| Process | $\Delta S_\text{sys}$ |
|---|---|
| Definition | $\Delta S = \displaystyle\int \frac{dq_\text{rev}}{T}$ |
| Ideal gas, isothermal | $nR\ln\dfrac{V_2}{V_1} = nR\ln\dfrac{p_1}{p_2}$ |
| Heating at constant $p$ ($V$) | $nC_{p,\text{m}}\ln\dfrac{T_2}{T_1}$ $\left(nC_{V,\text{m}}\ln\dfrac{T_2}{T_1}\right)$ |
| Phase change at $T_\text{trs}$ | $\dfrac{\Delta_\text{trs}H}{T_\text{trs}}$ |
| Reaction | $\sum\nu S^\circ(\text{P}) - \sum\nu S^\circ(\text{R})$ |

- For an irreversible process, compute $\Delta S_\text{sys}$ along a reversible path between the same states.
- Second law: $\Delta S_\text{univ} = \Delta S_\text{sys} + \Delta S_\text{surr} > 0$ (spontaneous), $= 0$ (reversible, equilibrium).
- Surroundings at constant $T$, $p$: $\Delta S_\text{surr} = -\dfrac{\Delta H_\text{sys}}{T}$.
- Third law: $S = 0$ for a perfect crystal at $0\ \text{K}$. Trouton's rule: $\Delta_\text{vap}S \approx 85$–$88\ \text{J K}^{-1}\text{mol}^{-1}$.

## 7. Gibbs energy and spontaneity

- $G = H - TS$; at constant $T$: $\Delta G = \Delta H - T\Delta S$.
- At constant $T$ and $p$: $\Delta G_\text{sys} = -T\Delta S_\text{univ}$. $\Delta G < 0$ spontaneous; $= 0$ equilibrium; $> 0$ non-spontaneous.

| $\Delta H$ | $\Delta S$ | Spontaneous |
|---|---|---|
| $-$ | $+$ | at all $T$ |
| $+$ | $-$ | at no $T$ |
| $-$ | $-$ | below $T^{*}$ |
| $+$ | $+$ | above $T^{*}$ |

- Crossover temperature $T^{*} = \Delta H/\Delta S$ (assumes $\Delta H$, $\Delta S$ independent of $T$); for a phase change it is the transition temperature.
- $-\Delta G = w_\text{non-pV,\,max}$; for a cell, $\Delta G = -nFE$.
- Spontaneity says nothing about rate.

## 8. Standard Gibbs energy and equilibrium constant

- $\Delta G = \Delta G^\circ + RT\ln Q = RT\ln\dfrac{Q}{K}$.
- At equilibrium $\Delta G = 0$ and $\Delta G^\circ = -RT\ln K = -2.303\,RT\log K$; $K = e^{-\Delta G^\circ/RT}$.
- $Q < K$: forward; $Q = K$: equilibrium; $Q > K$: backward.
- $\Delta G^\circ < 0 \Leftrightarrow K > 1$; $\Delta G^\circ > 0 \Leftrightarrow K < 1$ (the reaction still proceeds while $Q < K$).
- $\ln K = -\dfrac{\Delta H^\circ}{RT} + \dfrac{\Delta S^\circ}{R}$: $K$ falls with $T$ for exothermic reactions, rises for endothermic.
- $K$ and $Q$ are dimensionless: pressures in bar, concentrations in $\text{mol L}^{-1}$, pure solids and liquids $= 1$.
- At $298\ \text{K}$, each $5.71\ \text{kJ mol}^{-1}$ of $\Delta G^\circ$ changes $K$ by a factor of 10.

### Which tool for which question

| Question asks for | Use |
|---|---|
| Heat or work in a gas process | First law + $w = -p_\text{ext}\Delta V$ or $-nRT\ln(V_2/V_1)$ |
| $\Delta H$ from calorimeter data | $q = C\Delta T$, then $\Delta H = \Delta U + \Delta n_\text{g}RT$ |
| An unmeasurable $\Delta H$ | Hess's law, formation data or bond enthalpies |
| Whether a process is spontaneous | $\Delta S_\text{univ} > 0$, or $\Delta G < 0$ at constant $T$, $p$ |
| Temperature at which spontaneity changes | $T^{*} = \Delta H/\Delta S$ |
| Position or direction of equilibrium | $\Delta G^\circ = -RT\ln K$, $\Delta G = RT\ln(Q/K)$ |
`;
