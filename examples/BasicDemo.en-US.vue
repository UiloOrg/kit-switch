<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const autoUpdate = ref(true);
const telemetry = ref(false);
</script>

<template>
  <div class="demo">
    <label class="demo__row">
      <USwitch v-model="autoUpdate" label="Auto update" />
      <span>Auto update</span>
    </label>
    <label class="demo__row">
      <USwitch v-model="telemetry" label="Telemetry" size="sm" />
      <span>Send anonymous telemetry</span>
    </label>
    <label class="demo__row">
      <USwitch :model-value="true" disabled label="Disabled" />
      <span>Disabled state</span>
    </label>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo__row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
