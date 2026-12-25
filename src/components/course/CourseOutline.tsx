"use client";

import "./chapters.css";
import "./reader.css";
import { MonthMap, monthFor } from "./MonthMap";
import { LINKS } from "@/lib/constants";
import { useEffect, useState, type ReactNode } from "react";
import { TOOL_LOGOS } from "@/lib/tool-logos";

/** One module (or week) in the shared course curriculum. Every page maps its own syllabus data into this. */
export type CourseModule = {
  n: number;
  brief?: {lead:string; question:string; why:string; terms:string[][]; test:string; review:string};
  title: string;
  /** Optional phase number, matched against `phases`. */
  phase?: number;
  /** Short time label, e.g. "Weeks 1-2" or "~2.5 h". */
  when?: string;
  /** Short count label, e.g. "5 hands-on labs" or "9 lessons". */
  count?: string;
  summary?: string;
  learn: readonly (string | { label: string; href: string })[];
  labs?: readonly string[];
  tools?: readonly string[];
  cloud?: {
    aws: readonly string[];
    azure: readonly string[];
    gcp: readonly string[];
  };
  build?: { label: string; text: string };
  topics?: readonly { title: string; lab?: boolean; items: readonly string[] }[];
};

export type CoursePhase = { phase: number; label: string; weeks: string };

type Props = {
  modules: CourseModule[];
  phases?: readonly CoursePhase[];
  /** "Module" or "Week". */
  unit?: string;
  headingLead?: string;
  headingAccent?: string;
  subline: string;
  journeyIntro?: string;
  learnLabel?: string;
  labsLabel?: string;
  /** Extra block under the module list (for example a cloud services table). */
  extra?: ReactNode;
};

const pad = (n: number) => String(n).padStart(2, "0");

function ToolChip({ tool }: { tool: string }) {
  const logo = TOOL_LOGOS[tool];
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[13.5px] font-medium text-slate-800">
      {logo ? (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0"
          fill={`#${logo.hex}`}
          aria-hidden
        >
          <path d={logo.path} />
        </svg>
      ) : (
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-blue-500"
          aria-hidden
        />
      )}
      {tool}
    </li>
  );
}

