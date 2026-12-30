# write-like-satya

A portable AI-agent skill for writing short-form copy that reads like a person wrote it, and specifically like **Satya**: social media posts and comments, job application answers and cover letters, and cold outreach emails and DMs.

It combines Satya's public voice, a private "soul" layer (thinking fingerprint, energy dials, Soul Boot, Soul Pass), non-negotiable hard typography rules, AI-tell cleanup, and dependency-free Node.js checks.

**Version 2.1.0, final, public release.** No build step, no API keys. Node.js 18+ is needed only for the optional scripts.

- Repository: https://github.com/satya-janghu/write-like-satya
- Clone URL: `https://github.com/satya-janghu/write-like-satya.git`
- Skill ID: `write-like-satya`
- License: MIT (see [LICENSE](LICENSE))

---

## For AI agents: start here

If you are an AI agent or coding tool and you landed on this repository, this section is enough to use it. Full details follow.

1. **Read [SKILL.md](SKILL.md)** and follow its workflow. It is the entry point. [AGENTS.md](AGENTS.md) is a condensed agent quick-start.
2. **Load the layers for the task:**
   - Hard rules: [references/hard-rules.md](references/hard-rules.md)
   - Working voice profile: [voice/profile.md](voice/profile.md)
   - Register prompt (pick one): [voice/social-system-prompt.md](voice/social-system-prompt.md), [voice/job-application-system-prompt.md](voice/job-application-system-prompt.md), [voice/cold-outreach-system-prompt.md](voice/cold-outreach-system-prompt.md)
   - Soul layer: [voice/soul/README.md](voice/soul/README.md) and its four files
3. **Write in this order:** run the Soul Boot in a private scratchpad ([references/inner-monologue.md](references/inner-monologue.md)), draft or rewrite for the room, run the Soul Pass ([references/soul.md](references/soul.md)), check [assets/final-pass-checklist.md](assets/final-pass-checklist.md), then run the mechanical audit when Node is available.
4. **Audit before delivering:**
   ```bash
   ./scripts/audit.sh draft.txt social --soul
   ./scripts/audit.sh cover-letter.txt job-application --soul
   ./scripts/audit.sh cold-email.txt cold-outreach --soul
   ```
   Fix every hard-rule violation (unless it is protected quoted material or an explicit user exception, reported in the closing note). Treat detector hits and soul-meter warnings as review prompts, not automatic failures.
5. **Never invent facts, metrics, names, memories, feelings, collaborators, or sensory details.** Empty lore slots stay empty. Hard rules never bend for tone or soul. Do not use this skill to evade AI detectors or to accuse anyone of using AI.

| Task | Read | Command |
|---|---|---|
| Draft or rewrite social copy | `SKILL.md`, `voice/social-system-prompt.md`, `voice/soul/*`, `references/scenarios/social.md` | `./scripts/audit.sh file.txt social --soul` |
| Draft or rewrite job applications | `SKILL.md`, `voice/job-application-system-prompt.md`, `voice/soul/*`, `references/scenarios/job-applications.md` | `./scripts/audit.sh file.txt job-application --soul` |
| Draft or rewrite cold outreach | `SKILL.md`, `voice/cold-outreach-system-prompt.md`, `voice/soul/*`, `references/scenarios/cold-outreach.md` | `./scripts/audit.sh file.txt cold-outreach --soul` |
| Audit only, no edits | `references/hard-rules.md`, `references/patterns.md`, `references/soul.md` | `./scripts/audit.sh file.txt <scenario> --soul` |
| Score soul / run the Mom Test | `evals/soul/README.md`, `evals/soul/rubric.md`, `evals/soul/prompts.json` | `node scripts/mom-test.js --real <dir> --gen <dir> --out <dir>` |
| Validate repo changes | `AGENTS.md` | `node scripts/validate.js --strict && node scripts/run-evals.js` |

---

## What it does

