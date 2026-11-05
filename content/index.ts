import { motionInAStraightLine } from "./physics/motion-in-a-straight-line";
import type { ChapterContent } from "./types";

/** Every chapter with authored content. The seed imports these; all others are syllabus-only. */
export const authoredChapters: ChapterContent[] = [motionInAStraightLine];
