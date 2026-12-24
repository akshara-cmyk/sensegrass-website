const { test, expect } = require('@playwright/test');

const PAGES = ['/', '/platform/', '/solutions/', '/company/', '/investors/', '/demo/', '/blog/'];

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
    await page.route('**/api/consult-form', (route) => route.fulfill({ status: 500, body: '{}' }));
    await page.goto(p);
    const form = page.locator(`form[name="${name}"]`);
    await form.locator('input[name="name"]').fill('Test Person');
    await form.locator('input[type="email"]').fill('test@example.com');
    await form.locator('input[name="organisation"], input[name="firm"]').fill('Test Org');
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toBeVisible();
    await expect(form.locator('input[name="name"]')).toHaveValue('Test Person');
    await expect(page.locator('main [role="status"]')).toHaveCount(0);
  });

  test(name + ' form shows thank-you only on success, and sends once', async ({ page }) => {
    let posts = 0;
    let sent = null;
    await page.route('**/api/consult-form', async (route) => {
      posts += 1;
      sent = route.request().postDataJSON();
      await new Promise((r) => setTimeout(r, 600));
      return route.fulfill({ status: 201, contentType: 'application/json', body: '{"success":true}' });
    });
    await page.goto(p);
    const form = page.locator(`form[name="${name}"]`);
    await form.locator('input[name="name"]').fill('Test Person');
    await form.locator('input[type="email"]').fill('test@example.com');
    await form.locator('input[name="organisation"], input[name="firm"]').fill('Test Org');
    const btn = form.locator('button[type="submit"]');
    await btn.click();
    await btn.click({ force: true }).catch(() => {});
    await btn.click({ force: true }).catch(() => {});
    await expect(page.locator('main [role="status"]')).toBeVisible();
    await expect(page.locator('main [role="status"]')).toBeFocused();
    expect(posts).toBe(1);
    expect(sent.form).toBe(name);
    expect(sent.email).toBe('test@example.com');
  });

  test(name + ' form shows the server\'s message when the same email already sent one today', async ({ page }) => {
    await page.route('**/api/consult-form', (route) => route.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ success: false, error: 'Please wait 24 hours before submitting again.' }) }));
    await page.goto(p);
    const form = page.locator(`form[name="${name}"]`);
    await form.locator('input[name="name"]').fill('Test Person');
    await form.locator('input[type="email"]').fill('test@example.com');
    await form.locator('input[name="organisation"], input[name="firm"]').fill('Test Org');
    await form.locator('button[type="submit"]').click();
    await expect(form.getByRole('alert')).toContainText('24 hours');
  });
}

test.describe('Footer newsletter (saved like version 1)', () => {
  test('subscribes and sends the email with source website_footer', async ({ page }) => {
    let sent = null;
    await page.route('**/api/subscribe-email', async (route) => {
      sent = JSON.parse(route.request().postData());
      await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ success: true }) });
    });
    await page.goto('/');
    const box = page.locator('footer .sg-news');
    await box.getByLabel('Your email address').fill('reader@example.org');
    await box.getByRole('button', { name: 'Subscribe' }).click();
    await expect(box.locator('.sg-news-msg')).toHaveText('Successfully subscribed to our newsletter!');
    expect(sent).toMatchObject({ email: 'reader@example.org', source: 'website_footer' });
  });

  test('already subscribed and unavailable are explained', async ({ page }) => {
    let status = 409;
    await page.route('**/api/subscribe-email', (route) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify({ success: false, error: 'x' }) }));
    await page.goto('/blog/');
    const box = page.locator('footer .sg-news');
    await box.getByLabel('Your email address').fill('reader@example.org');
    await box.getByRole('button', { name: 'Subscribe' }).click();
    await expect(box.locator('.sg-news-msg')).toContainText('already subscribed');
    status = 503;
    await box.getByRole('button', { name: 'Subscribe' }).click();
    await expect(box.locator('.sg-news-msg')).toContainText('isn’t available right now');
  });
});
