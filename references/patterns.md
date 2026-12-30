# AI writing tells and exceptions

The merged catalog of patterns that make short-form writing sound machine-generated, with the exceptions that keep the rules from flattening good writing. It condenses avoid-ai-writing's pattern catalog and detector, anti-vibe-writing's English removal list, and Satya's voice profile.

## 1. How to use this catalog

- Read [hard-rules.md](hard-rules.md) first. Hard-rule violations are not judgment calls. Everything in this file is a candidate AI-tell that still needs context.
- A **candidate** is worth checking. A **finding** is confirmed after reading the rule's exceptions and the surrounding meaning. An **edit** requires mode and scope under [editing-contract.md](editing-contract.md).
- Judge by co-occurrence. A single transition word, one em dash in protected material, or plain grammar is weak evidence on its own.
- This is a writing-quality tool, not an authorship verdict. Never use it to accuse a writer or to make a hiring or academic decision.
- Satya's deliberate social quirks are listed in section 7. They are voice, not tells.
- This file catches AI *tells*. The related problems of corporate-robot stance (distance, risk reduction, even care, performed enthusiasm, ceremony) and of soulless but clean prose are covered in [anti-corporate.md](anti-corporate.md) and [soul.md](soul.md). Use the soul meter (`scripts/soul-meter.js`) to surface those.

## 2. Priority tiers

**P0: credibility killers (fix immediately)**

- Fabricated facts, figures, clients, quotes, or credentials
- Chatbot residue and leftover assistant framing
- Cutoff disclaimers or source-gap narration ("the available information does not establish...")
- Vague authority ("experts believe", "studies show") with no named source
- Leftover placeholders, tracking parameters, or citation markup
- Deleted AI disclosures or platform labels (never delete them)

**P1: obvious AI smell (fix before sending)**

- High-signal stock vocabulary (section 4)
- Template openers and filler transitions
- Negative parallelism ("not X, it's Y", "less like X, more like Y")
- Significance inflation and generic future-narrative closers
- Rule-of-three padding, staccato fragments, synonym cycling
- Bold overuse, decorative headings, emoji-icon bullets, engagement-bait closings

**P2: polish (fix when time allows)**

- Mild transition words used as scaffolding ("Additionally", "Moreover")
- Uniform sentence or paragraph length
- Title Case headings or TL;DR labels
- Mild signposting ("Here's what you need to know") when it adds nothing

## 3. Typography and layout

All typographic bans live in [hard-rules.md](hard-rules.md): no em dashes, en dashes, double-hyphen dashes, smart quotes, ellipsis glyph, or zero-width characters. This section covers AI *layout*, which is softer.

| AI layout habit | What a person types instead |
|---|---|
| Bold on key terms throughout | Nothing; the words carry the emphasis. Zero or one bold span at most |
| A heading over every 2-3 sentence chunk | Fewer or no headings; let paragraphs work |
| A bulleted list of full sentences | A paragraph or an inline list |
| `> Note:` / callout blockquotes | Fold the note into a sentence |
| `---` horizontal rules between sections | A blank line |
| Table for two or three items | One sentence |
| `TL;DR:` / `Key takeaway:` labels | Put the point in the first sentence |
| Emoji or icon headings | Plain sentence-case words |
| Arrows and bullet glyphs mid-sentence (`→`, `•`, `·`) | Words or restructure |

Keep structure only where the reader navigates by it: real steps, real evidence lists, real rules or frameworks. Satya's social posts may use short scannable numbered rules and short bullet sequences by design.

## 4. Words and phrases

Match inflected forms unless noted. Context matters more than the list: a word that is a tell in a launch post can be the right term in a technical answer.

### Tier 1: review every match

**1A: high-signal AI vocabulary.** Replace with the plain word or name the specific thing:

