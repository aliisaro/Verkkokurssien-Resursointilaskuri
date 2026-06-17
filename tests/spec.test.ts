import { test } from '@playwright/test'

test('Basic Navigation', async ({page}) => {
    await page.goto('http://localhost:5173/')
    await page.waitForTimeout(3000);
    await page.reload();
})

test('Navigate to laskuri', async ({page}) => {
    await page.goto('http://localhost:5173/')
    await page.click('#');
})