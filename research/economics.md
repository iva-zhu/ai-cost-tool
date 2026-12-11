# AI economics research — December 2026

All prices USD. "n/p" = not published on the cited page. Token prices are per 1M tokens, standard (non-batch, non-promo) tier unless noted. Cached input = cache read/hit rate. Aggregator-sourced figures disagree between trackers in this period; where two sources conflict, the figure read from the vendor page is used and the conflict is noted.

## 1. Model API pricing (late 2026)

| # | Lab | Model | Input $/1M | Output $/1M | Cached input $/1M | Batch discount | Notes |
|---|---|---|---|---|---|---|---|
| 1 | OpenAI | gpt-6.2-astra | 8.00 | 40.00 | 0.40 | −50% | >272K in: $16/$60; cache write $10 (30m)/$20 (12h) |
| 2 | OpenAI | gpt-6.2-sol | 2.00 | 10.00 | 0.10 | −50% | >272K: $4/$15 |
| 3 | OpenAI | gpt-6.1-terra | 1.00 | 5.00 | 0.05 | −50% | >272K: $2/$7.50 |
| 4 | OpenAI | gpt-6-luna | 0.10 | 0.50 | 0.01 | −50% | >272K: $0.20/$0.75 |
| 5 | OpenAI | gpt-6-astra | 10.00 | 50.00 | 1.00 | −50% | domain-tuned variants same rate |
| 6 | OpenAI | gpt-6.1-sol | 2.00 | 10.00 | 0.10 | −50% | |
| 7 | OpenAI | gpt-6-sol | 2.00 | 10.00 | 0.20 | n/p | |
| 8 | OpenAI | gpt-5.6-sol | 5.00 | 30.00 | 0.50 | −50% | promo ended 30 Nov 2026 |
| 9 | OpenAI | gpt-5.6-terra | 2.00 | 12.00 | 0.20 | −50% | |
| 10 | OpenAI | gpt-5.6-luna | 0.20 | 1.20 | 0.02 | −50% | |
| 11 | OpenAI | gpt-5.5 | 5.00 | 30.00 | 0.50 | −50% | |
| 12 | OpenAI | gpt-5.5-pro | 30.00 | 180.00 | n/p | −50% | |
| 13 | OpenAI | gpt-5.4 | 2.50 | 15.00 | 0.25 | −50% | |
| 14 | OpenAI | gpt-5.4-mini | 0.75 | 4.50 | 0.075 | −50% | |
| 15 | OpenAI | gpt-5.4-nano | 0.20 | 1.25 | 0.02 | −50% | shuts down 1 Apr 2027 |
| 16 | OpenAI | gpt-5.2 | 1.75 | 14.00 | 0.175 | −50% | |
| 17 | OpenAI | gpt-5.1 | 1.25 | 10.00 | 0.125 | −50% | shuts down 1 Apr 2027 |
| 18 | OpenAI | gpt-5 | 1.25 | 10.00 | 0.125 | −50% | shut down 11 Dec 2026 |
| 19 | OpenAI | gpt-5-mini | 0.25 | 2.00 | 0.025 | −50% | shut down 11 Dec 2026 |
| 20 | OpenAI | gpt-5-nano | 0.05 | 0.40 | 0.005 | −50% | shut down 11 Dec 2026 |
| 21 | OpenAI | gpt-4.1 | 2.00 | 8.00 | 0.50 | −50% | shut down 14 Jan 2027 |
| 22 | OpenAI | gpt-4o | 2.50 | 10.00 | 1.25 | −50% | shut down 14 Jan 2027 |
| 23 | OpenAI | gpt-4o-mini | 0.15 | 0.60 | 0.075 | −50% | shut down 14 Jan 2027 |
| 24 | OpenAI | o3 | 2.00 | 8.00 | 0.50 | −50% | shut down 11 Dec 2026 |
| 25 | Anthropic | Claude Fable 5.2 | 8.00 | 40.00 | 0.20 | −50% | cache write 1.25×/2× input |
| 26 | Anthropic | Claude Mythos 5.2 | 8.00 | 40.00 | 0.20 | −50% | |
| 27 | Anthropic | Claude Fable 5.1 | 10.00 | 50.00 | 0.25 | −50% | |
| 28 | Anthropic | Claude Opus 5.5 | 4.00 | 20.00 | 0.20 | −50% | fast mode 2× |
| 29 | Anthropic | Claude Opus 5 | 5.00 | 25.00 | 0.50 | −50% | |
| 30 | Anthropic | Claude Opus 4.8 | 5.00 | 25.00 | 0.50 | −50% | |
| 31 | Anthropic | Claude Opus 4.5 | 5.00 | 25.00 | 0.50 | −50% | |
| 32 | Anthropic | Claude Opus 4.1 / 4 | 15.00 | 75.00 | 1.50 | −50% | |
| 33 | Anthropic | Claude Sonnet 5.5 | 2.00 | 10.00 | 0.10 | −50% | |
| 34 | Anthropic | Claude Sonnet 5 | 2.00 | 10.00 | 0.20 | −50% | |
| 35 | Anthropic | Claude Sonnet 4.6 | 3.00 | 15.00 | 0.30 | −50% | |
| 36 | Anthropic | Claude Haiku 5.5 (≤100K) | 0.10 | 0.50 | 0.01 | −50% | >100K prompt: $0.50/$2.50, cache $0.05 |
| 37 | Anthropic | Claude Haiku 4.5 | 1.00 | 5.00 | 0.10 | −50% | |
| 38 | Google | Gemini 4 Carbon | 4.00 | 20.00 | 0.20 | −50% (Batch/Flex $2/$10) | thinking billed as output |
| 39 | Google | Gemini 4 Neon | 3.00 | 15.00 | 0.15 | −50% ($1.50/$7.50) | |
| 40 | Google | Gemini 4 Hydrogen | 1.50 | 7.50 | 0.075 | −50% ($0.75/$3.75) | free tier trains Google products |
| 41 | Google | Gemini 4 Argon | 4.00 | 20.00 | 0.20 | −50% | deprecated 15 Dec 2026 → Carbon rates |
| 42 | Google | Gemini 3.8 Flash | 0.75 | 3.75 | 0.075 | −50% ($0.375/$1.88) | doubles to $1.50/$7.50 on 1 Jan 2027 |
| 43 | Google | Gemini 3.5 Flash-Lite | 0.30 | 2.50 | 0.03 | −50% ($0.15/$1.25) | |
| 44 | Google | Gemini 3.1 Pro (preview) | 2.00 | 12.00 | 0.20 | −50% | ≤200K prompt |
| 45 | Google | Gemini 3.1 Flash-Lite | 0.25 | 1.50 | 0.025 | −50% | text input |
| 46 | Google | Gemini 2.5 Flash-Lite | 0.10 | 0.40 | 0.01 | −50% | |
| 47 | xAI | grok-4.7 | 2.00 | 6.00 | 0.50 | −20% | ≥200K prompt: $4/$12, cache $1 |
| 48 | xAI | grok-4.6 | 2.00 | 6.00 | 0.50 | −20% | |
| 49 | xAI | grok-4.5 | 2.00 | 6.00 | 0.30 | −20% | |
| 50 | xAI | grok-4.3 | 1.25 | 2.50 | 0.20 | −20% | ≥200K: $2.50/$5 |
| 51 | xAI | grok-4.20 | 1.25 | 2.50 | 0.20 | −20% | |
| 52 | DeepSeek | V4 Pro (peak) | 1.32 | 3.96 | 0.044 | none (−50% off-peak) | off-peak $0.66/$1.98/$0.022 |
| 53 | DeepSeek | V4.1 Flash (peak) | 0.30 | 1.20 | 0.006 | none (−50% off-peak) | off-peak $0.15/$0.60/$0.003 |
| 54 | DeepSeek | V4 Flash 0731 | 0.06 | 0.18 | 0.015 | n/p | |
| 55 | DeepSeek | V3.2 | 0.28 | 0.42 | 0.075 | n/p | |
| 56 | Meta | Muse Ember 1.1 | 0.07 | 0.35 | 0.002 | n/p | flat at any context; free to 15 Dec 2026 |
| 57 | Meta | Muse Ember 1.0 | 0.10 | 0.50 | 0.004 | n/p | >200K prompt: $0.30/$1.50 |
| 58 | Meta (Fireworks) | Ember-1 | 3.00 | 15.00 | 0.30 | Spot −50% | Priority 1.25× |
| 59 | Meta (Fireworks) | Muse Spark Open | 1.25 | 4.25 | 0.15 | Spot −50% | |
| 60 | Mistral | Mistral Large 4 | 0.70 | 2.10 | 0.07 | n/p | vendor page also shows $0.50/$1.50 |
| 61 | Mistral | Mistral Small 4 | 0.15 | 0.60 | n/p | n/p | |
| 62 | Mistral | Ministral 3 14B | 0.20 | 0.20 | n/p | n/p | 1:1 in/out pricing |
| 63 | Mistral | Codestral 2508 | 0.30 | 0.90 | 0.03 | −50% ($0.15/$0.45) | via OpenRouter |
| 64 | Qwen/Alibaba | Qwen4 Max | 1.50 | 4.50 | 0.075 | n/p | Singapore PAYG, ≤1M |
| 65 | Qwen/Alibaba | Qwen3.8 Max | 2.00 | 6.00 | n/p | n/p | |
| 66 | Qwen/Alibaba | Qwen3.7 Plus | 0.40 | 1.60 | n/p | n/p | |
| 67 | Qwen/Alibaba | Qwen3.8 Flash | 0.15 | 0.47 | n/p | n/p | |
| 68 | Qwen/Alibaba | Qwen4 35B A3B | 0.06 | 0.36 | 0.003 | n/p | cheapest open-weight input |
| 69 | Qwen/Alibaba | Qwen3.5 Flash | 0.065 | 0.26 | n/p | n/p | |
| 70 | Moonshot | Kimi K3.1 Pro | 2.00 | 10.00 | 0.20 | −40% (60% of list) | Highspeed 2× |
| 71 | Moonshot | Kimi K3 | 3.00 | 15.00 | 0.30 | −60% | retires end Dec 2026 |
| 72 | Moonshot | Kimi K2.6 | 0.95 | 4.00 | 0.16 | n/p | |
| 73 | Moonshot | Kimi K2.5 | 0.50 | 2.50 | 0.15 | n/p | |
| 74 | Zhipu/Z.ai | GLM-5.4 | 1.40 | 4.40 | 0.26 | n/p | released 2 Dec 2026 |
| 75 | Zhipu/Z.ai | GLM-5.3 | 1.40 | 4.40 | 0.26 | −80% ($0.28/$1.25) | cache storage free for limited time |
| 76 | Zhipu/Z.ai | GLM-5.3 Flash | 0.15 | 0.50 | 0.03 | n/p | 320B/18B MoE, MIT |
| 77 | Zhipu/Z.ai | GLM-5.3 FlashX | 0.37 | 1.25 | 0.075 | n/p | |
| 78 | MiniMax | MiniMax-M4 | 0.80 | 3.10 | 0.05 | n/p | launched 3 Dec 2026, 1M flat |
| 79 | MiniMax | MiniMax-M3 | 0.30 | 1.20 | 0.06 | $0.224/$0.88 | legacy, 2× above 512K |
| 80 | MiniMax | MiniMax-M3.1-Flash | 0.15 | 0.60 | 0.015 | n/p | |
| 81 | MiniMax | MiniMax-M2.7 | 0.60 | 1.80 | n/p | n/p | |
| 82 | Cohere | Command A+ | 0.30 | 1.50 | n/p | n/p | 192K |
| 83 | Cohere | Command R | 0.15 | 0.60 | n/p | n/p | |
| 84 | Cohere | Command R7B | 0.0375 | 0.15 | n/p | n/p | |
| 85 | Amazon | Amazon Ergo | 1.00 | 3.00 | 0.03 | n/p | GA on Trainium3, 1M ctx |
| 86 | Amazon | Nova 2 Pro | 1.25 | 10.00 | n/p | n/p | Bedrock |
| 87 | Amazon | Nova 2 Lite | 0.30 | 2.50 | n/p | n/p | Bedrock, US East |
| 88 | Amazon | Nova Premier | 2.50 | 12.50 | n/p | n/p | Bedrock |
| 89 | Amazon | Nova Micro | 0.035 | 0.14 | n/p | n/p | cheapest Bedrock text rate |
| 90 | Perplexity | Sonar (Sonar API) | 1.00 | 1.00 | n/p | n/p | + request fee $5–$12 /1K reqs |
| 91 | Perplexity | Sonar Pro | 3.00 | 15.00 | n/p | n/p | + $6–$14 /1K reqs |
| 92 | Perplexity | Sonar Reasoning Pro | 2.00 | 8.00 | n/p | n/p | |
| 93 | Perplexity | Sonar Deep Research | 2.00 | 8.00 | n/p | n/p | citation $2, reasoning $3, $5/1K queries |
| 94 | Perplexity | perplexity/sonar (Agent API) | 0.25 | 2.50 | 0.0625 | n/p | old Chat Completions endpoint ended 27 Sep 2026 |
| 95 | Perplexity | Nemotron 3.5 Super (hosted) | 0.20 | 0.50 | 0.04 | n/p | 1.05M ctx |
| 96 | Tencent | Hunyuan Hy4 | 0.834 | 2.501 | n/p | n/p | 1.05M, half price on Tencent Cloud to 31 Dec 2026 |
| 97 | Tencent | Hunyuan Hy4 Flash | 0.07 | 0.281 | n/p | n/p | cheapest output of tracked Chinese models |
| 98 | ByteDance | Doubao Seed 2.0 Pro | 0.50 | 3.00 | n/p | n/p | 256K; $1/$6 above 128K |
| 99 | Xiaomi | MiMo-v2.6 Pro | 0.435 | 0.87 | n/p | n/p | 1M ctx |
| 100 | StepFun | Step-5 | 1.00 | 2.70 | 0.10 | n/p | |

