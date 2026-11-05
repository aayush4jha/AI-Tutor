import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { elasticBehaviourStressStrain } from "./topics/01-elastic-behaviour-stress-strain";
import { hookesLaw } from "./topics/02-hookes-law";
import { youngsModulus } from "./topics/03-youngs-modulus";
import { bulkModulusAndModulusOfRigidity } from "./topics/04-bulk-modulus-and-modulus-of-rigidity";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "properties-of-solids-and-liquids",
  slug: "mechanical-properties-of-solids",
  name: "Mechanical Properties of Solids",
  classLevel: 11,
  description: md`How solids respond to forces that stretch, squeeze and shear them: stress and strain, the stress-strain curve, Hooke's law and elastic energy, Young's modulus, the bulk modulus and the modulus of rigidity. These ideas explain why cables, rails and beams behave as they do, and they supply the bulk modulus and the incompressible-liquid approximation used in the chapter on fluids.`,
  topics: [elasticBehaviourStressStrain, hookesLaw, youngsModulus, bulkModulusAndModulusOfRigidity],
  formulaSheet,
  chapterTest,
};
