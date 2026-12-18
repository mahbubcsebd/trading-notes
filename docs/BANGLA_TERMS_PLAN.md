# Bangla Trading Terms Cleanup Plan

Status: **in progress** · Scan: 2026-12-19

Decision 2026-12-19: `দাম` -> price, `বাজার` -> market (English). Tool: `node scripts/bn-terms.mjs check|fix <files>` (auto-fixes list 1 + price/market, keeps Bangla suffix, reports unknown suffix). List 2 (ভাঙা, ফাঁদ, সংকেত, ঝুঁকি, লোকসান...) hate.

Progress: dhap 0 done, dhap 1 done (dictionaries, learn-modules, site-copy, home-copy, app, learn/index.mdx).

## Lokkho

Bangla bakko Banglay-i thakbe, kintu trading term gulo English (Latin script) e thakbe.

| Dhoron       | Ekhon                               | Hobe                                   |
| ------------ | ----------------------------------- | -------------------------------------- |
| Onubad       | আসল ভাঙন চিনবেন কীভাবে?             | আসল breakout চিনবেন কীভাবে?            |
| Bangla horof | ক্যান্ডেল লাইনের বাইরে ক্লোজ না হলে | candle line-এর বাইরে close না হলে      |
| Thik ache    | Price level পেরিয়ে spike করে       | (bodlabe na, `content/notes` er style) |

Niyom ta age thekei `ARTICLE_WRITING_RULES.md` section 5 e ache. Purono content ta mane na.

## Scan er fol

**A. Bangla horofe lekha English term** (সাপোর্ট, সুইপ, ব্রেকআউট): 40+ ta term khuje pray 3,500 bar, 168 file e.

| Jayga                                                           | Koto bar |
| --------------------------------------------------------------- | -------- |
| `content/charts/*.json` (title, caption, annotation)            | 986      |
| `lib/patternsData.ts`                                           | 644      |
| `content/glossary.json`                                         | 622      |
| `components/patterns/**` (slide, sandbox, anatomy)              | 612      |
| `05-support-resistance` (396 ta-i `04-trendlines-channels.mdx`) | 419      |
| `lib/dictionaries.ts`                                           | 75       |
| `content/learn/index.mdx`                                       | 66       |
| Baki shob (notes, ch16, ch01, `learn-modules.ts`...)            | ~110     |

**B. Ortho onubad** (ভাঙন, ফাঁদ, সংকেত, লোকসান): `content/learn` ar `content/patterns` e choriye ache. Ek-i shobdo kokhono term, kokhono shadharon Bangla, tai bakko pore thik korte hobe.

## Term list

### 1. Shob shomoy English

| Bangla / Bangla horof                         | English                                      |
| --------------------------------------------- | -------------------------------------------- |
| অর্ডার ব্লক                                   | order block                                  |
| লিকুইডিটি, তারল্য                             | liquidity                                    |
| সুইপ, ঝাড়ু                                   | sweep                                        |
| ব্রেক-ইভেন, ব্রেকইভেন                         | breakeven                                    |
| ব্রেকআউট, ব্রেকডাউন, ফেকআউট                   | breakout, breakdown, fakeout                 |
| ভারসাম্যহীনতা                                 | imbalance                                    |
| চাহিদা-যোগান, সাপ্লাই-ডিমান্ড                 | supply, demand                               |
| সাপোর্ট, রেজিস্ট্যান্স                        | support, resistance                          |
| ট্রেন্ড, আপট্রেন্ড, ডাউনট্রেন্ড, ট্রেন্ডলাইন  | trend, uptrend, downtrend, trendline         |
| স্ট্রাকচার, বাজারের কাঠামো                    | structure, market structure                  |
| সুইং, রেঞ্জ, জোন, লেভেল                       | swing, range, zone, level                    |
| ক্যান্ডেল, বডি, উইক, ওপেন, ক্লোজ              | candle, body, wick, open, close              |
| বুলিশ, বিয়ারিশ/বেয়ারিশ, বায়ার, সেলার       | bullish, bearish, buyer, seller              |
| এন্ট্রি, এক্সিট, স্টপ, টার্গেট                | entry, exit, stop, target                    |
| রিটেস্ট, পুলব্যাক, রিট্রেসমেন্ট, রিজেকশন      | retest, pullback, retracement, rejection     |
| রিভার্সাল, মোমেন্টাম, ডাইভারজেন্স, ভোলাটিলিটি | reversal, momentum, divergence, volatility   |
| পিপ, লট, স্প্রেড, মার্জিন, লিভারেজ, স্লিপেজ   | pip, lot, spread, margin, leverage, slippage |
| প্যাটার্ন, সেটআপ, টাইমফ্রেম, সেশন, ভলিউম      | pattern, setup, timeframe, session, volume   |
| ট্রেড, ট্রেডার, ট্রেডিং, মার্কেট, চার্ট       | trade, trader, trading, market, chart        |
| pattern er nam (হ্যামার, ডোজি, এনগালফিং...)   | Hammer, Doji, Engulfing...                   |

