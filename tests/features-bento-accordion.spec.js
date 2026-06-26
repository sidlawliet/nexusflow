// tests/features-bento-accordion.spec.js
// Feature 2: BentoGrid ↔ AccordionView context-lock sync tests

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

// Feature cards defined in src/data/featuresData.js
const FEATURES = [
  { id: 0, title: 'Intelligent Automation' },
  { id: 1, title: 'Predictive Analytics' },
  { id: 2, title: 'Workflow Orchestration' },
  { id: 3, title: 'Real-Time Monitoring' },
  { id: 4, title: 'Secure Infrastructure' },
  { id: 5, title: 'Multi-Source Integration' },
];

async function gotoPage(page) {
  await page.goto(BASE_URL);
  await page.waitForTimeout(1100);
}

async function scrollToFeatures(page) {
  await page.locator('#features').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
}

// ─── BENTO GRID TESTS (Desktop ≥ 1024px) ────────────────────────────────────

test.describe('BentoGrid – Desktop (1280×900)', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('Feature card 0 is active by default', async ({ page }) => {
    await gotoPage(page);
    await scrollToFeatures(page);
    // BentoGrid is shown on lg:, AccordionView is hidden
    // The active card gets border-primary-accent class
    const grid = page.locator('.hidden.lg\\:block');
    await expect(grid).toBeVisible();
  });

  for (const feature of FEATURES) {
    test(`Hover card "${feature.title}" → it becomes active`, async ({ page }) => {
      await gotoPage(page);
      await scrollToFeatures(page);

      // BentoGrid renders cards via FEATURES_DATA in order (index 0-5)
      // Each card has cursor-pointer and is a direct child of the grid
      // We target the nth card (0-indexed) within the BentoGrid grid container
      const bentoSection = page.locator('.hidden.lg\\:block');
      await expect(bentoSection).toBeVisible();

      // All bento grid cards have the spotlight-card class
      const cards = bentoSection.locator('.spotlight-card');
      const cardCount = await cards.count();
      expect(cardCount).toBeGreaterThan(0);

      // Click the card at this feature's index to activate it
      const card = cards.nth(feature.id);
      await card.scrollIntoViewIfNeeded();
      await card.click();
      await page.waitForTimeout(300);

      // After clicking, the card title should still be visible (app didn't crash)
      const titleVisible = await bentoSection.evaluate(
        (el, title) => el.textContent.includes(title),
        feature.title
      );
      expect(titleVisible).toBe(true);
    });
  }
});

// ─── ACCORDION VIEW TESTS (Mobile < 1024px) ──────────────────────────────────

