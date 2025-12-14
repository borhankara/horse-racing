<template>
    <card title="Result">
        <div v-if="isEmpty" class="empty">Henüz sonuç yok.</div>
        <div v-else class="results">
            <div v-for="result in results" :key="result.round" class="result">
                <div class="head">
                    <div class="headLeft">
                        <strong class="roundTitle">Round {{ result.round }}</strong>
                        <span class="distance">{{ result.distance }}m</span>
                    </div>
                </div>
                <list-table
                    :columns="columns"
                    :rows="toRows(result)"
                    :rowKey="(row) => row.horseId"
                    :rowClass="(row) => (row._index < 3 ? 'podium' : undefined)"
                >
                  <template #cell-horse="{ row }">
                    <span class="horseName">{{ nameById[row.horseId] ?? `Horse ${row.horseId}` }}</span>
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
  import type { Horse, RoundResult } from "@/app/types";

  const store = useStore();
  const results = computed<RoundResult[]>(() => store.state.game.results);
  const pool = computed<Horse[]>(() => store.state.game.horsePool);
  const isEmpty = computed(() => results.value.length === 0);

  /**
   * - isim : UI render sırasında tekrar tekrar find() yapmamak için
   */
  const nameById = computed<Record<number, string>>(() => {
    const map: Record<number, string> = {};
    for (const h of pool.value) map[h.id] = h.name;
    return map;
  });

  function toRows(result: RoundResult) {
    return result.ranking.map((f, index) => ({
      pos: index + 1,
      horseId: f.horseId,
      time: `${f.timeMs}ms`,
      _index: index,
    }));
  }
  const columns: TableColumn[] = [
    { key: "pos", label: "Pos", width: "56px", cellClass: "cell--pos" },
    { key: "horse", label: "Horse" },
    { key: "time", label: "Time", width: "110px", cellClass: "cell--time" },
  ];

</script>

<style scoped>

  .results {
    display:flex;
    flex-direction:column;
    gap:12px;
  }
  .horseName { font-size:12px; font-weight: 500; }
  .result { margin-bottom: 15px}
  .head {
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom: 10px;
  }

  .headLeft {display:flex; align-items:baseline; gap:10px; }

  .roundTitle { font-size: 16px; }
  .distance { opacity: .8; }
</style>
