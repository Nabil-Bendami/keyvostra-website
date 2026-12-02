import { test, expect } from '@playwright/test';

for (const lang of ['fr', 'en', 'ar']) {
  test(`updated positioning and inquiry in ${lang}`, async ({ page }) => {
    await page.addInitScript((language) => {
      localStorage.setItem('keyvostra-welcome-seen', '1');
      localStorage.setItem('keyvostra-language', language);
    }, lang);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('#hero-title')).toContainText('Keyvostra Group');
    await expect(page.locator('.cinematic-description')).toContainText('Safeguard Square');
    await expect(page.locator('.home-pillar')).toHaveCount(4);
    await expect(page.locator('.footer-disclaimer')).toBeVisible();
    const form = page.locator('.contact-section form');
    await expect(form.locator('[name=city]')).toBeVisible();
    await expect(form.locator('[name=service] option')).toHaveCount(11);
    await form.locator('[name=service]').selectOption('uk-inquiry');
    await expect(form.locator('[name=service]')).toHaveValue('uk-inquiry');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
