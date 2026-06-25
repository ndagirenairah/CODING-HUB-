import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Language, PlayerProfile } from "../lib/types";
import {
  defaultProfile,
  loadProfile,
  saveProfile,
  loadLanguage,
  saveLanguage,
  levelProgress,
} from "../lib/storage";
import { evaluateBadges, BADGES } from "../data/arenas";

export interface Toast {
  id: number;
  title: string;
  body?: string;
  emoji?: string;
  tone: "xp" | "badge" | "info";
}

interface GameContextValue {
  profile: PlayerProfile | null;
  language: Language;
  toasts: Toast[];
  level: number;
  levelInfo: { into: number; needed: number; pct: number };
  hasOnboarded: boolean;
  setLanguage: (l: Language) => void;
  createProfile: (name: string, avatar: string, track: Language) => void;
  completeStep: (missionId: string, stepId: string, xp?: number) => void;
  recordAttempt: (missionId: string) => void;
  completeMission: (missionId: string, xp: number, coins: number) => void;
  awardPrediction: () => void;
  awardBugFix: (xp: number) => void;
  dismissToast: (id: number) => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

let toastId = 0;

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<PlayerProfile | null>(() => loadProfile());
  const [language, setLanguageState] = useState<Language>(() => loadLanguage());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const profileRef = useRef(profile);
  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  useEffect(() => {
    if (profile) saveProfile(profile);
  }, [profile]);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<Toast, "id">) => {
      const id = ++toastId;
      setToasts((t) => [...t, { ...toast, id }]);
      window.setTimeout(() => dismissToast(id), 5200);
    },
    [dismissToast]
  );

  /** Apply a mutation and unlock any newly-earned badges. */
  const mutate = useCallback(
    (fn: (p: PlayerProfile) => PlayerProfile) => {
      setProfile((prev) => {
        if (!prev) return prev;
        const next = fn({ ...prev });
        const earned = evaluateBadges(next);
        const fresh = earned.filter((b) => !next.badges.includes(b));
        if (fresh.length) {
          next.badges = earned;
          fresh.forEach((id) => {
            const badge = BADGES.find((b) => b.id === id);
            if (badge) {
              pushToast({
                title: "Badge unlocked!",
                body: `${badge.name} — ${badge.description}`,
                emoji: badge.emoji,
                tone: "badge",
              });
            }
          });
        }
        return next;
      });
    },
    [pushToast]
  );

  const createProfile = useCallback(
    (name: string, avatar: string, track: Language) => {
      const p = defaultProfile(name.trim() || "Cadet", avatar, track);
      setProfile(p);
      setLanguageState(track);
      saveLanguage(track);
      pushToast({ title: `Welcome, ${p.name}!`, body: "Your engineering journey begins.", emoji: "🚀", tone: "info" });
    },
    [pushToast]
  );

  const setLanguage = useCallback((l: Language) => {
    setLanguageState(l);
    saveLanguage(l);
  }, []);

  const completeStep = useCallback(
    (missionId: string, stepId: string, xp = 8) => {
      mutate((p) => {
        const done = p.stepProgress[missionId] || [];
        if (done.includes(stepId)) return p;
        return {
          ...p,
          xp: p.xp + xp,
          stepProgress: { ...p.stepProgress, [missionId]: [...done, stepId] },
        };
      });
    },
    [mutate]
  );

  const recordAttempt = useCallback(
    (missionId: string) => {
      mutate((p) => ({
        ...p,
        attempts: { ...p.attempts, [missionId]: (p.attempts[missionId] || 0) + 1 },
      }));
    },
    [mutate]
  );

  const completeMission = useCallback(
    (missionId: string, xp: number, coins: number) => {
      const alreadyDone = !!profileRef.current?.completedMissions.includes(missionId);
      // mutate handles dedupe so badges/level are recomputed correctly.
      mutate((p) => {
        if (p.completedMissions.includes(missionId)) {
          return { ...p, coins: p.coins + Math.round(coins / 2) };
        }
        return {
          ...p,
          xp: p.xp + xp,
          coins: p.coins + coins,
          completedMissions: [...p.completedMissions, missionId],
        };
      });
      if (!alreadyDone) {
        pushToast({ title: "Mission complete!", body: `+${xp} XP · +${coins} coins`, emoji: "✅", tone: "xp" });
      } else {
        pushToast({ title: "Solved again!", body: `+${Math.round(coins / 2)} coins for staying sharp`, emoji: "🪙", tone: "xp" });
      }
    },
    [mutate, pushToast]
  );

  const awardPrediction = useCallback(() => {
    mutate((p) => ({ ...p, xp: p.xp + 25, predictionsSolved: p.predictionsSolved + 1 }));
    pushToast({ title: "Prediction correct!", body: "+25 XP", emoji: "🔮", tone: "xp" });
  }, [mutate, pushToast]);

  const awardBugFix = useCallback(
    (xp: number) => {
      mutate((p) => ({ ...p, xp: p.xp + xp, coins: p.coins + 30, bugsFixed: p.bugsFixed + 1 }));
      pushToast({ title: "Bug squashed!", body: `+${xp} XP · +30 coins`, emoji: "🐛", tone: "xp" });
    },
    [mutate, pushToast]
  );

  const resetProgress = useCallback(() => {
    setProfile(null);
    setToasts([]);
  }, []);

  const levelInfo = useMemo(() => levelProgress(profile ? profile.xp : 0), [profile]);

  const value: GameContextValue = {
    profile,
    language,
    toasts,
    level: levelInfo.level,
    levelInfo: { into: levelInfo.into, needed: levelInfo.needed, pct: levelInfo.pct },
    hasOnboarded: !!profile,
    setLanguage,
    createProfile,
    completeStep,
    recordAttempt,
    completeMission,
    awardPrediction,
    awardBugFix,
    dismissToast,
    resetProgress,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
