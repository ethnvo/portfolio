import { describe, expect, it } from "vitest";
import { at, spans, timelineData, type timeline } from "./timelineData";

const one = (runs: timeline["runs"]): timeline[] => [
  { ...timelineData[0], id: "x", runs },
];

describe("timeline months", () => {
  it("keeps a finished run as it is", () => {
    expect(spans(one([{ year: 2025, lane: "work", from: 5, to: 8 }]), new Date(2026, 11, 21))).toEqual([
      { id: "x", lane: "work", year: 2025, from: 5, to: 8 },
    ]);
  });

  it("runs a current role to this month, one span a year", () => {
    const run = one([{ year: 2026, lane: "building", from: 2, to: "now" }]);
    expect(spans(run, new Date(2026, 11, 21))).toEqual([
      { id: "x", lane: "building", year: 2026, from: 2, to: 11 },
    ]);
    expect(spans(run, new Date(2027, 1, 3))).toEqual([
      { id: "x", lane: "building", year: 2026, from: 2, to: 11 },
      { id: "x", lane: "building", year: 2027, from: 0, to: 1 },
    ]);
  });

  it("never puts two things in the same square", () => {
    const seen = new Map<string, string>();
    for (const s of spans(timelineData, new Date(2026, 11, 21))) {
      for (let m = s.from; m <= s.to; m++) {
        const key = `${s.lane} ${at(s.year, m)}`;
        expect(seen.get(key), `${s.id} and ${seen.get(key)} at ${key}`).toBeUndefined();
        seen.set(key, s.id);
      }
    }
  });
});
