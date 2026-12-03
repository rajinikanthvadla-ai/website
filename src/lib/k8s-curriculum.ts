/** Beginner-first Kubernetes curriculum for DevOps Labs (on-page teaching). */

export type CurriculumNavItem = {
  id: string;
  label: string;
};

export const K8S_CURRICULUM_NAV: CurriculumNavItem[] = [
  { id: "start-here", label: "Start here" },
  { id: "what-is-k8s", label: "What is K8s" },
  { id: "containers-first", label: "Containers first" },
  { id: "cluster", label: "The cluster" },
  { id: "desired-state", label: "Desired state" },
  { id: "objects", label: "Core objects" },
  { id: "workload-path", label: "Workload path" },
  { id: "networking", label: "Networking" },
  { id: "config-secrets", label: "Config & secrets" },
  { id: "kubectl", label: "kubectl basics" },
  { id: "practice-studio", label: "Dry-run practice" },
];

export const CONTROL_PLANE_PARTS = [
  {
    title: "API Server",
    slug: "kubernetes" as const,
    plain:
      "The front door. Every kubectl command talks to the API Server. It validates requests and writes/reads cluster state.",
    beginner:
      "Think of it as the receptionist. Nothing enters the cluster without going through this door.",
  },
  {
    title: "etcd",
    fallback: "et",
    color: "#419E28",
    plain:
      "The cluster’s memory. It stores the desired state and the current state as key-value data.",
    beginner:
      "If the API Server is the receptionist, etcd is the filing cabinet that never forgets.",
  },
  {
    title: "Scheduler",
    slug: "kubernetes" as const,
    plain:
      "Decides which Node should run a new Pod  -  based on resources, rules, and constraints.",
    beginner: "The seating host: “This Pod sits on node01.”",
  },
  {
    title: "Controller Manager",
    slug: "kubernetes" as const,
    plain:
      "Loops that watch desired vs actual state. If a Pod dies, controllers ask for a replacement.",
    beginner: "The manager who notices a missing waiter and hires another one.",
  },
];

export const WORKER_PARTS = [
  {
    title: "kubelet",
    slug: "kubernetes" as const,
    plain:
      "Agent on every Node. Talks to the API Server and makes sure the containers for assigned Pods are running.",
    beginner: "The floor supervisor on that machine.",
  },
  {
    title: "Container runtime",
    slug: "docker" as const,
    plain:
      "Actually starts and stops containers (containerd, CRI-O, historically Docker). Kubernetes does not replace containers  -  it orchestrates them.",
    beginner: "The kitchen that cooks the dishes (containers).",
  },
  {
    title: "kube-proxy",
    slug: "nginx" as const,
    plain:
      "Helps implement Service networking on the Node so traffic can reach the right Pods.",
    beginner: "The traffic director inside the building.",
  },
];

export const CORE_OBJECTS = [
  {
    id: "pod",
    title: "Pod",
    slug: "docker" as const,
    oneLiner: "Smallest runnable unit  -  usually one container.",
    detail: [
      "A Pod wraps one or more containers that share network and storage.",
      "Beginners: almost always one container per Pod.",
      "Pods are temporary. Their IP can change. Do not treat a Pod as permanent housing.",
      "You study Pods to understand the system. You rarely create a lone Pod in production.",
    ],
  },
  {
    id: "replicaset",
    title: "ReplicaSet",
    slug: "kubernetes" as const,
    oneLiner: "Keeps a fixed number of identical Pods alive.",
    detail: [
      "If you ask for 3 copies and one dies, a ReplicaSet creates another.",
      "You almost never create a ReplicaSet by hand  -  a Deployment owns it for you.",
    ],
  },
  {
    id: "deployment",
    title: "Deployment",
    slug: "kubernetes" as const,
    oneLiner: "Your default way to run an app: replicas + rolling updates.",
    detail: [
      "You say: “I want 3 copies of this image, always.”",
      "Deployment creates/updates a ReplicaSet, which creates Pods.",
      "Supports rolling updates and rollbacks (undo a bad release).",
      "Beginner rule: ship Deployments, not naked Pods.",
    ],
  },
  {
    id: "service",
    title: "Service",
    slug: "nginx" as const,
    oneLiner: "Stable name and load balancing in front of Pods.",
    detail: [
      "Pods come and go. A Service gives a stable DNS name and IP inside the cluster.",
      "It selects Pods using labels (same idea as Deployment selectors).",
      "Common types: ClusterIP (inside cluster), NodePort (node ports), LoadBalancer (cloud LB).",
    ],
  },
  {
    id: "namespace",
    title: "Namespace",
    fallback: "ns",
    color: "#1d4ed8",
    oneLiner: "A folder for resources  -  separate teams or environments.",
    detail: [
      "default is fine while learning.",
      "Later you use namespaces like dev, staging, prod, or team names.",
      "kubectl get pods -n my-namespace scopes commands to that folder.",
    ],
  },
  {
    id: "configmap",
    title: "ConfigMap",
    fallback: "cm",
    color: "#0f172a",
    oneLiner: "Non-secret configuration as data the Pod can read.",
    detail: [
      "URLs, feature flags, config files  -  not passwords.",
      "Inject as environment variables or mounted files.",
      "Keeps images reusable: same image, different config per environment.",
    ],
  },
  {
    id: "secret",
    title: "Secret",
    fallback: "sec",
    color: "#ea580c",
    oneLiner: "Sensitive values  -  still protect them carefully.",
    detail: [
      "API keys, passwords, TLS certs.",
      "Stored as base64 in the API (encoding, not encryption by itself).",
      "Real production often adds vaults / KMS / sealed secrets. Learn the object first.",
    ],
  },
  {
    id: "ingress",
    title: "Ingress (next step)",
    slug: "nginx" as const,
    oneLiner: "HTTP routes from outside into Services (after you know Services).",
    detail: [
      "Not required on day one.",
      "When you need host/path based HTTP routing, you add Ingress + an Ingress Controller.",
    ],
  },
];

export const SERVICE_TYPES = [
  {
    title: "ClusterIP",
    body: "Default. Reachable only inside the cluster. Perfect for app-to-app calls.",
  },
  {
    title: "NodePort",
    body: "Opens a port on every Node. Useful in labs and demos. Less common as the final production pattern on cloud.",
  },
  {
    title: "LoadBalancer",
    body: "Asks the cloud for an external load balancer. Common for public HTTP entry on AWS/GCP/Azure.",
  },
];

export const KUBECTL_BASICS = [
  {
    group: "See what exists",
    commands: [
      { cmd: "kubectl get nodes", why: "Are machines Ready?" },
      { cmd: "kubectl get pods", why: "What is running in this namespace?" },
      { cmd: "kubectl get deploy,svc", why: "Apps and how they are exposed" },
      { cmd: "kubectl get all", why: "Quick overview (still learn each object)" },
    ],
  },
  {
    group: "Create and change",
    commands: [
      { cmd: "kubectl create deployment NAME --image=IMAGE", why: "Fast first Deployment" },
      { cmd: "kubectl apply -f file.yaml", why: "Declare desired state from YAML" },
      { cmd: "kubectl scale deployment NAME --replicas=N", why: "More or fewer Pods" },
    ],
  },
  {
    group: "Debug",
    commands: [
      { cmd: "kubectl describe pod NAME", why: "Events and why it is Pending/CrashLoop" },
      { cmd: "kubectl logs NAME", why: "App output" },
      { cmd: "kubectl get events --sort-by=.lastTimestamp", why: "Recent cluster events" },
    ],
  },
];
