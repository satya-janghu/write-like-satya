# Voice profile: learning and applying Satya's voice

> **Status: final and approved (v2.1.0).** All three registers are built, with the soul layer on top. The working profile in [voice/profile.md](../voice/profile.md) is the single source of truth for the public voice; [voice/soul/](../voice/soul/README.md) holds the private thinking layer; the register prompts are the imperative forms.

## 1. The voice layer

| File | Role |
|---|---|
| [voice/soul/README.md](../voice/soul/README.md) | Soul layer index: thinking fingerprint, energy dials, lore protocol, anti-voice; derived, no invented biography |
| [voice/soul/thinking-fingerprint.md](../voice/soul/thinking-fingerprint.md) | How Satya's mind moves: openers, pivots, objections, self-corrections, quick reactions |
| [voice/soul/dials.md](../voice/soul/dials.md) | Espresso, coffee, table, whisper; dial settings; reader-state tone adjustments |
| [voice/soul/lore.md](../voice/soul/lore.md) | True-detail protocol, supplied anchors, runtime slots, privacy tags |
| [voice/soul/anti-voice.md](../voice/soul/anti-voice.md) | Anti-personas, voice failures, never-say phrases, cringe guard |
| [voice/style-guide.md](../voice/style-guide.md) | Verbatim 20-point descriptive style guide supplied by Satya |
| [voice/social-system-prompt.md](../voice/social-system-prompt.md) | Verbatim ready-to-use system prompt for social posts and short-form commentary; imperative form of the social register |
| [voice/job-application-system-prompt.md](../voice/job-application-system-prompt.md) | Ready-to-use system prompt for cover letters and application answers, built by adapting the two sources above |
| [voice/cold-outreach-system-prompt.md](../voice/cold-outreach-system-prompt.md) | Ready-to-use system prompt for cold emails and DMs, built by adapting the two sources above |
| [voice/profile.md](../voice/profile.md) | Working profile behind all three registers: traits, hard-rule pointer, application rules, do/don't |
| [voice/samples/README.md](../voice/samples/README.md) | Where raw Satya samples go for calibration |
| [assets/voice-profile-template.md](../assets/voice-profile-template.md) | Blank extraction template for turning raw samples into profile updates |

## 2. Current state

- Social register: author-confirmed, from the 20-point style guide and the social system prompt.
- Job-application and cold-outreach registers: built by translating the same tone, rhetorical moves, vocabulary, and quirks into hiring and outreach contexts, with hard rules and scenario caps.
- Soul layer (introduced in v2.0.0, approved as permanent in v2.1.0): derived from the supplied sources plus published craft research on voice, inner monologue, and anti-corporate writing. It is a voice target, not a diary; nothing biographical was invented and `voice/soul/lore.md` holds only supplied anchors plus runtime slots filled from each brief.
- Status: approved as permanent defaults on 2026-12-30. Raw samples remain optional future calibration; they are never required and do not loosen [hard-rules.md](hard-rules.md).
- Any real sample that clearly contradicts a detail in a register should be noted and used to update `voice/profile.md` after telling the user.

## 3. When the voice profile applies

- Always, for anything written as Satya.
- It outranks generic pattern rules and scenario defaults, but sits below facts, explicit user instructions, and hard rules.
- If the user supplies a different voice, sample, or formality level, that explicit request wins over the profile.
- Raw-sample calibration is optional and never blocks using the registers as shipped.

## 4. Applying the profile