Tier summary: frontier $8/$40 (GPT-6.2 Astra, Fable 5.2), upper-mid $4/$20 (Opus 5.5, Gemini 4 Carbon), mid $1.00–$2.00 in (Sol, Sonnet 5.5, Terra, GLM-5.4, Qwen4 Max, Grok 4.7), small $0.10–$0.75 in. Output is 2–8× input at most models; cached input is 2–5% of input at OpenAI/Anthropic/DeepSeek, 10% at Google/xAI.

## 2. Image / video / audio API prices

### 2a. Image — per image

| Provider | Model | Price / image | Unit detail |
|---|---|---|---|
| OpenAI | gpt-image-2.6-flare / sunburst (low, 1K) | 0.02 | tiered by quality + resolution |
| OpenAI | gpt-image-2.6 (medium, 1K) | 0.04 | |
| OpenAI | gpt-image-2.6 (high, 1K) | 0.05 | 4K high = $0.11 |
| OpenAI (token view) | gpt-image-2.6 image tokens | 8.00 in / 30.00 out per 1M | cached $2.00 |
| Google | Nano Banana 2 — 512px / 1K / 2K / 4K | 0.05 / 0.07 / 0.11 / 0.16 | Gemini image |
| Google | Nano Banana 2.1 | 0.0336 | via Gemini API |
| Google | Imagen 4 Fast | 0.02 | Vertex AI |
| Google | Imagen 4 / 4 Ultra | 0.06 | Vertex AI; fal lists $0.0398 for Imagen 4 |
| Google | Gemini 2.5 Flash Image (Nano Banana) | 0.039 | Vertex AI |
| Black Forest Labs | FLUX.1 [schnell] | 0.0005 | DeepInfra — cheapest tracked |
| Black Forest Labs | FLUX.2 [klein] 4B | 0.012 | NEAR AI |
| Black Forest Labs | FLUX.2 [pro] | 0.015–0.03 | DeepInfra / AIML / Together |
| Black Forest Labs | FLUX.2 [max] | 0.07 | AIML / fal |
| Black Forest Labs | FLUX 3 Image / Klein | 0.048 / 0.009 | Vercel |
| ByteDance | Seedream 5.0 Flash | 0.03 | Empirio Labs |
| Recraft | Recraft V4.1 Flash V2 | 0.007 | flat per image |
| Pruna | P-Image | 0.005 | flat per image |
| Midjourney | V8.2 | no per-image API rate | subscription + $4/hr fast-GPU time |

