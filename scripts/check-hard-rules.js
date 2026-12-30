#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const PROFILES = ["general", "social", "job-application", "cold-outreach"];

const USAGE = `Usage: check-hard-rules.js [options]

Checks text for write-like-satya hard-rule violations. Read-only.

Options:
  --file <path>                                  Read text from a file (default: stdin)
  --profile <general|social|job-application|cold-outreach>
                                                 Rule profile (default: general)
  --json                                         Print JSON
  -h, --help                                     Show this help

Universal rules (all profiles): no em dashes, no en dashes, no double-hyphen dashes,
straight quotes only, no ellipsis glyph, no zero-width characters, no placeholder
residue, no chat/search copy-paste residue.

Profile rules:
  social          max 1 emoji and only as the final character; max 1 exclamation mark;
                  max 2 hashtags; no engagement-bait closings; no bold/heading markdown
  job-application no emoji, no exclamation marks, no hashtags, no bold/heading markdown,
                  no cover-letter cliche phrases
  cold-outreach   no emoji, no exclamation marks, no hashtags, no markdown formatting,
                  no outreach cliche phrases

Exit codes: 0 clean, 1 violations found, 2 usage or I/O error.
`;

const CHAR_RULES = [
  {
    rule: "em-dash",
    re: /\u2014/g,
    message: "em dash (U+2014). Replace with a period, comma, colon, or parentheses.",
  },
  {
    rule: "en-dash",
    re: /\u2013/g,
    message: "en dash (U+2013). Use an ASCII hyphen or rephrase.",
  },
  {
    rule: "smart-quote",
    re: /[\u201C\u201D\u2018\u2019\u201E\u201A]/g,
    message: "curly quote or apostrophe. Type straight quotes (\") and apostrophes (').",
  },
  {
    rule: "ellipsis-glyph",
    re: /\u2026/g,
    message: "ellipsis glyph (U+2026). Social only: type three ASCII dots (...); job applications and cold outreach: remove.",
  },
  {
    rule: "double-hyphen",
    re: /(?<!-)--(?!-)/g,
    message: "double hyphen used as a dash. Use a period, comma, colon, or parentheses.",
  },
  {
    rule: "zero-width",
    re: /[\u200B\u200C\uFEFF]/g,
    message: "zero-width or invisible character. Delete it.",
  },
];

const RESIDUE_RE =
  /contentReference|oaicite|turn\d+(?:search|news|view)\d*|\[cite[:_][^\]]*\]|grok_card|ppl-ai-file-upload|utm_source=(?:chatgpt|openai)[^\s&]*|\u21A9/gi;

const PLACEHOLDER_RE =
  /\b(?:TODO|TBD|FIXME)\b|\[(?:INSERT|PLACEHOLDER|YOUR [A-Z][A-Z ]*|Insert [^\]]*|Your [^\]]*)\]|\{\{[^}]*\}\}|\bINSERT_[A-Z_]+\b|\bPASTE_[A-Z_]+_HERE\b|\b20\d{2}-XX-XX\b/gi;

const SOCIAL_BAIT_RES = [
  /\bagree\?/gi,
  /\bcomment below\b/gi,
  /\blet that sink in\b/gi,
  /\bwho'?s with me\b/gi,
  /\bfollow for more\b/gi,
  /\btag a friend\b/gi,
  /\bdrop a comment\b/gi,
  /\bshare your thoughts below\b/gi,
  /\brepost if\b/gi,
];

const JOB_BANNED_PHRASES = [
  "excited to apply",
  "i am excited",
  "i'm excited",
  "so excited",
  "passionate",
  "passionate about",
  "i am passionate",
  "i'm passionate",
  "leverage my",
  "leveraging my",
  "proven track record",
  "track record of success",
  "detail-oriented",
  "detail oriented",
  "dynamic environment",
  "fast-paced environment",
  "fast paced environment",
  "team player",
  "self-starter",
  "self starter",
  "go-getter",
  "go getter",
  "think outside the box",
  "wear many hats",
  "hit the ground running",
  "value-add",
  "value add",
  "synergy",
  "perfect fit",
  "dream role",
  "dream job",
  "dream company",
  "hope this finds you well",
  "hope this email finds you well",
  "to whom it may concern",
  "please find attached",
  "thank you for your consideration",
  "look forward to hearing from you",
  "i look forward to hearing",
  "results-driven",
  "results driven",
  "strong communicator",
  "roll up my sleeves",
  "think on my feet",
  "world-class",
  "best-in-class",
  "cutting-edge",
  "cutting edge",
  "game-changer",
  "game changer",
  "seamless",
  "seamlessly",
  "revolutionize",
];

