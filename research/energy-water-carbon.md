# AI energy, water and carbon — measured data, December 2026

Energy in Wh at the meter unless stated. Conversion: 1 Wh = 3,600 J. "Facility" = IT energy × PUE (cooling, power conversion, idle machines). "GPU/IT only" excludes facility overhead. Every row carries its basis: **measured** (instrumented), **reported** (company statement), **modelled** (bottom-up arithmetic), **estimated** (third-party, unknown method).

Key calibration points, all late-2025 / 2026 first-party data:
- Google: median Gemini Apps prompt **0.24 Wh / 0.03 gCO2e / 0.26 mL** (May 2025).
- OpenAI: median ChatGPT+Codex query **0.33 Wh**, mean **2.9 Wh**, p90 **2.7 Wh** (July 2026).
- Mistral: **1.14 gCO2e / 45 mL** per 400-token response over life cycle.
- These three are 10-40× lower than the 2023 "3 Wh per query" folklore, because the folklore assumed 4,000 input + 2,000 output tokens on A100s.

---

## 1. Published measurements per query / per 1,000 tokens

| Model / product | Wh per query | Tokens per query | Wh per 1k output tokens | Basis | Source |
|---|---|---|---|---|---|
| Gemini Apps, median prompt (May 2025) | **0.24** | n/p (median prompt) | n/p | reported, full stack incl. idle + PUE | https://arxiv.org/abs/2508.15734 |
| Gemini Apps, active chips only | 0.10 | same prompt | n/p | reported, narrower boundary | https://arxiv.org/abs/2508.15734 |
| Gemini Apps, 1 yr earlier | 7.9 (0.24 × 33) | — | — | implied by "33× reduction" | https://arxiv.org/abs/2508.15734 |
| ChatGPT + Codex, median (Jul 2026) | **0.33** | n/p | n/p | measured by operator, 27% of fleet capacity | https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf |
| ChatGPT + Codex, mean | **2.9** | n/p (power-user skew) | n/p | measured | same |
| ChatGPT + Codex, p90 | 2.7 | n/p | n/p | measured | same |
| ChatGPT, average (Altman, Jun 2025) | 0.34 | n/p | n/p | stated, no method | cited in https://somaai.earth/ai-footprint/answers/ai-environmental-impact-statistics |
| GPT-4o | **0.3** (range 0.1–4) | 500 out, 100B active params | 0.6 | modelled, H100 @ 10% util, 1,050 W/GPU | https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use |
| GPT-4o, 10k-token input | 2.5 | 10k in + 500 out | — | modelled | same |
| GPT-4o, 100k-token input | ~40 | 100k in + 500 out | — | modelled | same |
| GPT-4o (Jegham et al.) | 0.42 (0.37 w/o DC overhead) | 100 in / 300 out | 1.4 | modelled + measured calib. | https://arxiv.org/abs/2505.09838 |
| Frontier models >200B on H100, median | **0.31** (IQR 0.16–0.60) | 300 out | 1.03 | modelled, production batching | https://arxiv.org/abs/2509.20241 (Joule 2026) |
| Same, test-time scaling (5,000 out) | **3.91** (IQR 2.15–7.05) | 5,000 out | 0.78 | modelled | same |
| Llama 3.1 405B | 0.39 (IQR 0.19–0.68) | 300 out | 1.3 | modelled (Joule Table 1) | https://arxiv.org/abs/2509.20241 |
| Llama 3.1 405B FP8, heavily batched 8×H100 | 0.21 (range 0.12–1.42 over 15 configs) | 367 out | 0.57 | measured, GPU energy only | https://ml.energy/leaderboard/ (v3.0) |
| Llama 3.1 405B (MIT TR, 3,353 J GPU ×2) | 1.86 | n/p | — | measured GPU, ×2 for host | https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/ |
| Llama 3.1 8B (MIT TR, 57 J ×2) | 0.032 | n/p | — | measured GPU, ×2 | same |
| Llama 3.1 8B (ML.ENERGY v3, bs=64) | — | — | 0.033 (0.12 J/token) | measured, GPU only | https://ml.energy/blog/measurement/energy/llm-inference-energy-a-longitudinal-analysis |
| Llama 3.1 70B (ML.ENERGY v3) | — | — | ~0.08–0.11 (0.3–0.4 J/token) | measured, GPU only | same |
| DeepSeek-V3, typical question | 0.51 | n/p | n/p | benchmark | https://theaifootprint.com/model/deepseekv3 |
| DeepSeek-V3, short (100 in/300 out) | 2.78 | 400 | 9.3 | modelled/measured harness | https://howmanyprompts.com/en/compare/raisonnement-vs-standard |
| DeepSeek-V3, medium (1k/1k) | 8.86 (2.2 on Azure) | 2,000 | 8.9 | modelled | same |
| DeepSeek-R1, short (100 in/300 out) | 19.25 | 400 | 64 | modelled | same |
| DeepSeek-R1 on own servers, 10k in/1.5k out | 29.1 (17 gCO2e) | 11,500 | 25 | modelled | https://arxiv.org/abs/2505.09838 |
| Claude Haiku 4.5, 1 conversation (1 Q + 1–2 follow-ups) | 0.08 | ~600–900 | ~0.1 | estimated (CLEER) | https://projetcelsius.com/en/blog/claude-carbon-footprint |
| Claude Sonnet 5, conversation | 0.83 | ~600–900 | ~1.0 | estimated (CLEER) | same |
| Claude Opus 5, conversation | 1.61 | ~600–900 | ~1.9 | estimated (CLEER) | same |
| Claude Fable 5, conversation | 2.80 | ~600–900 | ~3.3 | extrapolated (CLEER) | same |
| Claude Opus 5, 1–2 h agent session | 43 | 10⁵–10⁶ | — | estimated | same |
| GPT-5.6 Luna / Terra / Sol, conversation | 0.17 / 0.55 / 1.36 | ~600–900 | — | estimated (CLEER) | same |
| Gemini 3.7 Flash, conversation | 0.50 | ~600–900 | — | estimated (CLEER) | same |
| Mistral Large 2, 400-token response | energy n/p per response; **1.14 gCO2e, 45 mL water** | 400 out | — | LCA (Carbone 4/ADEME) | https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai |
| Grok 4 / Grok | **no measured figure exists** | — | — | class estimate ~0.3–1.4 Wh | https://aiwateruse.org/companies/xai |
| Luccioni 2023 benchmark, 10-token generations | 0.047 per inference (0.047 kWh/1,000) | 10 out | 4.7 | measured, 8×A100 incl. idle | https://arxiv.org/abs/2311.16863 |
| MLPerf-style AI Energy Score | metric is **Wh per 1,000 queries** | task-defined | — | measured | https://huggingface.github.io/AIEnergyScore/ |
| SemiAnalysis InferenceMAX, gpt-oss-120B, H100 | 0.31 per 1k (900k tok/s per utility MW) | — | 0.31 | measured throughput/MW | https://inferencex.semianalysis.com/blog/inferencemax-open-source-inference-benchmarking |
| Same, B200 | 0.10 per 1k (2.8M tok/s per MW) | — | 0.10 | measured | same |