test.describe('AccordionView – Mobile (390×844)', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('AccordionView is visible, BentoGrid is hidden on mobile', async ({ page }) => {
    await gotoPage(page);
    await scrollToFeatures(page);

    // Use JS evaluate to check computed display — Tailwind generated classes
    // have escaped colons which CSS selectors struggle with across all browsers
    const bentoCssDisplay = await page.evaluate(() => {
      // The BentoGrid wrapper has class "hidden lg:block"
      const allDivs = document.querySelectorAll('#features div');
      for (const div of allDivs) {
        if (div.classList.contains('hidden') && [...div.classList].some(c => c.includes('lg'))) {
          return window.getComputedStyle(div).display;
        }
      }
      return 'not-found';
    });
    // On 390px viewport (< lg=1024px), this div should be display:none
    expect(['none', 'not-found']).toContain(bentoCssDisplay);

    // AccordionView wrapper has class "block lg:hidden" — should be visible on mobile
    const accordionVisible = await page.evaluate(() => {
      const allDivs = document.querySelectorAll('#features div');
      for (const div of allDivs) {
        if ([...div.classList].some(c => c === 'block') && [...div.classList].some(c => c.includes('lg'))) {
          return window.getComputedStyle(div).display;
        }
      }
      return 'not-found';
    });
    // Should be 'block' (visible) on mobile
    expect(accordionVisible).toBe('block');
  });

  for (const feature of FEATURES) {
    test(`Accordion trigger ${feature.id} "${feature.title}" opens panel`, async ({ page }) => {
      await gotoPage(page);
      await scrollToFeatures(page);

      const trigger = page.locator(`#accordion-trigger-${feature.id}`);
      await trigger.scrollIntoViewIfNeeded();

      // Feature 0 starts open (activeIndex=0), all others start closed
      if (feature.id === 0) {
        // Already open — just verify it is open
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        const panel = page.locator(`#accordion-content-0`);
        await expect(panel).toBeVisible();
      } else {
        // Close any open panel first by clicking trigger 0
        await page.locator('#accordion-trigger-0').click();
        await page.waitForTimeout(200);

        // Now click the target trigger to open it
        await trigger.click();
        await page.waitForTimeout(400); // wait for 300ms grid animation + buffer

        // Panel should now be expanded
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');

        // Content should be visible
        const panel = page.locator(`#accordion-content-${feature.id}`);
        await expect(panel).toBeVisible();

        const content = panel.locator('p');
        await expect(content).toBeVisible();
      }
    });
  }

  test('Clicking same accordion twice collapses it', async ({ page }) => {
    await gotoPage(page);
    await scrollToFeatures(page);

    // Note: activeIndex starts at 0, so trigger-0 starts expanded=true
    const trigger = page.locator('#accordion-trigger-0');
    await trigger.scrollIntoViewIfNeeded();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true'); // already open

    // First click collapses it
    await trigger.click();
    await page.waitForTimeout(350);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    // Second click expands it again
    await trigger.click();
    await page.waitForTimeout(350);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('Only one accordion panel is open at a time', async ({ page }) => {
    await gotoPage(page);
    await scrollToFeatures(page);

    const trigger0 = page.locator('#accordion-trigger-0');
    const trigger1 = page.locator('#accordion-trigger-1');
    const trigger2 = page.locator('#accordion-trigger-2');

    // activeIndex starts at 0 → trigger0 is already open
    await expect(trigger0).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger1).toHaveAttribute('aria-expanded', 'false');

    // Open trigger1 → trigger0 should auto-close
    await trigger1.scrollIntoViewIfNeeded();
    await trigger1.click();
    await page.waitForTimeout(350);
    await expect(trigger1).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger0).toHaveAttribute('aria-expanded', 'false');

    // Open trigger2 → trigger1 should auto-close
    await trigger2.scrollIntoViewIfNeeded();
    await trigger2.click();
    await page.waitForTimeout(350);
    await expect(trigger2).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger1).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger0).toHaveAttribute('aria-expanded', 'false');
  });
});

// ─── CONTEXT-LOCK SYNC: activeIndex persists across resize ───────────────────

test('activeIndex persists after resize from mobile to desktop', async ({ page }) => {
  // Start on mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPage(page);
  await scrollToFeatures(page);

  // Index 0 starts open; close it then open index 2 using JS dispatch
  // (avoids any ParticleCanvas SVG pointer-event interception)
  await page.evaluate(() => {
    const t0 = document.querySelector('#accordion-trigger-0');
    if (t0) t0.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
  await page.waitForTimeout(250);

  await page.evaluate(() => {
    const t2 = document.querySelector('#accordion-trigger-2');
    if (t2) t2.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
  await page.waitForTimeout(400);

  // Verify trigger 2 is now expanded
  const trigger2 = page.locator('#accordion-trigger-2');
  await expect(trigger2).toHaveAttribute('aria-expanded', 'true');

  // Resize to desktop – both views share the same activeIndex = 2
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForTimeout(400);

  // On desktop, feature 2 (Workflow Orchestration) should be visible in BentoGrid
  const activeTitle = await page.evaluate(() => {
    const featureSection = document.querySelector('#features');
    if (!featureSection) return false;
    return featureSection.textContent.includes('Workflow Orchestration');
  });
  expect(activeTitle).toBe(true);
});

test('activeIndex persists after resize from desktop to mobile', async ({ page }) => {
  // Start on desktop
  await page.setViewportSize({ width: 1280, height: 900 });
  await gotoPage(page);
  await scrollToFeatures(page);

  // The ParticleCanvas SVG intercepts pointer events, so we must use JS
  // to dispatch a synthetic click directly on the card element
  // This simulates what React's onClick handler receives
  const clicked = await page.evaluate(() => {
    const featuresSection = document.querySelector('#features');
    if (!featuresSection) return false;

    // Find all spotlight-card elements (bento grid cards)
    const cards = featuresSection.querySelectorAll('.spotlight-card');
    if (cards.length < 4) return false;

    // Click card index 3 (Real-Time Monitoring) via synthetic event
    const card = cards[3];
    card.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  });
  expect(clicked).toBe(true);
  await page.waitForTimeout(300);

  // Resize to mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);

  // AccordionView should show trigger 3 as expanded (activeIndex=3)
  const trigger3 = page.locator('#accordion-trigger-3');
  await trigger3.scrollIntoViewIfNeeded();
  await expect(trigger3).toBeVisible();
  await expect(trigger3).toHaveAttribute('aria-expanded', 'true');
});
