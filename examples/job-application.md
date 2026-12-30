# Example: job application cover letter paragraph

> Illustrative fixture. The role, company, and metrics below are invented for this example and are not claims about Satya.

## Scenario and brief

One cover letter paragraph for a support engineer role at a 40-person SaaS company. Supplied facts: three years in customer support; cut a ticket backlog by 40% by writing reusable macros and updating help docs; likes debugging odd edge cases. Register: job applications ([voice/job-application-system-prompt.md](../voice/job-application-system-prompt.md)).

## Draft that sounds AI-ish (before)

```text
I am excited to apply for the Support Engineer role at your dynamic company. As a passionate and detail-oriented professional with a proven track record, I am confident that I would be a great fit — I have three years of experience in customer support and successfully leveraged my skills to reduce the ticket backlog by 40% through the implementation of reusable macros. I look forward to hearing from you!
```

## Write Like Satya output (after)

```text
Most support backlogs are a documentation problem. (Usually a staffing problem too, if I'm being honest.)

I spent three years in customer support, and the fix that stuck was boring: reusable macros + a help center that answered the question before the ticket arrived. That cut our backlog by 40%. I like the odd edge cases most (the ones that take two cups of coffee to reproduce), which is probably why the support engineer role caught my eye.

I'd like to hear what your queue looks like right now, and where the repeat tickets come from.
```

## Why it works

- **Confident peer, not supplicant.** It opens with a thesis about the work ("Most support backlogs are a documentation problem.") instead of "I am excited to apply" or flattery. The closing invites a conversation about the actual problem instead of "I look forward to hearing from you!"
- **Evidence over adjectives.** One concrete story with the supplied facts: three years, reusable macros + help center, 40% cut. "Passionate", "detail-oriented", and "proven track record" are gone because the evidence does their job.
- **Satya's voice carried over.** Parenthetical asides (two, sparingly), `+` shorthand, casual precision ("help center" alongside "macros"), "I" for personal work, an understated word ("boring"), and a dry human detail about edge cases. No social persona, no emoji, no `# 2`, no ellipses.
- **Hard rules respected.** Em dash gone, exclamation mark gone, full punctuation kept, straight apostrophes, no ellipses, no emoji, no cover-letter clichés.
- **Facts unchanged.** Every number and claim comes from the brief. "Help center" restates the supplied help docs; nothing new is invented.

## Audit before / after

| Check | Before | After |
|---|---|---|
| Hard rules (`--profile job-application`) | 7 violations: 5 banned clichés ("excited to apply", "passionate", "detail-oriented", "proven track record", "look forward to hearing from you"), 1 em dash, 1 exclamation mark | 0 |
| Detector score (`--context general`) | 5 / 100, "Minimal AI signals": 2 issues (leveraged, em dash) | 0 / 100, "Clean", 0 issues |
| Words | 70 | 96 |

Commands: `./scripts/audit.sh examples/job-application.md job-application` reports on the whole example file, so run it on the isolated before/after drafts when reproducing these numbers.
