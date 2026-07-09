import { expect, test } from '@playwright/test'

test('laatutavoite slider changes value & label', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  
  const slider = page.getByRole('slider')
  await slider.click()
  await expect(slider).toHaveAttribute('aria-valuenow', '3')
  await expect(page.getByText('Vuorovaikutteinen, harjotteita.')).toBeVisible()

  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuenow', '4')
  await expect(page.getByText('Vuorovaikutteinen, harjotteita.')).toBeVisible()

  await slider.press('ArrowRight')
  await expect(slider).toHaveAttribute('aria-valuenow', '5')
  await expect(page.getByText('Projekti- ja työelämäpohjainen, intensiivinen ohjaus.')).toBeVisible()

  for (let i = 0; i < 3; i++) {
    await slider.press('ArrowLeft')
  }
  await expect(slider).toHaveAttribute('aria-valuenow', '2')
  await expect(page.getByText('Luentopainotteinen, vähän ohjausta.')).toBeVisible()

  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuenow', '1')
  await expect(page.getByText('Luentopainotteinen, vähän ohjausta.')).toBeVisible()
})

test('laatutavoite slider clamps to min and max values', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const slider = page.getByRole('slider')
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

test('textarea changes value', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const textArea = page.getByRole('textbox').first()
  await textArea.fill('New value')
  await expect(textArea).toHaveValue('New value')
})

test('test calendar popover', async ({page}) => {
  await page.clock.setFixedTime(new Date('2026-06-15T10:00:00'))

  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const calendarButton = page.getByRole('button', { name: 'Aseta suunniteltu toteutuspäivämäärä' })
  await expect(calendarButton).toHaveText('Valitse päivämäärä')
  await calendarButton.click()

  await expect(page.locator('[data-slot="calendar"]')).toBeVisible()
  
  await page.locator('[data-day="2026-06-25"]').getByRole('button').click()
  await expect(calendarButton).toHaveText('25.6.2026')
})

test('calendar popover handles empty state correctly', async ({page}) => {
  await page.clock.setFixedTime(new Date('2026-06-15T10:00:00'))

  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const calendarButton = page.getByRole('button', { name: 'Aseta suunniteltu toteutuspäivämäärä' })
  await expect(calendarButton).toHaveText('Valitse päivämäärä')
  await calendarButton.click()

  await expect(page.locator('[data-slot="calendar"]')).toBeVisible()
  
  await page.locator('[data-day="2026-06-25"]').getByRole('button').click()
  await expect(calendarButton).toHaveText('25.6.2026')

  await page.locator('[data-day="2026-06-25"]').getByRole('button').click()
  await expect(calendarButton).toHaveText('Valitse päivämäärä')
})

test('test valid email input', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  
  const emailInput = page.getByRole('textbox', { name: 'Kirjoita osallistujan sähköposti' })
  await emailInput.fill('test@example.com')
  await expect(emailInput).toHaveValue('test@example.com')
  await expect(emailInput).toHaveAttribute('aria-invalid', 'false')

  await page.getByText('Lisää osallistuja').click()

  const emailBadge = page.locator('[data-slot="badge"]').getByText('test@example.com')
  await expect(emailBadge).toBeVisible()
  await expect(page.getByText('Osallistujamäärä: 1')).toBeVisible()
  await emailBadge.click()
  await expect(emailBadge).not.toBeVisible()
  await expect(page.getByText('Osallistujamäärä: 0')).toBeVisible()
})

test('test invalid email input', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const emailInput = page.getByRole('textbox', { name: 'Kirjoita osallistujan sähköposti' })
  await emailInput.fill('invalid-email')
  await expect(emailInput).toHaveValue('invalid-email')
  await expect(emailInput).toHaveAttribute('aria-invalid', 'true')

  await page.getByText('Lisää osallistuja').click()
  await expect(page.getByText('Osallistujamäärä: 0')).toBeVisible()
})

test('same email cannot be added twice', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const emailInput = page.getByRole('textbox', { name: 'Kirjoita osallistujan sähköposti' })
  const addButton = page.getByRole('button', { name: 'Lisää osallistuja' })

  await emailInput.fill('test@example.com')
  await addButton.click()
  await expect(page.getByText('Osallistujamäärä: 1')).toBeVisible()

  await emailInput.fill('TEST@example.com')
  await addButton.click()
  await expect(emailInput).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Osallistujamäärä: 1')).toBeVisible()
})

test('email input trims surrounding whitespace before save', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const emailInput = page.getByRole('textbox', { name: 'Kirjoita osallistujan sähköposti' })
  const addButton = page.getByRole('button', { name: 'Lisää osallistuja' })

  await emailInput.fill('  test@example.com  ')
  await addButton.click()
  await expect(page.getByText('Osallistujamäärä: 1')).toBeVisible()
  await expect(page.getByText('test@example.com')).toBeVisible()
})