"use client";

import { useState } from "react";
import Link from "next/link";
import { STARTING_POINTS, TARGET_ROLES, CAREER_TRANSITIONS, getRole } from "@/lib/knowledge-graph";
import { tracks, requestCall, type Track } from "@/lib/academy-path";
import "./advisor.css";

const backgrounds: Record<string, string> = {
  "software-developer": "Start with an API you maintain and add a test for its failure path.",
  "devops-engineer": "Use a deployment pipeline you know. Add a test that can stop a bad release.",
  "cloud-engineer": "Start with a service you can deploy. Set an access policy and a cost limit.",
  sre: "Take a familiar incident and write down which signals let you diagnose it.",
  "data-engineer": "Use a pipeline you know. Add a data quality check before the next stage.",
  "ml-engineer": "Turn a notebook prediction into an API with a repeatable test.",
  "mlops-engineer": "Reuse your model release process and define a quality gate for generated answers.",
  beginner: "Learn to read a JSON response in Python, then call an API and handle an error.",
};
const goals: Record<string, { track: Track; project: string; steps: string[] }> = {
  "devops-engineer": { track: "platform", project: "Deploy a small API and demonstrate a rollback after a failed health check.", steps: ["Linux and Git", "Docker", "CI/CD", "Kubernetes"] },
  "mlops-engineer": { track: "platform", project: "Version a model in MLflow, serve it with KServe and catch a drop in prediction quality.", steps: ["Python for ML", "MLflow", "Model serving", "Drift monitoring"] },
  "llmops-engineer": { track: "platform", project: "Serve an LLM with vLLM and compare latency and answer quality before a release.", steps: ["LLM APIs", "Retrieval", "Evaluation", "vLLM", "Monitoring"] },
  "ai-infrastructure-engineer": { track: "platform", project: "Design a GPU queue for two teams and show how you would handle a full cluster.", steps: ["Kubernetes", "GPU scheduling", "Inference serving", "Capacity planning"] },
  "ai-engineer": { track: "automation", project: "Build a runbook agent that cites its evidence and asks before changing a system.", steps: ["Python APIs", "Retrieval", "Tool calls", "Evaluation"] },
  "fde-engineer": { track: "fde", project: "Turn a vague support request into an incident triage demo with a handover guide.", steps: ["Python and APIs", "Customer discovery", "RAG and MCP", "Evaluation", "Handover"] },
  "ai-platform-engineer": { track: "platform", project: "Create a reusable service template for shipping models with monitoring and rollbacks.", steps: ["Kubernetes", "CI/CD", "Model serving", "Platform observability"] },
  "aiops-engineer": { track: "platform", project: "Group duplicate alerts and test an incident summary against a runbook.", steps: ["Observability", "Incident data", "Tool calling", "Human approval"] },
};
const levels = ["0–1 years", "2–4 years", "5–8 years", "9+ years"];
const depth = [
  "Start locally with sample data. Explain each step before moving to the cloud.",
  "Add an automated test and record a short walkthrough of the working demo.",
  "Test a failure, document the recovery steps and measure the impact.",
  "Compare two designs on cost and reliability, then write a rollout plan for your team.",
];
const starts = [...STARTING_POINTS, { id: "mlops-engineer", label: "MLOps Engineer" }];
const targets = [...TARGET_ROLES, { id: "ai-platform-engineer", label: "AI Platform Engineer" }, { id: "aiops-engineer", label: "AIOps Engineer" }];

export default function CareerPathSimulator() {
  const [from, setFrom] = useState("devops-engineer");
  const [to, setTo] = useState("mlops-engineer");
  const [level, setLevel] = useState(1);
  const [known, setKnown] = useState<string[]>([]);
  const role = getRole(to);
  const goal = goals[to];
  const target = targets.find((r) => r.id === to)!.label;
  const background = starts.find((s) => s.id === from)!.label;
  const transition = CAREER_TRANSITIONS.find((item) => item.from === from && item.to === to);
  const skills = transition?.path ?? goal.steps;
  const remaining = skills.filter((skill) => !known.includes(skill));
  const course = tracks[goal.track];
  const beginner = from === "beginner" && !known.includes(skills[0]);
  const roadmap = role?.roadmapSlug ?? (to === "ai-platform-engineer" ? to : undefined);
  return (
    <section className="rvAdvisor" aria-label="AI career assessment">
      <div className="rvPicker">
        <label>Current role<select value={from} onChange={(e) => { setFrom(e.target.value); setKnown([]); }}>
          {starts.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select></label>
        <label>Experience<select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
          {levels.map((label, i) => <option key={label} value={i}>{label}</option>)}
        </select></label>
        <label>Target role<select value={to} onChange={(e) => { setTo(e.target.value); setKnown([]); }}>
          {targets.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select></label>
      </div>
      <div className="rvAdvice">
        <div>
          <small>YOUR LEARNING PLAN</small>
          <h2>{target}</h2>
          <p>{backgrounds[from]}</p>
          <fieldset>
            <legend>Mark the skills you already use</legend>
            {skills.map((skill) => <button type="button" key={skill} aria-pressed={known.includes(skill)}
              onClick={() => setKnown(known.includes(skill) ? known.filter((s) => s !== skill) : [...known, skill])}>
              {known.includes(skill) ? "✓ " : "+ "}{skill}
            </button>)}
          </fieldset>
          <p aria-live="polite"><b>{remaining.length ? "Learn next" : "Ready to practice"}</b><br/>
            {remaining.length ? remaining.join(" → ") : "Try the project below and identify one area to improve."}
          </p>
          <h3>Portfolio project</h3>
          <p>{goal.project} {depth[level]}</p>
          {roadmap && <Link href={`/roadmap/${roadmap}/`}>Read the full role roadmap →</Link>}
          {role && <details><summary>Role skills and priorities</summary><ul>{role.dna.map((d) => <li key={d.label}>{d.label} · {d.score}/10</li>)}</ul></details>}
        </div>
        <aside>
          <small>{beginner ? "START WITH THE BASICS" : "RECOMMENDED COURSE"}</small>
          <h3>{beginner ? "Free Python lessons" : course.name}</h3>
          <p>{beginner ? "Practice Python and APIs first. Then try the course project." : course.format}</p>
          <Link className="notion-btn notion-btn--accent" href={beginner ? "/python-course/" : course.path + "#free-preview"} data-track={`Career plan: ${beginner ? "Python" : course.topic}`}>{beginner ? "Start free lessons" : "Try the free lab"} →</Link>
          <Link href={course.path}>{beginner ? course.name : "View course and fees"} →</Link>
          <hr/>
          <p>Want to talk through this plan with me?</p>
          <button type="button" onClick={() => requestCall({ goal: target, topic: course.topic, background: background + " · " + levels[level] })}>Free 15-minute career call →</button>
          <p className="rvDisclosure">The call form includes your role, experience and target. Your skill selections stay on this page.</p>
        </aside>
      </div>
    </section>
  );
}
