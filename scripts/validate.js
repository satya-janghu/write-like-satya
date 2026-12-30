#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ARGS = new Set(process.argv.slice(2));
const STRICT = ARGS.has("--strict");
const AS_JSON = ARGS.has("--json");

const rows = [];
const errors = [];
const warnings = [];

function row(check, status, message, details) {
  const entry = { check, status, message };
  if (details && details.length) entry.details = details;
  rows.push(entry);
  if (status === "error") errors.push({ check, message, details: details || [] });
  if (status === "warn") warnings.push({ check, message, details: details || [] });
}

const abs = (p) => path.join(ROOT, p);
const has = (p) => fs.existsSync(abs(p));
const rel = (p) => path.relative(ROOT, p);

// ---------- 1. Required structure ----------
const SKILL_ID = "write-like-satya";
const REQUIRED = [
  "SKILL.md",
  "README.md",
  "AGENTS.md",
  "NOTICE.md",
  "LICENSE",
  "licenses/anti-vibe-writing-LICENSE.txt",
  "licenses/avoid-ai-writing-LICENSE.txt",
  "licenses/claude-blog-LICENSE.txt",
  "references/hard-rules.md",
  "references/editing-contract.md",
  "references/soul.md",
  "references/inner-monologue.md",
  "references/anti-corporate.md",
  "references/patterns.md",
  "references/human-texture.md",
  "references/voice-profile.md",
  "references/source-attribution.md",
  "references/scenarios/social.md",
  "references/scenarios/job-applications.md",
  "references/scenarios/cold-outreach.md",
  "assets/final-pass-checklist.md",
  "assets/scenario-intake.md",
  "assets/voice-profile-template.md",
  "assets/rewrite-prompt.md",
  "extras/opencode/commands/write-like-satya.md",
  "voice/soul/README.md",
  "voice/soul/thinking-fingerprint.md",
  "voice/soul/dials.md",
  "voice/soul/lore.md",
  "voice/soul/anti-voice.md",
  "voice/profile.md",
  "voice/style-guide.md",
  "voice/social-system-prompt.md",
  "voice/job-application-system-prompt.md",
  "voice/cold-outreach-system-prompt.md",
  "voice/samples/README.md",
  "scripts/detect.js",
  "scripts/patterns.js",
  "scripts/check-hard-rules.js",
  "scripts/soul-meter.js",
  "scripts/mom-test.js",
  "scripts/audit.sh",
  "scripts/validate.js",
  "scripts/run-evals.js",
  "examples/README.md",
  "examples/social.md",
  "examples/job-application.md",
  "examples/cold-outreach.md",
  "examples/soul.md",
  "evals/README.md",
  "evals/rubric.md",
  "evals/cases.json",
  "evals/soul/README.md",
  "evals/soul/rubric.md",
  "evals/soul/prompts.json",
];

const missingRequired = REQUIRED.filter((p) => !has(p));
if (missingRequired.length) {
  row("structure", "error", `${missingRequired.length} required file(s) missing`, missingRequired.map((p) => `missing: ${p}`));
} else {
  row("structure", "ok", `${REQUIRED.length}/${REQUIRED.length} required files present`);
}

