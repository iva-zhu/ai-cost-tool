/* Данные: регионы, ускорители, лаборатории, каталог моделей.
   Числа — оценки порядка величины на декабрь 2026. */

window.ACCEL = {
  h100: { name: "NVIDIA H100 SXM", flops: 989e12, power: 700, area: 814, costHr: 2.2, tdpW: 700 },
  h200: { name: "NVIDIA H200", flops: 989e12, power: 700, area: 814, costHr: 2.6, tdpW: 700 },
  b200: { name: "NVIDIA B200", flops: 2250e12, power: 1000, area: 1600, costHr: 6.5, tdpW: 1000 },
  gb200: { name: "NVIDIA GB200 (1 GPU)", flops: 2500e12, power: 1200, area: 1600, costHr: 7.5, tdpW: 1200 },
  mi300x: { name: "AMD MI300X", flops: 1300e12, power: 750, area: 1017, costHr: 2.2, tdpW: 750 },
  tpu5p: { name: "Google TPU v5p", flops: 459e12, power: 450, area: 700, costHr: 4.2, tdpW: 450 },
  tpu6e: { name: "Google TPU v6e Trillium", flops: 918e12, power: 400, area: 600, costHr: 2.7, tdpW: 400 },
  ironwood: { name: "Google TPU7x Ironwood", flops: 2307e12, power: 900, area: 900, costHr: 12, tdpW: 900 },
  trainium3: { name: "AWS Trainium3", flops: 2000e12, power: 900, area: 1100, costHr: 3.5, tdpW: 900 },
  l40s: { name: "NVIDIA L40S", flops: 183e12, power: 350, area: 609, costHr: 1.0, tdpW: 350 },
  a100: { name: "NVIDIA A100", flops: 312e12, power: 400, area: 826, costHr: 1.6, tdpW: 400 },
  ascend: { name: "Huawei Ascend 910B", flops: 320e12, power: 400, area: 620, costHr: 1.2, tdpW: 400 },
  rtx5090: { name: "NVIDIA RTX 5090", flops: 105e12, power: 575, area: 750, costHr: 0.9, tdpW: 575 }
};

/* ci — gCO₂e/кВт·ч сети, pue — сколько электричества на 1 кВт·ч IT,
   wue — испарение охлаждения, Л/кВт·ч, off — вода на генерацию электричества, Л/кВт·ч,
   price — $/кВт·ч промышленный тариф */
