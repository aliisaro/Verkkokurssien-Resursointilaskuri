import { expect, test } from '@playwright/test'
import { saveLaskelma } from './helpers/saveLasklema'
import { navigateToYhteenveto } from './helpers/navigateToTab'

test.afterEach(async ({ request }) => {
  const response = await request.get('http://localhost:3001/api/laskelma')
  const laskelmat = await response.json()
  const testLaskelmat = laskelmat.filter((l: { otsikko: string }) =>
    l.otsikko.startsWith('test-laskelma-') || l.otsikko === 'updated'
  )
  await Promise.all(
    testLaskelmat.map((l: { id: string }) =>
      request.delete(`http://localhost:3001/api/laskelma/${l.id}`)
    )
  )
})

test('saved laskelma appears on laskelmat page', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)

  await page.click('a[href="/laskelmat"]')
  await expect(page.getByText(filename)).toBeVisible({ timeout: 10000 })
})

test('saved laskelma can be deleted from laskelmat page', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)
  await page.click('a[href="/laskelmat"]')

  const row = page.getByRole('row', { name: filename })
  const dropdown = row.getByRole('button', { name: 'Avaa pudotusvalikko' })
  await dropdown.click()

  const deleteButton = page.getByRole('menuitem', { name: 'Poista' })
  await deleteButton.click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const [response] = await Promise.all([
    page.waitForResponse(response =>
      response.url().includes('/api/laskelma') && response.request().method() === 'DELETE'
    ),
    modal.getByRole('button', { name: 'Poista' }).click(),
  ])

  expect(response.ok()).toBeTruthy()

  await expect(page.getByText('Laskelma poistettu!')).toBeVisible()
  await expect(page.getByText(filename)).not.toBeVisible()
})

test('saved laskelma can be opened from laskelmat page', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)
  await page.click('a[href="/laskelmat"]')

  const dropdown = page.getByRole('button', { name: `Avaa pudotusvalikko` }).first()
  await dropdown.click()

  const openButton = page.getByRole('menuitem', { name: 'Avaa' })
  await openButton.click()

  await page.waitForURL(/\/resursointilaskuri\/[^/]+$/)
})

test('searchbar works in laskelmat page', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)
  await page.click('a[href="/laskelmat"]')

  const searchbar = page.getByRole('textbox', { name: 'Hae laskelmia otsikon perusteella' })
  await searchbar.fill(filename)

  await expect(page.getByText(filename)).toBeVisible()
})

test('editing existing laskelma works', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)
  await page.click('a[href="/laskelmat"]')

  const dropdown = page.getByRole('button', { name: `Avaa pudotusvalikko` }).first()
  await dropdown.click()

  const openButton = page.getByRole('menuitem', { name: 'Avaa' })
  await openButton.click()

  await page.waitForURL(/\/resursointilaskuri\/[^/]+$/)

  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.getByRole('textbox')
  await input.fill('updated')

  await page.getByRole('button', { name: 'Tallenna' }).click()

  await expect(page.getByText('Laskelma tallennettu!')).toBeVisible()

  await page.click('a[href="/laskelmat"]')

  await expect(page.getByText('updated')).toBeVisible()
})