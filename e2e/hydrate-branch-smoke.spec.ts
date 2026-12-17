/**
 * Live hydrate smoke — parses #relay-embed-config and fetches hooks with that branch.
 * Skips unless CLEVERTREE_LIVE_SMOKE=1 (avoids CI depending on pub1).
 */
import { test, expect } from '@playwright/test'

const live = process.env.CLEVERTREE_LIVE_SMOKE === '1'
const origin = (process.env.CLEVERTREE_ORIGIN || 'https://clevertree.net').replace(
  /\/$/,
  ''
)

test.describe('clevertree.net hydrate branch smoke', () => {
  test.skip(!live, 'set CLEVERTREE_LIVE_SMOKE=1 to hit production')

  test('embed-config branch serves hooks.json and get.jsx', async ({
    request,
  }) => {
    const home = await request.get(`${origin}/`, {
      headers: { Accept: 'text/html' },
    })
    expect(home.ok()).toBeTruthy()
    const html = await home.text()
    const m = html.match(/id="relay-embed-config">(\{[^<]*\})<\/script>/)
    expect(m).toBeTruthy()
    const cfg = JSON.parse(m![1])
    expect(cfg.branch).toBeTruthy()

    for (const path of ['/hooks.json', '/hooks/client/get.jsx']) {
      const res = await request.get(`${origin}${path}?t=e2e`, {
        headers: { 'x-relay-branch': cfg.branch, Accept: '*/*' },
      })
      expect(res.status(), path).toBe(200)
      const body = await res.text()
      expect(body).not.toContain('get_hook_execution_failed')
      expect(body).not.toContain("Property 'embedMarkdownRequest' not found")
    }
  })
})