1. **Read [voice/profile.md](../voice/profile.md), the soul layer in [voice/soul/](../voice/soul/README.md), and [hard-rules.md](hard-rules.md) first.**
2. **Load the register prompt for the job.** Social uses `social-system-prompt.md`; job applications use `job-application-system-prompt.md`; cold outreach uses `cold-outreach-system-prompt.md`. Each is the primary instruction block for its scenario; the profile is the expanded reference.
3. **Run the soul layer first.** Pick the energy mode in [voice/soul/dials.md](../voice/soul/dials.md) (defaults: social `coffee`, job applications `table`, cold outreach `table` or `coffee` for peer DMs), run the Soul Boot from [references/inner-monologue.md](inner-monologue.md) in a private scratchpad, then shape the copy and pass [references/soul.md](soul.md).
4. **Preserve deliberate quirks where allowed.** Social: slash groups, `+`, `# 2`, ASCII `...`/`..`, one optional closing emoji, occasional dropped final period, "til". Applications and outreach: only the occasional natural `+` or slash group. Hard rules always win over a quirk.
5. **Match density, not a checklist.** A short comment does not need a hook, a framework, three asides, and an emoji. Pick the devices the point calls for.
6. **Never fabricate the substance behind a trait.** Data-driven means real supplied numbers and methods. Generous credit means real named collaborators. Contrarian means challenging a real claim or hype, not a straw man. Preemptive objection means answering a doubt the reader might plausibly have, not inventing a fake critic.
7. **Pronouns follow ownership.** "I" for personal conviction and your own work; "we" for team/company work; "we/us" for shared industry mistakes.
8. **Typography follows hard rules.** Type `...` or `..` only in social, never the `…` glyph. Straight quotes only. No em/en dashes or double hyphens anywhere.
9. **Scenario register caps apply.** No emoji, exclamation marks, ellipses, hashtags, markdown, `# 2`, dropped periods, or "til" in job applications or cold outreach. No engagement bait, walls of emoji, or warmth filler anywhere.
10. **Check for drift.** Before delivering, compare the draft against the register prompt, the profile, the Soul Pass, and hard rules: direct, specific, likable, alive, no corporate filler, no banned characters, and not a list of quirks. Run `./scripts/audit.sh <file> <scenario> --soul` when a shell is available.

## 5. Learning mode workflow

Use when Satya provides real samples, asks "learn my style", or says several rewrites still do not sound like them.

### Step 1: Collect samples

- At least 3, ideally 5-10 per scenario, written by Satya, in the target medium.
- Same scenario as the target: social samples for social, cover letters for cover letters, and so on.
- Raw and unedited by AI. Recent samples (last six months) are best.
- Redact anything private. With few samples, mark the result low-confidence and stay conservative.

### Step 2: Extract observable signals

Each field needs 1-2 quotes from the samples as evidence. No evidence, no entry.

- **Sentence length:** average, short/long proportions, recurring rhythms.
- **Paragraph shape:** sentences per paragraph, single-line paragraphs, opener/body/closer pattern.
- **Vocabulary:** recurring content words, distinctive phrases, first-person preference, hard never-use words.
- **Sentence habits:** questions, asides, list use, contrast frames, how often Satya uses each quirk.
- **Punctuation:** ASCII ellipses, dashes (should be none), exclamation marks, emoji frequency and position, slash groups, `+`, `# 2`.
- **Openers and closers:** how posts, letters, and DMs actually start and end.
- **Tone:** warmth, directness, humor, hedging, how credit and disagreement are handled.
- **Negative evidence:** what never appears is a constraint (for example, no emoji, no hashtags).

Common extraction errors: vague traits ("likes short sentences"), mistaking topic for style, treating a one-off as a habit (3+ instances makes a pattern), ignoring absences, and flattening different scenarios into one average.

### Step 3: Write the update

- Use [assets/voice-profile-template.md](../assets/voice-profile-template.md).
- Mark each field `confirmed` (3+ instances) or `provisional` (1-2).
- Update [voice/profile.md](../voice/profile.md) with the new or changed fields and note the date and sample count.
- Never delete a hard rule because a sample breaks it; report the conflict to the user instead.

### Step 4: Overlay scenario constraints

Precedence inside learning mode: hard rules and facts, then confirmed never-use words and distinctive habits, then scenario length/format rules, then rhythm and texture. A writer's habits do not turn em dashes or emoji back on in a scenario that bans them unless the user explicitly says so.

### Step 5: Feedback loop

After using the updated profile, say which traits were applied and ask "does this sound like you?" Update the profile from the answer. A profile is a living file; review it periodically.

## 6. Consent and limits

- Only Satya's own voice, or someone who explicitly authorized it.
- Never build or apply a profile to pass as a real person without their consent.
- Never invent samples, sample counts, or evidence.
- Voice matching never overrides truthfulness: if the samples suggest a habit that would require invented facts, the fact wins and the habit is skipped.
