import { md } from "../../types";

export const formulaSheet = md`## Chemical Bonding and Molecular Structure — Formula Sheet

**Conventions used here.** Lattice enthalpy is the enthalpy needed to **separate** one mole of an ionic solid into its gaseous ions, so it is positive (NCERT convention). Bond enthalpies are positive (energy needed to break bonds). Dipole moments are in debye (D). The internuclear axis of a diatomic molecule is the $z$-axis.

## 1. Kossel–Lewis approach; ionic and covalent bonds

- Valence electrons of s- and p-block atoms: groups 1–2, the group number; groups 13–18, the group number minus 10.
- Electrons in a Lewis structure $=$ sum of valence electrons $+$ one per negative charge $-$ one per positive charge.
- **Formal charge:** $\text{FC} = V - N - \tfrac12 B$ ($V$ valence electrons of the free atom, $N$ non-bonding electrons, $B$ bonding electrons on the atom). The formal charges add up to the charge on the species. The preferred structure has the smallest formal charges, with any negative charge on the more electronegative atom.
- **Octet-rule exceptions:** incomplete octet ($\ce{BeCl2}$, $\ce{BCl3}$); odd-electron species ($\ce{NO}$, $\ce{NO2}$, $\ce{ClO2}$); expanded octet, only for period 3 and beyond ($\ce{PCl5}$, $\ce{SF6}$, $\ce{IF7}$).
- **Ionic bond** (Kossel): electron transfer from an atom with low ionisation enthalpy to one with very negative electron gain enthalpy. **Covalent bond** (Lewis): sharing of electron pairs.
- **Overlap:** a σ bond forms by head-on (axial) overlap, a π bond by sideways overlap. σ is stronger than π. Single bond $= 1\sigma$; double $= 1\sigma + 1\pi$; triple $= 1\sigma + 2\pi$.

## 2. Ionic bonding and lattice enthalpy

- Ionic bonding is favoured by a low $\Delta_i H$ of the metal, a very negative $\Delta_{eg} H$ of the non-metal and a large lattice enthalpy.
- **Born–Haber cycle** (for $\ce{MX}$, with $\Delta_{\text{lattice}}H > 0$):

$$\Delta_f H = \Delta_{\text{sub}}H(\ce{M}) + \Delta_i H(\ce{M}) + \tfrac12 \Delta_{\text{bond}}H(\ce{X2}) + \Delta_{eg}H(\ce{X}) - \Delta_{\text{lattice}}H$$

  For $\ce{NaCl}$: $108.4 + 496 + 121 - 348.6 - 788 = -411.2\ \text{kJ mol}^{-1}$.
- **Born–Landé equation** (magnitude of the lattice energy): $U = \dfrac{N_A M |z^{+} z^{-}| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right)$, with $M$ the Madelung constant ($1.748$ for the $\ce{NaCl}$ structure), $r_0$ the interionic distance and $n$ the Born exponent.
- **For comparisons:** $U \propto \dfrac{|z^{+} z^{-}|}{r^{+} + r^{-}}$. Charge matters more than size: $\ce{MgO} \gg \ce{NaCl}$; for one cation, $\ce{F-} > \ce{Cl-} > \ce{Br-} > \ce{I-}$.

## 3. Fajans' rules (polarisation)

- **Polarising power** of a cation increases with charge and decreases with size (ionic potential $\phi = z/r$).
- **Covalent character increases** with: small cation, high cation charge, large anion, high anion charge, and a cation with an 18-electron outer shell ($\ce{Cu+}$, $\ce{Ag+}$, $\ce{Zn^2+}$) rather than a noble-gas shell.
- Examples: $\ce{LiCl} > \ce{NaCl} > \ce{KCl}$; $\ce{LiI} > \ce{LiBr} > \ce{LiCl} > \ce{LiF}$; $\ce{AlCl3} > \ce{MgCl2} > \ce{NaCl}$; $\ce{CuCl} > \ce{NaCl}$ although $\ce{Cu+}$ and $\ce{Na+}$ are similar in size.
- More covalent character means lower melting point, greater solubility in non-polar solvents and often colour.

## 4. Dipole moment

- $\mu = q \times d$. $1\ \text{D} = 3.336 \times 10^{-30}\ \text{C m}$. A full electronic charge separated by $1\ \text{Å}$ gives $4.80\ \text{D}$.
- **Resultant of two bond moments** at angle $\theta$: $\mu = \sqrt{\mu_1^2 + \mu_2^2 + 2\mu_1\mu_2\cos\theta}$.
- **Percent ionic character** $= \dfrac{\mu_{\text{observed}}}{e \times d} \times 100$.
- Drawn by chemists as a crossed arrow from the positive end to the negative end.
- **Zero dipole moment** (symmetric shapes): $\ce{BeF2}$, $\ce{CO2}$, $\ce{BF3}$, $\ce{CH4}$, $\ce{CCl4}$, $\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF2}$, $\ce{XeF4}$, trans-1,2-dichloroethene, 1,4-dichlorobenzene.
- $\ce{NH3}$ ($1.47\ \text{D}$) $>$ $\ce{NF3}$ ($0.23\ \text{D}$): in $\ce{NH3}$ the lone-pair moment adds to the bond moments; in $\ce{NF3}$ it opposes them. $\ce{H2O}$: $1.85\ \text{D}$.
- Disubstituted benzene with two identical groups of moment $\mu$: ortho $\mu\sqrt3$, meta $\mu$, para $0$.

## 5. VSEPR theory

- Electron pairs (steric number) on the central atom $=$ σ bond pairs $+$ lone pairs. A multiple bond counts as one region.
- Quick count: $\text{pairs} = \tfrac12\left(V + M - c + a\right)$, with $V$ valence electrons of the central atom, $M$ number of monovalent atoms (H, halogens) attached, $c$ cationic charge, $a$ anionic charge. Doubly bonded O atoms are not counted in $M$.
- Repulsion: lone pair–lone pair $>$ lone pair–bond pair $>$ bond pair–bond pair.

| Pairs | Lone pairs | Shape | Examples | Angle |
|---|---|---|---|---|
| 2 | 0 | linear | $\ce{BeCl2}$, $\ce{CO2}$ | $180°$ |
| 3 | 0 | trigonal planar | $\ce{BF3}$ | $120°$ |
| 3 | 1 | bent | $\ce{SO2}$, $\ce{SnCl2}$ | $< 120°$ |
| 4 | 0 | tetrahedral | $\ce{CH4}$, $\ce{NH4+}$ | $109.5°$ |
| 4 | 1 | trigonal pyramidal | $\ce{NH3}$ | $107°$ |
| 4 | 2 | bent | $\ce{H2O}$ | $104.5°$ |
| 5 | 0 | trigonal bipyramidal | $\ce{PCl5}$ | $90°$, $120°$ |
| 5 | 1 | see-saw | $\ce{SF4}$ | — |
| 5 | 2 | T-shaped | $\ce{ClF3}$ | — |
| 5 | 3 | linear | $\ce{XeF2}$, $\ce{I3-}$ | $180°$ |
| 6 | 0 | octahedral | $\ce{SF6}$ | $90°$ |
| 6 | 1 | square pyramidal | $\ce{BrF5}$, $\ce{IF5}$ | — |
| 6 | 2 | square planar | $\ce{XeF4}$, $\ce{ICl4-}$ | $90°$ |

- In a trigonal bipyramid, lone pairs and multiple bonds take **equatorial** positions; more electronegative atoms take **axial** positions.

## 6. Valence bond theory and hybridisation

| Steric number | Hybridisation | Geometry | d orbitals used | Examples |
|---|---|---|---|---|
| 2 | $sp$ | linear | — | $\ce{BeCl2}$, $\ce{C2H2}$ |
| 3 | $sp^2$ | trigonal planar | — | $\ce{BF3}$, $\ce{C2H4}$ |
| 4 | $sp^3$ | tetrahedral | — | $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ |
| 5 | $sp^3d$ | trigonal bipyramidal | $d_{z^2}$ | $\ce{PCl5}$, $\ce{SF4}$, $\ce{ClF3}$ |
| 6 | $sp^3d^2$ | octahedral | $d_{x^2-y^2}$, $d_{z^2}$ | $\ce{SF6}$, $\ce{BrF5}$, $\ce{XeF4}$ |
| 7 | $sp^3d^3$ | pentagonal bipyramidal | $d_{xy}$, $d_{x^2-y^2}$, $d_{z^2}$ | $\ce{IF7}$ |

- Square planar complexes such as $\ce{[Ni(CN)4]^2-}$ use $dsp^2$ (with the inner $d_{x^2-y^2}$).
- s character: $sp$ 50%, $sp^2$ 33.3%, $sp^3$ 25%. More s character means larger bond angle, shorter and stronger bonds, and a more electronegative hybrid orbital.
- For equivalent hybrids with s-character fraction $s$: $\cos\theta = \dfrac{s}{s - 1}$ ($sp^3$: $\theta = 109.5°$).
- In VBT a covalent bond forms when two half-filled atomic orbitals overlap (or a filled and an empty one, for a coordinate bond); greater overlap gives a stronger bond.

## 7. Resonance

- The real species is the **hybrid**; contributors differ only in the positions of lone pairs and π electrons (nuclei fixed), have the same charge and number of unpaired electrons, and obey the octet rule for C, N, O, F.
- Major contributors: complete octets, fewest formal charges, negative charge on the more electronegative atom.
- **Average bond order** $= \dfrac{\text{total bonds between the two kinds of atom}}{\text{number of equivalent positions}}$: $\ce{O3}$, $\ce{NO2-}$, $\ce{HCOO-}$, benzene $1.5$; $\ce{NO3-}$, $\ce{CO3^2-}$ $4/3$.
- C–O bond length: $\ce{CO} < \ce{CO2} < \ce{HCOO-} < \ce{CO3^2-} < \ce{CH3OH}$.
- **Resonance energy** $= E_{\text{most stable contributor}} - E_{\text{actual}} > 0$. Benzene: $3(-120) - (-208) \approx 150\ \text{kJ mol}^{-1}$ from hydrogenation enthalpies.

## 8. Molecular orbital theory

- **LCAO:** $\sigma = \psi_A + \psi_B$ (bonding), $\sigma^{*} = \psi_A - \psi_B$ (antibonding). $n$ atomic orbitals give $n$ MOs.
- **Conditions:** comparable energy, same symmetry about the internuclear axis, good overlap. ($2s$ with $2p_x$ gives zero net overlap.)
- σ MOs: symmetric about the axis. π MOs: one nodal plane containing the axis. Antibonding MOs: a nodal plane between the nuclei. $\pi^{*}$: two nodal planes.
- **Energy order for $\ce{Li2}$ to $\ce{N2}$** (s–p mixing):

$$\sigma 1s < \sigma^{*}1s < \sigma 2s < \sigma^{*}2s < (\pi 2p_x = \pi 2p_y) < \sigma 2p_z < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z$$

- **Energy order for $\ce{O2}$ to $\ce{Ne2}$:**

$$\sigma 1s < \sigma^{*}1s < \sigma 2s < \sigma^{*}2s < \sigma 2p_z < (\pi 2p_x = \pi 2p_y) < (\pi^{*}2p_x = \pi^{*}2p_y) < \sigma^{*}2p_z$$

- Fill by aufbau, Pauli and Hund's rule. The choice of order never changes the bond order, but it can change the magnetism: $\ce{B2}$ paramagnetic, $\ce{C2}$ diamagnetic, $\ce{O2}$ paramagnetic.

## 9. Bond order, bond length and bond energy

- $\text{Bond order} = \tfrac12(N_b - N_a)$. Zero: species does not exist ($\ce{He2}$, $\ce{Be2}$, $\ce{Ne2}$).
- **By total electrons** (diatomics of first- and second-period atoms):

| Electrons | 2 | 4 | 6 | 8 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bond order | 1 | 0 | 1 | 0 | 1 | 1.5 | 2 | 2.5 | 3 | 2.5 | 2 | 1.5 | 1 | 0.5 | 0 |

  Odd counts from 1 to 9 give 0.5. Isoelectronic species have equal bond orders ($\ce{N2}$, $\ce{CO}$, $\ce{NO+}$, $\ce{CN-}$, $\ce{C2^2-}$: 3).
- Higher bond order means shorter bond and larger bond enthalpy: $\ce{O2+} > \ce{O2} > \ce{O2-} > \ce{O2^2-}$ (bond order $2.5, 2, 1.5, 1$; bond length the reverse).
- Equal bond orders: fewer antibonding electrons means more stable ($\ce{N2+} > \ce{N2-}$; $\ce{H2+} > \ce{He2+}$).
- Unpaired electrons give paramagnetism; spin-only moment $\mu = \sqrt{n(n+2)}\ \text{BM}$ ($n = 1$: $1.73$; $n = 2$: $2.83$).
- **Bond length:** $d_{\text{A-B}} \approx r_A + r_B$ (covalent radii). C–C 154, $\ce{C=C}$ 134, $\ce{C#C}$ 120 pm.
- **Average bond enthalpy** $= \Delta_a H / n$ (methane: $1665/4 \approx 416\ \text{kJ mol}^{-1}$; water: $\tfrac12(502 + 427) = 464.5\ \text{kJ mol}^{-1}$).
- $\Delta_r H \approx \sum E_{\text{bonds broken}} - \sum E_{\text{bonds formed}}$ (gaseous species).

## 10. Metallic bonding (elementary idea)

- Positive **kernels** in a lattice, held by a sea of **delocalised valence electrons**; non-directional.
- Explains electrical and thermal conductivity, lustre, malleability and ductility. Conductivity of a metal **falls** as temperature rises (vibrating kernels scatter electrons).
- Bonding is stronger with **more delocalised electrons per atom** (Na < Mg < Al) and **smaller kernels** (melting points fall from Li to Cs). d electrons strengthen bonding in transition metals; $d^{10}$ metals (Zn, Cd, Hg) are weakly bonded.
- Delocalised electrons in a sample: $N = \dfrac{m}{M} \times N_A \times (\text{valence electrons per atom})$.

## 11. Hydrogen bonding

- $\mathrm{X}^{\delta-}\!-\!\mathrm{H}^{\delta+}\cdots\mathrm{Y}^{\delta-}$ with X, Y $=$ F, O or N. Mainly electrostatic, directional, about $10$–$40\ \text{kJ mol}^{-1}$.
- Strength: $\ce{F-H\bond{...}F} > \ce{O-H\bond{...}O} > \ce{N-H\bond{...}N}$.
- **Intermolecular** H bonding raises boiling point, viscosity and water solubility. **Intramolecular** H bonding (ortho isomers: o-nitrophenol, salicylaldehyde) lowers boiling point and water solubility; o-nitrophenol is steam volatile.
- Boiling points: $\ce{H2O} > \ce{HF} > \ce{NH3}$ (about 2, 1 and 1 H bonds per molecule); group 15: $\ce{SbH3} > \ce{NH3} > \ce{AsH3} > \ce{PH3}$.
- Ice: each molecule H-bonded tetrahedrally to four others, an open structure, so ice is less dense than water (maximum density of water at 4 °C).
- Carboxylic acids dimerise in benzene and in the vapour; $\ce{KHF2}$ exists but $\ce{KHCl2}$ does not; DNA base pairs: A–T two, G–C three H bonds.

### Which idea to use

| Question asks about | Use |
|---|---|
| Shape or bond angle | VSEPR pair count (Section 5) |
| Hybridisation | Steric number (Section 6) |
| Equal bond lengths, fractional bond order in polyatomics | Resonance (Section 7) |
| Magnetism or bond order of a diatomic | MO configuration (Sections 8–9) |
| Ionic versus covalent character | Fajans' rules (Section 3) |
| Lattice enthalpy from data | Born–Haber cycle (Section 2) |
| Polarity of a molecule | Vector sum of bond and lone-pair moments (Section 4) |
| Unusually high boiling point or solubility | Hydrogen bonding (Section 11) |
`;
