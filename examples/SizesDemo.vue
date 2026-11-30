<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo-row">
    <div class="demo-item">
      <USwitch :model-value="true" size="sm" label="小尺寸" />
      <span>小尺寸</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="md" label="默认尺寸" />
      <span>默认尺寸</span>
    </div>
    <div class="demo-item">
      <USwitch :model-value="true" size="lg" label="大尺寸" />
      <span>大尺寸</span>
    </div>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
