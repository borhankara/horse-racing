<template>
    <card title="Rounds Board">
      <div v-if="isEmpty" class="empty">{{ emptyText }}</div>

      <div v-else class="rounds">
        <div v-for="r in rounds" :key="r.spec.round" class="round">
          <div class="head">
            <div class="headLeft">
              <strong class="roundTitle">Round {{ r.spec.round }}</strong>
              <span class="distance">{{ r.spec.distance }}m</span>
            </div>
            <span class="count">{{ r.lineup.length }} horses</span>
          </div>
          <list-table
              :columns="columns"
              :rows="toRows(r)"
              :rowKey="(row) => row.horseId"
          >
            <template #cell-horse="{ row }">
              <span class="colorDot" :style="{ backgroundColor: row.color }" aria-hidden="true"></span>
              <span class="horseName">{{ row.name }}</span>
              <span class="cond">{{ row.condition }}</span>
            </template>
          </list-table>
        </div>
      </div>
    </card>
</template>

<script setup lang="ts">
  import { computed } from "vue";
  import { useStore } from "vuex";
  import Card from "@/components/Card.vue";
  import ListTable, { TableColumn } from "@/components/ListTable.vue";

  import type { RaceRound } from "@/app/types";

  const store = useStore();
  const rounds = computed<RaceRound[]>(() => store.state.game.rounds);
  const isEmpty = computed(() => rounds.value.length === 0);
  const status = computed(() => store.state.game.status);
  const emptyText = computed(() => (status.value === "idle" ? "Generate ile üret." : "Henüz program yok."));

  function toRows(r: RaceRound) {
    return r.lineup.map((h, idx) => ({
      pos: idx + 1,
      horseId: h.id,
      color: h.color,
      name: h.name,
    }));
  }
  const columns: TableColumn[] = [
    { key: "pos", label: "Pos", width: "56px", cellClass: "cell--pos" },
    { key: "horse", label: "Horse" }
  ];

</script>

<style scoped>
  .rounds {
    display:flex;
    flex-direction:column;
    gap:12px;
  }

  .head {
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom: 10px;
  }

  .headLeft {display:flex; align-items:baseline; gap:10px; }

  .roundTitle { font-size: 16px; }
  .distance { opacity: .8; }
  .count { opacity: .75; font-size: 12px; }

  .colorDot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: 0 0 10px;
  }

  .horseName {
    flex: 1;
    font-weight: 600;
  }
</style>
