import { test, expect } from '@playwright/test';
import { login } from './_helpers.js';

test.describe('Doctors Page', () => {
  test('Doctors page lists real doctors from the API', async ({ page }) => {
    await login(page);
    await page.goto('/Doctors');

    const grid = page.locator('[data-testid="doctors-grid"]');
    await expect(grid).toBeVisible({ timeout: 15000 });

    const cards = page.locator('[data-testid="doctor-card"]');
    await expect(cards.first()).toBeVisible({ timeout: 15000 });
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('Search by name filters the list', async ({ page }) => {
    await login(page);
    await page.goto('/Doctors');

    await page.fill('[data-testid="search-name"]', 'Khaled');
    await page.click('[data-testid="search-submit"]');

    // Wait for the response
    await page.waitForTimeout(2000);
    const cards = page.locator('[data-testid="doctor-card"]');
    expect(await cards.count()).toBeGreaterThan(0);
    await expect(cards.first()).toContainText(/Khaled/i);
  });

  test('Specialty chip filter updates URL and list', async ({ page }) => {
    await login(page);
    await page.goto('/Doctors');

    // Click the Cardiology chip
    await page.click('button[role="tab"]:has-text("Cardiology")');

    // URL should reflect the filter
    await expect(page).toHaveURL(/specialization=Cardiologist/, { timeout: 10000 });

    // Should see at least one Cardiologist
    await page.waitForTimeout(2000);
    const cards = page.locator('[data-testid="doctor-card"]');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('Doctor Details button navigates to profile', async ({ page }) => {
    await login(page);
    await page.goto('/Doctors');

    const firstDetails = page.locator('[data-testid="doctor-details"]').first();
    await expect(firstDetails).toBeVisible({ timeout: 15000 });
    await firstDetails.click();

    await page.waitForURL('**/DoctorsProfile**', { timeout: 10000 });
    await expect(page.locator('[data-testid="doctor-profile"]')).toBeVisible({ timeout: 10000 });
  });
});
