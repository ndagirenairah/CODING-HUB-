import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Bug,
  Sparkles,
  Trophy,
  Code2,
  Lightbulb,
  GitBranch,
  Target,
  RefreshCw,
  CheckCircle2,
  Play,
} from "lucide-react";
import { WORLDS } from "../data/worlds";
import { Button, Card, Pill, SectionTitle } from "../components/ui";

const CYCLE = [
  { n: 1, label: "Real-world Problem", icon: Target, color: "text-rose-300" },
  { n: 2, label: "Thinking Stage", icon: Lightbulb, color: "text-amber-300" },
  { n: 3, label: "Decomposition", icon: GitBranch, color: "text-emerald-300" },
  { n: 4, label: "Prediction", icon: Sparkles, color: "text-cyan-300" },
  { n: 5, label: "Coding", icon: Code2, color: "text-blue-300" },
  { n: 6, label: "Debugging", icon: Bug, color: "text-violet-300" },
  { n: 7, label: "Reflection", icon: RefreshCw, color: "text-fuchsia-300" },
];

const FEATURES = [
  {
    icon: Brain,
    title: "AI Mentor, not a crutch",
    body: "Stuck? Your coach never hands you the answer — it asks the questions that make you think: 'Which condition is false?' 'What did you expect vs. what happened?'",
    tone: "violet" as const,
  },
  {
    icon: Code2,
    title: "Real code, two languages",
    body: "Write actual Python and JavaScript in a live editor with syntax highlighting, auto-complete, and a real output console. Switch tracks anytime.",
    tone: "blue" as const,
  },
  {
    icon: Trophy,
    title: "Gamified mastery",
    body: "Earn XP, climb levels, collect coins and badges, keep streaks alive, and rise the leaderboard — for thinking and grit, not just correct answers.",
    tone: "amber" as const,
  },
];

export function Home() {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="relative overflow-hidden pt-6 sm:pt-10">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[100px]" />
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
              Problem → Thinking → Logic → Code
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Learn to <span className="text-gradient">think</span> like an engineer —
              <br className="hidden sm:block" /> not just type code.
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/60 sm:text-lg">
              CodeMind Academy teaches Python &amp; JavaScript through immersive, story-driven missions.
              Master problem-solving, logic-building, debugging, and computational thinking — the
              foundations most learners never truly get.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/dashboard">
                <Button size="lg">
                  Start learning free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/worlds">
                <Button size="lg" variant="outline">
                  Explore worlds
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/50">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> No memorisation drills</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Real, runnable code</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Beginner-friendly</span>
            </div>
          </motion.div>

          {/* Floating editor mock */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-violet-600/30 to-blue-600/20 blur-2xl" />
            <Card className="overflow-hidden p-0 glow-violet">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-2 mono text-xs text-white/40">fever_check.py</span>
              </div>
              <pre className="mono p-5 text-[13px] leading-relaxed">
<span className="text-violet-300">temp</span> = <span className="text-cyan-300">38.4</span>{"\n"}
<span className="text-fuchsia-300">if</span> temp <span className="text-blue-300">&gt;=</span> <span className="text-cyan-300">37.8</span>:{"\n"}
{"    "}<span className="text-fuchsia-300">print</span>(<span className="text-emerald-300">"Fever"</span>){"\n"}
<span className="text-fuchsia-300">else</span>:{"\n"}
{"    "}<span className="text-fuchsia-300">print</span>(<span className="text-emerald-300">"Normal"</span>)
              </pre>
              <div className="border-t border-white/10 bg-black/40 px-5 py-3">
                <div className="mono text-xs text-emerald-300">&gt; Fever</div>
                <div className="mono mt-1 text-xs text-white/40">✓ Output matches expectation</div>
              </div>
            </Card>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-3 -top-5 hidden rounded-2xl border border-amber-400/30 bg-[#11101c]/90 px-3 py-2 text-xs shadow-xl backdrop-blur sm:block"
            >
              <div className="flex items-center gap-1.5 font-bold text-amber-200">🧠 +130 XP</div>
              <div className="text-white/50">Deep thinking!</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section>
        <Card className="relative overflow-hidden p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-600/20 blur-3xl" />
          <SectionTitle
            eyebrow="The CodeMind difference"
            title={<>Why most people get stuck — and how we fix it</>}
            subtitle="Other platforms teach syntax first and hope understanding follows. We flip it: you meet a real problem, reason about it, then let the code fall naturally out of your logic."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-400/15 bg-rose-500/[0.04] p-6">
              <Pill tone="rose">The old way</Pill>
              <div className="mt-4 mono text-sm font-semibold text-rose-200/80">
                Syntax → Memorisation → Quiz
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/55">
                <li>• Cram rules you'll forget in a week</li>
                <li>• Multiple-choice that tests recall, not understanding</li>
                <li>• "I can read code but can't write anything"</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.05] p-6">
              <Pill tone="emerald">The CodeMind way</Pill>
              <div className="mt-4 mono text-sm font-semibold text-emerald-200/80">
                Problem → Thinking → Logic → Code
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/60">
                <li>• Start from a real-world scenario</li>
                <li>• Build the logic before touching syntax</li>
                <li>• Debug with a coach that makes you reason</li>
              </ul>
            </div>
          </div>
        </Card>
      </section>

      {/* 7-step cycle */}
      <section>
        <SectionTitle
          eyebrow="The learning cycle"
          title="Every mission runs through 7 deliberate stages"
          subtitle="This repeatable cycle is how engineers actually solve problems — and how you'll build durable, transferable understanding."
          className="mb-8"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CYCLE.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="h-full p-4">
                <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ${s.color}`}>
                  <s.icon className="h-[18px] w-[18px]" />
                </div>
                <div className="text-[10px] font-bold text-white/30">STEP {s.n}</div>
                <div className="mt-0.5 text-sm font-semibold leading-tight text-white">{s.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Worlds preview */}
      <section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionTitle eyebrow="Game worlds" title="Six worlds, one mindset" />
          <Link to="/worlds" className="hidden shrink-0 sm:block">
            <Button variant="ghost" size="sm">
              All worlds <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORLDS.map((w, i) => (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to="/worlds">
                <Card className="group h-full overflow-hidden p-0 transition hover:-translate-y-1">
                  <div className={`h-24 bg-gradient-to-br ${w.gradient} relative`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute right-3 top-3 text-4xl drop-shadow-lg">{w.emoji}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{w.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-white/50">{w.tagline}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {w.concepts.map((c) => (
                        <Pill key={c}>{c}</Pill>
                      ))}
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section>
        <SectionTitle
          eyebrow="Built for deep learning"
          title="Everything you need to go from confused to confident"
          className="mb-8"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <f.icon className={`h-5 w-5 ${f.tone === "violet" ? "text-violet-300" : f.tone === "blue" ? "text-blue-300" : "text-amber-300"}`} />
              </div>
              <h3 className="text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section>
        <Card className="relative overflow-hidden p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/15 via-transparent to-blue-600/15" />
          <div className="relative">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-600/30">
              <Play className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Your first mission is <span className="text-gradient">one click away</span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/55">
              No signup walls. No credit card. Just open a world, meet a real problem, and start thinking like an engineer.
            </p>
            <Link to="/dashboard" className="mt-7 inline-block">
              <Button size="lg">
                Enter CodeMind Academy <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      <footer className="border-t border-white/[0.06] pt-8 text-center text-xs text-white/35">
        CodeMind Academy · Built for learners who want to truly understand · Python &amp; JavaScript
      </footer>
    </div>
  );
}
