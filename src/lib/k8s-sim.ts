/** In-browser kubectl-ish simulator for ZenOne DevOps Labs (no real cluster). */

/** shortcut: every pod is laid out in a text table, so the browser caps replicas. Raise if the labs ever need more. */
const MAX_REPLICAS = 20;

export type SimPod = {
  name: string;
  app: string;
  phase: "Pending" | "Running" | "Terminating";
  node: string;
  restarts: number;
  /** Deployment that owns this pod. Unset for a pod applied on its own. */
  ownedBy?: string;
};

export type SimDeployment = {
  name: string;
  app: string;
  image: string;
  replicas: number;
};

export type SimService = {
  name: string;
  app: string;
  port: number;
  type: string;
  clusterIp: string;
};

export type SimCluster = {
  nodes: { name: string; status: string; roles: string }[];
  deployments: SimDeployment[];
  pods: SimPod[];
  services: SimService[];
  /** Only ever counts up, so a deleted Service never hands its IP to a new one. */
  ipSeq: number;
};

export function createFreshCluster(): SimCluster {
  return {
    nodes: [
      { name: "controlplane", status: "Ready", roles: "control-plane" },
      { name: "node01", status: "Ready", roles: "<none>" },
    ],
    deployments: [],
    pods: [],
    services: [],
    ipSeq: 10,
  };
}

function pad(s: string, n: number): string {
  return s.length >= n ? s.slice(0, n) : s + " ".repeat(n - s.length);
}

function table(headers: string[], rows: string[][]): string {
  const widths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map((r) => (r[i] ?? "").length), 4),
  );
  const line = (cols: string[]) =>
    cols.map((c, i) => pad(c, widths[i]!)).join("  ");
  return [line(headers), ...rows.map(line)].join("\n");
}

function syncPods(cluster: SimCluster): void {
  const byDeployment = new Map<string, SimPod[]>();
  for (const p of cluster.pods) {
    if (p.phase === "Terminating" || !p.ownedBy) continue;
    const list = byDeployment.get(p.ownedBy) ?? [];
    list.push(p);
    byDeployment.set(p.ownedBy, list);
  }

  // A pod applied on its own has no Deployment to rebuild it, so carry it over untouched.
  const next: SimPod[] = cluster.pods.filter((p) => !p.ownedBy);

  for (const d of cluster.deployments) {
    const pool = byDeployment.get(d.name) ?? [];
    for (let i = 0; i < d.replicas; i += 1) {
      if (pool[i]) {
        next.push({ ...pool[i]!, phase: "Running", app: d.app, ownedBy: d.name });
      } else {
        next.push({
          name: `${d.name}-${Math.random().toString(36).slice(2, 5)}${Math.random()
            .toString(36)
            .slice(2, 6)}`,
          app: d.app,
          phase: "Running",
          node: i % 2 === 0 ? "controlplane" : "node01",
          restarts: 0,
          ownedBy: d.name,
        });
      }
    }
  }
  cluster.pods = next;
}

function nextClusterIp(cluster: SimCluster): string {
  cluster.ipSeq += 1;
  return `10.96.${cluster.ipSeq}.1`;
}

/** Replica counts come from student input, so reject junk instead of quietly making NaN pods. */
function readReplicas(raw: string | undefined): number | null {
  if (raw === undefined || raw.trim() === "") return null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0) return null;
  return Math.min(n, MAX_REPLICAS);
}

export type SimResult = { output: string; cluster: SimCluster };

function clone(cluster: SimCluster): SimCluster {
  return structuredClone(cluster);
}

/** Run one line (or a small script of kubectl/YAML apply helpers). */
export function runSimCommand(clusterIn: SimCluster, raw: string): SimResult {
  const cluster = clone(clusterIn);
  const input = raw.replace(/\r\n/g, "\n").trim();
  if (!input) return { output: "", cluster };

  if (input === "help" || input === "kubectl" || input === "kubectl --help") {
    return {
      output: [
        "ZenOne in-browser kubectl simulator (not a real cluster).",
        "Supported:",
        "  kubectl get nodes|pods|deployments|svc|all [-A] [-o wide] [-l app=x]",
        "  kubectl create deployment NAME --image=IMAGE",
        "  kubectl scale deployment NAME --replicas=N",
        "  kubectl delete deployment|svc NAME",
        "  kubectl describe deployment|pod NAME",
        "  kubectl apply -f -   (then paste YAML, end with a line containing only ---end)",
        "  clear",
        "Or click Run step on the left to execute the lab step here.",
      ].join("\n"),
      cluster,
    };
  }

  if (input === "clear") {
    return { output: "__CLEAR__", cluster };
  }

  const outs: string[] = [];
  let appliedYaml = false;
  for (const chunk of splitScript(input)) {
    if (chunk.yaml) {
      appliedYaml = true;
      const out = applyYamlDocs(cluster, chunk.text).output;
      if (out) outs.push(out);
      continue;
    }
    // The heredoc above already applied the file this line names, so do not warn about it.
    if (appliedYaml && /^kubectl\s+apply\s+-f\b/.test(chunk.text)) continue;
    const out = runOneKubectl(cluster, chunk.text).output;
    if (out) outs.push(out);
  }
  syncPods(cluster);
  return { output: outs.join("\n") || "ok", cluster };
}

