<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const colored = ref(true);
const labelled = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom colors</h3>
      <USwitch
        v-model="colored"
        label="Notifications"
        on-color="var(--uilo-color-state-success)"
        off-color="var(--uilo-color-border-strong)"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">External label</h3>
      <div class="demo-row">
        <span id="switch-external-label">Receive product updates</span>
        <USwitch v-model="labelled" aria-labelledby="switch-external-label" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-row {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
