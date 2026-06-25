import type { Language } from "./types";

export interface RunResult {
  output: string;
  error: string | null;
  errorType?: string;
  line?: number;
  ok: boolean;
}

/* ------------------------------------------------------------------ */
/* Output normalization & matching                                     */
/* ------------------------------------------------------------------ */

/** Normalize a single line for comparison: trim + collapse numeric trailing zeros */
function normalizeLine(s: string): string {
  const t = s.trim();
  if (/^-?\d+\.\d+$/.test(t)) return String(parseFloat(t));
  if (/^-?\d+\.$/.test(t)) return String(parseInt(t, 10));
  return t;
}

export function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => normalizeLine(l))
    .join("\n")
    .trim();
}

export function outputsMatch(actual: string, expected: string, accept: string[] = []): boolean {
  const a = normalizeOutput(actual);
  const targets = [expected, ...accept].map(normalizeOutput);
  return targets.includes(a);
}

/* ------------------------------------------------------------------ */
/* JavaScript execution — isolated Web Worker built from a Blob         */
/* (works with vite-plugin-singlefile because no separate chunk exists) */
/* ------------------------------------------------------------------ */

const WORKER_SRC = `
function stringify(v, seen) {
  seen = seen || [];
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  if (typeof v === 'function') return v.name ? '[Function ' + v.name + ']' : '[Function]';
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (v && v.then) return '[Promise]';
  if (typeof v === 'object') {
    if (seen.indexOf(v) !== -1) return '[Circular]';
    seen.push(v);
    try {
      if (Array.isArray(v)) return v.map(function(x){ return stringify(x, seen); }).join(',');
      var parts = [];
      for (var k in v) { if (v.hasOwnProperty(k)) parts.push(k + ': ' + stringify(v[k], seen)); }
      return '{' + parts.join(', ') + '}';
    } catch (e) { return String(v); }
  }
  return String(v);
}

self.onmessage = function (e) {
  var code = e.data.code;
  var logs = [];
  var sandboxConsole = {
    log: function () { logs.push(Array.prototype.map.call(arguments, function (a) { return stringify(a); }).join(' ')); },
    info: function () { logs.push(Array.prototype.map.call(arguments, function (a) { return stringify(a); }).join(' ')); },
    warn: function () { logs.push(Array.prototype.map.call(arguments, function (a) { return stringify(a); }).join(' ')); },
    error: function () { logs.push(Array.prototype.map.call(arguments, function (a) { return stringify(a); }).join(' ')); },
    debug: function () { logs.push(Array.prototype.map.call(arguments, function (a) { return stringify(a); }).join(' ')); }
  };
  try {
    var fn = new Function('console', '"use strict";\\n' + code);
    var result = fn(sandboxConsole);
    if (result instanceof Promise) {
      result.then(function () {
        self.postMessage({ ok: true, output: logs.join('\\n') });
      }).catch(function (err) {
        self.postMessage({ ok: false, output: logs.join('\\n'), error: err && err.message ? err.message : String(err), stack: err && err.stack });
      });
      return;
    }
    self.postMessage({ ok: true, output: logs.join('\\n') });
  } catch (err) {
    self.postMessage({ ok: false, output: logs.join('\\n'), error: err && err.message ? err.message : String(err), stack: err && err.stack });
  }
};
`;

let workerUrl: string | null = null;
function getWorkerUrl(): string {
  if (!workerUrl) {
    const blob = new Blob([WORKER_SRC], { type: "application/javascript" });
    workerUrl = URL.createObjectURL(blob);
  }
  return workerUrl;
}

function parseJsLine(stack?: string): number | undefined {
  if (!stack) return undefined;
  // new Function body: line 1 is "use strict", code starts at line 2
  const m = stack.match(/<anonymous>:(\d+):\d+/) || stack.match(/eval.*:(\d+):\d+/);
  if (m) {
    const n = parseInt(m[1], 10);
    return n > 1 ? n - 1 : n;
  }
  return undefined;
}

