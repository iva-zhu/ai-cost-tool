# Generative & embedding models (non-chat) — cost catalog

Snapshot: **December 2026**. All prices are **USD list** unless noted, pay-as-you-go, single unit, no retries/batch discounts.
`sizes` are parameter counts of the **generative core** (denoiser/transformer/encoder), not the whole pipeline; `?` = not published.
Prices marked † are for **retired/deprecated** models (kept for historical comparison).

---

## 1. Model catalog

| id | name | vendor | category | size_b | unit | typical_unit_work | provider_hosting | notes |
|---|---|---|---|---|---|---|---|---|
| `dall-e-3` | DALL·E 3 | OpenAI | image | ? | per image | 1 gen, 1024×1024, standard | OpenAI, Azure OpenAI | † removed from current API docs; last list $0.040 (1024² std), $0.080 (HD), $0.120 (HD wide). Successor: gpt-image family |
| `gpt-image-1` | GPT Image 1 | OpenAI | image | ? | per image / per 1M img tokens | 1 gen, 1024×1024 | OpenAI, Azure, Together | † shut down **2026-10-23**. $0.011 low / $0.042 med / $0.167 high (1024²); tokens $10 in / $40 out per 1M |
| `gpt-image-1.5` | GPT Image 1.5 | OpenAI | image | ? | per image / per 1M img tokens | 1 gen, 1024×1024 | OpenAI, Azure, Databricks, Together | † shut down **2026-12-01**. $0.009 / $0.034 / $0.133 (1024²), $0.013 / $0.050 / $0.200 (1024×1536). Tokens $8 in / $32 out |
| `gpt-image-2` | GPT Image 2 | OpenAI | image | ? | per 1M img tokens | 1 gen, 1024×1024 | OpenAI | ≈$0.006 low / $0.053 med / $0.211 high (1024²). Always high-fidelity image input on edits → extra input tokens |
| `gpt-image-2.5-flare` | GPT Image 2.5 Flare (fast) | OpenAI | image | ? | per 1M img tokens | 1 gen, 1 MP | OpenAI | $8 image-in / $30 image-out, $5 text-in per 1M; no official per-image table. ~$0.03/img street estimate |
| `gpt-image-2.5-sunburst` | GPT Image 2.5 Sunburst (edit/quality) | OpenAI | image-edit | ? | per 1M img tokens | 1 edit, 1 ref image + 1 MP out | OpenAI | Same token rates as Flare; mainline default for edits; "Images" API + Responses image tool |
| `midjourney-v7` | Midjourney v7 | Midjourney | image | ? | per image (reseller) / per fast-hour | 1 grid (4 imgs), 1024²-ish | No official API; resellers | No public API (ToS bans automation). $0.045–0.088/img via resellers. Subscription $10/$30/$60/$120 mo = 3.3/15/30/60 fast h; ~1 min per SD job |
| `midjourney-v6` | Midjourney v6.x | Midjourney | image | ? | per image (reseller) | 1 grid (4 imgs) | Resellers only | Legacy; same subscription economics, ~$0.02–0.05/img effective |
| `flux-1-schnell` | FLUX.1 [schnell] | Black Forest Labs | image | 12 | per image | 1 gen, 1024², 1–4 steps | BFL, Replicate, fal | Apache-2.0 open weights. $0.003/img (Replicate); ~4× cheaper than dev |
| `flux-1-dev` | FLUX.1 [dev] | Black Forest Labs | image | 12 | per image / per GPU-s | 1 gen, 1024², 28 steps | Self-host, Replicate, fal | Non-commercial licence (open weights). $0.025/img hosted; ~1.5 s on H100 → ~$0.002 raw GPU |
| `flux-1.1-pro` | FLUX 1.1 [pro] | Black Forest Labs | image | 12 | per image | 1 gen, 1 MP | BFL API, Replicate, Comfy | $0.04/img (4 credits, 1 credit = $0.01) |
| `flux-1.1-pro-ultra` | FLUX 1.1 [pro] Ultra | Black Forest Labs | image | 12 | per image | 1 gen, up to 4 MP | BFL API | $0.06/img; >4 MP billed at 4k tier |
| `flux-2-pro` | FLUX.2 [pro] | Black Forest Labs | image | 32 | per image (per MP) | 1 gen, 1 MP | BFL API | From $0.03/MP; 4 MP + reference ≈ $0.09–0.135 |
| `flux-2-flex` | FLUX.2 [flex] | Black Forest Labs | image-edit | 32 | per image (per MP) | 1 gen/edit, 1 MP, ≤4 refs | BFL API | $0.05/MP base; 1 MP + 1 ref $0.10; 4 MP + 4 refs $0.40 |
| `sd-1.5` | Stable Diffusion 1.5 | Stability AI | image | 0.86 | per GPU-second | 1 gen, 512², 30 steps | Self-host only | Open (OpenRAIL-M). ~0.5 s on a 4090; ~0.03 PFLOP |
| `sdxl` | Stable Diffusion XL 1.0 | Stability AI | image | 3.5 (2.6 UNet) | per GPU-second | 1 gen, 1024², 30 steps (CFG) | Self-host, Replicate, fal | OpenRAIL++. ~1.2 s on H100 → ~$0.0018 raw; ~0.5–0.9 PFLOP |
| `sd-3.5-large` | SD 3.5 Large | Stability AI | image | 8.1 | per GPU-second | 1 gen, 1 MP, 28 steps | Self-host, Stability API | Community licence (<$1M rev). Step-distilled Turbo in 4 steps |
| `sd-3.5-medium` | SD 3.5 Medium | Stability AI | image | 2.5 | per GPU-second | 1 gen, 0.25–2 MP, 28 steps | Self-host | MMDiT-X; ~9.9 GB VRAM excl. text encoders |
| `ideogram-3.0` | Ideogram 3.0 | Ideogram | image | ? | per image | 1 gen, 1K | Ideogram API | $0.03 flash/turbo, $0.06 default, $0.09 quality; +char-ref $0.10–0.20. Strong text rendering |
| `ideogram-4.6` | Ideogram 4.6 | Ideogram | image | ? | per image | 1 gen, 1K–2K | Ideogram API | $0.008 very-low … $0.10 high; 4K up to $0.20–0.60. 4.0 tier: $0.03/$0.06/$0.10 |
| `imagen-4` | Imagen 4 | Google | image | ? | per image | 1 gen, up to 2K | Vertex AI / Agent Platform | † discontinued 2026-06-30. $0.04/img ($0.02 fast, $0.06 ultra); upscale $0.06 |
| `imagen-4-ultra` | Imagen 4 Ultra | Google | image | ? | per image | 1 gen, up to 2K | Vertex AI | † $0.06/img; 4-image request = $0.24 |
| `nano-banana-pro` | Nano Banana Pro (Gemini 3 Pro Image) | Google | image | ? | per image | 1 gen, 1K–2K, ≤14 refs | Gemini API, Vertex | $0.134 (1K/2K), $0.24 (4K); batch/flex $0.067 / $0.12 |
| `nano-banana-2.1` | Nano Banana 2.1 | Google | image | ? | per image | 1 gen, 1K | Gemini API | $0.0336 (1K), $0.113 (4K), $0.34 (8K); the official Imagen 4 replacement |
| `seedream-4.5` | Seedream 4.5 | ByteDance | image | ? | per image | 1 gen, 2K–4K, ≤10 refs | BytePlus ModelArk | $0.04/img flat incl. 4K; very strong price/quality |
| `seedream-5.0-pro` | Seedream 5.0 Pro | ByteDance | image | ? | per image | 1 gen, 1K–2K | BytePlus ModelArk | $0.045 (≤2.61 MP), $0.09 (>2.61 MP); no 4K |
| `firefly-image-4-ultra` | Firefly Image 4 Ultra | Adobe | image | ? | per generation (credits) | 1 gen, 1 image | Firefly Services API (enterprise) | 20 credits/gen on CC/Firefly plans; no public $/img for the API (contract pricing), 4 RPM / 9k RPD default |
| `firefly-image-5` | Firefly Image 5 | Adobe | image | ? | per generation (credits) | 1 gen, 1 image | Firefly Services `/v4/images/generate-async` | 10 credits/gen; 2 credits ≈ $0.01 on 2,000-credit plans → ~$0.05 |
| `recraft-v4.1` | Recraft V4.1 | Recraft | image | ? | per image | 1 gen, raster 1 MP | Recraft API | $0.035 raster, $0.08 SVG vector; prepaid units $1 / 1,000 |
| `qwen-image` | Qwen-Image | Alibaba | image | 20 | per GPU-second / per image | 1 gen, 1328×1328, 50 steps | Self-host, fal, DashScope | Apache-2.0. MMDiT 20B + Qwen2.5-VL 7B encoder; best-in-class CJK text |
| `hidream-i1-full` | HiDream-I1 Full | HiDream.ai | image | 17 | per GPU-second | 1 gen, 1024², 28–50 steps | Self-host, fal, WaveSpeed | MIT weights. Sparse DiT + MoE; Dev/Fast variants are cheaper |
| `kolors-2.0` | Kolors 2.0 | Kuaishou | image | ~2.6 | per GPU-second | 1 gen, 1024² | Self-host | UNet + ChatGLM3 text encoder; strong CN aesthetics, permissive licence |
| `z-image-turbo` | Z-Image Turbo | Tongyi-MAI (Alibaba) | image | 6 | per GPU-second | 1 gen, 1024², 8 steps | Self-host | 16 GB VRAM consumer-class; ~1 s/img on 4090 |
| `runway-gen4-image` | Gen-4 Image | Runway | image | ? | per image | 1 gen, refs allowed | Runway Dev API | From $0.05/img; `gen4_image_turbo` $0.02/img |
| `gpt-image-2-edit` | GPT Image 2 edit | OpenAI | image-edit | ? | per 1M img tokens | 1 edit, 1–N refs, 1 MP out | OpenAI | High-fidelity input always → edits cost more input tokens than generations |
| `flux-kontext-pro` | FLUX.1 Kontext [pro] | Black Forest Labs | image-edit | 12 | per image | 1 edit, 1 ref, 1 MP | BFL API, Comfy | $0.04/img; the reference "cheap instruction edit" |
| `flux-kontext-max` | FLUX.1 Kontext [max] | Black Forest Labs | image-edit | 12 | per image | 1 edit, 1 ref, 1 MP | BFL API | $0.08/img |
| `qwen-image-edit` | Qwen-Image-Edit | Alibaba | image-edit | 20 | per GPU-second / per image | 1 instruction edit, 1 MP | Self-host, fal, DashScope | Apache-2.0; same MMDiT backbone as Qwen-Image |
| `hidream-e1.1` | HiDream-E1.1 | HiDream.ai | image-edit | 17 | per GPU-second | 1 instruction edit, 1 MP | Self-host, fal | Open instruction-based editing on the I1 backbone |
| `real-esrgan` | Real-ESRGAN (upscale) | Xintao Wang et al. | image-edit | 0.017 | per request (≤27 s GPU) | 1 upscale 2×/4×/8× | Replicate, API.market, self-host | BSD-3. Open; RRDB generator. $0.0068/unit hosted |
| `pruna-p-upscale` | Pruna P-Image Upscale | Pruna AI | image-edit | ? | per image (by output MP) | 1 upscale to 1–4 MP | API.market, Pruna | $0.0063 (1–4 MP), $0.0126 (4–8 MP), $0.0252 (8–16 MP) |
| `topaz-image-upscale` | Topaz Image Upscale | Topaz Labs | image-edit | ? | per credit ($0.08–0.10) | 1 upscale 2×/4×/6× | Topaz API | $0.10/credit PAYG; $50/mo = 500 credits; unit count scales with output MP |
| `magnific-creative` | Magnific Creative Upscaler | Magnific (ex-Freepik) | image-edit | ? | per image (by output area) | 1 upscale 2×–16× + prompt | Magnific API | €0.10 (2× from 640×480) … €0.50 (8×); "Precision" mode = no hallucination |
| `recraft-creative-upscale` | Recraft Creative Upscale | Recraft | image-edit | ? | per image | 1 upscale, model decides scale | Recraft API | $0.375/img — 55× Real-ESRGAN; buys detail invention, not fidelity |
| `clarity-upscaler` | Clarity Upscaler | philz1337x | image-edit | ? | per request (≤15 s GPU) | 1 prompt-guided upscale ×2 | Replicate, API.market | $0.02/unit; SD-based tile redraw |
| `sora-2` | Sora 2 | OpenAI | video | ? | per second | 720p, 24 fps, with audio | — | † shut down 2026-09-24. Last price $0.10/s (720p); no replacement API |
| `sora-2-pro` | Sora 2 Pro | OpenAI | video | ? | per second | 720p / 1080p, 20 s max | — | † $0.30/s (720p), $0.50 (1792×1024), $0.70 (1080p) |
| `veo-3` | Veo 3 | Google | video | ? | per second | 8 s, 720p/1080p, with audio | Vertex AI, Gemini API | † retired 2026-06-30; $0.40/s with audio, $0.20 without |
| `veo-3.1` | Veo 3.1 | Google | video | ? | per second | 8 s, 720p/1080p, 24 fps + audio | Vertex AI | $0.40/s with audio, $0.20/s video-only; 4K $0.60/$0.40 |
| `veo-3.1-fast` | Veo 3.1 Fast | Google | video | ? | per second | 8 s, 720p/1080p | Vertex AI | $0.10/s (720p), $0.12 (1080p), $0.30 (4K) with audio |
| `veo-3.1-lite` | Veo 3.1 Lite | Google | video | ? | per second | 8 s, 720p/1080p | Vertex AI | $0.05/s (720p), $0.08 (1080p) with audio; $0.03/0.05 without |
| `gemini-omni-1.2-flash` | Gemini Omni 1.2 Flash (video) | Google | video | ? | per second | 720p out | Gemini API | ≈$0.07/s at 720p — the post-Veo default on the Gemini API |
| `runway-gen4.5` | Gen-4.5 | Runway | video | ? | per second | 5–10 s, 720p/1080p | Runway Dev API | $0.12/s (12 credits); API exposes queue vs generation time (good for energy fits) |
| `runway-gen4-turbo` | Gen-4 Turbo | Runway | video | ? | per second | 5–10 s, image→video | Runway Dev API | $0.05/s; standard Gen-4 is app-only (12 credits/s) |
| `kling-3.0-pro` | Kling 3.0 Pro | Kuaishou | video | ? | per second | 5–10 s, 1080p | fal, Runway, Kling API | $0.12/s silent, $0.17/s with audio (Runway); fal v3 pro $0.14/s |
| `kling-4.0` | Kling 4.0 / 4.0 Flash | Kuaishou | video | ? | per second | 5–10 s, up to 4K | fal, Runway, Kling API | Flash $0.094/s; 4K $0.43/s; 1080p floor $0.188/s (Higgsfield) |
| `hailuo-h3` | Hailuo H3 (MiniMax H3, hosted) | MiniMax | video | 33 | per second | 4–15 s, 768p, 24 fps + 32 kHz audio | fal, MiniMax API | $0.03/s i2v & t2v, $0.05/s reference-to-video; H3 Max Turbo $0.015/s |
| `hailuo-2.3` | Hailuo 2.3 (legacy) | MiniMax | video | ? | per video (fixed length) | 6 s or 10 s, 768p/1080p | MiniMax API, fal | 768p 6 s $0.28, 10 s $0.56, 1080p 6 s $0.49; 2.3-Fast $0.19/$0.32/$0.33. 512p tier from $0.10 |
| `minimax-h3-open` | MiniMax H3 (open weights) | MiniMax | video | 33 | per GPU-second | 4–15 s, 768p, 24 fps | Self-host | Community licence **excludes US/EU/UK/KR**; official example uses 4 GPUs |
| `pika-2.5` | Pika 2.5 | Pika Labs | video | ? | per second | 5–10 s, 720p/1080p | Pika API | $0.02/s (480p), $0.04/s (720p), $0.06/s (1080p); Pika H3 Flex 768p $0.02/s |
| `luma-ray3.2` | Ray3.2 | Luma AI | video | ? | per second (5 s / 10 s gen) | 5 s, 540p/720p/1080p | Luma API, Dream Machine | API $0.03/s (540p), $0.06 (720p), $0.24 (1080p); 10 s = 3× the 5 s price; HDR 2×, +EXR 3× |
| `wan-2.2-a14b` | Wan 2.2 A14B / TI2V-5B | Alibaba | video | 27 MoE (14 active) / 5 | per GPU-second | 5 s, 480p/720p, no audio | Self-host, fal, Replicate | Apache-2.0, no regional limits. A14B needs 80 GB; 5B runs on a 4090. ~143 s → 56 s per 5 s 720p clip on 1×H100 (≈$0.04) |
| `wan-3.0` | Wan 3.0 / 3.0 Prime | Alibaba | video | ? | per second | 5–10 s, 480p–1080p | Alibaba Model Studio, fal, Pika | Closed. $0.05/s (480p), $0.10 (720p), $0.20 (1080p); Prime 480p $0.068 / 720p $0.14 / 1080p $0.28 |
| `hunyuanvideo-1.5` | HunyuanVideo 1.5 | Tencent | video | 8.3 | per GPU-second | 5 s (121 frames), 480p/720p → 1080p upscale | Self-host | Licence excludes EU/UK/KR; 14 GB VRAM with offload; 75 s for a 480p i2v clip on a 4090 |
| `ltx-2.5` | LTX-2.5 | Lightricks | video | 22 | per GPU-second | multi-shot, up to ~1088×1920, with audio | Self-host, LTX API | LTX-2.x community licence (free <$10M rev); 32 GB VRAM; fastest open model with sound |
| `seedance-2.0` | Seedance 2.0 | ByteDance | video | ? | per second / per token | 5 s, 720p/1080p | fal, Pika, Runway | $0.175/s (720p, Pika), $0.267 ($0.30 Runway); fal bills per 1k output tokens at $0.014 |
| `seedance-2.5` | Seedance 2.5 | ByteDance | video | ? | per second / per token | 5 s, 720p/1080p | fal, Pika, Runway | $0.267/s (720p), $0.657/s (1080p) on Pika; ~$1.16/s 1080p on fal |
| `whisper-large-v3` | Whisper large-v3 | OpenAI | stt | 1.55 | per audio minute | 1 min audio, batch | OpenAI API, Deepgram, self-host | $0.006/min (whisper-1 † Feb 2027); Deepgram $0.0048/min. Open weights (MIT) |
| `whisper-large-v3-turbo` | Whisper large-v3-turbo | OpenAI | stt | 0.81 | per audio minute | 1 min audio, 30 s windows | Groq, fal, self-host | 4 decoder layers instead of 32; ~8× faster; $0.001/min on cheap hosts. No translation |
| `gpt-4o-transcribe` | gpt-4o-transcribe | OpenAI | stt | ? | per audio minute (token-billed) | 1 min audio | OpenAI API | ≈$0.006/min ($2.50 in / $10 out per 1M). † shutdown 2027-02-26; 25 MB/file, no SRT/VTT |
| `gpt-transcribe` | gpt-transcribe | OpenAI | stt | ? | per audio minute | 1 min audio | OpenAI API | $0.0045/min, current default; live variants `gpt-live-transcribe` $0.017/min |
| `deepgram-nova-3` | Nova-3 | Deepgram | stt | ? | per audio minute | 1 min pre-recorded mono | Deepgram | $0.0043/min pre-recorded ($0.0052 multilingual), $0.0077/min list streaming; diarization included on batch |
| `deepgram-flux` | Flux STT | Deepgram | stt | ? | per minute of session | live conversation | Deepgram | $0.0065/min promo ($0.0077 list) English; billed on WebSocket open time |
| `assemblyai-stt-3.7` | AssemblyAI STT 3.7 | AssemblyAI | stt | ? | per audio hour | 1 h pre-recorded | AssemblyAI | $0.21/hr; realtime $0.30/hr, agent $0.45/hr; add-ons keyterms/prompting $0.05/hr, diarization $0.02/hr |
| `parakeet-tdt-0.6b` | Parakeet TDT 0.6B v3 | NVIDIA | stt | 0.6 | per GPU-second | 1 h audio, batch-8 | Self-host (NeMo), HF | CC-BY-4.0; 25 European languages; 239× realtime on L4 |
| `eleven-v3` | ElevenLabs v3 | ElevenLabs | tts | ? | per 1k characters | 1,000 chars ≈ 1 min speech | ElevenLabs API | $0.08/1k chars (~$0.08/min); 5,000-char request cap; multi-speaker dialogue, audio tags |
| `eleven-v4-turbo` | Eleven v4 Turbo | ElevenLabs | tts | ? | per 1k characters | 1,000 chars | ElevenLabs API | $0.04/1k (~$0.04/min); ~100 ms latency, for agents |
| `eleven-flash-v2.5` | Eleven Flash v2.5 | ElevenLabs | tts | ? | per 1k characters | 1,000 chars | ElevenLabs API | $0.04/1k; ~75 ms latency, 32 languages, 40k-char cap — default for voice cloning at scale |
| `openai-tts-1` | tts-1 | OpenAI | tts | ? | per 1M characters | 1M chars ≈ 1,000 min | OpenAI API | $15/1M chars (~$0.0144/min measured). † shutdown 2027-01-06 |
| `openai-tts-1-hd` | tts-1-hd | OpenAI | tts | ? | per 1M characters | 1M chars | OpenAI API | $30/1M chars (~$0.0143/min measured). † 2027-01-06 |
| `gpt-4o-mini-tts` | gpt-4o-mini-tts | OpenAI | tts | ? | per 1M audio tokens | 1 min speech ≈ 1.5k audio tokens | OpenAI API | $0.60/1M text-in + $12/1M audio-out; ~$0.015/min. † 2027-01-06 |
| `cartesia-sonic-3.6` | Sonic 3.6 | Cartesia | tts | ? | per 1M characters | 1M chars ≈ 750–800 credits/min | Cartesia, Together | 1 credit/char: $65/1M (Together), $45/1M (Startup), $38/1M (Scale); IVC on Pro $5/mo |
| `kokoro-82m` | Kokoro 82M | hexgrad | tts | 0.082 | per 1M characters | 1M chars | Together, Replicate, self-host | Apache-2.0; $4/1M chars on Together — the cheapest usable TTS |
| `google-chirp3-hd` | Chirp 3: HD | Google | tts | ? | per 1M characters | 1M chars | Google Cloud TTS | $30/1M chars (Neural2 $16, Standard $4, Studio $160; 1M chars/mo free) |
| `assemblyai-tts-1` | AssemblyAI TTS-1 | AssemblyAI | tts | ? | per 1M characters | 1M chars | AssemblyAI | $15/1M chars, cloned voices same price, EU processing same price |
| `suno-v5` | Suno v5 / v5.5 / v6 | Suno | music | ? | per song request | 1 song ≈ 2–4 min, usually 2 tracks | Consumer app; resellers only | No public API (partner beta). $0.06–$0.11/request at resellers; $0.10/call typical, returns 2 tracks → ~$0.05/track |
| `udio` | Udio | Udio | music | ? | per credit | 1 song ≈ 10 credits (2:10) | Consumer app | $10/mo = 2,400 credits → ~$0.04/song; 100 credits = $3.00 top-up. No public API |
| `musicgen-large` | MusicGen Large | Meta | music | 3.3 | per GPU-second | 30 s audio, 32 kHz | Self-host | MIT weights; ~1–2 min on an A100 for 30 s → ~$0.001–0.003 |
| `stable-audio-2.5` | Stable Audio 2.5 | Stability AI | music | ? | per generation | up to 3 min, 44.1 kHz | Stability API | 8 credits = **$0.08**/generation regardless of length |
| `stable-audio-3.0` | Stable Audio 3.0 | Stability AI | music | ? | per generation | up to 6 min | Stability API | 8 credits = $0.08/generation; audio-to-audio and inpaint same rate |
| `lyria-3-pro` | Lyria 3 Pro | Google | music | ? | per song | couple of minutes, 44.1 kHz stereo + vocals | Vertex AI, Gemini API | `lyria-3-pro-preview`; text or image → music, lyrics, instrumental mode |
| `lyria-3-clip` | Lyria 3 Clip | Google | music | ? | per clip | fixed 30 s | Vertex AI, Gemini API | `lyria-3-clip-preview`; loops/previews; cheapest Lyria tier |
| `mureka-v9` | Mureka V9 / O2 | Mureka (Skywork) | music | ? | per song | 1 song with vocals | Mureka API | $0.03–$0.15/song from your lyrics; $0.30–$0.50 from a prompt; prepaid from $1,000 |
| `tripo-h3.5` | Tripo H3.5 / H3.1 | Tripo AI | 3d | ? | per model | 1 textured mesh, PBR optional | Tripo API | $0.30 flat (H3.1 i2v, standard texture), $0.40 (H3.5), +$0.05 quad, +$0.05 HD texture; failures not charged |
| `meshy-7.1` | Meshy 7.1 / 6 | Meshy | 3d | ? | per model (credits) | 1 textured mesh 2K/4K | Meshy API | 30 credits (20 mesh + 10 texture), 35 at 8K, +5 ultra 2K/4K geometry; ~$0.38–0.47 at Studio/Ultra rates |
| `hunyuan3d-3.1` | Hunyuan3D 3.1 (hosted) | Tencent | 3d | ? | per model | 1 textured mesh | Tencent Cloud | 35 credits (25 normal + 10 PBR) ≈ $0.51–0.70; self-host 2.1 on an A100 ≈ $0.04 (2 min) |
| `rodin-gen2.5` | Rodin Gen-2.5 | Hyper3D | 3d | ? | per model | 1 PBR mesh | Hyper3D | ~0.5 credits on Creator ($30 ≈ 60 models) → $0.50–0.75 |
| `text-embedding-3-small` | text-embedding-3-small | OpenAI | embedding | ? | per 1M tokens | 1M tokens ≈ 1,500 pages | OpenAI, Azure | $0.02/1M (batch $0.01), 1536 dims, 8K ctx, MTEB ~62 |
| `text-embedding-3-large` | text-embedding-3-large | OpenAI | embedding | ? | per 1M tokens | 1M tokens | OpenAI, Azure | $0.13/1M (batch $0.065), 3072 dims (Matryoshka), 8K ctx, MTEB ~65 |
| `voyage-3.5` | voyage-3.5 | Voyage AI (MongoDB) | embedding | ? | per 1M tokens | 1M tokens | Voyage, Bedrock | $0.06/1M, 1024 dims, 32K ctx; 200M tokens free. Lite $0.02 |
| `voyage-3-large` | voyage-3-large | Voyage AI | embedding | ? | per 1M tokens | 1M tokens | Voyage | $0.18/1M, 1024/2048 dims, 32K ctx |
| `voyage-4-large` | voyage-4-large | Voyage AI | embedding | ? | per 1M tokens | 1M tokens | Voyage | $0.12/1M (4: $0.06, 4-lite: $0.02); current flagship generation |
| `bge-m3` | BGE-M3 | BAAI | embedding | 0.568 | per 1M tokens | 1M tokens, 8192-token chunks | DeepInfra, self-host | MIT weights; $0.010–0.011/1M hosted, free self-host; dense+sparse+ColBERT in one model, 100+ langs |
| `e5-large-v2` | E5 Large v2 | Microsoft | embedding | 0.335 | per 1M tokens | 1M tokens, 512-token ctx | DeepInfra, self-host | MIT; $0.011/1M hosted. Needs `query:`/`passage:` prefixes |
| `jina-embeddings-v3` | jina-embeddings-v3 | Jina AI | embedding | 0.572 | per 1M tokens | 1M tokens, 8K ctx | Jina, self-host | $0.02/1M; 1024 dims, Matryoshka, task LoRAs |
| `jina-embeddings-v5-text-small` | jina-embeddings-v5-text-small | Jina AI | embedding | ? | per 1M tokens | 1M tokens, 32K ctx | Jina | $0.05/1M on the $50/1B-token package; CC-BY-NC free tier (10M tokens) |
| `cohere-embed-4` | Embed v4 | Cohere | embedding | ? | per 1M tokens | 1M tokens, 128K ctx | Cohere, Bedrock, Azure | $0.12/1M; 1536 dims, multimodal (text+image), MTEB ~66 |
| `gemini-embedding-001` | Gemini Embedding | Google | embedding | ? | per 1M tokens | 1M tokens, 2048-token ctx | Gemini API, Vertex | $0.15/1M (batch $0.075); 3072 dims, multimodal, MTEB ~68 |
| `cohere-rerank-3.5` | Rerank 3.5 | Cohere | rerank | ? | per 1k searches | 1 query + ≤100 docs (≤500 tok each) | Cohere, Bedrock | $2.00/1k searches; a 101-doc or >500-token doc call = 2 searches |
| `cohere-rerank-4-pro` | Rerank 4 Pro / Fast | Cohere | rerank | ? | per 1k searches | 1 query + ≤100 docs | Cohere, Pinecone | $2.50/1k pro, $2.00/1k fast; 32K ctx per pair. Rerank 5 moved to $0.05/$0.02 per 1M tokens |
| `voyage-rerank-3` | rerank-3 / 3-lite | Voyage AI | rerank | ? | per 1M tokens | (query_tok × n_docs) + doc_tok | Voyage | $0.05/1M (3), $0.02/1M (lite); 200M free. 50 chunks × 400 tok ≈ $0.0011/query |
| `bge-reranker-v2-m3` | bge-reranker-v2-m3 | BAAI | rerank | 0.568 | per 1k requests | 1 query + ~100 docs, 512 tok pairs | Pinecone, self-host | Apache-2.0. $2/1k requests hosted on Pinecone (500/mo free) — flat, so it wins on big doc sets |
| `jina-reranker-v3.5` | jina-reranker-v3.5 | Jina AI | rerank | ? | per 1M tokens | 1M tokens, 131K shared ctx | Jina | $0.05/1M tokens, same package as embeddings |

