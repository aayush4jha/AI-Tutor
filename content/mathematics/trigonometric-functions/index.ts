import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { trigonometricFunctionsAndGraphs } from "./topics/01-trigonometric-functions-and-graphs";
import { trigonometricIdentities } from "./topics/02-trigonometric-identities";
import { additionAndSubtractionFormulae } from "./topics/03-addition-and-subtraction-formulae";
import { multipleAndSubMultipleAngles } from "./topics/04-multiple-and-sub-multiple-angles";
import { trigonometricEquations } from "./topics/05-trigonometric-equations";

export const chapter: ChapterContent = {
  subject: "mathematics",
  unit: "trigonometry",
  slug: "trigonometric-functions",
  name: "Trigonometric Functions",
  classLevel: 11,
  description: md`The six trigonometric functions defined for every real angle through the unit circle, with their periods and graphs; the identities, addition and subtraction formulae, and multiple- and sub-multiple-angle formulae that connect them; and the general solution of trigonometric equations. These tools recur throughout JEE mathematics, from inverse trigonometric functions and calculus to complex numbers and coordinate geometry.`,
  topics: [
    trigonometricFunctionsAndGraphs,
    trigonometricIdentities,
    additionAndSubtractionFormulae,
    multipleAndSubMultipleAngles,
    trigonometricEquations,
  ],
  formulaSheet,
  chapterTest,
};
