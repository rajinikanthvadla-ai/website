"use client";
import { useState, useEffect, type ReactNode } from "react";
import CohortClock from "@/components/masterclass/CohortClock";
import { CoursePrice } from "@/components/LocalPrice";
import {
  AI_AUTOMATION_PRICE,
  AI_AUTOMATION_DURATION,
  LINKS,
} from "@/lib/constants";
import "./edition.css";

const programs = [
  {
    name: "AI Platform Engineering",
    accent: "Masterclass",
    path: "/mlops-aiops-masterclass/",
    facts: ["5 months", "11 modules", "4 capstones"],
    intro:
      "Deploy a real ML model, run a private LLM on GPUs and code an incident agent with Strands and Amazon Bedrock AgentCore.",
    skills: ["MLOps", "GPU infrastructure", "LLMOps", "Agentic AI", "AgenticOps", "AIOps"],
    nav: [
      ["Curriculum", "full-syllabus"],
      ["Career paths", "job-skills"],
      ["Free lab", "free-preview"],
      ["Projects", "projects"],
      ["Sample classes", "course-videos"],
      ["Fees", "pricing"],
      ["Instructor", "instructor"],
      ["FAQ", "faq"],
    ],
  },
  {
    name: "AI-Powered",
    accent: "Automation",
    path: "/courses/ai-automation/",
    facts: [AI_AUTOMATION_DURATION, "6 modules", "1:1 mentorship"],
    intro:
      "Turn a team runbook into an AI agent that connects to your tools and asks for approval before taking action.",
    skills: ["AI agents", "MCP", "Runbooks", "Integrations"],
    nav: [
      ["Curriculum", "curriculum"],
      ["Who it’s for", "for-you"],
      ["Agents", "agents"],
      ["Capstone", "capstone"],
      ["Fees", "enroll"],
      ["FAQ", "faq"],
    ],
  },
  {
    name: "Forward Deployed",
    accent: "AI Engineering",
    path: "/courses/fde/",
    facts: ["10 modules", "10 labs", "1 customer project"],
    intro:
      "Start with a customer brief. Build a retrieval system, test it against real questions and hand over a working deployment.",
    skills: ["Discovery", "RAG", "MCP", "Evaluation", "Deployment"],
    nav: [
      ["Curriculum", "curriculum"],
      ["Overview", "overview"],
      ["Instructor", "instructor"],
      ["FAQ", "faq"],
    ],
  },
];
const palettes = [
  ["#f3edff", "#c7b7ff", "#8361ff", "#3916ac"],
  ["#dcfffa", "#97e4de", "#00aba4", "#065572"],
  ["#fff1df", "#ffc2a4", "#ff765a", "#aa2549"],
];
export function Cover({ i }: { i: number }) {
  const [a, b, c, d] = palettes[i],
    id = "sculpt" + i,
    paint = (k: string) => "url(#" + id + k + ")";
  return (
    <div
      className="edArt"
      style={{
        background: "radial-gradient(ellipse at 25% 8%," + a + "," + b + ")",
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 420 218">
        <defs>
          {[
            [d, c, b, "white", c, d],
            [c, a, "white", b, c, d],
            [d, c, a, c, d],
          ].map((colors, j) => (
            <linearGradient
              key={j}
              id={id + j}
              x2={j === 1 ? ".85" : "1"}
              y2={j === 1 ? "1" : ".22"}
            >
              {colors.map((color, n) => (
                <stop
                  key={n}
                  offset={n / (colors.length - 1)}
                  stopColor={color}
                />
              ))}
            </linearGradient>
          ))}
          <pattern
            id={id + "g"}
            width="56"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L56 32M56 0L0 32"
              stroke="white"
              opacity=".5"
              strokeWidth=".7"
            />
          </pattern>
          <filter id={id + "s"} x="-100%" y="-200%" width="300%" height="500%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <rect width="420" height="218" fill={paint("g")} />
        <ellipse
          cx="214"
          cy="184"
          rx="86"
          ry="11"
          fill={d}
          opacity=".38"
          filter={paint("s")}
        />
        {i === 0 ? (
          [2, 1, 0].map((n) => (
            <g
              key={n}
              transform={`translate(210 ${69 + n * 33}) scale(1 .52) rotate(45)`}
            >
              {[22, 0].map((y) => (
                <rect
                  key={y}
                  x={-76 + y * 0.707}
                  y={-76 + y * 0.707}
                  width="152"
                  height="152"
                  rx="24"
                  stroke="white"
                  strokeWidth="1.6"
                  fill={paint(y ? "0" : "1")}
                />
              ))}
              <rect
                x="-67"
                y="-67"
                width="134"
                height="134"
                rx="18"
                stroke="white"
                fill={n ? d : c}
                fillOpacity=".55"
              />
              {!n && (
                <g stroke="white" strokeWidth="3" fill="none">
                  <rect x="-30" y="-30" width="60" height="60" rx="9" />
                  <rect
                    x="-17"
                    y="-17"
                    width="34"
                    height="34"
                    rx="3"
                    fill="white"
                    fillOpacity=".55"
                  />
                  {[0, 90, 180, 270].map((r) => (
                    <path
                      key={r}
                      transform={"rotate(" + r + ")"}
                      d="M-16 -30v-19 M0 -30v-19 M16 -30v-19"
                    />
                  ))}
                </g>
              )}
            </g>
          ))
        ) : i === 1 ? (
          <g transform="translate(210 109) rotate(-29) scale(1 .73)">
            {Array.from({ length: 68 }, (_, j) => (
              <ellipse
                key={j}
                transform={`rotate(${(j * 360) / 68})`}
                cx="77"
                rx="41"
                ry="54"
                fill={paint("2")}
                stroke="white"
                strokeWidth=".95"
              />
            ))}
          </g>
        ) : (
          <g transform="translate(210 109)">
            {Array.from({ length: 22 }, (_, j) => (
              <rect
                key={j}
                transform={`translate(${(j - 10.5) * 6} 0) skewY(-24) rotate(${j * 3 - 32})`}
                x="-41"
                y="-59"
                width="82"
                height="118"
                rx="12"
                fill={paint("1")}
                stroke="white"
                strokeWidth="1.2"
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
export function Call() {
  return (
    <button
      className="edCall"
      onClick={() => window.dispatchEvent(new Event("career-open"))}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="14" height="14" rx="3" />
        <path d="M16 10l6-4v12l-6-4" />
      </svg>
      Free AI career call
    </button>
  );
}
function Price({ i, recorded }: { i: number; recorded: boolean }) {
  return i === 2 ? (
    <>Free waitlist</>
  ) : i === 1 ? (
    <>{AI_AUTOMATION_PRICE}</>
  ) : (
    <CoursePrice plan={recorded ? "recordings" : "live"} />
  );
}
export default function Edition({
  course,
  waitlist,
}: {
  course?: number;
  waitlist?: ReactNode;
}) {
  const [filter, set] = useState(0);
  useEffect(() => {
    function sync() {
      if (
        location.hash === "#recording-classes" ||
        location.hash === "#recordings"
      )
        set(2);
      if (location.hash === "#live-classes") set(1);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const recorded = filter === 2;
  if (course === undefined)
    return (
      <div className="edition">
        <div className="edFrame">
          <div className="edHead">
            <div>
              <h1>
                AI engineering <em>courses</em>
              </h1>
              <p>
                Compare online courses by project, syllabus, format and fee.
              </p>
            </div>
            <Call />
          </div>
          <div className="edFilters" id="live-classes">
            <span id="recording-classes" />
            {["All courses", "Live classes", "Self-paced"].map((label, j) => (
              <button
                key={j}
                aria-pressed={j === filter}
                onClick={() => set(j)}
              >
                {label}
              </button>
            ))}
            <a href="#compare">Live or recorded? ↓</a>
          </div>
          <div className="edGrid">
            {programs.map((p, i) =>
              (filter === 1 && i === 2) || (recorded && i === 1) ? null : (
                <article
                  className="edTile"
                  key={i}
                >
                  <Cover i={i} />
                  <div className="edBody">
                    <small>
                      {i === 2
                        ? "Self-paced · Coming soon"
                        : i === 1
                          ? "Live classes"
                          : recorded
                            ? "Self-paced"
                            : filter
                              ? "Live classes"
                              : "Live + self-paced"}
                    </small>
                    <h2>
                      {p.name}
                      <br />
                      {p.accent}
                    </h2>
                    <p>{[
                      "Run AI in production. Learn MLOps, LLMOps, AIOps and AgenticOps on Kubernetes.",
                      "Automate work for your team. Build agents that follow runbooks and use company tools.",
                      "Deliver AI for a customer. Turn a brief into a working system and hand it over."
                    ][i]}</p>
                    <div className="edMeta">
                      {p.facts.slice(0, 2).join("   ·   ")}{" "}
                    </div>
                    <div className="edFoot">
                      {i===0 ? <div className="edTuition">
                        {!recorded && <strong>Live <CoursePrice plan="live" /></strong>}
                        {filter!==1 && <div>Recordings only <CoursePrice plan="recordings" /></div>}
                      </div> : <strong><Price i={i} recorded={recorded} /></strong>}
                      <a className="edFull" href={p.path + (!i && recorded ? "#recordings" : "")} aria-label={"View course: "+p.name+" "+p.accent}>View course →</a>
                    </div>
                    <a className="edSkip" aria-label={"See curriculum for "+p.name+" "+p.accent} href={p.path+"#"+p.nav[0][1]}>See curriculum ↓</a>
                  </div>
                </article>
              ),
            )}
          </div>
          <div className="edMore">
            {filter !== 1 && (
              <a href="/python-course/">Start with free Python lessons ↗</a>
            )}
            {!recorded && <a href="/mentorship/">Need personal coaching? Choose mentorship →</a>}
            <a href="/global-training/">International dates and fees ↗</a>
            <a href="/syllabus/">Browse all syllabi ↗</a>
          </div>
        </div>
      </div>
    );
  const p = programs[course];
  return (
    <div className="edition">
      <div className="edFrame edDetail" id="recordings">
        <div>
          <a href="/courses/" className="edBack">
            ← All courses
          </a>
          <h1>
            {p.name} <em>{p.accent}</em>
          </h1>
          <p>{p.intro}</p>
          <div className="edSkills">
            {p.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <a
            className="edTutor"
            href={course === 1 ? "/about/" : "#instructor"}
          >
            <img
              src="/assets/rajinikanth-portrait.webp"
              alt=""
              width="40"
              height="40"
            />
            {course===0 ? "AI training led by Rajinikanth Vadla" : "Taught by Rajinikanth Vadla"}
          </a>
          <div className="edActions">
            <a href={"#" + p.nav[0][1]}>Explore curriculum ↓</a>
            <Call />
          </div>
        </div>
        <div className="edPanel">
          <Cover i={course} />
          <div className="edBuy">
            {!course ? (
              <div className="edToggle">
                {["Live cohort", "Recordings only"].map((s, j) => (
                  <button
                    key={s}
                    aria-pressed={recorded === !!j}
                    onClick={() => set(j + 1)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <b>
                {course === 1 ? "Live classes" : "Self-paced · Coming soon"}
              </b>
            )}
            <div className="edMeta">{course===0 && recorded ? "11 modules · Self-paced" : p.facts.join("   ·   ")}</div>
            {course===0 && !recorded && <CohortClock />}
            <p>
              {course === 2
                ? "Get notified when enrollment opens."
                : recorded
                  ? "Lifetime recording access. No live classes or mentorship."
                  : "Includes recordings and 1:1 mentorship."}
            </p>
            <div className="edFoot">
              {waitlist || (
                <>
                  <strong>
                    <Price i={course} recorded={recorded} />
                  </strong>
                  <a
                    href={
                      course
                        ? "#enroll"
                        : recorded
                          ? "#recording-plan"
                          : "#pricing"
                    }
                  >
                    Enrollment options →
                  </a>
                </>
              )}
            </div>
            {course === 1 && (
              <a className="edDemo" href={LINKS.whatsappAutomation}>
                Request a free demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
      <nav aria-label="On this course page">
        <a href="#free-preview">Free lesson</a>
        {p.nav.map(([name, id]) => (
          <a key={id} href={"#" + id}>
            {name}
          </a>
        ))}
      </nav>
    </div>
  );
}
