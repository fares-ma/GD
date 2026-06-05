import { test, expect } from '@playwright/test';
import { login } from './_helpers.js';

test.describe('Home Page', () => {
  test('Home loads and shows real doctor cards from API', async ({ page }) => {
    await login(page);

    // Hero copy
    await expect(page.locator('text=Welcome to Healing').first()).toBeVisible();

    // Upcoming-appointment banner (empty state is fine)
    const banner = page.locator('[data-testid="no-appointment-banner"], [data-testid="next-appointment-banner"]');
    await expect(banner).toBeVisible({ timeout: 15000 });

    // Real doctor cards from API
    const cards = page.locator('[data-testid="doctor-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 15000 });
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);
    expect(count).toBeLessThanOrEqual(4);

    // "View all doctors" button navigates to /Doctors
    await page.click('text=View all doctors');
    await page.waitForURL('**/Doctors', { timeout: 10000 });
  });

  test('Home search bar navigates to filtered doctors', async ({ page }) => {
    await login(page);

    const search = page.locator('[data-testid="navbar-search"]');
    await search.fill('Cardiologist');
    await search.press('Enter');

    await page.waitForURL('**/Doctors**', { timeout: 10000 });
    await expect(page).toHaveURL(/q=Cardiologist/);
  });

  test('Home Specialties link filters doctors', async ({ page }) => {
    await login(page);
    await page.goto('/Specialties');

    // Click a specialty circle
    await page.click('[data-testid="specialty-Cardiologist"]');
    await page.waitForURL('**/Doctors**specialization=Cardiologist', { timeout: 10000 });
  });
});
