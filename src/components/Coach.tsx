"use client";

import { useState, useEffect } from "react";
import { Cover } from "@/components/course/Edition";
import { LINKS } from "@/lib/constants";
import { MENTORSHIP_PLANS, MENTORSHIP_PAYMENT_PAGES } from "@/lib/mentorship-pricing";
import { useDisplayZone } from "@/components/visitor-zone";
import { LocalPrice } from "@/components/LocalPrice";
import "./coach.css";

const stages = [
  ["Choose a role", "Compare your current skills with a job description. Pick a project that demonstrates the gaps you want to close.", "A personal skills map and a project brief"],
  ["Ship the platform", "Build a deployment pipeline with Docker, Kubernetes and Terraform. Bring your repository to our review.", "A working deployment you can reproduce"],
  ["Train and serve a model", "Track an experiment, promote a model and test a rollback. We’ll review your serving choices and failure cases.", "A model endpoint with a rollback plan"],
  ["Build an AI agent", "Connect a retrieval workflow to your tools. Test the agent’s answers, trace failures and add a human approval step.", "A working agent and an evaluation report"],
  ["Prepare for interviews", "Rewrite your résumé around the work you built. Use two private sessions for mock interviews and feedback on your technical decisions.", "A portfolio walkthrough and interview feedback"],
  ["Plan your first month", "If you’ve joined a team, we’ll plan your first tasks and questions for your manager. If you’re still interviewing, we’ll review your applications and work on weak spots.", "A 30-day onboarding or job search plan"],
];
const choices = [
  ["six-month","Learn AI with a personal mentor","Live course + coaching","6 months"],
  ["monthly","Get feedback on my work","Weekly private sessions","1 month"],
  ["job-switch","Prepare for a job switch","Interviews + offer coaching","3 months"],
  ["deep-dive","Solve one specific problem","1:1 Deep Dive","60 minutes"],
  ["quarterly","Build my portfolio","Weekly project reviews","3 months"],
] as const;

export default function Coach() {
  const [month,setMonth]=useState(0);
  const [selected,pick]=useState(0);
  const {zone,ready}=useDisplayZone();
  const [title,description,result]=stages[month];
  const [id,,,length]=choices[selected];
  const plan=MENTORSHIP_PLANS.find(p=>p.id===id);
  const name=plan?.name ?? "AI Platform Engineering + 1:1";
  const ask=LINKS.whatsapp+"?text="+encodeURIComponent("Hi Rajinikanth, I’m interested in "+(plan?.name ?? "the six-month AI Platform Engineering mentorship (₹69,999, including 12 hours of personal coaching)")+". Can we discuss my background and next steps?");
  const pay=ready ? MENTORSHIP_PAYMENT_PAGES[zone] : null;
  const highlights=plan ? {
    monthly:["4 private sessions of 60 minutes each","Code and project reviews, résumé and LinkedIn feedback","Personal learning plan and WhatsApp support"],
    "job-switch":["12 private sessions over three months","Résumé and LinkedIn rewrite, 4 mock interviews","Offer review and salary negotiation practice"],
    "deep-dive":plan.includes,
    quarterly:["12 private sessions of 60 minutes each","Weekly code reviews and a personal roadmap","2 mock interview loops and WhatsApp support"]
  }[plan.id] : ["Live masterclass and lifetime recordings","12 scheduled one-to-one hours, two sessions per month","Code reviews, résumé help and 2 mock interviews within those hours","Job search or onboarding support in month six"];
  useEffect(()=>{
    function sync(){
      const i=choices.findIndex(([key])=>location.hash==="#plan-"+key);
      if(i>=0 || location.hash==="#six-month-roadmap"){
        pick(Math.max(0,i));
        requestAnimationFrame(()=>document.querySelector(location.hash==="#six-month-roadmap"?"#six-month-roadmap":"#mentorChoice")?.scrollIntoView({block:"start",behavior:"instant"}));
      }
    }
    sync();window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  function choose(i:number){
    pick(i);
    history.replaceState(null,"","#plan-"+choices[i][0]);
    if(window.matchMedia("(max-width: 860px)").matches)
      requestAnimationFrame(()=>document.getElementById("mentorChoice")?.scrollIntoView({block:"start",behavior:"instant"}));
  }
  function option(i:number){
    const [key,goal,detail,duration]=choices[i];
    const price=MENTORSHIP_PLANS.find(p=>p.id===key)?.prices;
    return <button key={key} id={"plan-"+key} aria-controls="mentorChoice" aria-pressed={selected===i} onClick={()=>choose(i)}>
      <span><b>{goal}</b><small>{detail} · {duration}</small></span>
      <strong>{price?<LocalPrice inr={price.C.main} usd={price.A.main}/>:"₹69,999"}</strong>
    </button>
  }
  return (
    <div className="mentor">
      <span id="pricing" />
      <div className="mentorHero planHero">
        <div>
          <div className="mentorBy">
            <img src="/assets/rajinikanth-portrait.webp" width="54" height="54" alt=""/>
            <div><b>Rajinikanth Vadla</b><span>1:1 AI &amp; MLOps mentorship</span></div>
          </div>
          <h1>What do you need <em>help with?</em></h1>
          <div className="pickGoals" aria-label="Choose your goal" role="group">
            {[0,1,2].map(option)}
            <details open={selected>2}><summary>One-off session or three-month portfolio plan</summary>{[3,4].map(option)}</details>
          </div>
          <button className="mentorUnsure" onClick={()=>window.dispatchEvent(new Event("career-open"))}>Unsure? Book a free 15-minute call ↗</button>
        </div>
        <div className="mentorPack" id="mentorChoice" aria-live="polite">
          <Cover i={selected%3}/>
          <div>
            <small>{plan?"Coaching only · "+length:"Course + coaching · 6 months"}</small>
            <h2>{name}</h2>
            <div className="mentorTotal">{plan?<LocalPrice inr={plan.prices.C.main} usd={plan.prices.A.main}/>:"₹69,999"} <span>{plan?plan.cadence:"India · total fee"}</span></div>
            <ul>{highlights.map(item=><li key={item}>{item}</li>)}</ul>
            {plan&&<details><summary>Full plan details</summary><ul>{plan.includes.map(item=><li key={item}>{item}</li>)}</ul></details>}
            <a href={plan&&pay?pay:ask} target="_blank" rel="noopener noreferrer">{plan&&pay?"Continue to Razorpay":"Ask about this plan on WhatsApp"} ↗</a>
            {plan ? <a className="mentorSecondary" hidden={!pay} href={ask} target="_blank" rel="noopener noreferrer">Ask me about this plan</a> : <a className="mentorSecondary" href="#six-month-roadmap">See the six-month roadmap ↓</a>}
          </div>
        </div>
      </div>
      {selected===0 && <section className="mentorRoute" id="six-month-roadmap">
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
      </section>}
    </div>
  );
}
