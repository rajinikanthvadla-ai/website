import { COURSE_USD } from "@/lib/course-pricing";
import { LINKS } from "@/lib/constants";
import { liveClassTimes } from "@/lib/market-zones";

// First live class (a Wednesday). Passing it fixes daylight saving to January 2027.
const COHORT_START = new Date("2027-01-06T00:00:00Z");

const CITIES = [
  { flag: "🇺🇸", city: "New York", tz: "America/New_York" },
  { flag: "🇺🇸", city: "Chicago", tz: "America/Chicago" },
  { flag: "🇺🇸", city: "San Francisco", tz: "America/Los_Angeles" },
  { flag: "🇲🇽", city: "Mexico City", tz: "America/Mexico_City" },
  { flag: "🇨🇦", city: "Toronto", tz: "America/Toronto" },
  { flag: "🇬🇧", city: "London", tz: "Europe/London" },
  { flag: "🇦🇪", city: "Dubai", tz: "Asia/Dubai" },
  { flag: "🇸🇬", city: "Singapore", tz: "Asia/Singapore" },
  { flag: "🇦🇺", city: "Sydney", tz: "Australia/Sydney" },
] as const;

function CityGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {CITIES.map((c) => {
        const t = liveClassTimes(c.tz, COHORT_START);
        return (
          <div key={c.city} className="border border-slate-200 bg-white p-4">
            <p className="text-sm font-bold text-slate-900">
              <span aria-hidden="true" className="mr-1.5">
                {c.flag}
              </span>
              {c.city}
            </p>
            <p className="mt-1 text-base font-semibold text-blue-700">
              {t.start} to {t.end}
            </p>
            <p className="text-[13px] text-slate-500">
              {t.days} · {t.fit}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function FeeNote({ embedded }: { embedded: boolean }) {
  return (
    <p className={`text-slate-600 ${embedded ? "mt-4 text-[13px]" : "mt-6 text-center text-sm"}`}>
      Fee in US dollars: <span className="font-bold text-slate-900">${COURSE_USD.live}</span> live with 1:1 mentorship,{" "}
      <span className="font-bold text-slate-900">${COURSE_USD.recordings}</span> recordings only. Times shift by an hour
      where clocks change.{" "}
      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-blue-700 hover:underline"
      >
        Ask me from your country
      </a>
    </p>
  );
}

/** Shown only to visitors outside India (html[data-zone="A"]). */
export default function GlobalClassTimes({ embedded = false }: { embedded?: boolean }) {
  if (embedded) {
    return (
      <section id="class-times" className="scroll-mt-24">
        <h2 className="font-sans text-xl md:text-2xl font-bold text-slate-900 mb-1">Class time in your city</h2>
        <p className="mb-4 text-sm text-slate-600">
          Starts 6 January 2027 · Monday to Friday, 6:30–7:30 AM IST. Every live class is recorded.
        </p>
        <a className="inline-block text-violet-800 font-semibold underline mb-4" href="/global-training/">Check your local start date and fees →</a>
        <div className="zone-gl">
          <CityGrid />
          <FeeNote embedded />
        </div>
      </section>
    );
  }

  return (
    <section id="class-times" className="zone-gl border-b border-slate-200 bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-8 text-center">
          <p className="mb-2 text-[13px] font-bold uppercase tracking-widest text-blue-700">Live online worldwide</p>
          <h2 className="font-display text-2xl font-bold text-slate-900 md:text-3xl">Class time in your city</h2>
          <p className="mt-2 text-sm text-slate-600">
            Live Monday to Friday, January 2027. Every class is recorded, so a time that does not fit still works.
          </p>
        </div>
        <CityGrid />
        <FeeNote embedded={false} />
      </div>
    </section>
  );
}