---

## 2. Energy per unit (measured / estimated)

Facility or device energy per single unit of work. Where the source reports GPU-only energy it is marked *(GPU)*.

| model / type | Wh per unit | unit | source |
|---|---|---|---|
| SD 1.5, 512×512, 30 steps | 0.272 Wh | image | https://arxiv.org/html/2506.17016 (Table E.7, median, fp32/no-quant, 30 prompts) |
| SD 1.5, 1024×1024 | 0.852 Wh | image | same |
| SDXL, 512×512 | 0.554 Wh | image | same |
| SDXL, 768×1024 | 0.736 Wh | image | same |
| **SDXL, 1024×1024** | **1.18 Wh** | image | same — i.e. SDXL ≈ 4.3× SD 1.5 at 512², ≈1.4× at 1024² |
| SDXL-Turbo, 1024×1024, 1–4 steps | 0.101 Wh | image | same (step count dominates: −91% vs SDXL) |
| SDXL-Lightning, 1024×1024 | 0.140 Wh | image | same |
| SD 3 (Medium), 1024×1024 | ~1.0 Wh | image | same (2.88 Wh at 512² × 1.92 resolution ratio → transformer scales worse than UNet) |
| FLUX.1, 1024×1024 | ~1.5–3.2 Wh | image | same (1.50× the 512² value) + https://somaai.earth/ai-footprint/answers/ai-image-generation-energy-per-image ("large open diffusion" = 3.2 Wh) |
| Frontier token-billed image model (gpt-image class), 1024², low/medium | 0.54 Wh | image | https://somaai.earth/ai-footprint/answers/ai-image-generation-energy-per-image |
| same, high quality | 0.73 Wh (range 0.45–2.7) | image | same |
| Generic diffusion image API (Luccioni et al. 2024) | 2.907 Wh | image | https://www.carbontrust.com/sites/default/files/documents/resource/public/The%20carbon%20impact%20of%20AI%20video%20generation_The%20Carbon%20Trust%20and%20DIMPACT.pdf |
| Veo 3, 8 s 720p | 30.8 Wh (19.8–43.4) | 8-s clip → 3.85 Wh/s | https://arxiv.org/html/2607.04553 |
| Seedance-1, 8 s 720p | 80.0 Wh (72.1–87.9) | 8-s clip → 10.0 Wh/s | same |
| Runway Gen-4.5, 8 s 720p | 322.0 Wh (241.6–410.9) | 8-s clip → 40.3 Wh/s | same |
| Sora 2 Pro, 8 s 720p | 418.5 Wh (315.1–534.4) | 8-s clip → 52.3 Wh/s | same |
| "a short AI video" (Delavande et al. 2025) | 90 Wh | 5.4-s clip | https://www.carbontrust.com/... (footnote 2) — 30× an image, ~2,000× a text reply |
| Video class B (standard tier), 720p | 83 Wh/s (22–340) | second of video | https://somaai.earth/ai-footprint/answers/ai-video-generation-energy-per-second |
| Video class A (fast/lite tier), 720p | 24 Wh/s (4.8–77) | second | same |
| Video class C (pro/quality tier), 720p | 210 Wh/s (83–840) | second | same |
| Video class B, 1080p / 4K | 190 / 250 Wh/s | second | same |
| Whisper large-v3, bf16 bs=4, L4 | 1.58 Wh | audio hour *(whole GPU)* | https://e2enetworks.com/blog/benchmarking-asr-models-nvidia-l4-parakeet-whisper-nemotron |
| Whisper large-v3, beam=4 | 2.64 Wh | audio hour | same |
| Whisper large-v3, INT8 bs=1 | 3.25 Wh | audio hour | same |
| Parakeet-TDT 0.6B, bf16 bs=8, L4 | 0.213 Wh | audio hour | same — 8–10× lighter than Whisper (non-autoregressive decoder) |
| Nemotron ASR, fp16 bs=8 | 0.187 Wh | audio hour | same |
| Whisper, MLPerf-class TensorRT on 8× RTX PRO 6000 | 0.487 Wh (0.4868 kWh / 1,000 audio-h) | audio hour *(GPU only)* | https://prosgrow.ai/blog/rtx-pro-6000-whisper-asr-mlperf-benchmark |
| Whisper-family transcription (facility) | 0.060 Wh (0.010–0.34) | audio minute | https://somaai.earth/ai-footprint/answers/speech-to-text-energy-per-audio-minute |
| LLM-based transcription | 0.027 Wh | audio minute | same |
| ElevenLabs TTS (v2-era) | 1.5 Wh (0.75–3.0) | 1 minute of speech | https://www.knowyourcompute.com/models/elevenlabs |
| ElevenLabs v3 | 1.8 Wh | 1 minute of speech | https://www.knowyourcompute.com/models/elevenlabs-v3 |
| Suno | 75 Wh (37.5–150) | 1 track (~1–3 min) | https://www.knowyourcompute.com/models/suno |
| Suno v5.5 | 80 Wh | 1 track | https://www.knowyourcompute.com/models/suno-v5.5 |
| Udio | 70 Wh | 1 track | https://www.knowyourcompute.com/models/udio |
| Lyria 3 Pro | 50 Wh | 1 song | https://www.knowyourcompute.com/models/lyria-3-pro |
| bge-m3, 1M tokens (derived) | ~1.1 Wh | 1M embedding tokens | derived here: 2·0.57e9·1e6 = 1.14e15 FLOPs; at 30% MFU on a 1 PFLOP/s part ≈ 4 s ≈ 1.1 Wh at 1 kW. Cross-check with https://ml.energy/leaderboard (LLM 8B ≈ 0.17 J/token → 1M tok ≈ 47 Wh at batch 1, ≈2–4 Wh at batch 32) |

