import { forwardRef, useState, useCallback, useImperativeHandle } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";
import { Play, Loader2, Terminal, CircleAlert } from "lucide-react";
import type { Language } from "../lib/types";
import { runCode, pyodideState, type RunResult } from "../lib/codeRunner";
import { Button } from "./ui";

export interface CodeLabHandle {
  run: () => void;
}

interface CodeLabProps {
  language: Language;
  code: string;
  onChange: (code: string) => void;
  onResult?: (result: RunResult) => void;
  height?: number;
  hideRun?: boolean;
  extraActions?: React.ReactNode;
}

export const CodeLab = forwardRef<CodeLabHandle, CodeLabProps>(function CodeLab(
  { language, code, onChange, onResult, height = 260, hideRun, extraActions },
  ref
) {
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [pyLoading, setPyLoading] = useState(false);

  const run = useCallback(async () => {
    setRunning(true);
    setOutput("");
    setError(null);
    if (language === "python" && pyodideState() === "unloaded") setPyLoading(true);
    const result = await runCode(language, code);
    setPyLoading(false);
    setOutput(result.output || "");
    setError(result.error);
    setRunning(false);
    onResult?.(result);
  }, [code, language, onResult]);

  useImperativeHandle(ref, () => ({ run }), [run]);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0a14]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-white/60">
          <Terminal className="h-3.5 w-3.5 text-cyan-300" />
          <span className="mono">{language === "python" ? "main.py" : "script.js"}</span>
        </div>
        <div className="flex items-center gap-2">
          {extraActions}
          {!hideRun && (
            <Button size="sm" onClick={run} disabled={running} className="!px-3">
              {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
              {running ? "Running" : "Run"}
            </Button>
          )}
        </div>
      </div>

      <div style={{ height }}>
        <CodeMirror
          value={code}
          theme="dark"
          height={`${height}px`}
          extensions={language === "python" ? [python()] : [javascript({ jsx: false })]}
          onChange={(val) => onChange(val)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            autocompletion: true,
            foldGutter: false,
          }}
        />
      </div>

      <div className="border-t border-white/10 bg-black/40">
        <div className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/40">
          <Terminal className="h-3 w-3" /> Console
        </div>
        <pre className="mono max-h-44 min-h-[2.5rem] overflow-auto whitespace-pre-wrap px-3 pb-3 text-[12.5px] leading-relaxed text-emerald-200/90">
          {running && pyLoading ? (
            <span className="text-amber-300/90">
              <Loader2 className="mr-1 inline h-3 w-3 animate-spin" />
              Booting the Python engine (first run downloads it once)…
            </span>
          ) : running ? (
            <span className="text-white/50">Running…</span>
          ) : error ? (
            <span className="flex gap-2 text-rose-300">
              <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>{error}</span>
            </span>
          ) : output ? (
            output
          ) : (
            <span className="text-white/30">// output will appear here</span>
          )}
        </pre>
      </div>
    </div>
  );
});
