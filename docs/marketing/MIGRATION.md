# Developer migration checklist

Target: public hub only, `clevertree-site`. Preserve CleverScript / Relay park-native publishing on `release`. The inventory also mentions a Next.js-shaped app tree: inspect source-of-truth before choosing an integration entrypoint. Do not replace the live pipeline with this reference.

1. Confirm the owner-approved mission text against `relay/clevertree-llc-plan/00-mission.md`. Confirm LLC/nonprofit status and separate educational foundation intent; no donation mechanism or tax claim.
2. Identify the actual home entrypoint, shared layout, published asset directory, release branch conventions, and existing token names. Port semantic sections and copy from this kit; map tokens, don't wholesale replace the design system.
3. Preserve existing approved tree mark/favicon and résumé destinations unless owner explicitly replaces them. Kit wordmark and concept favicon are optional concepts only. Use approved artwork only. Publish SVG/PNG assets to resolved paths, update relative paths and OG absolute image URL.
4. Preserve `?embed=1` handling before normal page rendering. Keep Chat and SongWalker embed code/functionality intact. Test both normal root and existing embedded destinations; restore verified optional links in appendix. Do not build new iframes based on guessed URLs or auto-load embeds on first paint; mount only on user action.
5. Audit old navigation/anchors and inbound links. Keep aliases or redirect duplicate route content only with owner approval. Preserve deep route content, especially `/resume` and `/resume.md`. No JS router required for new anchors.
6. TODO: resolve partnership email (GitHub interim, not an inbox). Restore-from-catalog library and daily-loop links, and resolve source mirror destinations. No guessed links or invented form. Confirm all external product links in supplied inventory; no changes to product apps or admin.
7. Merge title/description/OG/canonical and robots/sitemap examples with actual routing; do not delete existing sitemap entries or expose hidden routes. Ensure OG PNG 1200×630 is fetchable at published URL.
8. Run local and deployed smoke tests at 320/390/768/1440px, keyboard, zoom, reduced motion, screen reader, image paths, link destinations and embedding. Verify no analytics/cookies or legal claims added by reference integration.
9. Stage the public hub only using existing repository release workflow; obtain review and sign-off. Deploy through existing Relay/CleverScript process, verify production and have a rollback to the prior release available.

Do not touch QuizGate Android, quizgate.app, admin.quizgate.app, Chat room UI, MyProblem, ClevOS, or Relay gateway admin.

## v2 messaging checks

- AI/SI first in hero, metadata and substantive introductions; SI for compact/repeated labels. Preserve the `#why-si` anchor and FAQ link. Do not imply AGI or SI required.
- Endpoint agent is the parent’s choice: compatible SI, ordinary AI, or manual human curation without a bot. Free-tier use is conditional on compatibility and provider daily limits; Clevertree provides lock, curricula and MCP, not the agent. Keep setup on quizgate.app.
- Verify external URLs exactly against the supplied inventory. Do not make any product-side changes.
