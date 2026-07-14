import { test, expect } from '@playwright/test';

test('test calculate', async ({ page }) => {
  await page.goto('https://www.calculator.net/bmi-calculator.html');
  await page.getByRole('link', { name: 'Other Units' }).click();
  await page.locator('#ucframe iframe').contentFrame().getByRole('link', { name: 'Area' }).click();
  await page.locator('#ucframe iframe').contentFrame().getByRole('link', { name: 'Temperature' }).click();
  await page.locator('#ucframe iframe').contentFrame().getByRole('link', { name: 'Length' }).click();
  await page.locator('#ucframe iframe').contentFrame().getByRole('link', { name: 'Length' }).click();
  await page.locator('#cage').click();
  await page.locator('#cage').click();
  await page.locator('#cage').dblclick();
  await page.locator('#cage').fill('21');
  await page.locator('#cheightmeter').dblclick();
  await page.locator('#cheightmeter').fill('173');
  await page.locator('#ckg').dblclick();
  await page.locator('#ckg').fill('60');
  await page.getByRole('button', { name: 'Calculate' }).click();
  await page.getByText('BMI = 20', { exact: true }).click();
});