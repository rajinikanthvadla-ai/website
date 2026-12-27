"use client";

import { useEffect, useRef, useState } from "react";
import { CoursePrice } from "@/components/LocalPrice";
import { requestCall, tracks } from "@/lib/academy-path";
import { LINKS } from "@/lib/constants";
import { advise, backgrounds, bridges, goals, paths, target, topics, type Profile, type Topic } from "@/lib/academy-guide";
import { getSupabaseBrowserClient } from "@/lib/supabase-client";
import "./guide.css";

type Turn = {label:string; profile:Profile; replies:Topic[]};
type Suggestion = {modules:number[]; question:number};
const track = (action:string) => window.dispatchEvent(new CustomEvent("rv-track", {detail:"Guide: "+action}));
const destination = tracks.platform.path;
const lessons = ["","Kubernetes & Backstage","Cloud model endpoints","ML deployment","LLM foundations","Retrieval & citations","GPU capacity","AgentCore & MCP","Release evaluation","Security & access","Incident response","Architecture review"];
const questions = [
  "How would you roll back a model that looks accurate but misses critical incidents?",
  "Which metric would tell you to add GPU capacity instead of changing the model?",
  "How would you prove a runbook answer came from an approved source?",
  "Which agent action should always require a human to approve it?",
  "How would you measure the cost of one successfully resolved incident?",
  "What would make you choose managed inference over private GPUs?",
];
const roleOptions = Object.keys(backgrounds) as (keyof typeof backgrounds)[];
const goalOptions = Object.keys(goals) as (keyof typeof goals)[];
function profileLabel(p:Profile) {
  return [p.role && backgrounds[p.role],p.seniority && ({early:"0–4 years",experienced:"5–9 years",senior:"10+ years"}[p.seniority]),p.goal && goals[p.goal]].filter(Boolean).join(" · ");
}

