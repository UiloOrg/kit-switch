<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const autoUpdate = ref(true);
const telemetry = ref(false);
</script>

<template>
  <div class="demo">
    <label class="demo__row">
      <USwitch v-model="autoUpdate" label="自动更新" />
      <span>自动更新</span>
    </label>
    <label class="demo__row">
      <USwitch v-model="telemetry" label="遥测" size="sm" />
      <span>发送匿名遥测</span>
    </label>
    <label class="demo__row">
      <USwitch :model-value="true" disabled label="禁用" />
      <span>禁用状态</span>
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
