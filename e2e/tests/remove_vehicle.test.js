import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByRole('link', { name: 'Zaloguj się | Zarejestruj się' }).click();
    await page.locator('form').filter({ hasText: 'ZALOGUJ SIĘZaloguj się' }).getByPlaceholder('EMAIL:').click();
    await page.locator('form').filter({ hasText: 'ZALOGUJ SIĘZaloguj się' }).getByPlaceholder('EMAIL:').fill('test1@test.pl');
    await page.locator('form').filter({ hasText: 'ZALOGUJ SIĘZaloguj się' }).getByPlaceholder('EMAIL:').press('Tab');
    await page.locator('form').filter({ hasText: 'ZALOGUJ SIĘZaloguj się' }).getByPlaceholder('HASŁO:').fill('password123');
    page.once('dialog', dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        dialog.dismiss().catch(() => {});
    });
    await page.getByRole('button', { name: 'Zaloguj się' }).click();
    await page.getByRole('link', { name: 'Panel Użytkownika' }).click();
    await page.getByRole('link', { name: 'Pokaż wszystko' }).first().click();
    page.once('dialog', dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        dialog.dismiss().catch(() => {});
    });
    await page.getByRole('button', { name: 'Usuń ogłoszenie' }).first().click();
});