import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Coins,
  Flame,
  Award,
  Target,
  Sparkles,
  Bug,
  Lock,
  RefreshCw,
  Trophy,
  Pencil,
  Check,
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { BADGES } from "../data/arenas";
import { WORLDS, MISSIONS, missionsForWorld } from "../data/worlds";
import { levelProgress } from "../lib/storage";
import { Card, Button, Pill, ProgressBar, SectionTitle } from "../components/ui";
import { cn } from "../utils/cn";

export function Profile() {
  const { profile, language, setLanguage, resetProgress } = useGame();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name || "");
  const [confirmReset, setConfirmReset] = useState(false);

  if (!profile) return null;
  const lp = levelProgress(profile.xp);

  const stats = [
    { label: "Level", value: lp.level, icon: Trophy, c: "text-violet-300" },
    { label: "Total XP", value: profile.xp, icon: Zap, c: "text-blue-300" },
    { label: "Coins", value: profile.coins, icon: Coins, c: "text-amber-300" },
    { label: "Day streak", value: profile.streak, icon: Flame, c: "text-rose-300" },
    { label: "Missions", value: `${profile.completedMissions.length}/${MISSIONS.length}`, icon: Target, c: "text-emerald-300" },
    { label: "Predictions", value: profile.predictionsSolved, icon: Sparkles, c: "text-cyan-300" },
    { label: "Bugs fixed", value: profile.bugsFixed, icon: Bug, c: "text-fuchsia-300" },
    { label: "Badges", value: `${profile.badges.length}/${BADGES.length}`, icon: Award, c: "text-yellow-300" },
  ];

  function saveName() {
    if (name.trim()) {
      // mutate name directly via localStorage-bound profile (quick path)
      const updated = { ...profile, name: name.trim() };
      localStorage.setItem("codemind.profile.v1", JSON.stringify(updated));
      window.location.reload();
    }
    setEditing(false);
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <Card glow className="relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-blue-500/20 text-5xl">
              {profile.avatar}
            </div>
            <div>
              {editing ? (
                <div className="flex items-center gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={18}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xl font-bold text-white outline-none focus:border-violet-400/50"
                  />
                  <Button size="sm" onClick={saveName}><Check className="h-4 w-4" /></Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
                  <button onClick={() => { setName(profile.name); setEditing(true); }} className="text-white/40 hover:text-white">
                    <Pencil className="h-4 w-4" />
                  </button>
                </div>
              )}
              <div className="mt-1 flex items-center gap-2">
                <Pill tone="violet">Level {lp.level}</Pill>
                <Pill>{language === "python" ? "🐍 Python" : "⚡ JavaScript"}</Pill>
                <Pill tone="amber"><Flame className="h-3 w-3" /> {profile.streak} day streak</Pill>
              </div>
            </div>
          </div>
          <div className="w-full sm:w-72">
            <div className="mb-1.5 flex justify-between text-xs text-white/50">
              <span>Progress to level {lp.level + 1}</span>
              <span>{lp.into}/{lp.needed} XP</span>
            </div>
            <ProgressBar value={lp.pct} className="h-3" />
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/50">{s.label}</span>
              <s.icon className={cn("h-4 w-4", s.c)} />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-white">{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Badges */}
      <div>
        <SectionTitle eyebrow="Achievements" title="Badge collection" className="mb-5" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((b) => {
            const earned = profile.badges.includes(b.id);
            return (
              <Card key={b.id} className={cn("p-4 transition", earned ? "border-amber-400/30 bg-amber-500/[0.06]" : "opacity-60")}>
                <div className="flex items-center gap-3">
                  <div className={cn("grid h-12 w-12 place-items-center rounded-xl text-2xl", earned ? "bg-amber-500/15" : "bg-white/5 grayscale")}>
                    {earned ? b.emoji : <Lock className="h-5 w-5 text-white/40" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white">{b.name}</div>
                    <div className="text-xs text-white/50">{b.description}</div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* World progress */}
      <div>
        <SectionTitle eyebrow="Journey" title="World mastery" className="mb-5" />
        <div className="space-y-2.5">
          {WORLDS.map((w) => {
            const ms = missionsForWorld(w.id);
            const d = ms.filter((m) => profile.completedMissions.includes(m.id)).length;
            const pct = ms.length ? Math.round((d / ms.length) * 100) : 0;
            const locked = profile.xp < w.unlockXp;
            return (
              <Link key={w.id} to={locked ? "#" : `/world/${w.id}`}>
                <Card className="flex items-center gap-3 p-3 transition hover:bg-white/[0.05]">
                  <span className="text-xl">{w.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">{w.name}</span>
                      <span className="text-xs text-white/45">{locked ? `🔒 ${w.unlockXp} XP` : `${d}/${ms.length}`}</span>
                    </div>
                    <ProgressBar value={locked ? 0 : pct} className="mt-1.5 h-1.5" barClass="from-emerald-400 to-teal-400" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Preferences */}
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">Preferred language</div>
            <div className="text-xs text-white/50">Switches the default track across all missions.</div>
          </div>
          <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5">
            {(["python", "javascript"] as const).map((l) => (
              <button key={l} onClick={() => setLanguage(l)} className={cn("rounded-md px-3 py-1.5 text-xs font-semibold transition", language === l ? "bg-white/15 text-white" : "text-white/50 hover:text-white")}>
                {l === "python" ? "🐍 Python" : "⚡ JavaScript"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="border-rose-400/20 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">Reset progress</div>
            <div className="text-xs text-white/50">Wipes XP, badges and mission history. This cannot be undone.</div>
          </div>
          {confirmReset ? (
            <div className="flex gap-2">
              <Button size="sm" variant="danger" onClick={() => { resetProgress(); setConfirmReset(false); }}>Yes, reset everything</Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirmReset(false)}>Cancel</Button>
            </div>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setConfirmReset(true)}><RefreshCw className="h-3.5 w-3.5" /> Reset</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
