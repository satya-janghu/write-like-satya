# Hard rules

These rules are absolute for any text this skill generates or edits. They are not stylistic preferences, and they are not traded away for smoothness. The checkable ones are enforced by `scripts/check-hard-rules.js` and by `scripts/run-evals.js`.

## Scope and the only exceptions

Hard rules apply to all generated or edited prose: social posts and comments, job application answers and cover letters, cold outreach emails and DMs.

- **Protected material is the exception.** Direct quotations, attributed passages, code, URLs, paths, identifiers, and facts the user explicitly requires must be kept exactly. If a hard-rule hit sits inside protected material, leave it and report it in the closing note. Never use "it was in the source" as a reason to copy a tell into new prose.
- **Explicit user instructions win.** If the user explicitly requires an em dash, an emoji, or another banned form, follow the user and mention the exception. Do not invent an exception on your own.
- **No evasion.** These rules make copy read like Satya and like a person typed it. They are not a way to defeat AI detectors, and the skill makes no detector-evasion claim.

## Typography (every scenario)

| Rule | Banned | Use instead |
|---|---|---|
| No em dashes | `—` (U+2014) | Period, comma, colon, parentheses, or two sentences |
| No en dashes | `–` (U+2013) | ASCII hyphen `-` only for ranges and compounds (`2024-2026`) |
| No double-hyphen dashes | `--` used as a dash | Period, comma, colon, parentheses |
| No smart quotes | `“ ” ‘ ’` and other curly variants | Straight `"` and `'` |
| No ellipsis glyph | `…` (U+2026) | Social only: three ASCII dots `...` (or occasional `..`); job applications and cold outreach: no ellipses |
| No zero-width characters | U+200B, U+200C, U+FEFF | Delete |
| No markdown styling in short copy | `**bold**`, `__bold__`, `# headings`, horizontal rules | Plain text. Cold outreach also bans bullets and blockquotes |

### Fixing an em dash without wrecking the sentence

| The dash was doing this | Do this | Example |
|---|---|---|
| Hard stop | Period or semicolon | "The tool does one thing. It finishes drafts." |
| Introducing a definition | Colon | "The tool does one thing: it finishes drafts." |
| An aside | Parentheses or commas | "The system (the engine, really) runs locally." |
| A light pause | Comma, or split the sentence | "The queue was a mess, so we fixed the docs first." |
| A range | Hyphen | "2024-2026" |

Do not swap an em dash for `--`, ` – `, `...`, or `&mdash;`. The substitute is still a tell, and `check-hard-rules.js` catches it.

## Scenario matrix

| Rule | Social posts and comments | Job applications and cover letters | Cold outreach emails and DMs |
|---|---|---|---|
| Em dash, en dash, double hyphen | Banned | Banned | Banned |
| Smart quotes and apostrophes | Banned | Banned | Banned |
| Ellipsis glyph `…` | Banned | Banned | Banned |
| ASCII ellipses `...` / `..` | Allowed, sparing; a deliberate Satya quirk | None | None |
| Emoji | At most one, at the very end, optional | None | None |
| Exclamation marks | At most one, and never for hype | None | None |
| Hashtags | At most two, no stuffing | None | None |
| Markdown bold or headings | None | None | None |
| Bullet lists | Plain lines or numbered rules | Only when evidence is list-shaped and the form allows | None |
| `+` and slash groups | Encouraged when natural | Sparing, only when natural | Sparing, only when natural |
| `# 2` numbering | Allowed | None | None |
| Dropped final period | Occasional, last line of a social post | Never | Never |
| `til` (no apostrophe) | Allowed | Use "until" | Use "until" |
| Standard contractions | Allowed | Allowed | Allowed |
| Word target | Platform-native | Cover letter 150-250; answers 60-150 | Email 60-120; DM 25-60 |

## Content rules (every scenario)

