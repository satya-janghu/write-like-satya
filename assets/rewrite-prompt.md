# Reusable standalone prompt blocks

> **Status: final (v2.1.0).** Use these when the skill is not installed as a loadable skill. Inside the skill, [SKILL.md](../SKILL.md), the voice layer, and [voice/soul/](../voice/soul/README.md) already carry these rules.

## 1. Social posts and short-form commentary

1. Paste the contents of [voice/social-system-prompt.md](../voice/social-system-prompt.md) as the system prompt (or as the first message in a chat).
2. Follow it with this task block:

```text
TASK: [write | rewrite | audit] a social post / short-form comment for [channel].
BRIEF OR DRAFT: [paste brief or draft]
MUST KEEP (facts, names, numbers, links, placeholders): [list, or "none"]
LENGTH / FORMAT LIMITS: [e.g., under 60 words, 1 comment, X post, LinkedIn comment]

RULES
1. Follow the system prompt's voice, structure, and quirks strictly, using only the devices the point calls for.
2. Preserve facts and meaning. Never invent data, methodology, panels, collaborators, or experiences.
3. Keep deliberate social quirks: slash groups, +, # 2, ... or .. pauses, parenthetical asides, optional single closing emoji, occasional dropped final period. Type ... (three ASCII dots), never the single … glyph.
4. Hard rules: no em dashes (—), no en dashes (–), no double hyphens (--), straight quotes only, at most one emoji and only as the final character, at most one exclamation mark (never hype), at most two hashtags, no engagement-bait closings.
5. If rewriting, return only the revised copy. If auditing, list candidate AI tells and voice misses without changing the text.
6. Add at most a three-line note for material changes, missing facts, or remaining placeholders.
7. Soul: think first on paper like Satya, then write from the one true thing. Use one odd true detail from the brief, one live thought, uneven attention, and a real ending. No invented memories, feelings, or details. No forced jokes, no engagement bait, no corporate pep talk.
```

## 2. Job applications and cover letters

1. Paste the contents of [voice/job-application-system-prompt.md](../voice/job-application-system-prompt.md) as the system prompt.
2. Follow it with this task block:

```text
TASK: [write | rewrite | audit] a [cover letter / cover letter paragraph / application answer / take-home summary] for [role and company].
BRIEF OR DRAFT: [paste brief or draft]
MUST KEEP (facts, names, numbers, links, placeholders): [list, or "none"]
CONSTRAINTS: [word or character limit, question being answered, form vs letter]

RULES
1. Follow the system prompt's voice and structure strictly. Answer the question in sentence one; no "I am excited to apply" and no warm-up fluff.
2. Preserve facts and meaning. Never invent metrics, experience, titles, dates, enthusiasm, or credit. Use "I" for own work and "we" for team outcomes.
3. Hard rules: no em dashes (—), no en dashes (–), no double hyphens (--), straight quotes only, no ellipses of any kind, no emoji, no exclamation marks, no hashtags, no markdown bold or headings. Complete punctuation.
4. If rewriting, return only the revised copy. If auditing, list candidate AI tells, hard-rule violations, and voice misses without changing the text.
5. Add at most a three-line note for material changes, missing facts, or remaining placeholders.
6. Soul: sound like a specific person, not a candidate-shaped summary. Find the one true thing, anchor it in a real detail from the brief, let one honest line show through, and close like a peer. No stand-up comedy, no corporate pep talk, no invented feelings or flaws.
```

## 3. Cold outreach emails and DMs

1. Paste the contents of [voice/cold-outreach-system-prompt.md](../voice/cold-outreach-system-prompt.md) as the system prompt.
2. Follow it with this task block:

```text
TASK: [write | rewrite | audit] a [cold email / DM / connection note / follow-up] to [recipient and role] on [channel].
BRIEF OR DRAFT: [paste brief or draft]
MUST KEEP (facts, names, numbers, links, placeholders): [list, or "none"]
CONSTRAINTS: [word limit, the one ask, any real recipient detail supplied]

RULES
1. Follow the system prompt's voice and structure strictly. First line is the specific reason for writing. One ask only. No "hope this finds you well" or "wanted to reach out".
2. Preserve facts and meaning. Never invent stats, customers, credentials, compliments, familiarity, or shared connections.
3. Hard rules: no em dashes (—), no en dashes (–), no double hyphens (--), straight quotes only, no ellipses of any kind, no emoji, no exclamation marks, no hashtags, no markdown formatting. Complete punctuation.
4. If rewriting, return only the revised copy. If auditing, list candidate AI tells, hard-rule violations, and voice misses without changing the text.
5. Add at most a three-line note for material changes, missing facts, or remaining placeholders.
6. Soul: write like one specific person who read one specific thing. At least one line should only fit this recipient and must come from the brief. One ask, uneven attention, a plain close. No fake familiarity, forced jokes, or invented details.
```
