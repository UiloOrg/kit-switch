<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const value = ref(false);
const cancelled = ref(false);

const allow = async (): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return true;
};

const cancel = (): boolean => false;
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Async confirmation</h3>
      <div class="demo-row">
        <USwitch v-model="value" label="Async toggle" :before-change="allow" />
        <span>Waits 600ms before toggling</span>
      </div>
      <p class="demo-value">Current state: {{ value ? 'On' : 'Off' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Cancelled toggle</h3>
      <div class="demo-row">
        <USwitch v-model="cancelled" label="Cancelled toggle" :before-change="cancel" />
        <span>Stays unchanged when beforeChange returns false</span>
      </div>
      <p class="demo-value">Current state: {{ cancelled ? 'On' : 'Off' }}</p>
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