- **Never invent facts.** No made-up metrics, clients, studies, panels, job titles, dates, quotes, collaborators, or experiences. Use only what the user or source supplies. If a crucial fact is missing, ask once; if it is still missing, leave a visible placeholder and list it in the closing note.
- **Never fill a placeholder with a guess.** Placeholder markers (`[Insert ...]`, `[Your Name]`, `{{...}}`, `TODO`, `TBD`, `2025-XX-XX`, `INSERT_...`) stay visible and are named in the closing note. The checker flags any left in final copy so they are reported, not shipped silently.
- **Never delete an AI disclosure or platform label.** If the source says it is AI-generated or AI-assisted, or carries a platform label, keep it and say so in the closing note.
- **No copy-paste residue.** Delete `contentReference`, `oaicite`, `turn0search0`, `[cite: 1]`, `grok_card`, `ppl-ai-file-upload`, `utm_source=chatgpt.com` tracking parameters, and footnote arrows.
- **No fake quotes or borrowed credit.** Credit only real collaborators, partners, and data sources named by the user.
- **No impersonation.** Write as Satya, or as someone who explicitly authorized it. Do not write copy meant to pass as another real person.
- **Protected content stays.** Quotations, names, numbers, links, code, tables, and identifiers are not rewritten in ordinary cleanup.

## Scenario-specific banned phrases

The checker fails on these literal phrases (case-insensitive, curly apostrophes normalized). They are clichés before they are anything else.

**Social:** engagement bait such as "Agree?", "Comment below", "Let that sink in", "Who's with me", "Follow for more", "Tag a friend", "Drop a comment", "Repost if". Avoid corporate buzzwords and hypey exclamation marks by judgment; the style itself is the fix.

**Job applications:** "excited to apply", "I am excited", "passionate", "leverage my", "proven track record", "detail-oriented", "dynamic environment", "fast-paced environment", "team player", "self-starter", "go-getter", "think outside the box", "wear many hats", "hit the ground running", "value-add", "synergy", "perfect fit", "dream role", "dream job", "hope this finds you well", "to whom it may concern", "please find attached", "thank you for your consideration", "look forward to hearing from you", "results-driven", "strong communicator", "roll up my sleeves", "think on my feet", "world-class", "best-in-class", "cutting-edge", "game-changer", "seamless", "revolutionize".

**Cold outreach:** "hope this email finds you well", "hope you're well", "I wanted to reach out", "quick question", "quick chat", "quick call", "reach out", "reaching out", "circle back", "touch base", "pick your brain", "bumping this", "just following up", "I know you're busy", "I'll keep this brief", "I'll keep it short", "would love to", "I'd love to", "I was blown away", "big fan of your work", "been following your work", "game-changer", "revolutionary", "seamless", "cutting-edge", "no-brainer", "at your earliest convenience", "thanks in advance", "looking forward to hearing from you", "synergy", "leverage", "low-hanging fruit", "move the needle", "disrupt", "disruptive", "I just wanted to".

The authoritative lists live in `scripts/check-hard-rules.js`.

## Running the checker

```bash
# A single draft
node scripts/check-hard-rules.js --file draft.txt --profile social
node scripts/check-hard-rules.js --file cover-letter.txt --profile job-application
node scripts/check-hard-rules.js --file dm.txt --profile cold-outreach

# Hard rules plus the AI-pattern detector in one read-only pass
./scripts/audit.sh draft.txt social
./scripts/audit.sh cover-letter.txt job-application
./scripts/audit.sh cold-email.txt cold-outreach
```

Profiles: `general` (universal rules only), `social`, `job-application`, `cold-outreach`. The checker flags every hit, including hits inside protected material. Review each hit against the exceptions above before editing: a hit inside a quotation or URL is reported as retained, not rewritten.

## Relationship to the rest of the skill

- [editing-contract.md](editing-contract.md) sets scope and fidelity and puts hard rules second in the precedence order, right after facts and explicit user instructions.
- [patterns.md](patterns.md) covers softer AI tells and context exceptions. Those are candidates, not hard rules.
- Satya's deliberate social quirks (slash groups, `+`, `# 2`, ASCII ellipses, parenthetical asides, one closing emoji, dropped final period) are voice, not violations. They never override the typography table or the scenario caps.
