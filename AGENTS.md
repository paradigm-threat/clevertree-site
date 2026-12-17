# Agent instructions

**clevertree.net** — Clevertree hub (`/`: public SI utility mission + projects) and personal résumé (`/resume`).

**Mission (lead):** standing up a nonprofit for high-quality SI/AI as a **public utility** — free for the public forever; fees only for private use; Clever Tree OS + Relay; inference-backend competition is the cost barrier. SoT: `~/dev/relay/clevertree-llc-plan/00-mission.md`. Clevertree LLC may still appear where the legal entity is factual.

## Brand spelling

**Clevertree** — never **CleverTree** for the company/site brand. Keep the internal `t` lowercase in human-facing copy, titles, docs, agent text, and code identifiers (e.g. `ClevertreeGet`, `.relay.yaml` `name`). Domain/org slugs stay `clevertree` as today. **Clever Tree OS** / **ClevOS** is the OS product name (spaces OK in prose).

CleverScript JSX: do not put bare `@` in text nodes (emails break parse). Use a string expression, e.g. `{'*@clevertree.net'}`.

**CleverScript missing props:** never read `ctx.foo` (or any object field) bare — missing keys throw at runtime and try/catch does not reliably catch them. Use `Object.keys(o)` + a `has(o, key)` helper, then read the literal field only when `has` is true. See `hooks/server/get.cs`.

Live path is CleverScript (`hooks/client/`). Embeddable boards (Chat, SongWalker, TreeGrow) are **park-native** hosts under `hooks/client/native/` — stubs in JSX, logic in `*.host.js`. Gateway loads `park-host-common.js` when `data-relay-park-native` is present.

Chat embed rule: **domain = embedding host**; embed params set **subpath only** (per-page channels).

---

## Git and go-live

Catalog repo **`clevertree-site`** · branch **`release`** · publish origin **`pub1`**.

SSR hydrate currently pins `#relay-embed-config` to **`main`**. Until that follows `publish_branch`, keep **`main` at the same SHA as `release`** after every go-live (otherwise hydrate fetches the stale main tip and can 500).

| Step | Action |
|------|--------|
| 1 | Checkout **`release`**. |
| 2 | **`git push pub1 HEAD:release`** first. |
| 3 | **`git push pub1 HEAD:main`** (same SHA — required while SSR embed-config says `main`). |
| 4 | **`git push gitlab HEAD:release`** and **`git push gitlab HEAD:main`**. |
| 5 | **`git push github HEAD:release`** and **`git push github HEAD:main`** (mirror). |
| 6 | Smoke: `node scripts/smoke-hydrate.mjs` (live hooks.json / get.jsx with embed-config branch). |

*Last updated: 2026-12-17*