Order-of-magnitude ladder to sanity-check any row: **text reply ≈ 0.3–2 Wh · image ≈ 0.5–3 Wh · audio minute ≈ 0.06 (ASR) – 1.8 (TTS) Wh · music track ≈ 50–80 Wh · video second ≈ 3–200 Wh.**

---

## 3. Formula hints

**3.1 Diffusion / UNet (SD 1.5, SDXL, SD 3.5, Qwen-Image-Edit-style conv or UNet paths)**

```
FLOPs_image ≈ 2 · N_params · H_lat · W_lat · steps · (2 if CFG else 1) + FLOPs_text + FLOPs_vae_decode
```
- `H_lat·W_lat` = latent grid: `(H/8)·(W/8)` for SD-family VAE (1024² → 128×128 = 16,384 "positions").
- The bare `2·N·pixels` form assumes every parameter touches every latent position. Real UNets downsample, so it **overestimates UNet cost ~2×** — calibrate against a measured anchor (SD 1.5 @1024², 30 steps ≈ 0.47 PFLOP fp16 from `2511.17031`).
- CFG = 2 forward passes → ×2 FLOPs and ×~1.7 energy (not exactly 2×, since the second pass reuses the KV/UNet state and runs at higher utilization).

**3.2 DiT / MMDiT (FLUX, SD3.5, Qwen-Image, HiDream)**