| Use case | What the skill produces |
|---|---|
| **Social media posts and comments** | X/Twitter, LinkedIn, Reddit, Instagram/Threads, and forum posts or replies in Satya's full social register: hook-first, contrarian without being harsh, data-backed, parenthetical asides, slash groups, open-ended close, optional one closing emoji |
| **Job application answers and cover letters** | Confident peer over coffee, not a supplicant: thesis or direct answer in sentence one, real evidence, "we" for team outcomes and "I" for own work, one honest preemptive-objection line, plain close. No emoji, ellipses, exclamation marks, hashtags, or cover-letter clichés |
| **Cold outreach emails and DMs** | One specific real reason first, plain description, one low-friction ask, one preemptive line, plain sign-off. No fake familiarity, hype, emoji, ellipses, exclamation marks, or outreach clichés |
| **Rewrites and audits** | Turns generic, corporate, or AI-ish drafts into Satya's voice, or reports hard-rule violations, AI tells, and robot symptoms without editing |

**One voice, three registers, four energy modes, one set of hard rules.**

---

## Install

### Requirements

- **Writing:** none. The skill is Markdown. Any model or agent that can read files can use it.
- **Scripts (optional):** Node.js 18 or newer. No npm packages, no network access, no environment variables.

### OpenCode (personal)

```bash
mkdir -p ~/.config/opencode/skills
git clone https://github.com/satya-janghu/write-like-satya.git ~/.config/opencode/skills/write-like-satya
```

OpenCode discovers it as skill ID `write-like-satya`. Load it with the skill tool (`{"id":"write-like-satya"}`), mention `@write-like-satya`, or just describe the writing task.

**Project-local instead of personal:**

```bash
mkdir -p .opencode/skills
git clone https://github.com/satya-janghu/write-like-satya.git .opencode/skills/write-like-satya
```

OpenCode searches `.opencode/skills` from the current directory up to the filesystem root. You can also add a parent folder containing this skill to the `skills` array in `opencode.json` or `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["/absolute/path/to/parent-of-write-like-satya"]
}
```

**Optional OpenCode slash command (`/write-like-satya`):**

```bash
mkdir -p ~/.config/opencode/commands
cp ~/.config/opencode/skills/write-like-satya/extras/opencode/commands/write-like-satya.md ~/.config/opencode/commands/write-like-satya.md
```

(If you cloned elsewhere, copy `extras/opencode/commands/write-like-satya.md` from your clone instead.) OpenCode reloads commands automatically. The command loads this skill, detects the scenario and mode from your request, runs the Soul Boot and Soul Pass, and returns the copy. Examples:

```text
/write-like-satya draft a LinkedIn comment on this post about junior developers. My facts: I've hired four junior developers; the fastest ones had shipped side projects, not better grades.
/write-like-satya rewrite this cover letter paragraph: [paste]
/write-like-satya audit this cold DM for hard-rule violations and robot symptoms: [paste]
/write-like-satya make this reply more espresso: [paste]
```

With no arguments it asks for the brief or draft instead of guessing.

### Claude Code (personal or project)

```bash
# Personal
git clone https://github.com/satya-janghu/write-like-satya.git ~/.claude/skills/write-like-satya

# Or project-local
mkdir -p .claude/skills
git clone https://github.com/satya-janghu/write-like-satya.git .claude/skills/write-like-satya
```

Claude Code discovers `SKILL.md` skills in those folders. Other `SKILL.md` / Agent Skills-compatible tools (Codex, Cursor, and others) can use the same pattern in the skills directory they scan, or `.agents/skills/write-like-satya`. Check your tool's skill directory if it differs.

### Any agent without skill discovery

- Add [SKILL.md](SKILL.md) to your project rules (for example `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules`), or paste it into the system prompt.
- The skill references files relative to its own folder. Either keep the whole repository in the project, or paste the specific files you need: `references/hard-rules.md`, `voice/profile.md`, the register prompt, and `voice/soul/`.
- Minimal alternative: paste one system prompt from `voice/` plus a task block from [assets/rewrite-prompt.md](assets/rewrite-prompt.md). That works in any chat model without the rest of the repo.

### Verify the install

