import { describe, it, expect } from "vitest";
import { buildCriterionPrompt, SUGGESTION_RULES } from "./prompt";
import { AIPACK_RUBRIC } from "./rubric";

describe("SUGGESTION_RULES (no direct student AI use)", () => {
  it("forbids suggesting that students use AI themselves", () => {
    expect(SUGGESTION_RULES).toMatch(/ห้ามเสนอให้ผู้เรียนใช้ AI/);
  });

  it("keeps AI use for teacher-side preparation only", () => {
    expect(SUGGESTION_RULES).toMatch(/ให้ "ครู" เป็นผู้ใช้ตอนเตรียมสื่อ/);
  });

  it("does not change how the level is scored", () => {
    expect(SUGGESTION_RULES).toMatch(/การให้ "level" ยังยึดตามเกณฑ์ระดับ/);
  });

  it.each(AIPACK_RUBRIC.map((c) => [c.code, c] as const))(
    "is included in the %s criterion prompt",
    (_code, criterion) => {
      const prompt = buildCriterionPrompt("แผนตัวอย่าง", criterion);
      expect(prompt).toContain(SUGGESTION_RULES);
    }
  );
});
