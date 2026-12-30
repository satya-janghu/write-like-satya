# Soul evals and the Mom Test

Mechanical checks catch banned characters and stock phrases. They cannot tell whether a sentence has a pulse. This folder covers the part of "soul" that needs human eyes: a quality rubric and a blind recognition test ("the Mom Test").

## What ships now

- [rubric.md](rubric.md): the Soul rubric (hard gates plus seven dimensions, 0-4 each).
- [prompts.json](prompts.json): 12 synthetic prompts across the three scenarios and the four energy modes. Facts inside are fixtures, not claims about Satya.
- `scripts/mom-test.js`: builds a blind A/B recognition sheet from paired real and generated samples.
- `scripts/soul-meter.js`: a mechanical mirror for robot symptoms and life signals.

No real Satya writing samples are in this repo, and none were invented. The skill is complete and approved without them; the Mom Test is an optional calibration harness for future rounds.

## The Mom Test

**The question:** given a real piece of Satya's writing and a generated piece answering the same prompt, can a reader who knows Satya tell which is which?

### What you need

1. **Real samples.** Pieces Satya actually wrote, raw and unedited by AI, across the scenarios you care about. One real sample per pair. Keep them short (20-120 words), the same length as the generated pieces.
2. **Generated samples.** Outputs from this skill for the same prompts or topics, saved with the **same basenames** as the real samples. Use prompts from `prompts.json` or your own.
3. **Raters.** Satya first; then someone who knows Satya well (the mom test proper); optionally a close friend.

### Build the blind sheet

```bash
# Real samples in evals/soul/real/, generated matches in evals/soul/generated/
# Same basenames required, for example late-night-ai-marketing.md in both folders.
node scripts/mom-test.js \
  --real evals/soul/real \
  --gen evals/soul/generated \
  --out evals/soul/round-01 \
  --seed 2026 \
  --title "Mom Test, round 01"
```

Outputs:

- `mom-test-sheet.md`: give this to the rater. Each pair shows `1A` and `1B` in a shuffled order.
- `mom-test-answers.md`: the rater's answer table (A / B / cannot tell, confidence, what gave it away).
- `mom-test-key.json`: keep away from the rater until the answers are back.

### Score it

For each pair, compare the answer sheet with the key:

| Key says | Rater said | Call it |
|---|---|---|
| A is real | A | real called real |
| A is real | B | real called generated |
| A is real | cannot tell | cannot tell |
| A is generated | A | **generated called Satya** |
| A is generated | B | generated called generated |
| A is generated | cannot tell | cannot tell |

(Reverse A/B when the key has real on side B.)

Targets after a round:

- **Generated called Satya:** at least 50% of pairs. This is the headline number. For the "mom thinks I drafted it" bar, higher is better.
- **Real called Satya:** at least 70% of pairs. Generated pieces that fool the rater cannot come at the cost of real ones looking fake.
- **Cannot tell:** count it, but do not let it replace generated called Satya. Cannot tell means the samples are too short or too generic to judge; lengthen them.
- **Satya's "I would have sent this" check:** on 10 generated drafts, Satya should say yes to at least 8 without editing. This is pass/fail by Satya, not a statistic.

Record the numbers and the "what gave it away" column. The giveaways are the most valuable part: they name the exact tics that still read fake. Feed them back into [voice/soul/thinking-fingerprint.md](../../voice/soul/thinking-fingerprint.md), [voice/soul/lore.md](../../voice/soul/lore.md), and the scenario guides. Hard rules never loosen.

### What counts as a pass

A round passes when generated copy clears the rubric (hard gates and 21/28 or higher), hits the Mom Test targets above, and the giveaways are either fixed or accepted as deliberate voice. A round that passes mechanical checks but fails the Mom Test is a fail.

## Running the soul rubric

1. Generate outputs for the prompts in [prompts.json](prompts.json) or for real tasks.
2. Run mechanical checks first: `./scripts/audit.sh <file> <scenario>` and `node scripts/soul-meter.js --file <file> --profile <scenario>`.
3. Score each output with [rubric.md](rubric.md). Quote the line that earns or loses each point.
4. Compare against the register prompt and [voice/soul/](../../voice/soul/README.md). If a draft passes the rubric but feels like a stranger, the fingerprint or dials need tuning, not more rules.

## Limits

- A blind test with 10-12 pairs is a signal, not a proof. Use multiple rounds and more than one rater for real confidence.
- Satya is not an unbiased rater of Satya's own voice, and neither is a mom. That is the point: recognition by people who know the person beats a generic quality score.
- Never optimize for the test with quirks or catchphrases. The target is the thinking, not a password.
- Synthetic prompts and sample outputs are fixtures. Do not treat their facts as Satya's real experience.
