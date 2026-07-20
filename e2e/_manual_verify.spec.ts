import { test, expect } from '@playwright/test';

test('full flow: create profile, see level 1a landmark note, jump through levels', async ({ page }) => {
  await page.goto('/');
  // Profile picker should be showing
  await page.locator('input[placeholder]').first().fill('TestProfile');
  await page.getByRole('button', { name: 'Add' }).or(page.getByRole('button', { name: 'Agregar' })).click();

  await page.waitForSelector('#notation svg', { timeout: 15000 });
  const lesson1a = await page.locator('#lessonInfo').textContent();
  console.log('Level 1a lesson info:', lesson1a);
  expect(lesson1a).toMatch(/nota de referencia|landmark/);

  // Jump to level 11 and check it renders too
  await page.locator('#optionsToggle').click();
  await page.waitForSelector('#optionsPanel:not([hidden])', { timeout: 5000 });
  await page.locator('#levelJump').selectOption('11');
  await page.waitForTimeout(300);
  await page.waitForSelector('#notation svg', { timeout: 15000 });
  const lessonText = await page.locator('#lessonInfo').textContent();
  console.log('Level 11 lesson info:', lessonText);

  // Check console for errors
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.locator('#levelJump').selectOption('3');
  await page.waitForTimeout(300);
  await page.waitForSelector('#notation svg', { timeout: 15000 });
  expect(errors).toEqual([]);
});
