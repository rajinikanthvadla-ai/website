"use client";

import { useEffect, useRef, useState } from "react";
import { CoursePrice } from "@/components/LocalPrice";
import { LINKS } from "@/lib/constants";

const answers = [
  {title:"Course fee", re:/\b(price|pricing|fee|fees|recordings?|cost|pay|payment|inr|usd|how much|entha|charges?)\b/, answer:<>Live classes with mentorship cost <CoursePrice plan="live" />. Recordings alone cost <CoursePrice plan="recordings" /> and exclude live sessions and mentoring.</>, href:"#pricing", link:"Compare plans"},
  {title:"Class time",re:/\b(date|schedule|time|timings?|eppudu|when|start\w*|duration|batch|days?|months?|weeks?|usa|uk|canada|mexico)\b/,answer:"The five-month program starts 6 January 2027, Monday to Friday, 6:30–7:30 AM India time. The first class falls on January 5 in New York, Los Angeles and Mexico City. Every live class is recorded.",href:"/global-training/",link:"Check my local time"},
  {title:"Senior roles",re:/\b(architect\w*|lead|principal|years?|yrs?|experience|roles?|senior|jobs?|career|placements?|salary|manager|director|staff)\b/,answer:"Choose your target by what you already own. Service owners can demonstrate model reliability. Architects can defend capacity, cost and security decisions. No job or title is guaranteed.",href:"#job-skills",link:"Explore by experience"},
  {title:"Who teaches?",re:/\b(teach\w*|trainer\w*|mentor\w*|instructor\w*|rajinikanth|alumni|devops|backstage|kubernetes)\b/,answer:"Rajinikanth teaches the AI modules. Supporting trainers cover DevOps, Kubernetes and Backstage. Guest sessions with graduates are planned.",href:"#module-1",link:"See platform foundations"},
  {title:"ML deployment",re:/\b(ml|mlops|machine learning|xgboost|regression|deploy a model|classifier)\b/,answer:"Train logistic regression and XGBoost models on incidents. Use MLflow to track runs, deploy the selected model with FastAPI on Kubernetes and practice rollback.",href:"#module-3",link:"See the deployment lab"},
  {title:"GPU labs",re:/\b(gpus?|cuda|vram|infrastructure|vllm|hardware|tensor\w*|nvidia)\b/,answer:"Learn CUDA, memory sizing, Kubernetes GPU scheduling and private inference. Benchmark a vLLM endpoint. Confirm hardware access and any cloud charges with Rajinikanth before enrolling.",href:"#module-6",link:"See GPU labs"},
  {title:"Agent coding",re:/\b(agent\w*|strands|mcp|coding)\b/,answer:"Write a Python agent with the Strands Agents SDK, connect a read-only MCP tool and deploy to Amazon Bedrock AgentCore Runtime. Test tool limits and approval rules.",href:"#module-7",link:"See the agent lab"},
  {title:"Knowledge bases",re:/\b(rag|knowledge|retrieval|embedding\w*)\b/,answer:"Build a Bedrock knowledge base from runbooks, compare results with Azure AI Search and test missing evidence and source permissions.",href:"#module-5",link:"Explore retrieval"},
  {title:"Cloud AI",re:/\b(aws|bedrock|azure|foundry|gcp|cloud|vertex)\b/,answer:"Compare Amazon Bedrock, Microsoft Foundry (formerly Azure AI Foundry) and Vertex AI. Learn credentials, rate limits and model endpoint design.",href:"#module-2",link:"See cloud labs"},
  {title:"Prerequisites",re:/\b(beginner\w*|prerequisites?|python|skills?|learn|background|freshers?|requirements?)\b/,answer:"You’ll use basic Python, Git, a terminal and service logs. Platform trainers cover deployment fundamentals. If Python is new to you, try the practice lesson first.",href:"#free-preview",link:"Try the free lesson"},
];

export default function CourseGuide() {
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function openFromLink() {
      if (panel.current && location.hash === "#course-questions") panel.current.open = true;
    }
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, []);
  const [question,setQuestion] = useState("");
  const [result,setResult] = useState<number[]>([]);
  const [asked,setAsked] = useState(false);
  function respond(indices:number[]) {
    setAsked(true);
    setResult(indices);
    setQuestion("");
  }
  return <details ref={panel} className="courseQuick" id="course-questions">
    <summary>Ask a course question <span>Instant answers</span></summary>
    <div>
      <p>Get answers from the course guide. Your question stays in this browser. Please leave out contact details.</p>
      <form autoComplete="off" onSubmit={e=>{
        e.preventDefault();
        if(!question.trim())return;
        const q=question.trim().toLowerCase();
        const hits=answers.flatMap((a,i)=>a.re.test(q)?[i]:[]);
        respond(/refund|discount|guarantee|loan|emi\b|instal+ment|free gpu|scholarship|coupon|visa|payment failed|failed payment|money back|paid already|already paid|invoice|access problem/.test(q)?[]:hits.slice(0,2));
      }}>
        <input aria-label="Your course question" maxLength={180} required placeholder="Do we deploy ML models?" value={question} onChange={e=>setQuestion(e.target.value)}/>
        <button type="submit">Ask</button>
      </form>
      <div className="courseChoices">{answers.slice(0,7).map((a,i)=><button key={a.title} onClick={()=>respond([i])}>{a.title}</button>)}</div>
      <div role="status">{asked && (result.length ? result.map(i=><p className="courseReply" key={i}>{answers[i].answer} <a href={answers[i].href}>{answers[i].link} →</a></p>) : <p className="courseReply">This needs a personal answer. Ask Rajinikanth before you enroll.</p>)}</div>
      <footer><a href="/free-career-call/">Free AI career call →</a><a href={LINKS.whatsappSyllabus} target="_blank" rel="noopener noreferrer">Ask on WhatsApp ↗</a></footer>
    </div>
  </details>;
}
