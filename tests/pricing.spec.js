// tests/pricing.spec.js
// Pricing Matrix Feature Tests – NexusFlow AI
// Tests all 3 currencies × 3 plans × 2 billing cycles = 18 price assertions

import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

// Ground truth computed from calculatePlanPrice() in src/data/pricingMatrix.js
const EXPECTED_PRICES = {
  USD: {
    monthly:  { Starter: '29',      Growth: '79',     Enterprise: '249'    },
    annual:   { Starter: '278',     Growth: '758',    Enterprise: '2,390'  },
  },
  EUR: {
    monthly:  { Starter: '28',      Growth: '77',     Enterprise: '242'    },
    annual:   { Starter: '272',     Growth: '736',    Enterprise: '2,318'  },
  },
  INR: {
    monthly:  { Starter: '2,832',   Growth: '7,670',  Enterprise: '23,482' },
    annual:   { Starter: '27,187',  Growth: '73,632', Enterprise: '225,427'},
  },
};

const CURRENCY_SYMBOLS = { USD: '$', EUR: '€', INR: '₹' };

// Helper – navigate to page, wait for loader to dismiss
async function gotoPage(page) {
  await page.goto(BASE_URL);
  // Wait for the app's loader animation to disappear (500ms delay + 400ms animation = 950ms)
  await page.waitForTimeout(1100);
  await page.locator('#pricing').scrollIntoViewIfNeeded();
}

// Helper – set currency via the <select id="currency-select">
async function setCurrency(page, currency) {
  await page.selectOption('#currency-select', currency);
  await page.waitForTimeout(150);
}

// Helper – click billing toggle
async function setBilling(page, cycle) {
  const btnId = cycle === 'annual' ? '#billing-annual-btn' : '#billing-monthly-btn';
  await page.click(btnId);
  await page.waitForTimeout(150);
}

// Helper – get numeric text for a plan's price element
async function getPriceText(page, plan) {
  const priceEl = page.locator(`#price-${plan.toLowerCase()}`);
  await expect(priceEl).toBeVisible();
  return (await priceEl.textContent()).trim();
}

// ─── TEST MATRIX ────────────────────────────────────────────────────────────

for (const currency of ['USD', 'EUR', 'INR']) {
  for (const billing of ['monthly', 'annual']) {
    test(`[Pricing] ${currency} ${billing} – all 3 plans correct`, async ({ page }) => {
      await gotoPage(page);
      await setCurrency(page, currency);
      await setBilling(page, billing);

      const expected = EXPECTED_PRICES[currency][billing];
      const symbol   = CURRENCY_SYMBOLS[currency];

      for (const plan of ['Starter', 'Growth', 'Enterprise']) {
        const price = await getPriceText(page, plan);
        expect(price, `${currency} ${billing} ${plan}`).toBe(expected[plan]);

        // Also verify the correct currency symbol is shown nearby
        const symbolEl = page.locator(`#price-${plan.toLowerCase()}`).locator('..');
        const parentText = await symbolEl.textContent();
        expect(parentText, `${plan} should show symbol ${symbol}`).toContain(symbol);
      }
    });
  }
}

// ─── DISCOUNT CALCULATION AUDIT ─────────────────────────────────────────────

test('[Pricing] Annual = Monthly × 12 × 0.8 rounded (USD)', async ({ page }) => {
  await gotoPage(page);
  await setCurrency(page, 'USD');

  await setBilling(page, 'monthly');
  const monthlyStarter = parseInt((await getPriceText(page, 'Starter')).replace(/,/g, ''));

  await setBilling(page, 'annual');
  const annualStarter = parseInt((await getPriceText(page, 'Starter')).replace(/,/g, ''));

  // annual = monthly * 12 * 0.8 (then rounded)
  const expected = Math.round(monthlyStarter * 12 * 0.8);
  expect(annualStarter).toBe(expected);
});

// ─── BILLING LABEL VERIFICATION ─────────────────────────────────────────────

test('[Pricing] Billing label suffix switches /mo → /yr', async ({ page }) => {
  await gotoPage(page);
  await setCurrency(page, 'USD');

  await setBilling(page, 'monthly');
  // At least one /mo suffix visible
  const moSuffix = page.locator('text=/\\/mo/');
  await expect(moSuffix.first()).toBeVisible();

  await setBilling(page, 'annual');
  const yrSuffix = page.locator('text=/\\/yr/');
  await expect(yrSuffix.first()).toBeVisible();
});

// ─── NO HARDCODED PRICES AUDIT ──────────────────────────────────────────────

test('[Pricing] -20% badge is visible on Annual toggle', async ({ page }) => {
  await gotoPage(page);
  await setBilling(page, 'annual');
  // The -20% badge inside the billing toggle should be visible
  const badge = page.locator('text=-20%');
  await expect(badge.first()).toBeVisible();
});

// ─── CURRENCY SELECTOR RENDERS ALL OPTIONS ───────────────────────────────────

test('[Pricing] Currency selector has USD, EUR, INR options', async ({ page }) => {
  await gotoPage(page);
  const select = page.locator('#currency-select');
  await expect(select).toBeVisible();
  await expect(select.locator('option[value="USD"]')).toHaveCount(1);
  await expect(select.locator('option[value="EUR"]')).toHaveCount(1);
  await expect(select.locator('option[value="INR"]')).toHaveCount(1);
});
