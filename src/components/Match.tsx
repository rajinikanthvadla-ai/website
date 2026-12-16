"use client";
import { useState } from "react";
import Link from "next/link";
const routes = [
  [
    "Deploy models",
    "MLOps",
    "Build a training pipeline and test rollback when a model drifts.",
    "/mlops-aiops-masterclass/#module-3",
  ],
  [
    "Serve private LLMs",
    "LLMOps",
    "Serve a private model with vLLM and compare latency under load.",
    "/mlops-aiops-masterclass/#module-6",
  ],
  [
    "Build AI agents",
    "Agent engineering",
    "Connect a runbook to an incident agent and require approval before action.",
    "/courses/ai-automation/",
  ],
  [
    "Explore my options",
    "AI career planning",
    "Compare the work behind each role and bring one question to our call.",
    "/roadmap/",
  ],
];
export default function Match() {
  const [role, R] = useState(0),
    [goal, G] = useState(1);
  const roles = [
    "DevOps / SRE",
    "Developer",
    "Data / ML",
    "Student or career changer",
  ];
  const path = routes[goal];
  return (
    <section className="match">
      <div>
        <p className="rv-kicker">CAREER GUIDE</p>
        <h2>Where do you want to take your skills?</h2>
        <label>
          My background
          <select value={role} onChange={(e) => R(+e.target.value)}>
            {roles.map((x, i) => (
              <option value={i} key={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <label>
          I want to
          <select value={goal} onChange={(e) => G(+e.target.value)}>
            {routes.map(([x], i) => (
              <option value={i} key={x}>
                {x}
              </option>
            ))}
          </select>
        </label>
      </div>
      <aside aria-live="polite">
        <small>Suggested starting point</small>
        <h3>{path[1]}</h3>
        <p>
          {
            [
              "Use your Kubernetes and monitoring experience.",
              "Start with a Python API and integration tests.",
              "Build on your data pipelines and evaluation skills.",
              "Start with Python, Git and one small API.",
            ][role]
          }{" "}
          {path[2]}
        </p>
        <div className="rv-hero-actions">
          <Link href={path[3]}>Explore this path</Link>
          <Link
            data-track="Career call: path guide"
            href={"/free-career-call/?path=" + goal + "&role=" + role}
          >
            Discuss it for free
          </Link>
        </div>
      </aside>
    </section>
  );
}
