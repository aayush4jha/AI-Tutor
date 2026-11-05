import { md, type TopicContent } from "../../../types";

export const setsAndTheirRepresentation: TopicContent = {
  slug: "sets-and-their-representation",
  name: "Sets and their representation",
  difficulty: 1,
  estimatedMinutes: 40,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Sets and their representation",
    jee_advanced: "Sets and their representations",
  },
  prerequisites: [],
  subtopics: [
    { slug: "well-defined-collections", name: "Well-defined collections and membership" },
    { slug: "roster-form", name: "Roster form" },
    { slug: "set-builder-form", name: "Set-builder form" },
    { slug: "standard-sets-and-intervals", name: "Standard number sets and intervals" },
  ],
  objectives: [
    "Decide whether a collection is a set by checking that membership is well defined.",
    "Write a set in roster form and in set-builder form, and convert from either form to the other.",
    md`Use the symbols $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ and interval notation to describe sets of numbers.`,
    "Determine the elements of a set defined by a condition, such as the solution set of an equation over a stated domain.",
  ],
  misconceptions: [
    md`Counting a repeated element twice: $\{1, 1, 2\}$ is the same set as $\{1, 2\}$ and has two elements.`,
    md`Believing the order of listing matters: $\{1, 2, 3\}$ and $\{3, 1, 2\}$ are the same set.`,
    md`Ignoring the domain in set-builder form: $\{x : x^2 = 4\}$ is $\{-2, 2\}$ over $\mathbb{Z}$ but only $\{2\}$ over $\mathbb{N}$.`,
    md`Treating "the good cricketers in India" as a set: "good" is a matter of opinion, so membership is not well defined.`,
  ],
  keyFormulas: [
    { latex: String.raw`A = \{x : P(x)\}`, description: "Set-builder form: A is the set of all x for which the property P(x) holds" },
    { latex: String.raw`a \in \{x : P(x)\} \iff P(a)\ \text{is true}`, description: "Membership test for a set in set-builder form" },
    { latex: String.raw`[a, b] = \{x \in \mathbb{R} : a \le x \le b\}`, description: "Closed interval: both endpoints included" },
    { latex: String.raw`(a, b) = \{x \in \mathbb{R} : a < x < b\}`, description: "Open interval: both endpoints excluded" },
    { latex: String.raw`\{x \in \mathbb{R} : |x - c| < r\} = (c - r,\ c + r)`, description: "Points within distance r of c (r > 0)" },
  ],
  lesson: {
    title: "Sets and their Representation",
    overview: md`Almost every statement in JEE mathematics is about a set: the solution set of an equation, the domain of a function, the sample space of an experiment. In this lesson you will see what makes a collection a set, learn the two standard ways of writing one down (listing the elements, or stating the rule they obey), meet the standard sets of numbers, and use interval notation for sets of real numbers. The skill that matters most is converting a condition into an explicit list or interval, paying attention to the domain.`,
    sections: [
      {
        kind: "concept",
        id: "what-is-a-set",
        title: "What makes a collection a set",
        markdown: md`A **set** is a well-defined collection of distinct objects. The objects are called its **elements** or **members**. *Well defined* means that for any object at all, the question "is it in the collection?" has a definite yes-or-no answer that does not depend on anyone's opinion.

- The vowels of the English alphabet: well defined, $\{a, e, i, o, u\}$.
- The prime factors of $210$: well defined. Since $210 = 2 \times 3 \times 5 \times 7$, the set is $\{2, 3, 5, 7\}$.
- The states of India through which the Ganga flows: well defined, because a map settles every case.
- "The five best batsmen in the Indian team" is **not** a set: two experts could give different lists.
- "The tall students in your class" is not a set, but "the students in your class taller than $170\ \text{cm}$" is.

Sets are usually named by capital letters and elements by small letters. We write $a \in A$ for "$a$ is an element of $A$" and $b \notin A$ for "$b$ is not an element of $A$". For the set $V$ of vowels, $e \in V$ and $b \notin V$.

Two facts follow at once from the definition.

1. **Order does not matter.** A set is determined only by which objects belong to it, so $\{1, 2, 3\}$ and $\{3, 1, 2\}$ are the same set.
2. **Repetition does not matter.** An object either belongs or does not; it cannot belong twice. So $\{1, 1, 2\} = \{1, 2\}$, a set with two elements.

These standard sets appear throughout the course:

| Symbol | Set |
|---|---|
| $\mathbb{N}$ | natural numbers $1, 2, 3, \dots$ |
| $\mathbb{Z}$ | integers $\dots, -2, -1, 0, 1, 2, \dots$ |
| $\mathbb{Z}^{+}$ | positive integers (the same set as $\mathbb{N}$) |
| $\mathbb{Q}$ | rational numbers $p/q$ with $p, q \in \mathbb{Z}$ and $q \ne 0$ |
| $\mathbb{R}$ | real numbers |

Following NCERT, $\mathbb{N}$ starts at $1$: zero is not a natural number in this course. Questions often turn on this, so read the domain carefully.`,
      },
      {
        kind: "concept",
        id: "roster-form",
        title: "Roster form: listing the elements",
        markdown: md`In **roster form** (also called tabular form) we list the elements inside braces, separated by commas.

- Divisors of $12$: $\{1, 2, 3, 4, 6, 12\}$.
- Letters of the word SCHOOL: $\{S, C, H, O, L\}$. The repeated O is written once.
- Integers from $-3$ to $3$: $\{-3, -2, -1, 0, 1, 2, 3\}$.
- Odd natural numbers: $\{1, 3, 5, 7, \dots\}$. The dots mean "continue the obvious pattern for ever".

Roster form shows exactly what a set contains, so convert to it whenever the set is small; most errors in set questions come from not listing the elements.

It has two limits. First, a pattern with dots must be unmistakable: $\{2, 4, \dots\}$ could continue $6, 8$ or $8, 16$. Second, some sets cannot be listed at all. There is no "next" real number after $0$ (between $0$ and any positive number lies another, such as half of it), so the real numbers between $0$ and $1$ have no roster form. For such sets we need a rule instead.`,
      },
      {
        kind: "concept",
        id: "set-builder-form",
        title: "Set-builder form: stating the rule",
        markdown: md`In **set-builder form** we describe the elements by a property that they have and nothing else has:

$$A = \{x : x \text{ has property } P\},$$

read "the set of all $x$ such that $x$ has property $P$". A vertical bar is also used for "such that", as in $\{x \mid P(x)\}$. The domain of $x$ is usually written before the colon, as in $\{x \in \mathbb{Z} : x^2 < 10\}$. The rule that defines the set is

$$a \in \{x : P(x)\} \iff P(a) \text{ is true}.$$

**The domain changes the set.** Compare

- $\{x \in \mathbb{R} : x^2 = 4\} = \{-2, 2\}$,
- $\{x \in \mathbb{N} : x^2 = 4\} = \{2\}$,
- $\{x \in \mathbb{R} : x^2 = -4\}$, which has no elements at all.

**From set-builder to roster: solve the condition over the domain.** For $B = \{x \in \mathbb{Z} : -3 < 2x + 1 \le 7\}$,

$$-3 < 2x + 1 \le 7 \iff -4 < 2x \le 6 \iff -2 < x \le 3,$$

so $B = \{-1, 0, 1, 2, 3\}$. Over $\mathbb{R}$ the same condition gives every real number $x$ with $-2 < x \le 3$, which is an infinite set.

**From roster to set-builder: find the rule that generates the list.** In $\{\tfrac12, \tfrac23, \tfrac34, \tfrac45, \tfrac56\}$ the $n$th element is $\tfrac{n}{n+1}$, so

$$\left\{\tfrac12, \tfrac23, \tfrac34, \tfrac45, \tfrac56\right\} = \left\{x : x = \frac{n}{n+1},\ n \in \mathbb{N},\ n \le 5\right\}.$$

Always check both ends of the index range: $n = 1$ must give the first element ($\tfrac12$) and $n = 5$ the last ($\tfrac56$). Being off by one at either end is the commonest error.

Set-builder form also describes sets of ordered pairs:

$$\{(x, y) : x, y \in \mathbb{Z},\ x, y \ge 0,\ x + y = 2\} = \{(0, 2), (1, 1), (2, 0)\}.$$

Here order inside each pair does matter, so $(0, 2)$ and $(2, 0)$ are different elements.`,
      },
      {
        kind: "concept",
        id: "intervals",
        title: "Sets of real numbers: intervals",
        markdown: md`Sets of real numbers described by inequalities are common enough to have their own notation. For real numbers $a < b$:

| Interval | Set-builder form | Endpoints |
|---|---|---|
| $(a, b)$ | $\{x \in \mathbb{R} : a < x < b\}$ | both excluded (open) |
| $[a, b]$ | $\{x \in \mathbb{R} : a \le x \le b\}$ | both included (closed) |
| $[a, b)$ | $\{x \in \mathbb{R} : a \le x < b\}$ | $a$ included, $b$ excluded |
| $(a, b]$ | $\{x \in \mathbb{R} : a < x \le b\}$ | $a$ excluded, $b$ included |
| $(a, \infty)$ | $\{x \in \mathbb{R} : x > a\}$ | $\infty$ is never included |
| $(-\infty, b]$ | $\{x \in \mathbb{R} : x \le b\}$ | $b$ included |

The number $b - a$ is the **length** of each of the first four intervals. However short it is, an interval with $a < b$ contains infinitely many real numbers. The whole real line is $(-\infty, \infty)$.

**Absolute value conditions.** Since $|x - c|$ is the distance between $x$ and $c$ on the number line, for $r > 0$

$$|x - c| < r \iff -r < x - c < r \iff c - r < x < c + r.$$

So the points within distance $r$ of $c$ form the open interval $(c - r, c + r)$, and with $\le$ the closed interval $[c - r, c + r]$. For example,

$$\{x \in \mathbb{R} : |x - 1| < 2\} = (-1, 3), \qquad \{x \in \mathbb{Z} : |x - 1| < 2\} = \{0, 1, 2\}.$$

The second set has the same condition with a different domain: only the integers inside $(-1, 3)$ survive.`,
      },
      {
        kind: "example",
        id: "example-roster",
        title: "Worked example: from conditions to lists",
        problem: md`Write each set in roster form and state how many elements it has.

(a) $A = \{x \in \mathbb{Z} : |x - 1| \le 2\}$

(b) $B = \{x \in \mathbb{N} : x \text{ divides } 36 \text{ and } x \text{ is odd}\}$

(c) $C$, the set of letters of the word MATHEMATICS

(d) $D = \{x \in \mathbb{R} : x^3 - 4x = 0\}$`,
        solution: md`**(a)** $|x - 1| \le 2 \iff -2 \le x - 1 \le 2 \iff -1 \le x \le 3$. The integers in $[-1, 3]$ are

$$A = \{-1, 0, 1, 2, 3\}, \quad \text{5 elements}.$$

**(b)** The divisors of $36 = 2^2 \times 3^2$ are $1, 2, 3, 4, 6, 9, 12, 18, 36$. An odd divisor can contain no factor $2$, so it divides $3^2 = 9$:

$$B = \{1, 3, 9\}, \quad \text{3 elements}.$$

**(c)** M, A, T, H, E, M, A, T, I, C, S has $11$ letters, but M, A and T each appear twice. Writing each letter once,

$$C = \{M, A, T, H, E, I, C, S\}, \quad \text{8 elements}.$$

**(d)** Factorise: $x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$, which is zero exactly when $x \in \{0, 2, -2\}$. So

$$D = \{-2, 0, 2\}, \quad \text{3 elements}.$$

Dividing both sides of $x^3 = 4x$ by $x$ would lose the root $x = 0$. Factorise instead of dividing.`,
      },
      {
        kind: "example",
        id: "example-set-builder",
        title: "Worked example: finding the rule",
        problem: md`Write each set in set-builder form.

(a) $\{2, 5, 10, 17, 26, 37\}$

(b) $\{-5, -3, -1, 1, 3, 5\}$

(c) The set of real numbers whose distance from $4$ on the number line is less than $3$. Also write it as an interval.`,
        solution: md`**(a)** Subtract $1$ from each element: $1, 4, 9, 16, 25, 36$, the squares of $1$ to $6$. So the elements are $n^2 + 1$:

$$\{2, 5, 10, 17, 26, 37\} = \{x : x = n^2 + 1,\ n \in \mathbb{N},\ n \le 6\}.$$

Check the ends: $n = 1$ gives $2$ and $n = 6$ gives $37$.

**(b)** These are the odd integers from $-5$ to $5$. Two equally good descriptions:

$$\{x \in \mathbb{Z} : x \text{ is odd},\ |x| \le 5\} = \{x : x = 2n - 1,\ n \in \mathbb{Z},\ -2 \le n \le 3\}.$$

For the second form, $n = -2$ gives $-5$ and $n = 3$ gives $5$.

**(c)** "Distance from $4$ is less than $3$" is $|x - 4| < 3$:

$$\{x \in \mathbb{R} : |x - 4| < 3\} = \{x \in \mathbb{R} : 1 < x < 7\} = (1, 7).$$

This set is infinite and has no roster form; set-builder or interval notation is the only way to write it.`,
      },
      {
        kind: "check",
        id: "check-well-defined",
        title: "Quick check",
        prompt: md`Which of the following collections is a set?`,
        options: [
          { id: "A", text: "The collection of all difficult chapters in the JEE syllabus" },
          { id: "B", text: "The collection of all even prime numbers" },
          { id: "C", text: "The collection of the five best spin bowlers in Indian cricket" },
          { id: "D", text: "The collection of all tall buildings in Mumbai" },
        ],
        correctOptionId: "B",
        explanation: md`Only B is well defined: a number either is or is not an even prime, and the only one is $2$, so the set is $\{2\}$. "Difficult", "best" and "tall" are matters of opinion, so collections A, C and D have no definite membership rule.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- A set is a **well-defined** collection of **distinct** objects; order and repetition do not matter.
- $a \in A$: $a$ is an element of $A$; $a \notin A$: it is not.
- **Roster form** lists the elements: $\{1, 2, 3, 4, 6, 12\}$. Use it whenever the set is small.
- **Set-builder form** states the rule: $\{x : P(x)\}$, with the domain written before the colon.
- The **domain** changes the set: $\{x : x^2 = 4\}$ is $\{-2, 2\}$ over $\mathbb{Z}$ but $\{2\}$ over $\mathbb{N}$.
- $\mathbb{N} = \{1, 2, 3, \dots\}$ (no zero), $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$.
- Intervals: round brackets exclude an endpoint, square brackets include it; $|x - c| < r \iff x \in (c - r, c + r)$.
- To find a solution set, factorise rather than divide, and keep only the solutions that lie in the domain.`,
      },
    ],
  },
  notes: md`## Sets and their representation

### Definition
A **set** is a well-defined collection of distinct objects, its **elements**. "Well defined" means every object either definitely belongs or definitely does not. Write $a \in A$ (belongs) and $a \notin A$ (does not belong).

- Order is irrelevant: $\{1, 2, 3\} = \{3, 2, 1\}$.
- Repetition is irrelevant: $\{1, 1, 2\} = \{1, 2\}$.
- "The best", "the tallest few", "the difficult ones" do not define sets.

### Standard sets
$\mathbb{N} = \{1, 2, 3, \dots\}$ (zero excluded), $\mathbb{Z}$ (integers), $\mathbb{Q}$ (rationals $p/q$, $q \ne 0$), $\mathbb{R}$ (reals).

### Roster form
List the elements in braces: $\{1, 2, 3, 4, 6, 12\}$. Dots continue a clear pattern: $\{1, 3, 5, \dots\}$. Sets such as the reals between $0$ and $1$ cannot be listed.

### Set-builder form
$$A = \{x : P(x)\}, \qquad a \in A \iff P(a) \text{ is true}.$$
The domain is part of the definition: $\{x \in \mathbb{Z} : x^2 < 5\} = \{-2, -1, 0, 1, 2\}$, while $\{x \in \mathbb{N} : x^2 < 5\} = \{1, 2\}$.

**Roster to set-builder:** find the $n$th term and the range of $n$, then check both ends. Example: $\{3, 6, 11, 18\} = \{n^2 + 2 : n \in \mathbb{N},\ n \le 4\}$.

**Set-builder to roster:** solve the condition, then keep only values in the domain.

### Intervals (for $a < b$)
| Notation | Meaning |
|---|---|
| $(a, b)$ | $a < x < b$ |
| $[a, b]$ | $a \le x \le b$ |
| $[a, b)$ | $a \le x < b$ |
| $(a, \infty)$ | $x > a$ |

Absolute value: for $r > 0$, $|x - c| < r \iff c - r < x < c + r$, and $|x - c| \le r \iff c - r \le x \le c + r$.

### Common mistakes
- Counting repeated letters or values twice.
- Forgetting negative integers or zero when the domain is $\mathbb{Z}$; including zero when the domain is $\mathbb{N}$.
- Dividing an equation by $x$ and losing the root $x = 0$.
- Being off by one in the index range of a set-builder description.
- Writing a round bracket where the inequality is $\le$, or vice versa.`,
  practice: [
    {
      key: "sets-repr-p1",
      subtopic: "roster-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following is the roster form of $A = \{x \in \mathbb{Z} : x^2 < 7\}$?`,
      options: [
        { id: "A", text: md`$\{-2, -1, 0, 1, 2\}$` },
        { id: "B", text: md`$\{0, 1, 2\}$` },
        { id: "C", text: md`$\{-2, -1, 1, 2\}$` },
        { id: "D", text: md`$\{-3, -2, -1, 0, 1, 2, 3\}$` },
      ],
      correct: "A",
      hints: [
        md`The domain is $\mathbb{Z}$, so negative integers and zero are allowed.`,
        md`Test the squares: $0^2 = 0$, $(\pm 1)^2 = 1$, $(\pm 2)^2 = 4$, $(\pm 3)^2 = 9$. Which are less than $7$?`,
      ],
      solution: md`We need integers whose square is less than $7$.

- $0^2 = 0 < 7$, $(\pm 1)^2 = 1 < 7$ and $(\pm 2)^2 = 4 < 7$: all included.
- $(\pm 3)^2 = 9 > 7$, and larger integers have even larger squares: excluded.

$$A = \{-2, -1, 0, 1, 2\}.$$

(Equivalently, $x^2 < 7 \iff -\sqrt7 < x < \sqrt7$ with $\sqrt7 \approx 2.65$.)`,
      commonMistakes: [
        md`Listing only non-negative integers (option B): the domain is $\mathbb{Z}$, not $\mathbb{N}$.`,
        md`Leaving out $0$ (option C): $0^2 = 0 < 7$.`,
        md`Rounding $\sqrt7 \approx 2.65$ up to $3$ (option D): $3^2 = 9$ is not less than $7$.`,
      ],
    },
    {
      key: "sets-repr-p2",
      subtopic: "set-builder-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Which set-builder description gives exactly the set $\{3, 6, 11, 18, 27\}$?`,
      options: [
        { id: "A", text: md`$\{x : x = 3n,\ n \in \mathbb{N},\ n \le 5\}$` },
        { id: "B", text: md`$\{x : x = n^2 + 2,\ n \in \mathbb{N},\ n < 5\}$` },
        { id: "C", text: md`$\{x : x = n^2 + 2,\ n \in \mathbb{N},\ n \le 5\}$` },
        { id: "D", text: md`$\{x : x = (n + 1)^2 + 2,\ n \in \mathbb{N},\ n \le 5\}$` },
      ],
      correct: "C",
      hints: [
        md`Subtract $2$ from each element. Do you recognise the numbers you get?`,
        "Once you have a formula, check that the first and last values of n give 3 and 27.",
      ],
      solution: md`Subtracting $2$ gives $1, 4, 9, 16, 25$, the squares of $1, 2, 3, 4, 5$. So the elements are $n^2 + 2$ for $n = 1, 2, 3, 4, 5$, which is option C.

Checking the others:

- A gives $\{3, 6, 9, 12, 15\}$.
- B stops at $n = 4$ and gives $\{3, 6, 11, 18\}$, missing $27$.
- D gives $(2^2 + 2), \dots, (6^2 + 2)$, that is $\{6, 11, 18, 27, 38\}$: shifted by one.`,
      commonMistakes: [
        md`Matching only the first two elements: $3$ and $6$ fit $3n$, but $11$ does not.`,
        md`Using $n < 5$ instead of $n \le 5$, which drops the last element.`,
      ],
    },
    {
      key: "sets-repr-p3",
      subtopic: "standard-sets-and-intervals",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`The set $\{x \in \mathbb{R} : |3 - 2x| \le 5\}$ is equal to`,
      options: [
        { id: "A", text: md`$[-1, 4]$` },
        { id: "B", text: md`$(-1, 4)$` },
        { id: "C", text: md`$[-4, 1]$` },
        { id: "D", text: md`$(-\infty, 4]$` },
      ],
      correct: "A",
      hints: [
        md`$|u| \le 5$ means $-5 \le u \le 5$.`,
        md`Solve $-5 \le 3 - 2x \le 5$. Dividing by a negative number reverses the inequalities.`,
      ],
      solution: md`$$|3 - 2x| \le 5 \iff -5 \le 3 - 2x \le 5 \iff -8 \le -2x \le 2.$$

Dividing by $-2$ reverses both inequalities:

$$4 \ge x \ge -1, \quad \text{that is,} \quad -1 \le x \le 4.$$

The inequality is $\le$, so both endpoints are included: the set is $[-1, 4]$.

Check: $x = -1$ gives $|3 + 2| = 5$ and $x = 4$ gives $|3 - 8| = 5$, both allowed.`,
      commonMistakes: [
        md`Using round brackets (option B) although the condition is $\le$.`,
        md`Mishandling the sign of $-2x$ and landing on $[-4, 1]$ (option C), the solution of $|2x + 3| \le 5$.`,
        md`Solving only $3 - 2x \ge -5$ and forgetting the other half of the double inequality.`,
      ],
    },
    {
      key: "sets-repr-p4",
      subtopic: "set-builder-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`How many elements does the set $\{x \in \mathbb{R} : x^2 - 3|x| + 2 = 0\}$ have?`,
      answer: 4,
      hints: [
        md`For every real $x$, $x^2 = |x|^2$. Put $t = |x|$.`,
        md`Solve $t^2 - 3t + 2 = 0$ for $t \ge 0$, then find every $x$ with $|x| = t$.`,
      ],
      solution: md`Since $x^2 = |x|^2$, put $t = |x| \ge 0$:

$$t^2 - 3t + 2 = 0 \iff (t - 1)(t - 2) = 0 \iff t = 1 \text{ or } t = 2.$$

Both values are non-negative, so both are allowed. Each gives two values of $x$:

$$|x| = 1 \Rightarrow x = \pm 1, \qquad |x| = 2 \Rightarrow x = \pm 2.$$

The set is $\{-2, -1, 1, 2\}$, with $4$ elements.

Check: $x = -2$ gives $4 - 6 + 2 = 0$.`,
      commonMistakes: [
        md`Replacing $|x|$ by $x$ and finding only $\{1, 2\}$.`,
        md`Stopping at the values of $t$ and answering 2.`,
      ],
    },
    {
      key: "sets-repr-p5",
      subtopic: "set-builder-form",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "integer",
      stem: md`Find the number of elements of the set $S = \{(x, y) : x, y \in \mathbb{Z},\ x^2 + y^2 \le 10\}$.`,
      answer: 37,
      hints: [
        md`The elements are ordered pairs of integers. Since $x^2 \le 10$, $x$ can only be $0, \pm 1, \pm 2, \pm 3$.`,
        md`For each value of $x$, count the integers $y$ with $y^2 \le 10 - x^2$. The count for $x$ and for $-x$ is the same.`,
      ],
      solution: md`Since $y^2 \ge 0$, we need $x^2 \le 10$, so $x \in \{-3, -2, -1, 0, 1, 2, 3\}$. For each $x$, count the integers $y$ with $y^2 \le 10 - x^2$:

| $x$ | $10 - x^2$ | allowed $y$ | count |
|---|---|---|---|
| $0$ | $10$ | $-3, \dots, 3$ | $7$ |
| $\pm 1$ | $9$ | $-3, \dots, 3$ | $7$ each |
| $\pm 2$ | $6$ | $-2, \dots, 2$ | $5$ each |
| $\pm 3$ | $1$ | $-1, 0, 1$ | $3$ each |

$$n(S) = 7 + 2(7) + 2(5) + 2(3) = 7 + 14 + 10 + 6 = 37.$$

These are the lattice points inside or on the circle of radius $\sqrt{10}$ centred at the origin.`,
      commonMistakes: [
        "Counting only x ≥ 0, or only y ≥ 0, and missing the pairs in the other quadrants.",
        md`Treating $(1, 3)$ and $(3, 1)$ as the same element: these are ordered pairs, so they are different.`,
      ],
    },
  ],
};
