#!/usr/bin/env node
/**
 * Live smoke: SSR shell #relay-embed-config branch must serve hooks.json + get.jsx.
 *
 *   node scripts/smoke-hydrate.mjs
 *   CLEVERTREE_ORIGIN=https://clevertree.net node scripts/smoke-hydrate.mjs
 */
const origin = (process.env.CLEVERTREE_ORIGIN || 'https://clevertree.net').replace(/\/$/, '')

async function fetchText(path, headers = {}) {
  const res = await fetch(`${origin}${path}`, {
    headers: { Accept: '*/*', ...headers },
    redirect: 'follow',
  })
  const body = await res.text()
  return { res, body }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

const home = await fetchText('/', { Accept: 'text/html' })
assert(home.res.ok, `GET / → ${home.res.status}`)
assert(
  home.res.headers.get('content-type')?.includes('text/html'),
  `GET / content-type=${home.res.headers.get('content-type')}`
)

const m = home.body.match(
  /id="relay-embed-config">(\{[^<]*\})<\/script>/
)
assert(m, 'missing #relay-embed-config on /')
const cfg = JSON.parse(m[1])
const branch = cfg.branch
assert(typeof branch === 'string' && branch.length > 0, `bad embed-config branch: ${m[1]}`)
console.log(`origin=${origin} embed-config.branch=${branch}`)

const branchHeaders = { 'x-relay-branch': branch }
for (const path of ['/hooks.json', '/hooks/client/get.jsx']) {
  const { res, body } = await fetchText(`${path}?t=smoke`, branchHeaders)
  assert(res.ok, `${path} (x-relay-branch=${branch}) → ${res.status}`)
  assert(
    !body.includes('get_hook_execution_failed'),
    `${path} returned CleverScript hook error body`
  )
  assert(
    !body.includes("Property 'embedMarkdownRequest' not found"),
    `${path} still throws embedMarkdownRequest`
  )
  console.log(`ok ${path} status=${res.status} bytes=${body.length}`)
}

if (home.body.includes('id="ct-name"')) {
  const name = home.body.match(/id="ct-name"[^>]*>([^<]+)</)
  if (name) console.log(`ssr #ct-name=${name[1].trim()}`)
}

console.log('smoke-hydrate: ok')
