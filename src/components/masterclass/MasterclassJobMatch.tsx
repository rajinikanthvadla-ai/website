import { MLOPS_JOB_MATCH } from "@/lib/masterclass-syllabus";

const ROLE_PATHS = [
  {
    role: "DevOps, SRE & infrastructure",
    outcome: "Run GPU workloads and diagnose failures across the platform, serving stack and AI applications.",
    modules: [1, 6, 8, 10],
  },
  {
    role: "Platform engineering",
    outcome: "Build the Kubernetes, GitOps and model gateway foundations that application teams can deploy on.",
    modules: [1, 2, 6, 9],
  },
  {
    role: "Software & backend engineering",
    outcome: "Build model APIs, document search with citations, and agents with tool permissions and approval steps.",
    modules: [4, 5, 7, 8],
  },
  {
    role: "ML & data engineering",
    outcome: "Version data, run pipelines on Airflow and Databricks, retrain with a promotion gate, monitor drift, and fine-tune an LLM.",
    modules: [3, 5, 6, 8],
  },
];

const JOB_EXAMPLES = [
  { name: "Sarvam AI infrastructure", href: "https://jobs.ashbyhq.com/sarvam/fcb15601-6440-41f7-aa79-b9992057a4b2/" },
  { name: "Zscaler AI platform", href: "https://job-boards.greenhouse.io/zscaler/jobs/5278563007" },
  { name: "Sigmoid MLOps and LLMOps", href: "https://job-boards.greenhouse.io/sigmoid/jobs/8936127002" },
];

export default function MasterclassJobMatch() {
  return (
    <section id="job-skills" className="scroll-mt-24">
      <h2 className="mb-2 font-sans text-2xl font-bold text-slate-900">Find your path into AI engineering</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {ROLE_PATHS.map(({ role, outcome, modules }) => (
          <article key={role} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-sans text-base font-bold text-slate-900">{role}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{outcome}</p>
            <ul aria-label={`Key modules for ${role}`} className="mt-2 flex flex-wrap gap-x-3">
              {modules.map((module) => (
                <li key={module}>
                  <a href={`#module-${module}`} className="inline-flex min-h-9 items-center text-sm font-semibold text-blue-700 underline underline-offset-4">
                    Module {module}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h3 className="mb-2 mt-6 font-sans text-lg font-bold text-slate-900">Job skills by role</h3>
      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200">
        {MLOPS_JOB_MATCH.map(({ role, asks }) => (
          <details key={role} className="px-4">
            <summary className="cursor-pointer py-3 text-sm font-bold text-slate-900">{role}</summary>
            <ul className="divide-y divide-slate-100 pb-2">
              {asks.map(({ ask, module }) => (
                <li key={ask} className="flex items-center justify-between gap-3 text-sm text-slate-700">
                  <span>{ask}</span>
                  <a href={`#module-${module}`} className="inline-flex min-h-10 shrink-0 items-center font-semibold text-blue-700 underline underline-offset-4">
                    Module {module}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <details className="mt-3 rounded-lg border border-slate-200 px-4 text-sm text-slate-600">
        <summary className="cursor-pointer py-3 font-semibold text-slate-900">Job description examples and advanced topics</summary>
        <p className="pb-2">
          Some specialist infrastructure roles also ask for custom Kubernetes controllers, GPU sharing with MIG or MPS, and RDMA networking. Treat those as further study after the core syllabus.
        </p>
        <ul className="flex flex-wrap gap-x-4 pb-2">
          {JOB_EXAMPLES.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center font-semibold text-blue-700 underline underline-offset-4">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
