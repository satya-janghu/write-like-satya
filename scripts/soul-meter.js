#!/usr/bin/env node
"use strict";

// Soul meter: a mirror for robot symptoms, not a grade of soul.
// It measures proxies (rhythm, corporate vocabulary, hedging, specificity
// markers, stance markers) and reports what is dragging the copy down and
// what is carrying life in it. Human judgment and the Mom Test decide.

const fs = require("fs");
const path = require("path");
const { maskIgnored } = require(path.join(__dirname, "check-hard-rules.js"));

const PROFILES = ["general", "social", "job-application", "cold-outreach"];

const USAGE = `Usage: soul-meter.js [options]

Prints a mirror report for robot symptoms and life signals. Read-only. Never fails copy.

Options:
  --file <path>      Read text from a file (default: stdin)
  --profile <general|social|job-application|cold-outreach>
  --json             Print JSON
  -h, --help         Show this help

The report is a prompt for revision, not a verdict. A high robot smell means
review the flagged lines; a low one does not prove soul.
`;

const CORPORATE_TERMS = [
  "leverage", "leveraging", "leveraged", "utilize", "utilizing", "utilise", "facilitate", "facilitating",
  "streamline", "streamlined", "streamlining", "empower", "empowering", "empowered", "robust", "robustness",
  "seamless", "seamlessly", "comprehensive", "holistic", "holistically", "innovative", "impactful",
  "dynamic", "strategic", "strategically", "synergy", "synergies", "synergistic", "best-in-class",
  "world-class", "cutting-edge", "cutting edge", "game-changer", "game changer", "game-changing",
  "transformative", "solutions", "stakeholders", "stakeholder", "deliverables", "value-add", "value add",
  "alignment", "align", "circle back", "deep dive", "deep-dive", "low-hanging fruit", "move the needle",
  "drive results", "drive impact", "optimize", "optimise", "scalable", "ecosystem", "journey", "landscape",
  "foster", "fostering", "elevate", "elevating", "unlock", "unlocking", "actionable", "learnings",
  "thought leader", "thought leadership", "touch base", "reach out", "reaching out", "best practices",
  "bandwidth", "ideate", "level up", "paradigm", "bespoke", "customer-centric", "mission-critical",
  "next-level", "end-to-end", "at scale", "core competency", "value proposition", "pain point",
  "pain points", "key takeaway", "key takeaways", "optionality", "upskill", "reskill", "north star",
  "north-star", "table stakes", "double down", "double-click", "impacting", "holistic approach",
  "move forward", "going forward", "at the end of the day",
];

const EXCITEMENT_TERMS = [
  "we are excited", "we're excited", "excited to announce", "thrilled to announce", "thrilled to share",
  "delighted to announce", "delighted to share", "proud to announce", "so excited", "i am excited",
  "i'm excited", "excited to apply", "passionate about", "i am passionate", "i'm passionate",
];

const HEDGE_RE =
  /\b(could potentially|may potentially|might possibly|it could be argued|it can be argued|it is worth noting|it should be noted|it is important to note|arguably|perhaps|possibly|potentially|somewhat|relatively|generally speaking|in some cases|to some extent)\b/gi;

const FILLER_RE =
  /\b(in order to|it is important to note|it is worth noting|at the end of the day|when it comes to|in today's|in the world of|the fact that|in terms of|needless to say|for what it's worth|at this point in time|due to the fact that|has the ability to|in the event that|with regard to|with respect to|going forward|move forward)\b/gi;

