# USwitch 开关

[English](https://github.com/UiloOrg/kit-switch/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

即时生效的布尔开关，具备 switch 无障碍语义。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-switch](https://github.com/UiloOrg/kit-switch)
- 文档：[uilo.dev/zh-CN/components/switch](https://uilo.dev/zh-CN/components/switch)

## 安装

```bash
pnpm add @uilo/kit-switch
```

## 使用

```ts
import { USwitch } from '@uilo/kit-switch';
```

## 示例

### 基础用法

```vue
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
```

### 自定义颜色

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { USwitch } from '@uilo/kit-switch';

const enabled = ref(true);
</script>

<template>
  <USwitch
    id="notify"
    v-model="enabled"
    label="通知"
    on-color="var(--uilo-color-state-success)"
    off-color="var(--uilo-color-border-strong)"
  />
</template>
```

## API

### 属性

| 属性          | 类型                   | 默认值  | 说明                                       |
| ------------- | ---------------------- | ------- | ------------------------------------------ |
| `modelValue?` | `boolean`              | `false` | 开关状态。                                 |
| `label?`      | `string`               | `—`     | 可访问名称。                               |
| `size?`       | `'sm' \| 'md' \| 'lg'` | `'md'`  | 开关尺寸。                                 |
| `onColor?`    | `string`               | `—`     | 开启态背景；仅接受 `--uilo-*` token 变量。 |
| `offColor?`   | `string`               | `—`     | 关闭态背景；仅接受 `--uilo-*` token 变量。 |
| `disabled?`   | `boolean`              | `false` | 是否禁用。                                 |
| `id?`         | `string`               | `—`     | 原生 id。                                  |

### 事件

| 事件                | 参数               | 说明               |
| ------------------- | ------------------ | ------------------ |
| `update:modelValue` | `[value: boolean]` | 状态变化。         |
| `change`            | `[value: boolean]` | 用户切换后的状态。 |
