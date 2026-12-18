---
title: Liquidity sweep আর equal highs
date: 2026-11-06
tags: [SMC, ICT, Gold]
summary: Stop order কোথায় জমে, sweep দেখতে কেমন, আর gold কেন এত ঘন ঘন এটা করে।
---

## Liquidity কোথায় থাকে

স্পষ্ট level-গুলোর ঠিক ওপারে stop order জমা হয়: **equal highs**, **equal lows**, আগের দিনের high বা low, আর Asian session-এর extreme। অনেক trader সেখানে stop রাখে, তাই আসল move-এর আগে price প্রায়ই এই level-গুলো ভেদ করে যায়।

## Sweep দেখতে কেমন

Price level পেরিয়ে spike করে, stop-গুলো trigger করে, তারপর আবার range-এর ভেতরে close করে। Wick-ই আসল signal।

> **মূল কথা:** Sweep নিজে কোনো signal নয়। এটা মনোযোগ দেওয়া শুরু করার একটা কারণ। তারপরও আমার পক্ষে structure shift হওয়া দরকার।

## একটা সহজ ক্রম

1. Equal highs বা lows আর আগের দিনের high/low mark করো।
2. Price এর কোনো একটা নেওয়া পর্যন্ত অপেক্ষা করো।
3. Lower timeframe-এ বিপরীত দিকে **market structure shift** খোঁজো।
4. Order block বা fair value gap-এ retracement হলে entry নাও।
5. বিপরীত দিকের liquidity-কে target করো।

## Gold (XAUUSD)-এ

London open আর New York open-এর আশেপাশে gold দ্রুত চলে, আর Asian range-এর sweep খুবই সাধারণ। Spread বেশি আর spike তীক্ষ্ণ, তাই stop-এর জায়গা লাগে। Stop খুব টাইট না করে বরং size কমাও।

## Risk

একটা level sweep হয়েও price এগিয়ে যেতে পারে। Price যদি তার ওপারে close করে টিকে থাকে, তাহলে ধারণাটা ভুল। বেরিয়ে যাও, পরের trade-এ যাও।