delve, landscape (as metaphor), tapestry, realm, paradigm, embark, beacon (metaphor), testament to, robust, comprehensive, cutting-edge, leverage (verb), pivotal, underscores, meticulous, seamless, game-changer, hit differently, watershed moment, nestled, vibrant, thriving, showcasing, deep dive, unpack, bustling, intricate, complexities, ever-evolving, enduring, daunting, holistic, actionable, impactful, learnings, thought leader, best practices, at its core, synergy, interplay, keen (intensifier), genuinely (intensifier), symphony (metaphor), embrace (metaphor), load-bearing (abstract metaphor).

**1B: clarity edits (wordiness, not authorship evidence).** Good to fix, but do not present them as machine authorship:

utilize → use; in order to → to; due to the fact that → because; serves as → is; features (verb) → has; boasts → has; presents (inflated) → is, shows; commence → start; ascertain → find out; endeavor → try; facilitate → help, run; prior to → before.

### Tier 2: flag when two or more appear in one paragraph

harness, navigate, foster, elevate, unleash, streamline, empower, bolster, spearhead, resonate, revolutionize, underpin, nuanced, crucial, multifaceted, ecosystem (metaphor), myriad, plethora, encompass, catalyze, reimagine, galvanize, augment, cultivate, illuminate, elucidate, juxtapose, paradigm-shifting, transformative, cornerstone, paramount, poised (to), burgeoning, nascent, quintessential, overarching, quietly, deeply (significance collocations), underpinnings, dependable (this form only), clearer (this form only), practical (this form only), steady (this form only), robust, comprehensive, seamless, pivotal, showcase, landscape.

A single Tier 2 word is not a finding. Two or more in the same paragraph is the trigger; legitimate technical senses still pass (for example `robust` in statistics, `ecosystem` in biology).

### Tier 3: flag only when one word repeats heavily

Threshold: one word appears at least `max(3, floor(words × 0.03))` times. In a 100-word post that is 3 uses of the same word; in 1,000 words it is 30.

significant, innovative, effective, dynamic, scalable, compelling, unprecedented, exceptional, remarkable, sophisticated, instrumental, world-class, state-of-the-art, best-in-class, verbatim.

### Template and filler phrases

Cut or rewrite:

- "It is important to note that", "It is worth noting", "At the end of the day"
- "In today's fast-paced landscape", "In an era where", "In the ever-evolving world of"
- "This innovative solution", "Seamless, robust, and scalable"
- "Whether you are a founder, builder, or operator"
- "Let's dive in", "Here's what you need to know", "But first", "Without further ado"
- "Great question!", "I hope this helps", "Hope this helps!", "You're absolutely right"
- "In conclusion", "Ultimately", "All in all" as a recap

### Transition scaffolding

Moreover, Furthermore, Additionally, That said, Having said that, On the other hand, It goes without saying, Notably, Importantly, Interestingly. One is fine. A trail of them propping up every sentence reads assembled. Prefer plain connectors: "but", "so", "also", "and", "the catch is".

### Source-gap hedges

"the available information does not establish...", "based on available sources", "is not widely documented", "should not be confused with X" (when nobody suggested confusion), "it remains to be seen". Say what is known. If something is missing, say once, plainly, that it is unknown.

## 5. Sentence shapes and rhetorical habits

