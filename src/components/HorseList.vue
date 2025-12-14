<template>
    <card :title="title">
      <div v-if="isEmpty" class="empty">{{emptyText}}</div>

      <list-table
          v-else
          :columns="columns"
          :rows="rows"
          :rowKey="(row) => row.id"
      >
        <template #cell-name="{ row }">
          <span class="colorDot" :style="{ background: row.color }" aria-hidden="true"></span>
          <span class="horseName">{{ row.name }}</span>
        </template>

        <template #cell-condition="{ row }">
          <span class="cond">{{ row.condition }}</span>
        </template>
      </list-table>

   </card>

</template>

<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "vuex";
import Card from "@/components/Card.vue";
import ListTable, { TableColumn } from "@/components/ListTable.vue";

import type { Horse } from "@/app/types";
const store = useStore();

const horses = computed<Horse[]>(() => store.state.game.horsePool);
const count = computed(() => horses.value.length);


const isEmpty = computed(() => count.value === 0);
const title = computed(() => `Horse List (${count.value})`);
const status = computed(() => store.state.game.status);

const emptyText = computed(() => {
  if (status.value === "idle") return "Generate ile at listesini oluştur.";
  return "Henüz at yok.";
});

const columns: TableColumn[] = [
  { key: "name", label: "Horse" },
  { key: "condition", label: "Condition",width: "56px", cellClass: "cell--time" }
];

const rows = computed(() =>
    horses.value.map((h) => ({
      id: h.id,
      color: h.color,
      name: h.name,
      condition: h.condition
    }))
);

</script>

<style scoped>
  .colorDot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    display: inline-block;
  }
  .horseName { font-weight: 600; }
  .cond { font-variant-numeric: tabular-nums; opacity: .9; }
</style>
