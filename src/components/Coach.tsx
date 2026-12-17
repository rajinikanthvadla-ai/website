"use client";

import { useState } from "react";
import { Cover } from "@/components/course/Edition";
import { LINKS } from "@/lib/constants";
import "./coach.css";

const stages = [
  ["Choose a role", "Compare your current skills with a job description. Pick a project that demonstrates the gaps you want to close.", "A personal skills map and a project brief"],
  ["Ship the platform", "Build a deployment pipeline with Docker, Kubernetes and Terraform. Bring your repository to our review.", "A working deployment you can reproduce"],
  ["Train and serve a model", "Track an experiment, promote a model and test a rollback. We’ll review your serving choices and failure cases.", "A model endpoint with a rollback plan"],
  ["Build an AI agent", "Connect a retrieval workflow to your tools. Test the agent’s answers, trace failures and add a human approval step.", "A working agent and an evaluation report"],
  ["Prepare for interviews", "Rewrite your résumé around the work you built. Use two private sessions for mock interviews and feedback on your technical decisions.", "A portfolio walkthrough and interview feedback"],
  ["Plan your first month", "If you’ve joined a team, we’ll plan your first tasks and questions for your manager. If you’re still interviewing, we’ll review your applications and work on weak spots.", "A 30-day onboarding or job search plan"],
];
const message = "Hi Rajinikanth, I’m interested in the six-month AI Platform Engineering mentorship. Can we discuss my background and the next cohort?";

export default function Coach() {
  const [month, setMonth] = useState(0);
  const [title, description, result] = stages[month];
  return (
    <div className="mentor">
      <div className="mentorHero" id="plan-six-month">
        <div>
          <div className="mentorBy">
            <img src="/assets/rajinikanth-portrait.webp" width="54" height="54" alt=""/>
            <div><b>Rajinikanth Vadla</b><span>AI platform engineer &amp; mentor</span></div>
          </div>
          <h1>Six months of <em>1:1 AI mentorship</em></h1>
          <p>Learn AI platform engineering in my live classes. Twice a month, we’ll meet privately to work through your code, interviews and transition into a new role.</p>
          <div className="mentorActions">
            <button data-track="Mentorship: six month career call" onClick={()=>window.dispatchEvent(new Event("career-open"))}>Free 15-minute career call ↗</button>
            <a href="#pricing">Compare shorter plans ↓</a>
          </div>
        </div>
        <div className="mentorPack">
          <Cover i={0}/>
          <div>
            <small>Live masterclass + private coaching</small>
            <div className="mentorTotal">₹69,999 <span>India · six months total</span></div>
            <ul>
              <li>Full live course and lifetime recordings</li>
              <li>12 private sessions with me, 60 minutes each</li>
              <li>Project reviews, résumé help and 2 mock interviews</li>
              <li>Job search or onboarding guidance in month six</li>
            </ul>
            <a href={LINKS.whatsapp+"?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">Ask about the program on WhatsApp ↗</a>
          </div>
        </div>
      </div>
      <section className="mentorRoute" id="six-month-roadmap">
        <div className="mentorTrack">
          <h2>What we’ll work on together</h2>
          <p>Explore a sample plan. We’ll adjust it to your experience and target role.</p>
          <div className="mentorMonths">
            {stages.map(([name],i)=><button key={name} aria-pressed={month===i} onClick={()=>setMonth(i)}>Month {i+1}</button>)}
          </div>
          <div className="mentorWork" aria-live="polite">
            <div><h3>{title}</h3><p>{description}</p></div>
            <div><small>What you’ll leave with</small><strong>{result}</strong></div>
          </div>
          <details><summary>How is this different from the ₹50,000 live course?</summary>
          <p>The <a href="/mlops-aiops-masterclass/#full-syllabus">live masterclass</a> already includes mentoring, mock interviews and job support. The extra ₹19,999 reserves 12 scheduled hours with me over six months. We use that time for your own projects and career goals, including two mock interviews. Support runs for six months. Hiring decisions are made by employers.</p></details>
        </div>
      </section>
    </div>
  );
}