### 2. Bakko dekhe thik hobe

| Bangla             | Term hole English                      | Shadharon orthe Bangla-i thakbe |
| ------------------ | -------------------------------------- | ------------------------------- |
| ভাঙা, ভাঙন         | level/structure ভাঙা → break, breakout | নিয়ম ভাঙা                      |
| ফাঁদ               | bull/bear trap, fakeout → trap         | চিন্তার ফাঁদ (hindsight)        |
| সংকেত              | trade signal → signal                  | সতর্কসংকেত                      |
| ঝুঁকি              | hisab: ঝুঁকি 36 pip, 1% → risk         | disclaimer er আর্থিক ঝুঁকি      |
| লোকসান, ক্ষতি, লাভ | trade er fol → loss, profit            | golper shadharon bakko          |
| এলাকা, স্তর        | zone, level                            | হিসাবের স্তর, শহরের এলাকা       |
| লক্ষ্য             | target                                 | শেখার লক্ষ্য                    |
| ফাঁক               | gap                                    | ফাঁকা ঘর, spread er upoma       |
| প্রবণতা            | trend                                  | মানুষের প্রবণতা (tendency)      |
| গতি                | momentum                               | shadharon "speed"               |
| নিশ্চিতকরণ         | confirmation                           | নিশ্চিত করুন                    |
| ক্রেতা, বিক্রেতা   | buyer, seller                          | dokaner upoma                   |

### 3. Bangla-i thakbe

হিসাব, গড়, সীমা, নিয়ম, উদাহরণ, ar shob shadharon Bangla shobdo. Egulo sohoj o shobhabik; egulo-o English korle lekha ar Bangla thakbe na.

### Lekhar niyom

- Bibhokti hyphen diye: `support-এ`, `candle-এর`, `sweep-গুলো`.
- Bakker majhe choto hat (`order block`); title/heading er shurute boro hat. Abbreviation boro (`FVG`, `BOS`).
- Lesson e term prothom bar ele bracket e chhoto Bangla bekkha thakte pare; seta term er bodole noy.
- Shudhu term bodlabe. Tottho, shongkha, link, chart id, frontmatter key, slug ar English file e haat noy.

## Kajer dhap

| Dhap | Kaj                                                                                                                         | Keno ei krome                                        |
| ---- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 0    | Term list ta `ARTICLE_WRITING_RULES.md` e jog; `scripts/check-bn-terms.mjs` checker (list 1 pele fail, list 2 pele warning) | Baki shob dhap eta diye mapa hobe                    |
| 1    | UI: `dictionaries.ts`, `learn-modules.ts`, `site-copy.ts`, `app/[lang]`, `learn/index.mdx`                                  | Shob page e dekha jay, choto kaj                     |
| 2    | `05-support-resistance` (age `04-trendlines-channels.mdx`)                                                                  | Shobcheye kharap lesson                              |
| 3    | `patternsData.ts` + `components/patterns/**`                                                                                | Pattern page er shob card o slide                    |
| 4    | `glossary.json` (`bn`, `exampleBn`, `categoryBn`)                                                                           | Term er mul reference                                |
| 5    | Chart JSON + `scripts/chartgen/*.py` + `scripts/enrich_charts.js`                                                           | Script thik na korle abar chalale purono lekha firbe |
| 6    | `content/patterns/*.bn.mdx` (28) + `content/notes/*.bn.md` (6)                                                              | List 2, bakko pore                                   |
| 7    | `content/learn` ch01 theke ch19, chapter dhore                                                                              | List 2, shobcheye boro kaj                           |
| 8    | Search alias: `সাপোর্ট` likhle `support` er result                                                                          | Nahole Bangla horofe khojle result kome jabe         |
| 9    | Full check + `npm run curriculum`                                                                                           | Title bodlale curriculum map o bodlabe               |

Andho find-replace noy: `লট` khujle `ফলটি`, `মডেলটি`-o dhora pore, ar bibhokti-o thik korte hoy. List 1 er bodol script prostab korbe, tarpor pore dekha hobe; list 2 hate.

## Proti dhape check

1. `node scripts/check-bn-terms.mjs <files>`: list 1 er 0 ta baki.
2. `node scripts/chartgen/mdxcheck.mjs <mdx files>` (MDX), JSON parse, `npm run typecheck` (ts/tsx).
3. Diff e shudhu Bangla lekha bodleche kina: shongkha, link, id ek-i.
4. Mobile e lomba English term e chart label ba card bhange kina (dhap 3 o 5).

## Shiddhanto (hoye geche)

**দাম ar বাজার:** user bolechen English-i thakbe: `price`, `market`. Tool er list e ache.
