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
      <h3 class="demo-item__title">异步确认</h3>
      <div class="demo-row">
        <USwitch v-model="value" label="异步切换" :before-change="allow" />
        <span>点击后等待 600ms 再切换</span>
      </div>
      <p class="demo-value">当前状态：{{ value ? '开启' : '关闭' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">取消切换</h3>
      <div class="demo-row">
        <USwitch v-model="cancelled" label="取消切换" :before-change="cancel" />
        <span>beforeChange 返回 false 时保持原状态</span>
      </div>
      <p class="demo-value">当前状态：{{ cancelled ? '开启' : '关闭' }}</p>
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
