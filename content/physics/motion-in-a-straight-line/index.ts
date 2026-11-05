import { md, type ChapterContent } from "../../types";
import { chapterTest } from "./chapter-test";
import { formulaSheet } from "./formula-sheet";
import { positionAndDisplacementLecture } from "./lectures/01-position-and-displacement";
import { speedAndVelocityLecture } from "./lectures/02-speed-and-velocity";
import { accelerationLecture } from "./lectures/03-acceleration";
import { equationsOfMotionLecture } from "./lectures/04-equations-of-motion";
import { motionGraphsLecture } from "./lectures/05-motion-graphs";
import { freeFallLecture } from "./lectures/06-free-fall";
import { relativeVelocityLecture } from "./lectures/07-relative-velocity";
import { variableAccelerationLecture } from "./lectures/08-variable-acceleration";
import { positionAndDisplacement } from "./topics/01-position-and-displacement";
import { speedAndVelocity } from "./topics/02-speed-and-velocity";
import { acceleration } from "./topics/03-acceleration";
import { equationsOfMotion } from "./topics/04-equations-of-motion";
import { motionGraphs } from "./topics/05-motion-graphs";
import { freeFall } from "./topics/06-free-fall";
import { relativeVelocity } from "./topics/07-relative-velocity";
import { variableAcceleration } from "./topics/08-variable-acceleration";

export const motionInAStraightLine: ChapterContent = {
  subject: "physics",
  unit: "kinematics",
  slug: "motion-in-a-straight-line",
  name: "Motion in a Straight Line",
  classLevel: 11,
  description: md`The language of motion: position, displacement, velocity and acceleration along a line, the equations of uniformly accelerated motion, motion graphs, free fall, relative velocity and calculus-based kinematics. Every later mechanics chapter builds on this one.`,
  topics: [
    positionAndDisplacement,
    speedAndVelocity,
    acceleration,
    equationsOfMotion,
    motionGraphs,
    freeFall,
    relativeVelocity,
    variableAcceleration,
  ],
  formulaSheet,
  chapterTest,
  lectures: {
    "position-and-displacement": positionAndDisplacementLecture,
    "speed-and-velocity": speedAndVelocityLecture,
    acceleration: accelerationLecture,
    "equations-of-motion": equationsOfMotionLecture,
    "motion-graphs": motionGraphsLecture,
    "free-fall": freeFallLecture,
    "relative-velocity": relativeVelocityLecture,
    "variable-acceleration": variableAccelerationLecture,
  },
};
