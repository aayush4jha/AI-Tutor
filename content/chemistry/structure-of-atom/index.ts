import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { natureOfElectromagneticRadiation } from "./topics/01-nature-of-electromagnetic-radiation";
import { hydrogenSpectrum } from "./topics/02-hydrogen-spectrum";
import { bohrModel } from "./topics/03-bohr-model";
import { dualNatureAndDeBroglieRelation } from "./topics/04-dual-nature-and-de-broglie-relation";
import { heisenbergUncertaintyPrinciple } from "./topics/05-heisenberg-uncertainty-principle";
import { quantumMechanicalModel } from "./topics/06-quantum-mechanical-model";
import { quantumNumbers } from "./topics/07-quantum-numbers";
import { shapesOfOrbitals } from "./topics/08-shapes-of-orbitals";
import { aufbauPauliAndHund } from "./topics/09-aufbau-pauli-and-hund";
import { electronicConfiguration } from "./topics/10-electronic-configuration";

export const chapter: ChapterContent = {
  subject: "chemistry",
  unit: "atomic-structure",
  slug: "structure-of-atom",
  name: "Structure of Atom",
  classLevel: 11,
  description: md`How we know what is inside an atom: the wave and particle nature of light, the hydrogen spectrum and the Bohr model, de Broglie waves and the uncertainty principle, and the quantum mechanical model with its quantum numbers, orbital shapes and rules for filling electrons. The electronic configurations built here explain periodicity, bonding and magnetism in every later chemistry chapter.`,
  topics: [
    natureOfElectromagneticRadiation,
    hydrogenSpectrum,
    bohrModel,
    dualNatureAndDeBroglieRelation,
    heisenbergUncertaintyPrinciple,
    quantumMechanicalModel,
    quantumNumbers,
    shapesOfOrbitals,
    aufbauPauliAndHund,
    electronicConfiguration,
  ],
  formulaSheet,
  chapterTest,
};
