import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { siUnitsFundamentalDerived } from "./topics/01-si-units-fundamental-derived";
import { leastCountSignificantFigures } from "./topics/02-least-count-significant-figures";
import { errorsInMeasurement } from "./topics/03-errors-in-measurement";
import { dimensionsOfPhysicalQuantities } from "./topics/04-dimensions-of-physical-quantities";
import { dimensionalAnalysisApplications } from "./topics/05-dimensional-analysis-applications";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "units-and-measurements",
  slug: "units-and-measurements",
  name: "Units and Measurements",
  classLevel: 11,
  description: md`The foundation of every measurement in physics: SI base and derived units, the least count of instruments and significant figures, errors and how they combine, the dimensions of physical quantities, and dimensional analysis for checking, deriving and converting. These tools are used in every later chapter and in every experiment-based question in JEE Main and JEE Advanced.`,
  topics: [
    siUnitsFundamentalDerived,
    leastCountSignificantFigures,
    errorsInMeasurement,
    dimensionsOfPhysicalQuantities,
    dimensionalAnalysisApplications,
  ],
  formulaSheet,
  chapterTest,
};