```
n_ctx   = (H/patch)·(W/patch) + n_text_tokens          # FLUX: /16 patch, +512 text tokens
FLOPs_step ≈ 2 · N_core · n_ctx + 4 · n_layer · n_ctx² · d_attn   # last term = attention, quadratic in n_ctx
FLOPs_image ≈ steps · FLOPs_step · (2 if CFG else 1)
```
- `N_core` = **diffusion transformer only** — do not add T5/CLIP encoders (they run once, once per prompt, not per step).
- Attention term is why 2048² costs ~4–5× 1024², not 2×; and why latent-resolution compression is the biggest lever (÷2 latent edge = ÷4 attention FLOPs).
- Anchors: FLUX-class @1024², 30 steps, fp16 ≈ **0.5 PFLOP (no CFG) / 0.9 PFLOP (CFG)**.

**3.3 Video (DiT, any Wan/Veo/Kling-class model)**

```
n_tokens = (F / t_comp) · (H/p) · (W/p) / patch_area
FLOPs_video ≈ steps · 2 · N_core · n_tokens          # F = frames, t_comp = temporal compression
```
- Scaling is **linear in frames, linear in pixels, linear in params, linear in steps** — but the attention term makes it superlinear in `frames × pixels` once `n_tokens` exceeds a few 10k.
- Worked anchor: Wan2.1-14B, 720p (1280×720), 16 fps, 5 s → 75,600 tokens/step, 40 layers, 50 steps = **6.5 PFLOP per 5 s of video ≈ 1.3 PFLOP per video-second**, measured 242 s on 1 H100 (≈30% MFU). Source: https://sudonull.com/realtime-video-generation-flops-calculation-and-optimizations
- Small-model cross-check: Wan2.2-TI2V-5B, 5 s 704×1280, 27,280 tokens, 30 layers → 143 s on H100 unoptimized, 56 s tuned (~$0.04 GPU).
- Real-time serving reference: 57B autoregressive video DiT at 704×1088, 24 fps = **2.24 PFLOP/s of useful work per session** (4× H100). Source: https://runway.com/news/research/real-time-video-at-batch-size-one

