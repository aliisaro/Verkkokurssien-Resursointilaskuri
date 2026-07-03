import { expect, test } from '@playwright/test'

test('Basic Navigation', async ({page}) => {
    await page.goto('/')
    await page.waitForTimeout(3000);
    await page.reload();
})

test('has title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Verkkokurssien Resursointilaskuri')
})

test('Navigate to resursointilaskuri', async ({page}) => {
    await page.goto('/resursointilaskuri')
    await page.click('a[href="/resursointilaskuri"]');
})

test('Navigate to laskelmat', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/laskelmat"]');
})

test('Unsaved changes modal - leave without saving', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/resursointilaskuri"]');
    const slider = page.getByRole('slider')
    await slider.click()
    await slider.press('ArrowRight')
    await page.click('a[href="/laskelmat"]');
    await page.getByText('Poistu tallentamatta').click()
})

test('Unsaved changes modal - cancel', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/resursointilaskuri"]');
    const slider = page.getByRole('slider')
    await slider.click()
    await slider.press('ArrowRight')

    await page.click('a[href="/laskelmat"]');
    await page.getByText('Peruuta').click()
})

test('calculator tab navigation', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/resursointilaskuri"]');
    const toteutusTab = page.getByRole('tab', { name: 'Toteutus' })
    await expect(toteutusTab).toHaveAttribute('aria-selected', 'false')
    await toteutusTab.click()
    await expect(toteutusTab).toHaveAttribute('aria-selected', 'true')

    const skaalausTab = page.getByRole('tab', { name: 'Skaalaus' })
    await expect(skaalausTab).toHaveAttribute('aria-selected', 'false')
    await skaalausTab.click()
    await expect(skaalausTab).toHaveAttribute('aria-selected', 'true')

    const yhteenvetoTab = page.getByRole('tab', { name: 'Yhteenveto' })
    await expect(yhteenvetoTab).toHaveAttribute('aria-selected', 'false')
    await yhteenvetoTab.click()
    await expect(yhteenvetoTab).toHaveAttribute('aria-selected', 'true')

    const tavoiteTab = page.getByRole('tab', { name: 'Tavoite' })
    await expect(tavoiteTab).toHaveAttribute('aria-selected', 'false')
    await tavoiteTab.click()
    await expect(tavoiteTab).toHaveAttribute('aria-selected', 'true')
})

test.skip('unsaved changes modal does not appear when no changes were made', async () => {})
test.skip('after successful save navigation does not show unsaved changes modal', async () => {})
test.skip('browser back/forward with unsaved changes triggers blocker modal', async () => {})
test.skip('next/previous tab buttons respect first and last tab boundaries', async () => {})