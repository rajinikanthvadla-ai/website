export type SyllabusSection = {
  title: string;
  items: string[];
  lab?: boolean;
};

export type MasterclassPhase = 1 | 2 | 3;

export type MasterclassModule = {
  module: number;
  phase: MasterclassPhase;
  title: string;
  duration: string;
  summary: string;
  /** Tool and keyword names as job posts write them, so a visitor can match their search. */
  tools: string[];
  /** One line: the thing the student has working at the end of the module. */
  build: string;
  sections: SyllabusSection[];
};

export const MLOPS_PHASES: { phase: MasterclassPhase; label: string; weeks: string; tagline: string }[] = [
  { phase: 1, label: "Platform", weeks: "Weeks 1-4", tagline: "Run it. Linux, Docker, Kubernetes, cloud, data, MLOps basics." },
  { phase: 2, label: "AI systems", weeks: "Weeks 5-14", tagline: "Build it. LLM foundations, inference, RAG, private serving." },
  { phase: 3, label: "Agents and operations", weeks: "Weeks 15-20", tagline: "Trust it. Agents, security, LLMOps, cost, AIOps, FDE." },
];

export const MLOPS_PROGRAM_OVERVIEW =
  "Rajinikanth Vadla is your lead mentor for the whole path. Supportive trainers take selected gap modules and are there for the DevOps and cloud sessions. Alumni from earlier batches may take selected extra concepts. Mentorship is included. You get the platform, MLOps, and a private LLM in a few focused weeks each, then spend most of the time on GenAI and RAG, agent development, evaluation, guardrails, AgentOps, and AIOps. You finish able to apply for MLOps, LLMOps, AI agent, and platform roles.";