const STANCE_RE =
  /\b(i think|i bet|i suspect|i'd trust|i would trust|i'd say|i would say|i don't buy|i do not buy|malarkey|nonsense|nonsensical|ridiculous|absurd|brilliant|love|hate|annoying|weird|strange|funny|honestly|actually|wait|i might be wrong|my guess|my bet|your call|you decide|i'm not sure|i am not sure|i'd rather|i would rather|the problem is|the catch is)\b/gi;

const SENSORY_RE =
  /\b(cold|warm|hot|coffee|espresso|rain|sunlight|fluorescent|loud|quiet|smell|smelled|taste|tasted|tired|hungry|sticky|squeaky|humming|blurry|heavy|sharp|sweet|bitter|rough|smooth|headache|laugh|laughed|sigh|sighed|footsteps|noise|messy|stale|burnt|burned)\b/gi;

const SENTENCE_START_STOP = new Set([
  "The", "This", "That", "These", "Those", "It", "Its", "But", "And", "So", "If", "When", "What", "Why",
  "How", "We", "You", "They", "He", "She", "My", "Our", "Your", "Their", "His", "Her", "A", "An", "In",
  "On", "At", "For", "To", "Of", "As", "Or", "Not", "No", "Yes", "Most", "Some", "Many", "Every", "Each",
  "After", "Before", "Then", "Now", "Here", "There", "One", "Two", "Three", "First", "Second", "Third",
]);

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function phraseRegex(phrase) {
  return new RegExp(`\\b${escapeRegExp(phrase).replace(/ /g, "\\s+")}\\b`, "gi");
}

function findTerms(lowerText, terms) {
  const raw = [];
  for (const term of terms) {
    const re = phraseRegex(term);
    let m;
    while ((m = re.exec(lowerText))) {
      raw.push({ index: m.index, length: m[0].length, term, match: m[0] });
      if (m.index === re.lastIndex) re.lastIndex += 1;
    }
  }
  raw.sort((a, b) => b.length - a.length || a.index - b.index);
  const accepted = [];
  for (const hit of raw) {
    const overlaps = accepted.some((a) => hit.index < a.index + a.length && a.index < hit.index + hit.length);
    if (!overlaps) accepted.push(hit);
  }
  accepted.sort((a, b) => a.index - b.index);
  return accepted;
}

function findAll(text, re) {
  const out = [];
  re.lastIndex = 0;
  let m;
  while ((m = re.exec(text))) {
    out.push(m[0]);
    if (m.index === re.lastIndex) re.lastIndex += 1;
  }
  return out;
}

function splitSentences(masked) {
  const guarded = masked
    .replace(/(\d)\.(\d)/g, "$1<DOT>$2")
    .replace(/\b(e\.g|i\.e|etc|vs|mr|mrs|ms|dr)\./gi, (m) => m.replace(/\./g, "<DOT>"));
  return guarded
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.replace(/<DOT>/g, ".").trim())
    .filter((s) => /[A-Za-z0-9]/.test(s));
}

