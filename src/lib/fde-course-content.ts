/** Forward Deployed AI Engineering: recorded, self-paced sell course. */

export const FDE_COURSE = {
  slug: "fde",
  path: "/courses/fde/",
  title: "Forward Deployed AI Engineering: From Customer Problem to Production",
  shortTitle: "Forward Deployed AI Engineering",
  eyebrow: "Launching soon · Self-paced video course · Lifetime access",
  tagline: "Own a customer AI outcome, from a messy brief to a production handover.",
  heroSub:
    "A self-paced video course by Rajinikanth Vadla, built from what real FDE job posts ask for. Take one incomplete customer brief (enterprise incident triage) through discovery, a full-stack build, RAG, agents and MCP, enterprise integrations, evals, security, cost, and cloud deployment. Then ship a demo, runbook, and reusable playbook, and practise FDE interviews on it.",
  format: "Video lessons + hands-on labs (launching soon)",
  pace: "Self-paced after launch.",
  /** Optional. Empty hides the runtime line. */
  totalRuntime: "",
  /** One-time recorded course price (set 9 Dec 2026: lower price, higher volume). */
  priceInr: 12999 as number | null,
  priceDisplay: "₹12,999",
  priceUsdDisplay: "$299",
  builtFor: "For backend, ML, DevOps, and solutions engineers moving into Forward Deployed Engineer work, in India or abroad.",
  /**
   * Free preview on YouTube. Leave id empty until uploaded.
   * When empty, the buy card shows a clean course poster (no fill-in junk).
   */
  previewVideo: {
    id: "",
    title: "Preview: Forward Deployed AI Engineering",
    description: "A free look at how this recorded FDE course teaches customer discovery and delivery.",
    uploadDate: "",
  },
  priceNote: "Price at launch. One-time payment, lifetime access, free updates. No payment now.",
  earlyAccessNote:
    "Launching soon: recording starts this month. Join the free waitlist and get Module 1 on WhatsApp the day it releases. New modules follow every week.",
  language: "English",
  level: "Intermediate",
  lastUpdatedLabel: "12/2026",
  instructorName: "Rajinikanth Vadla",
  prerequisite: "Python and API basics. You already know how to code.",
  positioning:
    "Designed for engineers who already code and want to practise customer discovery, delivery, and handover. You finish with a working demo and a playbook that you can explain in an FDE interview.",
  caseStudyTitle: "Course project: enterprise incident triage assistant",
  caseStudy:
    "Module 1 gives you a short, incomplete customer brief for an internal incident triage workflow. Requirements are missing on purpose. You run discovery, map the workflow, scope a small v1, build against messy sample data and flaky APIs, evaluate quality, defend cost and security, then prepare the demo and handover.",
} as const;

/** Short facts under the hero CTA. */
export const FDE_PROOF = [
  { label: "Format", value: "Self-paced video (launching soon)" },
  { label: "Access", value: "Lifetime" },
  { label: "Modules", value: "10, with labs" },
  { label: "You ship", value: "Demo + playbook" },
] as const;

/** Blue strip under the hero. */
export const FDE_INCLUDES = [
  { label: "Start", value: "Launching soon" },
  { label: "Lessons", value: "Recorded HD video" },
  { label: "Labs", value: "Code + datasets" },
  { label: "Access", value: "Lifetime" },
  { label: "Updates", value: "Included free" },
  { label: "Support", value: "WhatsApp group" },
  { label: "Portfolio", value: "Demo + playbook" },
] as const;

/** "What's included" cards. */
export const FDE_WHATS_INCLUDED = [
  {
    title: "Lifetime access",
    body: "Pay once and keep the course. Rewatch any lesson whenever a real project needs it.",
  },
  {
    title: "Hands-on labs",
    body: "Starter code, messy sample data, and a flaky sample API for every build module, so you practice on reality, not a polished demo repo.",
  },
  {
    title: "Free updates",
    body: "When models, tools, or FDE hiring expectations change, updated lessons are added to the course at no extra cost.",
  },
  {
    title: "Templates you keep",
    body: "Customer brief, scope doc, security checklist, cost and latency sheet, runbook, and playbook templates you can reuse on real work.",
  },
  {
    title: "Portfolio project",
    body: "One case built end to end: working demo, architecture, eval evidence, and handover pack to show in interviews.",
  },
  {
    title: "Ask Rajinikanth on WhatsApp",
    body: "Recorded lessons, real answers. Enrolled students join the course WhatsApp group and Rajinikanth answers questions on the labs and project there, so every answer helps the whole group.",
  },
] as const;

