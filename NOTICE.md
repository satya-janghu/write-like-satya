# NOTICE

`write-like-satya` is a derivative work that combines ideas and tooling from three MIT-licensed open-source projects. Their license texts are kept in `licenses/`.

## Vendored code

| File in this skill | Upstream project | Upstream path | Commit |
|---|---|---|---|
| `scripts/detect.js` | avoid-ai-writing | `skills/avoid-ai-writing/scripts/detect.js` | `96380cb` (2026-12-28) |
| `scripts/patterns.js` | avoid-ai-writing | `skills/avoid-ai-writing/detector/patterns.js` | `96380cb` (2026-12-28) |

Copyright (c) 2026 Conor Bronsdon. MIT License, see `licenses/avoid-ai-writing-LICENSE.txt`.

## Reference and adaptation sources

### anti-vibe-writing

- Repository: https://github.com/weijt606/anti-vibe-writing
- Commit: `4e719c3` (2026-12-12)
- Copyright (c) 2026 weijt606. MIT License, see `licenses/anti-vibe-writing-LICENSE.txt`.
- Used for: editorial passes, human texture, voice learning from samples, scenario presets, final checklist.

### avoid-ai-writing

- Repository: https://github.com/conorbronsdon/avoid-ai-writing
- Commit: `96380cb` (2026-12-28)
- Copyright (c) 2026 Conor Bronsdon. MIT License, see `licenses/avoid-ai-writing-LICENSE.txt`.
- Used for: AI-tell catalog, editing contract, context profiles, detector.

### claude-blog

- Repository: https://github.com/AgriciDaniel/claude-blog
- Commit: `c513e54` (2026-12-15)
- Copyright (c) 2025-2026 AgriciDaniel. MIT License, see `licenses/claude-blog-LICENSE.txt`.
- Used for: voice/persona profile structure (blog-style, blog-persona) and short-form platform adaptation notes (blog-repurpose). Blog-specific SEO machinery is out of scope.

See `references/source-attribution.md` for the per-file mapping.

## External inspiration (v2.1.0 soul layer)

Ideas and structure only; no code or prose copied.

- **aeonfun/soul.md** (formerly aaronjmars/soul.md): https://github.com/aeonfun/soul.md. Inspired the soul/style split, quick reactions, tensions, boundaries, and anti-pattern fields in `voice/soul/`.
- **dannwaneri/voice-humanizer** (MIT): https://github.com/dannwaneri/voice-humanizer. Inspired the voice-drift-first stance, specificity audit, and three-step reply test (`references/anti-corporate.md`, `references/inner-monologue.md`, `references/soul.md`).
- **Mailchimp Content Style Guide: Voice and Tone** (CC BY-NC 4.0): https://styleguide.mailchimp.com/voice-and-tone/. Inspired reader-state tone adjustment and the plainspoken/genuine/translator/dry-humor principles.
- **Center for Creative Writing**, "Improve your inner monologue, improve your writing": https://creativewritingcenter.com/blog/improve-your-inner-monologue-improve-your-writing. Inspired the five-channel inner-experience model in `references/inner-monologue.md`.
- **Book Butchers**, "How to Find Your Voice as a Fiction Writer: 5 Exercises": https://www.bookbutchers.com/how-to-find-your-voice-as-a-fiction-writer-5-exercises-to-develop-your-unique-style/. Inspired the freewriting, voice-journal, and "what you choose to notice" guidance.
- **jalaalrd/anti-ai-slop-writing** (MIT): https://github.com/jalaalrd/anti-ai-slop-writing. Cross-check for corporate pep talk, hedging, passive voice, and uniformity patterns.

Details: `references/source-attribution.md`.
