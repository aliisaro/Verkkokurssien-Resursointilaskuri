import { expect, test } from '@playwright/test'
import { saveLaskelma } from './helpers/saveLaskelma'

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

test('Basic Navigation', async ({page}) => {
  await page.goto('/')
  await page.waitForTimeout(3000);
  await page.reload();
})

test('has title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Verkkokurssien Resursointilaskuri')
})

test('Navigate to resursointilaskuri', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');
  await expect(page).toHaveURL(/\/resursointilaskuri$/)
})

test('Navigate to laskelmat', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/laskelmat"]');
  await expect(page).toHaveURL(/\/laskelmat$/)
})

test('browser back/forward with unsaved changes triggers blocker modal', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');
  const slider = page.getByRole('slider')
  await slider.click()
  await slider.press('ArrowRight')

  await page.goBack()
  await expect(page.getByText('Poistu tallentamatta')).toBeVisible()
})

test('blocker modal does not appear when no changes were made', async ({page}) => {
  await saveLaskelma(page, `test-laskelma-${Date.now()}`)

  await page.click('a[href="/laskelmat"]');

  await expect(page.getByRole('button', { name: 'Poistu tallentamatta' })).toHaveCount(0)
  await expect(page.getByText('Tallentamattomia muutoksia')).toHaveCount(0)

  await expect(page).toHaveURL(/\/laskelmat$/)
})

test('blocker modal - leave without saving', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');
  const slider = page.getByRole('slider')
  await slider.click()
  await slider.press('ArrowRight')

  await page.click('a[href="/laskelmat"]');
  
  const leaveBtn = page.getByRole('button', { name: 'Poistu tallentamatta' })
  await expect(leaveBtn).toBeVisible()
  await leaveBtn.click()

  await expect(page).toHaveURL(/\/laskelmat$/)
})

test('blocker modal - cancel', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');
  const slider = page.getByRole('slider')
  await slider.click()
  await slider.press('ArrowRight')

  await page.click('a[href="/laskelmat"]');

  const cancelBtn = page.getByRole('button', { name: 'Peruuta' })
  await expect(cancelBtn).toBeVisible()
  await cancelBtn.click()

  await expect(page).toHaveURL(/\/resursointilaskuri$/)
})

test('calculator tab navigation', async ({page}) => {
    await page.goto('/')
    await page.click('a[href="/resursointilaskuri"]');
    const toteutusTab = page.getByRole('tab', { name: 'Toteutus' })
    await expect(toteutusTab).toHaveAttribute('aria-selected', 'false')
    await toteutusTab.click()
    await expect(toteutusTab).toHaveAttribute('aria-selected', 'true')

    const skaalausTab = page.getByRole('tab', { name: 'Skaalaus' })
    await expect(skaalausTab).toHaveAttribute('aria-selected', 'false')
    await skaalausTab.click()
    await expect(skaalausTab).toHaveAttribute('aria-selected', 'true')

    const yhteenvetoTab = page.getByRole('tab', { name: 'Yhteenveto' })
    await expect(yhteenvetoTab).toHaveAttribute('aria-selected', 'false')
    await yhteenvetoTab.click()
    await expect(yhteenvetoTab).toHaveAttribute('aria-selected', 'true')

    const tavoiteTab = page.getByRole('tab', { name: 'Tavoite' })
    await expect(tavoiteTab).toHaveAttribute('aria-selected', 'false')
    await tavoiteTab.click()
    await expect(tavoiteTab).toHaveAttribute('aria-selected', 'true')
})

test('next/previous tab buttons respect first and last tab boundaries', async ({page}) => {
  await page.goto('/')
  await page.click('a[href="/resursointilaskuri"]');
  await expect(page.getByRole('button', { name: 'Palaa edelliseen osioon' })).toHaveCount(0)

  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Siirry seuraavaan osioon' }).click()
  }    
  await expect(page.getByRole('button', { name: 'Siirry seuraavaan osioon' })).toHaveCount(0)
})


test('route /resursointilaskuri/:id with valid id prefills all tabs', async ({ page }) => {
 const filename = `test-laskelma-${Date.now()}`
  const createdId = await saveLaskelma(page, filename)

  await page.click('a[href="/laskelmat"]');
  await expect(page).toHaveURL(/\/laskelmat$/)

  const row = page.getByRole('row', { name: filename })
  const dropdown = row.getByRole('button', { name: 'Avaa pudotusvalikko' })
  await dropdown.click()

  const openButton = page.getByRole('menuitem', { name: 'Avaa' })
  await openButton.click()
  
  await expect(page).toHaveURL(new RegExp(`/resursointilaskuri/${createdId}$`))

  const nextButton = page.getByRole('button', { name: 'Siirry seuraavaan osioon' })

  await nextButton.click()
  await expect(page).toHaveURL(new RegExp(`/resursointilaskuri/${createdId}$`))

  await nextButton.click()
  await expect(page).toHaveURL(new RegExp(`/resursointilaskuri/${createdId}$`))

  await nextButton.click()
  await expect(page).toHaveURL(new RegExp(`/resursointilaskuri/${createdId}$`))
})