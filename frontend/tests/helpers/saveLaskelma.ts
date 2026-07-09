import { expect, type Page } from '@playwright/test'

export async function saveLaskelma(page: Page, filename: string): Promise<string> {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Toteutus', selected: true })).toBeVisible()

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Skaalaus', selected: true })).toBeVisible()

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Yhteenveto', selected: true })).toBeVisible()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.locator('[data-slot="input"]')
  await input.fill(filename)
  await expect(input).toHaveAttribute('aria-invalid', 'false')

  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/api/laskelma') && response.request().method() === 'POST'
  )

  await modal.getByRole('button', { name: 'Tallenna' }).click()

  const response = await responsePromise
  const createdCalculation = await response.json()

  await expect(page.getByText('Laskelma tallennettu!')).toBeVisible()

  return createdCalculation.id
}