/** Forward Deployed AI Engineering: recorded, self-paced sell course. */

export const FDE_COURSE = {
  slug: "fde",
  path: "/courses/fde/",
  title: "Forward Deployed AI Engineering: From Customer Problem to Production",
  shortTitle: "Forward Deployed AI Engineering",
  eyebrow: "Recorded course · Self-paced · Lifetime access",
  tagline: "Own a customer AI outcome, from a messy brief to a production handover.",
  heroSub:
    "A recorded course by Rajinikanth Vadla. Take one incomplete customer brief (enterprise incident triage) through discovery, build, messy integrations, evals, security and cost, then ship a demo, runbook, and reusable playbook you can walk through in interviews.",
  format: "Recorded video lessons + hands-on labs",
  pace: "Self-paced. Start any day.",
  /** Optional. Empty hides the runtime line. */
  totalRuntime: "",
  /** One-time recorded course price (locked Nov 2026). */
  priceInr: 36999 as number | null,
  priceDisplay: "₹36,999",
  priceUsdDisplay: "$449",
  builtFor: "For backend, ML, DevOps, and solutions engineers moving into Forward Deployed Engineer work.",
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
  priceNote: "One-time payment. Lifetime access. Free updates.",
  /** Quiet Udemy-style social proof (students who bought early access). */
  studentsEnrolled: 40,
  studentsEnrolledLabel: "40 students",
  language: "English",
  level: "Intermediate",
  lastUpdatedLabel: "12/2026",
  instructorName: "Rajinikanth Vadla",
  /** Razorpay (or other) checkout URL. Empty = WhatsApp enroll. */
  checkoutUrl: "",
  prerequisite: "Python and API basics. You already know how to code.",
  positioning:
    "Hands-on FDE project training for engineers who already code. Not a guarantee for every OpenAI or Palantir FDE posting. Those roles still expect serious engineering experience. You leave with a full delivery loop on one realistic case, a working demo, and a playbook.",
  caseStudyTitle: "Course project: enterprise incident triage assistant",
  caseStudy:
    "Module 1 gives you a short, incomplete customer brief for an internal incident triage workflow. Requirements are missing on purpose. You run discovery, map the workflow, scope a small v1, build against messy sample data and flaky APIs, evaluate quality, defend cost and security, then prepare the demo and handover.",
} as const;

/** Short facts under the hero CTA. */
export const FDE_PROOF = [
  { label: "Format", value: "Recorded, self-paced" },
  { label: "Access", value: "Lifetime" },
  { label: "Modules", value: "8, with labs" },
  { label: "You ship", value: "Demo + playbook" },
] as const;

/** Blue strip under the hero. */
export const FDE_INCLUDES = [
  { label: "Start", value: "Any day" },
  { label: "Lessons", value: "Recorded HD video" },
  { label: "Labs", value: "Code + datasets" },
  { label: "Access", value: "Lifetime" },
  { label: "Updates", value: "Included free" },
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
    title: "Doubt support",
    body: "Enrolled students get WhatsApp access to ask implementation questions while they build the project.",
  },
] as const;

