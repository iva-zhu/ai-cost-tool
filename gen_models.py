#!/usr/bin/env python3
# Собирает window.MODELS_TEXT из research/models-text.md + цены из economics.md
import re, json, pathlib

base = pathlib.Path(__file__).parent
txt = (base / "research/models-text.md").read_text()
eco = (base / "research/economics.md").read_text()

# ---------- цены из economics.md ----------
prices = {}
for line in eco.splitlines():
    if not line.startswith("|"):
        continue
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if len(cells) < 6:
        continue
    if not re.match(r"^\d+$", cells[0]):
        continue
    try:
        pin = float(cells[3]); pout = float(cells[4])
        pc = float(cells[5]) if re.match(r"^[\d.]+$", cells[5]) else None
    except ValueError:
        continue
    prices[cells[2].lower()] = (pin, pout, pc)

# ---------- строки модели ----------
rows = []
for line in txt.splitlines():
    if not line.startswith("| `"):
        continue
    cells = [c.strip().strip("`") for c in line.strip().strip("|").split("|")]
    if len(cells) < 10:
        continue
    mid, name, vendor, kind = cells[0], cells[1], cells[2], cells[3]
    ptot, pact = cells[4], cells[5]
    moe = cells[6].lower().startswith("moe")
    ctx = cells[7]
    openw = cells[8].lower().startswith("open")
    host = cells[9]
    notes = cells[10] if len(cells) > 10 else ""
    rows.append(dict(id=mid, name=name, vendor=vendor, kind=kind, ptot=ptot, pact=pact,
                     moe=moe, ctx=ctx, open=openw, host=host, notes=notes))

print("rows", len(rows))

# ---------- оценки параметров для закрытых моделей ----------
def est(vendor, mid, kind):
    v = vendor.lower()
    s = mid.lower()
    if "openai" in v:
        if "astra" in s: return (3000, 300)
        if "sol" in s: return (2000, 200)
        if "terra" in s: return (1500, 150)
        if "luna" in s: return (400, 40)
        if "pro" in s: return (2500, 350)
        if "mini" in s or "nano" in s: return (200, 20)
        if "codex" in s: return (1200, 120)
        if "oss" in s: return (117, 5.1)
        if "o3" in s or "o4" in s or "o1" in s: return (600, 120)
        if "4.1" in s: return (400, 80)
        if "4o" in s: return (200, 60)
        return (1200, 150)
    if "anthropic" in v:
        if "fable" in s or "mythos" in s: return (2500, 240)
        if "opus" in s: return (1800, 200)
        if "sonnet" in s: return (1200, 120)
        if "haiku" in s: return (300, 30)
        return (900, 100)
    if "google" in v:
        if "carbon" in s: return (3000, 300)
        if "argon" in s: return (2000, 200)
        if "neon" in s: return (1800, 180)
        if "hydrogen" in s: return (1500, 140)
        if "pro" in s: return (1200, 120)
        if "flash-lite" in s: return (300, 25)
        if "flash" in s: return (1000, 90)
        return (800, 80)
    if "xai" in v:
        if "4.7" in s: return (4000, 400)
        if "4.6" in s: return (3000, 320)
        if "4.5" in s: return (2500, 250)
        if "4.3" in s or "4.20" in s: return (1800, 160)
        if "grok-4" in s: return (1200, 120)
        if "grok-3" in s: return (2700, 250)
        return (900, 90)
    if "deepseek" in v:
        if "v4-pro" in s: return (1600, 49)
        if "v4.1" in s: return (552, 16)
        if "v4" in s: return (284, 13)
        return (671, 37)
    if "qwen" in v:
        if "max" in s: return (2000, 80)
        if "plus" in s: return (500, 40)
        if "flash" in s: return (200, 20)
        if "coder" in s: return (480, 35)
        return (100, 12)
    if "moonshot" in v:
        if "k3.1" in s: return (2800, 104)
        if "k3" in s: return (2000, 80)
        return (1000, 32)
    if "zhipu" in v or "z.ai" in v:
        if "flash" in s: return (320, 18)
        return (500, 40)
    if "minimax" in v:
        if "m4" in s: return (2740, 66)
        if "m3" in s: return (428, 23)
        if "m2" in s: return (230, 10)
        return (456, 46)
    if "cohere" in v:
        if "a+" in s: return (218, 25)
        if "r7b" in s: return (7, 7)
        if "command a" in s: return (111, 111)
        return (104, 104)
    if "amazon" in v:
        if "ergo" in s: return (1100, 55)
        if "pro" in s or "premier" in s: return (300, 60)
        if "micro" in s: return (15, 15)
        if "lite" in s: return (60, 60)
        return (100, 30)
    if "mistral" in v:
        if "large-4" in s: return (1000, 52)
        if "large-3" in s: return (675, 41)
        if "large-2" in s: return (123, 123)
        if "medium" in s: return (128, 40)
        if "small" in s: return (24, 24)
        if "mixtral-8x22" in s: return (141, 39)
        if "mixtral-8x7" in s: return (46.7, 12.9)
        if "codestral" in s: return (24, 24)
        if "magistral" in s: return (128, 40)
        return (24, 24)
    if "baidu" in v:
        if "5.1" in s: return (800, 40)
        if "5.5" in s: return (280, 14)
        if "x1" in s: return (424, 47)
        return (424, 47)
    if "tencent" in v:
        if "a13b" in s: return (80, 13)
        if "7b" in s: return (7, 7)
        return (406, 32)
    if "bytedance" in v or "seed" in v:
        if "pro" in s: return (600, 40)
        if "lite" in s: return (300, 22)
        if "mini" in s: return (150, 12)
        return (400, 30)
    if "stepfun" in v:
        if "5" in s: return (600, 27)
        if "3.7" in s or "3.5" in s: return (300, 25)
        return (321, 38)
    if "meituan" in v:
        return (1600, 48) if "lite" not in s else (68.5, 2.9)
    if "ant" in v or "inclusion" in v:
        return (1000, 51) if "100b" not in s else (100, 6.1)
    if "xiaomi" in v:
        return (1020, 42) if "pro" in s else (309, 15)
    if "thinking machines" in v:
        return (700, 35)
    if "poolside" in v:
        return (33.4, 3)
    if "reka" in v:
        return (32, 32) if "core" in s else (21, 21)
    if "perplexity" in v:
        return (400, 45)
    if "inflection" in v:
        return (70, 70)
    if "01.ai" in v:
        return (34, 34) if "1.5" in s else (200, 20)
    return (100, 30)

