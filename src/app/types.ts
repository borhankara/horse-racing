export type GameStatus = "idle" | "generated" | "running" | "finished";

export type Horse = {
  id: number;
  name: string;
  color: string;      // unique
  condition: number;  // 1..100
};

export type RoundSpec = { round: number; distance: number };

export type HorseFinish = { horseId: number; timeMs: number };

export type RoundResult = {
  round: number;
  distance: number;
  ranking: HorseFinish[]; // timeMs asc
};

export type RaceRound = {
  spec: RoundSpec;
  lineup: Horse[];
  result?: RoundResult;
};
