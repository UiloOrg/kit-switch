<script lang="ts">
/** 开关属性。 */
export interface Props {
  /**
   * 开关状态；传入时受控。
   * @en Switch state; controlled when provided.
   */
  modelValue?: boolean;
  /**
   * 非受控时的初始状态。
   * @default false
   * @en Initial state when uncontrolled.
   */
  defaultChecked?: boolean;
  /**
   * 可访问名称；无可见标签时使用。
   * @en Accessible name used when there is no visible label.
   */
  label?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 开关尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 开启态背景；仅接受 `--uilo-*` token 变量。
   * @en On-state background; accept only `--uilo-*` token variables.
   */
  onColor?: string;
  /**
   * 关闭态背景；仅接受 `--uilo-*` token 变量。
   * @en Off-state background; accept only `--uilo-*` token variables.
   */
  offColor?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读；可聚焦但不可切换。
   * @default false
   * @en Whether readonly; focusable but not toggleable.
   */
  readonly?: boolean;
  /**
   * 是否处于加载中；阻止切换并标记 aria-busy。
   * @default false
   * @en Whether loading; blocks toggling and marks aria-busy.
   */
  loading?: boolean;
  /**
   * 切换前钩子；返回 false 或 reject 时取消切换。
   * @en Hook before toggling; returning false or rejecting cancels the change.
   */
  beforeChange?: () => boolean | Promise<boolean>;
  /**
   * 表单字段名。
   * @en Form field name.
   */
  name?: string;
  /**
   * 开启时提交的表单值。
   * @default 'on'
   * @en Form value submitted when on.
   */
  value?: string;
  /**
   * 是否必填。
   * @default false
   * @en Whether required.
   */
  required?: boolean;
  /**
   * 原生 id。
   * @en Native id.
   */
  id?: string;
}

/** 开关事件。 */
export interface Emits {
  /** 状态变化。 */
  'update:modelValue': [value: boolean];
  /** 用户切换后的状态。 */
  change: [value: boolean];
}

/** 开关实例。 */
export interface Expose {
  /** 根元素。 */
  root: HTMLElement | null;
  /** 隐藏的表单输入元素。 */
  input: HTMLInputElement | null;
  /** 聚焦。 */
  focus: () => void;
  /** 失焦。 */
  blur: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, ref } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultChecked: false,
  label: '',
  ariaLabelledby: '',
  onColor: '',
  offColor: '',
  disabled: false,
  readonly: false,
  loading: false,
  beforeChange: undefined,
  name: '',
  value: 'on',
  required: false,
  id: undefined,
});
const emit = defineEmits<Emits>();
const props = useComponentProps('USwitch', rawProps);
defineOptions({ inheritAttrs: false });

const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'USwitch');
const root = ref<HTMLButtonElement>();
const input = ref<HTMLInputElement>();
const innerChecked = ref(props.defaultChecked);
const pending = ref(false);
const checked = computed(() =>
  props.modelValue === undefined ? innerChecked.value : props.modelValue,
);
const busy = computed(() => props.loading || pending.value);
const switchStyle = computed(() => ({
  '--u-switch-on-color': props.onColor || undefined,
  '--u-switch-off-color': props.offColor || undefined,
}));

const toggle = async (): Promise<void> => {
  if (props.disabled || props.readonly || busy.value) return;
  const next = !checked.value;
  if (props.beforeChange) {
    pending.value = true;
    try {
      if (!(await props.beforeChange())) return;
    } catch {
      return;
    } finally {
      pending.value = false;
    }
  }
  if (props.modelValue === undefined) innerChecked.value = next;
  emit('update:modelValue', next);
  emit('change', next);
};

const focus = (): void => root.value?.focus();
const blur = (): void => root.value?.blur();

defineExpose({ root, input, focus, blur });
</script>

<template>
  <button
    v-bind="$attrs"
    :id="id"
    ref="root"
    type="button"
    role="switch"
    class="u-switch"
    :class="[
      `u-switch--${resolvedSize}`,
      {
        'is-checked': checked,
        'is-disabled': disabled,
        'is-readonly': readonly,
        'is-loading': busy,
      },
    ]"
    :style="switchStyle"
    :aria-checked="checked"
    :aria-label="label || undefined"
    :aria-labelledby="ariaLabelledby || undefined"
    :aria-readonly="readonly ? 'true' : undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-disabled="disabled || busy ? 'true' : undefined"
    :aria-busy="busy ? 'true' : undefined"
    :disabled="disabled"
    @click="toggle"
  >
    <span class="u-switch__thumb" aria-hidden="true">
      <span v-if="busy" class="u-switch__spinner" />
    </span>
  </button>
  <input
    ref="input"
    class="u-switch__input"
    type="checkbox"
    :name="name || undefined"
    :value="value"
    :checked="checked"
    :disabled="disabled"
    :required="required"
    tabindex="-1"
    aria-hidden="true"
  />
</template>

<style scoped>
.u-switch {
  --u-switch-on: var(--u-switch-on-color, var(--uilo-color-action-primary));
  --u-switch-off: var(--u-switch-off-color, var(--uilo-color-border-input));

  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  padding: calc(var(--uilo-space-1) / 2);
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: var(--u-switch-off);
  cursor: pointer;
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    filter var(--uilo-duration-fast) var(--uilo-ease-out);
}

/* 触屏扩展点击热区，视觉尺寸保持不变 */
.u-switch::after {
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, var(--uilo-control-height-touch-min));
  height: max(100%, var(--uilo-control-height-touch-min));
  transform: translate(-50%, -50%);
  content: '';
}

.u-switch:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-switch:not(.is-disabled, .is-readonly, .is-loading):hover {
  filter: brightness(0.96);
}

.u-switch:not(.is-disabled, .is-readonly, .is-loading):active {
  filter: brightness(0.92);
}

.u-switch.is-checked {
  background: var(--u-switch-on);
}

.u-switch.is-disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.u-switch.is-readonly {
  cursor: default;
}

.u-switch.is-loading {
  cursor: wait;
}

.u-switch--sm {
  width: var(--uilo-size-32);
  height: var(--uilo-size-18);
}

.u-switch--md {
  width: var(--uilo-size-40);
  height: var(--uilo-size-22);
}

.u-switch--lg {
  width: var(--uilo-size-48);
  height: var(--uilo-size-26);
}

.u-switch__thumb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: var(--uilo-radius-full);

  /* 滑块固定白色，保证在开关轨道与深色主题上都清晰 */
  background: var(--uilo-color-white);
  box-shadow: var(--uilo-shadow-sm);
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-switch--sm .u-switch__thumb {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-switch--md .u-switch__thumb {
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
}

.u-switch--lg .u-switch__thumb {
  width: var(--uilo-size-22);
  height: var(--uilo-size-22);
}

.u-switch--sm.is-checked .u-switch__thumb {
  transform: translateX(var(--uilo-size-14));
}

.u-switch--md.is-checked .u-switch__thumb {
  transform: translateX(var(--uilo-size-18));
}

.u-switch--lg.is-checked .u-switch__thumb {
  transform: translateX(var(--uilo-size-22));
}

.u-switch__spinner {
  box-sizing: border-box;
  width: var(--uilo-space-2);
  height: var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-action-primary);
  border-right-color: transparent;
  border-bottom-color: transparent;
  border-radius: var(--uilo-radius-full);
  animation: u-switch-spin calc(var(--uilo-duration-fast) * 4) linear infinite;
}

.u-switch__input {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  pointer-events: none;
  clip-path: inset(50%);
}

@keyframes u-switch-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
