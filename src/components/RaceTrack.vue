<template>
  <card title="Race Track">
    <!-- 1) Progress sadece running + aktif round varken görünür -->
    <div v-if="showProgress" class="progressWrap">
      <div class="progressBar">
        <div class="progressFill" :style="{ width: progressPercent }"></div>
      </div>
      <div class="progressText">
        Round {{ activeRound!.spec.round }} running… {{ progressPercent }}
      </div>
    </div>

    <!-- 2) Track: sadece activeRound varsa çizilir -->
    <div v-if="activeRound" class="track">
      <div class="finishLine" aria-hidden="true"></div>

      <div class="lanes">
        <div v-for="(h, idx) in activeRound.lineup" :key="h.id" class="lane">
          <div class="laneNo">{{ idx + 1 }}</div>
          <div class="laneBody">
            <div class="laneDash" aria-hidden="true"></div>
            <div class="movingHorse" :style="runnerStyle(h)">
              <span class="horseTooltip">
              <span class="dot" :style="{ background: h.color }"></span>
                {{ h.name }} ({{ h.condition }})
              </span>
              <span class="horseIcon">🐎</span>
            </div>
          </div>
        </div>
      </div>

      <div class="roundInfo">
        Round {{ activeRound.spec.round }} — {{ activeRound.spec.distance }}m
      </div>
    </div>

    <!-- 4) Empty: status’a göre mesaj -->
    <div v-else class="empty">{{ emptyMessage }}</div>
  </card>
</template>

<script setup lang="ts">
  import { computed, onBeforeUnmount, ref, watch } from "vue";
  import { useStore } from "vuex";
  import Card from "@/components/Card.vue";
  import type { Horse, RaceRound } from "@/app/types";
  import { ANIMATION_MS, RUNNER_ICON_PX, SPEED_BONUS_MAX } from "@/app/constants";

  /**
   * UI bileşeni; store’dan sadece "okur".
   * Track progress store state değildir (UI concern), burada tutulur.
   */
  const store = useStore();

  /** Store derived state (tek kaynak) */
  const status = computed(() => store.state.game.status);
  const isPaused = computed(() => store.state.game.isPaused);
  const activeIndex = computed(() => store.state.game.activeRoundIndex);

  /**
   * Getter typed:
   * - getter null dönebilir -> UI buna göre karar verir
   */
  const activeRound = computed<RaceRound | null>(() => {
    return store.getters["game/activeRound"] ?? null;
  });

  const progress = ref(0);
  let rafId = 0;
  let startTs = 0;
  let pausedAt = 0;

  const progressPercent = computed(() => `${Math.round(progress.value * 100)}%`);
  const showProgress = computed(() => status.value === "running" && !!activeRound.value);

  /**
   * Empty mesajlar
   */
  const emptyMessage = computed(() => {
    switch (status.value) {
      case "idle":
        return "Generate ile yarış programını oluştur.";
      case "generated":
        return "Start ile yarışları başlatabilirsin.";
      case "finished":
        return "Yarışlar tamamlandı. Yeni bir yarış için Generate'e bas.";
      default:
        return "";
    }
  });

  /**
   * Animasyon loop:
   * - requestAnimationFrame ile akar
   * - pause varsa zaman ilerlemez (freeze)
   * - yeni round başladığında resetlenir
   */
  function loop(ts: number) {
    // Pause: frame üretmeye devam ediyoruz ama progress artmıyor (freeze)
    if (isPaused.value) {
      if (!pausedAt) pausedAt = ts;
      rafId = requestAnimationFrame(loop);
      return;
    }
    // Pause bittiyse startTs'yi kaydır (pause süresi kadar)
    if (pausedAt) {
      startTs += ts - pausedAt; // elapsed içine pause girmesin
      pausedAt = 0;
    }
    if (!startTs) startTs = ts;
    const elapsed = ts - startTs;
    progress.value = Math.min(1, elapsed / ANIMATION_MS);

    if (progress.value < 1)
      rafId = requestAnimationFrame(loop);
  }

  function startAnimation() {
    cancelAnimationFrame(rafId);
    progress.value = 0;
    startTs = 0;
    pausedAt = 0;
    rafId = requestAnimationFrame(loop);
  }

  /**
   * Sadece activeIndex'i izlemek yetmez.
   * status "running"e geçerken animasyon tetiklenmeyebilir.
   * Bu yüzden ikisini birlikte izliyoruz.
   */
  watch([activeIndex, status], ([idx, st]) => {
    if (st === "running" && idx >= 0) startAnimation();
  });

  /**
   * Runner style:
   * - Horse objesi alır (signature net)
   * - Condition’a göre küçük hız farkı uygulanır
   * - left ile konumlanır => % parent’a göre hesaplanır, sona kadar gider
   */
  function runnerStyle(h: Horse) {
    const speedFactor = 1 + (h.condition / 100) * SPEED_BONUS_MAX;
    const x = Math.min(1, progress.value * speedFactor);

    return {
      left: `calc(${x * 100}% - ${RUNNER_ICON_PX}px)`,
    };
  }

  /** Cleanup */
  onBeforeUnmount(() => cancelAnimationFrame(rafId));

</script>

<style scoped>

  .empty { opacity: .7; }
  .progressWrap { margin-bottom: 12px; }
  .progressBar { height: 10px; border: 1px solid #444; border-radius: 4px; overflow: hidden; }
  .progressFill { height: 100%; background: #666; }
  .progressText { margin-top: 6px; font-size: 12px; opacity: .8; }
  .track { position: relative; padding: 8px 6px 14px; }
  .finishLine {
    position: absolute;
    top: 8px;
    bottom: 34px;
    right: 10px;
    width: 3px;
    background: #e74c3c;
    opacity: .9;
  }

  .lanes { display: flex; flex-direction: column; gap: 8px; }

  .lane { display: grid; grid-template-columns: 36px 1fr; gap: 8px; align-items: center; }

  .laneNo {
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #444;
    border-radius: 4px;
    font-size: 12px;
    opacity: .9;
  }

  .laneBody {
    position: relative;
    height: 28px;
    border: 1px solid #444;
    border-radius: 4px;
    overflow: hidden;
    background: rgba(255,255,255,0.02);
  }

  .laneDash {
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    border-top: 1px dashed rgba(0,0,0,0.35);
    opacity: .35;
  }

  .movingHorse {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    pointer-events: none;
  }

  .horseIcon {
    font-size: 20px;
    line-height: 1;
    transform: scaleX(-1);
  }

  .horseTooltip {
    font-size: 12px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid #444;
    border-radius: 6px;
    padding: 2px 6px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .roundInfo {
    margin-top: 10px;
    text-align: center;
    font-weight: 700;
    color: #e74c3c;
  }
</style>
