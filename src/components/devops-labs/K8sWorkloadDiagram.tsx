import {
  ArrowMarkers,
  DiagramTitle,
  FlowArrow,
  FlowPath,
  Lane,
  NodeBox,
} from "@/components/architecture/DiagramPrimitives";
import TechIcon from "@/components/architecture/TechIcon";

const FLOW = [
  {
    n: 1,
    title: "You ask for copies",
    body: "A Deployment is your wish list: “keep 3 copies of my shop app running.” You do not babysit each container yourself.",
  },
  {
    n: 2,
    title: "ReplicaSet is the babysitter",
    body: "The Deployment creates a ReplicaSet. That object’s only job is: if a Pod dies, start another one until the count is right.",
  },
  {
    n: 3,
    title: "Pods are the real running apps",
    body: "Each Pod holds your containers (for example NGINX or your API image from Docker). Pods come and go. That is normal.",
  },
  {
    n: 4,
    title: "Service is the stable door",
    body: "Users and other apps should not chase changing Pod IPs. A Service keeps one stable address and sends traffic to any Pod with matching labels (here: app=shop).",
  },
] as const;

/**
 * Deployment → ReplicaSet → Pods → Service, with labels as the glue.
 */
export default function K8sWorkloadDiagram() {
  const f = "k8w-soft";
  const w = 1160;
  const h = 520;

  return (
    <div className="space-y-8">
      <div className="w-full overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="min-w-[960px] w-full"
          role="img"
          aria-label="Kubernetes workload path from Deployment to Service"
        >
          <ArrowMarkers prefix="k8w" />

          <DiagramTitle
            width={w}
            title="Workload path"
            subtitle="Deployment creates ReplicaSet → Pods. Service selects Pods by label (app=shop)."
          />

          <Lane
            x={20}
            y={60}
            w={250}
            h={280}
            label="Declare"
            tint="#eff6ff"
            stroke="#93c5fd"
            accent="#1d4ed8"
          />
          <Lane
            x={290}
            y={60}
            w={250}
            h={280}
            label="Keep alive"
            tint="#dbeafe"
            stroke="#93c5fd"
            accent="#2563eb"
          />
          <Lane
            x={560}
            y={60}
            w={300}
            h={400}
            label="Run"
            tint="#f8fafc"
            stroke="#cbd5e1"
            accent="#0f172a"
          />
          <Lane
            x={880}
            y={60}
            w={260}
            h={280}
            label="Expose"
            tint="#fff7ed"
            stroke="#fdba74"
            accent="#ea580c"
          />

          <NodeBox
            x={40}
            y={120}
            w={210}
            h={96}
            title="1. Deployment"
            subtitle="replicas: 3 · app=shop"
            icons={[{ slug: "kubernetes" }]}
            accent="#1d4ed8"
            filterId={f}
          />
          <NodeBox
            x={40}
            y={250}
            w={210}
            h={64}
            title="Your wish"
            subtitle="“Always keep 3 running”"
            icons={[{ slug: "githubactions" }]}
            accent="#0f172a"
            filterId={f}
          />

          <NodeBox
            x={310}
            y={150}
            w={210}
            h={96}
            title="2. ReplicaSet"
            subtitle="Owns Pods · restarts gaps"
            icons={[{ slug: "kubernetes" }]}
            accent="#2563eb"
            filterId={f}
          />

          <NodeBox
            x={580}
            y={100}
            w={260}
            h={78}
            title="3a. Pod"
            subtitle="label: app=shop"
            icons={[{ slug: "docker" }, { slug: "nginx" }]}
            accent="#0f172a"
            filterId={f}
          />
          <NodeBox
            x={580}
            y={200}
            w={260}
            h={78}
            title="3b. Pod"
            subtitle="label: app=shop"
            icons={[{ slug: "docker" }, { slug: "nginx" }]}
            accent="#0f172a"
            filterId={f}
          />
          <NodeBox
            x={580}
            y={300}
            w={260}
            h={78}
            title="3c. Pod"
            subtitle="label: app=shop"
            icons={[{ slug: "docker" }, { slug: "nginx" }]}
            accent="#0f172a"
            filterId={f}
          />
          <NodeBox
            x={580}
            y={410}
            w={260}
            h={42}
            title="Containers inside each Pod"
            icons={[{ slug: "docker" }, { slug: "kubernetes" }]}
            accent="#326CE5"
            filterId={f}
          />

          <NodeBox
            x={900}
            y={150}
            w={220}
            h={110}
            title="4. Service"
            subtitle="selector: app=shop"
            icons={[{ slug: "nginx" }, { slug: "kubernetes" }]}
            accent="#ea580c"
            filterId={f}
          />
          <NodeBox
            x={900}
            y={290}
            w={220}
            h={64}
            title="Stable address"
            subtitle="Users hit the Service, not Pod IPs"
            icons={[{ slug: "nginx" }]}
            accent="#c2410c"
            filterId={f}
          />

          <FlowArrow
            x1={250}
            y1={168}
            x2={308}
            y2={198}
            marker="k8w-arrow-blue"
            color="#1d4ed8"
            step={1}
            label="creates"
            labelDy={-10}
          />
          <FlowPath
            d="M520 180 H560 V139"
            marker="k8w-arrow-blue"
            color="#1d4ed8"
            step={2}
            stepX={540}
            stepY={160}
            label="owns"
            labelX={540}
            labelY={148}
          />
          <FlowArrow
            x1={520}
            y1={198}
            x2={578}
            y2={239}
            marker="k8w-arrow-blue"
            color="#1d4ed8"
          />
          <FlowPath
            d="M520 220 H545 V339 H578"
            marker="k8w-arrow-blue"
            color="#1d4ed8"
          />

          <FlowPath
            d="M900 180 H860 V139 H840"
            marker="k8w-arrow-amber"
            color="#b45309"
            step={3}
            stepX={870}
            stepY={160}
            label="selects"
            labelX={870}
            labelY={148}
          />
          <FlowArrow
            x1={900}
            y1={205}
            x2={840}
            y2={239}
            marker="k8w-arrow-amber"
            color="#b45309"
          />
          <FlowPath
            d="M900 230 H870 V339 H840"
            marker="k8w-arrow-amber"
            color="#b45309"
            step={4}
            stepX={885}
            stepY={285}
          />
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-3 px-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Logos in this diagram
        </span>
        <TechIcon slug="kubernetes" label="Kubernetes" />
        <TechIcon slug="docker" label="Docker" />
        <TechIcon slug="nginx" label="NGINX" />
        <TechIcon slug="githubactions" label="CI" />
      </div>

      <div className="panel p-5 md:p-6 bg-amber-50 border border-amber-200">
        <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
          The one rule that makes this click
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed text-pretty">
          Labels are stickers. Put <code className="text-slate-900">app=shop</code> on the Pods.
          Tell the Service “send traffic to anything with <code className="text-slate-900">app=shop</code>.”
          Blue arrows mean ownership (creates / owns). Orange arrows mean selection (finds by label).
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {FLOW.map((step) => (
          <article key={step.n} className="panel p-5 bg-white">
            <p className="text-xs font-bold uppercase tracking-wide text-orange-700 mb-2">
              Step {step.n}
            </p>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed text-pretty">{step.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