Derived scaling rules that reproduce most published numbers:
- decode energy ≈ 2 × N_active × batch_overhead / (FLOP/s × MFU); at production batching the marginal cost is ~0.3–1 J per output token for 100–400B active params.
- prefill dominates long prompts: 10k input tokens ≈ 2–3 Wh on a frontier model; 100k ≈ 30–40 Wh.
- reasoning/test-time scaling: 15× more tokens ≈ 13× more energy (Joule 2026).
- per-1k-token range across the literature: **0.03 Wh (8B, batched) → 64 Wh (R1, short query)**, i.e. three orders of magnitude driven by model size, batching and token mix.

Contradiction to keep visible: Google's own two boundaries differ 2.4× on the same prompt (0.10 vs 0.24 Wh); OpenAI's median vs mean differ 8.8×. Never quote a single "Wh per query" without median/mean and boundary.

---

## 2. Training energy and carbon

| Model | Compute | Energy (MWh) | tCO2e | Basis | Source |
|---|---|---|---|---|---|
| GPT-3 175B | 10k V100, 14.8 days | 1,287 | 552 | modelled (Patterson) | https://arxiv.org/abs/2104.10350 |
| GPT-4 | 2.1e25 FLOP | **~50,000** (50 GWh) | ~2,000–20,000 depending on grid | estimated | https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/ |
| BLOOM 176B | 1.08M GPU h | ~433 | 24.7 (dynamic) / 50.5 (+embodied) | reported | https://arxiv.org/abs/2211.02001 |
| Llama 3 8B+70B | 7.7M H100 h | ~10,000 (derived) | 2,290 location-based / 0 market-based | reported | https://github.com/meta-llama/llama-models/blob/main/models/llama3/MODEL_CARD.md |
| Llama 3.1 405B | 30.84M H100 h | ~39,000 (derived: 0.7 kW ×2.03 non-GPU ×1.2 PUE ×0.75 avg draw) | **8,930** location-based | reported | https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md |
| Llama 3.1 family (8B/70B/405B) | 39.3M H100 h | — | 11,390 location-based / 0 market-based | reported | same |
| DeepSeek-V3 | 2.788M H800 h, $5.6M | ~3,600 (derived, not disclosed) | ~2,000 at 0.55 kg/kWh | reported GPU-h, energy derived | https://arxiv.org/abs/2412.19437 |
| DeepSeek-R1 | V3 base + RL stage (~0.2M H800 h) | ~3,900 (derived) | ~2,150 | reported GPU-h, energy derived | https://arxiv.org/abs/2501.12948 |
| Grok 4 | 246M H100 h | **310,000** (310 GWh) | **154,000** (gas, 0.49 kg/kWh) | modelled (Epoch) | https://epoch.ai/data-insights/grok-4-training-resources |
| Mistral Large 2 | n/p | n/p | **20,400** (training + 18 months ops, life cycle) | reported LCA | https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai |
| Gemini (any) | not disclosed | not disclosed | not disclosed | — | https://arxiv.org/abs/2508.15734 (training explicitly excluded) |
| Claude (any) | not disclosed | not disclosed | not disclosed; S-1 has no environmental figure at all | — | https://azvai.com/en/is-claude-sustainable |