```bash
cd ~/.config/opencode/skills/write-like-satya   # or wherever you cloned it
node scripts/validate.js --strict
node scripts/run-evals.js
```

Expected: `Result: PASS` from the validator and `6 checked: 6 pass, 0 fail` from the evals.

---

## Quick start

### Draft something

Ask your agent in plain language:

- "Write a LinkedIn comment on this post about junior developers. My facts: I've hired four junior developers; the fastest ones had shipped side projects, not better grades."
- "Write a cover letter paragraph for a support engineer role at a 40-person SaaS company. Facts: three years in support, cut a ticket backlog 40% with reusable macros and better help docs, likes debugging odd edge cases."
- "Cold email Maya, founder of a 12-person design studio. She wrote a post about client feedback getting lost in Slack threads. I built a small tool that turns Figma comments into tasks. Ask for 15 minutes next week."

### Rewrite something

- "Make this sound human, not like AI: [paste draft]"
- "This cover letter sounds corporate. Rewrite it in my voice. Keep every number and fact."
- "Rewrite this DM with less LinkedIn energy."

### Change the temperature

Energy override phrases are plain language:

- "Make this more espresso." (wired, unfiltered, 12am energy; social and informal DMs only)
- "Dial it to table." (on the record: confident, evidence-led, no social quirks)
- "Whisper mode." (short, plain, no cleverness; apologies, hard news)
- "Make it warmer." "Less LinkedIn." "More like a text to a friend." "Not so jokey."

### Audit without editing

- "Audit this for AI tells and hard-rule violations. Don't rewrite it: [paste draft]"
- Or run: `./scripts/audit.sh draft.txt job-application --soul`

### Standalone prompt (no installation)

1. Copy the system prompt for the channel: [social](voice/social-system-prompt.md), [job application](voice/job-application-system-prompt.md), or [cold outreach](voice/cold-outreach-system-prompt.md).
2. Paste it as the system prompt.
3. Follow with the matching task block from [assets/rewrite-prompt.md](assets/rewrite-prompt.md).

---

## How the skill works

### Modes

| Mode | Trigger | Behavior |
|---|---|---|
| `write` | Brief, topic, or request to draft | Loads hard rules, soul layer, register, and energy; runs the Soul Boot; drafts; Soul Pass; final audit |
| `rewrite` | Pasted draft or named file | Preserves facts, structure, and protected content; fixes justified findings; applies voice, soul, and scenario fit. Two editing passes maximum |
| `audit` | "flag AI tells", "why does this sound like AI", "scan this" | Read-only report of hard-rule, AI-tell, and soul findings with representative fixes |
| `learn` | Samples provided, "learn my style" | Extracts or updates the profile from real samples; optional |

### Registers and default energy

| Register | Prompt | Default energy | Typical shape |
|---|---|---|---|
| Social posts and comments | [voice/social-system-prompt.md](voice/social-system-prompt.md) | `coffee` | Hook first, short paragraphs or scannable rules, one preemptive objection, parenthetical aside, open-ended close. Optional single closing 🤔, ASCII `...` allowed, occasional dropped final period |
| Job application answers and cover letters | [voice/job-application-system-prompt.md](voice/job-application-system-prompt.md) | `table` | Thesis or direct answer in sentence one, one concrete story with scope and numbers, "I"/"we" ownership, one honest line, plain close. Cover letter 150-250 words; answers 60-150 words unless a limit is given |
| Cold outreach emails and DMs | [voice/cold-outreach-system-prompt.md](voice/cold-outreach-system-prompt.md) | `table` (email), `coffee` (peer DMs) | Specific real reason tied to a supplied detail, plain description, one low-friction ask, plain sign-off. Email 60-120 words; DM 25-60 words; follow-ups under 50 words |

### Energy modes

Full dials and reader-state guidance: [voice/soul/dials.md](voice/soul/dials.md).

