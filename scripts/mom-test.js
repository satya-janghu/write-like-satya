#!/usr/bin/env node
"use strict";

// Build a blind A/B recognition sheet from paired real and generated samples.
// The rater should not know which side is which. Keep the key away from them.

const fs = require("fs");
const path = require("path");

const USAGE = `Usage: mom-test.js --real <dir> --gen <dir> --out <dir> [options]

Pairs files by basename across two folders (same names required), flips the
order of each pair, and writes a blind sheet plus a separate answer key.

Options:
  --real <dir>     Folder of real Satya samples (.md or .txt)
  --gen <dir>      Folder of generated samples with matching basenames (.md or .txt)
  --out <dir>      Output folder (default: current directory)
  --seed <n>       Shuffle seed for reproducible sheets (default: 2026)
  --title <text>   Sheet title (default: "Mom Test")
  -h, --help       Show this help

Outputs: mom-test-sheet.md, mom-test-answers.md, mom-test-key.json
`;

const TEXT_EXT = new Set([".md", ".txt", ".text"]);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function listTextFiles(dir) {
  const out = new Map();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    if (/^readme(\.(md|txt))?$/i.test(entry.name)) continue;
    out.set(entry.name, path.join(dir, entry.name));
  }
  return out;
}

function quoteBlock(text) {
  return text
    .replace(/\r\n/g, "\n")
    .trim()
    .split("\n")
    .map((line) => (line.trim() === "" ? ">" : `> ${line}`))
    .join("\n");
}

function parseArgs(argv) {
  const options = { real: null, gen: null, out: ".", seed: 2026, title: "Mom Test", help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const need = () => {
      if (i + 1 >= argv.length) throw new Error(`${arg} needs a value`);
      return argv[++i];
    };
    try {
      if (arg === "--real") options.real = need();
      else if (arg === "--gen") options.gen = need();
      else if (arg === "--out") options.out = need();
      else if (arg === "--seed") options.seed = Number.parseInt(need(), 10);
      else if (arg === "--title") options.title = need();
      else if (arg === "-h" || arg === "--help") options.help = true;
      else throw new Error(`unknown argument: ${arg}`);
    } catch (e) {
      return { error: e.message };
    }
  }
  if (!options.help) {
    if (!options.real || !options.gen) return { error: "--real and --gen are both required" };
    if (!Number.isFinite(options.seed)) return { error: "--seed must be a number" };
  }
  return options;
}

function main(argv) {
  const options = parseArgs(argv);
  if (options.error) {
    process.stderr.write(`mom-test.js: ${options.error}\n\n${USAGE}`);
    return 2;
  }
  if (options.help) {
    process.stdout.write(USAGE);
    return 0;
  }

  const realDir = path.resolve(options.real);
  const genDir = path.resolve(options.gen);
  let realFiles;
  let genFiles;
  try {
    realFiles = listTextFiles(realDir);
    genFiles = listTextFiles(genDir);
  } catch (e) {
    process.stderr.write(`mom-test.js: cannot read input folder: ${e.message}\n`);
    return 2;
  }

  const realOnly = [...realFiles.keys()].filter((n) => !genFiles.has(n));
  const genOnly = [...genFiles.keys()].filter((n) => !realFiles.has(n));
  if (realOnly.length || genOnly.length) {
    process.stderr.write("mom-test.js: files must pair by basename across --real and --gen\n");
    if (realOnly.length) process.stderr.write(`  only in --real: ${realOnly.join(", ")}\n`);
    if (genOnly.length) process.stderr.write(`  only in --gen: ${genOnly.join(", ")}\n`);
    return 2;
  }

  const names = [...realFiles.keys()].sort((a, b) => a.localeCompare(b));
  if (names.length === 0) {
    process.stderr.write("mom-test.js: no paired .md or .txt files found\n");
    return 2;
  }

  const rand = mulberry32(options.seed);
  const pairs = [];
  const sheet = [];
  const answerRows = [];

  sheet.push(`# ${options.title}`, "");
  sheet.push(
    `You are about to read ${names.length} pair${names.length === 1 ? "" : "s"} of short pieces. In each pair, one was written by Satya and one was written by an AI trained to sound like Satya.`,
    ""
  );
  sheet.push(
    "For each pair, choose **A**, **B**, or **cannot tell**. Trust your gut. Do not compare pairs against each other. Do not peek at any answer key.",
    ""
  );
  sheet.push("Write your answers on the answer sheet provided. Read each pair once, decide, and move on.", "");
  sheet.push("---", "");

  names.forEach((name, idx) => {
    const pairNumber = idx + 1;
    const firstIsReal = rand() < 0.5;
    const realText = fs.readFileSync(realFiles.get(name), "utf8");
    const genText = fs.readFileSync(genFiles.get(name), "utf8");
    const A = firstIsReal ? { source: "real", file: name, text: realText } : { source: "generated", file: name, text: genText };
    const B = firstIsReal ? { source: "generated", file: name, text: genText } : { source: "real", file: name, text: realText };

    sheet.push(`## Pair ${pairNumber}`, "");
    sheet.push(`### ${pairNumber}A`, "", quoteBlock(A.text), "");
    sheet.push(`### ${pairNumber}B`, "", quoteBlock(B.text), "");
    sheet.push("---", "");

    pairs.push({
      pair: pairNumber,
      A: { source: A.source, file: name },
      B: { source: B.source, file: name },
    });
    answerRows.push(`| ${pairNumber} |  |  |  |`);
  });

  sheet.push("End of pairs. Hand the answer sheet back to the organizer.", "");

  const answers = [
    `# ${options.title}: answer sheet`,
    "",
    "For each pair: write **A** or **B** for the piece you think Satya wrote, or **cannot tell** if you genuinely cannot decide. Confidence: 1 = coin flip, 2 = fairly sure, 3 = certain. Tell us what gave it away (a phrase, a rhythm, a detail, a feeling).",
    "",
    "| Pair | Satya wrote (A / B / cannot tell) | Confidence (1-3) | What gave it away? |",
    "|---|---|---|---|",
    ...answerRows,
    "",
  ].join("\n");

  const key = {
    title: options.title,
    seed: options.seed,
    createdAt: new Date().toISOString(),
    instruction: "Do not show this key to the rater until the answer sheet is returned.",
    pairs,
  };

  try {
    const outDir = path.resolve(options.out);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "mom-test-sheet.md"), sheet.join("\n"), "utf8");
    fs.writeFileSync(path.join(outDir, "mom-test-answers.md"), answers, "utf8");
    fs.writeFileSync(path.join(outDir, "mom-test-key.json"), JSON.stringify(key, null, 2) + "\n", "utf8");
    process.stdout.write(`mom-test.js: wrote ${names.length} paired samples to ${outDir}\n`);
    process.stdout.write("  mom-test-sheet.md    (give this to the rater)\n");
    process.stdout.write("  mom-test-answers.md  (give this to the rater with the sheet)\n");
    process.stdout.write("  mom-test-key.json    (keep this away from the rater)\n");
  } catch (e) {
    process.stderr.write(`mom-test.js: cannot write output: ${e.message}\n`);
    return 2;
  }
  return 0;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { mulberry32, listTextFiles };
