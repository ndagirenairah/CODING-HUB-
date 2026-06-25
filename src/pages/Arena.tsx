import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bug, Sparkles, FlaskConical, Check, ChevronRight, Trophy, RefreshCw, Lightbulb } from "lucide-react";
import { useGame } from "../context/GameContext";
import { DEBUG_CHALLENGES } from "../data/arenas";
import { ALL_PREDICTIONS } from "../data/worlds";
import type { Language, PredictionChallenge } from "../lib/types";
import { outputsMatch, type RunResult } from "../lib/codeRunner";
import { debugClues } from "../lib/mentor";
import { CodeLab, type CodeLabHandle } from "../components/CodeLab";
import { Card, Button, Pill, DifficultyPill, SectionTitle } from "../components/ui";
import { cn } from "../utils/cn";

const EXTRA_PREDICTIONS: PredictionChallenge[] = [
  {
    id: "xp-1",
    title: "Order of operations",
    language: "python",
    code: "print(2 + 3 * 4)",
    answers: ["14"],
    explanation: "Multiplication binds tighter than addition: 3*4=12, then 2+12=14. Not 20.",
  },
  {
    id: "xp-2",
    title: "String repeat",
    language: "javascript",
    code: 'console.log("ha" + "ha" + "ha");',
    answers: ["hahaha"],
    explanation: "The + operator joins strings together: 'ha'+'ha'+'ha' = 'hahaha'.",
  },
  {
    id: "xp-3",
    title: "Modulo magic",
    language: "python",
    code: "print(17 % 5)",
    answers: ["2"],
    explanation: "% gives the remainder of division. 17 ÷ 5 = 3 remainder 2.",
  },
  {
    id: "xp-4",
    title: "Who runs first?",
    language: "javascript",
    code: "let x = 10;\nx = x - 3;\nconsole.log(x * 2);",
    answers: ["14"],
    explanation: "x becomes 7, then 7*2 = 14. Statements run top to bottom and mutate state.",
  },
];
const PREDICTIONS = [...ALL_PREDICTIONS, ...EXTRA_PREDICTIONS];

type Tab = "debug" | "predict" | "sandbox";

export function Arena() {
  const [tab, setTab] = useState<Tab>("debug");
  const tabs: { id: Tab; label: string; icon: any; desc: string }[] = [
    { id: "debug", label: "Debugging", icon: Bug, desc: "Fix broken code" },
    { id: "predict", label: "Prediction", icon: Sparkles, desc: "Guess the output" },
    { id: "sandbox", label: "Sandbox", icon: FlaskConical, desc: "Code freely" },
  ];

  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Training arenas"
        title="Sharpen your engineering instincts"
        subtitle="Two focused modes that build the deepest kind of understanding — reading code like an expert, and reasoning about what it does before it runs."
      />

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition",
              tab === t.id
                ? "border-violet-400/50 bg-violet-500/15 text-white"
                : "border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07]"
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
            <span className="hidden text-xs font-normal text-white/40 sm:inline">· {t.desc}</span>
          </button>
        ))}
      </div>

      {tab === "debug" && <DebugMode />}
      {tab === "predict" && <PredictMode />}
      {tab === "sandbox" && <SandboxMode />}
    </div>
  );
}