Ratios worth using: training ≈ 10–100× the annual energy of one large inference fleet for a frontier run; Grok 4's 310 GWh equals ~1.4× Google's whole 2024 Gemini serving estimate for a year at 1e9 queries/day scale (0.24 Wh × 3.65e11 ≈ 88 GWh). Training is a one-off and amortises to near-zero per query at consumer scale, but never to zero per model.

---

## 3. Datacenter efficiency: PUE, WUE, water factors

| Operator | PUE | Period | WUE, on-site (L/kWh IT) | Period | Source |
|---|---|---|---|---|---|
| Meta | **1.08** | 2024 | 0.19 | 2024 | https://megawattindex.com/pue-benchmarks |
| Google | **1.09** | 2025 TTM (1.09 also Q2 2026) | **1.15** (LLM-serving DCs, ISO Cat 2) | 2024 | https://datacenters.google/efficiency/ ; https://arxiv.org/abs/2508.15734 |
| AWS | 1.14 | 2025 | 0.12 (0.15 in 2024) | 2025 | https://megawattindex.com/pue-benchmarks |
| Microsoft | 1.17 | FY25 (Jul 24–Jun 25) | 0.27 (0.30 FY24) | FY25 | https://datacenters.microsoft.com/sustainability/efficiency/ |
| Oracle (OCI) | ~1.2–1.3 (not published as fleet figure) | 2024–26 | n/p | — | — |
| xAI Colossus | ~1.2 (Epoch assumption, on-site gas turbines) | 2025 | n/p; gas generation 0.6 L/kWh | — | https://epoch.ai/data-insights/grok-4-training-resources |
| CoreWeave | not published; colo designs 1.15–1.3 | 2026 | n/p | — | https://docs.coreweave.com/platform/regions/all-availability-zones |
| Alibaba Cloud (self-built) | **1.187** (1.190 prior yr) | FY2026 | n/p | — | https://data.alibabagroup.com (2026 ESG report) |
| ByteDance Ulanqab | **<1.15** | 2024–26 | n/p | — | https://rack-density.com/dc/world/cn/bytedance-ulanqab/ |
| Alibaba Zhangbei | ~1.09–1.2 (state media) | 2021–26 | n/p | — | https://rack-density.com/dc/world/cn/alibaba-zhangbei |
| Digital Realty / Equinix / QTS / Iron Mountain | 1.38 / 1.37 / 1.38 / 1.41 | 2025 | 0.59 / 0.91 / 0.44 / 0.82 | 2025 | https://megawattindex.com/pue-benchmarks |
| US industry average | 1.40 | 2023 (LBNL) | 0.36 (LBNL) / ~1.8 (alternative est.) | 2023 | same |

Water factors (this is where most published footprints diverge):

