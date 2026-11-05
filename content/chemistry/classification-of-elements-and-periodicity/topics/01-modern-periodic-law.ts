import { md, type TopicContent } from "../../../types";

export const modernPeriodicLaw: TopicContent = {
  slug: "modern-periodic-law",
  name: "Modern periodic law and the periodic table",
  difficulty: 2,
  estimatedMinutes: 45,
  exams: ["jee_main", "jee_advanced"],
  officialText: {
    jee_main: "Modern periodic law and present form of the periodic table",
    jee_advanced: "Modern periodic law and the present form of periodic table",
  },
  prerequisites: [],
  subtopics: [
    { slug: "mendeleev-to-moseley", name: "From Mendeleev to Moseley" },
    { slug: "long-form-table", name: "Periods and groups of the long form" },
    { slug: "iupac-names", name: "IUPAC names for elements with Z > 100" },
  ],
  objectives: [
    "Explain how Moseley's X-ray work replaced atomic mass with atomic number as the basis of periodic classification.",
    "Apply Moseley's law to relate the Kα X-ray frequencies or wavelengths of two elements.",
    "Derive the number of elements in each period from the order in which subshells are filled.",
    "Write the IUPAC systematic name and symbol of an element from its atomic number, and the reverse.",
  ],
  misconceptions: [
    "Thinking that the modern periodic table is arranged by atomic mass with a few corrections: it is arranged strictly by atomic number, and mass order is broken in pairs such as Ar and K.",
    "Assuming the period number equals the number of electrons in the outermost shell: the period number is the principal quantum number of the valence shell.",
    "Expecting every period to hold 2n² elements: period lengths are 2, 8, 8, 18, 18, 32, 32 because subshells fill in (n + l) order, not shell by shell.",
    "Treating IUPAC temporary names as permanent: they are systematic placeholders used only until an element's discovery is confirmed and a name is approved.",
  ],
  keyFormulas: [
    { latex: String.raw`\sqrt{\nu} = a\,(Z - b)`, description: "Moseley's law: frequency of a characteristic X-ray line versus atomic number" },
    { latex: String.raw`\frac{\nu_1}{\nu_2} = \left(\frac{Z_1 - 1}{Z_2 - 1}\right)^2`, description: "Ratio of Kα frequencies (b ≈ 1 for the Kα line)" },
    { latex: String.raw`\frac{\lambda_1}{\lambda_2} = \left(\frac{Z_2 - 1}{Z_1 - 1}\right)^2`, description: "Ratio of Kα wavelengths, since λ = c/ν" },
  ],
  lesson: {
    title: "The Modern Periodic Law and the Long Form of the Periodic Table",
    overview: md`Around 118 elements are known, and learning each one separately would be hopeless. The periodic table organises them so that elements with similar chemistry fall into the same column. In this lesson you will see why Mendeleev's table, built on atomic mass, needed repair, how Moseley's X-ray measurements showed that atomic number is the real ordering principle, how the lengths of the periods follow from electronic structure, and how new elements are named before they receive permanent names.`,
    sections: [
      {
        kind: "concept",
        id: "mendeleev",
        title: "Mendeleev's periodic law and its problems",
        markdown: md`In 1869 Dmitri Mendeleev stated that **the properties of the elements are a periodic function of their atomic masses**. He arranged the 63 known elements in order of increasing atomic mass, in rows and columns, so that elements with similar properties (formulae of oxides and hydrides, for example) fell in the same vertical group.

His table succeeded for two reasons:

- **He left gaps** for undiscovered elements and predicted their properties. "Eka-aluminium" and "eka-silicon" were later found as gallium (1875) and germanium (1886), with densities, atomic masses and oxide formulae very close to his predictions.
- **He trusted chemistry over the data.** Where atomic-mass order put an element in a group with unlike elements, he moved it and suspected that the atomic mass was wrong.

But some problems could not be solved with atomic mass:

| Problem | Example |
|---|---|
| Pairs in **inverted** mass order | Ar (39.9) before K (39.1); Co (58.9) before Ni (58.7); Te (127.6) before I (126.9) |
| Isotopes | $\ce{^{35}Cl}$ and $\ce{^{37}Cl}$ have different masses but identical chemistry, yet would need two places |
| Position of hydrogen | resembles both the alkali metals and the halogens |

Mendeleev placed argon before potassium (argon was discovered later and the noble gases form their own group), and tellurium before iodine, because chemistry demanded it. A rule that must be broken this often is not the fundamental rule.`,
      },
      {
        kind: "concept",
        id: "moseley",
        title: "Moseley's law: atomic number is the key",
        markdown: md`In 1913 Henry Moseley bombarded different metals with electrons and measured the frequency $\nu$ of the characteristic X-rays they emitted. For each kind of line (for example the strongest, the $K\alpha$ line), he found that $\sqrt{\nu}$ plotted against the element's serial number $Z$ gave a straight line:

$$\sqrt{\nu} = a\,(Z - b).$$

Here $a$ is a constant for the line and $b$ is a screening constant ($b \approx 1$ for $K\alpha$). A plot of $\sqrt{\nu}$ against atomic mass is **not** a straight line.

**Why it works.** A $K\alpha$ X-ray is emitted when an electron drops from the $n = 2$ shell into a vacancy in the $n = 1$ shell. That electron feels the nuclear charge $Ze$ screened by the one remaining $1s$ electron, so the photon energy is proportional to $(Z - 1)^2$. Moseley's straight line therefore measures the **nuclear charge** directly. Atomic number is the number of protons in the nucleus, not just a serial position.

This gives the **modern periodic law**:

> The physical and chemical properties of the elements are periodic functions of their **atomic numbers**.

Ordering by $Z$ removes every inversion: argon ($Z = 18$) comes before potassium ($Z = 19$) because it has fewer protons, whatever its mass. Isotopes share one place because they share one $Z$. Moseley's law also showed that the elements between hydrogen and uranium have exactly the atomic numbers 1 to 92, so it revealed precisely which elements were still missing (such as $Z = 43, 61, 72, 75$).

**Using the law.** For two elements and the same line,

$$\frac{\nu_1}{\nu_2} = \left(\frac{Z_1 - 1}{Z_2 - 1}\right)^2, \qquad \frac{\lambda_1}{\lambda_2} = \left(\frac{Z_2 - 1}{Z_1 - 1}\right)^2.$$

A heavier element has a higher $K\alpha$ frequency and a **shorter** wavelength.`,
      },
      {
        kind: "example",
        id: "example-moseley",
        title: "Worked example: Kα wavelength of iron",
        problem: md`The $K\alpha$ X-ray line of copper ($Z = 29$) has a wavelength of $154\ \text{pm}$. Using Moseley's law with screening constant $b = 1$, estimate the wavelength of the $K\alpha$ line of iron ($Z = 26$).`,
        solution: md`Moseley's law gives $\nu \propto (Z - 1)^2$, and $\lambda = c/\nu$, so $\lambda \propto \dfrac{1}{(Z - 1)^2}$:

$$\frac{\lambda_{\text{Fe}}}{\lambda_{\text{Cu}}} = \left(\frac{Z_{\text{Cu}} - 1}{Z_{\text{Fe}} - 1}\right)^2 = \left(\frac{28}{25}\right)^2 = 1.2544.$$

$$\lambda_{\text{Fe}} = 154 \times 1.2544 \approx 193\ \text{pm}.$$

The measured value is about $194\ \text{pm}$. Iron has a smaller nuclear charge, so its X-ray photon carries less energy and has the **longer** wavelength. A quick sanity check like this catches the common slip of inverting the ratio.`,
      },
      {
        kind: "concept",
        id: "long-form",
        title: "The long form: periods, groups and why the periods have these lengths",
        markdown: md`The long form of the periodic table, recommended by IUPAC, has **7 periods** (rows) and **18 groups** (columns numbered 1 to 18).

- An element's **period** is the principal quantum number $n$ of its outermost (valence) shell. Sodium, $[\text{Ne}]\,3s^1$, is in period 3.
- Elements of a **group** have the same number and arrangement of valence electrons, which is why they behave alike: every group 1 element ends in $ns^1$.

**Why the periods are 2, 8, 8, 18, 18, 32, 32 long.** A new period begins each time a new shell starts to fill (with $ns$) and ends when the $np$ subshell is complete. Subshells fill in order of increasing $(n + l)$, and for equal $(n + l)$ in order of increasing $n$:

| Period | Subshells filled | Elements |
|---|---|---|
| 1 | $1s$ | $2$ |
| 2 | $2s, 2p$ | $2 + 6 = 8$ |
| 3 | $3s, 3p$ | $8$ |
| 4 | $4s, 3d, 4p$ | $2 + 10 + 6 = 18$ |
| 5 | $5s, 4d, 5p$ | $18$ |
| 6 | $6s, 4f, 5d, 6p$ | $2 + 14 + 10 + 6 = 32$ |
| 7 | $7s, 5f, 6d, 7p$ | $32$ |

So a period does **not** hold $2n^2$ elements. Period 3 has only 8 elements even though the third shell can hold 18: the $3d$ subshell ($n + l = 5$) fills after $4s$ ($n + l = 4$), so it belongs to period 4.

The 14 lanthanoids (period 6) and 14 actinoids (period 7), in which $f$ subshells fill, are written as two rows below the main body to keep the table a convenient width. They still belong to periods 6 and 7.`,
      },
      {
        kind: "concept",
        id: "iupac-names",
        title: "Naming elements with Z > 100",
        markdown: md`A newly reported element can take years to confirm and name. In the meantime IUPAC gives it a **systematic temporary name** built directly from its atomic number, using one root per digit:

| Digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Root | nil | un | bi | tri | quad | pent | hex | sept | oct | enn |

Join the roots in the order of the digits and add **-ium**. The symbol is the first letters of the roots, with the first letter capitalised, so it has three letters.

- $Z = 104$: un + nil + quad + ium = **unnilquadium**, Unq (now rutherfordium, Rf).
- $Z = 119$: un + un + enn + ium = **ununennium**, Uue.

Two spelling rules: the final "n" of **enn** is dropped before "nil" ($Z = 190$: un-enn-nilium becomes **unennilium**), and the final "i" of **bi** and **tri** is dropped before "ium" ($Z = 112$ was **ununbium**).

All elements up to $Z = 118$ (oganesson, Og) now have permanent names. Element 118 has the configuration $[\text{Rn}]\,5f^{14}6d^{10}7s^2 7p^6$ and completes period 7, as group 18.`,
      },
      {
        kind: "example",
        id: "example-place-element",
        title: "Worked example: naming and placing element 120",
        problem: md`Give the IUPAC systematic name and symbol of the element with $Z = 120$, and predict its period, group and block.`,
        solution: md`**Name.** Digits 1, 2, 0 give un + bi + nil + ium = **unbinilium**, symbol **Ubn**.

**Position.** Period 7 ends with element 118, whose valence shell is $7s^2 7p^6$. The next electrons begin a new shell, $n = 8$:

- $Z = 119$: $[\text{Og}]\,8s^1$, period 8, group 1.
- $Z = 120$: $[\text{Og}]\,8s^2$, period 8, **group 2**, **s-block**.

So unbinilium is expected to be an alkaline earth metal, the heavier analogue of radium.`,
      },
      {
        kind: "check",
        id: "check-period-number",
        title: "Quick check",
        prompt: md`Which property fixes the period in which an element is placed in the long form of the periodic table?`,
        options: [
          { id: "A", text: "The number of electrons in its outermost shell" },
          { id: "B", text: "The principal quantum number of its outermost shell" },
          { id: "C", text: "Its atomic mass divided by its atomic number" },
          { id: "D", text: "The azimuthal quantum number of its last electron" },
        ],
        correctOptionId: "B",
        explanation: md`The period number is the principal quantum number $n$ of the valence shell: a new period starts whenever a new shell begins to fill with $ns$. The number of valence electrons (A) decides the **group**, not the period. The azimuthal quantum number of the last electron (D) decides the **block** ($s$, $p$, $d$ or $f$).`,
      },
      {
        kind: "summary",
        id: "summary",
        title: "Summary",
        markdown: md`- Mendeleev ordered elements by atomic mass, left gaps and predicted Ga and Ge, but had to invert pairs such as Ar/K, Co/Ni and Te/I.
- Moseley's law, $\sqrt{\nu} = a(Z - b)$, shows that X-ray frequencies depend on nuclear charge. **Atomic number**, not atomic mass, is the ordering principle.
- **Modern periodic law:** properties are periodic functions of atomic number.
- Long form: 7 periods, 18 groups. Period number $=$ principal quantum number of the valence shell.
- Period lengths 2, 8, 8, 18, 18, 32, 32 follow from the $(n + l)$ filling order. They are not $2n^2$.
- IUPAC temporary names use nil, un, bi, tri, quad, pent, hex, sept, oct, enn plus -ium, with three-letter symbols.`,
      },
    ],
  },
  notes: md`## Modern periodic law

### Mendeleev (1869)
Properties are a periodic function of **atomic mass**. Strengths: left gaps and predicted eka-aluminium (Ga) and eka-silicon (Ge); corrected doubtful atomic masses. Weaknesses: inverted pairs (Ar–K, Co–Ni, Te–I), no place for isotopes, uncertain position of hydrogen.

### Moseley (1913)
For a given characteristic X-ray line,
$$\sqrt{\nu} = a\,(Z - b)$$
with $b \approx 1$ for the $K\alpha$ line. $\sqrt{\nu}$ is linear in $Z$, not in atomic mass. Ratios for two elements:
$$\frac{\nu_1}{\nu_2} = \left(\frac{Z_1 - 1}{Z_2 - 1}\right)^2, \qquad \frac{\lambda_1}{\lambda_2} = \left(\frac{Z_2 - 1}{Z_1 - 1}\right)^2$$

### Modern periodic law
The physical and chemical properties of elements are periodic functions of their **atomic numbers**. Periodicity arises because the valence-shell configuration repeats.

### Long form of the table
- 7 periods, 18 groups (IUPAC numbering 1–18).
- Period number $=$ principal quantum number $n$ of the valence shell.
- Group: same valence configuration, so similar chemistry.
- Period lengths: 2, 8, 8, 18, 18, 32, 32, from the $(n + l)$ rule. Period $n$ starts with $ns$ and ends with $np$.
- Lanthanoids (period 6) and actinoids (period 7) are shown separately below the table.

| Period | Subshells | Elements |
|---|---|---|
| 4 | $4s\,3d\,4p$ | 18 |
| 6 | $6s\,4f\,5d\,6p$ | 32 |

### IUPAC temporary names
0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn; add -ium. Symbol: first letters of the roots (three letters). Drop the final "n" of enn before nil; drop the final "i" of bi and tri before ium.
Examples: 101 unnilunium (Unu), 119 ununennium (Uue), 120 unbinilium (Ubn).

### Common mistakes
- Saying the modern table is ordered by atomic mass.
- Inverting the Moseley ratio: a larger $Z$ gives a higher frequency and a **shorter** wavelength.
- Using $2n^2$ for the number of elements in a period.
- Forgetting that period 6 includes the 14 lanthanoids, so the element below a period-5 p-block element is 32 places later.`,
  practice: [
    {
      key: "classification-of-elements-and-periodicity-periodic-law-p1",
      subtopic: "mendeleev-to-moseley",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "single_correct",
      stem: md`In Mendeleev's table, one of the following pairs had to be placed in order of **decreasing** atomic mass so that each element fell in a group of chemically similar elements. The problem disappeared once elements were ordered by atomic number. Which pair is it?`,
      options: [
        { id: "A", text: md`Na (23.0) and Mg (24.3)` },
        { id: "B", text: md`Te (127.6) and I (126.9)` },
        { id: "C", text: md`Cl (35.5) and Ar (39.9)` },
        { id: "D", text: md`Ca (40.1) and Sc (45.0)` },
      ],
      correct: "B",
      hints: [
        "In which pair is the element with the smaller atomic number actually heavier?",
        md`Tellurium has $Z = 52$ and iodine $Z = 53$. Compare their masses.`,
      ],
      solution: md`Ordering by atomic number puts Te ($Z = 52$) before I ($Z = 53$), and this matches their chemistry: Te belongs with O, S and Se (group 16), and I with the halogens (group 17). But tellurium (127.6) is heavier than iodine (126.9), so atomic-mass order would put them the wrong way round. Mendeleev placed them by their properties and suspected that tellurium's atomic mass was wrong. It was not: the inversion is real and is explained by atomic number.

In each of the other pairs the element with the smaller $Z$ also has the smaller mass, so no inversion is needed.`,
      commonMistakes: [
        "Choosing Cl and Ar because argon is noticeably heavier than chlorine. Mass and atomic number both increase from Cl to Ar, so there is no inversion. The famous inversion involving argon is Ar and K.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-periodic-law-p2",
      subtopic: "iupac-names",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 2,
      estimatedSeconds: 60,
      type: "integer",
      stem: md`What is the atomic number of the element whose IUPAC systematic name is **unbiunium**?`,
      answer: 121,
      hints: [
        "Split the name into its numerical roots and drop the -ium ending.",
        "un = 1, bi = 2, un = 1.",
      ],
      solution: md`Unbiunium = un + bi + un + ium. The roots stand for the digits 1, 2 and 1, read in order, so $Z = 121$. Its symbol would be Ubu. It would be the first element in which a $5g$ subshell might begin to fill.`,
      commonMistakes: ["Adding the digits (1 + 2 + 1 = 4) instead of reading them as a three-digit number."],
    },
    {
      key: "classification-of-elements-and-periodicity-periodic-law-p3",
      subtopic: "long-form-table",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 90,
      type: "single_correct",
      stem: md`Element 114 (flerovium) has the ground-state configuration expected from the Aufbau principle. In which period and group of the long form of the periodic table is it placed?`,
      options: [
        { id: "A", text: "Period 7, group 4" },
        { id: "B", text: "Period 7, group 14" },
        { id: "C", text: "Period 6, group 14" },
        { id: "D", text: "Period 7, group 16" },
      ],
      correct: "B",
      hints: [
        md`Element 118 ends period 7 with $7s^2 7p^6$. Count back from 118.`,
        md`Write the configuration as $[\text{Rn}]\,5f^{14}6d^{10}7s^2 7p^x$ and find $x$.`,
      ],
      solution: md`Radon has $Z = 86$, so element 114 has $114 - 86 = 28$ electrons beyond the radon core:

$$[\text{Rn}]\,5f^{14}\,6d^{10}\,7s^2\,7p^2 \qquad (14 + 10 + 2 + 2 = 28).$$

- Valence shell $n = 7$, so period 7.
- The last electron enters a $p$ subshell, so it is a p-block element, with group number $= 10 + (\text{electrons in } ns + np) = 10 + 4 = 14$.

Flerovium sits below lead in group 14.`,
      commonMistakes: [
        "Choosing group 4 by counting only the four ns + np electrons and forgetting the 10 added for the p-block.",
        "Choosing period 6 by taking the 6d subshell as the valence shell.",
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-periodic-law-p4",
      subtopic: "mendeleev-to-moseley",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 3,
      estimatedSeconds: 120,
      type: "numerical",
      answer: 71.8,
      tolerance: 0.4,
      unit: "pm",
      stem: md`The wavelength of the $K\alpha$ X-ray line of copper ($Z = 29$) is $154\ \text{pm}$. Using Moseley's law $\sqrt{\nu} = a(Z - b)$ with $b = 1$, calculate the wavelength of the $K\alpha$ line of molybdenum ($Z = 42$), in pm, to one decimal place.`,
      hints: [
        md`From Moseley's law, $\nu \propto (Z - 1)^2$. How does the wavelength depend on $Z$?`,
        md`$\lambda \propto 1/(Z - 1)^2$, so $\lambda_{\text{Mo}} = \lambda_{\text{Cu}} \times \left(\dfrac{28}{41}\right)^2$.`,
      ],
      solution: md`Squaring Moseley's law gives $\nu = a^2 (Z - 1)^2$, and $\lambda = c/\nu$, so

$$\frac{\lambda_{\text{Mo}}}{\lambda_{\text{Cu}}} = \left(\frac{Z_{\text{Cu}} - 1}{Z_{\text{Mo}} - 1}\right)^2 = \left(\frac{28}{41}\right)^2 = \frac{784}{1681} = 0.4664.$$

$$\lambda_{\text{Mo}} = 154 \times 0.4664 = 71.8\ \text{pm}.$$

(The measured value is about $71\ \text{pm}$; Mo $K\alpha$ radiation is widely used in X-ray crystallography.) Molybdenum has the larger nuclear charge, so its wavelength is shorter, as expected.`,
      commonMistakes: [
        md`Inverting the ratio and getting $154 \times (41/28)^2 \approx 330\ \text{pm}$, a longer wavelength for the heavier element.`,
        md`Using $Z$ instead of $Z - 1$: $154 \times (29/42)^2 \approx 73.4\ \text{pm}$.`,
        md`Using the first power of the ratio, $154 \times 28/41 \approx 105\ \text{pm}$, forgetting that $\nu$ depends on $(Z - 1)^2$.`,
      ],
    },
    {
      key: "classification-of-elements-and-periodicity-periodic-law-p5",
      subtopic: "long-form-table",
      exams: ["jee_main", "jee_advanced"],
      difficulty: 4,
      estimatedSeconds: 150,
      type: "single_correct",
      stem: md`Suppose the periodic table were extended to an 8th period, with subshells filling strictly in order of increasing $(n + l)$, and for equal $(n + l)$, in order of increasing $n$. How many elements would period 8 contain?`,
      options: [
        { id: "A", text: "32" },
        { id: "B", text: "50" },
        { id: "C", text: "72" },
        { id: "D", text: "128" },
      ],
      correct: "B",
      hints: [
        md`Period 8 starts with $8s$ and ends when $8p$ is full. List every subshell that fills between them.`,
        md`$8s$ has $n + l = 8$. The subshells with $n + l = 9$, in order of increasing $n$, are $5g$, $6f$, $7d$ and $8p$.`,
      ],
      solution: md`A period begins with $ns$ and ends with $np$. For period 8:

- $8s$: $n + l = 8 + 0 = 8$. It is the last subshell with $n + l = 8$ (after $5f$, $6d$ and $7p$, which belong to period 7).
- Next come all subshells with $n + l = 9$, in order of increasing $n$: $5g$ ($l = 4$), $6f$ ($l = 3$), $7d$ ($l = 2$) and $8p$ ($l = 1$).

The period closes with $8p$. Its capacity is

$$8s + 5g + 6f + 7d + 8p = 2 + 18 + 14 + 10 + 6 = 50.$$

A $g$ subshell ($l = 4$) holds $2(2l + 1) = 18$ electrons.`,
      commonMistakes: [
        md`Answering 32 by assuming period 8 would copy period 7 and leaving out the $5g$ subshell.`,
        md`Using $2n^2 = 128$, which is the capacity of the eighth **shell**, not the length of the eighth **period**.`,
      ],
    },
  ],
};