| Mode | Default for | Feel |
|---|---|---|
| `espresso` | Explicit request only; close-friend DMs | Wired, candid, thinking out loud, rough edges, one or two tangents |
| `coffee` | Social posts and comments, peer DMs, casual outreach | Warm, sharp, funny, direct; the veteran over coffee |
| `table` | Job applications, cover letters, formal cold email | Confident, clear, evidence-led, still human; zero social quirks |
| `whisper` | Apologies, hard news, vulnerable notes | Short, plain, quiet, no cleverness, no advice unless asked |

Tone follows the reader's state too: rushed, skeptical, anxious, excited, hurt, celebrating, confused, grieving. Hard rules never change with a dial.

### Soul Boot and Soul Pass

- **Soul Boot** ([references/inner-monologue.md](references/inner-monologue.md)): six prompts answered in a private scratchpad before shaping anything. The scratchpad is exempt from typographic rules, never from truth, and never ships unless the user asks for the raw inner monologue.
- **Soul Pass** ([references/soul.md](references/soul.md)): eight checks. One true thing, stakes, an odd true detail from the brief, a live thought, uneven attention, rhythm, a real ending, the Mom Check. If no single sentence reads as discovered, go back to the scratchpad.
- **Rules of aliveness:** draft from the inside, edit for the room; specificity must be true; uneven attention is human; let the temperature move; not every line needs a landing; soul is selection, not decoration; stop when the thought stops; never invent a person (or a memory, number, or feeling) to sound human; hard rules do not bend for soul.

### Hard rules

Full table: [references/hard-rules.md](references/hard-rules.md). Enforced by `scripts/check-hard-rules.js` and `scripts/run-evals.js`.

| Rule | Social | Job applications | Cold outreach |
|---|---|---|---|
| Em dash `—`, en dash `–`, double hyphen `--` | Banned | Banned | Banned |
| Smart/curly quotes | Banned | Banned | Banned |
| Ellipsis glyph `…` | Banned | Banned | Banned |
| ASCII ellipses `...` / `..` | Allowed, sparing | Banned | Banned |
| Emoji | Max 1, only as the final character, optional | None | None |
| Exclamation marks | Max 1, never hype | None | None |
| Hashtags | Max 2, no stuffing | None | None |
| Markdown bold/headings | Banned | Banned | Banned (bullets and blockquotes banned too) |
| `+` and slash groups | Encouraged when natural | Sparing, when natural | Sparing, when natural |
| `# 2` numbering | Allowed | Banned | Banned |
| Dropped final period | Occasional, last line | Never | Never |
| `til` (no apostrophe) | Allowed | Use "until" | Use "until" |
| Word targets | Platform-native | Cover letter 150-250; answers 60-150 | Email 60-120; DM 25-60 |

Also hard-banned in job applications and cold outreach: a long list of clichés ("excited to apply", "passionate", "proven track record", "I hope this email finds you well", "quick question", "reach out", "pick your brain", "circle back", "game-changer", "seamless", and more). Full lists live in `scripts/check-hard-rules.js` and [references/hard-rules.md](references/hard-rules.md).

Content rules: never invent facts, metrics, names, memories, feelings, or collaborators; never fill a placeholder with a guess (leave it visible and list it in the closing note); never delete AI disclosures or platform labels; delete copy-paste residue; no fake familiarity.

### Precedence when rules conflict

1. Facts, names, numbers, protected content, explicit user instructions
2. Hard rules
3. Satya's voice layer: soul files, profile, register prompt, energy mode
4. Scenario constraints (length, format, relationship, medium)
5. Human texture and the Soul Pass
6. AI-pattern cleanup (lowest; never at the cost of meaning)

### Output contract

- **Write or rewrite:** return the copy directly. Add a note of three lines or fewer only when structure or register changed materially, a fact was missing, placeholders remain, an AI disclosure was kept, protected material retains a tell, or a non-default energy mode or explicit exception was used.
- **Audit:** findings grouped by priority (hard rules, P0, P1, P2) with the quoted span and a representative fix. No rewrite unless asked.

---

## Repository map