**3.4 FLOPs → cost and energy**

```
t_seconds = FLOPs / (peak_FLOPS · MFU)          # MFU 0.25–0.5 realistic; 0.6+ only with FlashAttention+compile
cost_usd  = t_seconds/3600 · gpu_hour_usd       # H100 $2.5–5.5/h, B200 $6–8/h, RTX 4090 ~$0.3–0.7/h
energy_Wh = t_seconds/3600 · power_W            # H100 700 W, B200 ~1,000 W (capped), L4 72 W, RTX 4090 450 W
              × PUE (1.1–1.2) + host + idle overhead
```
Measured sanity checks: SDXL 1024²/30 steps = 1.18 Wh ⇒ ≈ 1.2 s at ~1 kW clustered power (A100/H100 class). Whisper bf16 bs=4 = 1.58 Wh per audio hour ⇒ 40× realtime at 65 W. Use one measured anchor per model family and scale by `steps × pixels × frames`, never by params alone.

**3.5 Billing-unit conversions (for the calculator)**

| from → to | rule of thumb |
|---|---|
| characters → audio minutes (TTS) | ~1,000 chars ≈ 1 min; 750–800 chars/min for agent speech |
| audio tokens → minutes (gpt-4o-mini-tts) | ~1,500 audio tokens ≈ 1 min |
| 1M image output tokens → images (gpt-image-2.x) | ≈ 30–45 images at 1024² medium, ≈ 4–8 at high → always price per image from the token table yourself |
| video seconds → 8-s generations | clips are usually 5, 8, or 10 s; retries (2–3 attempts) multiply cost by 2–3× |
| searches → tokens (rerank) | 1 Cohere search ≈ 50k Voyage tokens (100 docs × 470 tok) |
| per-song → per-minute of music | 1 track ≈ 2–4 min audio |

