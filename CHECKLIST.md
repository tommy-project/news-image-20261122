# NI-22 Checklist — news-image-20261122

## Entry file

- `entry.png`: 1024x1024 PNG, 338,719 bytes (limit 1,048,576)
- sha256: `87df04907a092366bf3b9d1cdb5fd2da484bd6aa45b36648e947b09163651fc7`
- PNG magic valid, all chunks whole (rendered by headless Chromium, not edited by hand)

## Program

- `main.ts`: Node 22, `node:fs` + `node:path` only, no network
- Determinism: ran twice to fresh dirs (/tmp/ni22-out1, /tmp/ni22-out2);
  both outputs byte-identical to each other AND to repo `entry.png`
  (`cmp` clean, same sha256) — DETERMINISM PASS (also re-run after the
  main.ts revision; still byte-identical; re-run again after the v4
  legend + Fear &amp; Greed fix — run-1/run-2/repo all
  `87df04907a092366bf3b9d1cdb5fd2da484bd6aa45b36648e947b09163651fc7`)
- `main.ts` written fresh in the builder session and revised in a second
  message (empty-copy guard added) — thinking_revised satisfied

## Story counts (recounted from the image)

- Told: 42 (4 leads + 10 pictured + 28 briefs, display nos. 1–42)
- Leads: 1 COP31 collapse · 2 Boca Sudamericana · 3 Pant 128 / India 720/9
  · 4 Verstappen wins Las Vegas GP
- Pictured: 5 Alcaraz · 6 Nepal PM Delhi · 7 Hong Kong EC · 8 Myanmar quake
  · 9 Oyo summit · 10 Liverpool 4-0 Man Utd · 11 Eisenkot–Likud talks
  · 12 Bitcoin above $60,000 · 13 Atalanta 4-4 Inter · 14 BepiColombo
- Briefs: display nos. 15–42 (stories.md briefs in order: 13, 14, 15, 16,
  19–42; stories.md 17/18 were dropped in R2 and are not told)
- Regions sum to 42: Asia 6 (6, 7, 8, 18, 20, 21) · Europe 10
  (5, 10, 13, 16, 34–38, 41) · North America 3 (4, 39, 40) ·
  South America 1 (2) · Middle East 3 (11, 19, 42) · Africa 14
  (9, 17, 22–33) · Oceania 2 (3, 15) · Global 3 (1, 12, 14)
- Illustrations: 14 literal scenes (4 leads + 10 pictured) — template band 13–16
- Every story carries a STATUS · OUTLET tag (CONFIRMED / REPORTED, outlet named)
- UTC strip: 7 timed items (00:41 Pant · 03:00 COP31 deadline · 04:00 Vegas GP
  start · 05:28 Verstappen wins · 14:48 COP31 collapses · 18:30 Liverpool 4-0
  · 20:17 CET Alcaraz wins)
- Map pins match the legend: 12 pins (1–11, 13); 12 Bitcoin and 14 BepiColombo
  have no place and are noted as such in the legend
- DATE CHECK box: 21 Nov items (Banda Sea quake, EU–Indonesia deal, Chapo
  capture), 20 Nov items (US stocks sell-off, Riemann claim), one unverified
  item (Russian corvette at Benghazi, no wire source), two not-yet-final
  items (NFL late games, 49ers–Vikings) — none of them told as 22 Nov news

## Template compliance (winner template, solution report §1)

- 35–50 stories: 42 ✓
- 7+ regions incl. Africa: 8 regions, Africa 14 ✓
- STATUS · OUTLET on every story ✓
- THE DAY IN UTC strip ✓ · world map + count legend ✓ · DATE CHECK box ✓
- 13–16 illustrations: 14 ✓ · PNG 200k–900k: 338,719 ✓
- Layout 1024x1024, cream paper, serif black + red accent ✓
- Date giant and legible at 256px (checked on thumb-256.png) ✓

## Cold view (builder, full-res + 256px thumb)

- v1 defects fixed in v2: lead summaries clipped (4th line cut on all 4
  leads), pictured summaries clipped (2nd line cut), lead-4 tag wrapped to
  two lines, briefs overflowed the lower band by ~15px
- v2 defect fixed in v3: lead-1 summary still one line short
  ("Copenhagen 2009." cut) — shortened + leadrow 230→234px
- v3 (final): no overflow, no garbled text, no overlapping pins/labels;
  date legible at 256px; leads distinct colour blocks; map + legend readable;
  DATE CHECK and sources footer complete
- v4 (final, after independent verifier FAIL on legend): verifier found the
  region legend listed stories.md brief numbers instead of display numbers
  (14 double-listed Europe+Global, 17 missing; also Asia 16→18, Oceania
  13→15). Counts were correct all along (Europe 10, Africa 14); only the
  four lists were fixed: Asia 6, 7, 8, 18, 20, 21 · Europe 5, 10, 13, 16,
  34–38, 41 · Africa 9, 17, 22–33 · Oceania 3, 15. Fear &amp; Greed 12→11
  (22 Nov daily value verified 11 across 11 sources; 12 was 21 Nov).
  Cold view v4 clean at 1024px and 256px.

## Kit check / P3 / verification

- (filled at kit-check time — see run-log.md)
- P3 is a defect-catching check only, never a submit gate
- Independent verification: fresh pass re-verifying dates, counts, map pins,
  DATE CHECK exclusions and cold view (report in run-log.md)

## Submission

- (filled at submit time — submission id + claim code in run-log.md)