export const FDE_WHAT_IS = {
  title: "What a Forward Deployed Engineer actually does",
  body: "An FDE embeds with a customer, finds a high-value workflow, scopes a first win, builds inside their systems, gets it into production, measures impact, and turns that work into a reusable pattern. Companies hiring FDEs (including product labs and consulting pods) screen for that loop, not for watching twenty tool tutorials.",
  points: [
    "Talk to messy stakeholders and write a measurable success definition",
    "Scope a small first release under constraints, not a fantasy roadmap",
    "Ship full-stack software with LLMs, RAG, agents, and MCP tools",
    "Integrate auth, permissions, audit trails, and enterprise data paths",
    "Evaluate quality with a real test set and human review",
    "Defend latency, cost, security, fallback, and incident handling",
    "Deploy with CI/CD, tracing, fallbacks, and rollback",
    "Handover with a runbook and a playbook the next team can reuse",
    "Pass FDE interviews: case, system design, and take-home",
  ],
} as const;

export const FDE_FOR_YOU = [
  {
    role: "Backend and full-stack engineers",
    gain: "Move from ticket features to customer-facing AI delivery: discovery, scope, and handover.",
  },
  {
    role: "ML and GenAI engineers",
    gain: "Practice putting LLM workflows into real systems with evals, access control, and production readiness.",
  },
  {
    role: "DevOps and platform engineers",
    gain: "Learn the customer side of AI delivery without drowning in every new agent framework.",
  },
  {
    role: "Solutions and consulting engineers",
    gain: "Tighten the path from unclear requirements to a deployable first release and a reusable pattern.",
  },
] as const;

export const FDE_NOT_FOR = [
  "Absolute beginners who still need Python from zero",
  "People who want live classes on a fixed schedule",
  "Anyone expecting a guaranteed FDE job offer at the end",
] as const;

/**
 * Curriculum. `duration` is the planned video run time from the original 36-hour
 * plan, tightened for recording. Update each one after the edit.
 */
