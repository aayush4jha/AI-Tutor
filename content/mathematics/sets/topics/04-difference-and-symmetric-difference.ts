import { md, type TopicContent } from "../../../types";

export const differenceAndSymmetricDifference: TopicContent = {
  slug: "difference-and-symmetric-difference",
  name: "Difference and symmetric difference of sets",
  difficulty: 3,
  estimatedMinutes: 50,
  exams: ["jee_advanced"],
  officialText: {
    jee_advanced: "difference and symmetric difference of sets",
  },
  prerequisites: ["union-intersection-and-complement"],
  subtopics: [
    { slug: "set-difference", name: "Difference of sets" },
    { slug: "symmetric-difference", name: "Symmetric difference" },
    { slug: "counting-and-properties", name: "Counting and algebraic properties" },
  ],
  objectives: [
    md`Compute $A - B$ and $A \,\Delta\, B$ for sets in roster form and for intervals of real numbers.`,
    md`Prove $A - B = A \cap B'$ and $A \,\Delta\, B = (A \cup B) - (A \cap B)$ by element-chasing.`,
    md`Calculate $n(A - B)$ and $n(A \,\Delta\, B)$ from $n(A)$, $n(B)$ and $n(A \cap B)$.`,
    md`Apply the properties of symmetric difference, including associativity, $A \,\Delta\, \varnothing = A$ and $A \,\Delta\, A = \varnothing$, to solve set equations.`,
  ],
  misconceptions: [
    md`Assuming $A - B = B - A$: difference is not commutative, and the two sets are in fact disjoint.`,
    md`Writing $n(A - B) = n(A) - n(B)$: the correct count is $n(A) - n(A \cap B)$, which agrees only when $B \subseteq A$.`,
    md`Taking $A \,\Delta\, B$ to be $A \cup B$: the common part $A \cap B$ is removed.`,
    md`Believing $(A - B) \cup B = A$: it equals $A \cup B$, and equals $A$ only when $B \subseteq A$.`,
  ],
  keyFormulas: [
    { latex: String.raw`A - B = \{x : x \in A,\ x \notin B\} = A \cap B'`, description: "Difference: elements of A that are not in B" },
    { latex: String.raw`A \,\Delta\, B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B)`, description: "Symmetric difference: elements in exactly one of the two sets" },
    { latex: String.raw`n(A - B) = n(A) - n(A \cap B)`, description: "Counting a difference" },
    { latex: String.raw`n(A \,\Delta\, B) = n(A) + n(B) - 2\,n(A \cap B)`, description: "Counting a symmetric difference" },
    { latex: String.raw`A \,\Delta\, \varnothing = A,\quad A \,\Delta\, A = \varnothing,\quad A \,\Delta\, B = \varnothing \iff A = B`, description: "Identity and self-inverse properties" },
    { latex: String.raw`(A \,\Delta\, B) \,\Delta\, C = A \,\Delta\, (B \,\Delta\, C)`, description: "Symmetric difference is associative" },
  ],
  lesson: {
    title: "Difference and Symmetric Difference",
    overview: md`Union and intersection combine sets; difference removes one set from another. In this lesson you will define the difference $A - B$ and the symmetric difference $A \,\Delta\, B$ (the elements in exactly one of the two sets), express both through union, intersection and complement, count them, and use the surprisingly neat algebra of $\Delta$ to solve equations such as $A \,\Delta\, X = B$. These operations appear in JEE Advanced both directly and inside relations and probability.`,
    sections: [
      {
        kind: "concept",
        id: "difference",
        title: "The difference of two sets",
        markdown: md`The **difference** $A - B$ (read "$A$ minus $B$", also written $A \setminus B$) is the set of elements of $A$ that are not in $B$:

$$A - B = \{x : x \in A \text{ and } x \notin B\}.$$

For $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6, 7\}$:

$$A - B = \{1, 2, 3\}, \qquad B - A = \{6, 7\}.$$

So difference is **not commutative**. On a Venn diagram, $A - B$ is the part of circle $A$ outside circle $B$ ("only $A$").

**Difference through complement.** "$x \notin B$" means "$x \in B'$", so

$$A - B = A \cap B'.$$

This turns every difference into an intersection, so all the laws of union, intersection and complement apply to differences. The complement itself is a difference: $A' = U - A$.

**Basic facts**, each read off the Venn diagram and proved by element-chasing:

- $A - B \subseteq A$, and $(A - B) \cap B = \varnothing$.
- $A - B = \varnothing \iff A \subseteq B$: nothing of $A$ lies outside $B$.
- $A - B = A \iff A \cap B = \varnothing$.
- $A - B$, $A \cap B$ and $B - A$ are pairwise disjoint, and their union is $A \cup B$.
- $(A - B) \cup B = A \cup B$, not $A$.

**Counting.** Since $A$ is the disjoint union of $A - B$ and $A \cap B$,

$$n(A - B) = n(A) - n(A \cap B).$$

The tempting formula $n(A) - n(B)$ is right only if $B \subseteq A$.

**Intervals.** For $A = [1, 5)$ and $B = (3, 8]$ in $\mathbb{R}$: $A - B$ keeps the numbers in $[1, 5)$ that are not in $(3, 8]$, that is, $x \le 3$. So $A - B = [1, 3]$. Similarly $B - A = [5, 8]$: the point $5$ is in $B$ and not in $A$.`,
      },
      {
        kind: "concept",
        id: "symmetric-difference",
        title: "The symmetric difference",
        markdown: md`The **symmetric difference** of $A$ and $B$ is the set of elements in exactly one of the two sets:

$$A \,\Delta\, B = (A - B) \cup (B - A).$$

On a Venn diagram it is the two crescent-shaped regions "only $A$" and "only $B$", with the overlap removed. That gives a second formula:

$$A \,\Delta\, B = (A \cup B) - (A \cap B).$$

**Proof that the two forms agree.** $x \in (A \cup B) - (A \cap B)$ means $x$ is in at least one of the sets but not in both, that is, in exactly one. If it is in $A$ only, then $x \in A - B$; if in $B$ only, then $x \in B - A$. Conversely, an element of $A - B$ or of $B - A$ is in exactly one set. Both sides are "the elements in exactly one of $A$, $B$".

Using complements, $A \,\Delta\, B = (A \cap B') \cup (A' \cap B)$.

For $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6, 7\}$: $A \,\Delta\, B = \{1, 2, 3\} \cup \{6, 7\} = \{1, 2, 3, 6, 7\}$, which is $A \cup B$ with $\{4, 5\}$ removed.

**Counting.** The two pieces are disjoint, so

$$n(A \,\Delta\, B) = [n(A) - n(A \cap B)] + [n(B) - n(A \cap B)] = n(A) + n(B) - 2\,n(A \cap B).$$

Compare $n(A \cup B) = n(A) + n(B) - n(A \cap B)$: the overlap is subtracted once for the union, twice for the symmetric difference. Hence $n(A \,\Delta\, B) = n(A \cup B) - n(A \cap B)$.

**Membership in words.** It helps to think of $\Delta$ as "exclusive or": $x \in A \,\Delta\, B$ when exactly one of the statements "$x \in A$", "$x \in B$" is true.`,
      },
      {
        kind: "concept",
        id: "properties-of-delta",
        title: "The algebra of symmetric difference",
        markdown: md`Symmetric difference behaves very much like addition:

| Property | Statement |
|---|---|
| commutative | $A \,\Delta\, B = B \,\Delta\, A$ |
| associative | $(A \,\Delta\, B) \,\Delta\, C = A \,\Delta\, (B \,\Delta\, C)$ |
| identity | $A \,\Delta\, \varnothing = A$ |
| self-inverse | $A \,\Delta\, A = \varnothing$ |
| with $U$ | $A \,\Delta\, U = A'$ |
| distributive | $A \cap (B \,\Delta\, C) = (A \cap B) \,\Delta\, (A \cap C)$ |

**Why associativity holds (parity argument).** Ask, for a single element $x$, how many of the three sets contain it. Applying $\Delta$ to two sets keeps $x$ exactly when it lies in an odd number (one) of them. Doing it twice, $x \in (A \,\Delta\, B) \,\Delta\, C$ exactly when $x$ lies in an **odd number** of $A$, $B$, $C$ (one or three). That description does not depend on the bracketing, so both sides are equal. We may therefore write $A \,\Delta\, B \,\Delta\, C$ without brackets: the elements belonging to exactly one or to all three of the sets.

**Consequences.**

- $A \,\Delta\, B = \varnothing \iff A = B$, because an element in exactly one of the sets would witness $A \ne B$.
- **Cancellation:** if $A \,\Delta\, B = A \,\Delta\, C$, then applying $A \,\Delta$ to both sides gives $B = C$.
- **Solving equations:** the equation $A \,\Delta\, X = B$ has exactly one solution, $X = A \,\Delta\, B$. Proof: apply $A \,\Delta$ to both sides; the left becomes $(A \,\Delta\, A) \,\Delta\, X = \varnothing \,\Delta\, X = X$.

Not every law of $\cup$ and $\cap$ carries over. For example, $A \cup (B \,\Delta\, C) = (A \cup B) \,\Delta\, (A \cup C)$ is **false**: with $A = \{1\}$ and $B = C = \varnothing$, the left side is $\{1\}$ and the right side is $\{1\} \,\Delta\, \{1\} = \varnothing$.

**Checking an identity by membership table.** For an identity in $A$, $B$, $C$, list all $8$ possible memberships of an element and compare both sides row by row. If they agree in every row, the identity holds for all sets; one disagreeing row gives a counterexample.`,
      },
      {
        kind: "example",
        id: "example-intervals-delta",
        title: "Worked example: differences of intervals",
        problem: md`In $U = \mathbb{R}$, let $A = [1, 5)$ and $B = (3, 8]$. Find $A - B$, $B - A$ and $A \,\Delta\, B$, and the total length of $A \,\Delta\, B$.`,
        solution: md`Draw both intervals on a number line; they overlap on $(3, 5)$.

**$A - B$.** Take $x \in [1, 5)$ and remove the points of $(3, 8]$, i.e. those with $x > 3$. What remains is $1 \le x \le 3$; the point $3$ stays because $3 \notin B$:

$$A - B = [1, 3].$$

**$B - A$.** Take $x \in (3, 8]$ and remove the points of $[1, 5)$, i.e. those with $x < 5$. What remains is $5 \le x \le 8$; the point $5$ stays because $5 \notin A$:

$$B - A = [5, 8].$$

**$A \,\Delta\, B$.**

$$A \,\Delta\, B = [1, 3] \cup [5, 8].$$

Check with the other formula: $A \cup B = [1, 8]$ and $A \cap B = (3, 5)$, so $(A \cup B) - (A \cap B) = [1, 3] \cup [5, 8]$. ✓

Total length $= (3 - 1) + (8 - 5) = 5$.`,
      },
      {
        kind: "example",
        id: "example-solve-delta",
        title: "Worked example: solving a set equation",
        problem: md`Let $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5, 6\}$. Find the set $X$ such that $A \,\Delta\, X = B$, and verify your answer.`,
        solution: md`Apply $A \,\Delta$ to both sides and use associativity:

$$A \,\Delta\, (A \,\Delta\, X) = (A \,\Delta\, A) \,\Delta\, X = \varnothing \,\Delta\, X = X,$$

so

$$X = A \,\Delta\, B = (A - B) \cup (B - A) = \{1, 2\} \cup \{5, 6\} = \{1, 2, 5, 6\}.$$

**Verify:** $A \,\Delta\, X = \{1, 2, 3, 4\} \,\Delta\, \{1, 2, 5, 6\}$. The common elements $1, 2$ are removed and the rest kept: $\{3, 4, 5, 6\} = B$. ✓

Think of it as "$X$ records exactly where $A$ and $B$ disagree": $1, 2$ must be switched off and $5, 6$ switched on.`,
      },
      {
        kind: "check",
        id: "check-count-delta",
        title: "Quick check",
        prompt: md`If $n(A) = 12$, $n(B) = 9$ and $n(A \cap B) = 4$, then $n(A \,\Delta\, B)$ is`,
        options: [
          { id: "A", text: "13" },
          { id: "B", text: "17" },
          { id: "C", text: "21" },
          { id: "D", text: "8" },
        ],
        correctOptionId: "A",
        explanation: md`$n(A \,\Delta\, B) = n(A) + n(B) - 2\,n(A \cap B) = 12 + 9 - 8 = 13$. Check: only $A$ has $8$ elements and only $B$ has $5$, total $13$. The value $17$ is $n(A \cup B)$, $21$ ignores the overlap, and $8$ is $n(A - B)$ alone.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $A - B = \{x \in A : x \notin B\} = A \cap B'$; not commutative; $A - B = \varnothing \iff A \subseteq B$.
- $A - B$, $A \cap B$, $B - A$ are disjoint with union $A \cup B$.
- $n(A - B) = n(A) - n(A \cap B)$, not $n(A) - n(B)$.
- $A \,\Delta\, B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B)$: elements in exactly one set.
- $n(A \,\Delta\, B) = n(A) + n(B) - 2\,n(A \cap B)$.
- $\Delta$ is commutative and associative, with $A \,\Delta\, \varnothing = A$, $A \,\Delta\, A = \varnothing$ and $A \,\Delta\, U = A'$.
- $x \in A \,\Delta\, B \,\Delta\, C$ iff $x$ is in an odd number of the three sets.
- $A \,\Delta\, X = B$ has the unique solution $X = A \,\Delta\, B$; $A \,\Delta\, B = \varnothing \iff A = B$.
- Test any identity with an 8-row membership table.`,
      },
    ],
  },
  notes: md`## Difference and symmetric difference

### Difference
$$A - B = \{x : x \in A,\ x \notin B\} = A \cap B'$$
- Not commutative; $A - B$ and $B - A$ are disjoint.
- $A - B \subseteq A$; $A - B = \varnothing \iff A \subseteq B$; $A - B = A \iff A \cap B = \varnothing$.
- $A' = U - A$; $(A - B) \cup B = A \cup B$.
- $n(A - B) = n(A) - n(A \cap B)$.

### Symmetric difference
$$A \,\Delta\, B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B) = (A \cap B') \cup (A' \cap B)$$
- Elements in **exactly one** of the two sets ("exclusive or").
- $n(A \,\Delta\, B) = n(A) + n(B) - 2\,n(A \cap B) = n(A \cup B) - n(A \cap B)$.
- If $A \cap B = \varnothing$, then $A \,\Delta\, B = A \cup B$.

### Properties of $\Delta$
| Law | Statement |
|---|---|
| commutative | $A \,\Delta\, B = B \,\Delta\, A$ |
| associative | $(A \,\Delta\, B) \,\Delta\, C = A \,\Delta\, (B \,\Delta\, C)$ |
| identity | $A \,\Delta\, \varnothing = A$ |
| self-inverse | $A \,\Delta\, A = \varnothing$ |
| with $U$ | $A \,\Delta\, U = A'$ |
| distributive | $A \cap (B \,\Delta\, C) = (A \cap B) \,\Delta\, (A \cap C)$ |
| complements | $A' \,\Delta\, B' = A \,\Delta\, B$ |

- $A \,\Delta\, B \,\Delta\, C$: elements in an odd number (one or three) of the sets.
- $A \,\Delta\, B = \varnothing \iff A = B$.
- $A \,\Delta\, B = A \,\Delta\, C \Rightarrow B = C$ (cancellation).
- $A \,\Delta\, X = B \iff X = A \,\Delta\, B$.
- **Not** true in general: $A \cup (B \,\Delta\, C) = (A \cup B) \,\Delta\, (A \cup C)$.

### Method: membership tables
For each of the $2^k$ membership patterns of an element in $k$ sets, evaluate both sides ($\cup$ = or, $\cap$ = and, $'$ = not, $\Delta$ = exactly one). Agreement in every row proves the identity; one bad row gives a counterexample.

### Intervals
Track endpoints: in $\mathbb{R}$, $[1, 5) - (3, 8] = [1, 3]$ and $(3, 8] - [1, 5) = [5, 8]$.

### Common mistakes
- $n(A - B) = n(A) - n(B)$.
- Forgetting to remove $A \cap B$ in $A \,\Delta\, B$.
- Subtracting $n(A \cap B)$ only once when counting $A \,\Delta\, B$.
- Losing an endpoint when subtracting intervals.`,
  practice: [
    {
      key: "sets-diff-p1",
      subtopic: "symmetric-difference",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Let $A = \{1, 2, 3, 4, 5, 6\}$ and $B = \{2, 4, 6, 8, 10\}$. Then $A \,\Delta\, B$ is`,
      options: [
        { id: "A", text: md`$\{1, 3, 5, 8, 10\}$` },
        { id: "B", text: md`$\{1, 3, 5\}$` },
        { id: "C", text: md`$\{2, 4, 6\}$` },
        { id: "D", text: md`$\{1, 2, 3, 4, 5, 6, 8, 10\}$` },
      ],
      correct: "A",
      hints: [
        md`$A \,\Delta\, B = (A - B) \cup (B - A)$.`,
        md`Find $A - B$ and $B - A$ separately, then combine them.`,
      ],
      solution: md`$$A - B = \{1, 3, 5\}, \qquad B - A = \{8, 10\},$$

$$A \,\Delta\, B = \{1, 3, 5, 8, 10\}.$$

Check: $A \cup B = \{1, 2, 3, 4, 5, 6, 8, 10\}$ and $A \cap B = \{2, 4, 6\}$; removing the intersection from the union gives the same set.`,
      commonMistakes: [
        md`Giving only $A - B$ (option B).`,
        md`Giving the union (option D) without removing the common elements.`,
      ],
    },
    {
      key: "sets-diff-p2",
      subtopic: "set-difference",
      exams: ["jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`For finite sets $A$ and $B$, $n(A) = 25$, $n(B) = 18$ and $n(A \cup B) = 35$. Then $n(A - B)$ is`,
      options: [
        { id: "A", text: "17" },
        { id: "B", text: "7" },
        { id: "C", text: "10" },
        { id: "D", text: "27" },
      ],
      correct: "A",
      hints: [
        md`First find $n(A \cap B)$ from the union formula.`,
        md`$n(A - B) = n(A) - n(A \cap B)$.`,
      ],
      solution: md`$$n(A \cap B) = n(A) + n(B) - n(A \cup B) = 25 + 18 - 35 = 8.$$

$$n(A - B) = n(A) - n(A \cap B) = 25 - 8 = 17.$$

Check: $n(B - A) = 18 - 8 = 10$, and $17 + 8 + 10 = 35 = n(A \cup B)$. ✓`,
      commonMistakes: [
        md`Using $n(A) - n(B) = 7$, which is valid only when $B \subseteq A$.`,
        md`Answering $n(B - A) = 10$ or $n(A \,\Delta\, B) = 27$.`,
      ],
    },
    {
      key: "sets-diff-p3",
      subtopic: "symmetric-difference",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "integer",
      stem: md`Let $A = \{x \in \mathbb{R} : |x - 2| \le 3\}$ and $B = \{x \in \mathbb{R} : x^2 < 16\}$. How many integers belong to $A \,\Delta\, B$?`,
      answer: 4,
      hints: [
        md`Write both sets as intervals: $A = [-1, 5]$ and $B = (-4, 4)$.`,
        md`Find $A - B$ and $B - A$ on a number line, then count the integers in each piece.`,
      ],
      solution: md`$|x - 2| \le 3 \iff -1 \le x \le 5$, so $A = [-1, 5]$. And $x^2 < 16 \iff -4 < x < 4$, so $B = (-4, 4)$.

- $A - B$: points of $[-1, 5]$ with $x \ge 4$, that is $[4, 5]$. Integers: $4, 5$.
- $B - A$: points of $(-4, 4)$ with $x < -1$, that is $(-4, -1)$. Integers: $-3, -2$.

$$A \,\Delta\, B = (-4, -1) \cup [4, 5],$$

which contains the $4$ integers $-3, -2, 4, 5$.

Note that $-1 \in A$ and $-1 \in B$, so $-1$ is not in $A \,\Delta\, B$; and $4 \notin B$ because the inequality $x^2 < 16$ is strict.`,
      commonMistakes: [
        md`Including $-1$, which lies in both sets.`,
        md`Treating $B$ as $[-4, 4]$ and losing the integer $4$, or adding $-4$.`,
      ],
    },
    {
      key: "sets-diff-p4",
      subtopic: "counting-and-properties",
      exams: ["jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`For subsets $A$ and $B$ of a universal set $U$, which of the following is **not** equal to $A \,\Delta\, B$ in general?`,
      options: [
        { id: "A", text: md`$(A \cup B) - (A \cap B)$` },
        { id: "B", text: md`$A' \,\Delta\, B'$` },
        { id: "C", text: md`$(A \cup B) \cap (A' \cup B')$` },
        { id: "D", text: md`$A \,\Delta\, B'$` },
      ],
      correct: "D",
      hints: [
        "An element belongs to A Δ B exactly when it is in one of the two sets but not both. Check each option against that description.",
        md`Make a membership table with the four rows ($x \in A$ or not, $x \in B$ or not).`,
      ],
      solution: md`Write $a$ and $b$ for the statements $x \in A$ and $x \in B$. Then $x \in A \,\Delta\, B$ exactly when one of $a$, $b$ is true. Check each option in the four cases:

| $x \in A$ | $x \in B$ | $A \,\Delta\, B$ | A | B | C | D |
|---|---|---|---|---|---|---|
| yes | yes | no | no | no | no | yes |
| yes | no | yes | yes | yes | yes | no |
| no | yes | yes | yes | yes | yes | no |
| no | no | no | no | no | no | yes |

- **A** is the second standard formula for $A \,\Delta\, B$.
- **B:** $x$ is in exactly one of $A'$, $B'$ exactly when it is in exactly one of $A$, $B$.
- **C:** $A' \cup B' = (A \cap B)'$, so C is $(A \cup B) - (A \cap B)$.
- **D** disagrees in every row: $A \,\Delta\, B' = (A \,\Delta\, B)'$, the complement of what we want.`,
      commonMistakes: [
        md`Assuming complementing both sets changes $A \,\Delta\, B$ (rejecting B).`,
        md`Not recognising $A' \cup B'$ as $(A \cap B)'$ in option C.`,
      ],
    },
    {
      key: "sets-diff-p5",
      subtopic: "counting-and-properties",
      exams: ["jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 210,
      type: "multiple_correct",
      stem: md`For all subsets $A$, $B$, $C$ of a universal set $U$, which of the following is/are always true?`,
      options: [
        { id: "A", text: md`$A \,\Delta\, (B \,\Delta\, C) = (A \,\Delta\, B) \,\Delta\, C$` },
        { id: "B", text: md`$A \cap (B \,\Delta\, C) = (A \cap B) \,\Delta\, (A \cap C)$` },
        { id: "C", text: md`$A \cup (B \,\Delta\, C) = (A \cup B) \,\Delta\, (A \cup C)$` },
        { id: "D", text: md`If $A \,\Delta\, B = A \,\Delta\, C$, then $B = C$.` },
      ],
      correct: ["A", "B", "D"],
      hints: [
        "For A, count in how many of the three sets an element lies; Δ keeps elements lying in an odd number of sets.",
        md`For C, try $A = \{1\}$ and $B = C = \varnothing$. For D, apply $A \,\Delta$ to both sides.`,
      ],
      solution: md`- **A — true.** An element lies in either side exactly when it belongs to an odd number of $A$, $B$, $C$. So $\Delta$ is associative.
- **B — true.** If $x \notin A$, $x$ is in neither side. If $x \in A$, then $x \in A \cap B \iff x \in B$ and $x \in A \cap C \iff x \in C$, so both sides reduce to "$x$ is in exactly one of $B$, $C$".
- **C — false.** With $A = \{1\}$ and $B = C = \varnothing$: the left side is $\{1\} \cup \varnothing = \{1\}$, but the right side is $\{1\} \,\Delta\, \{1\} = \varnothing$. In general, an element of $A$ lies in both $A \cup B$ and $A \cup C$, so it is always removed on the right.
- **D — true.** Apply $A \,\Delta$ to both sides: $(A \,\Delta\, A) \,\Delta\, B = (A \,\Delta\, A) \,\Delta\, C$, so $\varnothing \,\Delta\, B = \varnothing \,\Delta\, C$, i.e. $B = C$.`,
      commonMistakes: [
        md`Assuming that because $\cap$ distributes over $\Delta$, $\cup$ must too (option C).`,
        md`Rejecting D by analogy with $A \cup B = A \cup C$, where cancellation fails.`,
      ],
    },
  ],
};