type ScriptChunk = { yaml: boolean; text: string };

/**
 * Split a pasted lab step into YAML documents and single commands, in order.
 * Handles `cat <<'EOF' > f.yaml`, `cat <<EOF | kubectl apply -f -`, and YAML
 * pasted straight into the terminal with no shell wrapper at all.
 */
function splitScript(input: string): ScriptChunk[] {
  const chunks: ScriptChunk[] = [];
  let buf: string[] = [];
  let inHeredoc = false;

  const flushYaml = () => {
    const text = buf.join("\n").trim();
    buf = [];
    if (text) chunks.push({ yaml: true, text });
  };

  for (const rawLine of input.split("\n")) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (inHeredoc) {
      if (trimmed === "EOF" || trimmed === "---end") {
        inHeredoc = false;
        flushYaml();
      } else {
        buf.push(line);
      }
      continue;
    }

    // Any heredoc opener, whatever follows it on the line.
    if (/<<-?\s*['"]?EOF['"]?/.test(trimmed)) {
      inHeredoc = true;
      continue;
    }

    if (buf.length > 0) {
      // Bare YAML ends at a document break or at the next command.
      if (trimmed === "---" || trimmed.startsWith("kubectl")) {
        flushYaml();
        if (trimmed.startsWith("kubectl")) chunks.push({ yaml: false, text: trimmed });
      } else {
        buf.push(line);
      }
      continue;
    }

    if (/^(apiVersion|kind):/.test(trimmed)) {
      buf.push(line);
      continue;
    }

    if (trimmed) chunks.push({ yaml: false, text: trimmed });
  }

  // An unterminated heredoc still applies what the student typed.
  flushYaml();
  return chunks;
}