export const FDE_MODULES = [
  {
    module: 1,
    title: "The FDE role and customer discovery",
    duration: "~2.5 h",
    lessons: [
      "What an FDE does: real job posts from OpenAI, Anthropic, Palantir and Indian AI startups",
      "FDE vs solutions engineer vs ML engineer vs consultant",
      "The FDE loop: discover, scope, build, evaluate, ship, hand over, reuse",
      "Reading the incomplete customer brief: what is missing and why",
      "Running a discovery call (role-play)",
      "Mapping today's incident triage workflow",
      "Turning pain into a measurable success metric",
      "Stakeholder map: who approves, who blocks, who uses",
    ],
    lab: "Run discovery on the brief using a real-style customer transcript",
    output: "Customer brief v2, workflow map, success metric, stakeholder map",
  },
  {
    module: 2,
    title: "Scoping the first release",
    duration: "~2.5 h",
    lessons: [
      "Data and system discovery: what exists, who owns it, access rules",
      "Is AI the right tool? Rules, search, LLM, or agent",
      "Architecture options and trade-offs for v1",
      "Risk list: data, security, adoption, model failure",
      "In scope, out of scope, and a one-page scope doc",
      "Getting customer sign-off on success criteria",
      "Planning a two-week first release",
    ],
    lab: "Write the scope doc and architecture for the triage assistant",
    output: "Scope doc, risk list, architecture diagram, two-week plan",
  },
  {
    module: 3,
    title: "Full-stack foundation on messy inputs",
    duration: "~4 h",
    lessons: [
      "Project setup: repo, config, and secrets kept out of code",
      "Using Claude Code and Cursor safely: plan, review every diff, test first",
      "FastAPI backend: endpoints, validation, errors, health check",
      "Loading messy ticket and log data with SQL",
      "Calling a flaky API: timeouts, retries with backoff, idempotency",
      "A small React / Next.js front end for the triage queue",
      "Logging and tests from day one",
    ],
    lab: "Build the app skeleton against messy data and a flaky mock API",
    output: "Running full-stack skeleton with tests",
  },
  {
    module: 4,
    title: "LLM workflow and RAG",
    duration: "~4 h",
    lessons: [
      "Choosing a model: quality, cost, latency, data rules",
      "Prompting for triage with structured JSON output",
      "Embeddings and vector search over runbooks and past incidents",
      "Chunking and metadata that actually help retrieval",
      "Hybrid search and re-ranking when vector search fails",
      "Context engineering: what goes into the prompt and what stays out",
      "Citations and \"I don't know\" answers to cut hallucination",
      "Wiring the LLM into the app end to end",
    ],
    lab: "Triage suggestion with severity, owner team, and cited runbook steps",
    output: "End-to-end AI prototype for the case",
  },
  {
    module: 5,
    title: "Agents, tools, and MCP",
    duration: "~4 h",
    lessons: [
      "When an agent helps and when a fixed workflow is safer",
      "Tool calling from scratch with the plain SDK",
      "Building an MCP server for the ticketing and log tools",
      "Using the MCP server from an agent client",
      "LangGraph workflow: states, branches, retries",
      "Guardrails: read vs write tools, human approval before any change",
      "Limits: max steps, timeouts, spend caps, kill switch",
      "Debugging agent failures from traces",
    ],
    lab: "Agent that reads logs, drafts a triage, and updates the ticket only after approval",
    output: "MCP server and a guarded triage agent",
  },
  {
    module: 6,
    title: "Enterprise integration and security",
    duration: "~4 h",
    lessons: [
      "OAuth2 and JWT: users, tokens, and calling APIs on their behalf",
      "Permissions: the assistant only sees what the user may see",
      "Webhooks from a ticketing system (Jira / ServiceNow style)",
      "Writing back to a ticket or CRM safely",
      "Queue-based background jobs for slow work",
      "Audit trail: who asked, what the model saw, what changed",
      "PII masking before data reaches the model",
      "Prompt injection through tickets and documents: attacks and defences",
      "Regulated customers: HIPAA, India DPDP, BFSI, VPC and on-prem",
      "Completing the security and compliance checklist",
    ],
    lab: "Connect the assistant to mock SSO, ticketing and CRM services",
    output: "Integrated build and a security and compliance checklist",
  },
  {
    module: 7,
    title: "Evaluation, cost, and latency",
    duration: "~4 h",
    lessons: [
      "Building a representative test set from real tickets",
      "Measures the customer cares about vs model metrics",
      "Error analysis: reading and grouping failures",
      "LLM-as-judge, checked against human labels",
      "Retrieval evals and agent tool-call evals",
      "Regression evals in CI so quality never breaks silently",
      "Cost per request: tokens, caching, smaller models",
      "Latency budget and when not to call an LLM",
      "Launch criteria and human review workflow",
    ],
    lab: "Evaluate the assistant and cut cost without losing quality",
    output: "Evaluation report, cost and latency sheet, launch criteria",
  },
  {
    module: 8,
    title: "Production readiness",
    duration: "~3.5 h",
    lessons: [
      "A clean Docker image: no secrets, small, non-root",
      "CI/CD pipeline: tests, evals, build, deploy",
      "Deploying to one cloud with managed secrets",
      "Tracing and dashboards for LLM apps",
      "Fallbacks for model outages, bad output, and slow APIs",
      "Rollback and versioning of prompts and models",
      "Incident handling and the on-call runbook",
      "Where Kubernetes fits (short overview)",
    ],
    lab: "Ship the assistant to the cloud with monitoring and a rollback path",
    output: "Deployed release, monitoring, and rollback plan",
  },
  {
    module: 9,
    title: "Demo, review, and handover",
    duration: "~3 h",
    lessons: [
      "Running a customer demo that shows the outcome, not the tech",
      "Presenting impact against the success metric",
      "Surviving the security review (role-play)",
      "Handling stakeholder pushback and scope creep",
      "Training the customer team and driving adoption",
      "Handover pack and runbook",
      "Reusable playbook and feeding lessons back to product",
    ],
    lab: "Record your own demo and run the handover",
    output: "Final demo, runbook, playbook, and review notes",
  },
  {
    module: 10,
    title: "FDE interview preparation",
    duration: "~3 h",
    lessons: [
      "How FDE hiring works at AI labs, Palantir-style companies, and startups",
      "Case interview: solving a vague customer problem out loud",
      "AI system design for FDE roles",
      "Timed take-home: a new brief built and presented in four hours",
      "Customer role-play interview",
      "Turning this project into resume bullets and interview stories",
      "Portfolio: GitHub, demo video, and write-up",
      "Top FDE interview questions with model answers",
    ],
    lab: "Complete a timed take-home on a fresh customer brief",
    output: "Resume bullets, portfolio page, practice take-home",
  },
] as const;

