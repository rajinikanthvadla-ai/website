export type SyllabusSection = {
  title: string;
  items: string[];
  lab?: boolean;
};

export type MasterclassPhase = 1 | 2 | 3 | 4;

export type MasterclassModule = {
  module: number;
  phase: MasterclassPhase;
  title: string;
  duration: string;
  /** Outcome first: what the student can do after this module, in one or two plain sentences. */
  summary: string;
  /** Tool and keyword names as job posts write them. Only tools that have a lesson or lab. */
  tools: string[];
  /** One line: the thing the student has working at the end of the module. */
  build: string;
  /** Managed cloud AI services taught in this module, by cloud. Names checked Dec 2026. */
  cloud?: { aws: string[]; azure: string[]; gcp: string[] };
  sections: SyllabusSection[];
};

export type CloudServiceRow = { job: string; aws: string; azure: string; gcp: string };

/**
 * Same job, three clouds. Names checked Dec 2026: Azure AI Foundry is now Microsoft Foundry;
 * Google delivers Vertex AI through Gemini Enterprise Agent Platform (Apr 2026), Vertex names still used in docs and job posts.
 */
export const CLOUD_AI_SERVICE_MAP: CloudServiceRow[] = [
  { job: "Train and tune ML models", aws: "SageMaker AI training", azure: "Azure Machine Learning", gcp: "Vertex AI training" },
  { job: "ML pipelines", aws: "SageMaker Pipelines", azure: "Azure ML pipelines", gcp: "Vertex AI Pipelines" },
  { job: "Model registry", aws: "SageMaker Model Registry", azure: "Azure ML model registry", gcp: "Vertex AI Model Registry" },
  { job: "Model monitoring and drift", aws: "SageMaker Model Monitor", azure: "Azure ML model monitoring", gcp: "Vertex AI Model Monitoring" },
  { job: "Hosted foundation models", aws: "Amazon Bedrock (Claude, Llama, Nova)", azure: "Microsoft Foundry Models (Azure OpenAI)", gcp: "Model Garden (Gemini, Gemma, Claude)" },
  { job: "RAG over your documents", aws: "Bedrock Knowledge Bases", azure: "Azure AI Search", gcp: "Vertex AI RAG Engine" },
  { job: "Vector search", aws: "S3 Vectors, OpenSearch Serverless", azure: "Azure AI Search vectors", gcp: "Vertex AI Vector Search" },
  { job: "Deploy and run agents", aws: "Bedrock AgentCore Runtime", azure: "Foundry Agent Service", gcp: "Agent Runtime + ADK" },
  { job: "Agent tools and memory", aws: "AgentCore Gateway, Memory", azure: "Foundry Agent Service tools, MCP", gcp: "Agent Gateway, Memory Bank" },
  { job: "Guardrails and safety", aws: "Bedrock Guardrails", azure: "Azure AI Content Safety", gcp: "Model Armor" },
  { job: "Agent identity and access", aws: "AgentCore Identity, IAM", azure: "Microsoft Entra ID", gcp: "Agent Identity, IAM" },
  { job: "Evals and tracing", aws: "AgentCore Evaluations, Observability", azure: "Foundry evaluations and tracing", gcp: "Agent evaluation, Observability" },
  { job: "GPUs on Kubernetes", aws: "EKS + GPU / Inferentia", azure: "AKS + GPU", gcp: "GKE + GPU / TPU" },
];

export const MLOPS_PHASES: { phase: MasterclassPhase; label: string; weeks: string; tagline: string }[] = [
  { phase: 1, label: "DevOps and cloud AI", weeks: "Weeks 1-3", tagline: "Kubernetes, Terraform, CI/CD, and the AI services on AWS, Azure and Google Cloud." },
  { phase: 2, label: "MLOps", weeks: "Weeks 4-5", tagline: "A model that retrains, gets promoted only if it is better, and rolls back on drift." },
  { phase: 3, label: "LLMOps", weeks: "Weeks 6-12", tagline: "LLM basics, RAG with evals, and your own private LLM on GPUs." },
  { phase: 4, label: "AgentOps and AIOps", weeks: "Weeks 13-20", tagline: "Agents with MCP, LLMOps in production, security, AIOps, capstone and interview prep." },
];

