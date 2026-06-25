import type { PlayerProfile, Language } from "./types";

const KEY = "codemind.profile.v1";
const LANG_KEY = "codemind.language.v1";

export function defaultProfile(name = "Cadet", avatar = "🦊", track: Language = "python"): PlayerProfile {
  return {
    name,
    avatar,
    track,
    xp: 0,
    coins: 0,
    streak: 1,
    lastActive: today(),
    completedMissions: [],
    stepProgress: {},
    attempts: {},
    badges: [],
    predictionsSolved: 0,
    bugsFixed: 0,
    createdAt: new Date().toISOString(),
  };
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** cumulative XP required to *reach* a given level (level 1 = 0 xp) */
export function xpToReach(level: number): number {
  // triangular growth: L1:0, L2:120, L3:360, L4:720 ...
  return 120 * ((level * (level - 1)) / 2);
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpToReach(level + 1) <= xp) level++;
  return level;
}

export function levelProgress(xp: number): { level: number; into: number; needed: number; pct: number } {
  const level = levelFromXp(xp);
  const base = xpToReach(level);
  const next = xpToReach(level + 1);
  const into = xp - base;
  const needed = next - base;
  return { level, into, needed, pct: needed > 0 ? Math.min(100, Math.round((into / needed) * 100)) : 100 };
}

/** Returns the new streak given the previous lastActive date. */
export function computeStreak(prevStreak: number, lastActive: string): number {
  const t = today();
  if (lastActive === t) return Math.max(1, prevStreak);
  const diff = dayDiff(lastActive, t);
  if (diff === 1) return prevStreak + 1; // consecutive day
  if (diff <= 0) return Math.max(1, prevStreak);
  return 1; // streak broken
}

function dayDiff(a: string, b: string): number {
  const da = new Date(a + "T00:00:00").getTime();
  const db = new Date(b + "T00:00:00").getTime();
  return Math.round((db - da) / 86400000);
}

export function loadProfile(): PlayerProfile | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as PlayerProfile;
    // touch streak on load
    p.streak = computeStreak(p.streak, p.lastActive);
    p.lastActive = today();
    return p;
  } catch {
    return null;
  }
}

export function saveProfile(p: PlayerProfile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function loadLanguage(): Language {
  const l = localStorage.getItem(LANG_KEY);
  return l === "javascript" ? "javascript" : "python";
}

export function saveLanguage(l: Language) {
  try {
    localStorage.setItem(LANG_KEY, l);
  } catch {
    /* ignore */
  }
}

export function resetProfile() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
