# NOTES — news-image-20261205 "Winter Meridian"

## Entry title
**Winter Meridian** (two words, following "Ideal Proton" / "Mild Filament").

## Date verification
`date -d 2026-12-05` → `Sat Dec 5 00:00:00 UTC 2026`. Saturday confirmed.
Research done Sat 5 Dec 2026, ~00:15–00:45 UTC, via web search. Full research file:
`~/workspace/makefun/news-image-20261205-research.md`.

## Stories used (46 across 7 regions)
Confidence: ● HIGH = multiple major wires agree or an official source;
◐ MEDIUM = single wire, aggregator, or wording as a claim.

### North America (7)
- US jobs unexpectedly fall by 6,000 in November — BBC ●
- Ex-Trump adviser Bolton jailed six months over classified files — AP ●
- Trump pardons jazz legend Billie Holiday, 80 years on — BBC ●
- Supreme Court lets Fort Hood execution go ahead — BBC ●
- Nvidia slide drags US markets down on AI worries — BBC ●
- Carney drops Canada's 2030 climate target — BBC ●
- Senate sees path past 12 Dec shutdown (reported 3 Dec) — Reuters ●

### Europe (7)
- Blast at Russia's Sarov nuclear centre kills five — AP ●
- Russian strikes kill 25 in Ukraine; Kyiv embassy hit — BBC ●
- UK, France call Russia's Macron-call claim "a new low" — BBC ●
- Norway ousts Nobel Peace Prize chair in rare move — AP ●
- Germany summons Russian envoy over Kyiv embassy hit — BBC ●
- EU force boards suspected Russian shadow-fleet tanker — BBC Verify ◐
- UK petrol falls record 16p a litre in November — RAC ◐

### Middle East (7)
- Iran claims three more tankers hit mines in Hormuz — IRGC ◐
- Gaza camps flood in winter storms; boy drowns — BBC ●
- Netanyahu accepts state inquiry into 7 October — Geopolitiki ◐
- Israel says six gunmen killed in southern Syria clash — IDF ◐
- Hezbollah protests spread; Lebanon PM cancels Qatar trip — cpnue.eu ◐
- US blockade has cost Iran $33bn in oil, CENTCOM says — CENTCOM ◐
- Saudi defences down Houthi missile aimed at Riyadh — SPA ◐

### Asia-Pacific (8)
- Kim ends first state visit to China after Xi talks — KCNA ●
- India passes bills to expand parliament, reserve seats — BBC ●
- Papua riots leave 62 dead, Indonesian police say — BBC ●
- Abby Choi murder: ex-husband, in-laws get life — BBC ●
- Nepal confirms thousands more August flood deaths — BBC ●
- Tainted alcohol kills at least 15 in Odisha, India — Horizon ◐
- S. Korea court cuts ex-president Yoon's term to 23 years — cpnue.eu ◐
- Japan court recognises same-sex marriage in a first — Straits Times ◐

### Africa (6)
- Hundreds feared dead as migrant boat leaves Senegal — BBC ●
- 122 bodies found in Cape Town funeral-parlour fraud probe — BBC ●
- UN seeks $2.8bn to fight hunger in Horn of Africa — UN ●
- Ethiopia backs plan for Abiy to become president — BBC ◐
- Botswana probes deaths of 40+ elephants — BBC ◐
- Botswana Star diamond to tour before auction — BBC ◐

### Latin America (5)
- Exiled leader González returns to Venezuela — BBC ●
- Cuba condemns leaflet plane over its airspace — BBC ●
- Paraguay ex-first lady charged after bank collapse — BBC ◐
- Chile frees French athletes held over geoglyph photos — BBC ◐
- BHP, Lundin approve $8.7bn copper mine in Argentina — Buenos Aires Times ◐

### Oceania / Global (6)
- Australia's first big heatwave of fire season bites — BBC ●
- New Zealand election "too close to call" — BBC ◐
- WBBL final: Sixers v Scorchers under lights — Cricket News ◐
- Billionaires hit record high, UBS says — BBC ●
- El Niño may run into 2027, WMO warns — WMO ●
- ICJ Rohingya ruling: what it means for Bangladesh — cpnue.eu ◐

## Dropped stories
- Fortnite "Out of Time" live event (5 Dec) and Guns N' Roses Brisbane show (5 Dec):
  considered for Oceania/Global, dropped as entertainment listings, not news.
- France–Netherlands nuclear deterrence framework (2 Dec) and other 1–2 Dec items:
  excluded as older than the 3 Dec cutoff.
- One 3 Dec item kept and flagged in the image: the Senate shutdown-path story
  (Reuters, 3 Dec), labelled "(reported 3 Dec)".

## Render notes
- Front page built fresh in `src/frontpage.html`: inline CSS + inline SVG-free
  typography only, no external URLs, no photographs, no copied artwork.
- Masthead: "THE WORLD TODAY — Saturday, 5 December 2026".
- Rendered with Playwright's Chromium binary
  (`~/.cache/ms-playwright/chromium-1148/chrome-linux/chrome`, headless,
  `--window-size=1024,1024`). /opt/meta-chromium/chrome was NOT used (does
  not start on this VM).
- First render overflowed: Oceania/Global cut off and footer missing. Fixed by
  tightening masthead (64→54px), lead headline (34→28px), brief text to
  9.5px/1.22 line-height, and shortening the footer legend. Third render
  visually verified: masthead, lead, 2 second leads, all 7 region sections
  with all 46 stories, footer and confidence legend fully visible, no clipped
  text. Brief text is 9.5px or larger throughout.

## Verification runs (main.ts)
- `MAKEFUN_OUTPUT_DIR=/tmp/mf-out1 node main.ts` → exit 0,
  `OK entry.png 1024x1024 287369 bytes sha256=b141eb80fa98a33b27fd1ad9af62de7cab3082857e977dee805431350d9f8893`
- `MAKEFUN_OUTPUT_DIR=/tmp/mf-out2 node main.ts` → exit 0, same OK line.
- Byte-identical between the two runs: yes (`cmp` clean).
- Output file matches the repo's entry.png byte-for-byte: yes.
- Output file mode: 0644 on both runs.
- main.ts validates PNG magic, IHDR (1024x1024, 8-bit, colour type 2/6),
  ≤1 MiB, and the IEND trailer; it uses mkdirSync + writeFileSync +
  chmodSync(out, 0o644) only and does NOT chmod the output directory.

## Files in this repo
- `src/frontpage.html` — the front-page source
- `entry.png` — 1024x1024, 287,369 bytes, sha256 b141eb80fa98a33b27fd1ad9af62de7cab3082857e977dee805431350d9f8893
- `main.ts` — validator + copier (Node 22 stdlib only, no network)
- `README.md` — from the kit's readme template (owner daviddika, referral 2vjd5xyx)
- `LICENSE` — plain MIT, no SPDX line
- `.makefun/owner.json` — exactly {"wallet": "DJFbfudeYWKuLXwZ9dk9fMZYoBpxihZks4ycpzM7Z8zm"}
- `NOTES.md` — this file
