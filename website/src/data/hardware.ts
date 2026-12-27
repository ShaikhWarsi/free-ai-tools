import { ToolHardware } from "@/types";

export const hardwareByToolId: Record<string, ToolHardware> = {
  // LLM API Providers
  frontman: {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Runs a local dev server and browser; model inference uses your API provider.",
  },
  openrouter: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; any laptop with a browser or terminal and internet works.",
  },
  groq: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; inference runs on Groq servers.",
  },
  "google-ai-studio": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; any laptop with a browser works.",
  },
  "nvidia-nim": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; inference runs on NVIDIA servers.",
  },
  cerebras: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; inference runs on Cerebras servers.",
  },
  "mistral-platform": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; any laptop with a browser works.",
  },
  "github-models": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; retired service, listed for reference.",
  },
  "cloudflare-workers-ai": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; inference runs on Cloudflare's edge network.",
  },
  ofoxai: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API gateway; any laptop with a browser works.",
  },
  "opencode-zen": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud API; any laptop with a browser or terminal works.",
  },

  // AI-Powered IDEs
  cursor: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Desktop IDE; model inference runs in the cloud, but 8 GB RAM is recommended.",
  },
  trae: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Desktop IDE; models run in the cloud, local app needs 8 GB RAM.",
  },
  windsurf: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Desktop IDE; model inference is cloud-based.",
  },
  qoder: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Desktop IDE; model inference is cloud-based.",
  },
  "void-ide": {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Desktop IDE; multi-agent models run in the cloud.",
  },
  roocode: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "VS Code extension; bring your own API keys, 8 GB RAM recommended.",
  },
  codeium: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "IDE extension; completions run in the cloud.",
  },

  // CLI Coding Tools
  "qwen-code": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Terminal CLI; inference runs through cloud APIs.",
  },
  "rovo-cli": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Terminal CLI; model inference is cloud-based.",
  },
  warp: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Rust-based terminal; AI features use cloud models.",
  },
  "github-copilot-cli": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Terminal CLI; completions and chat use cloud models.",
  },
  jules: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud coding agent; tasks run on Google's servers.",
  },
  "claude-code": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Terminal CLI; models run in the cloud.",
  },
  "amazon-q-developer": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "IDE plugin and CLI; models run through AWS Bedrock.",
  },
  "xiaomi-mimo": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "API subscription for coding clients; inference is cloud-based.",
  },
  "openai-codex-cli": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Terminal CLI; models run in the cloud.",
  },
  opencode: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Go-based terminal CLI; cloud APIs by default, local models need more RAM.",
  },
  forgecode: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Rust-based CLI; inference runs through OpenRouter.",
  },
  goose: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "CLI is light; the desktop app works best with 8 GB RAM.",
  },
  ohmypi: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Terminal CLI with bring-your-own API keys.",
  },
  aider: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Python CLI; inference runs through cloud APIs.",
  },

  // Local Models
  ollama: {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Small 3B-7B models need 8-16 GB RAM; 30B+ models need 32 GB+.",
  },
  "qwen3-plus-local": {
    minTier: "sangat-berat",
    mode: "local",
    requirements: { ramGB: 64, vramGB: 150, storageGB: 300 },
    note: "Full 480B model needs about 150 GB VRAM; use a workstation or GPU server.",
  },
  "llama-3-3": {
    minTier: "sangat-berat",
    mode: "local",
    requirements: { ramGB: 32, vramGB: 24, storageGB: 40 },
    note: "70B model quantized to 4-bit is about 40 GB; 24 GB VRAM or 32 GB RAM minimum.",
  },
  "deepseek-coder-v4": {
    minTier: "sangat-berat",
    mode: "local",
    requirements: { ramGB: 32, vramGB: 24, storageGB: 20 },
    note: "The Lite model is about 18 GB; full model needs even more RAM or VRAM.",
  },
  "gemma-4": {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "2B-4B variants run with 8 GB RAM; 12B needs 16 GB, 27B needs 32 GB+.",
  },
  "lm-studio": {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Desktop app; small 3B-7B models need 8-16 GB RAM.",
  },

  // RAG Stack Tools
  llamaindex: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Lightweight framework; requirements depend on the model and vector DB you connect.",
  },
  langchain: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Lightweight framework; model inference can run in the cloud.",
  },
  chromadb: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Small collections fit in 4 GB RAM; large datasets need more memory.",
  },
  qdrant: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Local or cloud; small collections fit in 4 GB RAM.",
  },
  weaviate: {
    minTier: "ringan",
    mode: "hybrid",
    note: "Free cloud tier works in a browser; self-hosted deployments need 8 GB+ RAM.",
  },
  ragas: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 4 },
    note: "Python evaluation library; LLM metrics call your API provider.",
  },

  // Agent Platforms
  n8n: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2, storageGB: 1 },
    note: "Self-hosted with Node or Docker; light workflows run on 2-4 GB RAM.",
  },
  gumloop: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud no-code builder; any laptop with a browser works.",
  },
  langgraph: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Python/JS framework; model calls run through cloud APIs.",
  },
  autogen: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Framework runs locally; models can run in the cloud.",
  },
  crewai: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Framework runs locally; models can run in the cloud.",
  },

  // Vector Databases
  pinecone: {
    minTier: "ringan",
    mode: "web",
    note: "Managed cloud vector database; any laptop with a browser works.",
  },
  "supabase-vector": {
    minTier: "ringan",
    mode: "web",
    note: "Managed Postgres with pgvector; runs in the cloud.",
  },
  lancedb: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Serverless local or cloud; small datasets fit in 4 GB RAM.",
  },

  // Speech
  "whisper-groq": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud transcription; any laptop with a browser or terminal works.",
  },
  "whisper-local": {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Tiny/base models run on CPU with 8 GB RAM; large-v3 needs a GPU.",
  },
  elevenlabs: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud TTS; any laptop with a browser works.",
  },
  piper: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 2 },
    note: "Fast CPU-only TTS; runs well on older laptops.",
  },

  // Image Models
  flux: {
    minTier: "ringan",
    mode: "hybrid",
    note: "Free via Replicate API from any laptop; local FLUX needs 8-12 GB VRAM.",
  },
  "dalle-3": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud image API; any laptop with a browser works.",
  },
  ideogram: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud image API; any laptop with a browser works.",
  },
  leonardo: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud image API; any laptop with a browser works.",
  },
  diffusionbee: {
    minTier: "tinggi",
    mode: "local",
    requirements: { ramGB: 8, vramGB: 4, storageGB: 10 },
    note: "Stable Diffusion locally; needs Apple Silicon or a GPU with 4 GB+ VRAM.",
  },
  comfyui: {
    minTier: "tinggi",
    mode: "local",
    requirements: { ramGB: 16, vramGB: 8, storageGB: 20 },
    note: "Local workflows need a GPU with 8 GB+ VRAM; larger models need more.",
  },

  // Video APIs
  sora: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud video generation; any laptop with a browser works.",
  },
  "veo-3": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud video generation; any laptop with a browser works.",
  },
  runway: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud video generation; any laptop with a browser works.",
  },
  "luma-dream-machine": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud video generation; any laptop with a browser works.",
  },

  // Hosting & GPU
  modal: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud GPU platform controlled from a browser or CLI.",
  },
  replicate: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud model hosting; any laptop with a browser or terminal works.",
  },
  runpod: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud GPU rental; any laptop with a browser works.",
  },

  // Evaluation
  langsmith: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud tracing and evaluation; any laptop with a browser works.",
  },
  promptfoo: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 4 },
    note: "Node CLI; lightweight for small test suites.",
  },
  deepeval: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 4 },
    note: "Python library; LLM metrics call your API provider.",
  },

  // Embeddings
  "jina-embeddings": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud embedding API; any laptop with a browser works.",
  },
  "openai-embeddings": {
    minTier: "ringan",
    mode: "web",
    note: "Cloud embedding API; any laptop with a browser works.",
  },
  "bge-embeddings": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Small/base models run on CPU with 4 GB RAM; large models benefit from a GPU.",
  },

  // Chat Platforms
  chatgpt: {
    minTier: "ringan",
    mode: "web",
    note: "Browser or mobile app; inference runs in the cloud.",
  },
  "gemini-chat": {
    minTier: "ringan",
    mode: "web",
    note: "Browser or mobile app; inference runs in the cloud.",
  },
  "claude-chat": {
    minTier: "ringan",
    mode: "web",
    note: "Browser or desktop app; inference runs in the cloud.",
  },
  "grok-chat": {
    minTier: "ringan",
    mode: "web",
    note: "Browser or mobile app; inference runs in the cloud.",
  },
  "mistral-chat": {
    minTier: "ringan",
    mode: "web",
    note: "Browser app; inference runs in the cloud.",
  },

  // Browser Automation
  stagehand: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "Browser automation plus Node; 8 GB RAM keeps browser and agent responsive.",
  },
  browserbase: {
    minTier: "ringan",
    mode: "web",
    note: "Managed cloud browsers; any laptop with a browser works.",
  },
  playwright: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 4 },
    note: "Headless browser automation; 4 GB RAM works for small runs, 8 GB is comfortable.",
  },
  photogenerai: {
    minTier: "ringan",
    mode: "web",
    note: "Browser-based AI photo editor; any laptop with a browser works.",
  },

  // Added after upstream sync
  "antigravity-cli": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 2 },
    note: "Official successor to Gemini CLI; the CLI is light and models run in the cloud.",
  },
  graphify: {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Local AST parsing runs without an API key; hosted Free plan works in a browser.",
  },
  "craft-anything": {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 4 },
    note: "Rust desktop/CLI app; separate coding agent or model inference may add requirements.",
  },
  "browser-use": {
    minTier: "ringan",
    mode: "hybrid",
    requirements: { ramGB: 4 },
    note: "Open-source library runs locally; managed cloud browsers work from any laptop.",
  },
  continue: {
    minTier: "menengah",
    mode: "hybrid",
    requirements: { ramGB: 8 },
    note: "VS Code/JetBrains extension; cloud or local models, 8 GB RAM recommended.",
  },
  "open-webui": {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Self-hosted UI paired with Ollama; local models need 8 GB+ RAM depending on size.",
  },
  "off-grid-ai-desktop": {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "On-device text/image/voice; image generation works best with a dedicated GPU.",
  },
  v0: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud UI/app builder; any laptop with a browser works.",
  },
  supabase: {
    minTier: "ringan",
    mode: "hybrid",
    note: "Hosted Postgres and pgvector work in a browser; self-hosting needs 8 GB+ RAM.",
  },
  "figma-ai": {
    minTier: "ringan",
    mode: "web",
    note: "Browser-based design app; AI features run in the cloud.",
  },
  photocraft: {
    minTier: "menengah",
    mode: "local",
    requirements: { ramGB: 8 },
    note: "Local GPU compositor; early alpha, light editing works on 8 GB RAM.",
  },
  vercel: {
    minTier: "ringan",
    mode: "web",
    note: "Cloud hosting platform; any laptop with a browser works.",
  },
  mintlify: {
    minTier: "ringan",
    mode: "web",
    note: "Hosted documentation platform; any laptop with a browser works.",
  },
  grammarly: {
    minTier: "ringan",
    mode: "web",
    note: "Browser writing assistant; inference runs in the cloud.",
  },
  mermaid: {
    minTier: "ringan",
    mode: "local",
    requirements: { ramGB: 2 },
    note: "Text-to-diagram renderer runs locally in a browser or CLI.",
  },
};