export default function CourseGuide({floating=false}:{floating?:boolean}) {
  const panel = useRef<HTMLDialogElement>(null);
  const [animate,pop] = useState(false);
  useEffect(()=>{
    if(!floating)return;
    try {
      if(!sessionStorage.getItem("rv-guide-intro")){
        sessionStorage.setItem("rv-guide-intro","1");
        pop(true);
      }
    } catch { /* The launcher works without storage. */ }
  },[floating]);
  const root = useRef<HTMLDetailsElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const pending = useRef(0);
  const [text, type] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [available, ready] = useState(false);
  const [plan, suggest] = useState<Suggestion|"waiting"|"failed"|null>(null);
  const last = turns[turns.length-1];
  const p = last?.profile || {};
  const current = last?.replies[0];
  const [expanded, setExpanded] = useState(false);
  const [showForm, form] = useState(false);

  useEffect(()=>{
    if(floating)return;
    function jump() {
      if(location.hash==="#course-questions" && root.current) root.current.open=true;
    }
    jump();
    window.addEventListener("hashchange",jump);
    return ()=>window.removeEventListener("hashchange",jump);
  },[floating]);
  useEffect(()=>{
    if (!expanded || available) return;
    let active=true;
    const db=getSupabaseBrowserClient();
    if (db) void db.functions.invoke("academy-guide",{body:{mode:"status"}})
      .then(({data,error})=>{if(active && !error && data?.ready===true) ready(true);})
      .catch(()=>undefined);
    return ()=>{active=false;};
  },[expanded,available]);
  useEffect(()=>{
    if(log.current) log.current.scrollTop=log.current.scrollHeight;
  },[turns,plan,showForm]);

  function reply(label:string,replies:Topic[],profile:Profile=p) {
    pending.current++;
    type("");form(false);suggest(null);
    setTurns(prev=>[...prev.slice(-11),{label,profile,replies}]);
    track("topic "+replies[0]);
    if(replies.includes("plan"))track("path shown");
  }
  function clear() {
    pending.current++;
    setTurns([]);type("");form(false);suggest(null);
  }
  function submit() {
    const q=text.trim();
    if(!q)return;
    const {profile,replies}=advise(q,p);
    reply(replies[0]==="sensitive"?"Message hidden for privacy":q,replies,profile);
  }
  function call() {
    const context=profileLabel(p);
    const label=current && !["other","sensitive"].includes(current)?topics[current]:"Course enquiry";
    panel.current?.close();
    track("call opened");
    requestCall({topic:"Academy guide · "+label,background:context || label,goal:
      current==="fde"?"Become a Forward Deployed Engineer":current==="automation"?"Build AI agents and automate workflows":
      p.goal?paths[p.goal].call:"Not sure yet, need direction",source:"academy guide"});
  }
  async function personalize() {
    const id=++pending.current;
    suggest("waiting");track("AI plan requested");
    const controller=new AbortController();
    const timer=window.setTimeout(()=>controller.abort(),10500);
    try{
      const db=getSupabaseBrowserClient();
      if(!db)throw Error();
      const {data,error}=await db.functions.invoke("academy-guide",{
        body:{mode:"plan",role:p.role||"unspecified",seniority:p.seniority||"unspecified",goal:target(p)},
        signal:controller.signal,
      });
      if(pending.current!==id)return;
      if(error || !Array.isArray(data?.modules) || data.modules.length!==2 ||
         !data.modules.every((n:unknown)=>typeof n==="number"&&Number.isInteger(n)&&lessons[n]) ||
         !Number.isInteger(data.question) || !questions[data.question])throw Error();
      suggest({modules:data.modules,question:data.question});track("AI plan shown");
    }catch{
      if(pending.current===id){suggest("failed");track("AI plan fallback");}
    }finally{window.clearTimeout(timer);}
  }
  function lesson(n:number,label?:string){
    return <a key={n} data-track={"Guide: module "+n} href={destination+"#module-"+n}>{label || lessons[n]} →</a>;
  }
  function answer(t:Topic,who:Profile){
    const route=paths[target(who)];
    switch(t){
      case "role":return "Which background is closest to yours?";
      case "goal":return "What would you most like to build or own next?";
      case "plan":return <>
        <strong>{route.title} · Module {route.module}</strong>
        {who.role && <p>{bridges[who.role]}</p>}
        <p>{route.text}</p>
        {who.seniority==="senior" && <p>For a senior portfolio, add a design decision, cost estimate and recovery plan. {lesson(11,"Review the architecture brief")}</p>}
        <p>{lesson(route.module,"See the lab")} {who.role==="beginner" && <a data-track="Guide: free lab" href="/ai-labs/">Try a free lab →</a>}</p>
      </>;
      case "fees":return <><strong>AI Platform Engineering</strong>
        <p><b>Live · <CoursePrice plan="live"/></b> includes interactive classes, recordings, personal mentorship and job support.</p>
        <p><b>Recordings · <CoursePrice plan="recordings"/></b> is self-paced with lifetime access. Live sessions and mentorship are excluded.</p>
        <a href={destination+"#pricing"} data-track="Guide: enrollment options">Compare plans &amp; enroll →</a></>;
      case "schedule":return <>Five months, Monday to Friday, 6:30–7:30 AM IST. The January cohort starts on 6 January 2027 in India, the evening of January 5 in New York and Mexico City. Live classes are recorded. <a data-track="Guide: time zone" href="/global-training/">Check my local time →</a></>;
      case "trainers":return <>Rajinikanth teaches all AI sessions. Supporting trainers cover DevOps, Kubernetes and Backstage. Alumni sessions are planned. {lesson(1,"See the foundations")}</>;
      case "support":return <>Please confirm personal terms or payment issues directly with Rajinikanth. There is no job or salary guarantee. Keep payment details out of chat. <a href="/refund-policy/" data-track="Guide: refund terms">Read the refund policy →</a></>;
      case "compare":return <><p><a data-track="Guide: platform" href={destination}>AI Platform Engineering</a> for model deployment, private GPUs, agents and production operations.</p><p><a data-track="Guide: automation" href={tracks.automation.path}>AI Automation</a> for a two-month course on building workflows.</p><p><a data-track="Guide: FDE" href={tracks.fde.path}>Forward Deployed Engineering</a> for customer discovery, prototyping and handover. Waitlist only.</p></>;
      case "fde":return <>The self-paced FDE course follows a customer case from discovery to handover. Join the free waitlist. <a data-track="Guide: FDE" href={tracks.fde.path}>Explore FDE →</a></>;
      case "automation":return <>For AI-assisted development and business workflows, explore the two-month live course. <a data-track="Guide: automation" href={tracks.automation.path}>See AI Automation →</a></>;
      case "mentorship":return <>In India the six-month ₹69,999 plan combines the masterclass with 12 scheduled one-to-one hours, including two mock interviews. Enquire on WhatsApp before joining. <a data-track="Guide: mentorship" href="/mentorship/">View mentorship →</a></>;
      case "prerequisites":return <>Bring basic Python, Git and command-line skills. You can learn Docker, Kubernetes and ML fundamentals during the course. <a href={destination+"#free-preview"} data-track="Guide: free preview">Try the free lesson →</a></>;
      case "cloud":return <>Compare Amazon Bedrock, Microsoft Foundry (formerly Azure AI Foundry) and Vertex AI. Test model endpoints, identity and failure handling. {lesson(2)}</>;
      case "security":return <>Test permissions, preserve an audit trail and redact sensitive data from traces. {lesson(9)}</>;
      case "releases":return <>Trace prompts, test model and agent behaviour against examples, and practise rollback. {lesson(8)}</>;
      case "course":return <>Build one incident platform across 11 modules, 49 hands-on labs and four capstone projects. <a data-track="Guide: syllabus" href={destination+"#full-syllabus"}>Browse the curriculum →</a></>;
      case "sensitive":return "Please leave out contact details, links, passwords and payment information. You can share contact details in the private call form.";
      case "contact":return "Request a free 15-minute call below. Rajinikanth will contact you to arrange a time.";
      default:return "I can help with course fit, prerequisites, fees, schedules and labs. For anything personal, ask Rajinikanth directly.";
    }
  }
  const actions:Topic[]= !last?["role","fees","schedule","compare","trainers"]:
    current==="role"||current==="goal"?[]:current==="plan"?["fees","schedule","role"]:["role","fees","schedule","course"].filter(t=>!last.replies.includes(t as Topic)) as Topic[];
  const choices=current==="role"?roleOptions.map(role=><button key={role} onClick={()=>reply(backgrounds[role],["goal"],{role,seniority:p.seniority})}>{backgrounds[role]}</button>):
    current==="goal"?goalOptions.map(goal=><button key={goal} onClick={()=>reply(goals[goal],["plan"],{...p,goal})}>{goals[goal]}</button>):
    actions.map(t=><button key={t} onClick={()=>reply(topics[t],[t],t==="role"?{}:p)}>{topics[t]}</button>);
  const chat = (
    <section data-clarity-mask="true" aria-label="Course guide">
      <div className="advisorTop"><span>Automated course guide</span>{last && <button onClick={clear}>Start over</button>}</div>
      <div className="advisorThread" role="log" aria-label="Course conversation" aria-live="polite" ref={log} tabIndex={0}>
        {!last && <p>What would you like to know? Try “I have 12 years in DevOps. How do I move into AI architecture?”</p>}
        {turns.map(({label,replies,profile},i)=><div key={i}>
          <p className="advisorYou"><span className="sr-only">You asked </span>{label}</p>
          <div className="advisorReply">{replies.map(t=><div key={t}>{answer(t,profile)}</div>)}</div>
        </div>)}
        {plan && <div className="advisorReply">{plan==="waiting"?"Choosing two labs for your goal…":plan==="failed"?"The AI planner is unavailable. You can still use the course guide above or request a free call.":<>
          <b>AI practice plan</b><ol>{plan.modules.map(n=><li key={n}>{lesson(n)}</li>)}</ol><p>Design review · {questions[plan.question]}</p></>}</div>}
      </div>
      <div className="advisorChoices">{choices}</div>
      {available && current==="plan" && !plan && <div className="advisorOpt">
        <button onClick={()=>form(!showForm)} aria-expanded={showForm}>Personalise with AI</button>
        {showForm && <div><p>Send only these categories to ClaudeUltra via Supabase for a suggested lab sequence. Your typed message and contact details stay out of the request.</p><b>{profileLabel({...p,goal:target(p)})}</b><button onClick={personalize}>Get my AI plan</button></div>}
      </div>}
      <form autoComplete="off" onSubmit={e=>{e.preventDefault();submit();}}>
        <input type="text" aria-label="Your course question" value={text} maxLength={260} placeholder="Ask a course question…" onChange={e=>type(e.target.value)}/>
        <button type="submit" disabled={!text.trim()}>Send</button>
      </form>
      <small>Your question is matched on this device. Leave out private details. <a href="/privacy-policy/">Privacy</a></small>
      <div className="advisorReach">
        <button type="button" onClick={call}>Request a free 15-min call →</button>
        <a href={LINKS.whatsapp+"?text="+encodeURIComponent("Hi Rajinikanth, could we discuss "+(current==="plan"?paths[target(p)].title:current==="mentorship"?"personal mentorship":current==="fees"?"the course fees":"the AI courses")+"?")} data-track="Guide: WhatsApp" rel="noopener noreferrer" target="_blank">Ask on WhatsApp ↗</a>
      </div>
    </section>
  );
  if(floating)return <>
    <button className={"aiLaunch"+(animate?" aiIntro":"")} aria-haspopup="dialog" aria-controls="ai-guide-panel" aria-expanded={expanded}
      onAnimationEnd={()=>pop(false)} onClick={()=>{
        panel.current?.showModal();
        setExpanded(true);
        track("floating guide opened");
      }}>
      <svg aria-hidden="true" viewBox="0 0 28 28" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M16 3H9a6 6 0 0 0-6 6v7a6 6 0 0 0 5 6v4l6-4h5a6 6 0 0 0 6-6v-4"/>
        <path fill="currentColor" stroke="none" d="M13 6q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7M22 0q1 4 5 5-4 1-5 5-1-4-5-5 4-1 5-5"/>
      </svg>
      Ask AI
    </button>
    <dialog id="ai-guide-panel" ref={panel} className="advisor aiPanel" aria-labelledby="ai-guide-title"
      onClose={()=>setExpanded(false)} onClick={e=>{
        if((e.target as Element).closest("a"))panel.current?.close();
        if(e.target!==e.currentTarget)return;
        const box=e.currentTarget.getBoundingClientRect();
        if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)panel.current?.close();
      }}>
      <header><b id="ai-guide-title">AI course guide</b><button aria-label="Close course guide" onClick={()=>panel.current?.close()}>×</button></header>
      {chat}
    </dialog>
  </>;
  return <details className="advisor" id="course-questions" ref={root} onToggle={e=>{
    const open=e.currentTarget.open;setExpanded(open);
    if(open)track("opened");
  }}>
    <summary>
      <span className="advisorBadge" aria-hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4v-4c-1 0-1-1-1-2V6a2 2 0 0 1 2-2Z"/><path d="M7 9h10M7 13h6"/></svg></span>
      <span><b>Ask the academy</b><small>Find your learning path, compare fees or ask a course question.</small></span>
      <span className="advisorOpen">{expanded?"Close":"Start chat"} <span aria-hidden>{expanded?"−":"→"}</span></span>
    </summary>
    {chat}
  </details>;
}
