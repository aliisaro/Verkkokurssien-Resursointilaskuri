import { expect, test } from '@playwright/test'
import { navigateToSkaalaus } from './helpers/navigateToTab'

test('slider changes value & average', async ({page}) => {
    await navigateToSkaalaus(page)

    const slider = page.getByRole('slider').first()
    await slider.click()
    await slider.press('ArrowRight')
    await expect(slider).toHaveAttribute('aria-valuenow', '4')

    const keskiarvoBadge = page.locator('[data-slot="badge"]').getByText('3.2')
    await expect(keskiarvoBadge).toBeVisible()
})

test('sidebar changes values in skaalaus tab', async ({ page }) => {
  await navigateToSkaalaus(page)

  const slider = page.getByRole('slider').first()
  await slider.click()
  await slider.press('ArrowRight')

  const sidebar = page.getByRole('complementary', { name: 'Tuntiarvion sivupalkki' })

  await expect(sidebar.getByText('96.03 h', { exact: true })).toBeVisible()

  const perusvaikutusRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Perusvaikutus', { exact: true }),
    hasNotText: 'Skaalauskerroin',
  })
  await expect(perusvaikutusRow.locator('[data-slot="badge"]')).toHaveText('99.0 h')

  const skaalauskerroinRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Skaalauskerroin', { exact: true }),
    hasNotText: 'Perusvaikutus',
  })
  await expect(skaalauskerroinRow.locator('[data-slot="badge"]')).toHaveText('0.97')
})

test.skip('all skaalaus sliders update only their own labels and summary values', async () => {})
test.skip('skaalaus sliders clamp to min/max values', async () => {})
test.skip('multiple slider edits update average and sidebar consistently', async () => {})