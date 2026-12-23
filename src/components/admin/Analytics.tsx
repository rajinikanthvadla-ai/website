"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { BarList, Card, Notice, SectionTitle } from "./ui";

type Item = { name: string; count: number };
type Summary = {
  visitors: number;
  pageviews: number;
  clicks: number;
  by_day: { day: string; visitors: number; pageviews: number }[];
  sources: Item[];
  landing_pages: Item[];
  top_pages: Item[];
  campaigns: Item[];
  search_terms: Item[];
  clicks_top: Item[];
  devices: Item[];
  regions: Item[];
};

export default function Analytics({ db }: { db: SupabaseClient }) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Summary | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setData(null);
    db.rpc("analytics_summary", { p_days: days }).then(({ data: d, error: e }) => {
      if (!active) return;
      if (e) return setError(e.message);
      setError("");
      setData(d as Summary);
    });
    return () => {active=false;};
  }, [db, days]);

  const maxDay = Math.max(1, ...(data?.by_day ?? []).map((d) => d.visitors));

  return (
    <div className="grid gap-4">
      <SectionTitle
        title="Analytics"
        sub="First-party: sources, landing pages, clicks. For city/country, scroll heatmaps and session replay use Clarity. For Google search words use Search Console."
        actions={
          <div className="inline-flex rounded-lg border border-slate-300 overflow-hidden">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`px-3 py-2 text-sm font-semibold ${days === d ? "bg-[#0f172a] text-white" : "bg-white text-slate-700"}`}
              >
                {d} days
              </button>
            ))}
          </div>
        }
      />
      <Card>
        <p className="font-semibold text-[#0f172a] mb-1">Observe users (external)</p>
        <p className="text-xs text-slate-500 mb-3">
          This board does not store city or heatmaps. Open these for deeper observation.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800 hover:border-teal-600"
            href="https://clarity.microsoft.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Clarity →
          </a>
          <a
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800 hover:border-teal-600"
            href="https://search.google.com/search-console/performance/search-analytics"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Search Console →
          </a>
          <a
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800 hover:border-teal-600"
            href="https://www.bing.com/webmasters"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bing Webmaster →
          </a>
        </div>
      </Card>
      {error ? <Notice tone="error">{error}</Notice> : null}
      {!data && !error ? <p className="text-sm text-slate-500">Loading...</p> : null}

      {data ? (
        <>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Sessions", data.visitors],
              ["Page views", data.pageviews],
              ["Tracked events", data.clicks],
            ].map(([label, value]) => (
              <Card key={label as string}>
                <p className="font-display text-3xl font-bold text-[#0f172a] tabular-nums">{value as number}</p>
                <p className="text-xs text-slate-500">{label as string}</p>
              </Card>
            ))}
          </div>

          <Intent key={days} days={days} db={db} />
          <Card>
            <p className="font-semibold text-[#0f172a] mb-3">Sessions per day</p>
            {data.by_day.length ? (
              <div className="flex items-end gap-[3px] h-32" role="img" aria-label="Sessions per day">
                {data.by_day.map((d) => (
                  <div key={d.day} className="flex-1 min-w-[3px] rounded-t bg-teal-600/80 hover:bg-[#c2410c]" style={{ height: `${(d.visitors / maxDay) * 100}%` }} title={`${d.day}: ${d.visitors} sessions, ${d.pageviews} views`} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">No visits recorded yet.</p>
            )}
          </Card>

          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">Where visitors come from</p>
              <p className="text-xs text-slate-500 mb-3">Search engines, AI assistants (ChatGPT, Perplexity), social, or your tagged links.</p>
              <BarList items={data.sources} />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">First page they land on</p>
              <p className="text-xs text-slate-500 mb-3">This is the topic that brought them. The strongest signal of what to build or sell next.</p>
              <BarList items={data.landing_pages} />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">Most frequent actions</p>
              <p className="text-xs text-slate-500 mb-3">Enroll, WhatsApp, checkout, booking and outbound links.</p>
              <BarList items={data.clicks_top.filter(x=>! /^(?:View:|Feedback:|Career call: popup shown)/.test(x.name))} />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-3">Most viewed pages</p>
              <BarList items={data.top_pages} />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">Search words</p>
              <p className="text-xs text-slate-500 mb-3">
                Google and Bing hide search words from websites. Words show here only from links you tag with utm_term (ads, posts). For
                Google search words open{" "}
                <a className="text-teal-700 underline" href="https://search.google.com/search-console/performance/search-analytics" target="_blank" rel="noopener noreferrer">
                  Search Console
                </a>{" "}
                and{" "}
                <a className="text-teal-700 underline" href="https://www.bing.com/webmasters" target="_blank" rel="noopener noreferrer">
                  Bing Webmaster
                </a>
                .
              </p>
              <BarList items={data.search_terms} empty="No tagged search words yet." />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">Campaigns</p>
              <p className="text-xs text-slate-500 mb-3">
                From links like <code className="text-[11px]">?utm_source=youtube&amp;utm_campaign=dec-batch</code>
              </p>
              <BarList items={data.campaigns} empty="No tagged links yet." />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-3">Devices</p>
              <BarList items={data.devices} />
            </Card>
            <Card>
              <p className="font-semibold text-[#0f172a] mb-1">Regions</p>
              <p className="text-xs text-slate-500 mb-3">From the visitor&apos;s time zone (Asia/Kolkata is India).</p>
              <BarList items={data.regions} />
            </Card>
          </div>
        </>
      ) : null}
    </div>
  );
}