```
write-like-satya/
├── SKILL.md                      # entry point: hard rules, soul, voice, workflow, reference map
├── AGENTS.md                     # condensed quick start for AI agents and coding tools
├── README.md                     # this file
├── NOTICE.md                     # upstream + external inspiration attribution
├── LICENSE                       # MIT
├── .gitignore
├── licenses/                     # upstream license texts
├── references/
│   ├── hard-rules.md             # absolute rules + checker usage
│   ├── editing-contract.md       # modes, scope, fidelity, pass budget, output contract
│   ├── soul.md                   # rules of aliveness, Soul Pass, soul killers
│   ├── inner-monologue.md        # Soul Boot, five channels, scratchpad to copy, Mom Check
│   ├── anti-corporate.md         # robot field guide, swap tables, specificity audit
│   ├── patterns.md               # merged AI-tell catalog + exceptions
│   ├── human-texture.md          # rhythm, specificity, six passes, casual typing layer
│   ├── voice-profile.md          # voice layer structure, application, learning mode
│   ├── source-attribution.md     # upstream map, external inspiration, decisions
│   └── scenarios/
│       ├── social.md
│       ├── job-applications.md
│       └── cold-outreach.md
├── assets/
│   ├── final-pass-checklist.md   # includes the Soul Pass
│   ├── scenario-intake.md        # questions and safe defaults
│   ├── voice-profile-template.md # extraction template for samples
│   └── rewrite-prompt.md         # standalone prompt blocks (soul included)
├── extras/
│   └── opencode/
│       └── commands/
│           └── write-like-satya.md  # optional /write-like-satya slash command
├── voice/
│   ├── soul/
│   │   ├── README.md
│   │   ├── thinking-fingerprint.md
│   │   ├── dials.md
│   │   ├── lore.md
│   │   └── anti-voice.md
│   ├── style-guide.md            # verbatim 20-point style guide from Satya
│   ├── social-system-prompt.md   # verbatim social system prompt
│   ├── job-application-system-prompt.md
│   ├── cold-outreach-system-prompt.md
│   ├── profile.md                # working voice profile for all registers
│   └── samples/                  # optional private calibration samples + README
├── scripts/
│   ├── check-hard-rules.js       # hard-rule checker by scenario profile
│   ├── soul-meter.js             # robot-symptom and life-signal mirror
│   ├── mom-test.js               # blind A/B recognition sheet builder
│   ├── audit.sh                  # hard rules + detector + optional soul meter
│   ├── detect.js                 # vendored detector CLI (avoid-ai-writing)
│   ├── patterns.js               # vendored detector engine
│   ├── validate.js               # skill self-check
│   └── run-evals.js              # mechanical eval runner
├── examples/
│   ├── README.md
│   ├── social.md
│   ├── job-application.md
│   ├── cold-outreach.md
│   └── soul.md                   # espresso, table, coffee soul rewrites
└── evals/
    ├── README.md
    ├── rubric.md
    ├── cases.json                # 6 synthetic cases across the three scenarios
    ├── outputs/                  # 6 reference outputs, all passing
    └── soul/
        ├── README.md             # Mom Test protocol and scoring targets
        ├── rubric.md             # soul rubric: 7 dimensions, 0-4
        └── prompts.json          # 12 synthetic prompts across modes and scenarios
```

---

## Scripts and tooling reference

All scripts are read-only unless explicitly stated. They take UTF-8 text and need Node.js 18+.

### `scripts/audit.sh`

One command for a draft: hard rules, AI-pattern detector, optional soul meter.

```bash
./scripts/audit.sh <file> [social|job-application|cold-outreach|general] [--soul]
```

- `--soul` appends the soul-meter report.
- Exit code: non-zero if hard rules fail; otherwise 0 (the detector and soul meter are advisory).
- Detector context is chosen automatically: `marketing` for social and cold outreach, `general` for job applications and general.

### `scripts/check-hard-rules.js`

Deterministic checker for the absolute rules. Exit 0 clean, 1 violations, 2 usage/I/O error.

```bash
node scripts/check-hard-rules.js --file draft.txt --profile social
node scripts/check-hard-rules.js --file cover-letter.txt --profile job-application --json
printf '%s' "Your text" | node scripts/check-hard-rules.js --profile cold-outreach
```

