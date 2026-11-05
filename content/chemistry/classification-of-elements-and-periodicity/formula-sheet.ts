import { md } from "../../types";

export const formulaSheet = md`## Classification of Elements and Periodicity — Formula Sheet

**Golden rule.** Almost every periodic trend follows from two quantities: the **effective nuclear charge** $Z_{\text{eff}} = Z - \sigma$ felt by the valence electrons, and the **principal quantum number** $n$ of the valence shell. Across a period $Z_{\text{eff}}$ rises with $n$ fixed; down a group $n$ rises while $Z_{\text{eff}}$ changes little. The exceptions come from subshell structure (s versus p, half-filled and filled subshells) and from poor shielding by d and f electrons.

## 1. Modern periodic law and the periodic table

- **Modern periodic law:** properties are periodic functions of **atomic number**.
- **Moseley's law:** $\sqrt{\nu} = a(Z - b)$, with $b \approx 1$ for the $K\alpha$ line.
  - Frequencies: $\dfrac{\nu_1}{\nu_2} = \left(\dfrac{Z_1 - 1}{Z_2 - 1}\right)^2$. Wavelengths: $\dfrac{\lambda_1}{\lambda_2} = \left(\dfrac{Z_2 - 1}{Z_1 - 1}\right)^2$ (a heavier element has a **shorter** wavelength).
- Long form: 7 periods, 18 groups. Period number $=$ principal quantum number of the valence shell.
- Period lengths 2, 8, 8, 18, 18, 32, 32, from the $(n + l)$ filling order (not $2n^2$).

| Period | Subshells filled | Elements |
|---|---|---|
| 1 | $1s$ | 2 |
| 2, 3 | $ns, np$ | 8 |
| 4, 5 | $ns, (n-1)d, np$ | 18 |
| 6, 7 | $ns, (n-2)f, (n-1)d, np$ | 32 |

- **IUPAC names** for $Z > 100$: 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn, then -ium. Symbol: first letters of the roots. Example: 119 ununennium (Uue), 120 unbinilium (Ubn).

## 2. s, p, d and f blocks

| Block | General configuration | Group from configuration |
|---|---|---|
| s | $ns^{1-2}$ | number of $ns$ electrons |
| p | $ns^2 np^{1-6}$ | $10 +$ ($ns + np$ electrons) |
| d | $(n-1)d^{1-10} ns^{0-2}$ | $(n-1)d + ns$ electrons |
| f | $(n-2)f^{1-14}(n-1)d^{0-1} ns^2$ | lanthanoids (period 6), actinoids (period 7) |

- Exceptions: Cr $[\text{Ar}]\,3d^5 4s^1$, Cu $[\text{Ar}]\,3d^{10} 4s^1$.
- Cations lose $ns$ electrons before $(n-1)d$: $\ce{Fe^3+}$ is $[\text{Ar}]\,3d^5$.
- He is in group 18; Zn, Cd, Hg are d-block but not transition elements.
- One place down a group adds 8 (into period 3), 18 (into period 4 or 5) or 32 (into period 6 or 7) to $Z$.

## 3. Atomic and ionic radii

- Covalent radius $= \tfrac12 d(\text{A–A})$; bond length $d(\text{A–B}) \approx r_{\text{A}} + r_{\text{B}}$ (shorter for polar bonds).
- For one element: $r_{\text{van der Waals}} > r_{\text{metallic}} > r_{\text{covalent}}$. Noble-gas values in tables are van der Waals radii.
- Radius decreases across a period and increases down a group.
- Cation < atom < anion. Same element: higher positive charge, smaller ion ($\ce{Fe} > \ce{Fe^2+} > \ce{Fe^3+}$).
- **Isoelectronic species:** more protons, smaller size. $\ce{N^3-} > \ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+} > \ce{Al^3+}$; $\ce{S^2-} > \ce{Cl-} > \ce{K+} > \ce{Ca^2+}$.
- Shielding power $s > p > d > f$. Hence Ga (135 pm) < Al (143 pm); group 13 order B < Ga < Al < In < Tl.
- **Lanthanoid contraction:** Zr (160 pm) ≈ Hf (159 pm).

## 4. Ionisation enthalpy

- $\ce{X(g) -> X+(g) + e-}$, $\Delta_i H_1 > 0$ always. $\Delta_i H_1 < \Delta_i H_2 < \Delta_i H_3 < \dots$
- $1\ \text{eV per atom} = 96.49\ \text{kJ mol}^{-1}$ (H: $13.6\ \text{eV} = 1312\ \text{kJ mol}^{-1}$).
- Energy for $n$ mol of gaseous atoms: $E = n(\Delta_i H_1 + \Delta_i H_2 + \dots)$.
- Increases across a period, decreases down a group. Maxima at noble gases, minima at alkali metals.
- Anomalies: Be > B and Mg > Al ($s$ versus $p$ electron); N > O and P > S (paired electron in $p^4$).
- Group 13: B > Tl > Ga > Al > In.
- Second ionisation follows the cation's configuration: in period 2, $\Delta_i H_2$ of O > F > N > C. Alkali metals have very large $\Delta_i H_2$.
- A huge jump in successive values marks the noble-gas core; the number of values before the jump is the number of valence electrons.

## 5. Electron gain enthalpy

- $\ce{X(g) + e- -> X-(g)}$, $\Delta_{eg}H$: negative if energy is released. Electron affinity $A_e \approx -\Delta_{eg}H$.
- Becomes more negative across a period; less negative down a group.
- Most negative of all: **Cl** ($-349\ \text{kJ mol}^{-1}$). Halogens: Cl > F > Br > I. Group 16: S > Se > Te > O.
- Positive or near zero: noble gases (new shell), Be and Mg (new subshell), N (half-filled $2p^3$).
- Second electron gain is always positive: $\ce{O-(g) + e- -> O^2-(g)}$, about $+780\ \text{kJ mol}^{-1}$.
- Electron transfer between gaseous atoms: $\Delta H = \Delta_i H(\text{M}) + \Delta_{eg}H(\text{X})$. For NaCl, $+147\ \text{kJ mol}^{-1}$ (the lattice enthalpy pays for it).
- Removing the electron from an anion reverses the sign: $\ce{X-(g) -> X(g) + e-}$ has $\Delta H = -\Delta_{eg}H$.

## 6. Electronegativity

- Dimensionless pull of a **bonded** atom on a shared pair.
- **Pauling:** $\Delta = E_{\text{A–B}} - \sqrt{E_{\text{A–A}}E_{\text{B–B}}}$ and $|\chi_{\text{A}} - \chi_{\text{B}}| = 0.102\sqrt{\Delta}$ ($\Delta$ in $\text{kJ mol}^{-1}$; the constant is $0.208$ for kcal $\text{mol}^{-1}$). Reference $\chi(\text{H}) = 2.1$.
- **Mulliken:** $\chi_{\text{M}} = \dfrac{\text{IE} + \text{EA}}{2}$ (in eV).
- Pauling values: F 4.0, O 3.5, N 3.0, Cl 3.0, C 2.5, H 2.1; Na 0.9, Cs 0.7.
- Increases across a period, decreases down a group. Increases with $s$-character ($sp > sp^2 > sp^3$) and with oxidation state.
- F is the most electronegative element even though Cl has the more negative $\Delta_{eg}H$.
- $\Delta\chi = 0$: non-polar bond; $\Delta\chi \gtrsim 1.7$: mainly ionic (a guide, not a boundary).

## 7. Valence, oxidation states and reactivity

- Valence of representative elements $=$ valence electrons or $8 -$ valence electrons.
- Period 3 hydrides: NaH, $\ce{MgH2}$, $\ce{AlH3}$, $\ce{SiH4}$, $\ce{PH3}$, $\ce{H2S}$, HCl. Highest oxides: $\ce{Na2O}$, MgO, $\ce{Al2O3}$, $\ce{SiO2}$, $\ce{P4O10}$, $\ce{SO3}$, $\ce{Cl2O7}$.
- Maximum oxidation state: s-block $=$ group; p-block $=$ group $- 10$; d-block groups 3–7 $=$ group (Mn $+7$). Minimum for p-block non-metals: group $- 18$.
- **Inert pair effect:** Tl(I) > Tl(III), Pb(II) > Pb(IV), Bi(III) > Bi(V) in stability. $\ce{PbO2}$ oxidises; $\ce{SnCl2}$ reduces.
- Second-period anomalies: small size, high electronegativity, no d orbitals (maximum covalency 4), strong $p\pi$–$p\pi$ bonding.
- Diagonal pairs: Li–Mg, Be–Al, B–Si.
- Oxides across period 3: basic ($\ce{Na2O}$, MgO) → amphoteric ($\ce{Al2O3}$) → acidic ($\ce{SiO2}$ to $\ce{Cl2O7}$). Neutral oxides: CO, NO, $\ce{N2O}$.
- Reactivity: alkali metals increase down the group; halogens decrease down the group.

## Which idea to use

| Question asks about | Look at |
|---|---|
| Size of isoelectronic species | Number of protons |
| Size down group 13 or groups 4–6 | Poor d/f shielding (Ga < Al; Zr ≈ Hf) |
| Dip in $\Delta_i H_1$ across a period | $s$ versus $p$ electron; paired $p^4$ electron |
| Group from ionisation data | Position of the largest jump |
| F versus Cl, O versus S | Repulsion in compact $2p$ ($\Delta_{eg}H$) versus small size (electronegativity) |
| Stable oxidation state of Tl, Pb, Bi | Inert pair effect |
| Acidic or basic oxide | Electronegativity of the element |
`;
