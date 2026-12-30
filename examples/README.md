# Examples

Before/after examples that calibrate the skill. Each file follows the same shape:

1. Scenario and brief (with the only facts allowed to appear)
2. Draft that sounds AI-ish (before)
3. Write Like Satya output (after)
4. Why the changes work, tied to the voice and hard rules
5. Observed audit numbers before/after

## Index

| File | Scenario | Status |
|---|---|---|
| [social.md](social.md) | Social post (X) | Complete |
| [job-application.md](job-application.md) | Cover letter paragraph | Complete |
| [cold-outreach.md](cold-outreach.md) | Cold email | Complete |
| [soul.md](soul.md) | Corporate robot to espresso, table, and coffee with soul | Complete |

All fixtures are illustrative. The people, companies, and numbers in them are invented for the examples and are not claims about Satya. Replace or supplement with Satya's own before/after material when samples are available.

## Soul examples

[soul.md](soul.md) shows the v2.1.0 soul layer at work: the same facts and scenario, rewritten from corporate robot to Satya. Each rewrite includes the brief, before/after copy, why it works, and observed hard-rule, detector, and soul-meter numbers. All three after drafts are clean and score LOW on the soul meter.

## Reproducing the audit numbers

Save the isolated before and after text to scratch files and run:

```bash
./scripts/audit.sh before.txt social
./scripts/audit.sh after.txt social
./scripts/audit.sh cover-before.txt job-application
./scripts/audit.sh cover-after.txt job-application
./scripts/audit.sh email-before.txt cold-outreach
./scripts/audit.sh email-after.txt cold-outreach
```

Every after draft passes hard rules (0 violations) and scores 0 / "Clean" on the vendored detector.
