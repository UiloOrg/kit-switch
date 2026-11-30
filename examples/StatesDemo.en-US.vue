<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">On and off</h3>
      <div class="demo-row">
        <USwitch :model-value="true" label="On" />
        <span>On</span>
        <USwitch :model-value="false" label="Off" />
        <span>Off</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <div class="demo-row">
        <USwitch :model-value="true" disabled label="Disabled on" />
        <span>Disabled on</span>
        <USwitch :model-value="false" disabled label="Disabled off" />
        <span>Disabled off</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <div class="demo-row">
        <USwitch :model-value="true" readonly label="Readonly on" />
        <span>Readonly on</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <div class="demo-row">
        <USwitch :model-value="true" loading label="Loading on" />
        <span>Loading on</span>
        <USwitch :model-value="false" loading label="Loading off" />
        <span>Loading off</span>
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
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}
</style>
