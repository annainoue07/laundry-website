import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { business } from '../src/data/business';
import { prices } from '../src/data/prices';

// Add every new page here.
const pages = [
  { path: '/', status: 200 },
  { path: '/services/', status: 200 },
  { path: '/missing-page', status: 404 },
];

for (const { path, status } of pages) {
  test(`${path} loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      // Chrome logs the expected 404 of the missing page itself as an error.
      const expected = status === 404 && message.location().url.endsWith(path);
      if (message.type() === 'error' && !expected) errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(status);
    await expect(page).toHaveTitle(/\S/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'sideways scrolling').toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} has working call and directions buttons`, async ({ page }) => {
    await page.goto(path);
    // Pages may repeat these links, and every copy must be right.
    for (const [name, href] of [
      [/call/i, business.phone.href],
      [/directions/i, business.directionsUrl],
    ] as const) {
      const links = page.getByRole('link', { name });
      const visibleWithoutScrolling = await links.evaluateAll((all) =>
        all.some((link) => {
          const { top, bottom } = link.getBoundingClientRect();
          return top >= 0 && bottom <= window.innerHeight;
        }),
      );
      expect(visibleWithoutScrolling, `${name} without scrolling`).toBe(true);
      for (const link of await links.all()) await expect(link).toHaveAttribute('href', href);
    }
  });
}

test('sample prices are labeled and hidden from search engines', async ({ page }) => {
  await page.goto('/services/');
  const notice = page.locator('#sample-notice');
  if (!prices.sample) return expect(notice).toHaveCount(0);
  await expect(notice).toBeVisible();
  await expect(page.getByText('Sample', { exact: true })).toHaveCount(4);
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  }
});

test('the home page and menu lead to the prices', async ({ page }) => {
  for (const name of [/see prices/i, /^(services and )?prices$/i]) {
    await page.goto('/');
    await page.getByRole('link', { name }).click();
    await expect(page).toHaveURL(/\/services\/$/);
  }
});
