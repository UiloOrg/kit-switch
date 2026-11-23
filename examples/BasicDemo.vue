<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const autoUpdate = ref(true);
const telemetry = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">基础开关</h3>
      <label class="demo__row">
        <USwitch v-model="autoUpdate" label="自动更新" />
        <span>自动更新</span>
      </label>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">小尺寸</h3>
      <label class="demo__row">
        <USwitch v-model="telemetry" label="遥测" size="sm" />
        <span>发送匿名遥测</span>
      </label>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <label class="demo__row">
        <USwitch :model-value="true" disabled label="禁用" />
        <span>禁用状态</span>
      </label>
    </section>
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

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
