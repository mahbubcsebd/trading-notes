"""List-2 context terms (see docs/BANGLA_TERMS_PLAN.md). Whitelist rules, not blind replace.
usage: python scripts/bn-terms-list2.py [--write] [--show N]
"""
import re, sys, glob, collections
sys.stdout.reconfigure(encoding="utf8")
B = r"[\u0980-\u09FF]"
SUF = {"": "", "র": "-এর", "ের": "-এর", "তে": "-এ", "ে": "-এ", "কে": "-কে", "ও": "-ও", "টা": "-টা", "টি": "-টি", "টাই": "-টাই", "ই": "-ই", "গুলো": "-গুলো", "গুলোর": "-গুলোর"}
SUFRE = "|".join(sorted((s for s in SUF if s), key=len, reverse=True))

def files():
    out = []
    for f in glob.glob("content/**/*.md*", recursive=True):
        g = f.replace("\\", "/")
        if g.endswith(".en.mdx") or g.endswith(".en.md"): continue
        if g.startswith("content/patterns/") and not g.endswith(".bn.mdx"): continue
        if g.startswith("content/notes/") and not g.endswith(".bn.md"): continue
        if g.startswith("content/learn/") or g.startswith("content/patterns/") or g.startswith("content/notes/"): out.append(f)
    return sorted(out)

# (name, regex, english, extra skip lookbehind pattern or None)
def rule(stem, en, after_ok=None, before_bad=None, after_bad=None, base_suf=True):
    suf = f"(?P<s>{SUFRE})?" if base_suf else "(?P<s>)"
    pat = f"(?P<pre>{before_bad})?" if False else ""
    rx = re.compile(f"(?<!{B})(?:(?P<bad>{before_bad})\\s)?{stem}{suf}(?!{B})(?P<tail>\\s+(?:{after_ok if after_ok else '.'}))?" if False else "")
    return None

RULES = []
def add(name, stem, en, allow_next=None, deny_prev=None, deny_next=None, suffixes=True, only_files=None):
    RULES.append(dict(only_files=only_files, name=name, stem=stem, en=en, allow_next=allow_next, deny_prev=deny_prev, deny_next=deny_next, suffixes=suffixes))

NUM = r"[0-9০-৯]"
add("risk", "ঝুঁকি", "risk", deny_prev=r"আর্থিক|ঠকার|হারানোর", deny_next=r"রয়েছে|আছে|থাকে|জড়িত|থাকবে")
add("loss", "লোকসান", "loss")
add("signal", "সংকেত", "signal")
add("trap", "ফাঁদ", "trap", deny_prev=r"চিন্তার|মানসিক")
add("profit", "লাভ", "profit",
    allow_next=r"(?:প্রায়|ফেরত|মুছে|রক্ষা|খেয়ে|নিশ্চিত|=|÷|×|-লোকসান|লোকসান|গ্যারান্টি|নিশ্চয়তা|লোভ|আশা|টানা|বুক|লক্ষ্য|বেশি|সম্ভব|বাড়|হারা|ধরা|তুলে|তোলা|\||,|।|$)",
    deny_prev=None)
add("broken", "ভাঙা", "broken", suffixes=False, allow_next=r"(?:[Ll]evel|[Ss]upport|[Rr]esistance|[Tt]rendline|[Zz]one|[Ss]tructure|[Rr]ange|[Ss]wing|[Hh]igh|[Ll]ow|[Nn]eckline|[Cc]andle)")
add("break", "ভাঙা", "break", deny_prev=r"নিয়ম", deny_next=r"প্রান্ত|মন|হাড়")
add("breakp", "ভাঙার", "break-এর", suffixes=False, deny_prev=r"নিয়ম")
add("momentum", "গতি", "momentum", allow_next=r"(?:বাড়ছে|কমছে|কমে|বাড়ে|কমেছে|ফুরিয়ে|ক্ষয়ে|পায়|হারায়|হারালে|কমার|বাড়ার|বাড়লে|কমলে)")
add("momentum_r", "গতির", "momentum-এর", suffixes=False, allow_next=r"(?:সঙ্গে|মাপ|সাথে|দিক)")
add("level", "স্তর", "level", allow_next=r"(?:ছুঁলে|ছুঁলেই|পাস|ছাড়ালে|থেকে|কত|লিখে|ঠিক|যোগ|\|)")
add("level_e", "স্তরে", "level-এ", suffixes=False, allow_next=r"(?:পৌঁছালে|ঠিক)")
add("gap", "ফাঁক", "gap", allow_next=r"(?:\||বড়|,|।|ই|টাই)", only_files=r"gap|imbalance|fvg|fair-value")

def build(r):
    suf = f"(?P<s>{SUFRE})?" if r["suffixes"] else "(?P<s>)"
    prev = f"(?<!{r['deny_prev']}\\s)" if r["deny_prev"] and "|" not in r["deny_prev"] else ""
    return re.compile(f"(?<!{B}){r['stem']}{suf}(?!{B})")

LINE_START = re.compile(r"^(?:#+\s+|[-*>]\s+|\d+\.\s+|\|\s*|\*\*)*$")

def apply(text, stats, examples, fname=""):
    for r in RULES:
        if r["only_files"] and not re.search(r["only_files"], fname.lower()): continue
        rx = build(r)
        def sub(m):
            s = m.group("s") or ""
            full = text_ref[0]
            pos = m.start(); end = m.end()
            before = full[max(0, pos-30):pos]; after = full[end:end+40]
            if r["deny_prev"] and re.search(f"(?:{r['deny_prev']})\\s*$", before): return m.group(0)
            if r["deny_next"] and re.match(f"\\s*(?:{r['deny_next']})", after): return m.group(0)
            if r["allow_next"] and not re.match(f"\\s*(?:{r['allow_next']})", after): return m.group(0)
            en = r["en"]
            if r["suffixes"]: en = en + SUF[s]
            ls = full.rfind("\n", 0, pos) + 1
            if LINE_START.match(full[ls:pos]) or re.search(r"[।?!]\s*$", full[ls:pos]):
                en = en[0].upper() + en[1:]
            stats[r["name"]] += 1
            if len(examples[r["name"]]) < 6: examples[r["name"]].append((before[-15:] + "[" + m.group(0) + "->" + en + "]" + after[:15]).replace("\n", " "))
            return en
        text_ref = [text]
        text = rx.sub(sub, text)
    return text

if __name__ == "__main__":
    write = "--write" in sys.argv
    stats = collections.Counter(); examples = collections.defaultdict(list)
    changed = 0
    for f in files():
        t = open(f, encoding="utf8", newline="").read()
        n = apply(t, stats, examples, f)
        if n != t:
            changed += 1
            if write: open(f, "w", encoding="utf8", newline="").write(n)
    print("files changed", changed, dict(stats))
    for k, v in examples.items():
        print("--", k)
        for e in v: print("  ", e)