### 2b. Video — per second of output

| Provider | Model | $/s (base res) | $/s (1080p) | $/s (4K) | Audio |
|---|---|---|---|---|---|
| Google | Gemini Omni 1.2 Flash | 0.023 (360p) / 0.07 (720p) | 0.104 | 0.209 | yes |
| Google | Gemini Omni 1.1 Flash | 0.034 (360p) / 0.10 (720p) | 0.15 | 0.30 | yes |
| Google | Gemini Omni Flash (base) | 0.10 flat | 0.10 | — | yes |
| Google | Veo 3.1 | 0.40 (720p) | 0.40 | 0.60 | included |
| Google | Veo 3.1 Fast | 0.10 (720p, no audio) | 0.12 | 0.30 | optional |
| Google | Veo 3.1 Lite | 0.05 (720p) | 0.08 | — | included |
| OpenAI | Sora 2 / Sora 2 Pro | 0.10 / 0.30 (720p) | 0.70 (1080p) | — | API discontinued 24 Sep 2026 |
| Kuaishou | Kling 4.0 | 0.157 (720p) | 0.235 | 0.549 | yes |
| Kuaishou | Kling 4.0 Flash | 0.094 (720p) | — | — | |
| Kuaishou | Kling 3.0 Standard / Pro | 0.09 / 0.12 (no audio) | 0.13 / 0.17 (audio) | 0.43 | optional |
| Kuaishou | Kling 2.5 Turbo Pro | 0.12 | 0.12 | — | |
| ByteDance | Seedance 2.5 | 0.175–0.207 (480p) | 0.345–0.444 | 1.10 | included |
| ByteDance | Seedance 2.0 | 0.14–0.30 (720p) | 0.40 | 1.50 | included |
| ByteDance | Seedance 2.0 Fast / Mini | 0.11 / 0.07 (480p) | 0.183 / 0.135 | — | included |
| Runway | Gen-4.5 | 0.12 | 0.12 | — | no |
| Runway | Gen-4 Turbo | 0.05 | — | — | no |
| Runway | Aleph 2.0 (video edit) | 0.28 | 0.28 | — | — |
| Alibaba | Wan 3.0 | 0.05 (480p) / 0.10 (720p) | 0.20 | — | references included |
| Alibaba | HappyWan / HappyWan Prime | 0.05 / 0.068 (480p) | 0.20 / 0.28 | — | included |
| MiniMax | Hailuo 3 (H3) | 0.10 (768p) | — | 0.15 (2K) | native audio |
| MiniMax | H3 Max | 0.05 (480p) | 0.08 (768p) | — | yes |
| xAI | Grok Imagine 1.5 / Lite | 0.16 / 0.02 (480p) | 0.29 / 0.14 | — | +$0.01 per reference |
| — | Happy Horse 1.0 | 0.15 (720p) | 0.30 | — | |
| — | FLUX 3 Video | ~0.24 (10 s ≈ $19.20 at 8 s/1080p tier) | — | — | |

