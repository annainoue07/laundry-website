import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { answers } from '../src/data/answers';
import { business } from '../src/data/business';
import { prices } from '../src/data/prices';
import { en } from '../src/text/en';
import { es } from '../src/text/es';

const languages = [
  { lang: 'en', prefix: '', text: en },
  { lang: 'es', prefix: '/es', text: es },
];

// Add every new page here. Each one is tested in every language.
const translated = ['/', '/services/', '/contact/', '/faq/'];
const pages = [
  ...languages.flatMap(({ lang, prefix, text }) =>
    translated.map((path) => ({ path: prefix + path, status: 200, lang, text })),
  ),
  { path: '/missing-page', status: 404, lang: 'en', text: en },
];

for (const { path, status, lang, text } of pages) {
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
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('#draft-notice')).toHaveCount(text.common.draftNotice ? 1 : 0);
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
      [text.common.callShort, business.phone.href],
      [text.common.directions, business.directionsUrl],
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

// Made-up data must be labeled, and keeps the whole site out of search engines.
const sampleAnswers = Object.values(answers).filter(({ sample }) => sample).length;
const samples = [
  { path: '/services/', sample: prices.sample, labels: 4 },
  { path: '/contact/', sample: business.email.sample, labels: 1 },
  { path: '/faq/', sample: sampleAnswers > 0, labels: sampleAnswers },
];

for (const { prefix, text } of languages) {
  for (const { path, sample, labels } of samples) {
    test(`${prefix}${path} labels its sample data`, async ({ page }) => {
      await page.goto(prefix + path);
      await expect(page.locator('#sample-notice')).toHaveCount(sample ? 1 : 0);
      const tags = page.getByText(text.common.sample, { exact: true });
      await expect(tags).toHaveCount(sample ? labels : 0);
    });
  }
}

test('pages are hidden from search engines while samples or drafts remain', async ({ page }) => {
  const unfinished =
    samples.some(({ sample }) => sample) || languages.some(({ text }) => text.common.draftNotice);
  test.skip(!unfinished, 'no samples or drafts left');
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  }
});

test('the contact email is a link only when it is real', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page.getByText(business.email.address)).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(business.email.sample ? 0 : 1);
});

for (const { lang, prefix, text } of languages) {
  test(`the ${lang} home page and menu lead to the other pages`, async ({ page }) => {
    const { seePrices } = text.home;
    const { home, services, servicesShort, contact, contactShort, faq } = text.common;
    for (const [names, path] of [
      [[home], '/'],
      [[seePrices], '/services/'],
      [[services, servicesShort], '/services/'],
      [[contact, contactShort], '/contact/'],
      [[faq], '/faq/'],
    ] as const) {
      await page.goto(`${prefix}/`);
      const name = new RegExp(`^(${names.join('|')})$`);
      await page.getByRole('link', { name }).click();
      await expect(page).toHaveURL(prefix + path);
    }
  });
}

test('the language link opens the same page in the other language', async ({ page }) => {
  for (const path of translated) {
    await page.goto(path);
    await page.getByRole('link', { name: es.common.languageName }).click();
    await expect(page).toHaveURL(`/es${path}`);
    await page.getByRole('link', { name: en.common.languageName }).click();
    await expect(page).toHaveURL(path);
  }
  await page.goto('/missing-page');
  await page.getByRole('link', { name: es.common.languageName }).click();
  await expect(page).toHaveURL('/es/');
});

test('search engines get the business details, without sample data', async ({ page }) => {
  for (const { prefix } of languages) {
    await page.goto(`${prefix}/`);
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json ?? '');
    expect(data).toMatchObject({
      '@type': 'DryCleaningOrLaundry',
      name: business.name,
      telephone: business.phone.href.replace('tel:', ''),
      address: { streetAddress: business.street, postalCode: '91206' },
    });
    expect(data.openingHoursSpecification.dayOfWeek).toHaveLength(7);
    expect(data.email).toBe(business.email.sample ? undefined : business.email.address);
  }
});

test('shared links have a title, picture and both languages', async ({ page, request }) => {
  for (const { path, status } of pages) {
    await page.goto(path);
    const content = (name: string) =>
      page.locator(`meta[property="og:${name}"]`).getAttribute('content');
    expect(await content('title')).toBe(await page.title());
    const image = await request.get(new URL((await content('image')) ?? '').pathname);
    expect(image.headers()['content-type']).toBe('image/png');

    const found = status === 200;
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(found ? 1 : 0);
    for (const link of await page.locator('link[rel="alternate"]').all()) {
      const address = new URL((await link.getAttribute('href')) ?? '').pathname;
      expect((await request.get(address)).status()).toBe(200);
    }
    await expect(page.locator('link[rel="alternate"]')).toHaveCount(found ? 2 : 0);
  }
});
