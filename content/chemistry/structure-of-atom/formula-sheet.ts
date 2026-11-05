import { md } from "../../types";

export const formulaSheet = md`## Structure of Atom — Formula Sheet

**Constants.** $h = 6.626 \times 10^{-34}\ \text{J s}$; $c = 3.0 \times 10^8\ \text{m/s}$; $m_e = 9.11 \times 10^{-31}\ \text{kg}$; $e = 1.602 \times 10^{-19}\ \text{C}$; $1\ \text{eV} = 1.602 \times 10^{-19}\ \text{J}$; $N_A = 6.022 \times 10^{23}\ \text{mol}^{-1}$; $R_H = 1.097 \times 10^{7}\ \text{m}^{-1} = 109\,677\ \text{cm}^{-1}$; $a_0 = 52.9\ \text{pm}$; $hc \approx 1240\ \text{eV nm}$.

**Units.** $1\ \text{nm} = 10^{-9}\ \text{m}$, $1\ \text{pm} = 10^{-12}\ \text{m}$, $1$ Å $= 10^{-10}\ \text{m}$. Convert to SI before substituting.

## 1. Nature of electromagnetic radiation

| Formula | Meaning | Notes |
|---|---|---|
| $c = \nu\lambda$ | speed = frequency × wavelength | in vacuum, for all EM radiation |
| $\bar{\nu} = 1/\lambda = \nu/c$ | wavenumber | value in $\text{m}^{-1}$ is $100\times$ value in $\text{cm}^{-1}$ |
| $E = h\nu = hc/\lambda$ | energy of one photon | $E\,(\text{eV}) \approx 1240/\lambda\,(\text{nm})$ |
| $E = Nh\nu$; $E_{\text{mol}} = N_A h\nu$ | energy of $N$ photons; of one mole | |
| $N = P\lambda/(hc)$ | photons per second from power $P$ | $P$ in watts |
| $h\nu = W_0 + \tfrac12 m_e v_{\max}^2$, $W_0 = h\nu_0 = hc/\lambda_0$ | photoelectric equation | no emission if $\nu < \nu_0$, whatever the intensity |
| $eV_0 = \tfrac12 m_e v_{\max}^2 = h(\nu - \nu_0)$ | stopping potential | $K_{\max}$ of $x$ eV needs $V_0 = x$ volts |

Spectrum, increasing frequency: radio, microwave, infrared, visible ($400$ to $750\ \text{nm}$), ultraviolet, X-ray, gamma.

## 2. Spectrum of the hydrogen atom

$$\bar{\nu} = \frac{1}{\lambda} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad n_2 > n_1$$

| Series | $n_1$ | Region |
|---|---|---|
| Lyman | 1 | UV |
| Balmer | 2 | visible |
| Paschen, Brackett, Pfund | 3, 4, 5 | IR |

- First line (longest $\lambda$): $n_2 = n_1 + 1$. Series limit (shortest $\lambda$): $\lambda_\infty = n_1^2/(R_H Z^2)$. Hydrogen: Lyman limit $91.2\ \text{nm}$, Balmer limit $364.6\ \text{nm}$, H$_\alpha$ $656\ \text{nm}$.
- Lines from a large sample, $n_2 \to n_1$: $\dfrac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$; to ground from $n$: $\dfrac{n(n - 1)}{2}$. A single atom: at most $n_2 - n_1$ photons.
- Same wavelength in two species when $Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$ is equal.

## 3. Bohr model (one-electron species only)

| Quantity | Formula | Scales as |
|---|---|---|
| Angular momentum | $m_e v r = nh/2\pi$ | $n$ |
| Radius | $r_n = 52.9\,n^2/Z\ \text{pm}$ | $n^2/Z$ |
| Speed | $v_n = 2.18 \times 10^{6}\,Z/n\ \text{m/s}$ | $Z/n$ |
| Energy | $E_n = -13.6\,Z^2/n^2\ \text{eV} = -2.18 \times 10^{-18}\,Z^2/n^2\ \text{J}$ | $Z^2/n^2$ |
| Time period | $T = 2\pi r_n/v_n$ | $n^3/Z^2$ |

- $K = -E_n$, $U = 2E_n$ ($K : U : E = 1 : -2 : -1$). Energy zero: electron at rest at infinity.
- Photon for a jump: $\Delta E = 13.6\,Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\ \text{eV}$; $R_H = 2.18 \times 10^{-18}/(hc)$.
- Ionisation energy from level $n$: $13.6\,Z^2/n^2\ \text{eV}$ (hydrogen ground state: $13.6\ \text{eV} = 1312\ \text{kJ/mol}$).
- Hydrogen levels: $-13.6$, $-3.4$, $-1.51$, $-0.85\ \text{eV}$ for $n = 1$ to $4$.

## 4. Dual nature and de Broglie relation

- $\lambda = \dfrac{h}{p} = \dfrac{h}{mv} = \dfrac{h}{\sqrt{2mK}} = \dfrac{h}{\sqrt{2mqV}}$ (non-relativistic).
- Electron through $V$ volts: $\lambda \approx 1.23/\sqrt{V}\ \text{nm}$.
- Same $v$: $\lambda \propto 1/m$. Same $K$: $\lambda \propto 1/\sqrt{m}$. Same $V$: $\lambda \propto 1/\sqrt{mq}$. Same $\lambda$: same $p$.
- Bohr orbit as a standing wave: $2\pi r_n = n\lambda$, giving $m_e v r = nh/2\pi$.
- Photon and particle of equal $\lambda$: $E_{\text{photon}}/K = 2mc\lambda/h$.

## 5. Heisenberg uncertainty principle

$$\Delta x \cdot \Delta p_x \ge \frac{h}{4\pi}, \qquad \Delta x \cdot \Delta v_x \ge \frac{h}{4\pi m}$$

- Minimum uncertainty: use the equality. $h/4\pi = 5.27 \times 10^{-35}\ \text{J s}$ ($= \hbar/2$).
- Percentage accuracy: $\Delta v = (\text{percent}/100) \times v$.
- If $\Delta x = \Delta p$: $\Delta v = \dfrac{1}{2m}\sqrt{\dfrac{h}{\pi}}$.
- Energy–time form: $\Delta E \cdot \Delta t \ge h/4\pi$.

## 6. Quantum mechanical model

- Schrödinger equation $\hat{H}\psi = E\psi$; $\psi^2$ is the probability density; $\psi$ itself has no physical meaning.
- $\psi_{1s} \propto e^{-Zr/a_0}$; $\psi_{2s} \propto (2 - Zr/a_0)\,e^{-Zr/2a_0}$, radial node at $r = 2a_0/Z$.
- Radial probability $4\pi r^2\psi^2$; for 1s its maximum is at $r = a_0/Z$.
- Radial nodes $= n - l - 1$; angular nodes $= l$; total nodes $= n - 1$.
- s orbitals: $\psi \ne 0$ at the nucleus; $l \ge 1$: $\psi = 0$ at the nucleus.
- Hydrogen: energy depends on $n$ only (degenerate subshells). Multi-electron atoms: on $n$ and $l$.

## 7. Quantum numbers

| Number | Values | Fixes |
|---|---|---|
| $n$ | $1, 2, 3, \dots$ | shell, size, energy |
| $l$ | $0$ to $n - 1$ (s, p, d, f $= 0, 1, 2, 3$) | subshell, shape |
| $m_l$ | $-l$ to $+l$ | orientation (one orbital per value) |
| $m_s$ | $\pm\tfrac12$ | spin |

- Orbitals: shell $n^2$, subshell $2l + 1$. Electrons: shell $2n^2$, subshell $2(2l + 1)$.
- Orbital angular momentum $\sqrt{l(l + 1)}\,h/2\pi$; spin angular momentum $\sqrt{s(s + 1)}\,h/2\pi$ with $s = \tfrac12$.

## 8. Shapes of orbitals

- s: sphere. p: two lobes along an axis; nodal plane perpendicular to it ($p_x$: $yz$; $p_y$: $xz$; $p_z$: $xy$).
- $d_{xy}$, $d_{yz}$, $d_{xz}$: lobes between the axes; nodal planes are the two coordinate planes containing the third axis.
- $d_{x^2-y^2}$: lobes along $x$ and $y$; nodal planes $x = \pm y$.
- $d_{z^2}$: lobes along $z$ plus a ring in the $xy$-plane; two conical nodes, no nodal plane.
- Boundary surfaces enclose about $90\%$ of the probability.

## 9. Aufbau, Pauli and Hund

- $(n + l)$ rule: lower $n + l$ fills first; for a tie, lower $n$ first.
- Order: $1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p$.
- Pauli: no two electrons with all four quantum numbers equal; at most 2 per orbital, opposite spins.
- Hund: degenerate orbitals are singly occupied, with parallel spins, before pairing.

## 10. Electronic configuration

- Exceptions to $Z = 30$: $\text{Cr} = [\text{Ar}]\,3d^5\,4s^1$; $\text{Cu} = [\text{Ar}]\,3d^{10}\,4s^1$.
- Extra stability of half-filled and filled subshells: symmetry and exchange energy; exchange pairs among $k$ parallel spins $= k(k - 1)/2$ ($d^5$: 10).
- Transition-metal cations lose $4s$ before $3d$: $\ce{Fe^2+} = [\text{Ar}]\,3d^6$, $\ce{Fe^3+} = [\text{Ar}]\,3d^5$.
- Unpaired electrons in $d^k$: $k$ for $k \le 5$; $10 - k$ for $k \ge 5$. Any unpaired electron: paramagnetic.
`;