| Factor | Value | Note |
|---|---|---|
| On-site evaporative cooling, US average | **~1.8 L/kWh IT** | Berkeley Lab / Reig; ecogpt index |
| Google fleet WUE (evaporative-heavy) | 1.15 L/kWh | highest of hyperscalers |
| AWS (outside-air + closed loop) | 0.12–0.15 L/kWh | lowest disclosed |
| Microsoft (zero-water designs since Aug 2024) | 0.27 → falling | closed loop |
| Meta | ~0.19 L/kWh | derived |
| Off-site water to generate 1 kWh, US grid average | **~1.8 L/kWh** | thermoelectric + hydro evaporation |
| Off-site water per kWh, OpenAI measured (US sites, hydro reservoir evaporation counted) | **2.76 L/kWh** (0.91 mL / 0.33 Wh); 1.67 L/kWh without hydro | derivable from OpenAI report |
| Off-site water, gas-fired generation | **0.6 L/kWh** (158 gal/MWh) | Epoch, Grok 4 |
| Cooling tower evaporation, rule of thumb | 1.5–3.0 L/kWh IT; ~0 for direct-liquid/closed-loop | design dependent |
| WUEsource identity | WUE_src = EWIF × PUE + WUE_site | EWIF = energy water intensity factor |

Rule: a dry (closed-loop) site trades ~1.5 L/kWh of on-site water for ~0.1–0.2 extra kWh/kWh of electricity (PUE penalty), which at 1.8 L/kWh off-site is roughly water-neutral and carbon-positive. Google's 2025 freshwater consumption: 10.9 billion US gallons (+34% y/y), all DCs and offices.

---

## 4. Grid carbon intensity and water stress by AI region

Grid values: national from Ember/OWID 2025 (gCO2e/kWh, location-based, lifecycle of combustion only); US subregions from EPA eGRID2023 Rev2 (kg/kWh → g/kWh); Google Cloud regions from Google's 2025 region-carbon dataset (Electricity Maps hourly average).

| Region | gCO2e/kWh | Water stress (Aqueduct band ≈) | Source |
|---|---|---|---|
| US — PJM / Northern Virginia (RFCE) | **272** (eGRID) / 343 (Google us-east4) | Medium-high (3.0) | https://emission-factors.com/guides/egrid-subregion-emission-factors.html |
| US — Virginia, Dominion zone | ~290–350 (hourly varies) | Medium-high | https://www.electricitymaps.com |
| US — Oregon (NWPP / us-west1) | **98** (Google) / 288 (NWPP avg) | Low (1.2) | https://github.com/GoogleCloudPlatform/region-carbon-info |
| US — Iowa (MRO / us-central1) | **432** (Google) / 420 (MROW) | Medium-low (2.2) | same |
| US — Texas ERCOT (ERCT) | **334** | High (3.9) | https://emission-factors.com/guides/egrid-subregion-emission-factors.html |
| US — Arizona (AZNM) | **320** | Extremely high (5.0) | same |
| US — Wisconsin (MROE) | 637 | Low (1.5) | same |
| US — Georgia (SRSO) | 384 | Low-medium (2.0) | same |
| US — Louisiana (SRMV) | 336 | Low-medium (2.0) | same |
| US — Upstate New York (NYUP) | 110 | Low (1.4) | same |
| US average | 384 | — | https://ourworldindata.org/grapher/carbon-intensity-electricity |
| Ireland | **257** | Low (1.5) | same |
| Germany (Frankfurt) | **330** national / 276 Google europe-west3 | Medium (2.8) | same |
| Netherlands (Eemshaven) | **254** / 194 Google europe-west4 | Medium-high (3.5) | same |
| UK (London) | **217** / 109 Google europe-west2 | Medium-high (3.2) | same |
| Sweden | **35** / 19 Google europe-north2 | Low (1.0) | same |
| Norway | **28** | Low (0.8) | same |
| Finland | **57** / 30 Google europe-north1 | Low (1.2) | same |
| France | **41** / 16 Google europe-west9 | Medium (2.9) | same |
| Spain | **154** / 96 Google europe-southwest1 | High (4.0) | same |
| Poland (Warsaw) | **589** / 499 Google europe-central2 | Medium (2.6) | same |
| Belgium | 150 / 126 Google europe-west1 | Medium-high (3.3) | same |
| Singapore | **497** / 366 Google asia-southeast1 | Extremely high (5.0) | same |
| Japan (Tokyo) | **477** / 449 Google asia-northeast1 | Medium (2.7) | same |
| South Korea (Seoul) | **417** / 359 Google | High (3.8) | same |
| Taiwan | **633** / 428 Google asia-east1 | High (3.9) | same |
| Australia (Sydney) | **525** / 468 Google | Medium-high (3.3) | same |
| India (Mumbai) | **670** / 598 Google asia-south1 | Extremely high (5.0) | same |
| Brazil (São Paulo) | **110** / 73 Google | Low-medium (1.8) | same |
| South Africa (Johannesburg) | **699** / 641 Google | High (3.7) | same |
| UAE (Abu Dhabi/Dubai) | **468** (2024) | Extremely high (5.0) | https://ourworldindata.org/grapher/carbon-intensity-electricity |
| Saudi Arabia | **582** | Extremely high (5.0) | same |
| China — national | **525** | North China: extremely high (4.8); south: low-medium | same |
| China — North Hebei (Jibei, Zhangbei) | ~550–650 (est.) | Extremely high | regional grid, estimate |
| China — Inner Mongolia (Mengxi, Ulanqab/Hohhot) | ~650–750 (est.) | Medium-high | regional grid, estimate |
| China — Ningxia/Gansu (west) | ~450–600 (est.) | Extremely high | regional grid, estimate |
| China — Guizhou/Guangdong south | ~350–550 (est.) | Low-medium | regional grid, estimate |
| Russia (Moscow) | **450** | Low (1.4) | same |
| Kazakhstan | **805** | High (3.6) | same |
| Qatar / Kuwait / Oman | 582 / 635 / 544 | Extremely high | same |
| Israel | 493 | Extremely high | same |
| Mexico | 474 | High | same |
| Canada (Ontario) | **191** national; Ontario 11–74 | Low | same |

