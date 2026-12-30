# AGENTS.md

Repository: `write-like-satya` (https://github.com/satya-janghu/write-like-satya)
Type: portable AI-agent skill (`SKILL.md`) plus dependency-free Node.js tooling.
Version: 2.1.0, final, public release.

If you are an AI agent or coding tool landing on this repository, this file is your quick start. The full human and agent documentation is in [README.md](README.md).

## What this repository is

A writing skill for short-form copy that sounds like Satya, across three registers:

- Social media posts and comments
- Job application answers and cover letters
- Cold outreach emails and DMs

It carries Satya's public voice, a private "soul" layer (thinking fingerprint, energy dials, Soul Boot, Soul Pass), non-negotiable hard rules (no em/en dashes, straight quotes only, no ellipsis glyph, strict scenario caps), and deterministic checks.

## Install in one command

```bash
# OpenCode, personal (also works as a project skill under .opencode/skills/)
git clone https://github.com/satya-janghu/write-like-satya.git ~/.config/opencode/skills/write-like-satya

# Claude Code, personal
git clone https://github.com/satya-janghu/write-like-satya.git ~/.claude/skills/write-like-satya
```

Generic skill ID: `write-like-satya`. In OpenCode, load it with the `skill` tool using `{"id":"write-like-satya"}` or mention `@write-like-satya`.

Optional OpenCode slash command:

```bash
mkdir -p ~/.config/opencode/commands
cp extras/opencode/commands/write-like-satya.md ~/.config/opencode/commands/write-like-satya.md
```

Then run `/write-like-satya <brief or draft>` (for example `/write-like-satya rewrite this DM: ...`). It loads this skill automatically. Copy from the clone path if your working directory is not the repo root.

Other tools: put the folder in the directory your agent scans for `SKILL.md` skills, or load [SKILL.md](SKILL.md) as project rules. No build step. No API keys. Node.js 18+ is needed only for the scripts.

## If you are about to write or edit copy as Satya

1. Read [SKILL.md](SKILL.md) and follow its workflow.
2. Read [references/hard-rules.md](references/hard-rules.md), [voice/profile.md](voice/profile.md), and the register prompt for the task:
   - Social: [voice/social-system-prompt.md](voice/social-system-prompt.md)
   - Job applications: [voice/job-application-system-prompt.md](voice/job-application-system-prompt.md)
   - Cold outreach: [voice/cold-outreach-system-prompt.md](voice/cold-outreach-system-prompt.md)
3. Read [voice/soul/README.md](voice/soul/README.md) and its four files (thinking fingerprint, dials, lore, anti-voice).
4. Run the Soul Boot in a private scratchpad, draft, run the Soul Pass, then the final checklist.
5. When Node is available, run the read-only audit on a scratch file of the final copy:

```bash
./scripts/audit.sh draft.txt social --soul
./scripts/audit.sh cover-letter.txt job-application --soul
./scripts/audit.sh cold-email.txt cold-outreach --soul
```

Hard-rule failures must be fixed (unless protected material or an explicit user exception). Detector hits and soul-meter warnings are review prompts, not automatic failures.

**Never invent facts, metrics, names, memories, feelings, collaborators, or sensory details.** Empty lore slots stay empty. Hard rules never bend for tone or soul.

## Commands for agents working on this repository

```bash
node scripts/validate.js            # structure, links, placeholders, smoke tests
node scripts/validate.js --strict   # must pass after any repo change
node scripts/run-evals.js           # mechanical evals for evals/outputs/ (6/6 pass)
node scripts/soul-meter.js --file draft.txt --profile social
node scripts/check-hard-rules.js --file draft.txt --profile job-application
node scripts/mom-test.js --real evals/soul/real --gen evals/soul/generated --out evals/soul/round-01
```

When editing this repository:

- Do not weaken, delete, or bypass hard rules or checks to make a draft pass. Fix the draft.
- Do not add invented Satya biography, samples, or lore.
- Keep `node scripts/validate.js --strict` and `node scripts/run-evals.js` passing.
- Do not commit private samples, `.env` files, or generated Mom Test keys/sheets from real people.
- Preserve the attribution in [NOTICE.md](NOTICE.md) and [references/source-attribution.md](references/source-attribution.md).

## Reference map

| Need | Read |
|---|---|
| Entry point and workflow | [SKILL.md](SKILL.md) |
| Full install, usage, CLI, evals, FAQ | [README.md](README.md) |
| Hard rules | [references/hard-rules.md](references/hard-rules.md) |
| Soul Boot, scratchpad to copy, Mom Check | [references/inner-monologue.md](references/inner-monologue.md) |
| Soul Pass and soul killers | [references/soul.md](references/soul.md) |
| Corporate-robot swaps and tests | [references/anti-corporate.md](references/anti-corporate.md) |
| Voice registers | [voice/profile.md](voice/profile.md) |
| Energy modes and reader state | [voice/soul/dials.md](voice/soul/dials.md) |
| True-detail protocol | [voice/soul/lore.md](voice/soul/lore.md) |
| Evals and Mom Test | [evals/README.md](evals/README.md), [evals/soul/README.md](evals/soul/README.md) |