function runOneKubectl(cluster: SimCluster, line: string): SimResult {
  const cleaned = line.replace(/\\\s*$/, "").trim();
  if (!cleaned.startsWith("kubectl")) {
    return {
      output: `simulator: skipped non-kubectl line (${cleaned.slice(0, 40)}…)`,
      cluster,
    };
  }

  const tokens = tokenize(cleaned);

  // kubectl get ...
  if (tokens[1] === "get") {
    return { output: handleGet(cluster, tokens.slice(2)), cluster };
  }

  // kubectl create deployment name --image=...
  if (tokens[1] === "create" && tokens[2] === "deployment") {
    const name = tokens[3];
    if (!name) return { output: "error: deployment name required", cluster };
    const imageFlag = tokens.find((t) => t.startsWith("--image="));
    const image = imageFlag?.split("=")[1] || "nginx:latest";
    if (cluster.deployments.some((d) => d.name === name)) {
      return { output: `Error from server (AlreadyExists): deployments.apps "${name}" already exists`, cluster };
    }
    const app = name;
    cluster.deployments.push({ name, app, image, replicas: 1 });
    syncPods(cluster);
    return { output: `deployment.apps/${name} created`, cluster };
  }

  // kubectl scale deployment name --replicas=N
  if (tokens[1] === "scale" && tokens[2] === "deployment") {
    const name = tokens[3];
    const repFlag = tokens.find((t) => t.startsWith("--replicas="));
    const asked = repFlag?.split("=")[1];
    const replicas = readReplicas(asked);
    if (replicas === null) {
      return { output: `error: invalid replica count "${asked ?? ""}"`, cluster };
    }
    const d = cluster.deployments.find((x) => x.name === name);
    if (!d) return { output: `Error from server (NotFound): deployments.apps "${name}" not found`, cluster };
    d.replicas = replicas;
    syncPods(cluster);
    const capped = Number(asked) > MAX_REPLICAS;
    return {
      output: capped
        ? `deployment.apps/${name} scaled\nsimulator: capped at ${MAX_REPLICAS} replicas (this runs in your browser, not a real cluster)`
        : `deployment.apps/${name} scaled`,
      cluster,
    };
  }

  // kubectl delete deployment|svc|service name
  if (tokens[1] === "delete") {
    const kind = tokens[2];
    const names = tokens.slice(3).filter((t) => !t.startsWith("-"));
    if (kind === "-f") {
      // shortcut: the simulator has no files, so deleting any manifest clears the whole lab.
      // Upgrade when a lab needs to tear down one file while keeping another.
      cluster.deployments = [];
      cluster.services = [];
      cluster.pods = [];
      return { output: "resources from file(s) deleted (simulator)", cluster };
    }
    if (names.length === 0) {
      return { output: `error: resource name(s) required\nsimulator: --all is not supported`, cluster };
    }
    const outs: string[] = [];
    for (const name of names) {
      if (kind === "deployment" || kind === "deployments" || kind === "deploy") {
        const before = cluster.deployments.length;
        cluster.deployments = cluster.deployments.filter((d) => d.name !== name);
        if (cluster.deployments.length === before) {
          outs.push(`Error from server (NotFound): deployments.apps "${name}" not found`);
        } else {
          outs.push(`deployment.apps "${name}" deleted`);
        }
      } else if (kind === "svc" || kind === "service" || kind === "services") {
        const before = cluster.services.length;
        cluster.services = cluster.services.filter((s) => s.name !== name);
        outs.push(
          cluster.services.length === before
            ? `Error from server (NotFound): services "${name}" not found`
            : `service "${name}" deleted`,
        );
      } else {
        outs.push(`simulator: delete ${kind} not fully supported`);
      }
    }
    syncPods(cluster);
    return { output: outs.join("\n"), cluster };
  }

  // kubectl describe ...
  if (tokens[1] === "describe") {
    const kind = tokens[2];
    const name = tokens[3];
    if ((kind === "deployment" || kind === "deploy") && name) {
      const d = cluster.deployments.find((x) => x.name === name);
      if (!d) return { output: `Error from server (NotFound): deployments.apps "${name}" not found`, cluster };
      const pods = cluster.pods.filter((p) => p.app === d.app);
      return {
        output: [
          `Name:                   ${d.name}`,
          `Namespace:              default`,
          `Replicas:               ${d.replicas} desired | ${pods.length} total`,
          `Selector:               app=${d.app}`,
          `Image:                  ${d.image}`,
          `Pods Status:            ${pods.filter((p) => p.phase === "Running").length} Running`,
        ].join("\n"),
        cluster,
      };
    }
    if (kind === "pod" && name) {
      const p = cluster.pods.find((x) => x.name === name);
      if (!p) return { output: `Error from server (NotFound): pods "${name}" not found`, cluster };
      return {
        output: [
          `Name:         ${p.name}`,
          `Namespace:    default`,
          `Node:         ${p.node}`,
          `Status:       ${p.phase}`,
          `Labels:       app=${p.app}`,
          `Restarts:     ${p.restarts}`,
        ].join("\n"),
        cluster,
      };
    }
    return { output: "simulator: describe needs deployment|pod NAME", cluster };
  }

  // kubectl logs ...
  if (tokens[1] === "logs") {
    return {
      output: [
        "127.0.0.1 - - [ZenOne] \"GET / HTTP/1.1\" 200",
        "simulator: fake access log (no real container)",
      ].join("\n"),
      cluster,
    };
  }

  // kubectl apply -f ...
  if (tokens[1] === "apply") {
    return {
      output: "simulator: paste YAML with apiVersion/kind, or use Run step on the left",
      cluster,
    };
  }

  return {
    output: `simulator: unsupported command\nTry: help\nGot: ${cleaned}`,
    cluster,
  };
}

