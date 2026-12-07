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
  { phase: 1, label: "Platform", weeks: "Weeks 1-6", tagline: "Run it. Machines, DevOps, cloud, data." },
  { phase: 2, label: "AI systems", weeks: "Weeks 7-12", tagline: "Ship it. MLOps, a private LLM, GenAI, RAG." },
  { phase: 3, label: "Agents and operations", weeks: "Weeks 13-20", tagline: "Trust it. Agents, evaluation, guardrails, AIOps." },
];

export const MLOPS_PROGRAM_OVERVIEW =
  "Rajinikanth Vadla teaches the whole path in one cohort. You get the platform, MLOps, and a private LLM in a few focused weeks each, then spend most of the time on what employers ask for now: GenAI and RAG, agent development, evaluation, guardrails, AgentOps, and AIOps. You finish able to apply for MLOps, LLMOps, AI agent, and platform roles.";

export const MLOPS_MASTERCLASS_SYLLABUS: MasterclassModule[] = [
  {
    module: 1,
    phase: 1,
    title: "Machines, GPU, and the network",
    duration: "Week 1",
    summary: "Understand the computer your AI runs on, and why a request fails.",
    build: "A written diagnosis of one failing API call",
    tools: ["Linux", "nvidia-smi", "curl", "DNS", "TLS", "gRPC"],
    sections: [
      {
        title: "The computer under your AI",
        items: ["Read what is using CPU, memory, and disk", "Explain why a job is slow"],
      },
      {
        title: "CPU vs GPU",
        items: ["When training needs a GPU", "How GPU memory, batch size, and KV cache (the model's short-term memory) change speed", "How to read a GPU rental offer"],
        lab: true,
      },
      {
        title: "How apps talk: HTTP, gRPC, TLS, DNS",
        items: ["Follow one request from client to server", "Find where a failed call breaks"],
        lab: true,
      },
    ],
  },
  {
    module: 2,
    phase: 1,
    title: "DevOps toolchain",
    duration: "Weeks 2-4",
    summary: "Package, deploy, and automate one app the way companies do.",
    build: "An app that deploys itself when you push to git",
    tools: ["Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions", "Argo CD", "Backstage", "Prometheus", "Grafana"],
    sections: [
      {
        title: "Docker",
        items: ["Write a Dockerfile", "Tag and run an image"],
        lab: true,
      },
      {
        title: "Kubernetes",
        items: ["Deploy an app and expose it", "Package it with Helm", "Store settings and passwords safely", "Request a GPU for a pod"],
        lab: true,
      },
      {
        title: "Terraform and CI/CD",
        items: ["Create cloud resources from code", "A GitHub Actions pipeline that tests, builds, and ships"],
        lab: true,
      },
      {
        title: "GitOps and Backstage",
        items: ["Argo CD deploys what is in git", "Backstage: a team portal that lists your services"],
      },
      {
        title: "Monitoring",
        items: ["Prometheus and Grafana dashboards", "An alert when the app is unhealthy"],
        lab: true,
      },
    ],
  },
  {
    module: 3,
    phase: 1,
    title: "Cloud for AI and data",
    duration: "Weeks 5-6",
    summary: "Use the AI services on AWS, Azure, and GCP, and prepare data for a model.",
    build: "A clean training table and the cloud steps to train on it",
    tools: ["AWS", "Azure", "GCP", "SageMaker", "Vertex AI", "Azure ML", "Airflow", "ETL / ELT"],
    sections: [
      {
        title: "AWS, Azure, and GCP for AI",
        items: ["Storage, training, and running containers on AWS", "The same on Azure ML and Vertex AI", "Check the cost before you leave"],
        lab: true,
      },
      {
        title: "Data pipelines: ETL and ELT",
        items: ["Raw files to a training table", "Schedule it with Airflow", "Fail the job when the data is wrong"],
        lab: true,
      },
    ],
  },
  {
    module: 4,
    phase: 2,
    title: "MLOps",
    duration: "Weeks 7-8",
    summary: "Take a model from experiment to a live API, and know when it stops working.",
    build: "A live model API with a drift alert",
    tools: ["MLflow", "FastAPI", "KServe", "Model registry", "Drift detection", "CI/CD for models"],
    sections: [
      {
        title: "Track and save models",
        items: ["Record each experiment in MLflow", "Register the version you will serve"],
        lab: true,
      },
      {
        title: "Deploy",
        items: ["A live prediction API with FastAPI and KServe", "Batch scoring for large files", "Test before replacing the live model"],
        lab: true,
      },
      {
        title: "Catch drift",
        items: ["Data drift vs concept drift", "One alert, then a scheduled retrain or a roll back", "Same steps on SageMaker, Azure ML, Vertex AI"],
        lab: true,
      },
    ],
  },
  {
    module: 5,
    phase: 2,
    title: "Private LLM platform",
    duration: "Weeks 9-10",
    summary: "Run your own language model on your own GPU instead of paying for an API.",
    build: "Your own model endpoint and one tested fine-tune",
    tools: ["vLLM", "LiteLLM", "Hugging Face", "LoRA / PEFT", "SLURM", "GPU on Kubernetes", "Quantization"],
    sections: [
      {
        title: "Host a model",
        items: ["Private model vs paid API: when each fits", "Serve it with vLLM on a GPU node", "A LiteLLM gateway: routing, fallback, rate limits, cost per team"],
        lab: true,
      },
      {
        title: "Speed and cost",
        items: ["Context limit, caching, batching, and quantization", "Tokens, delay, and cost per token"],
      },
      {
        title: "Train and fine-tune",
        items: ["Run a training job through SLURM", "LoRA fine-tune on your data", "Test the result before using it"],
        lab: true,
      },
    ],
  },
  {
    module: 6,
    phase: 2,
    title: "GenAI fundamentals and RAG",
    duration: "Weeks 11-12",
    summary: "Learn how language models work, then make one answer from your own documents.",
    build: "A document Q&A app running on your own model",
    tools: ["RAG", "Embeddings", "pgvector", "Hybrid search", "Reranking", "LangChain", "Structured output"],
    sections: [
      {
        title: "How models work",
        items: ["Tokens, prompts, embeddings", "Structured output"],
      },
      {
        title: "RAG: answers from your documents",
        items: ["Split, embed, store in pgvector, retrieve, answer with a source", "Hybrid search and reranking", "Find and fix wrong answers"],
        lab: true,
      },
    ],
  },
  {
    module: 7,
    phase: 3,
    title: "Agent development",
    duration: "Weeks 13-15",
    summary: "Build AI that does tasks: it picks a tool, uses it, checks the result, then stops.",
    build: "Two agents solving one real task: incident, HR, or customer request",
    tools: ["LangGraph", "LangChain", "CrewAI", "MCP", "Function calling", "Multi-agent", "Memory"],
    sections: [
      {
        title: "How an agent works",
        items: ["Think, use a tool, check, stop"],
      },
      {
        title: "Frameworks",
        items: ["LangGraph, LangChain, CrewAI, plain code: when each fits"],
        lab: true,
      },
      {
        title: "Tools and MCP",
        items: ["Function calling with clear schemas", "An MCP server your agent connects to", "Permissions and safe retries"],
        lab: true,
      },
      {
        title: "Memory and two agents",
        items: ["Short and long memory", "Save progress and resume (checkpoints)", "One agent hands work to another"],
        lab: true,
      },
      {
        title: "A real task",
        items: ["Choose incident, HR, or customer request and build it"],
        lab: true,
      },
    ],
  },
  {
    module: 8,
    phase: 3,
    title: "Evaluation, guardrails, AgentOps",
    duration: "Weeks 16-17",
    summary: "Prove the agent works, stop it doing harm, and watch it after release.",
    build: "An agent that cannot ship without passing its tests",
    tools: ["LLM evals", "RAGAS", "DeepEval", "LangSmith", "Phoenix", "OpenTelemetry", "Guardrails", "Prompt injection"],
    sections: [
      {
        title: "Evaluation",
        items: ["Build a golden test set", "Score with an AI judge and human review (RAGAS, DeepEval)", "Run it in CI and block release below a score"],
        lab: true,
      },
      {
        title: "Guardrails",
        items: ["Filter inputs and outputs, hide personal data", "Defend against prompt injection", "Limit tools and permissions, keep an audit log"],
        lab: true,
      },
      {
        title: "AgentOps",
        items: ["Trace every step (OpenTelemetry, LangSmith, Phoenix)", "Track token cost and delay", "Human approval for risky actions"],
        lab: true,
      },
    ],
  },
  {
    module: 9,
    phase: 3,
    title: "AIOps and getting hired",
    duration: "Weeks 18-20",
    summary: "Use AI to run systems, then turn your work into job interviews.",
    build: "One AIOps alert and fix on your own system, plus your portfolio",
    tools: ["AIOps", "Alert triage", "Runbooks", "Incident summary", "Human approval", "Resume", "Portfolio"],
    sections: [
      {
        title: "AIOps on your platform",
        items: ["Spot unusual behavior in logs and metrics", "Triage an alert", "Fix one issue with approval", "Write the incident summary and runbook"],
        lab: true,
      },
      {
        title: "Same idea, other teams",
        items: ["Support tickets", "Finance checks", "HR requests"],
      },
      {
        title: "Get hired",
        items: ["Four projects to show", "Resume and interview practice for MLOps, LLMOps, agent, and platform roles"],
      },
    ],
  },
];