export const MLOPS_PROGRAM_OVERVIEW =
  "Rajinikanth Vadla is your lead mentor for the whole path. Supportive trainers take selected gap modules and are there for the DevOps and cloud sessions. Mentorship is included. The syllabus was checked against 21 real 2026 job posts for MLOps, LLMOps and AI platform roles in India, the US, the UK and Singapore, and every module maps to skills those posts ask for. You learn the platform and MLOps in five focused weeks, then spend most of the course on LLM systems, RAG, private model serving, agents, evaluation, security and AIOps. You finish with a working build in every module, 4 portfolio capstones, and interview practice for MLOps, LLMOps, AI platform and AI agent roles.";

export const MLOPS_MASTERCLASS_SYLLABUS: MasterclassModule[] = [
  {
    module: 1,
    phase: 1,
    title: "Platform base: Linux, Docker, Kubernetes, Terraform, CI/CD",
    duration: "Weeks 1-2",
    summary:
      "You can package any app in Docker, run it on Kubernetes, create its cloud setup with Terraform, and ship it from git with a pipeline. DevOps engineers can move through this faster.",
    tools: ["Linux", "nvidia-smi", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "Argo CD", "Prometheus", "Grafana", "Claude Code", "Cursor"],
    build: "An app that tests, builds and deploys itself to Kubernetes when you push to git",
    cloud: { aws: ["Amazon EKS", "Amazon ECR", "CloudWatch"], azure: ["AKS", "Azure Container Registry", "Azure Monitor"], gcp: ["GKE", "Artifact Registry", "Cloud Monitoring"] },
    sections: [
      {
        title: "Machines and the network",
        items: [
          "Read CPU, memory, disk and GPU use with top, free, df and nvidia-smi",
          "SSH, shell basics, and reading logs when a process misbehaves",
          "Follow one HTTP request through DNS and TLS to find where it breaks",
        ],
        lab: true,
      },
      {
        title: "Docker",
        items: [
          "Write a Dockerfile for a Python API",
          "Build, tag, push and run the same image anywhere",
          "Volumes, networks and docker compose for local stacks",
        ],
        lab: true,
      },
      {
        title: "Kubernetes",
        items: [
          "Pods, Deployments, Services and Ingress in plain terms",
          "Deploy, expose and scale an app with kubectl and Helm",
          "ConfigMaps, Secrets, resource limits, and requesting a GPU",
        ],
        lab: true,
      },
      {
        title: "Terraform, CI/CD and GitOps",
        items: [
          "Terraform plan and apply, state and modules",
          "A GitHub Actions pipeline that tests, builds and ships",
          "Argo CD deploys what is in git; Prometheus and Grafana show when it is unhealthy",
        ],
        lab: true,
      },
      {
        title: "AI coding tools, used safely",
        items: [
          "Claude Code and Cursor for infra and pipeline code",
          "Review every change, run tests, never run a suggested command blindly",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 2,
    phase: 1,
    title: "Cloud AI services: AWS, Azure and Google Cloud",
    duration: "Week 3",
    summary:
      "You know the AI services on all three big clouds and when to use each: SageMaker and Bedrock on AWS, Azure Machine Learning and Microsoft Foundry on Azure, and Vertex AI on Google Cloud. You go deep on AWS in the labs, and every later module shows the matching Azure and Google service, so you can work in any company.",
    tools: ["AWS", "SageMaker AI", "Amazon Bedrock", "IAM", "Azure Machine Learning", "Microsoft Foundry", "Azure OpenAI", "Vertex AI", "Gemini Enterprise Agent Platform", "Model Garden"],
    build: "A training job on SageMaker and one chat API that can switch between Bedrock, Azure OpenAI and Gemini",
    cloud: { aws: ["SageMaker AI", "Amazon Bedrock", "IAM", "S3"], azure: ["Azure Machine Learning", "Microsoft Foundry", "Azure OpenAI"], gcp: ["Vertex AI", "Gemini Enterprise Agent Platform", "Model Garden"] },
    sections: [
      {
        title: "AWS for AI (hands-on)",
        items: [
          "S3 for data and models, IAM roles with only the access a job needs",
          "Run a training job on SageMaker AI",
          "Call Claude, Llama and Amazon Nova through Amazon Bedrock",
        ],
        lab: true,
      },
      {
        title: "Azure for AI",
        items: [
          "Azure Machine Learning workspace: data, compute and jobs",
          "Microsoft Foundry (formerly Azure AI Foundry): models, agents and evaluations in one place",
          "Azure OpenAI models through Foundry",
        ],
        lab: true,
      },
      {
        title: "Google Cloud for AI",
        items: [
          "Vertex AI, now delivered as Gemini Enterprise Agent Platform: what changed and what did not",
          "Model Garden: Gemini, Gemma and partner models",
        ],
        lab: true,
      },
      {
        title: "Pick the right service",
        items: [
          "Managed service vs your own Kubernetes: cost, privacy, lock-in",
          "Private networking and secrets for AI services (no keys in code)",
        ],
      },
    ],
  },
  {
    module: 3,
    phase: 2,
    title: "MLOps: only what jobs ask for",
    duration: "Weeks 4-5",
    summary:
      "You can take a model from a notebook to production and keep it healthy: versioned data, a scheduled pipeline, tracked experiments, a registry, serving, automatic retraining, and rollback when quality drops. One tool per skill, the ones MLOps job posts name most.",
    tools: ["MLOps", "SageMaker Pipelines", "DVC", "Data validation", "Databricks", "PySpark", "Feature store", "Feast", "Airflow", "Kubeflow Pipelines", "MLflow", "Model registry", "FastAPI", "Batch inference", "Champion-challenger", "Canary", "Evidently", "Drift detection"],
    build: "A model that retrains on new data, goes live only if it beats the current one, and rolls back on drift",
    cloud: { aws: ["SageMaker Pipelines", "SageMaker Model Registry", "SageMaker Model Monitor"], azure: ["Azure ML pipelines", "Azure ML registry", "Managed online endpoints"], gcp: ["Vertex AI Pipelines", "Vertex AI Model Registry", "Vertex AI Model Monitoring"] },
    sections: [
      {
        title: "Data you can trust",
        items: [
          "Version datasets with DVC so any result can be repeated",
          "Validate data before training and fail the pipeline when it is wrong",
          "A short PySpark feature job on Databricks",
        ],
        lab: true,
      },
      {
        title: "Features and pipelines",
        items: [
          "Feature store in plain terms, with one Feast lab",
          "An Airflow training pipeline (Kubeflow Pipelines and Argo Workflows shown as alternatives)",
        ],
        lab: true,
      },
      {
        title: "Experiments and model registry",
        items: ["Track runs and metrics in MLflow", "Register model versions and promote them by stage", "Run the same pipeline on SageMaker Pipelines with SageMaker Model Registry"],
        lab: true,
      },
      {
        title: "Serving",
        items: ["Batch vs real-time inference: when to use each", "Serve a model with FastAPI in a container on Kubernetes"],
        lab: true,
      },
      {
        title: "CI/CD and continuous training",
        items: [
          "Retrain when new data lands",
          "A promotion gate: the new model must beat the current one (champion-challenger)",
          "Canary release and one-command rollback",
        ],
        lab: true,
      },
      {
        title: "Monitoring",
        items: ["Catch data and prediction drift with Evidently", "Latency and error alerts in Grafana that trigger retrain or rollback"],
        lab: true,
      },
    ],
  },
  {
    module: 4,
    phase: 3,
    title: "LLM foundations, prompts, context and memory",
    duration: "Weeks 6-7",
    summary:
      "You understand how LLMs work well enough to pick the right model, control its cost, and get reliable output: tokens, embeddings, inference, prompts, structured JSON, context budgets and memory.",
    tools: ["LLM", "SLM", "Open vs hosted models", "Tokens", "Embeddings", "Prefill and decode", "KV cache", "Sampling", "Prompt engineering", "Structured output", "Context engineering", "LLM memory"],
    build: "A chat app that returns clean JSON, stays inside a token budget, and remembers the user after a restart",
    cloud: { aws: ["Amazon Bedrock", "Claude, Llama, Nova on Bedrock"], azure: ["Foundry Models", "Azure OpenAI (GPT models)"], gcp: ["Model Garden", "Gemini, Gemma"] },
    sections: [
      {
        title: "Choosing a model",
        items: [
          "LLM, small language model and foundation model: when each fits",
          "Open vs hosted: control, privacy and spend",
          "How a transformer works, in one plain-English hour (enough for interviews)",
        ],
      },
      {
        title: "Tokens and embeddings",
        items: ["Tokens and why cost scales with them", "Embeddings and semantic similarity on real text"],
        lab: true,
      },
      {
        title: "Inference",
        items: ["Prefill vs decode, temperature and top-p", "KV cache: why long chats use more memory"],
        lab: true,
      },
      {
        title: "Prompts and structured output",
        items: ["System prompts and few-shot examples", "Get clean, validated JSON back every time"],
        lab: true,
      },
      {
        title: "Context and memory",
        items: ["Plan a token budget; trim or summarise without losing facts", "Short-term chat memory and long-term user memory"],
        lab: true,
      },
    ],
  },
  {
    module: 5,
    phase: 3,
    title: "RAG: answer from your own documents, with evals",
    duration: "Weeks 8-10",
    summary:
      "You can build a document Q&A system that answers with sources, and prove it is good with numbers: a golden test set, RAGAS scores and LLM-as-judge, wired in as a release gate.",
    tools: ["RAG", "Vector databases", "pgvector", "Qdrant", "FAISS", "Chunking", "Hybrid search", "BM25", "Reranking", "RAGAS", "LLM-as-judge", "Bedrock Knowledge Bases", "Azure AI Search", "Vertex AI RAG Engine"],
    build: "A document Q&A app with citations and a passing eval score",
    cloud: { aws: ["Bedrock Knowledge Bases", "S3 Vectors", "OpenSearch Serverless"], azure: ["Azure AI Search"], gcp: ["Vertex AI RAG Engine", "Vertex AI Vector Search"] },
    sections: [
      {
        title: "Vector databases",
        items: ["pgvector, Qdrant, FAISS: how to pick one", "Metadata filters and adding new documents"],
        lab: true,
      },
      {
        title: "Retrieval",
        items: ["Fast approximate search and its speed-vs-recall trade-off", "Keyword (BM25) + vector hybrid search, then reranking"],
        lab: true,
      },
      {
        title: "RAG",
        items: ["Chunk size and overlap for your documents", "Answers that cite sources and use only retrieved text"],
        lab: true,
      },
      {
        title: "Evaluation",
        items: ["A golden set of questions and expected answers", "RAGAS and LLM-as-judge (and its bias) as a release gate"],
        lab: true,
      },
      {
        title: "Managed RAG on the cloud",
        items: ["Build the same app on Bedrock Knowledge Bases with S3 Vectors", "Compare with Azure AI Search and Vertex AI RAG Engine: when managed RAG is enough"],
        lab: true,
      },
      {
        title: "Optional: advanced RAG",
        items: ["GraphRAG, agentic RAG and PDFs with tables, in one short lesson"],
      },
    ],
  },
  {
    module: 6,
    phase: 3,
    title: "Run your own LLM: GPUs, vLLM, KServe and fine-tuning",
    duration: "Weeks 11-12",
    summary:
      "You can host an open model on your own GPUs, size the hardware, make it fast and cheap, put a gateway in front of it, and serve your own fine-tuned version. This is the skill that separates AI platform engineers from app builders.",
    tools: ["GPU", "VRAM", "Quantization", "AWQ", "GPTQ", "vLLM", "Continuous batching", "KServe", "Kubernetes", "LiteLLM", "LoRA", "QLoRA"],
    build: "Your own model endpoint on Kubernetes that autoscales under load, with a LoRA fine-tune served beside it",
    cloud: { aws: ["SageMaker AI endpoints", "EKS GPU nodes", "Inferentia"], azure: ["Azure ML managed endpoints", "AKS GPU nodes"], gcp: ["GKE GPU / TPU", "Model Garden deploy"] },
    sections: [
      {
        title: "GPU sizing",
        items: ["VRAM decides which model fits; estimate it before you buy", "Why decoding is limited by memory bandwidth"],
        lab: true,
      },
      {
        title: "Quantization and speed",
        items: ["FP16, INT8, INT4: memory saved vs quality lost (AWQ / GPTQ)", "Continuous batching and PagedAttention: more users per GPU"],
        lab: true,
      },
      {
        title: "Serving with vLLM and KServe",
        items: ["Serve a model with vLLM", "KServe on Kubernetes with GPU requests and autoscaling", "SGLang and TensorRT-LLM compared on one slide; multi-GPU serving shown as a demo"],
        lab: true,
      },
      {
        title: "LLM gateway",
        items: ["LiteLLM: routing, fallback to a hosted model, rate limits and cost per team"],
        lab: true,
      },
      {
        title: "Fine-tuning",
        items: ["LoRA / QLoRA on one GPU, compared with the base model", "Serve the adapter on vLLM"],
        lab: true,
      },
    ],
  },
  {
    module: 7,
    phase: 4,
    title: "Build AI agents with tools and MCP",
    duration: "Weeks 13-14",
    summary:
      "You can build agents that pick a tool, check the result, ask a human before risky steps, and stop. You can expose company tools to agents safely with MCP.",
    tools: ["Agentic AI", "Function calling", "MCP", "LangGraph", "CrewAI", "Multi-agent", "Human-in-the-loop", "Checkpoints", "Bedrock AgentCore", "Foundry Agent Service", "Google ADK"],
    build: "An incident workflow: two agents, MCP tools with scoped permissions, and one human approval step",
    cloud: { aws: ["Bedrock AgentCore Runtime", "AgentCore Gateway", "AgentCore Memory", "Strands Agents"], azure: ["Foundry Agent Service", "Microsoft Agent Framework"], gcp: ["Agent Development Kit (ADK)", "Agent Runtime", "Memory Bank"] },
    sections: [
      {
        title: "How an agent works",
        items: ["Plan, act with a tool, observe, stop", "When an agent is the wrong tool"],
      },
      {
        title: "Tools and MCP",
        items: [
          "Function calling with clear schemas",
          "Build an MCP server that exposes tools with scoped permissions",
          "Timeouts, retry limits and least privilege for every tool",
        ],
        lab: true,
      },
      {
        title: "Orchestration",
        items: [
          "LangGraph state, edges and checkpoints (save progress, resume)",
          "Two agents and a human approval before any risky step",
          "CrewAI compared with LangGraph",
        ],
        lab: true,
      },
      {
        title: "Run agents on the cloud",
        items: [
          "Deploy your agent to Amazon Bedrock AgentCore Runtime, with AgentCore Gateway for tools and AgentCore Memory",
          "The same pattern on Microsoft Foundry Agent Service and Google Agent Runtime with ADK",
        ],
        lab: true,
      },
    ],
  },
  {
    module: 8,
    phase: 4,
    title: "LLMOps and AgentOps: ship, watch, roll back",
    duration: "Weeks 15-16",
    summary:
      "You can run LLM apps and agents in production like any serious service: versioned prompts and models, an eval gate on every change, canary releases, full tracing, SLOs, cost per run, and a calm incident process.",
    tools: ["LLMOps", "AgentOps", "Prompt registry", "Model registry", "CI eval gate", "Canary deploy", "OpenTelemetry", "Langfuse", "Tracing", "SLOs", "Token cost", "Incident response", "Runbooks"],
    build: "A pipeline that runs evals on each change, deploys only passing builds, and lets you trace any bad answer to its cause",
    cloud: { aws: ["AgentCore Observability", "AgentCore Evaluations", "Bedrock Evaluations", "CloudWatch"], azure: ["Foundry evaluations", "Foundry tracing", "Application Insights"], gcp: ["Agent evaluation", "Agent observability", "Cloud Trace"] },
    sections: [
      {
        title: "Release safely",
        items: ["Version prompts and models in a registry", "CI eval gate, canary deploy and rollback"],
        lab: true,
      },
      {
        title: "Observability",
        items: ["Trace every LLM and tool call (OpenTelemetry, Langfuse)", "Cloud views of the same traces: AgentCore Observability, Foundry tracing, Agent Platform observability", "Latency and error SLOs, token cost per run, GPU metrics"],
        lab: true,
      },
      {
        title: "Incidents",
        items: ["An incident drill: find the root cause from traces", "Write the fix, the postmortem and the runbook"],
        lab: true,
      },
    ],
  },
  {
    module: 9,
    phase: 4,
    title: "AI security, guardrails and compliance",
    duration: "Week 17",
    summary:
      "You can stop the attacks and leaks that block AI projects in banks, healthcare and government: prompt injection, data leaking through tools, and personal data in logs. You know what HIPAA, India's DPDP Act and the EU AI Act mean for your design.",
    tools: ["AI security", "Prompt injection", "Guardrails", "PII redaction", "RBAC", "Audit logs", "HIPAA", "DPDP", "EU AI Act", "VPC", "Air-gapped deployment"],
    build: "A hardened agent that blocks an injection attack, redacts personal data, and logs every tool call",
    cloud: { aws: ["Bedrock Guardrails", "AgentCore Identity", "AgentCore Policy", "KMS"], azure: ["Azure AI Content Safety", "Microsoft Entra ID", "Key Vault"], gcp: ["Model Armor", "Agent Identity", "Agent Gateway", "Cloud KMS"] },
    sections: [
      {
        title: "Attacks and defences",
        items: ["Prompt injection and data leaks through tools", "Input and output guardrails with Bedrock Guardrails (Azure AI Content Safety, Google Model Armor compared)"],
        lab: true,
      },
      {
        title: "Access and audit",
        items: ["Role-based access for tools and data", "Redact personal data; an audit log of every tool call"],
        lab: true,
      },
      {
        title: "Regulated deployment",
        items: ["HIPAA, DPDP, BFSI rules and EU AI Act basics in plain terms", "Private VPC and air-gapped setups when data cannot leave"],
      },
    ],
  },
  {
    module: 10,
    phase: 4,
    title: "AIOps and AI cost control",
    duration: "Week 18",
    summary:
      "You can use AI to help run systems: spot anomalies in platform metrics, group noisy alerts, and let an agent suggest fixes with a human approving. You can show the cost of every request and cut it.",
    tools: ["AIOps", "Anomaly detection", "Alert correlation", "Runbooks", "AI FinOps", "Cost per request", "Model routing", "Caching"],
    build: "An AIOps assistant that detects an anomaly, groups the alerts, and proposes a fix for a human to approve",
    cloud: { aws: ["CloudWatch anomaly detection", "Cost Explorer", "Bedrock prompt caching"], azure: ["Azure Monitor", "Cost Management"], gcp: ["Cloud Monitoring", "Gemini Cloud Assist", "Cloud Billing reports"] },
    sections: [
      {
        title: "AIOps",
        items: ["Anomaly detection on platform metrics", "Group related alerts into one incident", "Agent triage with human approval, then the incident summary"],
        lab: true,
      },
      {
        title: "AI FinOps",
        items: ["Cost per 1,000 requests: hosted vs self-hosted", "Route easy requests to cheaper models; cache repeated answers"],
        lab: true,
      },
    ],
  },
  {
    module: 11,
    phase: 4,
    title: "Customer capstone and interview prep",
    duration: "Weeks 19-20",
    summary:
      "You deliver one customer-style project end to end, the way a forward deployed engineer does, and you practise the interviews for MLOps, LLMOps, AI platform and AI agent roles until you can explain your work with confidence.",
    tools: ["Forward deployed engineer", "System design", "Take-home", "Mock interviews", "Resume", "Portfolio"],
    build: "One customer-style project, deployed, presented in a 30-minute design review, plus a job-ready resume",
    sections: [
      {
        title: "Customer capstone",
        items: ["Turn a customer brief into requirements and an architecture", "Build, deploy, hand over, and present a 30-minute design review"],
        lab: true,
      },
      {
        title: "Interview prep",
        items: [
          "ML and LLM platform system design questions",
          "A timed take-home and a live debugging drill",
          "Mock interviews with feedback",
          "Resume, portfolio and project stories from your builds",
        ],
      },
    ],
  },
];

export const MLOPS_PROGRAM_INCLUDES = [
  { label: "Live classes", value: "January 2027 cohort, Mon-Fri evenings IST" },
  { label: "Training", value: "150+ hours hands-on" },
  { label: "Projects", value: "4 portfolio capstones + a build in every module" },
  { label: "Lead mentor", value: "Rajinikanth Vadla · mentorship included" },
  {
    label: "Supportive trainers",
    value: "Selected gap modules, plus DevOps and cloud sessions",
  },
  { label: "Career support", value: "Resume, mock interviews, and placement help" },
];

export const MLOPS_PREREQUISITES = [
  "Basic programming knowledge (Python helps)",
  "Software development concepts",
  "Command line familiarity",
  "Freshers can join; note that most hiring posts still ask for 3+ years of experience",
];

export const MLOPS_TARGET_AUDIENCE = [
  "DevOps, SRE and cloud engineers moving into AI platforms",
  "Software engineers moving to MLOps or LLMOps",
  "Data scientists who want their models in production",
  "ML engineers deepening operations skills",
  "IT professionals moving into AI operations",
];

/** Flat topic list for SEO or legacy use */
export function getModuleTopicPreview(mod: MasterclassModule, max = 5): string[] {
  return mod.sections.slice(0, max).map((s) => s.title);
}

/** What 2026 job posts ask for, mapped to the module that teaches it. Source: 21 posts reviewed 11 Dec 2026. */
export const MLOPS_JOB_MATCH: { role: string; asks: { ask: string; module: number }[] }[] = [
  {
    role: "MLOps Engineer",
    asks: [
      { ask: "Docker, Kubernetes and Terraform", module: 1 },
      { ask: "CI/CD with GitHub Actions", module: 1 },
      { ask: "AWS SageMaker (Azure ML, Vertex AI mapped)", module: 2 },
      { ask: "MLflow tracking and model registry", module: 3 },
      { ask: "Airflow pipelines, Databricks / PySpark", module: 3 },
      { ask: "Data versioning and feature stores", module: 3 },
      { ask: "Drift detection, retraining and rollback", module: 3 },
      { ask: "Prometheus and Grafana monitoring", module: 1 },
    ],
  },
  {
    role: "AI Platform Engineer",
    asks: [
      { ask: "Kubernetes with GPU workloads", module: 6 },
      { ask: "vLLM / KServe model serving", module: 6 },
      { ask: "LLM gateway: routing and fallback", module: 6 },
      { ask: "Bedrock / Azure OpenAI integration", module: 2 },
      { ask: "GitOps with Argo CD", module: 1 },
      { ask: "Tracing, SLOs and incident response", module: 8 },
      { ask: "Security, RBAC and audit logs", module: 9 },
      { ask: "Cost per request and capacity", module: 10 },
    ],
  },
  {
    role: "LLMOps / GenAI Engineer",
    asks: [
      { ask: "RAG with a vector database", module: 5 },
      { ask: "Hybrid search and reranking", module: 5 },
      { ask: "LLM evaluation: RAGAS, LLM-as-judge", module: 5 },
      { ask: "Prompt and model versioning, canary, rollback", module: 8 },
      { ask: "LoRA fine-tuning", module: 6 },
      { ask: "Langfuse / OpenTelemetry tracing", module: 8 },
    ],
  },
  {
    role: "AI Agent Engineer",
    asks: [
      { ask: "LangGraph stateful agents", module: 7 },
      { ask: "MCP tools with permissions", module: 7 },
      { ask: "Human-in-the-loop approvals", module: 7 },
      { ask: "Evals as a release gate", module: 8 },
      { ask: "Guardrails and prompt injection", module: 9 },
      { ask: "AIOps: anomaly detection and alert triage", module: 10 },
    ],
  },
];
