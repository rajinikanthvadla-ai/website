"use client";

import { useState } from "react";

const paths = [
  ["5+", "MLOps Engineer", "Build and deploy a classifier. Prove that the live API matches offline predictions.", "Model pipeline", 3],
  ["7+", "AI Infrastructure Engineer", "Choose GPU capacity for a measured workload and explain the cost of a slow first token.", "GPU capacity lab", 6],
  ["8+", "Senior AI Platform Engineer", "Own service reliability, investigate a failing deployment and demonstrate safe rollback.", "Release engineering", 8],
  ["10+", "AI Platform Tech Lead", "Plan a migration across two teams. Choose rollout gates and assign incident ownership.", "Operations review", 10],
  ["12+", "Staff Engineer or AI Solutions Architect", "Design a shared inference service. Defend access controls, team quotas and cost allocation.", "Architecture controls", 9],
  ["15+", "Principal Engineer or AI Platform Architect", "Compare private GPUs with managed inference. Defend a 12-month capacity forecast and a migration plan.", "Architecture review", 11],
  ["20+", "Distinguished Engineer or Head of AI Platforms", "Set a platform strategy across products. Leadership roles also require prior staffing, budget and delivery experience.", "Executive handover", 11],
] as const;

export default function MasterclassJobMatch(){
  const [active,choose]=useState(3);
  const [,role,task,topic,moduleId] = paths[active];
  return <section id="job-skills" className="seniorTrack">
    <small>CAREER PATHS</small>
    <h2>What could you own next?</h2>
    <p>Choose your years of experience to see an example. Your previous responsibilities and project evidence matter more than tenure.</p>
    <div role="group" aria-label="Years of experience">{paths.map(([years],i)=><button key={years} aria-label={years+" years"} aria-pressed={active===i} onClick={()=>choose(i)}>{years}</button>)}</div>
    <article aria-live="polite"><h3>{role}</h3><p>{task}</p><a href={"#module-"+moduleId}>{topic} →</a></article>
    <p>Bring one architecture decision from your current role to a <a href="/free-career-call/">free call with Rajinikanth</a>. Discuss what to build next.</p>
  </section>;
}
