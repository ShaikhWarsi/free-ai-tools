import { Stack } from "@/types";

export const stacks: Stack[] = [
  {
    id: "fully-free",
    name: "Zero-Subscription Dev Stack",
    description: "Complete AI-powered development with $0/month subscriptions. Subject to free-tier quotas, retention terms, and local hardware.",
    useCase: "Students, hobbyists, bootstrapped founders, and anyone avoiding subscriptions",
    cost: "$0/month",
    layers: [
      { name: "IDE", tool: "Grok Build Free / Qoder Free / Devin Desktop Free", toolId: "cursor", reason: "Free starter tiers with autocomplete & limited agent access" },
      { name: "API", tool: "OpenRouter (:free) + Groq", toolId: "openrouter", reason: "50 RPD shared (14 live :free IDs) + 100 RPD/model on Groq free tier" },
      { name: "CLI", tool: "Google Antigravity CLI (agy) / OpenCode Console", toolId: "antigravity-cli", reason: "Variable weekly Free quota (Gemini Helium & Hydrogen); 9 rotating -free Console IDs" },
      { name: "Local Models", tool: "Ollama + Gemma 4 / Qwen3.8-27B", toolId: "ollama", reason: "Offline coding (local hardware required)" },
      { name: "Embeddings", tool: "Jina AI (10M one-time)", toolId: "jina-embeddings", reason: "10M free tokens once shared across Jina APIs (100 RPM / 100K TPM)" },
      { name: "Vector DB", tool: "ChromaDB (local) / LanceDB", toolId: "chromadb", reason: "Apache 2.0 local storage (Chroma Cloud shut down Dec 2026)" },
    ],
    tags: ["free", "no-credit-card", "beginner-friendly", "local"],
    featured: true,
  },
  {
    id: "fastest",
    name: "Low-Latency Stack",
    description: "Fast inference and edge deployment for real-time prototypes and responsive apps.",
    useCase: "Live coding assistants, chatbots, real-time prototypes",
    cost: "$0–20/month",
    layers: [
      { name: "Inference", tool: "Groq / Cerebras ($5 trial)", toolId: "groq", reason: "Groq free tier (10 RPM/100 RPD); Cerebras $5/30-day trial credit" },
      { name: "Agent Gateway", tool: "OpenCode Console (-free IDs)", toolId: "opencode-zen", reason: "9 rotating -free model IDs (requires OpenCode client itself)" },
      { name: "Low-Cost API", tool: "DeepSeek V4.1 Flash", toolId: "deepseek-coder-v4", reason: "Off-peak $0.15/$0.60 per 1M ($0.003 cached)" },
      { name: "Edge Deploy", tool: "Cloudflare Workers AI", toolId: "cloudflare-workers-ai", reason: "10K neurons/day standard free allocation" },
    ],
    tags: ["fast", "low-latency", "real-time", "edge"],
    featured: true,
  },
  {
    id: "cheapest-pro",
    name: "Low-Budget Pro Stack",
    description: "Pick ONE low-cost IDE or CLI subscription plus an optional one-time deposit — don't stack every paid plan expecting <$10/mo.",
    useCase: "Freelancers, indie developers, small teams minimizing monthly bills",
    cost: "$3–16/month",
    layers: [
      { name: "IDE (Option A)", tool: "Trae Lite / Pro", toolId: "trae", reason: "$3/mo (Lite) or $10/mo (Pro) with 14-day Pro trial" },
      { name: "CLI (Option A)", tool: "OpenCode Go", toolId: "opencode", reason: "$10/mo (model-specific monthly allowances)" },
      { name: "CLI (Option B)", tool: "Xiaomi MiMo Lite", toolId: "xiaomi-mimo", reason: "$6/mo (4.1B weighted credits, V2.6 models)" },
      { name: "API Boost", tool: "OpenRouter ($10 one-time)", toolId: "openrouter", reason: "Unlocks 1,000 RPD on :free models (operationally $9 after fees)" },
      { name: "Free CLI", tool: "Google Antigravity CLI (agy)", toolId: "antigravity-cli", reason: "Variable weekly Free quota (Gemini Helium & Hydrogen)" },
      { name: "Fallback", tool: "Ollama", toolId: "ollama", reason: "Free local runner when cloud quotas run out" },
    ],
    tags: ["cheap", "budget-friendly", "value"],
    featured: true,
  },
  {
    id: "local-privacy",
    name: "Local Privacy Stack",
    description: "100% offline AI development. Reduces external API exposure; compliance (e.g. HIPAA/GDPR) requires independent validation.",
    useCase: "Sensitive codebases, private prototypes, offline workflows",
    cost: "$0/month (hardware & electricity extra)",
    layers: [
      { name: "Models", tool: "Ollama + Gemma 4 / Qwen3.8-27B", toolId: "ollama", reason: "Verify license & VRAM per model card" },
      { name: "IDE", tool: "Continue + VS Code", toolId: "continue", reason: "OSS BYOK editor assistant with local Ollama support" },
      { name: "CLI", tool: "Aider + local Ollama", toolId: "aider", reason: "Git-integrated offline CLI" },
      { name: "Chat UI", tool: "Open WebUI", toolId: "open-webui", reason: "Self-hosted UI (Open WebUI branding license; disable external services)" },
      { name: "Vector DB", tool: "ChromaDB / LanceDB", toolId: "chromadb", reason: "Local Apache 2.0 / OSS embeddings storage" },
      { name: "Speech", tool: "Whisper (local, MIT)", toolId: "whisper-local", reason: "Offline transcription on local hardware" },
    ],
    tags: ["privacy", "offline", "local", "self-hosted"],
    featured: true,
  },
  {
    id: "agentic",
    name: "Autonomous Agent Stack",
    description: "Build automated AI workflows with tool use, memory, and tracing.",
    useCase: "Automated code review, documentation updates, testing pipelines, research agents",
    cost: "$0–37+/month",
    layers: [
      { name: "Orchestration", tool: "n8n (self-hosted) / Gumloop", toolId: "n8n", reason: "n8n Sustainable Use License; Gumloop 5,000 credits/mo free" },
      { name: "Reasoning / API", tool: "DeepSeek V4.1 Flash / V4 Pro", toolId: "deepseek-coder-v4", reason: "Off-peak $0.15/$0.60 (Flash) or $0.66/$1.98 (Pro)" },
      { name: "Execution", tool: "Qwen3.8-27B / OpenCode", toolId: "qwen3-plus-local", reason: "Native VL, 1M context (check local VRAM or API pricing)" },
      { name: "Memory", tool: "ChromaDB (local) / Supabase Vector", toolId: "supabase-vector", reason: "Local Apache 2.0 or 2 free Supabase projects" },
      { name: "Embeddings", tool: "Jina AI (10M one-time)", toolId: "jina-embeddings", reason: "10M free tokens once shared across Jina APIs" },
      { name: "Monitoring", tool: "LangSmith", toolId: "langsmith", reason: "1 free seat + 5K base traces/month" },
    ],
    tags: ["agents", "automation", "workflows", "self-hosted"],
    featured: true,
  },
  {
    id: "rag",
    name: "Knowledge Base Stack",
    description: "Production-ready document Q&A system. Upload documents, ask questions, get cited answers.",
    useCase: "Internal wikis, document analysis, customer support, research assistants",
    cost: "$0–50/month",
    layers: [
      { name: "Framework", tool: "LlamaIndex / LangChain", toolId: "llamaindex", reason: "OSS RAG orchestration (LlamaParse 10K monthly free credits)" },
      { name: "Vector DB", tool: "ChromaDB / Weaviate / Supabase", toolId: "chromadb", reason: "Local Apache 2.0 or Weaviate (1 free DB)" },
      { name: "Embeddings", tool: "BGE-M3 / BGE-large-en-v1.5 (local)", toolId: "bge-embeddings", reason: "Free local weights (no free HF Inference credits)" },
      { name: "LLM", tool: "Claude Sonnet 5.6 / GPT-6.2 Sol", toolId: "claude-chat", reason: "Strong instruction following ($2/$10 standard API)" },
      { name: "UI", tool: "Open WebUI", toolId: "open-webui", reason: "Self-hosted chat interface with document upload" },
      { name: "Eval", tool: "RAGAS", toolId: "ragas", reason: "OSS retrieval evaluation (judge LLM calls separate)" },
    ],
    tags: ["rag", "documents", "knowledge-base", "qa", "production"],
    featured: true,
  },
  {
    id: "startup-mvp",
    name: "Startup MVP Stack",
    description: "Ship fast with AI-assisted full-stack development. Check Hobby/free commercial-use terms before launching paid SaaS.",
    useCase: "Startup founders, indie hackers, rapid prototyping",
    cost: "$8–50+/month",
    layers: [
      { name: "UI Builder", tool: "v0 (v0.app)", toolId: "v0", reason: "Generate React components; Free 7 msgs/day, Plus $30/user" },
      { name: "Backend", tool: "Supabase", toolId: "supabase", reason: "2 free projects (500 MB DB/proj, 1 GB storage, 5 GB egress); Pro $25/mo" },
      { name: "IDE", tool: "Grok Build (formerly Cursor)", toolId: "cursor", reason: "Free $0, Plus $8, Premium $30 (3rd-party models billed separately)" },
      { name: "Design", tool: "Figma AI", toolId: "figma-ai", reason: "UI mockups and Make credits (plan-dependent)" },
      { name: "Copy", tool: "Claude", toolId: "claude-chat", reason: "Docs, copy, and code (Pro $20/mo)" },
      { name: "Deploy", tool: "Vercel Hosting", toolId: "vercel", reason: "Hobby is non-commercial/personal only; use Pro for SaaS" },
    ],
    tags: ["startup", "mvp", "full-stack", "ship-fast"],
    featured: false,
  },
  {
    id: "documentation",
    name: "Docs & Content Stack",
    description: "AI-powered technical writing and documentation workflow.",
    useCase: "Developer advocates, tech writers, open source maintainers, product teams",
    cost: "$0–20+/month",
    layers: [
      { name: "Docs Platform", tool: "Mintlify", toolId: "mintlify", reason: "Hosted docs & AI search (check free/OSS eligibility)" },
      { name: "Editing", tool: "Grammarly", toolId: "grammarly", reason: "100 AI prompts on standalone Free (Superhuman suite separate)" },
      { name: "Examples", tool: "Claude", toolId: "claude-chat", reason: "Generate code examples and tutorials" },
      { name: "Diagrams", tool: "Mermaid", toolId: "mermaid", reason: "Free OSS text-to-diagram renderer (hosted AI separate)" },
    ],
    tags: ["documentation", "technical-writing", "dx"],
    featured: false,
  },
];

export function getStackById(id: string): Stack | undefined {
  // Handle aliases for common stack names
  const aliases: Record<string, string> = {
    "cheapest": "cheapest-pro",
    "local-first": "local-privacy",
    "agent-stack": "agentic",
    "rag-stack": "rag",
    "free": "fully-free",
    "fast": "fastest",
    "privacy": "local-privacy",
    "startup": "startup-mvp",
    "docs": "documentation",
    "mvp": "startup-mvp",
  };
  const normalizedId = aliases[id] || id;
  return stacks.find((s) => s.id === normalizedId);
}

export function getFeaturedStacks(): Stack[] {
  return stacks.filter((s) => s.featured);
}
