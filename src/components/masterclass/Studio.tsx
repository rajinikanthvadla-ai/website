"use client";
import { useState } from "react";
import Link from "next/link";
import { MLOPS_MASTERCLASS_SYLLABUS as modules } from "@/lib/masterclass-syllabus";
const paths = [
  [
    "DevOps",
    "Build the platform",
    "Provision cloud infrastructure and ship a workload on Kubernetes.",
    [1, 2],
  ],
  [
    "MLOps",
    "Automate model delivery",
    "Train, register and promote a model with a rollback plan.",
    [3],
  ],
  [
    "LLMOps",
    "Serve your own LLM",
    "Build a document assistant, evaluate retrieval and deploy a private model.",
    [4, 5, 6],
  ],
  [
    "Agentic AI",
    "Build agents with MCP",
    "Connect tools and pause for human approval before taking action.",
    [7],
  ],
  [
    "AgentOps",
    "Operate agents safely",
    "Trace agent decisions, test changes and roll back a release.",
    [8, 9],
  ],
  [
    "AIOps",
    "Investigate incidents",
    "Triage an alert and turn your solution into a customer-facing capstone.",
    [10, 11],
  ],
] as const;
export default function Studio({ catalog = false }: { catalog?: boolean }) {
  const [i, set] = useState(0),
    [lesson, pick] = useState(0);
  const [track, title, copy, ids] = paths[i],
    m = modules[ids[lesson] - 1];
  const base = catalog ? "/mlops-aiops-masterclass/" : "";
  return (
    <section className="academy">
      <div className="intro">
        <div>
          <small>{catalog ? "COURSE CATALOG" : "LIVE ONLINE · 20 WEEKS"}</small>
          <h1>
            {catalog ? (
              "Explore the courses"
            ) : (
              <>
                AI Platform Engineering <em>Masterclass</em>
              </>
            )}
          </h1>
          <p>
            {catalog
              ? "Start with the full masterclass or compare the shorter programs below."
              : "Take a model from a training pipeline to a private API. Then build an agent that helps your team investigate production incidents."}
          </p>
          <div className="by">
            <img
              src="/assets/rajinikanth-portrait.webp"
              alt=""
              width="48"
              height="48"
            />
            <div>
              <b>Rajinikanth Vadla</b>
              <br />
              150+ hours · 11 modules · 4 capstones
            </div>
          </div>
          <div className="actions">
            <a href={catalog ? base : "#full-syllabus"}>
              {catalog ? "Open masterclass" : "Explore curriculum"}
            </a>
            <a href={catalog ? "#compare" : "#pricing"}>
              {catalog ? "Compare courses" : "Compare fees"}
            </a>
          </div>
          <button
            className="talk"
            onClick={() => window.dispatchEvent(new Event("career-open"))}
          >
            Request a free 15-minute AI career call
          </button>
        </div>
        <aside>
          <small>EXPLORE THE MASTERCLASS</small>
          <div className="tracks">
            {paths.map(([name], j) => (
              <button
                key={name}
                aria-pressed={i === j}
                onClick={() => {
                  set(j);
                  pick(0);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h2>{title}</h2>
            <p>{copy}</p>
            <div className="weeks">
              {ids.map((n, j) => (
                <button
                  key={n}
                  aria-pressed={lesson === j}
                  onClick={() => pick(j)}
                >
                  {modules[n - 1].duration}
                </button>
              ))}
            </div>
            <div className="deliver">
              <small>WHAT YOU BUILD</small>
              <p>{m.build}</p>
              <strong>{m.tools.slice(0, 4).join(" · ")}</strong>
            </div>
            <a className="deep" href={base + "#module-" + m.module}>
              See {track} lessons and labs
            </a>
          </div>
        </aside>
      </div>
      <nav>
        {(catalog
          ? [
              ["Live programs", "live-classes"],
              ["Recordings", "recording-classes"],
              ["Compare", "compare"],
            ]
          : [
              ["Curriculum", "full-syllabus"],
              ["Capstones", "projects"],
              ["Sample classes", "course-videos"],
              ["Instructor", "instructor"],
              ["Fees", "pricing"],
              ["FAQ", "faq"],
            ]
        ).map(([name, id]) => (
          <a key={id} href={"#" + id}>
            {name}
          </a>
        ))}
        <Link href="/syllabus/">All syllabi</Link>
      </nav>
    </section>
  );
}