// ---------- 2. Frontmatter ----------
function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  if (!m) return null;
  const fields = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (kv) {
      key = kv[1];
      fields[key] = kv[2].trim();
    } else if (key && /^\s+\S/.test(line)) {
      fields[key] = (fields[key] ? `${fields[key]} ` : "") + line.trim();
    }
  }
  for (const k of Object.keys(fields)) {
    fields[k] = fields[k]
      .replace(/^[>|][+-]?\s*/, "")
      .replace(/^(['"])([\s\S]*)\1$/, "$2")
      .trim();
  }
  return fields;
}

if (has("SKILL.md")) {
  const skillText = fs.readFileSync(abs("SKILL.md"), "utf8");
  const fm = parseFrontmatter(skillText);
  if (!fm) {
    row("frontmatter", "error", "SKILL.md is missing YAML frontmatter");
  } else {
    const problems = [];
    const name = (fm.name || "").trim();
    const description = (fm.description || "").trim();
    if (!name) problems.push("missing name");
    else if (name !== SKILL_ID) problems.push(`name "${name}" differs from directory id "${SKILL_ID}"`);
    if (!description) problems.push("missing description");
    else if (description.length < 60) problems.push(`description is short (${description.length} chars); make discovery intent clearer`);
    if (problems.length) row("frontmatter", "error", `SKILL.md frontmatter: ${problems.join("; ")}`);
    else row("frontmatter", "ok", `name=${name}, description=${description.length} chars`);
  }
}

// ---------- 3. Relative links ----------
function stripCode(text) {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "")
    .replace(/`[^`\n]*`/g, "");
}

const SKIP_DIRS = new Set([".git", "node_modules", "outputs", "samples", "licenses"]);

function walk(dir, filter, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, out);
    else if (filter(entry.name)) out.push(full);
  }
  return out;
}

const mdFiles = walk(ROOT, (n) => n.endsWith(".md"));
let linkCount = 0;
const missingLinks = [];
for (const file of mdFiles) {
  const text = stripCode(fs.readFileSync(file, "utf8"));
  const re = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = re.exec(text))) {
    let target = m[1].trim().replace(/^<(.+)>$/, "$1");
    if (/^(https?:|mailto:|tel:|skill:|#)/i.test(target)) continue;
    target = target.split("#")[0];
    if (!target) continue;
    linkCount += 1;
    let decoded = target;
    try {
      decoded = decodeURIComponent(target);
    } catch (_) {
      /* keep raw */
    }
    const resolved = path.resolve(path.dirname(file), decoded);
    if (!fs.existsSync(resolved)) missingLinks.push(`${rel(file)} -> ${target}`);
  }
}
if (missingLinks.length) {
  row("links", "error", `${missingLinks.length} broken relative link(s)`, missingLinks);
} else {
  row("links", "ok", `${linkCount} relative link(s) resolved across ${mdFiles.length} markdown files`);
}

// ---------- 4. Open placeholder markers ----------
const PLACEHOLDER_RE = /TODO(?:\([^)]*\))?|TBD|FIXME|\{\{[^}]*\}\}|\[INSERT\b|\[PLACEHOLDER\b/g;
const placeholderFiles = walk(ROOT, (n) => n.endsWith(".md") || n.endsWith(".json") || n.endsWith(".sh")).filter(
  (f) => !rel(f).startsWith(`scripts${path.sep}`)
);
const placeholderDetails = [];
let placeholderTotal = 0;
for (const file of placeholderFiles) {
  // Ignore marker syntax quoted inside code spans/fences (e.g., harness docs).
  const matches = stripCode(fs.readFileSync(file, "utf8")).match(PLACEHOLDER_RE) || [];
  if (matches.length) {
    placeholderTotal += matches.length;
    placeholderDetails.push(`${rel(file)}: ${matches.length}`);
  }
}
if (placeholderTotal) {
  row(
    "placeholders",
    "warn",
    `${placeholderTotal} open placeholder marker(s) in ${placeholderDetails.length} files`,
    placeholderDetails
  );
} else {
  row("placeholders", "ok", "no open placeholder markers");
}

// ---------- 5. Eval spec ----------
try {
  const spec = JSON.parse(fs.readFileSync(abs("evals/cases.json"), "utf8"));
  const cases = spec.cases;
  if (!Array.isArray(cases) || cases.length === 0) {
    row("evals", "error", "evals/cases.json has no cases");
  } else {
    const contextMap = spec.contextMap || {};
    const problems = [];
    const ids = new Set();
    for (const c of cases) {
      const label = c && c.id ? c.id : "<missing id>";
      if (!c || !c.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) problems.push(`${label}: id must be kebab-case`);
      else if (ids.has(c.id)) problems.push(`${label}: duplicate id`);
      else ids.add(c.id);
      if (!c || !c.scenario || !(c.scenario in contextMap)) problems.push(`${label}: scenario must be one of ${Object.keys(contextMap).join(", ")}`);
      if (!c || typeof c.prompt !== "string" || !c.prompt.trim()) problems.push(`${label}: missing prompt`);
      if (!c || !c.checks || typeof c.checks !== "object") problems.push(`${label}: missing checks object`);
    }
    if (problems.length) row("evals", "error", `evals/cases.json: ${problems.length} issue(s)`, problems);
    else row("evals", "ok", `evals/cases.json valid (${cases.length} cases)`);
  }
} catch (e) {
  row("evals", "error", `cannot parse evals/cases.json: ${e.message}`);
}

// ---------- 6. Detector smoke test ----------
function runDetector(text) {
  const r = spawnSync(process.execPath, [abs("scripts/detect.js")], {
    input: text,
    encoding: "utf8",
    cwd: ROOT,
  });
  if (r.error) return { error: r.error.message };
  if (r.status !== 0) return { error: `exit ${r.status}: ${(r.stderr || "").trim()}` };
  try {
    return { result: JSON.parse(r.stdout) };
  } catch (e) {
    return { error: `invalid JSON: ${e.message}` };
  }
}

if (has("scripts/detect.js") && has("scripts/patterns.js")) {
  const aiProbe = "In today's fast-paced world, let's dive in and leverage cutting-edge solutions.";
  const humanProbe = "Missed the 7:10 train by two minutes. Walked to the office anyway, coffee went cold on the way.";
  const a = runDetector(aiProbe);
  const h = runDetector(humanProbe);
  if (a.error) row("detector", "error", `AI probe failed: ${a.error}`);
  else if (!Array.isArray(a.result.issues) || a.result.issues.length === 0) row("detector", "error", "AI probe produced no issues");
  else if (h.error) row("detector", "error", `human probe failed: ${h.error}`);
  else row("detector", "ok", `smoke test ok (AI probe score ${a.result.score}, ${a.result.issues.length} issues; human probe score ${h.result.score})`);
}

// ---------- 7. Soul layer health ----------
function runSoulMeter(text, profile) {
  const r = spawnSync(process.execPath, [abs("scripts/soul-meter.js"), "--json", "--profile", profile], {
    input: text,
    encoding: "utf8",
    cwd: ROOT,
  });
  if (r.error) return { error: r.error.message };
  if (r.status !== 0) return { error: `exit ${r.status}: ${(r.stderr || "").trim()}` };
  try {
    return { result: JSON.parse(r.stdout) };
  } catch (e) {
    return { error: `invalid JSON: ${e.message}` };
  }
}

if (has("scripts/soul-meter.js")) {
  const robotProbe =
    "In today's fast-paced business environment, we leverage robust solutions to drive alignment and seamless outcomes for all stakeholders.";
  const aliveProbe =
    "We ran a four-day week for a quarter. Nine people, same number of features shipped, two people stopped doing email at 9pm. The output argument is mostly malarkey. Your call on which one you would rather fix first.";
  const r = runSoulMeter(robotProbe, "social");
  const a = runSoulMeter(aliveProbe, "social");
  if (r.error) row("soul-meter", "error", `robot probe failed: ${r.error}`);
  else if (a.error) row("soul-meter", "error", `alive probe failed: ${a.error}`);
  else if (!["medium", "high"].includes(r.result.robotSmell))
    row("soul-meter", "error", `robot probe scored ${r.result.robotSmell} (expected medium or high)`);
  else if (a.result.robotSmell !== "low") row("soul-meter", "error", `alive probe scored ${a.result.robotSmell} (expected low)`);
  else row("soul-meter", "ok", `smoke test ok (robot probe ${r.result.robotSmell}, alive probe ${a.result.robotSmell})`);
}

if (has("evals/soul/prompts.json")) {
  try {
    const spec = JSON.parse(fs.readFileSync(abs("evals/soul/prompts.json"), "utf8"));
    const prompts = spec.prompts;
    const validScenarios = new Set(["social", "job-application", "cold-outreach"]);
    const validEnergies = new Set(["espresso", "coffee", "table", "whisper"]);
    const problems = [];
    if (!Array.isArray(prompts) || prompts.length === 0) problems.push("no prompts");
    else {
      const ids = new Set();
      for (const p of prompts) {
        const label = p && p.id ? p.id : "<missing id>";
        if (!p || !p.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) problems.push(`${label}: id must be kebab-case`);
        else if (ids.has(p.id)) problems.push(`${label}: duplicate id`);
        else ids.add(p.id);
        if (!p || !validScenarios.has(p.scenario)) problems.push(`${label}: invalid scenario`);
        if (!p || !validEnergies.has(p.energy)) problems.push(`${label}: invalid energy`);
        if (!p || typeof p.prompt !== "string" || !p.prompt.trim()) problems.push(`${label}: missing prompt`);
      }
    }
    if (problems.length) row("soul evals", "error", `evals/soul/prompts.json: ${problems.length} issue(s)`, problems);
    else row("soul evals", "ok", `${prompts.length} soul prompts valid`);
  } catch (e) {
    row("soul evals", "error", `cannot parse evals/soul/prompts.json: ${e.message}`);
  }
}

// ---------- Output ----------
const ok = errors.length === 0 && !(STRICT && warnings.length);

if (AS_JSON) {
  process.stdout.write(JSON.stringify({ root: ROOT, strict: STRICT, ok, errors, warnings, rows }, null, 2) + "\n");
} else {
  const icons = { ok: "OK  ", warn: "WARN", error: "FAIL" };
  console.log("write-like-satya harness check");
  console.log("----------------------------");
  for (const r of rows) {
    console.log(`${icons[r.status]} ${r.check.padEnd(13)} ${r.message}`);
    for (const d of r.details || []) console.log(`       - ${d}`);
  }
  console.log("");
  if (errors.length) console.log(`Result: FAIL (${errors.length} error(s), ${warnings.length} warning(s))`);
  else if (STRICT && warnings.length) console.log(`Result: FAIL (strict mode; ${warnings.length} warning(s))`);
  else if (warnings.length) console.log(`Result: PASS with ${warnings.length} warning(s)`);
  else console.log("Result: PASS");
}

process.exitCode = ok ? 0 : 1;
