import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Globe2,
  Swords,
  Trophy,
  User,
  Flame,
  Coins,
  Brain,
  X,
  Zap,
} from "lucide-react";
import { useGame } from "../context/GameContext";
import { Onboarding } from "./Onboarding";
import type { Language } from "../lib/types";
import { ProgressBar } from "./ui";
import { cn } from "../utils/cn";

const NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/worlds", label: "Worlds", icon: Globe2 },
  { to: "/arena", label: "Arena", icon: Swords },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
];

function BrandLogo() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-600/30">
        <Brain className="h-5 w-5 text-white" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse-glow rounded-full bg-cyan-300" />
      </div>
      <div className="leading-none">
        <div className="text-[15px] font-bold tracking-tight text-white">
          Code<span className="text-gradient">Mind</span>
        </div>
        <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">Academy</div>
      </div>
    </NavLink>
  );
}

function StatCluster({ compact }: { compact?: boolean }) {
  const { profile, level, levelInfo } = useGame();
  if (!profile) return null;
  return (
    <div className={cn("flex items-center gap-2.5", compact && "gap-1.5")}>
      <div className="hidden items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 sm:flex">
        <Flame className="h-3.5 w-3.5 text-amber-300" />
        <span className="text-xs font-bold text-amber-200">{profile.streak}</span>
      </div>
      <div className="flex items-center gap-1.5 rounded-full border border-yellow-400/25 bg-yellow-500/10 px-2.5 py-1">
        <Coins className="h-3.5 w-3.5 text-yellow-300" />
        <span className="text-xs font-bold text-yellow-200">{profile.coins}</span>
      </div>
      <div className="flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-1">
        <Zap className="h-3.5 w-3.5 text-violet-300" />
        <span className="text-xs font-bold text-violet-200">{profile.xp}</span>
      </div>
      <div className="relative ml-0.5 flex items-center gap-2">
        <div className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-sm font-bold text-white">
          {level}
          <span className="absolute -bottom-1 -right-1 rounded-full bg-[#0b0a14] px-1 text-[8px] font-bold uppercase tracking-wide text-white/60">
            LVL
          </span>
        </div>
        {!compact && (
          <div className="hidden w-28 md:block">
            <div className="mb-1 text-[10px] font-medium text-white/40">{levelInfo.into}/{levelInfo.needed} XP</div>
            <ProgressBar value={levelInfo.pct} className="h-1.5" />
          </div>
        )}
      </div>
    </div>
  );
}

function LanguageToggle() {
  const { language, setLanguage } = useGame();
  const langs: Language[] = ["python", "javascript"];
  return (
    <div className="flex rounded-xl border border-white/10 bg-white/5 p-0.5">
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLanguage(l)}
          className={cn(
            "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
            language === l ? "bg-white/15 text-white shadow" : "text-white/50 hover:text-white"
          )}
        >
          {l === "python" ? "🐍 Py" : "⚡ JS"}
        </button>
      ))}
    </div>
  );
}

function ToastHost() {
  const { toasts, dismissToast } = useGame();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[90] flex w-[min(92vw,360px)] flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-2xl border p-3.5 backdrop-blur-xl",
              t.tone === "badge"
                ? "border-amber-400/30 bg-amber-500/15"
                : t.tone === "xp"
                ? "border-violet-400/30 bg-violet-500/15"
                : "border-white/15 bg-white/10"
            )}
          >
            <div className="text-2xl">{t.emoji}</div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-white">{t.title}</div>
              {t.body && <div className="mt-0.5 text-xs text-white/70">{t.body}</div>}
            </div>
            <button onClick={() => dismissToast(t.id)} className="text-white/40 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Layout() {
  const { hasOnboarded, profile } = useGame();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen">
      <div className="app-bg" />
      <div className="app-grid" />

      {!hasOnboarded && <Onboarding />}

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#07060f]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <BrandLogo />
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            {profile ? (
              <StatCluster />
            ) : (
              <div className="hidden text-xs text-white/40 sm:block">Create a profile to track progress →</div>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        {/* Sidebar (desktop) */}
        <aside className="sticky top-[88px] hidden h-[calc(100vh-112px)] w-56 shrink-0 flex-col lg:flex">
          <nav className="flex flex-col gap-1.5">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                    isActive
                      ? "bg-gradient-to-r from-violet-500/20 to-blue-500/10 text-white shadow-inner"
                      : "text-white/55 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={cn("h-[18px] w-[18px]", isActive && "text-violet-300")} />
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <button
            onClick={() => navigate("/")}
            className="mt-auto rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3 text-left text-xs text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            <div className="font-semibold text-white/80">CodeMind Manifesto</div>
            <div className="mt-0.5">Problem → Thinking → Logic → Code</div>
          </button>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 pb-24 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Bottom nav (mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#07060f]/90 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around px-2 py-1.5">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-medium transition",
                  isActive ? "text-violet-300" : "text-white/45"
                )
              }
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <ToastHost />
    </div>
  );
}
