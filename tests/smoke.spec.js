const { test, expect } = require('@playwright/test');

const PAGES = ['/', '/platform/', '/solutions/', '/impact/', '/company/', '/investors/', '/demo/'];

for (const p of PAGES) {
  test('loads ' + p + ' without errors or sideways scrolling', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    const res = await page.goto(p);
    expect(res.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeAttached();
    await expect(page.locator('main#main')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

for (const [p, name] of [['/demo/', 'demo'], ['/investors/', 'investor-deck']]) {
  test(name + ' form keeps values and shows an error when sending fails', async ({ page }) => {
    await page.route('**/', (route) => (route.request().method() === 'POST' ? route.fulfill({ status: 500, body: 'fail' }) : route.continue()));
    await page.goto(p);
    const form = page.locator(`form[name="${name}"]`);
    await form.locator('input[name="name"]').fill('Test Person');
    await form.locator('input[type="email"]').fill('test@example.com');
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toBeVisible();
    await expect(form.locator('input[name="name"]')).toHaveValue('Test Person');
    await expect(page.locator('main [role="status"]')).toHaveCount(0);
  });

  test(name + ' form shows thank-you only on success, and sends once', async ({ page }) => {
    let posts = 0;
    await page.route('**/', async (route) => {
      if (route.request().method() !== 'POST') return route.continue();
      posts += 1;
      await new Promise((r) => setTimeout(r, 600));
      return route.fulfill({ status: 200, body: 'ok' });
    });
    await page.goto(p);
    const form = page.locator(`form[name="${name}"]`);
    await form.locator('input[name="name"]').fill('Test Person');
    await form.locator('input[type="email"]').fill('test@example.com');
    const btn = form.locator('button[type="submit"]');
    await btn.click();
    await btn.click({ force: true }).catch(() => {});
    await btn.click({ force: true }).catch(() => {});
    await expect(page.locator('main [role="status"]')).toBeVisible();
    await expect(page.locator('main [role="status"]')).toBeFocused();
    expect(posts).toBe(1);
  });
}
