# Example: cold outreach email

> Illustrative fixture. The names, company, and product below are invented for this example and are not claims about Satya.

## Scenario and brief

Cold email to Maya, founder of a 12-person design studio. Supplied facts: Maya wrote a post about client feedback getting lost in Slack threads; Satya built a small tool that turns Figma comments into tasks; Satya wants a 15-minute call next week. Register: cold outreach ([voice/cold-outreach-system-prompt.md](../voice/cold-outreach-system-prompt.md)).

## Draft that sounds AI-ish (before)

```text
Hi Maya, I hope this email finds you well! I was blown away by your recent post — it really resonated with me. I wanted to reach out because my game-changing tool seamlessly turns Figma comments into tasks, and I would love to pick your brain about how it could revolutionize your team's workflow. Would you be open to a quick chat next week? Looking forward to hearing from you!
```

## Write Like Satya output (after)

```text
Hi Maya,

Client feedback should not die in a Slack thread. You wrote about that exact problem, and it is the one I built for: a small tool that turns Figma comments into tasks, so a note on a frame turns into work instead of another unread message.

No deck, no long demo. Could I get 15 minutes next week to show you how it works on one of your projects?

Satya
```

## Why it works

- **Specific first line, no warm-up.** The opener names the recipient's actual point from the brief, then states the shared principle in Satya's voice. No "hope this email finds you well", no "I wanted to reach out", no fake flattery.
- **What it is, in plain words.** "A small tool that turns Figma comments into tasks, so a note on a frame turns into work instead of another unread message." A named tool, no hype adjectives.
- **One ask, low friction.** 15 minutes next week, one project. The preemptive objection ("No deck, no long demo.") answers the real doubt in one line.
- **Plain, confident close.** "Satya" is the whole sign-off. No "looking forward to hearing from you."
- **Hard rules respected.** Em dash gone, both exclamation marks gone, "seamlessly" and other clichés gone, full punctuation kept, no ellipses, no emoji, no markdown, 72 words.

Facts check: Maya's Slack post, Figma comments into tasks, 15 minutes next week. The only additions are framing, not new facts.

## Audit before / after

| Check | Before | After |
|---|---|---|
| Hard rules (`--profile cold-outreach`) | 11 violations: 8 banned clichés ("hope this email finds you well", "I was blown away", "I wanted to reach out", "seamlessly", "I would love to", "pick your brain", "quick chat", "looking forward to hearing from you"), 2 exclamation marks, 1 em dash | 0 |
| Detector score (`--context marketing`) | 10 / 100, "Minimal AI signals": 3 issues (game-changing, seamlessly, em dash) | 0 / 100, "Clean", 0 issues |
| Words | 70 | 72 |

Commands: `./scripts/audit.sh examples/cold-outreach.md cold-outreach` reports on the whole example file, so run it on the isolated before/after drafts when reproducing these numbers.
