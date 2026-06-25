import { motion } from "framer-motion";
import { Crown, Flame, Zap } from "lucide-react";
import { useGame } from "../context/GameContext";
import { buildLeaderboard } from "../data/leaderboard";
import { levelFromXp } from "../lib/storage";
import { Card, SectionTitle, Pill } from "../components/ui";
import { cn } from "../utils/cn";

export function Leaderboard() {
  const { profile } = useGame();
  if (!profile) return null;

  const board = buildLeaderboard({
    name: profile.name,
    avatar: profile.avatar,
    xp: profile.xp,
    level: levelFromXp(profile.xp),
    streak: profile.streak,
  });
  const myRank = board.findIndex((b) => b.isYou) + 1;
  const myLevel = levelFromXp(profile.xp);

  return (
    <div className="space-y-6">
      <SectionTitle eyebrow="Leaderboard" title="The global ranks" subtitle="Climb by thinking deeply and staying consistent. Every solved mission, prediction and debug counts." />

      {/* Your rank card */}
      <Card glow className="flex flex-wrap items-center gap-4 p-5">
        <div className="text-center">
          <div className="text-3xl font-extrabold text-gradient">#{myRank}</div>
          <div className="text-[11px] uppercase tracking-wide text-white/40">your rank</div>
        </div>
        <div className="h-12 w-px bg-white/10" />
        <div className="flex items-center gap-3">
          <div className="text-4xl">{profile.avatar}</div>
          <div>
            <div className="font-bold text-white">{profile.name} (you)</div>
            <div className="text-sm text-white/50">Level {myLevel} · {profile.xp} XP</div>
          </div>
        </div>
        <div className="ml-auto flex gap-2">
          <Pill tone="violet"><Zap className="h-3 w-3" /> {profile.xp} XP</Pill>
          <Pill tone="amber"><Flame className="h-3 w-3" /> {profile.streak} day streak</Pill>
        </div>
      </Card>

      {/* Podium */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[1, 0, 2].map((order, i) => {
          const real = board[order];
          const medals = ["🥇", "🥈", "🥉"];
          return (
            <motion.div key={real.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className={cn("relative flex flex-col items-center p-5 text-center", order === 0 && "sm:-mt-3 glow-violet")}>
                <div className="absolute right-3 top-3 text-2xl">{medals[order]}</div>
                <div className="text-4xl">{real.avatar}</div>
                <div className="mt-2 font-bold text-white">{real.name}{real.isYou && " (you)"}</div>
                <div className="text-xs text-white/45">Level {real.level}</div>
                <div className="mt-2 text-xl font-extrabold text-gradient-cyan">{real.xp} XP</div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Full list */}
      <Card className="overflow-hidden">
        {board.map((p, i) => (
          <div
            key={p.name + i}
            className={cn(
              "flex items-center gap-3 border-b border-white/[0.05] px-4 py-3 last:border-0",
              p.isYou ? "bg-violet-500/10" : i % 2 ? "bg-white/[0.015]" : ""
            )}
          >
            <div className={cn("w-7 text-center text-sm font-bold", i < 3 ? "text-amber-300" : "text-white/40")}>
              {i === 0 ? <Crown className="mx-auto h-4 w-4" /> : i + 1}
            </div>
            <div className="text-2xl">{p.avatar}</div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold text-white">{p.name}{p.isYou && <span className="ml-1 text-violet-300">(you)</span>}</div>
              <div className="text-xs text-white/40">Level {p.level}</div>
            </div>
            <div className="flex items-center gap-1 text-amber-300/80"><Flame className="h-3.5 w-3.5" /><span className="text-xs font-semibold">{p.streak}</span></div>
            <div className="w-20 text-right font-bold text-white">{p.xp} <span className="text-[10px] font-normal text-white/40">XP</span></div>
          </div>
        ))}
      </Card>
    </div>
  );
}
