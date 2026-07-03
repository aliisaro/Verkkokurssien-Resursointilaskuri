import { expect, type Page } from '@playwright/test'

export async function navigateToToteutus(page: Page) {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Toteutus', selected: true })).toBeVisible()
}

export async function navigateToSkaalaus(page: Page) {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Toteutus', selected: true })).toBeVisible()

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Skaalaus', selected: true })).toBeVisible()
}

export async function navigateToYhteenveto(page: Page) {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')
  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Toteutus', selected: true })).toBeVisible()

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Skaalaus', selected: true })).toBeVisible()

  await nextButton.click()
  await expect(page.getByRole('tab', { name: 'Siirry osioon Yhteenveto', selected: true })).toBeVisible()
}