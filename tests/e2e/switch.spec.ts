import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const switchByLabel = (scope: Locator, label: string): Locator =>
  scope.locator(`.u-switch[aria-label="${label}"]`);

test('switch：切换、状态、尺寸、颜色与异步确认', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const autoUpdate = switchByLabel(basic, '自动更新');
  await expect(autoUpdate).toHaveAttribute('aria-checked', 'true');
  await autoUpdate.click();
  await expect(autoUpdate).toHaveAttribute('aria-checked', 'false');
  await expect(basic.locator('.demo-value')).toContainText('当前状态：关闭');
  await expect(basic.locator('.demo-value')).toContainText('已关闭');
  await expect(basic.locator('input[name="auto-update"]')).not.toBeChecked();

  const uncontrolled = switchByLabel(basic, '使用 defaultChecked');
  await expect(uncontrolled).toHaveAttribute('aria-checked', 'true');
  await uncontrolled.click();
  await expect(uncontrolled).toHaveAttribute('aria-checked', 'false');
  await captureStep(page, testInfo, '02-basic');

  const states = page.locator('#states');
  const disabled = switchByLabel(states, '禁用关闭');
  await disabled.click({ force: true });
  await expect(disabled).toHaveAttribute('aria-checked', 'false');
  const readonly = switchByLabel(states, '只读开启');
  await readonly.click();
  await expect(readonly).toHaveAttribute('aria-checked', 'true');
  const loading = switchByLabel(states, '加载中关闭');
  await expect(loading).toHaveAttribute('aria-busy', 'true');
  await expect(loading.locator('.u-switch__spinner')).toBeVisible();
  await loading.click({ force: true });
  await expect(loading).toHaveAttribute('aria-checked', 'false');
  await captureStep(page, testInfo, '03-states');

  const sizes = page.locator('#sizes');
  const widths = await sizes
    .locator('.u-switch')
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).width));
  expect(widths).toEqual(['32px', '40px', '48px']);
  await captureStep(page, testInfo, '04-sizes');

  const features = page.locator('#features');
  const colored = switchByLabel(features, '通知');
  await expect(colored).toHaveAttribute(
    'style',
    /--u-switch-on-color:\s*var\(--uilo-color-state-success\)/,
  );
  await expect(page.getByRole('switch', { name: '接收产品更新' })).toBeVisible();
  await captureStep(page, testInfo, '05-features');

  const asyncDemo = page.locator('#async');
  const asyncSwitch = switchByLabel(asyncDemo, '异步切换');
  await asyncSwitch.click();
  await expect(asyncSwitch).toHaveAttribute('aria-busy', 'true');
  await expect(asyncSwitch).toHaveAttribute('aria-checked', 'true', { timeout: 5_000 });
  await expect(asyncSwitch).not.toHaveAttribute('aria-busy', 'true');
  const cancelled = switchByLabel(asyncDemo, '取消切换');
  await cancelled.click();
  await expect(cancelled).toHaveAttribute('aria-checked', 'false');
  await captureStep(page, testInfo, '06-async');

  expect(errors).toEqual([]);
});
