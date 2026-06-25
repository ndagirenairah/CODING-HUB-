import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Zap,
  Coins,
  Flame,
  Award,
  ArrowRight,
  Bug,
  Sparkles,
  Lock,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { WORLDS, MISSIONS, missionsForWorld } from "../data/worlds";
import { BADGES } from "../data/arenas";
import { levelProgress } from "../lib/storage";
import { Card, Button, Pill, ProgressBar, SectionTitle } from "../components/ui";

export function Dashboard() {
  const { profile, language } = useGame();
  if (!profile) return null;

  const lp = levelProgress(profile.xp);
  const totalMissions = MISSIONS.length;
  const done = profile.completedMissions.length;
  const pct = Math.round((done / totalMissions) * 100);

  // next mission = first incomplete, considering unlock order by world
  const nextMission = MISSIONS.find((m) => !profile.completedMissions.includes(m.id));
  const nextWorld = nextMission ? WORLDS.find((w) => w.id === nextMission.worldId)! : null;
  const earnedBadges = BADGES.filter((b) => profile.badges.includes(b.id));

  const stats = [
    { label: "Total XP", value: profile.xp, icon: Zap, tone: "violet" as const },
    { label: "Coins", value: profile.coins, icon: Coins, tone: "amber" as const },
    { label: "Day streak", value: profile.streak, icon: Flame, tone: "rose" as const },
    { label: "Badges", value: `${earnedBadges.length}/${BADGES.length}`, icon: Award, tone: "emerald" as const },
  ];

  return (
    <div className="space-y-7">
      {/* Hero greeting */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-blue-500/20 text-4xl">
                {profile.avatar}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-white">Hey, {profile.name} 👋</h1>
                  <Pill tone="violet">Level {lp.level}</Pill>
                </div>
                <p className="mt-1 text-sm text-white/55">
                  {done === 0
                    ? "Ready for your first mission? Let's build real understanding."
                    : `${done} mission${done > 1 ? "s" : ""} cleared. Keep the momentum going!`}
                </p>
              </div>
            </div>
            <div className="w-full sm:w-64">
              <div className="mb-1.5 flex items-center justify-between text-xs text-white/50">
                <span>Level {lp.level}</span>
                <span>{lp.into}/{lp.needed} XP → {lp.level + 1}</span>
              </div>
              <ProgressBar value={lp.pct} className="h-3" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stat grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/50">{s.label}</span>
              <s.icon className={`h-4 w-4 ${s.tone === "violet" ? "text-violet-300" : s.tone === "amber" ? "text-amber-300" : s.tone === "rose" ? "text-rose-300" : "text-emerald-300"}`} />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-white">{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Continue + quick actions */}
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        {nextMission && nextWorld ? (
          <Card className="relative overflow-hidden p-6" glow>
            <div className={`pointer-events-none absolute -right-10 top-0 h-32 w-32 rounded-full bg-gradient-to-br ${nextWorld.gradient} opacity-20 blur-2xl`} />
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/40">
              <TrendingUp className="h-3.5 w-3.5" /> Continue learning
            </div>
            <div className="mt-3 flex items-start gap-3">
              <div className="text-3xl">{nextMission.scenarioEmoji}</div>
              <div>
                <div className="text-xs text-white/40">{nextWorld.emoji} {nextWorld.name}</div>
                <h3 className="text-xl font-bold text-white">{nextMission.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/55">{nextMission.scenario}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Pill tone={nextMission.difficulty === "Beginner" ? "emerald" : nextMission.difficulty === "Intermediate" ? "amber" : "rose"}>{nextMission.difficulty}</Pill>
                  <Pill tone="cyan">+{nextMission.xp} XP</Pill>
                  <Pill>{language === "python" ? "🐍" : "⚡"} {language}</Pill>
                </div>
              </div>
            </div>
            <Link to={`/mission/${nextMission.id}`} className="mt-5 inline-block">
              <Button>
                Start mission <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        ) : (
          <Card className="flex flex-col items-center justify-center p-8 text-center" glow>
            <div className="text-4xl">🏆</div>
            <h3 className="mt-2 text-xl font-bold text-white">You've cleared every mission!</h3>
            <p className="mt-1 text-sm text-white/55">You're thinking like an engineer now. Revisit the arenas to keep sharp.</p>
            <Link to="/arena" className="mt-4"><Button>Visit the Arena</Button></Link>
          </Card>
        )}

        <div className="space-y-3">
          <Link to="/arena" className="block">
            <Card className="flex items-center gap-3 p-4 transition hover:bg-white/[0.07]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-500/15"><Bug className="h-5 w-5 text-rose-300" /></div>
              <div>
                <div className="font-semibold text-white">Debugging Arena</div>
                <div className="text-xs text-white/50">Fix broken code, earn grit XP</div>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-white/30" />
            </Card>
          </Link>
          <Link to="/arena" className="block">
            <Card className="flex items-center gap-3 p-4 transition hover:bg-white/[0.07]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-500/15"><Sparkles className="h-5 w-5 text-cyan-300" /></div>
              <div>
                <div className="font-semibold text-white">Prediction Arena</div>
                <div className="text-xs text-white/50">Guess outputs, train logic</div>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-white/30" />
            </Card>
          </Link>
          <Link to="/leaderboard" className="block">
            <Card className="flex items-center gap-3 p-4 transition hover:bg-white/[0.07]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-500/15"><Award className="h-5 w-5 text-amber-300" /></div>
              <div>
                <div className="font-semibold text-white">Leaderboard</div>
                <div className="text-xs text-white/50">See where you rank</div>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-white/30" />
            </Card>
          </Link>
        </div>
      </div>

      {/* World progress */}
      <div>
        <SectionTitle eyebrow="Journey map" title="Your progress across the worlds" className="mb-5" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WORLDS.map((w) => {
            const ms = missionsForWorld(w.id);
            const d = ms.filter((m) => profile.completedMissions.includes(m.id)).length;
            const locked = profile.xp < w.unlockXp;
            const wPct = Math.round((d / ms.length) * 100);
            return (
              <Link key={w.id} to={locked ? "#" : `/world/${w.id}`}>
                <Card className={`p-4 transition ${locked ? "opacity-60" : "hover:-translate-y-0.5 hover:bg-white/[0.07]"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${w.gradient} text-xl shadow-lg`}>
                      {w.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-semibold text-white">{w.name}</h3>
                        {locked && <Lock className="h-3.5 w-3.5 text-white/40" />}
                      </div>
                      <div className="text-xs text-white/45">
                        {locked ? `Unlocks at ${w.unlockXp} XP` : `${d}/${ms.length} missions`}
                      </div>
                    </div>
                    {!locked && <BookOpen className="h-4 w-4 text-white/30" />}
                  </div>
                  {!locked && (
                    <div className="mt-3">
                      <ProgressBar value={wPct} barClass="from-emerald-400 to-teal-400" className="h-1.5" />
                    </div>
                  )}
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      {earnedBadges.length > 0 && (
        <div>
          <SectionTitle eyebrow="Trophies" title="Badges you've earned" className="mb-5" />
          <div className="flex flex-wrap gap-3">
            {earnedBadges.map((b) => (
              <Card key={b.id} className="flex items-center gap-3 p-3 pr-5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-amber-500/15 text-2xl">{b.emoji}</div>
                <div>
                  <div className="text-sm font-semibold text-white">{b.name}</div>
                  <div className="text-xs text-white/45">{b.description}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="text-center text-xs text-white/30">{pct}% of all missions complete · {done}/{totalMissions}</div>
    </div>
  );
}