export const MLOPS_MASTERCLASS_SYLLABUS: MasterclassModule[] = [
  {
    module: 1,
    phase: 1,
    title: "Platform base",
    duration: "Weeks 1-2",
    summary:
      "Linux, Docker, Kubernetes, Terraform, and CI/CD. Supportive trainers are there for these DevOps and cloud sessions.",
    tools: ["Linux", "nvidia-smi", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "Argo CD", "Prometheus", "Grafana"],
    build: "An app that deploys itself when you push to git",
    sections: [
      {
        title: "Machines and the network",
        items: [
          "Read CPU, memory, disk, and GPU use with top, free, df, and nvidia-smi",
          "SSH, shell basics, and reading logs when a process misbehaves",
          "Follow one HTTP request through DNS and TLS to find where it breaks",
        ],
        lab: true,
      },
      {
        title: "Docker",
        items: [
          "Write a Dockerfile for a simple API",
          "Build, tag, push, and run the same image on any machine",
          "Volumes, networks, and docker compose for local stacks",
        ],
        lab: true,
      },
      {
        title: "Kubernetes",
        items: [
          "Pods, Deployments, Services, and Ingress in plain terms",
          "Deploy an app, expose it, and scale it with kubectl and Helm",
          "ConfigMaps, Secrets, and requesting a GPU for a pod",
        ],
        lab: true,
      },
      {
        title: "Terraform and CI/CD",
        items: [
          "Terraform plan and apply: create cloud resources from code",
          "State, modules, and a repeatable environment",
          "A GitHub Actions pipeline that tests, builds, and ships",
        ],
        lab: true,
      },
      {
        title: "GitOps and monitoring",
        items: [
          "Argo CD deploys what is in git",
          "Prometheus metrics and Grafana dashboards",
          "An alert when the app is unhealthy",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 2,
    phase: 1,
    title: "Cloud, data, and MLOps",
    duration: "Weeks 3-4",
    summary: "Use the AI services on AWS, Azure, and GCP, prepare data, and run a classic ML model in production.",
    tools: ["AWS", "Azure", "GCP", "SageMaker", "Azure ML", "Vertex AI", "Airflow", "MLflow", "FastAPI", "Drift detection"],
    build: "A classic ML model API with a drift alert",
    sections: [
      {
        title: "Cloud for AI",
        items: [
          "Store data and run a training job on one cloud (S3 / Blob / GCS)",
          "SageMaker, Azure ML, or Vertex AI: the same job pattern, different names",
          "IAM basics so the pipeline can run without over-permission",
        ],
        lab: true,
      },
      {
        title: "Data pipelines: ETL and ELT",
        items: [
          "Raw files to a clean training table",
          "Schedule it with Airflow, and fail the job when data is wrong",
          "Simple data quality checks before training starts",
        ],
        lab: true,
      },
      {
        title: "Classic MLOps",
        items: [
          "Track experiments in MLflow so a result can be repeated",
          "Register the model version you will serve",
          "Promote a candidate model with clear stage labels",
        ],
        lab: true,
      },
      {
        title: "Serve and watch a model",
        items: [
          "Serve a model as a FastAPI endpoint",
          "Catch data drift (the inputs changed) and retrain or roll back",
          "Basic latency and error metrics on the model API",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 3,
    phase: 2,
    title: "LLM foundations",
    duration: "Weeks 5-6",
    summary: "How language models work, from tokens and embeddings to fine-tuning.",
    tools: ["LLM", "SLM", "Foundation models", "BPE", "Embeddings", "Transformers", "RoPE", "SFT", "LoRA", "QLoRA", "PEFT"],
    build: "A fine-tuned model compared with the base model on the same questions",
    sections: [
      {
        title: "What an LLM is",
        items: [
          "LLM, small language model (SLM), and foundation model: when each fits",
          "Pick a model size by task and cost",
          "Open vs hosted models: control, privacy, and spend",
        ],
      },
      {
        title: "Tokens and embeddings",
        items: [
          "Tokens, BPE, vocabulary, and token IDs: why cost scales with tokens",
          "Embeddings: dense and sparse vectors, and semantic similarity",
          "Measure similarity with cosine distance on real text",
        ],
        lab: true,
      },
      {
        title: "Transformers",
        items: [
          "Self-attention and multi-head attention, in plain terms",
          "RoPE: how the model knows word order",
          "Encoder, decoder, and decoder-only layouts at a glance",
        ],
      },
      {
        title: "Training and fine-tuning",
        items: [
          "Pretraining, loss, weights, and checkpoints",
          "SFT, then LoRA and QLoRA: teach a model your data on one GPU",
          "PEFT: what you change vs what you freeze",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 4,
    phase: 2,
    title: "Inference, prompts, context, and memory",
    duration: "Weeks 7-8",
    summary: "Run a model, shape its output, and control what it remembers.",
    tools: ["Prefill and decode", "Logits", "Sampling", "KV cache", "System prompts", "Few-shot", "JSON output", "Token budget", "Chat memory"],
    build: "A chat app that remembers the user after a restart",
    sections: [
      {
        title: "Inference",
        items: ["Prefill (reads the prompt) vs decode (writes tokens)", "Logits and sampling: temperature and top-p", "KV cache: why long chats use more memory"],
        lab: true,
      },
      {
        title: "Prompt engineering",
        items: ["System prompts and few-shot examples", "Structured outputs: get clean JSON back"],
        lab: true,
      },
      {
        title: "Context engineering",
        items: ["Plan a token budget for the context window", "Summarise or trim old content without losing facts"],
        lab: true,
      },
      {
        title: "LLM memory",
        items: ["Short-term memory: the recent chat turns", "Long-term memory: facts about the user that survive a restart"],
        lab: true,
      },
    ],
  },
  {
    module: 5,
    phase: 2,
    title: "Retrieval and RAG",
    duration: "Weeks 9-11",
    summary: "Answer from your own documents with sources, then measure how good the answers are.",
    tools: ["RAG", "Vector databases", "FAISS", "Qdrant", "Milvus", "pgvector", "Pinecone", "HNSW", "BM25", "Hybrid search", "Reranking", "RAGAS", "LLM-as-judge", "GraphRAG"],
    build: "A document Q&A app with citations and a passing eval score",
    sections: [
      {
        title: "Vector databases",
        items: ["FAISS, Qdrant, Milvus, pgvector, Pinecone: how to pick one", "Metadata filters and adding new chunks"],
        lab: true,
      },
      {
        title: "Retrieval",
        items: ["HNSW: fast approximate search (ANN) and its speed-vs-recall trade-off", "BM25 keyword search, hybrid search, and reranking"],
        lab: true,
      },
      {
        title: "RAG",
        items: ["Chunking: size and overlap for your documents", "Answers that cite their source and use only retrieved text"],
        lab: true,
      },
      {
        title: "Evaluation",
        items: ["A golden dataset of questions and expected answers", "RAGAS scores and LLM-as-judge (and its bias), wired as a release gate"],
        lab: true,
      },
      {
        title: "Advanced RAG",
        items: ["GraphRAG for questions that need two or three hops", "Agentic RAG, and multimodal RAG for PDFs with tables and images"],
        lab: true,
      },
    ],
  },
  {
    module: 6,
    phase: 2,
    title: "Private LLM serving",
    duration: "Weeks 12-14",
    summary: "Run your own model on your own GPUs, fast and cheap enough to use every day.",
    tools: ["CUDA", "VRAM", "Quantization", "AWQ", "GPTQ", "FlashAttention", "PagedAttention", "vLLM", "SGLang", "TensorRT-LLM", "Tensor parallelism", "LiteLLM", "KServe", "Ray Serve", "Kubernetes"],
    build: "Your own model endpoint on Kubernetes that scales under load",
    sections: [
      {
        title: "GPU architecture",
        items: ["CUDA, tensor cores, and VRAM: why memory decides which model fits", "Why decoding is limited by memory bandwidth"],
        lab: true,
      },
      {
        title: "Quantization",
        items: ["FP16, BF16, INT8, INT4: memory saved vs quality lost", "AWQ or GPTQ for a deployment"],
        lab: true,
      },
      {
        title: "Inference optimization",
        items: ["FlashAttention and PagedAttention: why they save time and memory", "Continuous batching: more users on one GPU"],
        lab: true,
      },
      {
        title: "Inference engines and gateway",
        items: ["vLLM, SGLang, TensorRT-LLM: picking one", "A LiteLLM gateway: routing, fallback, rate limits, and cost per team"],
        lab: true,
      },
      {
        title: "Distributed inference",
        items: ["Tensor, pipeline, and expert parallelism: one model across GPUs", "Run one model on two GPUs and compare"],
        lab: true,
      },
      {
        title: "Serving on Kubernetes",
        items: ["A FastAPI wrapper with auth and rate limits", "KServe on Kubernetes with GPU requests and autoscaling"],
        lab: true,
      },
    ],
  },
  {
    module: 7,
    phase: 3,
    title: "Agent development",
    duration: "Weeks 15-16",
    summary: "Build agents that pick a tool, check the result, and stop.",
    tools: ["Agentic AI", "Function calling", "MCP", "LangGraph", "LangChain", "CrewAI", "Multi-agent", "Human-in-the-loop", "Checkpoints"],
    build: "An incident workflow: two agents and one approval step",
    sections: [
      {
        title: "How an agent works",
        items: [
          "Plan, act with a tool, observe the result, stop",
          "When an agent is the wrong tool",
          "Single-turn tools vs multi-step agent loops",
        ],
      },
      {
        title: "Tools and MCP",
        items: [
          "Function calling with clear schemas",
          "MCP: an MCP server that exposes tools with scoped permissions",
          "Safe tool design: timeouts, retries, and least privilege",
        ],
        lab: true,
      },
      {
        title: "Orchestration",
        items: [
          "LangGraph state, edges, and checkpoints (save progress, resume)",
          "Two agents, and a human approval before any risky step",
          "CrewAI / multi-agent patterns when work should split",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 8,
    phase: 3,
    title: "Security, LLMOps, and AgentOps",
    duration: "Weeks 17-18",
    summary: "Ship agents safely, watch every step, and roll back when quality drops.",
    tools: ["Guardrails", "Prompt injection", "PII", "Audit logs", "Model registry", "CI/CD", "Canary deploy", "OpenTelemetry", "Langfuse", "SLOs", "Tracing", "Token cost"],
    build: "A pipeline that runs evals on each change and deploys only passing builds",
    sections: [
      {
        title: "AI security",
        items: ["Prompt injection and data leaking through tools", "Redact personal data and keep an audit log of every tool call"],
        lab: true,
      },
      {
        title: "LLMOps",
        items: ["Version prompts and models in a registry", "CI eval gate, then a canary deploy with rollback"],
        lab: true,
      },
      {
        title: "Observability and AgentOps",
        items: ["Trace every LLM and tool call (OpenTelemetry, Langfuse)", "Latency and error SLOs, token cost per agent run, and GPU metrics"],
        lab: true,
      },
    ],
  },
  {
    module: 9,
    phase: 3,
    title: "Cost, AIOps, and the FDE capstone",
    duration: "Weeks 19-20",
    summary: "Keep costs honest, let AI help run systems, and finish one customer-style project.",
    tools: ["AI FinOps", "Cost per request", "AIOps", "Alert triage", "Runbooks", "Forward deployed engineer", "Resume", "Portfolio"],
    build: "One customer-style project, deployed, with a design review",
    sections: [
      {
        title: "AI FinOps",
        items: ["Cost per 1,000 requests: hosted model vs self-hosted", "Send easy requests to cheaper models"],
        lab: true,
      },
      {
        title: "AIOps on your platform",
        items: ["Triage an alert and suggest a fix, with human approval", "Write the incident summary and the runbook"],
        lab: true,
      },
      {
        title: "FDE capstone",
        items: ["Turn a customer brief into requirements and an architecture", "Build, deploy, hand over, and present a 30-minute design review"],
        lab: true,
      },
      {
        title: "Get hired",
        items: ["Resume, portfolio, and interview practice for MLOps, LLMOps, agent, and platform roles"],
      },
    ],
  },
];

export const MLOPS_PROGRAM_INCLUDES = [
  { label: "Live classes", value: "January 2027 cohort, Mon-Fri evenings IST" },
  { label: "Training", value: "150+ hours hands-on" },
  { label: "Projects", value: "4 portfolio builds with labs" },
  { label: "Lead mentor", value: "Rajinikanth Vadla · mentorship included" },
  {
    label: "Supportive trainers",
    value: "Selected gap modules, plus DevOps and cloud sessions",
  },
  { label: "Career support", value: "Resume, interviews, and placement help" },
];

export const MLOPS_PREREQUISITES = [
  "Basic programming knowledge (freshers welcome)",
  "Software development concepts",
  "Command line familiarity",
  "Motivation to build production systems",
];

export const MLOPS_TARGET_AUDIENCE = [
  "Software engineers moving to MLOps",
  "DevOps engineers expanding into ML",
  "Data scientists going to production",
  "ML engineers deepening operations skills",
  "IT professionals exploring AI automation",
];

/** Flat topic list for SEO or legacy use */
export function getModuleTopicPreview(mod: MasterclassModule, max = 5): string[] {
  return mod.sections.slice(0, max).map((s) => s.title);
}

/** What 2026 job posts ask for, mapped to the module that teaches it. */
export const MLOPS_JOB_MATCH: { role: string; asks: { ask: string; module: number }[] }[] = [
  {
    role: "MLOps Engineer",
    asks: [
      { ask: "Docker and Kubernetes", module: 1 },
      { ask: "Terraform and CI/CD (GitHub Actions)", module: 1 },
      { ask: "MLflow tracking and model registry", module: 2 },
      { ask: "Model serving as an API", module: 2 },
      { ask: "Drift detection and retraining", module: 2 },
      { ask: "SageMaker, Azure ML, Vertex AI", module: 2 },
      { ask: "Prometheus and Grafana monitoring", module: 1 },
    ],
  },
  {
    role: "AI Platform Engineer",
    asks: [
      { ask: "Kubernetes with GPU workloads", module: 6 },
      { ask: "vLLM / KServe model serving", module: 6 },
      { ask: "LiteLLM gateway: routing and fallback", module: 6 },
      { ask: "GPU memory, KV cache, quantization", module: 6 },
      { ask: "GitOps with Argo CD", module: 1 },
      { ask: "Cost per token and capacity", module: 9 },
      { ask: "Tracing and observability", module: 8 },
    ],
  },
  {
    role: "LLM / GenAI Engineer",
    asks: [
      { ask: "RAG with a vector database", module: 5 },
      { ask: "Hybrid search and reranking", module: 5 },
      { ask: "LoRA fine-tuning", module: 3 },
      { ask: "LLM evaluation with golden sets", module: 5 },
      { ask: "Open-model inference with vLLM", module: 6 },
      { ask: "Python APIs with FastAPI", module: 2 },
    ],
  },
  {
    role: "AI Agent Engineer",
    asks: [
      { ask: "LangGraph stateful agents", module: 7 },
      { ask: "MCP tools with permissions", module: 7 },
      { ask: "Human-in-the-loop approvals", module: 7 },
      { ask: "Evals as a release gate", module: 8 },
      { ask: "Guardrails and prompt injection", module: 8 },
      { ask: "Tracing, token cost, latency", module: 8 },
    ],
  },
];
