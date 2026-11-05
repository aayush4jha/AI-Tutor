import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { solvingQuadraticEquations } from "./topics/01-solving-quadratic-equations";
import { relationsBetweenRootsAndCoefficients } from "./topics/02-relations-between-roots-and-coefficients";
import { natureOfRoots } from "./topics/03-nature-of-roots";
import { formingQuadraticEquations } from "./topics/04-forming-quadratic-equations";
import { symmetricFunctionsOfRoots } from "./topics/05-symmetric-functions-of-roots";
import { fundamentalTheoremOfAlgebra } from "./topics/06-fundamental-theorem-of-algebra";

export const chapter: ChapterContent = {
  subject: "mathematics",
  unit: "complex-numbers-and-quadratic-equations",
  slug: "quadratic-equations",
  name: "Quadratic Equations",
  classLevel: 11,
  description: md`Solving quadratic equations over the real and complex numbers, the relations between roots and coefficients, the nature and location of roots, forming equations with given roots, symmetric functions of roots and the fundamental theorem of algebra. These tools recur throughout JEE algebra, coordinate geometry and calculus, wherever a problem reduces to a polynomial condition.`,
  topics: [
    solvingQuadraticEquations,
    relationsBetweenRootsAndCoefficients,
    natureOfRoots,
    formingQuadraticEquations,
    symmetricFunctionsOfRoots,
    fundamentalTheoremOfAlgebra,
  ],
  formulaSheet,
  chapterTest,
};
