# USwitch Switch

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Immediate boolean switch with switch semantics.

- Category：Form
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-switch
```

Import styles：

```ts
import '@uilo/kit-switch/style.css';
```

## Usage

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
      <USwitch v-model="autoUpdate" label="Auto update" />
      <span>Auto update</span>
    </label>
    <label class="demo__row">
      <USwitch v-model="telemetry" label="Telemetry" size="sm" />
      <span>Send anonymous telemetry</span>
    </label>
    <label class="demo__row">
      <USwitch :model-value="true" disabled label="Disabled" />
      <span>Disabled state</span>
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

### Props

| Prop          | Type      | Default | Description                      |
| ------------- | --------- | ------- | -------------------------------- |
| `modelValue?` | `boolean` | `false` | Switch state.                    |
| `label?`      | `string`  | `—`     | Accessible name.                 |
| `size?`       | `'sm'     | 'md'    | 'lg'`                            | `'md'` | Switch size. |
| `onColor?`    | `string`  | `—`     | —                                |
| `offColor?`   | `string`  | `—`     | —                                |
| `disabled?`   | `boolean` | `false` | Whether interaction is disabled. |
| `id?`         | `string`  | `—`     | Native id.                       |

### Events

| Event               | Payload            | Description                      |
| ------------------- | ------------------ | -------------------------------- |
| `update:modelValue` | `[value: boolean]` | Emitted when the state changes.  |
| `change`            | `[value: boolean]` | State after the user toggles it. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Custom colors