window.REGIONS = {
  "us-va":   { name: { ru: "США · Вирджиния (PJM)", en: "US · Virginia (PJM)" }, ci: 300, pue: 1.14, wue: 1.2, off: 2.2, price: 0.10, stress: true },
  "us-or":   { name: { ru: "США · Орегон (гидро)", en: "US · Oregon (hydro)" }, ci: 98, pue: 1.10, wue: 0.4, off: 1.2, price: 0.084, stress: false },
  "us-ia":   { name: { ru: "США · Айова", en: "US · Iowa" }, ci: 430, pue: 1.10, wue: 1.3, off: 2.0, price: 0.08, stress: false },
  "us-tx":   { name: { ru: "США · Техас (ERCOT)", en: "US · Texas (ERCOT)" }, ci: 334, pue: 1.15, wue: 1.8, off: 1.8, price: 0.069, stress: true },
  "us-az":   { name: { ru: "США · Аризона", en: "US · Arizona" }, ci: 320, pue: 1.20, wue: 2.4, off: 1.8, price: 0.09, stress: true },
  "us-tn":   { name: { ru: "США · Теннесси (Мемфис)", en: "US · Tennessee (Memphis)" }, ci: 420, pue: 1.18, wue: 1.8, off: 1.6, price: 0.08, stress: false },
  "us-la":   { name: { ru: "США · Луизиана", en: "US · Louisiana" }, ci: 336, pue: 1.12, wue: 0.6, off: 1.9, price: 0.075, stress: false },
  "eu-ie":   { name: { ru: "Ирландия · Дублин", en: "Ireland · Dublin" }, ci: 257, pue: 1.12, wue: 0.5, off: 1.5, price: 0.19, stress: false },
  "eu-de":   { name: { ru: "Германия · Франкфурт", en: "Germany · Frankfurt" }, ci: 276, pue: 1.12, wue: 1.2, off: 1.9, price: 0.15, stress: false },
  "eu-fr":   { name: { ru: "Франция · Париж", en: "France · Paris" }, ci: 16, pue: 1.10, wue: 1.1, off: 2.4, price: 0.07, stress: false },
  "eu-se":   { name: { ru: "Швеция · Стокгольм", en: "Sweden · Stockholm" }, ci: 25, pue: 1.08, wue: 0.3, off: 0.8, price: 0.08, stress: false },
  "eu-no":   { name: { ru: "Норвегия · Осло", en: "Norway · Oslo" }, ci: 28, pue: 1.08, wue: 0.3, off: 0.6, price: 0.048, stress: false },
  "eu-pl":   { name: { ru: "Польша · Варшава", en: "Poland · Warsaw" }, ci: 640, pue: 1.25, wue: 1.6, off: 2.4, price: 0.11, stress: false },
  "eu-uk":   { name: { ru: "Великобритания · Лондон", en: "UK · London" }, ci: 217, pue: 1.15, wue: 1.0, off: 1.6, price: 0.21, stress: false },
  "eu-nl":   { name: { ru: "Нидерланды · Амстердам", en: "Netherlands · Amsterdam" }, ci: 194, pue: 1.12, wue: 1.2, off: 1.8, price: 0.15, stress: false },
  "sg":      { name: { ru: "Сингапур", en: "Singapore" }, ci: 400, pue: 1.30, wue: 1.0, off: 2.4, price: 0.27, stress: true },
  "jp":      { name: { ru: "Япония · Токио", en: "Japan · Tokyo" }, ci: 450, pue: 1.20, wue: 1.6, off: 2.1, price: 0.185, stress: false },
  "kr":      { name: { ru: "Южная Корея · Сеул", en: "South Korea · Seoul" }, ci: 430, pue: 1.20, wue: 1.6, off: 2.1, price: 0.12, stress: false },
  "tw":      { name: { ru: "Тайвань", en: "Taiwan" }, ci: 428, pue: 1.15, wue: 1.8, off: 2.2, price: 0.09, stress: true },
  "in":      { name: { ru: "Индия · Мумбаи", en: "India · Mumbai" }, ci: 598, pue: 1.35, wue: 2.6, off: 2.4, price: 0.10, stress: true },
  "au":      { name: { ru: "Австралия · Сидней", en: "Australia · Sydney" }, ci: 520, pue: 1.20, wue: 1.8, off: 2.4, price: 0.11, stress: true },
  "br":      { name: { ru: "Бразилия · Сан-Паулу", en: "Brazil · São Paulo" }, ci: 95, pue: 1.25, wue: 1.6, off: 1.2, price: 0.09, stress: false },
  "za":      { name: { ru: "ЮАР · Йоханнесбург", en: "South Africa · Johannesburg" }, ci: 680, pue: 1.25, wue: 2.0, off: 2.6, price: 0.09, stress: true },
  "ae":      { name: { ru: "ОАЭ · Дубай", en: "UAE · Dubai" }, ci: 450, pue: 1.50, wue: 3.0, off: 2.6, price: 0.11, stress: true },
  "sa":      { name: { ru: "Саудовская Аравия", en: "Saudi Arabia" }, ci: 560, pue: 1.45, wue: 3.0, off: 2.6, price: 0.053, stress: true },
  "cn":      { name: { ru: "Китай · Восточное побережье", en: "China · East coast" }, ci: 550, pue: 1.20, wue: 1.8, off: 2.2, price: 0.09, stress: false },
  "cn-west": { name: { ru: "Китай · Внутренние провинции", en: "China · Inland hubs" }, ci: 600, pue: 1.15, wue: 2.2, off: 2.0, price: 0.05, stress: true },
  "ru":      { name: { ru: "Россия · Москва", en: "Russia · Moscow" }, ci: 380, pue: 1.25, wue: 1.6, off: 2.0, price: 0.087, stress: false },
  "kz":      { name: { ru: "Казахстан", en: "Kazakhstan" }, ci: 600, pue: 1.30, wue: 2.0, off: 2.4, price: 0.05, stress: true }
};

