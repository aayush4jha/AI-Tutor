import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { forceInertiaFirstLaw } from "./topics/01-force-inertia-first-law";
import { momentumAndSecondLaw } from "./topics/02-momentum-and-second-law";
import { impulse } from "./topics/03-impulse";
import { newtonsThirdLaw } from "./topics/04-newtons-third-law";
import { conservationOfLinearMomentum } from "./topics/05-conservation-of-linear-momentum";
import { equilibriumOfConcurrentForces } from "./topics/06-equilibrium-of-concurrent-forces";
import { inertialAndAcceleratedFrames } from "./topics/07-inertial-and-accelerated-frames";
import { staticAndKineticFriction } from "./topics/08-static-and-kinetic-friction";
import { rollingFriction } from "./topics/09-rolling-friction";
import { dynamicsOfCircularMotion } from "./topics/10-dynamics-of-circular-motion";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "laws-of-motion",
  slug: "laws-of-motion",
  name: "Laws of Motion",
  classLevel: 11,
  description: md`Newton's three laws explain why things move the way they do: inertia, force and momentum, impulse, action and reaction, and the conservation of linear momentum. The chapter then applies them to equilibrium of concurrent forces, accelerated frames and pseudo forces, static, kinetic and rolling friction, and circular motion on level and banked roads. Almost every later mechanics problem in JEE starts with the free-body diagram method built here.`,
  topics: [
    forceInertiaFirstLaw,
    momentumAndSecondLaw,
    impulse,
    newtonsThirdLaw,
    conservationOfLinearMomentum,
    equilibriumOfConcurrentForces,
    inertialAndAcceleratedFrames,
    staticAndKineticFriction,
    rollingFriction,
    dynamicsOfCircularMotion,
  ],
  formulaSheet,
  chapterTest,
};
