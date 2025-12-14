import { describe, it, expect } from "vitest";
import { buildHorsePool, buildSchedule } from "@/app/factories";
import { ROUND_SPECS } from "@/app/constants";

describe("schedule", () => {
  it("buildSchedule creates 6 rounds with correct distances and 10 horses each", () => {
    const seed = 1;
    const pool = buildHorsePool(seed);
    const rounds = buildSchedule(seed, pool);

    expect(rounds).toHaveLength(6);

    rounds.forEach((r, idx) => {
      expect(r.spec.round).toBe(ROUND_SPECS[idx].round);
      expect(r.spec.distance).toBe(ROUND_SPECS[idx].distance);

      expect(r.lineup).toHaveLength(10);
      // unique 10 horse
      expect(new Set(r.lineup.map((h) => h.id)).size).toBe(10);
    });
  });
});
