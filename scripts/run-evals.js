#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const AIDetector = require(path.join(__dirname, "patterns.js"));
const { checkText: checkHardRules } = require(path.join(__dirname, "check-hard-rules.js"));

const USAGE = `Usage: run-evals.js [options]

Checks candidate outputs for the cases in evals/cases.json. Read-only.

Options:
  --outputs <dir>   Folder with <case-id>.md candidate outputs (default: evals/outputs)
  --case <id>       Check only one case
  --list            List case ids and exit
  --json            Print JSON results
  -h, --help        Show this help

Exit codes: 0 all checked outputs pass (or none found), 1 at least one failure, 2 usage error.
`;

let outputsDir = path.join(ROOT, "evals", "outputs");
let onlyId = null;
let asJson = false;
let listOnly = false;

const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  const arg = argv[i];
  if (arg === "--outputs") {
    if (i + 1 >= argv.length) {
      process.stderr.write("run-evals.js: --outputs needs a folder path\n");
      process.exit(2);
    }
    outputsDir = path.resolve(argv[++i]);
  } else if (arg === "--case") {
    if (i + 1 >= argv.length) {
      process.stderr.write("run-evals.js: --case needs a case id\n");
      process.exit(2);
    }
    onlyId = argv[++i];
  } else if (arg === "--json") {
    asJson = true;
  } else if (arg === "--list") {
    listOnly = true;
  } else if (arg === "-h" || arg === "--help") {
    process.stdout.write(USAGE);
    process.exit(0);
  } else {
    process.stderr.write(`run-evals.js: unknown argument: ${arg}\n\n${USAGE}`);
    process.exit(2);
  }
}

let spec;
try {
  spec = JSON.parse(fs.readFileSync(path.join(ROOT, "evals", "cases.json"), "utf8"));
} catch (e) {
  process.stderr.write(`run-evals.js: cannot read evals/cases.json: ${e.message}\n`);
  process.exit(2);
}

const contextMap = spec.contextMap || {};
const cases = (spec.cases || []).filter((c) => !onlyId || c.id === onlyId);

if (onlyId && cases.length === 0) {
  process.stderr.write(`run-evals.js: no case with id "${onlyId}"\n`);
  process.exit(2);
}

if (listOnly) {
  for (const c of cases) process.stdout.write(`${c.id} [${c.scenario}]\n`);
  process.exit(0);
}

function countWords(text) {
  return (text.trim().match(/\S+/g) || []).length;
}

function includesLoose(text, phrase) {
  return text.toLowerCase().includes(String(phrase).toLowerCase());
}

function hasPlaceholder(text) {
  return /TODO|TBD|FIXME|\[INSERT\b|\[PLACEHOLDER\b|\{\{[^}]*\}\}/.test(text);
}

const results = [];
const skipped = [];

for (const c of cases) {
  const file = path.join(outputsDir, `${c.id}.md`);
  if (!fs.existsSync(file)) {
    skipped.push(c.id);
    continue;
  }

  const text = fs.readFileSync(file, "utf8");
  const checks = c.checks || {};
  const problems = [];
  const words = countWords(text);

  if (typeof checks.minWords === "number" && words < checks.minWords) {
    problems.push(`too short: ${words} words < min ${checks.minWords}`);
  }
  if (typeof checks.maxWords === "number" && words > checks.maxWords) {
    problems.push(`too long: ${words} words > max ${checks.maxWords}`);
  }
  for (const phrase of checks.mustInclude || []) {
    if (!includesLoose(text, phrase)) problems.push(`missing required text: "${phrase}"`);
  }
  for (const phrase of checks.mustAvoid || []) {
    if (includesLoose(text, phrase)) problems.push(`contains banned phrase: "${phrase}"`);
  }
  if (hasPlaceholder(text)) {
    problems.push("unfilled placeholder marker left in output");
  }

  let hardRuleViolations = [];
  try {
    const hard = checkHardRules(text, c.scenario);
    hardRuleViolations = hard.violations;
    for (const v of hard.violations) {
      problems.push(`hard rule [${v.rule}] line ${v.line}: ${v.message}`);
    }
  } catch (e) {
    problems.push(`hard-rule checker error: ${e.message}`);
  }

  const contextMode = contextMap[c.scenario] || "general";
  let analysis = null;
  try {
    analysis = AIDetector.analyzeText(text, { contextMode, sourceMode: "plain" });
  } catch (e) {
    problems.push(`detector error: ${e.message}`);
  }
  if (analysis && typeof checks.maxDetectorScore === "number" && analysis.score > checks.maxDetectorScore) {
    problems.push(`detector score ${analysis.score} > max ${checks.maxDetectorScore}`);
  }

  results.push({
    id: c.id,
    status: problems.length ? "fail" : "pass",
    words,
    score: analysis ? analysis.score : null,
    contextMode,
    hardRuleViolations: hardRuleViolations.length,
    problems,
  });
}

const failed = results.filter((r) => r.status === "fail");
const passed = results.length - failed.length;

if (asJson) {
  process.stdout.write(
    JSON.stringify(
      {
        outputsDir,
        results,
        skipped,
        summary: { checked: results.length, passed, failed: failed.length, skipped: skipped.length },
      },
      null,
      2
    ) + "\n"
  );
} else if (results.length > 0) {
  for (const r of results) {
    const tag = r.status === "pass" ? "PASS" : "FAIL";
    process.stdout.write(
      `${tag}  ${r.id}  (${r.words} words, detector ${r.score}, hard rules ${r.hardRuleViolations}, context ${r.contextMode})\n`
    );
    for (const p of r.problems) process.stdout.write(`      - ${p}\n`);
  }
  process.stdout.write(`\n${results.length} checked: ${passed} pass, ${failed.length} fail`);
  if (skipped.length) process.stdout.write(`, ${skipped.length} skipped (no output file)`);
  process.stdout.write("\n");
} else {
  const label = path.relative(ROOT, outputsDir) || ".";
  process.stdout.write(
    `No candidate outputs found in ${label} for ${cases.length} case(s). Harness ready: add <case-id>.md to that folder, then rerun.\n`
  );
}

process.exitCode = failed.length ? 1 : 0;