- **Negative parallelism.** "It's not X, it's Y", "This isn't about X. It's about Y.", "Not X. Just Y.", "Less like X, more like Y", "more than just X, it's Y", "not simply X", "rather than relying on X". It knocks down a claim nobody made. State the positive claim directly. Default: zero per piece. Satya's voice does not rely on these frames.
- **Multi-negation countdown.** "Not the price. Not the features. Not the speed. Trust." Cut to the point.
- **Tailing negation.** "The options come from the selected item, no guessing." Write a real clause or cut the fragment.
- **Rhetorical question openers.** Stock in AI copy ("Ever wonder why...?", "What if I told you...?"). Exception: a real, specific question is part of Satya's social hook style ("Why did your marketing fail in 2026?"). Keep it when it asks something the piece actually answers. Never in job applications or cold outreach.
- **Rule-of-three padding.** Three adjectives, three parallel clauses, three examples for symmetry. Keep only when there are genuinely three.
- **Trailing participle significance.** ", highlighting...", ", underscoring...", ", ensuring...", ", reflecting...", ", showcasing...", ", contributing to...". Cut the tail or give the significance its own sentence with evidence.
- **Hedge stacking.** "could potentially", "may eventually", "might possibly", "it could be argued that". Preserve real uncertainty, cut the pile-up.
- **Copula avoidance.** "serves as", "stands as", "acts as", "represents" where "is" works. Use "is" and "has".
- **Synonym cycling.** Calling the same thing four names to avoid repetition. Pick the clearest term and repeat it.
- **False ranges.** "Everything from onboarding to analytics to billing" when there is no spectrum. List the items.
- **Signposting.** "Let's dive in", "Here's the thing", "Now let's talk about", "But first". Just say it.
- **Sycophancy and throat-clearing.** "Great question!", "As someone who...", "In my humble opinion", unprompted disclaimers. Start on the substance.
- **Unsourced authority.** "Studies show", "Experts agree", "Research indicates" with no name. Name the source or claim the view as your own.
- **Staccato overcorrection.** Three or more short sentences in a row, one-line paragraphs throughout, or a lone fragment as the closer. Merge some.
- **Uniform rhythm.** Every sentence lands at the same length and pressure. Vary the cadence.
- **"This matters" / "why X matters".** Significance announcement without the significance. Show why it matters or cut it.
- **Performed insight.** "Here's the uncomfortable truth", "Nobody talks about this", "Read that again". Drop the performance; make the claim.
- **Manufactured punchlines.** Setup, reversal, smug one-liner. Fine once in social when it is a real thought; never stacked.
- **Recap-flattery opener.** "You've probably heard X, and you're right to care." Start with the point.
- **Numeric list inflation.** Numbered frameworks where no sequence or enumeration helps. Use prose.
- **Hashtag stuffing.** More than two hashtags on social, any hashtag in applications or outreach.
- **Emoji walls.** Emoji on every line, emoji as bullets, emoji mid-sentence.

## 6. Scenario-specific tells

### Social posts and comments

- "This.", "Agree?", "Let that sink in", "Read that again", "Hot take:", "Unpopular opinion:", "Thread 🧵", "Here's the thing", "Normalize X", "The future is X".
- Symmetrical three-line "broetry", one-line paragraphs as a tic, LinkedIn "I was rejected. Then I learned..." parables.
- "Follow for more", "Comment below", "Who's with me", "Tag a friend".
- Fake vulnerability, fake casual register ("Yo fam, let's talk about ROI"), walls of emoji, emoji-led headings.
- Reddit-specific: marketing polish, forced folksiness, links in a first comment, pretending to be a happy customer. Answer first, disclose affiliations.

### Job application answers and cover letters

- "I am excited to apply", "I am writing to express my interest", "As a [role] with X years of experience..."
- "passionate about", "proven track record", "detail-oriented", "dynamic environment", "team player", "perfect fit", "dream role", "hit the ground running".
- Restating the job description, flattering the company ("I have long admired..."), empty closing lines.
- Three adjective triads per sentence, "not only X but also Y", "I would be a great fit because...".
- Invented metrics, invented enthusiasm, or taking sole credit for "we" outcomes.
- Heavy markdown, emoji, exclamation marks, hashtags, or bullet fragments in form fields.

### Cold outreach emails and DMs

- "I hope this email finds you well", "I wanted to reach out", "quick question", "pick your brain", "circle back", "just bumping this", "I know you're busy".
- Fake compliments ("I was blown away by your recent post", "big fan of your work"), invented familiarity ("loved your talk at X" when no talk was supplied).
- "game-changer", "seamless", "revolutionary", "no-brainer", "10x your...".
- Multiple asks, stacked social proof, vague claims with no numbers, guilt-tripping follow-ups.
- Bullet-point "value props", bold labels, video/booking links with no reason why.

