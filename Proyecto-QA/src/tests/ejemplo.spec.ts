import { test, expect } from '@playwright/test';

// ─── TEST 1: Verificar que la página carga ───────────────────────
test('la página de inicio carga correctamente', async ({ page }) => {
  await page.goto('https://playwright.dev');

  // Verificar que el título contiene el texto esperado
  await expect(page).toHaveTitle(/Playwright/);
});

// ─── TEST 2: Verificar un elemento visible ───────────────────────
test('el botón Get Started es visible', async ({ page }) => {
  await page.goto('https://playwright.dev');

  // Localizar el botón por su texto
  const boton = page.getByRole('link', { name: 'Get started' });

  // Verificar que está visible en la página
  await expect(boton).toBeVisible();
});

// ─── TEST 3: Navegar y verificar la nueva URL ────────────────────
test('click en Get Started navega a la página de instalación', async ({ page }) => {
  await page.goto('https://playwright.dev');

  await page.getByRole('link', { name: 'Get started' }).click();

  // Verificar que la URL cambió
  await expect(page).toHaveURL(/.*intro/);
});
