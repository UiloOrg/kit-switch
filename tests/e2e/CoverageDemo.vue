<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const value = ref(false);
const attempts = ref(0);
let rejectPending: ((reason?: unknown) => void) | null = null;

const beforeChange = (): Promise<boolean> => {
  attempts.value += 1;
  return new Promise<boolean>((_resolve, reject) => {
    rejectPending = reject;
  });
};

const rejectChange = (): void => {
  rejectPending?.(new Error('beforeChange rejected'));
  rejectPending = null;
};
</script>

<template>
  <section id="coverage-switch">
    <USwitch v-model="value" label="拒绝切换" :before-change="beforeChange" />
    <button id="coverage-switch-reject" type="button" @click="rejectChange">拒绝异步切换</button>
    <p id="coverage-switch-value">当前：{{ value ? '开启' : '关闭' }}</p>
    <p id="coverage-switch-attempts">尝试：{{ attempts }}</p>
  </section>
</template>