function runJs(code: string): Promise<RunResult> {
  return new Promise((resolve) => {
    let settled = false;
    const worker = new Worker(getWorkerUrl());
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      worker.terminate();
      resolve({
        output: "",
        error: "Execution timed out — check for an accidental infinite loop.",
        errorType: "Timeout",
        ok: false,
      });
    }, 4000);

    worker.onmessage = (e: MessageEvent) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      const d = e.data;
      if (d.ok) {
        resolve({ output: d.output, error: null, ok: true });
      } else {
        resolve({
          output: d.output,
          error: d.error,
          errorType: classifyError(d.error),
          line: parseJsLine(d.stack),
          ok: false,
        });
      }
    };
    worker.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      resolve({ output: "", error: "Worker failed to execute the code.", errorType: "Runtime", ok: false });
    };
    worker.postMessage({ code });
  });
}

/* ------------------------------------------------------------------ */
/* Python execution — Pyodide (loaded lazily from CDN)                 */
/* ------------------------------------------------------------------ */

// @ts-ignore - loaded at runtime
declare global {
  interface Window {
    loadPyodide?: (opts?: Record<string, unknown>) => Promise<PyodideInstance>;
  }
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  setStdout: (opts: { batched?: (s: string) => void }) => void;
  setStderr: (opts: { batched?: (s: string) => void }) => void;
}

const PYODIDE_VERSION = "0.25.1";
let pyodidePromise: Promise<PyodideInstance> | null = null;
let pyState: "unloaded" | "loading" | "ready" = "unloaded";

export function pyodideState(): "unloaded" | "loading" | "ready" {
  return pyState;
}

function loadPyodide(): Promise<PyodideInstance> {
  if (pyodidePromise) return pyodidePromise;
  pyState = "loading";
  pyodidePromise = new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      window
        .loadPyodide()
        .then((p) => { pyState = "ready"; resolve(p); })
        .catch(reject);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-pyodide]`
    );
    const onLoad = async () => {
      try {
        const py = await window.loadPyodide!();
        pyState = "ready";
        resolve(py);
      } catch (err) {
        reject(err);
      }
    };
    if (existing) {
      existing.addEventListener("load", onLoad);
      existing.addEventListener("error", () => reject(new Error("Failed to load Python engine.")));
      return;
    }
    const script = document.createElement("script");
    script.src = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/pyodide.js`;
    script.dataset.pyodide = "true";
    script.async = true;
    script.onload = onLoad;
    script.onerror = () => reject(new Error("Could not reach the Python engine (network). Try the JavaScript track."));
    document.head.appendChild(script);
  });
  return pyodidePromise;
}

function parsePyError(message: string): { errorType?: string; line?: number } {
  const lineMatch = message.match(/(?:File ["'<][^"'>]+["'>], )?line (\d+)/);
  const typeMatch = message.match(/([A-Z][a-zA-Z]*Error)(?::|\n|$)/);
  return {
    line: lineMatch ? parseInt(lineMatch[1], 10) : undefined,
    errorType: typeMatch ? typeMatch[1] : undefined,
  };
}

async function runPython(code: string): Promise<RunResult> {
  let py: PyodideInstance;
  try {
    py = await loadPyodide();
  } catch (e: any) {
    return {
      output: "",
      error: e?.message || "Python engine unavailable.",
      errorType: "Engine",
      ok: false,
    };
  }
  let out = "";
  py.setStdout({ batched: (s: string) => (out += s + "\n") });
  py.setStderr({ batched: (s: string) => (out += s + "\n") });
  try {
    await py.runPythonAsync(code);
    return { output: out.replace(/\n$/, ""), error: null, ok: true };
  } catch (e: any) {
    const message = (e?.message || String(e)).split("\n").filter(Boolean).pop() || "Error running code";
    const { errorType, line } = parsePyError(e?.message || "");
    return { output: out.replace(/\n$/, ""), error: message, errorType, line, ok: false };
  }
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

function classifyError(msg: string): string | undefined {
  const m = msg || "";
  if (/\bSyntaxError|Unexpected token|Unexpected end|is not defined|Invalid or unexpected/.test(m)) return "SyntaxError";
  if (/is not (a )?function|is not defined|Cannot read propert/.test(m)) return "TypeError";
  if (/is not defined/.test(m)) return "ReferenceError";
  return "Runtime";
}

export async function runCode(language: Language, code: string): Promise<RunResult> {
  if (language === "javascript") return runJs(code);
  return runPython(code);
}
