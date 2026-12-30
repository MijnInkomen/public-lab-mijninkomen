import { defineConfig, devices } from '@playwright/test';

/**
 * Toegankelijkheidscheck (WCAG 2.1 AA) van de openbare pagina's (niveau 1).
 * Los van de e2e-tests: dit heeft geen Docker of login nodig, alleen de gebouwde site.
 *
 * Starten:
 *   pnpm run build
 *   pnpm docusaurus serve --port 3100 --no-open
 *   npx playwright test --config test/wcag/playwright.wcag.config.ts
 */
export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  outputDir: '../../tmp/wcag-results/',
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: process.env.WCAG_BASE_URL ?? 'http://localhost:3100',
    locale: 'nl-NL',
    viewport: { width: 1280, height: 900 },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } }],
});
