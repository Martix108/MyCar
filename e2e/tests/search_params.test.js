import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByRole('combobox').first().selectOption('7');
    await page.getByRole('combobox').nth(1).selectOption('8');
    await page.getByRole('button', { name: 'SZUKAJ' }).click();
    await page.getByRole('link', { name: 'Audi A4 2.0 TFSI' }).click();
});