# USwitch Switch

English | [简体中文](https://github.com/UiloOrg/kit-switch/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Immediate boolean switch with switch semantics.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-switch](https://github.com/UiloOrg/kit-switch)
- Documentation：[uilo.dev/components/switch](https://uilo.dev/components/switch)

## Install

```bash
pnpm add @uilo/kit-switch
```

## Usage

```ts
import { USwitch } from '@uilo/kit-switch';
```

## Examples

### Basic usage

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
      <h3 class="demo-item__title">Basic switch</h3>
      <label class="demo__row">
        <USwitch v-model="autoUpdate" label="Auto update" />
        <span>Auto update</span>
      </label>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Small size</h3>
      <label class="demo__row">
        <USwitch v-model="telemetry" label="Telemetry" size="sm" />
        <span>Send anonymous telemetry</span>
      </label>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled state</h3>
      <label class="demo__row">
        <USwitch :model-value="true" disabled label="Disabled" />
        <span>Disabled state</span>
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

### Custom colors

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
    label="Notifications"
    on-color="var(--uilo-color-state-success)"
    off-color="var(--uilo-color-border-strong)"
  />
</template>
```

## API

### Props

| Prop          | Type                   | Default | Description                      |
| ------------- | ---------------------- | ------- | -------------------------------- |
| `modelValue?` | `boolean`              | `false` | Switch state.                    |
| `label?`      | `string`               | `—`     | Accessible name.                 |
| `size?`       | `'sm' \| 'md' \| 'lg'` | `'md'`  | Switch size.                     |
| `onColor?`    | `string`               | `—`     | —                                |
| `offColor?`   | `string`               | `—`     | —                                |
| `disabled?`   | `boolean`              | `false` | Whether interaction is disabled. |
| `id?`         | `string`               | `—`     | Native id.                       |

### Events

| Event               | Payload            | Description                      |
| ------------------- | ------------------ | -------------------------------- |
| `update:modelValue` | `[value: boolean]` | Emitted when the state changes.  |
| `change`            | `[value: boolean]` | State after the user toggles it. |
