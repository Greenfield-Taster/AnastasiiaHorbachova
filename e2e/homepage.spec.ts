import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    // Wait for React hydration so onClick handlers attach
    await page.waitForLoadState('load');
  });

  test('should display the homepage with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Anastasiia Horbachova/);
  });

  test('should show the hero section with name', async ({ page }) => {
    const heroText = await page.locator('h1').first();
    await expect(heroText).toContainText('Anastasiia Horbachova');
  });

  test('should have working navigation links', async ({ page }) => {
    const NAV_OPTS = { waitUntil: 'domcontentloaded' as const };

    await Promise.all([
      page.waitForURL('/about', NAV_OPTS),
      page.locator('header a[href="/about"]').first().click(),
    ]);

    await page.goto('/', NAV_OPTS);

    await Promise.all([
      page.waitForURL('/projects', NAV_OPTS),
      page.locator('header a[href="/projects"]').first().click(),
    ]);

    await page.goto('/', NAV_OPTS);

    await Promise.all([
      page.waitForURL('/contact', NAV_OPTS),
      page.locator('header a[href="/contact"]').first().click(),
    ]);
  });

  test('should display skills marquee', async ({ page }) => {
    const marquee = await page.locator('.marquee').first();
    await expect(marquee).toBeVisible();
    
    // Check for some skills
    await expect(marquee).toContainText('TYPESCRIPT');
    await expect(marquee).toContainText('REACT 19');
    await expect(marquee).toContainText('NODE.JS');
  });

  test('should have LinkedIn button that opens in new tab', async ({ page, context }) => {
    // Listen for new page
    const pagePromise = context.waitForEvent('page');
    
    // Click LinkedIn button
    await page.click('a[href*="linkedin.com"]');
    
    // Get new page
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    
    // Check URL contains linkedin
    expect(newPage.url()).toContain('linkedin.com');
    
    await newPage.close();
  });

  test('should render Three.js background without errors', async ({ page }) => {
    // Check if canvas exists (Three.js renders to canvas)
    const canvas = await page.locator('canvas').first();
    await expect(canvas).toBeVisible();
    
    // Check for console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    // Wait a bit for any async errors
    await page.waitForTimeout(2000);
    
    // No Three.js errors should occur
    const threeErrors = errors.filter(e => e.includes('THREE') || e.includes('WebGL'));
    expect(threeErrors).toHaveLength(0);
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Mobile menu toggle should be visible
    const menuToggle = await page.locator('.show-menu');
    await expect(menuToggle).toBeVisible();
    
    // Click menu toggle
    await menuToggle.click();
    
    // Mobile menu should be active
    await expect(menuToggle).toHaveClass(/active/);
  });
});