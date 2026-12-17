# clevertree.net — Clevertree

Hub for **Clevertree**: standing up a nonprofit for high-quality **SI / AI as a public utility** — free for the public forever; fees only for private use. Stack: **Clever Tree OS** + **Relay** + public-channel products (Chat, QuizGate, MyProblem, Paradigm Threat).

**Assistants:** start at [`AGENTS.md`](AGENTS.md). Shared mission: `~/dev/relay/clevertree-llc-plan/00-mission.md`.

## Site map

| Path | Content |
|------|---------|
| `/` | Mission landing — TreeGrow brand, live embeds (Chat + SongWalker), key projects |
| `/resume.md` | Ari Asulin résumé + client sites (Skinner, Gordonston) |

## Active Projects

- **[QuizGate](https://quizgate.app)** — Android-first Hard quiz unlock (earn screen time; first-access + math; daily anonymous stats → next-day patches; no ads/IAP). Source: [GitLab](https://gitlab.com/clevertree/quizgate).
- **[MyProblem](https://myproblem.app)** — Case intake and investigation tooling (photos, tickets, batch AI workers).
- **[Clevertree Chat](https://clevertree.chat)** — Public-channel SI curation; embeds use the **host domain**; only the **page path** selects the channel.
- **[Clever Tree OS / ClevOS](https://clevos.app)** — OS built on the same SI inference-based curation.
- **[Paradigm Threat](https://paradigmthreat.net)** — Investigation files, chronology, and park UI.
- **[Relay](https://relaygateway.net)** — WebSocket-linked peer networks; git-backed hosting across the mesh.

## Embeds

Home demos park-native embeds (`hooks/client/native/*Embed.host.js`):

- **Clevertree Chat** — `data-path` = page subpath; domain = embedding site (`clevertree.net`).
- **SongWalker** — songwalker.net UI iframe. **[SNESology](https://snesology.org)** is the same software (link only).

## Published Libraries

| Library | Description | Links |
|---------|-------------|-------|
| **songwalker-core** | Rust core for the SongWalker music language — lexer, parser, compiler, DSP engine, WASM bindings | [GitHub](https://github.com/clevertree/songwalker-core) · [crates.io](https://crates.io/crates/songwalker_core) |
| **songwalker-js** | JS/TS package: WASM bindings, preset loader, preset browser, Monaco integration | [GitHub](https://github.com/clevertree/songwalker-js) · [npm](https://www.npmjs.com/package/songwalker-js) |
| **hook-transpiler** | JSX/TSX transpiler for Relay hooks | [GitHub](https://github.com/clevertree/hook-transpiler) · [npm](https://www.npmjs.com/package/@clevertree/hook-transpiler) |
| **md2jsx** | Markdown to JSX with custom React components | [GitHub](https://github.com/clevertree/md2jsx) |
| **themed-styler** | Rust/WASM theme / CSS variable engine | [GitHub](https://github.com/clevertree/themed-styler) |

## Links

- Site: [clevertree.net](https://clevertree.net)
- GitHub org: [github.com/clevertree](https://github.com/clevertree)

## Dev notes

Live site is CleverScript on [Relay](https://relaygateway.net) (`hooks/client/`). Embeddable UI is park-native (`hooks/client/native/`). Legacy Next.js under `app/` is local preview only.
