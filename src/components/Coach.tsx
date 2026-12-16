"use client";
import { useState } from "react";
import Link from "next/link";
const focus = [
  [
    "Switch roles",
    "Choose a target role",
    "Bring your current responsibilities and a job description. We’ll map the skills you already have, find the gaps and pick a portfolio project.",
    "job-switch",
    "Job-Switch Program",
  ],
  [
    "Review a project",
    "Get an architecture review",
    "Bring a diagram or repository. Walk through the design with me and leave with a list of changes to test.",
    "deep-dive",
    "1:1 Deep Dive",
  ],
  [
    "Prepare for interviews",
    "Practise a technical interview",
    "Bring a target job description. We’ll work through design decisions and practise explaining your production experience.",
    "monthly",
    "Monthly Mentorship",
  ],
  [
    "Build a portfolio",
    "Plan your next three months",
    "Choose a project, define weekly milestones and refine the demo through regular reviews.",
    "quarterly",
    "3-Month Mentorship",
  ],
];
export default function Coach() {
  const [i, S] = useState(0);
  const [, title, desc, id, plan] = focus[i];
  return (
    <section className="coach">
      <div>
        <small className="violet">1:1 AI &amp; MLOPS MENTORSHIP</small>
        <h1>
          Work directly with <em>Rajinikanth Vadla.</em>
        </h1>
        <p>What would you like help with?</p>
        <div className="choices">
          {focus.map(([t], j) => (
            <button key={t} aria-pressed={i === j} onClick={() => S(j)}>
              {t}
            </button>
          ))}
        </div>
        <section aria-live="polite">
          <h2>{title}</h2>
          <p>{desc}</p>
          <a href={"#plan-" + id}>View {plan}</a>
        </section>
        <Link
          className="notion-btn notion-btn--accent"
          href="/free-career-call/"
        >
          Start with a free 15-minute call
        </Link>{" "}
        <a className="rv-subtle-link" href="#pricing">
          Compare all plans
        </a>
      </div>
      <figure>
        <img src="/assets/rajinikanth-portrait.webp" alt="Rajinikanth Vadla" />
        <figcaption>
          <strong>Rajinikanth Vadla</strong>AI platform engineer · Online
          worldwide
        </figcaption>
      </figure>
    </section>
  );
}
