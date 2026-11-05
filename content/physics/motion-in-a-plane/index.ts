import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { vectorsForMotionInAPlane } from "./topics/01-vectors-for-motion-in-a-plane";
import { positionVelocityAccelerationIn2d } from "./topics/02-position-velocity-acceleration-in-2d";
import { projectileMotion } from "./topics/03-projectile-motion";
import { uniformCircularMotion } from "./topics/04-uniform-circular-motion";
import { relativeVelocityInTwoDimensions } from "./topics/05-relative-velocity-in-two-dimensions";

export const chapter: ChapterContent = {
  subject: "physics",
  unit: "kinematics",
  slug: "motion-in-a-plane",
  name: "Motion in a Plane",
  classLevel: 11,
  description: md`Kinematics in two dimensions: the vector tools for combining and resolving quantities, position, velocity and acceleration as vectors, projectile motion, uniform circular motion and relative velocity in a plane. These ideas carry straight into Newton's laws, circular dynamics, rotation and the motion of charges in fields, so fluency here pays off across mechanics and electromagnetism.`,
  topics: [
    vectorsForMotionInAPlane,
    positionVelocityAccelerationIn2d,
    projectileMotion,
    uniformCircularMotion,
    relativeVelocityInTwoDimensions,
  ],
  formulaSheet,
  chapterTest,
};
