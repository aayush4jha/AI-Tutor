import { md, type TopicContent } from "../../../types";

export const typesOfSets: TopicContent = {
  slug: "types-of-sets",
  name: "Types of sets: empty, finite and infinite",
  difficulty: 1,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "(implied by) Sets and their representation",
    jee_advanced: "different kinds of sets (empty, finite and infinite)",
  },
  prerequisites: ["sets-and-their-representation"],
  subtopics: [
    { slug: "empty-and-singleton", name: "Empty and singleton sets" },
    { slug: "finite-and-infinite", name: "Finite and infinite sets; cardinal number" },
    { slug: "equal-and-equivalent", name: "Equal and equivalent sets" },
    { slug: "subsets-and-universal-set", name: "Subsets and the universal set" },
  ],
  objectives: [
    "Identify empty, singleton, finite and infinite sets, including sets defined by equations or inequalities.",
    md`Calculate the cardinal number $n(A)$ of a finite set given in set-builder form.`,
    "Distinguish equal sets from equivalent sets, and prove two sets equal by showing that each is a subset of the other.",
    md`Use the subset relation and the universal set correctly, including the facts $\varnothing \subseteq A$ and $A \subseteq A$ for every set $A$.`,
  ],
  misconceptions: [
    md`Thinking $\{\varnothing\}$ or $\{0\}$ is empty: each has exactly one element.`,
    "Calling a set infinite because it is very large: the set of all people in India is finite.",
    "Treating equivalent sets (the same number of elements) as equal sets (the same elements).",
    md`Writing $a \subseteq A$ for an element $a$: the correct statements are $a \in A$ and $\{a\} \subseteq A$.`,
  ],
  keyFormulas: [
    { latex: String.raw`\varnothing = \{\ \},\quad n(\varnothing) = 0`, description: "The empty set has no elements" },
    { latex: String.raw`A \subseteq B \iff (x \in A \Rightarrow x \in B)`, description: "Definition of a subset" },
    { latex: String.raw`A = B \iff A \subseteq B \text{ and } B \subseteq A`, description: "Equality of sets by double inclusion" },
    { latex: String.raw`\varnothing \subseteq A \subseteq U`, description: "Every set contains the empty set and lies inside the universal set" },
    { latex: String.raw`A \text{ and } B \text{ equivalent} \iff n(A) = n(B)`, description: "Equivalent finite sets have the same number of elements" },
  ],
  lesson: {
    title: "Types of Sets",
    overview: md`Before operating on sets we need words for the kinds of sets that occur: the empty set, sets with a single element, finite sets (whose elements can be counted) and infinite ones. You will learn to classify a set defined by a condition, to count a finite set, to tell equal sets from merely equivalent ones, and to use the subset relation, which is the tool for proving that two sets are equal. Small distinctions, such as between $\varnothing$, $\{0\}$ and $\{\varnothing\}$, are a favourite source of JEE traps.`,
    sections: [
      {
        kind: "concept",
        id: "empty-and-singleton",
        title: "The empty set and singleton sets",
        markdown: md`A set with no elements is called the **empty set** (or null set, or void set), written $\varnothing$ or $\{\ \}$. Many conditions describe it:

- $\{x \in \mathbb{R} : x^2 + 1 = 0\}$: no real number has a negative square.
- $\{x \in \mathbb{N} : 1 < x < 2\}$: there is no natural number strictly between $1$ and $2$.
- $\{x : x \text{ is an even prime greater than } 2\}$: every even number greater than $2$ is divisible by $2$ and so is not prime.

A set with exactly one element is a **singleton**. For example, $\{x : x \text{ is an even prime}\} = \{2\}$ and $\{x \in \mathbb{Z} : |x| < 1\} = \{0\}$.

**Three objects that look alike but are all different:**

| Object | What it is | Number of elements |
|---|---|---|
| $0$ | a number, not a set | — |
| $\varnothing$ | the set with no elements | $0$ |
| $\{0\}$ | a set whose only element is the number $0$ | $1$ |
| $\{\varnothing\}$ | a set whose only element is the empty set | $1$ |

A useful picture: a set is a bag. $\varnothing$ is an empty bag; $\{\varnothing\}$ is a bag containing one empty bag, which is not empty.

**Deciding whether a set is empty.** Solve the defining condition over the stated domain. The set $\{x \in \mathbb{R} : x^2 + x + 1 = 0\}$ is empty because the discriminant is $1 - 4 = -3 < 0$, but $\{x \in \mathbb{R} : x^2 - 2 = 0\} = \{-\sqrt2, \sqrt2\}$ is not: irrational solutions still count when the domain is $\mathbb{R}$. Over $\mathbb{Q}$, the second set would be empty.`,
      },
      {
        kind: "concept",
        id: "finite-and-infinite",
        title: "Finite and infinite sets",
        markdown: md`A set is **finite** if it is empty or if its elements can be counted off as $1, 2, \dots, m$ for some natural number $m$. That number is the **cardinal number** of the set, written $n(A)$. Otherwise the set is **infinite**.

- $n(\{a, e, i, o, u\}) = 5$; $n(\varnothing) = 0$.
- The set of people now living in India is finite, though huge. Size is not the test; countability to an end is.
- $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ and $\mathbb{R}$ are infinite.
- $\{x \in \mathbb{R} : 0 < x < 10^{-6}\}$ is infinite, though it lies in a tiny interval.
- $\{x \in \mathbb{Z} : 0 < x < 10^{6}\}$ is finite, with $10^6 - 1$ elements, though it is spread over a long interval.

So for subsets of $\mathbb{Z}$ or $\mathbb{N}$, "bounded" means finite; for subsets of $\mathbb{R}$, any interval with two different endpoints is infinite.

**Proof idea: the set of primes is infinite.** Suppose there were only finitely many primes $p_1, p_2, \dots, p_k$. The number $N = p_1 p_2 \cdots p_k + 1$ leaves remainder $1$ on division by every $p_i$, so none of them divides $N$. But $N > 1$ has at least one prime factor, which must be a prime missing from the list: a contradiction. Hence there is no last prime. (This is Euclid's argument, more than 2000 years old.)

**Counting a finite set given by a rule.** For $A = \{x \in \mathbb{N} : x < 100,\ 7 \text{ divides } x\}$, the elements are $7 \times 1, 7 \times 2, \dots, 7 \times 14 = 98$ (since $7 \times 15 = 105 > 100$), so $n(A) = 14$. When the rule can repeat values, list them: $\{n^2 : n \in \mathbb{Z},\ |n| \le 2\} = \{0, 1, 4\}$ has $3$ elements, not $5$.`,
      },
      {
        kind: "concept",
        id: "equal-and-equivalent",
        title: "Equal sets and equivalent sets",
        markdown: md`Two sets are **equal**, $A = B$, if they have exactly the same elements. Order and repetition are ignored, so the letters of FOLLOW, $\{F, O, L, W\}$, form the same set as the letters of WOLF.

Two finite sets are **equivalent** if they have the same number of elements: $n(A) = n(B)$. Equivalence only compares sizes.

- $\{1, 2, 3\}$ and $\{a, b, c\}$ are equivalent but not equal.
- Equal sets are always equivalent; equivalent sets need not be equal.

Equality is often hidden behind different descriptions. $\{x \in \mathbb{R} : x^2 - 5x + 6 = 0\}$ and $\{x \in \mathbb{N} : 1 < x < 4\}$ both equal $\{2, 3\}$, so they are equal. But $\{x \in \mathbb{R} : (x^2 - 4)/(x - 2) = 0\}$ is $\{-2\}$, not $\{-2, 2\}$: the expression is undefined at $x = 2$, so $2$ is not a solution.

(For infinite sets, "the same size" is defined by pairing the elements off one to one. For example, $n \mapsto 2n$ pairs $\mathbb{N}$ with the even natural numbers. This is beyond the JEE syllabus.)`,
      },
      {
        kind: "concept",
        id: "subsets-and-universal-set",
        title: "Subsets and the universal set",
        markdown: md`$A$ is a **subset** of $B$, written $A \subseteq B$, if every element of $A$ is an element of $B$:

$$A \subseteq B \iff (x \in A \Rightarrow x \in B).$$

If $A \subseteq B$ and $A \ne B$, then $A$ is a **proper subset** of $B$, written $A \subset B$ (or $A \subsetneq B$). For example, $\{1, 3\} \subset \{1, 2, 3\}$, and $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$.

Three facts hold for every set $A$, with short proofs:

1. **$A \subseteq A$.** Every element of $A$ is an element of $A$.
2. **$\varnothing \subseteq A$.** To break $\varnothing \subseteq A$ we would need an element of $\varnothing$ that is not in $A$. There is no element of $\varnothing$ at all, so nothing can break it.
3. **Equality by double inclusion.** $A = B$ exactly when $A \subseteq B$ and $B \subseteq A$. This is the standard way to prove two sets equal: take an arbitrary element of each and show it lies in the other.

A consequence of facts 2 and 3: **there is only one empty set.** If $\varnothing_1$ and $\varnothing_2$ both have no elements, each is a subset of the other, so they are equal. That is why we may say *the* empty set.

**Elements versus subsets.** For $A = \{1, 2\}$: $1 \in A$ and $\{1\} \subseteq A$ are true; $\{1\} \in A$ and $1 \subseteq A$ are wrong. The symbol $\in$ relates an object to a set; $\subseteq$ relates a set to a set. When the elements are themselves sets, both can hold: for $B = \{1, \{1\}\}$, both $\{1\} \in B$ and $\{1\} \subseteq B$ are true.

The **universal set** $U$ is the set of all objects under discussion in a given context, and every set considered is a subset of it. In a problem about integers, $U = \mathbb{Z}$; in a survey of the 60 students of a class, $U$ is that class. The universal set is fixed by the problem; it will matter when we take complements.`,
      },
      {
        kind: "example",
        id: "example-classify",
        title: "Worked example: classifying sets",
        problem: md`Classify each set as empty, singleton, finite (give $n$) or infinite.

(a) $A = \{x \in \mathbb{R} : x^2 + 4 = 0\}$

(b) $B = \{x \in \mathbb{Z} : x^2 = 4x\}$

(c) $C = \{x \in \mathbb{N} : x < 100 \text{ and } x \text{ is a multiple of } 7\}$

(d) $D = \{x \in \mathbb{R} : 0 < x < 10^{-6}\}$

(e) $E = \{x \in \mathbb{Z} : |x - 3| < 1\}$`,
        solution: md`**(a)** $x^2 = -4$ has no real solution. $A = \varnothing$: **empty**.

**(b)** $x^2 - 4x = x(x - 4) = 0$, so $x = 0$ or $x = 4$; both are integers. $B = \{0, 4\}$: **finite**, $n(B) = 2$.

**(c)** The multiples of $7$ below $100$ are $7, 14, \dots, 98 = 7 \times 14$, because $7 \times 15 = 105$ is too large. **Finite**, $n(C) = 14$.

**(d)** Between any two different real numbers there are infinitely many reals (for instance $10^{-7}, 10^{-8}, 10^{-9}, \dots$ all lie in this interval). **Infinite**.

**(e)** $|x - 3| < 1 \iff 2 < x < 4$, and the only integer there is $3$. $E = \{3\}$: **singleton**.

Notice how (d) and (e) differ: the same kind of condition (a short interval) gives an infinite set over $\mathbb{R}$ and a singleton over $\mathbb{Z}$.`,
      },
      {
        kind: "example",
        id: "example-double-inclusion",
        title: "Worked example: proving two sets equal",
        problem: md`Let $A = \{6n : n \in \mathbb{N}\}$ and $B = \{x \in \mathbb{N} : 2 \text{ divides } x \text{ and } 3 \text{ divides } x\}$. Prove that $A = B$.`,
        solution: md`We show $A \subseteq B$ and $B \subseteq A$.

**$A \subseteq B$.** Take any $x \in A$, so $x = 6n$ for some $n \in \mathbb{N}$. Then $x = 2(3n)$ and $x = 3(2n)$, so $2$ and $3$ both divide $x$, and $x \in \mathbb{N}$. Hence $x \in B$.

**$B \subseteq A$.** Take any $x \in B$. Since $2$ divides $x$, write $x = 2k$ with $k \in \mathbb{N}$. Now $3$ divides $2k$; as $3$ is prime and does not divide $2$, it must divide $k$, so $k = 3m$ with $m \in \mathbb{N}$. Then $x = 6m$, so $x \in A$.

Both inclusions hold, so $A = B$: the natural numbers divisible by both $2$ and $3$ are exactly the multiples of $6$.

The argument needs $2$ and $3$ to have no common factor. The same claim with $2$ and $4$ fails: $4$ is divisible by both $2$ and $4$ but is not a multiple of $8$.`,
      },
      {
        kind: "check",
        id: "check-empty-sets",
        title: "Quick check",
        prompt: md`How many of the following four sets are empty? (Recall $\mathbb{N} = \{1, 2, 3, \dots\}$.)

$$\{\varnothing\}, \qquad \{x \in \mathbb{R} : x^2 = -1\}, \qquad \{0\}, \qquad \{x \in \mathbb{N} : x < 1\}$$`,
        options: [
          { id: "A", text: "1" },
          { id: "B", text: "2" },
          { id: "C", text: "3" },
          { id: "D", text: "4" },
        ],
        correctOptionId: "B",
        explanation: md`$\{x \in \mathbb{R} : x^2 = -1\}$ is empty (no real square is negative), and $\{x \in \mathbb{N} : x < 1\}$ is empty because the smallest natural number is $1$. But $\{\varnothing\}$ has one element (the empty set) and $\{0\}$ has one element (the number $0$). So exactly **2** are empty.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- **Empty set** $\varnothing$: no elements; there is only one. **Singleton**: exactly one element.
- $0$, $\varnothing$, $\{0\}$ and $\{\varnothing\}$ are four different things; the last two are singletons.
- **Finite**: elements can be counted to an end; $n(A)$ is the count. **Infinite** otherwise. Size alone does not decide it.
- Any interval of reals with two different endpoints is infinite; a bounded set of integers is finite.
- **Equal sets**: same elements. **Equivalent sets**: same number of elements. Equal implies equivalent, not conversely.
- $A \subseteq B$ means every element of $A$ is in $B$; $\varnothing \subseteq A$ and $A \subseteq A$ always.
- Prove $A = B$ by showing $A \subseteq B$ and $B \subseteq A$.
- $\in$ is for elements, $\subseteq$ is for sets: $1 \in \{1, 2\}$ and $\{1\} \subseteq \{1, 2\}$.
- The universal set $U$ contains everything under discussion and is fixed by the problem.`,
      },
    ],
  },
  notes: md`## Types of sets

### Empty and singleton sets
- **Empty set** $\varnothing = \{\ \}$: no elements, $n(\varnothing) = 0$. It is unique.
- Examples: $\{x \in \mathbb{R} : x^2 + 1 = 0\}$, $\{x \in \mathbb{N} : 1 < x < 2\}$, $\{x \in \mathbb{Q} : x^2 = 2\}$.
- **Singleton**: one element, such as $\{0\}$, $\{\varnothing\}$, $\{x : x \text{ is an even prime}\} = \{2\}$.
- $0$ is a number, $\varnothing$ has no elements, $\{0\}$ and $\{\varnothing\}$ have one element each.

### Finite and infinite sets
- **Finite**: empty, or elements can be counted $1, 2, \dots, m$; then $n(A) = m$.
- **Infinite**: not finite. $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$, the primes, any interval $(a, b)$ with $a < b$.
- A bounded set of integers is finite; a bounded interval of reals is infinite.
- When a rule can repeat values, list the distinct values before counting: $\{n^2 : n \in \mathbb{Z},\ |n| \le 3\} = \{0, 1, 4, 9\}$.

### Equal and equivalent sets
- $A = B$: same elements (order and repetition ignored).
- Equivalent: $n(A) = n(B)$ (finite sets).
- Equal implies equivalent; the converse is false: $\{1, 2\}$ and $\{a, b\}$.
- Watch the domain and undefined points: $\{x \in \mathbb{R} : (x^2 - 4)/(x - 2) = 0\} = \{-2\}$.

### Subsets
$$A \subseteq B \iff (x \in A \Rightarrow x \in B)$$
- Proper subset $A \subset B$: $A \subseteq B$ and $A \ne B$.
- Always $\varnothing \subseteq A$ (nothing can violate it) and $A \subseteq A$.
- Transitive: $A \subseteq B$ and $B \subseteq C$ give $A \subseteq C$.
- $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$.
- **Double inclusion**: $A = B \iff A \subseteq B$ and $B \subseteq A$.

### Universal set
$U$ contains all objects under discussion; it is fixed by the problem, and every set considered is a subset of $U$.

### Common mistakes
- Calling $\{\varnothing\}$ or $\{0\}$ empty.
- Confusing $\in$ with $\subseteq$: for $A = \{1, \{2\}\}$, $\{2\} \in A$ is true but $\{2\} \subseteq A$ is false, since $2 \notin A$.
- Counting a value produced twice by a rule as two elements.
- Calling a large but countable collection infinite.`,
  practice: [
    {
      key: "sets-types-p1",
      subtopic: "empty-and-singleton",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`Which of the following sets is the empty set?`,
      options: [
        { id: "A", text: md`$\{x \in \mathbb{R} : x^2 + x + 1 = 0\}$` },
        { id: "B", text: md`$\{0\}$` },
        { id: "C", text: md`$\{\varnothing\}$` },
        { id: "D", text: md`$\{x \in \mathbb{R} : x^2 - 2 = 0\}$` },
      ],
      correct: "A",
      hints: [
        md`A set is empty only if it has no elements at all. Does $\{0\}$ have an element?`,
        md`For option A, compute the discriminant of $x^2 + x + 1$.`,
      ],
      solution: md`- **A — empty.** The discriminant of $x^2 + x + 1$ is $1 - 4 = -3 < 0$, so there is no real root.
- **B — not empty.** $\{0\}$ has one element, the number $0$.
- **C — not empty.** $\{\varnothing\}$ has one element, the empty set.
- **D — not empty.** $x^2 = 2$ gives $x = \pm\sqrt2$, which are real numbers. (Over $\mathbb{Q}$ this set would be empty.)`,
      commonMistakes: [
        md`Thinking $\{0\}$ is empty because its element is zero.`,
        md`Thinking $\{\varnothing\}$ is empty because it is written with the empty-set symbol.`,
      ],
    },
    {
      key: "sets-types-p2",
      subtopic: "equal-and-equivalent",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which pair of sets is equivalent but **not** equal?`,
      options: [
        { id: "A", text: md`$\{1, 2, 3\}$ and $\{x \in \mathbb{N} : x < 4\}$` },
        { id: "B", text: "The set of letters of FOLLOW and the set of letters of WOLF" },
        { id: "C", text: md`$\{x \in \mathbb{Z} : x^2 = 9\}$ and $\{x \in \mathbb{N} : x^2 = 9\}$` },
        { id: "D", text: md`$\{x \in \mathbb{N} : x \text{ divides } 6\}$ and $\{x : x \text{ is a prime less than } 10\}$` },
      ],
      correct: "D",
      hints: [
        "Write each set in roster form first.",
        "Equivalent means the same number of elements; equal means the same elements.",
      ],
      solution: md`- **A:** $\{x \in \mathbb{N} : x < 4\} = \{1, 2, 3\}$. Equal (hence also equivalent).
- **B:** both are $\{F, O, L, W\}$. Equal.
- **C:** $\{-3, 3\}$ and $\{3\}$ have $2$ and $1$ elements. Neither equal nor equivalent.
- **D:** $\{1, 2, 3, 6\}$ and $\{2, 3, 5, 7\}$ both have $4$ elements but different members. **Equivalent, not equal.**`,
      commonMistakes: [
        "Choosing B because the words are different: the sets of letters are the same.",
        md`Forgetting that $-3 \in \mathbb{Z}$ also satisfies $x^2 = 9$ in option C.`,
      ],
    },
    {
      key: "sets-types-p3",
      subtopic: "finite-and-infinite",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 75,
      type: "integer",
      stem: md`Let $A = \{n^2 : n \in \mathbb{Z},\ |n| \le 5\}$. Find $n(A)$.`,
      answer: 6,
      hints: [
        md`The values of $n$ are $-5, -4, \dots, 4, 5$. Do $n$ and $-n$ give different elements of $A$?`,
        md`List the distinct squares: $n^2 = (-n)^2$.`,
      ],
      solution: md`$n$ runs over the $11$ integers from $-5$ to $5$, but $n$ and $-n$ have the same square. The distinct values are

$$A = \{0, 1, 4, 9, 16, 25\},$$

so $n(A) = 6$.`,
      commonMistakes: [
        md`Answering 11 by counting values of $n$ instead of distinct elements of $A$.`,
        md`Answering 5 by forgetting $0 = 0^2$.`,
      ],
    },
    {
      key: "sets-types-p4",
      subtopic: "subsets-and-universal-set",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Let $A = \{1, \{2, 3\}, 4\}$. Which of the following statements is correct?`,
      options: [
        { id: "A", text: md`$\{2, 3\} \subseteq A$` },
        { id: "B", text: md`$\{2, 3\} \in A$` },
        { id: "C", text: md`$2 \in A$` },
        { id: "D", text: md`$n(A) = 4$` },
      ],
      correct: "B",
      hints: [
        md`List the elements of $A$ one by one. How many are there, and is $2$ one of them?`,
        md`$X \subseteq A$ needs every element of $X$ to be an element of $A$.`,
      ],
      solution: md`$A$ has exactly three elements: the number $1$, the **set** $\{2, 3\}$, and the number $4$.

- **B — correct.** $\{2, 3\}$ is one of the three elements, so $\{2, 3\} \in A$.
- **A — wrong.** $\{2, 3\} \subseteq A$ would need $2 \in A$ and $3 \in A$, but $2$ and $3$ are not elements of $A$; they are elements of an element of $A$.
- **C — wrong**, for the same reason.
- **D — wrong.** $n(A) = 3$.

(The statement $\{\{2, 3\}\} \subseteq A$ would be true.)`,
      commonMistakes: [
        md`"Opening" the inner braces and treating $A$ as $\{1, 2, 3, 4\}$.`,
        md`Mixing up $\in$ (element of) and $\subseteq$ (subset of).`,
      ],
    },
    {
      key: "sets-types-p5",
      subtopic: "empty-and-singleton",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 180,
      type: "numerical",
      answer: 4.25,
      tolerance: 0.01,
      stem: md`For a real number $a$, let

$$S_a = \left\{x \in \mathbb{R} : \frac{x^2 - 3x + a}{x - 1} = 0\right\}.$$

Find the sum of all values of $a$ for which $S_a$ is a singleton. Give your answer correct to two decimal places.`,
      hints: [
        md`$S_a$ consists of the roots of $x^2 - 3x + a = 0$ other than $x = 1$, where the fraction is undefined.`,
        md`A singleton arises in two ways: a repeated root that is not $1$, or two distinct roots of which one is $1$.`,
      ],
      solution: md`The fraction is zero exactly when the numerator is zero and $x \ne 1$. So $S_a$ is the set of roots of $x^2 - 3x + a = 0$, with $x = 1$ removed if it is a root.

**Case 1: a repeated root.** The discriminant is zero: $9 - 4a = 0$, so $a = \tfrac94$. The root is $x = \tfrac32 \ne 1$, so $S_a = \{\tfrac32\}$, a singleton.

**Case 2: two distinct roots, one of them $1$.** Putting $x = 1$: $1 - 3 + a = 0$, so $a = 2$. Then $x^2 - 3x + 2 = (x - 1)(x - 2)$, and removing $x = 1$ leaves $S_a = \{2\}$, a singleton.

**Other values of $a$.** If $9 - 4a < 0$, $S_a = \varnothing$. If $9 - 4a > 0$ and $a \ne 2$, both roots differ from $1$ and $S_a$ has two elements.

So $a \in \{2, \tfrac94\}$, and the sum is

$$2 + \frac94 = \frac{17}{4} = 4.25.$$`,
      commonMistakes: [
        md`Considering only the repeated-root case and answering $2.25$.`,
        md`Keeping $x = 1$ as a solution when $a = 2$: the expression is undefined there.`,
      ],
    },
  ],
};
