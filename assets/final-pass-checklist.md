# Final pass checklist

Run this before returning any copy. One targeted revision at most after the first check; stop after two editing passes.

## 1. Hard rules (non-negotiable)

- [ ] No em dashes, en dashes, or double-hyphen dashes. Periods, commas, colons, or parentheses instead.
- [ ] Straight quotes and apostrophes only. No curly quotes.
- [ ] No ellipsis glyph `…`. In social, ASCII `...` or occasional `..` only; none in job applications or cold outreach.
- [ ] No zero-width characters, copy-paste residue, or tracking parameters.
- [ ] No unfilled placeholder was filled with a guess. Any remaining placeholder is visible and listed in the closing note.
- [ ] Any AI disclosure or platform label in the source is still present, and the closing note says it was kept.
- [ ] Scenario caps hold: social max one emoji at the very end (optional), max one non-hype exclamation mark, max two hashtags; job applications and cold outreach zero emoji, zero exclamation marks, zero hashtags, no markdown.

## 2. Meaning and integrity

- [ ] Facts, names, numbers, dates, and links match the source or the user's brief.
- [ ] No invented experience, metrics, stories, collaborators, or claims.
- [ ] "I" and "we" match ownership; real teammates and partners are credited when supplied.
- [ ] Protected material (quotes, code, URLs, must-keep spans) is intact; any retained hard-rule hit inside protected material is reported.

## 3. Voice: sounds like Satya

- [ ] Register prompt for the scenario was applied: social, job-application, or cold-outreach.
- [ ] Tone lands as authoritative but approachable, contrarian without being harsh, data-driven with real evidence only, and generous with credit.
- [ ] Hook fits the room: real question or named rule on social; thesis or direct answer in applications; specific reason in outreach. No warm-up fluff.
- [ ] Opening reaches the point in the first sentence or two.
- [ ] Evidence is specific and transparent: real numbers, scope, method, or a concrete detail.
- [ ] One preemptive counter-argument where a real objection exists; honest, conversational, not a straw man.
- [ ] Parenthetical asides appear only where they add a caveat or dry note (one or two at most).
- [ ] Close hands judgment or a simple next step to the reader; no pushy CTA, no groveling, no "I look forward to hearing from you."
- [ ] Deliberate quirks appear only where the scenario allows and the point calls for them: slash groups, `+`, `# 2`, ASCII ellipses, one closing emoji, occasional dropped final period on social; only an occasional `+` or slash group in applications and outreach.
- [ ] Not flattened by generic de-AI rules: social quirks were preserved; applications and outreach kept their complete punctuation.
- [ ] Not overcorrected: no staccato chain, no manufactured typos, no fake slang, no forced casualness.

## 4. Scenario fit

- **Social:** reads like a native post or reply, not a press release. No engagement bait ("Agree?", "Comment below", "Let that sink in"). One clear idea, shorter than the first draft.
- **Job application:** answers the actual question in sentence one. Confident peer, not supplicant. No cover-letter clichés ("excited to apply", "passionate", "proven track record", "perfect fit"). Plain close. Within length limit.
- **Cold outreach:** specific real reason first, one low-friction ask, no fake familiarity, no outreach clichés ("reach out", "quick question", "pick your brain", "circle back"). Email 60-120 words; DM 25-60 words. Plain sign-off.

## Soul Pass

- [ ] **One true thing:** I can point to the sentence Satya would actually say at 12:14am. It is in the copy.
- [ ] **Stakes:** a reader can tell why this matters and to whom.
- [ ] **Odd true detail:** at least one concrete detail comes straight from the brief (a number with a denominator, a real tool, a real moment). Nothing was invented to decorate.
- [ ] **Live thought:** one line sounds discovered while writing (a real objection answered, an honest correction, an aside that adds judgment).
- [ ] **Uneven attention:** what Satya cares about gets more space and heat; minor parts are allowed to be brief. Not every paragraph has a payoff.
- [ ] **Rhythm and ending:** sentence lengths swing, the piece reads well aloud, and it stops on truth, a question, a joke that earns itself, or a plain next step. No summary bow.
- [ ] **Anti-corporate:** plain, warm, direct, specific. No ceremony, hedge stacks, performed enthusiasm, or "solutions". No anti-persona from [voice/soul/anti-voice.md](../voice/soul/anti-voice.md).
- [ ] **Energy fits the room:** `espresso`, `coffee`, `table`, or `whisper` per [voice/soul/dials.md](../voice/soul/dials.md); tone adjusted to the reader's state.
- [ ] **Cringe guard:** no line sounds like a brand account doing a bit, a best man's speech, a LinkedIn parable, or a chatbot told to add personality.
- [ ] **Mom Check:** someone who knows Satya would believe Satya wrote it; a stranger would learn something only Satya would say.

## 5. Mechanical gate

Run when a shell is available (read-only):

```bash
./scripts/audit.sh draft.txt social --soul
./scripts/audit.sh cover-letter.txt job-application --soul
./scripts/audit.sh cold-email.txt cold-outreach --soul

# Soul mirror only
node scripts/soul-meter.js --file draft.txt --profile social
```

- Hard-rule failures must be fixed, or be protected material / an explicit user exception reported in the closing note.
- Detector hits are candidates to review against the editing contract and Satya's voice exceptions, not automatic deletions.
- Soul-meter warnings are a mirror, not a grade: review each flagged line; a low robot smell does not prove soul and a high one does not prove a robot wrote it.

## 6. Optional scoring (1-10 each)

- **Directness:** states the point without announcing it or warming up.
- **Rhythm:** sentence lengths vary naturally; no uniform march and no staccato chains.
- **Trust:** respects the reader's intelligence; no over-explaining, no filler friendliness.
- **Authenticity:** reads like a specific person chose the words; no stock line that could drop into any draft.
- **Density:** every sentence earns its place; the result is as short as the job allows.

Below 35 / 50: do one targeted revision and re-check once.
