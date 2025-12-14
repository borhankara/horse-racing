import type { Horse, RoundResult } from "./types";

/**
 * - yarış hesabı
 */
export function simulateRound(
  rng: () => number,
  distance: number,
  lineup: Horse[]
): RoundResult {
  const finishes = lineup.map((h) => {
    const base = 14.0; // m/s
    const conditionFactor = (h.condition / 100) * 3.0; // 0..3
    const jitter = (rng() - 0.5) * 0.6; // -0.3..+0.3
    const speed = Math.max(10, base + conditionFactor + jitter);

    const timeSec = distance / speed;
    const timeMs = Math.round(timeSec * 1000);

    return { horseId: h.id, timeMs };
  });

  finishes.sort((a, b) => a.timeMs - b.timeMs);

  return {
    round: 0, // store dolduracak
    distance,
    ranking: finishes,
  };
}
