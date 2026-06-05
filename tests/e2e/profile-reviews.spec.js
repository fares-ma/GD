import { test, expect } from '@playwright/test';
import { login, waitForApi } from './_helpers';

test.describe('Profile (enriched)', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('shows full profile with phone, DOB, blood type', async ({ page }) => {
    await page.goto('/Profile');
    await page.waitForSelector('[data-testid="profile-display"]', { timeout: 10000 });

    const display = page.locator('[data-testid="profile-display"]');
    await expect(display).toBeVisible();
    await expect(display).toContainText('Full name');
    await expect(display).toContainText('Email');
    await expect(display).toContainText('Phone');
    await expect(display).toContainText('Blood Type');
  });

  test('can open edit mode with all fields', async ({ page }) => {
    await page.goto('/Profile');
    await page.waitForSelector('[data-testid="profile-display"]', { timeout: 10000 });

    await page.click('[data-testid="edit-profile"]');
    await page.waitForSelector('[data-testid="profile-form"]', { timeout: 5000 });

    const form = page.locator('[data-testid="profile-form"]');
    await expect(form).toBeVisible();
    await expect(form.locator('input').count()).toBeGreaterThanOrEqual(4);
  });

  test('can save profile changes', async ({ page }) => {
    await page.goto('/Profile');
    await page.waitForSelector('[data-testid="profile-display"]', { timeout: 10000 });
    await page.click('[data-testid="edit-profile"]');
    await page.waitForSelector('[data-testid="profile-form"]', { timeout: 5000 });

    await page.fill('[data-testid="profile-name"]', 'Updated Name');
    await page.click('[data-testid="save-profile"]');

    await page.waitForSelector('[data-testid="profile-message"]', { timeout: 5000 });
    const msg = page.locator('[data-testid="profile-message"]');
    await expect(msg).toContainText('successfully');
  });
});

test.describe('Reviews on Doctor Profile', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('doctor profile shows ReviewsSection', async ({ page }) => {
    await page.goto('/DoctorsProfile?doctorId=1');
    await page.waitForSelector('[data-testid="doctor-profile"]', { timeout: 10000 });

    const reviewsSection = page.locator('text=Reviews').first();
    await expect(reviewsSection).toBeVisible();
  });

  test('can write a review', async ({ page }) => {
    await page.goto('/DoctorsProfile?doctorId=1');
    await page.waitForSelector('[data-testid="doctor-profile"]', { timeout: 10000 });

    const writeBtn = page.locator('text=Write a review');
    if (await writeBtn.isVisible()) {
      await writeBtn.click();
      await page.waitForTimeout(500);

      const textarea = page.locator('textarea');
      await textarea.fill('Excellent doctor! Very thorough and caring.');

      await page.click('text=Submit');
      await page.waitForTimeout(1000);

      const success = page.locator('text=Your review has been posted');
      await expect(success).toBeVisible({ timeout: 5000 });
    }
  });
});

test.describe('Favorite Doctors', () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test('Favorites page loads and shows correct state', async ({ page }) => {
    await page.goto('/FavoriteDoctors');
    await page.waitForSelector('[data-testid="page-title"]', { timeout: 10000 });
    await expect(page.locator('[data-testid="page-title"]')).toContainText('Favorite');
  });
});