/* Люди, которые это строят: staff × pay / токенов в год */
window.LABS = {
  OpenAI: { staff: 4500, pay: 700000, tokensPerYear: 8e15 },
  Anthropic: { staff: 5300, pay: 600000, tokensPerYear: 6e15 },
  Google: { staff: 6000, pay: 700000, tokensPerYear: 9e16 },
  "Google DeepMind": { staff: 6000, pay: 700000, tokensPerYear: 9e16 },
  Meta: { staff: 3400, pay: 650000, tokensPerYear: 6e15 },
  xAI: { staff: 2200, pay: 600000, tokensPerYear: 4e15 },
  DeepSeek: { staff: 500, pay: 250000, tokensPerYear: 8e15 },
  Mistral: { staff: 500, pay: 300000, tokensPerYear: 1.5e15 },
  "Alibaba/Qwen": { staff: 3500, pay: 220000, tokensPerYear: 1.2e16 },
  Moonshot: { staff: 600, pay: 220000, tokensPerYear: 2e15 },
  "Zhipu/Z.ai": { staff: 1000, pay: 180000, tokensPerYear: 2e15 },
  MiniMax: { staff: 900, pay: 180000, tokensPerYear: 1.2e15 },
  Cohere: { staff: 450, pay: 300000, tokensPerYear: 2e15 },
  Amazon: { staff: 2500, pay: 400000, tokensPerYear: 1.2e16 },
  Microsoft: { staff: 1800, pay: 450000, tokensPerYear: 6e15 },
  NVIDIA: { staff: 4000, pay: 500000, tokensPerYear: 2e15 },
  Ai2: { staff: 200, pay: 250000, tokensPerYear: 1.5e14 },
  Baidu: { staff: 2500, pay: 200000, tokensPerYear: 1e16 },
  Tencent: { staff: 3500, pay: 220000, tokensPerYear: 1e16 },
  ByteDance: { staff: 3000, pay: 220000, tokensPerYear: 1e16 },
  IBM: { staff: 1000, pay: 250000, tokensPerYear: 1e15 },
  TII: { staff: 300, pay: 200000, tokensPerYear: 6e13 },
  AI21: { staff: 200, pay: 250000, tokensPerYear: 5e14 },
  Databricks: { staff: 600, pay: 350000, tokensPerYear: 1.5e15 },
  Nous: { staff: 40, pay: 200000, tokensPerYear: 1e13 },
  Reka: { staff: 120, pay: 280000, tokensPerYear: 5e14 },
  Perplexity: { staff: 600, pay: 350000, tokensPerYear: 1.5e15 },
  StepFun: { staff: 800, pay: 200000, tokensPerYear: 1.2e15 },
  "Meituan/LongCat": { staff: 1200, pay: 220000, tokensPerYear: 1.5e15 },
  "Ant/Ling": { staff: 1500, pay: 220000, tokensPerYear: 1.5e15 },
  iFlytek: { staff: 2000, pay: 180000, tokensPerYear: 8e15 },
  "Black Forest Labs": { staff: 120, pay: 300000, tokensPerYear: 4e14 },
  Stability: { staff: 200, pay: 250000, tokensPerYear: 3e14 },
  Midjourney: { staff: 60, pay: 300000, tokensPerYear: 2e14 },
  Ideogram: { staff: 90, pay: 300000, tokensPerYear: 2e14 },
  Recraft: { staff: 60, pay: 280000, tokensPerYear: 1e14 },
  Runway: { staff: 400, pay: 300000, tokensPerYear: 6e14 },
  Kuaishou: { staff: 1500, pay: 200000, tokensPerYear: 1e15 },
  Sora: { staff: 4500, pay: 700000, tokensPerYear: 8e15 },
  ElevenLabs: { staff: 400, pay: 300000, tokensPerYear: 2e15 },
  Deepgram: { staff: 200, pay: 280000, tokensPerYear: 1e15 },
  AssemblyAI: { staff: 120, pay: 280000, tokensPerYear: 5e14 },
  Cartesia: { staff: 80, pay: 300000, tokensPerYear: 1e14 },
  Suno: { staff: 100, pay: 280000, tokensPerYear: 1e14 },
  Udio: { staff: 60, pay: 280000, tokensPerYear: 8e13 },
  MetaAudio: { staff: 3400, pay: 650000, tokensPerYear: 1e14 },
  Voyage: { staff: 60, pay: 300000, tokensPerYear: 1e15 },
  BAAI: { staff: 300, pay: 120000, tokensPerYear: 1e13 },
  Jina: { staff: 60, pay: 200000, tokensPerYear: 2e13 },
  "Luma AI": { staff: 150, pay: 300000, tokensPerYear: 2e14 },
  Pika: { staff: 60, pay: 280000, tokensPerYear: 8e13 },
  "Shengshu/Vidu": { staff: 500, pay: 220000, tokensPerYear: 3e14 },
  "Lightricks/LTX": { staff: 250, pay: 260000, tokensPerYear: 2e14 }
};

