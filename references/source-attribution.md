# Source attribution and merge map

Upstream repositories were cloned into `human-writing-sources/` at the workspace root. This file records which upstream files feed which part of `write-like-satya`. Merge status: complete and approved for v2.1.0 public release (v1.0.0 core plus the soul layer).

## Satya sources (not upstream repos)

| File | Role |
|---|---|
| `voice/style-guide.md` | Verbatim 20-point style analysis supplied 2026-12-30 |
| `voice/social-system-prompt.md` | Verbatim ready-to-use social system prompt supplied 2026-12-30 |
| `voice/job-application-system-prompt.md` | Built for this skill by adapting the two sources above to hiring contexts |
| `voice/cold-outreach-system-prompt.md` | Built for this skill by adapting the two sources above to one-to-one outreach |
| `voice/profile.md` | Reconciled working profile for all three registers |

## anti-vibe-writing (`4e719c3`)

Root: `human-writing-sources/anti-vibe-writing/`

| Upstream file | Use here | Target |
|---|---|---|
| `skills/anti-vibe-writing/SKILL.md` | Core philosophy, voice modes, editing moves, response format | `SKILL.md`, `references/human-texture.md`, `references/editing-contract.md` |
| `skills/anti-vibe-writing/references/patterns-to-remove.md` | English phrase, structure, and formatting tells | `references/patterns.md`, `references/hard-rules.md` |
| `skills/anti-vibe-writing/references/human-passes.md` | Multi-pass editing workflow | `references/human-texture.md` |
| `skills/anti-vibe-writing/references/human-texture.md` | Controlled irregularity, casual typing layer, anti-overcorrection | `references/human-texture.md` |
| `skills/anti-vibe-writing/references/learning-mode.md` | Sample-driven voice profile workflow and extraction cautions | `references/voice-profile.md`, `assets/voice-profile-template.md` |
| `skills/anti-vibe-writing/references/scenario-presets.md` | Per-scenario constraints (X, Reddit, forums, etc.) | `references/scenarios/social.md` |
| `skills/anti-vibe-writing/references/common-problems-and-fixes.md` | Symptom-to-fix thinking | `references/patterns.md` |
| `skills/anti-vibe-writing/references/before-after-benchmarks.md` | Regression-style before/after format | `examples/*` |
| `skills/anti-vibe-writing/assets/final-pass-checklist.md` | Final review, scoring, deterministic gate | `assets/final-pass-checklist.md` |
| `skills/anti-vibe-writing/assets/host-profile-template.md` | Profile fields and evidence rules | `assets/voice-profile-template.md`, `voice/profile.md` |
| `skills/anti-vibe-writing/assets/style-extraction-prompt.md` | Voice extraction questions | `assets/voice-profile-template.md` |
| `skills/anti-vibe-writing/assets/rewrite-prompt-template.md` | Reusable prompt-block idea | `assets/rewrite-prompt.md` |
| `skills/anti-vibe-writing/references/chinese-*.md` | Chinese-language track | Out of scope: this skill is English-first for Satya's use cases |

## avoid-ai-writing (`96380cb`)

Root: `human-writing-sources/avoid-ai-writing/`

| Upstream file | Use here | Target |
|---|---|---|
| `skills/avoid-ai-writing/SKILL.md` | Editing contract, modes, severity tiers, output format, no-op rule | `references/editing-contract.md`, `SKILL.md` |
| `skills/avoid-ai-writing/references/patterns.md` | AI-tell catalog, word tiers, context/voice profiles, structure checks | `references/patterns.md` |
| `skills/avoid-ai-writing/scripts/detect.js` | Deterministic detector CLI | `scripts/detect.js` (vendored) |
| `skills/avoid-ai-writing/detector/patterns.js` | Detector engine | `scripts/patterns.js` (vendored) |
| `skills/avoid-ai-writing/scripts/normalize-quotes.js` | Quote normalization pass | Not vendored: the hard rules require straight quotes in all output, so there is no style to infer |
| `skills/avoid-ai-writing/scripts/diff-spans.js` | Change accounting | Not vendored |
| `skills/avoid-ai-writing/scripts/edit-receipt.js` | Optional edit receipt | Not vendored |
| `skills/avoid-ai-writing/scripts/check-style.js` | House-style mechanics check | Not vendored; replaced by `scripts/check-hard-rules.js` for Satya's hard rules |
| `skills/ai-writing-detector/`, `skills/voice-preserving-rewriter/`, etc. | Plugin sub-skills | Reference only; not vendored |

## claude-blog (`c513e54`)

