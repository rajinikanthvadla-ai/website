import CourseCurriculum, { type CourseModule } from "@/components/course/CourseOutline";
import { CLOUDS } from "@/components/course/clouds";
import { CLOUD_AI_SERVICE_MAP, MLOPS_MASTERCLASS_SYLLABUS, MLOPS_PHASES } from "@/lib/masterclass-outline";

const MODULES: CourseModule[] = MLOPS_MASTERCLASS_SYLLABUS.map((m) => {
  const labs = m.sections.filter((s) => s.lab);
  return {
    n: m.module,
    brief: m.brief,
    title: m.title,
    phase: m.phase,
    when: m.duration,
    count: `${labs.length} hands-on labs`,
    summary: m.summary,
    learn: m.sections.map((s) => s.title),
    labs: labs.map((s) => s.items[0]),
    tools: m.tools,
    cloud: m.cloud,
    build: { label: "Real-world build", text: m.build },
    topics: m.sections.map((s) => ({ title: s.title, items: s.items, lab: !!s.lab })),
  };
});

function CloudTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="text-[19px] font-bold text-slate-900">Compare AI services across clouds</h3>
        <p className="mt-1 text-[14px] text-slate-600">Use this map to compare the same engineering task on AWS, Azure and Google Cloud.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-[13.5px]">
          <thead>
            <tr className="text-[12px] font-bold uppercase tracking-wider text-slate-600">
              <th className="px-5 py-3">What you need</th>
              {CLOUDS.map((c) => (
                <th key={c.key} className="px-4 py-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${c.dot}`} aria-hidden />
                    {c.label}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLOUD_AI_SERVICE_MAP.map((row, i) => (
              <tr key={row.job} className={i % 2 ? "bg-slate-50" : ""}>
                <th scope="row" className="px-5 py-2.5 font-semibold text-slate-900">
                  {row.job}
                </th>
                <td className="px-4 py-2.5 text-slate-700">{row.aws}</td>
                <td className="px-4 py-2.5 text-slate-700">{row.azure}</td>
                <td className="px-4 py-2.5 text-slate-700">{row.gcp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** AI Platform masterclass curriculum on the shared course template. */
export default function MasterclassPath() {
  return (
    <div className="platformReader">
    <div className="labJourney">
      <div className="labHeader"><div><small>AI PLATFORM ENGINEERING</small>
        <h2>Five months. One incident platform.</h2></div>
        <a href="/ai-platform-engineering-syllabus.pdf" download data-track="Syllabus PDF">Download PDF ↓</a></div>
      <p>Follow an alert from a model prediction to a human-approved fix. Each month adds a working part to the same system.</p>
      <nav aria-label="Choose a month">
        {([[1,"Platform & ML",1],[2,"Models & RAG",4],[3,"GPU serving",6],[4,"AI agents",7],[5,"Operations",9]] as const).map(([n,title,id])=>
          <a key={n} href={"#module-"+id}><span>Month {n}</span>{title}</a>)}
      </nav>
      <p><b>Rajinikanth Vadla</b> teaches every AI module. Supporting trainers teach DevOps, Kubernetes and Backstage. Guest sessions with graduates are planned.</p>
    </div>
    <CourseCurriculum
      headingLead="Course"
      headingAccent="curriculum"
      modules={MODULES}
      phases={MLOPS_PHASES}
      subline={`${MODULES.length} modules · 20 teaching weeks · ${MODULES.reduce((sum,m) => sum + (m.labs?.length ?? 0), 0)} hands-on labs · 4 capstones`}
      extra={<details className="labCloud"><summary>Compare AWS, Azure and Google Cloud services</summary><CloudTable /></details>}
    />
    </div>
  );
}
