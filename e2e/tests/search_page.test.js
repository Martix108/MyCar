import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByRole('button', { name: 'SZUKAJ' }).click();
    await page.getByRole('combobox').nth(3).selectOption('Automatyczna');
    await page.goto('http://localhost:5173/search-page?gearbox=Automatyczna');
    await page.getByPlaceholder('PRZEBIEG DO:').click();
    await page.getByPlaceholder('PRZEBIEG DO:').fill('120000');
    await page.getByRole('combobox').nth(4).selectOption('10');
    await page.goto('http://localhost:5173/search-page?gearbox=Automatyczna&mileageTo=120000&locationId=10');
});