import type { Module } from "vuex";
import type { GameStatus, Horse, RaceRound, RoundResult } from "@/app/types";
import { buildHorsePool, pickHorseList, buildSchedule } from "@/app/factories";
import { createRng } from "@/app/random";
import { simulateRound } from "@/app/raceEngine";
import { ANIMATION_MS } from "@/app/constants";


function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export type GameState = {
  status: GameStatus;
  seed: number;

  horsePool: Horse[]; // 20
  rounds: RaceRound[]; // 6

  activeRoundIndex: number; // -1 none
  results: RoundResult[];   // sequential

  isPaused: boolean;
};

function initialState(): GameState {
  return {
    status: "idle",
    seed: Date.now(),

    horsePool: [],
    rounds: [],

    activeRoundIndex: -1,
    results: [],

    isPaused: false,
  };
}

export const game: Module<GameState, any> = {
  namespaced: true,

  state: (): GameState => initialState(),

  getters: {
    canGenerate(s): boolean {
      // running sırasında generate yok
      return s.status !== "running";
    },

    canReset(s): boolean {
      return s.status !== "running";
    },

    startButtonLabel(s): string {
      if (s.status === "running") return s.isPaused ? "Resume" : "Pause";
      return "Start";
    },

    canStartToggle(s): boolean {
      return (s.status === "generated" && s.rounds.length === 6) || s.status === "running";
    },

    poolCount(s): number {
      return s.horsePool.length;
    },

    activeRound(s): RaceRound | null {
      if (s.activeRoundIndex < 0) return null;
      return s.rounds[s.activeRoundIndex] ?? null;
    },
  },

  mutations: {
    SET_STATUS(state, status: GameStatus) {
      state.status = status;
    },
    SET_SEED(state, seed: number) {
      state.seed = seed;
    },
    SET_POOL(state, pool: Horse[]) {
      state.horsePool = pool;
    },

    SET_ROUNDS(state, rounds: RaceRound[]) {
      state.rounds = rounds;
    },
    SET_ACTIVE_ROUND_INDEX(state, idx: number) {
      state.activeRoundIndex = idx;
    },
    CLEAR_RESULTS(state) {
      state.results = [];
    },
    SET_PAUSED(state, v: boolean) {
      state.isPaused = v;
    },

    APPEND_RESULT(state, result: RoundResult) {
      state.results.push(result);
    },
    SET_ROUND_RESULT(state, payload: { index: number; result: RoundResult }) {
      const round = state.rounds[payload.index];
      if (!round) return;
      round.result = payload.result;
    },

    RESET_STATE(state) {
      Object.assign(state, initialState());
    },

  },

  actions: {
    generate({ state, commit }) {

      if (state.status === "running") return;

      const seed = Date.now();
      commit("SET_SEED", seed);

      const pool = buildHorsePool(seed);
      commit("SET_POOL", pool);

      //schedule her round pool’dan 10 seçer
      const rounds = buildSchedule(seed, pool);
      commit("SET_ROUNDS", rounds);

      if (pool.length !== 20) {
        console.warn("Horse pool must be 20, got:", pool.length);
      }

      for (const r of rounds) {
        if (r.lineup.length !== 10) {
          console.warn("Lineup must be 10, got:", r.lineup.length, "round:", r.spec.round);
        }
      }

      commit("SET_ACTIVE_ROUND_INDEX", -1);
      commit("CLEAR_RESULTS");

      commit("SET_PAUSED", false);
      commit("SET_STATUS", "generated");
    },

    toggleStartPause({ state, commit, dispatch }) {
      if (state.status === "running") {
        commit("SET_PAUSED", !state.isPaused);
        return;
      }

      if (state.status === "generated") {
        commit("SET_PAUSED", false);
        return dispatch("start");
      }
    },

    async start({ state, commit, dispatch }) {
      if (state.status !== "generated") return;
      if (state.rounds.length !== 6) return;

      commit("SET_STATUS", "running");
      commit("SET_PAUSED", false);

      try {
        for (let i = 0; i < state.rounds.length; i++) {
          commit("SET_ACTIVE_ROUND_INDEX", i);
          await dispatch("runSingleRound", { index: i });
        }

        commit("SET_ACTIVE_ROUND_INDEX", -1);
        commit("SET_STATUS", "finished");
      } catch (err) {
        console.error("start() failed at round:", state.activeRoundIndex, err);

        commit("SET_ACTIVE_ROUND_INDEX", -1);
        commit("SET_STATUS", "generated");
      }
    },

    async runSingleRound({ state, commit }, payload: { index: number }) {
      const round = state.rounds[payload.index];// kaçıncı round
      if (!round) return; // round yoksa

      const rng = createRng(state.seed + 1000 + payload.index);
      //atların süreleri, sıralama kim birinci,ikinci
      const raw = simulateRound(rng, round.spec.distance, round.lineup);

      //sonuç hangi rounda ait
      const result: RoundResult = {
        ...raw,
        round: round.spec.round,
      };


      /**
       “Store tarafında round süresini UI animasyonuyla senkron tutuyorum.
       Pause’da süre ilerlemiyor, resume’da kaldığı yerden devam ediyor.”
       **/

      const step = 50; // 50-100 arası iyi
      let elapsed = 0;

      while (elapsed < ANIMATION_MS) {
        // Pause: süre ilerlemesin
        while (state.isPaused) {
          await wait(step);
        }

        await wait(step);
        elapsed += step; // sadece pause değilken artar
      }

      commit("SET_ROUND_RESULT", { index: payload.index, result });
      commit("APPEND_RESULT", result);
    },

    reset({ state, commit }) {
      if (state.status === "running") return;
      commit("RESET_STATE");
    },

  }
};
