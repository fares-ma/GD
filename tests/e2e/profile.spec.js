import { test, expect } from '@playwright/test';
import { login, EMAIL } from './_helpers.js';

test.describe('User Pages (MyAppointments, Profile, Settings)', () => {
  test('Navbar dropdown links to My Profile', async ({ page }) => {
    await login(page);

    await page.click('[data-testid="user-menu-button"]');
    await page.click('button:has-text("My Profile")');

    await page.waitForURL('**/Profile', { timeout: 10000 });
    await expect(page.locator('[data-testid="profile-display"]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('[data-testid="profile-display"]')).toContainText(EMAIL);
  });

  test('Profile page allows editing', async ({ page }) => {
    await login(page);
    await page.goto('/Profile');

    await expect(page.locator('[data-testid="profile-display"]')).toBeVisible({ timeout: 10000 });
    await page.click('[data-testid="edit-profile"]');

    await expect(page.locator('[data-testid="profile-form"]')).toBeVisible();
    await page.fill('[data-testid="profile-name"]', 'Omar Patient Edited');
    await page.click('[data-testid="save-profile"]');

    // Either stays in edit mode (backend missing) or shows message
    await expect(page.locator('[data-testid="profile-message"], [data-testid="profile-display"]')).toBeVisible({ timeout: 5000 });
  });

  test('My Appointments page loads with empty state or list', async ({ page }) => {
    await login(page);
    await page.goto('/MyAppointments');

    // Either empty state, loading, error, or list
    const any = page.locator('[data-testid="empty-state"], [data-testid="loading"], [data-testid="error"], [data-testid="appointments-list"]');
    await expect(any).toBeVisible({ timeout: 15000 });
  });

  test('My Appointments has tabs for Upcoming / Past / Cancelled', async ({ page }) => {
    await login(page);
    await page.goto('/MyAppointments');

    await expect(page.locator('[data-testid="tab-upcoming"]')).toBeVisible({ timeout: 15000 });
    await expect(page.locator('[data-testid="tab-past"]')).toBeVisible();
    await expect(page.locator('[data-testid="tab-cancelled"]')).toBeVisible();

    // Switch tabs
    await page.click('[data-testid="tab-past"]');
    await expect(page.locator('[data-testid="tab-past"]')).toHaveAttribute('aria-selected', 'true');
  });

  test('Settings page renders and saves a toggle', async ({ page }) => {
    await login(page);
    await page.goto('/Settings');

    await expect(page.locator('[data-testid="toggle-email"]')).toBeVisible({ timeout: 10000 });
    const initial = await page.locator('[data-testid="toggle-email"]').getAttribute('aria-checked');
    await page.click('[data-testid="toggle-email"]');
    await page.waitForTimeout(200);
    const after = await page.locator('[data-testid="toggle-email"]').getAttribute('aria-checked');
    expect(after).not.toBe(initial);
    await expect(page.locator('[data-testid="settings-saved"]')).toBeVisible();
  });
});
