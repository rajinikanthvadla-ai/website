"use client";

import { useEffect, useState } from "react";
import { COURSE_INR, COURSE_USD } from "@/lib/course-pricing";
import { liveClassTimes } from "@/lib/market-zones";

const cities = [
  ["Mexico City", "America/Mexico_City", "mexico"], ["Monterrey", "America/Monterrey"],
  ["Tijuana", "America/Tijuana"], ["Cancún", "America/Cancun"],
  ["Los Angeles", "America/Los_Angeles"], ["Denver", "America/Denver"], ["Chicago", "America/Chicago"],
  ["New York", "America/New_York", "usa"], ["Toronto", "America/Toronto", "canada"], ["Vancouver", "America/Vancouver"],
  ["Bogotá", "America/Bogota"], ["Lima", "America/Lima"], ["Santiago", "America/Santiago"],
  ["São Paulo", "America/Sao_Paulo"], ["Buenos Aires", "America/Argentina/Buenos_Aires"],
  ["London", "Europe/London", "uk"], ["Dublin", "Europe/Dublin", "ireland"], ["Madrid", "Europe/Madrid"],
  ["Berlin", "Europe/Berlin", "germany"], ["Amsterdam", "Europe/Amsterdam", "netherlands"],
  ["Luxembourg", "Europe/Luxembourg", "luxembourg"], ["Paris", "Europe/Paris"],
  ["Lagos", "Africa/Lagos"], ["Johannesburg", "Africa/Johannesburg"], ["Nairobi", "Africa/Nairobi"],
  ["Dubai", "Asia/Dubai", "uae"], ["Riyadh", "Asia/Riyadh", "saudi-arabia"], ["Doha", "Asia/Qatar", "qatar"],
  ["Hyderabad", "Asia/Kolkata", "india"], ["Singapore", "Asia/Singapore", "singapore"],
  ["Manila", "Asia/Manila"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney", "australia"],
  ["Auckland", "Pacific/Auckland"],
];
const first = new Date("2027-01-06T01:00:00Z");
const april = new Date("2027-04-14T01:00:00Z");
const course = "/mlops-aiops-masterclass/";
const link = "font-semibold text-violet-800 underline underline-offset-4 hover:text-violet-600";
const button = "inline-flex justify-center rounded-xl bg-violet-700 px-5 py-3 font-bold text-white hover:bg-violet-800";
export default function InternationalGuide({ spanish = false }: { spanish?: boolean }) {
  const tr = (en: string, es: string) => spanish ? es : en;
  const [zone, setZone] = useState(spanish ? cities[0][1] : "America/New_York");
  const [device, setDevice] = useState("");
  useEffect(() => {
    const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const local = browserZone === "Asia/Calcutta" ? "Asia/Kolkata" : browserZone;
    setDevice(local);
    const anchor = cities.find(c => c[2] && "#" + c[2] === window.location.hash);
    if (anchor) setZone(anchor[1]);
    else if (local && (!spanish || cities.slice(0, 4).some(c => c[1] === local))) setZone(local);
  }, [spanish]);
  const name = (city: string) => spanish ? ({"Mexico City":"Ciudad de México","New York":"Nueva York",London:"Londres"} as Record<string,string>)[city] || city : city;
  const date = (timeZone: string, full = true) => new Intl.DateTimeFormat(tr("en-US","es-MX"), {
    timeZone, weekday: full ? "long" : undefined, month: full ? "long" : "short", day: "numeric", year: full ? "numeric" : undefined,
  }).format(first);
  const t = liveClassTimes(zone, first);
  const spring = liveClassTimes(zone, april);
  const days = tr(t.days, t.days === "Sun–Thu" ? "Domingo a jueves" : "Lunes a viernes");
  const india = zone === "Asia/Kolkata";
  const region = india ? "?region=india" : "?region=global";
  const price = (k: "live" | "recordings") => india ? "₹" + COURSE_INR[k].toLocaleString("en-IN") : "USD $" + COURSE_USD[k];
  const overnight = t.fit.startsWith("Overnight");
  return (
    <div lang={tr("en","es")} className="bg-white text-slate-900">
      <section className="border-b border-violet-100 bg-gradient-to-br from-white via-violet-50 to-indigo-100">
        <div className="mx-auto max-w-6xl px-5 py-10 md:py-16">
          <div className="flex items-center justify-between gap-4 mb-7">
            <p className="font-bold text-xs tracking-widest text-violet-800 uppercase">Rajinikanth Vadla · {tr("Online","En línea")}</p>
            <a className={link} hrefLang={tr("es","en")} href={tr("/es/curso-ingenieria-ia/", "/global-training/")}>{tr("Español","English")}</a>
          </div>
          <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[#101641]">{tr("AI Platform Engineering Masterclass","Curso de ingeniería de plataformas de IA")}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">{tr("Take a model from your laptop to Kubernetes. Build an API, measure inference latency and use an AI agent to investigate incidents.","Lleva un modelo de tu computadora a Kubernetes. Crea una API, mide la latencia de inferencia y usa un agente de IA para investigar incidentes.")}</p>
              <p className="my-6 font-bold text-indigo-950">{tr("Taught in English · 20 weeks · 4 projects","Clases en inglés · 20 semanas · 4 proyectos")}</p>
              <div className="flex flex-wrap gap-5 items-center">
                <a className={button} href={course + "#free-preview"} data-track="Global: practice">{tr("Try a free lesson","Probar una clase en inglés")} →</a>
                <a className={link} href={course + "#full-syllabus"}>{tr("All 11 modules","Ver los 11 módulos")}</a>
              </div>
            </div>
            <section className="rounded-3xl bg-[#111940] shadow-xl p-6 md:p-8 text-white">
              <label htmlFor="rv-city" className="text-sm font-semibold text-violet-100">{tr("Your city or time zone","Tu ciudad o zona horaria")}</label>
              <select id="rv-city" className="scroll-mt-32 mt-2 w-full min-w-0 rounded-xl bg-white p-3 font-semibold text-slate-900" value={zone} onChange={e=>setZone(e.target.value)}>
                {device && !cities.some(c=>c[1] === device) && <option value={device}>{device.replaceAll("_"," ")}</option>}
                {cities.map(([city,tz])=><option key={tz} value={tz}>{name(city)}</option>)}
              </select>
              <div aria-live="polite" className="mt-6">
                <p className="text-xs font-semibold tracking-widest uppercase text-violet-200">{tr("First live class","Primera clase en vivo")}</p>
                <p className="mt-2 font-medium">{date(zone)}</p>
                <p className="my-2 text-2xl md:text-3xl font-bold tracking-tight">{t.start} – {t.end}</p>
                <p>{days} · {tr("Local time","Hora local")}</p>
                {spring.start !== t.start && <p className="mt-3 text-sm text-indigo-100">{tr("In mid-April after the clock change","A mediados de abril, tras el cambio de horario")} · {spring.start} – {spring.end}</p>}
                <p className="mt-5 border-t border-white/20 pt-4 text-indigo-100">{overnight ? tr("Prefer daytime study? Choose recordings below.","¿Prefieres estudiar de día? Elige las grabaciones.") : tr("Every live class is recorded.","Todas las clases en vivo se graban.")}</p>
              </div>
              <a href="#plans" className="mt-3 inline-block font-bold text-white underline underline-offset-4">{tr("Compare fees","Comparar precios")} ↓</a>
            </section>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <h2 id="plans" className="scroll-mt-28 text-3xl font-bold">{tr("Choose how to study","Elige cómo estudiar")}</h2>
        <p className="mt-3 text-slate-600">{tr("Classes and recordings are in English. Fees shown for the selected location.","Las clases y las grabaciones están en inglés. Los precios corresponden a la ubicación seleccionada.")}</p>
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          {(["live","recordings"] as const).map(plan=>{
            const live = plan === "live";
            return <article key={plan} className={live !== overnight ? "rounded-2xl border border-violet-300 bg-violet-50 p-6" : "rounded-2xl border border-slate-200 p-6"}>
              <h3 className="text-lg font-semibold">{live ? tr("Live with mentorship","Clases en vivo con mentoría") : tr("Recordings only","Solo grabaciones")}</h3>
              <p className="my-3 text-3xl font-bold text-indigo-950">{price(plan)}</p>
              <p className="mb-5 text-slate-700">{live ? tr("Join the class, ask questions, practice interviews and keep access to the recordings.","Participa en clase, resuelve dudas, practica entrevistas y conserva el acceso a las grabaciones.") : tr("Study at your own pace with recordings, projects and solutions. No live sessions or personal mentoring.","Estudia a tu ritmo con grabaciones, proyectos y soluciones. Sin sesiones en vivo ni mentoría individual.")}</p>
              <a className={link} href={live ? "/enroll/" + region : course + region + "#recording-plan"} data-track={"Global: " + plan}>{live ? tr("Review live enrollment","Ver inscripción en vivo") : tr("Review recording access","Ver acceso a grabaciones")} →</a>
            </article>;
          })}
        </div>
        <p className="my-7"><a className={link} href="/free-career-call/" data-track="Global: career call">{tr("Discuss your experience and schedule on a free career call","Solicita una llamada gratuita en inglés para hablar de tu perfil y horario")} →</a></p>
        <section className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-2xl font-bold mb-3">{tr("One class, different local dates","La misma clase en distintas fechas locales")}</h2>
          <p className="text-slate-600 mb-6">{tr("The course starts on Wednesday, January 6, 2027 in India. In the Americas, join on Tuesday evening, January 5. Check the planner above for seasonal time changes.","En Ciudad de México la primera clase es el martes 5 de enero de 2027 de 7 a 8 p. m. En India ya es miércoles 6. Si vives en la frontera, selecciona tu zona horaria para ver los cambios de horario.")}</p>
          <div className="grid md:grid-cols-2 md:gap-x-8 text-sm">
            {cities.filter(([city,,id])=>id || ["Los Angeles","Bogotá","Tijuana","Madrid","São Paulo"].includes(city)).map(([city,tz,id])=>{
              const when = liveClassTimes(tz,first);
              return <a key={tz} id={id} href="#rv-city" onClick={()=>setZone(tz)} className="flex flex-wrap gap-2 justify-between border-b border-slate-200 py-3 scroll-mt-28 hover:text-violet-800">
                <span className="font-semibold">{name(city)}</span><span>{date(tz,false)} · {when.start}</span>
              </a>;
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
