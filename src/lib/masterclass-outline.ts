import { MLOPS_MASTERCLASS_SYLLABUS as modules, MLOPS_PHASES as phases } from "./masterclass-syllabus";
export { CLOUD_AI_SERVICE_MAP } from "./masterclass-syllabus";

export const MLOPS_PHASES = phases.map(p => p.phase === 4 ? { ...p, label: "AgenticOps and AIOps" } : p);

const descriptions: Record<number, { title?: string; summary: string; build: string }> = {
  1: {
    summary: "Package a Python app with Docker. Use Terraform to provision infrastructure and Git to trigger tests, builds and deployments.",
    build: "A CI/CD pipeline that deploys an app to Kubernetes",
  },
  2: {
    summary: "Train on AWS and switch the API between Bedrock, Azure OpenAI and Gemini. Compare the services across AWS, Azure and Google Cloud.",
    build: "A SageMaker training job and a multi-cloud chat API",
  },
  3: {
    title: "MLOps: training, model registry and automated delivery",
    summary: "Track experiments, version data and register models. Release a new model only when it beats the current one, and roll back if quality drops.",
    build: "A model pipeline with automated retraining and rollback",
  },
  4: {
    summary: "Compare models and test how token limits affect cost. Return structured JSON and keep conversations available after a restart.",
    build: "A chat app with memory and a token budget",
  },
  5: {
    summary: "Test retrieval and answer quality with a reference dataset, RAGAS and an LLM judge. Block a release if the scores fall below your target.",
    build: "A document assistant that cites its sources",
  },
  6: {
    summary: "Size the GPUs, serve a model with vLLM and KServe, and measure latency under load. Deploy a LoRA adapter alongside the base model.",
    build: "A private LLM endpoint that scales on Kubernetes",
  },
  7: {
    summary: "Connect tools through MCP, limit permissions and pause for human approval before a risky action.",
    build: "Two agents that work together on an incident",
  },
  8: {
    title: "LLMOps and AgenticOps: evaluation, monitoring and rollback",
    summary: "Version prompts, test every change and trace failed requests. Practise a canary release and roll back when quality drops.",
    build: "A release pipeline for LLMs and AI agents",
  },
  9: {
    summary: "Test prompt injection defenses, redact personal data and log tool calls. Discuss how privacy requirements affect the design.",
    build: "An agent with privacy controls and an audit trail",
  },
  10: {
    summary: "Detect anomalies in platform metrics. Measure cost per request and require human approval before applying a fix.",
    build: "An AIOps assistant that groups alerts and suggests fixes",
  },
  11: {
    summary: "Present your architecture in a 30-minute review, update your résumé and practise explaining trade-offs in an AI engineering interview.",
    build: "A deployed customer project and a portfolio walkthrough",
  },
};

export const MLOPS_MASTERCLASS_SYLLABUS = modules.map(m => ({
  ...m,
  ...descriptions[m.module],
  tools: m.module === 8 ? [...new Set([...m.tools, "AgenticOps"])] : m.tools,
}));
