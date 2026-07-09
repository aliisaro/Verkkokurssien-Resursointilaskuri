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

test('sliders update only their own row values', async ({page}) => {
  await navigateToSkaalaus(page)

  const sliderA = page.locator('[data-slot="slider"][aria-label="Opettajan kokemus / tuttumus aiheesta"] [role="slider"]')
  const sliderB = page.locator('[data-slot="slider"][aria-label="Valmiit materiaalit"] [role="slider"]')

  await expect(sliderA).toHaveAttribute('aria-valuenow', '3')
  await expect(sliderB).toHaveAttribute('aria-valuenow', '3')

  await sliderA.click()
  await sliderA.press('ArrowRight')

  await expect(sliderA).toHaveAttribute('aria-valuenow', '4')
  await expect(sliderB).toHaveAttribute('aria-valuenow', '3')

  await sliderB.click()
  await sliderB.press('ArrowLeft')

  await expect(sliderB).toHaveAttribute('aria-valuenow', '2')
  await expect(sliderA).toHaveAttribute('aria-valuenow', '4')
})

test('skaalaus sliders clamp to min/max values', async ({page}) => {
  await navigateToSkaalaus(page)

  const slider = page.getByRole('slider').first()
  await slider.click()
  for (let i = 0; i < 5; i++) {
    await slider.press('ArrowLeft')
  }
  await expect(slider).toHaveAttribute('aria-valuenow', '1')

  for (let i = 0; i < 7; i++) {
    await slider.press('ArrowRight')
  }
  await expect(slider).toHaveAttribute('aria-valuenow', '5')
})

test('sidebar changes values in skaalaus tab', async ({ page }) => {
  await navigateToSkaalaus(page)

  const sliderA = page.locator('[data-slot="slider"][aria-label="Opettajan kokemus / tuttumus aiheesta"] [role="slider"]')
  const sliderB = page.locator('[data-slot="slider"][aria-label="Valmiit materiaalit"] [role="slider"]')

  await sliderA.click()
  await sliderA.press('ArrowRight')

  await sliderB.click()
  await sliderB.press('ArrowRight')

  const sidebar = page.getByRole('complementary', { name: 'Tuntiarvion sivupalkki' })

  await expect(sidebar.getByText('93.06 h', { exact: true })).toBeVisible()

  const perusvaikutusRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Perusvaikutus', { exact: true }),
    hasNotText: 'Skaalauskerroin',
  })
  await expect(perusvaikutusRow.locator('[data-slot="badge"]')).toHaveText('99.00 h')

  const skaalauskerroinRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Skaalauskerroin', { exact: true }),
    hasNotText: 'Perusvaikutus',
  })
  await expect(skaalauskerroinRow.locator('[data-slot="badge"]')).toHaveText('0.94')
})