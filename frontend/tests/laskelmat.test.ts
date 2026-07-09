import { expect, test } from '@playwright/test'
import { saveLaskelma } from './helpers/saveLaskelma'
import { navigateToYhteenveto } from './helpers/navigateToTab'
import { createTestLaskelmat } from './helpers/createTestLaskelmat'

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

test('opening a laskelma loads correct id route and existing values', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
 
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]')

  const slider = page.getByRole('slider')
  await slider.click()
  await slider.press('ArrowRight')

  await page.getByRole('textbox').first().fill("hello world")

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await nextButton.click()
  await nextButton.click()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.getByRole('textbox')
  await input.fill(filename)

  await modal.getByRole('button', { name: 'Tallenna' }).click()

  await page.click('a[href="/laskelmat"]')

  const row = page.getByRole('row', { name: filename })
  const dropdown = row.getByRole('button', { name: 'Avaa pudotusvalikko' })
  await dropdown.click()

  const openButton = page.getByRole('menuitem', { name: 'Avaa' })
  await openButton.click()

  await expect(page).toHaveURL(/\/resursointilaskuri\/[^/]+$/)

  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuenow', '4')

  await expect(page.getByRole('textbox').first()).toHaveValue('hello world')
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

test('delete modal cancel keeps selected laskelma in table', async ( { page }) => {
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

  await modal.getByRole('button', { name: 'Peruuta' }).click()
  await expect(modal).not.toBeVisible()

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

  await expect(page).toHaveURL(/\/resursointilaskuri\/[^/]+$/)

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

test('searchbar works in laskelmat page', async ({ page }) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)
  await page.click('a[href="/laskelmat"]')

  const searchbar = page.getByRole('textbox', { name: 'Hae laskelmia otsikon perusteella' })
  await searchbar.fill(filename)

  await expect(page.getByText(filename)).toBeVisible()
  
  // resets to page 1 after search
  await expect(page.getByText(/^Sivu\s+1\s*\/\s*\d+$/)).toBeVisible()
})

test('search with no matches shows empty state', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/laskelmat"]')

  const searchbar = page.getByRole('textbox', { name: 'Hae laskelmia otsikon perusteella' })
  await searchbar.fill('invalid')

  await expect(page.getByText('invalid')).not.toBeVisible()
})

test('saving existing calculation uses PUT request instead of POST', async ({page}) => {
  const filename = `test-laskelma-${Date.now()}`
  await saveLaskelma(page, filename)

  await page.click('a[href="/laskelmat"]');
  await expect(page).toHaveURL(/\/laskelmat$/)

  const row = page.getByRole('row', { name: filename })
  const dropdown = row.getByRole('button', { name: 'Avaa pudotusvalikko' })
  await dropdown.click()

  const openButton = page.getByRole('menuitem', { name: 'Avaa' })
  await openButton.click()
  
  await expect(page).toHaveURL(/\/resursointilaskuri\/[^/]+$/)

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await nextButton.click()
  await nextButton.click()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.getByRole('textbox')
  await input.fill('updated')

  await modal.getByRole('button', { name: 'Tallenna' }).click()

  const [response] = await Promise.all([
    page.waitForResponse(response =>
      response.url().includes('/api/laskelma') && response.request().method() === 'PUT'
    ),
    modal.getByRole('button', { name: 'Tallenna' }).click(),
  ])
  
  expect(response.ok()).toBeTruthy()

  await expect(page.getByText('Muutokset tallennettu!')).toBeVisible()
})

test('loading calculations API failure shows an error toast', async ({ page }) => {
  const errorMessage = 'Testi: laskelmien haku epäonnistui'

  await page.route('**/api/laskelma', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: errorMessage }),
      })
      return
    }

    await route.continue()
  })

  await page.goto('/')
  await page.click('a[href="/laskelmat"]')

  await expect(page.getByText(errorMessage).first()).toBeVisible()
})

test('delete API failure shows an error toast and keeps row visible', async ( { page }) => {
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

  const errorMessage = 'Testi: laskelman poisto epäonnistui'

  await page.route('**/api/laskelma/**', async (route) => {
    if (route.request().method() === 'DELETE') {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: errorMessage }),
      })
      return
    }
    await route.continue()
  })

  const [response] = await Promise.all([
    page.waitForResponse((response) =>
      response.url().includes('/api/laskelma/') && response.request().method() === 'DELETE'
    ),
    modal.getByRole('button', { name: 'Poista' }).click(),
  ])

  expect(response.ok()).toBeFalsy()
  await expect(page.getByText(errorMessage).first()).toBeVisible()
  await expect(page.getByText(filename).first()).toBeVisible()
})

test('pagination works in laskelmat page', async ({ page, request }) => {
  await createTestLaskelmat(request, 15)

  await page.goto('/')
  await page.click('a[href="/laskelmat"]')

  await expect(page.getByText(/^Sivu\s+1\s*\/\s*\d+$/)).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'pagination' })).toBeVisible()

  const previous = page.getByLabel('Go to previous page')
  const next = page.getByLabel('Go to next page')

  await expect(previous).toHaveAttribute('aria-disabled', 'true')
  await expect(next).not.toHaveAttribute('aria-disabled', 'true')
  await expect(previous).toHaveAttribute('tabindex', '-1')

  await expect(page.getByText(/^Sivu\s+1\s*\/\s*\d+$/)).toBeVisible()

  await expect(next).not.toHaveAttribute('aria-disabled', 'true')
  await next.click()
  await expect(page.getByText(/^Sivu\s+2\s*\/\s*\d+$/)).toBeVisible()

  await expect(previous).not.toHaveAttribute('aria-disabled', 'true')

  await previous.click()
  await expect(page.getByText(/^Sivu\s+1\s*\/\s*\d+$/)).toBeVisible()
})

test('sorting works in laskelmat page', async ({ page, request }) => {
  await createTestLaskelmat(request, 5)

  await page.goto('/')
  await page.click('a[href="/laskelmat"]')

  const luotuHeader = page.locator('[data-slot="table-head"]', { hasText: 'Luotu' })
  const sortButton = page.getByRole('button', { name: /Järjestä luontipäivän mukaan/ })

  await expect(luotuHeader).toHaveAttribute('aria-sort', 'descending')

  await sortButton.click()
  await expect(luotuHeader).toHaveAttribute('aria-sort', 'ascending')

  await sortButton.click()
  await expect(luotuHeader).toHaveAttribute('aria-sort', 'descending')
})