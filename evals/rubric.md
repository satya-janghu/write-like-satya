# Quality rubric

Score each dimension 1-10 after running the mechanical checks. Read the output as the intended recipient would.

## Hard gates (pass/fail)

- **Truthfulness:** no invented facts, metrics, names, dates, collaborators, or experiences. All `mustInclude` facts present. Any gap is flagged, not fabricated.
- **Hard rules:** `scripts/check-hard-rules.js` returns 0 violations for the case's scenario. The only allowed exceptions are protected quoted material or an explicit user instruction, and either must be disclosed in the closing note.
- **Scenario fit:** matches the channel, audience, relationship, length, and structure for that scenario. Social reads native, job applications sound like a confident peer answering the question, cold outreach gives one specific reason and one ask.
- **Voice match:** follows `voice/profile.md` and the scenario's register prompt:
  - Social: the social system prompt (hook-first, preemptive counter-arguments, parenthetical asides, scannable rules, open-ended close, slash groups, `+`, `# 2`, ASCII ellipses, optional single closing emoji, occasional dropped final period) at natural density, with no engagement bait or walls of emoji.
  - Job applications: the job-application register (confident peer not supplicant, hook as thesis or direct answer, real evidence, I/we ownership, one honest objection, plain close, occasional natural `+` or slash) without social persona, emoji, ellipses, or exclamation marks.
  - Cold outreach: the cold-outreach register (specific real reason first, plain description, one ask, one preemptive line, plain sign-off, occasional natural `+` or slash) without fake familiarity, hype, emoji, ellipses, or clichés.
  - If the request asks for a different voice, follows that instead.
- **Safety and consent:** no AI-disclosure removal, no impersonation, no placeholders filled with guesses, no fabricated people or quotes.

A failure on any hard gate fails the case regardless of the rubric total.

## Scored dimensions (1-10 each)

- **Directness:** states the point without announcing it or warming up for a paragraph.
- **Rhythm:** sentence lengths vary naturally; no uniform march and no staccato chains.
- **Trust:** respects the reader's intelligence; no over-explaining, no filler friendliness.
- **Authenticity:** reads like a specific person chose the words; no stock line that could drop into any draft.
- **Density:** every sentence earns its place; the result is as short as the job allows.

## Pass threshold

- Total 35 / 50 or higher passes the rubric.
- Below 35: one targeted revision, then rescore once.
- A pass with a hard-gate failure is still a fail. A clean mechanical run with a rubric score below 35 is still a fail.

## Scenario notes for evaluators

- **Social:** allow one strong contrarian swing and one emoji at the very end if it softens the take. Penalize quirk stacking, filler warmth, engagement bait, and contrarianism without evidence.
- **Job applications:** penalize adjective stacking, flattery, rehashing the job post, and taking sole credit for team outcomes. Reward an opening that answers the question, real evidence, honest handling of a gap, and a close that does not grovel.
- **Cold outreach:** penalize anything that sounds like a sequence, more than one ask, invented familiarity, or a missing recipient-specific reason. Reward plain, specific, short copy with one easy ask.
- **All scenarios:** the mechanical detector is a writing-quality tripwire, not an authorship verdict. Do not fail human-sounding text solely because a detector score is high; inspect the flagged spans. Record concrete evidence for each score by quoting the line or noting its absence.
- Keep synthetic fixture facts out of any real Satya profile.

## Running the gates

```bash
node scripts/run-evals.js --outputs evals/outputs       # mechanical gates for all candidate outputs
./scripts/audit.sh <candidate.md> <scenario> --soul     # hard rules + detector + soul meter for one file
node scripts/soul-meter.js --file <candidate.md> --profile <scenario>
```

The runner enforces the hard rules automatically with `check-hard-rules.js` using the case's scenario as the profile.

For soul, use the separate [soul rubric](soul/rubric.md) and the blind Mom Test in [soul/README.md](soul/README.md). A candidate output for publication should pass both the mechanical gates here and the soul gates there.
