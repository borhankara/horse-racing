<template>
  <div class="table">
    <div class="row row--head">
      <div
          v-for="col in columns"
          :key="col.key"
          class="cell"
          :class="col.cellClass"
          :style="col.width ? { width: col.width, flex: `0 0 ${col.width}` } : undefined"
      >
        {{ col.label }}
      </div>
    </div>

    <div
        v-for="(row, rowIndex) in rows"
        :key="rowKey ? rowKey(row, rowIndex) : rowIndex"
        class="row"
        :class="rowClass ? rowClass(row, rowIndex) : undefined"
    >
      <div
          v-for="col in columns"
          :key="col.key"
          class="cell"
          :class="col.cellClass"
          :style="col.width ? { width: col.width, flex: `0 0 ${col.width}` } : undefined"
      >
        <slot :name="`cell-${col.key}`" :row="row" :rowIndex="rowIndex">
          {{ (row as any)[col.key] }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  export type TableColumn = {
    key: string;
    label: string;
    width?: string;
    cellClass?: string;
  };

  const props = defineProps<{
    columns: TableColumn[];
    rows: any[];
    rowKey?: (row: any, index: number) => string | number;
    rowClass?: (row: any, index: number) => string | Record<string, boolean> | undefined;
  }>();

</script>

<style scoped>

  .table {
    border: 1px solid #444;
    border-radius: 10px;
    overflow: hidden;
  }

  .row {
    display: flex;
    border-top: 1px solid #444;
  }
  .podium {
    background: rgba(46, 204, 113, 0.10);
  }

  .row--head {
    border-top: none;
    background: rgba(255, 255, 255, 0.04);
    font-size: 12px;
    opacity: 0.85;
    font-weight: 600;
  }

  .cell {
    padding: 5px 7px;
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1 1 auto;
    min-width: 50px;
  }

  .cell--pos {
    justify-content: center;
    border-right: 1px solid #444;
    font-variant-numeric: tabular-nums;
  }

  .cell--time {
    justify-content: flex-end;
    border-left: 1px solid #444;
    font-variant-numeric: tabular-nums;
    opacity: 0.9;
  }

</style>
