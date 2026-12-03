"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { DEVOPS_LABS, K8S_PRACTICE_LABS, type K8sPracticeLab } from "@/lib/devops-labs";
import {
  createFreshCluster,
  runSimCommand,
  type SimCluster,
} from "@/lib/k8s-sim";

type TermLine = { id: string; kind: "in" | "out" | "sys"; text: string };

function CopyBlock({ text, onRun }: { text: string; onRun: () => void }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative mt-2">
      <pre className="text-xs md:text-sm bg-slate-900 text-slate-100 rounded-lg p-3 overflow-x-auto whitespace-pre-wrap break-words">
        {text}
      </pre>
      <div className="flex flex-wrap gap-2 mt-2">
        <button
          type="button"
          onClick={onRun}
          className="inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-500 text-white hover:bg-orange-600"
        >
          Run in terminal →
        </button>
        <button
          type="button"
          onClick={() => void copy()}
          className="inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

export default function K8sPracticeStudio({
  initialLabId = "kickstart",
}: {
  initialLabId?: string;
}) {
  const initial =
    K8S_PRACTICE_LABS.find((l) => l.id === initialLabId) ?? K8S_PRACTICE_LABS[0]!;
  const [lab, setLab] = useState<K8sPracticeLab>(initial);
  const [stepIndex, setStepIndex] = useState(0);
  const [cluster, setCluster] = useState<SimCluster>(() => createFreshCluster());
  const [lines, setLines] = useState<TermLine[]>(() => [
    {
      id: "boot",
      kind: "sys",
      text: "ZenOne dry-run terminal ready. Type help  -  or click Run in terminal on a left step.",
    },
  ]);
  const [cmd, setCmd] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const step = lab.steps[stepIndex] ?? lab.steps[0]!;
  const progress = useMemo(
    () => `${stepIndex + 1} / ${lab.steps.length}`,
    [lab.steps.length, stepIndex],
  );

  const append = useCallback((kind: TermLine["kind"], text: string) => {
    setLines((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, kind, text },
    ]);
  }, []);

  const exec = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;
      append("in", `$ ${trimmed}`);
      const result = runSimCommand(cluster, trimmed);
      if (result.output === "__CLEAR__") {
        setLines([]);
        setCluster(result.cluster);
        return;
      }
      setCluster(result.cluster);
      if (result.output) append("out", result.output);
    },
    [append, cluster],
  );

  const selectLab = useCallback((next: K8sPracticeLab) => {
    setLab(next);
    setStepIndex(0);
    setCluster(createFreshCluster());
    setLines([
      {
        id: `lab-${next.id}`,
        kind: "sys",
        text: `Switched to ${next.title}. Fresh simulated cluster. Click Run in terminal on step 1+.`,
      },
    ]);
    setCmd("");
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lab");
    if (!fromQuery) return;
    const match = K8S_PRACTICE_LABS.find((l) => l.id === fromQuery);
    if (match) selectLab(match);
  }, [selectLab]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  function runStepInTerminal() {
    if (!step.run) {
      append("sys", "This step is read-only  -  open Killercoda only if you want a real cluster later.");
      return;
    }
    exec(step.run);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    exec(cmd);
    setCmd("");
  }

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-900 text-white border-b border-slate-700">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-orange-400">
            {DEVOPS_LABS.notebookBrand} practice studio
          </p>
          <p className="text-sm font-semibold">Left practicals · Right dry-run terminal</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {K8S_PRACTICE_LABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectLab(item)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                lab.id === item.id
                  ? "bg-orange-500 text-white"
                  : "border border-slate-500 text-white hover:border-white"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 min-h-[32rem]">
        {/* Left practicals */}
        <div className="p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-wide text-blue-700 mb-2">
            Our practicals
          </p>
          <h3 className="font-display font-bold text-xl text-slate-900 mb-1">{lab.title}</h3>
          <p className="text-sm text-slate-600 mb-4">{lab.blurb}</p>

          <ol className="flex flex-wrap gap-2 mb-5">
            {lab.steps.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setStepIndex(i)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded border ${
                    i === stepIndex
                      ? "bg-blue-700 text-white border-blue-700"
                      : i < stepIndex
                        ? "bg-slate-100 text-slate-700 border-slate-200"
                        : "bg-white text-slate-500 border-slate-200"
                  }`}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ol>

          <div className="flex-1">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h4 className="font-display font-bold text-lg text-slate-900">{step.title}</h4>
              <span className="text-xs font-semibold text-slate-500">{progress}</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{step.teach}</p>
            {step.hint ? (
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">{step.hint}</p>
            ) : null}
            {step.run ? (
              <CopyBlock text={step.run} onRun={runStepInTerminal} />
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.focus()}
                className="mt-3 inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-500 text-white hover:bg-orange-600"
              >
                Focus terminal →
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-200">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-lg text-sm font-semibold border-2 border-slate-300 text-slate-700 hover:border-slate-500 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={stepIndex >= lab.steps.length - 1}
              onClick={() => setStepIndex((i) => Math.min(lab.steps.length - 1, i + 1))}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40"
            >
              Next step
            </button>
          </div>
        </div>

        {/* Right: in-page terminal */}
        <div className="bg-slate-950 text-slate-100 flex flex-col min-h-[24rem]">
          <div className="px-4 py-3 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-orange-400">
                Terminal
              </p>
              <p className="text-sm font-semibold">kubectl dry run · on this site</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCluster(createFreshCluster());
                setLines([
                  {
                    id: `reset-${Date.now()}`,
                    kind: "sys",
                    text: "Cluster reset. nodes Ready.",
                  },
                ]);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-500 text-white hover:border-white"
            >
              Reset cluster
            </button>
          </div>

          <div
            className="flex-1 overflow-y-auto p-4 font-mono text-xs md:text-sm space-y-2"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line) => (
              <pre
                key={line.id}
                className={`whitespace-pre-wrap break-words ${
                  line.kind === "in"
                    ? "text-emerald-400"
                    : line.kind === "sys"
                      ? "text-orange-300"
                      : "text-slate-200"
                }`}
              >
                {line.text}
              </pre>
            ))}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={onSubmit}
            className="border-t border-slate-700 p-3 flex items-center gap-2"
          >
            <span className="text-emerald-400 font-mono text-sm">$</span>
            <input
              ref={inputRef}
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              className="flex-1 bg-transparent border-0 outline-none text-sm font-mono text-white placeholder:text-slate-500"
              placeholder="kubectl get pods"
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800"
            >
              Run
            </button>
          </form>

          <p className="px-4 pb-3 text-[11px] text-slate-500 leading-relaxed">
            Dry run for learning how commands behave  -  not a real cluster.
          </p>
        </div>
      </div>
    </div>
  );
}
