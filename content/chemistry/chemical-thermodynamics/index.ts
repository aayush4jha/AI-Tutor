import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { systemSurroundingsAndStateFunctions } from "./topics/01-system-surroundings-and-state-functions";
import { firstLawWorkHeatInternalEnergy } from "./topics/02-first-law-work-heat-internal-energy";
import { enthalpyAndHeatCapacity } from "./topics/03-enthalpy-and-heat-capacity";
import { hessLaw } from "./topics/04-hess-law";
import { enthalpiesOfReactionsAndTransitions } from "./topics/05-enthalpies-of-reactions-and-transitions";
import { entropyAndSecondLaw } from "./topics/06-entropy-and-second-law";
import { gibbsEnergyAndSpontaneity } from "./topics/07-gibbs-energy-and-spontaneity";
import { gibbsEnergyAndEquilibriumConstant } from "./topics/08-gibbs-energy-and-equilibrium-constant";

export const chapter: ChapterContent = {
  subject: "chemistry",
  unit: "chemical-thermodynamics",
  slug: "chemical-thermodynamics",
  name: "Chemical Thermodynamics",
  classLevel: 11,
  description: md`The energy bookkeeping of chemistry: systems and state functions, the first law with heat and pressure–volume work, enthalpy and heat capacity, Hess's law and the named enthalpies of formation, combustion, bonds, phase changes and ionic lattices, then entropy, the second law and Gibbs energy. The chapter ends by linking the standard Gibbs energy to the equilibrium constant, the bridge to chemical and ionic equilibrium and to electrochemistry.`,
  topics: [
    systemSurroundingsAndStateFunctions,
    firstLawWorkHeatInternalEnergy,
    enthalpyAndHeatCapacity,
    hessLaw,
    enthalpiesOfReactionsAndTransitions,
    entropyAndSecondLaw,
    gibbsEnergyAndSpontaneity,
    gibbsEnergyAndEquilibriumConstant,
  ],
  formulaSheet,
  chapterTest,
};