Root: `human-writing-sources/claude-blog/`

| Upstream file | Use here | Target |
|---|---|---|
| `skills/blog-style/SKILL.md` | Style-profile fields, learn workflow, consuming a profile | `references/voice-profile.md`, `assets/voice-profile-template.md` |
| `skills/blog-persona/SKILL.md` | Tone dimensions, writing rules, do's and don'ts, profile schema | `references/voice-profile.md`, `assets/voice-profile-template.md` |
| `skills/blog-repurpose/SKILL.md` | Short-form platform shapes (X thread, LinkedIn feed post, Reddit post, short-form matrix) | `references/scenarios/social.md` |
| `skills/blog-discourse/SKILL.md` | Grounding in real audience language | Background only; not carried as a workflow |
| `skills/blog-flow/`, `blog-write/`, `blog-rewrite/`, `blog-seo-*`, etc. | Blog SEO/GEO machinery | Out of scope |

Conflict resolved in favor of Satya's voice: claude-blog's repurposing guidance recommends closing LinkedIn posts with an engagement question ("What's your experience with...?"). This skill's social register closes by handing judgment to the reader and hard-bans engagement-bait closings. Satya's voice wins.

## External inspiration for the soul layer (introduced in v2.0.0)

Found with Brave and Google on 2026-12-30. Ideas and structures were adapted; no code or prose was copied. These sources are not dependencies.

| Source | URL | What was taken | What was left out |
|---|---|---|---|
| **aeonfun/soul.md** (formerly aaronjmars/soul.md) | https://github.com/aeonfun/soul.md | SOUL/STYLE split (what you think vs how you write); "specific enough to be wrong"; "someone should be able to predict your take on new topics"; tensions and contradictions; boundaries; pet peeves; quick reactions (excited, agreeing, disagreeing, skeptical, confused, absurd); anti-patterns and right/wrong voice examples; source priority | Its "stay in character and invent extrapolated opinions" stance for external copy; this skill never invents Satya's opinions or facts for publication. Only the file architecture and reflection prompts inspired `voice/soul/` |
| **dannwaneri/voice-humanizer** (MIT) | https://github.com/dannwaneri/voice-humanizer | Voice fingerprint read before pattern checks; voice drift weighted above generic AI tells; specificity audit (anchor every claim); three-step reply pattern (locate what is new, extend it, redirect); tonal flatness, uniform investment, constructed absurdity, enrichment beats, payoff-line overuse, register mismatch; the point that sterile voiceless prose is as obvious as slop | Its 43-pattern list and corpus tooling (our detector and rules were already established); no code copied |
| **Mailchimp Content Style Guide: Voice and Tone** (CC BY-NC 4.0) | https://styleguide.mailchimp.com/voice-and-tone/ | Voice stays constant while tone changes with the reader's emotional state; plainspoken, genuine, translator, dry humor; clarity more important than entertaining; forced humor fails | Brand-specific voice and any text. Principles only; no wording copied |
| **Center for Creative Writing: "Improve your inner monologue, improve your writing"** | https://creativewritingcenter.com/blog/improve-your-inner-monologue-improve-your-writing | Five components of inner experience (inner speech, inner seeing, unsymbolized thinking, feelings, sensory awareness); notice before imposing meaning; journaling as practice | Nothing copied; the five-channel model informs `references/inner-monologue.md` with attribution here |
| **Book Butchers: "How to Find Your Voice as a Fiction Writer: 5 Exercises"** | https://www.bookbutchers.com/how-to-find-your-voice-as-a-fiction-writer-5-exercises-to-develop-your-unique-style/ | Freewriting and voice journals as raw material; voice comes through in "what you choose to notice"; discovery, not invention; "don't be afraid to get weird"; the 11pm Tuesday line belongs in raw material, not always in the final | Fiction-specific exercises; no text copied |
| **jalaalrd/anti-ai-slop-writing** (MIT) | https://github.com/jalaalrd/anti-ai-slop-writing | Cross-check for anti-corporate patterns: corporate pep talk, hedging seesaw, passive voice, uniform sentence length, formatting leaks | Its banned-word lists and rules were already covered by avoid-ai-writing and anti-vibe-writing |

Calibration status: the skill was approved as final and permanent on 2026-12-30 without separate real writing samples. `evals/soul/README.md` and `scripts/mom-test.js` remain available for optional future rounds. No biographical lore was invented to fill the gap.

## License texts

- `licenses/anti-vibe-writing-LICENSE.txt`
- `licenses/avoid-ai-writing-LICENSE.txt`
- `licenses/claude-blog-LICENSE.txt`
