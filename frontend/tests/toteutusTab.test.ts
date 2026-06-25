import { expect, test } from '@playwright/test'

test('change perustuntimäärä', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await expect(page.getByText('9 h').first()).toBeVisible()
  const increaseButton = page.getByRole('button', { name: 'Lisää perustuntimäärä' })
  await increaseButton.click()
  await expect(page.getByText('10 h').first()).toBeVisible()
  const decreaseButton = page.getByRole('button', { name: 'Vähennä perustuntimäärä' })
  await decreaseButton.click()
  await expect(page.getByText('9 h').first()).toBeVisible()
})

test('slider changes value & tuntivaikutus', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/resursointilaskuri"]')
    const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
    await nextButton.click()

    const slider = page.getByRole('slider').first()
    await slider.click()
    await slider.press('ArrowRight')
    await expect(slider).toHaveAttribute('aria-valuenow', '4')
    await expect(page.getByText('Vaikutus: 10.8h')).toBeVisible()

    await slider.click()
    await slider.press('ArrowLeft')
    await expect(slider).toHaveAttribute('aria-valuenow', '3')
    await expect(page.getByText('Vaikutus: 9.0h').first()).toBeVisible()
})

test('sidebar changes values', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()

  const slider = page.getByRole('slider').first()
  await slider.click()
  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuenow', '4')
  await expect(page.getByText('Vaikutus: 10.8 h')).toBeVisible()

  const sidebar = page.locator('div').filter({
    has: page.getByText('Tuntiarvio', { exact: true }),
  }).filter({
    has: page.getByText('LASKENNAN ARVOT', { exact: true }),
  })

  await expect(sidebar.getByText('100.80 h', { exact: true })).toBeVisible()

  const perusvaikutusRow = page.locator('div').filter({
    has: page.getByText('Perusvaikutus', { exact: true }),
  })

  await expect(perusvaikutusRow.locator('[data-slot="badge"]')).toHaveText('100.8 h')

  const skaalauskerroinRow = page.locator('div').filter({
    has: page.getByText('Skaalauskerroin', { exact: true }),
  })

  await expect(skaalauskerroinRow.locator('[data-slot="badge"]')).toHaveText('1.00')
})