/* ============================================================
   Месячный отчёт: CSV/JSON со своими запросами → вода, энергия,
   CO₂, GPU-время и деньги. Всё считается локально, без сети.
   Требует i18n.js, data.js, data_generated.js, calc.js.
   ============================================================ */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const LS = "aiousage.v1";
  const FALLBACK_ID = "gpt-6.2-astra";
  const MAX_BYTES = 20 * 1024 * 1024;
  const MAX_ROWS = 10;

  /* ---------------- строки ---------------- */
  const S = {
    ru: {
      brand: "Сколько стоит мой месяц",
      brandSub: "отчёт об истощении · monthly depletion",
      docTitle: "Сколько стоит мой месяц · What my month cost",
      back: "← калькулятор",
      introTitle: "Сколько стоил<br><em>твой месяц</em>",
      introLede: "Экспортируй запросы из T3 Code, OpenCode, OpenAI, Anthropic или OpenRouter в CSV — и посмотри, сколько воды, электричества и CO₂ сожгли твои агенты за месяц. Файл разбирается в браузере и никуда не отправляется.",
      dropTitle: "Перетащи сюда CSV или JSON",
      dropSub: "или нажми, чтобы выбрать файл",
      dropNote: "локально, без загрузки на сервер · .csv, .json, .jsonl · до 20 МБ",
      demo: "Демо",
      reset: "Сброс",
      share: "Скопировать сводку",
      statusIdle: "Файл не загружен. Начни с демо или своего экспорта.",
      statusDemo: "Демо-месяц · ноябрь 2026 · {rows} · {models}",
      statusFile: "{name} · {rows} · {models}",
      statusErr: "Файл не разобран",
      emptyTitle: "Пока пусто",
      emptyNote: "Нажми «Демо», чтобы увидеть пример месяца, или перетащи CSV со своими логами.",
      stamp: "ОТЧЁТ ЗА МЕСЯЦ",
      headline: "ПОТРАЧЕНО ДРАГОЦЕННЫХ РЕСУРСОВ ПЛАНЕТЫ ЗЕМЛЯ",
      water: "ВОДА",
      energy: "ЭНЕРГИЯ",
      co2: "CO₂",
      cost: "СТОИМОСТЬ",
      ledGpu: "GPU-время",
      ledSilicon: "Износ кремния (площадь × время)",
      ledServe: "Себестоимость (энергия, железо, люди)",
      ledPrice: "Рыночная цена по прайсам",
      ledReq: "Запросов",
      ledTok: "Токенов",
      ledPeriod: "Период",
      ledUnmapped: "Не сопоставлено с каталогом",
      equivTitle: "В переводе на понятное",
      tblTitle: "Топ моделей по энергии",
      tblCaption: "Модели месяца по потреблению энергии",
      thModel: "Модель",
      thReq: "Запросы",
      thTok: "Токены вход / выход",
      thEnergy: "кВт·ч",
      thWater: "Вода, л",
      thCo2: "CO₂, г",
      thPrice: "Цена",
      unmappedTitle: "Модели вне каталога",
      unmappedNote: "Эти группы не нашлись в каталоге — считаем их по резервной gpt-6.2-astra. Переназначь на реальную модель, и цифры пересчитаются.",
      notMapped: "не сопоставлено",
      fallbackWord: "резерв",
      manualTag: "вручную",
      choose: "— выбрать модель —",
      remapAria: "Модель для",
      fineprint: "Оценка по физике и открытым коэффициентам, а не счёт от провайдера. Вода, энергия и CO₂ считаются по региону дата-центра каждой модели; обучение не включается. Файл остаётся в браузере.",
      footCalc: "калькулятор запроса",
      footNote: "оценка, не бухгалтерия",
      copied: "Сводка скопирована",
      copyFail: "Не удалось скопировать — текст в консоли",
      costMarket: "по рыночным прайсам",
      costServe: "себестоимость: рыночной цены нет",
      noPriceGroups: "групп без цены",
      inShort: "вх",
      outShort: "исх",
      cachedShort: "кэш",
      tokensShort: "токенов",
      reqShort: "запросов",
      shareTitle: "Мой месяц в ИИ",
      errEmpty: "Файл пустой.",
      errParse: "Не удалось разобрать файл. Нужен CSV с заголовком или JSON-массив записей.",
      errNoTokens: "В файле нет токенов — нечего считать. Проверь колонки input_tokens / output_tokens.",
      errBig: "Файл больше 20 МБ — такой экспорт лучше порезать по месяцам.",
      errRead: "Не удалось прочитать файл.",
      unknownModel: "unknown",
      reqForms: ["запрос", "запроса", "запросов"],
      modelsForms: ["модель", "модели", "моделей"],
      rowsForms: ["строка", "строки", "строк"],
      bottles: ["бутылка воды", "бутылки воды", "бутылок воды"],
      showers: ["душ на 8 минут", "душа на 8 минут", "душей на 8 минут"],
      kettles: ["кипячение чайника", "кипячения чайника", "кипячений чайника"],
      charges: ["зарядка смартфона", "зарядки смартфона", "зарядок смартфона"],
      led: ["час лампочки 10 Вт", "часа лампочки 10 Вт", "часов лампочки 10 Вт"],
      carKm: ["км на бензиновой машине", "км на бензиновой машине", "км на бензиновой машине"],
      trees: ["день работы дерева", "дня работы дерева", "дней работы дерева"]
    },
    en: {
      brand: "What my month cost",
      brandSub: "depletion report · monthly",
      docTitle: "What my month cost",
      back: "← calculator",
      introTitle: "What your month<br><em>really cost</em>",
      introLede: "Export your requests from T3 Code, OpenCode, OpenAI, Anthropic or OpenRouter as CSV — and see how much water, electricity and CO₂ your agents burned this month. The file is parsed in your browser and never uploaded.",
      dropTitle: "Drop a CSV or JSON here",
      dropSub: "or click to pick a file",
      dropNote: "local, no upload · .csv, .json, .jsonl · up to 20 MB",
      demo: "Demo",
      reset: "Reset",
      share: "Copy summary",
      statusIdle: "No file loaded. Start with the demo or your own export.",
      statusDemo: "Demo month · November 2026 · {rows} · {models}",
      statusFile: "{name} · {rows} · {models}",
      statusErr: "Could not parse the file",
      emptyTitle: "Nothing here yet",
      emptyNote: "Hit “Demo” to see a sample month, or drop a CSV with your own logs.",
      stamp: "MONTHLY REPORT",
      headline: "SPENT. PRECIOUS RESOURCES OF PLANET EARTH",
      water: "WATER",
      energy: "ENERGY",
      co2: "CO₂",
      cost: "COST",
      ledGpu: "GPU time",
      ledSilicon: "Silicon wear (area × time)",
      ledServe: "Cost to serve (energy, hardware, people)",
      ledPrice: "Market price at list rates",
      ledReq: "Requests",
      ledTok: "Tokens",
      ledPeriod: "Period",
      ledUnmapped: "Not matched to the catalog",
      equivTitle: "In plain terms",
      tblTitle: "Top models by energy",
      tblCaption: "Models of the month by energy use",
      thModel: "Model",
      thReq: "Requests",
      thTok: "Input / output tokens",
      thEnergy: "kWh",
      thWater: "Water, L",
      thCo2: "CO₂, g",
      thPrice: "Price",
      unmappedTitle: "Models outside the catalog",
      unmappedNote: "These groups were not found in the catalog, so they are priced with the fallback gpt-6.2-astra. Map them to a real model and the numbers are recomputed.",
      notMapped: "unmapped",
      fallbackWord: "fallback",
      manualTag: "manual",
      choose: "— pick a model —",
      remapAria: "Map to model for",
      fineprint: "An estimate from physics and open constants, not a provider invoice. Water, energy and CO₂ use each model's datacenter region; training is excluded. The file stays in your browser.",
      footCalc: "single-prompt calculator",
      footNote: "an estimate, not accounting",
      copied: "Summary copied",
      copyFail: "Copy failed — text logged to console",
      costMarket: "at market list prices",
      costServe: "cost to serve: no list price known",
      noPriceGroups: "groups without a price",
      inShort: "in",
      outShort: "out",
      cachedShort: "cached",
      tokensShort: "tokens",
      reqShort: "requests",
      shareTitle: "My month of AI",
      errEmpty: "The file is empty.",
      errParse: "Could not parse the file. Expected a CSV with a header or a JSON array of records.",
      errNoTokens: "No tokens found — nothing to compute. Check the input_tokens / output_tokens columns.",
      errBig: "The file is larger than 20 MB — split the export by month.",
      errRead: "Could not read the file.",
      unknownModel: "unknown",
      reqForms: ["request", "requests"],
      modelsForms: ["model", "models"],
      rowsForms: ["row", "rows"],
      bottles: ["bottle of water", "bottles of water"],
      showers: ["8-minute shower", "8-minute showers"],
      kettles: ["kettle boil", "kettle boils"],
      charges: ["phone charge", "phone charges"],
      led: ["hour of a 10 W LED", "hours of a 10 W LED"],
      carKm: ["km in a petrol car", "km in a petrol car"],
      trees: ["tree-day of absorption", "tree-days of absorption"]
    }
  };

  function str(key, vars) {
    let s = (S[state.lang] && S[state.lang][key]);
    if (s == null) s = S.ru[key];
    if (s == null) return key;
    if (typeof s !== "string") return s;
    if (vars) {
      Object.keys(vars).forEach(k => {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

  /* ---------------- состояние ---------------- */
  const state = {
    lang: "ru",
    groups: [],
    resolved: [],
    totals: null,
    remap: {},
    meta: null,
    errKey: null,
    status: { key: "statusIdle", vars: null }
  };

  /* ---------------- утилиты ---------------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  function nf(min, max) {
    return new Intl.NumberFormat(state.lang === "ru" ? "ru-RU" : "en-US", {
      minimumFractionDigits: min || 0,
      maximumFractionDigits: max == null ? 2 : max
    });
  }
  function fmt(x, max) {
    if (!isFinite(x)) return "—";
    if (x === 0) return "0";
    return nf(0, max == null ? 2 : max).format(x);
  }
  function fmtSmart(x) {
    if (!isFinite(x)) return "—";
    const a = Math.abs(x);
    if (a === 0) return "0";
    if (a >= 1000) return fmt(x, 0);
    if (a >= 100) return fmt(x, 1);
    if (a >= 1) return fmt(x, 2);
    if (a >= 0.01) return fmt(x, 3);
    if (a >= 0.0001) return fmt(x, 5);
    return x.toExponential(2).replace("e", "×10^");
  }
  function fmtMoney(x) {
    if (x == null || !isFinite(x)) return "—";
    const a = Math.abs(x);
    let max = 2;
    if (a >= 1000) max = 0;
    else if (a >= 1) max = 2;
    else if (a >= 0.01) max = 3;
    else max = 5;
    return "$" + fmt(x, max);
  }
  function fmtCompact(x) {
    const a = Math.abs(x);
    const ru = state.lang === "ru";
    if (a >= 1e9) return nf(0, 2).format(x / 1e9) + (ru ? " млрд" : "B");
    if (a >= 1e6) return nf(0, 2).format(x / 1e6) + (ru ? " млн" : "M");
    if (a >= 1e3) return nf(0, 1).format(x / 1e3) + (ru ? " тыс." : "K");
    return nf(0, 0).format(x);
  }
  function pluralForms(n, forms) {
    const ab = Math.abs(n);
    if (state.lang === "en") return ab === 1 ? forms[0] : (forms[1] || forms[0]);
    const a = Math.round(ab) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b === 1) return forms[0];
    if (b >= 2 && b <= 4) return forms[1];
    return forms[2];
  }
  function count(n, forms) {
    return fmt(n, 0) + " " + pluralForms(n, forms);
  }

  const WATER_UNITS = [
    { v: 1e-3, ru: "мл", en: "mL" }, { v: 1, ru: "л", en: "L" }, { v: 1e3, ru: "м³", en: "m³" }
  ];
  const ENERGY_UNITS = [
    { v: 1e-3, ru: "мВт·ч", en: "mWh" }, { v: 1, ru: "Вт·ч", en: "Wh" },
    { v: 1e3, ru: "кВт·ч", en: "kWh" }, { v: 1e6, ru: "МВт·ч", en: "MWh" }
  ];
  const CO2_UNITS = [
    { v: 1e-3, ru: "г", en: "g" }, { v: 1, ru: "кг", en: "kg" }, { v: 1e3, ru: "т", en: "t" }
  ];
  function pickUnit(x, list) {
    let u = list[0];
    for (const c of list) if (Math.abs(x) >= c.v) u = c;
    return { v: x / u.v, label: state.lang === "ru" ? u.ru : u.en };
  }
  function gpuText(sec) {
    const ru = state.lang === "ru";
    if (sec < 1) return fmtSmart(sec * 1000) + (ru ? " мс" : " ms");
    if (sec < 120) return fmtSmart(sec) + (ru ? " с" : " s");
    if (sec < 7200) return fmtSmart(sec / 60) + (ru ? " мин" : " min");
    return fmtSmart(sec / 3600) + (ru ? " ч" : " h");
  }
  function siliconText(mm2s) {
    const mm2h = mm2s / 3600;
    if (mm2h < 1) return fmtSmart(mm2s) + " мм²·с";
    if (mm2h < 1e6) return fmtSmart(mm2h) + " мм²·ч";
    return fmtSmart(mm2h / 1e6) + " м²·ч";
  }
  function periodText() {
    const a = state.meta && state.meta.dateMin;
    const b = state.meta && state.meta.dateMax;
    if (!a || !b) return "";
    const f = new Intl.DateTimeFormat(state.lang === "ru" ? "ru-RU" : "en-US", {
      day: "numeric", month: "short", year: "numeric"
    });
    return a.toDateString() === b.toDateString() ? f.format(a) : f.format(a) + " — " + f.format(b);
  }

  /* ---------------- имена моделей ---------------- */
  function norm(s) {
    let x = String(s == null ? "" : s).trim().toLowerCase();
    x = x.replace(/^["']|["']$/g, "");
    x = x.replace(/[_\s]+/g, "-");
    x = x.replace(/^.*\//, "");
    x = x.replace(/@[^@]*$/, "");
    x = x.replace(/:(free|beta|alpha|preview|latest|nitro)$/, "");
    x = x.replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "");
    return x;
  }

  const IDX = (function () {
    const byId = new Map();
    const byName = new Map();
    (window.MODELS || []).forEach(m => {
      const id = norm(m.id);
      if (!byId.has(id)) byId.set(id, m);
      const nm = norm(m.name);
      if (nm && !byName.has(nm)) byName.set(nm, m);
    });
    return { byId: byId, byName: byName };
  })();

  function modelById(id) {
    return (window.MODELS || []).find(m => m.id === id) ||
      (window.MODELS || []).find(m => m.id === FALLBACK_ID);
  }

  function matchModel(raw) {
    const k = norm(raw);
    const fb = modelById(FALLBACK_ID);
    if (!k || k === "unknown" || k === "неизвестно") return { model: fb, how: "fallback" };
    if (IDX.byId.has(k)) return { model: IDX.byId.get(k), how: "id" };
    if (IDX.byName.has(k)) return { model: IDX.byName.get(k), how: "name" };

    let best = null;
    const models = window.MODELS || [];
    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      const cands = [norm(m.id), norm(m.name)];
      for (let ci = 0; ci < cands.length; ci++) {
        const c = cands[ci];
        if (c.length < 4) continue;
        if (k.includes(c) || (k.length >= 4 && c.includes(k))) {
          const score = Math.abs(c.length - k.length) + (ci === 1 ? 0.5 : 0);
          if (!best || score < best.score) best = { model: m, score: score, how: "fuzzy" };
        }
      }
    }
    return best ? { model: best.model, how: "fuzzy" } : { model: fb, how: "fallback" };
  }

  /* ---------------- парсинг ---------------- */
  const ALIASES = {
    model: ["model", "model_name", "model_id"],
    input: ["input_tokens", "prompt_tokens", "tokens_in", "input"],
    output: ["output_tokens", "completion_tokens", "tokens_out", "output"],
    cached: ["cached_tokens", "cache_read_input_tokens", "cached", "prompt_cache_hit_tokens"],
    requests: ["requests", "count", "calls", "n"],
    date: ["date", "timestamp", "day"]
  };
  const ROLE_OF = (function () {
    const map = {};
    Object.keys(ALIASES).forEach(role => ALIASES[role].forEach(a => { map[a] = role; }));
    return map;
  })();

  function fieldNorm(k) {
    return String(k == null ? "" : k)
      .trim().toLowerCase()
      .replace(/^["']|["']$/g, "")
      .replace(/[\s\-]+/g, "_")
      .split(".").pop()
      .replace(/^usage_/, "");
  }
  function roleOf(key) {
    const n = fieldNorm(key);
    return ROLE_OF[n] || null;
  }

  function parseNum(v) {
    if (v == null) return 0;
    if (typeof v === "number") return isFinite(v) ? v : 0;
    let s = String(v).trim().replace(/["'$\s\u00a0\u202f]/g, "");
    if (!s) return 0;
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
    else if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
    else if (s.indexOf(",") >= 0 && s.indexOf(".") < 0) s = s.replace(",", ".");
    const n = parseFloat(s);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function parseDate(v) {
    if (v == null || v === "") return null;
    if (v instanceof Date) return isNaN(v) ? null : v;
    if (typeof v === "number") {
      const d = new Date(v > 1e12 ? v : v * 1000);
      return isNaN(d) ? null : d;
    }
    const s = String(v).trim();
    if (!s) return null;
    if (/^\d{10}$/.test(s)) return new Date(+s * 1000);
    if (/^\d{13}$/.test(s)) return new Date(+s);
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    const d = new Date(s);
    return isNaN(d) ? null : d;
  }
  function looksDate(s) {
    return /^\d{4}-\d{2}-\d{2}/.test(s) || /^\d{1,2}\.\d{1,2}\.\d{4}$/.test(s);
  }
  function looksNum(s) {
    return /^-?[\d\s.,]+$/.test(s) && /\d/.test(s);
  }

  function detectDelim(lines) {
    const sample = lines.slice(0, 3).join("\n");
    const c = (sample.match(/,/g) || []).length;
    const s = (sample.match(/;/g) || []).length;
    const t = (sample.match(/\t/g) || []).length;
    if (s > c && s >= t) return ";";
    if (t > c && t > s) return "\t";
    return ",";
  }

  function splitLine(line, d) {
    const out = [];
    let cur = "";
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === '"') {
          if (line[i + 1] === '"') { cur += '"'; i++; } else q = false;
        } else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === d) { out.push(cur); cur = ""; }
      else cur += ch;
    }
    out.push(cur);
    return out;
  }

  function mapHeader(cells) {
    const roles = {};
    let count = 0;
    cells.forEach((cell, i) => {
      const role = roleOf(cell);
      if (role && roles[role] === undefined) { roles[role] = i; count++; }
    });
    return { roles: roles, count: count };
  }

  function guessRoles(cells) {
    const roles = {};
    cells.forEach((cell, i) => {
      const s = String(cell == null ? "" : cell).trim();
      if (!s) return;
      if (roles.model === undefined && !looksNum(s) && !looksDate(s)) { roles.model = i; return; }
      if (roles.date === undefined && looksDate(s)) { roles.date = i; return; }
      if (looksNum(s)) {
        if (roles.input === undefined) roles.input = i;
        else if (roles.output === undefined) roles.output = i;
        else if (roles.cached === undefined) roles.cached = i;
      }
    });
    return roles;
  }

  function cellsToRecord(cells, roles) {
    const val = role => (roles[role] == null ? undefined : cells[roles[role]]);
    const input = parseNum(val("input"));
    const output = parseNum(val("output"));
    const cached = parseNum(val("cached"));
    if (!input && !output) return null;
    const reqRaw = val("requests");
    return {
      model: roles.model == null ? "" : String(val("model") == null ? "" : val("model")).trim(),
      input: input,
      output: output,
      cached: cached,
      requests: reqRaw === undefined ? null : parseNum(reqRaw),
      date: parseDate(val("date"))
    };
  }

  function tryParseCSV(lines, d) {
    const rows = lines.map(l => splitLine(l, d));
    let headerIdx = -1;
    let roles = null;
    const lim = Math.min(rows.length, 8);
    for (let i = 0; i < lim; i++) {
      const h = mapHeader(rows[i]);
      if (h.count > 0) { headerIdx = i; roles = h.roles; break; }
    }
    const data = headerIdx >= 0 ? rows.slice(headerIdx + 1) : rows;
    if (!roles) roles = guessRoles(rows[0] || []);
    if (roles.input === undefined && roles.output === undefined) throw new Error("no-columns");
    return data.map(cells => cellsToRecord(cells, roles)).filter(Boolean);
  }

  function parseCSVRecords(text) {
    const lines = text.split(/\r?\n/).filter(l => l.trim() !== "");
    if (!lines.length) throw new Error("empty");
    const order = [];
    [detectDelim(lines), ",", ";", "\t"].forEach(d => { if (order.indexOf(d) < 0) order.push(d); });
    let lastErr = null;
    for (const d of order) {
      try {
        const recs = tryParseCSV(lines, d);
        if (recs.length) return recs;
      } catch (e) { lastErr = e; }
    }
    if (lastErr) throw lastErr;
    return [];
  }

  function objToRecord(obj) {
    const flat = {};
    const put = o => {
      if (!o || typeof o !== "object") return;
      Object.keys(o).forEach(k => {
        const role = roleOf(k);
        if (role && flat[role] === undefined) flat[role] = o[k];
      });
    };
    put(obj);
    put(obj.usage);
    put(obj.usage_metadata);
    put(obj.usageMetadata);
    if (!flat.model && obj.model_name) flat.model = obj.model_name;
    const input = parseNum(flat.input);
    const output = parseNum(flat.output);
    if (!input && !output) return null;
    return {
      model: flat.model == null ? "" : String(flat.model).trim(),
      input: input,
      output: output,
      cached: parseNum(flat.cached),
      requests: flat.requests === undefined ? null : parseNum(flat.requests),
      date: parseDate(flat.date)
    };
  }

  function parseJSONRecords(text) {
    let arr = null;
    try {
      const obj = JSON.parse(text);
      if (Array.isArray(obj)) arr = obj;
      else if (obj && Array.isArray(obj.data)) arr = obj.data;
      else if (obj && Array.isArray(obj.records)) arr = obj.records;
      else if (obj && Array.isArray(obj.logs)) arr = obj.logs;
      else arr = [obj];
    } catch (e) {
      arr = text.split(/\r?\n/).filter(l => l.trim() !== "").map(l => JSON.parse(l));
    }
    return arr.filter(o => o && typeof o === "object").map(objToRecord).filter(Boolean);
  }

  /* ---------------- загрузка и агрегация ---------------- */
  function ingestText(text, name) {
    const t = String(text == null ? "" : text).replace(/^\uFEFF/, "").trim();
    if (!t) return fail("errEmpty");
    const ext = (String(name || "").split(".").pop() || "").toLowerCase();
    let recs = null;
    try {
      if (ext === "json" || ext === "jsonl" || /^[\[{]/.test(t)) recs = parseJSONRecords(t);
      else recs = parseCSVRecords(t);
    } catch (e) {
      try { recs = parseCSVRecords(t); } catch (e2) { return fail("errParse"); }
    }
    if (!recs || !recs.length) return fail("errNoTokens");
    loadRecords(recs, { name: name || "", demo: false });
  }

  function loadRecords(records, info) {
    const groups = new Map();
    let min = null;
    let max = null;
    let rows = 0;
    let anyTokens = false;

    records.forEach(rec => {
      const inp = Math.max(0, rec.input || 0);
      const out = Math.max(0, rec.output || 0);
      if (!inp && !out) return;
      anyTokens = true;
      rows++;
      const label = rec.model == null || String(rec.model).trim() === ""
        ? str("unknownModel")
        : String(rec.model).trim();
      const key = norm(label) || "unknown";
      let g = groups.get(key);
      if (!g) {
        g = { key: key, label: label, input: 0, output: 0, cached: 0, requests: 0 };
        groups.set(key, g);
      }
      g.input += inp;
      g.output += out;
      g.cached += Math.min(Math.max(0, rec.cached || 0), inp);
      g.requests += rec.requests != null && rec.requests > 0 ? Math.round(rec.requests) : 1;
      const d = rec.date instanceof Date && !isNaN(rec.date) ? rec.date : null;
      if (d) {
        if (!min || d < min) min = d;
        if (!max || d > max) max = d;
      }
    });

    if (!anyTokens) return fail("errNoTokens");

    state.groups = Array.from(groups.values()).sort(
      (a, b) => (b.input + b.output) - (a.input + a.output)
    );
    state.remap = {};
    state.meta = {
      name: info.name,
      demo: !!info.demo,
      rows: rows,
      models: state.groups.length,
      dateMin: min,
      dateMax: max
    };
    state.errKey = null;
    renderErr();
    empty.hidden = true;

    if (info.demo) {
      setStatus("statusDemo", { rows: rows, models: state.groups.length });
    } else {
      setStatus("statusFile", {
        name: info.name || "CSV",
        rows: rows,
        models: state.groups.length
      });
    }

    recompute();
  }

  /* ---------------- расчёт ---------------- */
  function resolveGroup(g) {
    const manual = state.remap[g.key];
    let m;
    let how;
    if (manual) {
      m = modelById(manual);
      how = "manual";
    } else {
      const r = matchModel(g.label);
      m = r.model;
      how = r.how;
    }
    const region = window.REGIONS[m.host] || window.REGIONS["us-va"];
    const media = m.cat === "image" || m.cat === "video" || m.cat === "audio";
    const opts = media
      ? { tokens: null, units: Math.max(1, g.requests), includeTrain: false, includeChain: true }
      : {
          tokens: { input: g.input, output: g.output, cached: g.cached },
          units: 0, includeTrain: false, includeChain: true
        };
    const res = window.Calc.run(m, region, opts);
    return { group: g, model: m, how: how, res: res, unmapped: how === "fallback" };
  }

  function recompute() {
    const resolved = state.groups.map(resolveGroup);
    const t = {
      waterL: 0, energyWh: 0, co2Kg: 0, gpuSec: 0, silicon: 0,
      costServe: 0, price: 0, priceKnown: 0, priceMissing: 0,
      input: 0, output: 0, cached: 0, requests: 0
    };
    resolved.forEach(r => {
      const res = r.res;
      t.waterL += res.waterL;
      t.energyWh += res.energyWh;
      t.co2Kg += res.co2Kg;
      t.gpuSec += res.gpuSec;
      t.silicon += res.siliconMm2s;
      t.costServe += res.money.total;
      if (res.money.price != null) {
        t.price += res.money.price;
        t.priceKnown++;
      } else {
        t.priceMissing++;
      }
      t.input += r.group.input;
      t.output += r.group.output;
      t.cached += r.group.cached;
      t.requests += r.group.requests;
    });
    state.resolved = resolved;
    state.totals = t;
    renderReport();
  }

  /* ---------------- отрисовка отчёта ---------------- */
  function renderReport() {
    const t = state.totals;
    if (!t) {
      report.hidden = true;
      topModels.hidden = true;
      unmappedWrap.hidden = true;
      return;
    }
    report.hidden = false;
    topModels.hidden = false;
    empty.hidden = true;

    const period = periodText();
    const models = state.resolved.length;
    const metaParts = [
      count(t.requests, str("reqForms")),
      count(models, str("modelsForms"))
    ];
    if (period) metaParts.push(period);
    repMeta.textContent = metaParts.join(" · ");

    const w = pickUnit(t.waterL, WATER_UNITS);
    const e = pickUnit(t.energyWh, ENERGY_UNITS);
    const c = pickUnit(t.co2Kg, CO2_UNITS);
    $("#vWater").textContent = fmtSmart(w.v);
    $("#uWater").textContent = w.label;
    $("#vEnergy").textContent = fmtSmart(e.v);
    $("#uEnergy").textContent = e.label;
    $("#vCo2").textContent = fmtSmart(c.v);
    $("#uCo2").textContent = c.label;
    $("#vCost").textContent = fmtMoney(t.priceKnown ? t.price : t.costServe);
    $("#uCost").textContent = "";

    $("#sWater").textContent = count(t.waterL / 0.5, str("bottles"));
    $("#sEnergy").textContent = count(t.energyWh / 120, str("kettles"));
    $("#sCo2").textContent = count(t.co2Kg / 0.17, str("carKm"));
    $("#sCost").textContent = t.priceKnown
      ? str("costMarket") + (t.priceMissing ? " · " + fmt(t.priceMissing, 0) + " " + str("noPriceGroups") : "")
      : str("costServe");

    $("#vGpu").textContent = gpuText(t.gpuSec);
    $("#vSilicon").textContent = siliconText(t.silicon);
    $("#vServe").textContent = fmtMoney(t.costServe);
    $("#vPrice").textContent = t.priceKnown ? fmtMoney(t.price) : "—";
    $("#vReq").textContent = fmt(t.requests, 0);
    $("#vTok").textContent = fmtCompact(t.input) + " " + str("inShort") +
      " · " + fmtCompact(t.output) + " " + str("outShort") +
      (t.cached ? " · " + fmtCompact(t.cached) + " " + str("cachedShort") : "");

    const rowPeriod = $("#rowPeriod");
    rowPeriod.hidden = !period;
    if (period) $("#vPeriod").textContent = period;

    const fallbackN = state.resolved.filter(r => r.how === "fallback").length;
    const rowUnmapped = $("#rowUnmapped");
    rowUnmapped.hidden = fallbackN === 0;
    const vUnmapped = $("#vUnmapped");
    vUnmapped.textContent = fmt(fallbackN, 0) + " / " + fmt(models, 0);
    vUnmapped.classList.toggle("bad", fallbackN > 0);

    renderEquivs(t);
    renderTable();
    renderUnmapped();
  }

  function renderEquivs(t) {
    const ul = $("#equivList");
    ul.innerHTML = "";
    const items = [
      { v: t.waterL / 0.5, forms: str("bottles") },
      { v: t.waterL / 60, forms: str("showers") },
      { v: t.energyWh / 120, forms: str("kettles") },
      { v: t.energyWh / 12, forms: str("charges") },
      { v: t.energyWh / 10, forms: str("led") },
      { v: t.co2Kg / 0.17, forms: str("carKm") },
      { v: t.co2Kg / 0.0575, forms: str("trees") }
    ];
    items.forEach(it => {
      const n = it.v >= 10 ? Math.round(it.v) : Math.round(it.v * 10) / 10;
      const li = document.createElement("li");
      const b = document.createElement("b");
      b.textContent = fmt(n, n >= 10 ? 0 : 1);
      const span = document.createElement("span");
      span.textContent = pluralForms(n, it.forms);
      li.appendChild(b);
      li.appendChild(span);
      ul.appendChild(li);
    });
  }

  function renderTable() {
    const rows = state.resolved.slice()
      .sort((a, b) => b.res.energyWh - a.res.energyWh)
      .slice(0, MAX_ROWS);
    modelRows.innerHTML = rows.map(r => {
      const m = r.model;
      const g = r.group;
      const res = r.res;
      const unmapped = r.how === "fallback";
      const tag = unmapped ? '<span class="tag">' + esc(str("notMapped")) + "</span>" : "";
      const name = unmapped ? g.label : m.name;
      const sub = unmapped ? (esc(m.name) + " · " + esc(str("fallbackWord"))) : esc(m.vendor || "—");
      return "<tr>" +
        "<td><span class=\"m-name\">" + esc(name) + "</span>" +
        "<span class=\"m-sub\">" + sub + tag + "</span></td>" +
        "<td class=\"num\">" + fmt(g.requests, 0) + "</td>" +
        "<td class=\"num\">" + fmtCompact(g.input) + " / " + fmtCompact(g.output) + "</td>" +
        "<td class=\"num\">" + fmtSmart(res.energyWh / 1000) + "</td>" +
        "<td class=\"num\">" + fmt(res.waterL, 1) + "</td>" +
        "<td class=\"num\">" + fmt(res.co2Kg * 1000, 0) + "</td>" +
        "<td class=\"num\">" + (res.money.price != null ? fmtMoney(res.money.price) : '<span class="dim">—</span>') + "</td>" +
        "</tr>";
    }).join("");
  }

  let optionsCache = null;
  function modelOptions() {
    if (optionsCache) return optionsCache;
    const byVendor = new Map();
    (window.MODELS || []).forEach(m => {
      const v = m.vendor || "—";
      if (!byVendor.has(v)) byVendor.set(v, []);
      byVendor.get(v).push(m);
    });
    const vendors = Array.from(byVendor.keys()).sort((a, b) => a.localeCompare(b));
    let h = '<option value="">' + esc(str("choose")) + "</option>";
    vendors.forEach(v => {
      h += '<optgroup label="' + esc(v) + '">';
      byVendor.get(v).slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(m => {
        h += '<option value="' + esc(m.id) + '">' + esc(m.name) + "</option>";
      });
      h += "</optgroup>";
    });
    optionsCache = h;
    return h;
  }

  function renderUnmapped() {
    const list = state.resolved.filter(r => r.how === "fallback" || state.remap[r.group.key]);
    if (!list.length) {
      unmappedWrap.hidden = true;
      return;
    }
    unmappedWrap.hidden = false;
    const opts = modelOptions();
    unmappedList.innerHTML = list.map(r => {
      const key = r.group.key;
      const manual = !!state.remap[key];
      return '<div class="uremap">' +
        '<div class="uremap-info">' +
          "<b>" + esc(r.group.label) + (manual ? '<span class="tag">' + esc(str("manualTag")) + "</span>" : "") + "</b>" +
          "<span>" + fmtCompact(r.group.input + r.group.output) + " " + esc(str("tokensShort")) +
            " · " + fmt(r.group.requests, 0) + " " + esc(str("reqShort")) + "</span>" +
        "</div>" +
        '<div class="select-wrap">' +
          '<select data-key="' + esc(key) + '" aria-label="' + esc(str("remapAria") + " " + r.group.label) + '">' + opts + "</select>" +
          '<svg class="sel-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>' +
        "</div>" +
      "</div>";
    }).join("");
    $$("#unmappedList select").forEach(sel => {
      sel.value = state.remap[sel.dataset.key] || "";
    });
  }

  /* ---------------- статус, ошибки, язык ---------------- */
  function setStatus(key, vars) {
    state.status = { key: key, vars: vars || null };
    renderStatus();
  }
  function renderStatus() {
    const el = $("#status");
    const vars = {};
    if (state.status.vars) {
      Object.keys(state.status.vars).forEach(k => {
        const v = state.status.vars[k];
        if (k === "rows") vars[k] = count(v, str("rowsForms"));
        else if (k === "models") vars[k] = count(v, str("modelsForms"));
        else vars[k] = v;
      });
    }
    el.textContent = str(state.status.key, vars);
    el.classList.toggle("bad", state.status.key === "statusErr");
  }
  function renderErr() {
    const el = $("#err");
    if (state.errKey) {
      el.textContent = str(state.errKey);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  }
  function fail(key) {
    state.groups = [];
    state.resolved = [];
    state.totals = null;
    state.remap = {};
    state.meta = null;
    state.errKey = key;
    renderErr();
    report.hidden = true;
    topModels.hidden = true;
    unmappedWrap.hidden = true;
    empty.hidden = true;
    setStatus("statusErr");
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-u]").forEach(el => { el.textContent = str(el.dataset.u); });
    $$("[data-u-html]").forEach(el => { el.innerHTML = str(el.dataset.uHtml); });
    $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === state.lang));
    document.title = str("docTitle");
    optionsCache = null;
    renderStatus();
    renderErr();
    if (state.totals) renderReport();
  }

  function loadLang() {
    try {
      const o = JSON.parse(localStorage.getItem(LS) || "{}");
      if (o && (o.lang === "ru" || o.lang === "en")) return o.lang;
    } catch (e) { /* ignore */ }
    return "ru";
  }
  function setLang(l) {
    state.lang = l;
    try { localStorage.setItem(LS, JSON.stringify({ lang: l })); } catch (e) { /* ignore */ }
    applyLang();
  }

  /* ---------------- файлы ---------------- */
  function readFile(file) {
    if (!file) return;
    if (file.size > MAX_BYTES) return fail("errBig");
    let reader;
    try {
      reader = new FileReader();
    } catch (e) {
      return fail("errRead");
    }
    reader.onload = () => ingestText(String(reader.result || ""), file.name);
    reader.onerror = () => fail("errRead");
    reader.readAsText(file);
  }

  function resetAll() {
    state.groups = [];
    state.resolved = [];
    state.totals = null;
    state.remap = {};
    state.meta = null;
    state.errKey = null;
    const input = $("#fileInput");
    if (input) input.value = "";
    renderErr();
    report.hidden = true;
    topModels.hidden = true;
    unmappedWrap.hidden = true;
    empty.hidden = false;
    setStatus("statusIdle");
  }

  function runDemo() {
    state.remap = {};
    loadRecords(DEMO.map(r => ({
      model: r.model, input: r.input, output: r.output,
      cached: r.cached, requests: r.requests, date: parseDate(r.date)
    })), { name: "demo", demo: true });
  }

  /* ---------------- сводка ---------------- */
  function pageUrl() {
    if (/^https?:/i.test(location.protocol)) {
      return location.href.split("#")[0].split("?")[0];
    }
    return "https://zhukovin.ru/real-ai-cost/usage.html";
  }

  function summaryText() {
    const t = state.totals;
    const period = periodText();
    const w = pickUnit(t.waterL, WATER_UNITS);
    const e = pickUnit(t.energyWh, ENERGY_UNITS);
    const c = pickUnit(t.co2Kg, CO2_UNITS);
    const lines = [
      str("shareTitle") + (period ? " · " + period : ""),
      str("water") + ": " + fmtSmart(w.v) + " " + w.label,
      str("energy") + ": " + fmtSmart(e.v) + " " + e.label,
      str("co2") + ": " + fmtSmart(c.v) + " " + c.label,
      str("cost") + ": " + fmtMoney(t.priceKnown ? t.price : t.costServe),
      fmt(t.requests, 0) + " " + pluralForms(t.requests, str("reqForms")) +
        " · " + fmtCompact(t.input) + " → " + fmtCompact(t.output) + " " + str("tokensShort"),
      pageUrl()
    ];
    return lines.join("\n");
  }

  function copyText(text) {
    const fallback = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true, fallback);
    }
    return Promise.resolve(fallback());
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ---------------- демо-данные ---------------- */
  const DEMO = [
    { model: "gpt-6.2-astra", date: "2026-11-02", input: 900000, output: 90000, cached: 600000, requests: 120 },
    { model: "gpt-6.2-astra", date: "2026-11-05", input: 1100000, output: 110000, cached: 750000, requests: 150 },
    { model: "gpt-6.2-astra", date: "2026-11-09", input: 1200000, output: 120000, cached: 800000, requests: 160 },
    { model: "gpt-6.2-astra", date: "2026-11-14", input: 1000000, output: 100000, cached: 650000, requests: 140 },
    { model: "gpt-6.2-astra", date: "2026-11-21", input: 950000, output: 95000, cached: 650000, requests: 130 },
    { model: "gpt-6.2-astra", date: "2026-11-27", input: 850000, output: 85000, cached: 550000, requests: 115 },
    { model: "claude-opus-5-5", date: "2026-11-03", input: 800000, output: 80000, cached: 550000, requests: 90 },
    { model: "claude-opus-5-5", date: "2026-11-07", input: 900000, output: 90000, cached: 600000, requests: 100 },
    { model: "claude-opus-5-5", date: "2026-11-12", input: 850000, output: 85000, cached: 550000, requests: 95 },
    { model: "claude-opus-5-5", date: "2026-11-18", input: 800000, output: 80000, cached: 550000, requests: 90 },
    { model: "claude-opus-5-5", date: "2026-11-25", input: 850000, output: 85000, cached: 550000, requests: 95 },
    { model: "claude-sonnet-5", date: "2026-11-04", input: 600000, output: 60000, cached: 400000, requests: 210 },
    { model: "claude-sonnet-5", date: "2026-11-10", input: 600000, output: 60000, cached: 400000, requests: 205 },
    { model: "claude-sonnet-5", date: "2026-11-16", input: 600000, output: 60000, cached: 400000, requests: 200 },
    { model: "claude-sonnet-5", date: "2026-11-22", input: 600000, output: 60000, cached: 400000, requests: 195 },
    { model: "claude-sonnet-5", date: "2026-11-28", input: 600000, output: 60000, cached: 400000, requests: 190 },
    { model: "gpt-6.1-terra", date: "2026-11-06", input: 600000, output: 60000, cached: 400000, requests: 180 },
    { model: "gpt-6.1-terra", date: "2026-11-13", input: 600000, output: 60000, cached: 400000, requests: 175 },
    { model: "gpt-6.1-terra", date: "2026-11-20", input: 600000, output: 60000, cached: 400000, requests: 170 },
    { model: "gpt-6.1-terra", date: "2026-11-26", input: 600000, output: 60000, cached: 400000, requests: 165 },
    { model: "deepseek-v4.1-flash", date: "2026-11-08", input: 500000, output: 50000, cached: 325000, requests: 320 },
    { model: "deepseek-v4.1-flash", date: "2026-11-15", input: 500000, output: 50000, cached: 325000, requests: 310 },
    { model: "deepseek-v4.1-flash", date: "2026-11-23", input: 500000, output: 50000, cached: 325000, requests: 300 },
    { model: "deepseek-v4.1-flash", date: "2026-11-29", input: 500000, output: 50000, cached: 325000, requests: 290 },
    { model: "llama-4.5-405b", date: "2026-11-11", input: 400000, output: 40000, cached: 250000, requests: 60 },
    { model: "llama-4.5-405b", date: "2026-11-24", input: 400000, output: 40000, cached: 250000, requests: 55 },
    { model: "gpt-6-luna", date: "2026-11-17", input: 600000, output: 60000, cached: 400000, requests: 260 },
    { model: "gpt-6-luna", date: "2026-11-30", input: 600000, output: 60000, cached: 400000, requests: 255 },
    { model: "gpt-5.4-mini", date: "2026-11-19", input: 400000, output: 40000, cached: 300000, requests: 340 },
    { model: "gpt-7-preview", date: "2026-11-30", input: 300000, output: 30000, cached: 200000, requests: 40 }
  ];

  /* ---------------- события ---------------- */
  function wire() {
    $$(".lang button").forEach(b => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    const drop = $("#drop");
    const input = $("#fileInput");
    let dragDepth = 0;

    drop.addEventListener("click", () => input.click());
    drop.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        input.click();
      }
    });

    drop.addEventListener("dragenter", e => {
      e.preventDefault();
      dragDepth++;
      drop.classList.add("over");
    });
    drop.addEventListener("dragover", e => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
      drop.classList.add("over");
    });
    drop.addEventListener("dragleave", () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (!dragDepth) drop.classList.remove("over");
    });
    drop.addEventListener("drop", e => {
      e.preventDefault();
      dragDepth = 0;
      drop.classList.remove("over");
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) readFile(files[0]);
    });

    input.addEventListener("change", () => {
      if (input.files && input.files.length) readFile(input.files[0]);
    });

    ["dragover", "drop"].forEach(evt => {
      window.addEventListener(evt, e => {
        if (!drop.contains(e.target)) e.preventDefault();
      });
    });

    $("#demoBtn").addEventListener("click", runDemo);
    $("#resetBtn").addEventListener("click", resetAll);

    $("#shareBtn").addEventListener("click", () => {
      if (!state.totals) return;
      const text = summaryText();
      copyText(text).then(ok => {
        if (ok) toast(str("copied"));
        else {
          try { console.log(text); } catch (e) { /* ignore */ }
          toast(str("copyFail"));
        }
      });
    });

    $("#unmappedList").addEventListener("change", e => {
      const sel = e.target && e.target.closest ? e.target.closest("select[data-key]") : null;
      if (!sel) return;
      const key = sel.dataset.key;
      if (sel.value) state.remap[key] = sel.value;
      else delete state.remap[key];
      recompute();
    });
  }

  /* ---------------- старт ---------------- */
  const empty = $("#empty");
  const err = $("#err");
  const report = $("#report");
  const topModels = $("#topModels");
  const unmappedWrap = $("#unmappedWrap");
  const unmappedList = $("#unmappedList");
  const modelRows = $("#modelRows");
  const repMeta = $("#repMeta");

  const params = new URLSearchParams(location.search);
  const qLang = params.get("lang");
  state.lang = qLang === "en" || qLang === "ru" ? qLang : loadLang();
  applyLang();
  wire();

  if (params.get("demo") === "1") runDemo();
  else if (params.get("csv")) ingestText(params.get("csv"), "query.csv");

  /* доступ для проверок и отладки из консоли */
  window.Usage = {
    parseCSV: parseCSVRecords,
    parseJSON: parseJSONRecords,
    matchModel: matchModel,
    norm: norm,
    demo: DEMO
  };
})();