/**
 * Skills that show up again and again in FDE job posts (OpenAI, Anthropic, Palantir, Scale,
 * Decagon, Mistral, Salesforce, Google and Indian AI startups; 20 posts reviewed Dec 2026),
 * and the module that covers each one.
 */
export const FDE_JOB_SKILLS = [
  { skill: "Customer discovery, scoping, and stakeholder communication", modules: "1, 2, 9" },
  { skill: "Production Python and full-stack apps (FastAPI, React)", modules: "3" },
  { skill: "LLM apps: prompting, RAG, embeddings, structured outputs", modules: "4" },
  { skill: "Agents, tool calling, and MCP servers", modules: "5" },
  { skill: "Enterprise integrations: OAuth2, webhooks, ticketing and CRM", modules: "6" },
  { skill: "Security, PII, prompt injection, regulated deployments", modules: "6" },
  { skill: "Evaluations, error analysis, and launch criteria", modules: "7" },
  { skill: "Cost, latency, and reliability trade-offs", modules: "7, 8" },
  { skill: "Cloud deploy, CI/CD, tracing, and rollback", modules: "8" },
  { skill: "Demos, adoption, handover, and reusable playbooks", modules: "9" },
  { skill: "AI coding tools used with review (Claude Code, Cursor)", modules: "3" },
  { skill: "FDE interviews: case, system design, take-home", modules: "10" },
] as const;

export const FDE_CAPS = [
  {
    title: "Messy data and flaky APIs",
    body: "Modules 3 to 5 use incomplete fixtures and unreliable sample APIs so you practice debugging reality, not a polished starter kit.",
  },
  {
    title: "Security and compliance checklist",
    body: "A worked artifact covering PII, access control, audit trail, and prompt injection boundaries before you claim production readiness.",
  },
  {
    title: "Cost and latency tradeoffs",
    body: "A written sheet for model choice, token cost, caching, and when a rule or search path beats an LLM call.",
  },
  {
    title: "Stakeholder and security review",
    body: "Module 8 walks through how to defend the demo to a customer and a security-minded reviewer, the way field delivery actually gets blocked or approved.",
  },
  {
    title: "Reusable FDE playbook",
    body: "The final asset: what to reuse on the next account. This is the part most agent courses skip.",
  },
] as const;

export const FDE_FINAL_REQUIREMENTS = [
  "Working demo of the incident triage use case",
  "MCP server and a guarded triage agent",
  "Architecture diagram and delivery notes",
  "Evaluation evidence (test set and quality notes)",
  "Security and compliance checklist",
  "Cost and latency tradeoff sheet",
  "Deployed release with CI/CD, monitoring, and rollback",
  "Handover runbook for the customer",
  "Reusable delivery playbook for the next engagement",
  "Resume bullets and a practice FDE take-home",
] as const;

export const FDE_TEACHING = [
  {
    title: "One customer case all the way",
    body: "Incomplete brief in module 1. Discovery, constraints, small first release, build, testing, then the demo and handover.",
  },
  {
    title: "An artifact every module",
    body: "Each module ends with something you ship. By the end you have a full delivery pack, not a folder of notes.",
  },
  {
    title: "Tools support the outcome",
    body: "Kubernetes and cloud stay supporting topics. The main skill is owning the customer result and making the pattern reusable.",
  },
] as const;

export const FDE_INSTRUCTOR_POINTS = [
  "Trains engineers for AI Platform Engineering, MLOps, AIOps, LLMOps, agents, and FDE",
  "500+ engineers mentored across live cohorts and recorded programs",
  "Focus on production delivery: evals, security, cost, and handover, not tool tours",
] as const;

