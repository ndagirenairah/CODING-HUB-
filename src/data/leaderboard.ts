export interface LeaderEntry {
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
  isYou?: boolean;
}

// Static rivals — the local player is merged in at runtime by XP.
export const RIVALS: Omit<LeaderEntry, "isYou">[] = [
  { name: "Neema", avatar: "🦉", xp: 4120, level: 9, streak: 12 },
  { name: "Kato", avatar: "🦁", xp: 3580, level: 8, streak: 6 },
  { name: "Aisha", avatar: "🦄", xp: 2990, level: 8, streak: 9 },
  { name: "Brian", avatar: "🐉", xp: 2410, level: 7, streak: 4 },
  { name: "Grace", avatar: "🐧", xp: 1980, level: 6, streak: 15 },
  { name: "Moses", avatar: "🐯", xp: 1340, level: 5, streak: 2 },
  { name: "Lilly", avatar: "🦊", xp: 760, level: 4, streak: 7 },
  { name: "Yusuf", avatar: "🐢", xp: 320, level: 3, streak: 1 },
  { name: "Deb", avatar: "🦜", xp: 150, level: 2, streak: 3 },
];

export function buildLeaderboard(you: { name: string; avatar: string; xp: number; level: number; streak: number }): LeaderEntry[] {
  const all: LeaderEntry[] = [
    ...RIVALS.map((r) => ({ ...r })),
    { name: you.name, avatar: you.avatar, xp: you.xp, level: you.level, streak: you.streak, isYou: true },
  ];
  all.sort((a, b) => b.xp - a.xp);
  return all;
}
