"use client";
import { useState } from "react";
import type { Row } from "@/lib/admin-client";
import { whatsappLink } from "./askReview";
const stages = [
  "New",
  "Contacted",
  "Call booked",
  "Call completed",
  "Interested",
  "Enrolled",
  "Lost",
  "Spam",
];
const pattern =
  /^\[RV:(Call booked|Call completed|Interested|Contacted|New|Enrolled|Lost|Spam)\|(\d{4}-\d\d-\d\d|)\]\n?/;
function info(r: Row) {
  const n = String(r.notes || ""),
    m = n.match(pattern);
  const stage = stages.find((s) => s.toLowerCase() === r.status) || stages[0];
  return {
    stage: r.status === "contacted" && m ? m[1] : stage,
    date: m?.[2] || "",
    notes: n.replace(pattern, ""),
  };
}
function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
export function Pipeline({
  rows,
  save,
}: {
  rows: Row[];
  save: (id: string, p: Row) => Promise<boolean>;
}) {
  const [filter, F] = useState("All"),
    [channel, C] = useState("All sources"),
    [busy, B] = useState(false);
  const source = (r: Row) => r.utm_source || "Unattributed";
  const data = rows.filter(
    (r) => channel === "All sources" || source(r) === channel,
  );
  const count = (f: string) =>
    data.filter((r) => {
      const a = info(r);
      return (
        f === "All" ||
        (f === "Due"
          ? a.date &&
            a.date <= today() &&
            !["Enrolled", "Lost", "Spam"].includes(a.stage)
          : a.stage === f)
      );
    });
  const visible = count(filter).sort((a, b) =>
    (info(a).date || "9999").localeCompare(info(b).date || "9999"),
  );
  return (
    <section className="pipe">
      <header>
        <div>
          <small>LEAD MANAGEMENT</small>
          <h2>Conversations</h2>
        </div>
        <select
          aria-label="Campaign source"
          value={channel}
          onChange={(e) => C(e.target.value)}
        >
          {Array.from(new Set(["All sources", ...rows.map(source)])).map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
      </header>
      <p>
        Current inbox results · {count("Enrolled").length} of {data.length}{" "}
        marked enrolled ·{" "}
        {data.length
          ? Math.round((100 * count("Enrolled").length) / data.length)
          : 0}
        %
      </p>
      <nav>
        {["All", "Due", ...stages].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => F(s)}>
            {s}
            <b>{count(s).length}</b>
          </button>
        ))}
      </nav>
      {visible.length === 0 && <p>No matching leads.</p>}
      {visible.map((r) => {
        const a = info(r);
        return (
          <details open={r.id==="0"} key={r.id + JSON.stringify(a)}>
            <summary><span className="editLead">Edit lead</span>
              {r.name} · {a.stage} {a.date && " · " + a.date}
              <small>
                {source(r)} · {r.interest}
              </small>
            </summary>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget),
                  s = String(f.get("stage"));
                B(true);
                try {
                  await save(r.id, {
                    status: [
                      "Call booked",
                      "Call completed",
                      "Interested",
                    ].includes(s)
                      ? "contacted"
                      : s.toLowerCase(),
                    notes:
                      "[RV:" + s + "|" + f.get("day") + "]\n" + f.get("notes"),
                  });
                } finally {
                  B(false);
                }
              }}
            >
              <label>
                Stage
                <select name="stage" defaultValue={a.stage}>
                  {stages.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Next follow-up
                <input name="day" type="date" defaultValue={a.date} />
              </label>
              <label>
                Private notes
                <textarea name="notes" defaultValue={a.notes} />
              </label>
              <button disabled={busy}>Save changes</button>
            </form>
            <label>
              Message draft
              <textarea
                defaultValue={
                  "Hi " +
                  r.name.split(" ")[0] +
                  ", thanks for reaching out about " +
                  (r.interest || "AI engineering") +
                  ". What role are you aiming for, and what would you like to cover on our call?"
                }
              />
            </label>
            {r.whatsapp && (
              <button
                onClick={(e) =>
                  window.open(
                    whatsappLink(
                      r.whatsapp,
                      e.currentTarget.previousElementSibling!.querySelector(
                        "textarea",
                      )!.value,
                    ),
                    "_blank",
                    "noopener",
                  )
                }
              >
                Review in WhatsApp
              </button>
            )}
          </details>
        );
      })}
    </section>
  );
}
export function Demo() {
 const [saved,notice]=useState("");
  const [rows, set] = useState<Row[]>(() =>
    ["Asha", "Sam", "Mira", "Dev", "Riya"].map((name, i) => ({
      name,
      id: String(i),
      status: ["new", "contacted", "contacted", "contacted", "enrolled"][i],
      notes:
        i === 2
          ? "[RV:Call booked|" + today() + "]"
          : i === 3
            ? "[RV:Interested|]"
            : "",
      utm_source: ["LinkedIn", "Google", "YouTube"][i % 3],
      interest: i % 2 ? "Masterclass" : "Free AI career call",
    })),
  );
  return (
    <div style={{ maxWidth: 1080, margin: "36px auto", padding: 16 }}>
      <h1 className="text-3xl font-bold">Practice managing a lead</h1><p className="my-3">Open Edit lead, change the stage, choose a follow-up date and save. Select Due to see who needs a reply today. Fictional records reset on refresh.</p><p role="status" className="text-emerald-800 font-semibold">{saved}</p>
      <Pipeline
        rows={rows}
        save={async (id, p) => {
          notice("Saved in this demo. The stage counts have been updated.");set((rs) => rs.map((r) => (r.id === id ? { ...r, ...p } : r)));
          return true;
        }}
      />
    </div>
  );
}
