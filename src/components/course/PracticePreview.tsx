"use client";

import { useEffect, useState } from "react";
import { requestCall, tracks, type Track } from "@/lib/academy-path";
import { track } from "@/components/CareerCallForm";
import "./practice.css";

type Step = {
  prompt: string;
  choices: [string, string, string][];
  // Each decision includes the outcome and an explanation.
  best: number;
};
type Lesson = { title: string; short: string; flow: string[]; steps: Step[]; takeaway: string };
const lessons: Record<Track, Lesson> = {
  platform: {
    short: "LLM serving", title: "Can you cut inference latency?",
    flow: ["Requests", "GPU queue", "vLLM", "Response"],
    steps: [
      {
        prompt: "A chat service has a 2 s latency target. At peak load, a slow request spends 2.4 s waiting for a GPU and 0.6 s generating text. What would you test first?",
        choices: [
          ["Shorten every answer by half", "Still above target", "Even if generation falls to 0.3 s, this request still takes 2.7 s. The queue is the bigger delay."],
          ["Test a second warm replica", "The queue shrinks", "With another GPU available, requests can start sooner. Replay the same traffic to see if the extra capacity is worth its cost."],
          ["Raise the timeout to 5 s", "Fewer timeouts, same wait", "A longer timeout lets the request finish but leaves the customer waiting 3 s."],
        ], best: 1,
      },
      {
        prompt: "The replay now shows 0.7 s of queueing and 0.6 s of generation for this request. What would justify a wider rollout?",
        choices: [
          ["Check p95 latency, errors and cost per request under peak load", "Ready for a canary", "One fast request is weak evidence. Compare the slowest 5% boundary, error rate and cost against the old deployment before switching traffic."],
          ["Approve based on the 1.3 s request", "Too little evidence", "A single sample can hide a long queue for other users. Replay the full workload."],
        ], best: 0,
      },
    ], takeaway: "Split queue time from generation time. Change one variable, replay traffic and measure the trade-off.",
  },
  automation: {
    short: "AI automation", title: "Should the agent restart a service?",
    flow: ["Alert", "Runbook search", "Approval", "MCP tool"],
    steps: [
      {
        prompt: "Checkout errors are rising. The agent retrieves a restart guide for staging, but the alert is from production. What should it do?",
        choices: [
          ["Run the staging instructions in production", "Wrong environment", "A matching service name does not establish permission. A production restart can interrupt active payments."],
          ["Retry the same search without filters", "Still ambiguous", "Repeating a broad search can retrieve the same staging document. Use the environment and service as filters."],
          ["Find the approved production guide and cite its version", "Evidence found", "The production guide allows a restart of one replica after approval. The agent can now propose a specific action."],
        ], best: 2,
      },
      {
        prompt: "The on-call engineer approves restarting checkout replica 3 once. Which tool permission fits?",
        choices: [
          ["Allow one restart of replica 3 and log the result", "Scoped execution", "Bind the approval to the target and action. Record the tool result and check health before any further change."],
          ["Allow the agent to restart any checkout replica for an hour", "Permission too broad", "That approval covered one replica and one action. The agent could accidentally repeat the restart elsewhere."],
        ], best: 0,
      },
    ], takeaway: "Retrieve the right evidence, require approval and enforce the approved scope at the tool boundary.",
  },
  fde: {
    short: "FDE discovery", title: "Turn a customer request into a testable brief",
    flow: ["Customer brief", "Discovery", "Pilot", "Handover"],
    steps: [
      {
        prompt: "A support lead says, “We need an AI agent to fix incidents faster.” You have one week for a pilot. What do you ask first?",
        choices: [
          ["Which model should we buy?", "The goal is still unclear", "Model choice depends on the task, data and risk. First find out where responders lose time."],
          ["Walk me through the last incident. Where did the team wait?", "A bottleneck emerges", "The lead says responders spend 18 minutes finding the right runbook. They can share 20 closed tickets, but production access is off limits."],
          ["Can the bot automatically restart production?", "The pilot is too broad", "An automated fix requires permissions, safeguards and rollback. Find one useful task the customer can safely test."],
        ], best: 1,
      },
      {
        prompt: "The team can share 20 closed tickets and approved runbooks. Production access is off limits. Which pilot would you agree on?",
        choices: [
          ["Demo a chatbot on the three easiest incidents", "Hard to evaluate", "A polished demo can hide failure cases. Agree on representative test tickets and a success threshold before building."],
          ["Test read-only suggestions on all 20 tickets and time the lookup", "A measurable pilot", "Agree on a target such as 16 correct suggestions out of 20 and median lookup under five minutes. A responder reviews each citation and records misses."],
        ], best: 1,
      },
    ], takeaway: "Deliver a read-only prototype, a scored test set and a handover note listing the errors that still need human review.",
  },
};

