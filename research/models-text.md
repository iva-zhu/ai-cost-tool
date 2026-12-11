# Text / chat / reasoning / code LLMs — cost catalog

Snapshot: **December 2026**. `params_*` in billions; `?` = vendor does not publish (class estimate in notes).
`params_active_B` = parameters touched per token (MoE top-k + shared); equals total for dense models.
`context_k` in thousands of tokens. `open/closed` = weights available vs API-only.

---

## 1. Model catalog

| id | name | vendor | kind | params_total_B | params_active_B | dense/moe | context_k | open/closed | provider_hosting | notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `gpt-6.2-astra` | GPT-6.2 Astra | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | Flagship, released 2026-11-17; $8/$40 per 1M, cached $0.40; max out 128K; knowledge cutoff May 2026 |
| `gpt-6.2-sol` | GPT-6.2 Sol | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-11-17; $2/$10; "everyday work / agents at scale" tier |
| `gpt-6.1-sol` | GPT-6.1 Sol | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-09-29; $2/$10; still the price/perf pick for many evals |
| `gpt-6.1-terra` | GPT-6.1 Terra | OpenAI | chat | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-10-26; $1/$5; vision + computer use, "nonelowmediumhighxhighmax" effort ladder |
| `gpt-6-astra` | GPT-6 Astra | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-09-04; $10/$50 — most expensive OpenAI text SKU at launch |
| `gpt-6-sol` | GPT-6 Sol | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-09-22; $2/$10 |
| `gpt-6-luna` | GPT-6 Luna | OpenAI | small | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-09-22; $0.10/$0.50 — cheapest 1M-context tier |
| `gpt-6-cyber` | GPT-6 Cyber | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI | Specialised defensive-security model (OpenAI Daybreak line); allowlisted |
| `gpt-5.6-sol` | GPT-5.6 Sol | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure (Bedrock: `global.openai.gpt-5.6-terra`) | 2026-07-09; $5/$30 |
| `gpt-5.6-terra` | GPT-5.6 Terra | OpenAI | chat | ? | ? | ? | 1050 | closed | OpenAI, Azure, Bedrock | 2026-07-09; $2/$12 |
| `gpt-5.6-luna` | GPT-5.6 Luna | OpenAI | small | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-07-09; $0.20/$1.20 |
| `gpt-5.5` | GPT-5.5 | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-04-23; $5/$30 short-ctx, $10/$45 over 272K |
| `gpt-5.5-pro` | GPT-5.5 Pro | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI | 2026-04-23; $30/$180; no caching; long-horizon compute-heavy |
| `gpt-5.4` | GPT-5.4 | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI, Azure | 2026-03-05; $2.50/$15 (<272K), $5/$22.50 long |
| `gpt-5.4-pro` | GPT-5.4 Pro | OpenAI | reasoning | ? | ? | ? | 1050 | closed | OpenAI | 2026-03-05; $30/$180 |
| `gpt-5.4-mini` | GPT-5.4 mini | OpenAI | small | ? | ? | ? | 400 | closed | OpenAI, Azure | 2026-03-17; $0.75/$4.50; 400K ctx |
| `gpt-5.4-nano` | GPT-5.4 nano | OpenAI | small | ? | ? | ? | 400 | closed | OpenAI, Azure | 2026-03-17; $0.20/$1.25; retiring 2027-04-01 → `gpt-6-luna` |
| `gpt-5.3-codex` | GPT-5.3 Codex | OpenAI | code | ? | ? | ? | 400 | closed | OpenAI | 2026-02-05; $1.75/$14; Codex CLI/agent default |
| `gpt-5.2` | GPT-5.2 | OpenAI | reasoning | ? | ? | ? | 400 | closed | OpenAI, Azure | 2025-12-11; $1.75/$14; first 400K general model |
| `gpt-5.2-pro` | GPT-5.2 Pro | OpenAI | reasoning | ? | ? | ? | 400 | closed | OpenAI | 2025-12-11; $21/$168 |
| `gpt-5.1` | GPT-5.1 | OpenAI | reasoning | ? | ? | ? | 400 | closed | OpenAI, Azure | 2025-11-13; $1.25/$10 |
| `gpt-5` | GPT-5 | OpenAI | reasoning | ? | ? | ? | 400 | closed | OpenAI, Azure | 2025-08-07; $1.25/$10; retired 2026-12-11 |
| `gpt-5-mini` | GPT-5 mini | OpenAI | small | ? | ? | ? | 400 | closed | OpenAI, Azure | $0.25/$2; retired 2026-12-11 |
| `gpt-5-nano` | GPT-5 nano | OpenAI | small | ? | ? | ? | 400 | closed | OpenAI | $0.05/$0.40; retired 2026-12-11 |
| `gpt-4.1` | GPT-4.1 | OpenAI | chat | ? | ? | ? | 1048 | closed | OpenAI, Azure | 2025-04-14; $2/$8, cached $0.50; still listed |
| `gpt-4.1-mini` | GPT-4.1 mini | OpenAI | small | ? | ? | ? | 1048 | closed | OpenAI, Azure | $0.40/$1.60 |
| `gpt-4.1-nano` | GPT-4.1 nano | OpenAI | small | ? | ? | ? | 1048 | closed | OpenAI, Azure | $0.10/$0.40 |
| `gpt-4o` | GPT-4o | OpenAI | chat | ? | ? | ? | 128 | closed | OpenAI, Azure | 2024-05-13; $2.50/$10, cached $1.25 |
| `gpt-4o-mini` | GPT-4o mini | OpenAI | small | ? | ? | ? | 128 | closed | OpenAI, Azure | $0.15/$0.60 |
| `o3` | o3 | OpenAI | reasoning | ? | ? | ? | 200 | closed | OpenAI, Azure | 2025-04-16; $2/$8 |
| `o3-pro` | o3-pro | OpenAI | reasoning | ? | ? | ? | 200 | closed | OpenAI | $20/$80; high-compute variant |
| `o3-mini` | o3-mini | OpenAI | reasoning | ? | ? | ? | 200 | closed | OpenAI, Azure | Legacy cheap reasoner; superseded by 5.x-mini |
| `o4-mini` | o4-mini | OpenAI | reasoning | ? | ? | ? | 200 | closed | OpenAI, Azure | 2025-04; ~$1.10/$4.40 |
| `o1` | o1 | OpenAI | reasoning | ? | ? | ? | 200 | closed | OpenAI, Azure | 2024-12; $15/$60; first production o-series |
| `gpt-oss-120b` | gpt-oss-120b | OpenAI | reasoning | 117 | 5.1 | moe | 131 | open | OpenAI weights (Apache 2.0); Bedrock, NVIDIA NIM, Groq, Fireworks, self-host | 36 layers, 128 experts / 4 active, MXFP4; ~single 80 GB GPU |
| `gpt-oss-20b` | gpt-oss-20b | OpenAI | small | 21 | 3.6 | moe | 131 | open | Apache 2.0; Bedrock (`openai.gpt-oss-20b`), NIM, self-host | 24 layers, 32 experts / 4 active; runs in 16 GB |
| `claude-fable-5-2` | Claude Fable 5.2 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic API, Bedrock, Google Cloud, Microsoft Foundry | 2026-11-09; $8/$40; always-on adaptive thinking, effort default high; top AA index (65) |
| `claude-fable-5-1` | Claude Fable 5.1 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-09; superseded by 5.2 |
| `claude-fable-5` | Claude Fable 5 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-06-09; $10/$50 |
| `claude-mythos-5-2` | Claude Mythos 5.2 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-11-09; parallel premium line to Fable (same retirement window) |
| `claude-opus-5-5` | Claude Opus 5.5 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic, Bedrock, Google Cloud, Foundry | 2026-09-22; $4/$20, cached in 10%/5%; 128K out (300K via beta) |
| `claude-opus-5` | Claude Opus 5 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-07-24; $5.50/$27.50 on Bedrock |
| `claude-opus-4-8` | Claude Opus 4.8 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-05-28; $5/$25 |
| `claude-opus-4-7` | Claude Opus 4.7 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-04-16; introduced the current tokenizer (1M ≈ 555k words) |
| `claude-opus-4-6` | Claude Opus 4.6 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-02-05; context tripled 200K→1M; $5/$25; "agent teams" |
| `claude-opus-4-5` | Claude Opus 4.5 | Anthropic | reasoning | ? | ? | ? | 200 | closed | Anthropic + clouds (Bedrock 200K) | 2025-11-24 (2025-11-01 snapshot); deprecated 2026-11-23, retires 2027-01-22 |
| `claude-opus-4-1` | Claude Opus 4.1 | Anthropic | reasoning | ? | ? | ? | 200 | closed | Anthropic + clouds | 2025-08-05; retired 2026-08-05 |
| `claude-opus-4` | Claude Opus 4 | Anthropic | reasoning | ? | ? | ? | 200 | closed | Anthropic + clouds | 2025-05-14; retired 2026-06-15 |
| `claude-sonnet-5-5` | Claude Sonnet 5.5 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-09-28; $2/$10 — best price/perf in the family |
| `claude-sonnet-5` | Claude Sonnet 5 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-06-30; $2.20/$11 on Bedrock |
| `claude-sonnet-4-6` | Claude Sonnet 4.6 | Anthropic | reasoning | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-02-17; $3/$15 (Bedrock $3.30/$16.50) |
| `claude-sonnet-4-5` | Claude Sonnet 4.5 | Anthropic | chat | ? | ? | ? | 200 | closed | Anthropic + clouds | 2025-09-29; $3/$15; retired 2026-11-30 |
| `claude-sonnet-4` | Claude Sonnet 4 | Anthropic | chat | ? | ? | ? | 200 | closed | Anthropic + clouds | 2025-05-14; retired 2026-06-15 |
| `claude-sonnet-3-7` | Claude 3.7 Sonnet | Anthropic | reasoning | ? | ? | ? | 200 | closed | Anthropic + clouds | Feb 2025; retired 2026-02-19; hybrid thinking toggle |
| `claude-haiku-5-5` | Claude Haiku 5.5 | Anthropic | small | ? | ? | ? | 1000 | closed | Anthropic + clouds | 2026-10-07; from $0.10/$0.50 — cheapest 1M-ctx Claude |
| `claude-haiku-4-5` | Claude Haiku 4.5 | Anthropic | small | ? | ? | ? | 200 | closed | Anthropic + clouds | 2025-10-15; $1/$5; still active |
| `claude-haiku-3-5` | Claude 3.5 Haiku | Anthropic | small | ? | ? | ? | 200 | closed | Anthropic + clouds | retired 2026-02-19 |
| `gemini-4-argon` | Gemini 4 Argon | Google | reasoning | ? | ? | ? | 1050 | closed | Google (Gemini API, Vertex) | 2026-10-13; $4/$20; frontier "deep work" tier, thinking levels, 1M-token *output* cap |
| `gemini-4-carbon` | Gemini 4 Carbon | Google | reasoning | ? | ? | ? | 1050 | closed | Google | 2026-11-10; $4/$20; science/finance/legal/cyber positioning |
| `gemini-4-neon` | Gemini 4 Neon | Google | code | ? | ? | ? | 1050 | closed | Google | 2026-11-18; $3/$15; low-latency agentic coding, thinking up to XHIGH |
| `gemini-4-hydrogen` | Gemini 4 Hydrogen | Google | chat | ? | ? | ? | 1050 | closed | Google | 2026-11-12; $1.50/$7.50; implicit caching |
| `gemini-3.8-flash` | Gemini 3.8 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google | 2026-09-02; $0.75/$3.75; long-horizon coding workhorse; also 3.8 Live / TTS |
| `gemini-3.7-flash` | Gemini 3.7 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google, Perplexity (search picker) | 2026-08-13; $0.75/$3.75 |
| `gemini-3.6-flash` | Gemini 3.6 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google | 2026-07-21; $0.75/$3.75; 64K out |
| `gemini-3.5-flash` | Gemini 3.5 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google | 2026-05-19; $1.50/$9; "near-Pro at Flash cost" |
| `gemini-3.5-flash-lite` | Gemini 3.5 Flash-Lite | Google | small | ? | ? | ? | 1050 | closed | Google | 2026-07-21; $0.30/$2.50 |
| `gemini-3.5-pro` | Gemini 3.5 Pro | Google | reasoning | ? | ? | ? | 2000 | closed | Google | 2026-06; **2M-token context** — largest production window of 2026; Deep Think mode |
| `gemini-3.1-pro` | Gemini 3.1 Pro | Google | reasoning | ? | ? | ? | 1050 | closed | Google | 2026-02-19; $2/$12; reasoning-first agentic/coding |
| `gemini-3.1-flash-lite` | Gemini 3.1 Flash-Lite | Google | small | ? | ? | ? | 1050 | closed | Google | 2026-05-07; $0.25/$1.50 |
| `gemini-3-flash` | Gemini 3 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google | 2025-12-17; $0.50/$3 |
| `gemini-2.5-pro` | Gemini 2.5 Pro | Google | reasoning | ? | ? | ? | 1050 | closed | Google | 2025-06-17; $0.75/$3.75 (≤200K), $1.50/$7.50 above; still served |
| `gemini-2.5-flash` | Gemini 2.5 Flash | Google | chat | ? | ? | ? | 1050 | closed | Google | 2025-06-17; $0.30/$2.50 |
| `gemini-2.5-flash-lite` | Gemini 2.5 Flash-Lite | Google | small | ? | ? | ? | 1050 | closed | Google | 2025-07-22; $0.10/$0.40 |
| `gemma-4-31b` | Gemma 4 31B | Google | chat | 31.3 | 31.3 | dense | 262 | open | Google weights (Gemma licence); HF, Vertex Model Garden, Ollama | 2026-04-02; 256K ctx, vision |
| `gemma-4-26b-a4b` | Gemma 4 26B-A4B | Google | chat | 25.8 | 3.8 | moe | 262 | open | Google weights | 2026-04-02; MoE — cheap to serve; also a diffusion variant |
| `gemma-4-12b` | Gemma 4 12B | Google | small | 12.2 | 12.2 | dense | 262 | open | Google weights | 2026-04-02; laptop-class |
| `gemma-4-e4b` | Gemma 4 E4B | Google | small | 4 | 4 | dense | 262 | open | Google weights, on-device | "effective 4B"; audio+image input |
| `gemma-4-e2b` | Gemma 4 E2B | Google | small | 2.3 | 2.3 | dense | 262 | open | Google weights, phones | "effective 2B"; smallest of the line |
| `gemma-3-27b` | Gemma 3 27B | Google | chat | 27 | 27 | dense | 128 | open | Google weights; HF, Ollama, vLLM | Mar 2025; 140+ languages |
| `gemma-3-12b` | Gemma 3 12B | Google | small | 12.2 | 12.2 | dense | 128 | open | Google weights | 2025 |
| `gemma-3-4b` | Gemma 3 4B | Google | small | 4.3 | 4.3 | dense | 128 | open | Google weights | 2025 |
| `llama-4.5-405b` | Llama 4.5 405B MoE | Meta | chat | 405 | 42 | moe | 128 | open | Meta weights (Apache 2.0); Together, Fireworks, Groq, Bedrock, self-host | 2026-09-11; Meta's first frontier-scale open MoE; ~$0.60/$2.40 hosted |
| `llama-4.5-90b` | Llama 4.5 90B | Meta | chat | 90 | 90 | dense | 128 | open | Meta weights (Apache 2.0) | 2026-09-11 |
| `llama-4.5-8b` | Llama 4.5 8B | Meta | small | 8 | 8 | dense | 128 | open | Meta weights (Apache 2.0) | 2026-09-11; edge/laptop tier |
| `llama-4-scout` | Llama 4 Scout | Meta | chat | 109 | 17 | moe | 10000 | open | Meta weights; Bedrock (`us.meta.llama4-scout-17b`) | Apr 2025; 16 experts; 10M ctx (evaluated at 512 GPUs); INT4 on 1×H100 |
| `llama-4-maverick` | Llama 4 Maverick | Meta | chat | 400 | 17 | moe | 1000 | open | Meta weights; Bedrock, Together | Apr 2025; 128 experts |
| `llama-4-behemoth` | Llama 4 Behemoth | Meta | reasoning | 2000 | 288 | moe | 256 | closed | none (teacher model, never released) | Announced 2025 as a 2T teacher; used to distil Scout/Maverick |
| `llama-3.3-70b` | Llama 3.3 70B | Meta | chat | 70.6 | 70.6 | dense | 128 | open | Meta weights; Bedrock, Groq, Together, self-host | Dec 2024; $0.72/1M on Bedrock — still the default cheap workhorse |
| `llama-3.1-405b` | Llama 3.1 405B | Meta | chat | 405 | 405 | dense | 128 | open | Meta weights; Bedrock, Together, Fireworks | Jul 2024; first open 405B dense; expensive to serve (needs 8×H100) |
| `llama-3.1-70b` | Llama 3.1 70B | Meta | chat | 70.6 | 70.6 | dense | 128 | open | Meta weights | 2024 |
| `llama-3.1-8b` | Llama 3.1 8B | Meta | small | 8 | 8 | dense | 128 | open | Meta weights | 2024; ubiquitous local baseline |
| `llama-3.2-90b-vision` | Llama 3.2 90B Vision | Meta | chat | 88.6 | 88.6 | dense | 128 | open | Meta weights | 2024 |
| `llama-3.2-3b` | Llama 3.2 3B | Meta | small | 3.2 | 3.2 | dense | 128 | open | Meta weights | 2024 |
| `muse-wonder-1.0` | Muse Wonder 1.0 | Meta | reasoning | ? | ? | ? | 1050 | closed | Meta AI API (`ai.developer.meta.com`), Google Cloud partner models | 2026-10-12; $4/$20; "Active Memory"/"Active Focus" agent memory |
| `muse-wonder-full` | Muse Wonder Full | Meta | reasoning | ? | ? | ? | 1050 | closed | Meta AI API | 2026-10-12; top-3 on 6 of 10 benchmarks at launch; premium tier |
| `muse-spark-1.3` | Muse Spark 1.3 | Meta | chat | ? | ? | ? | 1050 | closed | Meta AI API | 2026-09-02; $1.25/$4.25; multimodal (text/image/video/audio/PDF) |
| `muse-ember-1.1` | Muse Ember 1.1 | Meta | small | ? | ? | ? | 1050 | closed | Meta AI API, Google Cloud | 2026-12-08; $0.07/$0.35, 524K max output — long-document specialist |
| `muse-glimmer-30b` | Muse Glimmer 30B | Meta | small | 30 | 30 | dense | 131 | open | Meta weights | 2026; open 30B dense, the local/offline sibling of the Muse API line |
| `deepseek-v4-pro` | DeepSeek V4 Pro | DeepSeek | reasoning | 1600 | 49 | moe | 1000 | open | DeepSeek API, HF (MIT), Together, Fireworks, Alibaba, NIM | 0813 GA (preview 2026-04-24); 384K max out; peak $1.32/$3.96, off-peak half; 384 experts / 6+1 shared |
| `deepseek-v4.1-flash` | DeepSeek V4.1 Flash (1017) | DeepSeek | chat | 552 | 8 (prefill) / 16 (decode) | moe | 1000 | open | DeepSeek API (`deepseek-flash`), HF (MIT), OpenRouter, together | 2026-09-10, 1017 build 2026-10-17; causal encoder-decoder, vision in pretraining; $0.30/$1.20 peak |
| `deepseek-v4-flash` | DeepSeek V4 Flash | DeepSeek | chat | 284 | 13 | moe | 1000 | open | DeepSeek API (legacy id), HF (MIT) | 2026-04-24, 0731 retrain; retired in place by V4.1 Flash |
| `deepseek-v3.2` | DeepSeek V3.2 | DeepSeek | reasoning | 685 | 37 | moe | 164 | open | HF (MIT); Bedrock (`deepseek.v3.2`), SiliconFlow, OpenRouter | Dec 2025; sparse-attention DSA; 163K ctx; $0.62/$1.85 on Bedrock |
| `deepseek-v3.1-terminus` | DeepSeek V3.1 Terminus | DeepSeek | reasoning | 671 | 37 | moe | 164 | open | HF (MIT), SiliconFlow, OpenRouter | Sep 2025; hybrid think/non-think; $0.27/$1.00 |
| `deepseek-v3-0324` | DeepSeek V3 (0324) | DeepSeek | chat | 671 | 37 | moe | 164 | open | HF (MIT), SiliconFlow | Mar 2025; the pre-reasoning V3 refresh |
| `deepseek-r1-0528` | DeepSeek R1 (0528) | DeepSeek | reasoning | 671 | 37 | moe | 164 | open | HF (MIT), SiliconFlow, OpenRouter | May 2025; last R-branded release; open CoT |
| `deepseek-r1` | DeepSeek R1 | DeepSeek | reasoning | 671 | 37 | moe | 128 | open | HF (MIT), many hosts | Jan 2025; the model that reset open-model pricing |
| `qwen4-max` | Qwen4-Max | Alibaba Qwen | reasoning | 2400 | 71 | moe | 1000 | closed | Alibaba Cloud Model Studio, OpenRouter | 2026-11-16 GA; $1.50/$4.50; GDN+QSA hybrid attention, +328B N-gram embedding params (not in the 2.4T) |
| `qwen4-35b-a3b` | Qwen4 35B-A3B | Alibaba Qwen | chat | 35 | 3.8 | moe | 1000 | open | HF (Apache 2.0), Model Studio | 2026-12-04; first open Qwen4; natively multimodal; $0.06/$0.36 |
| `qwen3.8-max` | Qwen3.8-Max | Alibaba Qwen | reasoning | 2400 | 95 | moe | 1000 | open | HF (`Qwen3.8-2.4T-A95B`, custom licence), Model Studio | 2026-08-03 GA (weights 2026-08-12); 262K native / ~1M extended; $2/$6 |
| `qwen3.8-27b` | Qwen3.8 27B | Alibaba Qwen | chat | 27 | 27 | dense | 262 | open | HF (Apache 2.0), Ollama, LM Studio | 2026; "easiest to host yourself" — ~54 GB bf16 / ~13.5 GB 4-bit |
| `qwen3.8-flash` | Qwen3.8 Flash | Alibaba Qwen | small | ? | ? | ? | 1000 | closed | Model Studio | 2026-08-26; $0.11/$0.38 — volume tier |
| `qwen3.7-max` | Qwen3.7-Max | Alibaba Qwen | reasoning | 1000 | 24 | moe | 1000 | closed | Model Studio, OpenRouter | 2026-05-18/20; text-only agent flagship; $2.50/$7.50; 131K max out |
| `qwen3.7-plus` | Qwen3.7 Plus | Alibaba Qwen | chat | ? | ? | ? | 1000 | closed | Model Studio | 2026-06-02; multimodal + reasoning mid-tier; $0.28/$1.10 |
| `qwen3.6-plus` | Qwen3.6 Plus | Alibaba Qwen | chat | ? | ? | ? | 1000 | closed | Model Studio | 2026-04-02; $0.50/$3 |
| `qwen3.6-27b` | Qwen3.6 27B | Alibaba Qwen | chat | 27 | 27 | dense | 262 | open | HF (Apache 2.0) | 2026-04-22 |
| `qwen3.6-35b-a3b` | Qwen3.6 35B-A3B | Alibaba Qwen | chat | 35 | 3 | moe | 262 | open | HF (Apache 2.0) | 2026-04-15; the 24–32 GB local sweet spot per LLMCheck |
| `qwen3.5-397b-a17b` | Qwen3.5 397B-A17B | Alibaba Qwen | chat | 397 | 17 | moe | 262 | open | HF (Apache 2.0), Model Studio, IONOS, NIM | 2026-02-15; first native-vision open Qwen; 8.6× Qwen3-Max throughput |
| `qwen3.5-122b-a10b` | Qwen3.5 122B-A10B | Alibaba Qwen | chat | 122 | 10 | moe | 262 | open | HF (Apache 2.0) | 2026-02-23 |
| `qwen3.5-35b-a3b` | Qwen3.5 35B-A3B | Alibaba Qwen | small | 35 | 3 | moe | 262 | open | HF (Apache 2.0) | 2026-02-23 |
| `qwen3.5-27b` | Qwen3.5 27B | Alibaba Qwen | chat | 27 | 27 | dense | 262 | open | HF (Apache 2.0) | 2026-02-23 |
| `qwen3-max` | Qwen3-Max | Alibaba Qwen | reasoning | ? | ? | moe | 262 | closed | Model Studio | Sep 2025; >1T params (official), first closed Max tier |
| `qwen3-235b-a22b` | Qwen3 235B-A22B | Alibaba Qwen | reasoning | 235 | 22 | moe | 131 | open | HF (Apache 2.0), many hosts | Apr 2025; hybrid thinking; 94 layers, 128 experts / 8 active |
| `qwen3-coder-480b-a35b` | Qwen3-Coder 480B-A35B | Alibaba Qwen | code | 480 | 35 | moe | 262 | open | HF (Apache 2.0), Model Studio, OpenRouter | Jul 2025; 1M ctx via extrapolation |
| `qwen3-coder-next` | Qwen3 Coder Next | Alibaba Qwen | code | ? | ? | moe | 262 | open | Bedrock (`qwen.qwen3-coder-next`), Model Studio | 2026-02-03; $0.50/$1.20 on Bedrock |
| `qwen2.5-72b` | Qwen2.5 72B | Alibaba Qwen | chat | 72.7 | 72.7 | dense | 131 | open | HF (Apache 2.0) | 2024-09; still a common self-host baseline |
| `qwen2.5-coder-32b` | Qwen2.5-Coder 32B | Alibaba Qwen | code | 32.5 | 32.5 | dense | 131 | open | HF (Apache 2.0) | 2024-11; the "local Copilot" |
| `mistral-large-4` | Mistral Large 4 | Mistral AI | reasoning | 1000 | 52 | moe | 1000 | open | Mistral API, NIM (`mistral-large-4-1t-a52b`), HF | Released 2026-10-05; $0.70/$2.10 — cheapest 1M-ctx near-frontier tier |
| `mistral-large-3` | Mistral Large 3 | Mistral AI | chat | 675 | 41 | moe | 256 | open | Mistral API, Bedrock, Azure, HF (Apache 2.0) | Dec 2025 (`mistral-large-2512`); $0.50/$1.50; trained on 3000×H200 |
| `mistral-large-2` | Mistral Large 2 (2407) | Mistral AI | chat | 123 | 123 | dense | 128 | open | Mistral API, HF (MRL) | 2024; legacy dense |
| `mistral-medium-3.2` | Mistral Medium 3.2 / 2604 | Mistral AI | chat | ? | ? | dense? | 262 | closed | Mistral API, Azure, Bedrock | 2026-04-28 snapshot; $1.50/$7.50; size undisclosed (est. ~100–150B class) |
| `mistral-small-2603` | Mistral Small 3.x (2603) | Mistral AI | small | 24 | 24 | dense | 262 | open | Mistral API, HF (Apache 2.0) | 2026-03-16; $0.15/$0.60 |
| `mixtral-8x22b` | Mixtral 8x22B | Mistral AI | chat | 141 | 39 | moe | 64 | open | HF (Apache 2.0) | 2024; the classic open MoE reference point |
| `mixtral-8x7b` | Mixtral 8x7B | Mistral AI | chat | 46.7 | 12.9 | moe | 32 | open | HF (Apache 2.0) | 2023; first widely-served open MoE |
| `ministral-3-14b` | Ministral 3 14B | Mistral AI | small | 14 | 14 | dense | 262 | open | Mistral API, HF (Apache 2.0) | 2025-12-02 (`2512`); edge tier |
| `ministral-3-8b` | Ministral 3 8B | Mistral AI | small | 8 | 8 | dense | 262 | open | Mistral API, HF | 2025-12-02 |
| `ministral-3-3b` | Ministral 3 3B | Mistral AI | small | 3 | 3 | dense | 131 | open | Mistral API, HF | 2025-12-02 |
| `codestral-2508` | Codestral 25.08 | Mistral AI | code | 24 | 24 | dense | 256 | open | Mistral API, HF (Apache 2.0) | Jul 2025; FIM/autocomplete specialist |
| `magistral-medium` | Magistral Medium 1.2 | Mistral AI | reasoning | ? | ? | dense | 262 | closed | Mistral API | 2025-03-17 base, updated; $1.50/$7.50; reasoning-tuned Medium |
| `grok-4.7` | Grok 4.7 | xAI (SpaceX Super Intelligence) | reasoning | ? | ? | ? | 500 | closed | xAI API, Bedrock (`us.xai.grok-4.7`), Perplexity | 2026-09-21; $2/$6 (<200K), $4/$12 above; knowledge cutoff May 2026 |
| `grok-4.6` | Grok 4.6 | xAI | reasoning | ? | ? | ? | 500 | closed | xAI API, Bedrock, Perplexity | 2026-08-12; $2/$6 |
| `grok-4.5` | Grok 4.5 | xAI | reasoning | ? | ? | ? | 500 | closed | xAI API, Bedrock | 2026-07-08; $2/$6, cached $0.30 |
| `grok-4.3` | Grok 4.3 | xAI | chat | ? | ? | ? | 1000 | closed | xAI API | 2026-04-17; $1.25/$2.50 — cheapest 1M-ctx flagship |
| `grok-4.20-reasoning` | Grok 4.20 Reasoning | xAI | reasoning | ? | ? | ? | 1000 | closed | xAI API | 2026-03-09; also `-non-reasoning` and `-multi-agent` variants at same price |
| `grok-4` | Grok 4 | xAI | reasoning | ? | ? | ? | 256 | closed | xAI API, Azure | Jul 2025; $3/$15; "Grok 4 Heavy" multi-agent variant |
| `grok-3` | Grok 3 | xAI | chat | ? | ? | moe | 1000 | closed | xAI API, Azure | Feb 2025; ~3T-class MoE (reported, never confirmed) |
| `grok-code-fast-1` | Grok Code Fast 1 | xAI | code | ? | ? | ? | 256 | closed | xAI API, OpenRouter | Aug 2025; $0.20/$1.50; fast agentic coding |
| `kimi-k3.1-pro` | Kimi K3.1 Pro | Moonshot AI | reasoning | 2800 | 104 | moe | 1048 | open | Moonshot API, HF (Kimi K3.1-Pro licence), Bedrock, Alibaba, NIM, Perplexity | Weights 2026-11-04; top open-weights AA score (47 vs Fable 5.2's 65); $2/$10; MXFP4 QAT weights |
| `kimi-k3` | Kimi K3 | Moonshot AI | reasoning | 2800 | 104 | moe | 1048 | open | Moonshot API, HF, Bedrock (`in.moonshotai.kimi-k3`) | 2026-07-16; upgraded in place to K3.1 Pro on 2026-11-06; $3/$15 |
| `kimi-k2.7-code` | Kimi K2.7 Code | Moonshot AI | code | 1000 | 32 | moe | 262 | open | Moonshot API, HF (Modified MIT) | 2026-06-12; $0.95/$4; retired from pools Aug 2026 |
| `kimi-k2.6` | Kimi K2.6 | Moonshot AI | reasoning | 1000 | 32 | moe | 262 | open | Moonshot API, HF | 2026-04-20; SWE-bench Verified 80.2; $0.95/$4 |
| `kimi-k2.5` | Kimi K2.5 | Moonshot AI | reasoning | 1000 | 32 | moe | 262 | open | Moonshot API, HF (Modified MIT) | 2026-01-29; native multimodal (MoonViT 400M), "Agent Swarm"; 384 experts / 8+1 |
| `kimi-k2-thinking` | Kimi K2 Thinking | Moonshot AI | reasoning | 1000 | 32 | moe | 262 | open | HF, Bedrock (`moonshot.kimi-k2-thinking`) | Nov 2025; $0.60/$2.50 on Bedrock; native INT4 |
| `kimi-k1.5` | Kimi K1.5 | Moonshot AI | reasoning | ? | ? | moe | 128 | closed | Moonshot API | Jan 2025; RL-trained long-CoT; size never published |
| `glm-5.4` | GLM-5.4 | Z.ai (Zhipu) | reasoning | 753 | 40 | moe | 1048 | open (weights pending) | Z.ai API, Alibaba, OpenRouter, Mistral | API 2026-12-02/23; $1.40/$4.40; AA index 42 — weights not yet published as of 2026-12-08 |
| `glm-5.3` | GLM-5.3 | Z.ai | reasoning | 753 | 40 | moe | 1000 | open | Z.ai API, HF (`zai-org/GLM-5.3`, custom licence), Alibaba, Perplexity | Weights 2026-08-28; $1.40/$4.40; FP8, ~756 GB; MTP layer included in the 753B |
| `glm-5.3-flash` | GLM-5.3-Flash | Z.ai | chat | 320 | 18 | moe | 1000 | open | Z.ai API, HF (MIT), NIM | 2026-08-26; $0.15/$0.50 — best $/score in its class |
| `glm-5.2` | GLM-5.2 | Z.ai | reasoning | 753 | 40 | moe | 1000 | open | HF (MIT), Z.ai API | 2026-06-16; superseded in place by 5.3 |
| `glm-5` | GLM-5 | Z.ai | reasoning | 744 | 40 | moe | 203 | open | HF, Z.ai API | 2026-02-12; $0.57/$2.58 |
| `glm-4.7` | GLM-4.7 | Z.ai | reasoning | 358 | ? | moe | 203 | open | HF (MIT), Z.ai API | 2025-12-22; $0.45/$2.09; active count never stated (est. ~32B) |
| `glm-4.6` | GLM-4.6 | Z.ai | reasoning | 357 | 32 | moe | 203 | open | HF (MIT), Z.ai API | Sep 2025; $0.60/$2.20 |
| `glm-4.5` | GLM-4.5 | Z.ai | reasoning | 355 | 32 | moe | 131 | open | HF (MIT) | Jul 2025; 355B-A32B, the "cheap frontier" of 2025 |
| `glm-4.5-air` | GLM-4.5-Air | Z.ai | chat | 106 | 12 | moe | 131 | open | HF (MIT), Ollama | Jul 2025; $0.12/$0.90 |
| `glm-4.7-flash` | GLM-4.7-Flash | Z.ai | small | 31.2 | 3 | moe | 203 | open | HF, Z.ai API (free tier) | 2026-01-19; efficient coding/agent model |
| `minimax-m4` | MiniMax M4 | MiniMax | reasoning | 2740 | 66 | moe | 1000 | open (announced) | MiniMax API, Alibaba | API 2026-12-03; $0.80/$3.10; AA index 47 — weights promised but not published as of 2026-12-08 |
| `minimax-m3` | MiniMax M3 | MiniMax | chat | 428 | 23 | moe | 1000 | open | MiniMax API, HF (Community Licence), Alibaba | 2026-06-01; $0.30/$1.20; 1M ctx + native multimodal |
| `minimax-m3.1-flash` | MiniMax M3.1-Flash | MiniMax | chat | 428 | 23 | moe | 1000 | open | HF (2026-10-17), MiniMax API, NIM | 2026-10-19; $0.15/$0.60; NVFP4 + DSpark draft; 128 experts / 4 + shared |
| `minimax-m2.7` | MiniMax M2.7 | MiniMax | reasoning | 230 | 10 | moe | 205 | open | MiniMax API, Alibaba | 2026-03-18; $0.30/$1.20 |
| `minimax-m2.5` | MiniMax M2.5 | MiniMax | reasoning | 230 | 10 | moe | 205 | open | MiniMax API, HF | 2026-02-12; $0.30/$1.20 |
| `minimax-m2` | MiniMax M2 | MiniMax | reasoning | 230 | 10 | moe | 205 | open | HF (MIT), MiniMax API | Oct 2025; agentic/tool-use focus; the model that made MiniMax a default OSS router pick |
| `minimax-m1` | MiniMax M1 | MiniMax | reasoning | 456 | 46 | moe | 1000 | open | HF, MiniMax API | Jun 2025; hybrid-lightning attention, 1M ctx |
| `minimax-text-01` | MiniMax-Text-01 | MiniMax | chat | 456 | 46 | moe | 1000 | open | HF, MiniMax API | Jan 2025; 4M-token ctx in research config |
| `command-a-plus` | Command A+ | Cohere | chat | 218 | 25 | moe | 128 | open | Cohere API, HF (Apache 2.0), Azure Foundry | 2026-05-20; Cohere's first MoE; W4A4 quant; agentic + multilingual (48 langs) |
| `command-a` | Command A | Cohere | chat | 111 | 111 | dense | 256 | open | Cohere API, HF (CC-BY-NC) | Mar 2025; 2×H100 to serve; superseded by A+ |
| `command-a-reasoning` | Command A Reasoning | Cohere | reasoning | 111 | 111 | dense | 256 | open | Cohere API | 2025-08-21; $2.50/$10 |
| `command-r-plus` | Command R+ (08-2024) | Cohere | chat | 104 | 104 | dense | 128 | open | Cohere API, Azure, Bedrock | 2024; $2.50/$10; RAG/tool-use line |
| `command-r7b` | Command R7B | Cohere | small | 7 | 7 | dense | 128 | open | Cohere API, HF | Dec 2024; $0.0375/$0.15 |
| `nova-2-pro` | Amazon Nova 2 Pro | Amazon | reasoning | ? | ? | ? | 1000 | closed | Amazon Bedrock | Dec 2025 preview → GA 2026; 1M ctx, 64K out; agentic reasoning tier |
| `nova-2-lite` | Amazon Nova 2 Lite | Amazon | chat | ? | ? | ? | 1000 | closed | Amazon Bedrock | Dec 2025; text+image+video in, 1M ctx, customisable (distillation etc.) |
| `nova-2.5-sonic` | Amazon Nova 2.5 Sonic | Amazon | chat | ? | ? | ? | 256 | closed | Amazon Bedrock | 2026; speech-to-speech sibling; card says 256K, model page "up to 1M" |
| `nova-premier` | Amazon Nova Premier | Amazon | reasoning | ? | ? | ? | 1000 | closed | Amazon Bedrock | Apr 2025; teacher model for Nova distillation |
| `nova-pro` | Amazon Nova Pro | Amazon | chat | ? | ? | ? | 300 | closed | Amazon Bedrock | Dec 2024; $0.80/$3.20 class |
| `nova-lite` | Amazon Nova Lite | Amazon | small | ? | ? | ? | 300 | closed | Amazon Bedrock | Dec 2024; multimodal, very low cost |
| `nova-micro` | Amazon Nova Micro | Amazon | small | ? | ? | ? | 128 | closed | Amazon Bedrock | Dec 2024; text-only ultra-cheap |
| `ergo` | Amazon Ergo | Amazon | code | 1100 | 55 | moe | 1048 | open | Bedrock (`ergo-1.0`), HF (Amazon Ergo Open-Weights Licence) | 2026-12-01; first Amazon open-weight model; AA index 38 (2nd among open); $1/$3; text-only, 128K out |
| `phi-4` | Phi-4 14B | Microsoft | small | 14.7 | 14.7 | dense | 16 | open | HF (MIT), Azure AI Foundry, Ollama | Dec 2024; MMLU ~84.8 at 14B; synthetic "textbook" data |
| `phi-4-mini` | Phi-4-mini | Microsoft | small | 3.8 | 3.8 | dense | 128 | open | HF (MIT), Azure | 2025; 200K vocab, GQA |
| `phi-4-reasoning` | Phi-4-reasoning | Microsoft | reasoning | 14.7 | 14.7 | dense | 32 | open | HF (MIT), Azure | Apr 2025; beats much larger models on math |
| `phi-4-mini-reasoning` | Phi-4-mini-reasoning | Microsoft | reasoning | 3.8 | 3.8 | dense | 128 | open | HF (MIT) | Apr 2025 |
| `phi-4-reasoning-vision-15b` | Phi-4-reasoning-vision 15B | Microsoft | reasoning | 15 | 15 | dense | 16 | open | HF (MIT) | 2026-03-04; newest broad Phi release — **no Phi-5 exists** as of Dec 2026 |
| `phi-3.5-moe` | Phi-3.5-MoE | Microsoft | chat | 41.9 | 6.6 | moe | 128 | open | HF (MIT) | 2024; 16 experts × 3.5B, only 2 active |
| `mai-1` | MAI-1 | Microsoft | chat | ? | ? | ? | 128 | closed | Azure AI Foundry | 2025 in-house model from Mustafa Suleyman's team; size unpublished (~500B reported) |
| `nemotron-3-ultra` | Nemotron 3 Ultra 550B-A55B | NVIDIA | reasoning | 550 | 55 | moe (hybrid Mamba-2) | 1000 | open | NVIDIA NIM, HF, Bedrock, Perplexity | 2026-06-04; flagship open model from NVIDIA; hybrid Mamba-Transformer |
| `nemotron-3-super` | Nemotron 3 Super 120B-A12B | NVIDIA | reasoning | 120 | 12 | moe (hybrid) | 1000 | open | NIM, HF | 2026; NVFP4-trained |
| `nemotron-3-nano` | Nemotron 3 Nano 30B-A3B | NVIDIA | small | 30 | 3 | moe (hybrid) | 256 | open | NIM, HF, Ollama | 2026; 30B-A3B, plus an Omni variant at 33B |
| `nemotron-3.5-lightning` | Nemotron 3.5 Lightning 30B-A3B | NVIDIA | small | 30 | 3 | moe (hybrid) | 1000 | open | NIM, HF | 2026-08-11; 1M ctx at 30B-A3B — best long-ctx-per-FLOP in its class |
| `nemotron-3.5-super-vl` | Nemotron 3.5 Super VL 120B-A12B | NVIDIA | chat | 120 | 12 | moe (hybrid) | 1048 | open | NIM, HF | 2026-10-15; vision-language; used by AI21/Inflection for fine-tunes |
| `nemotron-3.5-bolt-e4b` | Nemotron 3.5 Bolt E4B | NVIDIA | small | 8 | 4 | dense | 65 | open | NIM, HF | 2026-10-23; edge/on-device |
| `nemotron-3.5-decision` | Nemotron 3.5 Decision 8B | NVIDIA | small | 8 | 8 | dense | 128 | open | NIM, HF | 2026; compact decision/routing model |
| `nemotron-4-340b` | Nemotron-4 340B | NVIDIA | chat | 340 | 340 | dense | 4 | open | HF (NVIDIA Open Model Licence) | 2024; the pre-Mamba generation, 4K ctx |
| `olmo-3-32b-think` | Olmo 3 32B Think | Ai2 | reasoning | 32 | 32 | dense | 65 | open | HF (Apache 2.0), Ai2 Playground | Nov 2025; fully open data (Dolma 3 / Dolci) + checkpoints + logs |
| `olmo-3-7b` | Olmo 3 7B | Ai2 | small | 7 | 7 | dense | 65 | open | HF (Apache 2.0) | Nov 2025; Instruct/Think |
| `olmo-3.1-32b` | Olmo 3.1 32B | Ai2 | reasoning | 32 | 32 | dense | 65 | open | HF (Apache 2.0) | 2026; top Openness Index score (89) |
| `ernie-5.0` | ERNIE 5.0 | Baidu | reasoning | 2400 | 72 | moe | 128 | closed | Baidu Qianfan, OpenRouter | 2026-01-22 (preview Dec 2025); unified omni-modal (text/image/video/audio in and out); <3% activation |
| `ernie-5.1` | ERNIE 5.1 | Baidu | reasoning | 800 | ? | moe | 128 | closed | Baidu Qianfan | 2026-05-09; ~1/3 the total and ~1/2 the active params of 5.0, 6% of the pretrain cost; #1 Chinese model on LMArena at launch |
| `ernie-5.5-flash` | ERNIE 5.5 Flash | Baidu | chat | 280 | 14 | moe | 1000 | open (promised) | Baidu Qianfan, OpenRouter (free preview) | Preview 2026-11-11 on 5.5 Flash Base (2026-11-05); 1M ctx; weights to be Apache 2.0 |
| `ernie-4.5-424b-a47b` | ERNIE 4.5 424B-A47B | Baidu | chat | 424 | 47 | moe | 128 | open | HF (Apache 2.0) | Jun 2025; largest of 10 open 4.5 variants, VL variant included |
| `ernie-4.5-21b-a3b` | ERNIE 4.5 21B-A3B | Baidu | small | 21 | 3 | moe | 128 | open | HF (Apache 2.0) | Jun 2025; text MoE, cheap serving |
| `ernie-x1.1` | ERNIE X1.1 | Baidu | reasoning | ? | ? | ? | 128 | closed | Baidu Qianfan | 2025; deep-reasoning line, merged into ERNIE 5.x in 2026 |
| `hunyuan-2.0` | Hunyuan 2.0 | Tencent | reasoning | 406 | 32 | moe | 256 | closed | Tencent Cloud API | Dec 2025 (rebranded "Tencent HY 2.0"); Think + Instruct variants |
| `hunyuan-large` | Hunyuan-Large | Tencent | chat | 389 | 52 | moe | 256 | open | HF (Tencent licence) | 2024; largest open Transformer MoE of its generation |
| `hunyuan-a13b` | Hunyuan-A13B | Tencent | chat | 80 | 13 | moe | 256 | open | HF (Apache 2.0) | 2025; 80B-A13B, 256K ctx |
| `hunyuan-7b` | Hunyuan 7B | Tencent | small | 7 | 7 | dense | 128 | open | HF | 2025; edge tier |
| `spark-x2.5` | Spark X2.5 | iFlytek | reasoning | 293 | 30 | moe | 256 | closed | iFlytek Spark API | 2026-09-06; trained entirely on domestic silicon; 200+ languages |
| `spark-x2.5-4b` | Spark X2.5-4B | iFlytek (XHToken) | small | 4.1 | 4.1 | dense | 1000 | open | HF (Apache 2.0) | 2026-08-31; hybrid sliding-window attention, native 1M ctx, on-device |
| `spark-x2.5-1.7b` | Spark X2.5-1.7B | iFlytek (XHToken) | small | 1.7 | 1.7 | dense | 1000 | open | HF (Apache 2.0) | 2026-08-31; smallest 1M-ctx model in the catalog |
| `reka-core-3` | Reka Core 3 | Reka AI | chat | ? | ? | ? | 128 | closed | Reka API | Multimodal (text/image/audio/video); size undisclosed (~70B class est.) |
| `reka-flash-3` | Reka Flash 3 | Reka AI | small | ? | ? | ? | 128 | closed | Reka API | ~21B class est.; cheap multimodal tier |
| `reka-edge` | Reka Edge | Reka AI | small | ? | ? | dense | 64 | open | HF (Apache 2.0) | 7B-class on-device multimodal; exact count unpublished |
| `sonar` | Sonar | Perplexity | chat | 70 | 70 | dense | 128 | closed | Perplexity API ("Legacy API") | Built on Llama 3.3 70B, retrained for search answers; $1/$1 |
| `sonar-pro` | Sonar Pro | Perplexity | chat | ? | ? | ? | 200 | closed | Perplexity API | $3/$15; answer + citations; base model undisclosed |
| `sonar-reasoning-pro` | Sonar Reasoning Pro | Perplexity | reasoning | ? | ? | ? | 128 | closed | Perplexity API | $2/$8; CoT + search |
| `sonar-2` | Sonar 2 | Perplexity | chat | ? | ? | ? | 200 | closed | Perplexity (Search picker) | 2026; consumer search line; base model not disclosed |
| `pi-3.0` | Pi 3.0 | Inflection AI | chat | ? | ? | ? | 32 | closed | Pi app/API only | Emotional-support chat model; params never published; company pivoted to enterprise |
| `jamba-large-1.7` | Jamba Large 1.7 | AI21 Labs | chat | 398 | 94 | moe (hybrid Mamba) | 256 | open | AI21 API (`jamba-large`), HF (Apache 2.0) | Jul 2025; longest-ctx open hybrid of its generation |
| `jamba2-mini` | Jamba2 Mini | AI21 Labs | chat | 52 | 12 | moe (hybrid) | 256 | open | AI21 API (`jamba-mini`), HF | 2026-01-08; $0.20/$0.40 class |
| `jamba2-3b` | Jamba2 3B | AI21 Labs | small | 3 | 3 | hybrid | 256 | open | HF (Apache 2.0) | 2026-01-08; on-device; AI21 stopped selling standalone models in May 2026 |
| `dbrx-instruct` | DBRX Instruct | Databricks | chat | 132 | 36 | moe | 32 | open | Databricks Mosaic, HF, NIM | Mar 2024; 16 experts / 4 active; the first credible open MoE |
| `hermes-4-405b` | Hermes 4 405B | Nous Research | chat | 405 | 405 | dense | 128 | open | HF, Nous API, OpenRouter | 2025; Llama-3.1-405B base, "neutrally aligned" |
| `hermes-4-70b` | Hermes 4 70B | Nous Research | chat | 70 | 70 | dense | 128 | open | HF, OpenRouter | 2025 |
| `hermes-4.3-36b` | Hermes 4.3 36B | Nous Research | chat | 36 | 36 | dense | 512 | open | HF, OpenRouter | 2026; built on ByteDance Seed-OSS-36B; Nous' newest |
| `falcon-h1-34b` | Falcon-H1 34B | TII | chat | 34 | 34 | hybrid (Transformer-Mamba) | 256 | open | HF (Apache 2.0), Falcon API | 2025; parallel hybrid attention |
| `falcon-h1-7b` | Falcon-H1 7B | TII | small | 7 | 7 | hybrid | 256 | open | HF | 2025 |
| `falcon-h1r-7b` | Falcon-H1R 7B | TII | reasoning | 7 | 7 | hybrid | 256 | open | HF | 2026-01-05; reasoning-tuned 7B |
| `falcon-emirati-7b` | Falcon-Emirati 7B | TII | small | 7 | 7 | dense | 128 | open | HF | 2026-10-06; Emirati-dialect Arabic LLM on Falcon-H1-Arabic |
| `falcon-180b` | Falcon 180B | TII | chat | 180 | 180 | dense | 8 | open | HF (Falcon licence) | 2023; legacy |
| `yi-large` | Yi-Large | 01.AI | chat | ? | ? | ? | 32 | closed | 01.AI API | 2024; size never published (~34–70B class) |
| `yi-lightning` | Yi-Lightning | 01.AI | chat | ? | ? | moe | 32 | closed | 01.AI API | Oct 2024; cheap MoE tier; 01.AI wound down most model work in 2026 |
| `yi-1.5-34b` | Yi-1.5 34B | 01.AI | chat | 34 | 34 | dense | 32 | open | HF (Apache 2.0) | 2024; still a common fine-tune base |
| `seed-2.0-pro` | Doubao Seed 2.0 Pro | ByteDance Seed | reasoning | ? | ? | moe | 256 | closed | Volcengine (Doubao), OpenRouter | 2026-02-14; $0.45–0.48/$2.24–2.41; long-chain reasoning flagship of the Doubao app (155M WAU) |
| `seed-2.0-lite` | Doubao Seed 2.0 Lite | ByteDance Seed | chat | ? | ? | ? | 256 | closed | Volcengine, OpenRouter | 2026; balanced production tier |
| `seed-2.0-mini` | Doubao Seed 2.0 Mini | ByteDance Seed | small | ? | ? | ? | 256 | closed | Volcengine | 2026; high-concurrency/low-latency tier |
| `seed-oss-36b` | Seed-OSS 36B | ByteDance Seed | chat | 36 | 36 | dense | 512 | open | HF (Apache 2.0) | Aug 2025; long-CoT, 512K ctx; base for Hermes 4.3 |
| `doubao-seed-code` | Doubao Seed Code | ByteDance Seed | code | ? | ? | ? | 256 | closed | Volcengine | 2026; agentic coding SKU; size undisclosed |
| `step-5` | Step-5 | StepFun | reasoning | 600 | 27 | moe | 1000 | open | StepFun API, NIM, Alibaba | 2026-12-01 (Step-5-Preview 2026-09-16); ~$1.05/$3.00; long-horizon agentic work over large repos |
| `step-3.7-flash` | Step-3.7 Flash | StepFun | chat | ? | ? | moe | 256 | open | StepFun API, Alibaba, OpenRouter | 2026-05-29; $0.20/$1.21 |
| `step-3.5-flash` | Step-3.5 Flash | StepFun | chat | ? | ? | moe | 256 | open | StepFun API | 2026-01-29 ($0.10/$0.31); `-2603` refresh 2026-04-02 |
| `step-3` | Step-3 | StepFun | reasoning | 321 | 38 | moe | 64 | open | HF, StepFun API | Jul 2025; "think before act" multi-step agentic |
| `longcat-2.5` | LongCat-2.5 | Meituan | reasoning | 1600 | 48 | moe | 1048 | open | HF, OpenRouter | 2026; natively multimodal agentic successor to 2.0; ~$0.30/$1.20 |
| `longcat-2.0` | LongCat-2.0 | Meituan | reasoning | 1600 | 48 | moe | 1048 | open | HF, OpenRouter | 2026-06; 1.6T trained on Chinese accelerators; 33–56B active (avg ~48B) |
| `longcat-flash-lite` | LongCat-Flash-Lite | Meituan | small | 68.5 | 2.9 | moe | 128 | open | HF | 2026; "scaling embeddings instead of experts" paper model; 2.9–4.5B active by context |
| `ling-3.2-air` | Ling 3.2 Air | inclusionAI (Ant) | chat | ? | ? | moe | 1048 | open | HF, Alibaba | 2026-11-24; $0.30/$0.90 |
| `ling-3.1-flash` | Ling 3.1 Flash | inclusionAI (Ant) | small | ? | ? | moe | 262 | open | HF, Alibaba, OpenRouter | 2026-09-29; $0.075/$0.225 — cheapest 1M-class tier |
| `ling-flash-100b` | Ling-Flash-100B | inclusionAI (Ant) | chat | 100 | 6.1 | moe | 128 | open | HF (MIT) | 2025; high-sparsity MoE |
| `granite-4.1-30b` | Granite 4.1 30B | IBM | chat | 30 | 30 | dense | 128 | open | HF (Apache 2.0), watsonx, Ollama | 2026-04-29; enterprise tool-calling/instruction following |
| `granite-4.1-8b` | Granite 4.1 8B | IBM | small | 8 | 8 | dense | 128 | open | HF, watsonx | 2026-04-29; matches Granite 4.0 32B-MoE |
| `granite-4.1-3b` | Granite 4.1 3B | IBM | small | 3 | 3 | dense | 128 | open | HF, watsonx | 2026-04-29; edge/enterprise |
| `granite-4.0-h-small` | Granite 4.0 H Small | IBM | small | 32 | 9 | moe (hybrid Mamba) | 128 | open | HF (Apache 2.0) | 2025; hybrid Mamba-2 + MoE, 9B active |
| `mimo-v2.6-pro` | MiMo-V2.6-Pro | Xiaomi | reasoning | 1020 | 42 | moe | 1048 | open | HF (MIT), OpenRouter, NIM | 2026-09-21; omnimodal; cheapest open model scoring ≥30 on AA index ($0.43/$0.87) |
| `mimo-v2.6-flash` | MiMo V2.6 Flash | Xiaomi | chat | 309 | 15 | moe | 1048 | open | HF (MIT), OpenRouter | 2026-09-21; $0.14/$0.28; budget multimodal workhorse |
| `mimo-v2.5` | MiMo V2.5 | Xiaomi | chat | 310 | 15 | moe | 1048 | open | HF (MIT) | 2026; superseded by V2.6 Flash |
| `inkling-2-small` | Inkling 2 Small | Thinking Machines | chat | ? | ? | ? | 1048 | open | NIM, HF | 2026-11-05; size undisclosed; 1M ctx |
| `inkling-2-mini` | Inkling 2 Mini | Thinking Machines | small | ? | ? | ? | 1048 | open | NIM, HF | 2026-11-20; smallest Inkling |
| `laguna-xs-2.1` | Laguna XS 2.1 | Poolside | code | 33.4 | 3 | moe | 262 | open | NIM, HF | 2026-07-02; agentic coding MoE from Poolside |

---

## 2. Notable facts

- **The frontier moved to 1M context as the default.** GPT-6.x, Claude 4.6+, Gemini 4, Grok 4.3+, Kimi K3, Qwen4-Max, GLM-5.x, Mistral Large 4, DeepSeek V4 and Ergo all ship ~1M tokens; **Gemini 3.5 Pro is the outlier at 2M**, and Llama 4 Scout still claims 10M (evaluated, not served at that length).
- **Active-parameter spread on trillion-class MoE is 16×**: DeepSeek V4.1 Flash touches 8B (prefill) / 16B (decode) of 552B, Qwen3.7-Max 24B of 1T, GLM-5.3 40B of 753B, DeepSeek V4 Pro 49B of 1.6T, Ergo 55B of 1.1T, MiniMax M4 66B of 2.74T, Qwen4-Max 71B of 2.4T, Kimi K3.1 Pro 104B of 2.8T. Energy/FLOP estimates must use the active column, not total.
- **Open weights are within 18 index points of closed and ~4× cheaper**: Kimi K3.1 Pro (AA 47, $2/$10) vs Claude Fable 5.2 (AA 65, $8/$40); DeepSeek V4.1 Flash 1017 is the cheapest per task on AA ($0.60/task vs $5.01 for GLM-5.3).
- **DeepSeek R2 never shipped.** As of 2026-12-09 there is no R2 in the API, changelog or HF org — reasoning moved into the V-series "thinking mode"; the last R-branded model is R1-0528 (May 2025). Next named model is V4.1-Pro.
- **Grok 5 is not released** (Dec 2026, ~6T-param target per Musk); the current xAI top is Grok 4.7 (2026-09-21), with 4.8/4.9 ahead of it on the roadmap.
- **Microsoft has no Phi-5** — the line tops out at Phi-4-reasoning-vision-15B (2026-03-04); Microsoft's frontier push is the closed MAI line instead.
- **Closed models publish no parameter counts at all** (OpenAI, Anthropic, Google, xAI, Amazon Nova, Meta Muse, Cohere's hosted SKUs). Any per-token energy model for those must be a class estimate, not a parameter count.
- **Sparse-everything architectures dominate 2026**: hybrid Mamba-2/MoE (Nemotron 3.x, Jamba2, Granite 4 H, Falcon-H1), Gated DeltaNet+QSA (Qwen 3.5+), DSA sparse attention (DeepSeek 3.2+), encoder-decoder hybrids (DeepSeek V4.1 Flash), MTP draft layers baked into the checkpoint (GLM-5.2+, DeepSeek V4).
- **Price floor collapsed**: GPT-6 Luna $0.10/$0.50, Claude Haiku 5.5 from $0.10/$0.50, Gemini 3.5 Flash-Lite $0.30/$2.50, Qwen3.7 Flash $0.03/$0.13, Ling 3.1 Flash $0.075/$0.225, DeepSeek V4.1 Flash off-peak $0.15/$0.60.
- **Licences are no longer binary**: "open" now spans MIT/Apache-2.0 (DeepSeek V4.x, Qwen4-35B, GLM-5.3-Flash, gpt-oss, Olmo, Granite) through custom revenue-gated terms (Kimi K3.1-Pro >$20M MaaS, GLM-5.3 >$10B, Qwen3.8-Max >$50M, Amazon Ergo, MiniMax Community) to "weights announced, not shipped" (GLM-5.4, MiniMax M4, ERNIE 5.5 Flash).

---

## 3. Sources

- OpenAI — model catalog: https://developers.openai.com/api/docs/models · pricing: https://developers.openai.com/api/docs/pricing · deprecations: https://platform.openai.com/docs/deprecations · gpt-oss: https://openai.com/blog/introducing-gpt-oss
- Anthropic — models overview: https://platform.claude.com/docs/en/models/overview · deprecations: https://platform.claude.com/docs/en/about-claude/model-deprecations · Opus 4.6: https://www.anthropic.com/news/claude-opus-4-6 · Opus 4.5: https://www.anthropic.com/news/claude-opus-4-5
- Google — model list: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/google-models · Gemini 3.5 Flash: https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.5 · Gemma 4: https://ai.google.dev/gemma/docs/core · Gemma 4 model card: https://ai.google.dev/gemma/docs/core/model_card_4
- Meta — Llama 4 cards: https://developer.meta.com/llama/docs/model-cards-and-prompt-formats/llama4 · Muse Wonder: https://about.fb.com/news/2026/10/introducing-muse-wonder-models/ · Muse docs: https://ai.developer.meta.com/docs/models · Llama 4.5: https://digitallab247.com/tech-old/meta-llama-4-5-released-open-weights-next-chapter
- DeepSeek — pricing/models: https://api-docs.deepseek.com/quick_start/pricing · V4 Pro specs: https://github.com/vllm-project/recipes/blob/main/models/deepseek-ai/DeepSeek-V4-Pro.yaml · R2 status: https://felloai.com/cs/deepseek-r2/ · https://decodethefuture.org/en/deepseek-r2-explained/
- Alibaba Qwen — Qwen3.5 blog: https://qwen.ai/blog?id=qwen3.5 · Qwen3.8 repo: https://github.com/QwenLM/Qwen3.8 · Qwen4-Max: https://qwen.ai/blog?id=qwen4-max · Qwen3.7-Max docs: https://www.alibabacloud.com/help/en/model-studio/qwen3-7-max · Qwen4 35B-A3B: https://huggingface.co/blog/qwen4
- Mistral — models: https://docs.mistral.ai/models · Mistral 3: https://mistral.ai/news/mistral-3/ · Medium 3: https://mistral.ai/news/mistral-medium-3/
- xAI — models/pricing: https://docs.x.ai/developers/models · release notes: https://docs.x.ai/developers/release-notes · Grok 5 status: https://grokmag.com/grok-5
- Moonshot — Kimi K2.5: https://github.com/MoonshotAI/Kimi-K2.5 · Kimi K3.1 Pro: https://huggingface.co/moonshotai/Kimi-K3.1-Pro · roster: https://cheapestinference.com/reports/state-of-open-weights/
- Z.ai / Zhipu — GLM-5.3: https://huggingface.co/zai-org/GLM-5.3 · params: https://ai-opensource.com/models/glm-5-3 · NIM card: https://docs.api.nvidia.com/nim/reference/z-ai-glm-5-3
- MiniMax — M4: https://www.minimax.io/blog/m4 · M4 architecture: https://marktechpost.com/2026/12/03/minimax-m4-open-weight-2-74t-moe-model · M3.1 Flash: https://marktechpost.com/2026/10/19/minimax-m3-1-flash-release
- Cohere — Command A+: https://docs.cohere.com/docs/command-a-plus · https://cohere.com/blog/command-a-plus
- Amazon — Nova models: https://aws.amazon.com/nova/models/ · Ergo: https://aws.amazon.com/products/ergo · https://www.aboutamazon.com/amazon-ergo
- Microsoft — Phi: https://azure.microsoft.com/en-us/products/phi · Phi-4-reasoning: https://azure.microsoft.com/en-us/blog/one-year-of-phi-small-language-models-making-big-leaps-in-ai/ · no-Phi-5 check: https://llmcheck.net/blog/phi-5-large-28b-review/
- NVIDIA — Nemotron 3 Super card: https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-Base-BF16 · Nemotron 3.5 report: https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3.5-Super-and-Lightning-Technical-Report.pdf · model param data: https://github.com/Yoosseph/nvidia-model-rankings
- Ai2 — Olmo 3.1: https://huggingface.co/allenai/Olmo-3.1-32B-Instruct · Openness index: https://artificialanalysis.ai/evaluations/artificial-analysis-openness-index
- Baidu — ERNIE 5.0: https://ernie.baidu.com/research/posts/ernie5.0 · ERNIE 5.5 Flash: https://ernie.baidu.com/release/ernie-5-5-flash-preview/ · overview: https://www.secondtalent.com/resources/every-ernie-ai-model-explained-compared · ERNIE 4.5 open release: https://ernie.baidu.com/research/posts/ernie4.5/
- Tencent — Hunyuan 2.0: https://labindex.ai/outputs/tencent/hunyuan-2.0 · Hunyuan-Large: https://github.com/Tencent-Hunyuan/Tencent-Hunyuan-Large
- iFlytek — Spark X2.5: https://www.xfyun.cn/doc/spark/Spark-X2.5%E6%A8%A1%E5%9E%8B%E4%BB%8B%E7%BB%8D.html · https://www.llmreference.com/model-family/spark-x2.5
- AI21 — Jamba docs: https://docs.ai21.com/docs/jamba-foundation-models · Jamba2: https://ai21.com/blog/introducing-jamba2/
- Databricks DBRX: https://www.databricks.com/blog/introducing-dbrx-new-state-art-open-llm · TII Falcon: https://falconllm.tii.ae/ · https://startrise.io/models/tii/
- Perplexity — Sonar: https://perplexity.ai/hub/blog/meet-new-sonar · model picker: https://www.perplexity.ai/help-center/en/articles/10354919-what-advanced-ai-models-are-included-in-my-subscription
- StepFun / LongCat / Ling / MiMo / Inkling / Poolside — via https://models.dev/catalog and https://cheapestinference.com/reports/state-of-open-weights/
- Cross-vendor parameter/context data: https://artificialanalysis.ai/leaderboards/models · https://models.dev/catalog · https://lmspedia.org/best-open-weights-models-december-2026
