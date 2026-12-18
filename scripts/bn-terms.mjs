// Bangla trading-term cleaner. See docs/BANGLA_TERMS_PLAN.md.
//   node scripts/bn-terms.mjs check <files...>   report transliterated terms (exit 1 if any)
//   node scripts/bn-terms.mjs fix   <files...>   rewrite them to English, keep Bangla suffixes
// A term is only rewritten when the rest of the Bangla word is a known suffix;
// anything else is reported as "unknown suffix" and left for manual review.
import { readFileSync, writeFileSync } from "node:fs";

// Longest first is enforced below. Value = English keyword (lowercase).
const TERMS = {
  "অর্ডার ব্লক": "order block",
  "স্টপ লস": "stop loss",
  "টেক প্রফিট": "take profit",
  "ব্রেক অব স্ট্রাকচার": "break of structure",
  "মার্কেট স্ট্রাকচার": "market structure",
  "ফেয়ার ভ্যালু গ্যাপ": "fair value gap",
  "সাপ্লাই-ডিমান্ড": "supply-demand",
  সাপোর্ট: "support",
  রেজিস্ট্যান্স: "resistance",
  লিকুইডিটি: "liquidity",
  সুইপ: "sweep",
  "ব্রেক-ইভেন": "breakeven",
  ব্রেকইভেন: "breakeven",
  ব্রেকআউট: "breakout",
  ব্রেকডাউন: "breakdown",
  ফেকআউট: "fakeout",
  ইমব্যালেন্স: "imbalance",
  সাপ্লাই: "supply",
  ডিমান্ড: "demand",
  ট্রেন্ডলাইন: "trendline",
  আপট্রেন্ড: "uptrend",
  ডাউনট্রেন্ড: "downtrend",
  ট্রেন্ড: "trend",
  স্ট্রাকচার: "structure",
  সুইং: "swing",
  রেঞ্জ: "range",
  জোন: "zone",
  লেভেল: "level",
  ক্যান্ডেলস্টিক: "candlestick",
  ক্যান্ডেল: "candle",
  বডি: "body",
  উইক: "wick",
  ওপেন: "open",
  ক্লোজ: "close",
  বুলিশ: "bullish",
  বিয়ারিশ: "bearish",
  বেয়ারিশ: "bearish",
  বায়ার: "buyer",
  সেলার: "seller",
  এন্ট্রি: "entry",
  এক্সিট: "exit",
  স্টপ: "stop",
  টার্গেট: "target",
  রিটেস্ট: "retest",
  পুলব্যাক: "pullback",
  রিট্রেসমেন্ট: "retracement",
  রিজেকশন: "rejection",
  রিভার্সাল: "reversal",
  মোমেন্টাম: "momentum",
  ডাইভারজেন্স: "divergence",
  ভোলাটিলিটি: "volatility",
  পিপস: "pips",
  পিপ্স: "pips",
  ব্যাকটেস্টিং: "backtesting",
  প্রাইসিং: "pricing",
  পিপ: "pip",
  লট: "lot",
  স্প্রেড: "spread",
  মার্জিন: "margin",
  লিভারেজ: "leverage",
  স্লিপেজ: "slippage",
  প্যাটার্ন: "pattern",
  সেটআপ: "setup",
  টাইমফ্রেম: "timeframe",
  সেশন: "session",
  ভলিউম: "volume",
  ট্রেডিং: "trading",
  ট্রেডার: "trader",
  ট্রেড: "trade",
  প্রাইস: "price",
  মার্কেট: "market",
  চার্ট: "chart",
  কনফার্মেশন: "confirmation",
  কনসলিডেশন: "consolidation",
  ব্যাকটেস্ট: "backtest",
  জার্নাল: "journal",
  ইন্ডিকেটর: "indicator",
  সিগন্যাল: "signal",
  ট্র্যাপ: "trap",
  গ্যাপ: "gap",
  ড্রডাউন: "drawdown",
  পজিশন: "position",
  ব্রোকার: "broker",
  প্রফিট: "profit",
  রিস্ক: "risk",
  // user decision 2026-12-19: price / market stay English too
  দাম: "price",
  বাজার: "market",
};

// Bangla case/plural/emphasis endings allowed after a term.
const SUFFIXES = [
  "",
  "ে",
  "ের",
  "র",
  "কে",
  "দের",
  "রা",
  "গুলো",
  "গুলোর",
  "গুলোকে",
  "গুলোতে",
  "টি",
  "টা",
  "টির",
  "টার",
  "টিকে",
  "টাকে",
  "ই",
  "ও",
  "তে",
  "য়",
  "য়ে",
  "েই",
  "েও",
  "েরও",
  "ের",
  "দেরও",
  "রাও",
  "গুলোও",
  "টিও",
  "টাও",
  "ো",
  "স",
  "সহ",
  "সমূহ",
  "\u09df",
  "\u09dfে",
  "\u09af\u09bc",
  "\u09af\u09bcে",
];
const VOWEL_SIGN = {
  "া": "আ",
  "ি": "ই",
  "ী": "ঈ",
  "ু": "উ",
  "ূ": "ঊ",
  "ে": "এ",
  "ৈ": "ঐ",
  "ো": "ও",
  "ৌ": "ঔ",
};

const BN = "\\u0980-\\u09ff\\u200c\\u200d";
const keys = Object.keys(TERMS).sort((a, b) => b.length - a.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RE = new RegExp(
  `(?<![${BN}])(${keys.map(esc).join("|")})([${BN}]*)`,
  "gu",
);
const SENTENCE_START = /(^|[\n।.?!|#>"'`]|\*\*)[ \t]*$/u;

const attach = (suffix) => {
  if (suffix === "") return "";
  if (suffix === "স") return "s";
  const lead = VOWEL_SIGN[suffix[0]] ?? suffix[0];
  return `-${lead}${suffix.slice(1)}`;
};
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export function rewrite(text) {
  const unknown = [];
  let count = 0;
  const out = text.replace(RE, (m, term, rest, offset) => {
    if (!SUFFIXES.includes(rest)) {
      unknown.push(m);
      return m;
    }
    count += 1;
    const en = TERMS[term];
    const word = SENTENCE_START.test(
      text.slice(Math.max(0, offset - 12), offset),
    )
      ? cap(en)
      : en;
    return word + attach(rest);
  });
  return { out, count, unknown };
}

const [mode, ...files] = process.argv.slice(2);
if (
  import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` ||
  process.argv[1]?.endsWith("bn-terms.mjs")
) {
  if (!["check", "fix"].includes(mode) || files.length === 0) {
    console.error("usage: node scripts/bn-terms.mjs <check|fix> <files...>");
    process.exit(2);
  }
  let total = 0;
  let unknownTotal = 0;
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    const { out, count, unknown } = rewrite(text);
    total += count;
    unknownTotal += unknown.length;
    if (count || unknown.length) {
      console.log(
        `${file}: ${count} term${mode === "fix" ? "s fixed" : "s found"}${unknown.length ? `, unknown suffix: ${[...new Set(unknown)].join(" ")}` : ""}`,
      );
    }
    if (mode === "fix" && out !== text) writeFileSync(file, out);
  }
  console.log(`total ${total}, needs manual review ${unknownTotal}`);
  process.exit(mode === "check" && total + unknownTotal > 0 ? 1 : 0);
}