export const FDE_WHAT_IS = {
  title: "What a Forward Deployed Engineer actually does",
  body: "An FDE embeds with a customer, finds a high-value workflow, scopes a first win, builds inside their systems, gets it into production, measures impact, and turns that work into a reusable pattern. Companies hiring FDEs (including product labs and consulting pods) screen for that loop, not for watching twenty tool tutorials.",
  points: [
    "Talk to messy stakeholders and write a measurable success definition",
    "Scope a small first release under constraints, not a fantasy roadmap",
    "Ship working software with LLMs, RAG, tools, or agents as needed",
    "Integrate auth, permissions, audit trails, and enterprise data paths",
    "Evaluate quality with a real test set and human review",
    "Defend latency, cost, security, fallback, and incident handling",
    "Handover with a runbook and a playbook the next team can reuse",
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
    duration: "~3 h",
    lessons: [
      "What FDEs do in the field, with real job posts",
      "Reading an incomplete customer brief",
      "Mapping the incident triage workflow",
      "Writing a measurable success metric",
    ],
    output: "Customer brief, workflow map, and success measure",
  },
  {
    module: 2,
    title: "Scoping the first release",
    duration: "~3 h",
    lessons: [
      "Data and system discovery",
      "Architecture choices and risks",
      "What is in and out of scope for v1",
    ],
    output: "Technical plan, risk list, and system diagram",
  },
  {
    module: 3,
    title: "Building the foundation on messy inputs",
    duration: "~4 h",
    lessons: [
      "Python, APIs, and a simple UI",
      "Working with incomplete fixtures",
      "Handling a flaky sample API",
    ],
    output: "Working application skeleton on messy inputs",
  },
  {
    module: 4,
    title: "The LLM workflow",
    duration: "~4 h",
    lessons: [
      "Prompting for incident triage",
      "Retrieval, tools, or a light agent path",
      "Keeping the customer outcome ahead of framework hopping",
    ],
    output: "End-to-end AI prototype for the case",
  },
  {
    module: 5,
    title: "Enterprise integration and security",
    duration: "~4 h",
    lessons: [
      "Authentication, permissions, and audit trail",
      "PII handling and prompt injection risks",
      "Drafting the security and compliance checklist",
    ],
    output: "Integrated build + security checklist",
  },
  {
    module: 6,
    title: "Evaluation, cost, and latency",
    duration: "~4 h",
    lessons: [
      "Building a representative test set",
      "Quality measures, failure cases, human review",
      "Model choice, tokens, caching, and when not to call an LLM",
    ],
    output: "Evaluation report + cost and latency sheet",
  },
  {
    module: 7,
    title: "Production readiness",
    duration: "~3 h",
    lessons: [
      "Deployment plan and observability",
      "Fallback and incident handling",
      "Kubernetes and cloud as supporting topics",
    ],
    output: "Deployable release plan with monitoring notes",
  },
  {
    module: 8,
    title: "Demo, review, and handover",
    duration: "~3 h",
    lessons: [
      "Running a customer demo",
      "Surviving a stakeholder and security review",
      "Handover pack and a reusable delivery playbook",
    ],
    output: "Final demo, runbook, playbook, and review notes",
  },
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
  "Architecture diagram and delivery notes",
  "Evaluation evidence (test set and quality notes)",
  "Security and compliance checklist",
  "Cost and latency tradeoff sheet",
  "Deployment and monitoring plan",
  "Handover runbook for the customer",
  "Reusable delivery playbook for the next engagement",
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
    body: "Tutorials show tools. This course covers discovery, evals, security, cost, handover, and a playbook on one continuous case.",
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
    a: "No. It is a recorded, self-paced course. You can start any day and watch the lessons on your own schedule. There are no fixed class times.",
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
    a: "Message on WhatsApp after enrollment. You get help on the labs and project while you are building.",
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
    q: "What are the prerequisites?",
    a: "Python and API basics. You should be comfortable writing and debugging code. We do not teach programming from zero.",
  },
  {
    q: "What do I get at the end?",
    a: "A complete project package: working demo, architecture, evaluation evidence, security checklist, cost sheet, deployment plan, handover runbook, and reusable playbook.",
  },
  {
    q: "Who teaches the course?",
    a: "Rajinikanth Vadla recorded every lesson and built the labs.",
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

export const FDE_SEO_BLOCK = {
  heading: "FDE course in India: what you are buying",
  paragraphs: [
    "If you searched for an FDE course, Forward Deployed Engineering course, or Forward Deployed AI Engineer training in India, this page is the recorded, self-paced course from Rajinikanth Vadla.",
    "You work one incomplete customer brief for an enterprise incident triage assistant across eight modules, from discovery through production readiness, including security and cost tradeoffs, a stakeholder review, and a reusable delivery playbook. Start any day, keep lifetime access, and get updates free.",
    "Prerequisite is Python and API basics. For the free FDE career map, see the Forward Deployed Engineer roadmap. For a longer MLOps through FDE path, see the masterclass.",
  ],
} as const;

const SITE_URL = "https://rajinikanthvadla.com";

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
    "Recorded, self-paced Forward Deployed AI Engineering course by Rajinikanth Vadla. Eight modules from customer discovery to production on an incident triage case, with labs, evals, security, cost, and a reusable playbook. Lifetime access.",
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
    "LLM evaluation",
    "Enterprise integration",
    "AI security checklist",
    "LLM cost and latency tradeoffs",
    "Production readiness",
    "AI handover and runbooks",
    "Reusable delivery playbooks",
  ],
  provider: {
    "@type": "Organization",
    name: "Rajinikanth Vadla Training",
    url: `${SITE_URL}/`,
    sameAs: [
      "https://www.youtube.com/@IamRajinikanthvadla",
      "https://www.linkedin.com/in/rajinikanth-vadla-4221281a4/",
    ],
  },
  instructor: { "@type": "Person", name: "Rajinikanth Vadla", url: `${SITE_URL}/` },
  // Add courseWorkload (e.g. "PT28H") once the final video hours are known.
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
  ...(FDE_COURSE.priceInr
    ? {
        offers: {
          "@type": "Offer",
          category: "Paid",
          price: String(FDE_COURSE.priceInr),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}${FDE_COURSE.path}`,
        },
      }
    : {}),
};

export const FDE_WEBPAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${FDE_COURSE.path}#webpage`,
  url: `${SITE_URL}${FDE_COURSE.path}`,
  name: "Forward Deployed AI Engineering Course (FDE) | Rajinikanth Vadla",
  description:
    "Recorded, self-paced FDE course by Rajinikanth Vadla. Eight modules from customer problem to production, hands-on labs, lifetime access.",
  isPartOf: { "@type": "WebSite", name: "Rajinikanth Vadla", url: `${SITE_URL}/` },
  about: { "@id": `${SITE_URL}${FDE_COURSE.path}#course` },
  primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/assets/og-image.jpg` },
  inLanguage: "en",
} as const;