function wordsIn(text) {
  return (text.match(/[A-Za-z0-9]+(?:['\u2019][A-Za-z]+)?/g) || []).length;
}

function mean(nums) {
  return nums.reduce((a, b) => a + b, 0) / (nums.length || 1);
}

function stddev(nums) {
  const m = mean(nums);
  const v = nums.reduce((a, b) => a + (b - m) ** 2, 0) / (nums.length || 1);
  return Math.sqrt(v);
}

function analyzeSoul(text, profile = "general") {
  if (!PROFILES.includes(profile)) throw new Error(`unknown profile: ${profile}`);

  const masked = maskIgnored(text);
  const clean = masked.replace(/[*_#>`]/g, " ");
  const lower = clean.toLowerCase();
  const words = wordsIn(clean);

  // Rhythm
  const sentences = splitSentences(clean);
  const lengths = sentences.map(wordsIn).filter((n) => n > 0);
  const sentenceCount = lengths.length;
  const m = sentenceCount ? mean(lengths) : 0;
  const sd = sentenceCount ? stddev(lengths) : 0;
  const cv = m > 0 ? sd / m : 0;
  let rhythmVerdict = "insufficient data";
  if (words >= 25 && sentenceCount >= 3) {
    if (cv >= 0.5) rhythmVerdict = "varied";
    else if (cv >= 0.3) rhythmVerdict = "steady";
    else rhythmVerdict = "metronome risk";
  }

  // Lexical hits
  const corporate = findTerms(lower, CORPORATE_TERMS);
  const excitement = findTerms(lower, EXCITEMENT_TERMS);
  const hedges = findAll(lower, HEDGE_RE);
  const fillers = findAll(lower, FILLER_RE);
  const triads = findAll(clean, /\b[A-Za-z][A-Za-z'-]+,\s+[A-Za-z][A-Za-z'-]+,\s+(?:and|or)\s+[A-Za-z][A-Za-z'-]+\b/gi);
  const questions = (clean.match(/\?/g) || []).length;
  const exclamations = (clean.match(/!/g) || []).length;
  const contractions = findAll(clean, /\b[A-Za-z]+'(?:t|s|re|ve|ll|d|m)\b/gi);
  const asides = findAll(clean, /\([^()\n]{2,120}\)/g);
  const numbers = findAll(clean, /\b\d[\d,.]*%?|\$\d[\d,.]*\b/g);
  const quotedTerms = findAll(clean, /"[^"\n]{2,40}"/g);
  const firstPerson = findAll(clean, /\b(I|I'm|I'd|I've|I'll|me|my|mine)\b/g);
  const secondPerson = findAll(clean, /\b(you|you're|you'd|you've|you'll|your|yours)\b/gi);
  const pluralFirst = findAll(clean, /\b(we|we're|we'd|we've|we'll|us|our|ours)\b/gi);
  const stance = findAll(lower, STANCE_RE);
  const sensory = findAll(lower, SENSORY_RE);

  // Proper-noun-ish tokens (not sentence starts, not "I")
  let properNouns = 0;
  const tokenRe = /[A-Za-z][A-Za-z0-9'-]*/g;
  let tm;
  while ((tm = tokenRe.exec(clean))) {
    const word = tm[0];
    if (!/^[A-Z][a-z]/.test(word)) continue;
    if (word === "I") continue;
    const before = clean.slice(Math.max(0, tm.index - 3), tm.index);
    const atSentenceStart = tm.index === 0 || /[.!?\n]\s*$/.test(clean.slice(Math.max(0, tm.index - 4), tm.index)) || /^[\s\n>*+-]*$/.test(before);
    if (atSentenceStart && SENTENCE_START_STOP.has(word)) continue;
    if (atSentenceStart) continue;
    properNouns += 1;
  }

  const specifics = numbers.length + properNouns + quotedTerms.length;

  // Risk tally
  let riskScore = 0;
  const warnings = [];
  const corporateDensity = words ? (corporate.length / words) * 100 : 0;
  const hedgeDensity = words ? (hedges.length / words) * 100 : 0;

  if (corporateDensity >= 4) riskScore += 3;
  else if (corporateDensity >= 2) riskScore += 2;
  else if (corporate.length > 0) riskScore += 1;
  if (corporate.length >= 1) {
    const uniq = [...new Set(corporate.map((h) => h.term))];
    warnings.push(`corporate vocabulary: ${corporate.length} hit(s), ${corporateDensity.toFixed(1)} per 100 words (${uniq.join(", ")})`);
  }

  if (hedgeDensity >= 3) riskScore += 2;
  else if (hedges.length >= 2) riskScore += 1;
  if (hedges.length >= 2) warnings.push(`hedging: ${hedges.length} hedge(s) (${[...new Set(hedges.map((h) => h.toLowerCase()))].join(", ")})`);

  if (fillers.length >= 2) riskScore += 2;
  else if (fillers.length === 1) riskScore += 1;
  if (fillers.length >= 1) warnings.push(`filler phrases: ${fillers.length} (${[...new Set(fillers.map((h) => h.toLowerCase()))].join(", ")})`);

  if (triads.length >= 2) riskScore += 2;
  else if (triads.length === 1) riskScore += 1;
  if (triads.length >= 2) warnings.push(`rule-of-three rhythm: ${triads.length} triads`);

  if (excitement.length >= 1) {
    riskScore += 1;
    warnings.push(`performed enthusiasm: ${[...new Set(excitement.map((h) => h.term))].join(", ")}`);
  }

  if (rhythmVerdict === "metronome risk") {
    riskScore += 1;
    warnings.push(`metronome rhythm: sentence length CV ${cv.toFixed(2)} (aim for swing, not a march)`);
  }

  if (stance.length === 0 && contractions.length === 0) {
    riskScore += 1;
    warnings.push("flat affect: no stance words and no contractions");
  }

  if (words >= 25 && specifics === 0) {
    riskScore += 1;
    warnings.push("no concrete anchors: no numbers, names, or quoted terms");
  }

  let robotSmell = "low";
  if (riskScore >= 6) robotSmell = "high";
  else if (riskScore >= 3) robotSmell = "medium";

  // Life signals
  const signals = [];
  if (rhythmVerdict === "varied") signals.push("varied rhythm");
  if (specifics >= 2) signals.push(`concrete specifics (${specifics})`);
  if (questions >= 1) signals.push(`direct question${questions > 1 ? "s" : ""} (${questions})`);
  if (contractions.length >= 2) signals.push("conversational contractions");
  if (stance.length >= 1) signals.push(`stance markers (${stance.length})`);
  if (sensory.length >= 1) signals.push(`sensory/concrete words (${sensory.length})`);
  if (asides.length >= 1) signals.push(`parenthetical aside${asides.length > 1 ? "s" : ""} (${asides.length})`);
  const shortSentences = lengths.filter((n) => n <= 5).length;
  if (shortSentences >= 1) signals.push(`short punch sentence${shortSentences > 1 ? "s" : ""} (${shortSentences})`);
  if (firstPerson.length >= 1) signals.push("first-person ownership");
  if (secondPerson.length >= 1) signals.push("direct address");

  return {
    profile,
    words,
    sentences: sentenceCount,
    rhythm: {
      mean: Number(m.toFixed(1)),
      stddev: Number(sd.toFixed(1)),
      cv: Number(cv.toFixed(2)),
      lengths,
      verdict: rhythmVerdict,
    },
    corporate: corporate.map((h) => h.match),
    excitement: excitement.map((h) => h.match),
    hedges,
    fillers,
    triads,
    counts: {
      corporate: corporate.length,
      corporateDensity: Number(corporateDensity.toFixed(1)),
      hedges: hedges.length,
      fillers: fillers.length,
      triads: triads.length,
      excitement: excitement.length,
      specifics,
      numbers: numbers.length,
      properNouns,
      quotedTerms: quotedTerms.length,
      questions,
      exclamations,
      contractions: contractions.length,
      asides: asides.length,
      stance: stance.length,
      sensory: sensory.length,
      firstPerson: firstPerson.length,
      secondPerson: secondPerson.length,
      pluralFirst: pluralFirst.length,
    },
    robotSmell,
    riskScore,
    signals,
    warnings,
  };
}

function parseArgs(argv) {
  const options = { file: null, profile: "general", json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--file") {
      if (i + 1 >= argv.length) return { error: "--file needs a path" };
      options.file = argv[++i];
    } else if (arg === "--profile") {
      if (i + 1 >= argv.length) return { error: "--profile needs a value" };
      options.profile = argv[++i];
    } else if (arg === "--json") {
      options.json = true;
    } else if (arg === "-h" || arg === "--help") {
      options.help = true;
    } else {
      return { error: `unknown argument: ${arg}` };
    }
  }
  if (!PROFILES.includes(options.profile)) return { error: `invalid --profile value: ${options.profile}` };
  return options;
}

function formatReport(r) {
  const c = r.counts;
  const lines = [];
  lines.push(`soul-meter (${r.profile}): ${r.words} words, ${r.sentences} sentences`);
  lines.push(
    `  rhythm     | mean ${r.rhythm.mean} words, CV ${r.rhythm.cv} (${r.rhythm.verdict}) | profile ${r.rhythm.lengths.join("-") || "n/a"}`
  );
  lines.push(
    `  robot-ish  | corporate ${c.corporate} (${c.corporateDensity}/100w), hedges ${c.hedges}, filler ${c.fillers}, triads ${c.triads}, performed enthusiasm ${c.excitement}`
  );
  lines.push(
    `  life       | specifics ${c.specifics} (numbers ${c.numbers}, names ${c.properNouns}, quotes ${c.quotedTerms}), questions ${c.questions}, asides ${c.asides}, contractions ${c.contractions}, stance ${c.stance}, sensory ${c.sensory}`
  );
  lines.push(`  robot smell: ${r.robotSmell.toUpperCase()} (risk ${r.riskScore})`);
  lines.push(`  life signals: ${r.signals.length ? r.signals.join(", ") : "none found"}`);
  if (r.warnings.length) {
    lines.push("  watch:");
    for (const w of r.warnings) lines.push(`    - ${w}`);
  } else {
    lines.push("  watch: nothing flagged");
  }
  return lines.join("\n") + "\n";
}

function main(argv) {
  const options = parseArgs(argv);
  if (options.error) {
    process.stderr.write(`soul-meter.js: ${options.error}\n\n${USAGE}`);
    return 2;
  }
  if (options.help) {
    process.stdout.write(USAGE);
    return 0;
  }
  let text;
  try {
    text = options.file === null ? fs.readFileSync(0, "utf8") : fs.readFileSync(path.resolve(options.file), "utf8");
  } catch (e) {
    process.stderr.write(`soul-meter.js: cannot read ${options.file === null ? "stdin" : options.file}: ${e.message}\n`);
    return 2;
  }
  const report = analyzeSoul(text, options.profile);
  if (options.json) process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  else process.stdout.write(formatReport(report));
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { analyzeSoul, formatReport, PROFILES };
