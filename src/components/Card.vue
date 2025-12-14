<template>
  <div class="card">
    <header class="card-header">
      <h3 class="card-title">{{ title }}</h3>
    </header>

    <div class="card-body">
      <slot />
    </div>
</div>
</template>

<script setup lang="ts">

const props = defineProps<{
    title?: string;
}>();

</script>

<style scoped>
  .card {
      border-radius: 20px;
      border: 1px solid #efebe4;
      background: radial-gradient(74.99% 100% at 0% 25.01%, rgba(244, 72, 43, 0.03) 0%, rgba(244, 72, 43, 0) 75%), radial-gradient(114.73% 141.42% at 100% 100%, rgba(244, 72, 43, 0.03) 0%, rgba(244, 72, 43, 0) 75%), linear-gradient(0deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.45) 100%), rgba(239, 235, 228, 0.7);
      box-shadow: 0 1px 1px -0.5px rgba(38, 26, 40, 0.05), 0 0 0 1px rgba(38, 26, 40, 0.05);
      padding: 5px;
      height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .card-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: #261a28;
  }

  .card-body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }

</style>
