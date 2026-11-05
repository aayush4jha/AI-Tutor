import { md } from "../../types";

export const formulaSheet = md`## Quadratic Equations — Formula Sheet

**Conventions.** $f(x) = ax^2 + bx + c$ with $a \ne 0$; roots $\alpha$, $\beta$; discriminant $D = b^2 - 4ac$. Write $s = \alpha + \beta$ and $p = \alpha\beta$. Results about real or rational roots need real or rational coefficients, as stated.

## 1. Solving quadratic equations

| Result | Formula | Conditions |
|---|---|---|
| Quadratic formula | $x = \dfrac{-b \pm \sqrt{D}}{2a}$ | any complex $a, b, c$ with $a \ne 0$ |
| Even middle coefficient | $x = \dfrac{-b' \pm \sqrt{b'^2 - ac}}{a}$ | $b = 2b'$ |
| Complex roots | $x = \dfrac{-b \pm i\sqrt{-D}}{2a}$ | real coefficients, $D < 0$ |
| Square root of $p + qi$ | $x^2 - y^2 = p$, $x^2 + y^2 = \sqrt{p^2 + q^2}$, $2xy = q$ | gives $\pm(x + yi)$ |

- A quadratic vanishing at **three** distinct points is identically zero ($a = b = c = 0$).
- Substitutions: $t = \lvert x \rvert$ ($t \ge 0$), $t = a^x$ ($t > 0$), $t = x^2$, $t = x + \tfrac1x$ ($\lvert t \rvert \ge 2$ for real $x$).
- After squaring, check every root in the original equation; never divide by a factor that can be zero.

## 2. Relations between roots and coefficients

- Quadratic: $\alpha + \beta = -\dfrac{b}{a}$, $\ \alpha\beta = \dfrac{c}{a}$, $\ \lvert \alpha - \beta \rvert = \dfrac{\sqrt{D}}{\lvert a \rvert}$ (real roots).
- Cubic $ax^3 + bx^2 + cx + d = 0$: $\sum\alpha = -\dfrac{b}{a}$, $\ \sum\alpha\beta = \dfrac{c}{a}$, $\ \alpha\beta\gamma = -\dfrac{d}{a}$.
- Degree $n$: the sum of products of roots taken $k$ at a time is $(-1)^k\dfrac{a_{n-k}}{a_n}$.
- Roots in ratio $m : n$: $mn\,b^2 = (m + n)^2ac$.
- Reciprocal roots: $c = a$. Roots equal and opposite: $b = 0$. Roots of opposite signs (real coefficients): $c/a < 0$.
- One common root of $a_1x^2 + b_1x + c_1 = 0$ and $a_2x^2 + b_2x + c_2 = 0$:

$$(c_1a_2 - c_2a_1)^2 = (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1), \qquad \alpha = \frac{c_1a_2 - c_2a_1}{a_1b_2 - a_2b_1}.$$

- Both roots common: $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$. In practice, eliminate $x^2$ and solve the linear equation.

## 3. Nature of roots

| Coefficients | Condition | Roots |
|---|---|---|
| real | $D > 0$ | real, distinct |
| real | $D = 0$ | real, equal, $-\dfrac{b}{2a}$ |
| real | $D < 0$ | conjugate pair $p \pm iq$ |
| rational | $D$ a perfect square | rational |
| rational | $D > 0$, not a perfect square | conjugate surds $p \pm \sqrt{q}$ |

- Vertex of $y = f(x)$: $\left(-\dfrac{b}{2a}, -\dfrac{D}{4a}\right)$. Minimum value $-\dfrac{D}{4a}$ if $a > 0$.
- $f(x) > 0$ for all real $x$ $\iff a > 0,\ D < 0$; $\ f(x) < 0$ for all real $x$ $\iff a < 0,\ D < 0$. If $a$ involves a parameter, test $a = 0$ separately.

**Location of roots** (real coefficients):

| Requirement | Conditions |
|---|---|
| $k$ strictly between the roots | $a\,f(k) < 0$ |
| both roots $> k$ | $D \ge 0$, $a\,f(k) > 0$, $-\dfrac{b}{2a} > k$ |
| both roots $< k$ | $D \ge 0$, $a\,f(k) > 0$, $-\dfrac{b}{2a} < k$ |
| both roots in $(k_1, k_2)$ | $D \ge 0$, $a\,f(k_1) > 0$, $a\,f(k_2) > 0$, $k_1 < -\dfrac{b}{2a} < k_2$ |
| exactly one root in $(k_1, k_2)$ | $f(k_1)\,f(k_2) < 0$ |
| both roots positive | $D \ge 0$, $-\dfrac{b}{a} > 0$, $\dfrac{c}{a} > 0$ |

## 4. Forming quadratic equations

- Roots $\alpha$, $\beta$: $x^2 - (\alpha + \beta)x + \alpha\beta = 0$ (multiply to clear fractions).
- Real coefficients, root $p + iq$: $x^2 - 2px + (p^2 + q^2) = 0$.
- Rational coefficients, root $p + \sqrt{q}$: $x^2 - 2px + (p^2 - q) = 0$.

| New roots | Equation |
|---|---|
| $\alpha + h$, $\beta + h$ | $f(x - h) = 0$ |
| $k\alpha$, $k\beta$ | $ax^2 + bkx + ck^2 = 0$ |
| $-\alpha$, $-\beta$ | $ax^2 - bx + c = 0$ |
| $\dfrac{1}{\alpha}$, $\dfrac{1}{\beta}$ | $cx^2 + bx + a = 0$ |
| $\alpha^2$, $\beta^2$ | $(ax + c)^2 = b^2x$ |
| $g(\alpha)$, $g(\beta)$ | put $y = g(x)$, solve for $x$, substitute into $f(x) = 0$ |

- Reduce powers first using $a\alpha^2 = -b\alpha - c$.

## 5. Symmetric functions of roots

| Expression | In terms of $s$, $p$ |
|---|---|
| $\alpha^2 + \beta^2$ | $s^2 - 2p$ |
| $(\alpha - \beta)^2$ | $s^2 - 4p$ |
| $\alpha^3 + \beta^3$ | $s^3 - 3ps$ |
| $\alpha^4 + \beta^4$ | $(s^2 - 2p)^2 - 2p^2$ |
| $\dfrac{\alpha}{\beta} + \dfrac{\beta}{\alpha}$ | $\dfrac{s^2 - 2p}{p}$ |
| $\alpha^3 - \beta^3$ | $(\alpha - \beta)(s^2 - p)$ |

- Power sums $S_n = \alpha^n + \beta^n$: $\ S_n = sS_{n-1} - pS_{n-2}$, $S_0 = 2$, $S_1 = s$. The same recurrence holds for $\alpha^n - \beta^n$.
- If $\alpha^2 = s\alpha + q$, then $a_n = s\,a_{n-1} + q\,a_{n-2}$ for $a_n = \alpha^n \pm \beta^n$.
- Three roots ($e_1 = \sum\alpha$, $e_2 = \sum\alpha\beta$, $e_3 = \alpha\beta\gamma$): $\sum\alpha^2 = e_1^2 - 2e_2$; $\sum\dfrac{1}{\alpha} = \dfrac{e_2}{e_3}$; $\sum\alpha^2\beta^2 = e_2^2 - 2e_1e_3$; $\sum\alpha^3 = e_1^3 - 3e_1e_2 + 3e_3$.
- A negative $\sum\alpha^2$ (real coefficients) means some roots are non-real.

## 6. Fundamental theorem of algebra

- Every polynomial of degree $n \ge 1$ with complex coefficients has a complex root; hence exactly $n$ roots counted with multiplicity: $p(x) = a_n\prod_{k=1}^{n}(x - z_k)$.
- Factor theorem: $p(a) = 0 \iff (x - a)$ divides $p(x)$.
- Repeated root: $p(a) = 0$ and $p'(a) = 0$.
- Real coefficients: $p(z) = 0 \Rightarrow p(\bar z) = 0$; pair factor $x^2 - 2\,\mathrm{Re}(z)\,x + \lvert z \rvert^2$; odd degree implies at least one real root.
- Identity principle: degree at most $n$ with $n + 1$ distinct roots implies the zero polynomial.

### Which tool?

| Situation | Use |
|---|---|
| expression symmetric in the roots | sum and product (Section 2, 5) |
| high power $\alpha^n + \beta^n$ | recurrence $S_n = sS_{n-1} - pS_{n-2}$ |
| "positive for all $x$" | $a > 0$, $D < 0$ (and check $a = 0$) |
| roots compared with a number | $D$, $a\,f(k)$, vertex (Section 3) |
| equation with roots $g(\alpha)$ | substitution $y = g(x)$ (Section 4) |
| two equations sharing a root | eliminate $x^2$ (Section 2) |
| complex root of a real polynomial | add the conjugate (Section 6) |
`;