const signals: [string, RegExp][] = [
  ["International plans seen", /^View: plans$/],
  ["Syllabus seen", /^View: (full-syllabus|curriculum)$/],
  ["Pricing seen", /^View: (pricing|enroll)$/],
  ["Practice started", /^Practice: .* step 1$/],
  ["Practice finished", /^Practice: completed /],
  ["Call popup shown", /^Career call: popup shown$/],
  ["Call request sent", /^Career call: request sent/],
  ["WhatsApp link opened", /^WhatsApp:/],
  ["Checkout link opened", /^Checkout:/],
];
function Intent({db,days}:{db:SupabaseClient;days:number}) {
  const [report,setReport] = useState<{counts:Item[];answers:Item[];partial:boolean}|null>(null);
  const [failed,setFailed] = useState(false);
  useEffect(()=>{
    let active = true;
    const now = Date.now();
    const since = new Date(now - days * 86400000).toISOString();
    async function read() {
      const groups = signals.map(()=>new Set<string>());
      const feedback = new Map<string, Set<string>>();
      let partial = true;
      for(let start=0; start<30000 && active; start+=1000){
        const {data,error} = await db.from("site_events").select("session_id,label").eq("type","click")
          .gte("created_at",since).lt("created_at",new Date(now).toISOString()).order("id",{ascending:false}).range(start,start+999);
        if(error || !data) throw new Error("Unavailable");
        for(const row of data) {
          const label = String(row.label);
          signals.forEach(([,re],i)=>{if(re.test(label))groups[i].add(row.session_id);});
          const match = /^Feedback: (platform|automation|fde)\/(Fee|Timing|Preview|Installments|Prerequisites|Guidance|Comparing|Later)$/.exec(label);
          if(match){
            const name = match[1] + " · " + match[2];
            if(!feedback.has(name))feedback.set(name,new Set());
            feedback.get(name)!.add(row.session_id);
          }
        }
        if(data.length < 1000) {partial=false; break;}
      }
      if(active)setReport({counts:signals.map(([name],i)=>({name,count:groups[i].size})),
        answers:Array.from(feedback,([name,sessions])=>({name,count:sessions.size})).sort((a,b)=>b.count-a.count),partial});
    }
    read().catch(()=>{if(active)setFailed(true);});
    return ()=>{active=false;};
  },[db,days]);
  return <Card>
    <h3 className="font-semibold">What students do before enrolling</h3>
    <p className="text-sm text-slate-600 my-2">Each row counts distinct sessions independently. A popup view is automatic. Opening checkout does not confirm a payment.</p>
    {failed ? <Notice tone="error">Could not read session signals.</Notice> : !report ? "Loading…" : <>
      {report.partial && <Notice>Limited to the latest 30,000 tracked events.</Notice>}
      <div className="grid md:grid-cols-2 gap-6">
        <div>{report.counts.map(item=><p key={item.name} className="flex justify-between text-sm py-1"><span>{item.name}</span><strong>{item.count}</strong></p>)}</div>
        <div><h4 className="mb-2 font-semibold text-sm">What would help them decide?</h4>
          {report.answers.length ? <BarList items={report.answers} /> : <p className="text-sm">No optional responses in this period.</p>}
        </div>
      </div>
    </>}
    <p className="text-sm mt-4"><a href="https://dashboard.razorpay.com/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Verify payments in Razorpay ↗</a></p>
  </Card>;
}
