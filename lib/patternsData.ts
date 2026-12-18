/**
 * patternsData.ts
 *
 * Candlestick pattern library (28 patterns), ordered as a LEARNING SEQUENCE:
 *   1. Momentum & Indecision  (Marubozu, Spinning Top, Doji family)
 *   2. Rejection              (Hammer, Hanging Man, Inverted Hammer, Shooting Star)
 *   3. Two-Candle Reversals   (Engulfing, Piercing / Dark Cloud, Harami, Tweezer)
 *   4. Inside & Outside Bars  (price action range bars)
 *   5. Three-Candle Reversals (Stars, Soldiers / Crows, Three Inside)
 *   6. Continuation           (Rising / Falling Three Methods)
 *
 * New optional fields on every pattern: `group` and `level`, so the UI can group and badge them.
 * Existing fields are unchanged, so your current page keeps working.
 *
 * Candle visuals use Tailwind step units (1 step = 4px). For each candle:
 *   candle top = offset (mt-N), body top = offset + topW, body bottom = body top + bodyH,
 *   candle bottom = body bottom + botW. A smaller number is HIGHER on the chart.
 *   bull = opens at body bottom, closes at body top. bear = opens at body top, closes at body bottom.
 */

export type PatternType = 'bullish' | 'bearish' | 'neutral' | 'reversal';
export type PatternLevel = 'essential' | 'intermediate' | 'advanced';
export type PatternGroupId =
  | 'momentum-indecision'
  | 'rejection'
  | 'two-candle'
  | 'range-bars'
  | 'three-candle'
  | 'continuation';

export type Localized = { en: string; bn: string };

export interface PatternCandle {
  color: 'bull' | 'bear' | 'neutral';
  bodyH: string;
  topW: string;
  botW: string;
  offset: string;
}

export interface Pattern {
  id: string;
  type: PatternType;
  group: PatternGroupId;
  level: PatternLevel;
  name: Localized;
  desc: Localized;
  psychology: Localized;
  howToTrade: Localized;
  candles: PatternCandle[];
}

export const patternGroups: {
  id: PatternGroupId;
  order: number;
  name: Localized;
  desc: Localized;
}[] = [
  {
    id: 'momentum-indecision',
    order: 1,
    name: { en: '1. Momentum & Indecision', bn: '১. Momentum ও সিদ্ধান্তহীনতা' },
    desc: {
      en: 'Single candles that show strong one-sided pressure (Marubozu) or a standoff (Spinning Top, Doji family). Learn these first: they teach you how to read one candle.',
      bn: 'একক candle যা একপাক্ষিক শক্তি (মারুবোজু) বা টানাটানি (স্পিনিং টপ, ডোজি ফ্যামিলি) দেখায়। আগে এগুলো শিখুন: এগুলো একটি candle পড়তে শেখায়।',
    },
  },
  {
    id: 'rejection',
    order: 2,
    name: { en: '2. Rejection (Pin Bar Family)', bn: '২. Rejection (পিন বার ফ্যামিলি)' },
    desc: {
      en: 'Single candles with a long wick showing one side was rejected. The same shape means different things depending on the trend and location.',
      bn: 'লম্বা উইকওয়ালা একক candle, যা একটি পক্ষ প্রত্যাখ্যাত হয়েছে বোঝায়। একই আকার trend ও লোকেশন অনুযায়ী ভিন্ন অর্থ দেয়।',
    },
  },
  {
    id: 'two-candle',
    order: 3,
    name: { en: '3. Two-Candle Reversals', bn: '৩. টু-candle reversal' },
    desc: {
      en: 'Patterns where the second candle reverses or challenges the first. Engulfing is the most important in this group.',
      bn: 'যেসব pattern-এ দ্বিতীয় candle প্রথমটিকে উল্টে দেয় বা চ্যালেঞ্জ করে। এই গ্রুপে এনগালফিং সবচেয়ে গুরুত্বপূর্ণ।',
    },
  },
  {
    id: 'range-bars',
    order: 4,
    name: { en: '4. Inside & Outside Bars', bn: '৪. ইনসাইড ও আউটসাইড বার' },
    desc: {
      en: 'Price action range bars that compare the full high-low range of two candles. Core tools for breakout and compression trading.',
      bn: 'Price action range বার, যা দুটি candle-এর পুরো হাই-লো range তুলনা করে। Breakout ও কমপ্রেশন ট্রেডিংয়ের মূল টুল।',
    },
  },
  {
    id: 'three-candle',
    order: 5,
    name: { en: '5. Three-Candle Reversals', bn: '৫. থ্রি-candle reversal' },
    desc: {
      en: 'Slower but usually more reliable reversal stories told over three candles.',
      bn: 'তিনটি candle-এ বলা ধীর কিন্তু সাধারণত বেশি নির্ভরযোগ্য reversal গল্প।',
    },
  },
  {
    id: 'continuation',
    order: 6,
    name: { en: '6. Continuation Patterns', bn: '৬. কন্টিনিউয়েশন pattern' },
    desc: {
      en: 'Patterns that suggest a pause inside a trend rather than a reversal.',
      bn: 'যেসব pattern reversal নয়, trend-এর ভেতরে বিরতি নির্দেশ করে।',
    },
  },
];

/** Show these at the top of the /patterns page. */
export const patternReadingRules: { title: Localized; detail: Localized }[] = [
  {
    title: { en: 'Location first', bn: 'আগে লোকেশন' },
    detail: {
      en: 'A pattern matters at support, resistance or a supply/demand zone. In the middle of nowhere it is mostly noise.',
      bn: 'Pattern গুরুত্বপূর্ণ support, resistance বা supply/demand zone-এ। মাঝখানে কোথাও হলে সেটি বেশিরভাগ নয়েজ।',
    },
  },
  {
    title: { en: 'Trend context', bn: 'Trend কনটেক্সট' },
    detail: {
      en: 'A reversal pattern needs something to reverse. Bullish reversals belong after a decline, bearish ones after a rally.',
      bn: 'Reversal pattern-এর জন্য উল্টানোর মতো কিছু থাকতে হবে। Bullish reversal পতনের পর, bearish reversal র‍্যালির পর।',
    },
  },
  {
    title: { en: 'Wait for the close', bn: 'Close-এর জন্য অপেক্ষা' },
    detail: {
      en: 'A candle is not a pattern until it closes. A signal can disappear in the last seconds.',
      bn: 'Close না হওয়া পর্যন্ত candle pattern নয়। শেষ কয়েক সেকেন্ডে signal মিলিয়ে যেতে পারে।',
    },
  },
  {
    title: { en: 'Confirm weak patterns', bn: 'দুর্বল pattern কনফার্ম করুন' },
    detail: {
      en: 'Single-candle and small patterns (Doji, Hammer, Hanging Man) need a confirming candle or a lower-timeframe break before entry.',
      bn: 'একক ও ছোট pattern (ডোজি, হ্যামার, হ্যাংগিং ম্যান) entry-র আগে কনফার্মিং candle বা লোয়ার timeframe ব্রেক চায়।',
    },
  },
  {
    title: { en: 'Stop beyond the pattern, risk 1%', bn: 'Stop pattern-এর বাইরে, ঝুঁকি ১%' },
    detail: {
      en: 'Place the stop beyond the pattern extreme with a small buffer, and size the position so the loss is about 1% of the account.',
      bn: 'ছোট বাফার সহ pattern-এর প্রান্তের বাইরে stop বসান, এবং position সাইজ এমন রাখুন যাতে লস অ্যাকাউন্টের প্রায় ১% হয়।',
    },
  },
  {
    title: { en: 'Forex and Gold rarely gap', bn: 'ফরেক্স ও গোল্ডে gap কম' },
    detail: {
      en: 'Classic definitions that need a gap (Piercing Line, Dark Cloud) are adapted here: treat the open as close to the previous close and judge by where the candle closes.',
      bn: 'Gap-নির্ভর ক্লাসিক সংজ্ঞা (পিয়ার্সিং লাইন, ডার্ক ক্লাউড) এখানে মানিয়ে নেওয়া হয়েছে: open-কে আগের close-এর কাছাকাছি ধরুন এবং candle কোথায় close হলো তা দেখে বিচার করুন।',
    },
  },
];

