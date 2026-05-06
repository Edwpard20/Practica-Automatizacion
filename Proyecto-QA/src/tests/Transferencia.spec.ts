import { test, expect } from '@playwright/test';

test('Ingreso exitoso', async ({ page }) => {
  await page.goto('https://homebanking-demo-tests.netlify.app/');
  await page.getByRole('textbox', { name: 'Usuario' }).click();
  await page.getByRole('textbox', { name: 'Usuario' }).fill('demo');
  await page.getByRole('textbox', { name: 'Usuario' }).press('Tab');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('demo123');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByText('¡Bienvenido! Inicio de sesión')).toBeVisible();
});

test('Realizar una Transferencia, exitosa', async ({ page }) => {
  await page.goto('https://homebanking-demo-tests.netlify.app/');
  await page.getByRole('textbox', { name: 'Usuario' }).click();
  await page.getByRole('textbox', { name: 'Usuario' }).fill('demo');
  await page.getByRole('textbox', { name: 'Usuario' }).press('Tab');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('demo123');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByText('¡Bienvenido! Inicio de sesión')).toBeVisible();
  await page.getByRole('list').getByText('Transferencias').click();
  await page.locator('#destination-own-account').selectOption('ACC002');
  await page.getByRole('spinbutton', { name: 'Monto' }).click();
  await page.getByRole('spinbutton', { name: 'Monto' }).fill('50000');
  await page.getByRole('textbox', { name: 'Descripción (opcional)' }).click();
  await page.getByRole('textbox', { name: 'Descripción (opcional)' }).fill('Prueba Transferencia');
  await page.getByRole('button', { name: 'Transferir' }).click();
  await page.getByRole('button', { name: 'Confirmar' }).click();
  await expect(page.getByText('Transferencia realizada')).toBeVisible();
  await page.getByRole('button', { name: 'Salir' }).click();
  await page.getByRole('button', { name: 'Confirmar' }).click();
});

test('Realizar pago de servicio', async ({ page }) => {
  await page.goto('https://homebanking-demo-tests.netlify.app/');
  await page.getByRole('textbox', { name: 'Usuario' }).click();
  await page.getByRole('textbox', { name: 'Usuario' }).fill('demo');
  await page.getByRole('textbox', { name: 'Usuario' }).press('Tab');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('demo123');
  await page.getByRole('textbox', { name: 'Contraseña' }).press('Enter');
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await expect(page.getByText('¡Bienvenido! Inicio de sesión')).toBeVisible();
  await page.getByRole('list').getByText('Pago de Servicios').click();
  await page.getByLabel('Selecciona el Servicio').selectOption('SRV001');
  await page.getByRole('button', { name: 'Pagar Servicio' }).click();
  await expect(page.getByText('¡Pago Finalizado!')).toBeVisible();
  await expect(page.getByText('Descargar Comprobante PDF')).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '📥 Descargar Comprobante PDF' }).click();
  const download = await downloadPromise;
});