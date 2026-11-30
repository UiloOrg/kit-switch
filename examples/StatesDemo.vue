<script setup lang="ts">
import { USwitch } from '@uilo/kit-switch';
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">开启与关闭</h3>
      <div class="demo-row">
        <USwitch :model-value="true" label="开启" />
        <span>开启</span>
        <USwitch :model-value="false" label="关闭" />
        <span>关闭</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用</h3>
      <div class="demo-row">
        <USwitch :model-value="true" disabled label="禁用开启" />
        <span>禁用开启</span>
        <USwitch :model-value="false" disabled label="禁用关闭" />
        <span>禁用关闭</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <div class="demo-row">
        <USwitch :model-value="true" readonly label="只读开启" />
        <span>只读开启</span>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载中</h3>
      <div class="demo-row">
        <USwitch :model-value="true" loading label="加载中开启" />
        <span>加载中开启</span>
        <USwitch :model-value="false" loading label="加载中关闭" />
        <span>加载中关闭</span>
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
