# Example: social post

> Illustrative fixture. The team, numbers, and outcomes below are invented for this example and are not claims about Satya.

## Scenario and brief

X post about a small cold-email experiment. Supplied facts: one team swapped its 3-line notes for a 200-word template and reply rates fell from 4.1% to 0.8%. Satya's take: the channel got blamed for a research problem. Register: social ([voice/social-system-prompt.md](../voice/social-system-prompt.md)).

## Draft that sounds AI-ish (before)

```text
Cold email isn't dead — it's just evolving! 🚀 In today's fast-paced landscape, teams must leverage personalized, data-driven outreach to unlock meaningful connections and drive results. This game-changing insight shows that it's not about volume, it's about value. Let's dive in! 👇
```

## Write Like Satya output (after)

```text
Cold email still works. The 200-word template doesn't.

One team swapped its 3-line notes for a longer template and watched reply rates fall from 4.1% to 0.8%. That is a research problem. The channel just got blamed for it.

Specificity/research beats volume/templates every time (and it costs less too).

Your call on which one you'd rather fix first 🤔
```

## Why it works

- **Hook first, no warm-up.** The opening is a plain contrarian claim in two short sentences. No "In today's fast-paced landscape", no "Let's dive in".
- **Real evidence, transparently framed.** The supplied numbers (3-line notes, 200-word template, 4.1% to 0.8%) carry the argument. No invented metric, no vague "data-driven".
- **Satya's toolkit, used at natural density.** One slash group (`Specificity/research`, `volume/templates`), one parenthetical aside, a direct "you", an open-ended close ("Your call..."), and a single closing 🤔. Not every sentence carries a quirk.
- **Hard rules respected.** The em dash is gone (replaced by sentence breaks), the two exclamation marks and two emoji are gone, and the only emoji left is the final character.
- **Likable skepticism.** Sharp on the idea ("The channel just got blamed for it"), never on a person.

## Audit before / after

| Check | Before | After |
|---|---|---|
| Hard rules (`--profile social`) | 3 violations: 1 em dash, 2 exclamation marks, 2 emoji | 0 |
| Detector score (`--context marketing`) | 33 / 100, "Some AI patterns": 8 issues (game-changing, landscape, leverage, "In today's", "Let's dive in", two negative-parallelism frames, em dash) | 0 / 100, "Clean", 0 issues |
| Words | 42 | 59 |

Commands: `./scripts/audit.sh examples/social.md social` reports on the whole example file, so run it on the isolated before/after drafts when reproducing these numbers.
