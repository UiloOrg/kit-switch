import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import USwitch from '../src/USwitch.vue';

describe('USwitch', () => {
  it('点击切换并暴露 switch 语义', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: false, label: '自动更新' } });
    expect(wrapper.attributes('role')).toBe('switch');
    expect(wrapper.attributes('aria-checked')).toBe('false');
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
  });

  it('禁用时忽略点击', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: false, disabled: true } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });
});