export const FDE_COMPARE = [
  {
    title: "Vs random YouTube agent tutorials",
    body: "Tutorials show tools. This course covers discovery, agents and MCP, integrations, evals, security, cost, deployment, handover, and FDE interviews on one continuous case.",
  },
  {
    title: "Vs the AI Automation course",
    body: "Automation focuses on company agents and tooling. FDE focuses on the customer delivery loop.",
  },
  {
    title: "Vs the Masterclass",
    body: "Masterclass is the longer AI Platform Engineering path (MLOps, AIOps, LLMOps, Agents, FDE). This FDE course is a focused delivery project track.",
  },
] as const;

export const FDE_ENROL_STEPS = [
  "Pay securely online (or message on WhatsApp if you have questions first).",
  "Get your course login by email and WhatsApp.",
  "Start module 1 the same day and go at your own pace.",
] as const;

export const FDE_FAQS = [
  {
    q: "Is this a live course?",
    a: "No. It is a recorded, self-paced course. After launch you can start any day and watch the lessons on your own schedule. There are no fixed class times. It is launching soon: recording starts this month and new modules release every week after launch. Join the free waitlist to get Module 1 first.",
  },
  {
    q: "How long do I get access?",
    a: "Lifetime access. Pay once and keep the course, including future updates to the lessons.",
  },
  {
    q: "How long does it take to finish?",
    a: "Most of the work is the hands-on project, not the videos. If you spend a few hours a week, plan for roughly two months. You can go faster or slower.",
  },
  {
    q: "What if I get stuck?",
    a: "Ask in the course WhatsApp group. Rajinikanth answers questions on the labs and the project there. The course itself is recorded; there are no scheduled live classes.",
  },
  {
    q: "What if the course is not for me?",
    a: "Message on WhatsApp before you buy if you are unsure about fit. Refund terms follow the site refund policy page.",
  },
  {
    q: "What is Forward Deployed AI Engineering?",
    a: "It is customer-facing AI delivery: discover a workflow, scope a first release, build with LLMs where they help, integrate with real systems, evaluate quality, prepare production, and hand over a runbook plus a reusable playbook.",
  },
  {
    q: "Will this make me job-ready for every FDE role?",
    a: "No. Many FDE postings still ask for substantial engineering experience plus customer-facing delivery. This course is project training for engineers who already code. Use the portfolio demo, evals, and playbook in interviews. Do not treat a certificate alone as a job guarantee.",
  },
  {
    q: "Does the syllabus match what FDE jobs ask for?",
    a: "The syllabus covers the work an FDE portfolio should demonstrate: customer discovery, full-stack Python, RAG, agents and MCP, enterprise integrations, evaluation, security, cost, cloud deployment, and handover.",
  },
  {
    q: "Does it cover AI agents and MCP?",
    a: "Yes. Module 5 builds tool calling from scratch, an MCP server for the ticketing and log tools, a LangGraph workflow, and guardrails such as human approval before any change, step limits, timeouts, and a kill switch.",
  },
  {
    q: "Is there FDE interview preparation?",
    a: "Yes. Module 10 covers how FDE hiring works, case interviews, AI system design for FDE roles, a timed take-home on a fresh brief, a customer role-play, and turning the course project into resume bullets and interview stories.",
  },
  {
    q: "Why is the price ₹12,999 / $299?",
    a: "It is a recorded course, so it is priced for many engineers to afford, not like a live six-month program. You still get the full ten-module project, the templates, lifetime access, free updates, and answers from Rajinikanth in the course WhatsApp group.",
  },
  {
    q: "Can I buy from outside India?",
    a: "Yes. The international price is $299, one-time. The course is in English and fully online, so you can start from any country.",
  },
  {
    q: "What are the prerequisites?",
    a: "Python and API basics. You should be comfortable writing and debugging code. We do not teach programming from zero. React and cloud are taught as far as the project needs.",
  },
  {
    q: "What do I get at the end?",
    a: "A complete project package: working demo, architecture, MCP server and guarded agent, evaluation evidence, security checklist, cost sheet, deployed release with monitoring, handover runbook, reusable playbook, and interview-ready resume bullets.",
  },
  {
    q: "Who teaches the course?",
    a: "Rajinikanth Vadla records the lessons and built the labs.",
  },
] as const;