/* ----------------------------- Debugging ----------------------------- */
function DebugMode() {
  const { awardBugFix } = useGame();
  const [activeId, setActiveId] = useState(DEBUG_CHALLENGES[0].id);
  const active = DEBUG_CHALLENGES.find((c) => c.id === activeId)!;
  const [code, setCode] = useState(active.buggy);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [attempts, setAttempts] = useState<Record<string, number>>({});
  const [status, setStatus] = useState<"idle" | "win" | "fail">(active && solved[active.id] ? "win" : "idle");
  const codeLabRef = useRef<CodeLabHandle>(null);
  const pending = useRef(false);

  function select(id: string) {
    const ch = DEBUG_CHALLENGES.find((c) => c.id === id)!;
    setActiveId(id);
    setCode(ch.buggy);
    setStatus(solved[id] ? "win" : "idle");
  }

  function onResult(res: RunResult) {
    if (pending.current) {
      pending.current = false;
      const ok = !res.error && outputsMatch(res.output, active.expectedOutput);
      if (ok) {
        const firstTime = !solved[active.id];
        setSolved((s) => ({ ...s, [active.id]: true }));
        setStatus("win");
        if (firstTime) awardBugFix(active.xp);
      } else {
        setStatus("fail");
        setAttempts((a) => ({ ...a, [active.id]: (a[active.id] || 0) + 1 }));
      }
    }
  }

  function check() {
    pending.current = true;
    codeLabRef.current?.run();
  }

  function revealClue() {
    setAttempts((a) => ({ ...a, [active.id]: (a[active.id] || 0) + 1 }));
  }

  const myAttempts = attempts[active.id] || 0;
  const clues = debugClues(active.clues, myAttempts);
  const totalSolved = Object.values(solved).filter(Boolean).length;

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      {/* Challenge list */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-white/40">Bugs to fix</span>
          <Pill tone="emerald">{totalSolved}/{DEBUG_CHALLENGES.length}</Pill>
        </div>
        {DEBUG_CHALLENGES.map((c) => (
          <button
            key={c.id}
            onClick={() => select(c.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition",
              c.id === activeId ? "border-violet-400/50 bg-violet-500/10" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.06]"
            )}
          >
            <span className="text-xl">{c.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">{c.title}</div>
              <div className="text-[11px] text-white/40">{c.world} · +{c.xp} XP</div>
            </div>
            {solved[c.id] && <Check className="h-4 w-4 text-emerald-400" />}
          </button>
        ))}
      </div>

      {/* Active challenge */}
      <div className="space-y-4">
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <DifficultyPill level={active.difficulty} />
            <Pill tone="amber"><Bug className="h-3 w-3" /> {active.language === "python" ? "🐍 Python" : "⚡ JS"}</Pill>
            <Pill tone="cyan">+{active.xp} XP</Pill>
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{active.title}</h3>
          <p className="mt-1 text-sm text-white/55">
            Something here is wrong. Run it, read the output, form a hypothesis, then fix it. Expected output: <span className="mono text-emerald-300">{active.expectedOutput}</span>
          </p>
        </Card>

        <CodeLab
          ref={codeLabRef}
          language={active.language}
          code={code}
          onChange={setCode}
          onResult={onResult}
          height={260}
          extraActions={
            <Button size="sm" onClick={check} className="bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-600/25">
              <Check className="h-3.5 w-3.5" /> Check fix
            </Button>
          }
        />

        {status === "win" && (
          <Card className="flex items-center gap-3 border-emerald-400/30 bg-emerald-500/10 p-4">
            <Trophy className="h-6 w-6 text-emerald-300" />
            <div className="text-sm text-white">Fixed! +{active.xp} XP · +30 coins. You just levelled up your debugging eye.</div>
            <Button size="sm" variant="ghost" className="ml-auto" onClick={() => { const i = DEBUG_CHALLENGES.findIndex((c) => c.id === activeId); const n = DEBUG_CHALLENGES[(i + 1) % DEBUG_CHALLENGES.length]; select(n.id); }}>Next bug <ChevronRight className="h-4 w-4" /></Button>
          </Card>
        )}

        {status === "fail" && (
          <Card className="border-rose-400/25 p-4">
            <div className="mb-2 text-sm font-semibold text-rose-200">Not fixed yet — but every wrong guess teaches something.</div>
            <div className="space-y-2">
              {clues.map((c, i) => (
                <div key={i} className="flex gap-2 text-sm text-white/75">
                  <span>{c.kind === "hint" ? "🔎" : "🙌"}</span><span>{c.text}</span>
                </div>
              ))}
            </div>
            <Button size="sm" variant="soft" className="mt-3" onClick={revealClue}>
              <Lightbulb className="h-3.5 w-3.5" /> Reveal another clue
            </Button>
          </Card>
        )}

        {status === "idle" && (
          <Card className="border-white/10 bg-white/[0.02] p-4">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Bug className="h-4 w-4 text-violet-300" /> Tip: run it first and observe, then change exactly what you believe is wrong.
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ----------------------------- Prediction ----------------------------- */
function PredictMode() {
  const { awardPrediction } = useGame();
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [revealed, setRevealed] = useState(false);

  const current = PREDICTIONS[idx];
  const totalSolved = Object.values(solved).filter(Boolean).length;

  function check() {
    const ok = outputsMatch(input, current.answers[0] || "", current.answers);
    setStatus(ok ? "correct" : "wrong");
    if (ok && !solved[current.id]) {
      setSolved((s) => ({ ...s, [current.id]: true }));
      awardPrediction();
    }
  }

  function next() {
    const n = (idx + 1) % PREDICTIONS.length;
    setIdx(n);
    setInput("");
    setStatus("idle");
    setRevealed(false);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
      <div className="space-y-4">
        <Card className="p-5 sm:p-6" glow>
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" /> Predict the output
            </div>
            <Pill tone={current.language === "python" ? "blue" : "amber"}>{current.language === "python" ? "🐍" : "⚡"} {current.language}</Pill>
          </div>
          <h3 className="mt-4 text-xl font-bold text-white">{current.title}</h3>
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0b0a14]">
            <pre className="mono overflow-auto p-4 text-[13.5px] leading-relaxed text-cyan-100">{current.code}</pre>
          </div>
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/50">What gets printed?</label>
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => { setInput(e.target.value); setStatus("idle"); }}
                placeholder="type the exact output…"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-cyan-400/40"
              />
              <Button variant="soft" onClick={check}>Check</Button>
            </div>
          </div>

          {status === "correct" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
              ✓ Spot on! +25 XP. {current.explanation}
            </motion.div>
          )}
          {status === "wrong" && (
            <div className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-200">
              Not quite. Trace it line by line — what does each variable hold at each step?
            </div>
          )}
          {revealed && (
            <div className="mt-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-sm text-amber-100">
              Answer: <span className="mono font-bold">{current.answers[0]}</span> — {current.explanation}
            </div>
          )}

          <div className="mt-5 flex items-center gap-2">
            <Button onClick={next}>Next challenge <ChevronRight className="h-4 w-4" /></Button>
            <Button variant="ghost" onClick={() => setRevealed(true)}>Reveal answer</Button>
          </div>
        </Card>
      </div>

      <div className="space-y-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-white/40">Solved</span>
            <Pill tone="cyan">{totalSolved}/{PREDICTIONS.length}</Pill>
          </div>
          <div className="mt-3 text-3xl font-extrabold text-white">{totalSolved}</div>
          <div className="text-xs text-white/45">predictions cracked · +25 XP each</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-white/40">Challenge {idx + 1} of {PREDICTIONS.length}</div>
          <div className="mt-2 flex flex-wrap gap-1">
            {PREDICTIONS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => { setIdx(i); setInput(""); setStatus("idle"); setRevealed(false); }}
                className={cn(
                  "h-7 w-7 rounded-lg text-[11px] font-bold transition",
                  i === idx ? "bg-cyan-500/30 text-cyan-100" : solved[p.id] ? "bg-emerald-500/20 text-emerald-200" : "bg-white/5 text-white/40 hover:bg-white/10"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ----------------------------- Sandbox ----------------------------- */
function SandboxMode() {
  const { language, setLanguage } = useGame();
  const [code, setCode] = useState(
    language === "python"
      ? "# Free playground — experiment!\nname = \"engineer\"\nfor i in range(3):\n    print(\"hello\", name)"
      : '// Free playground — experiment!\nconst name = "engineer";\nfor (let i = 0; i < 3; i++) {\n  console.log("hello", name);\n}'
  );

  function swap(l: Language) {
    setLanguage(l);
    setCode(
      l === "python"
        ? "# Free playground — experiment!\nname = \"engineer\"\nfor i in range(3):\n    print(\"hello\", name)"
        : '// Free playground — experiment!\nconst name = "engineer";\nfor (let i = 0; i < 3; i++) {\n  console.log("hello", name);\n}'
    );
  }

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 text-sm text-white/70">
          <FlaskConical className="h-4 w-4 text-violet-300" /> Write anything. Run it. No grades here — pure exploration.
        </div>
        <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5">
          {(["python", "javascript"] as Language[]).map((l) => (
            <button key={l} onClick={() => swap(l)} className={cn("rounded-md px-3 py-1 text-xs font-semibold transition", language === l ? "bg-white/15 text-white" : "text-white/50 hover:text-white")}>
              {l === "python" ? "🐍 Python" : "⚡ JavaScript"}
            </button>
          ))}
        </div>
      </Card>
      <CodeLab language={language} code={code} onChange={setCode} height={360} />
      <Card className="flex items-center gap-2 p-3 text-xs text-white/45">
        <RefreshCw className="h-3.5 w-3.5" /> JavaScript runs in a secure sandboxed worker. Python runs via Pyodide (loaded on first run).
      </Card>
    </div>
  );
}
