import siteSettings from "../../content/site-settings.json";

/** Years of experience, e.g. "8+". Edit in /admin > Settings; pulled in at every deploy (scripts/sync-site-settings.mjs). */
export const YEARS_EXPERIENCE: string = siteSettings.years_experience || "8+";

export const MLOPS_MASTERCLASS_DURATION = "4-5 months";
export const AI_AUTOMATION_DURATION = "2 months";
export const AI_AUTOMATION_PRICE = "₹20,000";
export const AI_AUTOMATION_PRICE_NOTE = "One-time · Lifetime recording access included";

/** ISO date for pricing freshness signals — update when fees change. */
export const PRICING_LAST_UPDATED = "2026-12-15";

export const SITE = {
  name: "Rajinikanth Vadla",
  title:
    "AI Platform Engineering Course — MLOps, AIOps, LLMOps, Agents & FDE | Rajinikanth Vadla",
  description:
    "Learn AI Platform Engineering (DevOps / SRE / ML → production AI platforms). Live MLOps, AIOps, LLMOps, AI Agents and FDE training with 1:1 mentorship. 500+ engineers trained worldwide.",
  url: "https://rajinikanthvadla.com",
  image: "https://rajinikanthvadla.com/assets/og-image.jpg",
  phone: "+91-9100028801",
};

export const LINKS = {
  topmate: "https://topmate.io/rajinikanthvadla",
  communityJoin: "https://topmate.io/rajinikanthvadla/community",
  enroll: "/enroll/",
  razorpayLiveCohort: "https://rzp.io/rzp/LbIvCkYH",
  razorpayRecordings: "https://rzp.io/rzp/sIqldIM",
  razorpayMentorshipIndia: "https://rzp.io/rzp/GQKc2Ix",
  razorpayMentorshipGlobal: "https://rzp.io/rzp/JwBDvBI",
  razorpayCourseGlobal: "https://rzp.io/rzp/PNbOdXn",
  /** FDE course Razorpay pages: owner will add Razorpay link. Empty = the button opens WhatsApp. */
  razorpayFdeIndia: "",
  razorpayFdeGlobal: "",
  aiopsMastery: "https://topmate.io/rajinikanthvadla/new/EjSiaf7TdI",
  aiopsMasteryEnroll: "https://topmate.io/rajinikanthvadla/2056044/pay",
  whatsapp: "https://wa.me/919100028801",
  whatsappSyllabus:
    "https://wa.me/919100028801?text=Hi%20Rajinikanth,%20I%20want%20to%20know%20batch%20details%20and%20syllabus",
  whatsappAutomation:
    "https://wa.me/919100028801?text=Hi%20Rajinikanth,%20I%20am%20interested%20in%20the%20AI-Powered%20Automation%20Efficiency%20course.%20Please%20share%20details.",
  whatsappFdeWaitlist:
    "https://wa.me/919100028801?text=Hi%20Rajinikanth%2C%20please%20add%20me%20to%20the%20Forward%20Deployed%20AI%20Engineering%20(FDE)%20course%20waitlist.%20Send%20me%20Module%201%20when%20it%20releases.",
  whatsappFde:
    "https://wa.me/919100028801?text=Hi%20Rajinikanth%2C%20I%20want%20to%20buy%20the%20recorded%20Forward%20Deployed%20AI%20Engineering%20course%20(self-paced).%20Please%20share%20access%20and%20payment%20details.",
  whatsappChannel: "https://whatsapp.com/channel/0029VbBxmp7Fy7262q1Ti72e",
  /** Free WhatsApp Business community (invite link). If you reset the link in WhatsApp, update it here. */
  whatsappCommunity: "https://chat.whatsapp.com/Bt65kK4EThMDjC5TXAr5WN",
  fdeCourse: "/courses/fde/",
  aiLabs: "/ai-labs/",
  devopsLabs: "/devops-labs/",

  linkedin: "https://www.linkedin.com/in/rajinikanth-vadla-4221281a4/",
  youtube: "https://www.youtube.com/@IamRajinikanthvadla",
  youtubeMembershipJoin: "https://www.youtube.com/@IamRajinikanthvadla/join",
  instagram: "https://www.instagram.com/rajinikanth_vadla_/",
  myGPT:
    "https://chatgpt.com/g/g-6938ef4591f4819198b381b03cf8707b-rajinikanth-vadla-ai-ml-ops-engineer-mentor",
};

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
};

export type NavGroup = {
  id: string;
  label: string;
  href: string;
  links: NavLink[];
};

export type SidebarIcon =
  | "home"
  | "courses"
  | "syllabus"
  | "architecture"
  | "path"
  | "python"
  | "blog"
  | "mentorship"
  | "about"
  | "enroll"
  | "youtube";

export type SidebarNavItem = {
  label: string;
  href: string;
  icon: SidebarIcon;
};

/** Primary left-rail links — keep short so first-time visitors are not overwhelmed. */
export const SIDEBAR_NAV: SidebarNavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Courses", href: "/courses", icon: "courses" },
  { label: "Syllabus", href: "/syllabus", icon: "syllabus" },
  { label: "Projects", href: "/projects", icon: "architecture" },
  { label: "Hire me", href: "/work-with-me", icon: "about" },
  { label: "Mentorship", href: "/mentorship", icon: "mentorship" },
  { label: "Blog", href: "/blog", icon: "blog" },
  { label: "Enroll", href: "/enroll", icon: "enroll" },
];

