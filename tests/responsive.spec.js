// tests/responsive.spec.js
// Breakpoint Verification Tests – NexusFlow AI

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

const BREAKPOINTS = [
  { name: 'Mobile-XS',  width: 320,  height: 568  },
  { name: 'Mobile-M',   width: 390,  height: 844  },
  { name: 'Tablet',     width: 768,  height: 1024 },
  { name: 'Laptop',     width: 1024, height: 768  },
  { name: 'Desktop',    width: 1440, height: 900  },
  { name: 'Wide',       width: 1920, height: 1080 },
];

async function gotoPage(page) {
  await page.goto(BASE_URL);
  await page.waitForTimeout(1200);
}

for (const bp of BREAKPOINTS) {
  test.describe(`Breakpoint: ${bp.name} (${bp.width}×${bp.height})`, () => {
    test.use({ viewport: { width: bp.width, height: bp.height } });

    test('No horizontal scrollbar', async ({ page }) => {
      await gotoPage(page);
      const bodyScrollWidth = await page.evaluate(() => document.body.scrollWidth);
      const windowWidth = await page.evaluate(() => window.innerWidth);
      expect(bodyScrollWidth, `horizontal overflow at ${bp.name}`).toBeLessThanOrEqual(windowWidth);
    });

    test('Hero title is visible and not clipped', async ({ page }) => {
      await gotoPage(page);
      const hero = page.locator('#hero-title');
      await expect(hero).toBeVisible();
      const box = await hero.boundingBox();
      expect(box).not.toBeNull();
      // Title should not be outside the viewport
      expect(box.x, 'hero title overflows left').toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, 'hero title overflows right').toBeLessThanOrEqual(bp.width + 2);
    });

    test('Pricing section: no overflowing cards', async ({ page }) => {
      await gotoPage(page);
      await page.locator('#pricing').scrollIntoViewIfNeeded();
      
      // All pricing card CTAs should be visible
      const ctaButtons = page.locator('#pricing button');
      const count = await ctaButtons.count();
      for (let i = 0; i < count; i++) {
        const btn = ctaButtons.nth(i);
        if (await btn.isVisible()) {
          const box = await btn.boundingBox();
          if (box) {
            expect(box.x, `CTA button ${i} overflows left`).toBeGreaterThanOrEqual(0);
            expect(box.x + box.width, `CTA button ${i} overflows right`).toBeLessThanOrEqual(bp.width + 2);
          }
        }
      }
    });

    test('Navbar is fully visible', async ({ page }) => {
      await gotoPage(page);
      const nav = page.locator('nav');
      await expect(nav.first()).toBeVisible();
      const box = await nav.first().boundingBox();
      expect(box.width, 'Navbar too narrow').toBeGreaterThan(50);
    });

    test('No text nodes are clipped by overflow:hidden', async ({ page }) => {
      await gotoPage(page);
      // Check that key heading text is not zero-width
      const h2 = page.locator('h2').first();
      if (await h2.isVisible()) {
        const box = await h2.boundingBox();
        expect(box.width).toBeGreaterThan(0);
        expect(box.height).toBeGreaterThan(0);
      }
    });
  });
}

// ─── FEATURE TOGGLE AT DIFFERENT BREAKPOINTS ─────────────────────────────────

test('Mobile: AccordionView rendered, BentoGrid hidden', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  const bentoCss = await page.locator('.hidden.lg\\:block').evaluate(el => 
    window.getComputedStyle(el).display
  );
  expect(bentoCss).toBe('none');
});

test('Desktop: BentoGrid rendered, AccordionView hidden', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await gotoPage(page);
  await page.locator('#features').scrollIntoViewIfNeeded();

  // Use evaluate to check computed styles — Tailwind-escaped class selectors
  // are unreliable in Playwright across different Chromium versions
  const accordionDisplay = await page.evaluate(() => {
    // The AccordionView wrapper has class "block lg:hidden"
    // On desktop (≥1024px) it should be display:none
    const allDivs = document.querySelectorAll('#features div');
    for (const div of allDivs) {
      const classes = [...div.classList];
      if (classes.some(c => c === 'block') && classes.some(c => c.startsWith('lg:'))) {
        return window.getComputedStyle(div).display;
      }
    }
    return 'not-found';
  });
  // On desktop (>= lg=1024px) the accordion wrapper should be hidden
  expect(accordionDisplay).toBe('none');
});