Water stress is the 0–5 baseline water stress score (0–1 low, 1–2 low-medium, 2–3 medium, 3–4 high, 4–5 extremely high) from WRI Aqueduct 4.0 at basin/provincial resolution, mapped to state/country centroids here — treat as a flag, not a site number (https://www.wri.org/data/aqueduct-global-maps-40-data).

Highest-risk pairings actually in the 2026 build-out: Arizona (AZNM 320 g, water 5/5), Texas ERCOT (334 g, 3.9/5), UAE/Saudi Stargate (468–582 g, 5/5), north China (550–750 g, 4.8/5), India (670 g, 5/5). Cleanest: Sweden/Norway (19–35 g, ~1/5), France (16–41 g), Oregon (98 g), upstate New York (110 g).

---

## 5. Datacenter locations per provider

| Provider | Region / site | Country | Grid gCO2e/kWh | Water stress | PUE |
|---|---|---|---|---|---|
| OpenAI (Azure + Stargate) | Abilene, TX (Stargate I) | US | 334 | High | ~1.2 (design) |
| OpenAI | Milam County, TX | US | 334 | High | n/p |
| OpenAI | Shackelford County, TX | US | 334 | High | n/p |
| OpenAI | Doña Ana County, NM | US | 320 (AZNM/WECC) | Extremely high | n/p |
| OpenAI | Port Washington, WI | US | 637 (MROE) | Low | n/p (closed loop) |
| OpenAI | Lordstown / Pike County, OH | US | 416 (RFCW) | Medium | n/p |
| OpenAI | Saline Township, MI | US | 443 (RFCM) | Low-medium | n/p |
| OpenAI | Stargate Norway, Kvandal/Narvik (Nscale+Aker) | Norway | 28 | Low | n/p (hydro, air-cooled) |
| OpenAI | Stargate UAE, Abu Dhabi (G42) | UAE | 468 | Extremely high | n/p |
| OpenAI | Azure West Europe / Sweden Central (API traffic) | NL / SE | 254 / 35 | Med-high / Low | Azure n/p |
| Anthropic (AWS + partners) | us-east-1, N. Virginia | US | 343 | Medium-high | 1.14 (AWS fleet) |
| Anthropic | us-west-2, Morrow County, OR | US | 98 | Low | 1.14 |
| Anthropic | Project Rainier, New Carlisle, IN (AWS, ~2.2 GW) | US | 416 (RFCW) | Medium | 1.14 |
| Anthropic | Madison / Ridgeland, MS (AWS) | US | 336 | Low-medium | 1.14 |
| Anthropic | Lake Mariner, Barker, NY (210 MW) | US | 110 | Low | n/p |
| Anthropic | River Bend, LA (245 MW, 2027) | US | 336 | Low-medium | n/p |
| Anthropic | Abernathy / Barber Lake, TX | US | 334 | High | n/p |
| Anthropic | Colossus 1 & 2, Memphis TN (SpaceXAI, 340 MW / 1.25 GW) | US | ~490 (on-site gas) | Medium | ~1.2 |
| Google | us-central1, Council Bluffs, Iowa | US | 432 (CFE 88%) | Medium-low | 1.08 |
| Google | us-east4, Loudoun County, VA | US | 343 (CFE 57%) | Medium-high | 1.08 |
| Google | us-west1, The Dalles, OR | US | 98 (CFE 83%) | Low | 1.06 |
| Google | europe-west4, Eemshaven | NL | 194 (CFE 82%) | Medium-high | 1.07 |
| Google | europe-west1, St. Ghislain | BE | 126 (CFE 79%) | Medium-high | 1.08 |
| Google | europe-west3, Frankfurt | DE | 276 (CFE 70%) | Medium | 1.09 (fleet) |
| Google | europe-north1, Hamina | FI | 30 (CFE 98%) | Low | 1.09 |
| Google | asia-east1, Changhua County | TW | 428 (CFE 15%) | High | 1.09 |
| Google | asia-south1, Mumbai | IN | 598 (CFE 20%) | Extremely high | 1.09 |
| Google | europe-west9, Paris | FR | 16 (CFE 96%) | Medium | 1.09 |
| Meta | Prineville, OR | US | ~150 (NWPP 288) | Low | 1.08 |
| Meta | Altoona, IA | US | 420 (MROW) | Medium-low | 1.08 |
| Meta | Richland Parish, LA (Hyperion, 5 GW IT) | US | 336 | Low-medium | 1.08 (closed-loop glycol) |
| Meta | Temple, TX / Rosemount, MN | US | 334 / 420 | High / Low | 1.08 |
| Microsoft | Fairwater, Mount Pleasant, WI (369 MW IT, 442 MW facility) | US | 637 | Low | 1.17 |
| Microsoft | Fairwater, Atlanta, GA (636 MW IT, 859 MW facility, 140 kW/rack) | US | 384 | Low-medium | 1.17 |
| Microsoft | Goodyear, AZ / Quincy, WA / Dublin, IE | US / IE | 320 / 288 / 257 | Ext. high / Low / Low | 1.17 |
| xAI | Colossus 1, Memphis TN (340 MW) | US | ~490 on-site gas; TVA grid ~350 | Medium | ~1.2 |
| xAI | Colossus 2, Memphis / Southaven MS (1.25 GW → 1.78 GW 2027) | US | same | Medium | ~1.2 |
| DeepSeek | Hangzhou (training on H800 clusters; inference in-house) | CN | 525 national; East China ~550–600 | Low-medium | n/p |
| Alibaba | Zhangbei, Hebei (Jibei grid, 50%+ renewables) | CN | ~550–650 | Ext. high | 1.09–1.20 |
| Alibaba | Ulanqab / Hohhot, Inner Mongolia (Mengxi) | CN | ~650–750 | Medium-high | 1.187 fleet |
| ByteDance | Ulanqab, Inner Mongolia | CN | ~650–750 | Medium-high | <1.15 |
| ByteDance | Zhangjiakou, Hebei | CN | ~550–650 | Ext. high | n/p |
| Mistral | Essonne / Paris region (own + Scaleway) | FR | 16–41 | Medium | n/p |
| Mistral | Borlänge, Sweden (EcoDataCenter, 23 MW, 2027, Vera Rubin) | SE | ~19–35 | Low | n/p (heat reuse) |
| CoreWeave | Denton TX (262 MW), Helios Afton TX (132→528 MW) | US | 334 | High | colo ~1.2–1.3 |
| CoreWeave | Chester, VA (82 MW) | US | 343 | Medium-high | 1.2–1.3 |
| CoreWeave | Ellendale, ND (68→400 MW) | US | 420 (MROW) | Low | 1.2–1.3 |
| CoreWeave | Falun/Stockholm SE, Kristiansand NO, Vennesla NO | SE/NO | 19–35 / 28 | Low | ~1.1 |
| CoreWeave | Barcelona/Alava ES, Crawley/London UK | ES/UK | 154 / 217 | High / Med-high | ~1.2 |

Location caveats: OpenAI does not disclose which Azure regions serve which model; Anthropic's S-1 says some planned sites run **dedicated on-site gas generation** (fuel cost passed through, uncapped); Meta Hyperion is backed by 10 Entergy gas plants (3 approved, 7 proposed, 5,278 MW); xAI Memphis ran on mobile gas turbines during Grok 4 training.

---

## 6. Physical constants and formulas

| Component | Power | Dense throughput | FLOP/J (dense) |
|---|---|---|---|
| H100 SXM | 700 W TDP; **1,275 W/GPU** in a DGX H100 (10.2 kW/server) | 989 TFLOPS BF16, 1,979 TFLOPS FP8 | 1.41 TFLOP/J BF16, 2.83 FP8 |
| H200 SXM | 700 W | 989 TFLOPS BF16 | 1.41 TFLOP/J |
| B200 | 1,000 W (SemiAnalysis: 1.4 kW for MI355X comparison) | 2.25 PFLOPS BF16 dense, 9 PFLOPS FP4 | 2.25 TFLOP/J BF16, 9 FP4 |
| GB200 NVL72 | **120 kW/rack** nominal, 130–132 kW observed → 72 GPUs ≈ 1.7–1.83 kW/GPU | 9–10 PFLOPS FP4/GPU dense (720 PFLOPS/rack) | ~6 TFLOP/J FP4 at rack level |
| GB300 NVL72 | **132–140 kW/rack** | higher FP4 | ~8–10 TFLOP/J |
| TPU v5p | ~450 W (third-party; Google does not publish TDP) | 459 TFLOPS BF16 | ~1.0 TFLOP/J |
| TPU v4 | ~200–250 W (est.) | 275 TFLOPS BF16 | ~1.2 TFLOP/J |
| H100 server overhead | 2.03× GPU power for CPU/NIC/switch/etc. (Epoch, xAI Colossus) | — | — |
| Rack overhead | +1.2× PUE typically; 1.08–1.17 hyperscale, 1.4 US average | — | — |

Formulas (use these, they reproduce the measured numbers within ±30%):

```
E_query_facility_Wh = P_node_kW × t_seconds / 3600 × PUE
t_seconds ≈ (2 × N_active × N_out) / (FLOP_per_s × MFU × batch_efficiency)

decode energy per token ≈ 2 × N_active / (FLOP_per_s × MFU)   [J]
  H100, 100B active, MFU 10%, 1,050 W → 2e11/9.89e13/0.10 ≈ 20 ms → 0.006 Wh/token GPU,
  ×2.03 server ×1.2 PUE ≈ 0.014 Wh/token → 0.3 Wh per 500-token answer (Epoch)

E_total = E_train + Σ E_inference
E_per_query(all-in) = E_inference + E_train / N_queries_over_lifetime

Water (L) = E_IT_kWh × (WUE_site + EWIF × PUE)
  EWIF US ≈ 1.8 L/kWh, gas ≈ 0.6 L/kWh, hydro-heavy ≈ 2–3 L/kWh with reservoir evaporation

CO2e (g) = E_facility_kWh × CI_gCO2e_per_kWh
```

MFU reality check: Llama 3 405B trained at **38–43% BF16 MFU** on 16k H100s (Meta model card); inference MFU is far lower, 5–15% at production batch sizes, which is why Epoch's 10% assumption is reasonable and why SemiAnalysis prefers tokens/s per provisioned MW over J/token.

Training amortisation, worked: Grok 4's 310 GWh over 1e9 queries = **0.31 kWh/query**; over 1e12 queries = 0.31 Wh/query (same order as inference itself); over 1e13 = 0.03 Wh. GPT-4's 50 GWh is 50 Wh/query at 1e9 queries and 0.05 Wh at 1e12. Rule of thumb: training is negligible per query only above ~10¹¹–10¹² lifetime queries.

Reference totals for scale-checking: all data centres used **415 TWh in 2024** (1.5% of world electricity), projected ~945 TWh by 2030 (IEA, Apr 2025); US data centres 176 TWh in 2023 = 4.4% of US electricity (LBNL/DOE, Dec 2024); AI data centres ~11 TWh in 2024 (Goldman Sachs). Google's fleet PUE 1.09 means overhead is only 9%; at 0.24 Wh/query, 1e9 queries/day = 0.24 GWh/day = 88 GWh/yr.

---

## 7. Sources

Primary / first-party
- Google, *Measuring the environmental impact of delivering AI at Google Scale* (Elsworth et al., 21 Aug 2025) — https://arxiv.org/abs/2508.15734 · https://services.google.com/fh/files/misc/measuring_the_environmental_impact_of_delivering_ai_at_google_scale.pdf
- OpenAI, *How much water and electricity does AI use?* + technical report (9 Dec 2026) — https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf
- Mistral AI, LCA of Mistral Large 2 (Jul 2025) — https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai
- Meta, Llama 3 / 3.1 model cards — https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md
- Google datacenter PUE — https://datacenters.google/efficiency/
- Google Cloud region carbon data (CSV, 2024/2025) — https://github.com/GoogleCloudPlatform/region-carbon-info
- Microsoft datacenter efficiency (PUE/WUE) — https://datacenters.microsoft.com/sustainability/efficiency/
- AWS sustainability / WUE — https://sustainability.aboutamazon.com/products-services/aws-cloud
- Alibaba 2026 ESG report (PUE 1.187, 9.31 TWh purchased) — https://data.alibabagroup.com
- Meta Richland Parish / Hyperion — https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/
- Anthropic S-1 analysis (no environmental disclosure; on-site gas) — https://azvai.com/en/is-claude-sustainable
- DeepSeek-V3 technical report — https://arxiv.org/abs/2412.19437 ; R1 — https://arxiv.org/abs/2501.12948

Modelled / academic
- Epoch AI, *How much energy does ChatGPT use?* (7 Feb 2025) — https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use
- Epoch AI, *What did it take to train Grok 4?* (12 Sep 2025) — https://epoch.ai/data-insights/grok-4-training-resources
- Oviedo et al. (Microsoft), *Energy Use of AI Inference, Efficiency Pathways, and Test-Time Scaling*, Joule 2026 — https://arxiv.org/abs/2509.20241
- Jegham et al., per-query model estimates (May 2025) — https://arxiv.org/abs/2505.09838
- CLEER database / Projet Celsius Claude analysis (Sep–Nov 2026) — https://projetcelsius.com/en/blog/claude-carbon-footprint
- ML.ENERGY Leaderboard v3 + longitudinal analysis — https://ml.energy/leaderboard/ · https://ml.energy/blog/measurement/energy/llm-inference-energy-a-longitudinal-analysis
- AI Energy Score — https://huggingface.github.io/AIEnergyScore/
- SemiAnalysis InferenceMAX — https://inferencex.semianalysis.com/blog/inferencemax-open-source-inference-benchmarking
- SemiAnalysis, *AI Datacenter Energy Dilemma* (DGX H100 10.2 kW) — https://semianalysis.com/2024/03/13/ai-datacenter-energy-dilemma-race
- Patterson et al., GPT-3 carbon — https://arxiv.org/abs/2104.10350
- Luccioni et al., BLOOM — https://arxiv.org/abs/2211.02001 ; 2023 inference benchmark — https://arxiv.org/abs/2311.16863
- Strubell et al. 2019 (NLP training carbon)

Reference data
- Ember / Our World in Data, carbon intensity of electricity (2025) — https://ourworldindata.org/grapher/carbon-intensity-electricity
- EPA eGRID2023 Rev2 subregion factors — https://emission-factors.com/guides/egrid-subregion-emission-factors.html · https://epa.gov/egrid/summary-data
- Megawatt Index PUE/WUE benchmarks (168 published figures) — https://megawattindex.com/pue-benchmarks
- ecogpt, WUE explainer (AWS 0.15 / MS 0.30 / Google 1.15 / US 1.8) — https://ecogpt.co/blog/what-wue-means-and-why-0-15-and-1-15-both-count-as-good
- SOMA AI, consolidated statistics with boundaries (Dec 2026) — https://somaai.earth/ai-footprint/answers/ai-environmental-impact-statistics
- WRI Aqueduct 4.0 water risk — https://www.wri.org/data/aqueduct-global-maps-40-data
- IEA, *Energy and AI* (Apr 2025): 415 TWh 2024 → ~945 TWh 2030 — https://www.iea.org/reports/energy-and-ai
- LBNL/DOE, US data centre energy (Dec 2024) — https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report
- Epoch AI, Stargate site tracker — https://epoch.ai/publications/openai-stargate-where-the-us-sites-stand
- Stargate site list — https://stargate.how/location
- CoreWeave availability zones — https://docs.coreweave.com/platform/regions/all-availability-zones
- Microsoft Fairwater (Wisconsin + Atlanta, 140 kW/rack) — https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/
- Mistral–EcoDataCenter Borlänge (23 MW, 2027) — https://www.datacenterdynamics.com/en/news/french-ai-firm-mistral-signs-12bn-deal-to-build-ecodatacenter-facility-in-sweden/
- Anthropic compute sites — https://intelligenceprogress.com/data-centers/companies/anthropic
- Google TPU v5p specs (459 TFLOPS BF16) — https://cloud.google.com/tpu/docs/v5p
- xAI Colossus power — https://en.wikipedia.org/wiki/Colossus_(data_center)
