# rajinikanthvadla.com — agent map

Next.js 15 + React 19 + TypeScript + Tailwind 4. Site for Rajinikanth Vadla (MLOps / AIOps / DevOps teaching).

## Active product areas (recent work)

| Product | URL | Code |
| --- | --- | --- |
| **DevOps Labs** | `/devops-labs/` | `src/app/devops-labs/`, `src/components/devops-labs/`, `src/lib/devops-labs.ts`, `src/lib/k8s-curriculum.ts`, `src/lib/k8s-sim.ts` |
| **LLM Labs** | `/ai-labs/` | `src/app/ai-labs/`, `src/components/ai-labs/`, `src/lib/ai-labs.ts`, `labs/llm/*.ipynb` |

Nav/footer labels live in `src/lib/constants.ts` (`LLM Labs`, `DevOps Labs`).

## DevOps Labs rules (do not break)

- Beginner Kubernetes curriculum + on-page dry-run kubectl only. Not a real cluster.
- No Colab / GitHub homework / notebook upload on the DevOps Labs page.
- No iframe Killercoda embeds (X-Frame-Options DENY). Optional playground = new-tab link only.
- Diagrams: use `src/components/architecture/DiagramPrimitives.tsx` + `ARCH_ICONS` / `TechIcon`. No Excalidraw-sketch meta, no “how to read this sketch” copy.
- No em dashes (`—` / `–`) in DevOps Labs UI copy.
- Theme locked: `.cursor/rules/website-theme.mdc` (blue-700 / orange-500, no gradients).

Key files:

- Page: `src/app/devops-labs/page.tsx`
- Curriculum: `src/components/devops-labs/K8sCurriculum.tsx`
- Cluster diagram: `src/components/devops-labs/K8sArchitectureDiagram.tsx`
- Workload diagram: `src/components/devops-labs/K8sWorkloadDiagram.tsx`
- Dry-run studio: `src/components/devops-labs/K8sPracticeStudio.tsx`

## LLM Labs rules

- ZenOne-branded notebooks; Colab + Gmail; local `.ipynb` upload with branding.
- Notebooks under `labs/llm/`.

## Shared architecture diagrams

Draw.io-style SVG primitives: `src/components/architecture/DiagramPrimitives.tsx`. Brand logos: `src/lib/architecture-icons.ts`.

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build
npx tsc --noEmit -p tsconfig.json
```

## Cursor Cloud

Cloud-only setup/testing notes: `.cursor/CLOUD.md`. Project wiki handoff: `cozy.md`.