---

## 4. Sources

Model pricing / specs
- OpenAI Images & GPT Image models: https://developers.openai.com/api/docs/models/gpt-image-1 · https://developers.openai.com/api/docs/models/gpt-image-1.5 · https://developers.openai.com/api/docs/guides/image-generation · https://developers.openai.com/api/docs/pricing
- OpenAI Sora 2: https://developers.openai.com/api/docs/models/sora-2
- OpenAI audio pricing: https://developers.openai.com/api/docs/pricing · https://www.assemblyai.com/blog/tts-api-pricing · https://www.cekura.ai/blogs/whisper-api-pricing
- Black Forest Labs: https://help.bfl.ai/articles/7986977817-what-are-the-costs-associated-with-using-our-models · https://docs.bfl.ml/quick_start/pricing
- Midjourney: https://www.midjourney.com/pricing · https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans · https://www.toolcolumn.com/learn/midjourney-api-pricing
- Ideogram: https://ideogram.ai/pricing/api
- Google Imagen / Gemini image: https://cloud.google.com/model-garden/pricing · https://ai.google.dev/gemini-api/docs/pricing · https://www.wireflow.ai/blog/imagen-4-pricing · https://www.developersdigest.tech/models/image-generation/google-vertex
- Adobe Firefly: https://developer.adobe.com/firefly-services/docs/firefly-api/getting-started/usage-notes/ · https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html
- Recraft: https://recraft.ai/docs/api-reference/pricing
- Qwen-Image: https://huggingface.co/Qwen/Qwen-Image · https://arxiv.org/html/2508.02324
- HiDream: https://huggingface.co/HiDream-ai/HiDream-I1-Full
- SD family sizes: https://codoraven.com/blog/ai/stable-diffusion-models/ · https://iimagined.ai/blog/sdxl-guide
- Replicate (per-image + GPU rates): https://replicate.com/pricing
- Comfy API node pricing: https://docs.comfy.org/tutorials/api-nodes/pricing
- Upscalers: https://api.market/blog/magicapi/fastest-image-upscaler-prunaai-p-image-upscale/image-upscaler-api · https://www.magnific.com/api/pricing · https://docs.magnific.com/api-reference/image-upscaler-creative/image-upscaler · https://www.topazlabs.com/api
- Runway: https://docs.dev.runwayml.com/guides/pricing · https://dev.runway.com/pricing · https://docs.dev.runwayml.com/guides/models
- Veo 3.x: https://app.artificialstudio.ai/articles/veo-3-pricing · https://costperclip.com/veo-3-cost-per-video
- Kling / MiniMax / Pika / Luma / Seedance / Wan: https://fal.ai/pricing · https://kling.ai/dev/pricing · https://models.litellm.ai/models/hailuo-02 · https://adsgen.ai/blog/minimax-pricing · https://dev.pika.art/models/pika/pika-2.5/image-to-video/pricing · https://pika.art/blog/ai-video-api-pricing-compared · https://costperclip.com/tools/luma · https://aivideowatch.com/api-pricing
- Open video models: https://imaginode.ai/en/blog/best-open-source-ai-video-models · https://www.cinemadrop.com/blog/open-source-ai-video-generator · http://metavert.io/compare/wan-vs-hunyuanvideo
- STT: https://deepgram.com/pricing · https://www.assemblyai.com/pricing · https://www.assemblyai.com/blog/assemblyai-vs-deepgram · https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3 · https://inferenceapis.com/compare/whisper-large-v3-turbo-vs-openai-gpt-4o-transcribe
- TTS: https://elevenlabs.io/pricing/api · https://www.cartesia.ai/pricing · https://tryabracadabra.com/ai-pricing/models/together-cartesia-sonic-3/
- Music: https://docs.stability.ai/pricing · https://stableaudio.com/pricing · https://www.udio.com/pricing · https://suno.com/pricing · https://beatapi.io/blog/suno-api-pricing · https://treblo.com/developers/guides/suno-api · https://deepmind.google/models/model-cards/lyria-3 · https://ai.google.dev/gemini-api/docs/music-generation
- 3D: https://startupik.com/ai-3d-model-generation-cost-per-usable-asset/ · https://help.meshy.ai/en/articles/16815622-how-many-credits-does-each-meshy-api-task-cost · https://oryn.dev/blog/meshy-vs-tripo
- Embeddings / rerank: https://docs.voyageai.com/docs/pricing · https://obolith.com/embeddings-pricing · https://somaai.earth/ai-footprint/guides/embedding-api-pricing-compared · https://huggingface.co/BAAI/bge-m3 · https://aiapiprices.com/embeddings-api-pricing/ · https://aicheap.dev/en/p/jina/ · https://tokenprice.fyi/rerank · https://www.beri.net/article/cohere-vs-voyage-vs-bge-reranker-per-search-vs-per-token-cost-2026 · https://leanopstech.com/blog/reranker-pricing