Cost of one clip: 10 s at 1080p = $1.04 (Gemini Omni 1.2 Flash) → $6.80 (Seedance 2.5) → $24.00 (Veo 3.1). 1 minute at 720p ranges $1.20 (Veo 3.1 Lite) to $24 (Veo 3.1).

### 2c. Audio — per minute / per character

| Provider | Model / use | Price | Per-minute equivalent |
|---|---|---|---|
| OpenAI | gpt-transcribe | $0.0045/min | 0.0045 |
| OpenAI | gpt-4o-mini-transcribe | $0.003/min | 0.003 |
| OpenAI | Whisper / gpt-4o-transcribe / diarize | $0.006/min | 0.006 |
| OpenAI | gpt-live-transcribe / realtime-whisper | $0.017/min | 0.017 |
| OpenAI | gpt-realtime-translate | $0.034/min | 0.034 |
| OpenAI | GPT-Live-1 / 1.1 (voice) | $0.05/min ($0.02 standby) | 0.05 |
| ElevenLabs | v4 TTS | $0.08 / 1K chars | ≈0.08 |
| ElevenLabs | v4 Turbo TTS | $0.04 / 1K chars | ≈0.04 |
| ElevenLabs | Eleven Music v2.5 | $0.20 / min of requested length | 0.20 |
| ElevenLabs | Voice dubbing | $0.01 / 2 s of input | ≈0.30 |
| Google | Gemini TTS / audio out | billed as audio tokens (n/p per minute) | n/p |
| ByteDance | Seed Audio 1.0 / 1.5 | $0.0025/s / $0.15/min | 0.15 |
| ByteDance | Seed Audio stem split | $0.05/min per stem | 0.05 |
| Alibaba | Qwen-Audio-3.1-Live | $0.0007/s (Singapore) | ≈0.042 |
| xAI | Grok Voice 3.0 | $0.08/min | 0.08 |
| Mirelo | SFX 2.0 | $0.02/s per variant | 1.20 |

## 3. GPU economics

### 3a. Rental $/GPU-hour (on-demand, December 2026)

| GPU | AWS | GCP | Azure | Oracle | CoreWeave | Lambda | RunPod | Vast (median) | Together | Nebius | Crusoe | Median across index |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A100 80GB | 3.43 | n/p | 4.10 | n/p | 4.24 | 3.19 | 2.19 (Secure) / 1.39 (Community) | 0.80 | n/p | n/p | n/p | 2.04–2.19 |
| H100 80GB | 6.88 | 11.06–11.07 | 6.98 (NVL) / 12.29 (8-GPU) | 10.00 | 8.07 | 4.59–4.89 | 4.39 (Secure) / 2.69 (Community) | 3.33–3.47 | 3.99–5.49 | 4.50 | 4.50 | 3.61–4.14 |
| H200 141GB | 7.91 | 10.60 | 10.60 | 10.00 | 8.14 | n/l | 5.29 (Secure) / 3.59 (Community) | 4.58–4.96 | 5.99 | 4.50–5.40 | 4.29–5.40 | 5.13–5.35 |
| B200 | 14.24 | 8.06 (DWS flex) | n/c | n/p | 14.38 | 7.69 (8×) / 8.87 (256+) | 8.99 | 9.69 | n/p | 8.50 | 8.50 | 8.50–9.14 |
| B300 | 17.80 | n/c | n/c | n/p | 18.80 | n/l | 9.29 (Secure) / 6.94 (Community) | n/c | n/p | n/p | n/p | 10.45–11.39 |
| GB200 NVL72 (per GPU) | n/p | n/p | n/p | n/p | 13.77 | n/p | n/p | n/p | n/p | n/p | n/p | — |
| GH200 | n/p | n/p | n/p | n/p | n/p | 2.59 | n/p | n/p | n/p | n/p | n/p | — |
| RTX 5090 / 4090 | — | — | — | — | — | — | 0.88–1.39 | — | — | — | — | — |

Spot / committed: CoreWeave H100 $2.78, H200 $2.96, B200 $5.01, B300 n/p; Azure H100 spot $2.27; GCP H100 spot $6.59; Together H100 preemptible $2.00, H200 $3.00; 3-yr commitments cut ~55% on GCP.

