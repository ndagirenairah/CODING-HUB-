import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Circle, ChevronRight, Coins, Zap, Lock } from "lucide-react";
import { useGame } from "../context/GameContext";
import { getWorld, missionsForWorld } from "../data/worlds";
import { Card, Button, Pill, DifficultyPill } from "../components/ui";

export function WorldDetail() {
  const { worldId } = useParams();
  const world = getWorld(worldId || "");
  const { profile, language } = useGame();

  if (!world) {
    return (
      <div className="text-center">
        <p className="text-white/60">World not found.</p>
        <Link to="/worlds"><Button variant="outline" className="mt-4">Back to worlds</Button></Link>
      </div>
    );
  }

  const locked = profile ? profile.xp < world.unlockXp : false;
  const missions = missionsForWorld(world.id);

  if (locked) {
    return (
      <div className="space-y-5">
        <Link to="/worlds" className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> All worlds
        </Link>
        <Card className="p-10 text-center">
          <div className="text-5xl">🔒</div>
          <h2 className="mt-3 text-2xl font-bold text-white">{world.name} is locked</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-white/55">
            Earn <span className="font-semibold text-violet-300">{world.unlockXp} XP</span> to unlock this world. You're at {profile?.xp ?? 0} XP.
          </p>
          <Link to="/dashboard" className="mt-5 inline-block"><Button>Keep learning</Button></Link>
        </Card>
      </div>
    );
  }

  const completedCount = missions.filter((m) => profile?.completedMissions.includes(m.id)).length;

  return (
    <div className="space-y-6">
      <Link to="/worlds" className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> All worlds
      </Link>

      {/* World header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className={`relative overflow-hidden`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${world.gradient} opacity-15`} />
          <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${world.gradient} text-4xl shadow-xl`}>
                {world.emoji}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white sm:text-3xl">{world.name}</h1>
                <p className="text-sm text-white/60">{world.tagline}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {world.concepts.map((c) => <Pill key={c}>{c}</Pill>)}
                </div>
              </div>
            </div>
            <div className="text-sm text-white/50">
              <span className="text-2xl font-extrabold text-white">{completedCount}</span>
              <span className="text-white/40">/{missions.length}</span>
              <div className="text-xs">missions cleared</div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Mission list */}
      <div className="space-y-3">
        {missions.map((m, i) => {
          const done = profile?.completedMissions.includes(m.id);
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/mission/${m.id}`}>
                <Card className="group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:bg-white/[0.07]">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/5 text-2xl">
                    {m.scenarioEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white">{m.title}</h3>
                      {done ? (
                        <Pill tone="emerald"><CheckCircle2 className="h-3 w-3" /> Solved</Pill>
                      ) : (
                        <Pill tone="cyan"><Circle className="h-3 w-3" /> To do</Pill>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-sm text-white/50">{m.scenario}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <DifficultyPill level={m.difficulty} />
                      <Pill tone="violet"><Zap className="h-3 w-3" /> {m.xp}</Pill>
                      <Pill tone="amber"><Coins className="h-3 w-3" /> {m.coins}</Pill>
                      <Pill>{language === "python" ? "🐍" : "⚡"} {language}</Pill>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-white/25 transition group-hover:translate-x-1 group-hover:text-white" />
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Locked future worlds hint */}
      {missions.length === 0 && (
        <Card className="p-8 text-center text-white/55">
          <Lock className="mx-auto h-6 w-6" />
          Missions coming soon to this world.
        </Card>
      )}
    </div>
  );
}
