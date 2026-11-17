<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

import type { Emits, Props } from './switch.types';

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  label: '',
  disabled: false,
});
const emit = defineEmits<Emits>();

const size = useComponentSize(props, ['sm', 'md', 'lg']);

const toggle = (): void => {
  if (props.disabled) return;
  const next = !props.modelValue;
  emit('update:modelValue', next);
  emit('change', next);
};
</script>

<template>
  <button
    :id="id"
    type="button"
    role="switch"
    class="u-switch"
    :class="[`u-switch--${size}`, { 'is-checked': modelValue, 'is-disabled': disabled }]"
    :aria-checked="modelValue"
    v-bind="label ? { 'aria-label': label } : {}"
    :style="
      modelValue
        ? onColor
          ? { background: onColor }
          : undefined
        : offColor
          ? { background: offColor }
          : undefined
    "
    :disabled="disabled"
    @click="toggle"
  >
    <span class="u-switch__thumb" aria-hidden="true" />
  </button>
</template>

<style scoped>
.u-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: calc(var(--uilo-space-1) / 2);
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-neutral-300);
  cursor: pointer;
  transition: background-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-switch:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-switch.is-checked {
  background: var(--uilo-color-action-primary);
}

.u-switch.is-disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-switch--sm {
  width: 32px;
  height: 18px;
}

.u-switch--md {
  width: 40px;
  height: 22px;
}

.u-switch__thumb {
  display: block;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-white);
  box-shadow: var(--uilo-shadow-sm);
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-switch--sm .u-switch__thumb {
  width: 14px;
  height: 14px;
}

.u-switch--md .u-switch__thumb {
  width: 18px;
  height: 18px;
}

.u-switch--sm.is-checked .u-switch__thumb {
  transform: translateX(14px);
}

.u-switch--md.is-checked .u-switch__thumb {
  transform: translateX(18px);
}
</style>