### 3b. TPU $/chip-hour (Google Cloud list)

| TPU | HBM/chip | BF16 peak | On-demand | Flex-start | 1-yr CUD | 3-yr CUD | Non-US uplift |
|---|---|---|---|---|---|---|---|
| TPU v5e | 16 GiB | 197 TFLOPs | 1.20 | 0.60 | 0.84 | 0.54 | 1.56 (Singapore) |
| Trillium (v6e) | 32 GB | 918 TFLOPs | 2.70 | 1.35 | 1.89 | 1.22 | 3.24 (Tokyo) |
| TPU v5p | 95 GiB | 459 TFLOPs | 4.20 | 2.10 | 2.94 | 1.89 | — |
| Ironwood (TPU7x) | 192 GiB | 2,307 TFLOPs | 12.00 | 6.00 (Calendar $8.40) | 8.40 | 5.40 | 13.20 (London) |
| TPU v4 pod | — | — | 3.22 | n/a | 2.03 | 1.45 | — |

8th-gen TPUs (8t, 8i, 8tx, 8i Max), announced Apr and Nov 2026, have no published list price.

### 3c. Purchase price and rack economics

| Item | Price (USD) | Detail |
|---|---|---|
| H100 80GB GPU | 25,000–40,000 | board/unit |
| HGX H100 8-GPU server | 250,000–320,000 (≈278,000 configured) | |
| H200 GPU | ~30,000–35,000 | 8-GPU server ≈312,000 |
| B200 GPU | 40,000–45,000 | |
| HGX B200 8-GPU server | ~380,000–390,000 | |
| B300 8-GPU server | ~426,000 | |
| GB200 NVL72 rack (72 GPUs) | 3.1M bare / 3.9M all-in (SemiAnalysis) | ≈43k–54k per GPU |
| GB300 NVL72 rack | 3.7M–4.0M estimated; 4.95M configured (72 GPUs) | ≈69k per GPU |
| VR200 NVL72 rack | 7.51M configured | ≈104k per GPU |
| AMD Helios MI455X rack | 5.21M configured | |
| Rack power | GB200 NVL72 ≈120 kW; GB300 NVL72 ≈140 kW; VR200 up to 180–230 kW/rack | air cooling tops out ≈50 kW/rack |
| Racks per 1 MW | ≈7–8 GB200/GB300 racks | ≈441–625 GPUs/MW by class (B200 ≈616–625 GPUs/MW) |
| GPU cost per MW of IT load | ≈41M (B200 class), ≈41M (GB200), ≈53M (GB300), ≈65M (VR200 Max Q), ≈29–37M (AMD MI3xx/MI355X) | |
| AI datacenter capex per IT MW | ≈26M IT layer (servers 21.2M + network 4.9M, Epoch) + ≈11.4M facility = ≈37.9M/IT MW | T&T facility range 14–16M/IT MW in 2026-27 |
| Per facility MW (PUE 1.14) | 33.2M (Epoch as published) → 36.2M (SemiAnalysis rack) → 42.2M (NBER installed GB300) → 46–49M (T&T high / Nvidia content) | |
| 1 GW of IT load, all-in | 37.9B–56.3B | ≈38–56M per IT MW |
| 100 MW AI factory, incl. B200-class GPUs | ≈5.33B (Georgia) / 7.88B CAD (British Columbia) | |
| Annual power cost per 1 MW | ≈1.3M/yr | at ≈9¢/kWh, 75–80% utilization |
| Depreciation life — servers | Microsoft 2–6 yrs; Alphabet 6; Oracle 6; CoreWeave 6; DigitalOcean 6; Akamai 3–7 (avg 6); Meta 5.5; Amazon 5–6; Nebius 5; IREN 5; Hut 8 5; Cloudflare 5; Nscale 5–6; SpaceX/xAI 5–6 | median where GPUs named separately: 5 yrs; 16 of 17 changes since 2020 lengthened lives |
| Implied $/GPU-hour from depreciation alone | H100 @ $30k / 6 yr / 8,760 h ≈ $0.57; B200 @ $43k / 5 yr ≈ $0.98; GB200 rack GPU @ $54k / 6 yr ≈ $1.03 | excludes power, DC, network, staff |
| Owner TCO per GPU-hour (SemiAnalysis) | B200 ≈1.95; GPU inside GB300 NVL72 ≈2.65 | used in InferenceX cost/TCO curves |

## 4. Electricity $/kWh, datacenter regions

| Region | $/kWh (industrial / large-user) | $/kWh (commercial avg) | Note |
|---|---|---|---|
| US average | 0.090–0.095 | 0.140–0.143 | EIA Jul–Sep 2026 |
| Virginia (N. Virginia) | 0.0986–0.101 | 0.112–0.115 | Dominion GS-5 class (25 MW+) new from 1 Jan 2027: 85% of contracted T&D demand, 60% of generation demand |
| Oregon | 0.0833–0.0851 | 0.0971–0.1057 | |
| Iowa | 0.0738–0.0880 | 0.1131–0.1157 | Iowa = Ironwood TPU region |
| Texas (ERCOT) | 0.0672–0.0699 | 0.0856–0.0896 | large industrial contracts 0.066–0.071 with real-time exposure |
| Ireland | 0.1856–0.210 | — | Eurostat band IG €0.1592–0.191/kWh; DCs >20% of national demand |
| Germany | 0.152 (Eurostat IG) / 0.269 (business avg) | 0.269 | Frankfurt among priciest major DC markets |
| France | 0.072 (Eurostat IG) / 0.173 (business avg) | 0.173 | nuclear-heavy mix |
| Sweden | 0.075–0.085 | — | McKinsey utility line $54/MWh — cheapest in its set |
| Norway | 0.048 | — | |
| EU-27, ≥150 GWh/yr | 0.128 | — | Eurostat band IG, H2 2025 |
| UK (London) | 0.212 (McKinsey utility line) / 0.454 (business avg incl. levies) | — | highest major DC market |
| Singapore | 0.270 | 0.25–0.28 | SP tariff record high Q3 2026 (+17% QoQ) |
| Japan | 0.185 | 0.17–0.22 | TEPCO/KEPCO business average |
| India | 0.109 (national avg) / 0.078 (Maharashtra) / 0.087 (Tamil Nadu) | — | DCs reclassified industrial in Maharashtra |
| UAE | 0.110–0.120 | — | DEWA slab + fuel surcharge; PUE ≈1.79 in Gulf climate |
| Saudi Arabia | 0.074 (business) / 0.053 (industrial contract) | — | SERA two-tier 22/32 halalas |
| Qatar | 0.036 | — | |
| China | 0.080–0.140 (Guangdong/Jiangsu delivered); McKinsey utilities line $109/MWh | — | more expensive than US on the electricity line pre-subsidy; inland hubs (Inner Mongolia, Xinjiang) cheapest |
| Russia | ≈0.087 (1st price zone, 6.93 ₽/kWh) / ≈0.073 (Siberia, 5.87 ₽/kWh) | — | Jan–Apr 2026 industrial; converted at ≈80 ₽/$ |
| South Korea | 0.118–0.126 | — | KEPCO industrial tariff |

