// Articles keep version 1's layout: sections of text beside pictures with captions, and About the author.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const S3 = /farmos-prod\.s3\.ap-south-1\.amazonaws\.com|farm-os\.s3/;
const PNG = fs.readFileSync(path.join(__dirname, '..', 'public', 'images', 'farm', 'sm', 'drill.webp'));

test('admin-panel article shows its pictures, captions and author when the image storage answers', async ({ page }) => {
  await page.route(S3, (route) => route.fulfill({ status: 200, contentType: 'image/webp', body: PNG }));
  await page.goto('/blog/sensegrass-blog-sep-2026/');
  await expect(page.locator('.bl-sec')).toHaveCount(5);
  await expect(page.locator('.bl-sec-h')).toHaveCount(5);
  await expect(page.locator('.bl-banner-t')).toContainText('Hotter');
  await expect(page.locator('.bl-fig img')).toHaveCount(5);
  await expect(page.locator('.bl-fig figcaption').first()).toContainText('Lindsey');
  await expect(page.locator('.bl-author')).toContainText('About the author');
  await expect(page.locator('.bl-author-img')).toBeVisible();
  await expect(page.locator('.bl-author-li')).toHaveAttribute('href', /linkedin\.com/);
});

test('admin-panel article stays readable when the image storage is down', async ({ page }) => {
  await page.route(S3, (route) => route.fulfill({ status: 403, body: 'denied' }));
  await page.goto('/blog/sensegrass-blog-sep-2026/');
  await expect(page.locator('.bl-sec')).toHaveCount(5);
  for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 900); await page.waitForTimeout(120); } // pictures load as they come into view
  // Section 1 has a replacement picture (content/blog-images.json), shown only while the original fails.
  await expect(page.locator('.bl-fig')).toHaveCount(1);
  await expect(page.locator('.bl-fig figcaption')).toContainText('NOAA Climate.gov');
  await expect(page.locator('.bl-author-ph')).toBeVisible();
  await expect(page.locator('.bl-author')).toContainText('Hayden');
});

test('version 1 built-in article keeps its pictures beside the text', async ({ page }) => {
  await page.goto('/blog/sensegrass-blog-august-2025/');
  await expect(page.locator('.bl-sec')).toHaveCount(5);
  await expect(page.locator('.bl-fig img')).toHaveCount(5);
  await expect(page.locator('.bl-author-img')).toBeVisible();
});

test('PDF post (2026 Recap) shows its pages with Open and Download buttons', async ({ page }) => {
  await page.goto('/blog/sensegrass-2026-recap/');
  await expect(page.locator('h1')).toContainText('2026 Recap');
  await expect(page.locator('.bl-doc-page img')).toHaveCount(3);
  await expect(page.getByRole('link', { name: /Download PDF/ })).toHaveAttribute('href', /SG%202026%20Recap\.pdf$/);
  await expect(page.locator('.bl-sec')).toHaveCount(0);
});
