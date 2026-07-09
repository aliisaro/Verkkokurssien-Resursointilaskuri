import { expect, test } from '@playwright/test'
import { saveLaskelma } from './helpers/saveLaskelma'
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

const tooltips = [
  {
    label: 'Näytä tuntiarvion kaava',
    expectedText: 'Perusvaikutus * skaalauskerroin', 
  },
  {
    label: 'Näytä Perusvaikutus kaava',
    expectedText: 'Summa kaikista arvioitavista osa-alueista.',
  },
  {
    label: 'Näytä Skaalauskerroin kaava',
    expectedText: '1 - ((KESKIARVO - 3) × 0.15)',
  },
  {
    label: 'Näytä minimi- ja maksimituntien kuvaus',
    expectedText: 'Minimi: Kaikki arviot 1 ja skaalauskeskiarvo 5 → skaalauskerroin 0.7.Maksimi: Kaikki arviot 5 ja skaalauskeskiarvo 1 → skaalauskerroin 1.3.',
  },
  {
    label: 'Näytä vaiheiden kuvaukset',
    expectedText: 'Ennen: Suunnittelu ja valmistelu ennen toteutusta.Aikana: Opetus, ohjaus ja hallinnointi.Jälkeen: Arviointi, palaute ja viimeistely.',
  }
]

test.describe('tooltips in summary tab', () => {
  test.beforeEach(async ({ page }) => {
    await navigateToYhteenveto(page)
  })

  for (const { label, expectedText } of tooltips) {
    test(`tooltip "${label}" shows correct text`, async ({ page }) => {
      const infoButton = page.getByRole('button', { name: label })
      await infoButton.hover()

      await expect(page.getByRole('tooltip')).toBeVisible()
      await expect(page.getByRole('tooltip')).toHaveText(expectedText)
    })
  }
})

test('change vaiheet', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Muokkaa' }).click()

  await expect(page.getByText(('Yhteensä: 100.0%'))).toBeVisible()
  await expect(page.getByText(('Jäljellä: 0.0%'))).toBeVisible()
  await expect(page.getByText(('39.6 h (40%)'))).toBeVisible()
  await expect(page.getByText(('49.5 h (50%)'))).toBeVisible()
  await expect(page.getByText(('9.9 h (10%)'))).toBeVisible()

  await page.getByRole('button', { name: 'Vähennä vaiheen ennen prosenttimäärää' }).click()

  await expect(page.getByText(('Yhteensä: 99.0%'))).toBeVisible()
  await expect(page.getByText(('Jäljellä: 1.0%'))).toBeVisible()
  await expect(page.getByText(('38.6 h (39%)'))).toBeVisible()
  await expect(page.getByText(('49.5 h (50%)'))).toBeVisible()
  await expect(page.getByText(('9.9 h (10%)'))).toBeVisible()
})

test('vaihejako edit clamps values to 0..100 and total cannot exceed 100', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Muokkaa' }).click()

  const ennenPlusButton = page.getByRole('button', { name: 'Lisää vaiheen ennen prosenttimäärää' }).first()
  
  for (let i = 0; i < 10; i++) {
    await ennenPlusButton.click()
  }

  await expect(page.getByText(('Yhteensä: 100.0%'))).toBeVisible()
  await expect(page.getByText(('Jäljellä: 0.0%'))).toBeVisible()
  await expect(page.getByText(('39.6 h (40%)'))).toBeVisible()
  await expect(page.getByText(('49.5 h (50%)'))).toBeVisible()
  await expect(page.getByText(('9.9 h (10%)'))).toBeVisible()
})

test('downloadPDF operation without filename', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  await modal.getByRole('button', { name: 'Lataa PDF' }).click()

  const input = page.getByRole('textbox')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
})

test('downloadPDF operation with filename', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = page.getByRole('textbox')
  await input.fill('test-filename')
  await expect(input).toHaveAttribute('aria-invalid', 'false')

  await modal.getByRole('button', { name: 'Lataa PDF' }).click()
  const downloadPromise = page.waitForEvent('download')

  await expect(page.getByRole('progressbar')).toBeVisible()

  const download = await downloadPromise
  expect(download.suggestedFilename().toLowerCase()).toContain('.pdf')

  const filePath = test.info().outputPath(download.suggestedFilename())
  await download.saveAs(filePath)

  const stream = await download.createReadStream()
  expect(stream).not.toBeNull()
})

test('download modal cancel closes without export', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = page.getByRole('textbox')
  await input.fill('test-filename')
  await expect(input).toHaveAttribute('aria-invalid', 'false')

  const noDownloadPromise = page.waitForEvent('download', { timeout: 1200 })

  await modal.getByRole('button', { name: 'Peruuta' }).click()
  await expect(modal).not.toBeVisible()

  await expect(noDownloadPromise).rejects.toThrow()
})

test('save operation without filename', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  await modal.getByRole('button', { name: 'Tallenna' }).click()

  const input = page.getByRole('textbox')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
})

test('save operation with filename', async ({ page }) => {
  await saveLaskelma(page, `test-laskelma-${Date.now()}`)
})

test('save modal cancel closes modal without persisting changes', async ({ page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');

  const slider = page.getByRole('slider')
  await slider.click()
  await slider.press('ArrowRight')

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await nextButton.click()
  await nextButton.click()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  await modal.getByRole('button', { name: 'Peruuta' }).click()

  await expect(modal).not.toBeVisible()

  await page.click('a[href="/laskelmat"]');

  await expect(page.getByRole('button', { name: 'Poistu tallentamatta' })).toBeVisible()
})

test('save title validation rejects whitespace-only input', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = page.getByRole('textbox')
  await input.fill('   ')

  await modal.getByRole('button', { name: 'Tallenna' }).click()

  await expect(input).toHaveAttribute('aria-invalid', 'true')
})

test('save failure shows error toast and keeps modal open', async ( { page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await nextButton.click()
  await nextButton.click()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.getByRole('textbox')
  await input.fill('test-laskelma-failure')

  const errorMessage = 'Testi: laskelman tallentaminen epäonnistui'

  await page.route('**/api/laskelma', async (route) => {
    if (route.request().method() === 'POST') {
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
      response.url().includes('/api/laskelma') && response.request().method() === 'POST'
    ),
    modal.getByRole('button', { name: 'Tallenna' }).click(),
  ])

  expect(response.ok()).toBeFalsy()
  await expect(page.getByText(errorMessage).first()).toBeVisible()
  await expect(modal).toBeVisible()
})

test('PDF download failure shows error toast and keeps modal open', async ( { page }) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })
  await nextButton.click()
  await nextButton.click()
  await nextButton.click()

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  const input = modal.getByRole('textbox')
  await input.fill('test-laskelma-failure')

  const errorMessage = 'PDF-vienti epäonnistui.'

  await page.evaluate(() => {
    const original = Document.prototype.querySelectorAll

    Document.prototype.querySelectorAll = function patchedQuerySelectorAll(selectors: string) {
      if (typeof selectors === 'string' && selectors.includes('#pdf-content')) {
        throw new Error('Testi: pakotettu PDF-virhe')
      }

      return original.call(this, selectors)
    }
  })

  await modal.getByRole('button', { name: 'Lataa PDF' }).click()


  await expect(page.getByText(errorMessage).first()).toBeVisible()
  await expect(modal).toBeVisible()
})