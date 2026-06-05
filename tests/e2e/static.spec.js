import { test, expect } from '@playwright/test';

test.describe('Static / Public Pages', () => {
  test('Contact page renders and form validates empty fields', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('text=Contact').first()).toBeVisible();
    await expect(page.locator('[data-testid="contact-form"]')).toBeVisible();

    // Submit empty form
    await page.click('[data-testid="contact-submit"]');
    await expect(page.locator('[data-testid="form-error"]')).toBeVisible({ timeout: 5000 });
  });

  test('Contact form submits successfully with valid data', async ({ page }) => {
    await page.goto('/contact');

    await page.fill('[data-testid="contact-name"]', 'Test Sender');
    await page.fill('[data-testid="contact-email"]', 'sender@example.com');
    await page.fill('[data-testid="contact-message"]', 'Hello, this is a test message.');

    await page.click('[data-testid="contact-submit"]');
    await expect(page.locator('[data-testid="form-success"]')).toBeVisible({ timeout: 5000 });
  });

  test('Contact form rejects invalid email', async ({ page }) => {
    await page.goto('/contact');

    await page.fill('[data-testid="contact-name"]', 'Test');
    await page.fill('[data-testid="contact-email"]', 'not-an-email');
    await page.fill('[data-testid="contact-message"]', 'msg');
    await page.click('[data-testid="contact-submit"]');

    await expect(page.locator('[data-testid="form-error"]')).toBeVisible({ timeout: 5000 });
  });

  test('Departments page lists departments', async ({ page }) => {
    await page.goto('/department');
    await expect(page.locator('[data-testid="departments-list"]')).toBeVisible({ timeout: 10000 });
    const cards = page.locator('[data-testid="departments-list"] > div');
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('Specialties page has 10 specialty circles', async ({ page }) => {
    await page.goto('/Specialties');
    await expect(page.locator('[data-testid="specialties-row-1"]')).toBeVisible();
    const total = await page.locator('[data-testid^="specialty-"]').count();
    expect(total).toBe(10);
  });

  test('Cardiology page shows department doctors from API', async ({ page }) => {
    await page.goto('/Cardiology');
    await expect(page.locator('h1', { hasText: 'Cardiology' })).toBeVisible();
    await expect(page.locator('[data-testid="department-doctors"]')).toBeVisible({ timeout: 15000 });
  });

  test('Neurology page shows department doctors from API', async ({ page }) => {
    await page.goto('/Neurology');
    await expect(page.locator('h1', { hasText: 'Neurology' })).toBeVisible();
    await expect(page.locator('[data-testid="department-doctors"]')).toBeVisible({ timeout: 15000 });
  });

  test('NotFound (404) page shows for unknown routes', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    await expect(page.locator('h1', { hasText: '404' })).toBeVisible();
  });

  test('Footer link goes to Home', async ({ page }) => {
    // Footer is only visible inside the Layouts wrapper (i.e. after auth).
    // Use a protected route that the user is allowed to see, or check the
    // footer is rendered at all on any dashboard page.
    await page.goto('/AboutUs');
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    const homeLink = footer.locator('a:has-text("Home")');
    await expect(homeLink).toBeVisible();
  });
});
