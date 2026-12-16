"use client";

import "./chapters.css";
import { useEffect, useState, type ReactNode } from "react";
import { TOOL_LOGOS } from "@/lib/tool-logos";

/** One module (or week) in the shared course curriculum. Every page maps its own syllabus data into this. */
export type CourseModule = {
  n: number;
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
  topics?: readonly { title: string; items: readonly string[] }[];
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
  headingAccent = "curriculum",
  subline,
  journeyIntro,
  learnLabel = "Lessons",
  labsLabel = "Hands-on labs",
  extra,
}: Props) {
  const [expanded, setExpanded] = useState<number[]>([modules[0]?.n]);
  const [q, query] = useState("");
  const [projects, mode] = useState(false);
  const term = q.trim().toLowerCase();
  const filtered = modules.filter((m) =>
    [
      m.title,
      m.summary,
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
  const all = filtered.every((m) => expanded.includes(m.n));
  function go(n: number) {
    mode(false);
    query("");
    setExpanded([n]);
    requestAnimationFrame(() => {
      const el = document.getElementById("module-" + n);
      el?.scrollIntoView({ block: "start" });
      el?.querySelector("button")?.focus({ preventScroll: true });
    });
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
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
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
  return (
    <div className="chapters">
      <div className="chHeading">
        <div>
          <h2>
            {headingLead} <span>{headingAccent}</span>
          </h2>
          <p>{subline}</p>
          {journeyIntro && <p>{journeyIntro}</p>}
        </div>
        <label className="chSearch">
          <Glyph d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6" />
          <input
            type="search"
            aria-label="Search curriculum"
            placeholder="Search curriculum"
            value={q}
            onChange={(e) => {
              query(e.target.value);
              mode(false);
            }}
          />
        </label>
      </div>
      <div className="chBar">
        <div>
          {["Curriculum", "Projects"].map((name, j) => (
            <button
              key={name}
              aria-pressed={projects === !!j}
              onClick={() => {
                mode(!!j);
                query("");
              }}
            >
              <Glyph
                d={
                  j
                    ? "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10"
                    : "M3 5h3v3H3zM10 6.5h11M3 11h3v3H3zM10 12.5h11M3 17h3v3H3zM10 18.5h11"
                }
              />
              {name}
            </button>
          ))}
        </div>
        {term ? (
          <button onClick={() => query("")}>
            Clear search ({filtered.length})
          </button>
        ) : (
          <>
            <select
              value=""
              aria-label="Jump to module"
              onChange={(e) => visit(+e.target.value)}
            >
              <option value="" disabled>
                Jump to {unit.toLowerCase()}
              </option>
              {modules.map((m) => (
                <option value={m.n} key={m.n}>
                  {pad(m.n)} · {m.title}
                </option>
              ))}
            </select>
            {!projects && (
              <button
                onClick={() => setExpanded(all ? [] : modules.map((m) => m.n))}
              >
                {all ? "Collapse all" : "Expand all"}
              </button>
            )}
          </>
        )}
      </div>
      <div className="chList" id="study-pane">
        {!filtered.length && (
          <div role="status">
            No results for “{q}”. Try a topic or tool name.
          </div>
        )}
        {filtered.map((m, i) => {
          const ph = phases?.find((p) => p.phase === m.phase);
          const open = !!term || expanded.includes(m.n);
          const next = filtered[i + 1];
          const labs = m.labs ?? [];
          const count = m.topics?.length || m.learn.length;
          return (
            <div key={m.n}>
              {ph && filtered[i - 1]?.phase !== m.phase && (
                <div className="chPhase">
                  Phase {pad(ph.phase)} <span>{ph.label}</span>
                </div>
              )}
              <article
                id={"module-" + m.n}
                className={projects ? "chProject" : open ? "chOpen" : ""}
              >
                <h3>
                  <button
                    className="chRow"
                    aria-controls={"content-" + m.n}
                    aria-expanded={projects ? undefined : open}
                    onClick={() => {
                      if (projects || term) return visit(m.n);
                      setExpanded(
                        open
                          ? expanded.filter((n) => n !== m.n)
                          : [...expanded, m.n],
                      );
                      if (!open)
                        history.replaceState(null, "", "#module-" + m.n);
                      else if (location.hash === "#module-" + m.n)
                        history.replaceState(
                          null,
                          "",
                          location.pathname + location.search,
                        );
                    }}
                  >
                    <span className="chGem" data-tone={(m.n - 1) % 5}>
                      <Glyph d={icons[(m.n - 1) % icons.length]} />
                    </span>
                    <span className="chTitle">
                      <small>
                        {unit} {pad(m.n)}
                      </small>
                      {highlight(projects && m.build ? m.build.text : m.title)}
                    </span>
                    <span className="chStats">
                      {m.when && (
                        <span>
                          <Glyph d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2" />
                          {m.when}
                        </span>
                      )}
                      <span>
                        {count}{" "}
                        {m.topics?.length ? "topics" : learnLabel.toLowerCase()}
                      </span>
                      {labs.length > 0 && (
                        <span>
                          {labs.length} {labs.length === 1 ? "lab" : "labs"}
                        </span>
                      )}
                    </span>
                    <span className="chArrow">
                      <Glyph
                        d={projects ? "M5 12h14m-6-6 6 6-6 6" : "M6 9l6 6 6-6"}
                      />
                    </span>
                  </button>
                </h3>
                <div id={"content-" + m.n} hidden={!projects && !open}>
                  {projects ? (
                    <div className="chBrief">
                      <p>{m.title}</p>
                      {labs.map((l, k) => (
                        <p key={k}>{l}</p>
                      ))}
                      <button onClick={() => visit(m.n)}>
                        See {unit.toLowerCase()} {pad(m.n)} →
                      </button>
                    </div>
                  ) : (
                    <>
                      {m.summary && (
                        <p className="chIntro">{highlight(m.summary)}</p>
                      )}
                      <div className="chSpread">
                        <div>
                          <h4>{m.topics?.length ? "Topics" : learnLabel}</h4>
                          <ol className="chLessons">
                            {m.topics?.length
                              ? m.topics.map((t, k) => (
                                  <li key={k}>
                                    <details open={!!term || k === 0}>
                                      <summary>{highlight(t.title)}</summary>
                                      <ul>
                                        {t.items.map((x, j) => (
                                          <li key={j}>{highlight(x)}</li>
                                        ))}
                                      </ul>
                                    </details>
                                  </li>
                                ))
                              : m.learn.map((x, k) => (
                                  <li key={k}>
                                    <span>
                                      {typeof x === "string" ? (
                                        highlight(x)
                                      ) : (
                                        <a href={x.href}>
                                          {highlight(x.label)}
                                        </a>
                                      )}
                                    </span>
                                  </li>
                                ))}
                          </ol>
                          {m.topics?.length
                            ? m.learn.map((x, k) =>
                                typeof x === "string" ? null : (
                                  <a key={k} href={x.href}>
                                    {x.label}
                                  </a>
                                ),
                              )
                            : null}
                        </div>
                        <div>
                          <div className="chLab">
                            <Sculpt n={m.n} />
                            {m.build && (
                              <div className="chOutput">
                                <small>{m.build.label}</small>
                                <strong>{highlight(m.build.text)}</strong>
                              </div>
                            )}
                            {labs.length > 0 && (
                              <div className="chTask">
                                <h4>
                                  <Glyph d="M8 3h8m-6 0v7L3 20q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10" />
                                  {labsLabel}
                                </h4>
                                {labs.map((l, k) => (
                                  <p key={k}>{highlight(l)}</p>
                                ))}
                              </div>
                            )}
                          </div>
                          {!!m.tools?.length && (
                            <div className="chTools">
                              <h4>Tools & skills</h4>
                              <ul className="flex flex-wrap gap-2">
                                {m.tools.map((t) => (
                                  <ToolChip key={t} tool={t} />
                                ))}
                              </ul>
                            </div>
                          )}
                          {m.cloud && (
                            <details open={!!term} className="chCloud">
                              <summary>Cloud services</summary>
                              {Object.entries(m.cloud).map(([k, v]) => (
                                <p key={k}>
                                  <b>{k.toUpperCase()}</b> ·{" "}
                                  {highlight(v.join(", "))}
                                </p>
                              ))}
                            </details>
                          )}
                        </div>
                      </div>
                      <div className="chEnd">
                        <button
                          onClick={() =>
                            window.dispatchEvent(new Event("career-open"))
                          }
                        >
                          Book a free AI career call ↗
                        </button>
                        {next && !term && (
                          <button onClick={() => visit(next.n)}>
                            Next {unit.toLowerCase()} · {pad(next.n)} →
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
      {extra && <div className="chExtra">{extra}</div>}
    </div>
  );
}
const icons = [
  "M10 18a8 8 0 1 1 0-16 8 8 0 1 1 0 16zm6-2 6 6M7 10h6m-3-3v6",
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17h7m-3.5-3.5v7",
  "M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18",
  "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  "M9 3h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 9v3M5 16v-4h14v4",
  "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6",
  "M3 20h18M6 16v-5m6 5V4m6 12V8",
  "M3 12h5l3-9 4 18 3-9h4",
  "M3 4h18v13H3zM12 17v4m-5 0h10M8 9l3 3 5-5",
  "M3 4h18v13H9l-6 5zM8 9h8m-8 4h4",
  "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10",
];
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
function Sculpt({ n }: { n: number }) {
  const id = "crystal" + n;
  return (
    <svg className="chArt" viewBox="0 0 380 136" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2=".4">
          {["#5534ed", "#b7a0ff", "#fff", "#8f70ff", "#4039cb"].map(
            (color, i) => (
              <stop key={i} offset={i / 4} stopColor={color} />
            ),
          )}
        </linearGradient>
        <linearGradient id={id + "a"} x2=".8" y2="1">
          <stop stopColor="#fbfaff" />
          <stop offset=".45" stopColor="#babbff" />
          <stop offset="1" stopColor="#8063ff" />
        </linearGradient>
        <pattern
          id={id + "p"}
          width="48"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0l48 24M48 0L0 24"
            fill="none"
            stroke="#e8e6ff"
            opacity=".18"
          />
        </pattern>
      </defs>
      <rect x="-100" width="580" height="136" fill={"url(#" + id + "p)"} />
      <g transform="translate(190 68)">
        <ellipse rx="73" ry="10" cy="53" fill="#160a55" opacity=".4" />
        {n % 3 === 1 ? (
          [2, 1, 0].map((j) => (
            <g
              key={j}
              transform={`translate(0 ${j * 19 - 21})`}
              stroke="#e2deff"
            >
              <path
                d="M-66 0v8q0 3 6 6l53 26q7 3 14 0l53-26q6-3 6-6V0Z"
                fill={"url(#" + id + ")"}
              />
              <path
                d="M-60-6l53-26q7-3 14 0L60-6q12 6 0 12L7 32q-7 3-14 0L-60 6q-12-6 0-12"
                fill={"url(#" + id + "a)"}
              />
              {!j && (
                <path
                  d="M-33-1l33-16 33 16L0 15Z M-18-1l18-9 18 9L0 8Z"
                  fill="#6344f2"
                  fillRule="evenodd"
                />
              )}
            </g>
          ))
        ) : n % 3 === 2 ? (
          <g transform="rotate(-22) scale(1 .74)">
            {Array.from({ length: 46 }, (_, k) => (
              <ellipse
                key={k}
                transform={"rotate(" + (k * 360) / 46 + ")"}
                cx="49"
                rx="25"
                ry="39"
                stroke="white"
                strokeWidth=".75"
                fill={"url(#" + id + ")"}
              />
            ))}
          </g>
        ) : (
          Array.from({ length: 15 }, (_, k) => (
            <rect
              key={k}
              transform={`translate(${(k - 7) * 6} 0) rotate(${k * 5 - 35})`}
              x="-30"
              y="-41"
              width="60"
              height="82"
              rx="9"
              fill={"url(#" + id + "a)"}
              stroke="#fff"
            />
          ))
        )}
        <path
          d="M95-40v16m-8-8h16M-102 8v12m-6-6h12"
          stroke="white"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
