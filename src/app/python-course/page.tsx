import type { Metadata } from "next";
import Link from "next/link";
import {
  PRACTICE_TOPICS,
  PROJECT_LESSONS,
  PYTHON_LESSONS,
  PYTHON_OUTLINE,
  TOTAL_COURSE_MINUTES,
} from "@/lib/python-course";
import { SITE } from "@/lib/constants";
import CTASection from "@/components/CTASection";
import ContinueLearning from "@/components/python-course/ContinueLearning";
import CourseCurriculum, { type CourseModule } from "@/components/course/CourseOutline";
import {
  BTN_ON_DARK,
  BTN_PRIMARY,
  COURSE_CARD,
  CourseBody,

  CourseHero,
} from "@/components/course/CourseTemplate";
import { CourseCurriculumLayout, CourseEnrollCard } from "@/components/course/CourseEnrollment";
import { buildWeeks } from "@/lib/python-course/weeks";

const CANONICAL = `${SITE.url}/python-course/`;
const WEEKS = buildWeeks(PYTHON_OUTLINE);
const PYTHON_CURRICULUM: CourseModule[] = WEEKS.map((week) => ({
  n: week.number,
  title: week.title,
  when: `About ${Math.max(1, Math.round(week.minutes / 60))} h`,
  count: `${week.lessons.length} lessons`,
  learn: week.lessons.map((lesson) => ({ label: `${lesson.title} · ${lesson.minutes} min`, href: `/python-course/${lesson.slug}/` })),
  build: { label: "Week project", text: week.project },
}));

export const metadata: Metadata = {
  title: "Free Python Course for AI, ML and GenAI",
  description:
    `Free Python course for AI, ML and GenAI engineers: ${PYTHON_LESSONS.length} lessons with auto-checked exercises, ${PROJECT_LESSONS.length} GitHub projects, a browser compiler and a certificate.`,
  keywords: [
    "Rajinikanth Vadla",
    "free python course",
    "python for AI ML engineers",
    "python for generative AI",
    "python online compiler",
    "learn python from scratch",
    "python course with examples",
    "python for machine learning",
    "python for LLM engineers",
    "run python in browser",
    "python tutorial for beginners to advanced",
    "daily python challenge",
    "free python course certificate",
    "python projects for beginners",
    "python exercises with answers",
    "run llm locally with python",
    "python certificate download",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Free Python Course for AI, ML and GenAI | Rajinikanth Vadla",
    description:
      "From variables to a RAG bot. Exercises that check your answers, 4 projects for GitHub, and your first real AI call. By Rajinikanth Vadla.",
    url: CANONICAL,
    type: "website",
  },
  robots: { index: true, follow: true },
};

const FAQS = [
  {
    q: "Can I get a certificate?",
    a: "Yes. Every lesson ends with a short exercise that checks your answer automatically. Pass every Week 1 exercise (including its project) for the Foundations certificate, or every lesson for the full-course certificate. Enter your name and download a PNG with the instructor signature. Progress is stored in your browser on this device.",
  },
  {
    q: "Is this Python course really free?",
    a: "Yes. Every lesson, code example, daily challenge, certificate download, and the in-browser compiler are free to use with no signup. Paid live cohorts on MLOps, AIOps, and AI automation are separate programs.",
  },
  {
    q: "Do I need to install Python to follow along?",
    a: "Not to learn. Every lesson and exercise runs in your browser. The projects, the first real AI call, and the PyTorch and FastAPI lessons also give you complete files and steps to run on your own laptop, because employers expect you to know how.",
  },
  {
    q: "Is this suitable for complete beginners?",
    a: "Yes. Week 1 starts from what a variable is, one small step at a time. If you already write Python, jump to Week 4 for NumPy, pandas and scikit-learn, or Week 5 for LLM APIs, RAG and FastAPI. Week 6 holds the cheat sheets you can come back to.",
  },
  {
    q: "Which libraries can I run in the browser compiler?",
    a: "The browser supports the Python standard library, SQLite, NumPy, pandas, scikit-learn, and Matplotlib. PyTorch, FastAPI and real AI model calls cannot run in a browser tab, so those lessons give you a browser-safe version to practise here, plus a complete file and setup steps for your laptop.",
  },
  {
    q: "What projects will I build?",
    a: "Four, one at the end of each main module: a review sentiment checker, an ML experiment tracker (a mini MLflow), a spam message classifier with scikit-learn, and a bot that answers questions from your own notes using a free AI model on your laptop. Each one comes with a README and steps to put it on GitHub.",
  },
  {
    q: "How long does the course take?",
    a: `About ${Math.round(TOTAL_COURSE_MINUTES / 60)} hours across ${PYTHON_LESSONS.length} short lessons, laid out as 6 weeks. Around 30 minutes on most days is enough, and your progress saves on this device.`,
  },
  {
    q: "What should I learn after this course?",
    a: "Docker and Git, then a cloud platform, then the MLOps and LLMOps stack: MLflow, Kubernetes, vector databases, LangChain, and evaluation. The roadmaps on this site lay out the order.",
  },
];

