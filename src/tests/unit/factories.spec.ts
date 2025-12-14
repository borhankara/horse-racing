import { describe, it, expect } from "vitest";
import { buildHorsePool, buildSchedule, pickHorseList } from "@/app/factories";
import { TOTAL_HORSES, ROUND_SPECS } from "@/app/constants";

describe("factories", () => {
  it("buildHorsePool should create TOTAL_HORSES horses", () => {
    const pool = buildHorsePool(123);
    expect(pool).toHaveLength(TOTAL_HORSES);
  });

  it("buildSchedule should create rounds matching ROUND_SPECS", () => {
    const pool = buildHorsePool(1);
    const schedule = buildSchedule(10, pool);

    expect(schedule).toHaveLength(ROUND_SPECS.length);
    for (const r of schedule) {
      expect(r.lineup).toHaveLength(10);
    }
  });

  it("pickHorseList should return deterministic subset with same seed", () => {
    const pool = buildHorsePool(7);
    const a = pickHorseList(100, pool);
    const b = pickHorseList(100, pool);
    expect(a).toEqual(b);
  });
});
