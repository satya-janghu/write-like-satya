---
description: Write, rewrite, or audit social posts, job applications, or cold outreach in Satya's voice
---

Use the `write-like-satya` skill for this request. Load it first with the skill tool (id: write-like-satya), then follow its SKILL.md workflow exactly.

Request:
$ARGUMENTS

Run notes:
- If the Request above is empty, ask what is needed (brief or draft, scenario, channel, must-keep facts) and stop. Do not guess.
- Detect the scenario: social, job-application, or cold-outreach. Detect the mode: write, rewrite, or audit. Infer from the content when it is clear; ask only if a wrong guess would materially change the output.
- Before drafting, read the skill's `references/hard-rules.md`, `voice/profile.md`, the scenario's register prompt, and `voice/soul/README.md` with its four files. Run the Soul Boot in a private scratchpad, then the Soul Pass before delivering.
- Default energy: `coffee` for social, `table` for job applications and cold outreach. Honor user overrides such as "espresso", "table", "whisper", "warmer", or "less LinkedIn".
- Never invent facts, metrics, names, memories, feelings, or collaborators. Never use em dashes, en dashes, double-hyphen dashes, smart quotes, or the ellipsis glyph. Respect the scenario caps: social allows at most one closing emoji, one non-hype exclamation mark, and two hashtags; job applications and cold outreach allow none.
- Return the final copy directly. Add a closing note of three lines or fewer only when the skill's editing contract requires one. When a shell is available, run the skill's `./scripts/audit.sh <file> <scenario> --soul` on a scratch copy of the final text and fix any hard-rule violations (unless protected or explicitly requested).
