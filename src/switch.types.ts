/** 开关属性。 */
export interface Props {
  /**
   * 开关状态。
   * @default false
   */
  modelValue?: boolean;
  /** 可访问名称。 */
  label?: string;
  /**
   * 开关尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /** 开启态背景；仅接受 `--uilo-*` token 变量。 */
  onColor?: string;
  /** 关闭态背景；仅接受 `--uilo-*` token 变量。 */
  offColor?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /** 原生 id。 */
  id?: string;
}

/** 开关事件。 */
export interface Emits {
  /** 状态变化。 */
  'update:modelValue': [value: boolean];
  /** 用户切换后的状态。 */
  change: [value: boolean];
}