function Exercise({ kind, showcase }: { kind: Track; showcase: boolean }) {
  const lesson = lessons[kind];
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const step = lesson.steps[index];
  const done = index === lesson.steps.length - 1 && answer === step.best;
  const course = tracks[kind];
  return <div className="rvExercise">
    <ol aria-label="Project workflow">{lesson.flow.map((label, i) => <li key={label}>{i > 0 && <span aria-hidden>→</span>}{label}</li>)}</ol>
    <fieldset key={index}>
      <legend><small>Decision {index + 1} of {lesson.steps.length}</small>{step.prompt}</legend>
      {step.choices.map(([label], i) => <button type="button" key={label} aria-pressed={answer === i}
        onClick={() => {
          if (answer === null) track("Practice: " + course.topic + " step " + (index + 1));
          if (i === step.best && index === lesson.steps.length - 1 && !done) track("Practice: completed " + course.topic);
          setAnswer(i);
        }}><span>{String.fromCharCode(65 + i)}</span>{label}</button>)}
    </fieldset>
    <div aria-live="polite">
      {answer !== null && <div className="rvFeedback" data-correct={answer === step.best}>
        <b>{step.choices[answer][1]}</b>
        <p>{step.choices[answer][2]}</p>
        {answer !== step.best ? <strong>Try another answer above.</strong> : done ?
          <p><strong>Takeaway</strong> · {lesson.takeaway}</p> :
          <button type="button" className="notion-btn notion-btn--accent" onClick={(e) => {
            const root = e.currentTarget.closest(".rvExercise");
            setIndex(index + 1);
            setAnswer(null);
            requestAnimationFrame(() => root?.querySelector<HTMLButtonElement>("fieldset button")?.focus());
          }}>Next decision →</button>}
      </div>}
    </div>
    {done && <div className="rvPracticeActions">
      <a className="notion-btn notion-btn--accent" href={showcase ? course.path : kind === "platform" ? "#full-syllabus" : "#curriculum"}>{showcase ? "View course" : "Explore the curriculum"} →</a>
      <button type="button" onClick={() => requestCall({ topic: course.topic + " practice lab", goal: course.name })}>Free career call</button>
      <button type="button" onClick={() => { setIndex(0); setAnswer(null); }}>Try again</button>
    </div>}
  </div>;
}

export default function PracticePreview({ course }: { course?: Track }) {
  const [active, setActive] = useState<Track>(course ?? "platform");
  const [open, setOpen] = useState(!course);
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#free-preview") setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return <section id="free-preview" className="rvPractice" aria-labelledby="practice-title">
    {!course && <div className="rvPracticeTabs" aria-label="Choose a simulation" role="group">
      {(Object.keys(lessons) as Track[]).map((id) => <button type="button" key={id} aria-pressed={id === active} onClick={() => setActive(id)}>{lessons[id].short}</button>)}
    </div>}
    <div className="rvPracticeHead">
      <div><small>{course ? "Free sample lesson" : "Interactive project demo"} · Simulated data</small>
        <h2 id="practice-title">{lessons[active].title}</h2></div>
      {course && <button type="button" aria-expanded={open} aria-controls="practice-body" onClick={() => {
        if (open && window.location.hash === "#free-preview") history.replaceState(history.state, "", location.pathname + location.search);
        setOpen(!open);
      }}>{open ? "Hide lesson −" : "Try the lab →"}</button>}
    </div>
    <div id="practice-body" hidden={!open}><Exercise key={active} kind={active} showcase={!course}/></div>
  </section>;
}