export const FDE_RELATED_LINKS = [
  { href: "/roadmap/fde-engineer/", label: "FDE career roadmap" },
  { href: "/mlops-aiops-masterclass/", label: "AI Platform Engineering masterclass" },
  { href: "/courses/ai-automation/", label: "AI Automation course" },
  { href: "/syllabus/", label: "Full syllabus hub" },
  { href: "/interview-questions/", label: "AI interview questions" },
  { href: "/blog/forward-deployed-ai-engineering-course-india/", label: "FDE course guide (blog)" },
  { href: "/enroll/", label: "All enroll options" },
] as const;

const SITE_URL = "https://rajinikanthvadla.com";
/** Numeric USD price for schema, read from the display string so there is one source of truth. */
const FDE_PRICE_USD = Number(String(FDE_COURSE.priceUsdDisplay ?? "").replace(/[^0-9.]/g, "")) || null;

export const FDE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${SITE_URL}${FDE_COURSE.path}#course`,
  name: FDE_COURSE.title,
  alternateName: [
    "FDE Course",
    "Forward Deployed Engineering Course",
    "Forward Deployed AI Engineer Training",
    "FDE Training India",
  ],
  description:
    "Recorded, self-paced Forward Deployed AI Engineering course by Rajinikanth Vadla. Ten modules from customer discovery to production on an incident triage case: full-stack build, RAG, agents and MCP, enterprise integration, evals, security, cost, cloud deployment, handover, and FDE interview prep. Lifetime access.",
  url: `${SITE_URL}${FDE_COURSE.path}`,
  image: `${SITE_URL}/assets/og-image.jpg`,
  courseMode: "online",
  isAccessibleForFree: false,
  inLanguage: "en",
  educationalLevel: "Professional",
  learningResourceType: "Course",
  teaches: [
    "Forward Deployed Engineering",
    "Customer discovery",
    "Incident triage AI",
    "RAG",
    "AI agents",
    "Model Context Protocol (MCP)",
    "LangGraph",
    "FastAPI",
    "CI/CD for LLM applications",
    "LLM observability",
    "FDE interview preparation",
    "LLM evaluation",
    "Enterprise integration",
    "AI security checklist",
    "LLM cost and latency tradeoffs",
    "Production readiness",
    "AI handover and runbooks",
    "Reusable delivery playbooks",
  ],
  provider: { "@id": `${SITE_URL}/#organization` },
  instructor: { "@id": `${SITE_URL}/#person` },
  // Add courseWorkload (e.g. "PT28H") once the final video hours are known.
  hasCourseInstance: {
    "@type": "CourseInstance",
    name: "Recorded, self-paced (launching soon)",
    courseMode: "online",
    instructor: { "@id": `${SITE_URL}/#person` },
  },
  ...(FDE_COURSE.priceInr
    ? {
        offers: [
          {
            "@type": "Offer",
            category: "Paid",
            price: String(FDE_COURSE.priceInr),
            priceCurrency: "INR",
            availability: "https://schema.org/PreOrder",
            url: `${SITE_URL}${FDE_COURSE.path}`,
            description: "India price, one-time, lifetime access.",
          },
          ...(FDE_PRICE_USD
            ? [
                {
                  "@type": "Offer",
                  category: "Paid",
                  price: String(FDE_PRICE_USD),
                  priceCurrency: "USD",
                  availability: "https://schema.org/PreOrder",
                  url: `${SITE_URL}${FDE_COURSE.path}`,
                  description: "International price, one-time, lifetime access.",
                },
              ]
            : []),
        ],
      }
    : {}),
};

export const FDE_WEBPAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${FDE_COURSE.path}#webpage`,
  url: `${SITE_URL}${FDE_COURSE.path}`,
  name: "Forward Deployed Engineer (FDE) Course | Rajinikanth Vadla",
  description:
    "Recorded, self-paced Forward Deployed Engineer (FDE) course by Rajinikanth Vadla. Ten modules from customer problem to production, agents and MCP, evals, deployment, and FDE interview prep. ₹12,999 / $299.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
  about: { "@id": `${SITE_URL}${FDE_COURSE.path}#course` },
  primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/assets/og-image.jpg` },
  inLanguage: "en",
} as const;