export const MLOPS_PROGRAM_INCLUDES = [
  { label: "Live classes", value: "January 2027 cohort, Mon-Fri evenings" },
  { label: "Training", value: "150+ hours hands-on" },
  { label: "Labs", value: "A lab in nearly every module" },
  { label: "Projects", value: "4 portfolio builds" },
  { label: "Mentor", value: "Rajinikanth Vadla for every module" },
  { label: "Career", value: "Resume, LinkedIn and interview prep" },
  { label: "Support", value: "Job assistance and placement help" },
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
      { ask: "Docker and Kubernetes", module: 2 },
      { ask: "Terraform and CI/CD (GitHub Actions)", module: 2 },
      { ask: "MLflow tracking and model registry", module: 4 },
      { ask: "Model serving as an API", module: 4 },
      { ask: "Drift detection and retraining", module: 4 },
      { ask: "SageMaker, Azure ML, Vertex AI", module: 3 },
      { ask: "Prometheus and Grafana monitoring", module: 2 },
    ],
  },
  {
    role: "AI Platform Engineer",
    asks: [
      { ask: "Kubernetes with GPU workloads", module: 2 },
      { ask: "vLLM / KServe model serving", module: 5 },
      { ask: "LiteLLM gateway: routing and fallback", module: 5 },
      { ask: "GPU memory, KV cache, quantization", module: 5 },
      { ask: "GitOps with Argo CD", module: 2 },
      { ask: "Cost per token and capacity", module: 5 },
      { ask: "Tracing and observability", module: 8 },
    ],
  },
  {
    role: "LLM / GenAI Engineer",
    asks: [
      { ask: "RAG with a vector database", module: 6 },
      { ask: "Hybrid search and reranking", module: 6 },
      { ask: "LoRA fine-tuning", module: 5 },
      { ask: "LLM evaluation with golden sets", module: 8 },
      { ask: "Open-model inference with vLLM", module: 5 },
      { ask: "Python APIs with FastAPI", module: 4 },
    ],
  },
  {
    role: "AI Agent Engineer",
    asks: [
      { ask: "LangGraph stateful agents", module: 7 },
      { ask: "MCP tools with permissions", module: 7 },
      { ask: "Human-in-the-loop approvals", module: 8 },
      { ask: "Evals as a release gate", module: 8 },
      { ask: "Guardrails and prompt injection", module: 8 },
      { ask: "Tracing, token cost, latency", module: 8 },
    ],
  },
];
