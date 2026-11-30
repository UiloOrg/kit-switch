import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import USwitch from '../src/USwitch.vue';

describe('USwitch', () => {
  it('点击切换并暴露 switch 语义', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: false, label: '自动更新' } });
    const button = wrapper.find('button');
    expect(button.attributes('role')).toBe('switch');
    expect(button.attributes('aria-checked')).toBe('false');
    expect(button.attributes('aria-label')).toBe('自动更新');

    await button.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
    expect(wrapper.emitted('change')?.[0]).toEqual([true]);
  });

  it('非受控 defaultChecked 与内部状态', async () => {
    const wrapper = mount(USwitch, { props: { defaultChecked: true, label: '通知' } });
    const button = wrapper.find('button');
    expect(button.classes()).toContain('is-checked');

    await button.trigger('click');
    expect(button.classes()).not.toContain('is-checked');
    expect(button.attributes('aria-checked')).toBe('false');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false]);
    expect(wrapper.find('input').element.checked).toBe(false);
  });

  it('禁用时忽略点击', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: false, disabled: true } });
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('只读时忽略点击但保持可聚焦', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: true, readonly: true } });
    const button = wrapper.find('button');
    await button.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect(button.attributes('aria-readonly')).toBe('true');
    expect(button.attributes('disabled')).toBeUndefined();
  });

  it('加载中阻止切换并标记 aria-busy', async () => {
    const wrapper = mount(USwitch, { props: { modelValue: false, loading: true } });
    const button = wrapper.find('button');
    expect(button.attributes('aria-busy')).toBe('true');
    expect(button.attributes('aria-disabled')).toBe('true');
    expect(wrapper.find('.u-switch__spinner').exists()).toBe(true);

    await button.trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
  });

  it('异步 beforeChange 通过后切换，等待期间显示 busy', async () => {
    let resolve!: (allowed: boolean) => void;
    const gate = new Promise<boolean>((done) => {
      resolve = done;
    });
    const wrapper = mount(USwitch, {
      props: { modelValue: false, beforeChange: () => gate },
    });
    const button = wrapper.find('button');
    await button.trigger('click');
    expect(button.attributes('aria-busy')).toBe('true');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();

    resolve(true);
    await flushPromises();
    expect(button.attributes('aria-busy')).toBeUndefined();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true]);
  });

  it('beforeChange 返回 false 或 reject 时取消', async () => {
    const cancelled = mount(USwitch, {
      props: { modelValue: false, beforeChange: () => false },
    });
    await cancelled.find('button').trigger('click');
    await flushPromises();
    expect(cancelled.emitted('update:modelValue')).toBeUndefined();

    const rejected = mount(USwitch, {
      props: { modelValue: false, beforeChange: () => Promise.reject(new Error('no')) },
    });
    await rejected.find('button').trigger('click');
    await flushPromises();
    expect(rejected.emitted('update:modelValue')).toBeUndefined();
  });

  it('支持 lg 尺寸、token 颜色与表单属性', () => {
    const wrapper = mount(USwitch, {
      props: {
        modelValue: true,
        size: 'lg',
        onColor: 'var(--uilo-color-state-success)',
        name: 'notifications',
        value: 'enabled',
        required: true,
      },
    });
    const button = wrapper.find('button');
    expect(button.classes()).toContain('u-switch--lg');
    expect(button.attributes('style')).toContain('--uilo-color-state-success');
    expect(button.attributes('aria-required')).toBe('true');

    const input = wrapper.find('input');
    expect(input.attributes('name')).toBe('notifications');
    expect(input.attributes('value')).toBe('enabled');
    expect(input.attributes('required')).toBeDefined();
    expect(input.element.checked).toBe(true);
  });

  it('支持外部标签与透传 class', () => {
    const wrapper = mount(USwitch, {
      props: { modelValue: false, ariaLabelledby: 'switch-label' },
      attrs: { class: 'custom-switch' },
    });
    const button = wrapper.find('button');
    expect(button.attributes('aria-labelledby')).toBe('switch-label');
    expect(button.classes()).toContain('custom-switch');
  });

  it('暴露 focus 与 blur', () => {
    const wrapper = mount(USwitch, { props: { modelValue: false }, attachTo: document.body });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void };
    vm.focus();
    expect(document.activeElement).toBe(wrapper.find('button').element);
    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.find('button').element);
    wrapper.unmount();
  });
});