Energy / FLOPs
- The Hidden Cost of an Image (image energy, per-model kWh, Hugging Face models): https://arxiv.org/html/2506.17016 · https://robertoverdecchia.github.io/papers/EAAI_2026.pdf
- Energy Scaling Laws for Diffusion Models (FLOP formulas per architecture class): https://arxiv.org/html/2511.17031
- Where Do the Joules Go? / ML.ENERGY Leaderboard v3: https://arxiv.org/html/2601.22076 · https://ml.energy/blog/measurement/energy/diagnosing-inference-energy-consumption-with-the-mlenergy-leaderboard-v30 · https://ml.energy/leaderboard/
- Lights, Camera, Carbon (per-model video Wh): https://arxiv.org/html/2607.04553
- Carbon Trust / DIMPACT — carbon impact of AI video: https://www.carbontrust.com/sites/default/files/documents/resource/public/The%20carbon%20impact%20of%20AI%20video%20generation_The%20Carbon%20Trust%20and%20DIMPACT.pdf
- SOMA AI SAEF factors (image / video / STT / embeddings): https://somaai.earth/ai-footprint/answers/ai-image-generation-energy-per-image · https://somaai.earth/ai-footprint/answers/ai-video-generation-energy-per-second · https://somaai.earth/ai-footprint/answers/speech-to-text-energy-per-audio-minute
- Audio/TTS/music estimates: https://www.knowyourcompute.com/models · https://www.knowyourcompute.com/models/elevenlabs · https://www.knowyourcompute.com/models/suno
- ASR energy benchmarks: https://e2enetworks.com/blog/benchmarking-asr-models-nvidia-l4-parakeet-whisper-nemotron · https://prosgrow.ai/blog/rtx-pro-6000-whisper-asr-mlperf-benchmark
- Video FLOPs worked example: https://sudonull.com/realtime-video-generation-flops-calculation-and-optimizations · https://www.tokenfactory.fast/blog/wan22-ti2v-5b-2-6x-faster-on-h100 · https://runway.com/news/research/real-time-video-at-batch-size-one