export default function CourseCurriculum({
  modules,
  phases,
  unit = "Module",
  headingLead = "Course",
  headingAccent = "content",
  subline,
  journeyIntro,
  learnLabel = "Lessons",
  labsLabel = "Hands-on labs",
  extra,
}: Props) {
  const isPlatform = !!modules[0]?.brief;
  const [month, setMonth] = useState(0);
  const [expanded, setExpanded] = useState<number[]>(modules[0]?.brief ? [] : [modules[0]?.n]);
  const [q, query] = useState("");
  const [closedMatches, setClosedMatches] = useState<number[]>([]);
  const [projects, mode] = useState(false);
  const term = q.trim().toLowerCase();
  const filtered = modules.filter((m) => (!month || monthFor(m.n) === month) &&
    [
      m.title,
      ...(m.brief ? [m.brief.lead,m.brief.why,m.brief.question,m.brief.test,m.brief.review,...m.brief.terms.flat()] : []),
      m.summary,
      phases?.find(p => p.phase === m.phase)?.label,
      m.when,
      m.build?.text,
      ...m.learn.map((x) => (typeof x === "string" ? x : x.label)),
      ...(m.topics?.flatMap((t) => [t.title, ...t.items]) ?? []),
      ...(m.labs ?? []),
      ...(m.tools ?? []),
      ...Object.values(m.cloud ?? {}).flat(),
    ]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
  const isExpanded = (m: CourseModule) => term ? !closedMatches.includes(m.n) : expanded.includes(m.n);
  const all = filtered.every(isExpanded);
  function toggle(m: CourseModule) {
    if (term) {
      setClosedMatches(isExpanded(m) ? [...closedMatches, m.n] : closedMatches.filter(n => n !== m.n));
      return;
    }
    const open = isExpanded(m);
    setExpanded(open ? expanded.filter(n => n !== m.n) : [...expanded, m.n]);
    if (!open) history.replaceState(null, "", "#module-" + m.n);
    else if (location.hash === "#module-" + m.n) history.replaceState(null, "", location.pathname + location.search);
  }
  function search(value: string) {
    setMonth(0);
    query(value);
    setClosedMatches([]);
    mode(false);
  }
  function go(n: number) {
    setMonth(0);
    mode(false);
    query("");
    setExpanded([n]);
    requestAnimationFrame(() => {
      const el = document.getElementById("module-" + n);
      el?.scrollIntoView({ block: "start", behavior: "instant" });
      el?.querySelector("button")?.focus({ preventScroll: true });
    });
  }
  function filterMonth(value: number) {
    if (location.hash.startsWith("#module-")) history.replaceState(null, "", "#full-syllabus");
    query("");
    setClosedMatches([]);
    setExpanded([]);
    setMonth(value);
  }
  function visit(n: number) {
    history.replaceState(null, "", "#module-" + n);
    go(n);
  }
  useEffect(() => {
    function jump() {
      const id = location.hash.match(/^#module-(\d+)$/);
      if (id && modules.some((m) => m.n === +id[1])) go(+id[1]);
    }
    // A search may hide the current module. Its link still needs to clear the
    // filter when the URL already contains that fragment.
    function replay(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (link && location.hash.startsWith("#module-") && link.getAttribute("href") === location.hash) {
        e.preventDefault();
        jump();
      }
    }
    jump();
    window.addEventListener("hashchange", jump);
    document.addEventListener("click", replay);
    return () => {
      window.removeEventListener("hashchange", jump);
      document.removeEventListener("click", replay);
    };
  }, [modules]);
  function highlight(s: string) {
    const start = term ? s.toLowerCase().indexOf(term) : -1;
    return start < 0 ? (
      s
    ) : (
      <>
        {s.slice(0, start)}
        <mark>{s.slice(start, start + term.length)}</mark>
        {s.slice(start + term.length)}
      </>
    );
  }
  const chevron = <Glyph d="m6 9 6 6 6-6" />;
  const page = <Glyph d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h4" />;
  const lab = <span className="lessonLab">Lab</span>;
  return (
    <div className="outlineDesk">
      {isPlatform && <>
        <div className="readerTitle">
          <div>
            <small>AI PLATFORM ENGINEERING</small>
            <h2>{headingLead} <span>{headingAccent}</span></h2>
            <p>{subline}</p>
          </div>
          <a href="/ai-platform-engineering-syllabus.pdf" download data-track="Syllabus PDF">
            <Glyph d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" /> Download PDF
          </a>
        </div>
        <MonthMap selected={month} choose={filterMonth}/>
      </>}
      <div className="readerControls">
      <div className="outlineTitle">
        {!isPlatform && <div>
          <h2>{headingLead} <span>{headingAccent}</span></h2>
          <p>{subline}</p>
          {journeyIntro && <p>{journeyIntro}</p>}
        </div>}
        <label className="outlineSearch">
          <Glyph d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6" />
          <input type="search" aria-label="Search curriculum" placeholder="Search lessons or tools" value={q}
            onChange={e => search(e.target.value)} />
        </label>
      </div>
      <div className="outlineActions">
        {isPlatform && month>0 && <button className="resetMonths" onClick={()=>filterMonth(0)}>All months</button>}
        {(!isPlatform || !month) && <select aria-label={"Jump to " + unit.toLowerCase()} value="" onChange={e => visit(Number(e.target.value))}>
          <option value="" disabled>Jump to {unit.toLowerCase()}</option>
          {modules.map(m => <option key={m.n} value={m.n}>{pad(m.n)} · {m.title}</option>)}
        </select>}
        {term ? <button onClick={() => search("")}>Clear</button> :
          <button aria-pressed={projects} onClick={() => mode(!projects)}>{projects ? "All lessons" : "Projects"}</button>}
        {!projects && filtered.length > 0 && <button className="outlineExpand" onClick={() => {
          const ids = filtered.map(m => m.n);
          if (term) setClosedMatches(all ? ids : []);
          else setExpanded(all ? [] : ids);
        }}>{all ? "Collapse all" : "Expand all"}</button>}
      </div>
      </div>
      {isPlatform && month>0 && <p role="status" className="monthResults">Month {month} · {filtered.length} {filtered.length===1 ? "module" : "modules"}</p>}
      <p role="status" className={term ? "outlineResults" : "sr-only"}>
        {term && (filtered.length ? filtered.length + " matching " + (filtered.length === 1 ? "module" : "modules") : "No matches. Try another skill or tool.")}
      </p>
      <div id="study-pane" className="courseOutline">
        {filtered.map(m => {
          const count = m.topics?.length || m.learn.length;
          const phase = phases?.find(p => p.phase === m.phase);
          const open = isExpanded(m);
          const cloudMatch = term && Object.values(m.cloud ?? {}).flat().some(v => v.toLowerCase().includes(term));
          return (
            <article id={"module-" + m.n} data-month={m.brief ? monthFor(m.n) : undefined} key={m.n}>
              <h3>
                <button className="outlineRow" aria-expanded={projects ? undefined : open}
                  aria-controls={projects ? undefined : "content-" + m.n}
                  onClick={() => projects ? visit(m.n) : toggle(m)}>
                  <span className="outlineNumber"><span className="sr-only">{unit} </span>{pad(m.n)}</span>
                  {m.brief ? <span className="readerHeadline">
                    <span className="readerMeta">Month {monthFor(m.n)} <i>·</i> {highlight(m.when || "")} <i>·</i> {m.labs?.length} {m.labs?.length===1?"lab":"labs"}</span>
                    <span className="outlineName">{projects && m.build ? m.build.text : highlight(m.title)}</span>
                    {m.build && <span className="readerPreview">{projects ? m.title : highlight(m.build.text)}</span>}
                  </span> : <>
                  <span className="outlineName">{projects && m.build ? m.build.text : highlight(m.title)}</span>
                  <span className="outlineMeta">{projects ? "View lessons" : <>{count} {count === 1 ? "lesson" : "lessons"}{m.when && <> · {highlight(m.when)}</>}</>}</span>
                  </>}
                  {projects ? <Glyph d="M4 12h16m-6-6 6 6-6 6" /> : chevron}
                </button>
              </h3>
              <div className="outlineContent" id={"content-" + m.n} hidden={projects || !open}>
                {m.brief ? <div className="labStory">
                  <div className="labByline">Taught by {highlight(m.brief.lead)}</div>
                  <div className="readerCase">
                    <strong>Production challenge</strong>
                    <p className="labQuestion">{highlight(m.brief.question)}</p>
                    <p>{highlight(m.brief.why)}</p>
                  </div>
                  <h4>Lessons &amp; labs</h4>
                  {m.summary && <p>{highlight(m.summary)}</p>}
                </div> : <div className="outlineOutcome">
                  {phase && <span>Phase {phase.phase} · {highlight(phase.label)}</span>}
                  {m.build && <p><strong>{m.build.label}</strong> {highlight(m.build.text)}</p>}
                  {m.summary && <p>{highlight(m.summary)}</p>}
                </div>}
                <ol aria-label={learnLabel} className="lessonList">
                  {m.topics?.length ? m.topics.map((t,i) => (
                    <li key={i}>
                      <details key={term} open={!!term && [t.title, ...t.items].some(v => v.toLowerCase().includes(term))}>
                        <summary className="lessonRow">
                          <span className="lessonIndex">{pad(i+1)}</span>{page}
                          <span>{highlight(t.title)}</span>{t.lab && lab}{chevron}
                        </summary>
                        <ul>{t.items.map((x,j) => <li key={j}>{highlight(x)}</li>)}</ul>
                      </details>
                    </li>
                  )) : m.learn.map((x,i) => (
                    <li key={i} className="lessonRow">
                      <span className="lessonIndex">{pad(i+1)}</span>{page}
                      <span>{typeof x === "string" ? highlight(x) : <a href={x.href}>{highlight(x.label)}</a>}</span>
                    </li>
                  ))}
                  {!m.topics?.length && m.labs?.map((x,i) => (
                    <li key={"lab"+i} className="lessonRow lessonExercise">
                      <span className="sr-only">{labsLabel}</span>{lab}<span>{highlight(x)}</span>
                    </li>
                  ))}
                </ol>
                {m.brief && <div className="labChecks">
                  <div className="labShip"><strong>What you ship</strong><p>{highlight(m.build?.text || "")}</p>
                  <strong>How you prove it works</strong><p>{highlight(m.brief.test)}</p></div>
                  <h4>Key terms</h4>
                  <dl>{m.brief.terms.map(([word,meaning])=><div key={word}><dt>{highlight(word)}</dt><dd>{highlight(meaning)}</dd></div>)}</dl>

                  <div className="labDecision"><strong>Architecture review</strong><p>{highlight(m.brief.review)}</p></div>
                </div>}
                {!!m.tools?.length && <div className="outlineTools">
                  <h4>Tools &amp; skills</h4>
                  <ul>{m.tools.map(t => <ToolChip key={t} tool={t} />)}</ul>
                </div>}
                {m.cloud && <details key={term} className="outlineCloud" open={!!cloudMatch}>
                  <summary>Cloud services by provider</summary>
                  {Object.entries(m.cloud).map(([k,v]) => <p key={k}><strong>{k === "azure" ? "Azure" : k.toUpperCase()}</strong> {highlight(v.join(", "))}</p>)}
                </details>}
                <div className="outlineHelp">
                  <a href={LINKS.whatsapp+"?text="+encodeURIComponent("Hi Rajinikanth, I have a question about "+m.title+".")} target="_blank" rel="noopener noreferrer">Ask on WhatsApp ↗</a>
                  <button onClick={() => window.dispatchEvent(new Event("career-open"))}>Book a free AI career call</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {isPlatform && journeyIntro && <p className="readerSummary">{journeyIntro}</p>}
      {extra}
    </div>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}