export const patternsData: Pattern[] = [
  // ═══════════════════ GROUP 1: MOMENTUM & INDECISION ═══════════════════
  {
    id: 'marubozu',
    type: 'reversal',
    group: 'momentum-indecision',
    level: 'essential',
    name: {
      en: 'Marubozu (Full Body Momentum)',
      bn: 'মারুবোজু (ফুল body momentum)',
    },
    desc: {
      en: 'A massive momentum candle with virtually zero wicks, representing total and absolute directional dominance from open to close.',
      bn: 'Wick বা শ্যাডোবিহীন একটি পূর্ণাঙ্গ শক্তিশালী momentum candle যা open থেকে close পর্যন্ত সম্পূর্ণ নিয়ন্ত্রণ নির্দেশ করে।',
    },
    psychology: {
      en: 'The clearest sign of one-sided pressure. One side of the market dominated from open to close with almost no opposing interest.',
      bn: 'একপাক্ষিক চাপের সবচেয়ে পরিষ্কার চিহ্ন। Open থেকে close পর্যন্ত এক পক্ষ প্রায় কোনো বিরোধিতা ছাড়াই market নিয়ন্ত্রণ করেছে।',
    },
    howToTrade: {
      en: 'Entry: Place a Limit order at the 50% midpoint of the Marubozu body on the subsequent relief bounce. Stop Loss: Behind the candle extreme.',
      bn: 'Entry: মারুবোজু candle-এর ৫০% retracement-এ লিমিট অর্ডার দিয়ে entry নিন। Stop loss: মারুবোজুর বিপরীত প্রান্তের পেছনে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-20', topW: 'h-[1px]', botW: 'h-[1px]', offset: 'mt-2' },
      { color: 'bear', bodyH: 'h-20', topW: 'h-[1px]', botW: 'h-[1px]', offset: 'mt-2' },
    ],
  },
  {
    id: 'spinning-top',
    type: 'neutral',
    group: 'momentum-indecision',
    level: 'intermediate',
    name: {
      en: 'Spinning Top',
      bn: 'স্পিনিং টপ',
    },
    desc: {
      en: 'A small real body with upper and lower wicks of similar length, showing a tug of war between buyers and sellers.',
      bn: 'ছোট রিয়েল body এবং প্রায় সমান দৈর্ঘ্যের উপরের ও নিচের উইকওয়ালা candle, যা buyer ও seller-দের টানাটানি দেখায়।',
    },
    psychology: {
      en: 'Both sides pushed price in each direction during the period, but neither won. After a strong move it means momentum is slowing; inside a range it is just noise.',
      bn: 'ওই সময়ে দুই পক্ষই price-কে দুই দিকে ঠেলেছে কিন্তু কেউ জেতেনি। শক্তিশালী মুভের পর এটি momentum কমছে বোঝায়; range-এর ভেতরে এটি শুধু নয়েজ।',
    },
    howToTrade: {
      en: 'Not a trade signal on its own. After a long trend at a key level, treat it as a warning: tighten stops or avoid new entries, and trade only after a confirming candle in the opposite direction.',
      bn: 'এটি একা trade signal নয়। লম্বা trend-এর পর কী-level-এ এটি দেখলে সতর্কতা হিসেবে নিন: stop টাইট করুন বা নতুন entry এড়ান, এবং বিপরীত দিকের কনফার্মিং candle-এর পরেই trade করুন।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'neutral', bodyH: 'h-3', topW: 'h-8', botW: 'h-8', offset: 'mt-2' },
    ],
  },
  {
    id: 'doji',
    type: 'neutral',
    group: 'momentum-indecision',
    level: 'essential',
    name: {
      en: 'Doji (Market Indecision)',
      bn: 'ডোজি (market ডিসিশনলেস)',
    },
    desc: {
      en: 'A neutral pattern where the open and close are almost identical, indicating market indecision and pause in trend.',
      bn: 'একটি নিউট্রাল pattern যেখানে open এবং close প্রায় একই থাকে। এটি market-এর সিদ্ধান্তহীনতা নির্দেশ করে।',
    },
    psychology: {
      en: 'Neither buyers nor sellers were able to gain control. The market moved up and down during the session, but closed very near where it started. It signals a pause in the current trend and a possible reversal.',
      bn: 'Buyer বা seller কেউই কন্ট্রোল নিতে পারেনি। Price উপরে ও নিচে মুভ করলেও দিনশেষে ওপেনিং price-এর খুব কাছে close হয়েছে। এটি বর্তমান trend-এর বিরতি এবং সম্ভাব্য reversal-এর সংকেত দেয়।',
    },
    howToTrade: {
      en: 'A Doji alone is not a strong signal. Wait for the next candle to confirm the direction. If it forms after a long uptrend, it might signal a bearish reversal if the next candle closes lower.',
      bn: 'শুধু একটি ডোজি trade করার জন্য যথেষ্ট নয়। পরের candle কোন দিকে যাচ্ছে তার জন্য অপেক্ষা করুন। Uptrend-এর পর ডোজি হলে এবং পরের candle নিচে close দিলে সেটি downtrend-এর signal।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-8', topW: 'h-4', botW: 'h-4', offset: 'mt-8' },
      { color: 'neutral', bodyH: 'h-[2px]', topW: 'h-8', botW: 'h-8', offset: 'mt-8' },
      { color: 'bear', bodyH: 'h-8', topW: 'h-4', botW: 'h-4', offset: 'mt-8' },
    ],
  },
  {
    id: 'dragonfly-doji',
    type: 'bullish',
    group: 'momentum-indecision',
    level: 'intermediate',
    name: {
      en: 'Dragonfly Doji',
      bn: 'ড্রাগনফ্লাই ডোজি',
    },
    desc: {
      en: 'A doji with open, high and close at nearly the same price and a long lower wick, showing sellers were rejected at lower prices.',
      bn: 'এমন ডোজি যার open, হাই ও close প্রায় একই price-এ এবং নিচে লম্বা wick থাকে, যা নিচের price-এ seller-রা প্রত্যাখ্যাত হয়েছে বোঝায়।',
    },
    psychology: {
      en: 'Sellers drove price far down, but buyers pushed it all the way back to the open. The long lower wick shows rejection of lower prices, strongest after a downtrend at support.',
      bn: 'Seller-রা price অনেক নিচে নামিয়েছিল, কিন্তু buyer-রা পুরোটা ফিরিয়ে open-এর কাছে নিয়ে আসে। লম্বা নিচের wick নিচের price-এর প্রত্যাখ্যান দেখায়, যা downtrend-এর পর support-এ সবচেয়ে শক্তিশালী।',
    },
    howToTrade: {
      en: 'Trade only at support or after a clear downtrend. Entry: Buy when the next candle closes above the high of the doji. Stop Loss: Below the long lower wick with a small buffer.',
      bn: 'শুধু support-এ বা স্পষ্ট downtrend-এর পর trade করুন। Entry: পরের candle ডোজির হাইয়ের উপরে close হলে বাই। Stop loss: ছোট বাফার সহ লম্বা নিচের wick-এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-4' },
      { color: 'bear', bodyH: 'h-8', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'neutral', bodyH: 'h-[2px]', topW: 'h-[1px]', botW: 'h-14', offset: 'mt-20' },
    ],
  },
  {
    id: 'gravestone-doji',
    type: 'bearish',
    group: 'momentum-indecision',
    level: 'intermediate',
    name: {
      en: 'Gravestone Doji',
      bn: 'গ্রেভস্টোন ডোজি',
    },
    desc: {
      en: 'A doji with open, low and close at nearly the same price and a long upper wick, showing buyers were rejected at higher prices.',
      bn: 'এমন ডোজি যার open, লো ও close প্রায় একই price-এ এবং উপরে লম্বা wick থাকে, যা উপরের price-এ buyer-রা প্রত্যাখ্যাত হয়েছে বোঝায়।',
    },
    psychology: {
      en: 'Buyers pushed price far up, but sellers drove it back to the open by the close. The long upper wick shows rejection of higher prices, strongest after an uptrend at resistance.',
      bn: 'Buyer-রা price অনেক উপরে তুলেছিল, কিন্তু close-এর মধ্যে seller-রা open-এর কাছে ফিরিয়ে আনে। লম্বা উপরের wick উপরের price-এর প্রত্যাখ্যান দেখায়, যা uptrend-এর পর resistance-এ সবচেয়ে শক্তিশালী।',
    },
    howToTrade: {
      en: 'Trade only at resistance or after a clear uptrend. Entry: Sell when the next candle closes below the low of the doji. Stop Loss: Above the long upper wick with a small buffer.',
      bn: 'শুধু resistance-এ বা স্পষ্ট uptrend-এর পর trade করুন। Entry: পরের candle ডোজির লো এর নিচে close হলে সেল। Stop loss: ছোট বাফার সহ লম্বা উপরের wick-এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-20' },
      { color: 'bull', bodyH: 'h-8', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
      { color: 'neutral', bodyH: 'h-[2px]', topW: 'h-12', botW: 'h-[1px]', offset: 'mt-2' },
    ],
  },
  {
    id: 'long-legged-doji',
    type: 'neutral',
    group: 'momentum-indecision',
    level: 'intermediate',
    name: {
      en: 'Long-Legged Doji',
      bn: 'লং-লেগড ডোজি',
    },
    desc: {
      en: 'A doji with long wicks on both sides, showing big swings in both directions but no winner.',
      bn: 'এমন ডোজি যার দুই দিকেই লম্বা wick, যা দুই দিকেই বড় দোলাচল কিন্তু কোনো বিজয়ী নেই বোঝায়।',
    },
    psychology: {
      en: 'Price swung sharply up and down but closed near the open. It is a sign of very high indecision, often seen at turning points or before big news.',
      bn: 'Price তীব্রভাবে উপরে-নিচে দুলেছে কিন্তু open-এর কাছে close হয়েছে। এটি অত্যন্ত বেশি সিদ্ধান্তহীনতার চিহ্ন, প্রায়ই টার্নিং পয়েন্টে বা বড় নিউজের আগে দেখা যায়।',
    },
    howToTrade: {
      en: 'Do not trade it alone. Mark its high and low: a candle that closes beyond either side shows the next direction. Be careful near news events because spreads widen.',
      bn: 'এটি একা trade করবেন না। এর হাই ও লো মার্ক করুন: কোনো candle যেকোনো এক পাশের বাইরে close হলে পরের দিক বোঝা যায়। নিউজের কাছাকাছি সতর্ক থাকুন কারণ spread বেড়ে যায়।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-8', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
      { color: 'neutral', bodyH: 'h-[2px]', topW: 'h-8', botW: 'h-10', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-8', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
    ],
  },

  // ═══════════════════ GROUP 2: REJECTION (PIN BAR FAMILY) ═══════════════════
  {
    id: 'hammer',
    type: 'bullish',
    group: 'rejection',
    level: 'essential',
    name: {
      en: 'Hammer (Bullish Pin Bar)',
      bn: 'হ্যামার (bullish পিন বার)',
    },
    desc: {
      en: 'A bullish reversal pattern with a small body and a long lower wick, indicating rejection of lower prices.',
      bn: 'একটি bullish reversal pattern যার ছোট body এবং লম্বা লোয়ার wick থাকে। এটি নিচের দিকের price rejection নির্দেশ করে।',
    },
    psychology: {
      en: 'During the session, sellers aggressively pushed the price down, creating a long lower wick. But before the session closed, buyers stepped in strongly, rejecting the lower prices and pushing the close near the opening price. This shows strong buying interest at that level.',
      bn: 'Session-এ seller-রা price অনেক নিচে নামিয়েছিল, কিন্তু session শেষ হওয়ার আগে buyer-রা খুব শক্তিশালীভাবে market-এ ফিরে আসে এবং price-কে ওপেনিং price-এর কাছাকাছি নিয়ে যায়। লম্বা wick-টি প্রমাণ করে যে নিচের price-এ buyer-দের অনেক আগ্রহ আছে।',
    },
    howToTrade: {
      en: "Trade this only at Support levels or after a clear pullback. The lower wick should be at least twice the size of the body. Entry: Buy above the hammer's high. Stop Loss: Below the long wick. The same shape at the top of an uptrend is a Hanging Man.",
      bn: 'এটি শুধুমাত্র support level-এ বা pullback-এর পর trade করবেন। নিচের wick body-র চেয়ে অন্তত দ্বিগুণ বড় হতে হবে। Entry: হ্যামারের হাই এর উপরে বাই করবেন। Stop loss: লম্বা wick-এর নিচে। Uptrend-এর শীর্ষে একই আকার হলে সেটি হ্যাংগিং ম্যান।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
      { color: 'bear', bodyH: 'h-8', topW: 'h-2', botW: 'h-4', offset: 'mt-8' },
      { color: 'bull', bodyH: 'h-4', topW: 'h-2', botW: 'h-12', offset: 'mt-12' },
    ],
  },
  {
    id: 'hanging-man',
    type: 'bearish',
    group: 'rejection',
    level: 'intermediate',
    name: {
      en: 'Hanging Man',
      bn: 'হ্যাংগিং ম্যান',
    },
    desc: {
      en: 'A bearish reversal pattern at the top of an uptrend with a small body and a long lower shadow, revealing emerging supply.',
      bn: 'Uptrend-এর শীর্ষে গঠিত একটি bearish reversal candle যার body ছোট কিন্তু নিচের wick দীর্ঘ, যা buyer-দের দুর্বলতা নির্দেশ করে।',
    },
    psychology: {
      en: 'Even though price recovered near the open, the fact that sellers were able to push price down heavily during the session shows selling pressure is building at the top.',
      bn: 'Uptrend-এর শীর্ষে session-এর মধ্যে seller-রা price অনেক নিচে নামাতে পেরেছিল। Buyer-রা সামান্য ফিরিয়ে নিলেও স্পষ্ট হয় যে শীর্ষে সেলিং চাপ তৈরি হচ্ছে এবং reversal-এর সম্ভাবনা বাড়ে।',
    },
    howToTrade: {
      en: "Trade at major Resistance. Wait for confirmation. Entry: Sell when the next candle closes below the Hanging Man's low. Stop Loss: Above the candle high.",
      bn: 'Resistance-এ খুঁজবেন। পরবর্তী candle হ্যাংগিং ম্যানের লো এর নিচে close হলে সেল entry নিন। Stop loss: candle-এর হাই এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-4', topW: 'h-2', botW: 'h-12', offset: 'mt-2' },
    ],
  },
  {
    id: 'inverted-hammer',
    type: 'bullish',
    group: 'rejection',
    level: 'intermediate',
    name: {
      en: 'Inverted Hammer',
      bn: 'ইনভার্টেড হ্যামার',
    },
    desc: {
      en: 'A bullish reversal pattern at support with a small lower body and a long upper shadow, testing higher prices.',
      bn: 'Support-এ গঠিত একটি bullish reversal candle যার body নিচে ছোট থাকে এবং উপরের দিকে একটি দীর্ঘ শ্যাডো (wick) থাকে।',
    },
    psychology: {
      en: 'Sellers were driving price down, but buyers pushed up forcefully during the session to test supply. Although price retreated, it showed buyer interest at key support. It needs a confirming candle.',
      bn: 'Downtrend-এর পর buyer-রা সরবরাহ টেস্ট করতে price উপরে ঠেলে দেয়। Seller-রা কিছুটা নিচে নামালেও কী-support-এ buyer-দের আগ্রহ বোঝা যায়। এর জন্য কনফার্মিং candle দরকার, নইলে breakout নিশ্চিত নয়।',
    },
    howToTrade: {
      en: 'Trade at Support floors. Entry: Buy when the next candle breaks above the high of the Inverted Hammer. Stop Loss: Below the candle low.',
      bn: 'Support-এ এটি খুঁজবেন। Entry: পরবর্তী candle ইনভার্টেড হ্যামারের হাই ব্রেক করলে বাই। Stop loss: candle-এর লো এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-4' },
      { color: 'bull', bodyH: 'h-4', topW: 'h-14', botW: 'h-2', offset: 'mt-14' },
    ],
  },
  {
    id: 'shooting-star',
    type: 'bearish',
    group: 'rejection',
    level: 'essential',
    name: {
      en: 'Shooting Star (Bearish Pin Bar)',
      bn: 'শুটিং স্টার (bearish পিন বার)',
    },
    desc: {
      en: 'A bearish reversal pattern with a small body and a long upper wick, indicating rejection of higher prices.',
      bn: 'একটি bearish reversal pattern যার ছোট body এবং লম্বা আপার wick থাকে। এটি উপরের দিকের price rejection নির্দেশ করে।',
    },
    psychology: {
      en: 'Buyers tried to push the price higher, but met massive resistance from sellers who forced the price all the way back down near the open. The long upper wick shows a failure of buyers to maintain higher prices.',
      bn: 'Buyer-রা price উপরে নেয়ার চেষ্টা করেছিল, কিন্তু seller-রা বাধা দেয় এবং price-কে আবার নিচে নামিয়ে আনে। লম্বা আপার wick এটাই প্রমাণ করে যে buyer-রা উপরের price ধরে রাখতে ব্যর্থ হয়েছে।',
    },
    howToTrade: {
      en: "Trade this at Resistance levels. The upper wick should be at least twice the size of the body. Entry: Sell below the shooting star's low. Stop Loss: Above the long wick.",
      bn: 'Resistance level-এ এটি খুঁজবেন। আপার wick body-র চেয়ে অন্তত দ্বিগুণ বড় হতে হবে। Entry: শুটিং স্টারের লো এর নিচে সেল করবেন। Stop loss: লম্বা wick-এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
      { color: 'bull', bodyH: 'h-8', topW: 'h-4', botW: 'h-2', offset: 'mt-8' },
      { color: 'bear', bodyH: 'h-4', topW: 'h-12', botW: 'h-2', offset: 'mt-2' },
    ],
  },

  // ═══════════════════ GROUP 3: TWO-CANDLE REVERSALS ═══════════════════
  {
    id: 'bullish-engulfing',
    type: 'bullish',
    group: 'two-candle',
    level: 'essential',
    name: {
      en: 'Bullish Engulfing',
      bn: 'Bullish এনগালফিং',
    },
    desc: {
      en: 'A large bullish candle completely covers the real body of the previous smaller bearish candle at support.',
      bn: 'একটি বড় bullish candle পূর্ববর্তী ছোট bearish candle-কে সম্পূর্ণ ঢেকে ফেলে।',
    },
    psychology: {
      en: 'Sellers were in control during the first candle, pushing prices down. However, in the second candle, strong buying pressure completely overpowered the sellers, forcing the price up and engulfing the previous candle. This shows a massive shift in momentum from bears to bulls.',
      bn: 'প্রথম candle-এর সময় seller-রা কন্ট্রোলে ছিল এবং price নিচে নামাচ্ছিল। কিন্তু দ্বিতীয় candle-এ buyer-রা অনেক বেশি শক্তিশালী হয়ে ফিরে আসে এবং আগের দিনের পুরো body-কে কভার করে ফেলে। এর মানে হলো buyer-রা এখন market কন্ট্রোল করছে এবং price উপরে যাওয়ার সম্ভাবনা অনেক বেশি।',
    },
    howToTrade: {
      en: 'Wait for the pattern to form at a key Support level or at the bottom of a downtrend. Entry: Buy when the next candle breaks the high of the engulfing candle. Stop Loss: Place below the low of the engulfing candle.',
      bn: 'Downtrend-এর নিচে অথবা কোন ইম্পর্ট্যান্ট support level-এ এই pattern তৈরি হলে trade নিবেন। Entry: pattern-এর হাই ব্রেক করলে বাই entry নিবেন। Stop loss: এনগালফিং candle-এর নিচে বসাবেন।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-8', topW: 'h-4', botW: 'h-4', offset: 'mt-12' },
      { color: 'bull', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
    ],
  },
  {
    id: 'bearish-engulfing',
    type: 'bearish',
    group: 'two-candle',
    level: 'essential',
    name: {
      en: 'Bearish Engulfing',
      bn: 'Bearish এনগালফিং',
    },
    desc: {
      en: 'A large bearish candle completely covers the real body of the previous smaller bullish candle at resistance.',
      bn: 'একটি বড় bearish candle পূর্ববর্তী ছোট bullish candle-কে সম্পূর্ণ ঢেকে ফেলে।',
    },
    psychology: {
      en: 'Buyers were in control pushing the market higher, but suddenly sellers entered with strong selling pressure. The strong red candle completely erasing the previous green candle indicates bulls are exhausted and bears are taking over.',
      bn: 'Buyer-রা market উপরে নিয়ে যাচ্ছিল, কিন্তু হঠাৎ seller-রা প্রবল সেলিং চাপ নিয়ে market-এ প্রবেশ করে। লাল candle-টি আগের সবুজ candle-কে পুরোপুরি গিলে ফেলার মানে হলো buyer-দের শক্তি শেষ এবং seller-রা market কন্ট্রোল নিয়ে নিয়েছে।',
    },
    howToTrade: {
      en: 'Look for this pattern at a key Resistance level or the top of an uptrend. Entry: Sell when the next candle breaks the low of the engulfing candle. Stop Loss: Place above the high of the engulfing candle. (See the Master Guide for the full playbook.)',
      bn: 'Uptrend-এর উপরে বা কোন ইম্পর্ট্যান্ট resistance level-এ এই pattern-টি খুঁজবেন। Entry: pattern-এর লো ব্রেক করলে সেল entry নিবেন। Stop loss: এনগালফিং candle-এর উপরে বসাবেন। (সম্পূর্ণ প্লেবুকের জন্য মাস্টার গাইড দেখুন।)',
    },
    candles: [
      { color: 'bull', bodyH: 'h-8', topW: 'h-4', botW: 'h-4', offset: 'mt-4' },
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
    ],
  },
  {
    id: 'piercing-line',
    type: 'bullish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Piercing Line',
      bn: 'পিয়ার্সিং লাইন',
    },
    desc: {
      en: 'A 2-candle bullish reversal: a strong red candle followed by a green candle that opens near or below the prior close and closes above the midpoint of the red body.',
      bn: '২ candle-এর bullish reversal: একটি শক্তিশালী লাল candle-এর পর একটি সবুজ candle, যা আগের close-এর কাছে বা নিচে open হয়ে লাল body-র মিডপয়েন্টের উপরে close হয়।',
    },
    psychology: {
      en: 'Sellers pushed price lower early in the second candle, but buyers took over and recovered more than half of the previous red candle. It is weaker than a Bullish Engulfing because it does not close above the prior open.',
      bn: 'দ্বিতীয় candle-এর শুরুতে seller-রা price নিচে নামায়, কিন্তু buyer-রা নিয়ন্ত্রণ নিয়ে আগের লাল candle-এর অর্ধেকের বেশি ফিরিয়ে আনে। এটি bullish এনগালফিংয়ের চেয়ে দুর্বল কারণ এটি আগের open-এর উপরে close হয় না।',
    },
    howToTrade: {
      en: 'Look for it at support after a downtrend. Forex and Gold rarely gap, so judge it by the close above the 50% midpoint of the red body. Entry: Buy on the break of the green candle high. Stop Loss: Below the low of the pattern.',
      bn: 'Downtrend-এর পর support-এ এটি খুঁজবেন। ফরেক্স ও গোল্ডে gap কম হয়, তাই লাল body-র ৫০% মিডপয়েন্টের উপরে close দেখে বিচার করুন। Entry: সবুজ candle-এর হাই ব্রেক করলে বাই। Stop loss: pattern-এর লো এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
      { color: 'bull', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
    ],
  },
  {
    id: 'dark-cloud-cover',
    type: 'bearish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Dark Cloud Cover',
      bn: 'ডার্ক ক্লাউড কভার',
    },
    desc: {
      en: 'A 2-candle bearish reversal: a strong green candle followed by a red candle that opens near or above the prior close and closes below the midpoint of the green body.',
      bn: '২ candle-এর bearish reversal: একটি শক্তিশালী সবুজ candle-এর পর একটি লাল candle, যা আগের close-এর কাছে বা উপরে open হয়ে সবুজ body-র মিডপয়েন্টের নিচে close হয়।',
    },
    psychology: {
      en: 'Buyers pushed price higher early in the second candle, but sellers took over and erased more than half of the previous green candle. It is weaker than a Bearish Engulfing because it does not close below the prior open.',
      bn: 'দ্বিতীয় candle-এর শুরুতে buyer-রা price উপরে নেয়, কিন্তু seller-রা নিয়ন্ত্রণ নিয়ে আগের সবুজ candle-এর অর্ধেকের বেশি মুছে দেয়। এটি bearish এনগালফিংয়ের চেয়ে দুর্বল কারণ এটি আগের open-এর নিচে close হয় না।',
    },
    howToTrade: {
      en: 'Look for it at resistance after an uptrend. Judge it by the close below the 50% midpoint of the green body. Entry: Sell on the break of the red candle low. Stop Loss: Above the high of the pattern.',
      bn: 'Uptrend-এর পর resistance-এ এটি খুঁজবেন। সবুজ body-র ৫০% মিডপয়েন্টের নিচে close দেখে বিচার করুন। Entry: লাল candle-এর লো ব্রেক করলে সেল। Stop loss: pattern-এর হাই এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-4' },
    ],
  },
  {
    id: 'bullish-harami',
    type: 'bullish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Bullish Harami',
      bn: 'Bullish হারামি',
    },
    desc: {
      en: 'A 2-candle pattern where a small green candle is completely contained within the real body of the preceding large red candle.',
      bn: '২টি candle-এর reversal pattern যেখানে একটি বড় লাল candle-এর ভেতরে একটি ছোট সবুজ candle সম্পূর্ণ সীমাবদ্ধ থাকে।',
    },
    psychology: {
      en: 'Selling momentum contracts abruptly. The small green candle resting inside the prior large red candle shows seller exhaustion and possible quiet buying. It is a warning, not a confirmed reversal.',
      bn: 'Downtrend চলাকালীন সেলিং momentum হঠাৎ কমে যায়। প্রথম লাল candle-এর পেটের ভেতরে ছোট সবুজ candle-টি seller-দের ক্লান্তি এবং সম্ভাব্য শান্ত বাইং দেখায়। এটি সতর্কসংকেত, নিশ্চিত reversal নয়।',
    },
    howToTrade: {
      en: 'Trade at Support. Entry: Buy when price breaks above the high of the small green candle (or the large candle, for a safer entry). Stop Loss: Below the low of the large red candle.',
      bn: 'Support-এ এটি খুঁজবেন। Entry: ছোট সবুজ candle-এর হাই ব্রেক হলে বাই (নিরাপদ entry-র জন্য বড় candle-এর হাই)। Stop loss: বড় লাল candle-এর লো এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
      { color: 'bull', bodyH: 'h-6', topW: 'h-2', botW: 'h-2', offset: 'mt-8' },
    ],
  },
  {
    id: 'bearish-harami',
    type: 'bearish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Bearish Harami',
      bn: 'Bearish হারামি',
    },
    desc: {
      en: 'A 2-candle pattern where a small red candle is completely contained within the real body of the preceding large green candle.',
      bn: '২টি candle-এর reversal pattern যেখানে একটি বড় সবুজ candle-এর ভেতরে একটি ছোট লাল candle সম্পূর্ণ সীমাবদ্ধ থাকে।',
    },
    psychology: {
      en: 'Buyer momentum halts at resistance. The small red candle inside the prior tall green bar shows that selling pressure is blocking further advance. It is a warning, not a confirmed reversal.',
      bn: 'Uptrend-এর শীর্ষে buyer-দের ক্লান্তি। আগের বড় সবুজ candle-এর পেটের ভেতরে ছোট লাল candle-টি দেখায় যে সেলিং চাপ আরও উপরে ওঠা আটকে দিচ্ছে। এটি সতর্কসংকেত, নিশ্চিত reversal নয়।',
    },
    howToTrade: {
      en: 'Trade at Resistance. Entry: Sell when price breaks below the low of the small red candle (or the large candle, for a safer entry). Stop Loss: Above the high of the large green candle.',
      bn: 'Resistance-এ খুঁজবেন। Entry: ছোট লাল candle-এর লো ব্রেক হলে সেল (নিরাপদ entry-র জন্য বড় candle-এর লো)। Stop loss: বড় সবুজ candle-এর হাই এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-6', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
    ],
  },
  {
    id: 'tweezer-bottom',
    type: 'bullish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Tweezer Bottom',
      bn: 'টুইজার বটম',
    },
    desc: {
      en: 'A 2-candle reversal pattern where two consecutive candles hit nearly the same price low at major support.',
      bn: '২টি candle-এর reversal pattern যেখানে পরপর দুটি candle প্রায় একই সর্বনিম্ন মূল্যে (লো) support পেয়ে বাউন্স করে।',
    },
    psychology: {
      en: 'Sellers attempt to push below a support level twice and are rejected at almost the same price point, suggesting strong demand at that level.',
      bn: 'Seller-রা পরপর দুটি candle-এ support level ভাঙার চেষ্টা করে প্রায় একই level থেকে ব্যর্থ হয়, যা ওই level-এ শক্তিশালী demand-এর ইঙ্গিত দেয়।',
    },
    howToTrade: {
      en: 'Look for nearly identical lows at key Support. Entry: Buy on the close of the second bullish candle. Stop Loss: Just below the matching lows.',
      bn: 'মেজর support-এ প্রায় একই লো খুঁজবেন। Entry: দ্বিতীয় bullish candle close হলে বাই। Stop loss: টুইজার লো এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-10', offset: 'mt-2' },
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-10', offset: 'mt-2' },
    ],
  },
  {
    id: 'tweezer-top',
    type: 'bearish',
    group: 'two-candle',
    level: 'intermediate',
    name: {
      en: 'Tweezer Top',
      bn: 'টুইজার টপ',
    },
    desc: {
      en: 'A 2-candle reversal pattern where two consecutive candles hit nearly the same price high at key resistance.',
      bn: '২টি candle-এর bearish reversal pattern যেখানে পরপর দুটি candle প্রায় একই সর্বোচ্চ মূল্যে (হাই) বাধা পেয়ে রিভার্স করে।',
    },
    psychology: {
      en: 'Buyers hit a strong resistance wall at almost the same high twice in a row, leading to trapped longs and a reversal downward.',
      bn: 'Buyer-রা পরপর দুটি candle-এ প্রায় একই হাই পয়েন্টে শক্তিশালী resistance-এ বাধা পায়, ফলে লং trader-রা আটকে যায় এবং price নিচে ঘোরে।',
    },
    howToTrade: {
      en: 'Look for nearly identical highs at Resistance. Entry: Sell on the close of the second bearish candle. Stop Loss: Just above the matching highs.',
      bn: 'Resistance-এ প্রায় একই হাই খুঁজবেন। Entry: দ্বিতীয় bearish candle close হলে সেল। Stop loss: টুইজার হাই এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-10', botW: 'h-2', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-10', topW: 'h-10', botW: 'h-2', offset: 'mt-6' },
    ],
  },

  // ═══════════════════ GROUP 4: INSIDE & OUTSIDE BARS ═══════════════════
  {
    id: 'inside-bar',
    type: 'neutral',
    group: 'range-bars',
    level: 'essential',
    name: {
      en: 'Inside Bar',
      bn: 'ইনসাইড বার',
    },
    desc: {
      en: 'A candle whose entire range (high and low) sits inside the range of the previous larger candle (the mother bar), showing compression before a breakout.',
      bn: 'এমন candle যার পুরো range (হাই ও লো) আগের বড় candle-এর (মাদার বার) range-এর ভেতরে থাকে, যা breakout-এর আগে কমপ্রেশন দেখায়।',
    },
    psychology: {
      en: 'Volatility contracts and the market pauses. The breakout direction decides who wins, which is why you trade the break of the mother bar instead of guessing the direction in advance.',
      bn: 'Volatility কমে যায় ও market থামে। Breakout-এর দিকই ঠিক করে কে জিতবে, তাই আগে থেকে দিক অনুমান না করে মাদার বারের ব্রেকে trade করা হয়।',
    },
    howToTrade: {
      en: 'Works best with the trend and near a key level, with a mother bar of normal or large size. Entry: Buy above the mother bar high (or Sell below its low) in the direction of the higher-timeframe trend. Stop Loss: On the other side of the mother bar, or at its midpoint for a tighter stop. Skip tiny mother bars: the stop will be too small to survive the spread.',
      bn: 'Trend-এর পক্ষে ও কী-level-এর কাছে, স্বাভাবিক বা বড় মাদার বারের সাথে সবচেয়ে ভালো কাজ করে। Entry: হায়ার timeframe trend-এর দিকে মাদার বারের হাইয়ের উপরে বাই (বা লো এর নিচে সেল)। Stop loss: মাদার বারের উল্টো পাশে, অথবা ছোট stop-এর জন্য মিডপয়েন্টে। খুব ছোট মাদার বার এড়িয়ে চলুন: stop এত ছোট হবে যে spread-এই কেটে যাবে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-16', topW: 'h-4', botW: 'h-4', offset: 'mt-4' },
      { color: 'neutral', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
    ],
  },
  {
    id: 'outside-bar',
    type: 'neutral',
    group: 'range-bars',
    level: 'intermediate',
    name: {
      en: 'Outside Bar (Range Engulfing)',
      bn: 'আউটসাইড বার (range এনগালফিং)',
    },
    desc: {
      en: 'A candle whose high is higher and low is lower than the previous candle, covering its entire range. The direction depends on where it closes.',
      bn: 'এমন candle যার হাই আগেরটির চেয়ে বেশি এবং লো কম, অর্থাৎ আগের পুরো range ঢেকে ফেলে। দিক নির্ভর করে এটি কোথায় close হয়েছে তার ওপর।',
    },
    psychology: {
      en: 'Both extremes of the previous candle were broken in the same period, a sign of strong volatility. A close near the high shows buyers won; near the low shows sellers won. At a key level with a strong close, it often works like an engulfing signal.',
      bn: 'একই সময়ে আগের candle-এর দুই প্রান্তই ভেঙেছে, যা তীব্র volatility-র চিহ্ন। হাইয়ের কাছে close মানে buyer-রা জিতেছে; লো এর কাছে close মানে seller-রা। কী-level-এ শক্তিশালী close হলে এটি প্রায়ই এনগালফিং signal-এর মতো কাজ করে।',
    },
    howToTrade: {
      en: 'Needs a clear close: near the high = bullish, near the low = bearish (the example shows a bullish one). Trade it only at key levels or with the trend. Entry: Break of the outside bar high (bullish) or low (bearish). Stop Loss: Beyond the opposite extreme, or at the 50% level for a tighter stop.',
      bn: 'পরিষ্কার close লাগে: হাইয়ের কাছে = bullish, লো এর কাছে = bearish (উদাহরণে একটি bullish দেখানো হয়েছে)। শুধু কী-level-এ বা trend-এর পক্ষে trade করুন। Entry: আউটসাইড বারের হাই (bullish) বা লো (bearish) ব্রেক হলে। Stop loss: উল্টো প্রান্তের বাইরে, অথবা ছোট stop-এর জন্য ৫০% level-এ।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'bull', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
    ],
  },

  // ═══════════════════ GROUP 5: THREE-CANDLE REVERSALS ═══════════════════
  {
    id: 'morning-star',
    type: 'bullish',
    group: 'three-candle',
    level: 'essential',
    name: {
      en: 'Morning Star',
      bn: 'মর্নিং স্টার',
    },
    desc: {
      en: 'A 3-candle bullish reversal pattern: a long bearish candle, a small indecision candle, and a strong bullish candle.',
      bn: 'একটি ৩-candle bullish reversal pattern: একটি লম্বা লাল candle, একটি ছোট candle এবং শেষে একটি স্ট্রং সবুজ candle।',
    },
    psychology: {
      en: "First candle: Bears are fully in control. Second candle: Momentum slows down completely (indecision). Third candle: Bulls take over with huge force, pushing the price more than 50% into the first candle's body.",
      bn: 'প্রথম candle: seller-রা পুরোপুরি কন্ট্রোলে। দ্বিতীয় candle: সেলিং প্রেশার কমে যায় এবং market সিদ্ধান্তহীনতায় ভোগে। তৃতীয় candle: buyer-রা প্রবল বেগে market দখল করে এবং প্রথম candle-এর অন্তত অর্ধেক বা তার বেশি body-তে price তুলে দেয়।',
    },
    howToTrade: {
      en: "Look for this 3-candle combo at Support. The third candle must close at least halfway up the first red candle. Entry: Buy on the break of the third candle's high. Stop Loss: Below the lowest point of the entire pattern.",
      bn: 'Support-এ এই ৩-candle-এর কম্বিনেশন খুঁজবেন। তৃতীয় সবুজ candle-টি অবশ্যই প্রথম লাল candle-এর অন্তত অর্ধেক পার হতে হবে। Entry: তৃতীয় candle-এর হাই ব্রেক করলে বাই। Stop loss: পুরো pattern-এর সবচেয়ে নিচের level-এ।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
      { color: 'neutral', bodyH: 'h-2', topW: 'h-4', botW: 'h-4', offset: 'mt-20' },
      { color: 'bull', bodyH: 'h-14', topW: 'h-3', botW: 'h-2', offset: 'mt-6' },
    ],
  },
  {
    id: 'evening-star',
    type: 'bearish',
    group: 'three-candle',
    level: 'essential',
    name: {
      en: 'Evening Star',
      bn: 'ইভনিং স্টার',
    },
    desc: {
      en: 'A 3-candle bearish reversal pattern: a long bullish candle, a small indecision candle, and a strong bearish expansion candle.',
      bn: 'একটি ৩-candle bearish reversal pattern: একটি লম্বা সবুজ candle, একটি ছোট candle এবং শেষে একটি স্ট্রং লাল candle।',
    },
    psychology: {
      en: 'Bulls drive price up on Candle 1. On Candle 2, momentum stalls completely. On Candle 3, sellers take control aggressively, driving price down past the 50% midpoint of the first candle.',
      bn: 'Buyer-রা প্রথম candle-এ market উপরে নেয়, দ্বিতীয় candle-এ গতি থেমে যায় এবং তৃতীয় candle-এ seller-রা বিপুল শক্তিতে প্রবেশ করে প্রথম candle-এর ৫০% এর বেশি নিচে close করায়।',
    },
    howToTrade: {
      en: 'Trade at Key Resistance. Entry: Sell on the close of Candle 3 or on a 50% retracement. Stop Loss: Above the high of the middle star candle.',
      bn: 'Resistance level-এ এটি খুঁজবেন। Entry: তৃতীয় candle close হলে বা ৫০% retest-এ সেল। Stop loss: মাঝের স্টার candle-এর হাই এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-14', topW: 'h-3', botW: 'h-2', offset: 'mt-6' },
      { color: 'neutral', bodyH: 'h-2', topW: 'h-4', botW: 'h-4', offset: 'mt-2' },
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
    ],
  },
  {
    id: 'three-white-soldiers',
    type: 'bullish',
    group: 'three-candle',
    level: 'intermediate',
    name: {
      en: 'Three White Soldiers',
      bn: 'থ্রি হোয়াইট সোলজার্স',
    },
    desc: {
      en: 'A powerful 3-candle bullish pattern with consecutive long green candles closing near their session highs.',
      bn: '৩টি শক্তিশালী দীর্ঘ bullish candle-এর সমন্বয়ে গঠিত pattern যা শক্তিশালী uptrend বা reversal নির্দেশ করে।',
    },
    psychology: {
      en: 'Strong buyer dominance. Three progressive green bars opening inside prior bodies and closing near the highs show relentless buying pressure with very little selling.',
      bn: 'Buyer-দের শক্তিশালী আধিপত্য। প্রতিটি candle পূর্ববর্তী candle-এর body-তে open হয়ে নতুন হাই তৈরি করে close হয়, যা অবিরাম বাইং চাপ ও খুব কম সেলিং নির্দেশ করে।',
    },
    howToTrade: {
      en: 'Avoid FOMO at the top. Entry: Wait for a shallow pullback to the 50% retracement of Candle 3 or a break of its high. Stop Loss: Below Candle 2 low. If the candles show long upper wicks, buyers may be exhausted: skip it.',
      bn: 'শীর্ষে ফোমো এড়ান। Entry: ৩ নম্বর candle-এর ৫০% pullback-এ বা তার হাই ব্রেক হলে বাই দিন। Stop loss: ২ নম্বর candle-এর নিচে। Candle-গুলোতে লম্বা উপরের wick থাকলে buyer-রা ক্লান্ত হতে পারে: তখন বাদ দিন।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
      { color: 'bull', bodyH: 'h-12', topW: 'h-2', botW: 'h-2', offset: 'mt-8' },
      { color: 'bull', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
    ],
  },
  {
    id: 'three-black-crows',
    type: 'bearish',
    group: 'three-candle',
    level: 'intermediate',
    name: {
      en: 'Three Black Crows',
      bn: 'থ্রি ব্ল্যাক ক্রোজ',
    },
    desc: {
      en: 'A powerful 3-candle bearish reversal pattern with consecutive long red candles closing near their session lows.',
      bn: '৩টি শক্তিশালী দীর্ঘ bearish candle-এর সমন্বয়ে গঠিত pattern যা শক্তিশালী downtrend বা reversal নির্দেশ করে।',
    },
    psychology: {
      en: 'Complete seller dominance. Three progressive red bars closing near their lowest ticks show an absence of buyers and aggressive selling.',
      bn: 'Seller-দের চরম আধিপত্য। পরপর ৩টি দীর্ঘ লাল candle যা পূর্ববর্তী candle-এর body-র ভেতর শুরু হয়ে নতুন লো তৈরি করে close হয়, যা buyer-দের অনুপস্থিতি ও আগ্রাসী সেলিং নির্দেশ করে।',
    },
    howToTrade: {
      en: 'Entry: Sell the first shallow pullback to the 50% midpoint of Candle 3. Stop Loss: Above Candle 2 high. If it appears after a long fall into support, the move may already be exhausted.',
      bn: 'Entry: ৩ নম্বর candle-এর ৫০% pullback-এ retest-এ সেল দিন। Stop loss: ২ নম্বর candle-এর হাই এর উপরে। দীর্ঘ পতনের পর support-এর কাছে এটি এলে মুভ ইতিমধ্যে ক্লান্ত হতে পারে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-2' },
      { color: 'bear', bodyH: 'h-12', topW: 'h-2', botW: 'h-2', offset: 'mt-8' },
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
    ],
  },
  {
    id: 'three-inside-up',
    type: 'bullish',
    group: 'three-candle',
    level: 'advanced',
    name: {
      en: 'Three Inside Up',
      bn: 'থ্রি ইনসাইড আপ',
    },
    desc: {
      en: 'A 3-candle bullish confirmation of the Bullish Harami: a Harami followed by a third green candle that closes above the open of the first red candle.',
      bn: 'Bullish হারামির ৩ candle-এর confirmation: একটি হারামির পর তৃতীয় সবুজ candle, যা প্রথম লাল candle-এর open-এর উপরে close হয়।',
    },
    psychology: {
      en: 'The Harami shows selling slowing down, and the third candle proves buyers followed through by closing above the top of the first red body. The extra confirmation filters out weak Haramis.',
      bn: 'হারামি সেলিং কমছে দেখায়, আর তৃতীয় candle প্রথম লাল body-র উপরের প্রান্ত ছাড়িয়ে close করে প্রমাণ করে buyer-রা ফলো-থ্রু করেছে। এই বাড়তি confirmation দুর্বল হারামি ছেঁকে ফেলে।',
    },
    howToTrade: {
      en: 'Trade at support after a downtrend. Entry: Buy at the close of the third candle or on a small pullback. Stop Loss: Below the lowest point of the pattern.',
      bn: 'Downtrend-এর পর support-এ trade করুন। Entry: তৃতীয় candle close হলে বা ছোট pullback-এ বাই। Stop loss: পুরো pattern-এর সবচেয়ে নিচের level-এর নিচে।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'bull', bodyH: 'h-6', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
      { color: 'bull', bodyH: 'h-8', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
    ],
  },
  {
    id: 'three-inside-down',
    type: 'bearish',
    group: 'three-candle',
    level: 'advanced',
    name: {
      en: 'Three Inside Down',
      bn: 'থ্রি ইনসাইড ডাউন',
    },
    desc: {
      en: 'A 3-candle bearish confirmation of the Bearish Harami: a Harami followed by a third red candle that closes below the open of the first green candle.',
      bn: 'Bearish হারামির ৩ candle-এর confirmation: একটি হারামির পর তৃতীয় লাল candle, যা প্রথম সবুজ candle-এর open-এর নিচে close হয়।',
    },
    psychology: {
      en: 'The Harami shows buying slowing down, and the third candle proves sellers followed through by closing below the bottom of the first green body. The extra confirmation filters out weak Haramis.',
      bn: 'হারামি বাইং কমছে দেখায়, আর তৃতীয় candle প্রথম সবুজ body-র নিচের প্রান্ত ছাড়িয়ে close করে প্রমাণ করে seller-রা ফলো-থ্রু করেছে। এই বাড়তি confirmation দুর্বল হারামি ছেঁকে ফেলে।',
    },
    howToTrade: {
      en: 'Trade at resistance after an uptrend. Entry: Sell at the close of the third candle or on a small pullback. Stop Loss: Above the highest point of the pattern.',
      bn: 'Uptrend-এর পর resistance-এ trade করুন। Entry: তৃতীয় candle close হলে বা ছোট pullback-এ সেল। Stop loss: পুরো pattern-এর সবচেয়ে উপরের level-এর উপরে।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-16', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'bear', bodyH: 'h-6', topW: 'h-2', botW: 'h-2', offset: 'mt-8' },
      { color: 'bear', bodyH: 'h-10', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
    ],
  },

  // ═══════════════════ GROUP 6: CONTINUATION ═══════════════════
  {
    id: 'rising-three-methods',
    type: 'bullish',
    group: 'continuation',
    level: 'advanced',
    name: {
      en: 'Rising Three Methods',
      bn: 'রাইজিং থ্রি মেথডস',
    },
    desc: {
      en: 'A 5-candle bullish continuation: a long green candle, three small pullback candles that stay inside its range, then another strong green candle closing above the first high.',
      bn: '৫ candle-এর bullish কন্টিনিউয়েশন: একটি লম্বা সবুজ candle, এর range-এর ভেতরে থাকা তিনটি ছোট pullback candle, তারপর আরেকটি শক্তিশালী সবুজ candle যা প্রথমটির হাই ছাড়িয়ে close হয়।',
    },
    psychology: {
      en: 'The pause is only profit-taking, not a reversal: the small candles never break the range of the first candle. When buyers return with a strong candle, the uptrend resumes.',
      bn: 'এই বিরতি শুধু profit-টেকিং, reversal নয়: ছোট candle-গুলো প্রথম candle-এর range ভাঙে না। Buyer-রা শক্তিশালী candle নিয়ে ফিরলে uptrend আবার শুরু হয়।',
    },
    howToTrade: {
      en: 'Use only inside an established uptrend. Entry: Buy at the close of the fifth candle or on the break of its high. Stop Loss: Below the low of the three small candles (the first candle low is a wider option). If any small candle closes below the first candle low, the pattern is invalid.',
      bn: 'শুধু প্রতিষ্ঠিত uptrend-এর ভেতরে ব্যবহার করুন। Entry: পঞ্চম candle close হলে বা তার হাই ব্রেক হলে বাই। Stop loss: তিনটি ছোট candle-এর লো এর নিচে (বড় stop-এর জন্য প্রথম candle-এর লো)। কোনো ছোট candle প্রথম candle-এর লো এর নিচে close হলে pattern বাতিল।',
    },
    candles: [
      { color: 'bull', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'bear', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'bear', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
      { color: 'bear', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
      { color: 'bull', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-4' },
    ],
  },
  {
    id: 'falling-three-methods',
    type: 'bearish',
    group: 'continuation',
    level: 'advanced',
    name: {
      en: 'Falling Three Methods',
      bn: 'ফলিং থ্রি মেথডস',
    },
    desc: {
      en: 'A 5-candle bearish continuation: a long red candle, three small pullback candles that stay inside its range, then another strong red candle closing below the first low.',
      bn: '৫ candle-এর bearish কন্টিনিউয়েশন: একটি লম্বা লাল candle, এর range-এর ভেতরে থাকা তিনটি ছোট pullback candle, তারপর আরেকটি শক্তিশালী লাল candle যা প্রথমটির লো ছাড়িয়ে close হয়।',
    },
    psychology: {
      en: 'The bounce is only a weak relief rally, not a reversal: the small candles never break the range of the first candle. When sellers return with a strong candle, the downtrend resumes.',
      bn: 'এই বাউন্স শুধু দুর্বল রিলিফ র‍্যালি, reversal নয়: ছোট candle-গুলো প্রথম candle-এর range ভাঙে না। Seller-রা শক্তিশালী candle নিয়ে ফিরলে downtrend আবার শুরু হয়।',
    },
    howToTrade: {
      en: 'Use only inside an established downtrend. Entry: Sell at the close of the fifth candle or on the break of its low. Stop Loss: Above the high of the three small candles (the first candle high is a wider option). If any small candle closes above the first candle high, the pattern is invalid.',
      bn: 'শুধু প্রতিষ্ঠিত downtrend-এর ভেতরে ব্যবহার করুন। Entry: পঞ্চম candle close হলে বা তার লো ব্রেক হলে সেল। Stop loss: তিনটি ছোট candle-এর হাই এর উপরে (বড় stop-এর জন্য প্রথম candle-এর হাই)। কোনো ছোট candle প্রথম candle-এর হাই এর উপরে close হলে pattern বাতিল।',
    },
    candles: [
      { color: 'bear', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-6' },
      { color: 'bull', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-14' },
      { color: 'bull', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
      { color: 'bull', bodyH: 'h-4', topW: 'h-2', botW: 'h-2', offset: 'mt-10' },
      { color: 'bear', bodyH: 'h-14', topW: 'h-2', botW: 'h-2', offset: 'mt-12' },
    ],
  },
];
