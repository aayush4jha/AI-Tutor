import { md, type TopicContent } from "../../../types";

export const unionIntersectionAndComplement: TopicContent = {
  slug: "union-intersection-and-complement",
  name: "Union, intersection and complement",
  difficulty: 2,
  estimatedMinutes: 50,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Union, intersection and complement of sets",
    jee_advanced: "algebra of sets, intersection, complement",
  },
  prerequisites: ["types-of-sets"],
  subtopics: [
    { slug: "venn-diagrams", name: "Universal set and Venn diagrams" },
    { slug: "union-and-intersection", name: "Union and intersection" },
    { slug: "complement", name: "Complement of a set" },
    { slug: "counting-two-sets", name: "Counting with two sets" },
  ],
  objectives: [
    md`Compute $A \cup B$, $A \cap B$ and $A'$ for sets given in roster or set-builder form, including intervals of real numbers.`,
    "Represent unions, intersections and complements on a Venn diagram and read regions off one.",
    md`Derive $n(A \cup B) = n(A) + n(B) - n(A \cap B)$ and use it to find any one of the four quantities from the other three.`,
    md`Prove simple facts such as "$A \cup B = B$ if and only if $A \subseteq B$" by element-chasing.`,
  ],
  misconceptions: [
    md`Adding $n(A) + n(B)$ to get $n(A \cup B)$: the common elements are then counted twice.`,
    md`Finding a complement without fixing the universal set: $A'$ depends on $U$.`,
    md`Thinking $A \cap B = \varnothing$ means one of the sets is empty: it means the sets have no common element.`,
    md`Getting the endpoints of a complement wrong: in $\mathbb{R}$, the complement of $(1, 3]$ is $(-\infty, 1] \cup (3, \infty)$.`,
  ],
  keyFormulas: [
    { latex: String.raw`A \cup B = \{x : x \in A \text{ or } x \in B\}`, description: "Union: elements in at least one of the sets" },
    { latex: String.raw`A \cap B = \{x : x \in A \text{ and } x \in B\}`, description: "Intersection: elements common to both sets" },
    { latex: String.raw`A' = \{x \in U : x \notin A\}`, description: "Complement of A relative to the universal set U" },
    { latex: String.raw`n(A \cup B) = n(A) + n(B) - n(A \cap B)`, description: "Counting a union of two finite sets" },
    { latex: String.raw`n(A') = n(U) - n(A)`, description: "Counting a complement" },
    { latex: String.raw`A \cup A' = U,\quad A \cap A' = \varnothing,\quad (A')' = A`, description: "Complement laws" },
  ],
  lesson: {
    title: "Union, Intersection and Complement",
    overview: md`Just as numbers are combined by addition and multiplication, sets are combined by union and intersection, and the complement plays the role of "not". In this lesson you will define the three operations, picture them on Venn diagrams, apply them to intervals of real numbers (where endpoints need care), and derive the most used counting formula of the chapter, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.`,
    sections: [
      {
        kind: "concept",
        id: "universal-set-and-venn",
        title: "The universal set and Venn diagrams",
        markdown: md`Every set operation takes place inside a **universal set** $U$, the collection of all objects under discussion. In a **Venn diagram**, $U$ is drawn as a rectangle and the sets inside it as circles (or other closed curves). An element of a set is a point inside its circle.

With two sets $A$ and $B$, the circles divide the rectangle into four regions, and every element of $U$ lies in exactly one of them:

| Region | Description | In set notation |
|---|---|---|
| 1 | in $A$ but not in $B$ | $A \cap B'$ |
| 2 | in both $A$ and $B$ | $A \cap B$ |
| 3 | in $B$ but not in $A$ | $A' \cap B$ |
| 4 | in neither | $A' \cap B'$ |

(The notation in the last column is defined below.) Most problems in this chapter come down to working out which regions a set is made of. A diagram suggests what is true; a proof must work element by element for every possible set.

If $A \subseteq B$, the circle for $A$ is drawn inside the circle for $B$, and region 1 is empty. If $A$ and $B$ have no common element, the circles are drawn apart, and region 2 is empty.`,
      },
      {
        kind: "concept",
        id: "union-and-intersection",
        title: "Union and intersection",
        markdown: md`The **union** of $A$ and $B$ is the set of elements in $A$ or in $B$ (or in both):

$$A \cup B = \{x : x \in A \text{ or } x \in B\}.$$

The **intersection** is the set of elements in both:

$$A \cap B = \{x : x \in A \text{ and } x \in B\}.$$

In mathematics "or" is **inclusive**: an element in both sets belongs to the union, and it is written only once. For $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5\}$,

$$A \cup B = \{1, 2, 3, 4, 5\}, \qquad A \cap B = \{3, 4\}.$$

If $A \cap B = \varnothing$, the sets are **disjoint**: for example, the even and the odd integers. Disjoint does not mean that either set is empty.

**Immediate facts.** For all sets $A$ and $B$:

- $A \cap B \subseteq A \subseteq A \cup B$ (and the same with $B$).
- $A \cup \varnothing = A$, $A \cap \varnothing = \varnothing$, $A \cup U = U$, $A \cap U = A$.

**Proof idea: $A \cup B = B$ if and only if $A \subseteq B$.**

- Suppose $A \subseteq B$. Any $x \in A \cup B$ is in $A$ (hence in $B$) or in $B$; either way $x \in B$. So $A \cup B \subseteq B$, and $B \subseteq A \cup B$ always, giving $A \cup B = B$.
- Conversely, suppose $A \cup B = B$. Then $A \subseteq A \cup B = B$.

In the same way, $A \cap B = A$ if and only if $A \subseteq B$.

**Intervals.** Draw both intervals on one number line and read off the overlap and the total extent, paying attention to each endpoint. For $A = [-1, 3)$ and $B = (2, 5]$:

$$A \cup B = [-1, 5], \qquad A \cap B = (2, 3).$$

The point $3$ is not in $A$ but is in $B$, so it belongs to the union but not to the intersection; the point $2$ is in $A$ but not in $B$, so it is likewise excluded from the intersection.`,
      },
      {
        kind: "concept",
        id: "complement",
        title: "The complement of a set",
        markdown: md`The **complement** of $A$ (relative to $U$) is the set of elements of $U$ that are not in $A$:

$$A' = \{x \in U : x \notin A\}.$$

It is also written $A^c$ or $\overline{A}$. On a Venn diagram it is everything inside the rectangle and outside the circle $A$.

**The complement depends on $U$.** Let $A = \{2, 4, 6\}$. If $U = \{1, 2, \dots, 7\}$ then $A' = \{1, 3, 5, 7\}$, but if $U = \{1, 2, \dots, 10\}$ then $A' = \{1, 3, 5, 7, 8, 9, 10\}$. Always fix $U$ first.

**Complement laws.** For every $A \subseteq U$:

$$A \cup A' = U, \qquad A \cap A' = \varnothing, \qquad (A')' = A, \qquad U' = \varnothing, \qquad \varnothing' = U.$$

Each comes straight from the definition: every element of $U$ is either in $A$ or not (so $A \cup A' = U$), never both (so $A \cap A' = \varnothing$), and "not not in $A$" means "in $A$".

**Complements of intervals.** In $U = \mathbb{R}$, an endpoint changes status when you take the complement:

$$[2, 5)' = (-\infty, 2) \cup [5, \infty), \qquad (-\infty, 1]' = (1, \infty).$$

The point $2$ was in $[2, 5)$, so it is not in the complement; $5$ was not, so it is.

**Complement of a union and of an intersection.** On the Venn diagram, the region outside $A \cup B$ is the region outside both circles, so $(A \cup B)' = A' \cap B'$. Likewise $(A \cap B)' = A' \cup B'$. These are De Morgan's laws, proved in a later topic. They give the "neither" region (region 4) its usual name, $A' \cap B'$.`,
      },
      {
        kind: "concept",
        id: "counting-two-sets",
        title: "Counting the elements of a union",
        markdown: md`For finite sets, how many elements does $A \cup B$ have? Simply adding $n(A) + n(B)$ counts each element of $A \cap B$ twice: once as a member of $A$ and once as a member of $B$. Subtracting $n(A \cap B)$ corrects this.

To see it precisely, split $A \cup B$ into the three disjoint regions of the Venn diagram:

- only $A$: $n(A) - n(A \cap B)$,
- both: $n(A \cap B)$,
- only $B$: $n(B) - n(A \cap B)$.

Disjoint pieces can be counted by adding, so

$$n(A \cup B) = [n(A) - n(A \cap B)] + n(A \cap B) + [n(B) - n(A \cap B)] = n(A) + n(B) - n(A \cap B).$$

Special case: if $A$ and $B$ are disjoint, $n(A \cup B) = n(A) + n(B)$.

**Complements.** Since $A$ and $A'$ are disjoint with union $U$, $n(A) + n(A') = n(U)$, so

$$n(A') = n(U) - n(A), \qquad n(A' \cap B') = n(U) - n(A \cup B).$$

The second formula counts the elements in neither set. Together, these two formulas let you find any region of a two-set Venn diagram from a few given numbers. The formula has four quantities, $n(A \cup B)$, $n(A)$, $n(B)$ and $n(A \cap B)$; given any three you can find the fourth.`,
      },
      {
        kind: "example",
        id: "example-intervals",
        title: "Worked example: operations on intervals",
        problem: md`Take $U = \mathbb{R}$, $A = \{x : -2 \le x < 3\}$ and $B = \{x : 1 < x \le 6\}$. Find $A \cup B$, $A \cap B$, $A'$ and $A' \cap B$.`,
        solution: md`In interval notation $A = [-2, 3)$ and $B = (1, 6]$. Mark both on a number line.

**Union.** Together the two intervals cover everything from $-2$ (included, from $A$) to $6$ (included, from $B$) without a gap, since they overlap on $(1, 3)$:

$$A \cup B = [-2, 6].$$

**Intersection.** A number is in both when $x > 1$ (from $B$) and $x < 3$ (from $A$):

$$A \cap B = (1, 3).$$

**Complement.** The numbers not in $[-2, 3)$ are those below $-2$ and those from $3$ onwards. The endpoint $-2$ belonged to $A$, so it is excluded; $3$ did not, so it is included:

$$A' = (-\infty, -2) \cup [3, \infty).$$

**$A' \cap B$.** Intersect $(-\infty, -2) \cup [3, \infty)$ with $(1, 6]$. The part below $-2$ misses $B$ entirely; the part from $3$ onwards meets $B$ in $[3, 6]$:

$$A' \cap B = [3, 6].$$

This is region 3 of the Venn diagram: in $B$ but not in $A$.`,
      },
      {
        kind: "example",
        id: "example-counting",
        title: "Worked example: tea and coffee",
        problem: md`In a hostel of $70$ students, $37$ drink coffee and $52$ drink tea. Every student drinks at least one of the two. How many drink both? How many drink coffee but not tea?`,
        solution: md`Let $C$ and $T$ be the sets of coffee and tea drinkers, with $U$ the $70$ students. "Every student drinks at least one" means $C \cup T = U$, so $n(C \cup T) = 70$.

$$n(C \cup T) = n(C) + n(T) - n(C \cap T) \;\Rightarrow\; 70 = 37 + 52 - n(C \cap T) \;\Rightarrow\; n(C \cap T) = 19.$$

Coffee but not tea is $C \cap T'$:

$$n(C \cap T') = n(C) - n(C \cap T) = 37 - 19 = 18.$$

Check by regions: only coffee $18$, both $19$, only tea $52 - 19 = 33$; total $18 + 19 + 33 = 70$. ✓

So $19$ students drink both, and $18$ drink coffee but not tea.`,
      },
      {
        kind: "check",
        id: "check-subset-union",
        title: "Quick check",
        prompt: md`If $A$ is a proper subset of $B$ (so $A \subseteq B$ and $A \ne B$), then $A \cup B$ is equal to`,
        options: [
          { id: "A", text: md`$A$` },
          { id: "B", text: md`$B$` },
          { id: "C", text: md`$A \cap B$` },
          { id: "D", text: md`$\varnothing$` },
        ],
        correctOptionId: "B",
        explanation: md`Every element of $A$ is already in $B$, so taking the union adds nothing new: $A \cup B = B$. Option C is wrong because $A \cap B = A$, which differs from $B$ when the inclusion is proper; D is wrong because $B$ has an element not in $A$, so $B \ne \varnothing$.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- $A \cup B$: in $A$ **or** $B$ (inclusive). $A \cap B$: in **both**. $A' = \{x \in U : x \notin A\}$.
- Disjoint sets: $A \cap B = \varnothing$; neither set need be empty.
- $A \cap B \subseteq A \subseteq A \cup B$; $A \cup B = B \iff A \subseteq B \iff A \cap B = A$.
- Complement laws: $A \cup A' = U$, $A \cap A' = \varnothing$, $(A')' = A$; the complement depends on $U$.
- For intervals, draw a number line and track each endpoint; complementing swaps "included" and "excluded".
- $n(A \cup B) = n(A) + n(B) - n(A \cap B)$; $n(A') = n(U) - n(A)$; neither: $n(A' \cap B') = n(U) - n(A \cup B)$.
- Two sets split $U$ into four regions: only $A$, both, only $B$, neither.`,
      },
    ],
  },
  notes: md`## Union, intersection and complement

### Definitions (inside a universal set $U$)
$$A \cup B = \{x : x \in A \text{ or } x \in B\}, \qquad A \cap B = \{x : x \in A \text{ and } x \in B\}$$
$$A' = \{x \in U : x \notin A\}$$
"Or" is inclusive. Disjoint sets: $A \cap B = \varnothing$.

### Basic facts
- $A \cap B \subseteq A \subseteq A \cup B$.
- $A \cup \varnothing = A$, $A \cap \varnothing = \varnothing$, $A \cup U = U$, $A \cap U = A$.
- $A \cup B = B \iff A \subseteq B \iff A \cap B = A$.
- $A \cup A' = U$, $A \cap A' = \varnothing$, $(A')' = A$, $U' = \varnothing$, $\varnothing' = U$.
- Preview (De Morgan): $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$.

### Venn diagram regions for two sets
| Region | Set | Count |
|---|---|---|
| only $A$ | $A \cap B'$ | $n(A) - n(A \cap B)$ |
| both | $A \cap B$ | $n(A \cap B)$ |
| only $B$ | $A' \cap B$ | $n(B) - n(A \cap B)$ |
| neither | $A' \cap B'$ | $n(U) - n(A \cup B)$ |

### Counting
$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
Derivation: add the three disjoint regions inside $A \cup B$. If $A \cap B = \varnothing$, $n(A \cup B) = n(A) + n(B)$. Also $n(A') = n(U) - n(A)$.

### Intervals in $U = \mathbb{R}$
- Draw a number line; the union is the total covered extent, the intersection the overlap.
- Complement swaps endpoint status: $[a, b)' = (-\infty, a) \cup [b, \infty)$.
- Example: $[-1, 3) \cup (2, 5] = [-1, 5]$ and $[-1, 3) \cap (2, 5] = (2, 3)$.

### Proof technique
To prove a set statement, take an arbitrary element and follow the definitions ("element-chasing"). A Venn diagram or a single example is not a proof.

### Common mistakes
- $n(A \cup B) = n(A) + n(B)$ when the sets overlap.
- Taking a complement without stating $U$.
- Wrong brackets at the endpoints of complemented intervals.
- Confusing "disjoint" with "empty".`,
  practice: [
    {
      key: "sets-union-p1",
      subtopic: "union-and-intersection",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Let $A = \{x \in \mathbb{N} : x \le 10,\ x \text{ is prime}\}$ and $B = \{x \in \mathbb{N} : x < 12,\ x \text{ is odd}\}$. Then $A \cap B$ is`,
      options: [
        { id: "A", text: md`$\{3, 5, 7\}$` },
        { id: "B", text: md`$\{2, 3, 5, 7\}$` },
        { id: "C", text: md`$\{1, 2, 3, 5, 7, 9, 11\}$` },
        { id: "D", text: md`$\{3, 5, 7, 11\}$` },
      ],
      correct: "A",
      hints: [
        "Write both sets in roster form first.",
        md`$A \cap B$ keeps only the elements that appear in both lists. Is $1$ prime? Is $11 \le 10$?`,
      ],
      solution: md`$A = \{2, 3, 5, 7\}$ (note that $1$ is not prime) and $B = \{1, 3, 5, 7, 9, 11\}$.

The common elements are $3, 5, 7$:

$$A \cap B = \{3, 5, 7\}.$$

Option C is $A \cup B$; option B is $A$ itself; option D wrongly treats $11$ as an element of $A$.`,
      commonMistakes: [
        md`Giving the union (option C) instead of the intersection.`,
        md`Including $11$, which is prime but larger than $10$.`,
      ],
    },
    {
      key: "sets-union-p2",
      subtopic: "complement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "single_correct",
      stem: md`Let $U = \{1, 2, 3, \dots, 10\}$, $A = \{x \in U : x \text{ is a multiple of } 3\}$ and $B = \{x \in U : x \text{ is even}\}$. Then $(A \cup B)'$ is`,
      options: [
        { id: "A", text: md`$\{1, 5, 7\}$` },
        { id: "B", text: md`$\{6\}$` },
        { id: "C", text: md`$\{1, 2, 4, 5, 7, 8, 10\}$` },
        { id: "D", text: md`$\{1, 2, 3, 4, 5, 7, 8, 9, 10\}$` },
      ],
      correct: "A",
      hints: [
        md`$A = \{3, 6, 9\}$ and $B = \{2, 4, 6, 8, 10\}$. Form $A \cup B$ first.`,
        md`The complement keeps the elements of $U$ that are **not** in $A \cup B$.`,
      ],
      solution: md`$A = \{3, 6, 9\}$ and $B = \{2, 4, 6, 8, 10\}$, so

$$A \cup B = \{2, 3, 4, 6, 8, 9, 10\}.$$

The elements of $U$ left over are

$$(A \cup B)' = \{1, 5, 7\}:$$

the numbers in $U$ that are neither even nor multiples of $3$.

Option B is $A \cap B$, option C is $A'$, and option D is $(A \cap B)'$.`,
      commonMistakes: [
        md`Computing $(A \cap B)'$ instead of $(A \cup B)'$.`,
        md`Complementing only $A$ and forgetting $B$.`,
      ],
    },
    {
      key: "sets-union-p3",
      subtopic: "complement",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`With $U = \mathbb{R}$, let $A = (-3, 2]$ and $B = [0, 5)$. Then $A \cap B'$ is`,
      options: [
        { id: "A", text: md`$(-3, 0)$` },
        { id: "B", text: md`$(-3, 0]$` },
        { id: "C", text: md`$[0, 2]$` },
        { id: "D", text: md`$(-3, 5)$` },
      ],
      correct: "A",
      hints: [
        md`First find $B' = (-\infty, 0) \cup [5, \infty)$. Which endpoint of $B$ was included?`,
        md`Intersect $(-3, 2]$ with each piece of $B'$ separately.`,
      ],
      solution: md`$B = [0, 5)$ includes $0$ and excludes $5$, so its complement excludes $0$ and includes $5$:

$$B' = (-\infty, 0) \cup [5, \infty).$$

Now intersect with $A = (-3, 2]$:

- $(-3, 2] \cap (-\infty, 0) = (-3, 0)$,
- $(-3, 2] \cap [5, \infty) = \varnothing$.

So $A \cap B' = (-3, 0)$: the part of $A$ lying outside $B$. The point $0$ is excluded because it belongs to $B$.`,
      commonMistakes: [
        md`Including $0$ (option B): $0 \in B$, so $0 \notin B'$.`,
        md`Computing $A \cap B$ (option C) or $A \cup B$ (option D).`,
      ],
    },
    {
      key: "sets-union-p4",
      subtopic: "counting-two-sets",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "integer",
      stem: md`$A$ and $B$ are subsets of a universal set $U$ with $n(U) = 50$, $n(A) = 28$ and $n(B) = 32$. The number of elements in neither $A$ nor $B$, $n(A' \cap B')$, is $6$. Find $n(A \cap B)$.`,
      answer: 16,
      hints: [
        md`The elements in neither set are exactly those outside $A \cup B$. Find $n(A \cup B)$ first.`,
        md`$n(A \cup B) = 50 - 6$; then use $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.`,
      ],
      solution: md`The elements in neither set are those outside $A \cup B$:

$$n(A \cup B) = n(U) - n(A' \cap B') = 50 - 6 = 44.$$

Then

$$44 = 28 + 32 - n(A \cap B) \;\Rightarrow\; n(A \cap B) = 60 - 44 = 16.$$

Check: only $A$ $= 12$, both $= 16$, only $B$ $= 16$, neither $= 6$; total $50$. ✓`,
      commonMistakes: [
        md`Using $n(U) = 50$ as $n(A \cup B)$ and getting $10$: six elements lie outside both sets.`,
      ],
    },
    {
      key: "sets-union-p5",
      subtopic: "union-and-intersection",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`For arbitrary sets $A$, $B$ and $C$, which of the following statements is **always** true?`,
      options: [
        { id: "A", text: md`If $A \cup B = A \cup C$, then $B = C$.` },
        { id: "B", text: md`If $A \cap B = A \cap C$, then $B = C$.` },
        { id: "C", text: md`If $A \cup B = A \cup C$ and $A \cap B = A \cap C$, then $B = C$.` },
        { id: "D", text: md`If $A \cap B = \varnothing$, then $A = \varnothing$ or $B = \varnothing$.` },
      ],
      correct: "C",
      hints: [
        md`Try small counterexamples. For A, take $A = \{1, 2\}$, $B = \{1\}$, $C = \{2\}$.`,
        md`For C, take any $x \in B$ and split into the cases $x \in A$ and $x \notin A$.`,
      ],
      solution: md`**A is false.** $A = \{1, 2\}$, $B = \{1\}$, $C = \{2\}$: $A \cup B = A \cup C = \{1, 2\}$, but $B \ne C$.

**B is false.** $A = \{1\}$, $B = \{1, 2\}$, $C = \{1, 3\}$: $A \cap B = A \cap C = \{1\}$, but $B \ne C$.

**D is false.** $A = \{1\}$, $B = \{2\}$ are disjoint and neither is empty.

**C is true.** Assume both equalities and take any $x \in B$.

- If $x \in A$: then $x \in A \cap B = A \cap C$, so $x \in C$.
- If $x \notin A$: then $x \in A \cup B = A \cup C$, and as $x \notin A$, $x \in C$.

So $B \subseteq C$. The hypotheses are symmetric in $B$ and $C$, so $C \subseteq B$ as well, and $B = C$.

Neither union nor intersection can be "cancelled" alone, but together they can.`,
      commonMistakes: [
        "Cancelling A as in ordinary algebra and choosing A or B.",
        "Confusing disjoint sets with empty sets (option D).",
      ],
    },
  ],
};
