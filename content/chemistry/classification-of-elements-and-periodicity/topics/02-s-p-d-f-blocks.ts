import { md, type TopicContent } from "../../../types";

export const spdfBlocks: TopicContent = {
  slug: "s-p-d-f-blocks",
  name: "s, p, d and f blocks; electronic configuration",
  difficulty: 3,
  estimatedMinutes: 55,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "s, p, d and f block elements",
    jee_advanced: "electronic configuration of elements",
  },
  prerequisites: ["modern-periodic-law"],
  subtopics: [
    { slug: "blocks", name: "The four blocks and their general configurations" },
    { slug: "locating-elements", name: "Period, group and block from a configuration" },
    { slug: "exceptions", name: "Exceptional configurations and special positions" },
  ],
  objectives: [
    "Classify an element into the s, p, d or f block from the subshell that receives its differentiating electron.",
    "Determine the period and group of an element from its atomic number or electronic configuration.",
    "Write ground-state configurations of elements and ions, including the exceptions Cr and Cu.",
    "Distinguish representative, transition and inner-transition elements and relate each block to typical metallic or non-metallic behaviour.",
  ],
  misconceptions: [
    "Reading the group of a d-block element from the ns electrons alone: for groups 3 to 12 the group number is the total of (n − 1)d and ns electrons.",
    "Forgetting to add 10 for a p-block element: the group number is 10 + (ns + np electrons), so an element ending in 4s² 4p⁴ is in group 16, not group 6.",
    "Removing electrons from 3d before 4s when forming transition-metal cations: 4s electrons are lost first, so Fe³⁺ is [Ar] 3d⁵, not [Ar] 3d³ 4s².",
    "Assuming helium belongs to the s-block column because it is 1s²: it is placed in group 18 because its shell is complete and it behaves as a noble gas.",
  ],
  keyFormulas: [
    { latex: String.raw`\text{s-block: group} = \text{number of } ns \text{ electrons}`, description: "Groups 1 and 2" },
    { latex: String.raw`\text{d-block: group} = [(n-1)d + ns] \text{ electrons}`, description: "Groups 3 to 12" },
    { latex: String.raw`\text{p-block: group} = 10 + [ns + np] \text{ electrons}`, description: "Groups 13 to 18" },
  ],
  lesson: {
    title: "The s, p, d and f Blocks and Electronic Configuration",
    overview: md`The shape of the periodic table is a picture of electronic structure. The table splits into four blocks named after the subshell that is being filled, and an element's block, period and group can be read straight from its configuration. In this lesson you will learn the general configuration of each block, a set of rules that locates any element in seconds, the exceptions you must know, and how the blocks relate to metallic and non-metallic character.`,
    sections: [
      {
        kind: "concept",
        id: "differentiating-electron",
        title: "The differentiating electron decides the block",
        markdown: md`Build up the elements one proton and one electron at a time, following the Aufbau order. The electron that makes an element's configuration differ from that of the element before it is called the **differentiating electron**. The subshell it enters names the element's block.

| Block | Subshell being filled | General valence configuration | Groups |
|---|---|---|---|
| s | $ns$ | $ns^{1-2}$ | 1, 2 |
| p | $np$ | $ns^2\,np^{1-6}$ | 13 to 18 |
| d | $(n-1)d$ | $(n-1)d^{1-10}\,ns^{0-2}$ | 3 to 12 |
| f | $(n-2)f$ | $(n-2)f^{1-14}\,(n-1)d^{0-1}\,ns^2$ | lanthanoids, actinoids |

Here $n$ is always the **period number**, the outermost shell. So in the d-block the filling subshell lies one shell inside the valence shell, and in the f-block it lies two shells inside. This is why d- and f-block elements of the same period are chemically so similar to each other: they differ mainly in an inner subshell.

The blocks are also families of behaviour:

- **s-block** (alkali and alkaline earth metals): reactive metals with low ionisation enthalpies, forming $\ce{M+}$ or $\ce{M^2+}$ ions.
- **p-block**: contains all the non-metals and metalloids, together with some metals. Together with the s-block they are the **representative (main-group) elements**.
- **d-block** (**transition elements**): metals with variable oxidation states, coloured ions, paramagnetism and catalytic activity.
- **f-block** (**inner-transition elements**): lanthanoids ($4f$, Ce to Lu) and actinoids ($5f$, Th to Lr). All actinoids are radioactive, and the elements after uranium are made artificially.`,
      },
      {
        kind: "concept",
        id: "locating-elements",
        title: "Reading period, group and block from a configuration",
        markdown: md`Once you have the ground-state configuration, three rules locate the element:

1. **Period** $=$ the highest principal quantum number present.
2. **Block** $=$ the subshell that receives the last electron in the Aufbau order.
3. **Group:**
   - s-block: group $=$ number of $ns$ electrons;
   - d-block: group $=$ number of $(n-1)d$ electrons $+$ number of $ns$ electrons;
   - p-block: group $=$ $10 +$ number of $ns$ and $np$ electrons.

The "$+10$" for the p-block accounts for the ten d-block columns that sit between groups 2 and 13 from period 4 onwards. (Periods 2 and 3 have no d-block, but the same numbering is kept.)

**Quick examples.**

| $Z$ | Configuration | Period | Block | Group |
|---|---|---|---|---|
| 20 | $[\text{Ar}]\,4s^2$ | 4 | s | 2 |
| 26 | $[\text{Ar}]\,3d^6 4s^2$ | 4 | d | $6 + 2 = 8$ |
| 35 | $[\text{Ar}]\,3d^{10} 4s^2 4p^5$ | 4 | p | $10 + 7 = 17$ |
| 47 | $[\text{Kr}]\,4d^{10} 5s^1$ | 5 | d | $10 + 1 = 11$ |

Notice that for $Z = 35$ the filled $3d^{10}$ is **not** counted: in a p-block element the inner d subshell is complete and takes no part in fixing the group.

**Finding the element below.** Going down one group adds the length of the next period: 8 from period 2 to 3, 18 from period 3 to 4 and from 4 to 5, and 32 from period 5 to 6 (because period 6 contains the 14 lanthanoids). So below Br ($Z = 35$) is I ($35 + 18 = 53$), and below I is At ($53 + 32 = 85$).`,
      },
      {
        kind: "concept",
        id: "exceptions",
        title: "Exceptions, ions and special positions",
        markdown: md`**Half-filled and filled d subshells.** Two period-4 elements break the simple Aufbau prediction because a half-filled or completely filled $3d$ subshell, with its large exchange energy, is extra stable:

$$\ce{Cr}\ (Z = 24):\ [\text{Ar}]\,3d^5 4s^1 \quad(\text{not } 3d^4 4s^2), \qquad \ce{Cu}\ (Z = 29):\ [\text{Ar}]\,3d^{10} 4s^1 \quad(\text{not } 3d^9 4s^2).$$

The group rule still works with the real configuration: Cr is in group $5 + 1 = 6$ and Cu in group $10 + 1 = 11$. Heavier analogues such as Mo, Ag and Au follow the same pattern, and palladium goes further: $[\text{Kr}]\,4d^{10}5s^0$.

**Configurations of ions.** Once electrons occupy the $(n-1)d$ subshell, it lies **below** $ns$ in energy, so cations lose their $ns$ electrons first:

$$\ce{Fe}:\ [\text{Ar}]\,3d^6 4s^2 \;\longrightarrow\; \ce{Fe^2+}:\ [\text{Ar}]\,3d^6 \;\longrightarrow\; \ce{Fe^3+}:\ [\text{Ar}]\,3d^5.$$

This is the reverse of the filling order and is a frequent source of error.

**Special positions.**

- **Hydrogen** ($1s^1$) is placed at the top of group 1, but it also resembles the halogens (it gains an electron to form $\ce{H-}$ and exists as diatomic molecules). It is often shown separately.
- **Helium** ($1s^2$) has an s-block configuration but is placed in **group 18** because its valence shell is full and it is chemically inert, like the other noble gases.
- **Zn, Cd and Hg** ($(n-1)d^{10}ns^2$) are d-block elements but are not usually called transition elements, because neither the atom nor its common ion $\ce{M^2+}$ has a partly filled d subshell.`,
      },
      {
        kind: "example",
        id: "example-locate",
        title: "Worked example: locating elements from Z",
        problem: md`Find the period, block and group of the elements with (a) $Z = 29$, (b) $Z = 50$ and (c) $Z = 56$. Name each element.`,
        solution: md`**(a) $Z = 29$.** Argon has 18 electrons; the remaining 11 give $[\text{Ar}]\,3d^{10}4s^1$ (the copper exception, not $3d^9 4s^2$).

- Highest $n$ is 4: period 4.
- The d subshell is the last to fill: d-block.
- Group $= 10 + 1 = 11$. This is **copper**.

**(b) $Z = 50$.** Krypton has 36 electrons; the remaining 14 give $[\text{Kr}]\,4d^{10}5s^2 5p^2$.

- Period 5, p-block.
- Group $= 10 + (2 + 2) = 14$. This is **tin**, below germanium.

**(c) $Z = 56$.** Xenon has 54 electrons; the remaining 2 give $[\text{Xe}]\,6s^2$.

- Period 6, s-block, group 2. This is **barium**, an alkaline earth metal.

Check with the group rule: tin lies below germanium ($Z = 32$), and $32 + 18 = 50$ because crossing into period 5 adds the 18 elements of that period. Likewise barium lies below strontium: $38 + 18 = 56$.`,
      },
      {
        kind: "check",
        id: "check-ion-configuration",
        title: "Quick check",
        prompt: md`What is the ground-state configuration of $\ce{Mn^2+}$ ($Z = 25$ for Mn)?`,
        options: [
          { id: "A", text: md`$[\text{Ar}]\,3d^3 4s^2$` },
          { id: "B", text: md`$[\text{Ar}]\,3d^4 4s^1$` },
          { id: "C", text: md`$[\text{Ar}]\,3d^5$` },
          { id: "D", text: md`$[\text{Ar}]\,3d^6$` },
        ],
        correctOptionId: "C",
        explanation: md`Mn is $[\text{Ar}]\,3d^5 4s^2$. A cation loses its $4s$ electrons before its $3d$ electrons, so $\ce{Mn^2+}$ is $[\text{Ar}]\,3d^5$, with five unpaired electrons. Option A removes the two electrons from $3d$, the reverse of the correct order.`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- The block is the subshell that receives the differentiating (last) electron: s, p, d or f.
- General configurations: s $ns^{1-2}$; p $ns^2 np^{1-6}$; d $(n-1)d^{1-10}ns^{0-2}$; f $(n-2)f^{1-14}(n-1)d^{0-1}ns^2$.
- Period $=$ highest $n$. Group: s-block $= ns$ electrons; d-block $= (n-1)d + ns$; p-block $= 10 + ns + np$.
- Exceptions: Cr $3d^5 4s^1$, Cu $3d^{10}4s^1$ (half-filled and filled d subshells).
- Cations lose $ns$ electrons before $(n-1)d$ electrons.
- He is placed in group 18; H has a unique position; Zn, Cd, Hg are d-block but not transition elements.
- Moving down a group adds 8, 8, 18, 18 or 32 to $Z$, depending on the period being crossed.`,
      },
    ],
  },
  notes: md`## s, p, d and f blocks

### General valence configurations ($n$ = period number)
| Block | Configuration | Groups | Type |
|---|---|---|---|
| s | $ns^{1-2}$ | 1–2 | representative; reactive metals |
| p | $ns^2 np^{1-6}$ | 13–18 | representative; metals, metalloids, non-metals |
| d | $(n-1)d^{1-10}ns^{0-2}$ | 3–12 | transition elements |
| f | $(n-2)f^{1-14}(n-1)d^{0-1}ns^2$ | lanthanoids and actinoids | inner-transition elements |

### Locating an element
1. Write the configuration from the nearest noble-gas core.
2. Period $=$ highest principal quantum number.
3. Block $=$ subshell of the last electron (Aufbau order).
4. Group: s-block $= ns$ electrons; d-block $= (n-1)d + ns$ electrons; p-block $= 10 + (ns + np)$ electrons.

Examples: $Z = 26$ (Fe) period 4, group 8; $Z = 34$ (Se) period 4, group 16; $Z = 47$ (Ag) period 5, group 11.

### Exceptional configurations
- Cr: $[\text{Ar}]\,3d^5 4s^1$; Cu: $[\text{Ar}]\,3d^{10}4s^1$ (extra stability of half-filled and filled subshells, from exchange energy).
- Similar: Mo $4d^5 5s^1$, Ag $4d^{10}5s^1$, Au $5d^{10}6s^1$; Pd $4d^{10}5s^0$.

### Ions
Electrons are removed from the outermost shell first: $ns$ before $(n-1)d$. For example, $\ce{Fe^3+}$ is $[\text{Ar}]\,3d^5$ and $\ce{Cu+}$ is $[\text{Ar}]\,3d^{10}$.

### Special cases
- H: $1s^1$, resembles both group 1 and group 17.
- He: $1s^2$, but placed in group 18 (complete shell, inert).
- Zn, Cd, Hg: d-block but not transition elements (no partly filled d subshell in the atom or the common $\ce{M^2+}$ ion).
- Lanthanoids are in period 6 and actinoids in period 7; they are drawn separately for convenience.

### Element below in the same group
Add 8 (2→3), 18 (3→4), 18 (4→5), 32 (5→6), 32 (6→7).

### Common mistakes
- Forgetting the $+10$ for p-block groups.
- Counting the filled $(n-1)d^{10}$ of a p-block element when finding its group.
- Removing $3d$ electrons before $4s$ when forming ions.
- Writing Cr as $3d^4 4s^2$ or Cu as $3d^9 4s^2$.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-blocks-p1",
      subtopic: "locating-elements",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`An element has the ground-state configuration $[\text{Ar}]\,3d^5 4s^1$. Its period, group and block are:`,
      options: [
        { id: "A", text: "period 4, group 6, d-block" },
        { id: "B", text: "period 4, group 1, s-block" },
        { id: "C", text: "period 4, group 5, d-block" },
        { id: "D", text: "period 3, group 6, d-block" },
      ],
      correct: "A",
      hints: [
        "The highest principal quantum number present gives the period.",
        md`For a d-block element, add the $(n-1)d$ and $ns$ electrons to get the group.`,
      ],
      solution: md`- Highest $n$ is 4: **period 4**.
- The $3d$ subshell is being filled: **d-block**. (The single $4s$ electron is the chromium exception, not a sign of an s-block element.)
- Group $= 5\ (3d) + 1\ (4s) = $ **6**.

This is chromium, $Z = 24$.`,
      commonMistakes: [
        "Choosing group 1 because the configuration ends in 4s¹.",
        "Counting only the five 3d electrons (group 5).",
        "Taking the 3d subshell to mean period 3.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-blocks-p2",
      subtopic: "locating-elements",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 75,
      type: "integer",
      stem: md`What is the group number (1–18) of the element with atomic number $52$?`,
      answer: 16,
      hints: [
        md`Start from the noble gas krypton, $Z = 36$, and add the remaining 16 electrons in Aufbau order.`,
        md`The configuration is $[\text{Kr}]\,4d^{10}5s^2 5p^4$. It is a p-block element.`,
      ],
      solution: md`$52 - 36 = 16$ electrons beyond krypton fill $5s$, $4d$ and $5p$:

$$[\text{Kr}]\,4d^{10}\,5s^2\,5p^4.$$

The last electron enters $5p$, so the element is in the p-block of period 5, and

$$\text{group} = 10 + (2 + 4) = 16.$$

It is tellurium, in the oxygen family.`,
      commonMistakes: [
        "Answering 6 by forgetting to add 10 for the p-block.",
        "Counting the 4d¹⁰ electrons as well and getting a number above 18.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-blocks-p3",
      subtopic: "exceptions",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`A period-4 element X forms the ion $\ce{X^3+}$, whose configuration is $[\text{Ar}]\,3d^5$. To which group of the periodic table does X belong?`,
      options: [
        { id: "A", text: "Group 5" },
        { id: "B", text: "Group 13" },
        { id: "C", text: "Group 8" },
        { id: "D", text: "Group 7" },
      ],
      correct: "C",
      hints: [
        md`Add back the three electrons that were removed. Which subshell did a transition-metal cation lose them from first?`,
        md`Cations of the d-block lose their $4s$ electrons before $3d$. So X has $4s^2$ and one more $3d$ electron than the ion.`,
      ],
      solution: md`$\ce{X^3+}$ has $18 + 5 = 23$ electrons, so X has $Z = 26$.

Forming $\ce{X^3+}$ removed both $4s$ electrons and then one $3d$ electron. Putting them back:

$$\ce{X}:\ [\text{Ar}]\,3d^6\,4s^2.$$

Group $= 6 + 2 = 8$. X is iron, and $\ce{Fe^3+}$ is indeed $[\text{Ar}]\,3d^5$.`,
      commonMistakes: [
        "Choosing group 5 by reading the group from the five 3d electrons of the ion.",
        "Choosing group 13 because the ion carries a 3+ charge, as Al does.",
        "Choosing group 7 by putting back only two electrons, as if the ion were X²⁺; that gives Mn, Z = 25.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-blocks-p4",
      subtopic: "blocks",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Which statement about the f-block elements is correct?`,
      options: [
        { id: "A", text: md`In these elements the differentiating electron enters the $(n-1)f$ subshell, where $n$ is the period number.` },
        { id: "B", text: "The lanthanoids belong to period 7 and the actinoids to period 6." },
        { id: "C", text: md`The lanthanoids have the general configuration $[\text{Xe}]\,4f^{1-14}5d^{0-1}6s^2$ and are placed in period 6.` },
        { id: "D", text: "f-block elements are representative elements because their outermost shell has the configuration ns²." },
      ],
      correct: "C",
      hints: [
        md`For a lanthanoid such as Ce, the valence shell is $n = 6$. Which shell does the $4f$ subshell belong to, relative to 6?`,
        "Representative elements are those of the s- and p-blocks.",
      ],
      solution: md`- **A — incorrect.** In the f-block the filling subshell lies **two** shells inside the valence shell: $(n-2)f$. For the lanthanoids $n = 6$ and the subshell is $4f$.
- **B — incorrect.** It is the other way round: lanthanoids ($4f$) are in period 6, actinoids ($5f$) in period 7.
- **C — correct.** The lanthanoids fill $4f$ after the $[\text{Xe}]$ core and $6s^2$, sometimes with one $5d$ electron, and they belong to period 6.
- **D — incorrect.** f-block elements are **inner-transition** elements. Representative elements are those of the s- and p-blocks.`,
      commonMistakes: [md`Writing the f-block general subshell as $(n-1)f$, by analogy with $(n-1)d$ for the d-block.`],
    },
    {
      key: "classification-of-elements-and-periodicity-blocks-p5",
      subtopic: "locating-elements",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "integer",
      stem: md`Element X is a p-block element of period 5 with three unpaired electrons in its ground state. Element Y lies directly below X in the same group. What is the atomic number of Y?`,
      answer: 83,
      hints: [
        md`A p-block element with three unpaired electrons has an $np^3$ valence configuration (Hund's rule). Write X's configuration.`,
        md`X is $[\text{Kr}]\,4d^{10}5s^2 5p^3$. To go one place down the group, add the number of elements in period 6, which includes the lanthanoids.`,
      ],
      solution: md`**Find X.** In a p subshell, three unpaired electrons means $np^3$, one electron in each p orbital: $np^1$ and $np^5$ have one unpaired electron, $np^2$ and $np^4$ have two, and $np^6$ has none. So X has the valence configuration $5s^2 5p^3$:

$$\ce{X}:\ [\text{Kr}]\,4d^{10}5s^2 5p^3, \qquad Z = 36 + 10 + 2 + 3 = 51\ (\text{antimony, group 15}).$$

**Find Y.** Moving from period 5 to period 6 adds all 32 elements of period 6 ($6s$, $4f$, $5d$, $6p$):

$$Z_{\text{Y}} = 51 + 32 = 83.$$

Y is bismuth, $[\text{Xe}]\,4f^{14}5d^{10}6s^2 6p^3$, which also has three unpaired electrons.`,
      commonMistakes: [
        "Adding 18 instead of 32 and getting 69, forgetting the 14 lanthanoids in period 6.",
        "Taking X as arsenic (Z = 33), which is in period 4.",
      ],
    },
  ],
};
