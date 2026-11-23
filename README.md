# USwitch 开关

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

即时生效的布尔开关，具备 switch 无障碍语义。

- 分类：表单
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-switch
```

按需引入样式：

```ts
import '@uilo/kit-switch/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性          | 类型      | 默认值  | 说明                                       |
| ------------- | --------- | ------- | ------------------------------------------ |
| `modelValue?` | `boolean` | `false` | 开关状态。                                 |
| `label?`      | `string`  | `—`     | 可访问名称。                               |
| `size?`       | `'sm'     | 'md'    | 'lg'`                                      | `'md'` | 开关尺寸。 |
| `onColor?`    | `string`  | `—`     | 开启态背景；仅接受 `--uilo-*` token 变量。 |
| `offColor?`   | `string`  | `—`     | 关闭态背景；仅接受 `--uilo-*` token 变量。 |
| `disabled?`   | `boolean` | `false` | 是否禁用。                                 |
| `id?`         | `string`  | `—`     | 原生 id。                                  |

### 事件

| 事件                | 参数               | 说明               |
| ------------------- | ------------------ | ------------------ |
| `update:modelValue` | `[value: boolean]` | 状态变化。         |
| `change`            | `[value: boolean]` | 用户切换后的状态。 |

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：FeaturesDemo
