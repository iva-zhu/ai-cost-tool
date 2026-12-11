/* Физика и экономика одного запроса. Числа — оценки, коэффициенты открыты. */
window.Calc = (function () {
  "use strict";

  const MFU = 0.22;        // эффективная утилизация пикового FLOPs при инференсе
  const HOST = 1.3;        // CPU, RAM, сеть, стойка поверх GPU
  const IN_FACTOR = 0.45;  // prefill дешевле декодинга на токен
  const CACHE_FACTOR = 0.08;
  const MOE_PENALTY = 0.8; // разреженные модели хуже утилизируют кремний

  // куда уходят деньги: доли поверх электричества
  const OPS_SHARE = 0.35;  // эксплуатация, здания, сеть
  const TRAIN_AMORT_YEARS = 2;

  function accel(model) {
    return (window.ACCEL && window.ACCEL[model.accel]) || window.ACCEL.h100;
  }

  function tokensPerSecPerGpu(model) {
    const a = accel(model);
    const work = 2 * (model.active || model.params || 100) * 1e9;
    const eff = a.flops * MFU * (model.moe ? MOE_PENALTY : 1);
    return eff / work;
  }

  // Энергия на 1 токен декодинга, Дж (без PUE)
  function joulesPerOutToken(model) {
    const a = accel(model);
    return (a.power * HOST) / tokensPerSecPerGpu(model);
  }

  function energyShare(model, regionId, tokens) {
    // кэш и prefill
    const cached = Math.min(tokens.cached || 0, tokens.input || 0);
    const normalIn = Math.max(0, (tokens.input || 0) - cached);
    const perOut = joulesPerOutToken(model) / 3600; // Wh
    const inWh = normalIn * perOut * IN_FACTOR;
    const cacheWh = cached * perOut * CACHE_FACTOR;
    const outWh = (tokens.output || 0) * perOut;
    const saved = cached * perOut * (IN_FACTOR - CACHE_FACTOR);
    return { inWh, cacheWh, outWh, saved, perOut };
  }

  function waterFor(energyKWh, region) {
    return energyKWh * (region.wue + region.off);
  }

  function co2For(energyKWh, region) {
    return (energyKWh * region.ci) / 1000; // kg
  }

  /**
   * text/embed model run
   * opts: {tokens:{input,output,cached}, region, includeTrain, includeChain}
   */
  function run(model, region, opts) {
    const cat = model.cat || "text";
    const chain = opts.includeChain !== false;
    const tokens = opts.tokens || { input: 0, output: 0, cached: 0 };
    let out;

    if (cat === "image" || cat === "video" || cat === "audio") {
      const units = Math.max(0, opts.units || 0);
      const whPer = model.whUnit || 1;
      const pueK = chain ? region.pue / 1.2 : 1 / 1.2;
      const energyWh = whPer * units * pueK;
      const gpuSec = energyWh * 3600 / (accel(model).power * HOST);
      out = {
        energyWh,
        tokens: null,
        gpuSec,
        saved: 0,
        basis: model.whUnit ? "measured" : "physical"
      };
    } else {
      const e = energyShare(model, region.id, tokens);
      let energyWh = e.inWh + e.cacheWh + e.outWh;
      const gpuSec = energyWh * 3600 / (accel(model).power * HOST);
      energyWh *= chain ? region.pue : 1;
      out = {
        energyWh,
        tokens,
        gpuSec,
        saved: e.saved * (chain ? region.pue : 1),
        basis: model.wh1k ? "measured" : "physical",
        perOutWh: e.perOut
      };

      if (model.wh1k) {
        // калибровка по опубликованным замерам: масштабируем физику
        const target = (tokens.output || 0) / 1000 * model.wh1k * (chain ? region.pue : 1);
        const share = out.energyWh > 0 ? (e.outWh * (chain ? region.pue : 1)) / out.energyWh : 1;
        if (target > 0) {
          const before = out.energyWh;
          out.energyWh = out.energyWh - e.outWh * (chain ? region.pue : 1) + target;
          const k = before > 0 ? out.energyWh / before : 1;
          out.saved *= k;
          out.gpuSec *= k;
        }
        void share;
      }
    }

    // электричество, вода, CO2
    const energyKWh = out.energyWh / 1000;
    const waterL = waterFor(energyKWh, region);
    const co2Kg = co2For(energyKWh, region);

    // обучение
    let trainWh = 0;
    if (opts.includeTrain && model.trainMWh) {
      const life = model.lifeTokens || 1e15;
      const served = out.tokens ? (out.tokens.input + out.tokens.output) : 0;
      if (served > 0) trainWh = (model.trainMWh * 1e6 / life) * served;
      else trainWh = model.trainMWh * 1e6 / life * 1; // за единицу
    }

    // деньги
    const a = accel(model);
    const gpuHours = out.gpuSec / 3600;
    const electricity = energyKWh * region.price;
    const hardware = gpuHours * (a.costHr || 1.6);
    const labour = labourFor(model, out.tokens);
    const ops = (electricity + hardware) * OPS_SHARE;
    const total = electricity + hardware + labour + ops + (trainWh / 1000) * region.price;
    const price = priceFor(model, out.tokens, opts.units);

    return {
      model, region, cat,
      energyWh: out.energyWh,
      energyKWh,
      waterL,
      co2Kg,
      gpuSec: out.gpuSec,
      gpuHours,
      siliconMm2s: out.gpuSec * (a.area || 814),
      trainWh,
      saved: out.saved || 0,
      savedWaterL: waterFor((out.saved || 0) / 1000, region),
      savedCo2Kg: co2For((out.saved || 0) / 1000, region),
      money: { electricity, hardware, labour, ops, total, price },
      basis: out.basis,
      tokens: out.tokens,
      units: opts.units || 0
    };
  }

  function labourFor(model, tokens) {
    if (!tokens) return 0;
    const lab = model.lab;
    if (!lab) return 0;
    const perToken = (lab.staff * lab.pay) / lab.tokensPerYear;
    return perToken * (tokens.input + tokens.output);
  }

  function priceFor(model, tokens, units) {
    if (!model.price) return null;
    const p = model.price;
    if (tokens) {
      const cached = Math.min(tokens.cached || 0, tokens.input || 0);
      const normalIn = Math.max(0, (tokens.input || 0) - cached);
      return (
        (normalIn / 1e6) * (p.in || 0) +
        (cached / 1e6) * (p.cached || p.in || 0) +
        ((tokens.output || 0) / 1e6) * (p.out || 0)
      );
    }
    if (p.unit != null) return p.unit * (units || 0);
    return null;
  }

  return { run, waterFor, co2For, MFU, HOST, IN_FACTOR, CACHE_FACTOR };
})();
