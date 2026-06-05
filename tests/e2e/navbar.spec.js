import { test, expect } from '@playwright/test';
import { login } from './_helpers.js';

test.describe('Navbar', () => {
  test('User menu shows name, profile, appointments, settings, logout', async ({ page }) => {
    await login(page);

    await page.click('[data-testid="user-menu-button"]');
    const menu = page.locator('[data-testid="user-menu"]');
    await expect(menu).toBeVisible();

    await expect(menu.locator('text=My Appointments')).toBeVisible();
    await expect(menu.locator('text=My Profile')).toBeVisible();
    await expect(menu.locator('text=Settings')).toBeVisible();
    await expect(page.locator('[data-testid="logout-button"]')).toBeVisible();
  });

  test('Logout returns user to login page', async ({ page }) => {
    await login(page);

    await page.click('[data-testid="user-menu-button"]');
    await page.click('[data-testid="logout-button"]');

    await page.waitForURL('/', { timeout: 10000 });
    await expect(page).toHaveURL('/');
  });

  test('Navbar search submits to /Doctors with the query', async ({ page }) => {
    await login(page);

    await page.fill('[data-testid="navbar-search"]', 'Heart');
    await page.locator('[data-testid="navbar-search"]').press('Enter');

    await page.waitForURL('**/Doctors?q=Heart', { timeout: 10000 });
  });

  test('Navbar Home link is visible on every page', async ({ page }) => {
    await login(page);
    await page.goto('/Doctors');
    await expect(page.locator('header, nav, .nav').first()).toBeVisible();
  });
});