const OUTREACH_BANNED_PHRASES = [
  "hope this finds you well",
  "hope this email finds you well",
  "hope you're well",
  "hope you are well",
  "hope you're doing well",
  "hope you are doing well",
  "i wanted to reach out",
  "i wanted to touch base",
  "wanted to reach out",
  "quick question",
  "quick chat",
  "quick call",
  "reach out",
  "reaching out",
  "circle back",
  "circling back",
  "touch base",
  "pick your brain",
  "bumping this",
  "just bumping",
  "just following up",
  "following up on my last",
  "follow up on my last",
  "i know you're busy",
  "i know you are busy",
  "i'll keep this brief",
  "i'll keep it brief",
  "i'll keep it short",
  "i'll keep this short",
  "would love to",
  "i'd love to",
  "i would love to",
  "i was blown away",
  "blown away by",
  "big fan of your work",
  "been following your work",
  "game-changer",
  "game changer",
  "revolutionary",
  "seamless",
  "seamlessly",
  "cutting-edge",
  "cutting edge",
  "no-brainer",
  "no brainer",
  "at your earliest convenience",
  "thanks in advance",
  "looking forward to hearing from you",
  "synergy",
  "leverage",
  "low-hanging fruit",
  "low hanging fruit",
  "move the needle",
  "disrupt",
  "disruptive",
  "i just wanted to",
];

function blank(s) {
  return s.replace(/[^\n]/g, " ");
}

