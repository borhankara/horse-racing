import { HORSE_COLORS, TOTAL_HORSES, ROUND_SPECS } from "@/app/constants";
import type { Horse, RaceRound } from "@/app/types";
import { createRng, randomInt, shuffle } from "@/app/random";

export function buildHorsePool(seed: number): Horse[] {
  const rng = createRng(seed);

  return Array.from({ length: TOTAL_HORSES }, (_, i) => {
    const id = i + 1;
    return {
      id,
      name: `Horse ${id}`,
      color: HORSE_COLORS[i],
      condition: randomInt(rng, 1, 100), // 1..100
    };
  });
}

export function pickHorseList(seed: number, pool: Horse[]): Horse[] {
  const rng = createRng(seed + 1);

  // 1..20 arası random horse list
  const count = randomInt(rng, 1, pool.length);
  return shuffle(rng, pool).slice(0, count);
}

export function buildSchedule(seed: number, pool: Horse[]): RaceRound[] {
  // 6 round, her round 10 random horse
  return ROUND_SPECS.map((spec, idx) => {
    const rng = createRng(seed + 100 + idx);
    const lineup = shuffle(rng, pool).slice(0, 10);
    return { spec, lineup };
  });
}
