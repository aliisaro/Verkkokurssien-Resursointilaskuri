import { expect, test } from '@playwright/test'
import { navigateToToteutus } from './helpers/navigateToTab'

test('change perustuntimäärä', async ({ page }) => {
  await navigateToToteutus(page)

  await expect(page.getByText('9 h').first()).toBeVisible()
  
  const increaseButton = page.getByRole('button', { name: 'Lisää perustuntimäärää' })
  await increaseButton.click()
  await expect(page.getByText('10 h').first()).toBeVisible()

  const decreaseButton = page.getByRole('button', { name: 'Vähennä perustuntimäärää' })
  await decreaseButton.click()
  await expect(page.getByText('9 h').first()).toBeVisible()
})

test('perustuntimäärä cannot go below configured minimum', async ({page}) => {
  await navigateToToteutus(page)

  const decreaseButton = page.getByRole('button', { name: 'Vähennä perustuntimäärää' })

  await expect(page.getByText('9 h').first()).toBeVisible()

  for (let i = 0; i < 8; i++) {
    await decreaseButton.click()
  }

  await expect(page.getByText('1 h').first()).toBeVisible()
  await expect(decreaseButton).toBeDisabled()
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

test('toteutus sliders update only their own row values', async ({ page }) => {
  await navigateToToteutus(page)

  const sliderA = page.locator('[data-slot="slider"][aria-label="Aiheen laajuus / syvyys"] [role="slider"]')
  const sliderB = page.locator('[data-slot="slider"][aria-label="Kokeiluluonne / kehitystyö"] [role="slider"]')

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

test('toteutus sliders clamp to min/max values', async ({page}) => {
  await navigateToToteutus(page)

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

test('sidebar changes values in toteutus tab', async ({ page }) => {
  await navigateToToteutus(page)

  const sliderA = page.locator('[data-slot="slider"][aria-label="Aiheen laajuus / syvyys"] [role="slider"]')
  const sliderB = page.locator('[data-slot="slider"][aria-label="Kokeiluluonne / kehitystyö"] [role="slider"]')

  await sliderA.click()
  await sliderA.press('ArrowRight')

  await sliderB.click()
  await sliderB.press('ArrowLeft')

  const sidebar = page.getByRole('complementary', { name: 'Tuntiarvion sivupalkki' })

  await expect(sidebar.getByText('99.45 h', { exact: true }).first()).toBeVisible()

  const perusvaikutusRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Perusvaikutus', { exact: true }),
    hasNotText: 'Skaalauskerroin',
  })
  await expect(perusvaikutusRow.locator('[data-slot="badge"]')).toHaveText('99.45 h')

  const skaalauskerroinRow = sidebar.locator('div.flex').filter({
    has: page.getByText('Skaalauskerroin', { exact: true }),
    hasNotText: 'Perusvaikutus',
  })
  await expect(skaalauskerroinRow.locator('[data-slot="badge"]')).toHaveText('1.00')
})