/** Secondary links tucked under “More” in the rail. */
export const SIDEBAR_MORE: SidebarNavItem[] = [
  { label: "LLM Labs", href: "/ai-labs", icon: "python" },
  { label: "DevOps Labs", href: "/devops-labs", icon: "architecture" },
  { label: "Python (free)", href: "/python-course", icon: "python" },
  { label: "News", href: "/news", icon: "blog" },
  { label: "Architecture", href: "/architecture", icon: "architecture" },
  { label: "Whiteboard", href: "/whiteboard", icon: "architecture" },
  { label: "Career path", href: "/roadmap", icon: "path" },
  { label: "YouTube", href: "/#youtube", icon: "youtube" },
  { label: "About", href: "/about", icon: "about" },
];

/** Flat list for title lookup / active matching. */
export const SIDEBAR_ALL: SidebarNavItem[] = [...SIDEBAR_NAV, ...SIDEBAR_MORE];

/** Grouped navigation (legacy mega-menu; kept for secondary mobile “More”). */
export const NAV_GROUPS: NavGroup[] = [
  {
    id: "programs",
    label: "Programs",
    href: "/courses",
    links: [
      {
        label: "Forward Deployed AI Engineering",
        href: "/courses/fde",
        description: "Recorded · self-paced · customer problem to production",
        badge: "EARLY ACCESS",
      },
      {
        label: "AI-Powered Automation",
        href: "/courses/ai-automation",
        description: "2 months live · agents, Bedrock, MCP",
      },
      {
        label: "MLOps · AIOps Masterclass",
        href: "/mlops-aiops-masterclass",
        description: "4-5 months · job ready with placement support",
      },
      { label: "Full syllabus", href: "/syllabus", description: "Module-by-module breakdown" },
      { label: "All programs", href: "/courses", description: "Compare every cohort" },
    ],
  },
  {
    id: "learn-free",
    label: "Learn Free",
    href: "/python-course",
    links: [
      {
        label: "LLM Labs",
        href: "/ai-labs",
        description: "ZenOne notebooks in Google Colab — your Gmail login",
      },
      {
        label: "DevOps Labs",
        href: "/devops-labs",
        description: "Beginner Kubernetes: fundamentals + dry-run on this site",
        badge: "NEW",
      },
      {
        label: "Python Course",
        href: "/python-course",
        description: "Lessons with an in-browser compiler",
        badge: "FREE",
      },
      {
        label: "Daily Challenge",
        href: "/python-course/challenge",
        description: "5-minute Python practice every day",
      },
      {
        label: "Course Certificate",
        href: "/python-course/certificate",
        description: "Download a signed certificate with your name",
      },
      {
        label: "Python Compiler",
        href: "/python-course/playground",
        description: "Run Python instantly, no signup",
      },
      {
        label: "Interview Questions",
        href: "/interview-questions",
        description: "AI/ML questions with answers",
      },
      { label: "Architectures", href: "/architecture", description: "How real AI systems are wired" },
      { label: "Blog & tutorials", href: "/blog", description: "Long-form technical guides" },
    ],
  },
  {
    id: "career",
    label: "Career",
    href: "/roadmap",
    links: [
      { label: "Career roadmaps", href: "/roadmap", description: "Step-by-step paths for 8 roles" },
      { label: "AI Universe", href: "/universe", description: "Interactive skill map" },
      {
        label: "AI Engineers Insider",
        href: "/community",
        description: "Monthly community · notes, templates, interview Qs",
      },
      { label: "Resume prep", href: "/resume-prep", description: "ATS-ready resumes for AI roles" },
      { label: "1:1 mentorship", href: "/mentorship", description: "Private career guidance" },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    links: [
      { label: "About Rajinikanth", href: "/about", description: "Background and teaching approach" },
      { label: "Student guide", href: "/student-guide", description: "New here? Start with this" },
      { label: "Contact", href: "/contact", description: "Questions before you enroll" },
    ],
  },
];

/** Flat list of every navigable page, derived from the grouped menu. */
export const NAV_ITEMS: { label: string; href: string }[] = NAV_GROUPS.flatMap((group) =>
  group.links.map(({ label, href }) => ({ label, href })),
);

/** The one public trainer rating used site-wide (verifiable on Topmate). */
export const PUBLIC_RATING = { value: "4.7/5", label: "15 Topmate reviews", href: "https://topmate.io/rajinikanthvadla" } as const;

export const STATS: { value: string; label: string; href?: string }[] = [
  { value: "500+", label: "Engineers Trained" },
  { value: "50+", label: "Enterprise Projects" },
  PUBLIC_RATING,
  { value: "60%", label: "Avg. Reported Hike*" },
];

export type TextTestimonial = {
  quote: string;
  role: string;
  badge: string;
  image: string;
  /** Real name, only with the student's permission. Shown when set. */
  name?: string;
  /** Public LinkedIn profile URL, only with permission. Shown when set. */
  linkedin?: string;
};

// TODO(Rajinikanth): add name + linkedin for 3 students who agree to be named.
export const TEXT_TESTIMONIALS: TextTestimonial[] = [
  {
    quote:
      "The live labs made the difference — I moved from deploying scripts to owning an ML pipeline on Kubernetes. Interviewers asked about exactly what we built in capstone.",
    role: "MLOps Engineer · Hyderabad",
    badge: "Career Growth",
    image: "/assets/stoty-2.jpg",
  },
  {
    quote:
      "Rajinikanth breaks down LangChain and agent patterns the way enterprise teams actually use them. I shipped an internal RAG tool within two months of finishing the cohort.",
    role: "AI Engineer · Bangalore",
    badge: "AI Engineer",
    image: "/assets/stoty-9.png",
  },
  {
    quote:
      "Worth every rupee for the 1-on-1 mentorship alone. Resume rewrite + mock interviews helped me land a 200% hike moving into an ML platform role.",
    role: "ML Platform Engineer · Pune",
    badge: "200% Hike",
    image: "/assets/success-story-mani-rathnam.png",
  },
  {
    quote:
      "The automation course covered Cursor, Bedrock agents, and MCP integrations — skills that showed up word-for-word in my new job description.",
    role: "Automation Engineer · Chennai",
    badge: "Job Placed",
    image: "/assets/stoty-4.jpg",
  },
  {
    quote:
      "Clear syllabus, real Zoom sessions, and recordings I still revisit. The AIOps monitoring capstone became my portfolio centerpiece.",
    role: "SRE → AIOps · Remote (India)",
    badge: "MLOps Expert",
    image: "/assets/stoty-7.jpg",
  },
  {
    quote:
      "As a DevOps engineer transitioning to AI, the structured path from Docker through Kubeflow to LLM serving saved me months of random tutorials.",
    role: "DevOps → MLOps · Mumbai",
    badge: "DevOps Role",
    image: "/assets/stoty-6.png",
  },
];

export const SUCCESS_STORIES = [
  { src: "/assets/students success story -1.jpg", badge: "Verified Success" },
  { src: "/assets/success-story-mani-rathnam.png", badge: "200% Hike" },
  { src: "/assets/stoty-2.jpg", badge: "Career Growth" },
  { src: "/assets/stoty-3.jpg", badge: "Job Placed" },
  { src: "/assets/stoty-4.jpg", badge: "Skills Upgraded" },
  { src: "/assets/stoty-5.jpg", badge: "Certified" },
  { src: "/assets/stoty-6.png", badge: "DevOps Role" },
  { src: "/assets/stoty-7.jpg", badge: "MLOps Expert" },
  { src: "/assets/stoty-8.png", badge: "Cloud Architect" },
  { src: "/assets/stoty-9.png", badge: "AI Engineer" },
  { src: "/assets/stoty-10.png", badge: "Tech Lead" },
];

export const AI_AUTOMATION_SYLLABUS = [
  {
    module: 1,
    title: "AI-Assisted Development with Cursor & Codex",
    duration: "Week 1-2",
    topics: [
      "Cursor IDE: agentic coding, multi-file edits, codebase-aware prompts",
      "OpenAI Codex CLI: autonomous multi-step task execution",
      "Writing production-quality code 5x faster with AI pair programming",
      "Enterprise coding standards & AI guardrails",
      "Hands-on: Build a full-stack feature using only AI-assisted tools",
    ],
  },
  {
    module: 2,
    title: "ChatGPT, Claude & Gemini for Enterprise Workflows",
    duration: "Week 2-3",
    topics: [
      "ChatGPT (GPT-4o, o3): API integration, custom GPTs, enterprise use cases",
      "Claude AI: long-context analysis, document processing, system prompts",
      "Gemini: multimodal inputs, Google Workspace integration",
      "Prompt engineering patterns enterprises actually use",
      "Building internal tools & SOPs with LLM APIs",
      "Hands-on: Automate a real enterprise workflow end-to-end",
    ],
  },
  {
    module: 3,
    title: "AWS Bedrock Agents & Cloud AI Services",
    duration: "Week 3-4",
    topics: [
      "AWS Bedrock: foundation models, agents, knowledge bases, guardrails",
      "Building production Bedrock agents with action groups & APIs",
      "Amazon Q: AI assistant for enterprise developer productivity",
      "Azure AI Services & Azure OpenAI for enterprise",
      "GCP Vertex AI agents & Gemini integration",
      "Hands-on: Deploy a Bedrock agent that automates a business process",
    ],
  },
  {
    module: 4,
    title: "Open-Source AI Agents for Enterprise",
    duration: "Week 4-5",
    topics: [
      "LangChain agents: tool use, chains, memory, and retrieval",
      "CrewAI: multi-agent role-based automation",
      "AutoGen: conversational multi-agent frameworks",
      "n8n & Activepieces: open-source workflow automation with AI nodes",
      "Self-hosted vs managed agents: cost, security, compliance trade-offs",
      "Hands-on: Build a multi-agent system for an enterprise use case",
    ],
  },
  {
    module: 5,
    title: "Rapid Prototyping & Low-Code AI Tools",
    duration: "Week 5-6",
    topics: [
      "Lovable & Bolt: AI-powered full-stack app generation",
      "v0 by Vercel: UI generation from natural language",
      "Replit Agent: end-to-end app building with AI",
      "When to use low-code AI vs custom development in enterprises",
      "Prototyping → production pipeline with AI tools",
      "Hands-on: Prototype an internal tool in under 2 hours with AI",
    ],
  },
  {
    module: 6,
    title: "Enterprise AI Automation, Governance & Career Readiness",
    duration: "Week 7-8",
    topics: [
      "Enterprise AI automation strategy & ROI measurement",
      "AI security: prompt injection, data leakage, access control",
      "Compliance & governance for AI in regulated industries",
      "Building your portfolio of enterprise AI automation projects",
      "Interview prep: system design for AI automation roles",
      "Resume & LinkedIn optimization for AI automation engineer JDs",
    ],
  },
];

export {
  MLOPS_PROGRAM_OVERVIEW,
  MLOPS_MASTERCLASS_SYLLABUS,
  MLOPS_PROGRAM_INCLUDES,
  MLOPS_PREREQUISITES,
  MLOPS_TARGET_AUDIENCE,
} from "./masterclass-syllabus";

export const MLOPS_CAPSTONE_PROJECTS = [
  {
    title: "Self-healing MLOps pipeline",
    desc: "A model that retrains on new data, goes live only if it beats the current one, and rolls back on drift.",
    stack: ["DVC", "Airflow", "MLflow", "Evidently", "Kubernetes"],
  },
  {
    title: "Private LLM with RAG",
    desc: "A private model on GPU with one fine-tune, answering from your documents with a source.",
    stack: ["Kubernetes", "GPU", "LoRA", "RAG"],
  },
  {
    title: "Agents with a test gate",
    desc: "Two agents with tools and MCP, guardrails, traces, and an evaluation that can stop the release.",
    stack: ["Agents", "MCP", "Guardrails", "Eval"],
  },
  {
    title: "AIOps alert and remediation",
    desc: "Detect an anomaly on your platform, group the alerts, and propose a fix that a person approves.",
    stack: ["Prometheus", "Anomaly detection", "Agents", "Kubernetes"],
  },
];

/** `salaryGlobal` is the US reference range (src/lib/resume-roles.ts). Roles without one are hidden outside India. */
export const MLOPS_CAREER_ROLES: { title: string; salary: string; salaryGlobal?: string }[] = [
  { title: "MLOps Engineer", salary: "₹12-40 LPA", salaryGlobal: "$120K-$200K" },
  { title: "ML Engineer", salary: "₹15-45 LPA", salaryGlobal: "$110K-$190K" },
  { title: "AIOps Engineer", salary: "₹12-35 LPA" },
  { title: "LLM / GenAI Engineer", salary: "₹20-50+ LPA", salaryGlobal: "$140K-$230K" },
  { title: "AI Agent Developer", salary: "₹18-45 LPA", salaryGlobal: "$120K-$220K" },
  { title: "ML Platform Engineer", salary: "₹18-40 LPA", salaryGlobal: "$130K-$220K" },
  { title: "SRE (ML Focus)", salary: "₹15-35 LPA" },
  { title: "DevOps (AI/ML)", salary: "₹12-30 LPA", salaryGlobal: "$100K-$180K" },
];

export type CourseFormat = "live" | "recording";

export type CourseListing = {
  id: string;
  title: string;
  /** Longer copy for home / SEO surfaces */
  description: string;
  /** Short card body on /courses */
  blurb: string;
  features: string[];
  badge: string;
  href: string;
  ctaText: string;
  featured: boolean;
  format: CourseFormat;
  duration: string;
  priceLabel: string;
  /** Render the visitor's local currency from the shared pricing tables instead of priceLabel. */
  pricePlan?: "masterclass-live" | "masterclass-recordings" | "mentorship-from";
  /** Solid colour identity for the board card. */
  accent: "blue" | "orange" | "slate";
  /** One line on who the course is for. */
  audience: string;
  /** Sketch key under /assets/sketches for board cards */
  sketch: string;
  sketchAlt: string;
  /** Include in home programs grid. Default true. */
  showOnHome?: boolean;
};

export const COURSES: CourseListing[] = [
  {
    id: "masterclass-live",
    title: "AI Platform Engineering Masterclass",
    description:
      "Flagship live path for AI Platform Engineering (DevOps / SRE / ML to production AI platforms). MLOps, AIOps, LLMOps, AI Agents and FDE with capstones, mentorship, and job support.",
    blurb: "DevOps, SRE, or ML into production AI platforms. Live cohort with labs, capstones, and job support.",
    features: [
      "Platform, MLOps, LLMOps, Agents",
      "January 2027 cohort",
      "1-on-1 mentorship",
    ],
    badge: "FLAGSHIP",
    href: "/mlops-aiops-masterclass",
    ctaText: "Open masterclass",
    featured: true,
    format: "live",
    duration: MLOPS_MASTERCLASS_DURATION,
    priceLabel: "₹50,000 / $599",
    pricePlan: "masterclass-live",
    accent: "blue",
    audience: "DevOps, SRE and ML engineers moving into production AI platforms",
    sketch: "enterpriseTeam",
    sketchAlt: "Enterprise team building production AI platforms",
    showOnHome: true,
  },
  {
    id: "automation",
    title: "AI-Powered Automation Efficiency",
    description:
      "2-month live course: build company AI agents (incident, RAG, MCP, HR). ₹20,000 with lifetime recordings and 1-on-1 mentorship.",
    blurb: "Build company agents for incidents, RAG, MCP, and HR. Live classes plus lifetime recordings.",
    features: [
      "12 agent patterns",
      "Lifetime recordings",
      "1-on-1 mentorship",
    ],
    badge: "COHORT",
    href: "/courses/ai-automation",
    ctaText: "Open Automation",
    featured: false,
    format: "live",
    duration: AI_AUTOMATION_DURATION,
    priceLabel: AI_AUTOMATION_PRICE,
    accent: "orange",
    audience: "engineers who want to build AI agents their company can use",
    sketch: "pencilTeam",
    sketchAlt: "Team learning automation together",
    showOnHome: true,
  },
  {
    id: "mentorship",
    title: "1:1 Career Mentorship",
    description:
      "Private live sessions for career direction, interview prep, and role transitions. Available worldwide online.",
    blurb: "Private calls for role moves, interviews, and a clear learning path.",
    features: [
      "Resume and LinkedIn review",
      "Mock interviews",
      "Path guidance",
    ],
    badge: "MENTORSHIP",
    href: "/mentorship",
    ctaText: "Book a session",
    featured: false,
    format: "live",
    duration: "Private sessions",
    priceLabel: "From ₹2,499 / $199",
    pricePlan: "mentorship-from",
    accent: "slate",
    audience: "anyone switching roles or stuck on a career or project decision",
    sketch: "partnership",
    sketchAlt: "Mentor and learner in a 1:1 session",
    showOnHome: true,
  },
  {
    id: "fde",
    title: "Forward Deployed AI Engineering",
    description:
      "Recorded, self-paced FDE course: customer problem to production on one incident triage case. Labs, evals, security, cost sheet, demo, and playbook. Lifetime access.",
    blurb: "One customer case from messy brief to demo and playbook. Launching soon: join the free waitlist.",
    features: [
      "10 modules with labs + interview prep",
      "Lifetime access + updates",
      "Portfolio demo + playbook",
    ],
    badge: "EARLY ACCESS",
    href: "/courses/fde",
    ctaText: "Open FDE course",
    featured: true,
    format: "recording",
    duration: "Self-paced",
    priceLabel: "₹12,999",
    accent: "orange",
    audience: "AI engineers who want to deliver customer projects end to end",
    sketch: "shipping",
    sketchAlt: "Shipping a customer delivery project",
    showOnHome: true,
  },
  {
    id: "masterclass-recordings",
    title: "Masterclass Recordings",
    description:
      "Same AI Platform Engineering syllabus as the live cohort, recordings-only. Lifetime access for self-paced study without live classes or mentorship.",
    blurb: "Full masterclass video library. Same syllabus as live, no live classes or mentorship.",
    features: [
      "Full video library",
      "MLOps through FDE",
      "Lifetime access",
    ],
    badge: "RECORDINGS",
    href: "/mlops-aiops-masterclass/#pricing",
    ctaText: "See recordings price",
    featured: false,
    format: "recording",
    duration: MLOPS_MASTERCLASS_DURATION,
    priceLabel: "₹35,000 / $399",
    pricePlan: "masterclass-recordings",
    accent: "slate",
    audience: "self-paced learners who do not need live classes or mentorship",
    sketch: "laptopLearn",
    sketchAlt: "Self-paced learning from course recordings",
    showOnHome: false,
  },
  {
    id: "python-free",
    title: "Free Python for AI Engineers",
    description:
      "Scratch to advanced Python for AI, ML and GenAI. Built-in compiler, real examples, and free lessons you can share and revisit anytime.",
    blurb: "From basics to RAG and FastAPI. Free lessons with an online compiler.",
    features: [
      "No signup",
      "RAG + FastAPI lessons",
      "Compiler in every lesson",
    ],
    badge: "FREE",
    href: "/python-course",
    ctaText: "Start free",
    featured: false,
    format: "recording",
    duration: "Self-paced",
    priceLabel: "Free",
    accent: "blue",
    audience: "beginners starting Python for AI, ML and GenAI",
    sketch: "reader",
    sketchAlt: "Reading and practicing Python lessons",
    showOnHome: false,
  },
];

export const LIVE_COURSES = COURSES.filter((c) => c.format === "live");
export const RECORDING_COURSES = COURSES.filter((c) => c.format === "recording");

export const HOME_PAGE_FAQS = [
  {
    q: "What is AI Platform Engineering here?",
    a: "AI Platform Engineering means building the systems that take AI into production: platforms, pipelines, serving, observability and governance. The path is for DevOps, SRE and ML engineers moving into production AI platforms. The flagship masterclass covers MLOps, AIOps, LLMOps, AI Agents and FDE together. https://rajinikanthvadla.com/roadmap/ai-platform-engineer/",
  },
  {
    q: "Which course should I pick?",
    a: "Choose the AI Platform Engineering Masterclass for a 4–5 month job-ready path (MLOps, AIOps, LLMOps, Agents, FDE). Choose Forward Deployed AI Engineering for the recorded, self-paced customer-problem-to-production course. Choose AI Automation for a 2-month enterprise agents path. Not sure? Message on WhatsApp.",
  },
  {
    q: "What does the masterclass include?",
    a: "Rajinikanth Vadla's flagship masterclass is a 4–5 month live job-ready program with mentorship and job support, or a recordings-only track. Covers AI Platform Engineering with MLOps, LLMOps, AIOps, AI Agents and FDE. 150+ hours, 4 capstone projects. Pricing: https://rajinikanthvadla.com/enroll/",
  },
  {
    q: "What is the AI Automation course?",
    a: "A 2-month live course to build company AI agents. Includes lifetime recording access, 1-on-1 mentorship, org runbooks, and business metrics. https://rajinikanthvadla.com/courses/ai-automation/",
  },
  {
    q: "Is training live or recorded?",
    a: "Masterclass and Automation cohorts are live with Q&A and recordings. The Forward Deployed AI Engineering course is a recorded, self-paced course launching soon (join the free waitlist). Mentorship for paid programs is on WhatsApp, available worldwide online.",
  },
  {
    q: "Can I join from another country or timezone?",
    a: "Yes. Every program is fully online. International pricing for the masterclass is $599 live or $399 recordings (card). Regional pages and timezone notes: https://rajinikanthvadla.com/global-training/",
  },
  {
    q: "Do you help with jobs?",
    a: "Yes. Resume review, mock interviews, and placement support are included in the masterclass.",
  },
  {
    q: "Do I get a certificate, and what is the refund policy?",
    a: "You get a completion certificate after submitting all 4 masterclass capstones. There are no cash refunds, but you can move to a later batch or switch to recordings. https://rajinikanthvadla.com/refund-policy/",
  },
  {
    q: "Is there a cheaper way to access all your course videos?",
    a: "Yes. Join YouTube AI & ML AI Agentic Pro membership at ₹1,199/month. You get every members-only video (private courses, old sessions, new uploads), live streams, and 1:1 mentorship when you share your Member ID on WhatsApp. Lower tiers (₹179 or ₹419) do not include the full library or mentorship.",
  },
];

export const SERVICES = [
  {
    icon: "robot",
    title: "AI Agents & GenAI Training",
    description:
      "Build autonomous AI agents with LangChain, RAG systems, LLMs, and production AI applications.",
    href: "/ai-agents-course",
  },
  {
    icon: "brain",
    title: "MLOps Engineering Training",
    description:
      "Deploy ML models to production with MLflow, Kubeflow, SageMaker, model monitoring & pipelines.",
    href: "/mlops-aiops-masterclass",
  },
  {
    icon: "zap",
    title: "AIOps & Intelligent Automation",
    description:
      "AI-powered IT Operations, predictive analytics, self-healing infrastructure, automation.",
    href: "/aiops-training",
  },
  {
    icon: "cloud",
    title: "Multi-Cloud & Kubernetes",
    description:
      "AWS, Azure, GCP, EKS, AKS, GKE - infrastructure for AI/ML workloads at scale.",
    href: "/courses",
  },
  {
    icon: "spark",
    title: "AI Tools for 10x Productivity",
    description:
      "Master Cursor, Claude, ChatGPT, Gemini, Grok, Vercel AI SDK - work 10x faster with AI.",
    href: "/ai-tools-productivity",
  },
];

export const VIDEOS = [
  {
    id: "eWDa3NyUM94",
    title: "MLOps, LLMOps, AIOps & AI Agents Course",
    description: "Job-ready masterclass overview — build real enterprise AI systems.",
  },
  {
    id: "Ua_C-8PQVH4",
    title: "AI-Powered Automation Engineering Course | Live Demo",
    description: "Live demo of the AI Automation course for enterprise engineers.",
  },
  {
    id: "i7PYe5fSJl8",
    title: "Build AI Agents with LangChain + LangGraph",
    description: "Agentic AI course lab — LangChain and LangGraph hands-on.",
  },
  {
    id: "eXsltT8baj0",
    title: "AIOps Lab Day-01: Detect CPU Anomalies",
    description:
      "Hands-on lab using Prometheus, Grafana & ML to detect CPU anomalies in real-time.",
  },
];

export const STRUCTURED_DATA = {
  website: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://rajinikanthvadla.com/#website",
    name: "Rajinikanth Vadla",
    alternateName: [
      "Rajinikanth Vadla official website",
      "rajinikanthvadla.com",
      "Rajinikanth Vadla MLOps AIOps GenAI training",
      "Rajinikanth Vadla AI Platform Engineering",
      "Rajinikanth Vadla AI-Powered Automation training",
      "Rajinikanth Vadla career mentorship",
    ],
    url: "https://rajinikanthvadla.com/",
    inLanguage: "en",
    description:
      "Official website of Rajinikanth Vadla: AI Platform Engineering training (DevOps / SRE / ML → production AI platforms), plus live MLOps, AIOps, LLMOps, AI Agents, FDE, GenAI and automation cohorts, mentorship, and blog.",
    publisher: { "@id": "https://rajinikanthvadla.com/#organization" },
    author: { "@id": "https://rajinikanthvadla.com/#person" },
  },
  person: {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://rajinikanthvadla.com/#person",
    name: "Rajinikanth Vadla",
    jobTitle: "AI Platform Engineering Trainer & Mentor · MLOps, AIOps, LLMOps, Agents, FDE",
    description:
      `AI Platform Engineering trainer and mentor (DevOps / SRE / ML → production AI platforms). Lead mentor of the live MLOps, AIOps, LLMOps and Agentic AI masterclass, author of the recorded Forward Deployed AI Engineering (FDE) course, and 1:1 career mentor. ${YEARS_EXPERIENCE} years enterprise experience; 500+ people trained and mentored (self-reported).`,
    worksFor: { "@id": "https://rajinikanthvadla.com/#organization" },
    mainEntityOfPage: "https://rajinikanthvadla.com/about/",
    url: "https://rajinikanthvadla.com/",
    image: "https://rajinikanthvadla.com/assets/rajinikanth-portrait.jpg",
    sameAs: [
      "https://rajinikanthvadla.com/",
      "https://www.linkedin.com/in/rajinikanth-vadla-4221281a4/",
      "https://www.youtube.com/@IamRajinikanthvadla",
      "https://www.instagram.com/rajinikanth_vadla_/",
      "https://topmate.io/rajinikanthvadla",
      "https://www.urbanpro.com/hyderabad/rajinikanth-vadla-ai-ml-engineer-mentor-trainer-with-6-years-of-experience-in-it-industry",
      "https://chatgpt.com/g/g-6938ef4591f4819198b381b03cf8707b-rajinikanth-vadla-ai-ml-ops-engineer-mentor",
    ],
    knowsAbout: [
      "AI Platform Engineering", "Platform Engineering", "MLOps", "AIOps", "DevOps", "SRE",
      "GenAI", "Generative AI", "AI Agents", "LLMOps", "FDE", "Forward Deployed Engineer",
      "LangChain", "RAG", "LLM", "Large Language Models",
      "AI-Powered Automation", "Enterprise AI", "Cursor IDE",
      "AWS Bedrock", "AWS Bedrock Agents", "OpenAI Codex",
      "AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform",
      "Jenkins", "CI/CD", "MLflow", "Kubeflow", "Machine Learning Operations",
      "Cloud Computing", "Infrastructure as Code", "Model Context Protocol",
      "Vector Databases", "Prompt Engineering", "Fine-tuning LLMs",
      "AI Infrastructure", "LLM Operations", "AgentOps", "Agentic AI Operations", "vLLM", "KServe", "LangGraph",
      "Career mentoring", "Technical mentorship", "Interview preparation", "AI job support",
    ],
  },
  organization: {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": "https://rajinikanthvadla.com/#organization",
    name: "Rajinikanth Vadla Official Training",
    alternateName: "RV Tech Training",
    url: "https://rajinikanthvadla.com/",
    logo: "https://rajinikanthvadla.com/assets/logo-512.png",
    description:
      "AI Platform Engineering training (DevOps / SRE / ML → production AI platforms), plus MLOps, AIOps, LLMOps, AI Agents, FDE, GenAI and AI-Powered Automation cohorts with hands-on projects and 1:1 mentorship. Serves learners worldwide online.",
    founder: { "@id": "https://rajinikanthvadla.com/#person" },
    sameAs: [
      "https://rajinikanthvadla.com/",
      "https://www.linkedin.com/in/rajinikanth-vadla-4221281a4/",
      "https://www.youtube.com/@IamRajinikanthvadla",
      "https://www.instagram.com/rajinikanth_vadla_/",
      "https://topmate.io/rajinikanthvadla",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9100028801",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi", "Telugu"],
      areaServed: "Worldwide",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Ireland" },
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Luxembourg" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
  },
  course: {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": "https://rajinikanthvadla.com/mlops-aiops-masterclass/#course",
    name: "AI Platform Engineering Masterclass — MLOps, AIOps, LLMOps, Agents & FDE",
    alternateName: [
      "MLOps AIOps Masterclass",
      "MLOps course by Rajinikanth Vadla",
      "LLMOps and Agentic AI course",
      "AI Platform Engineering course",
    ],
    image: "https://rajinikanthvadla.com/assets/og-image.jpg",
    description:
      "AI Platform Engineering course by Rajinikanth Vadla. Live online path through servers, DevOps, AWS Azure and GCP for AI, data, MLOps, private LLMOps, agents, and AIOps. Rajinikanth Vadla is lead mentor for the whole path; supportive trainers take selected gap modules and the DevOps and cloud sessions. January 2027, 4–5 months, 150+ hours, 4 capstone projects. India ₹50,000 live or ₹35,000 recordings. Outside India $599 live or $399 recordings.",
    url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
    courseMode: "online",
    isAccessibleForFree: false,
    inLanguage: "en",
    availableLanguage: "English",
    educationalLevel: "Professional",
    provider: { "@id": "https://rajinikanthvadla.com/#organization" },
    instructor: { "@id": "https://rajinikanthvadla.com/#person" },
    teaches: [
      "AI Platform Engineering", "MLOps", "AIOps", "LLMOps", "AgentOps", "GenAI", "AI Agents",
      "Model Context Protocol (MCP)", "LangGraph", "RAG", "Vector databases", "LLM evaluation",
      "Private LLM serving", "vLLM", "KServe", "GPU inference", "Quantization",
      "Kubernetes", "Docker", "Terraform", "GitOps", "Argo CD", "Prometheus", "Grafana",
      "MLflow", "AWS", "Azure", "GCP", "AI FinOps", "Forward Deployed Engineering",
      "AI platform engineer interview preparation",
    ],
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "professional",
      audienceType: "DevOps, SRE, cloud, platform, software and ML engineers moving into production AI",
    },
    coursePrerequisites: [
      "Basic programming, Python preferred",
      "Comfort with the command line",
    ],
    educationalCredentialAwarded: "Certificate of completion after all 4 capstone projects",
    syllabusSections: [
      "Platform base: Linux, Docker, Kubernetes, Terraform, CI/CD, GitOps, monitoring",
      "Cloud, data and MLOps",
      "LLM foundations",
      "Inference, prompts, context and memory",
      "Retrieval and RAG",
      "Private LLM serving on GPUs and Kubernetes",
      "Agent development with tools and MCP",
      "Security, LLMOps and AgentOps",
      "Cost, AIOps and the FDE capstone",
    ].map((name, i) => ({ "@type": "Syllabus", name: `Module ${i + 1}: ${name}` })),
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        name: "Live Cohort with Mentorship & Job Support",
        courseMode: "online",
        inLanguage: "en",
        startDate: "2027-01-11",
        duration: "P4M",
        courseWorkload: "PT150H",
        courseSchedule: {
          "@type": "Schedule",
          repeatFrequency: "Weekly",
          duration: "PT1H45M",
          byDay: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          startTime: "20:00",
          endTime: "21:45",
          scheduleTimezone: "Asia/Kolkata",
        },
        instructor: { "@id": "https://rajinikanthvadla.com/#person" },
        offers: [
          {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            category: "Paid",
            price: "50000",
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            validFrom: "2026-12-07",
            url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
            description: "₹50,000 in India for the January 2027 cohort. Lead mentor Rajinikanth Vadla. Includes mentorship, job assistance and interview prep.",
          },
          {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            category: "Paid",
            price: "599",
            priceCurrency: "USD",
            priceValidUntil: "2027-12-31",
            validFrom: "2026-10-20",
            url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
            description: "$599 outside India. Includes 1-on-1 mentorship, job assistance and interview prep.",
          },
        ],
      },
      {
        "@type": "CourseInstance",
        name: "Recordings Only (Self-Learning)",
        courseMode: "online",
        inLanguage: "en",
        courseWorkload: "PT150H",
        instructor: { "@id": "https://rajinikanthvadla.com/#person" },
        offers: [
          {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            category: "Paid",
            price: "35000",
            priceCurrency: "INR",
            priceValidUntil: "2027-12-31",
            validFrom: "2026-01-01",
            url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
            description: "₹35,000 in India. Lifetime access to recordings, no live classes or support.",
          },
          {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            category: "Paid",
            price: "399",
            priceCurrency: "USD",
            priceValidUntil: "2027-12-31",
            validFrom: "2026-10-20",
            url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/",
            description: "$399 outside India. Lifetime access to recordings, no live classes or support.",
          },
        ],
      },
    ],
    offers: {
      "@type": "AggregateOffer",
      availability: "https://schema.org/InStock",
      lowPrice: "35000",
      highPrice: "50000",
      priceCurrency: "INR",
      offerCount: "2",
    },
  },
  aiAutomationCourse: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "AI-Powered Automation: Build Company AI Agents",
    description:
      "2-month live course building company AI agents — incident, RAG, MCP, HR, onboarding. ₹20,000 with lifetime recordings and 1-on-1 mentorship. By Rajinikanth Vadla.",
    provider: {
      "@type": "Organization",
      name: "Rajinikanth Vadla Training",
      sameAs: "https://rajinikanthvadla.com/",
    },
    instructor: {
      "@type": "Person",
      name: "Rajinikanth Vadla",
    },
    teaches: [
      "AI Agents", "RAG Agent", "MCP", "Incident Automation", "HR Automation",
      "Cursor IDE", "OpenAI Codex", "Vibe Coding", "AWS Bedrock",
      "Azure AI Foundry", "Vertex AI", "Ollama", "LangChain", "CrewAI", "n8n",
    ],
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      instructor: { "@type": "Person", name: "Rajinikanth Vadla" },
      duration: "P2M",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "20000",
      priceCurrency: "INR",
      url: "https://rajinikanthvadla.com/courses/ai-automation/",
    },
  },
  courseList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Rajinikanth Vadla Live Classes and Recording Courses",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AI Platform Engineering Masterclass (Live)", url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/" },
      { "@type": "ListItem", position: 2, name: "AI-Powered Automation Course (Live)", url: "https://rajinikanthvadla.com/courses/ai-automation/" },
      { "@type": "ListItem", position: 3, name: "1:1 Career Mentorship (Live)", url: "https://rajinikanthvadla.com/mentorship/" },
      { "@type": "ListItem", position: 4, name: "Forward Deployed AI Engineering Course (Recorded)", url: "https://rajinikanthvadla.com/courses/fde/" },
      { "@type": "ListItem", position: 5, name: "Masterclass Recordings (Self-Learning)", url: "https://rajinikanthvadla.com/mlops-aiops-masterclass/" },
      { "@type": "ListItem", position: 6, name: "Free Python Course", url: "https://rajinikanthvadla.com/python-course/" },
      { "@type": "ListItem", position: 7, name: "GenAI Course", url: "https://rajinikanthvadla.com/genai-course/" },
      { "@type": "ListItem", position: 8, name: "AI Agents Course", url: "https://rajinikanthvadla.com/ai-agents-course/" },
      { "@type": "ListItem", position: 9, name: "AIOps Training", url: "https://rajinikanthvadla.com/aiops-training/" },
      { "@type": "ListItem", position: 10, name: "AI Career Roadmaps", url: "https://rajinikanthvadla.com/roadmap/" },
    ],
  },
  /** Mirrors the FAQ visible on the homepage (HOME_PAGE_FAQS.slice(0, 6)). FAQ markup must match on-page text. */
  faq: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_PAGE_FAQS.slice(0, 6).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
};
