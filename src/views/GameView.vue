<template>
  <div class="page">
    <div class="top-bar">
      <header class="text-center">
        <h2 class="fc-primary">Software Developer Assessment Project</h2>
      </header>

      <div class="controls">
        <button @click="onGenerate" :disabled="!canGenerate">Generate</button>

        <button @click="onStartToggle" :disabled="!canStartToggle">{{ startLabel }}</button>

        <button @click="onReset" :disabled="!canReset">Reset</button>
      </div>
    </div>

    <div class="content">
      <HorseList />
      <RaceTrack />
      <SchedulePanel />
      <ResultsPanel />
    </div>
  </div>
</template>

<script setup lang="ts">

import { computed } from "vue";
import { useStore } from "vuex";

import HorseList from "@/components/HorseList.vue";
import SchedulePanel from "@/components/SchedulePanel.vue";
import RaceTrack from "@/components/RaceTrack.vue";
import ResultsPanel from "@/components/ResultsPanel.vue";

const store = useStore();

const status = computed(() => store.state.game.status);
const canGenerate = computed(() => store.getters["game/canGenerate"]);
const canReset = computed(() => store.getters["game/canReset"]);
const startLabel = computed(() => store.getters["game/startButtonLabel"]);
const canStartToggle = computed(() => store.getters["game/canStartToggle"]);

function onGenerate() {
  store.dispatch("game/generate");
}

function onReset() {
  store.dispatch("game/reset");
}

function onStartToggle() {
  store.dispatch("game/toggleStartPause");
}

</script>

<style scoped>

  .page {
    height: 100vh;
    display: grid;
    grid-template-rows: auto 1fr;
    overflow: hidden;
  }

  .top-bar {
    padding: 12px 16px;
    border-bottom: 1px solid #444;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .controls {
    display: flex;
    gap: 8px;
    justify-content: center;
  }

  .content {
    display: grid;
    grid-template-columns: 1fr 4fr 1fr 1fr;
    gap: 12px;

    padding: 12px;
    min-height: 0;
  }
  .content > * {
    min-height: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  button { color: #ffff; }
  button:disabled { opacity:.5; cursor:not-allowed; }

</style>