# регион и ускоритель
def region(vendor, mid, host):
    v = vendor.lower(); s = mid.lower()
    if "openai" in v or "sora" in v: return "us-va"
    if "anthropic" in v: return "us-va"
    if "google" in v: return "us-ia"
    if "meta" in v: return "us-ia"
    if "xai" in v: return "us-tn"
    if any(k in v for k in ["deepseek", "qwen", "moonshot", "zhipu", "minimax", "baidu", "tencent",
                            "bytedance", "iflytek", "01.ai", "stepfun", "meituan", "ant", "inclusion",
                            "xiaomi"]): return "cn"
    if "mistral" in v: return "eu-fr"
    if "tencent" in v: return "cn"
    if "tii" in v: return "ae"
    if "ibm" in v: return "us-va"
    return "us-va"

def accel(vendor, mid):
    v = vendor.lower(); s = mid.lower()
    if "openai" in v or "sora" in v:
        return "h100" if ("4o" in s or "4.1" in s or "o1" in s or "o3" in s) else "b200"
    if "anthropic" in v: return "h200"
    if "google" in v: return "tpu5p" if ("2.5" in s or "gemma-3" in s) else "tpu6e"
    if "xai" in v: return "gb200"
    if "amazon" in v: return "trainium3"
    if "microsoft" in v: return "h200"
    if "baidu" in v or "iflytek" in v: return "ascend"
    if "meta" in v: return "h100"
    return "h100"

def train_mwh(ptot, openw, vendor):
    p = ptot
    if p >= 1500: return 120000
    if p >= 600: return 60000
    if p >= 300: return 35000
    if p >= 100: return 15000
    if p >= 40: return 5000
    if p >= 10: return 1500
    return 300

def life_tokens(ptot):
    if ptot >= 1000: return 2e16
    if ptot >= 300: return 8e15
    if ptot >= 70: return 3e15
    if ptot >= 10: return 8e14
    return 1e14

def num(x):
    if x is None: return "0"
    x = round(float(x), 2)
    return ("%g" % x)

