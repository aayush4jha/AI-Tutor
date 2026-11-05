import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { centreOfMassOfTwoParticleSystem } from "./topics/01-centre-of-mass-of-two-particle-system";
import { centreOfMassOfRigidBody } from "./topics/02-centre-of-mass-of-rigid-body";
import { motionOfCentreOfMass } from "./topics/03-motion-of-centre-of-mass";
import { momentumOfSystemOfParticles } from "./topics/04-momentum-of-system-of-particles";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "rotational-motion",
  slug: "centre-of-mass-and-system-of-particles",
  name: "Centre of Mass and System of Particles",
  classLevel: 11,
  description: md`How to locate the centre of mass of particles and of rigid bodies, how it moves under external forces, and how the linear momentum of a whole system is governed and conserved, from recoil and explosions to conveyor belts and rockets. The chapter turns many-body problems into single-particle ones and is the foundation for rotational motion and for collisions.`,
  topics: [centreOfMassOfTwoParticleSystem, centreOfMassOfRigidBody, motionOfCentreOfMass, momentumOfSystemOfParticles],
  formulaSheet,
  chapterTest,
};
