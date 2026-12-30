import { test, expect } from '@playwright/test'

test('homepage and tense reference links', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /^English Tenses/ }).click()
  await expect(page).toHaveURL(/\/english\/$/)
  await expect(page.locator('.grid a')).toHaveCount(12)
  for (const time of ['Past', 'Present', 'Future']) {
    for (const form of ['Simple', 'Continuous', 'Perfect', 'Perfect Continuous']) {
      const name = time + ' ' + form
      await page.getByRole('navigation').getByText(name, { exact: true }).click()
      await expect(page.locator('h1')).toHaveText(name)
      await expect(page.locator('.patterns div')).toHaveCount(3)
      await expect(page.locator('article li')).toHaveCount(2)
      const compare = page.locator('footer a')
      const target = await compare.innerText()
      await compare.click()
      await expect(page.locator('h1')).toHaveText(target)
    }
  }
})

test('mobile menu, direct links and browser history', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 })
  await page.goto('./#present-perfect')
  await expect(page.locator('h1')).toHaveText('Present Perfect')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('link', {name:'Future Perfect Continuous', exact:true}).click()
  await expect(page.locator('nav')).toBeHidden()
  await expect(page.locator('h1')).toHaveText('Future Perfect Continuous')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.goBack()
  await expect(page.locator('h1')).toHaveText('Present Perfect')
  await page.getByText('All tenses').click()
  await page.locator('.grid a').first().click()
  await expect(page.locator('h1')).toHaveText('Past Simple')
})

test('each tense has five marked questions and a working answer key', async ({ page }) => {
  await page.goto('./')
  const links = await page.locator('.grid a').evaluateAll(nodes => nodes.map(node => node.href))
  for (const link of links) {
    await page.goto(link)
    const inputs = page.getByRole('textbox')
    await expect(inputs).toHaveCount(5)
    const check = page.getByRole('button', { name: 'Check answers' })
    await check.click()
    await expect(page.locator('output')).toHaveText('0 out of 5 correct')
    const hints = await page.locator('.question span').allTextContents()
    for (const [i, hint] of hints.entries()) {
      expect(hint).toMatch(/^Answer: .+/)
      await inputs.nth(i).fill(hint.slice(8))
    }
    await check.click()
    await expect(page.locator('output')).toHaveText('5 out of 5 correct')
  }
})

test('practice accepts contractions, shows corrections and resets on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 })
  await page.goto('./#present-simple')
  const inputs = page.getByRole('textbox')
  for (const [i, answer] of [' WALKs ', 'plays', "doesn\'t  like", 'opens', 'are'].entries()) {
    await inputs.nth(i).fill(answer)
  }
  await page.getByRole('button', { name: 'Check answers' }).click()
  await expect(page.locator('output')).toHaveText('4 out of 5 correct')
  await expect(page.getByText('Answer: play', { exact: true })).toBeVisible()
  await inputs.nth(1).fill('play')
  await expect(page.locator('output')).toBeEmpty()
  await inputs.nth(1).press('Enter')
  await expect(page.locator('output')).toHaveText('5 out of 5 correct')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.locator('output')).toBeEmpty()
  await expect(page.locator('[aria-invalid]')).toHaveCount(0)
  for (const input of await inputs.all()) await expect(input).toHaveValue('')
})

test('irregular verb reference searches all four columns', async ({ page }) => {
  await page.goto('./#future-perfect')
  const link = page.getByRole('link', { name: 'Irregular Verbs' })
  await link.click()
  await expect(link).toHaveAttribute('aria-current', 'page')
  await expect(page).toHaveURL(/#irregular-verbs$/)
  const rows = page.getByRole('rowheader')
  const names = await rows.allTextContents()
  expect(names.length).toBeGreaterThan(200)
  expect(names).toEqual([...new Set(names)].sort())
  const search = page.getByRole('searchbox')
  await expect(page.getByRole('columnheader')).toHaveText(['Base form', 'Past simple', 'Past participle', 'German'])
  await expect(page.locator('tbody tr:last-child > *')).toHaveText(['write', 'wrote', 'written', 'schreiben'])
  await expect(page.locator('tbody tr')).toHaveCount(names.length)
  await expect(page.locator('td[lang="de"]:not(:empty)')).toHaveCount(names.length)
  await expect(page.locator('table + p')).toHaveCount(0)
  for (const form of ['write', 'WROTE', ' written ', 'Schreiben']) {
    await search.fill(form)
    await expect(page.getByRole('rowheader', { name: 'write', exact: true })).toBeVisible()
  }
  await search.fill('xyz')
  await expect(page.getByText(/No match/)).toBeVisible()
  await search.clear()
  await expect(rows).toHaveCount(names.length)
  await page.setViewportSize({ width: 360, height: 720 })
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Irregular Verbs' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('link', { name: 'Past Simple', exact: true }).click()
  await expect(page.getByRole('textbox')).toHaveCount(5)
})
