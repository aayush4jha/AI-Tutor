"use client";

import { useEffect, useState } from "react";
import type { PreparedLecture } from "@/server/lectures/service";
import { inspectBoardLayout } from "./layout-check";
import { LectureStage, SETTLED_MS } from "./stage";

declare global {
  interface Window {
    __setLectureFrame?: (sceneIndex: number, cueInScene: number, msIntoCue: number) => Promise<void>;
    __checkLectureLayout?: () => Promise<{ scene: string; issues: string[] }[]>;
    __lectureReady?: boolean;
  }
}

const nextPaint = () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

/**
 * KaTeX's font faces load lazily, the first time a glyph needs one, so a frame could be measured or captured in
 * a fallback font. Load every declared face up front, and still wait for any pending loads after each frame.
 */
const loadAllFonts = () =>
  Promise.all([...document.fonts].map((face) => (face.status === "unloaded" ? face.load().catch(() => undefined) : undefined))).then(
    () => document.fonts.ready,
  );
const settle = async () => {
  await nextPaint();
  await document.fonts.ready;
  await nextPaint();
};

/** Frame-by-frame renderer for the MP4 exporter: the headless browser sets each frame and screenshots it. */
export function RenderStage({ lecture, brand }: { lecture: PreparedLecture; brand: string }) {
  const [frame, setFrame] = useState({ sceneIndex: 0, cueInScene: 0, msIntoCue: 0 });
  useEffect(() => {
    window.__setLectureFrame = async (sceneIndex, cueInScene, msIntoCue) => {
      setFrame({ sceneIndex, cueInScene, msIntoCue });
      await settle();
    };
    // Each scene is checked in its final, settled state: every item shown and every step revealed.
    window.__checkLectureLayout = async () => {
      const report = [];
      for (const [sceneIndex, scene] of lecture.scenes.entries()) {
        setFrame({ sceneIndex, cueInScene: scene.cues.length - 1, msIntoCue: SETTLED_MS });
        await settle();
        const stage = document.querySelector<HTMLElement>(".lecture-stage");
        const issues = stage ? inspectBoardLayout(stage) : ["stage not rendered"];
        if (issues.length) report.push({ scene: scene.title, issues });
      }
      return report;
    };
    void loadAllFonts().then(() => (window.__lectureReady = true));
  }, [lecture]);
  return <LectureStage lecture={lecture} {...frame} brand={brand} />;
}
