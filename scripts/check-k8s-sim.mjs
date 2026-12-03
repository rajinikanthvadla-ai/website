/**
 * Self-check for the DevOps Labs kubectl simulator (src/lib/k8s-sim.ts).
 *
 * The simulator parses text a student typed and changes cluster state from it,
 * so every bug here shows up as a lab step that silently does nothing. This
 * script compiles the TypeScript with the local tsc and asserts the cases that
 * have broken before. Run: npm run check:k8s
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const work = mkdtempSync(join(tmpdir(), "k8s-sim-check-"));

let failures = 0;
function check(name, got, want) {
  const ok = typeof want === "function" ? want(got) : got === want;
  if (ok) {
    console.log(`  ok   ${name}`);
  } else {
    failures += 1;
    console.log(`  FAIL ${name}\n       got: ${JSON.stringify(got)}`);
  }
}

function compile() {
  // The simulator has no imports of its own, so bare tsc is enough (no path aliases).
  // Call tsc's entry script with this node, so there is no .cmd shim to spawn on Windows.
  execFileSync(
    process.execPath,
    [
      join(root, "node_modules", "typescript", "lib", "tsc.js"),
      join("src", "lib", "k8s-sim.ts"),
      "--outDir",
      work,
      "--module",
      "es2022",
      "--target",
      "es2022",
      "--skipLibCheck",
    ],
    { cwd: root, stdio: "inherit" },
  );
  const out = join(work, "k8s-sim.js");
  // tsc emits .js; make it loadable as an ES module regardless of package type.
  const mjs = join(work, "k8s-sim.mjs");
  writeFileSync(mjs, readFileSync(out));
  return pathToFileURL(mjs).href;
}

const sim = await import(compile());

/** Run a script against a fresh cluster and return { output, cluster }. */
function run(script, startCluster) {
  const cluster = startCluster ?? sim.createFreshCluster();
  return sim.runSimCommand(cluster, script);
}

// The real lab step from src/lib/devops-labs.ts: heredoc that redirects to a file,
// then applies it, then verifies. The whole thing must work in one click.
const yamlStep = `cat <<'EOF' > shop-web.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shop-web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: shop
  template:
    metadata:
      labels:
        app: shop
    spec:
      containers:
        - name: web
          image: nginx:1.27-alpine
EOF
kubectl apply -f shop-web.yaml
kubectl get pods -l app=shop`;

console.log("\nheredoc lab step");
{
  const r = run(yamlStep);
  check("Deployment is created", r.cluster.deployments.length, 1);
  check("replicas become pods", r.cluster.pods.length, 2);
  check("output reports the apply", r.output.includes("deployment.apps/shop-web created"), true);
  check("trailing get runs too", r.output.includes("shop-web-"), true);
  check("no stray apply warning", r.output.includes("paste YAML"), false);
}

console.log("\nYAML pasted with no shell wrapper");
{
  const r = run("apiVersion: v1\nkind: Pod\nmetadata:\n  name: mypod\n  labels:\n    app: mypod\nspec:\n  containers:\n  - name: nginx\n    image: nginx");
  check("bare Pod is created", r.output.includes("pod/mypod created"), true);
  check("bare Pod survives the deployment sync", r.cluster.pods.length, 1);
  const after = sim.runSimCommand(r.cluster, "kubectl get pods");
  check("bare Pod is listed", after.output.includes("mypod"), true);
}

console.log("\nreplica counts from student input");
{
  let c = sim.createFreshCluster();
  c = sim.runSimCommand(c, "kubectl create deployment web --image=nginx").cluster;

  const big = sim.runSimCommand(c, "kubectl scale deployment web --replicas=50000");
  check("huge count is capped, not rendered", big.cluster.pods.length <= 20, true);
  check("cap is explained", big.output.includes("capped"), true);

  const junk = sim.runSimCommand(c, "kubectl scale deployment web --replicas=abc");
  check("junk count is an error", junk.output.startsWith("error:"), true);
  check("junk count does not wipe pods", junk.cluster.pods.length, 1);

  const neg = sim.runSimCommand(c, "kubectl scale deployment web --replicas=-3");
  check("negative count is an error", neg.output.startsWith("error:"), true);

  const zero = sim.runSimCommand(c, "kubectl scale deployment web --replicas=0");
  check("zero is allowed", zero.output.includes("scaled"), true);
  check("zero removes the pods", zero.cluster.pods.length, 0);
}

console.log("\ndelete");
{
  let c = sim.createFreshCluster();
  c = sim.runSimCommand(c, "kubectl create deployment web --image=nginx").cluster;
  const all = sim.runSimCommand(c, "kubectl delete deployment --all");
  check("--all is refused, not silently ignored", all.output.includes("error:"), true);
  check("--all changes nothing", all.cluster.deployments.length, 1);

  const byFile = sim.runSimCommand(c, "kubectl delete -f shop-svc.yaml -f shop-web.yaml");
  check("delete -f reports once", byFile.output.split("\n").filter((l) => l.trim()).length, 1);
  check("delete -f clears the lab", byFile.cluster.deployments.length, 0);

  const missing = sim.runSimCommand(c, "kubectl delete deployment nope");
  check("unknown name is NotFound", missing.output.includes("NotFound"), true);
}

console.log("\nservice cluster IPs");
{
  const svc = (name) =>
    `apiVersion: v1\nkind: Service\nmetadata:\n  name: ${name}\nspec:\n  selector:\n    app: ${name}\n  ports:\n  - port: 80`;
  let c = sim.createFreshCluster();
  c = sim.runSimCommand(c, svc("a")).cluster;
  c = sim.runSimCommand(c, "kubectl delete svc a").cluster;
  c = sim.runSimCommand(c, svc("b")).cluster;
  c = sim.runSimCommand(c, svc("cc")).cluster;
  const ips = c.services.map((s) => s.clusterIp);
  check("no IP is handed out twice", new Set(ips).size, ips.length);
}

rmSync(work, { recursive: true, force: true });

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll k8s simulator checks passed.");
