import { describe, expect, it } from "vitest";
import { monthIndex, monthLabel, runLength, span } from "./timelineData";

describe("timeline dates", () => {
  it("reads a month, and nothing else", () => {
    expect(monthIndex("Mar 2026")).toBe(2026 * 12 + 2);
    expect(monthIndex("Present")).toBeNull();
    expect(monthIndex("March 2026")).toBeNull();
  });

  it("takes a range or a single month", () => {
    expect(span("Jun 2026 - Sep 2026")).toEqual([2026 * 12 + 5, 2026 * 12 + 8]);
    expect(span("Mar 2026 - Present")).toEqual([2026 * 12 + 2, null]);
    expect(span("Apr 2025")).toEqual([2025 * 12 + 3, 2025 * 12 + 3]);
  });

  it("counts a current role in months, this month included", () => {
    expect(runLength("Mar 2026 - Present", new Date(2026, 11, 21))).toBe("10 months");
    expect(runLength("Dec 2026 - Present", new Date(2026, 11, 1))).toBe("1 month");
    expect(monthLabel(new Date(2026, 11, 21))).toBe("Dec 2026");
  });
});
