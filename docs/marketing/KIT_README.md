**Creative direction: Intelligence as a public utility — a civic, education-first Clevertree hub where a shared network grows from real public good.**

# Clevertree public hub kit · v2

Revised review draft; v1 was not signed off. Not approved or deployed. Based exclusively on the supplied inventory and brief. No live site or repository was accessed. All artwork is conceptual, not a product screenshot or a representation of current utility scale.

## Review in this order

1. Open `preview/desktop-hero.png` and `preview/mobile-hero.png` for the first impression.
2. Review `preview/desktop-full.png` and `preview/mobile-full.png` for narrative and emphasis. A tablet view is included.
3. Read `copy/positioning.md` for the messaging rules and `copy/home.md` for the editable copy.
4. Open `template/index.html` in a browser after extracting the entire folder, or run `python3 -m http.server 8080` from this kit folder and open `http://localhost:8080/template/`. No build, framework, remote fonts, or JavaScript is required. Keep the directory structure intact.
5. Review `design/guide.md` and `MIGRATION.md` before integrating. `design/qa.md` documents reference checks and their limits.

## One public homepage

| Anchor | Role |
|---|---|
| `#top` | Public utility intent; Explore QuizGate primary CTA |
| `#mission` | Public access and private-use fee boundary |
| `#education` | QuizGate featured educational proof |
| `#relay` | Shared WebSocket-linked backbone |
| `#projects` | Supporting lanes: Chat, MyProblem, Clever Tree OS, Paradigm Threat |
| `#build` | Daily feedback and open-source work |
| `#contact` | Inference capacity, legal status, partnership context |
| `#faq` | Plain-language clarification |
| `#why-si` | Brief terminology and endpoint-agent choice |
| Footer | GitHub, contact anchor, résumé, optional builder/try appendix |

This is a single semantic document with anchors, not a client-routed SPA. The design does not require a new site framework or a new host.

## Destination resolution and launch blockers

All external product destinations below come from the supplied inventory, not live verification. Check response codes and ownership at integration.

| Destination / issue | Reference / action | State |
|---|---|---|
| Hub canonical | https://clevertree.net/ | Supplied; verify published root |
| Primary education CTA | https://quizgate.app | Supplied; preserve product site |
| Relay | https://relaygateway.net | Supplied; external link only |
| Supporting lanes | https://clevertree.chat · https://myproblem.app · https://clevos.app · https://paradigmthreat.net | Supplied |
| GitHub | https://github.com/clevertree | Supplied; not a verified partnership inbox |
| Résumé | https://clevertree.net/resume and /resume.md | Supplied; preserve both, footer link to /resume |
| Contact | #contact | Local section only; TODO: resolve partnership email or existing approved contact destination; GitHub interim only; no invented address or form |
| Embeds | Existing park-native ?embed=1 paths | Exact embed URLs not supplied; preserve implementation and restore verified links in footer appendix; never auto-load on first paint |
| Libraries / daily loop links | Names supplied; individual URLs not supplied | Restore-from-catalog TODO: each library and daily-loop destination; no speculative links |
| Existing branding | Tree mark/navy mentioned | Original SVG/favicon and exact tokens not supplied; proposed visual tokens; kit wordmark and favicon optional concept only. Retain existing approved tree mark/favicon unless owner replaces them |
| OG artwork | Proposed https://clevertree.net/assets/og-social.png | Publish to verified asset route and update metadata if different |
| Mission/legal | relay/clevertree-llc-plan/00-mission.md | Brief describes it; owner must reconcile exact current text/status before release |
| Sitemap / robots | Examples in template/ | Merge with existing route inventory; do not overwrite existing directives, verify canonical résumé path |
| Publish path | clevertree-site, Relay/CleverScript, release branch | Confirm source entrypoint and asset paths; do not switch to Next.js based on catalog shape alone |

### Builder appendix: restore-from-catalog TODOs

| Item | Destination |
|---|---|
| hook-transpiler | Restore from catalog |
| jscbridge | Restore from catalog |
| md2jsx | Restore from catalog |
| themed-styler | Restore from catalog |
| QuizGate daily loop | Restore from catalog |
| MyProblem daily ops | Restore from catalog |
| Clevertree Chat daily loop | Restore from catalog |
| Chat / SongWalker embeds | Restore existing verified `?embed=1` destinations; no first-paint requests |

## Do not touch

No redesign of QuizGate APK or quizgate.app, Parent Admin, MyProblem, Clevertree Chat room UI, ClevOS, Relay gateway admin, or any sibling product. Preserve /resume and /resume.md. Preserve park-native `?embed=1` behavior. No invented new nonprofit status, payment/donation flow, product features, analytics collection, or change to publish tooling.

## Ready to implement / not ready

**Ready to implement (integration draft, after v2 edits)**
- [x] Unified page narrative, hero, full copy, FAQ, CTA map, positioning and claim boundaries.
- [x] AI/SI terminology, endpoint-agent choice, free-tier limits and manual curation note; `#why-si` section.
- [x] All seven supplied external product/org URLs checked for exact string match (not live availability).
- [x] Responsive static reference, proposed tokens and editable SVG/PNG artwork.
- [x] Desktop/mobile hero and full-page renders; additional tablet view.
- [x] Representative contrast and structural checks; SEO/OG and sitemap/robots examples.

**Not ready for production release**
- [ ] Obtain brand approval and original tree mark/favicon/tokens; verify typography in target stack.
- [ ] Confirm current mission source and legal wording; retain separate QuizGate nonprofit intent.
- [ ] Resolve partnership email, embed routes, individual libraries/daily-loop destinations and link availability. GitHub is interim only.
- [ ] Integrate without changing Relay/CleverScript release pipeline; resolve published asset paths, OG URL, canonical and sitemap.
- [ ] Validate accessibility with keyboard, screen reader, zoom/reflow and mobile touch; test actual deployed routes and embeds.
- [ ] Obtain owner approval. Unknowns: exact current repo structure, brand assets, contact address, route inventory, legal status changes since the brief, embed configuration and target runtime behavior.
