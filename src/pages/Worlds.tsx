import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, ChevronRight, CheckCircle2 } from "lucide-react";
import { useGame } from "../context/GameContext";
import { WORLDS, missionsForWorld } from "../data/worlds";
import { Card, Pill, SectionTitle, ProgressBar } from "../components/ui";

export function Worlds() {
  const { profile } = useGame();
  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow="Game worlds"
        title="Choose your world"
        subtitle="Each world wraps coding concepts inside a real industry. Solve authentic problems in supermarkets, banks, hospitals and more — the syntax follows the thinking."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WORLDS.map((w, i) => {
          const ms = missionsForWorld(w.id);
          const done = profile ? ms.filter((m) => profile.completedMissions.includes(m.id)).length : 0;
          const locked = profile ? profile.xp < w.unlockXp : false;
          const wPct = ms.length ? Math.round((done / ms.length) * 100) : 0;
          return (
            <motion.div
              key={w.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              {locked ? (
                <Card className="overflow-hidden p-0 opacity-80">
                  <div className={`relative h-32 bg-gradient-to-br ${w.gradient}`}>
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
                    <div className="absolute right-4 top-4 text-5xl opacity-80">{w.emoji}</div>
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm font-semibold text-white">
                      <Lock className="h-4 w-4" /> Locked
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white/80">{w.name}</h3>
                    <p className="mt-1 text-xs text-white/45">Earn {w.unlockXp} XP to unlock this world.</p>
                    <div className="mt-3"><ProgressBar value={Math.min(100, Math.round(((profile?.xp ?? 0) / w.unlockXp) * 100))} className="h-1.5" /></div>
                    <div className="mt-2 text-right text-[11px] text-white/40">{profile?.xp ?? 0} / {w.unlockXp} XP</div>
                  </div>
                </Card>
              ) : (
                <Link to={`/world/${w.id}`}>
                  <Card className="group overflow-hidden p-0 transition hover:-translate-y-1 hover:glow-soft">
                    <div className={`relative h-32 bg-gradient-to-br ${w.gradient}`}>
                      <div className="absolute inset-0 bg-black/15" />
                      <div className="absolute right-4 top-4 text-5xl drop-shadow-lg transition group-hover:scale-110">{w.emoji}</div>
                      {wPct === 100 && (
                        <div className="absolute bottom-3 left-4 flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                          <CheckCircle2 className="h-3 w-3" /> Completed
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">{w.name}</h3>
                        <ChevronRight className="h-4 w-4 text-white/30 transition group-hover:translate-x-1 group-hover:text-white" />
                      </div>
                      <p className="mt-1 text-xs text-white/50">{w.tagline}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {w.concepts.map((c) => (
                          <Pill key={c}>{c}</Pill>
                        ))}
                      </div>
                      <div className="mt-4">
                        <div className="mb-1 flex justify-between text-[11px] text-white/40">
                          <span>{done}/{ms.length} missions</span>
                          <span>{wPct}%</span>
                        </div>
                        <ProgressBar value={wPct} className="h-1.5" />
                      </div>
                    </div>
                  </Card>
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
