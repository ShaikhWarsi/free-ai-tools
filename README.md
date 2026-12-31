# Free AI Tools

![Stars](https://img.shields.io/github/stars/ShaikhWarsi/free-ai-tools?style=social)
![Last Updated](https://img.shields.io/badge/updated-December%2027%2C%202026-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Contributions](https://img.shields.io/badge/contributions-welcome-brightgreen)

> **Curated list of free LLM APIs, coding copilots, AI IDEs, agents, and infrastructure tools for building real AI applications.**

### What's Inside
- ✅ Verified free tiers separated clearly from **one-time trials**, **BYOK / local tools**, **paid/conditional offers**, and **discontinued services**
- 🤖 Coding copilots and AI-native IDEs (**Grok Build** (formerly Cursor), **Trae**, **Devin Desktop** (formerly Windsurf), **Qoder**, **Kiro**)
- 💰 Up-to-date December 2026 API pricing (**GPT-6.3 Astra / 6.2 Sol / 6.1 Terra / 6 Luna**, **Claude Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5**, **Gemini 4 Carbon / Neon / Hydrogen**, **DeepSeek V4.1 Flash / V4 Pro**, **MiniMax M4 / M3.1 Flash**)
- 📚 RAG stack tools (vector DBs, embeddings, frameworks)
- 🎯 Agent frameworks and automation tools
- 🔒 Local models for privacy (**Ollama**, **Gemma 4**, **Qwen3.8**, **Off Grid AI Desktop**)
- 🏗️ Production-ready stack configurations with realistic costs
- 🆕 **OpenRouter** (14 live `:free` IDs) — **OpenCode Console & Go** — **Xiaomi MiMo V2.6** — **Kiro** (replacing Amazon Q Developer CLI/IDE) — **Grok Build**

**Goal:** Help developers build AI apps without paying $200/month.

> [!NOTE]
> Please don't abuse these services, or we might lose them for everyone.
> A "free" app or CLI does not always mean free model inference — always check whether a tool provides a recurring free quota, a one-time trial credit, or requires BYOK (Bring Your Own Key).
> When raising issues or pull requests, please don't add your own paid, expensive personal projects.

> [!WARNING]
> **December 2026 Freshness Audit Summary (Snapshot: Dec 24, 2026):**
> - **Major Discontinuations & Removals:** **Sora** (web/app Apr 26, API Sep 24, 2026), **DALL·E 3** (removed from API → replaced by **GPT Image 2.6 Sunburst/Flare**), **Relay.app** (shut down Sep 2026), **Chroma Cloud** (writes disabled Dec 7, reads disabled Dec 22, 2026; local OSS ChromaDB continues), **GitHub Models** (retired Jul 30, 2026), **Gemini CLI individual accounts** (stopped serving Free, Pro & Ultra on Jun 18, 2026 → replaced by **Google Antigravity CLI**), **Roo Code** (sunset May 15, 2026), **Void IDE** (development paused), **Cerebras** (no permanent free tier — now $5/30-day trial credit), **Ideogram** (new accounts browse-only), **Pika** ($0 = 0 monthly credits), **Hugging Face Inference Providers** ($0 monthly free credits), **Chutes** (free Early Access ended Mar 15, 2026), **PlanetScale** (no free tier), **Pollinations API** (API keys + pollen balance required).
> - **Major Rebrands:** **Cursor → Grok Build** (Nov 30, 2026; combined Grok/X plans), **Windsurf → Devin Desktop** (Codeium folded into Devin plugin lineage), **Gemini CLI (individual) → Google Antigravity CLI (`agy`)** (Jun 18, 2026), **Amazon Q Developer → Kiro** (Q IDE plugin EOL Apr 30, 2027), **Mistral Le Chat → Vibe**, **OpenCode Zen docs → OpenCode Console**, **Google SGE Labs → Search AI Overviews / AI Mode**, **v0.dev → v0.app**.
> - **Pricing & Catalog Shifts:** **GPT-6.3 Astra** ($8/$40), **GPT-6.2 Sol** ($2/$10), **GPT-6.1 Terra** ($1/$5), **GPT-6 Luna** ($0.10/$0.50); **Claude Fable 5.2** ($8/$40), **Opus 5.6/5.5** ($4/$20), **Sonnet 5.6/5.5** ($2/$10), **Haiku 5.5** ($0.10/$0.50 ≤100K); **Gemini 4 Argon deprecated Dec 15**, **Carbon** ($4/$20) & **Neon** ($3/$15) paid-only, **Hydrogen** ($1.50/$7.50, free-tier eligible); **DeepSeek V4.1-Flash-1214** & **V4-Pro-0813** (off-peak/peak tiers); **Xiaomi MiMo V2.5 retired Oct 21** → **V2.6 Pro/Flash** with weighted credit pools.

---

## 🎯 Why This Repo Exists

Most AI tool lists are:
- ❌ Outdated (dead free tiers, retired models, old prices)
- ❌ Filled with affiliate links and sponsored placements
- ❌ General-purpose directories with no developer focus
- ❌ Missing production-critical details (rate limits, commercial rights, billing triggers, BYOK vs hosted)

**This repo focuses only on:**
- ✅ Tools developers *actually* use in production
- ✅ Clear taxonomy: recurring free quota vs one-time trial vs BYOK/local vs paid vs archived
- ✅ Real infrastructure (APIs, hosting, vector DBs, not just chatbots)
- ✅ Direct links to official pricing and rate-limit documentation
- ✅ Minimal fluff, maximum utility

**Unlike:** `awesome-ai` (general list), `ai-collection` (marketing focus), `toolify` (affiliate-heavy)

**This is for:** Builders who want to ship AI features this week.

---

## ⭐ Support This Project

If this repo helped you build something or saved you money:

**[⭐ Star this repo](https://github.com/ShaikhWarsi/free-ai-tools)** — it helps more builders discover free AI resources.

**[🔄 Share with your team]** — spread the knowledge.

**[📝 Contribute](CONTRIBUTING.md)** — found a new free tier? Updated pricing? PRs welcome!

---

## 📅 Updates

**2026-12-27 (Targeted Issue Updates)**
- 🔄 **Gemini CLI → Google Antigravity CLI (`agy`):** Google discontinued Gemini CLI access for individual Free, Pro, and Ultra accounts on Jun 18, 2026. Replaced the active recommendation with **Google Antigravity CLI (`agy`)** (variable weekly Free quota with Gemini Helium & Hydrogen; 5-hour refreshes up to weekly caps on paid Pro/Ultra). Legacy Gemini CLI remains available for eligible enterprise licenses or API-key auth.
- ✅ **Devin Desktop (formerly Windsurf) & Groq Deprecations Verified:** Clarified Devin Desktop Free/Pro/Max/Teams limits and explicitly noted retired Groq free/developer models (`meta-llama/llama-4-scout-17b-16e-instruct` retired Jul 17, 2026; `llama-3.3-70b-versatile` retired Aug 16, 2026).
- 🆕 **Added Open-Source Local Tools:** **Graphify** (Apache-2.0 codebase knowledge graph CLI + hosted Free 3 repos), **Craft Anything** (MIT/Apache-2.0 Rust inspection & project-building tool with desktop/CLI/MCP), and **PhotoCraft** (MIT/Apache-2.0 early-alpha Rust local image editor with PSD & CLI/MCP).

**2026-12-24 (Full Freshness Audit)**
- 🧹 **Removed Discontinued / No-Longer-Free Services:**
  - **Sora** (OpenAI discontinued web/app Apr 26, API Sep 24, 2026), **DALL·E 3** (removed from API → replaced with **GPT Image 2.6 Sunburst/Flare**), **Relay.app** (shut down Sep 2026), **Chroma Cloud** (shut down Dec 2026; local Apache 2.0 ChromaDB retained), **GitHub Models** (retired Jul 30, 2026).
  - **Archived coding tools:** **Roo Code** (sunset May 15, 2026) and **Void IDE** (development paused).
  - **Moved off active recurring free:** **Cerebras** ($5 trial expiring in 30 days), **Ideogram** (new accounts browse-only), **Pika** ($0 = 0 monthly credits), **Hugging Face Inference Providers** (no free monthly credits), **Chutes** (free tier ended Mar 15, 2026), **PlanetScale** (no free databases), **Pollinations API** (requires API key & pollen balance).
- 🔄 **Major Product Rebrands & Migrations:**
  - **Cursor → Grok Build** (Nov 30, 2026; combined Grok/X plans Free $0 / Plus $8 / Premium $30 / Super $100 / Ultra $200 / Teams $30+/user).
  - **Windsurf → Devin Desktop** (Codeium folded into Devin plugin lineage).
  - **Amazon Q Developer → Kiro** (correction: Kiro *is* real; AWS announced Q IDE plugin end-of-support Apr 30, 2027).
  - **Mistral Le Chat → Vibe**; **OpenCode Zen docs → OpenCode Console**; **v0.dev → v0.app**; **Google SGE Labs → Search AI Overviews / AI Mode**; **Piper** updated to maintained `OHF-Voice/piper1-gpl`.
- 💰 **Model & Pricing Overhaul (Dec 2026 official docs):**
  - Updated live **OpenRouter** catalog (14 `:free` IDs; BYOK now $25K/mo free of gateway fees then 5%) and **OpenCode Console** catalog (145 IDs, 9 `-free` IDs; correction: `big-pickle` *is* present as zero-priced in the public catalog, though listing alone does not guarantee entitlement).
  - Updated **Groq** free limits (10 RPM / 100 RPD for GPT-OSS 120B/20B, Qwen3.8-27B, Whisper v3/turbo; 8K TPM / 200K TPD; Whisper 1,800 audio-sec/hr & 7,200/day).
  - Updated **OpenAI**, **Anthropic**, **Google Gemini**, **DeepSeek**, **MiniMax**, **Xiaomi MiMo V2.6**, **Z.ai**, **Qwen3.8 / Qwen4-Max**, **Gemma 4**, **GitHub Copilot**, **Qoder**, **Trae**, **Warp**, **Modal**, **Browserbase**, **Steel.dev**, **Jina**, **Neon**, **Railway**, **Qdrant**, **Pinecone**, **Weaviate**, and speech/image/video tables.
- 🛠️ **Structural & Integrity Fixes:**
  - Fixed malformed table rows in Data Visualization & Analysis and dead TOC anchor (`#cli-tools-with-basic-models`).
  - Removed unverified cross-benchmark scores (Terminal-Bench 4.0, DeepSWE, CharXiv, CursorBench) and blanket "all models commercial / generated code yours" claims.
  - Removed dead `cheahjs/free-llm-api-resources` (404) link.
  - Updated website sync caveat and replaced hardcoded "550+" marketing counts.

**2026-10-05 (5/10/26)** *(historical — see corrections above)*
- 🚀 October 2026 model refresh (GPT-6 / Claude 5.5 / Gemini 3.8 Flash / Gemini 4 Argon preview).
- 🧹 Removed several phantom entries. *Historical correction (Dec 2026 audit):* **Kiro** was mislabeled as phantom (it is the real AWS successor to Amazon Q Developer), **Sora 3** was inaccurate (OpenAI discontinued Sora in 2026), and **`big-pickle`** appears in the live OpenCode public catalog as zero-priced (though availability is unverified).
- 🛑 Documented GitHub Models retirement (July 30, 2026) and Cohere Trial non-commercial restriction.

**2026-06-25** *(historical)*
- 🔄 Migrated placeholders to Claude Fable 5, Claude Opus 4.8, and GPT-5.5.

**2026-06-16** *(historical)*
- 🆕 Added OpenCode and Xiaomi MiMo Token Plan.
- 🧹 Removed weak/no-longer-free items from Free LLM providers.
- 🔄 Pricing refresh for Windsurf, Trae, Qoder, GitHub Copilot.

**2026-05-18** *(historical)*
- ✨ Added GitHub PR review tools.

**2026-04-12** *(historical)*
- ✨ Added companion website.

**2026-04-11** *(historical)*
- ✨ Initial release.

---

## Table of Contents

- [Quick Comparison](#quick-comparison)
- [Recommended Stacks](#️-recommended-stacks)
- [Free LLM API Providers](#free-llm-api-providers)
  - [Fully Free & Recurring Free Providers](#fully-free--recurring-free-providers)
  - [Recurring Monthly Credit Grants](#recurring-monthly-credit-grants)
  - [Providers with One-Time Trial Credits](#providers-with-one-time-trial-credits)
  - [Additional, Paid & Unverified API Providers](#additional-paid--unverified-api-providers)
- [AI-Powered IDEs](#ai-powered-ides)
  - [IDEs with Pro-Grade Models](#ides-with-pro-grade-models)
  - [IDEs with Basic / Builder Models](#ides-with-basic--builder-models)
  - [Archived / Sunset IDEs & Extensions](#archived--sunset-ides--extensions)
  - [General AI Chat Platforms](#general-ai-chat-platforms)
- [CLI Coding Tools](#cli-coding-tools)
  - [CLI Tools with Pro-Grade / Free-Tier Access](#cli-tools-with-pro-grade--free-tier-access)
  - [BYOK / Open-Source CLI Tools](#byok--open-source-cli-tools)
- [API Providers for AI Coding Tools](#api-providers-for-ai-coding-tools)
- [Paid Tiers Comparison](#paid-tiers-comparison)
- [Local Models](#local-models)
- [free-coding-models CLI](#free-coding-models-cli)
- [Comparison Notes](#comparison-notes)
- [Education & Student Programs](#education--student-programs)
- [Additional 2026 AI Tools](#additional-2026-ai-tools)
  - [Agentic Workflow Platforms](#agentic-workflow-platforms)
  - [Data Visualization & Analysis](#data-visualization--analysis)
  - [Creative & Multimedia Tools](#creative--multimedia-tools)
  - [Productivity & Research Tools](#productivity--research-tools)
  - [Vertical AI (Specialized Domains)](#vertical-ai-specialized-domains)
  - [Marketing & SEO Tools](#marketing--seo-tools)
  - [Open Source & Local Tools](#open-source--local-tools)
- [⚡ Realtime & Streaming APIs](#-realtime--streaming-apis)
- [🎙️ Speech Models](#️-speech-models)
- [🎨 Image Generation Models](#-image-generation-models)
- [🎬 Video Generation APIs](#-video-generation-apis)
- [🌐 AI Browser Automation](#-ai-browser-automation)
- [💾 Cheap Vector DB Hosting](#-cheap-vector-db-hosting)
- [🏛️ Common AI Architecture Patterns](#️-common-ai-architecture-patterns)
- [💵 Model Price Comparison](#-model-price-comparison-per-1m-tokens)
- [🎯 Best Models by Use Case](#-best-models-by-use-case)
- [⏱️ Rate Limit Comparison](#️-rate-limit-comparison)
- [✅ Commercial Use Summary](#-commercial-use-summary)
- [🧩 RAG Stack Tools](#-rag-stack-tools)
- [🔢 Best Free Embedding APIs](#-best-free-embedding-apis)
- [🖥️ AI Hosting & GPU Providers](#️-ai-hosting--gpu-providers)
- [📊 AI Evaluation Tools](#-ai-evaluation-tools)
- [📐 Structured Output Tools](#-structured-output-tools)
- [🏷️ Legend](#️-legend)
- [Contributing](#contributing)
- [Related Resources](#related-resources)
- [License](#license)

---

## Quick Comparison

### Free LLM API Providers Summary

| Provider | Tier Type | Free Tier / Quota | Credit Card |
|----------|-----------|-------------------|-------------|
| [OpenRouter](#openrouter) | Recurring free | 14 `:free` IDs (Dec 24 snapshot) • 20 RPM, 50 RPD shared (1,000 RPD after $10 credits) | No |
| [Groq](#groq) | Recurring free | 10 RPM / 100 RPD (GPT-OSS 120B/20B, Qwen3.8-27B, Whisper v3/turbo); 8K TPM, 200K TPD | No |
| [Google AI Studio](#google-ai-studio) | Recurring free (model-specific) | Unpaid quota varies by model & project; **Gemini Hydrogen** free-tier eligible; Carbon/Neon paid-only | No |
| [NVIDIA NIM](#nvidia-nim) | Prototyping / trial | Up to 5,000 trial credits (account/model-specific); developer prototyping offer | Phone / account |
| [Cloudflare Workers AI](#cloudflare-workers-ai) | Recurring free | 10,000 neurons/day (standard free allocation; frontier models require Workers Paid or credits) | No (free models) |
| [Mistral La Plateforme / Vibe](#mistral-la-plateforme--vibe) | Consumer app free (API unconfirmed) | Vibe Free is consumer assistant only; verify API free allowance in dashboard | Check plan |
| [Cerebras](#providers-with-one-time-trial-credits) | **One-time trial** | **$5 introductory credit (expires 30 days)** — no permanent free tier | Check signup |
| [OpenCode Console](#opencode-console-formerly-zen) | OpenCode client only | 9 `-free` IDs in Dec 24 catalog (free-tier chat requires OpenCode itself) | No |

### AI-Powered IDEs with Free Access

| IDE | Status | Free Tier Limit | Credit Card |
|-----|--------|-----------------|-------------|
| [Grok Build (formerly Cursor)](#grok-build-formerly-cursor) | Active (rebranded Nov 30, 2026) | Free $0 tier (combined Grok/X plans; 3rd-party models billed separately) | No |
| [Trae](#trae) | Active | Free limited usage + 14-day Pro trial (token-based plans) | No |
| [Devin Desktop (formerly Windsurf)](#devin-desktop-formerly-windsurf) | Active (rebranded) | Free limited quota (desktop/CLI/cloud separate) | No |
| [Qoder](#qoder) | Active | Free limited completions/basic chat + 14-day trial (300 credits) | No |

### AI GitHub PR Review Tools

| Tool | Starting Price | Free Tier | Features | Credit Card |
|------|----------------|-----------|----------|-------------|
| [Sourcery](https://www.sourcery.ai/pricing) | Usage-based (line-based) | Free for public/open-source repos; 14-day trial for private | Code quality & PR reviews | No (trial/OSS) |
| [Bito](https://bito.ai/pricing/) | Product-specific pricing | Check current Governor / Architect / Code Review plans | AI PR reviews & code assistance | Check plan |
| [PrixAI](https://www.prixai.xyz) | Free / $10 paid plan | Free trial available | Unlimited reviews, auto-fix PRs, issue planning | No |

### CLI Coding Tools

| Tool | Type | Free Tier / Quota | Credit Card |
|------|------|-------------------|-------------|
| [Google Antigravity CLI (`agy`)](#google-antigravity-cli-agy) | Official CLI | Free: variable weekly quota (Gemini Helium & Hydrogen); no guaranteed daily request count | No |
| [Kiro / Amazon Q Developer](#kiro--amazon-q-developer) | Official AWS successor | **Kiro Free: 50 credits/mo** (social / Builder ID); Q IDE plugin EOL Apr 30, 2027 | No |
| [GitHub Copilot](#github-copilot) | Official CLI/IDE | AI Credits allowance + auto model selection (verified Student plan separate) | No |
| [Jules](#jules) | Google async agent | 15 tasks/24h (3 concurrent); Gemini 2.5 Pro base listed | No |
| [OpenCode](#opencode) | OSS CLI + Console | CLI free (BYOK); Console has 9 rotating `-free` IDs; Go $10/mo | No |
| [Warp](#warp) | AI Terminal | Free $0 (no monthly agent credit; BYOK/PAYG, up to 30 cloud convos) | No |
| [Rovo Dev CLI](#rovo-dev-cli) | Enterprise add-on | **Not globally free** — Free extra only w/ paid Jira site (350 credits/user/mo); CLI docs require Standard ($20/user/mo) | Paid Atlassian org |
| [Xiaomi MiMo Token Plan](#xiaomi-mimo-token-plan) | Paid coding bundle | Lite $6/mo (4.1B weighted credits); TTS limited-time free | Yes |
| [ForgeCode](https://forgecode.dev/pricing/) | BYOK / gateway | BYOK or metered gateway credits (no 10K free tokens/day) | Check provider |
| [Goose](https://github.com/block/goose) | OSS / BYOK | Free CLI software; provider/model inference billed separately | Provider-dependent |
| [Aider](https://aider.chat/) | OSS / BYOK | Free CLI software; provider/local hardware costs separate | Provider-dependent |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | OSS / BYOK | Legacy free OAuth ended Apr 15, 2026; BYOK/local or paid Plus/Pro | Provider-dependent |
| [Graphify](https://github.com/Graphify-Labs/graphify) | OSS CLI + hosted | Free Apache-2.0 local CLI (no API key for local AST parse); hosted Free: 3 repos | No |
| [OhMyPi](https://github.com/can3p/ohmypi) | BYOK | Unlimited (BYOK) | No |

> **Removed from CLI table:** **Roo Code** (sunset May 15, 2026).

### Current Frontier Model Families (Dec 2026)

Instead of unverified cross-benchmark rankings, here are the current official flagship families and their verified API pricing tiers (full details in [Model Price Comparison](#-model-price-comparison-per-1m-tokens)):

| Family | Flagship / Tiers | Provider | Official Pricing / Status |
|--------|------------------|----------|---------------------------|
| **GPT-6** | GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna | OpenAI | [Official pricing](https://developers.openai.com/api/docs/pricing) |
| **Claude 5.x** | Fable 5.2, Opus 5.6/5.5, Sonnet 5.6/5.5, Haiku 5.5 | Anthropic | [Official pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| **Gemini 4** | Carbon (paid), Neon (paid), Hydrogen (free-tier eligible) | Google | [Official pricing](https://ai.google.dev/gemini-api/docs/pricing) — *Argon deprecated Dec 15, 2026* |
| **DeepSeek V4.x** | DeepSeek-V4.1-Flash-1214, V4-Pro-0813 | DeepSeek | [Official pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| **Qwen** | Qwen4-Max, Qwen3.8-27B (native VL, 1M ctx) | Alibaba | [Official pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing) |
| **MiniMax** | M4, M3.1 Flash | MiniMax | [Official docs](https://platform.minimax.io/docs) |
| **GLM** | GLM-5.4, GLM-5.3, GLM-5.3-Flash | Z.ai | [Official docs](https://docs.z.ai/guides/overview/pricing) |
| **MiMo** | V2.6 Pro, V2.6 Flash, Pro-UltraSpeed | Xiaomi | [Official docs](https://mimo.mi.com/docs/en-US/price/token-plan) |

---

## 🏗️ Recommended Stacks

Ready-made combinations for different use cases. Costs reflect December 2026 pricing; local stacks require your own hardware/electricity.

### 🟢 Zero-Subscription Coding Stack (No Credit Card)

| Layer | Tool | Why |
|-------|------|-----|
| **IDE** | Grok Build Free / Qoder Free / Devin Desktop Free | Limited free allowances + autocomplete |
| **CLI** | Google Antigravity CLI (`agy`) / OpenCode Console | Variable weekly Free quota (Helium & Hydrogen); 9 rotating `-free` Console IDs |
| **API** | OpenRouter (`:free` subset) + Groq | 50 RPD shared + 100 RPD/model on Groq free tier |
| **Local** | Ollama + Gemma 4 / Qwen3.8-27B (hardware-dependent) | Offline with no API fee |
| **Automation** | n8n Community (self-hosted) | Sustainable Use License; pay only own hosting/LLM |
| **Vector DB** | ChromaDB (local Apache 2.0) / LanceDB (local OSS) | Local storage — *Chroma Cloud shut down Dec 2026* |

**Subscription Cost: $0/month** *(subject to free-tier quotas, retention terms, and local hardware)*

---

### ⚡ Low-Latency Stack

| Layer | Tool | Notes |
|-------|------|-------|
| **Inference** | Groq (free tier) or Cerebras ($5/30-day trial) | Model-specific speeds; check live RPM/TPM caps |
| **Agent Gateway** | OpenCode Console (`-free` IDs) | Rotating free models; retention terms apply |
| **Low-Cost Paid API** | DeepSeek V4.1 Flash | Off-peak $0.15/$0.60 per 1M ($0.003 cached) |
| **Edge** | Cloudflare Workers AI | 10K neurons/day standard free allocation |

**Best for:** Prototypes, real-time apps, low-latency assistants

---

### 💰 Low-Budget Pro Stack (Pick Alternatives)

Do **not** stack every paid plan below expecting <$10/mo — pick **one** IDE/CLI subscription plus optional one-time deposits:

| Layer | Tool | Cost |
|-------|------|------|
| **IDE (Option A)** | Trae Lite / Pro | $3/mo (Lite) or $10/mo (Pro) |
| **IDE (Option B)** | Grok Build Plus / Devin Desktop Pro / Qoder Lite | $8/mo / $20/mo / $10/mo |
| **CLI (Option A)** | OpenCode Go | $10/mo (model-specific monthly allowances) |
| **CLI (Option B)** | Xiaomi MiMo Lite | $6/mo (4.1B weighted credits) |
| **API Boost (One-time)** | OpenRouter $10 credit deposit | Unlocks 1,000 RPD on `:free` models (operationally $9 after fees) |
| **Free Companion CLI** | Google Antigravity CLI (`agy`) | Variable weekly Free quota (Gemini Helium & Hydrogen) |
| **Local** | Ollama | Free software (hardware/electricity extra) |
| **Embeddings** | Jina AI API key | 10M tokens **one-time** shared across Jina APIs |

**Example Minimal Paid Total:** Trae Pro ($10/mo) **or** OpenCode Go ($10/mo) + optional one-time $10 OpenRouter deposit.

---

### 🔒 Local Privacy Stack (100% Offline)

| Layer | Tool | Privacy / License Note |
|-------|------|------------------------|
| **Models** | Ollama + Gemma 4 (Apache 2.0) / Qwen open weights | Verify license & VRAM per model card |
| **IDE** | Continue + VS Code | Free OSS; connect local Ollama |
| **CLI** | Aider + local Ollama | Git-integrated, offline |
| **Chat UI** | Open WebUI | Disable external services; note Open WebUI branding license |
| **Vector DB** | ChromaDB (Apache 2.0) / LanceDB (local OSS) | Local embeddings storage |
| **Speech** | Whisper (local, MIT) | Offline transcription |

**Note:** Local execution reduces external API exposure, but compliance (e.g., HIPAA/GDPR) requires independent security and legal validation.

---

### 🤖 Agentic AI Stack (Autonomous Workflows)

| Component | Tool | Role |
|-----------|------|------|
| **Orchestrator** | n8n (self-hosted) / Gumloop (5K credits/mo free) | Workflow automation |
| **Reasoning / Coding** | DeepSeek V4.1 Flash / V4 Pro or Claude Sonnet 5.6 | Multi-step planning & code |
| **Memory** | ChromaDB (local) / Supabase Vector (free tier) | Long-term context |
| **Embeddings** | Jina Embeddings (10M one-time) or local BGE-M3 | Semantic search |
| **Monitoring** | LangSmith | 1 seat & 5K base traces/month free |

---

### 📊 RAG Stack (Document Q&A)

| Component | Tool | Purpose |
|-----------|------|---------|
| **Framework** | LlamaIndex / LangChain | RAG orchestration |
| **Vector DB** | ChromaDB (local) / Weaviate (1 free DB) / Supabase Vector | Document storage |
| **Embeddings** | Local BGE-large-en-v1.5 / BGE-M3 or Nomic Embed v1.5 | Text vectorization |
| **Chunking** | LlamaIndex (LlamaParse: 10K monthly free credits) | Document splitting |
| **Reranking** | Cohere Rerank *(trial key = non-commercial eval only)* | Retrieval accuracy |
| **LLM** | Claude Sonnet 5.6 / GPT-6.2 Sol / Gemini Hydrogen | Answer generation |
| **Eval** | RAGAS | Retrieval evaluation (judge LLM calls cost separately) |

---

## Free LLM API Providers

### Fully Free & Recurring Free Providers

#### [OpenRouter](https://openrouter.ai)

**Limits:** **20 RPM**, **50 RPD shared** (upgrades to **1,000 RPD** after purchasing $10 in credits; threshold operationally ~$9 after fees). No universal production SLA; availability rotates.
**BYOK:** Standard plan lists **$25,000/month** in list-price inference free of gateway fees, then 5% (upstream provider bills separately).

**Live `:free` catalog snapshot (14 IDs on Dec 24, 2026 — aliases are not distinct underlying models):**

| Model ID | Context | Max Output | Open Weight |
|----------|---------|------------|-------------|
| `z-ai/glm-5.3:free` | 1,048,576 | 943,718 | Yes |
| `~z-ai/glm-latest:free` *(alias)* | 1,048,576 | 943,718 | Alias |
| `nvidia/nemotron-3.5-super-vl:free` | 1,000,000 | 131,072 | Yes |
| `nvidia/nemotron-3.5-lightning:free` | 1,000,000 | 65,536 | Yes |
| `nvidia/nemotron-3-ultra-550b-a55b:free` | 1,000,000 | 65,536 | Yes |
| `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 256,000 | 65,536 | Yes |
| `google/gemma-4-31b-it:free` | 262,144 | 32,768 | Yes |
| `google/gemma-4-26b-a4b-it:free` | 262,144 | 32,768 | Yes |
| `prime-intellect/intellect-4:free` | 1,048,576 | 131,072 | Yes |
| `recursive/flint-v1.1:free` | 262,144 | 235,929 | Yes |
| `~recursive/flint-latest:free` *(alias)* | 262,144 | 235,929 | Alias |
| `scaledown/toolcall:free` | 1,000,000 | 900,000 | No |
| `liquid/lfm-3-1.7b:free` | 262,144 | 8,192 | Yes |
| `particle-ai/particle-1:free` | 1,048,576 | 943,718 | No |

*Removed stale IDs no longer in live catalog:* `llama-3.3-70b-instruct:free`, `nemotron-3-super:free`, `minimax-m2.5:free`, `devstral-2:free`, `gemma-3n-e2b-it:free`, `qwen3.6-plus:free`, `hermes-3-llama-3.1-405b:free`, `llama-3.2-3b-instruct:free`, `mistral-small-3.1-24b-instruct:free`.

**[Live Free Models](https://openrouter.ai/collections/free-models/)** | **[Pricing](https://openrouter.ai/pricing/)** | **[FAQ](https://openrouter.ai/docs/faq)**

---

#### [Google AI Studio](https://aistudio.google.com)

Separate **unpaid Gemini API**, **paid Tier 1/2 API**, and **Google Antigravity subscription quotas**. Free API quotas vary by model and project — check your dashboard rather than assuming universal daily request counts.

| Model | API Status (Dec 2026) | Direct Paid Price (per 1M) |
|-------|----------------------|----------------------------|
| **Gemini 4 Carbon** | **Paid-only** | $4.00 in / $20.00 out / $0.20 cached |
| **Gemini 4 Neon** | **Paid-only** | $3.00 in / $15.00 out / $0.15 cached |
| **Gemini Hydrogen** | **Free-tier eligible** + paid | $1.50 in / $7.50 out |
| **Gemini 4 Argon** | **Deprecated Dec 15, 2026** | Discontinued |

> **Note:** Data-use / training terms depend on billing status, region, and account type. Always check [Gemini API Terms](https://ai.google.dev/gemini-api/terms). *(A Gemini 4 cache-write price change is announced for Jan 12, 2027.)*

**[Pricing](https://ai.google.dev/gemini-api/docs/pricing)** | **[Rate Limits](https://ai.google.dev/gemini-api/docs/rate-limits)** | **[Models](https://ai.google.dev/gemini-api/docs/models)**

---

#### [NVIDIA NIM](https://build.nvidia.com/explore/discover)

Preview/developer prototyping offer — **not** a production free API guarantee.
- Official page advertises **up to 5,000 trial credits**; developer page also promotes prototyping access.
- Verify per-model endpoint limits, credits, and retention inside your account (do not assume universal 40 RPM or 46 models).
- Local NIM requires supported NVIDIA hardware and license.
- **License note:** `NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16` uses **OpenMDW-1.1** — check exact model cards rather than assuming all Nemotron models share the same license.

**[NIM Developer](https://developer.nvidia.com/nim)** | **[Catalog](https://build.nvidia.com/explore/discover)**

---

#### [Mistral (La Plateforme / Vibe)](https://mistral.ai/pricing/)

- Mistral's current umbrella product is **Vibe**: **Free** (limited *consumer* assistant access — **not** confirmed as free API inference), **Pro $14.99/mo**, **Max $74.99/mo**, Team/Enterprise separate.
- **Pay-as-you-go API** is metered separately (check the API dashboard before assuming any free API allowance). Current advertised models include **Mistral 5 Flash** and **Mistral 5 Nano**.
- Legacy claims (1B tokens/month, 1 RPS, 500K TPM) require plan-specific confirmation in your dashboard.

**[Pricing](https://mistral.ai/pricing/)** | **[Usage Limits](https://docs.mistral.ai/admin/billing-usage/usage-limits/)**

---

#### [Bifrost](https://github.com/maximhq/bifrost)

Self-hosted, open-source (**Apache-2.0**) AI gateway — **BYOK infrastructure, not free hosted inference**. Provider API calls are billed separately. Check the GitHub README for the current connector count.

---

#### [OpenCode Console (formerly Zen)](https://opencode.ai/docs/console/models/)

AI gateway with curated models (Zen docs now redirect to OpenCode Console). **Free-tier chat models require the OpenCode client itself** — do not rely on them as freely accessible APIs from Aider, Cline, or other third-party clients. Live `/inference/v1/models` snapshot (Dec 24, 2026) returned **145 IDs**, including **9 `-free` IDs** (plus `big-pickle` listed at $0 without `-free` suffix — listing alone does not guarantee entitlement):

| Model ID | Context | Max Output | Type |
|----------|---------|------------|------|
| `mimo-v2.6-flash-free` | 200,000 | 32,000 | chat |
| `deepseek-v4.1-flash-free` | 200,000 | 32,000 | chat |
| `iceman-free` | 262,144 | 131,072 | chat |
| `nemotron-3.5-super-vl-free` | 1,048,576 | 131,072 | chat |
| `nemotron-3.5-lightning-free` | 262,144 | 262,144 | chat |
| `hy4-flash-free` | 1,048,576 | 65,536 | chat |
| `muse-ember-1.1-free` | 1,048,576 | 270,000 | chat |
| `flint-v1.1-free` | 262,144 | 262,144 | chat |
| `jev-1.13-free` | 64,000 | — | decision |
| `big-pickle` *(zero-priced, verify entitlement)* | 200,000 | 32,000 | chat |

*Note:* Public docs also mention Tidepool Alpha Free, absent from the Dec 24 endpoint snapshot. Model-specific retention and temporary availability terms apply.

---

#### [Groq](https://groq.com)

Official free-tier rate-limit table (Dec 2026 — speeds and caps are model-specific):

| Model | RPM | RPD | TPM | TPD / Audio Limit |
|-------|-----|-----|-----|-------------------|
| **GPT-OSS 120B** | 10 | 100 | 8K | 200K TPD |
| **GPT-OSS 20B** | 10 | 100 | 8K | 200K TPD |
| **Qwen3.8-27B** | 10 | 100 | 8K | 200K TPD |
| **Whisper Large v3 / v3 Turbo** | 10 | 100 | — | 1,800 audio-sec/hr, 7,200 audio-sec/day |
| **Safeguard** | 3 | 100 | 2K | Check dashboard |

*Removed retired Groq free/developer-tier models:* `meta-llama/llama-4-scout-17b-16e-instruct` (retired Jul 17, 2026) and `llama-3.3-70b-versatile` (retired Aug 16, 2026), plus stale blanket claims (14.4K RPD, 2,000 RPD Whisper, 7,200 audio-sec/min, legacy Kimi K2/Qwen3-32B rows). Use `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, or `qwen/qwen3.8-27b`.

**[Rate Limits](https://console.groq.com/docs/rate-limits)** | **[Models](https://console.groq.com/docs/models)** | **[Deprecations](https://console.groq.com/docs/deprecations)**

---

#### [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai)

**Limits:** [10,000 neurons/day](https://developers.cloudflare.com/workers-ai/platform/pricing/#free-allocation) standard free allocation where eligible.
- Frontier models require **Workers Paid** or prepaid gateway credits; billing presents granular per-model rates while metering neurons.
- Check the live [model catalog](https://developers.cloudflare.com/workers-ai/models/) (includes newer models such as **Gemma 4 26B-A4B**). Rate limits vary by model (no universal 300 RPM).

**[Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)** | **[Limits](https://developers.cloudflare.com/workers-ai/platform/limits/)**
#### [NexRoute](https://nexroute.run)

**Limits:** permanent free tier, no card: 10,000 tokens / 20 requests a day by e-mail sign-up (30,000 / 60 with a linked Telegram account); 1 request/second per key, one request at a time; the quota resets daily at 00:00 UTC
- Free models: `granite-4.0-h-micro` (chat), `bge-base-en-v1.5` (embeddings)
- One-time $0.30 credit for linking a Telegram account, on any of the 27 models in the public list (GPT-OSS 120B / 20B, GLM-4.7-Flash, Qwen2.5-Coder-32B, Llama 3.3 70B, FLUX image generation, Whisper speech-to-text, text to speech, embeddings)
- Pay-as-you-go after that, top-up in USDT; 3 requests/second per key without a top-up, 30 after the first top-up

**[Pricing](https://nexroute.run/#limits)** | **[Free tier](https://nexroute.run/docs#docs-9)** | **[Live catalog](https://nexroute.run/v1/models)**


---

### Recurring Monthly Credit Grants

| Provider | Recurring Grant | Notes |
|----------|-----------------|-------|
| [Modal](https://modal.com/pricing) | **$30/mo Starter** | Starter $0 includes $30 recurring compute credits/mo; Team $250/mo includes $100/mo; overage billed per second |
| [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/pricing) | **$5/mo credit** | Requires valid payment method for free credits & eligible free-tier text models |

### Providers with One-Time Trial Credits

| Provider | Credits / Offer | Duration / Terms | Notes |
|----------|-----------------|------------------|-------|
| [**Cerebras**](https://www.cerebras.ai/pricing) | **$5 introductory credit** | **Expires 30 days** | **Moved from free tier.** Trial table: `inkling-2-small` (15 RPM, 30K uncached / 150K total TPM, 1M TPD), `gpt-oss-120b` (5 RPM, 30K / 90K TPM, 1M TPD), `qwen-3.8-27b` (300 RPM, 150K / 750K temp total TPM, no hourly/daily token cap while credit remains) |
| [Alibaba Cloud Model Studio](https://www.alibabacloud.com/help/en/model-studio/new-free-quota) | 1M tokens/eligible model | 90 days | **Singapore region only**; complete account info; fail-closed quota toggle is **off by default** (overage possible). Qwen4-Max & 3.8 series |
| [Scaleway](https://www.scaleway.com/en/generative-apis/) | 1M free tokens | One-time (new customers) | Metered after; check model/region eligibility |
| [NLP Cloud](https://nlpcloud.com/pricing.html) | Free dev/test plan + $15 PAYG intro | Intro requires card | Separate no-card limited test plan from card-required $15 PAYG credit |
| [Fireworks](https://fireworks.ai/pricing) | Fire Pass (eligible users) | Promo / active pass | Selected personal non-production coding routes; $1 permanent credit unverified |
| [Nebius Token Factory](https://docs.tokenfactory.nebius.com/other-capabilities/billing) | Initial credits | Amount undisclosed publicly | Builder program credits separate |
| [Novita](https://novita.ai/pricing) | New-user free credits | One-time (amount/expiry unverified) | PAYG thereafter |
| [Upstage](https://console.upstage.ai/) | Prior guide: $10 signup | Unverified expiry | Check dashboard before relying on 3-month duration |
| [Inference.net](https://inference.net/subscription/) | $5 welcome credit | **On first eligible payment** | Not unconditional free; Inference Pass & PAYG |
| [Baseten](https://app.baseten.co/) | $30 | Permanent | Pay by compute time |
| [AI21](https://studio.ai21.com/) | $10 | 3 months | Jamba family |
| [Hyperbolic](https://app.hyperbolic.ai/) | $1 | Permanent | DeepSeek, Llama, Qwen, GPT-OSS |
| [SambaNova Cloud](https://fast-snova-ai-prod-1-ui.cloud.snova.ai/plans) | **No free inference** | Payment + credits required | Free account requires payment method & credit purchase before first request |
| [Gonka AI Drop](https://aidrop.gnk.space/) | 100M tokens (Gonka DAHL) | One-time | DeepSeek V4-Flash, GLM-5.3-Flash, MiniMax M2.7; username-only sign-up, no card |
---

### Additional, Paid & Unverified API Providers

| Provider | Status | Notes |
|----------|--------|-------|
| [Z.ai](https://z.ai/model-api) | Active (mixed) | Supports **GLM-5.4 / 5.3 / 5.3-Flash**; check API vs coding packs ([docs](https://docs.z.ai/devpack/overview)). No blanket "7 models free" quota |
| [SiliconFlow](https://www.siliconflow.com/pricing) | Active (some free) | Separate international `.com` vs China `.cn` catalogs/limits; old 1K RPM/50K TPM blanket retired |
| [OVHcloud AI Endpoints](https://www.ovhcloud.com/en/public-cloud/free-ai-api/) | Active (separate free offer) | Free AI API offer distinct from paid AI Endpoints; check live quotas |
| [Replicate](https://replicate.com/collections/try-for-free) | Limited try-for-free | Credit-based after try-for-free collection (e.g., FLUX-schnell $3/1,000 images) |
| [DeepInfra](https://deepinfra.com/pricing) | **Paid** (startup grants separate) | 200 concurrent requests is throughput, *not* free inference. See [DeepStart](https://deepinfra.com/deepstart) |
| [Chutes AI](https://chutes.ai/pricing/) | **Paid** *(free ended)* | Free 200/day Early Access ended Mar 15, 2026 |
| [OfoxAI](https://ofox.ai) | Active (1 free model) | Unified API gateway for 100+ LLMs; Hong Kong direct access (100–300ms latency). Free model: [GLM-4.7-Flash](https://ofox.ai/models/z-ai/glm-4.7-flash:free) (200K context, 128K output, $0/M input & output) |
| [Cohere](https://cohere.com/pricing) | **Non-commercial trial** | Trial API keys are evaluation-only; production/commercial use prohibited |

---

## AI-Powered IDEs

Full-featured integrated development environments with built-in AI assistance.

### IDEs with Pro-Grade Models

#### [Grok Build (formerly Cursor)](https://forum.cursor.com/t/cursor-is-now-grok-build/179623)

- **Rebrand announced Nov 30, 2026:** Desktop replaces the old Cursor IDE; TUI and web supported. `@Cursor` changed to `@Build` on Dec 7, 2026.
- **Combined Grok/X Plans:**
  - **Free:** $0
  - **Plus:** $8/mo
  - **Premium:** $30/mo
  - **Super:** $100/mo
  - **Ultra:** $200/mo
  - **Teams:** $30+/user/mo
  - **Enterprise:** Custom
- **Third-party model usage** is billed separately per plan.
- Legacy Pro/Pro+/Hobby/Teams Standard & Premium credit pools and flat Bugbot per-run claims are obsolete. Verify legacy migration or regional plans (e.g., Start India ₹649) directly in account settings.

**[Pricing](https://grok.com/pricing)** | **[Cursor Migration](https://cursor.com/en-US/pricing)** | **[Announcement](https://forum.cursor.com/t/cursor-is-now-grok-build/179623)**

---

#### [Trae](https://trae.ai/)

- **Token-based billing (effective Feb 2026):**
  - **Free:** Limited usage
  - **Lite:** $3/mo
  - **Pro:** $10/mo (**14-day free Pro trial** for new users, not 7 days)
  - **Pro+:** $30/mo
  - **Ultra:** $100/mo
- Distinguish China vs international availability; check the live pricing page for current model routing and allowances (do not rely on legacy Claude 3.5/3.7, GPT-4o, or 5,000 completion guarantees).

**[Pricing](https://trae.ai/pricing)** | **[Documentation](https://docs.trae.ai/ide/new-plans-and-billing)**

---

#### [Devin Desktop (formerly Windsurf)](https://devin.ai/desktop)

- **Renamed from Windsurf to Devin Desktop.** Migration preserves existing pricing/extensions.
- **Plans:** **Free** ($0 — light usage quota, limited model availability; no full Devin Cloud sessions), **Pro ($20/mo)**, **Max ($200/mo)**, **Teams ($80/mo base)**, and **Enterprise (custom)**. Desktop, CLI, and cloud offerings are separate.
- Standalone legacy **Codeium** ($10 Pro / $12 Teams) has been folded into the Devin plugin lineage (e.g., JetBrains plugins via [devin.ai/download](https://devin.ai/download)).
- Do not assume unlimited frontier model access, fixed deploy counts, or permanent inclusion of any specific SWE model; verify current allowances on the pricing page. *(Verified Dec 27, 2026.)*

**[Devin Desktop](https://devin.ai/desktop)** | **[Pricing](https://devin.ai/pricing)** | **[Downloads & Plugins](https://devin.ai/download)**

---

#### [Qoder](https://qoder.com/)

- **Free:** Limited completions, next edits, basic model messages, and BYOK.
- **14-day eligible trial:** **300 credits** (not 1,000).
- **Monthly Plans:**
  - **Lite:** $10/mo — 1,000 credits
  - **Pro:** $20/mo — 2,000 credits
  - **Pro+:** $60/mo — 6,000 credits
  - **Ultra:** $200/mo — 20,000 credits
  - **Add-on credit packs:** $20 / 1,500 credits (expire after 1 month)
- Models use tier-based credit multipliers. *(Time-sensitive promos: Dec 1 first-purchase Lite $4.90 / Pro $9.90; Ultimate free promo ended Dec 21, 2026.)*

**[Pricing](https://docs.qoder.com/account/pricing)** | **[Model Selector](https://docs.qoder.com/qoder/model-selector)**

---

### IDEs with Basic / Builder Models

#### [JetBrains AI Assistant](https://www.jetbrains.com/store/ai/)

- **AI Free** varies by IDE (not included in IntelliJ IDEA); unlimited local features + limited monthly cloud AI credits.
- Paid **AI Pro** and **AI Ultimate** plans plus 30-day trial; JetBrains Air supports coding agents. Check regional pricing and exact credit amounts in the store.

**[Store](https://www.jetbrains.com/store/ai/)** | **[Licensing Docs](https://www.jetbrains.com/help/ai-assistant/licensing-and-subscriptions.html)**

---

#### [Tabnine](https://www.tabnine.com/)

**Models:** Claude Sonnet 5.5, GPT-6.1 Sol, Llama 3.3 70B, proprietary models
- Free tier with limited features
- Basic AI code completions and chat (limited)
- Local processing available
- Context heavily limited in free tier
- 600+ programming languages supported
- **Pro ($12/mo):** Enhanced AI completions and chat
- **Enterprise ($39/user/mo):** Multiple LLMs, private deployment, on-premises and air-gapped options

**[Pricing](https://www.tabnine.com/pricing/)**

---

#### [Bolt.new](https://bolt.new/pricing)

- **Free:** **1M tokens/month, 300K/day**, no credit card required; hosting up to 333K web requests (Dec 2026 official blog).
- Paid tiers (including Max) available on [bolt.new/pricing](https://bolt.new/pricing).

**[Free Tier Blog](https://bolt.new/blog/what-can-you-build-with-bolt-new-s-free-ai-app-builder)** | **[Pricing](https://bolt.new/pricing)**

---

#### [Lovable](https://lovable.dev/pricing)

- **Free:** **5 daily build credits (max 30/month)** + limited chat and cloud/connector grants.
- **Pro:** starts with **100 credits** (not 150); Business plan separate. Check regional checkout for card requirements and Teams pricing.

**[FAQ](https://docs.lovable.dev/introduction/faq)** | **[Subscription Plans](https://docs.lovable.dev/introduction/subscription-plans)**

---

#### [v0 (v0.app)](https://v0.app/pricing)

- Rebranded domain: **`v0.app`** (formerly `v0.dev`).
- Plans: **Free ($0 — 7 messages/day)**, **Plus ($30/user/mo)**, **Business ($100/user/mo)**. Listed paid plans include $30 monthly and $2/day login credits; model tiers: v0 Mini / Pro / Max / Max Fast.

---

### Archived / Sunset IDEs & Extensions

| Tool | Status | Details |
|------|--------|---------|
| [**Roo Code**](https://github.com/RooCodeInc/Roo-Code) | **Sunset (May 15, 2026)** | Repository archived ([sunset notice](https://github.com/RooCodeInc/Roo-Code-Docs/blob/main/docs/sunset.md)). Consider maintained BYOK alternatives like [Cline](https://cline.bot). |
| [**Void IDE**](https://github.com/voideditor/void/blob/main/README.md) | **Paused / Archived** | Official repo states development is paused and existing features may stop. Self-hosted reference only — no hosted free promise. |
| [**Codeium**](https://devin.ai/download) | **Folded into Devin** | Standalone legacy Codeium pricing retired; plugin integrations live under Devin Desktop. |

---

### General AI Chat Platforms

| Platform | Plans & Access (Dec 2026) | Key Notes |
|----------|---------------------------|-----------|
| [ChatGPT](https://openai.com/chatgpt/pricing/) | Free uses dynamic access (no fixed 20 msgs/5hr) | Image creation available on all plans w/ limits. **Sora discontinued & DALL·E 3 removed from API.** |
| [Gemini](https://support.google.com/gemini/answer/16275805) | Free / AI Plus / Pro / Ultra (dynamic, region-dependent) | 2M context & 20 Deep Research/mo require paid app plans, not free API quota |
| [Claude](https://claude.com/pricing) | Free / Pro ($20/mo, $200/yr) / Max / Ultra | Dynamic 5h/weekly caps shared across chat, Code & Duet; Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5 |
| [Grok](https://grok.com/pricing) | Free / Plus $8 / Premium $30 / Super $100 / Ultra $200 | Chat, Build, Bot & X access vary; no guaranteed fixed 15 msgs/12hr |
| [Mistral Vibe](https://mistral.ai/pricing/) | Free (limited) / Pro $14.99 / Max $74.99 | Formerly *Le Chat*; Mistral 5 Flash/Nano advertised |

---

## CLI Coding Tools

### CLI Tools with Pro-Grade / Free-Tier Access

#### [Google Antigravity CLI (`agy`)](https://antigravity.google/docs/plans/)

> **Transition Notice (Jun 18, 2026):** Google discontinued **Gemini CLI** access for individual Free, Google AI Pro, and Ultra accounts on June 18, 2026, consolidating terminal agent workflows into **Google Antigravity CLI (`agy`)**. Legacy Gemini CLI remains available only through eligible enterprise Gemini Code Assist licenses or API-key authentication — do not treat it as the current individual free plan.

- **Free ($0/mo):** Variable **weekly usage quota** with **Gemini Helium** and **Gemini Hydrogen**. No guaranteed daily request count (obsolete 1,000/1,500/2,000 RPD and 250/day API-key claims removed).
- **Paid Google AI Pro & Ultra:** **5-hour quota refreshes** subject to weekly limits (promotional Pro trials may have lower allowances). Antigravity subscription quotas are separate from **Gemini API / AI Studio** limits.
- **Install (official):**
  - macOS / Linux: `curl -fsSL https://antigravity.google/cli/install.sh | bash`
  - Windows PowerShell: `irm https://antigravity.google/cli/install.ps1 | iex`
  - Windows CMD: `curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd`
- Automatically detects local Gemini CLI directories (skills, MCP servers, agents, and `gemini.md` memory) on install. *(Verified Dec 27, 2026.)*

**[Plans & Quotas](https://antigravity.google/docs/plans/)** | **[Gemini CLI Transition Notice](https://github.com/google-gemini/gemini-cli/discussions/28017)**

---

#### [Kiro / Amazon Q Developer](https://kiro.dev/pricing)

- **AWS rebrand/migration:** **Kiro** is AWS's official successor to Amazon Q Developer CLI/IDE. AWS announced **Q Developer IDE plugin support ends April 30, 2027**.
- **Kiro Free:** **50 credits/month** with social login or AWS Builder ID.
- **Kiro Paid:** **$20 / $40 / $100 / $200 per month** (Pro / Pro+ / Pro Max / Power). First Pro upgrade may be eligible for remainder of month free + 500 trial credits (12 months; terms/region apply).
- Legacy Amazon Q (50 agentic requests/mo) remains during transition; do not confuse Q request counts with Kiro credits.

**[Upgrade to Kiro](https://docs.aws.amazon.com/en_en/amazonq/latest/qdeveloper-ug/upgrade-to-kiro.html)** | **[Q IDE End of Support](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html)** | **[Kiro Pricing](https://kiro.dev/pricing)**

---

#### [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans)

- **Copilot Free & Student:** Free retains **2,000 completions/month** plus a **GitHub AI Credits** allowance and **automatic model selection only** (student excludes third-party agents). Verified teachers/maintainers qualify separately.
- **Paid Plans (monthly AI Credits — base + flex = total):**
  - **Pro:** $10/mo — **1,500 total credits** (1,000 base + flex)
  - **Pro+:** $39/mo — **7,000 total credits** (3,900 base + flex)
  - **Max:** $100/mo — **20,000 total credits** (10,000 base + flex)
  - **Business:** $19/user/mo — 1,900 base credits
  - **Enterprise:** $39/user/mo — 3,900 base credits
- Access beyond allowance is metered. Summer promo claims ($15/$70/$200) are obsolete.

**[Plans](https://docs.github.com/en/copilot/get-started/plans)** | **[Student Pack](https://education.github.com/pack)**

---

#### [OpenCode](https://opencode.ai/)

- **CLI:** Open source / BYOK (check the [GitHub repo](https://github.com/anomalyco/opencode) for current license and features).
- **OpenCode Console free models:** Separate rotating `-free` catalog (see [OpenCode Console](#opencode-console-formerly-zen)).
- **OpenCode Go Subscriptions:** **Go $10/mo**, **Go Plus $40/mo**, **Go Teams $20/member/mo** (term discounts; model-specific monthly allowances rather than fixed $12/5h, $30/wk, $60/mo across all models).
- **Install:** `curl -fsSL https://opencode.ai/install | bash` • `brew install opencode` • `npm install -g opencode-ai`

**[Go Docs](https://opencode.ai/docs/console/go/)** | **[Console Models](https://opencode.ai/docs/console/models/)** | **[GitHub](https://github.com/anomalyco/opencode)**

---

#### [Warp](https://www.warp.dev/pricing)

- **Free ($0):** **No included monthly agent-usage credit**; supports BYOK (eligible small orgs), PAYG, supported subscriptions, and up to 30 cloud conversations.
- **Paid Plans:** **Build $20/mo** (includes $20 usage at API rates), **Max $200/mo** ($200 usage), **Business $50/user/mo**. Factories pricing separate.

**[Pricing](https://www.warp.dev/pricing)** | **[Pricing FAQs](https://docs.warp.dev/support-and-community/plans-and-billing/pricing-faqs/)**

---

#### [Jules](https://jules.google/docs/usage-limits)

- Published table: **15 / 100 / 300 tasks per rolling 24h** and **3 / 15 / 60 concurrent** across Free / Pro / Ultra (via Google AI subscriptions for individual Gmail accounts).
- Base model listed: **Gemini 2.5 Pro**; higher paid tiers start with **Gemini 3 Pro**.

---

#### [Rovo Dev CLI](https://www.atlassian.com/software/rovo-dev/pricing)

> [!IMPORTANT]
> **Not standalone free:** Rovo Dev Free (350 credits/user/month/site) requires a **paid Jira site**. Rovo Dev CLI docs require **Standard ($20/user/month, 2,000 credits; $0.01/extra credit if enabled; 30-day upgrade trial)**. Legacy 5M tokens/day claims are obsolete.

**[Billing Docs](https://support.atlassian.com/subscriptions-and-billing/docs/how-billing-works-for-rovo-dev-standard)** | **[CLI Docs](https://support.atlassian.com/rovo/docs/use-rovo-dev-cli/)**

---

#### [Xiaomi MiMo Token Plan](https://mimo.mi.com/docs/en-US/price/token-plan)

> **MiMo V2.5 and V2.5-Pro were retired Oct 21, 2026.** Current plans use **MiMo V2.6 Pro / Flash** and **Pro-UltraSpeed** for eligible tiers.

| Tier | Price (USD/mo) | Monthly Weighted Credits |
|------|----------------|--------------------------|
| **Lite** | $6 | 4.1B credits |
| **Standard** | $16 | 11B credits |
| **Pro** | $50 | 38B credits |
| **Max** | $100 | 82B credits |

- **Credits are weighted** (e.g., cache-miss input `10M × 300 = 3B credits`) — not raw tokens or fixed task counts.
- **TTS:** limited-time free. **ASR:** metered.
- **Direct API** pricing is separate (retired $1/$3 flat schedule removed).

**[Token Plan Docs](https://mimo.mi.com/docs/en-US/price/token-plan)** | **[Models](https://mimo.mi.com/models/en-US)**

---

#### [Claude Code](https://claude.com/pricing)

- Included in paid **Pro ($20/mo, $200/yr)**, **Max**, and **Ultra** plans (shared rolling/weekly caps across Claude chat, Code, and Duet — not universal Claude Free access).
- Current model family: **Fable 5.2**, **Opus 5.6**, **Sonnet 5.6**, **Haiku 5.5** (model availability varies by plan). Legacy fixed 225/900 msgs per 5h and `think` keyword token budgets are obsolete.

**[API Pricing](https://platform.claude.com/docs/en/about-claude/pricing)** | **[Subscription Plans](https://claude.com/pricing)**

---

#### [OpenAI Codex CLI](https://chatgpt.com/codex/pricing/)

- Official pricing spans **Free / Go (limited trial)**, **Plus**, **Pro ($100 / $200)**, **Business**, and **Enterprise** with model/task-specific usage and credits.
- Separate **API pay-as-you-go** billing from ChatGPT subscriptions.

**[Codex Pricing](https://chatgpt.com/codex/pricing/)** | **[GitHub](https://github.com/openai/codex)**

---

### BYOK / Open-Source CLI Tools

- **[Goose](https://github.com/block/goose)** — Free OSS CLI; BYOK or local models (provider costs separate).
- **[Aider](https://aider.chat/)** — Free OSS CLI; BYOK or local models ([GitHub](https://github.com/Aider-AI/aider)).
- **[Qwen Code](https://github.com/QwenLM/qwen-code)** — OSS/BYOK/local CLI. Legacy free OAuth ended **Apr 15, 2026**; Qwen account sign-in requires eligible paid Plus/Pro.
- **[Cline](https://cline.bot)** — Open-source coding agent; BYOK/provider costs separate ([GitHub](https://github.com/cline/cline)).
- **[Continue](https://www.continue.dev)** — Open-source editor assistant; BYOK/local models ([GitHub](https://github.com/continuedev/continue)).
- **[OpenClaw](https://github.com/openclaw/openclaw)** — Local agent software; provider usage separate.
- **[ForgeCode](https://forgecode.dev/pricing/)** — BYOK or metered gateway / prepaid credits (no 10K free tokens/day).
- **[agent-qa](https://github.com/vostride/agent-qa)** — Self-hosted QA CLI and dashboard with no agent-qa usage cap; bring your own model/provider (OpenAI-/Anthropic-compatible, Gemini, local). MCP server & skills for Claude Code and Codex. Install: `npm install -D agent-qa && npx agent-qa init` ([Docs](https://vostride.com/docs/agent-qa), last verified 2026-08-16).
- **[Graphify](https://github.com/Graphify-Labs/graphify)** — Free **Apache-2.0** local CLI (`graphifyy`) that parses codebases into queryable knowledge graphs for AI coding agents via skills/MCP. Local AST parsing requires no API key; optional model-backed operations depend on your configured model. Hosted Free plan: **3 repositories** (no credit card required); paid hosted plans separate. ([FAQ](https://graphify.com/faq) | [Pricing](https://graphify.com/pricing), verified Dec 27, 2026.)

---

## API Providers for AI Coding Tools

Pair these with BYOK tools like Continue, Cline, Aider, OpenCode, or Goose:

- **[OpenRouter](https://openrouter.ai/)**: 50 RPD shared free (1,000 RPD after $10 deposit); 14 live `:free` IDs as of Dec 24, 2026. BYOK free of gateway fees up to $25K/mo list-price inference, then 5%.
- **[Groq](https://console.groq.com/docs/rate-limits)**: 10 RPM / 100 RPD free for `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, and `qwen/qwen3.8-27b` (8K TPM / 200K TPD).
- **[Cerebras](https://www.cerebras.ai/pricing)**: $5/30-day one-time trial credit (no permanent free tier).
- **[OpenCode Console](https://opencode.ai/docs/console/models/)**: 9 rotating `-free` IDs (**free-tier chat requires OpenCode itself** — do not treat as free APIs for Aider, Cline, or other external clients).

---

## Paid Tiers Comparison

### AI-Powered IDEs - Paid Plans

| IDE | Entry Paid Tier | Included Allowance | Notes |
|-----|-----------------|--------------------|-------|
| [Grok Build (Cursor)](https://grok.com/pricing) | Plus $8/mo / Premium $30/mo | Combined Grok/X plan | Super $100, Ultra $200, Teams $30+/user; 3rd-party billed separately |
| [Trae](https://trae.ai/pricing) | Lite $3/mo / Pro $10/mo | Token-based plans | Pro+ $30, Ultra $100; 14-day Pro trial |
| [Devin Desktop (Windsurf)](https://devin.ai/pricing) | Pro $20/mo | Plan quota | Codeium folded into Devin plugin lineage |
| [Qoder](https://docs.qoder.com/account/pricing) | Lite $10/mo (1K credits) | Pro $20 (2K) / Pro+ $60 (6K) | Ultra $200 (20K); packs $20/1.5K |

### CLI Tools - Paid Plans

| Tool | Entry Paid Tier | Included Allowance | Key Features |
|------|-----------------|--------------------|--------------|
| [Claude Code](https://claude.com/pricing) | Pro $20/mo ($200/yr) | Shared rolling/weekly caps | Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5 |
| [Warp](https://www.warp.dev/pricing) | Build $20/mo | $20 usage at API rates | Max $200, Business $50/user; BYOK |
| [GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) | Pro $10/mo | 1,500 total AI Credits (1,000 base) | Pro+ $39 (7K total), Max $100 (20K total), Biz $19, Ent $39 |
| [OpenCode Go](https://opencode.ai/docs/console/go/) | Go $10/mo | Model-specific monthly allowance | Go Plus $40/mo, Go Teams $20/member/mo |
| [Kiro (AWS)](https://kiro.dev/pricing) | Pro $20/mo | Tiered credits | $20 / $40 / $100 / $200 tiers; Free 50 credits/mo |
| [Xiaomi MiMo](https://mimo.mi.com/docs/en-US/price/token-plan) | Lite $6/mo | 4.1B weighted credits | Std $16 (11B), Pro $50 (38B), Max $100 (82B) |
| [Rovo Dev CLI](https://www.atlassian.com/software/rovo-dev/pricing) | Standard $20/user/mo | 2,000 credits | $0.01/extra credit; Jira site required for Free extra |

---

## Local Models

Running open-weight models locally requires **your own GPU/RAM and electricity**, not zero cost — verify each model card for exact quantization, hardware, and license terms:

- **[Gemma 4](https://huggingface.co/google/gemma-4-31B)** (Google, **Apache 2.0**): Official variants are **`E2B`**, **`E4B`**, **`12B`**, **`26B-A4B`**, and **`31B`** (up to 256K context depending on model; audio supported on certain sizes).
- **[Qwen3.8-27B](https://www.alibabacloud.com/help/en/model-studio/qwen3-8-27b)** (Alibaba): Native vision-language, 1M context. *(Removed unverified "Qwen3.6-Plus-480B local ~150GB VRAM" estimate.)*
- **[DeepSeek open weights](https://huggingface.co/deepseek-ai)**: Check official model cards and licenses for actual downloadable weights *(removed fictitious "DeepSeek Coder V4 Lite ~18GB" claim)*.
- **[Meta Llama](https://huggingface.co/meta-llama)**: Community license (attribution + MAU restrictions; not OSI open source). Do not conflate newer **Muse** models with Llama licenses.
- **[Devstral 2](https://huggingface.co/mistralai)** & **[Nemotron 3.5 Super VL](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16)**: Check individual model cards (e.g., Nemotron 3.5 Super VL uses **OpenMDW-1.1**).

---

## free-coding-models CLI

Benchmark free coding endpoints in real time. Upstream README currently reports **188–189 models across 21–22 providers** (check [GitHub](https://github.com/vava-nessa/free-coding-models) / [npm](https://www.npmjs.com/package/free-coding-models) for live count — stale 271/25 removed).

```bash
npm install -g free-coding-models
free-coding-models
```

- Always verify individual model licenses and provider ToS directly on the official model card — **do not assume all listed models allow unrestricted commercial use**.
- Verify current launcher flags (`--opencode`, `--openclaw`, `--goose`, `--aider`, `--qwen`, `--continue`, `--cline`, `--gemini`, `--rovo`, etc.) against upstream docs.
- **License Summary (general guide, not legal advice):**
  - **Apache 2.0 / MIT** (e.g., Gemma 4, GPT-OSS, selected Qwen/GLM/Devstral weights): generally permissive; verify each exact model card.
  - **Llama Community License**: Attribution required; >700M MAU requires a separate Meta license.
  - **OpenMDW-1.1** (e.g., Nemotron 3.5 Super VL) & **DeepSeek / MiniMax licenses**: Model-specific use restrictions apply — check exact repository license.
  - **Hosted APIs** (Claude, OpenAI, Gemini, OpenCode Console, Cohere Trial): Governed by provider ToS (e.g., Cohere Trial is **non-commercial only**).

---

## Comparison Notes

- **Taxonomy matters:** This directory distinguishes **recurring free**, **one-time trial**, **BYOK / local**, **paid / conditional**, **discontinued**, and **`[unverified]`** entries.
- **Benchmarks removed where unverified:** Cross-benchmark claims without exact eval date, scaffold, version, and official source have been removed rather than repeated.
- **`[verify]` / `[unverified]` tags:** Indicate claims withheld pending primary official evidence.
- **Different limit types:** Quotas vary across requests, tokens, weighted credits, neurons, and audio-seconds — always check the linked official docs before production use.

---

## Education & Student Programs

| Program | What You Get | Requirements |
|---------|--------------|--------------|
| [GitHub Student Pack](https://education.github.com/pack) | **Copilot Student** (AI Credits allowance + auto model selection; excludes 3rd-party agents) | Verified student status |
| [GitHub Copilot Free](https://docs.github.com/en/copilot/get-started/plans) | 2,000 completions/mo + AI Credits allowance (auto model selection) | GitHub account |
| [Copilot Pro for Teachers / Maintainers](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-free-access-to-copilot-pro) | Free Copilot Pro (separate eligibility) | Verified educators & OSS maintainers |

---

## Additional 2026 AI Tools

### Agentic Workflow Platforms

| Platform | Free Tier / License | Best For | Notes |
|----------|---------------------|----------|-------|
| [Make](https://www.make.com/pricing) | Credit-based free plan (check current allowance) | Visual builders | Accounting unit is **credits** (not operations); AI steps can cost more |
| [n8n](https://n8n.io/pricing/) | Self-hosted Community edition | Technical teams | **Sustainable Use License** (source-available, not OSI OSS); cloud paid |
| [Gumloop](https://www.gumloop.com/pricing) | **5,000 credits/month** (1 seat, 2 concurrent, 1 active trigger) | No-code agents | Pro starts $37/mo (20K+ credits, 5 concurrent) |
| [Activepieces](https://www.activepieces.com/pricing) | **1,000 credits/month** (hosted) | Automation | Credits (not tasks); runs stop until refresh; check self-hosted license |

> **Removed:** **Relay.app** (shut down September 2026; accounts/workflows deleted). **Podium** (paid/trial sales product — no recurring free tier).

---

### Data Visualization & Analysis

| Tool | Function | Free Tier Detail | Key Feature |
|------|----------|------------------|-------------|
| [Julius AI](https://julius.ai/pricing) | Chat-with-data | Free tier (credit-based; check current limits) | Spreadsheet uploads & charts |
| [Anomaly AI](https://www.findanomaly.ai/pricing) | AI Dashboards | Renewable free allowance (quantity varies) | Interactive dashboards from natural language |
| [Flourish](https://flourish.studio/pricing/) | Data Storytelling | Free public projects (paid private/Canva options) | Interactive maps & scrollytelling |
| [Datawrapper](https://www.datawrapper.de/pricing) | Publishing | Free chart/map publishing tier | Journalism-focused charts (non-LLM) |
| [Looker Studio](https://lookerstudio.google.com) | BI / Marketing Data | Free standard report creation (Pro/connectors separate) | Google Analytics/Ads integration |
| [Power BI Desktop](https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop) | Desktop Reports | Free desktop app (Pro sharing & Copilot require paid licenses) | Local report building |
| [AI for Database](https://aifordatabase.com) | Natural language DB queries | Freemium - free tier available | Connect any DB (PostgreSQL, MySQL, MongoDB) and query in plain English — no SQL needed, with self-refreshing dashboards and workflow automation |

---

### Creative & Multimedia Tools

| Tool | Output | Free Tier / Status (Dec 2026) | Notes / Commercial Rights |
|------|--------|-------------------------------|---------------------------|
| [Veo 3.1](https://docs.cloud.google.com/gemini/platform/models/veo/3-1-generate) | Video | Consumer previews separate; API paid | 4/6/8s clips (ref image 8s only) |
| [GPT Image 2.6](https://developers.openai.com/api/docs/pricing) | Image | ChatGPT app has limited image creation on all plans | **Replaces removed DALL·E 3.** Paid API: Sunburst/Flare ($8 in / $30 out / $2 cache image tokens per 1M) |
| [Synthesia](https://www.synthesia.io/pricing) | Video Avatars | Basic Free: up to **10 min Studio video/mo** | Syren videos capped at 3 min; API separate |
| [1 More Shot](https://www.onemoreshot.ai/free-ai-music-video-generator/) | Music Videos | Free demo (repeatable quota unspecified) | Paid: Basic $29 / Ultra $89 / Hyper $269 |
| [Leonardo.Ai](https://leonardo.ai/pricing) | Images | **150 fast tokens/day** (Auto-only models) | Image count varies; public/non-exclusive free outputs; API separate |
| [Recraft AI](https://www.recraft.ai/pricing) | Vector / SVG | **3 gens/style/day + 3 uploads/day** | Free images are **public, owned by Recraft, non-commercial** (V4/V4.1) |
| [Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) | Images | **No free generation for new accounts** (browse-only) | Paid: Plus $20 (2,400), Pro $60 (7,500), Max $125 (16,000), Team $30/user. Model **4.6** |
| [Suno AI](https://suno.com/pricing) | Music | **50 song credits/day** (limited models) | **No commercial-use rights** on free songs |
| [ElevenLabs](https://elevenlabs.io/pricing) | Voice | **10K credits/month** (not necessarily chars) | **No commercial license** on free; Starter ~$6/mo; v4 current |
| [Canva AI](https://www.canva.com/pricing/) | Design | Limited feature-specific AI use | AI Pass add-on for Pro/Business |
| [PhotoGenerAI](https://photogenerai.com/) | Image | Up to **3 credits/week total** (w/ sign-in) | Browser photo gen & editing |
| [SVGMaker](https://svgmaker.io) | Vector / SVG | 6 credits at sign-up, then 3/day (**downloads require paid plan**) | AI SVG generation, image-to-SVG conversion & editor |

> **Removed:** **Sora** (OpenAI discontinued web/app Apr 26, 2026 & API Sep 24, 2026). **DALL·E 3** (removed from OpenAI API).

---

### Productivity & Research Tools

| Tool | Function | Free Tier Detail | Key Notes |
|------|----------|------------------|-----------|
| [Grammarly](https://www.grammarly.com/plans) | Writing | 100 AI prompts/mo (standalone Free) | Parent product now **Superhuman suite** (separate pricing) |
| [LanguageTool](https://languagetool.org/premium) | Grammar | Up to **10,000 chars/text** (Premium: 150K) | Cloud vs OSS core separate |
| [Fathom](https://www.fathom.ai/pricing) | Meetings | Free individual unlimited recordings/storage | Advanced CRM/LLM/team features paid |
| [NotebookLM](https://support.google.com/notebooklm/answer/16213268) | Research | Free plan (account/model-specific limits) | Paid Google plans raise source/audio caps |
| [Humata](https://www.humata.ai/pricing) | PDF Analysis | Up to **60 free pages** (not expressly renewable `/mo`) | Expert $9.99/mo, Team $49/user |
| [QuillBot](https://quillbot.com/upgrade) | Rewriting | **125 words**, 2 modes, basic grammar | Translator separate |
| [DeepL](https://www.deepl.com/en/terms-of-use) | Translation | Free general translation & Write | **No confidential/personal data on Free** (may train); use Pro/API for sensitive data |

---

### Vertical AI (Specialized Domains)

**Medical AI:** *(not a substitute for clinical judgment / diagnosis)*

| Tool | Pricing / Eligibility | Key Value |
|------|----------------------|-----------|
| [iatroX](https://www.iatrox.com/pricing) | Limited no-subscription features (1 guided Tutor session up to 10 replies) | Clinical reference & exam prep (region-dependent) |
| [OpenEvidence](https://www.openevidence.com) | Verified clinicians only (country/profession eligible) | Evidence-grounded clinical search |
| [DxGPT](https://dxgpt.com) | Free | Diagnostic assistant (500K+ users, 6K doctors) |

**Legal AI:**

| Tool | Pricing | Key Value |
|------|---------|-----------|
| [DocLegal.ai](https://doclegal.ai/pricing) | Trial / Starter **$10 for 3 docs** (not flat $10/mo) | Clause suggestion & drafting |
| [Spellbook](https://spellbook.com/pricing) | Custom quote + free trial (domain: `spellbook.com`) | In-editor contract analysis |
| [Doculex.ai](https://doculex.ai) | Varies | Case-data-driven drafting from medical records |
| [Harvey](https://help.harvey.ai/articles/harvey-faq) | **Enterprise paid** (no free tier) | Avg hundreds of dollars/user/mo |

---

### Marketing & SEO Tools

| Tool | Status | Function |
|------|--------|----------|
| [Google Search AI Overviews / AI Mode](https://support.google.com/websearch/answer/14901683) | Free (region-dependent) | Replaces legacy *Google SGE Labs* name |
| [Wellows](https://wellows.com) | Active | AI Visibility Score tracking across ChatGPT, Gemini, Perplexity |
| [NEURONwriter](https://neuronwriter.com/pricing/) | **7-day Gold trial** (no card) | Content scoring — *no permanent free plan* |
| [Surfer SEO](https://docs.surferseo.com/en/articles/12944181-how-does-the-surfer-trial-work) | **7-day Pro trial** | Content optimization — *paid* |
| [Jasper](https://www.jasper.ai/pricing) | **Free trial / paid** | AI copywriting with brand voice |
| [Writesonic](https://writesonic.com/pricing) | **7-day free trial / paid** | AI search visibility & copywriting |

---

### Open Source & Local Tools

| Tool | Function | Description / License |
|------|----------|-----------------------|
| [Open WebUI](https://docs.openwebui.com/license/) | Local Chat Interface | Self-hosted chat UI; **Open WebUI license has branding/attribution restrictions** (disable external services for offline) |
| [Whisper](https://github.com/openai/whisper) | Speech-to-Text | Local MIT open-source transcription (hardware-dependent) |
| [Piper](https://github.com/OHF-Voice/piper1-gpl) | Text-to-Speech | Maintained **GPL-3.0** successor (`rhasspy/piper` archived Oct 6, 2025); voice model licenses vary |
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Image Generation | OSS local node-based UI (model weights & cloud plans separate) |
| [Off Grid AI Desktop](https://github.com/off-grid-ai/OGAD) | Local AI Desktop App | Free **AGPL-3.0** core (on-device text/image/voice + local OpenAI-compatible API); optional paid private Pro package. *(Sister mobile repo: [OGAM](https://github.com/off-grid-ai/OGAM))* |
| [Craft Anything](https://github.com/storytold/craft-anything) | Software Inspection & Agent Builder | Free, open-source (**MIT / Apache-2.0** dual-licensed) Rust tool for inspecting software and creating new projects with coding agents. Desktop app, CLI & MCP support; separate agent/model inference costs may apply. ([App page](https://getartcraft.com/apps/craft-anything), verified Dec 27, 2026.) |
| [PhotoCraft](https://github.com/storytold/photocraft) | Local Image Editor (Alpha) | Free, open-source (**MIT / Apache-2.0** dual-licensed) local Rust image editor with layers, masks, PSD support & CLI/MCP agent control. **Early alpha** — AI/generative features are still limited (not an AI image generator or full Photoshop replacement). ([App page](https://getartcraft.com/apps/photocraft), verified Dec 27, 2026.) |
| [Zed](https://zed.dev/pricing) | AI Editor | Personal free editor / BYOK / external agents (no standing 50 hosted prompts/mo; paid hosted includes $5 tokens) |
| [Void IDE](https://github.com/voideditor/void/blob/main/README.md) | **Archived / Paused** | Development paused; self-hosted reference only |

---

## ⚡ Realtime & Streaming APIs

### Streaming LLM APIs

| Provider | Type | Free Tier / Quota (Dec 2026) |
|----------|------|------------------------------|
| **Groq Streaming** | Low-latency LLM | 10 RPM / 100 RPD (8K TPM, 200K TPD) on GPT-OSS 120B/20B & Qwen3.8-27B |
| **Cerebras** | Fast inference | **$5 trial credit (expires 30 days)** — no permanent free tier |
| **OpenAI Realtime / Live** | Audio/Video/Text | **Paid PAYG:** GPT-Live 1.2 ($0.05/min audio, $0.07/min A+V, $0.02/min standby); GPT-Realtime 2.1 audio $32/$64 (mini $10/$20) per 1M |
| **Gemini Live API** | Multimodal streaming | Live 1 & Duplex 1 separate quotas; **Gemini 4 Live** free-tier eligible (paid: $0.75/$4.50 text, $3/$12 audio, $1 image/video per 1M) |
| **Cloudflare Workers AI** | Edge inference | 10K neurons/day standard free allocation |

### Speech Streaming APIs

| Provider | Type | Free Tier / Credits |
|----------|------|---------------------|
| [**Deepgram**](https://deepgram.com/pricing) | STT / TTS streaming (Nova-3, Flux) | **$200 one-time starter credit**, then PAYG |
| [**AssemblyAI**](https://www.assemblyai.com/pricing) | Realtime STT (STT-3.7) | **$50 one-time credit trial**, then card/paid (not 50 hrs/mo) |
| **Groq Whisper** | STT fast | 10 RPM / 100 RPD; **1,800 audio-sec/hr, 7,200/day** |
| **ElevenLabs Streaming** | TTS streaming | **10K credits/mo** free (non-commercial) |
| **OpenAI Live Transcribe / Translate** | Realtime STT/Translate | Paid: `gpt-live-transcribe` $0.017/min; `gpt-realtime-translate` $0.034/min |

---

## 🎙️ Speech Models

### Speech-to-Text (STT)

| Model | Provider | Free Tier / Pricing | Best For |
|-------|----------|---------------------|----------|
| **Whisper Large v3 / Turbo** | Groq / Local | Groq: 1,800 sec/hr, 7,200 sec/day; Local: MIT unlimited offline | General purpose, offline |
| **Deepgram Nova-3 / Flux** | Deepgram | $200 one-time starter credit, then per-minute PAYG | Production streaming |
| **AssemblyAI STT-3.7** | AssemblyAI | $50 one-time credit trial, then PAYG | Streaming & voice agents |
| **OpenAI Transcribe / Whisper API** | OpenAI | Paid PAYG (`gpt-live-transcribe` $0.017/min) | Hosted API |
| **Google Cloud STT** | Google Cloud | **v1 only:** up to 60 min/month free (v2/Chirp separate, billing enabled) | Google Cloud apps |

### Text-to-Speech (TTS)

| Model | Provider | Free Tier / Rights | Best For |
|-------|----------|--------------------|----------|
| **ElevenLabs (v4)** | ElevenLabs | 10K credits/mo (**non-commercial on free**) | Pro voice, voice cloning |
| **OpenAI TTS** | OpenAI | Paid PAYG | Hosted API |
| **Piper (`OHF-Voice/piper1-gpl`)** | Local | Free offline (GPL-3.0; voice licenses vary) | Privacy, self-hosted |
| **Bark** | Local (`suno-ai/bark`) | Free local (check model card & license) | Expressive local |
| **WhisperSpeech** | Local (MIT) | Free local (hardware-dependent) | Local TTS |
| **Google Cloud TTS** | Google Cloud | Voice/model-specific free chars (billing & overage apply; Chirp 3 HD paid) | Google Cloud apps |

---

## 🎨 Image Generation Models

| Model | Provider | Status / Free Tier (Dec 2026) | Notes |
|-------|----------|-------------------------------|-------|
| **FLUX 3.1 / FLUX.2 / FLUX.1** | Black Forest Labs | Paid API per image/MP/duration; selected open weights | Licenses vary (Dev vs permissive) — check [bfl.ai/pricing](https://bfl.ai/pricing) |
| **GPT Image 2.6 (Sunburst/Flare)** | OpenAI | Paid API ($8 in / $30 out / $2 cache image tokens per 1M); limited ChatGPT app free | **Replaces retired DALL·E 3** |
| **Ideogram 4.6** | Ideogram | **New accounts browse-only** (no free gens) | Plus $20 / Pro $60 / Max $125; 4.6 Dev open weights w/ specific terms |
| **Recraft V4 / V4.1** | Recraft | 3 gens/style/day + 3 uploads/day | Free outputs **public, owned by Recraft, non-commercial** |
| **Stable Diffusion XL** | Stability AI | Local downloadable weights (license/commercial terms apply) | Check [platform.stability.ai/pricing](https://platform.stability.ai/pricing) for API |
| **Midjourney V9** | Midjourney | **Paid only** (no free Discord/web trial) | V9 released Dec 9, 2026 (replacing V8.2) |
| **Leonardo.Ai** | Leonardo | 150 fast tokens/day (Auto-only) | Public/non-exclusive free outputs; API separate |
| **Adobe Firefly** | Adobe | Free tier varies by region (e.g., daily gens on India page) | Check [plans](https://www.adobe.com/products/firefly/plans.html) |
| **Imagen / Gemini Image** | Google | Model/surface-specific paid pricing | Check [Model Garden pricing](https://cloud.google.com/model-garden/pricing) |
| **DiffusionBee** | Local (Mac) | Free local app | Check model weight license for commercial use |
| **ComfyUI** | Local OSS | Free local UI | Model weights & cloud plan separate |

### Image Model APIs Status

| Provider | Free Status | Notes |
|----------|-------------|-------|
| **Replicate** | Limited try-for-free | Credit-based after (`FLUX-schnell` $3/1,000 images) |
| **Pollinations** | **Not unlimited free** | API keys + eligible pollen balance required (5 concurrent billable before top-up) |
| **Hugging Face Inference** | **$0 monthly free credits** | Credit purchase required; PRO/Team get $2/mo compute credit |
| **Leonardo API** | Separate paid API | Web free tokens do not apply to API |

---

## 🎬 Video Generation APIs

> **Removed:** **Sora** (OpenAI discontinued web/app Apr 26, 2026 and API Sep 24, 2026).

| Model | Provider | Specs & Free Tier (Dec 2026) | Notes |
|-------|----------|------------------------------|-------|
| [**Veo 3.1**](https://docs.cloud.google.com/gemini/platform/models/veo/3-1-generate) | Google | 4/6/8s clips (ref image 8s only); API paid per second | Lite/Fast variants; preview access differs from API |
| [**Runway**](https://runway.com/pricing) | Runway | **125 one-time non-expiring credits** (limited models) | Standard/Pro/Max & separate API; also hosts 3rd-party models (Seedance 2.6, Meta Muse Video 2, HappyWan) |
| [**Pika**](https://pika.art/pricing) | Pika | **$0 plan = 0 monthly credits** (credit packs only) | Starter 600 / Creator 2,600 / Fancy 8,550 credits |
| [**Luma Dream Machine**](https://lumalabs.ai/dream-machine/pricing) | Luma | Free limited Photon images & **Ray3.14 draft** (720p watermarked, personal only) | Lite $9.99/3,200 (non-commercial), Plus $29.99/10K (commercial) |
| [**Kling 4.0 / 4.0 Flash**](https://kling.ai/document-api/pricing/base/video) | Kuaishou | API billed per total second (4.5 preview provider-specific) | Model 3.0 up to 15s; consumer & API credits separate |
| [**Hailuo AI**](https://hailuoai.video/doc/payment-policy.html) | MiniMax | Free downloads **watermarked** | Paid Standard+ watermark-free & commercial |
| **Stable Video Diffusion** | Stability AI | **API deprecated Jul 24, 2025** | Local weights only (check license & hardware) |

---

## 🌐 AI Browser Automation

| Tool | Type | Pricing (Dec 2026) | Best For |
|------|------|--------------------|----------|
| [**Browserbase**](https://www.browserbase.com/pricing) | Managed browsers | **Free $0:** 3 concurrent, 1 browser hr, 3 agent runs, 1K search + 1K fetch, 15m/session ($5 model tokens distinct). Dev $20/100 hrs, Startup $99/500 hrs | Production agents |
| [**Steel.dev**](https://steel.dev/pricing) | Browser API | **Launch $0 + $30 one-time credit** (10 concurrent, 15m, no card; $0.10/hr after). Scale $250/mo ($100 credit) | AI-native browser control |
| [**Browser Use**](https://browser-use.com) | Agent library + managed browsers | Open source (MIT); cloud: $1 one-time credit for Google/GitHub/Microsoft signups, no card | AI agents over CDP |
| [**Stagehand**](https://stagehand.dev) | OSS AI browser SDK | Open source (LLM & remote browser billed separately) | Agentic Playwright layer |
| [**Playwright**](https://playwright.dev) | Browser automation | Free OSS (hosting/compute separate) | Cross-browser testing & scraping |
| [**Puppeteer**](https://pptr.dev) | Browser automation | Free OSS (**Chrome & Firefox**) | Browser automation |
| [**Selenium**](https://www.selenium.dev) | Cross-browser | Free OSS | Broad browser support |
| [**Scrapy**](https://scrapy.org) | Web scraping | Free OSS (hosting/network separate) | Data extraction (follow site terms) |

---

## 💾 Cheap Vector DB Hosting

| Provider | Type | Free Tier (Dec 2026) | Paid Pricing | Best For |
|----------|------|----------------------|--------------|----------|
| [**Supabase Vector**](https://supabase.com/pricing) | Postgres + pgvector | 2 active projects (**500 MB DB/project, 1 GB file storage, 5 GB egress**; pauses after 1 wk idle) | Pro $25/mo + usage | Full-stack apps |
| [**Neon**](https://neon.com/pricing) | Serverless Postgres | **1GB/project, up to 100 projects** | Usage-based (CU-hr / storage) | Serverless, branching |
| [**Railway**](https://railway.com/pricing) | Managed Postgres | **$5 one-time 30-day trial + $5/mo recurring** (sleeping services, no card) | Usage-based | Easy deployment |
| [**Qdrant Cloud**](https://qdrant.tech/pricing/) | Vector DB | **0.5 vCPU / 1GB RAM / 4GB disk** (suspended 1 wk idle, deleted 4 wks) | Resource-based | High performance |
| [**Pinecone**](https://www.pinecone.io/pricing/) | Managed vector | Starter free serverless (usage caps) | Builder $20 flat, Standard $50 min, Ent $500 min | Managed vector search |
| [**Weaviate Cloud**](https://weaviate.io/pricing) | Vector DB | **1 free hosted DB/user** | Shared Cloud starts $45/mo | Hybrid search |
| [**LanceDB**](https://lancedb.com) | Embedded / Cloud | Local OSS free; managed cloud separate | Commercial cloud | Multimodal |
| [**PlanetScale**](https://planetscale.com/pricing) | Postgres / Vitess | **No free tier** (Hobby retired Mar 2024) | Postgres from $5/mo, Vitess from $39/mo | Paid scale |

> **Chroma Cloud Removed:** Writes disabled **Dec 7, 2026**; reads disabled **Dec 22, 2026** ([wind-down notice](https://www.trychroma.com/cloud-wind-down)). **Open-source ChromaDB (Apache 2.0)** continues for local/self-managed use.

### Self-Hosted (Free Software, Own Hardware)

| Database | Best For | Notes |
|----------|----------|-------|
| **ChromaDB** | Prototyping | Apache 2.0 local/self-managed |
| **Qdrant** | Production | Rust-based OSS |
| **Milvus** | Enterprise | Zilliz Cloud separate |
| **pgvector** | Postgres apps | Free Postgres extension |
| **LanceDB** | Embedded | No server needed |

---

## 🏛️ Common AI Architecture Patterns

1. **Chatbot:** Next.js + Vercel AI SDK → FastAPI + OpenRouter → Supabase / Upstash Redis.
2. **RAG (Document Q&A):** LlamaIndex / LangChain → Local BGE-M3 or Jina Embeddings → ChromaDB (local) / Qdrant / Pinecone → Claude Sonnet 5.6 / GPT-6.2 Sol.
3. **Agent:** LangGraph / CrewAI / Microsoft Agent Framework *(check AutoGen successor)* → Function calling → Vector DB + state → LangSmith / Arize Phoenix (Elastic License 2.0).
4. **Multi-Model Routing:** Cheap (`GPT-6 Luna` / `Haiku 5.5` / `DeepSeek V4.1 Flash`) → Medium (`Sonnet 5.6` / `GPT-6.2 Sol`) → Hard (`Fable 5.2` / `GPT-6.3 Astra` / `Opus 5.6`).
5. **Realtime Voice:** Deepgram Nova-3 / Whisper → Groq / OpenAI GPT-Live 1.2 / Gemini 4 Live → ElevenLabs / Piper.
6. **Multimodal Pipeline:** Vision model (`GPT-6.2 Sol`, `Claude Sonnet 5.6`, `Gemini Hydrogen`, `Qwen3.8-27B`) → Instructor + Pydantic → Postgres JSONB.
7. **Creative Pipeline:** Prompt LLM → `FLUX 3.1` / `GPT Image 2.6` → Upscaler → `Veo 3.1` / `Runway` / `Kling 4.0`.

---

## 💵 Model Price Comparison (per 1M Tokens)

Verified official standard short-context API prices (December 2026). Sorted by input cost:

| Model | Provider | Input | Output | Cache Read | Notes |
|-------|----------|-------|--------|------------|-------|
| **GPT-6 Luna** | OpenAI | $0.10 | $0.50 | $0.01 | >272K: $0.20 / $0.75 |
| **Claude Haiku 5.5** *(≤100K)* | Anthropic | $0.10 | $0.50 | $0.01 | >100K: $0.50 / $2.50 / $0.05 |
| **DeepSeek V4.1 Flash** *(off-peak)* | DeepSeek | $0.15 | $0.60 | $0.003 | Peak: $0.30 / $1.20 / $0.006 (`deepseek-flash`) |
| **DeepSeek V4 Pro** *(off-peak)* | DeepSeek | $0.66 | $1.98 | $0.022 | Peak: $1.32 / $3.96 / $0.044 (`deepseek-v4-pro`) |
| **GPT-6.1 Terra** | OpenAI | $1.00 | $5.00 | $0.05 | >272K: $2.00 / $7.50 |
| **Gemini Hydrogen** | Google | $1.50 | $7.50 | — | Free-tier eligible (check dashboard) |
| **GPT-6.2 Sol** | OpenAI | $2.00 | $10.00 | $0.10 | >272K: $4.00 / $15.00 |
| **Claude Sonnet 5.6 / 5.5** | Anthropic | $2.00 | $10.00 | $0.10 | Standard API rates |
| **Gemini 4 Neon** | Google | $3.00 | $15.00 | $0.15 | Paid-only API |
| **Gemini 4 Carbon** | Google | $4.00 | $20.00 | $0.20 | Paid-only API |
| **Claude Opus 5.6 / 5.5** | Anthropic | $4.00 | $20.00 | $0.20 | Standard API rates |
| **GPT-6.3 Astra** | OpenAI | $8.00 | $40.00 | $0.40 | >272K: $16.00 / $60.00 |
| **Claude Fable 5.2** | Anthropic | $8.00 | $40.00 | $0.20 | Flagship tier |

> **Check live vendor pages for:** MiniMax **M4 / M3.1 Flash** ([docs](https://platform.minimax.io/docs)), Z.ai **GLM-5.4 / 5.3** ([pricing](https://docs.z.ai/guides/overview/pricing)), Alibaba **Qwen4-Max / Qwen3.8** ([pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)), and Xiaomi **MiMo V2.6** ([docs](https://mimo.mi.com/docs/en-US/price/token-plan)).
> **Fast / Ultrafast / Batch / Flex** rates differ from Standard. Long-context cache prices double on OpenAI >272K tiers.

---

## 🎯 Best Models by Use Case

- **Coding & Software Engineering:** Claude Sonnet 5.6, GPT-6.2 Sol, DeepSeek V4.1 Flash / V4 Pro, Qwen3.8-27B, GLM-5.3 (`:free` on OpenRouter).
- **Complex Reasoning:** Claude Fable 5.2 / Opus 5.6, GPT-6.3 Astra, Gemini 4 Carbon / Neon, DeepSeek V4 Pro.
- **Cheap Bulk Generation:** GPT-6 Luna ($0.10/$0.50), Claude Haiku 5.5 ($0.10/$0.50 ≤100K), DeepSeek V4.1 Flash ($0.15/$0.60 off-peak), Gemini Hydrogen (free-tier eligible).
- **Agents & Tool Use:** Claude Sonnet 5.6, GPT-6.2 Sol, OpenCode Console `-free` models, MiniMax M4 / M3.1 Flash.
- **Vision & Multimodal:** Gemini Hydrogen / Carbon, Claude 5.6, GPT-6.2 Sol, Qwen3.8-27B (native VL, 1M ctx), Nemotron 3.5 Super VL.
- **Audio & Speech:** Whisper Large v3 / Turbo (Groq or local MIT), Deepgram Nova-3 / Flux, AssemblyAI STT-3.7, ElevenLabs v4, Piper (`OHF-Voice/piper1-gpl`).

---

## ⏱️ Rate Limit Comparison

| Provider | RPM | TPM / Cap | Daily | Tier Type |
|----------|-----|-----------|-------|-----------|
| **Groq** *(GPT-OSS 120B/20B, Qwen3.8-27B)* | 10 | 8K TPM | 100 RPD / 200K TPD | Recurring free |
| **Groq** *(Whisper v3 / Turbo)* | 10 | — | 100 RPD / 7,200 audio-sec | Recurring free |
| **Groq** *(Safeguard)* | 3 | 2K TPM | 100 RPD | Recurring free |
| **OpenRouter** (`:free`) | 20 | — | 50 RPD shared (1,000 w/ $10) | Recurring free |
| **Google AI Studio** | Model-specific | Model-specific | Check dashboard | Recurring free (select models) |
| **Cloudflare Workers AI** | Model-specific | 10K neurons/day | 10K neurons/day | Recurring free (standard) |
| **Cerebras** *(Trial)* | 5–300 | Model-specific | **$5 credit / 30 days** | One-time trial |

### Scaling Strategy by Use Case

| App Type | Recommended Stack |
|----------|-------------------|
| **Document QA / Study App** | OpenRouter (`:free`) + Groq + local BGE-M3 / Jina |
| **AI Reel / Short Video App** | Actual video model (**Veo 3.1 / Runway / Kling 4.0**) + Groq Whisper / ElevenLabs / Piper |
| **Low-Latency App** | Groq free tier or DeepSeek V4.1 Flash (paid) + Cloudflare Workers AI |
| **Chatbot** | OpenRouter (`:free`) or Gemini Hydrogen / GPT-6 Luna |
| **Code Review Bot** | DeepSeek V4.1 Flash (cheap) + Claude Sonnet 5.6 (quality) |

---

## ✅ Commercial Use Summary

> ⚠️ **Not legal advice.** Always verify current ToS, model-card licenses, and regional restrictions before commercial deployment.

| Tool / Provider | Commercial Use? | Important Caveats |
|-----------------|-----------------|-------------------|
| **OpenRouter / Groq / Paid APIs** | Per ToS | Check *each* underlying model's license & data-retention policy |
| **Cohere Trial API** | ❌ **No** | Evaluation only — production/commercial prohibited |
| **Recraft Free** | ❌ **No** | Free outputs public & owned by Recraft |
| **Suno Free** | ❌ **No** | Commercial rights require paid plan |
| **ElevenLabs Free** | ❌ **No** | Commercial license requires paid plan |
| **Luma Free / Lite** | ❌ **No** | Personal/non-commercial; Plus+ for commercial |
| **Vercel Hobby** | ❌ **Non-commercial** | Personal/hobby scope only |
| **DeepL Free** | ⚠️ Restricted | No confidential/personal data; content may be used for training |
| **n8n Community** | ⚠️ Source-available | Sustainable Use License (not unrestricted redistribution) |
| **Open WebUI** | ⚠️ Restricted | Branding/attribution license restrictions |
| **Arize Phoenix (self-hosted)** | ⚠️ Restricted | Elastic License 2.0 |
| **Llama Community License** | ⚠️ Attribution | >700M MAU requires separate Meta license |
| **Ollama Local** | ✅ Runner free | Check *each* downloaded model weight's license |

---

## 🧩 RAG Stack Tools

- **Orchestration:** [LlamaIndex](https://github.com/run-llama/llama_index) (LlamaParse: 10K monthly free credits), [LangChain](https://github.com/langchain-ai/langchain), [Haystack](https://github.com/deepset-ai/haystack), [Vercel AI SDK](https://ai-sdk.dev) (all OSS; downstream LLM & cloud fees separate).
- **Vector Databases:** ChromaDB (local Apache 2.0 — *Cloud shut down Dec 2026*), LanceDB (local OSS), Weaviate (1 free DB), Supabase Vector (2 free projects), Pinecone (Starter serverless), Qdrant (0.5 vCPU/1GB RAM/4GB disk free cloud).
- **Evaluation & Observability:** [RAGAS](https://github.com/explodinggradients/ragas) (OSS), [LangSmith](https://www.langchain.com/pricing) (1 seat + 5K base traces/mo), [Arize Phoenix](https://arize.com/docs/phoenix) (Elastic License 2.0 self-hosted).

---

## 🔢 Best Free Embedding APIs

| Embedding | Provider | Dimensions | Free Tier / Status (Dec 2026) |
|-----------|----------|------------|-------------------------------|
| [**Jina Embeddings**](https://jina.ai/pricing/) | Jina AI | v5 omni small/nano (v3 older) | **10M tokens ONE-TIME** shared across Jina APIs (100 RPM / 100K TPM; keyless blocked; 1B pack $50) |
| [**text-embedding-3-small**](https://developers.openai.com/api/docs/models/text-embedding-3-small) | OpenAI | 1536 default | **Paid standard API** (no universal 200K/day free) |
| [**BGE-large-en-v1.5 / BGE-M3**](https://huggingface.co/BAAI/bge-m3) | Local OSS | 1024 | Local weights free (**HF Inference Providers no longer offer free monthly credits**) |
| [**E5-Mistral-7B**](https://huggingface.co/intfloat/e5-mistral-7b-instruct) | Local OSS | 4096 | Local weights (compute-heavy; no guaranteed free API) |
| [**Nomic Embed v1.5**](https://huggingface.co/nomic-ai/nomic-embed-text-v1.5) | Local OSS | 768 (Matryoshka) | Local free; hosted Nomic platform priced separately |
| [**GTE-Large (`en-v1.5`)**](https://huggingface.co/Alibaba-NLP/gte-large-en-v1.5) | Alibaba / Local | 1024 | Local free; Alibaba Cloud quota is Singapore/90-day only |
| [**all-MiniLM-L6-v2**](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) | Local OSS | 384 | Very fast local CPU/GPU |

---

## 🖥️ AI Hosting & GPU Providers

| Provider | Type | Pricing (Dec 2026) |
|----------|------|--------------------|
| [**Modal**](https://modal.com/pricing) | Serverless GPU | **Starter $0 w/ $30/mo credits**; Team $250 w/ $100/mo; overage per sec |
| [**Runpod**](https://www.runpod.io/pricing) | GPU Cloud / Serverless | Per-second by GPU/region (idle/storage extra) |
| [**Vast.ai**](https://docs.vast.ai/guides/instances/pricing) | GPU Marketplace | Variable spot/host pricing; serverless per second |
| [**Lambda**](https://lambda.ai/pricing) | GPU Cloud | Paid — check live regional rates |
| [**Beam.cloud**](https://www.beam.cloud/pricing) | Sandboxes / Serverless | Resource-metered (VM from $0.06/hr; H100 from $4.61/hr) |
| [**Baseten**](https://app.baseten.co/) | Model serving | $30 credits |
| [**Replicate**](https://replicate.com/pricing) | Model hosting | Limited try-for-free, then credit-based |
| **Hugging Face Inference** | Inference Providers | **$0 monthly free credits** (PRO/Team $2/mo compute credit) |

---

## 📊 AI Evaluation Tools

| Tool | Purpose | Free Tier / License |
|------|---------|---------------------|
| [**Promptfoo**](https://www.promptfoo.dev) | Prompt testing & red-teaming | OSS CLI (LLM calls billed separately) |
| [**LangSmith**](https://www.langchain.com/pricing) | Tracing & evals | 1 seat + 5K base traces/month free |
| [**RAGAS**](https://github.com/explodinggradients/ragas) | RAG evaluation | OSS (judge LLM calls separate) |
| [**DeepEval**](https://github.com/confident-ai/deepeval) | LLM unit testing | OSS (Confident AI hosted separate) |
| [**Arize Phoenix**](https://arize.com/docs/phoenix) | Observability | Self-hosted (**Elastic License 2.0**); cloud separate |
| [**Weights & Biases**](https://wandb.ai/site/pricing/) | Experiment tracking | Now part of **CoreWeave**; personal & academic plans available |

---

## 📐 Structured Output Tools

| Tool | Approach | Best For |
|------|----------|----------|
| [**Instructor**](https://github.com/instructor-ai/instructor) | Pydantic validation | Python apps (retries consume tokens) |
| [**Guidance**](https://github.com/guidance-ai/guidance) | Constrained generation | Supported local/provider models |
| [**Outlines**](https://github.com/dottxt-ai/outlines) | Regex / constrained decoding | Structured local inference |
| [**Zod + Vercel AI SDK**](https://ai-sdk.dev) | TypeScript validation | Web apps |
| [**JSONformer**](https://github.com/1rgs/jsonformer) | Structure-aware decoding | Local models |

---

## 🏷️ Legend

| Badge | Meaning |
|-------|---------|
| 🟢 | No credit card required |
| 💳 | Credit card / payment required |
| ⚠️ | Important restriction, license caveat, or conditional access |
| ❌ | Non-commercial or no free tier |
| `[unverified]` / `[verify]` | Withheld pending primary official confirmation |

---

## Contributing

If you spot an error, dead link, or updated quota/model/pricing, please open an issue or pull request with a direct link to the official vendor source.

No affiliation with any vendor. All trademarks belong to their owners. Information is for research; limits and pricing change frequently.

---

## Related Resources

- [mnfst/awesome-free-llm-apis](https://github.com/mnfst/awesome-free-llm-apis) — Free LLM API tiers
- [inmve/free-ai-coding](https://github.com/inmve/free-ai-coding) — Pro-grade AI coding tools comparison
- [Coding with AI](https://coding-with-ai.dev/) — Practical techniques for coding with LLMs
- [nowork-studio/awesome-ai-startups](https://github.com/nowork-studio/awesome-ai-startups) — Curated list of bootstrapped and early-stage AI products

*(Removed `cheahjs/free-llm-api-resources` — returned 404 in Dec 2026 audit. Hardcoded star counts removed.)*

### Research Methodology

Compiled and refreshed from the December 24, 2026 full freshness audit (`Audit/FULL-AUDIT-REPORT.md`), live public model catalog snapshots (`OPENROUTER_LIVE_CATALOG.csv`, `OPENCODE_LIVE_CATALOG.csv`), and direct official vendor pricing/documentation links.

---

## License

MIT © [ShaikhWarsi](https://github.com/ShaikhWarsi)

---

*Last updated: December 27, 2026 (aligned with targeted issue updates & Dec 24 freshness audit) • PRs/issues welcome*
