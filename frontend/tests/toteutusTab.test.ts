import { expect, test } from '@playwright/test'
import { navigateToToteutus } from './helpers/navigateToTab'

test('change perustuntimäärä', async ({ page }) => {
  await navigateToToteutus(page)

  await expect(page.getByText('9 h').first()).toBeVisible()
  
  const increaseButton = page.getByRole('button', { name: 'Lisää perustuntimäärä' })
  await increaseButton.click()
  await expect(page.getByText('10 h').first()).toBeVisible()

  const decreaseButton = page.getByRole('button', { name: 'Vähennä perustuntimäärä' })
  await decreaseButton.click()
  await expect(page.getByText('9 h').first()).toBeVisible()
})

test('slider changes value & tuntivaikutus', async ({page}) => {
    await navigateToToteutus(page)

    await expect(page.getByRole('tab', { name: 'Siirry osioon Toteutus', selected: true })).toBeVisible()

    const slider = page.getByRole('slider').first()
    await slider.click()
    await slider.press('ArrowRight')
    await expect(slider).toHaveAttribute('aria-valuenow', '4')
    await expect(page.getByText('Vaikutus: 10.8 h')).toBeVisible()

    await slider.click()
    await slider.press('ArrowLeft')
    await expect(slider).toHaveAttribute('aria-valuenow', '3')
    await expect(page.getByText('Vaikutus: 9.0 h').first()).toBeVisible()
})

test('sidebar changes values in toteutus tab', async ({ page }) => {
  await navigateToToteutus(page)

  const slider = page.getByRole('slider').first()
  await slider.click()
  await slider.press('ArrowRight')

  const sidebar = page.getByRole('complementary', { name: 'Tuntiarvion sivupalkki' })

  await expect(sidebar.getByText('100.80 h', { exact: true })).toBeVisible()

  const perusvaikutusRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Perusvaikutus', { exact: true }),
    hasNotText: 'Skaalauskerroin',
  })
  await expect(perusvaikutusRow.locator('[data-slot="badge"]')).toHaveText('100.8 h')

  const skaalauskerroinRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Skaalauskerroin', { exact: true }),
    hasNotText: 'Perusvaikutus',
  })
  await expect(skaalauskerroinRow.locator('[data-slot="badge"]')).toHaveText('1.00')
})

test.skip('all toteutus sliders update only their own row values', async () => {})
test.skip('toteutus sliders clamp to min/max values', async () => {})
test.skip('multiple sequential edits produce correct cumulative sidebar totals', async () => {})
test.skip('perustuntimäärä cannot go below configured minimum', async () => {})