export default function PythonCoursePage() {
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Free Python Course for AI, ML and GenAI Engineers",
    description:
      "Complete Python course from scratch to advanced for AI/ML and GenAI engineers, with real-time code examples and a built-in browser compiler.",
    provider: {
      "@type": "Person",
      name: "Rajinikanth Vadla",
      url: SITE.url,
    },
    url: CANONICAL,
    inLanguage: "en",
    isAccessibleForFree: true,
    teaches: PYTHON_LESSONS.map((lesson) => lesson.title),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${Math.round(TOTAL_COURSE_MINUTES / 60)}H`,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Free Python course", item: CANONICAL },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <CourseHero
        crumbs={[{ label: "All courses", href: "/courses/" }, { label: "Free Python course" }]}
        badge="Free · Nothing to install"
        badgeTone="blue"
        titleLead="Learn Python for"
        titleAccent="AI, ML and GenAI"
        subtitle="Short lessons with a live editor in your browser. Every lesson ends with an exercise that checks your answer, then you build real projects for your GitHub."
        meta={[
          { icon: "level", text: "Complete beginner" },
          { icon: "time", text: `About ${Math.round(TOTAL_COURSE_MINUTES / 60)} h at your pace` },
          { icon: "code", text: "Live editor in the browser" },
          { icon: "cert", text: "Free certificate" },
        ]}
        byline="Taught by Rajinikanth Vadla. No signup: your progress saves on this device."
        actions={
          <>
            <Link href={`/python-course/${PYTHON_LESSONS[0].slug}/`} className={BTN_PRIMARY} data-track="Python course: hero start">
              Start lesson 1 free <span aria-hidden>→</span>
            </Link>
            <a href="#weeks" className={BTN_ON_DARK}>
              See the 6-week path
            </a>
          </>
        }
        stats={[
          { v: "6", l: "weeks" },
          { v: `${PYTHON_LESSONS.length}`, l: "short lessons" },
          { v: `${PROJECT_LESSONS.length}`, l: "projects" },
          { v: "₹0", l: "cost" },
        ]}
        tabs={[
          { href: "#weeks", label: "Curriculum", icon: "curriculum" },
          { href: "#certificate", label: "Certificate", icon: "projects" },
          { href: "#practice", label: "Practice", icon: "overview" },
          { href: "#faq", label: "FAQs", icon: "faq" },
        ]}
        layers={[
          { label: "GenAI apps", note: "LLM calls and bots" },
          { label: "ML", note: "Spam filter project" },
          { label: "Real code", note: "Functions and classes" },
          { label: "Python basics", note: "Talk to Python" },
        ]}
      />

      <CourseCurriculumLayout
        id="weeks"
        curriculum={
          <CourseCurriculum
            modules={PYTHON_CURRICULUM}
            unit="Week"
            headingLead="Your 6-week"
            headingAccent="path"
            subline="About 30 minutes a day. Read a little, predict the output, run the code, then pass a quick exercise."
            learnLabel="Lessons"
          />
        }
        card={
          <CourseEnrollCard
            badge="Free course"
            title="Start learning today"
            sub="No signup · nothing to install"
            price="₹0"
            subPrice="Free forever · certificate included"
            cta={<ContinueLearning weeks={WEEKS} />}
            includes={[
              `${PYTHON_LESSONS.length} short lessons with a live editor`,
              "An exercise that checks every lesson",
              `${PROJECT_LESSONS.length} projects for your GitHub`,
              "Your first real AI call on your own laptop",
              "Downloadable certificate with your name",
            ]}
            proof={[
              { v: "6", l: "weeks" },
              { v: `${PROJECT_LESSONS.length}`, l: "projects" },
              { v: "₹0", l: "cost" },
            ]}
          />
        }
      />

      <CourseBody>

      <section id="certificate" className={`scroll-mt-24 ${COURSE_CARD}`}>
        <div>
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div>
              <span className="notion-eyebrow">
                <span className="notion-eyebrow-dot" />
                Finish and prove it
              </span>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
                Download your certificate with your name
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4 max-w-2xl">
                Pass every Week 1 exercise for a Foundations certificate, or the whole course for the complete
                certificate. Enter your name and download a PNG signed by Rajinikanth Vadla, ready for LinkedIn.
                Your GitHub projects are what recruiters will open, so link those too.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mb-6">
                <li>+ Your name printed on the certificate</li>
                <li>+ Instructor signature and photo</li>
                <li>+ Unique certificate ID</li>
                <li>+ Works on GitHub Pages (saved in your browser)</li>
              </ul>
              <Link href="/python-course/certificate/" className="notion-btn notion-btn--ink">
                Open certificate page &rarr;
              </Link>
            </div>
            <div className="border-2 border-slate-900 rounded-xl bg-white p-5 shadow-[4px_4px_0_#0f172a]">
              <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 mb-2">
                How students unlock it
              </p>
              <ol className="space-y-3 text-sm text-slate-700 leading-6">
                <li>
                  <span className="font-bold text-slate-900">1.</span> Read a lesson and run the tiny examples
                </li>
                <li>
                  <span className="font-bold text-slate-900">2.</span> Pass the exercise at the end (it checks your answer)
                </li>
                <li>
                  <span className="font-bold text-slate-900">3.</span> Finish Week 1 (with its project) or the full course
                </li>
                <li>
                  <span className="font-bold text-slate-900">4.</span> Enter your name and download the PNG
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="practice" className={`scroll-mt-24 ${COURSE_CARD}`}>
        <div>
          <div className="mb-8">
            <span className="notion-eyebrow">
              <span className="notion-eyebrow-dot" />
              Easy topic starts
            </span>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-2">
              Already know a topic?
            </h2>
            <p className="text-slate-700 max-w-2xl leading-relaxed">
              These short pages are doorways into the matching lesson. They are not a second copy of the lesson.
              New learners should start at lesson 1 instead.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRACTICE_TOPICS.map((topic) => (
              <Link
                key={topic.slug}
                href={`/python-course/learn/${topic.slug}/`}
                className="rounded-xl border-2 border-slate-900 bg-white p-4 hover:bg-[#fef9c3] transition-colors"
              >
                <p className="font-bold text-slate-900 leading-snug mb-1">{topic.title}</p>
                <p className="text-sm text-slate-600 leading-6 line-clamp-3">{topic.starterIdea}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className={`scroll-mt-24 ${COURSE_CARD}`}>
        <div>
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-8">Frequently asked questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="panel group">
                <summary className="flex items-start justify-between gap-4 p-5 cursor-pointer list-none font-display font-bold text-slate-900 leading-snug hover:text-blue-700 transition-colors">
                  {faq.q}
                  <span className="text-slate-400 text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-5 -mt-1 border-t-2 border-dashed border-slate-200 pt-4">
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="next" className={`scroll-mt-24 ${COURSE_CARD}`}>
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-4">Where to go after Python</h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            Python is stage one with Rajinikanth Vadla. Next: production MLOps in the live cohort, or study the free guides first.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <Link
              href="/enroll/"
              className="text-sm font-bold bg-orange-500 text-white border-2 border-slate-900 px-4 py-2 rounded-lg shadow-[2px_2px_0_#0f172a] hover:bg-orange-600"
            >
              Enroll · local pricing
            </Link>
            <Link
              href="/architecture/"
              className="text-sm font-semibold bg-white border-2 border-slate-900 px-4 py-2 rounded-lg shadow-[2px_2px_0_#0f172a] hover:bg-blue-50"
            >
              Architecture diagrams
            </Link>
            <Link
              href="/syllabus/"
              className="text-sm font-semibold bg-white border-2 border-slate-900 px-4 py-2 rounded-lg shadow-[2px_2px_0_#0f172a] hover:bg-blue-50"
            >
              Full syllabus
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { href: "/roadmap/ai-ml-engineer/", label: "AI/ML Engineer roadmap" },
              { href: "/roadmap/mlops-engineer/", label: "MLOps Engineer roadmap" },
              { href: "/roadmap/llmops-engineer/", label: "LLMOps Engineer roadmap" },
              { href: "/skills/python/", label: "Python skill guide" },
              { href: "/skills/fastapi/", label: "FastAPI" },
              { href: "/skills/rag/", label: "RAG" },
              { href: "/universe/", label: "AI Engineering Universe" },
              { href: "/courses/", label: "Live cohorts" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold bg-white border-2 border-slate-900 px-4 py-2 rounded-lg shadow-[2px_2px_0_#0f172a] hover:bg-blue-50"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      </CourseBody>

      <CTASection
        title="Learn production MLOps with the same trainer"
        subtitle="This Python course is free forever. Rajinikanth Vadla's live cohorts take you from Python into production ML, LLMOps, and AI agents, with mentorship and job support."
      />
    </>
  );
}
