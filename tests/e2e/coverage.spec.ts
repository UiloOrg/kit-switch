import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('switch：beforeChange 拒绝时保持原状态并结束加载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-switch');
  const toggle = scope.locator('.u-switch');
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-before-toggle', {
    selector: '#coverage-switch .u-switch',
    kind: 'before',
  });

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-busy', 'true');
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(scope.locator('#coverage-switch-attempts')).toHaveText('尝试：1');
  await captureStep(page, testInfo, '02-pending', {
    selector: '#coverage-switch .u-switch',
  });

  await scope.locator('#coverage-switch-reject').click();
  await expect(toggle).not.toHaveAttribute('aria-busy', 'true');
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await expect(scope.locator('#coverage-switch-value')).toHaveText('当前：关闭');
  await captureStep(page, testInfo, '03-after-reject', {
    selector: '#coverage-switch .u-switch',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
