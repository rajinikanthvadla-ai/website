"use client";

import { useEffect, useState } from "react";

const start = Date.parse("2027-01-06T06:30:00+05:30");

export default function CohortClock({ home=false }: { home?: boolean }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(()=>{
    const update = () => {
      const left = Math.max(0, Math.ceil((start-Date.now())/1000));
      setSeconds(left);
      if(!left) clearInterval(id);
    };
    const id = window.setInterval(update,1000);
    update();
    return ()=>window.clearInterval(id);
  },[]);
  const digits = (v:number)=>String(Math.floor(v)).padStart(2,"0");
  const left = seconds === null ? "" : `${digits(seconds/86400)}d ${digits(seconds/3600%24)}h ${digits(seconds/60%60)}m ${digits(seconds%60)}s`;
  return <div className={home ? "clockHome" : "cohortClock"}>
    <span>{seconds===0 ? "January cohort started" : "First live class"} · <time dateTime="2027-01-06T06:30:00+05:30">6 Jan 2027 · 6:30 AM IST</time></span>
    {seconds!==0 && <b role="timer" aria-live="off" aria-label={left ? "Time until class " + left : "Time until class"}>{left || "Starts in January"}</b>}
    {seconds===0 && <a href="/free-career-call/">Check availability →</a>}
  </div>;
}
