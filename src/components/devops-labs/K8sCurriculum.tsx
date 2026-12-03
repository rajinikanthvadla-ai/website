import type { ReactNode } from "react";
import TechIcon from "@/components/architecture/TechIcon";
import K8sArchitectureDiagram from "@/components/devops-labs/K8sArchitectureDiagram";
import K8sWorkloadDiagram from "@/components/devops-labs/K8sWorkloadDiagram";
import {
  CONTROL_PLANE_PARTS,
  CORE_OBJECTS,
  K8S_CURRICULUM_NAV,
  KUBECTL_BASICS,
  SERVICE_TYPES,
  WORKER_PARTS,
} from "@/lib/k8s-curriculum";

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 text-balance mb-4">
        {title}
      </h2>
      {children ? (
        <div className="text-slate-600 text-pretty leading-relaxed space-y-3">{children}</div>
      ) : null}
    </div>
  );
}

export default function K8sCurriculum() {
  return (
    <>
      {/* On-page syllabus */}
      <nav
        aria-label="Kubernetes curriculum sections"
        className="border-b border-slate-200 bg-white sticky top-0 z-20"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 overflow-x-auto">
          <ol className="flex gap-2 min-w-max">
            {K8S_CURRICULUM_NAV.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:border-slate-500 bg-white"
                >
                  <span className="tabular-nums text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* 1. Start here */}
      <section id="start-here" className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading eyebrow="Section 01 · Start here" title="If you are new to Kubernetes, read top to bottom">
            <p>
              This page is your beginner path. No Colab. No GitHub notebook. No uploads. You learn the
              ideas in order, look at diagrams with real logos, then try commands in a dry-run
              terminal on this same page.
            </p>
          </SectionHeading>
          <ol className="grid md:grid-cols-3 gap-4">
            {[
              {
                n: "1",
                t: "Understand",
                d: "What K8s is, how a cluster is built, and the objects you will type every day.",
              },
              {
                n: "2",
                t: "See it",
                d: "Diagrams map control plane, workers, and the Deployment → Service path with logos.",
              },
              {
                n: "3",
                t: "Try it (dry run)",
                d: "At the bottom, run kubectl-style steps in the ZenOne terminal. It teaches the flow  -  it is not a real cluster.",
              },
            ].map((s) => (
              <li key={s.n} className="panel p-6 bg-white">
                <p className="text-xs font-bold uppercase tracking-wide text-orange-600 mb-2">
                  Step {s.n}
                </p>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{s.t}</h3>
                <p className="text-sm text-slate-600 leading-relaxed text-pretty">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. What is K8s */}
      <section id="what-is-k8s" className="py-24 md:py-28 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading eyebrow="Section 02 · What is Kubernetes" title="Kubernetes in plain language">
            <p>
              <strong className="text-slate-900 font-semibold">Kubernetes (K8s)</strong> is a system
              that runs your containers across a group of machines. You do not SSH into each server
              and start processes by hand. You write what you want (YAML). The cluster keeps trying
              to make that true.
            </p>
          </SectionHeading>

          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            <article className="panel p-6 md:p-8">
              <div className="mb-4">
                <TechIcon slug="kubernetes" label="Kubernetes" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">One sentence</h3>
              <p className="text-slate-600 leading-relaxed text-pretty mb-4">
                Kubernetes schedules and heals containers so your app stays up when machines or
                processes fail.
              </p>
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">The deal you make</h3>
              <ul className="space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                <li>You declare desired state: “run 3 copies of this image.”</li>
                <li>Kubernetes stores that desire and continuously reconciles reality to match.</li>
                <li>If a Pod crashes, something creates a new one  -  you do not babysit it.</li>
              </ul>
            </article>
            <article className="panel p-6 md:p-8">
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">Why beginners care</h3>
              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <li>
                  <span className="font-semibold text-slate-900">Same recipe everywhere.</span> Dev,
                  staging, and prod can share the same Deployment shape.
                </li>
                <li>
                  <span className="font-semibold text-slate-900">Self-heal.</span> Failed containers
                  get restarted without a 2 a.m. manual login (in the happy path).
                </li>
                <li>
                  <span className="font-semibold text-slate-900">Career reality.</span> Platform,
                  DevOps, SRE, and ML serving jobs expect this vocabulary.
                </li>
              </ul>
              <h3 className="font-display font-bold text-xl text-slate-900 mt-6 mb-3">
                What Kubernetes is not
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                <li>Not a replacement for writing good applications.</li>
                <li>Not magic that removes the need for monitoring and limits.</li>
                <li>Not something you must master in one weekend  -  fundamentals first.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Containers first */}
      <section
        id="containers-first"
        className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 03 · Containers first"
            title="Kubernetes runs containers  -  learn that order"
          >
            <p>
              If you skip containers, K8s feels like noise. A container packages your app and its
              dependencies so it runs the same way on any machine that has a container runtime.
            </p>
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-4">
            <article className="panel p-6 bg-white">
              <TechIcon slug="docker" label="Container" />
              <h3 className="font-display font-bold text-lg text-slate-900 mt-3 mb-2">Image</h3>
              <p className="text-sm text-slate-600 leading-relaxed text-pretty">
                A snapshot of your app filesystem + start command (example:{" "}
                <code className="text-slate-800">nginx:1.27-alpine</code>). You build or pull an
                image.
              </p>
            </article>
            <article className="panel p-6 bg-white">
              <TechIcon slug="docker" label="Runtime" />
              <h3 className="font-display font-bold text-lg text-slate-900 mt-3 mb-2">
                Running container
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed text-pretty">
                A live process started from that image. One machine can run many containers.
              </p>
            </article>
            <article className="panel p-6 bg-white">
              <TechIcon slug="kubernetes" label="Kubernetes" />
              <h3 className="font-display font-bold text-lg text-slate-900 mt-3 mb-2">
                Then Kubernetes
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed text-pretty">
                Places those containers (inside Pods) onto Nodes, restarts them, and connects them
                with Services.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Cluster */}
      <section id="cluster" className="py-24 md:py-28 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 04 · The cluster"
            title="Control plane decides. Worker nodes run."
          >
            <p>
              A <strong className="text-slate-900 font-semibold">cluster</strong> is the whole
              system: a control plane plus one or more worker machines (Nodes). Beginners should
              memorize this split before learning YAML.
            </p>
          </SectionHeading>

          <K8sArchitectureDiagram />

          <div className="grid lg:grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="font-display font-bold text-2xl text-slate-900 mb-4">Control plane</h3>
              <p className="text-sm text-slate-600 mb-6 text-pretty leading-relaxed">
                The brain. You rarely “log into” these pieces day to day  -  you talk to them through
                the API with kubectl.
              </p>
              <ul className="space-y-4">
                {CONTROL_PLANE_PARTS.map((part) => (
                  <li key={part.title} className="panel p-5">
                    <div className="flex items-start gap-4">
                      <TechIcon
                        slug={"slug" in part ? part.slug : undefined}
                        label={part.title}
                        fallback={"fallback" in part ? part.fallback : undefined}
                        color={"color" in part ? part.color : undefined}
                      />
                      <div>
                        <h4 className="font-display font-bold text-lg text-slate-900 mb-1">
                          {part.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed text-pretty mb-2">
                          {part.plain}
                        </p>
                        <p className="text-sm text-slate-500 leading-relaxed text-pretty">
                          Beginner picture: {part.beginner}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl text-slate-900 mb-4">Worker nodes</h3>
              <p className="text-sm text-slate-600 mb-6 text-pretty leading-relaxed">
                The hands. Your Pods run here. Each Node has agents that listen to the control plane.
              </p>
              <ul className="space-y-4">
                {WORKER_PARTS.map((part) => (
                  <li key={part.title} className="panel p-5">
                    <div className="flex items-start gap-4">
                      <TechIcon slug={part.slug} label={part.title} />
                      <div>
                        <h4 className="font-display font-bold text-lg text-slate-900 mb-1">
                          {part.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed text-pretty mb-2">
                          {part.plain}
                        </p>
                        <p className="text-sm text-slate-500 leading-relaxed text-pretty">
                          Beginner picture: {part.beginner}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Desired state */}
      <section
        id="desired-state"
        className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 05 · Desired state"
            title="You declare. Controllers reconcile."
          >
            <p>
              This is the heart of Kubernetes. Everything else is machinery around this idea.
            </p>
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                t: "1 · You write desire",
                d: "YAML or kubectl create: “Deployment shop-web, 3 replicas, image nginx.”",
              },
              {
                t: "2 · API stores it",
                d: "The API Server records that object. etcd keeps the record.",
              },
              {
                t: "3 · Controllers act",
                d: "Controllers notice “want 3, have 2” and create another Pod. Forever looping.",
              },
            ].map((x) => (
              <article key={x.t} className="panel p-6 bg-white">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{x.t}</h3>
                <p className="text-sm text-slate-600 leading-relaxed text-pretty">{x.d}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-slate-600 text-pretty leading-relaxed max-w-3xl">
            When something fails, ask:{" "}
            <span className="font-semibold text-slate-900">
              What did I declare as desired state, and what does the cluster currently show?
            </span>{" "}
            That question guides almost all debugging.
          </p>
        </div>
      </section>

      {/* 6. Objects */}
      <section id="objects" className="py-24 md:py-28 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 06 · Core objects"
            title="Learn these objects by name  -  this is your vocabulary"
          >
            <p>
              Every day in Kubernetes is naming objects and asking kubectl about them. Read each
              card fully. Do not rush.
            </p>
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-4">
            {CORE_OBJECTS.map((obj) => (
              <article key={obj.id} id={`object-${obj.id}`} className="panel p-6 scroll-mt-28">
                <div className="flex items-center gap-3 mb-3">
                  <TechIcon
                    slug={"slug" in obj ? obj.slug : undefined}
                    label={obj.title}
                    fallback={"fallback" in obj ? obj.fallback : undefined}
                    color={"color" in obj ? obj.color : undefined}
                  />
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">{obj.title}</h3>
                    <p className="text-sm font-semibold text-slate-500">{obj.oneLiner}</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
                  {obj.detail.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Workload path */}
      <section
        id="workload-path"
        className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 07 · Workload path"
            title="How a Deployment becomes traffic"
          >
            <p>
              Memorize this chain. Interviewers and real outages both live here. Labels are the glue
               -  if labels do not match, the Service finds zero Pods.
            </p>
          </SectionHeading>
          <K8sWorkloadDiagram />
          <div className="panel p-6 md:p-8 mt-8 bg-white">
            <h3 className="font-display font-bold text-xl text-slate-900 mb-3">Labels (critical)</h3>
            <p className="text-sm text-slate-600 leading-relaxed text-pretty mb-4">
              A label is a key/value sticker on an object, like{" "}
              <code className="text-slate-800">app=shop</code>. A Deployment’s selector and a
              Service’s selector must match the Pod’s labels. Mismatch = empty endpoints = broken
              traffic.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed text-pretty">
              Beginner habit: pick one app label, use it everywhere for that app, and check with{" "}
              <code className="text-slate-800">kubectl get pods --show-labels</code> when something
              looks wrong.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Networking */}
      <section
        id="networking"
        className="py-24 md:py-28 bg-white border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 08 · Networking"
            title="Pods have IPs. Services give you a stable name."
          >
            <p>
              Pods are temporary. Never hardcode a Pod IP in another app. Use a Service name (DNS
              inside the cluster) instead.
            </p>
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-4">
            {SERVICE_TYPES.map((s) => (
              <article key={s.title} className="panel p-6">
                <div className="mb-3">
                  <TechIcon slug="nginx" label={s.title} />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed text-pretty">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Config */}
      <section
        id="config-secrets"
        className="py-24 md:py-28 bg-slate-50 border-b border-slate-200 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 09 · Config & secrets"
            title="Keep config out of the image"
          >
            <p>
              Same container image should run in many environments. Put environment-specific values
              in ConfigMaps and Secrets, then mount or inject them into the Pod.
            </p>
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-4">
            <article className="panel p-6 bg-white">
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">ConfigMap</h3>
              <p className="text-sm text-slate-600 leading-relaxed text-pretty mb-3">
                Non-secret settings: feature flags, public URLs, non-sensitive files.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed text-pretty">
                Example idea: <code className="text-slate-800">LOG_LEVEL=info</code> differs in
                staging vs prod without rebuilding the image.
              </p>
            </article>
            <article className="panel p-6 bg-white">
              <h3 className="font-display font-bold text-xl text-slate-900 mb-3">Secret</h3>
              <p className="text-sm text-slate-600 leading-relaxed text-pretty mb-3">
                Sensitive values. Learn the object now. Harden storage and access as you grow.
              </p>
              <p className="text-sm text-slate-500 leading-relaxed text-pretty">
                Never commit real secrets to public Git. Treat base64 as encoding, not encryption.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 10. kubectl */}
      <section id="kubectl" className="py-24 md:py-28 bg-white border-b border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Section 10 · kubectl basics"
            title="A small command set covers most beginner work"
          >
            <p>
              kubectl is the CLI that talks to the API Server. You do not need a hundred commands.
              Master get, describe, logs, apply, scale, delete.
            </p>
          </SectionHeading>
          <div className="space-y-6">
            {KUBECTL_BASICS.map((group) => (
              <div key={group.group} className="panel p-6 overflow-x-auto">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-4">{group.group}</h3>
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-4 font-semibold">Command</th>
                      <th className="py-2 font-semibold">Why you use it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.commands.map((row) => (
                      <tr key={row.cmd} className="border-b border-slate-100 align-top">
                        <td className="py-3 pr-4 font-mono text-xs md:text-sm text-slate-900 whitespace-nowrap">
                          {row.cmd}
                        </td>
                        <td className="py-3 text-slate-600">{row.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
