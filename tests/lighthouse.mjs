// tests/lighthouse.mjs
// Lighthouse Automation Script – NexusFlow AI
// Run: node tests/lighthouse.mjs
// Generates performance, accessibility, best-practices, and SEO scores

import { createRequire } from 'module';
import { writeFileSync } from 'fs';
import { execSync } from 'child_process';

const require = createRequire(import.meta.url);

const TARGET_URL = 'http://localhost:5173';
const REPORT_PATH = './tests/reports/lighthouse-report.json';

// Thresholds
const THRESHOLDS = {
  performance:      70,
  accessibility:    85,
  'best-practices': 80,
  seo:              90,
};

async function runLighthouse() {
  console.log('\n🔦 NexusFlow AI – Lighthouse Audit\n');
  console.log(`Target: ${TARGET_URL}\n`);

  let lighthouse, chromeLauncher;
  try {
    lighthouse     = (await import('lighthouse')).default;
    chromeLauncher = await import('chrome-launcher');
  } catch (e) {
    console.error('❌ lighthouse or chrome-launcher not installed.');
    console.error('Run: npm install --save-dev lighthouse chrome-launcher');
    process.exit(1);
  }

  const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox'] });

  const options = {
    logLevel:    'error',
    output:      'json',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    port:        chrome.port,
  };

  const runnerResult = await lighthouse(TARGET_URL, options);

  await chrome.kill();

  const lhr = runnerResult.lhr;
  const categories = lhr.categories;

  console.log('┌─────────────────────────────────────────┐');
  console.log('│        LIGHTHOUSE SCORE REPORT          │');
  console.log('├──────────────────┬──────────┬───────────┤');
  console.log('│ Category         │  Score   │  Status   │');
  console.log('├──────────────────┼──────────┼───────────┤');

  const scores = {};
  let allPassed = true;

  for (const [key, cat] of Object.entries(categories)) {
    const score = Math.round(cat.score * 100);
    const threshold = THRESHOLDS[key] || 0;
    const pass = score >= threshold;
    if (!pass) allPassed = false;
    scores[key] = score;
    const status = pass ? '✅ PASS' : '❌ FAIL';
    console.log(`│ ${cat.title.padEnd(16)} │   ${String(score).padStart(3)}    │  ${status}   │`);
  }

  console.log('└──────────────────┴──────────┴───────────┘');

  // ─── OPPORTUNITIES & DIAGNOSTICS ────────────────────────────────────────────
  console.log('\n📋 Opportunities:\n');
  const audits = lhr.audits;

  const renderBlocking = audits['render-blocking-resources'];
  if (renderBlocking && renderBlocking.score < 1) {
    console.log(`  ⚠️  Render-blocking resources: ${renderBlocking.displayValue || 'detected'}`);
    if (renderBlocking.details?.items) {
      renderBlocking.details.items.forEach(item => {
        console.log(`      → ${item.url || item.label}`);
      });
    }
  } else {
    console.log('  ✅ No render-blocking resources');
  }

  const unusedJs = audits['unused-javascript'];
  if (unusedJs && unusedJs.score < 1) {
    console.log(`\n  ⚠️  Unused JavaScript: ${unusedJs.displayValue || 'detected'}`);
    if (unusedJs.details?.items?.slice(0, 3)) {
      unusedJs.details.items.slice(0, 3).forEach(item => {
        console.log(`      → ${item.url} (${item.wastedBytes ? Math.round(item.wastedBytes / 1024) + 'KB wasted' : ''})`);
      });
    }
  } else {
    console.log('  ✅ No significant unused JS');
  }

  const largestAssets = audits['uses-optimized-images'] || audits['uses-webp-images'];
  if (largestAssets && largestAssets.score < 1) {
    console.log(`\n  ⚠️  Image optimization: ${largestAssets.displayValue || 'images could be optimized'}`);
  }

  const contrastAudit = audits['color-contrast'];
  if (contrastAudit && contrastAudit.score < 1) {
    console.log(`\n  ❌ Color contrast issues: ${contrastAudit.displayValue}`);
    if (contrastAudit.details?.items?.length) {
      contrastAudit.details.items.slice(0, 3).forEach(item => {
        console.log(`      → "${item.node?.snippet?.substring(0, 60) || 'element'}"`);
      });
    }
  } else {
    console.log('\n  ✅ No color contrast violations');
  }

  // ─── LARGE ASSET REPORT ───────────────────────────────────────────────────
  console.log('\n📦 Network Requests (largest):\n');
  const networkAudit = audits['network-requests'];
  if (networkAudit?.details?.items) {
    networkAudit.details.items
      .filter(r => r.transferSize > 50000)
      .sort((a, b) => b.transferSize - a.transferSize)
      .slice(0, 8)
      .forEach(r => {
        const size = Math.round(r.transferSize / 1024);
        console.log(`  ${size}KB  ${r.url?.substring(0, 80)}`);
      });
  }

  // ─── SAVE JSON REPORT ────────────────────────────────────────────────────
  try {
    writeFileSync(REPORT_PATH, JSON.stringify({ scores, timestamp: new Date().toISOString(), url: TARGET_URL }, null, 2));
    console.log(`\n📄 Full report saved → ${REPORT_PATH}`);
  } catch (e) {
    console.warn('Could not save report:', e.message);
  }

  console.log(`\n${allPassed ? '🎉 ALL THRESHOLDS MET' : '⚠️  SOME THRESHOLDS FAILED'}\n`);
  process.exit(allPassed ? 0 : 1);
}

runLighthouse().catch(err => {
  console.error('Lighthouse run failed:', err);
  process.exit(1);
});
