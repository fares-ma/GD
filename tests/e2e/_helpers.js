import { test, expect } from '@playwright/test';

export const EMAIL = 'patient.ready.184313@test.com';
export const PASSWORD = 'Test@1234';

export async function login(page) {
  await page.goto('/Login');
  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASSWORD);
  // Click and wait for the auth/login network call to succeed
  await Promise.all([
    page.waitForResponse(
      (r) => r.url().includes('/api/Auth/login') && r.status() === 200,
      { timeout: 30000 }
    ),
    page.click('button[type="submit"]'),
  ]);
  await page.waitForURL('/home', { timeout: 30000 });
}

export async function waitForApi(page, pattern) {
  return page.waitForResponse(
    (r) => r.url().includes(pattern) && r.status() === 200,
    { timeout: 30000 }
  );
}