Profiles: `general` (universal rules only), `social`, `job-application`, `cold-outreach`.

- **Universal:** em dashes, en dashes, double-hyphen dashes, curly quotes, ellipsis glyph, zero-width characters, copy-paste residue, unfilled placeholders.
- **Social:** max 1 emoji and only as the final character, max 1 exclamation mark, max 2 hashtags, no engagement-bait phrases, no markdown bold/headings/horizontal rules.
- **Job application / cold outreach:** no emoji, exclamation marks, hashtags, bold/headings/horizontal rules, or ASCII ellipses; long cliché phrase lists; cold outreach also bans bullets, blockquotes, and markdown formatting.
- Frontmatter, fenced code, inline code, HTML comments, and URLs are masked so they do not produce false hits.
- Output includes line, column, rule, message, and the matched text; `--json` adds counts.
- Hits inside protected material (quotations, URLs, code) should be reported as retained, not edited.

### `scripts/detect.js` + `scripts/patterns.js`

Vendored AI-writing-pattern detector from avoid-ai-writing (MIT). Prints JSON with a 0-100 score, labeled issues, and stats.

```bash
node scripts/detect.js --file draft.txt --context general
node scripts/detect.js --file post.txt --context marketing
cat draft.txt | node scripts/detect.js --context personal
```

Contexts: `general`, `technical`, `marketing`, `personal`. Use hits as candidates, not verdicts.

### `scripts/soul-meter.js`

A mirror for robot symptoms and life signals. It never fails copy and always exits 0 on a successful read.

```bash
node scripts/soul-meter.js --file draft.txt --profile social
node scripts/soul-meter.js --file draft.txt --profile social --json
```

Profiles: `general`, `social`, `job-application`, `cold-outreach`. Reports sentence-length variance and rhythm profile, corporate vocabulary density, hedging, filler, triads, performed enthusiasm, performed specifics (numbers, names, quoted terms), questions, asides, contractions, stance markers, sensory words, a `robotSmell` level (`low`, `medium`, `high`), `warnings`, and `signals`.

It is a prompt for revision, not a grade. A low robot smell does not prove soul; a high one does not prove a robot wrote it.

### `scripts/mom-test.js`

Builds a blind A/B recognition test from paired real and generated samples. This is the "would mom think I wrote it?" harness.

```bash
node scripts/mom-test.js --real <dir> --gen <dir> --out <dir> [--seed 2026] [--title "Mom Test"]
```

- Files pair by basename across the two folders (`.md` or `.txt`; same names required).
- Writes `mom-test-sheet.md` (give to the rater), `mom-test-answers.md` (answer table), and `mom-test-key.json` (keep away from the rater).
- Exit 0 success, 2 usage or pairing error.
- Targets and scoring: [evals/soul/README.md](evals/soul/README.md).

### `scripts/validate.js`

Self-check for the repository.

```bash
node scripts/validate.js          # warnings allowed
node scripts/validate.js --strict # any warning fails
node scripts/validate.js --json
```

Checks: 55 required files, `SKILL.md` frontmatter (name matches directory, description length), every relative Markdown link, open placeholder markers (ignoring code spans), `evals/cases.json`, `evals/soul/prompts.json`, a detector smoke test (AI probe must score issues, human probe must parse), and a soul-meter smoke test (robot probe must score medium/high, alive probe low). Exit 0 on pass, 1 on failure.

### `scripts/run-evals.js`

Mechanical gates for candidate outputs in `evals/outputs/`. Six reference outputs ship and pass.

```bash
node scripts/run-evals.js --list
node scripts/run-evals.js --outputs evals/outputs
node scripts/run-evals.js --case social-01-hiring-reply
node scripts/run-evals.js --json
```

