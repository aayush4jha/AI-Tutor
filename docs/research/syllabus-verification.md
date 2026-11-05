# JEE syllabus verification note

Retrieved 2026-10-28. Data: `content/syllabus/jee-syllabus.json`.

## Syllabus years used

- **JEE Main: 2027.** NTA released the 2027 syllabus and Information Bulletin on 24 Oct 2026. The Paper 1 text is word-for-word identical to the 2025 and 2026 versions.
- **JEE Advanced: 2026.** The 2027 syllabus has **not** been released yet. jeeadv.ac.in still shows the 2026 cycle (IIT Roorkee), and no organising IIT has been announced for 2027. The 2026 PDF says it is unchanged from 2025.

## Documents

| Doc | Year | URL | Type |
|---|---|---|---|
| JEE Main syllabus | 2027 | https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf | primary |
| JEE Main Information Bulletin (pattern) | 2027 | https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf | primary |
| NTA public notice, 24.10.2026 | 2027 | https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024390682350.pdf | primary |
| JEE Main syllabus (diff check) | 2026 / 2025 | …/uploads/2025/10/202510311323551056.pdf · …/uploads/2024/10/2024102841.pdf | primary |
| JEE Main Bulletin, Appendix VI (pre-cut baseline) | 2023 | https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2022/12/2022121526.pdf | primary |
| JEE Advanced syllabus | 2026 | https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf | primary |
| JEE Advanced brochure, Paper 1, Paper 2 | 2026 | https://jeeadv.ac.in/documents/IBEnglish_2026_1.pdf · …/p1_english.pdf · …/p2_english.pdf | primary |
| The Quint, "JEE Main 2024 Revised Syllabus" (used only to date the cut) | 2024 | https://www.thequint.com/amp/story/news/education/jee-main-2024-revised-syllabus-topics-removed-from-different-subjects-details | secondary |

## Exam patterns

- **JEE Main 2027:** a 3-hour computer-based test with 75 questions for 300 marks.
  - Each subject has 20 MCQs (Section A) and 5 integer-answer numerical questions (Section B).
  - Both sections score +4 for a correct answer and −1 for a wrong one, so the numerical questions also have negative marking.
- **JEE Advanced:** two compulsory 3-hour papers. The marking scheme is published only in the paper's instructions and changes every year.
  - In 2026 each paper had 60 marks per subject (360 marks in total across both papers).
  - Paper 1 had single-correct MCQs (+3/−1), multi-correct MCQs (+4 with partial +3/+2/+1, −1), numerical questions (+4, no negative marking) and List-I/II matching questions (+4/−1).
  - Paper 2 replaced the matching questions with paragraph-based numerical pairs (+2 each).

## Main differences between JEE Main and JEE Advanced

Full list: the `differences` array in the JSON (155 rows).

**Only in JEE Advanced:**
- Chemistry: whole units on States of Matter, Solid State, Surface Chemistry, Hydrogen, s-Block, Metallurgy, Environmental Chemistry, Polymers and Chemistry in Everyday Life.
- Chemistry: group-wise p-block compounds, Faraday's laws, catalysis and metal carbonyls.
- Physics: Doppler effect, radioactivity, X-rays, rolling motion, damped/forced oscillations, Carnot engine, Newton's law of cooling, blackbody radiation, and RC/LR/LC circuits.
- Mathematics: planes, triple products, tangents and normals, Rolle/LMVT, L'Hospital, trigonometric equations, logarithms, properties of binomial coefficients, and tangent/chord/parametric forms for circles and conics.

**Only in JEE Main:**
- Physics: Semiconductor Electronics (whole unit) and Magnetism and Matter.
- Physics: optical instruments, AC generator/transformer, displacement current and drift velocity.
- Physics: most of the experiment list.
- Chemistry: purification techniques, vitamins and hormones, titrations, inorganic and organic preparations, and the four physical-chemistry experiments.

## Removed from JEE Main since the 2024 revision

These were in the 2023 syllabus and are absent from the 2025–2027 syllabi.

- **Mathematics:** mathematical induction; mathematical reasoning; heights and distances; trigonometric equations; planes, coplanar lines and triple products; tangents and normals; Rolle/LMVT; integral as a limit of a sum; formation of differential equations; properties of determinants and of binomial coefficients; special series sums and AGP; Bernoulli trials and the binomial distribution; translation of axes, angle bisectors and families of lines.
- **Physics:** communication systems; transistors; potentiometer; cyclotron; Earth's magnetism; Doppler effect; radioactivity; damped/forced oscillations; Carnot engine; Newton's law of cooling; geostationary satellites; dispersion; resolving power; Davisson–Germer.
- **Chemistry:** states of matter (including solid state); surface chemistry; metallurgy; hydrogen; s-block; environmental chemistry; polymers; everyday-life chemistry; group-wise study of p-block elements; Thomson/Rutherford models in chemistry.

## Uncertainties

Full wording: the `uncertainties` array in the JSON.

1. JEE Advanced 2027 is unreleased; recheck when its brochure appears.
2. The 2024 Main PDF was not fetched. "Removed in 2024" comes from diffing the 2023 and 2025–27 syllabi, plus one news report that dates the cut.
3. 119 topics carry an inferred (not verbatim) tag, marked `(implied by)` in `officialText`.
4. Topics cut from Main but still widely taught are tagged Advanced-only. Past Main papers were not audited to see whether they still appear.
5. Properties of determinants are named in neither current text; the topic is tagged Advanced-only by inference.
6. Main organic Units 17–18 have narrow specific lines but broad unit headings. Preparation and reaction topics were tagged Main based on the headings.
7. Faraday's laws and corrosion are absent from the Main text.
8. Physics vectors are no longer named in Main Kinematics; they are kept as a both-exam topic.
9. Advanced lists kinetic theory under Chemistry; Physics KTG topics are tagged Advanced on that basis.
10. Rolling motion and pseudo forces are tagged Advanced-only.
11. Stefan's and Wien's laws are tagged Advanced-only.
12. The two exams use different ion lists for salt analysis.
13. The experiment lists differ (pendulum, focal-length method).
14. `classLevel` and chemistry `division` are editorial choices.
15. `officialText` is near-verbatim (`...` marks elisions). The integral list was transcribed by hand from an image.
16. Marking patterns can change by notice.

**Format note:** `officialText` is a single string, `"JEE Main: … | JEE Advanced: …"`. Split it on `" | "` to map onto per-exam fields such as `TopicContent.officialText`.
