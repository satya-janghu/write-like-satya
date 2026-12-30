# Voice samples

Drop raw writing that Satya actually wrote here. The working profile in [../profile.md](../profile.md) is already seeded from the author-supplied 20-point style analysis ([../style-guide.md](../style-guide.md)) and the social system prompt ([../social-system-prompt.md](../social-system-prompt.md)); real samples calibrate and refine it.

## Guidelines

- **Real text only.** No AI-generated or AI-edited samples; no drafts someone else heavily rewrote.
- **Cover each scenario**: a few social posts/comments, job application answers or cover letters, cold emails/DMs. The job-application and cold-outreach registers were built by adapting the social sources, so real samples there are most valuable for calibration.
- **Volume**: 5–10 samples per scenario is ideal; even 3 good ones help. Longer is better than one-liners, but real one-liners count for rhythm.
- **Raw form**: keep original punctuation, capitalization, line breaks, emoji, typos. Plain `.txt` or `.md` files are easiest.
- **Privacy**: remove or redact anything sensitive (phone numbers, addresses, private client names). Do not commit samples if this folder is shared publicly.
- **Label provenance**: one small header in each file is enough, for example `scenario: cold-email`, `date: 2026-05`, `context: follow-up to recruiter`. Do not label inside the prose itself.

## Suggested naming

```
social-01-x-reply.txt
social-02-linkedin-post.txt
job-01-cover-letter.txt
job-02-why-this-role.txt
outreach-01-cold-email.txt
outreach-02-linkedin-dm.txt
```

When samples exist, run the `learn` mode workflow in [references/voice-profile.md](../../references/voice-profile.md) to confirm or update [voice/profile.md](../profile.md). They can also sharpen the private layer in [voice/soul/](../soul/README.md) (frequency of tics, quick reactions, sentence rhythm) without loosening [hard-rules.md](../../references/hard-rules.md).

For calibration against generated copy, use the blind Mom Test in [evals/soul/README.md](../../evals/soul/README.md) and `scripts/mom-test.js`. For the test, keep paired real and generated samples in separate folders with matching basenames; do not edit samples to make the test easier.
