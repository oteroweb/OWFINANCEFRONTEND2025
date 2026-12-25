import { test, expect } from '@playwright/test';

async function waitForSpa(page: import('@playwright/test').Page) {
  await page.waitForFunction(() => {
    const app = document.querySelector('#q-app');
    return app && app.children.length > 0;
  }, null, { timeout: 15000 });
}

async function expectNoRouter404(page: import('@playwright/test').Page) {
  await expect(page.getByText('Oops. Nothing here...')).toHaveCount(0);
}

test.describe('Public English aliases and /app entry', () => {
  test('/pricing resolves to the planes page', async ({ page }) => {
    await page.goto('/pricing');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/planes/);
    await expect(page.getByRole('heading', { name: /Un precio simple/i })).toBeVisible();
    await expectNoRouter404(page);
  });

  test('/privacy resolves to the privacidad page', async ({ page }) => {
    await page.goto('/privacy');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/privacidad/);
    await expect(page.getByRole('heading', { name: /Política de Privacidad/i })).toBeVisible();
    await expectNoRouter404(page);
  });

  test('/terms resolves to the terminos page', async ({ page }) => {
    await page.goto('/terms');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/terminos/);
    await expect(page.getByRole('heading', { name: /Términos de Servicio/i })).toBeVisible();
    await expectNoRouter404(page);
  });

  test('/app/pricing, /app/privacy and /app/terms resolve without 404', async ({ page }) => {
    await page.goto('/app/pricing');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/planes/);
    await expectNoRouter404(page);

    await page.goto('/app/privacy');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/privacidad/);
    await expectNoRouter404(page);

    await page.goto('/app/terms');
    await waitForSpa(page);
    await expect(page).toHaveURL(/\/terminos/);
    await expectNoRouter404(page);
  });

  test('/app and /app/ load the SPA entry without 404', async ({ page }) => {
    await page.goto('/app');
    await waitForSpa(page);
    await expectNoRouter404(page);
    await expect(page.locator('#q-app')).not.toBeEmpty();

    await page.goto('/app/');
    await waitForSpa(page);
    await expectNoRouter404(page);
    await expect(page.locator('#q-app')).not.toBeEmpty();
  });

  test('canonical Spanish public routes still render', async ({ page }) => {
    await page.goto('/planes');
    await waitForSpa(page);
    await expect(page.getByRole('heading', { name: /Un precio simple/i })).toBeVisible();
    await expectNoRouter404(page);

    await page.goto('/privacidad');
    await waitForSpa(page);
    await expect(page.getByRole('heading', { name: /Política de Privacidad/i })).toBeVisible();

    await page.goto('/terminos');
    await waitForSpa(page);
    await expect(page.getByRole('heading', { name: /Términos de Servicio/i })).toBeVisible();
  });
});
