<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
const message = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">受控开关</h3>
      <div class="demo-row">
        <USwitch
          id="switch-basic"
          v-model="enabled"
          label="自动更新"
          name="auto-update"
          value="enabled"
          required
          @change="message = $event ? '已开启' : '已关闭'"
        />
        <span>自动更新</span>
      </div>
      <p class="demo-value">
        当前状态：{{ enabled ? '开启' : '关闭' }}；{{ message || '尚未切换' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控初始状态</h3>
      <div class="demo-row">
        <USwitch :default-checked="true" label="使用 defaultChecked" />
        <span>使用 defaultChecked 初始开启</span>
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
