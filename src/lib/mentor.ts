import type { Mission, Language } from "./types";
import type { RunResult } from "./codeRunner";

export interface MentorMessage {
  kind: "hint" | "question" | "encourage" | "insight";
  text: string;
}

/**
 * The mentor NEVER reveals the answer. It diagnoses the situation and asks
 * guiding questions that force the learner to reason about the problem.
 */
export function getMentorGuidance(
  result: RunResult,
  mission: Mission,
  language: Language,
  attempt: number
): MentorMessage[] {
  const msgs: MentorMessage[] = [];

  // 1. If there is a runtime/syntax error, diagnose it without giving the fix.
  if (result.error) {
    const line = result.line ? ` (look around line ${result.line})` : "";
    const et = result.errorType;
    const langName = language === "python" ? "Python" : "JavaScript";

    if (et === "SyntaxError") {
      msgs.push({
        kind: "question",
        text: `Your program crashed before it could even start${line}. Read the error carefully: "${result.error}". Which punctuation or keyword is misplaced? Check your brackets, colons, and quotes.`,
      });
    } else if (et === "NameError" || et === "ReferenceError" || /is not defined/.test(result.error)) {
      msgs.push({
        kind: "question",
        text: `${langName} doesn't recognise a name here: "${result.error}". Which variable are you using that you never created (or misspelled)? What did you intend it to hold?`,
      });
    } else if (et === "TypeError") {
      msgs.push({
        kind: "question",
        text: `A type mismatch: "${result.error}"${line}. You may be mixing incompatible types (e.g. a number and text). What type does each operand have right now?`,
      });
    } else if (et === "Timeout") {
      msgs.push({
        kind: "hint",
        text: result.error,
      });
      msgs.push({
        kind: "question",
        text: "A loop that never finishes froze the program. Find your `while`/`for` — does its stopping condition ever actually become false?",
      });
    } else {
      msgs.push({
        kind: "question",
        text: `Something went wrong: "${result.error}"${line}. What is the very last line that ran successfully before this? Add a print/log there to inspect your values.`,
      });
    }

    msgs.push(...progressiveHints(mission, attempt));
    return finalize(msgs, attempt);
  }

  // 2. Ran fine but wrong output — this is where real debugging thinking happens.
  const actual = result.output;
  msgs.push({
    kind: "insight",
    text: `Good news: it ran without crashing! But the output isn't quite right yet. We expected something else. Now the real detective work begins.`,
  });

  if (actual.trim() === "") {
    msgs.push({
      kind: "question",
      text: "Nothing was printed. Did your program actually output anything? Check whether your print/log statement runs at all, and whether it is inside the right block.",
    });
  } else {
    msgs.push({
      kind: "question",
      text: `Your program printed: "${truncate(actual, 60)}". Trace it step by step — at which calculation does the value first drift from what you expected?`,
    });
  }

  msgs.push({
    kind: "question",
    text: "Pick one variable and predict what it should be at each step. Then print it. Does reality match your prediction?",
  });

  msgs.push(...progressiveHints(mission, attempt));
  return finalize(msgs, attempt);
}

function progressiveHints(mission: Mission, attempt: number): MentorMessage[] {
  const out: MentorMessage[] = [];
  // Reveal mission hints one at a time as attempts increase.
  if (attempt >= 1 && mission.hints[0]) {
    out.push({ kind: "hint", text: `💡 Coach's nudge: ${mission.hints[0]}` });
  }
  if (attempt >= 2 && mission.hints[1]) {
    out.push({ kind: "hint", text: `💡 ${mission.hints[1]}` });
  }
  if (attempt >= 3 && mission.hints[2]) {
    out.push({ kind: "hint", text: `💡 ${mission.hints[2]}` });
  }
  if (attempt >= 3) {
    out.push({
      kind: "encourage",
      text: "You've wrestled with this for a few attempts — that struggle is where understanding is built. Re-read the decomposition steps; the answer is in the structure of the problem, not in memorised syntax.",
    });
  }
  return out;
}

function finalize(msgs: MentorMessage[], attempt: number): MentorMessage[] {
  if (attempt === 0) {
    return [
      { kind: "encourage", text: "First try didn't land — totally normal. Let's think through it together. I won't hand you the answer; you'll find it." },
      ...msgs,
    ];
  }
  return msgs;
}

function truncate(s: string, n: number): string {
  return s.length > n ? s.slice(0, n) + "…" : s;
}

/** Generic mentor line for the debugging arena */
export function debugClues(clues: string[], attempt: number): MentorMessage[] {
  const out: MentorMessage[] = [];
  out.push({
    kind: "encourage",
    text: "Buggy code is the best teacher. Slow down, read it line by line, and form a hypothesis before changing anything.",
  });
  clues.forEach((c, i) => {
    if (attempt >= i) out.push({ kind: "hint", text: `🔎 Clue ${i + 1}: ${c}` });
  });
  return out;
}
