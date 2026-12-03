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
    title: "You talk to the cluster",
    body: "You open a terminal (or CI) and run kubectl. That request goes to one place only: the API Server. Think of it as the reception desk for the whole system.",
  },
  {
    n: 2,
    title: "The brain keeps the truth",
    body: "The API Server stores what you asked for in etcd (the cluster memory). The Scheduler picks which machine should run your app. Controllers keep checking that reality still matches what you wanted.",
  },
  {
    n: 3,
    title: "Workers actually run your app",
    body: "On each worker machine, kubelet starts your containers (Docker or containerd). kube-proxy helps network traffic find the right Pods. Your app lives inside Pods, not on the control plane.",
  },
  {
    n: 4,
    title: "Later tools plug in here",
    body: "Prometheus watches health and metrics. Argo CD can keep Git and the cluster in sync. You do not need these on day one, but this is where they sit.",
  },
] as const;

/**
 * Classic control-plane vs workers diagram (draw.io style used across /architecture).
 */
export default function K8sArchitectureDiagram() {
  const f = "k8a-soft";
  const w = 1160;
  const h = 560;

  return (
    <div className="space-y-8">
      <div className="w-full overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="min-w-[960px] w-full"
          role="img"
          aria-label="Kubernetes cluster: you, control plane, and worker nodes"
        >
          <ArrowMarkers prefix="k8a" />

          <DiagramTitle
            width={w}
            title="Kubernetes cluster"
            subtitle="You → API Server → etcd / Scheduler / Controllers → kubelet runs Pods on workers"
          />

          <Lane
            x={20}
            y={60}
            w={180}
            h={460}
            label="You"
            tint="#f8fafc"
            stroke="#cbd5e1"
            accent="#0f172a"
          />
          <Lane
            x={220}
            y={60}
            w={420}
            h={460}
            label="Control plane (brain)"
            tint="#eff6ff"
            stroke="#93c5fd"
            accent="#1d4ed8"
          />
          <Lane
            x={660}
            y={60}
            w={480}
            h={460}
            label="Worker nodes (where apps run)"
            tint="#fff7ed"
            stroke="#fdba74"
            accent="#ea580c"
          />

          <NodeBox
            x={35}
            y={120}
            w={150}
            h={88}
            title="Developer / CI"
            subtitle="kubectl apply"
            icons={[{ slug: "githubactions" }, { slug: "docker" }]}
            accent="#0f172a"
            filterId={f}
          />
          <NodeBox
            x={35}
            y={240}
            w={150}
            h={72}
            title="Laptop / Pipeline"
            subtitle="YAML desired state"
            icons={[{ slug: "kubernetes" }]}
            accent="#326CE5"
            filterId={f}
          />

          <NodeBox
            x={250}
            y={110}
            w={360}
            h={78}
            title="API Server"
            subtitle="Front door · auth · validation"
            icons={[{ slug: "kubernetes" }]}
            accent="#326CE5"
            filterId={f}
          />
          <NodeBox
            x={250}
            y={220}
            w={170}
            h={88}
            title="etcd"
            subtitle="Cluster memory / state"
            icons={[{ fallback: "et", color: "#419E28" }]}
            accent="#419E28"
            filterId={f}
          />
          <NodeBox
            x={440}
            y={220}
            w={170}
            h={88}
            title="Scheduler"
            subtitle="Pick a Node for each Pod"
            icons={[{ slug: "kubernetes" }]}
            accent="#1d4ed8"
            filterId={f}
          />
          <NodeBox
            x={250}
            y={340}
            w={360}
            h={78}
            title="Controllers"
            subtitle="Heal desired state (replicas, nodes, endpoints)"
            icons={[{ slug: "kubernetes" }]}
            accent="#1e40af"
            filterId={f}
          />
          <NodeBox
            x={250}
            y={450}
            w={360}
            h={52}
            title="Desired state lives here"
            subtitle="You declare. Control plane enforces."
            icons={[{ slug: "kubernetes" }]}
            accent="#0f172a"
            filterId={f}
          />

          <NodeBox
            x={680}
            y={110}
            w={210}
            h={78}
            title="kubelet"
            subtitle="Node agent · starts Pods"
            icons={[{ slug: "kubernetes" }, { slug: "docker" }]}
            accent="#ea580c"
            filterId={f}
          />
          <NodeBox
            x={910}
            y={110}
            w={210}
            h={78}
            title="kube-proxy"
            subtitle="Service networking"
            icons={[{ slug: "nginx" }]}
            accent="#c2410c"
            filterId={f}
          />
          <NodeBox
            x={680}
            y={220}
            w={440}
            h={88}
            title="Pods (your containers)"
            subtitle="App containers · Docker / containerd"
            icons={[{ slug: "docker" }, { slug: "nginx" }, { slug: "kubernetes" }]}
            accent="#326CE5"
            filterId={f}
          />
          <NodeBox
            x={680}
            y={340}
            w={210}
            h={78}
            title="Prometheus"
            subtitle="Metrics · scrape · alerts"
            icons={[{ slug: "prometheus" }]}
            accent="#E6522C"
            filterId={f}
          />
          <NodeBox
            x={910}
            y={340}
            w={210}
            h={78}
            title="Argo CD"
            subtitle="GitOps (optional later)"
            icons={[{ slug: "argo" }]}
            accent="#EF7B4D"
            filterId={f}
          />
          <NodeBox
            x={680}
            y={450}
            w={440}
            h={52}
            title="Grafana"
            subtitle="Dashboards on top of Prometheus"
            icons={[{ slug: "grafana" }]}
            accent="#F46800"
            filterId={f}
          />

          <FlowArrow
            x1={185}
            y1={164}
            x2={248}
            y2={149}
            marker="k8a-arrow-blue"
            color="#1d4ed8"
            step={1}
            label="kubectl"
            labelDy={-14}
          />
          <FlowArrow
            x1={340}
            y1={188}
            x2={335}
            y2={218}
            marker="k8a-arrow"
            step={2}
            label="store"
            labelDx={28}
          />
          <FlowArrow
            x1={520}
            y1={188}
            x2={525}
            y2={218}
            marker="k8a-arrow-blue"
            color="#1d4ed8"
            label="schedule"
            labelDx={36}
          />
          <FlowPath
            d="M335 308 V338"
            marker="k8a-arrow-blue"
            color="#1d4ed8"
            step={3}
            stepX={335}
            stepY={323}
            label="watch / heal"
            labelX={390}
            labelY={328}
          />
          <FlowPath
            d="M525 308 V338"
            marker="k8a-arrow-blue"
            color="#1d4ed8"
          />
          <FlowArrow
            x1={610}
            y1={149}
            x2={678}
            y2={149}
            marker="k8a-arrow-amber"
            color="#b45309"
            step={4}
            label="assign Node"
            labelDy={-12}
          />
          <FlowArrow
            x1={785}
            y1={188}
            x2={820}
            y2={218}
            marker="k8a-arrow-amber"
            color="#b45309"
            step={5}
            label="run"
            labelDx={24}
          />
          <FlowPath
            d="M1015 188 V218"
            marker="k8a-arrow-amber"
            color="#b45309"
            label="route traffic"
            labelX={1085}
            labelY={208}
          />
          <FlowArrow
            x1={820}
            y1={308}
            x2={785}
            y2={338}
            marker="k8a-arrow"
            color="#E6522C"
            step={6}
            label="scrape"
            labelDx={-28}
          />
          <FlowArrow
            x1={785}
            y1={418}
            x2={820}
            y2={450}
            marker="k8a-arrow-amber"
            color="#b45309"
            label="dashboards"
            labelDx={40}
          />
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-3 px-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Logos in this diagram
        </span>
        <TechIcon slug="kubernetes" label="Kubernetes" />
        <TechIcon slug="docker" label="Docker" />
        <TechIcon label="etcd" fallback="et" color="#419E28" />
        <TechIcon slug="nginx" label="NGINX" />
        <TechIcon slug="prometheus" label="Prometheus" />
        <TechIcon slug="grafana" label="Grafana" />
        <TechIcon slug="argo" label="Argo CD" />
        <TechIcon slug="githubactions" label="CI" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {FLOW.map((step) => (
          <article key={step.n} className="panel p-5 bg-white">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-2">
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
