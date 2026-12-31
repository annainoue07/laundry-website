import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { business } from '../src/data/business';

// Add every new page here.
const pages = ['/'];

for (const path of pages) {
  test(`${path} loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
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
    await expect(page.getByRole('link', { name: /call/i })).toHaveAttribute(
      'href',
      business.phone.href,
    );
    await expect(page.getByRole('link', { name: /directions/i })).toHaveAttribute(
      'href',
      business.directionsUrl,
    );
  });
}
