# Evals

Mechanical guardrails for candidate outputs, plus a rubric for the parts a script cannot judge.

## How it works

1. Each case in `cases.json` is a synthetic prompt with objective checks.
2. A candidate output for a case is saved as `evals/outputs/<case-id>.md` (or any folder passed with `--outputs`).
3. `node scripts/run-evals.js` checks each output and exits non-zero if any check fails.

Six reference candidate outputs ship in `evals/outputs/`, one per case, and all six pass (hard rules 0, detector 0). Treat them as examples of a passing output and regression fixtures, not as the only good answer. Replace them or add outputs for new cases as needed.

For soul-level evaluation (aliveness, anti-corporate voice, the Mom Test), use the separate [soul evals](soul/README.md) folder. Mechanical gates here are necessary, not sufficient.

> The prompts and shipped outputs are test fixtures. Facts inside them are invented for evaluation and are not claims about Satya.

## Commands

```bash
# List case ids
node scripts/run-evals.js --list

# Check all outputs in evals/outputs/
node scripts/run-evals.js

# Check another folder, or one case, or print JSON
node scripts/run-evals.js --outputs /path/to/outputs
node scripts/run-evals.js --case social-01-hiring-reply
node scripts/run-evals.js --json
```

Exit codes: `0` all checked outputs pass (or no outputs yet), `1` at least one failure, `2` usage/spec error.

## Case schema

```json
{
  "version": 1,
  "contextMap": {
    "social": "marketing",
    "job-application": "general",
    "cold-outreach": "marketing"
  },
  "cases": [
    {
      "id": "kebab-case-id",
      "scenario": "social | job-application | cold-outreach",
      "prompt": "The brief given to the writer.",
      "checks": {
        "minWords": 0,
        "maxWords": 0,
        "mustInclude": ["facts that must survive"],
        "mustAvoid": ["banned phrases, case-insensitive literal match"],
        "maxDetectorScore": 20
      }
    }
  ]
}
```

### What the runner checks

- **Hard rules**: calls `check-hard-rules.js` with the case's scenario as the profile. Any violation fails the case: em/en dashes, double hyphens, smart quotes, ellipsis glyph, zero-width characters, placeholder residue, copy-paste residue, emoji/exclamation/hashtag caps, markdown styling, ASCII ellipses in job applications and cold outreach, social engagement bait, job-application and cold-outreach cliché phrases. This check is mandatory and not configurable per case.
- **Word bounds**: `minWords` / `maxWords` (whitespace-separated tokens).
- **mustInclude**: literal, case-insensitive; protects required facts.
- **mustAvoid**: literal, case-insensitive; extra stock phrases for the specific case.
- **maxDetectorScore**: upper bound on the vendored detector's score using the scenario's context. Treat as a tripwire for obvious AI-ism clusters, not a quality score. Thresholds are tuned to the six seed cases: 20 for social, 18 for job applications, 20 for cold outreach.
- **Placeholder residue**: fails if a placeholder marker (`TODO`, `TBD`, `FIXME`, `[INSERT`, `[PLACEHOLDER`, or `{{...}}`) appears in the output.

The JSON output includes `hardRuleViolations` per case alongside `words`, `score`, and `contextMode`.

## Quality rubric

Run [rubric.md](rubric.md) by reading the output against the prompt and the scenario register. Mechanical checks passing does not mean the copy is good; a rubric score below threshold fails the case regardless of script results.

## Adding cases

- Add one case per real failure mode or important scenario.
- Keep fixtures short and unambiguous.
- Prefer checks on facts that must survive (`mustInclude`) and phrases that must never appear (`mustAvoid`); avoid brittle exact-output matching.
- Store real regression outputs from real Satya drafts only if privacy allows.
- If a new case's scenario is added to `contextMap`, update `scripts/run-evals.js` only if the hard-rule profile name differs from the scenario name. They currently match: `social`, `job-application`, `cold-outreach`.
