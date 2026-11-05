import { describe, expect, it } from "vitest";
import { authoredChapters } from "./index";
import { validateChapter } from "./validate";

describe("authored content", () => {
  for (const chapter of authoredChapters) {
    it(`${chapter.subject}/${chapter.slug} passes every automated check`, () => {
      expect(validateChapter(chapter)).toEqual([]);
    });
  }
});