function tokenize(line: string): string[] {
  return line.match(/(?:[^\s"]+|"[^"]*")+/g)?.map((t) => t.replace(/^"|"$/g, "")) ?? [];
}

function handleGet(cluster: SimCluster, args: string[]): string {
  const allNs = args.includes("-A") || args.includes("--all-namespaces");
  const wide =
    (args.includes("-o") && args.includes("wide")) ||
    args.some((a) => a === "-o=wide" || a === "wide");
  const labelArg = args.find((a) => a.startsWith("-l")) ;
  let labelFilter: string | null = null;
  if (labelArg === "-l") {
    const idx = args.indexOf("-l");
    labelFilter = args[idx + 1] ?? null;
  } else if (labelArg?.startsWith("-l=")) {
    labelFilter = labelArg.slice(3);
  } else if (labelArg?.startsWith("-l") && labelArg.length > 2) {
    labelFilter = labelArg.slice(2);
  }
  const appFilter = labelFilter?.startsWith("app=") ? labelFilter.slice(4) : null;

  const resource = args.find((a) => !a.startsWith("-") && a !== "wide") ?? "pods";

  if (resource === "nodes" || resource === "node") {
    return table(
      ["NAME", "STATUS", "ROLES", "AGE", "VERSION"],
      cluster.nodes.map((n) => [n.name, n.status, n.roles, "42d", "v1.30.0"]),
    );
  }

  if (resource === "pods" || resource === "pod" || resource === "po") {
    let pods = cluster.pods;
    if (appFilter) pods = pods.filter((p) => p.app === appFilter);
    if (pods.length === 0) return allNs ? "No resources found" : "No resources found in default namespace.";
    const headers = wide
      ? ["NAME", "READY", "STATUS", "RESTARTS", "AGE", "IP", "NODE"]
      : ["NAME", "READY", "STATUS", "RESTARTS", "AGE"];
    const rows = pods.map((p) =>
      wide
        ? [p.name, "1/1", p.phase, String(p.restarts), "2m", "10.244.0.10", p.node]
        : [p.name, "1/1", p.phase, String(p.restarts), "2m"],
    );
    return table(headers, rows);
  }

  if (resource === "deployments" || resource === "deployment" || resource === "deploy") {
    const list = appFilter
      ? cluster.deployments.filter((d) => d.app === appFilter)
      : cluster.deployments;
    if (list.length === 0) return "No resources found in default namespace.";
    return table(
      ["NAME", "READY", "UP-TO-DATE", "AVAILABLE", "AGE"],
      list.map((d) => {
        const ready = cluster.pods.filter((p) => p.app === d.app && p.phase === "Running").length;
        return [d.name, `${ready}/${d.replicas}`, String(d.replicas), String(ready), "2m"];
      }),
    );
  }

  if (resource === "svc" || resource === "service" || resource === "services") {
    if (cluster.services.length === 0) return "No resources found in default namespace.";
    return table(
      ["NAME", "TYPE", "CLUSTER-IP", "EXTERNAL-IP", "PORT(S)", "AGE"],
      cluster.services.map((s) => [
        s.name,
        s.type,
        s.clusterIp,
        "<none>",
        `${s.port}/TCP`,
        "2m",
      ]),
    );
  }

  if (resource === "all") {
    const parts = [
      handleGet(cluster, ["deployments"]),
      "",
      handleGet(cluster, ["pods"]),
      "",
      handleGet(cluster, ["svc"]),
    ];
    return parts.join("\n");
  }

  return `simulator: get ${resource} not supported`;
}

function applyYamlDocs(cluster: SimCluster, text: string): SimResult {
  const docs = text.split(/^---$/m).map((d) => d.trim()).filter((d) => d.includes("kind:"));
  const outs: string[] = [];

  for (const doc of docs) {
    const kind = /kind:\s*(\w+)/.exec(doc)?.[1];
    const name = /name:\s*([a-z0-9-]+)/i.exec(doc)?.[1];
    if (!kind || !name) {
      outs.push("error: YAML needs kind + metadata.name");
      continue;
    }

    if (kind === "Deployment") {
      const replicas = readReplicas(/replicas:\s*(\d+)/.exec(doc)?.[1]) ?? 1;
      const image = /image:\s*(\S+)/.exec(doc)?.[1] ?? "nginx:latest";
      const app =
        /matchLabels:\s*\n\s*app:\s*([a-z0-9-]+)/.exec(doc)?.[1] ||
        /labels:\s*\n\s*app:\s*([a-z0-9-]+)/.exec(doc)?.[1] ||
        name;
      const existing = cluster.deployments.find((d) => d.name === name);
      if (existing) {
        existing.replicas = replicas;
        existing.image = image;
        existing.app = app;
        outs.push(`deployment.apps/${name} configured`);
      } else {
        cluster.deployments.push({ name, app, image, replicas });
        outs.push(`deployment.apps/${name} created`);
      }
    } else if (kind === "Service") {
      const port = Number(/port:\s*(\d+)/.exec(doc)?.[1] ?? "80");
      const app = /app:\s*([a-z0-9-]+)/.exec(doc)?.[1] || name;
      const type = /type:\s*(\w+)/.exec(doc)?.[1] || "ClusterIP";
      const existing = cluster.services.find((s) => s.name === name);
      if (existing) {
        existing.port = port;
        existing.app = app;
        existing.type = type;
        outs.push(`service/${name} configured`);
      } else {
        cluster.services.push({
          name,
          app,
          port,
          type,
          clusterIp: nextClusterIp(cluster),
        });
        outs.push(`service/${name} created`);
      }
    } else if (kind === "Pod") {
      const app = /app:\s*([a-z0-9-]+)/.exec(doc)?.[1] || name;
      cluster.pods.push({
        name,
        app,
        phase: "Running",
        node: "node01",
        restarts: 0,
      });
      outs.push(`pod/${name} created`);
    } else {
      outs.push(`simulator: kind ${kind} ignored`);
    }
  }

  syncPods(cluster);
  return { output: outs.join("\n") || "ok", cluster };
}

