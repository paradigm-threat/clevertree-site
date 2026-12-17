# Clevertree.net marketing kit — generation prompt

Paste the fenced `text` block below into ChatGPT (or another design-capable model). It cannot browse the live site; the inventory is self-contained. Same process as QuizGate: generate a reviewable kit (copy + design + static template + preview PNGs), then human sign-off before implementing into `clevertree-site`.

```text
You are a senior product + brand designer / UX writer redesigning the public hub site for Clevertree (clevertree.net). You cannot browse the live site — use ONLY the inventory and product brief below. Do not invent features, legal status, or products that contradict this brief.

══════════════════════════════════════
NON‑NEGOTIABLES
══════════════════════════════════════
1. This redesign is COPY + PRESENTATION for the public hub at https://clevertree.net only. Do NOT redesign product apps (QuizGate APK, MyProblem, Clevertree Chat room UI, ClevOS, Relay gateway admin, Parent Admin at admin.quizgate.app).
2. Personal résumé at /resume (and /resume.md) stays a separate destination — mention in footer if useful; do not fold Ari’s CV into the hero.
3. Park-native embeds (Clevertree Chat, SongWalker, etc. behind `?embed=1`) may remain as a secondary “try / explore” path — do not make interactive embeds the hero story.
4. Deliver a UNIFIED single coherent narrative for the hub home: one scrollable story (anchor sections). Not a scattered project directory essay competing with a mission essay.
5. Professional SEO: title/description/OG, semantic H1–H2, sitemap/robots-friendly IA, clear CTAs, accessible (WCAG AA contrast intent).
6. Honesty about nonprofit status: Clevertree LLC currently ships products while a nonprofit for public SI/AI utility is being stood up. Do NOT claim a filed or recognized 501(c)(3), tax-deductible donations, or “we are a nonprofit” as present fact. Say intent / standing up / forming.
7. Brand spelling: company/site = **Clevertree** (internal `t` lowercase — never CleverTree). OS product = **Clever Tree OS** / **ClevOS**. Prefer **SI** (system / super intelligence) in product language; **AI** is fine in utility analogies and partner-facing lines.
8. QuizGate is the featured educational proof — lead education with QuizGate, not a flat equal grid of every repo.

══════════════════════════════════════
NEW NORTH STAR (reorg the message toward this)
══════════════════════════════════════
Clevertree’s hub promise:

We are standing up a nonprofit whose primary goal is high-quality SI / AI as a **public utility** — free for the public forever, like water, electricity, or trash service. Fees only for private use (competing with existing chatbots), never paywalling public channels.

The stack:
1. **Education first (featured):** QuizGate — forever-free Android Hard quiz lock where learning earns screen time; parents can optionally run their own curation bot via QuizGate’s MCP. This is the clearest public good and the featured product on the hub.
2. **Relay mesh:** Individual networks linked by real-time WebSockets — live curation of user content, answers and investigations in public channels, including on existing networks. QuizGate and sibling apps sit on this backbone (git-backed hosting / SSR / tips), not on a conventional closed SaaS stack alone.
3. **Public SI utility vision:** Clever Tree OS (SI inference-based curation of the work surface) + public rooms (Clevertree Chat) + problem-shaped investigation (MyProblem) as lanes of the same utility — free public forever; private-use fees only when competing with chatbots.
4. **Cost barrier honesty:** The largest barrier to a real public SI utility is lack of competition in inference backends; we approach providers for nonprofit partnership / capacity. Do not pretend compute is free or that the utility already runs at city scale.

Hierarchy on the page:
1. Public utility + nonprofit intent (calm, civic)
2. Education / QuizGate feature
3. Relay mesh as the network it runs on
4. Sibling projects as supporting lanes (Chat, MyProblem, ClevOS, Paradigm Threat) — demoted vs QuizGate
5. How we build / open source / contact

Tone: civic, educational, calm, honest. Not crypto hype, not “AGI savior,” not VC pitch deck energy. Not a personal portfolio hero (résumé is secondary).

══════════════════════════════════════
WHAT EXISTS TODAY (inventory — cannot browse)
══════════════════════════════════════
Host: https://clevertree.net
Repo: clevertree-site (CleverScript / Relay park-native on publish branch `release`; also has a Next.js-shaped `app/` tree in catalog). Live mission SoT: relay/clevertree-llc-plan/00-mission.md.

Current home messaging (summary):
- H1: Clevertree
- Eyebrow/tag: “Public SI utility”
- Lead: standing up a nonprofit for high-quality AI as a public utility — free for the public forever; fees only for private use; Clever Tree OS + Relay WebSocket-linked networks; inference-backend competition is the cost barrier.
- “How we build”: daily anonymous stats / tip review → next-day patches; links to QuizGate daily loop, MyProblem daily ops, Clevertree Chat daily loop.
- Sections: Try the embeds (Chat + SongWalker iframe), Key Projects grid (QuizGate, MyProblem, Clevertree Chat, Clever Tree OS, Paradigm Threat, Relay — roughly equal cards), Published Libraries (hook-transpiler, jscbridge, md2jsx, themed-styler), footer Clevertree LLC + CleverScript on Relay.
- Contact: clevertree.net, github.com/clevertree, Resume.

Known product URLs (use these; do not invent others):
- https://quizgate.app — featured education product (forever-free Android; parent-owned MCP curation optional)
- https://admin.quizgate.app — Parent Admin (mention only; out of scope to redesign)
- https://myproblem.app — problem / investigation lane
- https://clevertree.chat — public-channel SI chat
- https://clevos.app — Clever Tree OS
- https://paradigmthreat.net — investigation corpus / park
- https://relaygateway.net — Relay
- https://github.com/clevertree — org
- QuizGate source mirrors: GitLab clevertree/quizgate, GitHub paradigm-threat/quizgate

Legal / nonprofit facts to respect:
- Clevertree LLC (Georgia) is the current shipping entity for commercial/incubator work.
- A dedicated educational nonprofit for the QuizGate technique is planned separately (working name QuizGate Educational Foundation, Inc.) — do not merge LLC conversion claims.
- Hub may speak to a broader nonprofit public-utility intent for SI/AI; still no present 501(c)(3) claim.
- Forever-free / no-ads / no-IAP applies to QuizGate; do not invent “everything is free SaaS” for all products. Private-use fees may exist later for private chatbot-competitive lanes.

══════════════════════════════════════
CONTRADICTIONS / WHY WE NEED A RESET
══════════════════════════════════════
Call these out and resolve them in the redesign:

1. Hero says “public SI utility / nonprofit” but the page immediately becomes a flat project + library directory — education and civic utility do not win the scroll.
2. QuizGate is one equal card among six; the brief wants QuizGate featured as the education proof of the public good.
3. Relay is listed as “just another project” instead of the mesh the utility is built on.
4. Embeds / SongWalker / libraries compete with mission — demote to “builders / try” appendix.
5. Résumé CTA sits in the header next to the brand — reads as personal site, not civic hub.
6. “Public utility” language can sound like the service already exists at scale — must stay honest: standing up / forming; QuizGate is live forever-free education; full SI utility is the vision.
7. Sibling products (MyProblem tip/gratuity, Chat rooms) must not overwrite the hub’s education + utility story.
8. Prior Clevertree Chat website kit (“Living Commons / debate room”) is a product kit — this hub kit must not become a Chat marketing page.

══════════════════════════════════════
TARGET USER FLOW (uniform)
══════════════════════════════════════
Design ONE primary path on the hub:

1. Understand: Clevertree is standing up SI/AI as a public utility — free public forever; fees only for private use.
2. See education: QuizGate — learning earns screen time; forever free; parents keep control (optional own bot via MCP). Primary CTA → quizgate.app.
3. See the mesh: Relay links networks in real time so public channels, tips, and apps share a backbone — not a closed single-tenant box.
4. See the vision lanes briefly: public rooms (Chat), problem investigation (MyProblem), Clever Tree OS — supporting, not equal heroes.
5. Trust: open source / how we ship (daily loop); honest nonprofit status; contact.
6. Optional: try embeds, libraries, résumé — footer or appendix only.

══════════════════════════════════════
CLAIM BOUNDARIES (must include a table in positioning.md)
══════════════════════════════════════
| Topic | Use | Avoid |
|---|---|---|
| Nonprofit | Standing up / forming / intent; LLC ships today | “We are a 501(c)(3)”; tax-deductible gifts; conversion of LLC |
| Public utility | Free for public forever as goal; fees only private use | Claiming city-scale deployed utility today |
| QuizGate | Forever-free Android education product; featured proof | Paywalled education; Clevertree-hosted babysitter AI as the QuizGate offer |
| Parent AI | Parents may use their own bot via QuizGate MCP | Hub selling Clevertree-operated child surveillance AI |
| Relay | Mesh / WebSocket-linked networks; public channels; backbone for apps | “Decentralized crypto mesh”; unfalsifiable security claims |
| Inference | Cost barrier = backend competition; seeking nonprofit capacity | Promising free unlimited frontier models |
| Donations | Future educational / utility expansion when legally ready | Soliciting deductible gifts before recognition |
| Brand | Clevertree; Clever Tree OS | CleverTree; implying Clevertree = QuizGate Foundation |

══════════════════════════════════════
DESIGN DIRECTION
══════════════════════════════════════
- One composition in the first viewport: brand Clevertree as hero-level signal + one headline + one short supporting sentence + one primary CTA group + one dominant visual idea (utility / education / mesh — not a dashboard of cards).
- Prefer a civic / educational visual language. Avoid default AI brochure clichés: purple-on-white gradients, warm cream + terracotta serif brochure, broadsheet hairline newspaper layouts, neon glow, dark-mode-first cyberpunk, emoji clusters, floating promo badges.
- Existing Clevertree tree mark / navy may be adapted; label any new mark as optional concept.
- Hero art: concept illustration OK; label concept vs product screenshot. Do not fake live utility dashboards.
- Cards: default no cards in hero. Project grid only after the story earns it; QuizGate should visually outrank other projects (featured band, not equal tile).
- Motion: note 2–3 subtle intentional motions for implementers; honor prefers-reduced-motion.
- Responsive: desktop + mobile previews required.

══════════════════════════════════════
DELIVERABLES (kit package)
══════════════════════════════════════
Produce a complete reviewable marketing kit folder named `clevertree-kit-v1/` with:

1. `KIT_README.md` — how to review, IA, launch blockers / destination resolution table, what not to touch.
2. `copy/positioning.md` — north star, hierarchy, claim boundaries table, glossary (public utility, SI, Relay mesh, QuizGate, Clevertree LLC vs nonprofit intent).
3. `copy/home.md` — full homepage copy in section order.
4. `copy/secondary-pages.md` — guidance for /resume (leave), any about/mission deep links, what to demote/delete from current home.
5. `copy/seo.json` — title, description, OG, proposed FAQ topics (5–8).
6. `design/guide.md` + `design/tokens.css` (+ optional tokens.json) — palette, type, spacing, components.
7. `template/index.html` + `template/style.css` — static semantic reference (no build / no framework required to preview). Anchor-section home. Real URLs from the inventory — minimize placeholders; if unknown, list in a TODO table instead of fake links.
8. `assets/` — concept hero (SVG/PNG), optional wordmark, favicon, OG 1200×630.
9. `preview/` — rendered PNGs: desktop-hero, desktop-full, mobile-hero, mobile-full (and tablet if useful). These are mockups, not proof the live site looks like this.
10. Short “migration checklist” for developers integrating into clevertree-site (preserve Relay/CleverScript publish path; don’t break `?embed=1`; don’t redesign product apps).

Also include in copy:
- Positioning one-liner + 2-sentence pitch.
- Explicit CTA set: Explore QuizGate · Learn about Relay · (optional) Open Chat · GitHub · Contact.
- List of what to demote/delete from current home.

Tone: calm, civic, education-forward, honest. Not crypto. Not SI-hype. Not a résumé splash page.

══════════════════════════════════════
OUTPUT FORMAT
══════════════════════════════════════
Return the kit as a downloadable zip (or clearly structured file tree if zip unavailable). Start KIT_README with the creative direction one-liner. End with an explicit “ready to implement / not ready” checklist and remaining unknowns.
```

## After the kit returns

1. Review `preview/*.png` + `copy/positioning.md` claim table.
2. Correction pass if hierarchy, nonprofit honesty, or QuizGate feature weighting is wrong (same pattern as QuizGate kit v2).
3. Only then implement into `clevertree-site` and publish per `AGENTS.md` (`release` + matching `main`).