function M(id, name, vendor, cat, params, active, moe, ctx, open, host, accel, price, trainMWh, extra) {
  const m = {
    id: id, name: name, vendor: vendor, cat: cat,
    params: params, active: active, moe: !!moe, ctx: ctx, open: !!open,
    host: host, accel: accel, price: price, trainMWh: trainMWh || 0
  };
  m.lab = window.LABS[vendor];
  return Object.assign(m, extra || {});
}

/* ---------------- мультимодальные модели ---------------- */
window.MODELS_MM = [
  /* картинки: whUnit — ватт-часов на изображение 1024² */
  M("gpt-image-2", "GPT Image 2", "OpenAI", "image", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.053 }, 0, { whUnit: 0.73, note: "1024², medium" }),
  M("gpt-image-2.5-flare", "GPT Image 2.5 Flare", "OpenAI", "image", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.03 }, 0, { whUnit: 0.54 }),
  M("gpt-image-2.5-sunburst", "GPT Image 2.5 Sunburst", "OpenAI", "image", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.07 }, 0, { whUnit: 0.9 }),
  M("dall-e-3", "DALL・E 3", "OpenAI", "image", 12, 0, 0, 0, 0, "us-va", "h100", { unit: 0.04 }, 0, { whUnit: 3.0 }),
  M("midjourney-v7", "Midjourney v7", "Midjourney", "image", 0, 0, 0, 0, 0, "us-va", "h100", { unit: 0.06 }, 0, { whUnit: 1.2 }),
  M("flux-1-schnell", "FLUX.1 schnell", "Black Forest Labs", "image", 12, 0, 0, 0, 1, "us-va", "h100", { unit: 0.003 }, 0, { whUnit: 0.4 }),
  M("flux-1-dev", "FLUX.1 dev", "Black Forest Labs", "image", 12, 0, 0, 0, 1, "us-va", "h100", { unit: 0.025 }, 0, { whUnit: 2.5 }),
  M("flux-1.1-pro", "FLUX 1.1 pro", "Black Forest Labs", "image", 12, 0, 0, 0, 0, "us-va", "b200", { unit: 0.04 }, 0, { whUnit: 3.2 }),
  M("flux-2-pro", "FLUX.2 pro", "Black Forest Labs", "image", 32, 0, 0, 0, 0, "us-va", "b200", { unit: 0.03 }, 0, { whUnit: 5.0 }),
  M("sd-1.5", "Stable Diffusion 1.5", "Stability", "image", 0.86, 0, 0, 0, 1, "us-va", "l40s", { unit: 0.002 }, 0, { whUnit: 0.85 }),
  M("sdxl", "Stable Diffusion XL", "Stability", "image", 3.5, 0, 0, 0, 1, "us-va", "h100", { unit: 0.002 }, 0, { whUnit: 1.18, note: "измерено, 1024²" }),
  M("sdxl-turbo", "SDXL Turbo", "Stability", "image", 3.5, 0, 0, 0, 1, "us-va", "h100", { unit: 0.001 }, 0, { whUnit: 0.1 }),
  M("sd3.5-large", "Stable Diffusion 3.5 Large", "Stability", "image", 8, 0, 0, 0, 1, "us-va", "h100", { unit: 0.02 }, 0, { whUnit: 2.5 }),
  M("ideogram-3", "Ideogram 3", "Ideogram", "image", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.06 }, 0, { whUnit: 3.0 }),
  M("imagen-4", "Imagen 4", "Google", "image", 0, 0, 0, 0, 0, "us-ia", "tpu6e", { unit: 0.04 }, 0, { whUnit: 2.0 }),
  M("firefly-4", "Firefly 4", "Adobe", "image", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.05 }, 0, { whUnit: 2.5 }),
  M("qwen-image", "Qwen-Image", "Alibaba/Qwen", "image", 20, 0, 0, 0, 1, "cn", "h100", { unit: 0.02 }, 0, { whUnit: 4.0 }),
  M("recraft-v3", "Recraft V3", "Recraft", "image", 0, 0, 0, 0, 0, "eu-uk", "h100", { unit: 0.04 }, 0, { whUnit: 2.0 }),
  M("hidream-i1", "HiDream-I1", "HiDream", "image", 17, 0, 0, 0, 1, "us-va", "h100", { unit: 0.03 }, 0, { whUnit: 6.0 }),

  /* видео: whUnit — ватт-часов на секунду видео 720p */
  M("sora-2-pro", "Sora 2 Pro", "Sora", "video", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.30 }, 0, { whUnit: 52.3, note: "измерено, 720p" }),
  M("sora-2", "Sora 2", "Sora", "video", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.10 }, 0, { whUnit: 25 }),
  M("veo-3.1", "Veo 3.1", "Google", "video", 0, 0, 0, 0, 0, "us-ia", "tpu6e", { unit: 0.40 }, 0, { whUnit: 3.85, note: "измерено, 720p" }),
  M("veo-3.1-lite", "Veo 3.1 Lite", "Google", "video", 0, 0, 0, 0, 0, "us-ia", "tpu6e", { unit: 0.08 }, 0, { whUnit: 1.2 }),
  M("runway-gen4.5", "Runway Gen-4.5", "Runway", "video", 0, 0, 0, 0, 0, "us-va", "b200", { unit: 0.12 }, 0, { whUnit: 40.3, note: "измерено, 720p" }),
  M("runway-gen4-turbo", "Runway Gen-4 Turbo", "Runway", "video", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.05 }, 0, { whUnit: 15 }),
  M("kling-4", "Kling 4.0", "Kuaishou", "video", 0, 0, 0, 0, 0, "cn", "h100", { unit: 0.157 }, 0, { whUnit: 12 }),
  M("kling-3", "Kling 3.0", "Kuaishou", "video", 0, 0, 0, 0, 0, "cn", "h100", { unit: 0.09 }, 0, { whUnit: 10 }),
  M("hailuo-3", "Hailuo 3", "MiniMax", "video", 0, 0, 0, 0, 0, "cn", "h100", { unit: 0.10 }, 0, { whUnit: 15 }),
  M("seedance-2.5", "Seedance 2.5", "ByteDance", "video", 0, 0, 0, 0, 0, "cn", "h100", { unit: 0.175 }, 0, { whUnit: 10 }),
  M("wan-3", "Wan 3.0", "Alibaba/Qwen", "video", 0, 0, 0, 0, 1, "cn", "h100", { unit: 0.05 }, 0, { whUnit: 8 }),
  M("wan-2.5", "Wan 2.5", "Alibaba/Qwen", "video", 14, 0, 0, 0, 1, "cn", "h100", { unit: 0.02 }, 0, { whUnit: 6 }),
  M("hunyuan-video", "HunyuanVideo", "Tencent", "video", 13, 0, 0, 0, 1, "cn", "h100", { unit: 0.02 }, 0, { whUnit: 5 }),
  M("ltx-video", "LTX-Video", "Lightricks/LTX", "video", 2, 0, 0, 0, 1, "us-va", "l40s", { unit: 0.005 }, 0, { whUnit: 1.5 }),
  M("grok-imagine", "Grok Imagine 1.5", "xAI", "video", 0, 0, 0, 0, 0, "us-tn", "gb200", { unit: 0.16 }, 0, { whUnit: 8 }),
  M("luma-ray3", "Luma Ray 3", "Luma AI", "video", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.10 }, 0, { whUnit: 12 }),
  M("pika-2.5", "Pika 2.5", "Pika", "video", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.05 }, 0, { whUnit: 10 }),

  /* распознавание речи: ватт-часов на минуту аудио */
  M("whisper-large-v3", "Whisper large-v3", "OpenAI", "audio", 1.55, 0, 0, 0, 1, "us-va", "l40s", { unit: 0.006 }, 0, { whUnit: 0.06, note: "ASR, измерено" }),
  M("whisper-turbo", "Whisper turbo", "OpenAI", "audio", 0.8, 0, 0, 0, 1, "us-va", "l40s", { unit: 0.006 }, 0, { whUnit: 0.03 }),
  M("gpt-4o-transcribe", "GPT-4o transcribe", "OpenAI", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.006 }, 0, { whUnit: 0.027 }),
  M("deepgram-nova-3", "Deepgram Nova-3", "Deepgram", "audio", 0, 0, 0, 0, 0, "us-va", "l40s", { unit: 0.0043 }, 0, { whUnit: 0.02 }),
  M("assemblyai", "AssemblyAI Universal", "AssemblyAI", "audio", 0, 0, 0, 0, 0, "us-va", "l40s", { unit: 0.0025 }, 0, { whUnit: 0.02 }),
  M("parakeet-tdt", "Parakeet TDT 0.6B", "NVIDIA", "audio", 0.6, 0, 0, 0, 1, "us-va", "l40s", { unit: 0.002 }, 0, { whUnit: 0.0036 }),

  /* синтез речи и музыка */
  M("elevenlabs-v4", "ElevenLabs v4", "ElevenLabs", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.08 }, 0, { whUnit: 1.8, note: "TTS, минута речи" }),
  M("openai-tts", "OpenAI TTS", "OpenAI", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.015 }, 0, { whUnit: 0.5 }),
  M("cartesia-sonic-3", "Cartesia Sonic 3", "Cartesia", "audio", 0, 0, 0, 0, 0, "us-va", "l40s", { unit: 0.03 }, 0, { whUnit: 0.4 }),
  M("kokoro-82m", "Kokoro 82M", "Kokoro", "audio", 0.082, 0, 0, 0, 1, "us-va", "l40s", { unit: 0 }, 0, { whUnit: 0.05 }),
  M("suno-v5.5", "Suno v5.5", "Suno", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.10 }, 0, { whUnit: 80, note: "трек" }),
  M("udio", "Udio", "Udio", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.10 }, 0, { whUnit: 70, note: "трек" }),
  M("eleven-music", "Eleven Music 2.5", "ElevenLabs", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.20 }, 0, { whUnit: 30, note: "минута музыки" }),
  M("musicgen-large", "MusicGen Large", "MetaAudio", "audio", 3.3, 0, 0, 0, 1, "us-va", "a100", { unit: 0.01 }, 0, { whUnit: 20 }),
  M("stable-audio-3", "Stable Audio 3", "Stability", "audio", 0, 0, 0, 0, 0, "us-va", "h200", { unit: 0.08 }, 0, { whUnit: 25 }),
  M("lyria-3-pro", "Lyria 3 Pro", "Google", "audio", 0, 0, 0, 0, 0, "us-ia", "tpu6e", { unit: 0.08 }, 0, { whUnit: 50, note: "песня" }),

  /* эмбеддинги: цена за 1M токенов */
  M("text-embedding-3-large", "text-embedding-3-large", "OpenAI", "embed", 0.3, 0.3, 0, 8, 0, "us-va", "h100", { in: 0.13, out: 0, cached: 0 }, 0, { whUnit: 1.5 }),
  M("text-embedding-3-small", "text-embedding-3-small", "OpenAI", "embed", 0.15, 0.15, 0, 8, 0, "us-va", "h100", { in: 0.02, out: 0, cached: 0 }, 0, { whUnit: 0.5 }),
  M("voyage-4-large", "voyage-4-large", "Voyage", "embed", 0.5, 0.5, 0, 32, 0, "us-va", "h100", { in: 0.12, out: 0, cached: 0 }, 0, { whUnit: 2.0 }),
  M("voyage-3.5", "voyage-3.5", "Voyage", "embed", 0.4, 0.4, 0, 32, 0, "us-va", "h100", { in: 0.06, out: 0, cached: 0 }, 0, { whUnit: 1.5 }),
  M("bge-m3", "BGE-M3", "BAAI", "embed", 0.568, 0.568, 0, 8, 1, "cn", "h100", { in: 0.011, out: 0, cached: 0 }, 0, { whUnit: 1.1 }),
  M("e5-large-v2", "E5 Large v2", "Microsoft", "embed", 0.335, 0.335, 0, 1, 1, "us-va", "h100", { in: 0.011, out: 0, cached: 0 }, 0, { whUnit: 0.7 }),
  M("jina-v3", "jina-embeddings-v3", "Jina", "embed", 0.572, 0.572, 0, 8, 1, "eu-de", "h100", { in: 0.02, out: 0, cached: 0 }, 0, { whUnit: 1.1 }),
  M("cohere-embed-4", "Embed v4", "Cohere", "embed", 0.6, 0.6, 0, 128, 0, "us-va", "h100", { in: 0.12, out: 0, cached: 0 }, 0, { whUnit: 0.6 }),
  M("gemini-embedding", "Gemini Embedding", "Google", "embed", 0.6, 0.6, 0, 2, 0, "us-ia", "tpu6e", { in: 0.15, out: 0, cached: 0 }, 0, { whUnit: 0.6 })
];
