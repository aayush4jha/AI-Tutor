import { md } from "../../types";

export const formulaSheet = md`**Conventions.** An angle without a degree sign is in radians. $n$ (and $m$) denote arbitrary integers. "Quadrant" refers to where the terminal side of the angle lies when it is placed in standard position.

## 1. Trigonometric functions, periodicity and graphs

**Radian measure**

| Quantity | Formula | Conditions |
|---|---|---|
| Radian measure | $\theta = \dfrac{s}{r}$ | arc $s$, radius $r$ |
| Conversion | $\pi\ \text{rad} = 180^\circ$, $1\ \text{rad} \approx 57.3^\circ$ | multiply degrees by $\tfrac{\pi}{180}$ |
| Arc length | $s = r\theta$ | $\theta$ in radians only |
| Sector area | $A = \tfrac12 r^2\theta$ | $\theta$ in radians only |

**Unit-circle definitions.** For $P(\theta) = (x, y)$ on $x^2 + y^2 = 1$: $\cos\theta = x$, $\sin\theta = y$, $\tan\theta = \tfrac{y}{x}$, $\cot\theta = \tfrac{x}{y}$, $\sec\theta = \tfrac{1}{x}$, $\operatorname{cosec}\theta = \tfrac{1}{y}$.

| Function | Not defined at | Range | Period | Parity |
|---|---|---|---|---|
| $\sin$ | — | $[-1, 1]$ | $2\pi$ | odd |
| $\cos$ | — | $[-1, 1]$ | $2\pi$ | even |
| $\tan$ | $(2n + 1)\tfrac{\pi}{2}$ | $\mathbb{R}$ | $\pi$ | odd |
| $\cot$ | $n\pi$ | $\mathbb{R}$ | $\pi$ | odd |
| $\sec$ | $(2n + 1)\tfrac{\pi}{2}$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ | even |
| $\operatorname{cosec}$ | $n\pi$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ | odd |

**Signs (All, Sin, Tan, Cos).** Quadrant I: all positive; II: $\sin$, $\operatorname{cosec}$; III: $\tan$, $\cot$; IV: $\cos$, $\sec$.

**Allied angles** $\tfrac{k\pi}{2} \pm \theta$: for odd $k$ switch to the co-function ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$, $\sec \leftrightarrow \operatorname{cosec}$); for even $k$ keep the function. The sign is that of the original function in the quadrant of the angle, with $\theta$ treated as acute.

- $\sin(\pi - \theta) = \sin\theta$, $\cos(\pi - \theta) = -\cos\theta$, $\tan(\pi - \theta) = -\tan\theta$
- $\sin(\pi + \theta) = -\sin\theta$, $\cos(\pi + \theta) = -\cos\theta$, $\tan(\pi + \theta) = \tan\theta$
- $\sin\left(\tfrac{\pi}{2} \pm \theta\right) = \cos\theta$, $\cos\left(\tfrac{\pi}{2} \pm \theta\right) = \mp\sin\theta$

**Periodicity**

- $f(ax + b)$ has period $\dfrac{T}{\lvert a\rvert}$ if $f$ has period $T$.
- $\lvert\sin x\rvert$, $\lvert\cos x\rvert$, $\sin^2 x$, $\cos^2 x$, $\lvert\tan x\rvert$ have period $\pi$; odd powers keep the original period.
- $\operatorname{LCM}\left(\tfrac{a}{b}\pi, \tfrac{c}{d}\pi\right) = \dfrac{\operatorname{LCM}(a, c)}{\operatorname{HCF}(b, d)}\pi$ is a period of a sum; the fundamental period may be smaller ($\lvert\sin x\rvert + \lvert\cos x\rvert$ and $\sin^4 x + \cos^4 x$ have period $\tfrac{\pi}{2}$).

**Graphs.** $y = A\sin(Bx + C) + D$: amplitude $\lvert A\rvert$, period $\dfrac{2\pi}{\lvert B\rvert}$, range $[D - \lvert A\rvert, D + \lvert A\rvert]$. Solutions of $f(x) = g(x)$ are intersections of the two graphs.

## 2. Trigonometric identities

| Identity | Valid where |
|---|---|
| $\sin^2\theta + \cos^2\theta = 1$ | all $\theta$ |
| $1 + \tan^2\theta = \sec^2\theta$ | $\cos\theta \ne 0$ |
| $1 + \cot^2\theta = \operatorname{cosec}^2\theta$ | $\sin\theta \ne 0$ |
| $(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1$ | $\cos\theta \ne 0$ |
| $(\operatorname{cosec}\theta + \cot\theta)(\operatorname{cosec}\theta - \cot\theta) = 1$ | $\sin\theta \ne 0$ |

- $\sqrt{\cos^2\theta} = \lvert\cos\theta\rvert$; choose signs of square roots from the quadrant.
- $\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta\cos^2\theta \in \left[\tfrac12, 1\right]$
- $\sin^6\theta + \cos^6\theta = 1 - 3\sin^2\theta\cos^2\theta \in \left[\tfrac14, 1\right]$
- $0 \le \sin^2\theta\cos^2\theta \le \tfrac14$
- $a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab}$ for $a, b > 0$ (equality at $\tan^2\theta = \sqrt{b/a}$); check that the equality case is attainable.

## 3. Addition and subtraction formulae

$$\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$$
$$\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$$
$$\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}, \qquad \cot(A \pm B) = \frac{\cot A\cot B \mp 1}{\cot B \pm \cot A}$$

- $\sin(A + B)\sin(A - B) = \sin^2 A - \sin^2 B$; $\ \cos(A + B)\cos(A - B) = \cos^2 A - \sin^2 B$
- $\tan\left(\tfrac{\pi}{4} \pm x\right) = \dfrac{1 \pm \tan x}{1 \mp \tan x}$
- If $A + B = \tfrac{\pi}{4}$: $(1 + \tan A)(1 + \tan B) = 2$ and $(1 - \cot A)(1 - \cot B) = 2$
- If $A + B + C = \pi$: $\tan A + \tan B + \tan C = \tan A\tan B\tan C$

**Product to sum**

$$2\sin A\cos B = \sin(A + B) + \sin(A - B), \qquad 2\cos A\sin B = \sin(A + B) - \sin(A - B)$$
$$2\cos A\cos B = \cos(A + B) + \cos(A - B), \qquad 2\sin A\sin B = \cos(A - B) - \cos(A + B)$$

**Sum to product**

| Sum | Product |
|---|---|
| $\sin C + \sin D$ | $2\sin\frac{C + D}{2}\cos\frac{C - D}{2}$ |
| $\sin C - \sin D$ | $2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$ |
| $\cos C + \cos D$ | $2\cos\frac{C + D}{2}\cos\frac{C - D}{2}$ |
| $\cos C - \cos D$ | $-2\sin\frac{C + D}{2}\sin\frac{C - D}{2}$ (note the minus sign) |

**Linear combination.** $a\sin x + b\cos x = R\sin(x + \alpha)$ with $R = \sqrt{a^2 + b^2}$, $\cos\alpha = \tfrac{a}{R}$, $\sin\alpha = \tfrac{b}{R}$. Range $[-R, R]$, so $a\sin x + b\cos x + c \in [c - R, c + R]$. The maximum is **not** $\lvert a\rvert + \lvert b\rvert$.

**Exact values:** $\sin 15^\circ = \cos 75^\circ = \tfrac{\sqrt6 - \sqrt2}{4}$, $\cos 15^\circ = \sin 75^\circ = \tfrac{\sqrt6 + \sqrt2}{4}$, $\tan 15^\circ = 2 - \sqrt3$, $\tan 75^\circ = 2 + \sqrt3$.

## 4. Multiple and sub-multiple angles

| Formula | Forms |
|---|---|
| $\sin 2A$ | $2\sin A\cos A = \dfrac{2\tan A}{1 + \tan^2 A}$ |
| $\cos 2A$ | $\cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A = \dfrac{1 - \tan^2 A}{1 + \tan^2 A}$ |
| $\tan 2A$ | $\dfrac{2\tan A}{1 - \tan^2 A}$ |
| $\sin 3A$ | $3\sin A - 4\sin^3 A$ |
| $\cos 3A$ | $4\cos^3 A - 3\cos A$ |
| $\tan 3A$ | $\dfrac{3\tan A - \tan^3 A}{1 - 3\tan^2 A}$ |

- Power reduction: $\cos^2 A = \tfrac12(1 + \cos 2A)$, $\sin^2 A = \tfrac12(1 - \cos 2A)$.
- $1 \pm \sin 2A = (\cos A \pm \sin A)^2$.
- Half angles: $\sin\tfrac{\theta}{2} = \pm\sqrt{\tfrac{1 - \cos\theta}{2}}$, $\cos\tfrac{\theta}{2} = \pm\sqrt{\tfrac{1 + \cos\theta}{2}}$, with the sign set by the **quadrant of** $\tfrac{\theta}{2}$; $\tan\tfrac{\theta}{2} = \dfrac{1 - \cos\theta}{\sin\theta} = \dfrac{\sin\theta}{1 + \cos\theta}$ (no sign ambiguity).
- With $t = \tan\tfrac{\theta}{2}$: $\sin\theta = \dfrac{2t}{1 + t^2}$, $\cos\theta = \dfrac{1 - t^2}{1 + t^2}$, $\tan\theta = \dfrac{2t}{1 - t^2}$.
- $\sin\theta\sin(60^\circ - \theta)\sin(60^\circ + \theta) = \tfrac14\sin 3\theta$; $\ \cos\theta\cos(60^\circ - \theta)\cos(60^\circ + \theta) = \tfrac14\cos 3\theta$; $\ \tan\theta\tan(60^\circ - \theta)\tan(60^\circ + \theta) = \tan 3\theta$.
- $\cos A\cos 2A\cos 4A\cdots\cos 2^{n-1}A = \dfrac{\sin 2^n A}{2^n\sin A}$ ($\sin A \ne 0$); reduce $\sin 2^n A$ carefully for the sign.

**Exact values**

| Angle | Value |
|---|---|
| $\sin 18^\circ = \cos 72^\circ$ | $\frac{\sqrt5 - 1}{4}$ |
| $\cos 36^\circ = \sin 54^\circ$ | $\frac{\sqrt5 + 1}{4}$ |
| $\sin 22.5^\circ$, $\cos 22.5^\circ$ | $\frac12\sqrt{2 - \sqrt2}$, $\frac12\sqrt{2 + \sqrt2}$ |
| $\tan 22.5^\circ$, $\tan 67.5^\circ$ | $\sqrt2 - 1$, $\sqrt2 + 1$ |

## 5. General solution of trigonometric equations

| Equation | General solution |
|---|---|
| $\sin\theta = 0$ | $\theta = n\pi$ |
| $\cos\theta = 0$ | $\theta = (2n + 1)\tfrac{\pi}{2}$ |
| $\tan\theta = 0$ | $\theta = n\pi$ |
| $\sin\theta = \sin\alpha$ | $\theta = n\pi + (-1)^n\alpha$ |
| $\cos\theta = \cos\alpha$ | $\theta = 2n\pi \pm \alpha$ |
| $\tan\theta = \tan\alpha$ | $\theta = n\pi + \alpha$ |
| $\sin^2\theta = \sin^2\alpha$, $\cos^2\theta = \cos^2\alpha$, $\tan^2\theta = \tan^2\alpha$ | $\theta = n\pi \pm \alpha$ |
| $\sin\theta = 1$, $\sin\theta = -1$ | $2n\pi + \tfrac{\pi}{2}$, $\ 2n\pi - \tfrac{\pi}{2}$ |
| $\cos\theta = 1$, $\cos\theta = -1$ | $2n\pi$, $\ (2n + 1)\pi$ |

- $a\cos\theta + b\sin\theta = c$: write as $R\cos(\theta - \alpha) = c$ with $R = \sqrt{a^2 + b^2}$; solvable **iff** $\lvert c\rvert \le R$.
- Homogeneous equations in $\sin x$, $\cos x$: check $\cos x = 0$ first, then divide by a power of $\cos x$.
- Never cancel a factor that can be zero; after squaring or clearing denominators, reject roots that fail the original equation or lie outside its domain.
- Boundedness: $\sin x + \cos y = 2 \Rightarrow \sin x = 1$ and $\cos y = 1$.
- Counting in an interval: list $n = 0, \pm1, \pm2, \dots$; mind closed versus open endpoints and values shared by two families.
`;
