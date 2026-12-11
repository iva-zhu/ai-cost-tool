/* UI, ввод, отчёт */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const state = {
    lang: "ru",
    modelId: "gpt-6.2-astra",
    region: "auto",
    tokens: { input: 800, output: 400, cached: 0 },
    units: 1,
    includeTrain: true,
    includeChain: true,
    human: true,
    mult: 1,
    catFilter: "all"
  };

  const STORE = "aicos.v1";
  const DECADES_IN = 4e6, DECADES_OUT = 2e6, DECADES_CACHE = 4e6;

  /* ---------------- helpers ---------------- */
  const nf = (lang, min, max) => new Intl.NumberFormat(lang === "ru" ? "ru-RU" : "en-US", {
    minimumFractionDigits: min || 0, maximumFractionDigits: max == null ? 2 : max
  });

  function fmt(x, max) {
    if (!isFinite(x)) return "—";
    if (x === 0) return "0";
    return nf(state.lang, 0, max == null ? 2 : max).format(x);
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
    if (x == null) return "—";
    const a = Math.abs(x);
    const ru = state.lang === "ru";
    if (a >= 1e6) return "$" + nf(state.lang, 0, 2).format(x / 1e6) + (ru ? " млн" : "M");
    if (a >= 1e5) return "$" + nf(state.lang, 0, 1).format(x / 1e3) + (ru ? " тыс." : "K");
    const d = a >= 100 ? 0 : a >= 1 ? 2 : a >= 0.01 ? 3 : 5;
    return "$" + nf(state.lang, d, d).format(x);
  }

  function pickUnit(x, units) {
    // units: [{v:1,label:"l"},{v:0.001,label:"ml"},{v:1000,label:"m³"}] от малого к большому
    let chosen = units[0];
    for (const u of units) if (Math.abs(x) >= u.v) chosen = u;
    return { v: x / chosen.v, label: chosen.label };
  }

  function t(key) { return (I18N[state.lang] || I18N.ru)[key]; }

  function model(id) { return MODELS.find(m => m.id === id) || MODELS[0]; }

  function regionOf(m) {
    const id = state.region === "auto" ? (m.host || "us-va") : state.region;
    return REGIONS[id] || REGIONS["us-va"];
  }

  /* ---------------- state persistence ---------------- */
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({
      lang: state.lang, modelId: state.modelId, region: state.region,
      tokens: state.tokens, units: state.units,
      includeTrain: state.includeTrain, includeChain: state.includeChain, mult: state.mult, human: state.human
    })); } catch (e) {}
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return;
      const s = JSON.parse(raw);
      if (s.lang === "en" || s.lang === "ru") state.lang = s.lang;
      if (s.modelId && MODELS.some(m => m.id === s.modelId)) state.modelId = s.modelId;
      if (s.region) state.region = s.region;
      if (s.tokens) Object.assign(state.tokens, s.tokens);
      if (s.units) state.units = s.units;
      if (typeof s.includeTrain === "boolean") state.includeTrain = s.includeTrain;
      if (typeof s.includeChain === "boolean") state.includeChain = s.includeChain;
      if (typeof s.mult === "number" && s.mult >= 1) state.mult = s.mult;
      if (typeof s.human === "boolean") state.human = s.human;
    } catch (e) {}
  }

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $("#modelSearch").placeholder = t("searchPh");
    $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === state.lang));
    renderPresets();
    renderScale();
    renderModelButton();
    renderCategories();
    renderModelList();
    renderRegionMeta();
    renderMethod();
    render();
  }

  /* ---------------- model button ---------------- */
  function paramsLabel(m) {
    if (!m.params) return "";
    const p = m.params >= 1000 ? (m.params / 1000).toFixed(1).replace(/\.0$/, "") + "T" : Math.round(m.params) + "B";
    return "~" + p;
  }
  function renderModelButton() {
    const m = model(state.modelId);
    $("#modelName").textContent = m.name;
    const bits = [m.vendor];
    if (m.params) bits.push("~" + (m.params >= 1000 ? (m.params / 1000).toFixed(1).replace(/\.0$/, "") + "T" : Math.round(m.params) + "B") + " " + t("params"));
    if (m.moe) bits.push(t("moe") + " " + (m.active >= 1000 ? (m.active / 1000).toFixed(1) : Math.round(m.active)) + "B");
    if (m.host && REGIONS[m.host]) bits.push(t("region") + ": " + regionName(REGIONS[m.host]));
    $("#modelSub").textContent = bits.join(" · ");
    $("#modelNote").textContent = (m.moe && m.active ? t("moe") + " · " : "") + (m.wh1k || m.whUnit ? t("measured") : t("physical"));
    const issueBody = [
      (state.lang === "ru" ? "Модель" : "Model") + ": " + m.name + " (" + m.id + ")",
      (state.lang === "ru" ? "Что не так с цифрой:" : "What looks wrong:"),
      "",
      (state.lang === "ru" ? "Источник / правильное значение:" : "Source / correct value:"),
      ""
    ].join("\n");
    $("#fixLink").href = "https://github.com/iva-zhu/ai-cost-tool/issues/new?" + new URLSearchParams({
      title: "[data] " + m.name,
      body: issueBody
    }).toString();
  }
  function regionName(r) { return r.name[state.lang] || r.name.ru; }

  /* ---------------- tokens ---------------- */
  function toSlider(v, max) {
    if (!v || v <= 1) return 0;
    return Math.round(Math.log10(Math.min(v, max)) / Math.log10(max) * 1000);
  }
  function fromSlider(v, max) {
    if (v <= 0) return 0;
    return Math.round(Math.pow(10, (v / 1000) * Math.log10(max)));
  }
  function clampInt(v, min, max) {
    v = Math.round(Number(v) || 0);
    return Math.max(min, Math.min(max, v));
  }

  function syncTokenInputs() {
    const m = model(state.modelId);
    const embed = m.cat === "embed";
    const isText = m.cat === "text" || m.cat === "reason" || m.cat === "code" || embed;
    $("#textInputs").hidden = !isText;
    $("#unitField").hidden = !(m.cat === "image" || m.cat === "video" || m.cat === "audio");
    $("#cacheField").hidden = embed;
    $("#outTok").closest(".tok").hidden = embed;
    $("#presets").hidden = !(m.cat === "text" || m.cat === "reason" || m.cat === "code" || embed);

    $("#inTok").value = fmt(state.tokens.input, 0);
    $("#outTok").value = fmt(state.tokens.output, 0);
    state.tokens.cached = Math.min(state.tokens.cached, state.tokens.input);
    $("#cachedTok").value = fmt(state.tokens.cached, 0);
    $("#unitTok").value = fmt(state.units, 0);

    $("#inRange").value = toSlider(state.tokens.input, DECADES_IN);
    $("#outRange").value = toSlider(state.tokens.output, DECADES_OUT);
    $("#cacheRange").value = toSlider(state.tokens.cached, DECADES_CACHE);
    $("#unitRange").value = Math.min(1000, Math.round(state.units / 10 * 1000));

    const uLabel = $("#unitLabel");
    if (m.cat === "image") uLabel.textContent = state.lang === "ru" ? "Изображений" : "Images";
    else if (m.cat === "video") uLabel.textContent = state.lang === "ru" ? "Секунд видео" : "Video seconds";
    else uLabel.textContent = state.lang === "ru" ? "Минут аудио" : "Audio minutes";
  }

  /* ---------------- presets ---------------- */
  const PRESETS = [
    { id: "hello", in: 40, out: 220, cached: 0 },
    { id: "code", in: 9000, out: 1400, cached: 6000 },
    { id: "doc", in: 60000, out: 3500, cached: 50000 },
    { id: "agent", in: 220000, out: 26000, cached: 180000 },
    { id: "mega", in: 1800000, out: 150000, cached: 1500000 }
  ];
  function renderPresets() {
    const box = $("#presets");
    box.innerHTML = "";
    PRESETS.forEach(p => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t("presetNames")[p.id];
      b.onclick = () => {
        state.tokens = { input: p.in, output: p.out, cached: p.cached };
        syncTokenInputs(); save(); render();
      };
      box.appendChild(b);
    });
  }

  /* ---------------- масштаб ---------------- */
  const SCALES = [1, 10, 50, 100, 500, 1000, 1e6, 1e9];
  function scaleLabel(v) {
    const ru = state.lang === "ru";
    if (v === 1) return "×1";
    if (v === 1e6) return ru ? "×1 млн" : "×1M";
    if (v === 1e9) return ru ? "×1 млрд" : "×1B";
    return "×" + nf(state.lang, 0, 0).format(v);
  }
  function renderScale() {
    const box = $("#scaleChips");
    box.innerHTML = "";
    SCALES.forEach(v => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = scaleLabel(v);
      b.classList.toggle("on", state.mult === v);
      b.onclick = () => { state.mult = v; renderScale(); render(); save(); };
      box.appendChild(b);
    });
    const ru = state.lang === "ru";
    const human = {
      10: ru ? "столько делает один агент за день" : "one agent for a day",
      100: ru ? "столько делает один агент за неделю" : "one agent for a week",
      1000: ru ? "столько делает один агент за месяц" : "one agent for a month"
    }[state.mult];
    $("#scaleNote").textContent = state.mult === 1 ? ""
      : human ? "≈ " + human
      : (ru ? fmtBig(state.mult) + " таких запросов" : fmtBig(state.mult) + " such requests");
  }
  function scaleResult(r, k) {
    if (!k || k === 1) return r;
    const m = r.money;
    return Object.assign({}, r, {
      energyWh: r.energyWh * k, energyKWh: r.energyKWh * k,
      waterL: r.waterL * k, co2Kg: r.co2Kg * k,
      gpuSec: r.gpuSec * k, gpuHours: r.gpuHours * k,
      siliconMm2s: r.siliconMm2s * k, trainWh: r.trainWh * k,
      saved: r.saved * k, savedWaterL: r.savedWaterL * k, savedCo2Kg: r.savedCo2Kg * k,
      money: {
        electricity: m.electricity * k, hardware: m.hardware * k, labour: m.labour * k,
        ops: m.ops * k, total: m.total * k,
        price: m.price == null ? null : m.price * k
      }
    });
  }

  const POPULAR = new Set([
    // OpenAI
    "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna", "gpt-5.6-luna", "gpt-5.1", "gpt-5.4-mini",
    "gpt-4.1-mini", "gpt-4o", "gpt-4o-mini", "o3", "o4-mini",
    // Anthropic
    "claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-haiku-4-5", "claude-sonnet-4-6",
    // Google
    "gemini-4-carbon", "gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash",
    "gemini-3.5-flash-lite", "gemini-3-flash", "gemini-2.5-flash",
    // Meta
    "llama-4.5-405b", "llama-4.5-90b", "llama-4-maverick", "llama-3.3-70b",
    // DeepSeek
    "deepseek-v4-pro", "deepseek-v4.1-flash", "deepseek-v3.2",
    // Qwen
    "qwen4-max", "qwen3.8-max", "qwen3.8-flash", "qwen4-35b-a3b", "qwen3.5-35b-a3b",
    // Moonshot / Zhipu / MiniMax
    "kimi-k3.1-pro", "kimi-k3", "kimi-k2.6", "kimi-k2.5",
    "glm-5.4", "glm-5.3", "glm-5.3-flash",
    "minimax-m4", "minimax-m3", "minimax-m3.1-flash",
    // xAI / Mistral / Cohere / Amazon / Perplexity
    "grok-4.7", "grok-4.6", "grok-4.5", "grok-4.3",
    "mistral-large-4", "mistral-small-2603", "command-a-plus", "nova-2-lite", "sonar"
  ]);

  function renderCheap(tokens) {
    const m = model(state.modelId);
    const textish = ["text", "reason", "code", "embed"].includes(m.cat);
    $("#cheapRow").hidden = !textish;
    if (!textish) return;
    const box = $("#cheapChips");
    const rows = MODELS
      .filter(x => ["text", "reason", "code"].includes(x.cat) && x.price && x.price.in != null
        && !x.priceGuess && POPULAR.has(x.id) && x.id !== state.modelId)
      .map(x => {
        const r = Calc.run(x, regionOf(x), {
          tokens: tokens, units: 1, includeTrain: false, includeChain: state.includeChain
        });
        return { m: x, price: r.money.price, energy: r.energyWh };
      })
      .filter(x => x.price != null)
      .sort((a, b) => a.price - b.price || a.energy - b.energy)
      .slice(0, 3);
    box.innerHTML = "";
    rows.forEach(r => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = '<span></span><b></b>';
      $("span", b).textContent = r.m.name;
      $("b", b).textContent = fmtMoney(r.price);
      b.title = (state.lang === "ru" ? "энергия " : "energy ") + fmtSmart(valueWithUnit(r.energy, units("energy")).num) + " " + valueWithUnit(r.energy, units("energy")).unit;
      b.onclick = () => {
        state.modelId = r.m.id;
        syncTokenInputs(); renderModelButton(); renderRegionMeta(); renderMethod(); render(); save();
      };
      box.appendChild(b);
    });
  }

  /* ---------------- model picker ---------------- */
  const CATS = [
    { id: "all", ru: "Все", en: "All" },
    { id: "text", ru: "Текст", en: "Text" },
    { id: "reason", ru: "Рассуждение", en: "Reasoning" },
    { id: "code", ru: "Код", en: "Code" },
    { id: "image", ru: "Картинки", en: "Images" },
    { id: "video", ru: "Видео", en: "Video" },
    { id: "audio", ru: "Голос/музыка", en: "Voice/Music" },
    { id: "embed", ru: "Эмбеддинги", en: "Embeddings" }
  ];

  function renderCategories() {
    const box = $("#cats");
    box.innerHTML = "";
    CATS.forEach(c => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.cat = c.id;
      b.textContent = c[state.lang];
      b.classList.toggle("on", state.catFilter === c.id);
      b.onclick = () => { state.catFilter = c.id; renderCategories(); renderModelList(); };
      box.appendChild(b);
    });
  }

  function matchesQuery(m, q) {
    if (!q) return true;
    q = q.toLowerCase();
    return (m.name + " " + m.vendor + " " + m.id + " " + (m.note || "")).toLowerCase().includes(q);
  }

  function renderModelList() {
    const list = $("#modelList");
    const q = ($("#modelSearch").value || "").trim();
    const cat = state.catFilter;
    const items = MODELS.filter(m => {
      if (cat !== "all" && m.cat !== cat) return false;
      return matchesQuery(m, q);
    });
    list.innerHTML = "";
    if (!items.length) {
      const d = document.createElement("div");
      d.className = "empty";
      d.textContent = t("empty");
      list.appendChild(d);
      return;
    }
    const groups = {};
    items.forEach(m => { (groups[m.vendor] = groups[m.vendor] || []).push(m); });
    Object.keys(groups).sort().forEach(vendor => {
      const h = document.createElement("div");
      h.className = "mgroup";
      h.textContent = vendor;
      list.appendChild(h);
      groups[vendor].forEach(m => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mrow" + (m.id === state.modelId ? " sel" : "");
        b.setAttribute("role", "option");
        const tags = [];
        if (m.moe) tags.push('<span class="tag moe">MoE</span>');
        if (m.open) tags.push('<span class="tag open">open</span>');
        b.innerHTML = `<span class="mn"></span>${tags.join("")}<span class="mv"></span>`;
        $(".mn", b).textContent = m.name;
        const p = m.params ? (m.params >= 1000 ? (m.params / 1000).toFixed(1).replace(/\.0$/, "") + "T" : Math.round(m.params) + "B") : "";
        const meta = [p, m.wh1k ? "measured" : "", m.price && m.price.in != null ? "$" + m.price.in : (m.price && m.price.unit != null ? "$" + m.price.unit : "")]
          .filter(Boolean).join(" · ");
        $(".mv", b).textContent = meta;
        b.onclick = () => {
          state.modelId = m.id;
          closeModal();
          syncTokenInputs(); renderModelButton(); renderRegionMeta(); renderMethod(); render(); save();
        };
        list.appendChild(b);
      });
    });
  }

  function openModal() {
    $("#overlay").hidden = false;
    $("#modelBtn").setAttribute("aria-expanded", "true");
    $("#modelSearch").value = "";
    renderCategories();
    renderModelList();
    setTimeout(() => $("#modelSearch").focus(), 30);
  }
  function closeModal() {
    $("#overlay").hidden = true;
    $("#modelBtn").setAttribute("aria-expanded", "false");
  }

  /* ---------------- regions ---------------- */
  function renderRegions() {
    const sel = $("#regionSel");
    sel.innerHTML = "";
    const auto = document.createElement("option");
    auto.value = "auto";
    auto.textContent = state.lang === "ru" ? "Авто — там, где провайдер" : "Auto — provider's region";
    sel.appendChild(auto);
    Object.keys(REGIONS).forEach(id => {
      const o = document.createElement("option");
      o.value = id;
      o.textContent = regionName(REGIONS[id]);
      sel.appendChild(o);
    });
    sel.value = state.region;
  }
  function renderRegionMeta() {
    const m = model(state.modelId);
    const r = regionOf(m);
    const stress = r.stress ? " · " + t("regionStress") : "";
    $("#regionMeta").textContent = `${t("pue")} ${r.pue.toFixed(2)} · ${r.ci} ${t("ci")}${stress}`;
  }

  /* ---------------- rendering the report ---------------- */
  let last = null;

  function valueWithUnit(x, list) {
    const u = pickUnit(x, list);
    return { num: u.v, unit: u.label };
  }

  const WATER_UNITS = [{ v: 1e-3, label: "мл" }, { v: 1, label: "л" }, { v: 1000, label: "м³" }, { v: 1e9, label: "млн м³" }];
  const ENERGY_UNITS = [{ v: 1e-3, label: "мВт·ч" }, { v: 1, label: "Вт·ч" }, { v: 1000, label: "кВт·ч" }, { v: 1e6, label: "МВт·ч" }, { v: 1e9, label: "ГВт·ч" }];
  const CO2_UNITS = [{ v: 1e-6, label: "мг" }, { v: 1e-3, label: "г" }, { v: 1, label: "кг" }, { v: 1000, label: "т" }, { v: 1e6, label: "тыс. т" }];
  const WATER_UNITS_EN = [{ v: 1e-3, label: "mL" }, { v: 1, label: "L" }, { v: 1000, label: "m³" }, { v: 1e9, label: "M m³" }];
  const ENERGY_UNITS_EN = [{ v: 1e-3, label: "mWh" }, { v: 1, label: "Wh" }, { v: 1000, label: "kWh" }, { v: 1e6, label: "MWh" }];
  const CO2_UNITS_EN = [{ v: 1e-6, label: "mg" }, { v: 1e-3, label: "g" }, { v: 1, label: "kg" }, { v: 1000, label: "t" }, { v: 1e6, label: "kt" }];

  function units(kind) {
    if (state.lang === "en") {
      return { water: WATER_UNITS_EN, energy: ENERGY_UNITS_EN, co2: CO2_UNITS_EN }[kind];
    }
    return { water: WATER_UNITS, energy: ENERGY_UNITS, co2: CO2_UNITS }[kind];
  }

  function render() {
    const m = model(state.modelId);
    const r = regionOf(m);
    const tokens = {
      input: state.tokens.input,
      output: state.tokens.output,
      cached: Math.min(state.tokens.cached || 0, state.tokens.input || 0)
    };
    const base = Calc.run(m, r, {
      tokens, units: state.units,
      includeTrain: state.includeTrain, includeChain: state.includeChain
    });
    const res = scaleResult(base, state.mult);
    last = res;

    const w = valueWithUnit(res.waterL, units("water"));
    const e = valueWithUnit(res.energyWh, units("energy"));
    const c = valueWithUnit(res.co2Kg, units("co2"));

    setHero("#vWater", "#uWater", w, res.waterL);
    setHero("#vEnergy", "#uEnergy", e, res.energyWh);
    setHero("#vCo2", "#uCo2", c, res.co2Kg);
    $("#vMoney").textContent = fmtMoney(res.money.total);
    $("#uMoney").textContent = "";
    $("#sMoney").textContent = res.money.price != null
      ? `${t("priceTag")} ${fmtMoney(res.money.price)} · ${t("priceVs")} ${fmtMoney(res.money.total)}`
      : `${t("electricity")} ${fmtMoney(res.money.electricity)} + ${t("hardware")} ${fmtMoney(res.money.hardware)}`;

    const perKWh = res.energyKWh > 0 ? res.waterL / res.energyKWh : 0;
    if (state.human) {
      $("#sWater").textContent = equivShort(res.waterL, EQ.water);
      $("#sEnergy").textContent = equivShort(res.energyWh, EQ.energy);
      $("#sCo2").textContent = equivShort(res.co2Kg, EQ.co2);
    } else {
      $("#sWater").textContent = fmt(perKWh, 1) + (state.lang === "ru" ? " л на кВт·ч" : " L per kWh");
      $("#sEnergy").textContent = "= " + fmt(res.energyWh * 3.6, res.energyWh * 3.6 >= 100 ? 0 : 2) + (state.lang === "ru" ? " кДж" : " kJ");
      $("#sCo2").textContent = r.ci + (state.lang === "ru" ? " г/кВт·ч сети" : " g/kWh grid");
    }
    $(".equiv").hidden = !state.human;
    renderCheap(tokens);

    // ledger
    $("#vGpu").textContent = gpuText(res.gpuSec);
    $("#vSilicon").textContent = siliconText(res.siliconMm2s);
    $("#vPrice").textContent = res.money.price != null ? fmtMoney(res.money.price) : "—";
    const lab = res.money.total > 0 ? (res.money.labour / res.money.total * 100) : 0;
    $("#vLabour").textContent = lab > 0 ? fmt(lab, 1) + "%" : "—";
    if (res.trainWh > 0 && res.tokens) {
      $("#rowTrain").hidden = false;
      const tr = valueWithUnit(res.trainWh, units("energy"));
      $("#vTrain").textContent = fmtSmart(tr.num) + " " + tr.unit;
    } else $("#rowTrain").hidden = true;

    if (res.saved > 0 && res.tokens && res.tokens.cached > 0) {
      $("#rowCache").hidden = false;
      const se = valueWithUnit(res.saved, units("energy"));
      $("#vCache").textContent = `${fmtSmart(se.num)} ${se.unit} · ${fmtSmart(res.savedWaterL * 1000)} ${state.lang === "ru" ? "мл" : "mL"} воды`;
    } else $("#rowCache").hidden = true;

    // meta line
    const ru = state.lang === "ru";
    const unitName = m.cat === "image" ? (ru ? "изобр." : "images")
      : m.cat === "video" ? (ru ? "сек видео" : "video sec")
      : m.cat === "audio" ? (ru ? "мин аудио" : "audio min")
      : (ru ? "ед." : "units");
    const tok = res.tokens
      ? `${fmt(res.tokens.input, 0)} ${ru ? "вх" : "in"} → ${fmt(res.tokens.output, 0)} ${ru ? "исх" : "out"}${res.tokens.cached ? " · " + fmt(res.tokens.cached, 0) + " " + t("cached") : ""}`
      : `${fmt(res.units, 0)} × ${unitName}`;
    $("#repMeta").textContent = `${m.name} · ${tok}${state.mult > 1 ? " · " + scaleLabel(state.mult) : ""}`;

    renderEquivs(res);
    renderPlanet(res);
  }

  function setHero(vSel, uSel, vu, raw) {
    $(vSel).textContent = fmtSmart(vu.num);
    $(uSel).textContent = vu.unit;
    $(vSel).dataset.value = raw;
  }

  function gpuText(sec) {
    if (sec < 0.001) return fmtSmart(sec * 1e6) + (state.lang === "ru" ? " мкс" : " µs");
    if (sec < 1) return fmtSmart(sec * 1000) + (state.lang === "ru" ? " мс" : " ms");
    if (sec < 120) return fmtSmart(sec) + " " + (state.lang === "ru" ? "с" : "s");
    if (sec < 7200) return fmtSmart(sec / 60) + " " + (state.lang === "ru" ? "мин" : "min");
    return fmtSmart(sec / 3600) + " " + (state.lang === "ru" ? "ч" : "h");
  }
  function siliconText(mm2s) {
    if (mm2s < 1e4) return fmtSmart(mm2s) + " мм²·с";
    if (mm2s < 1e7) return fmtSmart(mm2s / 1e3) + " мм²·ч";
    return fmtSmart(mm2s / 1e6) + " мм²·ч";
  }

  /* ---------------- сравнения ---------------- */
  const EQ = {
    water: [
      { b: 0.5, ru: ["бутылка воды", "бутылки воды", "бутылок воды"], en: ["bottle of water (0.5 L)", "bottles of water (0.5 L)"] },
      { b: 6, ru: ["смыв в туалете", "смыва в туалете", "смывов в туалете"], en: ["toilet flush", "toilet flushes"] },
      { b: 60, ru: ["душ на 8 минут", "душа на 8 минут", "душей на 8 минут"], en: ["8-minute shower", "8-minute showers"] },
      { b: 3, ru: ["день питьевой воды", "дня питьевой воды", "дней питьевой воды"], en: ["day of drinking water", "days of drinking water"] }
    ],
    energy: [
      { b: 0.12, ru: ["кипячение чайника", "кипячения чайника", "кипячений чайника"], en: ["kettle boil", "kettle boils"] },
      { b: 10, ru: ["час лампочки 10 Вт", "часа лампочки 10 Вт", "часов лампочки 10 Вт"], en: ["hour of a 10 W LED", "hours of a 10 W LED"] },
      { b: 0.012, ru: ["зарядка смартфона", "зарядки смартфона", "зарядок смартфона"], en: ["phone charge", "phone charges"] },
      { b: 150, ru: ["км на электромобиле", "км на электромобиле", "км на электромобиле"], en: ["km in an EV", "km in an EV"] },
      { b: 1000, ru: ["сутки холодильника", "суток холодильника", "суток холодильника"], en: ["fridge-day", "fridge-days"] }
    ],
    co2: [
      { b: 0.17, ru: ["км на бензиновой машине", "км на бензиновой машине", "км на бензиновой машине"], en: ["km in a petrol car", "km in a petrol car"] },
      { b: 0.0575, ru: ["день работы дерева", "дня работы дерева", "дней работы дерева"], en: ["tree-day of absorption", "tree-days of absorption"] },
      { b: 0.1, ru: ["км перелёта", "км перелёта", "км перелёта"], en: ["passenger-km of flying", "passenger-km of flying"] }
    ]
  };

  function pluralRu(n, forms) {
    const a = Math.abs(Math.round(n)) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b === 1) return forms[0];
    if (b >= 2 && b <= 4) return forms[1];
    return forms[2];
  }
  function eqWord(n, item) {
    if (state.lang === "ru") return pluralRu(n, item.ru);
    return n === 1 ? item.en[0] : item.en[1];
  }
  function requestsWord(n) {
    if (state.lang === "ru") return pluralRu(n, ["запрос", "запроса", "запросов"]);
    return n === 1 ? "request" : "requests";
  }

  function eqLine(ratio, item, html) {
    const b = html ? (x) => `<b>${x}</b>` : (x) => x;
    if (ratio >= 1) {
      const n = Math.round(ratio);
      return `${b(fmtSmart(n))} ${eqWord(n, item)}`;
    }
    if (ratio >= 0.05) {
      const word = state.lang === "ru" ? item.ru[1] : item.en[1];
      return `${b(fmt(ratio, 1))} ${word}`;
    }
    const inv = ratio > 0 ? Math.round(1 / ratio) : Infinity;
    if (!isFinite(inv)) return "";
    const one = state.lang === "ru" ? item.ru[0] : item.en[0];
    return `${b("1")} ${one} — ${state.lang === "ru" ? "на" : "per"} ${b(fmtBig(inv))} ${requestsWord(inv)}`;
  }

  function equivShort(raw, list) {
    const items = list.map(it => ({ it, ratio: raw / it.b }))
      .sort((a, b) => Math.abs(Math.log10(Math.max(a.ratio, 1e-12))) - Math.abs(Math.log10(Math.max(b.ratio, 1e-12))));
    return eqLine(items[0].ratio, items[0].it, false);
  }

  function renderEquivs(res) {
    const ul = $("#equivList");
    ul.innerHTML = "";
    const pick = (arr, raw, n) => {
      return arr.map(it => ({ it, ratio: raw / it.b }))
        .sort((a, b) => Math.abs(Math.log10(Math.max(a.ratio, 1e-12))) - Math.abs(Math.log10(Math.max(b.ratio, 1e-12))))
        .slice(0, n);
    };
    const chosen = [
      ...pick(EQ.water, res.waterL, 2),
      ...pick(EQ.energy, res.energyWh, 3),
      ...pick(EQ.co2, res.co2Kg, 2)
    ];
    chosen.forEach(c => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="ei">—</span><span>${eqLine(c.ratio, c.it, true)}</span>`;
      ul.appendChild(li);
    });
  }

  function fmtBig(n) {
    if (!isFinite(n)) return "—";
    if (n < 1e6) return fmt(n, 0);
    const exp = Math.floor(Math.log10(n));
    const mant = n / Math.pow(10, exp);
    const sup = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
    const expS = String(exp).split("").map(d => sup[d]).join("");
    return `${fmt(mant, 1)}×10${expS}`;
  }

  function renderPlanet(res) {
    const elShare = res.energyKWh / 3.1e13;   // ~31 000 ТВт·ч/год
    const waShare = res.waterL / 4e15;        // ~4 000 км³/год забора пресной воды
    const share = Math.max(elShare, waShare);
    $("#planetVal").textContent = share > 0 ? oneIn(share) : "—";
    $("#planetEl").textContent = `${t("planetEl")}: ${oneIn(elShare)}`;
    $("#planetWa").textContent = `${t("planetWa")}: ${oneIn(waShare)}`;
    $("#planetBar").style.width = "0.6%";
  }

  function oneIn(x) {
    if (!isFinite(x) || x <= 0) return "—";
    return `${t("oneIn")} ${fmtBig(1 / x)}`;
  }

  /* ---------------- methods text ---------------- */
  function renderMethod() {
    const m = model(state.modelId);
    const r = regionOf(m);
    const a = (window.ACCEL && window.ACCEL[m.accel]) || window.ACCEL.h100;
    const tps = m.active ? (a.flops * Calc.MFU * (m.moe ? 0.8 : 1)) / (2 * m.active * 1e9) : 0;
    const whPer1k = Calc.run(m, r, { tokens: { input: 0, output: 1000, cached: 0 }, units: 0, includeTrain: false, includeChain: true }).energyWh;
    const ru = state.lang === "ru";
    const h = [];
    h.push(`<p>${ru
      ? "Энергия считается от работы, а не от прайса: сколько FLOPs нужно модели на один токен, насколько эффективно это делает конкретный ускоритель и сколько ватт он при этом ест. Дальше — вода охлаждения, выбросы энергосистемы региона, амортизация железа и труд людей."
      : "Energy is computed from work, not from the price list: how many FLOPs the model needs per token, how efficiently a given accelerator does it, and how many watts it draws. Then come cooling water, the region's grid emissions, hardware depreciation and human labour."
    }</p>`);

    h.push(`<h4>${ru ? "Формулы" : "Formulas"}</h4>
      <ul>
        <li><code>tokens/s = FLOPS × MFU / (2 × активных параметров)</code></li>
        <li><code>Дж/токен = мощность GPU × 1,3 / tokens/s</code> → <code>Вт·ч = Дж / 3600 × PUE</code></li>
        <li><code>вода = кВт·ч × (WUE охлаждения + вода на генерацию)</code></li>
        <li><code>CO₂ = кВт·ч × углеродоёмкость сети</code></li>
        <li><code>кремний = площадь кристалла × время работы</code></li>
        <li><code>труд = (люди × зарплата) / токенов в год × токены запроса</code></li>
      </ul>`);

    h.push(`<h4>${ru ? "Текущие коэффициенты для этой модели" : "Current constants for this model"}</h4>
      <table>
        <tr><td>${ru ? "Модель" : "Model"}</td><td>${m.name}</td></tr>
        <tr><td>${ru ? "Активные параметры" : "Active params"}</td><td>${m.active ? fmt(m.active, 0) + " B" : "—"}${m.moe ? " (MoE)" : ""}</td></tr>
        <tr><td>${ru ? "Ускоритель" : "Accelerator"}</td><td>${a.name} · ${Math.round(a.flops / 1e12)} TFLOPS · ${a.power} W</td></tr>
        <tr><td>MFU</td><td>${(Calc.MFU * 100).toFixed(0)}%</td></tr>
        <tr><td>${ru ? "Токенов/с на GPU" : "Tokens/s per GPU"}</td><td>${fmt(tps, 0)}</td></tr>
        <tr><td>${ru ? "На 1000 исходящих токенов" : "Per 1000 output tokens"}</td><td>${fmtSmart(whPer1k)} Вт·ч</td></tr>
        <tr><td>PUE / WUE / ${ru ? "вода генерации" : "generation water"}</td><td>${r.pue.toFixed(2)} · ${r.wue} Л/кВт·ч · ${r.off} Л/кВт·ч</td></tr>
        <tr><td>${ru ? "Углеродоёмкость сети" : "Grid carbon intensity"}</td><td>${r.ci} gCO₂/kWh</td></tr>
      </table>`);

    h.push(`<p class="src">${ru
      ? "Закрытые модели не публикуют число параметров: там стоит оценка класса (по ценам, задержкам и открытым данным), поэтому такие цифры — порядок величины. Где есть замеры, они подставлены напрямую: GPT-4o ≈ 0,6 Вт·ч на 1000 исходящих токенов, gpt-oss-120B ≈ 0,31, Llama 3.1 405B ≈ 1,3, SDXL ≈ 1,18 Вт·ч на картинку, Whisper large-v3 ≈ 0,06 Вт·ч на минуту аудио."
      : "Closed models do not publish parameter counts: those entries are class estimates (from prices, latency and open data), so they are order-of-magnitude. Where measurements exist, they are used directly: GPT-4o ≈ 0.6 Wh per 1,000 output tokens, gpt-oss-120B ≈ 0.31, Llama 3.1 405B ≈ 1.3, SDXL ≈ 1.18 Wh per image, Whisper large-v3 ≈ 0.06 Wh per audio minute."}</p>`);

    h.push(`<h4>${ru ? "Что не входит" : "What's excluded"}</h4>
      <ul>
        <li>${ru ? "Производство железа, зданий и добыча редкоземельных металлов — это на порядки больше и живёт отдельно от одного запроса." : "Making the hardware, buildings and mining rare earths — orders of magnitude larger and separate from a single request."}</li>
        <li>${ru ? "Тренировка включена только по галочке и делится на оценку «сколько токенов модель отдаст за жизнь»." : "Training is only included via the toggle, amortised over an estimated lifetime token count."}</li>
        <li>${ru ? "Сеть — это 1,25× к GPU; магистральные маршруты и вайфай не учтены." : "Network is the 1.25× GPU host factor; backbone and wifi are not included."}</li>
      </ul>`);

    h.push(`<h4>${ru ? "Источники" : "Sources"}</h4>
      <ul class="src">
        <li>Google, <a href="https://arxiv.org/abs/2508.15734" target="_blank" rel="noopener">Measuring the environmental impact of AI inference</a> — медианный промпт 0,24 Вт·ч / 0,03 gCO₂e / 0,26 мл.</li>
        <li>OpenAI, <a href="https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf" target="_blank" rel="noopener">Inference energy and water use</a> — медиана 0,33 Вт·ч, среднее 2,9 Вт·ч.</li>
        <li>Epoch AI, <a href="https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use" target="_blank" rel="noopener">How much energy does ChatGPT use</a>; <a href="https://epoch.ai/data-insights/grok-4-training-resources" target="_blank" rel="noopener">Grok 4 training resources</a>.</li>
        <li>Li et al., <a href="https://arxiv.org/abs/2304.03271" target="_blank" rel="noopener">Making AI Less Thirsty</a>; Hugging Face <a href="https://arxiv.org/html/2506.17016" target="_blank" rel="noopener">The Hidden Cost of an Image</a>.</li>
        <li><a href="https://ml.energy/leaderboard/" target="_blank" rel="noopener">ML.ENERGY Leaderboard</a>; <a href="https://arxiv.org/html/2607.04553" target="_blank" rel="noopener">Lights, Camera, Carbon</a>; <a href="https://inferencex.semianalysis.com" target="_blank" rel="noopener">SemiAnalysis InferenceMAX</a>.</li>
        <li><a href="https://app.electricitymaps.com" target="_blank" rel="noopener">ElectricityMaps</a> и EPA eGRID — углеродоёмкость сетей; <a href="https://megawattindex.com/pue-benchmarks" target="_blank" rel="noopener">MegawattIndex</a> — PUE/WUE дата-центров.</li>
        <li>${ru ? "Мощности и площади ускорителей" : "Accelerator power and die area"}: NVIDIA, Google TPU, AMD MI300X; цены — страницы провайдеров, декабрь 2026.</li>
      </ul>
      <p class="src">${ru ? "Замерял сам и не сходится? <a href=\"https://github.com/iva-zhu/ai-cost-tool/issues/new?template=measurement.md\" target=\"_blank\" rel=\"noopener\">Пришли свой замер</a>." : "Measured it yourself and it doesn't match? <a href=\"https://github.com/iva-zhu/ai-cost-tool/issues/new?template=measurement.md\" target=\"_blank\" rel=\"noopener\">Send your measurement</a>."}</p>
      <p class="src">${ru ? "Кнопка ничего не отправляет: весь расчёт — в браузере. Оценка порядка величины, не бухгалтерия." : "Nothing is sent anywhere: all maths in the browser. Order-of-magnitude estimate, not accounting."}</p>`);

    $("#methBody").innerHTML = h.join("");
  }

  /* ---------------- ссылка и карточка ---------------- */
  function buildLink() {
    const m = model(state.modelId);
    const p = new URLSearchParams();
    p.set("m", m.id);
    p.set("l", state.lang);
    if (state.region !== "auto") p.set("r", state.region);
    if (m.cat === "image" || m.cat === "video" || m.cat === "audio") {
      p.set("u", state.units);
    } else {
      p.set("i", state.tokens.input);
      p.set("o", state.tokens.output);
      p.set("c", state.tokens.cached);
    }
    if (state.mult !== 1) p.set("s", state.mult);
    if (!state.includeTrain) p.set("t", "0");
    if (!state.includeChain) p.set("ch", "0");
    return location.href.split("#")[0] + "#" + p.toString();
  }

  function readHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw) return;
    const p = new URLSearchParams(raw);
    if (p.get("l") === "en" || p.get("l") === "ru") state.lang = p.get("l");
    const mid = p.get("m");
    if (mid && MODELS.some(x => x.id === mid)) state.modelId = mid;
    const rid = p.get("r");
    if (rid && REGIONS[rid]) state.region = rid;
    if (p.has("m") || p.has("i") || p.has("o") || p.has("s")) {
      state.tokens = { input: 800, output: 400, cached: 0 };
      state.units = 1;
    }
    const num = k => {
      if (!p.has(k)) return null;
      const v = parseInt(p.get(k), 10);
      return isFinite(v) && v >= 0 ? v : null;
    };
    const i = num("i"), o = num("o"), c = num("c"), u = num("u");
    if (i != null) state.tokens.input = i;
    if (o != null) state.tokens.output = o;
    if (c != null) state.tokens.cached = c;
    state.tokens.cached = Math.min(state.tokens.cached, state.tokens.input);
    if (u != null) state.units = Math.max(1, u);
    const sMul = Number(p.get("s"));
    if (isFinite(sMul) && sMul >= 1) state.mult = sMul;
    if (p.get("t") === "0") state.includeTrain = false;
    if (p.get("ch") === "0") state.includeChain = false;
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function nearestEq(arr, raw) {
    return arr.map(it => ({ it, ratio: raw / it.b }))
      .sort((a, b) => Math.abs(Math.log10(Math.max(a.ratio, 1e-12))) - Math.abs(Math.log10(Math.max(b.ratio, 1e-12))))[0];
  }

  function drawCard() {
    const res = last;
    const m = model(state.modelId);
    const ru = state.lang === "ru";
    return document.fonts.ready.then(() => new Promise(resolve => {
      const W = 1200, H = 630, dpr = 1.5;
      const c = document.createElement("canvas");
      c.width = W * dpr; c.height = H * dpr;
      const x = c.getContext("2d");
      x.scale(dpr, dpr);

      // фон
      x.fillStyle = "#0c0c0d"; x.fillRect(0, 0, W, H);
      const g1 = x.createRadialGradient(1020, -60, 20, 1020, -60, 760);
      g1.addColorStop(0, "rgba(255,90,60,.15)"); g1.addColorStop(1, "rgba(255,90,60,0)");
      x.fillStyle = g1; x.fillRect(0, 0, W, H);
      const g2 = x.createRadialGradient(-40, 40, 20, -40, 40, 680);
      g2.addColorStop(0, "rgba(203,156,3,.10)"); g2.addColorStop(1, "rgba(203,156,3,0)");
      x.fillStyle = g2; x.fillRect(0, 0, W, H);

      const SANS = 'Inter, -apple-system, "Segoe UI", sans-serif';
      const MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

      // шапка
      x.strokeStyle = "#34343c"; x.lineWidth = 1;
      x.beginPath(); x.arc(72, 50, 16, 0, Math.PI * 2); x.stroke();
      x.strokeStyle = "#cb9c03"; x.lineWidth = 1.6;
      x.beginPath(); x.arc(72, 50, 16, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.ellipse(72, 50, 7, 16, 0, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.moveTo(56, 50); x.lineTo(88, 50); x.stroke();

      x.fillStyle = "#f3efe4"; x.font = "600 15px " + SANS;
      x.fillText(ru ? "Сколько стоит твой запрос" : "What your prompt really costs", 100, 46);
      x.fillStyle = "#5f5c56"; x.font = "600 10.5px " + SANS;
      x.fillText((ru ? "РЕСУРСЫ ПЛАНЕТЫ · EARTH RESOURCE METER" : "PLANET RESOURCES · EARTH RESOURCE METER"), 100, 63);

      x.fillStyle = "#5f5c56"; x.font = "12px " + MONO;
      x.textAlign = "right";
      x.fillText("zhukovin.ru/real-ai-cost", W - 52, 52);
      x.textAlign = "left";

      // штамп
      const stamp = (ru ? "ОТЧЁТ ОБ ИСТОЩЕНИИ" : "DEPLETION REPORT") + (state.mult > 1 ? " · " + scaleLabel(state.mult) : "");
      x.font = "700 10px " + SANS;
      const sw = x.measureText(stamp).width;
      x.fillStyle = "rgba(255,90,60,.07)";
      roundRect(x, 52, 112, sw + 18, 22, 5); x.fill();
      x.strokeStyle = "rgba(255,90,60,.45)"; x.lineWidth = 1; x.stroke();
      x.fillStyle = "#ff5a3c"; x.fillText(stamp, 61, 127);

      // заголовок
      const head = ru ? ["ПОТРАЧЕНО ДРАГОЦЕННЫХ", "РЕСУРСОВ ПЛАНЕТЫ ЗЕМЛЯ"] : ["SPENT. PRECIOUS RESOURCES", "OF PLANET EARTH"];
      x.font = "800 40px " + SANS; x.fillStyle = "#f3efe4";
      x.fillText(head[0], 52, 186);
      x.fillStyle = "#cb9c03";
      x.fillText(head[1], 52, 232);

      // числа
      const cols = [
        { label: ru ? "ВОДА" : "WATER", val: res.waterL, units: units("water"), color: "#58a6ff", eq: nearestEq(EQ.water, res.waterL) },
        { label: ru ? "ЭНЕРГИЯ" : "ENERGY", val: res.energyWh, units: units("energy"), color: "#cb9c03", eq: nearestEq(EQ.energy, res.energyWh) },
        { label: ru ? "CO₂" : "CO₂", val: res.co2Kg, units: units("co2"), color: "#9c8cff", eq: nearestEq(EQ.co2, res.co2Kg) },
        { label: ru ? "СЕБЕСТОИМОСТЬ" : "COST TO SERVE", val: res.money.total, money: true, color: "#6fcf97" }
      ];
      const left = 52, colW = (W - 104) / 4, top = 300;
      x.strokeStyle = "#28282e"; x.lineWidth = 1;
      x.beginPath(); x.moveTo(left, top); x.lineTo(W - 52, top); x.stroke();
      x.beginPath(); x.moveTo(left, top + 150); x.lineTo(W - 52, top + 150); x.stroke();

      cols.forEach((col, i) => {
        const cx = left + i * colW;
        if (i) {
          x.beginPath(); x.moveTo(cx, top + 8); x.lineTo(cx, top + 142); x.stroke();
        }
        x.fillStyle = "#5f5c56"; x.font = "700 9.5px " + SANS;
        x.fillText(col.label, cx + 18, top + 32);

        let value, unit = "";
        if (col.money) value = fmtMoney(col.val);
        else {
          const vu = valueWithUnit(col.val, col.units);
          value = fmtSmart(vu.num);
          unit = vu.unit;
        }
        x.fillStyle = col.color;
        x.font = "700 42px " + MONO;
        const vw = x.measureText(value).width;
        x.fillText(value, cx + 18, top + 92, colW - 40);
        if (unit) {
          x.fillStyle = "#8e8a80"; x.font = "500 13px " + SANS;
          x.fillText(unit, Math.min(cx + 22 + vw, cx + colW - 40), top + 92);
        }
        x.fillStyle = "#5f5c56"; x.font = "12px " + SANS;
        let sub;
        if (col.money) {
          sub = res.money.price != null
            ? (ru ? "цена " : "price ") + fmtMoney(res.money.price)
            : (ru ? "электричество + железо" : "electricity + hardware");
        } else {
          sub = eqLine(col.eq.ratio, col.eq.it, false);
        }
        x.fillText(sub, cx + 18, top + 122, colW - 40);
      });

      // вторая строка фактов
      const facts = [
        (ru ? "GPU-время " : "GPU time ") + gpuText(res.gpuSec),
        (ru ? "кремний " : "silicon ") + siliconText(res.siliconMm2s),
        (ru ? "цена " : "price ") + (res.money.price != null ? fmtMoney(res.money.price) : "—")
      ].join("   ·   ");
      x.fillStyle = "#8e8a80"; x.font = "13px " + MONO;
      x.fillText(facts, 52, 522, W - 104);

      // низ
      const meta = $("#repMeta").textContent;
      x.fillStyle = "#8e8a80"; x.font = "12px " + SANS;
      x.fillText(meta, 52, 584, 720);
      x.fillStyle = "#5f5c56"; x.textAlign = "right";
      x.fillText(ru ? "оценка, не бухгалтерия" : "an estimate, not accounting", W - 52, 584);
      x.textAlign = "left";

      c.toBlob(b => resolve(b), "image/png");
    }));
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function share() {
    const url = buildLink();
    try { history.replaceState(null, "", url); } catch (e) {}
    const blob = await drawCard();
    const file = new File([blob], "ai-cost-card.png", { type: "image/png" });
    let done = false;
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: (state.lang === "ru" ? "Сколько стоит мой запрос: " : "What my prompt costs: ") + url });
        done = true;
      } catch (e) { /* отменили — просто скачаем */ }
    }
    if (!done) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "ai-cost-card.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      toast(t("shareSaved"));
    }
    try { await navigator.clipboard.writeText(url); } catch (e) {}
  }

  /* ---------------- wiring ---------------- */
  function bind() {
    $("#modelBtn").addEventListener("click", openModal);
    $("#modalClose").addEventListener("click", closeModal);
    $("#overlay").addEventListener("click", e => { if (e.target === $("#overlay")) closeModal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    $("#modelSearch").addEventListener("input", renderModelList);

    $("#regionSel").addEventListener("change", e => {
      state.region = e.target.value; renderRegionMeta(); render(); save();
    });

    $$(".lang button").forEach(b => b.addEventListener("click", () => {
      state.lang = b.dataset.lang;
      applyLang(); save();
      $("#regionSel") && (renderRegions(), renderRegionMeta());
    }));

    const inTok = $("#inTok");
    function onTokInput(inputEl, key, max, sliderId) {
      inputEl.addEventListener("input", () => {
        const raw = inputEl.value.replace(/[^\d]/g, "");
        const v = clampInt(raw, 0, max);
        state.tokens[key] = v;
        if (key === "input") state.tokens.cached = Math.min(state.tokens.cached, v);
        inputEl.value = fmt(v, 0);
        $("#" + sliderId).value = toSlider(v, max);
        render(); save();
      });
      inputEl.addEventListener("blur", () => { inputEl.value = fmt(state.tokens[key], 0); });
    }
    onTokInput(inTok, "input", DECADES_IN, "inRange");
    onTokInput($("#outTok"), "output", DECADES_OUT, "outRange");
    onTokInput($("#cachedTok"), "cached", DECADES_CACHE, "cacheRange");

    $("#inRange").addEventListener("input", e => {
      state.tokens.input = fromSlider(+e.target.value, DECADES_IN);
      state.tokens.cached = Math.min(state.tokens.cached, state.tokens.input);
      inTok.value = fmt(state.tokens.input, 0);
      state.tokens.cached = Math.min(state.tokens.cached, state.tokens.input);
    $("#cachedTok").value = fmt(state.tokens.cached, 0);
      render(); save();
    });
    $("#outRange").addEventListener("input", e => {
      state.tokens.output = fromSlider(+e.target.value, DECADES_OUT);
      $("#outTok").value = fmt(state.tokens.output, 0);
      render(); save();
    });
    $("#cacheRange").addEventListener("input", e => {
      state.tokens.cached = Math.min(fromSlider(+e.target.value, DECADES_CACHE), state.tokens.input);
      state.tokens.cached = Math.min(state.tokens.cached, state.tokens.input);
    $("#cachedTok").value = fmt(state.tokens.cached, 0);
      render(); save();
    });

    const unitTok = $("#unitTok");
    unitTok.addEventListener("input", () => {
      const v = clampInt(unitTok.value.replace(/[^\d]/g, ""), 0, 1000);
      state.units = v;
      unitTok.value = fmt(v, 0);
      render(); save();
    });
    $("#unitRange").addEventListener("input", e => {
      state.units = Math.max(1, Math.round(+e.target.value / 1000 * 10));
      unitTok.value = fmt(state.units, 0);
      render(); save();
    });

    $("#shareBtn").addEventListener("click", share);

    $("#optTrain").addEventListener("change", e => { state.includeTrain = e.target.checked; render(); save(); });
    $("#optChain").addEventListener("change", e => { state.includeChain = e.target.checked; render(); save(); });
    $("#optHuman").addEventListener("change", e => { state.human = e.target.checked; render(); save(); });
  }

  /* ---------------- init ---------------- */
  load();
  readHash();
  applyLang();
  renderRegions();
  $("#optTrain").checked = state.includeTrain;
  $("#optChain").checked = state.includeChain;
  $("#optHuman").checked = state.human;
  bind();
  syncTokenInputs();
  renderModelButton();
  renderRegionMeta();
  renderMethod();
  render();
})();