Facility-level levelized cost of energy (McKinsey, 100 MW AI colo, 20 yrs, computers excluded): China $198/MWh, Sweden $223, US $242, Singapore $315, UK $378.

## 5. Staff, headcount, lab P&L

### 5a. Compensation (2026)

| Company | Median TC, all job families | SWE median TC | Senior / staff SWE | Research role | Base-pay filing median (DOL FY2026) | Headcount |
|---|---|---|---|---|---|---|
| OpenAI | 536,020 | 875,000–883,000 | L5 ≈918k ($350k base + $568k stock); L7 SWE $1.9M–2.32M | Research Scientist $1.0M; Research Engineer $880k | 250,000 (308 filings, mid-half 245–321k) | ≈4,500 (Mar 2026); target ≈8,000 by end-2026; 4,433 (Epoch, Feb 2026) |
| Anthropic | 402,350 | 870,000–883,000 | Staff $1.295M–1.41M ($403k base + $1.01M stock) | — | 188,000 (264 filings, mid-half 161–213k) | ≈5,300 (S-1, 30 Sep 2026); ≈940 end-2024 |
| Google DeepMind | — | — | Google L5 ML ≈445k; L6 ≈646k | Research Scientist $471,780 | Google overall 197,000 (8,977 filings) | ≈6,000 (WSJ, Aug 2025) |
| Meta (MSL / AI) | — | ML Engineer $470,000 | E5 $457k; E6 $787k | — | Meta overall 214,000 (6,160 filings) | ≈3,400 in MSL (Jul 2025) |
| xAI | — | 640,000 (≈$240k base + $400k stock) | — | — | 245,000 (58 filings) | inside SpaceX (>22,000 FTE, Mar 2026) |
| Mistral AI | — | — | — | — | 280,000 (55 filings — highest median base) | n/p |
| Perplexity | — | 520,000 | 650,000 | — | — | n/p |

Mid-level SWE median across AI labs $620k vs $395k big tech (+57%); cash is 46–52% of package at labs vs 64–68% at big tech.

### 5b. Lab P&L (FY2026, USD)

| Metric | OpenAI | Anthropic |
|---|---|---|
| Revenue, latest quarter | $10.0B (Q3 2026, +~50% QoQ; +140–150% YoY) | $17.0B (Q3 2026, +46.7% QoQ; +1,127% YoY) |
| Revenue, 9M 2026 | ≈$22–24B (derived from Q1–Q3) | $33.2B (+1,206% YoY) |
| Annualized run-rate | $50B (Sep and end-Nov 2026; $20B end-2025, $40B Aug 2026) | ≈$67.8B end-Q3 (company-confirmed ~$50B net basis) |
| FY2026 revenue plan | ≈$35B projected (Bloomberg, Oct); $105B targeted for 2027 | — |
| Operating result | Adjusted operating loss $10.9B in Q3 (adj. op margin −109%, from −150%); $2.6B SBC excluded | Operating loss $567M in Q3; $1.26B 9M; operating margin −3.8%; adjusted operating income $4.1B 9M (12%), $2.5B Q3 (15%) |
| Cash burn | ≈$45B for 2026 | Operating cash flow +$6.6B 9M 2026; capex $925M |
| Compute / infrastructure | compute commitments ≈$750B through 2030 (projected) | $18.8B 9M 2026 = 57% of revenue (Q3 $9.9B, incl. $5.0B short-term capacity); FY2025 $7.3B = 160% of revenue |
| Gross margin | ≈33–40% blended (reported range) | 85.5% 9M 2026 (Q3 85.7%) vs 29.4% 9M 2025 |
| Total operating expenses | — | $34.5B 9M 2026 (+344% YoY) |
| Employees | ≈4,500–8,000 | 5,300 |
| Payroll (derived: headcount × median TC) | ≈$2.4B (4,500) to $4.3B (8,000) | ≈$2.1B |
| Revenue per employee | ≈$5.6M (Epoch, annualized $25B / 4,433) | ≈$9.0M (Epoch, annualized $30B / 3,332) |
| Labour as % of revenue (derived) | 8.6% at 8,000 staff and $50B run-rate | 3.1% at 5,300 staff and $67.8B run-rate |
| Labour $/1M tokens (derived, assumptions stated) | ≈$0.13/M at $4.3B payroll and ≈33T tokens/yr (blended ≈$1.50/M) | ≈$0.031/M at $2.1B payroll and ≈68T tokens/yr (blended ≈$0.99/M, SemiAnalysis agentic blend) |
| Human-labour share of token cost | ≈9% of revenue, small fraction of COGS vs compute | ≈3% of revenue; well under 5% of COGS once compute is 57% of revenue |