out = []
missing_price = []
for r in rows:
    # params
    def parse(v):
        v = v.replace("?", "").strip()
        m = re.match(r"^([\d.]+)", v)
        return float(m.group(1)) if m else None
    pt = parse(r["ptot"]); pa = parse(r["pact"])
    if pt is None or pa is None:
        e = est(r["vendor"], r["id"], r["kind"])
        if pt is None: pt = e[0]
        if pa is None: pa = e[1]
    # цена
    guessed = False
    pr = prices.get(r["id"].lower()) or prices.get(r["name"].lower())
    if pr is None:
        m = re.search(r"\$([\d.]+)\s*/\s*\$([\d.]+)", r["notes"])
        if m:
            pin, pout = float(m.group(1)), float(m.group(2))
            cm = re.search(r"cached\s*\$([\d.]+)", r["notes"])
            pc = float(cm.group(1)) if cm else None
            pr = (pin, pout, pc)
    if pr is None:
        guessed = True
        if r["open"]:
            if pt < 5: guess = (0.03, 0.12)
            elif pt < 15: guess = (0.05, 0.20)
            elif pt < 35: guess = (0.08, 0.30)
            elif pt < 80: guess = (0.15, 0.50)
            elif pt < 200: guess = (0.30, 1.00)
            elif pt < 500: guess = (0.50, 1.60)
            else: guess = (0.90, 2.70)
        else:
            guess = {"reasoning": (2.0, 10.0), "chat": (0.6, 2.4), "small": (0.15, 0.6), "code": (1.0, 8.0)}.get(r["kind"], (0.6, 2.4))
            if pt >= 1000: guess = (guess[0] * 2, guess[1] * 2)
        pr = (guess[0], guess[1], round(guess[0] / 10, 3))
        missing_price.append(r["id"])
    pin, pout, pc = pr[0], pr[1], (pr[2] if pr[2] is not None else round(pr[0] / 10, 4))

    cat = {"reasoning": "reason", "chat": "text", "small": "text", "code": "code"}.get(r["kind"], "text")
    ctx = r["ctx"]
    try: ctx = int(float(ctx))
    except: ctx = 128
    host = region(r["vendor"], r["id"], r["host"])
    ac = accel(r["vendor"], r["id"])
    note = ""
    if r["notes"]:
        note = re.sub(r"\$[\d.,/ ]+", "", r["notes"])
        note = re.sub(r"\s+", " ", note)
        note = re.sub(r";\s*;", ";", note)
        note = re.sub(r"^[;,\s|—–-]+", "", note)
        note = note.strip(" ;·–—-,")[:80]
    is_moe = 1 if (r["moe"] or pa < pt * 0.75) else 0
    out.append(dict(id=r["id"], name=r["name"], vendor=r["vendor"], cat=cat,
                    params=pt, active=pa, moe=is_moe, ctx=ctx,
                    open=1 if r["open"] else 0, host=host, accel=ac,
                    pin=pin, pout=pout, pc=pc,
                    train=train_mwh(pt, r["open"], r["vendor"]),
                    life=life_tokens(pt), note=note, guess=1 if guessed else 0))

print("missing price:", len(missing_price), missing_price[:20])

WH1K = {
    "gpt-4o": 0.6,
    "gpt-oss-120b": 0.31,
    "gpt-oss-20b": 0.1,
    "llama-3.1-8b": 0.033,
    "llama-3.1-70b": 0.1,
    "llama-3.1-405b": 1.3,
}

# ---------- emit ----------
lines = ["", "/* ---------------- текстовые модели (сгенерировано) ---------------- */",
         "window.MODELS_TEXT = ["]
for o in out:
    note = o["note"].replace('"', "'")
    extra = []
    if note:
        extra.append('note: "%s"' % note)
    if o["id"] in WH1K:
        extra.append("wh1k: %s" % WH1K[o["id"]])
    if o["guess"]:
        extra.append("priceGuess: 1")
    extra_s = (", " + ", ".join(extra)) if extra else ""
    lines.append(
        '  M("%s", "%s", "%s", "%s", %s, %s, %d, %d, %d, "%s", "%s", { in: %s, out: %s, cached: %s }, %d, { lifeTokens: %s%s }),' % (
            o["id"], o["name"].replace('"', "'"), o["vendor"].replace('"', "'"), o["cat"],
            num(o["params"]), num(o["active"]), o["moe"], o["ctx"], o["open"], o["host"], o["accel"],
            num(o["pin"]), num(o["pout"]), num(o["pc"]), o["train"], num(o["life"]), extra_s
        ))
lines.append("];")
lines.append("")
lines.append("window.MODELS = [].concat(window.MODELS_TEXT, window.MODELS_MM);")
lines.append("")

with open(base / "data_generated.js", "w") as f:
    f.write("\n".join(lines))
print("written", len(out))
