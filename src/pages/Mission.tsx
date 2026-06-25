import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Target,
  Lightbulb,
  GitBranch,
  Sparkles,
  Code2,
  RefreshCw,
  Bot,
  PartyPopper,
  Coins,
  Zap,
  ChevronDown,
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { getMission, getWorld } from "../data/worlds";
import type { Language } from "../lib/types";
import { outputsMatch, type RunResult } from "../lib/codeRunner";
import { getMentorGuidance, type MentorMessage } from "../lib/mentor";
import { CodeLab, type CodeLabHandle } from "../components/CodeLab";
import { Card, Button, Pill, DifficultyPill } from "../components/ui";
import { cn } from "../utils/cn";

const STEP_META = [
  { label: "Problem", icon: Target },
  { label: "Thinking", icon: Lightbulb },
  { label: "Break down", icon: GitBranch },
  { label: "Predict", icon: Sparkles },
  { label: "Code", icon: Code2 },
  { label: "Reflect", icon: RefreshCw },
];

export function Mission() {
  const { missionId } = useParams();
  const navigate = useNavigate();
  const { language, completeStep, recordAttempt, completeMission } = useGame();
  const mission = getMission(missionId || "");
  const world = mission ? getWorld(mission.worldId) : null;

  const [lang, setLang] = useState<Language>(language);
  const [step, setStep] = useState(0);
  const [thinkingAnswers, setThinkingAnswers] = useState<(number | null)[]>(
    mission ? mission.thinking.map(() => null) : []
  );
  const [thinkingChecked, setThinkingChecked] = useState<boolean[]>(mission ? mission.thinking.map(() => false) : []);
  const [decompose, setDecompose] = useState<boolean[]>(mission ? mission.decomposition.map(() => false) : []);
  const [predictInput, setPredictInput] = useState("");
  const [predictStatus, setPredictStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [code, setCode] = useState(mission ? mission.starter[language] : "");
  const [attempts, setAttempts] = useState(0);
  const [mentor, setMentor] = useState<MentorMessage[] | null>(null);
  const [solved, setSolved] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const codeLabRef = useRef<CodeLabHandle>(null);
  const pendingCheck = useRef(false);
  const lastResult = useRef<RunResult | null>(null);

  useEffect(() => {
    if (mission) {
      setCode(mission.starter[language]);
      setLang(language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missionId]);

  if (!mission || !world) {
    return (
      <div className="text-center">
        <p className="text-white/60">Mission not found.</p>
        <Link to="/worlds"><Button variant="outline" className="mt-4">Back to worlds</Button></Link>
      </div>
    );
  }

  function handleResult(res: RunResult) {
    lastResult.current = res;
    if (pendingCheck.current) {
      pendingCheck.current = false;
      validate(res);
    }
  }

  function validate(res: RunResult) {
    if (!mission) return;
    if (!res.error && outputsMatch(res.output, mission.expectedOutput, mission.accept)) {
      setSolved(true);
      setMentor(null);
      completeMission(mission.id, mission.xp, mission.coins);
      completeStep(mission.id, "code", 0);
      setStep(5);
    } else {
      recordAttempt(mission.id);
      const next = attempts + 1;
      setAttempts(next);
      setMentor(getMentorGuidance(res, mission, lang, next));
      setStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function checkSolution() {
    pendingCheck.current = true;
    codeLabRef.current?.run();
  }

  function goNext() {
    if (step >= 4) return;
    // award small XP for engaging with each stage
    if (mission) completeStep(mission.id, STEP_META[step].label.toLowerCase().replace(/\s/g, ""), 8);
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchLang(l: Language) {
    if (!mission) return;
    setLang(l);
    setCode(mission.starter[l]);
    setMentor(null);
    setAttempts(0);
  }

  function resetCode() {
    if (!mission) return;
    setCode(mission.starter[lang]);
    setMentor(null);
  }

  function answerThinking(qi: number, oi: number) {
    if (!mission) return;
    const correct = oi === mission.thinking[qi].correctIndex;
    setThinkingAnswers((a) => a.map((v, i) => (i === qi ? oi : v)));
    setThinkingChecked((c) => c.map((v, i) => (i === qi ? correct : v)));
  }

  function checkPredict() {
    if (!mission) return;
    const ok = outputsMatch(predictInput, mission.prediction.answers[0] || "", mission.prediction.answers);
    setPredictStatus(ok ? "correct" : "wrong");
  }

  const thinkingAllCorrect = thinkingChecked.every(Boolean) && thinkingChecked.length > 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={`/world/${world.id}`} className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> {world.emoji} {world.name}
        </Link>
        <div className="flex items-center gap-2">
          <DifficultyPill level={mission.difficulty} />
          <Pill tone="violet"><Zap className="h-3 w-3" /> {mission.xp} XP</Pill>
          <Pill tone="amber"><Coins className="h-3 w-3" /> {mission.coins}</Pill>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3">
          <span className="text-3xl">{mission.scenarioEmoji}</span>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{mission.title}</h1>
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
        {STEP_META.map((s, i) => {
          const active = i === step;
          const done = i < step || (i === 5 && solved);
          return (
            <button
              key={s.label}
              onClick={() => (i <= step || (i === 5 && solved)) && setStep(i)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                active
                  ? "border-violet-400/50 bg-violet-500/15 text-white"
                  : done
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                  : "border-white/10 bg-white/[0.03] text-white/40"
              )}
            >
              {done ? <Check className="h-3 w-3" /> : <s.icon className="h-3 w-3" />}
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {/* STEP 1 — PROBLEM */}
          {step === 0 && (
            <Card className="p-6 sm:p-8" glow>
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200">
                <Target className="h-3.5 w-3.5" /> Real-world problem
              </div>
              <p className="mt-4 text-lg leading-relaxed text-white/85">{mission.scenario}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {mission.concepts.map((c) => <Pill key={c} tone="cyan">{c}</Pill>)}
              </div>
              <Button className="mt-7" onClick={goNext}>
                Start thinking <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          )}

          {/* STEP 2 — THINKING */}
          {step === 1 && (
            <Card className="p-6 sm:p-8">
              <StepHeader icon={Lightbulb} color="text-amber-300" label="Thinking stage" title="Before any code — understand the problem" />
              <div className="mt-5 space-y-5">
                {mission.thinking.map((t, qi) => (
                  <div key={qi}>
                    <p className="font-medium text-white/90">{qi + 1}. {t.q}</p>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                      {t.options.map((opt, oi) => {
                        const selected = thinkingAnswers[qi] === oi;
                        const isCorrect = thinkingChecked[qi] && oi === t.correctIndex;
                        const isWrong = selected && thinkingChecked[qi] && oi !== t.correctIndex;
                        return (
                          <button
                            key={oi}
                            onClick={() => answerThinking(qi, oi)}
                            className={cn(
                              "rounded-xl border px-3.5 py-2.5 text-left text-sm transition",
                              isCorrect
                                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100"
                                : isWrong
                                ? "border-rose-400/50 bg-rose-500/15 text-rose-100"
                                : selected
                                ? "border-violet-400/50 bg-violet-500/15 text-white"
                                : "border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.07]"
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <p className="text-xs text-white/40">{thinkingAllCorrect ? "Nice reasoning ✨" : "Pick the best option for each."}</p>
                <Button onClick={goNext}>Continue <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </Card>
          )}

          {/* STEP 3 — DECOMPOSITION */}
          {step === 2 && (
            <Card className="p-6 sm:p-8">
              <StepHeader icon={GitBranch} color="text-emerald-300" label="Decomposition" title="Break the problem into small, solvable pieces" />
              <p className="mt-2 text-sm text-white/55">Engineers never solve a big problem at once. Tap each step to internalise it — the code later is just these steps translated.</p>
              <div className="mt-5 space-y-2.5">
                {mission.decomposition.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setDecompose((arr) => arr.map((v, idx) => (idx === i ? true : v)))}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition",
                      decompose[i] ? "border-emerald-400/40 bg-emerald-500/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                    )}
                  >
                    <div className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold", decompose[i] ? "bg-emerald-400 text-black" : "bg-white/10 text-white/60")}>
                      {decompose[i] ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </div>
                    <div>
                      <div className="font-medium text-white/90">{d.step}</div>
                      {decompose[i] && <div className="mt-1 text-xs text-white/50">{d.hint}</div>}
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <p className="text-xs text-white/40">{decompose.every(Boolean) ? "You've mapped the plan 🗺️" : `${decompose.filter(Boolean).length}/${decompose.length} steps reviewed`}</p>
                <Button onClick={goNext}>Continue <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </Card>
          )}

          {/* STEP 4 — PREDICTION */}
          {step === 3 && (
            <Card className="p-6 sm:p-8">
              <StepHeader icon={Sparkles} color="text-cyan-300" label="Prediction" title="What do you think this prints?" />
              <p className="mt-2 text-sm text-white/55">Read it carefully, trace the values in your head, then predict the output <em>before</em> you run it. This trains the part of your brain that catches bugs.</p>
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#0b0a14]">
                <div className="border-b border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white/40">
                  {mission.prediction.language === "python" ? "main.py" : "script.js"}
                </div>
                <pre className="mono overflow-auto p-4 text-[13px] leading-relaxed text-cyan-100">{mission.prediction.code}</pre>
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/50">Your predicted output</label>
                <div className="flex gap-2">
                  <input
                    value={predictInput}
                    onChange={(e) => { setPredictInput(e.target.value); setPredictStatus("idle"); }}
                    placeholder="type the exact output…"
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white outline-none transition focus:border-cyan-400/40"
                  />
                  <Button variant="soft" onClick={checkPredict}>Check</Button>
                </div>
                {predictStatus === "correct" && (
                  <div className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                    ✓ Correct! {mission.prediction.explanation}
                  </div>
                )}
                {predictStatus === "wrong" && (
                  <div className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-200">
                    Not quite — trace it again line by line. (Reveal the explanation after solving, or keep trying!)
                  </div>
                )}
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <p className="text-xs text-white/40">Predictions build the intuition that makes coding effortless.</p>
                <Button onClick={goNext}>To the code <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </Card>
          )}

          {/* STEP 5 — CODE + DEBUG */}
          {step === 4 && (
            <div className="space-y-4">
              <Card className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <StepHeader compact icon={Code2} color="text-blue-300" label="Coding + Debugging" title="Write the solution" />
                  <div className="flex items-center gap-2">
                    <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5">
                      {(["python", "javascript"] as Language[]).map((l) => (
                        <button
                          key={l}
                          onClick={() => switchLang(l)}
                          className={cn("rounded-md px-2.5 py-1 text-xs font-semibold transition", lang === l ? "bg-white/15 text-white" : "text-white/50 hover:text-white")}
                        >
                          {l === "python" ? "🐍" : "⚡"}
                        </button>
                      ))}
                    </div>
                    <Button size="sm" variant="ghost" onClick={resetCode}><RefreshCw className="h-3.5 w-3.5" /> Reset</Button>
                  </div>
                </div>
                <p className="mt-2 text-xs text-white/45">Replace the TODO with your logic, then <span className="text-white/70">Run</span> to experiment or <span className="text-white/70">Check solution</span> to submit.</p>
              </Card>

              <CodeLab
                ref={codeLabRef}
                language={lang}
                code={code}
                onChange={setCode}
                onResult={handleResult}
                height={300}
                extraActions={
                  <Button size="sm" onClick={checkSolution} className="bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-600/25">
                    <Check className="h-3.5 w-3.5" /> Check solution
                  </Button>
                }
              />

              {/* Success banner */}
              {solved && (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="flex items-center gap-4 border-emerald-400/30 bg-emerald-500/10 p-5">
                    <div className="text-3xl"><PartyPopper className="h-8 w-8 text-emerald-300" /></div>
                    <div>
                      <div className="font-bold text-white">Solution accepted! +{mission.xp} XP, +{mission.coins} coins</div>
                      <div className="text-sm text-white/60">You solved it through understanding. Let's reflect on why it worked.</div>
                    </div>
                    <Button className="ml-auto" onClick={() => setStep(5)}>Reflect <ArrowRight className="h-4 w-4" /></Button>
                  </Card>
                </motion.div>
              )}

              {/* Mentor / debug panel */}
              {mentor && !solved && (
                <MentorPanel messages={mentor} attempts={attempts} />
              )}
            </div>
          )}

          {/* STEP 6 — REFLECTION */}
          {step === 5 && (
            <Card className="p-6 sm:p-8" glow>
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/25 bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold text-fuchsia-200">
                <RefreshCw className="h-3.5 w-3.5" /> Reflection
              </div>
              <h2 className="mt-4 text-2xl font-bold text-white">Why does this work?</h2>
              <p className="mt-3 leading-relaxed text-white/75">{mission.reflection.why}</p>

              <div className="mt-6">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-white/50">Where else does this apply?</div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {mission.reflection.transfer.map((t, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white/70">
                      <span className="mr-1.5">↗</span>{t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <button onClick={() => setShowSolution((s) => !s)} className="flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white">
                  <ChevronDown className={cn("h-4 w-4 transition", showSolution && "rotate-180")} />
                  {showSolution ? "Hide" : "Show"} reference solution ({lang})
                </button>
                {showSolution && (
                  <pre className="mono mt-3 overflow-auto rounded-xl border border-white/10 bg-[#0b0a14] p-4 text-[13px] leading-relaxed text-cyan-100">
                    {mission.solution[lang]}
                  </pre>
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button onClick={() => navigate(`/world/${world.id}`)}>Back to {world.name}</Button>
                <Button variant="outline" onClick={() => navigate("/dashboard")}>Dashboard</Button>
              </div>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom nav (only for pre-code steps) */}
      {step < 4 && (
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button onClick={goNext}>Next <ArrowRight className="h-4 w-4" /></Button>
        </div>
      )}
    </div>
  );
}

function StepHeader({ icon: Icon, color, label, title, compact }: { icon: any; color: string; label: string; title: string; compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("grid place-items-center rounded-xl bg-white/5", compact ? "h-9 w-9" : "h-10 w-10")}>
        <Icon className={cn(compact ? "h-[18px] w-[18px]" : "h-5 w-5", color)} />
      </div>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wide text-white/40">{label}</div>
        <div className={cn("font-bold text-white", compact ? "text-base" : "text-lg")}>{title}</div>
      </div>
    </div>
  );
}

function MentorPanel({ messages, attempts }: { messages: MentorMessage[]; attempts: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="overflow-hidden border-violet-400/25">
        <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-violet-500/15 to-blue-500/10 px-5 py-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">Coach Nova</div>
            <div className="text-[11px] text-white/50">Your AI mentor · attempt {attempts} · I guide, I don't hand answers</div>
          </div>
        </div>
        <div className="space-y-3 p-5">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex gap-2.5 text-sm", m.kind === "hint" ? "" : "")}>
              <span className="mt-0.5 shrink-0">
                {m.kind === "hint" ? "💡" : m.kind === "encourage" ? "🙌" : m.kind === "insight" ? "🔍" : "🤔"}
              </span>
              <span className={cn(
                m.kind === "encourage" ? "text-white/70" : m.kind === "hint" ? "text-amber-100/90" : "text-white/85"
              )}>
                {m.text}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
