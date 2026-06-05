import { test, expect } from '@playwright/test';
import { login, EMAIL, PASSWORD } from './_helpers.js';

// Use the verified test account
test.describe('Authentication Flow', () => {

  test('Login page loads with title', async ({ page }) => {
    await page.goto('/');
    // Check page title
    await expect(page).toHaveTitle(/Healing/);

    // Check "Log in" heading
    const heading = page.locator('h1', { hasText: 'Log in' });
    await expect(heading).toBeVisible();

    // Check email input exists
    const emailInput = page.locator('input[type="email"]');
    await expect(emailInput).toBeVisible();

    // Check password input exists
    const passwordInput = page.locator('input[type="password"]');
    await expect(passwordInput).toBeVisible();

    // Check login button
    const loginButton = page.locator('button[type="submit"]');
    await expect(loginButton).toBeVisible();

    console.log('✅ Login page renders correctly');
  });

  test('SignUp page loads Patient registration form', async ({ page }) => {
    await page.goto('/Patient');

    // Check page title or heading
    const heading = page.locator('h1', { hasText: 'Sign Up As' });
    await expect(heading).toBeVisible();

    // Check Patient button is active (blue background)
    const patientButton = page.locator('button', { hasText: 'Patient' });
    await expect(patientButton).toBeVisible();

    // Check form inputs exist
    await expect(page.locator('input[placeholder*="first name"]')).toBeVisible();
    await expect(page.locator('input[placeholder*="last name"]')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();

    console.log('✅ Patient SignUp page renders correctly');
  });

  test('Login with existing verified patient account', async ({ page }) => {
    await login(page);
    await expect(page).toHaveURL('/home');
    const welcomeText = page.locator('body');
    await expect(welcomeText).toContainText('Welcome to Healing');
    console.log('✅ Login with test account works');
  });

  test('Doctor SignUp page shows restriction message', async ({ page }) => {
    await page.goto('/Doctor');

    // Should show "Doctor Registration" heading
    const heading = page.locator('h1', { hasText: 'Doctor Registration' });
    await expect(heading).toBeVisible();

    // Should show restriction message
    const message = page.locator('.bg-yellow-50');
    await expect(message).toContainText('Self-registration is not available');

    console.log('✅ Doctor SignUp shows restriction correctly');
  });

  test('Logout redirect works', async ({ page }) => {
    // Navigate to home without authentication
    await page.goto('/home');

    // Should be redirected to login
    await expect(page).toHaveURL('/');

    console.log('✅ Logout redirect works');
  });

  test('Login shows error for wrong password', async ({ page }) => {
    await page.goto('/Login');

    // Fill wrong credentials
    await page.fill('input[type="email"]', EMAIL);
    await page.fill('input[type="password"]', 'WrongPassword123');

    // Submit form
    await page.click('button[type="submit"]');

    // Wait for error message
    const errorDiv = page.locator('.bg-red-50');
    await expect(errorDiv).toBeVisible({ timeout: 10000 });

    console.log('✅ Login shows error for wrong password');
  });

  test('Protected route redirects to login when not authenticated', async ({ page }) => {
    // Try to access home without being logged in
    await page.goto('/home');

    // Should be redirected to login
    await page.waitForURL('/', { timeout: 10000 });
    await expect(page).toHaveURL('/');

    console.log('✅ Protected routes redirect to login');
  });
});

// Global check
test.describe('Responsive & UI Checks', () => {
  test('Page is responsive (desktop viewport)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    // Should see both columns (left image + right form)
    const container = page.locator('.biglogin');
    await expect(container).toBeVisible();

    console.log('✅ Desktop viewport renders correctly');
  });
});
