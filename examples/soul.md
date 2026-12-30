# Example: soul before and after

> Illustrative fixtures. The four-day week, the pricing test, the commenter, and every number below are invented for these examples and are not claims about Satya.

Three short rewrites showing what the soul layer changes. Same facts, same scenario, same hard rules. The "before" drafts pass or nearly pass the surface rules but have no one home. The "after" drafts run the Soul Boot, pick an energy mode, and keep the one true thing.

## 1. Espresso: late-night reply about the four-day week

**Brief:** Reply to a post arguing that four-day weeks kill output. Supplied facts: "we ran a four-day week for a quarter: 9 people, same number of features shipped, 2 people stopped doing email at 9pm." Energy: `espresso`. Register: social.

**Before (corporate robot):**

```text
Interesting perspective, but I believe a balanced approach is important. While there are valid considerations on both sides, the key takeaway is that flexibility and alignment are essential for sustainable results. In today's fast-paced landscape, organizations must leverage flexible work arrangements to drive meaningful outcomes.
```

**After (Satya, espresso):**

```text
We ran a four-day week for a quarter. Nine people, same number of features shipped, two people stopped doing email at 9pm (the part the case study leaves out). The output argument is mostly malarkey. What actually changed was how many decisions got made before Friday. You can probably guess which meetings we cut 🤔
```

**Why it works**

- **A live thought, not a balance statement.** It starts with the receipt ("We ran a four-day week for a quarter") and lands on the actual claim: the output did not change; the meetings did.
- **Stance with a likable edge.** "The output argument is mostly malarkey" is Satya's kind of dismissal: sharp on the claim, not on a person.
- **One true aside.** "(the part the case study leaves out)" is dry, specific, and comes from the supplied fact about 9pm email.
- **Open-handed ending.** "You can probably guess which meetings we cut 🤔" hands the conclusion to the reader instead of summarizing. One closing emoji, ASCII apostrophe, no em dash.

| Check | Before | After |
|---|---|---|
| Hard rules (`social`) | 0 | 0 |
| Detector (`marketing`) | 12 / "Minimal AI signals": landscape, leverage, "In today's" | 0 / "Clean" |
| Soul meter | HIGH (corporate vocabulary 4 hits, filler, metronome rhythm, no concrete anchors) | LOW (0 warnings) |
| Words | 45 | 55 |

## 2. Table: job application answer about disagreeing with a manager

**Brief:** "Tell me about a time you disagreed with a manager." Supplied facts: "PM wanted to ship a pricing change without a test; I asked for a two-week holdout; upgrades dropped 6% in the test; we shipped a smaller change." Energy: `table`. Register: job application.

**Before (corporate robot):**

```text
In today's fast-paced business environment, effective collaboration with leadership is essential for driving successful outcomes. When I have encountered differing perspectives with a manager, I have consistently leveraged data-driven insights and open communication to align on a mutually beneficial path forward. This experience demonstrates my ability to navigate ambiguity and foster alignment while maintaining strong working relationships.
```

**After (Satya, table):**

```text
My PM wanted to ship a pricing change to everyone at once. I thought that was a bad idea (the margins were fine, but the upgrade data was a mess). I asked for two weeks and a holdout. Upgrades dropped 6% in the test, so we shipped a smaller change instead. We still disagree about how fast to move. We no longer disagree about testing first. The lesson I actually took: bring the test design, not just the objection.
```

**Why it works**

- **It answers the question with a story.** One paragraph, one conflict, one decision, one result. No "in today's business environment".
- **A real stance and a real aside.** "I thought that was a bad idea" is what a person says. The parenthetical adds a plain-spoken caveat that makes the disagreement fair ("the margins were fine").
- **Honest ending, not a neat bow.** "We still disagree about how fast to move. We no longer disagree about testing first." leaves the tension in. The takeaway is a rule, not a motivational poster.
- **Table register.** No emoji, no ellipses, no exclamation marks, no social persona, no `# 2`. "Bring the test design, not just the objection" is the only rhetorical flourish, and it is earned by the story.

| Check | Before | After |
|---|---|---|
| Hard rules (`job-application`) | 0 | 0 |
| Detector (`general`) | 13 / "Minimal AI signals": leveraged, navigate, foster, "In today's" | 0 / "Clean" |
| Soul meter | HIGH (4 corporate hits, filler, metronome rhythm, no specifics) | LOW (0 warnings) |
| Words | 57 | 79 |

## 3. Coffee: LinkedIn comment doing more than agreeing

**Brief:** Reply to a post arguing "brands should stop posting on LinkedIn." A commenter added: "Most B2B posts are internal memos with the names removed." Locate what is new, extend it, redirect with a real question. Energy: `coffee`. Register: social.

**Before (corporate robot):**

```text
Great point! It is important to note that brands should take a balanced approach to LinkedIn content. While some posts may feel like internal memos, companies can leverage authentic storytelling to drive engagement and build meaningful connections with their target audience. Agree?
```

**After (Satya, coffee):**

```text
"Internal memos with the names removed" is the best description of B2B LinkedIn I have read all year. Most of those posts are written for a boss, not a buyer. That's why they read like a status update. The teams that get it right tell you what they got wrong, what it cost, and what they changed. Then they ask a real question. What would you keep on here: hiring posts, war stories, or the occasional actual argument? 🤔
```

**Why it works**

- **Locate, extend, redirect.** It quotes what is new ("internal memos with the names removed"), extends it ("written for a boss, not a buyer"), and hands over a real question. It does not restate the post or say "great point".
- **Comment voice, not content marketing.** Short sentences, a direct "you", one dry 🤔 at the end, and no engagement-bait phrase. "Agree?" is gone.
- **Specific without inventing.** The only concrete material is the commenter's phrase and the general dynamics named in the brief. No fake statistics, no constructed anecdote.
- **Clean hard rules.** Smart quotes are gone (the quoted comment uses straight quotes), no em dash, one emoji as the last character.

| Check | Before | After |
|---|---|---|
| Hard rules (`social`) | 1: engagement-bait "Agree?" | 0 |
| Detector (`marketing`) | 7 / "Minimal AI signals": leverage, filler | 0 / "Clean" |
| Soul meter | MEDIUM (corporate vocabulary, filler, flat affect) | LOW (0 warnings) |
| Words | 42 | 75 |

## What the three have in common

1. **A live thought in the first line.** The receipt, the story, or the quoted phrase arrives before any wind-up.
2. **One or two true details, not decoration.** Every specific comes from the brief.
3. **Uneven attention.** The point gets the space; the rest is allowed to be short.
4. **An ending that hands something over.** A guess to make, a lesson earned by a story, a real question.
5. **No performance.** No manufactured rawness, no forced jokes, no LinkedIn parable.

Run the checks on any draft:

```bash
./scripts/audit.sh draft.txt social --soul
node scripts/soul-meter.js --file draft.txt --profile social
```