## 7. Satya's deliberate voice exceptions

These are intentional and must survive a generic de-AI pass. They never override [hard-rules.md](hard-rules.md) or the scenario caps.

- **Social:** hook-first questions or named rules; preemptive counter-arguments; parenthetical asides; scannable rules and bullet sequences; open-ended closings that hand judgment to the reader; forward-slash groups; `+` for "and"; `# 2` numbering; ASCII `...` and occasional `..` pauses; at most one closing emoji (often 🤔); occasional dropped final period on the last line; "til"; folksy dismissals; direct "you"; fluid "I"/"we"; casual precision; one named framework.
- **Job applications and cold outreach:** the same confident peer voice, hook-first by direct thesis or direct answer, real numbers and method, credit shared with "we", one conversational preemptive-objection line, sparse parenthetical asides, open-handed close, an occasional `+` or slash group where natural.
- **Never a quirk:** em dashes, en dashes, double hyphens, smart quotes, the `…` glyph, invented data, invented collaborators, engagement bait.

## 8. Weak evidence and context exceptions

Do not call text AI-written from any of these alone: perfect grammar and spelling; a mix of casual and formal registers; one "Additionally" or "However"; informal writing with no sources; plain or fancy prose; one or two Tier 2 words; a single mild transition.

Context exceptions to respect:

- Technical and statistical terms keep their legitimate senses (`robust` estimator, `ecosystem` in biology, `leverage` as a financial ratio).
- A real contrast ("Use a queue rather than polling, because polling misses events") is not negative parallelism. Default only to flag frames that knock down an objection nobody raised or repeat within a paragraph.
- Numbers and unit labels stay exact, including in lists that look plain.
- Deliberate fragments and single-line paragraphs can be register, not a tell, in social copy; they are a tell when they run in staccato chains or fill the whole piece.
- Second-language and deadline-pressed writing can show Tier 2 clusters without being machine-written. Edit for clarity, do not accuse.

## 9. Scenario tolerance

| Category | Social | Job applications | Cold outreach |
|---|---|---|---|
| Hard typography | Banned | Banned | Banned |
| Word lists | Strict for stock hype | Strict for cover-letter clichés | Strictest; sales clichés are P0 |
| Rhetorical question hooks | Allowed when real (Satya voice) | Skip; lead with thesis or answer | Skip |
| Fragments | Allowed, not in chains | Rare; complete sentences | Rare; keep it readable |
| Bullet lists | Allowed as scannable frameworks | Only when evidence is list-shaped and the form allows | None |
| Emoji / exclamation / hashtags | Capped by hard rules | None | None |
| Hedging | Keep real uncertainty | Keep real uncertainty; cut empty hedging | Cut empty hedging; keep factual limits |
| Promotional language | Relaxed for a real product/result | Extra strict (self-praise reads as fluff) | Extra strict |
| Generic conclusions | Cut | Cut | Cut |

## 10. Detector mapping and tools

| Scenario | Detector context | Hard-rule profile |
|---|---|---|
| Social posts and comments | `marketing` for public posts and commentary; `personal` for casual replies | `social` |
| Job application answers and cover letters | `general` | `job-application` |
| Cold outreach emails and DMs | `marketing` (or `personal` for very casual DMs) | `cold-outreach` |

```bash
./scripts/audit.sh draft.txt social
./scripts/audit.sh cover-letter.txt job-application
./scripts/audit.sh cold-email.txt cold-outreach
```

`audit.sh` runs the hard-rule checker, then the vendored detector (`scripts/detect.js` + `scripts/patterns.js`). The detector reports JSON with a 0-100 score, labeled issues, and stats. Use its hits as candidates, not verdicts. The score is a tripwire for clusters, not a grade of writing quality.
