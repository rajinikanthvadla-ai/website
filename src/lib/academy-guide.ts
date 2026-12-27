// Only these categories can leave the course guide. Keep student text out of analytics and model prompts.
export const backgrounds = {
  platform: "DevOps / SRE / cloud",
  software: "Software engineering",
  data: "Data / ML",
  lead: "Architecture / leadership",
  beginner: "Starting out",
} as const;

export const goals = {
  ml: "Deploy ML models",
  gpu: "Run LLMs on GPUs",
  rag: "Build a knowledge base",
  agents: "Build AI agents",
  ops: "Automate incident response",
  architecture: "Design AI platforms",
} as const;

export type Role = keyof typeof backgrounds;
export type Goal = keyof typeof goals;
export type Profile = {role?: Role; goal?: Goal; seniority?: "early" | "experienced" | "senior"};
export type Topic = "role" | "goal" | "plan" | "fees" | "schedule" | "trainers" | "support" | "compare" | "fde" | "automation" | "mentorship" | "prerequisites" | "cloud" | "security" | "releases" | "course" | "contact" | "other" | "sensitive";
export const topics: Record<Topic,string> = {
  role:"Find my path",goal:"Choose a goal",plan:"Your learning path",fees:"Live vs recordings",
  schedule:"Class timings",trainers:"Who teaches?",support:"Personal enquiry",compare:"Compare courses",
  fde:"Forward Deployed Engineering",automation:"AI automation",mentorship:"1:1 mentorship",
  prerequisites:"What should I know?",cloud:"Cloud platforms",security:"AI security",releases:"LLMOps and AgenticOps",
  course:"Masterclass overview",contact:"Talk to Rajinikanth",other:"Ask about the course",sensitive:"Keep your details private",
};
export const paths = {
  ml: {module:3, title:"MLOps", text:"Compare logistic regression and XGBoost in MLflow. Serve predictions with FastAPI on Kubernetes, then roll back a release that misses critical incidents.", call:"Move into MLOps or AIOps"},
  gpu: {module:6, title:"AI infrastructure",text:"Size GPU memory, schedule GPUs on Kubernetes and run a private model with vLLM. Measure time to first token as traffic grows. Confirm hardware access and cloud costs before enrolling.",call:"Become an LLMOps or GenAI engineer"},
  rag: {module:5, title:"Retrieval and RAG",text:"Build a runbook assistant with Amazon Bedrock Knowledge Bases. Compare retrieval with Azure AI Search and verify that answers cite sources the reader can access.",call:"Become an LLMOps or GenAI engineer"},
  agents: {module:7,title:"Agent engineering",text:"Write a Python agent with the Strands Agents SDK, connect a read-only MCP tool and deploy to Amazon Bedrock AgentCore Runtime. Check that it waits for approval before taking action.",call:"Build AI agents and automate workflows"},
  ops: {module:10,title:"AIOps",text:"Group related alerts, rank likely causes and propose a recovery step for human review. Track the cost of each successful investigation.",call:"Move into MLOps or AIOps"},
  architecture: {module:11,title:"AI platform architecture",text:"Compare managed inference with private GPUs. Defend tenant isolation, capacity and cost decisions, then give another engineer the runbook to recover the service.",call:"Move into AI Platform Engineering"},
} as const;
const defaults: Record<Role,Goal> = {platform:"gpu",software:"agents",data:"ml",lead:"architecture",beginner:"ml"};
export function target(p: Profile): Goal {
  return p.goal || (p.role ? defaults[p.role] : p.seniority === "senior" ? "architecture" : "ml");
}
export const bridges: Record<Role,string> = {
  platform:"Use your deployment and reliability experience to judge what happens under load.",
  software:"Start with a familiar API and add one model behind a tested contract.",
  data:"Take a notebook result through versioning, deployment and monitoring.",
  lead:"Choose a design decision your team owns and compare two implementation options.",
  beginner:"First get comfortable with basic Python, Git and a terminal. Try a free lab before paying.",
};
export function advise(raw:string, prior:Profile = {}): {profile:Profile; replies:Topic[]} {
  const q=raw.normalize("NFKC").toLowerCase().trim();
  const profile={...prior};
  const one=(topic:Topic)=>({profile,replies:[topic]});
  if (/@|(?:\d[ ().+-]*){7}|https?:|(?:sk-|api[_ -]?key|password|otp\b|bearer\s)/i.test(q)) return one("sensitive");
  if (/refund|discount|\bemi\b|instal+ment|payment (?:failed|issue|status)|failed payment|already paid|paid already|transaction|free gpu|scholarship|invoice|guarantee|visa|salary|coupon|money back|placement|job assurance|access problem/.test(q)) return one("support");
  if (/talk to|contact|whats\s?app|career call|book.*call|speak to|call me|counsell?ing/.test(q)) return one("contact");
  const years=q.match(/\b(\d{1,2})\s*\+?\s*(?:years?|yrs?|y[o.]e)\b/);
  if (years) profile.seniority=+years[1]>=10?"senior":+years[1]>=5?"experienced":"early";
  const role: Role|undefined = /devops|sre\b|sysadmin|cloud engineer|platform engineer\b|kubernetes admin/.test(q)?"platform":
    /developer|software|backend|full.?stack/.test(q)?"software":/data (scientist|engineer|analyst)|ml engineer/.test(q)?"data":
    /manager|tech lead|i(?:'m| am) an? (?:solution[s]? )?architect/.test(q)?"lead":/beginner|fresher|student|non.?it|new to/.test(q)?"beginner":undefined;
  if(role) profile.role=role;
  const goal:Goal|undefined=/architecture|architect\b|principal|staff engineer/.test(q)?"architecture":
    /gpu|cuda|vram|nvidia|vllm|infra(structure)?\b|kserve|tensor|llm serving/.test(q)?"gpu":
    /agentcore|strands|\bagents?\b|\bmcp\b|agentic ai/.test(q)?"agents":
    /\brag\b|knowledge|retriev|embeddi/.test(q)?"rag":/aiops|incidents?|on.call/.test(q)?"ops":
    /mlops|machine learning|xgboost|regression|deploy.*model|classifier|\bml\b/.test(q)?"ml":undefined;
  if(goal) profile.goal=goal;
  if (/which course|compare courses|difference between courses|which program|what courses/.test(q)) return one("compare");
  if (/\bfde\b|forward deployed/.test(q)) return one("fde");
  if (/automation course|ai.?powered automation|ai automation/.test(q)) return one("automation");
  if (/who (will |is |are )?(teach|train|mentor)|trainers?|instructors?|alumni|backstage/.test(q)) return one("trainers");
  if (/six.month|6.month|dedicated mentor|personal mentor|mentorship (?:plan|price|fee|package)|^mentorship$|1:1 mentorship/.test(q)) return one("mentorship");
  const replies:Topic[]=[];
  if (/\b(pric\w*|fees?|recordings?|costs?|pay|payment|inr|usd|how much|entha|charges?|enrol\w*|join|register|buy|admission|precio|costo|kitna)\b|ఫీజు|ధర|फीस/.test(q)) replies.push("fees");
  if (/\b(dates?|schedule|time|timings?|start\w*|eppudu|duration|batch|days?|months?|weeks?|usa|uk|canada|mexico|horario|kab)\b|సమయం|ఎప్పుడు|समय/.test(q)) replies.push("schedule");
  if (goal) replies.push("plan");
  if (replies.length) return {profile,replies:replies.slice(0,2)};
  if (/prerequisit|python|cod(e|ing)|requirements|basics|freshers?|beginner/.test(q)) return one("prerequisites");
  if (/bedrock|foundry|vertex|azure|aws|gcp|cloud ai/.test(q)) return one("cloud");
  if (/security|guardrail|permission|governance/.test(q)) return one("security");
  if (/llmops|agent(ic)?ops|evaluation|langfuse/.test(q)) return one("releases");
  if (/how long|when |what time/.test(q)) return one("schedule");
  if (role || years || /career|path|suitable|experience|roles?|fit for|switch|roadmap|job|learn next/.test(q)) return one(profile.goal?"plan":profile.role||years?"goal":"role");
  if (/course|project|syllabus|curriculum|masterclass|capstone|mentor|kubernetes|labs?|what will i learn/.test(q)) return one("course");
  return one("other");
}
