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

  const editButton = page.getByRole('button', { name: 'Muokkaa' })
  await editButton.click()

  await expect(page.getByText(('Yhteensä: 100.0%'))).toBeVisible()
  await expect(page.getByText(('Jäljellä: 0.0%'))).toBeVisible()
  await expect(page.getByText(('39.6 h (40%)'))).toBeVisible()
  await expect(page.getByText(('49.5 h (50%)'))).toBeVisible()
  await expect(page.getByText(('9.9 h (10%)'))).toBeVisible()

  const ennenMinusButton = page.getByRole('button', { name: 'Vähennä vaiheen prosenttimäärää' }).first()
  await ennenMinusButton.click()

  await expect(page.getByText(('Yhteensä: 99.0%'))).toBeVisible()
  await expect(page.getByText(('Jäljellä: 1.0%'))).toBeVisible()
  await expect(page.getByText(('38.6 h (39%)'))).toBeVisible()
  await expect(page.getByText(('49.5 h (50%)'))).toBeVisible()
  await expect(page.getByText(('9.9 h (10%)'))).toBeVisible()
})

test('downloadPDF operation without filename', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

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

  await page.getByRole('button', { name: 'Lataa PDF' }).click()

  await expect(page.getByRole('progressbar')).toBeVisible()
})

test('save operation without filename', async ({ page }) => {
  await navigateToYhteenveto(page)

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const modal = page.getByRole('alertdialog')
  await expect(modal).toBeVisible()

  await page.getByRole('button', { name: 'Tallenna' }).click()

  const input = page.getByRole('textbox')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
})

test('save operation with filename', async ({ page }) => {
  await saveLaskelma(page, `test-laskelma-${Date.now()}`)
})

test.skip('saving existing calculation uses PUT request instead of POST', async () => {})
test.skip('save modal cancel closes modal without persisting changes', async () => {})
test.skip('save title validation rejects whitespace-only input', async () => {})
test.skip('save title validation handles very long and special-character names', async () => {})
test.skip('download modal cancel closes without export', async () => {})
test.skip('download failure path shows error feedback and recovers UI state', async () => {})
test.skip('vaihejako edit clamps values to 0..100 and total cannot exceed 100', async () => {})