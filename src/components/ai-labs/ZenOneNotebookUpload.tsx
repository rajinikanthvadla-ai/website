"use client";

import { useId, useRef, useState } from "react";
import {
  AI_LABS,
  COLAB_HOME_URL,
  stampZenOneBranding,
  type NotebookJson,
} from "@/lib/ai-labs";

type Status =
  | { kind: "idle" }
  | { kind: "ready"; fileName: string }
  | { kind: "error"; message: string }
  | { kind: "done"; fileName: string };

function isNotebookJson(value: unknown): value is NotebookJson {
  if (!value || typeof value !== "object") return false;
  const nb = value as NotebookJson;
  return Array.isArray(nb.cells) && typeof nb.nbformat === "number";
}

export default function ZenOneNotebookUpload() {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [branded, setBranded] = useState<NotebookJson | null>(null);
  const [downloadName, setDownloadName] = useState("zenone-llm-lab.ipynb");

  function resetInput() {
    if (inputRef.current) inputRef.current.value = "";
  }

  async function onFileChange(file: File | undefined) {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".ipynb")) {
      setBranded(null);
      setStatus({ kind: "error", message: "Upload a .ipynb notebook file." });
      resetInput();
      return;
    }

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!isNotebookJson(parsed)) {
        setBranded(null);
        setStatus({
          kind: "error",
          message: "That file is not a valid Jupyter notebook (missing cells/nbformat).",
        });
        resetInput();
        return;
      }

      const stamped = stampZenOneBranding(parsed);
      const safeBase = file.name.replace(/\.ipynb$/i, "").replace(/[^\w.-]+/g, "-") || "notebook";
      const outName = `zenone-${safeBase}.ipynb`;
      setBranded(stamped);
      setDownloadName(outName);
      setStatus({ kind: "ready", fileName: file.name });
    } catch {
      setBranded(null);
      setStatus({ kind: "error", message: "Could not parse that notebook JSON." });
      resetInput();
    }
  }

  function downloadAndOpenColab() {
    if (!branded) return;

    const blob = new Blob([JSON.stringify(branded, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    window.open(COLAB_HOME_URL, "_blank", "noopener,noreferrer");
    setStatus({ kind: "done", fileName: downloadName });
  }

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-slate-800 mb-2"
        >
          Upload .ipynb from your machine
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept=".ipynb,application/x-ipynb+json,application/json"
          className="block w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-700 file:text-white hover:file:bg-blue-800"
          onChange={(e) => void onFileChange(e.target.files?.[0])}
        />
      </div>

      {status.kind === "error" ? (
        <p className="text-sm font-semibold text-red-700" role="alert">
          {status.message}
        </p>
      ) : null}

      {status.kind === "ready" || status.kind === "done" ? (
        <p className="text-sm text-slate-600 leading-relaxed">
          {status.kind === "ready" ? (
            <>
              Ready: <span className="font-semibold text-slate-900">{status.fileName}</span>
              {" — "}
              {AI_LABS.notebookBrand} + {AI_LABS.product} branding is stamped on top.
            </>
          ) : (
            <>
              Downloaded <span className="font-semibold text-slate-900">{status.fileName}</span>.
              In Colab: sign in with Gmail → <span className="font-semibold">File → Upload notebook</span>{" "}
              → pick that file.
            </>
          )}
        </p>
      ) : (
        <p className="text-sm text-slate-600 leading-relaxed">
          We prepend {AI_LABS.notebookBrand} branding, download the stamped notebook, and open Google
          Colab so you can sign in with Gmail and upload it into your runtime.
        </p>
      )}

      <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
        <li>Choose your local .ipynb</li>
        <li>We stamp {AI_LABS.notebookBrand} · {AI_LABS.product} on the first cell</li>
        <li>Download starts + Colab opens — sign in with your Gmail</li>
        <li>In Colab: File → Upload notebook → select the downloaded file</li>
      </ol>

      <button
        type="button"
        disabled={!branded}
        onClick={downloadAndOpenColab}
        className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
        data-track="LLM Labs: upload open Colab"
      >
        Stamp {AI_LABS.notebookBrand} & open Colab →
      </button>
    </div>
  );
}
