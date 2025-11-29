const { test, expect } = require('@playwright/test');

test.describe('Pruebas de localización', () => {

  test('Debe cambiar a Español', async ({ page }) => {
    await page.goto('/public/index.html');
    await page.selectOption('#lang', 'es');
    await expect(page.locator('#title')).toHaveText('Aplicación Multilingüe');
    await page.screenshot({ path: 'tests/screenshots/spanish.png' });
  });

  test('Debe cambiar a Inglés', async ({ page }) => {
    await page.goto('/public/index.html');
    await page.selectOption('#lang', 'en');
    await expect(page.locator('#title')).toHaveText('Multilingual Application');
    await page.screenshot({ path: 'tests/screenshots/english.png' });
  });

  test('Debe cambiar a Árabe', async ({ page }) => {
    await page.goto('/public/index.html');
    await page.selectOption('#lang', 'ar');
    await expect(page.locator('#title')).toHaveText('تطبيق متعدد اللغات');
    await page.screenshot({ path: 'tests/screenshots/arabic.png' });
  });

});
