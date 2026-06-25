import type { DebugChallenge, Badge, PlayerProfile } from "../lib/types";

export const DEBUG_CHALLENGES: DebugChallenge[] = [
  {
    id: "dbg-atm",
    title: "The ATM That Stole Money",
    world: "Banking",
    emoji: "💳",
    difficulty: "Beginner",
    language: "python",
    buggy: "balance = 500\nwithdrawal = 120\nfee = 2\nprint(balance + withdrawal + fee)",
    expectedOutput: "378",
    clues: [
      "Run it — what does it print vs. what a balance should do after a withdrawal?",
      "Should money leaving an account use + or - ?",
      "The fee also leaves the account — is it being added instead of subtracted?",
    ],
    xp: 50,
  },
  {
    id: "dbg-average",
    title: "The Average That Lies",
    world: "School",
    emoji: "📊",
    difficulty: "Intermediate",
    language: "javascript",
    buggy: "const grades = [70, 85, 90, 65];\nlet total = 0;\nfor (const g of grades) {\n  total = total - g;\n}\nconsole.log(total / grades.length);",
    expectedOutput: "77.5",
    clues: [
      "The output is negative — what does that tell you about how the total is being built?",
      "When you accumulate a sum inside a loop, should you add or subtract each value?",
      "total = total - g subtracts — flip the sign so scores accumulate.",
    ],
    xp: 70,
  },
  {
    id: "dbg-loan",
    title: "Everyone Gets a Loan?!",
    world: "Banking",
    emoji: "📄",
    difficulty: "Intermediate",
    language: "python",
    buggy: "income = 20000\ncredit = 500\nif income >= 30000 or credit >= 700:\n    print('Approved')\nelse:\n    print('Denied')",
    expectedOutput: "Denied",
    clues: [
      "Run it — does a weak applicant get wrongly approved?",
      "The bank requires BOTH conditions. Which operator means 'both'?",
      "'or' approves if EITHER passes — that's the bug. Replace it with the operator that needs both.",
    ],
    xp: 80,
  },
  {
    id: "dbg-fever",
    title: "Missed Fever",
    world: "Hospital",
    emoji: "🌡️",
    difficulty: "Beginner",
    language: "javascript",
    buggy: "const temp = 38.4;\nif (temp > 37.8) {\n  console.log('Normal');\n} else {\n  console.log('Fever');\n}",
    expectedOutput: "Fever",
    clues: [
      "Run it — a clearly feverish patient prints 'Normal'. Which branch prints which word?",
      "The true-branch and false-branch seem swapped. Which should fire when there IS a fever?",
      "When temp > 37.8 is true, it should print 'Fever', not 'Normal'.",
    ],
    xp: 60,
  },
  {
    id: "dbg-count",
    title: "The Counter That Won't Count",
    world: "School",
    emoji: "📋",
    difficulty: "Advanced",
    language: "python",
    buggy: "attendance = [1, 0, 1, 1, 0, 1]\ncount = 0\nfor day in attendance:\n    count = count + 1\nprint(count)",
    expectedOutput: "2",
    clues: [
      "Run it — it prints 6, the length of the whole list. Why is it counting everything?",
      "It adds 1 for every day, with no condition. Should it count every day, or only absences?",
      "Wrap the increment in an 'if day == 0' so only absences are tallied.",
    ],
    xp: 90,
  },
];

/* ------------------------------------------------------------------ */
/* Badges                                                              */
/* ------------------------------------------------------------------ */

export const BADGES: Badge[] = [
  {
    id: "first-steps",
    name: "First Steps",
    description: "Complete your very first mission.",
    emoji: "👟",
    check: (p) => p.completedMissions.length >= 1,
  },
  {
    id: "thinker",
    name: "Deep Thinker",
    description: "Finish 3 missions — you're building real understanding.",
    emoji: "🧠",
    check: (p) => p.completedMissions.length >= 3,
  },
  {
    id: "debugger",
    name: "Bug Whisperer",
    description: "Fix 2 bugs in the Debugging Arena.",
    emoji: "🐛",
    check: (p) => p.bugsFixed >= 2,
  },
  {
    id: "oracle",
    name: "The Oracle",
    description: "Correctly predict 5 program outputs.",
    emoji: "🔮",
    check: (p) => p.predictionsSolved >= 5,
  },
  {
    id: "world-1",
    name: "Supermarket Pro",
    description: "Clear every mission in the Supermarket world.",
    emoji: "🛒",
    check: (p) =>
      ["sup-receipt", "sup-restock", "sup-discount"].every((m) => p.completedMissions.includes(m)),
  },
  {
    id: "resilient",
    name: "Resilient",
    description: "Keep going after 5 failed attempts — grit beats genius.",
    emoji: "💪",
    check: (p) => Object.values(p.attempts).reduce((a, b) => a + b, 0) >= 5,
  },
  {
    id: "level-5",
    name: "Rising Engineer",
    description: "Reach level 5.",
    emoji: "⭐",
    check: (p) => p.xp >= 120 * (5 * 4) / 2,
  },
  {
    id: "streak-3",
    name: "Consistency",
    description: "Keep a 3-day learning streak.",
    emoji: "🔥",
    check: (p) => p.streak >= 3,
  },
];

export function evaluateBadges(p: PlayerProfile): string[] {
  return BADGES.filter((b) => b.check(p)).map((b) => b.id);
}
