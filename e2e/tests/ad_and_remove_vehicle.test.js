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
    await page.getByRole('link', { name: 'Dodaj ogłoszenie' }).click();
    await page.locator('select[name="brand"]').selectOption('8');
    await page.locator('select[name="model"]').selectOption('19');
    await page.getByPlaceholder('CENA:').click();
    await page.getByPlaceholder('CENA:').fill('80000');
    await page.locator('select[name="fuel"]').selectOption('Benzyna');
    await page.getByPlaceholder('PRZEBIEG:').click();
    await page.getByPlaceholder('PRZEBIEG:').fill('75000');
    await page.locator('select[name="gearbox"]').selectOption('Automatyczna');
    await page.locator('select[name="location"]').selectOption('17');
    await page.locator('select[name="body_type"]').selectOption('Kombi');
    await page.getByPlaceholder('ROK PRODUKCJI:').click();
    await page.getByPlaceholder('ROK PRODUKCJI:').fill('2017');
    await page.locator('select[name="drive_mode"]').selectOption('Na_przednie_kola');
    await page.locator('select[name="color"]').selectOption('Czerwony');
    await page.getByRole('button', { name: 'Choose File' }).click();
    await page.getByRole('button', { name: 'Choose File' }).setInputFiles(['./tests/photos/6_20250518005947_1.jpg', './tests/photos/6_20250518005947_2.jpg', './tests/photos/6_20250518005947_3.jpg']);
    await page.getByRole('textbox', { name: 'TYTUŁ OGŁOSZENIA:' }).click();
    await page.getByRole('textbox', { name: 'TYTUŁ OGŁOSZENIA:' }).fill('Ford Focus');
    await page.getByRole('textbox', { name: 'OPIS OGŁOSZENIA:' }).click();
    await page.getByRole('textbox', { name: 'OPIS OGŁOSZENIA:' }).fill('Witam mam do sprzedania forda focusa');
    await page.getByRole('button', { name: 'DODAJ OGŁOSZENIE' }).click();
    await page.getByRole('link', { name: 'Pokaż wszystko' }).first().click();
    page.once('dialog', dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        dialog.dismiss().catch(() => {});
    });
    await page.getByRole('button', { name: 'Usuń ogłoszenie' }).click();
});