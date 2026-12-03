# Cursor Cloud — this repo only

Loaded by Cloud / Background Agents. Local IDE chat ignores this file. Read `AGENTS.md` first, then this.

## Install

```bash
npm ci
```

Do not put `npm run dev` in install. Start the server only when you need to verify UI.

## Verify UI (DevOps Labs / diagrams)

```bash
npm run dev
# then open:
# http://localhost:3000/devops-labs/
# http://localhost:3000/devops-labs/#cluster
# http://localhost:3000/devops-labs/#workload-path
# http://localhost:3000/ai-labs/
```

Typecheck before claiming done:

```bash
npx tsc --noEmit -p tsconfig.json
```

## Scope reminder for cloud edits

Recent / expected cloud work is **DevOps Labs** and **LLM Labs**, not the whole marketing site unless the task says so.

- DevOps Labs code: `src/app/devops-labs/`, `src/components/devops-labs/`, `src/lib/devops-labs.ts`, `src/lib/k8s-*.ts`
- Diagrams must use `DiagramPrimitives` + real `ARCH_ICONS` logos
- Do not reintroduce Excalidraw-sketch diagrams or “how to read this sketch”
- Do not add Colab/GitHub/notebook upload UI to DevOps Labs
- Do not embed Killercoda in an iframe
- Follow `.cursor/rules/website-theme.mdc`
- Strip em dashes from DevOps Labs copy

## Secrets

`.env.local` may exist locally. Cloud runs need secrets configured in the Cloud Agents dashboard if a task needs Supabase / YouTube sync / enroll APIs. Most DevOps Labs UI work needs no secrets.

## Do not

- Commit `.env.local` or secrets
- Force-push main
- Run destructive git commands unless the user asks
