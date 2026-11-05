import { describe, expect, it } from "vitest";
import syllabus from "@content/syllabus/jee-syllabus.json";
import { splitOfficialText } from "./index";

describe("splitOfficialText", () => {
  it("splits the wording per exam", () => {
    expect(splitOfficialText("JEE Main: Elastic behaviour | JEE Advanced: Hooke's law, Young's modulus")).toEqual({
      jee_main: "Elastic behaviour",
      jee_advanced: "Hooke's law, Young's modulus",
    });
  });

  it("keeps the wording of topics the syllabus implies rather than names", () => {
    expect(splitOfficialText("JEE Main: equilibrium of concurrent forces | JEE Advanced (implied by): Newton's laws of motion")).toEqual({
      jee_main: "equilibrium of concurrent forces",
      jee_advanced: "(implied by) Newton's laws of motion",
    });
  });

  it("gives every exam of every syllabus topic its wording", () => {
    const missing = syllabus.subjects.flatMap((s) =>
      s.units.flatMap((u) =>
        u.chapters.flatMap((c) =>
          c.topics.flatMap((t) => {
            const wording = splitOfficialText(t.officialText);
            return (t.exams as ("jee_main" | "jee_advanced")[]).filter((e) => !wording[e]).map((e) => `${c.slug}/${t.slug} ${e}`);
          }),
        ),
      ),
    );
    expect(missing).toEqual([]);
  });
});
