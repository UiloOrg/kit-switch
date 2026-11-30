<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled switch</h3>
      <div class="demo-row">
        <USwitch
          id="switch-basic"
          v-model="enabled"
          label="Auto update"
          name="auto-update"
          value="enabled"
          required
          @change="message = $event ? 'On' : 'Off'"
        />
        <span>Auto update</span>
      </div>
      <p class="demo-value">
        Current state: {{ enabled ? 'On' : 'Off' }}; {{ message || 'not toggled yet' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled initial state</h3>
      <div class="demo-row">
        <USwitch :default-checked="true" label="Preselected with defaultChecked" />
        <span>Initially on with defaultChecked</span>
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

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
