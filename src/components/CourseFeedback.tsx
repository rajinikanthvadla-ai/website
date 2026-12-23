"use client";

import { useState } from "react";
import { track } from "./CareerCallForm";

const reasons = [
  ["Fee", "Course fee"],
  ["Installments", "Payment options"],
  ["Timing", "Class schedule"],
  ["Preview", "A sample lesson"],
  ["Prerequisites", "Required skills"],
  ["Guidance", "Personal guidance"],
  ["Comparing", "Comparing courses"],
  ["Later", "Planning for later"],
] as const;

export default function CourseFeedback({ course }: { course: "platform" | "automation" | "fde" }) {
  const [answer, setAnswer] = useState("");
  const isFde = course === "fde";
  const key = "rv-choice-" + course;
  function choose(code: string) {
    if (answer) return;
    try {
      if (!sessionStorage.getItem(key)) {
        track("Feedback: " + course + "/" + code);
        sessionStorage.setItem(key, code);
      }
    } catch { track("Feedback: " + course + "/" + code); }
    setAnswer(code);
  }
  const preview = course === "platform" ? "/mlops-aiops-masterclass/#free-preview" : "/courses/" + (isFde ? "fde" : "ai-automation") + "/#free-preview";
  const next = answer === "Preview" ? [preview, "Try the free lesson"]
    : answer === "Comparing" ? ["/courses/", "Compare the courses"]
    : answer === "Prerequisites" ? ["/path/", "Check your learning path"]
    : answer === "Later" ? ["/syllabus/", "Review the syllabus"]
    : ["/free-career-call/", "Discuss it on a free call"];
  return (
    <details className="mx-auto my-6 max-w-3xl rounded-2xl border border-violet-200 bg-violet-50 px-5 py-4 text-left text-slate-900">
      <summary className="cursor-pointer font-semibold text-base">Still deciding? What would help you choose?</summary>
      {!answer ? <>
        <p className="mt-2 text-sm text-slate-600">Optional · Choose one topic. No contact details needed.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {reasons.filter(([id]) => !isFde || id !== "Installments").map(([id, text]) => (
            <button type="button" key={id} onClick={() => choose(id)}
              className="rounded-xl bg-white border border-violet-200 px-4 py-3 text-sm text-violet-900 font-semibold hover:border-violet-600 focus-visible:outline-2">
              {isFde && id === "Timing" ? "Release timing" : text}
            </button>
          ))}
        </div>
      </> : <p className="mt-3 text-sm" role="status">Thanks for your feedback.{" "}
        <a className="font-semibold underline text-violet-800" href={next[0]}>{next[1]} →</a>
      </p>}
    </details>
  );
}
