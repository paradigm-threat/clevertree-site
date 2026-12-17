/**
 * Clevertree hub landmarks — static SSR-style fixture (kit v2).
 *
 * Fixture: e2e/fixtures/ssr-home.html (synced from public hub shell).
 */
import { test, expect } from '@playwright/test'
import path from 'path'
import fs from 'fs'

const FIXTURE = path.join(__dirname, 'fixtures', 'ssr-home.html')

test.describe('Clevertree hub landmarks', () => {
  test('fixture includes SEO title, description, and canonical', () => {
    const html = fs.readFileSync(FIXTURE, 'utf8')
    expect(html).toContain('<title>Clevertree | Public AI and SI utility, education first</title>')
    expect(html).toContain('name="description"')
    expect(html).toContain('free public AI and SI access')
    expect(html).toContain('rel="canonical" href="https://clevertree.net/"')
    expect(html).toContain('og:image')
    expect(html).toContain('/assets/og-social.png')
    // CleverScript-safe wording: no slash-joined AISI corruption target
    expect(html).not.toContain('AISI')
    expect(html).not.toContain('Intelligenceas')
    expect(html).toContain('AI and SI')
  })

  test('no-JS shows hub landmarks', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/ssr-home.html')

    await expect(page.locator('#ct-name')).toContainText('Clevertree')
    await expect(page.locator('#main')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1, name: 'Intelligence as a public utility.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Learning earns screen time.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Networks that work together.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Why we say AI and SI.' })).toBeVisible()
    await expect(page.getByRole('link', { name: /Explore QuizGate/ }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Résumé' })).toBeVisible()
    // Embeds are not first-paint iframes
    await expect(page.locator('iframe')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Try the embeds' })).toHaveCount(0)
    await context.close()
  })

  test('desktop layout: hero grid and education band', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 900 },
    })
    const page = await context.newPage()
    await page.goto('/ssr-home.html')

    const hero = page.locator('.hero-grid')
    await expect(hero).toBeVisible()
    const columns = await hero.evaluate((el) => getComputedStyle(el).gridTemplateColumns)
    expect(columns.split(' ').length).toBeGreaterThanOrEqual(2)

    const education = page.locator('#education')
    await expect(education).toBeVisible()
    const bg = await education.evaluate((el) => getComputedStyle(el).backgroundColor)
    expect(bg).toMatch(/rgb\(/)
    await context.close()
  })

  test('mobile layout: single column hero', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
      isMobile: true,
    })
    const page = await context.newPage()
    await page.goto('/ssr-home.html')

    await expect(page.locator('body')).toHaveCSS('width', '390px')
    const columns = await page.locator('.hero-grid').evaluate((el) => getComputedStyle(el).gridTemplateColumns)
    // one track on mobile
    expect(columns.split(' ').filter(Boolean).length).toBe(1)
    await expect(page.locator('#why-si')).toBeVisible()
    await context.close()
  })

  test('FAQ and why-si are crawlable without JS', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/ssr-home.html')
    await expect(page.getByText('Is Clevertree a nonprofit today?')).toBeVisible()
    await expect(page.getByText('endpoint agent is up to you', { exact: false }).first()).toBeVisible()
    await expect(page.locator('#why-si')).toContainText('AI and SI')
    await expect(page.locator('#why-si')).not.toContainText('AISI')
    await context.close()
  })
})
