/** Rajinikanth Vadla · DevOps Labs (ZenOne · Kubernetes · Killercoda). */

/** Official Killercoda Kubernetes practice links. */
export const KILLERCODA = {
  hub: "https://killercoda.com/kubernetes",
  /** Empty live cluster  -  practice your own kubectl / YAML */
  playground: "https://killercoda.com/playgrounds/scenario/kubernetes",
  /** Guided beginner: create, scale, upgrade, delete a Deployment */
  deploymentBasics: "https://killercoda.com/kubernetes-scenarios/scenario/deployment-basics",
  /** Guided playground under Kubernetes Scenarios */
  scenariosPlayground: "https://killercoda.com/kubernetes-scenarios/scenario/playground",
} as const;

export const DEVOPS_LABS = {
  brand: "Rajinikanth Vadla",
  product: "DevOps Labs",
  notebookBrand: "ZenOne",
  track: "Kubernetes",
  path: "/devops-labs/",
  tagline:
    "Beginner Kubernetes  -  complete fundamentals on this page, then ZenOne dry-run practice. Separate from LLM Labs.",
} as const;

export type K8sPracticeStep = {
  id: string;
  title: string;
  teach: string;
  /** Command or YAML to run/paste in Killercoda */
  run?: string;
  hint?: string;
};

export type K8sPracticeLab = {
  id: string;
  title: string;
  blurb: string;
  killercodaUrl: string;
  steps: K8sPracticeStep[];
};

/** Left-pane practicals paired with a Killercoda lab on the right. */
export const K8S_PRACTICE_LABS: K8sPracticeLab[] = [
  {
    id: "kickstart",
    title: "K8s kickstart",
    blurb: "Guided Deployment basics  -  follow left, run in the terminal on the right.",
    killercodaUrl: KILLERCODA.deploymentBasics,
    steps: [
      {
        id: "login",
        title: "1. Meet the terminal",
        teach:
          "Use the dry-run terminal on the right. Type help, or click Run in terminal on each step.",
        run: "help",
      },
      {
        id: "nodes",
        title: "2. Check the cluster",
        teach: "Confirm the simulated cluster is Ready before creating anything.",
        run: "kubectl get nodes",
      },
      {
        id: "deploy",
        title: "3. Create a Deployment",
        teach: "Create an nginx Deployment. Then list pods on the next step.",
        run: "kubectl create deployment nginx --image=nginx:1.27-alpine",
      },
      {
        id: "pods",
        title: "4. See the Pods",
        teach: "A Deployment creates Pods. List them and watch STATUS become Running.",
        run: "kubectl get pods -o wide",
      },
      {
        id: "scale",
        title: "5. Scale up",
        teach: "Scale replicas and watch new Pods appear.",
        run: "kubectl scale deployment nginx --replicas=3\nkubectl get pods",
      },
      {
        id: "cleanup",
        title: "6. Clean up",
        teach: "Finish the Killercoda checks, then delete when done.",
        run: "kubectl delete deployment nginx",
      },
    ],
  },
  {
    id: "playground",
    title: "K8s practice path",
    blurb: "Longer dry-run  -  apply ZenOne YAML step by step in the terminal.",
    killercodaUrl: KILLERCODA.playground,
    steps: [
      {
        id: "login",
        title: "1. Fresh playground cluster",
        teach:
          "Use the dry-run terminal on the right. Reset cluster if you already finished kickstart, then check nodes.",
        run: "kubectl get nodes",
      },
      {
        id: "ready",
        title: "2. Cluster ready check",
        teach: "Both nodes should show Ready before you apply YAML.",
        run: "kubectl get nodes\nkubectl get pods -A",
      },
      {
        id: "apply-deploy",
        title: "3. Apply a Deployment",
        teach: "Create a file in the Killercoda terminal, paste this YAML, apply it.",
        run: `cat <<'EOF' > shop-web.yaml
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
          ports:
            - containerPort: 80
EOF
kubectl apply -f shop-web.yaml
kubectl get pods -l app=shop`,
      },
      {
        id: "service",
        title: "4. Expose with a Service",
        teach: "Give Pods a stable name inside the cluster.",
        run: `cat <<'EOF' > shop-svc.yaml
apiVersion: v1
kind: Service
metadata:
  name: shop-web
spec:
  selector:
    app: shop
  ports:
    - port: 80
      targetPort: 80
  type: ClusterIP
EOF
kubectl apply -f shop-svc.yaml
kubectl get svc shop-web`,
      },
      {
        id: "debug",
        title: "5. Describe & logs",
        teach: "When something fails, describe + logs are your first tools.",
        run: "kubectl get pods -l app=shop\nkubectl describe deployment shop-web\nkubectl logs -l app=shop --tail=20",
      },
      {
        id: "cleanup",
        title: "6. Tear down",
        teach: "Always clean up in shared/playground clusters.",
        run: "kubectl delete -f shop-svc.yaml -f shop-web.yaml",
      },
    ],
  },
];
