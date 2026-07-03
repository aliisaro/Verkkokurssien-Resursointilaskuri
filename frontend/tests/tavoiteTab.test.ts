import { expect, test } from '@playwright/test'

test('slider changes value & label', async ({page}) => {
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

  await slider.press('ArrowLeft')
  await slider.press('ArrowLeft')
  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuenow', '2')
  await expect(page.getByText('Luentopainotteinen, vähän ohjausta.')).toBeVisible()

  await slider.press('ArrowLeft')
  await expect(slider).toHaveAttribute('aria-valuenow', '1')
  await expect(page.getByText('Luentopainotteinen, vähän ohjausta.')).toBeVisible()
})

test('textarea changes value', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const textArea = page.getByRole('textbox').first()
  await textArea.fill('New value')
  await expect(textArea).toHaveValue('New value')
})

test('use calendar popover', async ({page}) => {
  await page.clock.setFixedTime(new Date('2026-06-15T10:00:00'))

  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  await page.locator('[data-slot="popover-trigger"]').click()
  await expect(page.locator('[data-slot="popover-content"]')).toBeVisible()
  
  await page.locator('[data-day="2026-06-25"]').getByRole('button').click()
  await expect(page.locator('[data-slot="popover-trigger"]')).toHaveText('25.6.2026')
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