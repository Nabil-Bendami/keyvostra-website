import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("keyvostra-welcome-seen", "1");
    localStorage.setItem("keyvostra-language", "en");
  });
});

const facingBack = (card) => card.locator(".expertise-card-inner").evaluate((el) => {
  const transform = getComputedStyle(el).transform;
  return transform !== "none" && new DOMMatrixReadOnly(transform).m11 < -0.99;
});

const centerCard = (card) => card.evaluate((el) => {
  const { top, height } = el.getBoundingClientRect();
  window.scrollBy({ top: top + (height - window.innerHeight) / 2, behavior: "instant" });
});

test("desktop cards reveal descriptions on hover and keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const services = page.locator("#expertises");
  const cards = services.getByRole("link");
  await expect(cards).toHaveCount(6);
  const invest = cards.first();
  await expect(invest).toHaveAccessibleName("Keyvostra Invest");
  await expect(invest).toHaveAccessibleDescription(
    "Cross-border investment advisory, feasibility studies, and structured business planning bridging European and African opportunities.",
  );
  await centerCard(invest);
  expect(await facingBack(invest)).toBe(false);
  await invest.hover();
  await expect.poll(() => facingBack(invest)).toBe(true);
  await cards.nth(1).hover();
  await expect.poll(() => facingBack(invest)).toBe(false);
  await expect.poll(() => facingBack(cards.nth(1))).toBe(true);

  await page.mouse.move(1, 1);
  await page.keyboard.press("Tab");
  await invest.focus();
  await expect.poll(() => facingBack(invest)).toBe(true);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/invest$/);
});

test.describe("touch cards", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });

  test("scrolling flips only the card closest to center in either direction", async ({ page }) => {
    await page.goto("/");
    const services = page.locator("#expertises");
    const cards = services.getByRole("link");
    const active = services.locator('[data-active="true"]');
    await expect(cards).toHaveCount(6);
    await expect(active).toHaveCount(0);

    let previous;
    for (const index of [0, 1, 2, 3, 4, 5, 4, 5]) {
      const card = cards.nth(index);
      await centerCard(card);
      await expect(active).toHaveCount(1);
      await expect(card).toHaveAttribute("data-active", "true");
      await expect.poll(() => facingBack(card)).toBe(true);
      if (previous) await expect.poll(() => facingBack(previous)).toBe(false);
      previous = card;
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(previous.locator(".expertise-card-inner")).toHaveCSS("transition-duration", "0s");
    await previous.tap();
    await expect(page).toHaveURL(/\/community#youth$/);
    await expect(page.locator("#youth h2")).toBeInViewport();
  });
});
