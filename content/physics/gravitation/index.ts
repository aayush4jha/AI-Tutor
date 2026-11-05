import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { universalLawOfGravitation } from "./topics/01-universal-law-of-gravitation";
import { accelerationDueToGravity } from "./topics/02-acceleration-due-to-gravity";
import { keplersLaws } from "./topics/03-keplers-laws";
import { gravitationalFieldAndPotential } from "./topics/04-gravitational-field-and-potential";
import { gravitationalPotentialEnergy } from "./topics/05-gravitational-potential-energy";
import { escapeVelocity } from "./topics/06-escape-velocity";
import { satelliteMotion } from "./topics/07-satellite-motion";
import { geostationaryOrbits } from "./topics/08-geostationary-orbits";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "gravitation",
  slug: "gravitation",
  name: "Gravitation",
  classLevel: 11,
  description: md`Newton's law of gravitation and what follows from it: the acceleration due to gravity and its variation with height, depth and the Earth's spin, Kepler's laws, gravitational field, potential and potential energy, escape velocity, and the motion and energy of satellites, including geostationary orbits. The chapter links mechanics to astronomy and space technology, and its energy methods appear across JEE Main and JEE Advanced problems.`,
  topics: [
    universalLawOfGravitation,
    accelerationDueToGravity,
    keplersLaws,
    gravitationalFieldAndPotential,
    gravitationalPotentialEnergy,
    escapeVelocity,
    satelliteMotion,
    geostationaryOrbits,
  ],
  formulaSheet,
  chapterTest,
};
