import { test, expect, Page } from '@playwright/test';

const NAV_OPTS = { waitUntil: 'domcontentloaded' as const };

async function gotoPath(page: Page, path: string) {
  await page.goto(path, NAV_OPTS);
}

async function clickHeaderLink(page: Page, href: string) {
  await Promise.all([
    page.waitForURL(href, NAV_OPTS),
    page.locator(`header a[href="${href}"]`).first().click(),
  ]);
}

async function clickLogo(page: Page) {
  await Promise.all([
    page.waitForURL('/', NAV_OPTS),
    page.locator('.logo').click(),
  ]);
}

test.describe('Navigation', () => {
  test('should navigate between all pages', async ({ page }) => {
    await gotoPath(page, '/');
    await expect(page).toHaveURL('/');

    await clickHeaderLink(page, '/about');
    await clickHeaderLink(page, '/projects');
    await expect(page.locator('h1').first()).toContainText('All Projects');

    await clickHeaderLink(page, '/contact');
    await clickLogo(page);
  });

  test('should have working logo link on all pages', async ({ page }) => {
    const pages = ['/about', '/projects', '/contact'];

    for (const path of pages) {
      await gotoPath(page, path);
      await clickLogo(page);
    }
  });

  test('should maintain header across all pages', async ({ page }) => {
    const pages = ['/', '/about', '/projects', '/contact'];

    for (const path of pages) {
      await gotoPath(page, path);

      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('.logo')).toBeVisible();
      await expect(page.locator('a[href*="linkedin.com"]').first()).toBeVisible();
    }
  });

  test('should handle mobile navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await gotoPath(page, '/');
    // Wait for React hydration before clicking the show-menu div
    await page.waitForLoadState('load');

    const menuToggle = page.locator('.show-menu');
    await expect(menuToggle).toBeVisible();

    await menuToggle.click();
    await expect(menuToggle).toHaveClass(/active/);

    await Promise.all([
      page.waitForURL('/about', NAV_OPTS),
      page.locator('nav.navbar.active a[href="/about"]').click(),
    ]);
  });

  test('should handle browser back/forward buttons', async ({ page }) => {
    await gotoPath(page, '/');
    await clickHeaderLink(page, '/about');
    await clickHeaderLink(page, '/projects');
    await clickHeaderLink(page, '/contact');

    await page.goBack();
    await expect(page).toHaveURL('/projects');

    await page.goBack();
    await expect(page).toHaveURL('/about');

    await page.goBack();
    await expect(page).toHaveURL('/');

    await page.goForward();
    await expect(page).toHaveURL('/about');
  });

  test('should handle 404 pages', async ({ page }) => {
    const response = await page.goto('/non-existent-page', NAV_OPTS);

    expect(response?.status()).toBe(404);
    await expect(page.getByText('404').first()).toBeVisible();
  });
});
