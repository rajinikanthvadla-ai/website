/** Rajinikanth Vadla · LLM Labs (ZenOne notebooks). */

export const AI_LABS_GITHUB_REPO = "rajinikanthvadla-ai/website";
export const AI_LABS_GITHUB_BRANCH = "main";

export const COLAB_HOME_URL = "https://colab.research.google.com/";

export type AiLabStatus = "live" | "soon";

export type AiLabCard = {
  id: string;
  title: string;
  blurb: string;
  status: AiLabStatus;
  /** Path inside the GitHub repo, e.g. labs/llm/01-kickstart.ipynb */
  notebookPath?: string;
  tags: string[];
  /** Highlight as the primary journey card */
  featured?: boolean;
};

export type AiLabTrack = {
  id: string;
  title: string;
  blurb: string;
  cards: AiLabCard[];
};

export const AI_LABS = {
  brand: "Rajinikanth Vadla",
  product: "LLM Labs",
  notebookBrand: "ZenOne",
  path: "/ai-labs/",
  tagline:
    "ZenOne notebooks for the full LLM user journey — open in Google Colab with your Gmail, or upload your own notebook and keep our branding.",
} as const;

/** Injected at the top of every ZenOne / customized notebook. */
export const ZENONE_BRANDING_MARKDOWN = `# ${AI_LABS.brand} · ${AI_LABS.product} · ${AI_LABS.notebookBrand}

Open from [rajinikanthvadla.com/ai-labs](https://rajinikanthvadla.com/ai-labs/).  
Sign in with **your Gmail** — Google Colab runs the compute in your account.

**Path:** Kickstart → full LLM user journey → live cohorts (FDE / masterclass).

> ${AI_LABS.notebookBrand} branding on this site. Colab is a Google product; not affiliated with Google.`;

export const AI_LAB_TRACKS: AiLabTrack[] = [
  {
    id: "llm",
    title: "LLM Labs",
    blurb:
      "Two ZenOne paths: a small kickstart, then the complete LLM user journey. Or upload your own .ipynb — we stamp ZenOne branding and send you into Colab with your Google login.",
    cards: [
      {
        id: "kickstart",
        title: "Kickstart",
        blurb:
          "Small ZenOne lab — environment check + prompt structure in under 10 minutes. Sign in with Gmail, run on your Colab.",
        status: "live",
        notebookPath: "labs/llm/01-kickstart.ipynb",
        tags: ["ZenOne", "Colab", "Prompts"],
      },
      {
        id: "journey",
        title: "LLM user journey",
        blurb:
          "Complete ZenOne notebook: tokens, roles, prompts, sampling, grounding, tools, and an eval checklist — practice end to end.",
        status: "live",
        notebookPath: "labs/llm/02-llm-user-journey.ipynb",
        tags: ["ZenOne", "Journey", "Evals"],
        featured: true,
      },
      {
        id: "upload",
        title: "Upload your notebook",
        blurb:
          "Bring a local .ipynb. We keep ZenOne + LLM journey branding on top, then open Google Colab so you can sign in with Gmail and run it.",
        status: "live",
        tags: ["Customize", "Upload", "Colab"],
      },
    ],
  },
];

export function colabUrlForNotebook(notebookPath: string): string {
  const encoded = notebookPath
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `https://colab.research.google.com/github/${AI_LABS_GITHUB_REPO}/blob/${AI_LABS_GITHUB_BRANCH}/${encoded}`;
}

export function githubUrlForNotebook(notebookPath: string): string {
  return `https://github.com/${AI_LABS_GITHUB_REPO}/blob/${AI_LABS_GITHUB_BRANCH}/${notebookPath}`;
}

export type NotebookCell = {
  cell_type: string;
  metadata?: Record<string, unknown>;
  source?: string | string[];
  outputs?: unknown[];
  execution_count?: number | null;
};

export type NotebookJson = {
  nbformat: number;
  nbformat_minor: number;
  metadata: Record<string, unknown>;
  cells: NotebookCell[];
};

function cellSourceText(source: string | string[] | undefined): string {
  if (!source) return "";
  return Array.isArray(source) ? source.join("") : source;
}

function alreadyHasZenOneBrand(cells: NotebookCell[]): boolean {
  const first = cells.find((c) => c.cell_type === "markdown" || c.cell_type === "code");
  const text = cellSourceText(first?.source);
  return text.includes("ZenOne") && text.includes("LLM Labs");
}

/** Prepend ZenOne branding unless the notebook already carries it. */
export function stampZenOneBranding(notebook: NotebookJson): NotebookJson {
  if (alreadyHasZenOneBrand(notebook.cells)) {
    return notebook;
  }

  const brandCell: NotebookCell = {
    cell_type: "markdown",
    metadata: { zenone: true },
    source: ZENONE_BRANDING_MARKDOWN.split("\n").map((line, i, arr) =>
      i === arr.length - 1 ? line : `${line}\n`,
    ),
  };

  return {
    ...notebook,
    cells: [brandCell, ...notebook.cells],
  };
}