// Replace ignored spans (frontmatter, fenced code, HTML comments, URLs, inline code)
// with spaces of the same length so indexes still map to the original text.
function maskIgnored(text) {
  let masked = text;

  const fm = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(masked);
  if (fm) masked = blank(fm[0]) + masked.slice(fm[0].length);

  const patterns = [
    /(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n\1[ \t]*(?=\n|$)/g,
    /<!--[\s\S]*?-->/g,
    /https?:\/\/[^\s<>()]+/g,
    /`[^`\n]*`/g,
  ];
  for (const re of patterns) masked = masked.replace(re, (m) => blank(m));
  return masked;
}

function lineCol(text, index) {
  let line = 1;
  let lastNewline = -1;
  for (let i = 0; i < index && i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) {
      line += 1;
      lastNewline = i;
    }
  }
  return { line, column: index - lastNewline };
}

function findEmoji(masked) {
  const hits = [];
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    for (const part of segmenter.segment(masked)) {
      const s = part.segment;
      if (/\p{Extended_Pictographic}/u.test(s) || /^[0-9#*]\uFE0F?\u20E3$/.test(s)) {
        hits.push({ index: part.index, segment: s });
      }
    }
    return hits;
  }
  const re = /\p{Extended_Pictographic}/gu;
  let m;
  while ((m = re.exec(masked))) hits.push({ index: m.index, segment: m[0] });
  return hits;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function phraseRegex(phrase) {
  const escaped = escapeRegExp(phrase).replace(/ /g, "\\s+");
  const start = /^[a-z0-9]/i.test(phrase) ? "\\b" : "";
  const end = /[a-z0-9]$/i.test(phrase) ? "\\b" : "";
  return new RegExp(start + escaped + end, "gi");
}

// Returns matches for the phrase list, dropping shorter overlapping matches.
function findPhrases(normalized, phrases) {
  const raw = [];
  for (const phrase of phrases) {
    const re = phraseRegex(phrase);
    let m;
    while ((m = re.exec(normalized))) {
      raw.push({ index: m.index, length: m[0].length, phrase, match: m[0] });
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

function checkText(text, profile = "general") {
  if (!PROFILES.includes(profile)) throw new Error(`unknown profile: ${profile}`);

  const violations = [];
  const masked = maskIgnored(text);
  const normalized = masked.toLowerCase().replace(/[\u2018\u2019]/g, "'");

  function add(rule, index, match, message) {
    const pos = lineCol(text, index);
    violations.push({ rule, line: pos.line, column: pos.column, match, message });
  }

  // Universal character rules
  for (const { rule, re, message } of CHAR_RULES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(masked))) {
      add(rule, m.index, m[0], message);
      if (m.index === re.lastIndex) re.lastIndex += 1;
    }
  }

  // Copy-paste residue
  RESIDUE_RE.lastIndex = 0;
  for (let m = RESIDUE_RE.exec(masked); m; m = RESIDUE_RE.exec(masked)) {
    add("copy-residue", m.index, m[0], "copy-paste residue from a chat or search model. Delete it.");
  }

  // Unfilled placeholders
  PLACEHOLDER_RE.lastIndex = 0;
  for (let m = PLACEHOLDER_RE.exec(masked); m; m = PLACEHOLDER_RE.exec(masked)) {
    add("placeholder", m.index, m[0], "unfilled placeholder. Leave visible for the user or resolve it with supplied facts; never guess.");
  }

  const exclamations = [];
  for (let i = 0; i < masked.length; i += 1) {
    if (masked[i] === "!") exclamations.push(i);
  }

  const hashtags = [];
  const HASHTAG_RE = /(^|[\s(])#[\p{L}\p{N}_]+/gu;
  for (let m = HASHTAG_RE.exec(masked); m; m = HASHTAG_RE.exec(masked)) {
    const lead = m[0].length - m[0].replace(/^[\s(]/, "").length;
    hashtags.push(m.index + lead);
  }

  const markdownChecks = [];
  if (profile === "social" || profile === "job-application" || profile === "cold-outreach") {
    markdownChecks.push(
      /\*\*[^*\n]+\*\*/g,
      /(^|\n)__[^_\n]+__/g,
      /(^|\n)#{1,6}\s/g,
      /(^|\n)[ \t]*([-*_])(?:[ \t]*\2){2,}[ \t]*(?=\n|$)/g
    );
    if (profile === "cold-outreach") {
      markdownChecks.push(/(^|\n)[ \t]*[-*+]\s+/g, /(^|\n)>\s/g);
    }
  }
  for (const re of markdownChecks) {
    let m;
    while ((m = re.exec(masked))) {
      const lead = m[0].startsWith("\n") ? 1 : 0;
      add("markdown-formatting", m.index + lead, m[0].replace(/^\n/, ""), "markdown styling in plain short-form copy. Use plain text.");
      if (m.index === re.lastIndex) re.lastIndex += 1;
    }
  }

  if (profile === "social") {
    const emoji = findEmoji(masked);
    if (emoji.length > 1) {
      add("emoji-limit", emoji[1].index, emoji.map((e) => e.segment).join(" "), `found ${emoji.length} emoji; social allows at most one, at the very end.`);
    } else if (emoji.length === 1) {
      const trimmedEnd = masked.replace(/\s+$/, "").length;
      const hit = emoji[0];
      if (hit.index + hit.segment.length < trimmedEnd) {
        add("emoji-position", hit.index, hit.segment, "the single emoji must be the very last character of the post (no trailing text or punctuation).");
      }
    }
    if (exclamations.length > 1) {
      add("exclamation-limit", exclamations[1], `! x${exclamations.length}`, `found ${exclamations.length} exclamation marks; social allows at most one (and never for hype).`);
    }
    if (hashtags.length > 2) {
      add("hashtag-limit", hashtags[2], `# x${hashtags.length}`, `found ${hashtags.length} hashtags; social allows at most 2.`);
    }
    for (const re of SOCIAL_BAIT_RES) {
      let m;
      while ((m = re.exec(normalized))) {
        add("engagement-bait", m.index, m[0], "engagement-bait phrase. Invite the reader's own conclusion instead.");
        if (m.index === re.lastIndex) re.lastIndex += 1;
      }
    }
  }

  if (profile === "job-application" || profile === "cold-outreach") {
    const ASCII_ELLIPSIS_RE = /\.{2,}/g;
    for (let m = ASCII_ELLIPSIS_RE.exec(masked); m; m = ASCII_ELLIPSIS_RE.exec(masked)) {
      add("ellipsis-ascii", m.index, m[0], `${profile} copy allows no ellipses of any kind. Remove the dots or rewrite the sentence.`);
    }
    const emoji = findEmoji(masked);
    if (emoji.length) {
      add("emoji-banned", emoji[0].index, emoji.map((e) => e.segment).join(" "), `${profile} copy allows no emoji.`);
    }
    if (exclamations.length) {
      for (const idx of exclamations) add("exclamation-banned", idx, "!", `${profile} copy allows no exclamation marks.`);
    }
    if (hashtags.length) {
      for (const idx of hashtags) add("hashtag-banned", idx, "#", `${profile} copy allows no hashtags.`);
    }
  }

  let phrases = [];
  if (profile === "social") {
    // No generic phrase list for social: its deliberate quirks and hooks are voice.
    phrases = [];
  } else if (profile === "job-application") {
    phrases = JOB_BANNED_PHRASES;
  } else if (profile === "cold-outreach") {
    phrases = OUTREACH_BANNED_PHRASES;
  }
  for (const hit of findPhrases(normalized, phrases)) {
    add("banned-phrase", hit.index, hit.match, `banned ${profile} cliche: "${hit.phrase}". Say it plainly or cut it.`);
  }

  violations.sort((a, b) => a.line - b.line || a.column - b.column || a.rule.localeCompare(b.rule));

  const counts = {};
  for (const v of violations) counts[v.rule] = (counts[v.rule] || 0) + 1;

  return { profile, ok: violations.length === 0, violations, counts };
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
  if (!PROFILES.includes(options.profile)) {
    return { error: `invalid --profile value: ${options.profile} (use ${PROFILES.join(", ")})` };
  }
  return options;
}

function main(argv) {
  const options = parseArgs(argv);
  if (options.error) {
    process.stderr.write(`check-hard-rules.js: ${options.error}\n\n${USAGE}`);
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
    process.stderr.write(`check-hard-rules.js: cannot read ${options.file === null ? "stdin" : options.file}: ${e.message}\n`);
    return 2;
  }

  const result = checkText(text, options.profile);

  if (options.json) {
    process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  } else if (result.ok) {
    process.stdout.write(`hard-rules check (${options.profile}): PASS, no violations\n`);
  } else {
    process.stdout.write(`hard-rules check (${options.profile}): FAIL\n`);
    for (const v of result.violations) {
      process.stdout.write(`  line ${v.line}, col ${v.column} [${v.rule}]: ${v.message} Found: ${JSON.stringify(v.match)}\n`);
    }
    process.stdout.write(`  ${result.violations.length} hard-rule violation(s)\n`);
  }

  return result.ok ? 0 : 1;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { checkText, maskIgnored, PROFILES };