Derivation note: token volumes are implied from run-rate revenue ÷ SemiAnalysis-style blended realized price ($0.99/M for Opus-class agentic traffic at 300:1 input:output and >90% cache hits; ≈$1.50/M assumed for OpenAI's mix). Treat labour-per-token as an order-of-magnitude figure, not a measured one.

## 6. Gross margin and cost-per-token

| Provider / layer | Measure | Value | Period | Source type |
|---|---|---|---|---|
| Anthropic | Gross margin (cost of revenue) | −95% (2024) → 40% (2025) → 85.5% (9M 2026) | FY24–9M26 | S-1/A |
| Anthropic | Inference gross margin | 38% (2025) → mid-60s% (May 2026) → >70% (late 2026) | 2025–26 | SemiAnalysis |
| OpenAI | Blended gross margin | 33–40% | 2026 | reported/compiled |
| OpenAI | Adjusted operating margin | −109% (Q3 2026), from −150% | Q3 2026 | WSJ/investor docs |
| Crusoe (host) | Gross margin, DeepSeek R1 0528 | up to 83% on input, 45% on output | Feb 2026 | SemiAnalysis InferenceX |
| Crusoe | Cost to serve | $0.226/M input, $2.955/M output (price $1.35/$5.40) | Feb 2026 | SemiAnalysis |
| Frontier serving (simulated) | Cost per 1M output tokens | median $2.41 (p10 $1.17, p90 $4.73); input median $0.14/M | Jun 2026 | CodeSOTA Monte Carlo |
| Implied margin at list | Opus tier $25/M out: 81–95%; Sonnet $15: 68–92%; $10 tier: 53–88%; $5 tier: 5–77% | — | Jun 2026 | same |
| Subscription arbitrage | API-equivalent value vs plan price | 20× (Claude Pro $20→$400), 35× (ChatGPT Plus $20→$700), 70× (ChatGPT Pro $200→$14,000) | Jun 2026 | SemiAnalysis experiment |
| DeepSeek | Theoretical cost-profit ratio, V3/R1 on $2/h H800s | 545% (84.5% margin) | Feb 2025 | DeepSeek disclosure |
| B200 8-GPU server, gpt-oss-120b | Cost per 1M tokens at $4/GPU-hr | $0.025 fully busy, $0.05 at 50%, $0.10 at 25% | Nov 2026 | FlexiCloud/InferenceX |
| Same server | Revenue per fully busy hour vs $32 cost | cheapest $56, median $185, dearest $505 | Nov 2026 | same |
| Self-host vs API | GLM-5.3 on B300 | $0.030/M self-hosted vs $0.303/M API (10×) | Nov 2026 | InferenceX |
| Rack-scale serving | Revenue per GPU-hour, GB300 NVL72 on V4.1-Flash | $39/GPU-hr at DeepSeek off-peak prices; break-even at 37% utilization (renting), 7% (owning) | Oct 2026 | 06.ai |
| Zhipu | Gross margin on cloud API | 24.6% (H1 2026, from −0.4%) | H1 2026 | 36Kr |
| MiniMax | Gross margin, whole company | 17.9% | H1 2026 | filings |
| Fireworks | Gross margin | ~50% (target 60%) | 2026 | private/reported |
| Cerebras | Core gross margin | 41% (cloud services 53%) | Q2 2026 | reported |
| Nebius | Adjusted EBITDA margin, AI business | 50% | Q2 2026 | reported |
| Epoch AI | Inference price decline at GPT-3.5-level quality | $20.00/M (Nov 2022) → $0.07/M (Oct 2024), 286× in 22 months | 2022–24 | Epoch |
| GPU-owner vs renter | Owner cost per GPU-hour (SemiAnalysis TCO) | B200 $1.95; GB300 rack GPU $2.65; renter break-even 15% / 7% utilization | 2026 | SemiAnalysis |
| Market split | Blended $/M on OpenRouter: Western $2.53 vs Chinese $0.25 (10.1×) | — | Jun 2026 | CodeSOTA dataset |

## 7. Sources

| Topic | URL |
|---|---|
| OpenAI pricing (vendor) | https://developers.openai.com/api/docs/pricing |
| Anthropic pricing (vendor) | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini pricing (vendor) | https://ai.google.dev/gemini-api/docs/pricing |
| xAI pricing (vendor) | https://docs.x.ai/developers/pricing |
| DeepSeek pricing (vendor) | https://api-docs.deepseek.com/quick_start/pricing/ |
| Meta Model API pricing (vendor) | https://dev.meta.ai/docs/pricing-rate-limits |
| Fireworks serverless pricing | https://docs.fireworks.ai/serverless/pricing |
| Mistral pricing | https://mistral.ai/pricing |
| Alibaba Model Studio pricing | https://alibabacloud.com/help/en/model-studio/model-pricing |
| Z.ai pricing | https://docs.z.ai/guides/overview/pricing |
| MiniMax pricing | https://platform.minimax.io/docs/pricing/overview |
| Moonshot/Kimi | https://llm.okamomedia.tokyo/en/pricing |
| Perplexity API pricing | https://docs.perplexity.ai/pricing |
| Perplexity Agent API models | https://docs.perplexity.ai/docs/agent-api/models |
| Cross-vendor token rate card (4 Dec 2026) | https://whichmodelhq.com/references/official-api-token-rates |
| Cross-vendor token rate card (5 Dec 2026) | https://goingstellar.ro/research/llm-api-prices-per-million-tokens-december-2026-openai-anthropic-gemini-mistral-xai-deepseek/ |
| December 2026 rate card w/ batch | https://iotdigitaltwinplm.com/llm-api-pricing-december-2026-gpt-claude-gemini-grok-deepseek-ergo/ |
| Chinese model comparison | https://compareaibots.com/chinese-ai-models/ |
| Chinese LLM pricing (47 models) | https://www.llmabacus.com/en/chinese-llm-api-pricing |
| Runway media pricing (video/image/audio) | https://dev.runway.com/pricing · https://docs.dev.runwayml.com/guides/pricing |
| Video per-second comparison | https://aigrowthkit.me/blog/ai-video-api-pricing · https://www.aiblogly.com/ai-video-generation-api-pricing |
| Image per-image comparison | https://airatecard.com/en/articles/image-api-pricing · https://www.aiblogly.com/ai-image-generation-api-pricing · https://www.appndo.com/models/image |
| Audio / realtime pricing | https://benchlm.ai/media-pricing |
| ElevenLabs pricing | https://elevenlabs.io/pricing/api |
| GPU rental index (daily) | https://tensorcore.si/gpu-cloud-pricing/ |
| GPU rental statistics + provider pages | https://aiservicescompanies.com/research/gpu-cloud-pricing-statistics-2026/ |
| Cloud GPU price comparison | https://hostingx.solutions/articles/cloud-gpu-pricing · https://www.economize.cloud/resources/gpu/pricing/ |
| H100/H200/B200 per-hour by provider | https://joulemath.com/gpu/ · https://kingy.ai/gpu-prices/ · https://obolith.com/gpu-cloud-pricing |
| CoreWeave pricing | https://coreweave.com/pricing |
| Lambda pricing | https://lambda.ai/pricing |
| RunPod pricing | https://runpod.io/pricing |
| Vast.ai marketplace | https://console.vast.ai/api/v0/bundles/ |
| TPU pricing (vendor) | https://cloud.google.com/tpu/pricing |
| TPU analysis | https://leanopstech.com/blog/google-cloud-tpu-pricing/ · https://vitna.ai/posts/google-tpu-pricing |
| AI DC cost per MW (scope comparison, cites SemiAnalysis/NBER/Epoch/T&T) | https://gpusmith.com/articles/en/ai-data-center-cost-per-mw-by-scope |
| Epoch AI datacenter cost breakdown | https://epoch.ai/data-insights/ai-datacenter-cost-breakdown |
| NBER AI datacenter cost paper | https://nber.org/system/files/working_papers/w35865/w35865.pdf |
| SemiAnalysis GB200 vs H100 rack cost | https://newsletter.semianalysis.com/p/h100-vs-gb200-nvl72-training-benchmarks |
| GPU/rack purchase prices | https://gpusmith.com/articles/en/nvidia-data-center-gpu-pricing-guide · https://strategiccryptoreserve.ca/ai-data-center-cost.html · https://metrocoloadvisory.com/data-center-cost |
| GPU depreciation schedules | https://www.amcompute.com/gpu-depreciation-schedules · https://aircloud.dev/blog/gpu-depreciation-useful-life · https://gpuinsights.net/server-useful-life-gpu-depreciation-2026 |
| US electricity by state (EIA-derived) | https://dchub.cloud/grid/electricity-prices · https://datacentermap.dev/electricity-prices/ · https://amcompute.com/data-center-site-finder |
| Global electricity benchmarks (126 markets) | https://coloprice.com/energy |
| Europe/Eurostat band IG comparison | https://stackpath.ie/us/electricity-prices-for-data-centres · https://stackpath.ie/global/where-ai-can-plug-in |
| McKinsey levelized AI colo energy cost | https://greeener.ai/news/china-ai-power-costs (reporting McKinsey Global Institute, 30 Jun 2026) |
| Russia wholesale/industrial power prices | https://referent.cntd.ru/news/read/rost-optovyx-cen-na-elektroenergiiu-v-2026-godu-mozet-sostavit-10-18/novosti-energetiki |
| OpenAI comp (levels.fyi) | https://www.levels.fyi/companies/openai/salaries |
| Anthropic comp (levels.fyi) | https://www.levels.fyi/companies/anthropic/salaries |
| AI lab comp comparison | https://gitgood.dev/comp/reports/ai-lab-compensation-2026 · https://aiengineerinsights.com/blog/ai-engineer-salary/ |
| DOL base-pay filings | https://tiered.app/blog/ai-lab-pay-ladder-openai-anthropic-xai-2026 |
| DeepMind posted pay | https://workinsiders.com/google-deepmind-salaries/ |
| Anthropic S-1/A financials | https://sec-api.io/insights/anthropic-ant-s-1-and-s-1-a-ipo-filings-analysis-q3-2026-revenue-17-0bn-and-895bn-compute-commitments |
| Anthropic revenue/burn analysis | https://www.useluminix.com/reports/company-overviews/anthropic-revenue-and-burn-rate |
| Anthropic headcount (S-1) | https://sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm |
| Lab headcount + revenue/employee | https://safeguard.sh/resources/blog/ai-lab-headcount-and-revenue-per-employee-anthropic-openai-and-others · https://epoch.ai/data/ai_companies_staff_reports.csv |
| OpenAI cash burn $45B / revenue | https://www.bloomberg.com/news/articles/2026-12-01/openai-s-cash-burn-to-hit-45-billion-in-2026-information-says |
| OpenAI Q3 revenue/loss | https://www.akka.app/post/openai-revenue |
| OpenAI run-rate plateau | https://signalfresco.com/charts/openai-annualized-revenue-holds-at-50-billion-from-september-to-end-november-2026/ · https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56 |
| Inference unit economics | https://newsletter.semianalysis.com/p/inferencex-v2-nvidia-blackwell-vs |
| AI value capture / margin shift | https://newsletter.semianalysis.com/p/ai-value-capture-the-shift-to-model |
| Bedrock/Vertex TaaS margins | https://newsletter.semianalysis.com/p/anthropic-growth-and-bedrock-mix |
| Token margin simulations | https://www.codesota.com/guides/token-margins · https://mlkan.substack.com/p/how-to-estimate-gross-margins-for |
| Serving cost per token / margin table | https://06.ai/packs/inference-margins · https://flexicloud.co/blogs/llm-inference-providers-explained |
| Anthropic gross margin from S-1 | https://mlq.ai/academy/how-ai-works/what-ai-costs-to-run |
| Inference cost decline (Epoch) | https://aiservicescompanies.com/research/ai-inference-cost-statistics-2026 |