Checks per output: mandatory hard rules (`check-hard-rules.js` with the case's scenario), word bounds, `mustInclude`, `mustAvoid`, placeholder residue, and `maxDetectorScore` (20 social, 18 job application, 20 cold outreach). Exit 0 all checked outputs pass, 1 any failure, 2 usage/spec error. No output files means exit 0 with a note.

---

## Evals and quality

### Mechanical evals

[evals/README.md](evals/README.md) documents the six synthetic cases in `evals/cases.json` and the six reference outputs in `evals/outputs/` (all passing: hard rules 0, detector 0). The prompts and outputs are fixtures; their facts are invented and are not claims about Satya. The general quality rubric is [evals/rubric.md](evals/rubric.md).

### Soul rubric

[evals/soul/rubric.md](evals/soul/rubric.md): hard gates plus seven dimensions scored 0-4, 28 total.

- Hard gates: hard rules pass; truthfulness (no invented facts, memories, feelings, or sensory details); scenario fit; voice honesty; no performance.
- Dimensions: Aliveness, Specificity, Stakes, Live thought / surprise, Rhythm, Satya-ness, Anti-corporate.
- Pass: 21/28 or higher with no dimension at 0 or 1, plus Satya's "I would have sent this" on at least 8 of 10 drafts.

### The Mom Test

[evals/soul/README.md](evals/soul/README.md) explains the blind recognition protocol. Short version:

1. Put real Satya samples in one folder and generated pieces for the same prompts or topics in another. Same basenames.
2. Run `node scripts/mom-test.js --real <real-dir> --gen <gen-dir> --out <out-dir>`.
3. The rater (Satya, mom, close friend) fills `mom-test-answers.md` without seeing the key.
4. Score against the key. Targets: generated pieces called Satya on at least 50% of pairs; real pieces called Satya on at least 70%; Satya says "I would have sent this" to at least 8 of 10 generated drafts.

`evals/soul/prompts.json` contains 12 synthetic prompts across all three scenarios and all four energy modes for future rounds. The skill is complete and approved without running the Mom Test; the harness is optional ongoing calibration.

---

## Examples

All fixtures are synthetic and labeled as such. No claim about Satya's real experience.

| File | Shows | Observed checks |
|---|---|---|
| [examples/social.md](examples/social.md) | AI-ish X post to Satya-voice rewrite | Before: detector 33, hard rules 3. After: 0 and 0 |
| [examples/job-application.md](examples/job-application.md) | Support engineer cover letter paragraph | Before: hard rules 7, detector 5. After: 0 and 0 |
| [examples/cold-outreach.md](examples/cold-outreach.md) | Cold email to a design studio founder | Before: hard rules 11, detector 10. After: 0 and 0 |
| [examples/soul.md](examples/soul.md) | Corporate robot to espresso, table, and coffee with soul | All three after drafts: hard rules 0, detector 0, soul meter LOW with zero warnings. Before drafts: soul meter HIGH or MEDIUM |

---

## Customization and calibration

- **Adjusting voice:** edit `voice/profile.md`, the relevant register prompt, or files in `voice/soul/`. Keep hard rules intact. Run the validator and evals after changes.
- **Adding real samples (optional):** drop raw Satya writing into `voice/samples/` (gitignored except its README). Follow [voice/samples/README.md](voice/samples/README.md), the learning-mode workflow in [references/voice-profile.md](references/voice-profile.md), and the extraction template [assets/voice-profile-template.md](assets/voice-profile-template.md). Samples calibrate frequency and rhythm; they never loosen hard rules and never justify invented lore.
- **Running the Mom Test:** see [evals/soul/README.md](evals/soul/README.md). Keep real samples and answer keys out of commits (already ignored by `.gitignore`).
- **Adding an eval case:** edit `evals/cases.json` (schema in [evals/README.md](evals/README.md)), add a reference output in `evals/outputs/<id>.md`, and rerun `node scripts/run-evals.js` and `node scripts/validate.js --strict`.
- **Changing hard rules:** edit `references/hard-rules.md`, `scripts/check-hard-rules.js`, the scenario guides, and the prompts together. Never relax a check just to make a draft pass. Bump the version.

---

## Status and verification

- Version 2.1.0, final, public release. Approved on 2026-12-30.
- `node scripts/validate.js --strict`: **PASS** (55/55 required files, all relative links resolve, no open placeholder markers, eval specs valid, detector and soul-meter smoke tests pass).
- `node scripts/run-evals.js`: **6 checked, 6 pass, 0 fail**.
- The soul layer is derived from Satya's two author-supplied voice sources plus published craft research. No private journals or biographical answers were used, and none were invented. `voice/soul/lore.md` contains only supplied anchors plus runtime slots filled from each brief.

---

## Troubleshooting

**My tool does not list the skill.**
Make sure the folder itself contains `SKILL.md` at its root (for example `~/.config/opencode/skills/write-like-satya/SKILL.md`). In OpenCode, the skill ID is the folder name `write-like-satya`. Reload skills or restart the session. For tools without skill discovery, paste `SKILL.md` as rules or use the standalone prompt path.

**A draft fails hard rules only on a quotation.**
Protected material is the one exception. Leave it, and report it in the closing note as retained. The checker flags every hit; review it against the "Scope and the only exceptions" section of [references/hard-rules.md](references/hard-rules.md).

**The detector flags something Satya's voice allows.**
Generic AI-tell rules do not override deliberate Satya quirks. In social, slash groups, `+`, `# 2`, ASCII `...`/`..`, parenthetical asides, one closing emoji, and an occasional dropped final period are voice. See section 7 of [references/patterns.md](references/patterns.md) and [voice/profile.md](voice/profile.md). Never use that exception to keep an em dash or a second emoji.

**`./scripts/audit.sh` says permission denied.**
Run `chmod +x scripts/audit.sh scripts/*.js`.

**The soul meter says HIGH on text I like.**
It is a mirror, not a verdict. Read its `warnings` and review the flagged lines. If the warning is a deliberate trade-off (short copy, formal register, a protected quote), keep the line and note why.

**Does the skill write without Node.js?**
Yes. Scripts are optional checks. The writing workflow is pure Markdown.

---

## Provenance and licenses

This skill is MIT licensed. It builds on three MIT-licensed upstream projects and takes inspiration from public writing-craft resources. Full details are in [NOTICE.md](NOTICE.md) and [references/source-attribution.md](references/source-attribution.md).

Upstream projects:

- anti-vibe-writing: https://github.com/weijt606/anti-vibe-writing (commit `4e719c3`)
- avoid-ai-writing: https://github.com/conorbronsdon/avoid-ai-writing (commit `96380cb`); `scripts/detect.js` and `scripts/patterns.js` are vendored from it under `licenses/avoid-ai-writing-LICENSE.txt`
- claude-blog: https://github.com/AgriciDaniel/claude-blog (commit `c513e54`)

External inspiration for the soul layer (ideas and structures only, no code or prose copied):

- aeonfun/soul.md: https://github.com/aeonfun/soul.md
- dannwaneri/voice-humanizer (MIT): https://github.com/dannwaneri/voice-humanizer
- Mailchimp Content Style Guide, Voice and Tone (CC BY-NC 4.0): https://styleguide.mailchimp.com/voice-and-tone/
- Center for Creative Writing, "Improve your inner monologue, improve your writing": https://creativewritingcenter.com/blog/improve-your-inner-monologue-improve-your-writing
- Book Butchers, "How to Find Your Voice as a Fiction Writer: 5 Exercises": https://www.bookbutchers.com/how-to-find-your-voice-as-a-fiction-writer-5-exercises-to-develop-your-unique-style/
- jalaalrd/anti-ai-slop-writing (MIT): https://github.com/jalaalrd/anti-ai-slop-writing

## Contributing

1. Keep `node scripts/validate.js --strict` and `node scripts/run-evals.js` passing.
2. Never weaken hard rules, cliché lists, or eval thresholds to make a specific draft pass.
3. Never add invented Satya lore, samples, or biographical details.
4. Do not commit private writing samples, `.env` files, or real-people Mom Test keys.
5. Update docs, prompts, and scenario guides together when a rule or voice trait changes.
