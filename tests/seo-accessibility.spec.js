// tests/seo-accessibility.spec.js
// SEO Metadata + Semantic HTML + Accessibility Tests – NexusFlow AI

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

async function gotoPage(page) {
  await page.goto(BASE_URL);
  await page.waitForTimeout(1100);
}

// ─── SEO METADATA ────────────────────────────────────────────────────────────

test('[SEO] Page has a descriptive <title> tag', async ({ page }) => {
  await gotoPage(page);
  const title = await page.title();
  expect(title.length).toBeGreaterThan(10);
  expect(title).toContain('NexusFlow');
});

test('[SEO] Meta description exists and is meaningful', async ({ page }) => {
  await gotoPage(page);
  const desc = await page.locator('meta[name="description"]').getAttribute('content');
  expect(desc).toBeTruthy();
  expect(desc.length).toBeGreaterThan(50);
  expect(desc.length).toBeLessThan(160); // standard SEO limit
});

test('[SEO] Meta keywords exist', async ({ page }) => {
  await gotoPage(page);
  const keywords = await page.locator('meta[name="keywords"]').getAttribute('content');
  expect(keywords).toBeTruthy();
  expect(keywords.length).toBeGreaterThan(5);
});

test('[SEO] Open Graph title, description, and type are set', async ({ page }) => {
  await gotoPage(page);
  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
  const ogDesc  = await page.locator('meta[property="og:description"]').getAttribute('content');
  const ogType  = await page.locator('meta[property="og:type"]').getAttribute('content');
  expect(ogTitle).toBeTruthy();
  expect(ogDesc).toBeTruthy();
  expect(ogType).toBe('website');
});

test('[SEO] Twitter card meta tags are present', async ({ page }) => {
  await gotoPage(page);
  const twitterCard = await page.locator('meta[property="twitter:card"]').getAttribute('content');
  expect(twitterCard).toBe('summary_large_image');
  const twitterTitle = await page.locator('meta[property="twitter:title"]').getAttribute('content');
  expect(twitterTitle).toBeTruthy();
});

test('[SEO] Exactly one H1 tag exists on the page', async ({ page }) => {
  await gotoPage(page);
  const h1Count = await page.locator('h1').count();
  expect(h1Count).toBe(1);
});

test('[SEO] H1 comes before H2 in DOM order', async ({ page }) => {
  await gotoPage(page);
  const h1Pos = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const h2 = document.querySelector('h2');
    if (!h1 || !h2) return null;
    return h1.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING;
  });
  expect(h1Pos).toBeTruthy(); // h2 follows h1
});

test('[SEO] html lang attribute is set', async ({ page }) => {
  await gotoPage(page);
  const lang = await page.locator('html').getAttribute('lang');
  expect(lang).toBeTruthy();
  expect(lang).toMatch(/^[a-z]{2}/); // e.g. "en"
});

test('[SEO] viewport meta tag present', async ({ page }) => {
  await gotoPage(page);
  const viewport = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(viewport).toContain('width=device-width');
});

// ─── SEMANTIC HTML ────────────────────────────────────────────────────────────

test('[Semantic] <main> element wraps page content', async ({ page }) => {
  await gotoPage(page);
  const main = page.locator('main');
  await expect(main).toBeVisible();
  const count = await main.count();
  expect(count).toBe(1);
});

test('[Semantic] <nav> element exists', async ({ page }) => {
  await gotoPage(page);
  const nav = page.locator('nav');
  expect(await nav.count()).toBeGreaterThanOrEqual(1);
});

test('[Semantic] <footer> element exists', async ({ page }) => {
  await gotoPage(page);
  const footer = page.locator('footer');
  await expect(footer).toBeVisible();
});

test('[Semantic] Pricing section has aria-labelledby matching h2 id', async ({ page }) => {
  await gotoPage(page);
  const section = page.locator('#pricing');
  const labelledBy = await section.getAttribute('aria-labelledby');
  expect(labelledBy).toBe('pricing-title');
  const h2 = page.locator('#pricing-title');
  await expect(h2).toBeVisible();
});

test('[Semantic] Features section has aria-labelledby matching h2 id', async ({ page }) => {
  await gotoPage(page);
  const section = page.locator('#features');
  const labelledBy = await section.getAttribute('aria-labelledby');
  expect(labelledBy).toBe('features-title');
  const h2 = page.locator('#features-title');
  await expect(h2).toBeVisible();
});

// ─── ACCESSIBILITY BASICS ─────────────────────────────────────────────────────

test('[A11y] Accordion triggers have aria-expanded attribute', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  for (let i = 0; i < 6; i++) {
    const trigger = page.locator(`#accordion-trigger-${i}`);
    const ariaExpanded = await trigger.getAttribute('aria-expanded');
    expect(['true', 'false']).toContain(ariaExpanded);
  }
});

test('[A11y] Accordion triggers have aria-controls pointing to matching panel', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  for (let i = 0; i < 6; i++) {
    const trigger = page.locator(`#accordion-trigger-${i}`);
    const controls = await trigger.getAttribute('aria-controls');
    expect(controls).toBe(`accordion-content-${i}`);
    const panel = page.locator(`#accordion-content-${i}`);
    await expect(panel).toBeAttached();
  }
});

test('[A11y] Accordion panels have role=region and aria-labelledby', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  for (let i = 0; i < 6; i++) {
    const panel = page.locator(`#accordion-content-${i}`);
    await expect(panel).toHaveAttribute('role', 'region');
    const labelledBy = await panel.getAttribute('aria-labelledby');
    expect(labelledBy).toBe(`accordion-trigger-${i}`);
  }
});

test('[A11y] Currency select has an associated <label>', async ({ page }) => {
  await gotoPage(page);
  await page.locator('#pricing').scrollIntoViewIfNeeded();
  const select = page.locator('#currency-select');
  const id = await select.getAttribute('id');
  const label = page.locator(`label[for="${id}"]`);
  await expect(label).toBeAttached();
});

test('[A11y] Billing toggle buttons are keyboard-focusable', async ({ page }) => {
  await gotoPage(page);
  await page.locator('#pricing').scrollIntoViewIfNeeded();
  
  await page.locator('#billing-monthly-btn').focus();
  const focusedMonthly = await page.evaluate(() => document.activeElement?.id);
  expect(focusedMonthly).toBe('billing-monthly-btn');

  await page.locator('#billing-annual-btn').focus();
  const focusedAnnual = await page.evaluate(() => document.activeElement?.id);
  expect(focusedAnnual).toBe('billing-annual-btn');
});

test('[A11y] All images have alt attributes', async ({ page }) => {
  await gotoPage(page);
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    // alt can be empty string (decorative) but not null
    expect(alt).not.toBeNull();
  }
});
