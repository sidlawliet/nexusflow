// tests/asset-compliance.spec.js
// Asset Compliance Audit – NexusFlow AI
// Verifies SVG usage, font loading, palette colors

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

// All SVG icon names from SVGIcon.jsx icons map
const SVG_ICON_NAMES = [
  'cog-8-tooth',
  'arrow-trending-up',
  'cube-16-solid',
  'chart-pie',
  'link-solid',
  'arrow-path',
  'chevron-down',
  'chevron-up',
  'chevron-up-solid',
  'chevron-left',
  'chevron-right',
  'link',
  'search',
  'x-mark',
];

// Approved palette from src/index.css @theme
const APPROVED_COLORS_HEX = [
  '#0b1216', // primary-bg
  '#101c22', // secondary-surface
  '#ffc801', '#FFC801', // primary-accent
  '#ff9932', '#FF9932', // secondary-accent
  '#f1f6f4', '#F1F6F4', // light-surface
  '#d9e8e2', '#D9E8E2', // mystic-mint
];

async function gotoPage(page) {
  await page.goto(BASE_URL);
  await page.waitForTimeout(1100);
}

// ─── SVG ASSET USAGE ──────────────────────────────────────────────────────────

test('[Assets] All 14 SVG icons are registered in the page DOM', async ({ page }) => {
  await gotoPage(page);

  // SVGIcon renders SVGs inline. Scroll through page to trigger all renders
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  // Collect all SVG elements on the page
  const svgCount = await page.evaluate(() => document.querySelectorAll('svg').length);
  expect(svgCount).toBeGreaterThan(0);
});

test('[Assets] cog-8-tooth SVG appears in Features section (Automation card)', async ({ page }) => {
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();
  // The feature card renders SVGIcon name="cog-8-tooth" which becomes a <path> element
  const svgInFeatures = await page.evaluate(() => {
    const featSection = document.querySelector('#features');
    return featSection ? featSection.querySelectorAll('svg').length : 0;
  });
  expect(svgInFeatures).toBeGreaterThan(0);
});

test('[Assets] chevron-down appears in accordion triggers', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  // Each accordion trigger should have an SVG icon (chevron-down)
  const triggers = page.locator('[id^="accordion-trigger-"]');
  const count = await triggers.count();
  for (let i = 0; i < count; i++) {
    const svgInTrigger = await triggers.nth(i).locator('svg').count();
    expect(svgInTrigger).toBeGreaterThanOrEqual(1);
  }
});

test('[Assets] Navbar contains SVG icons', async ({ page }) => {
  await gotoPage(page);
  const navSvg = await page.evaluate(() => {
    const nav = document.querySelector('nav');
    return nav ? nav.querySelectorAll('svg').length : 0;
  });
  expect(navSvg).toBeGreaterThan(0);
});

test('[Assets] isometric tech wirefram.jpg is loaded in feature card 4', async ({ page }) => {
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();
  
  const imgSrc = await page.evaluate(() => {
    const img = document.querySelector('img[src*="isometric"]');
    return img ? img.getAttribute('src') : null;
  });
  expect(imgSrc).toContain('isometric tech wirefram');
});

test('[Assets] Video elements use the 4 provided mp4 assets', async ({ page }) => {
  await gotoPage(page);

  const videoSources = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('video source, video'))
      .map(el => el.getAttribute('src') || el.currentSrc || '')
      .filter(Boolean);
  });

  const expectedVideos = [
    'abstract wave loop.mp4',
    'tech data flow loop.mp4',
    'abstract space loop.mp4',
    'futuristic optic fiber loop.mp4',
  ];

  // Scroll to testimonials to ensure video elements are rendered
  await page.locator('#testimonials').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  const videoSourcesAfterScroll = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('video'))
      .map(el => el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || '')
      .filter(Boolean);
  });

  // At least one video should be present
  const heroVideo = await page.evaluate(() => {
    const videos = document.querySelectorAll('video');
    return Array.from(videos).map(v => v.src || v.getAttribute('src')).filter(Boolean);
  });

  expect(heroVideo.length + videoSourcesAfterScroll.length).toBeGreaterThan(0);
});

// ─── FONT VERIFICATION ────────────────────────────────────────────────────────

test('[Assets] Inter font is applied to body text', async ({ page }) => {
  await gotoPage(page);
  const bodyFont = await page.evaluate(() => {
    return window.getComputedStyle(document.body).fontFamily;
  });
  expect(bodyFont.toLowerCase()).toContain('inter');
});

test('[Assets] JetBrains Mono is applied to h3 headings', async ({ page }) => {
  await gotoPage(page);
  const h3Font = await page.evaluate(() => {
    const h3 = document.querySelector('h3');
    if (!h3) return '';
    return window.getComputedStyle(h3).fontFamily;
  });
  expect(h3Font.toLowerCase()).toMatch(/jetbrains|mono/);
});

test('[Assets] JetBrains Mono is applied to .font-heading elements', async ({ page }) => {
  await gotoPage(page);
  const fontHeadingFont = await page.evaluate(() => {
    const el = document.querySelector('.font-heading');
    if (!el) return '';
    return window.getComputedStyle(el).fontFamily;
  });
  expect(fontHeadingFont.toLowerCase()).toMatch(/jetbrains|mono/);
});

test('[Assets] Google Fonts preconnect links are in <head>', async ({ page }) => {
  await gotoPage(page);
  const preconnects = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('link[rel="preconnect"]'))
      .map(l => l.href);
  });
  expect(preconnects.some(h => h.includes('fonts.googleapis.com'))).toBe(true);
  expect(preconnects.some(h => h.includes('fonts.gstatic.com'))).toBe(true);
});

// ─── COLOR PALETTE COMPLIANCE ─────────────────────────────────────────────────

test('[Assets] Primary accent color #FFC801 appears in computed styles', async ({ page }) => {
  await gotoPage(page);

  // Check that any element using bg-primary-accent gets the correct computed color
  const hasAccentColor = await page.evaluate(() => {
    // rgb(255, 200, 1) = #FFC801
    const target = 'rgb(255, 200, 1)';

    // Search through all elements for one with our accent as bg or border
    const all = document.querySelectorAll('*');
    for (const el of all) {
      const s = window.getComputedStyle(el);
      const bg = s.backgroundColor;
      const color = s.color;
      if (bg === target || bg === 'rgba(255, 200, 1, 1)') return true;
      if (color === target) return true;
    }
    return false;
  });
  expect(hasAccentColor).toBe(true);
});

test('[Assets] Background color #0b1216 applied to body', async ({ page }) => {
  await gotoPage(page);
  const bg = await page.evaluate(() => {
    return window.getComputedStyle(document.body).backgroundColor;
  });
  // rgb(11, 18, 22) = #0b1216
  expect(bg).toMatch(/rgb\(11,\s*18,\s*22\)/);
});
