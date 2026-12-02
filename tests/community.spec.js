import { test, expect } from '@playwright/test';

for (const language of ['fr', 'en', 'ar']) {
  for (const width of [390, 1440]) {
    test(`community inquiry ${language} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript((lang) => { localStorage.setItem('keyvostra-welcome-seen', '1'); localStorage.setItem('keyvostra-language', lang); }, language);
      await page.goto('/community');
      await expect(page.locator('html')).toHaveAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
      await expect(page.locator('h1')).toBeVisible();
      const form = page.locator('#application form');
      await expect(form).toHaveAttribute('action', 'https://formsubmit.co/contact@keyvostra.com');
      await expect(form.locator('input:invalid, select:invalid, textarea:invalid')).toHaveCount(7);
      await form.locator('[name=name]').fill('Test Person');
      await form.locator('[name=age]').fill('23');
      await form.locator('[name=background]').fill('Carpentry');
      await form.locator('[name=city]').fill('Casablanca');
      await form.locator('[name=phone]').fill('abcdef');
      expect(await form.locator('[name=phone]').evaluate((input) => input.validity.patternMismatch)).toBe(true);
      await form.locator('[name=phone]').fill('+212 600 000 000');
      await form.locator('[name=interest]').selectOption('trade-training');
      await form.locator('[name=summary]').fill('I would like to learn practical skills.');
      await expect(form.locator('input:invalid, select:invalid, textarea:invalid')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    });
  }
}
