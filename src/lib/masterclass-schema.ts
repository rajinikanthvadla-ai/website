import { STRUCTURED_DATA } from "./constants";
import { MLOPS_MASTERCLASS_SYLLABUS } from "./masterclass-outline";

/** Generate the search metadata from the same lessons students can open. */
export const masterclassSchema = {
  ...STRUCTURED_DATA.course,
  name: "AI Platform Engineering Masterclass",
  teaches: [...STRUCTURED_DATA.course.teaches, "AgenticOps", "GPU infrastructure and CUDA", "Amazon Bedrock Knowledge Bases", "Microsoft Foundry", "Amazon Bedrock AgentCore", "Strands Agents SDK", "ML model deployment"],
  description: STRUCTURED_DATA.course.description.replace("private LLMOps, agents", "LLMOps, Agentic AI, AgenticOps"),
  syllabusSections: MLOPS_MASTERCLASS_SYLLABUS.map((m) => ({
    "@type": "Syllabus",
    name: `Module ${m.module}: ${m.title}`,
    description: m.summary,
    url: `${STRUCTURED_DATA.course.url}#module-${m.module}`,
  })),
};
