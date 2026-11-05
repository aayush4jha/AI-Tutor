import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { workByConstantAndVariableForce } from "./topics/01-work-by-constant-and-variable-force";
import { kineticAndPotentialEnergy } from "./topics/02-kinetic-and-potential-energy";
import { workEnergyTheorem } from "./topics/03-work-energy-theorem";
import { power } from "./topics/04-power";
import { potentialEnergyOfASpring } from "./topics/05-potential-energy-of-a-spring";
import { conservativeAndNonConservativeForces } from "./topics/06-conservative-and-non-conservative-forces";
import { conservationOfMechanicalEnergy } from "./topics/07-conservation-of-mechanical-energy";
import { motionInAVerticalCircle } from "./topics/08-motion-in-a-vertical-circle";
import { elasticAndInelasticCollisions } from "./topics/09-elastic-and-inelastic-collisions";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "work-energy-and-power",
  slug: "work-energy-and-power",
  name: "Work, Energy and Power",
  classLevel: 11,
  description: md`Work done by constant and variable forces, kinetic and potential energy, the work-energy theorem, power, spring potential energy, conservative forces and the conservation of mechanical energy, applied to motion in a vertical circle and to elastic and inelastic collisions. Energy methods solve in a line many problems that are long and awkward with Newton's laws alone, and they recur in every later chapter of mechanics and beyond.`,
  topics: [
    workByConstantAndVariableForce,
    kineticAndPotentialEnergy,
    workEnergyTheorem,
    power,
    potentialEnergyOfASpring,
    conservativeAndNonConservativeForces,
    conservationOfMechanicalEnergy,
    motionInAVerticalCircle,
    elasticAndInelasticCollisions,
  ],
  formulaSheet,
  chapterTest,
};
