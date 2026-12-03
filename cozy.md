# Website handoff — rajinikanthvadla.com

Private agent wiki page for this repo. Prefer this + `AGENTS.md` before exploring blindly.

## What this site is

Personal teaching / product site for **Rajinikanth Vadla** (MLOps, AIOps, DevOps, LLM). Stack: **Next.js 15**, React 19, TypeScript, Tailwind 4.

## Where we are changing things

All recent Labs work is in these two products:

### 1. DevOps Labs → `/devops-labs/`

Beginner Kubernetes fundamentals page.

| Piece | Path |
| --- | --- |
| Route | `src/app/devops-labs/page.tsx` |
| Curriculum UI | `src/components/devops-labs/K8sCurriculum.tsx` |
| Cluster diagram | `src/components/devops-labs/K8sArchitectureDiagram.tsx` |
| Workload diagram | `src/components/devops-labs/K8sWorkloadDiagram.tsx` |
| Dry-run kubectl studio | `src/components/devops-labs/K8sPracticeStudio.tsx` |
| Content / tracks | `src/lib/devops-labs.ts` |
| Section list | `src/lib/k8s-curriculum.ts` |
| Simulator commands | `src/lib/k8s-sim.ts` |

Product decisions locked:

- Teach fundamentals with logo diagrams + plain English steps
- Practice = **on-page dry-run** terminal only (not a real cluster)
- **No** Colab, GitHub homework, notebook upload on this page
- **No** Killercoda iframe (blocked by headers); optional new-tab playground only
- Diagrams = draw.io style via `src/components/architecture/DiagramPrimitives.tsx` + brand icons
- **Never** ship “Excalidraw style” / “how to read this sketch” chrome
- No em dashes in DevOps Labs copy

### 2. LLM Labs → `/ai-labs/`

ZenOne notebooks (Colab + Gmail, local upload with branding).

| Piece | Path |
| --- | --- |
| Route | `src/app/ai-labs/page.tsx` |
| Upload UI | `src/components/ai-labs/` |
| Config | `src/lib/ai-labs.ts` |
| Notebooks | `labs/llm/*.ipynb` |

Nav labels: `src/lib/constants.ts` (`LLM Labs`, `DevOps Labs`).

## Theme

Locked in `.cursor/rules/website-theme.mdc`: solid blue-700 / orange-500 / white. No gradients, no AI-glow UI.

## Run locally

```bash
npm run dev
# http://localhost:3000/devops-labs/
# http://localhost:3000/ai-labs/
```

## For Cursor Cloud agents

Cloud-only install / verify notes: `.cursor/CLOUD.md`.
Shared repo map: `AGENTS.md`.
