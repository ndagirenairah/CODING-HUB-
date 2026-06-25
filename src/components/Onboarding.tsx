import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import type { Language } from "../lib/types";
import { useGame } from "../context/GameContext";
import { Button } from "./ui";

const AVATARS = ["🦊", "🦉", "🦁", "🐯", "🐼", "🦄", "🐧", "🐉", "🤖", "🐙"];

export function Onboarding() {
  const { createProfile } = useGame();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [track, setTrack] = useState<Language>("python");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="glass-strong relative z-10 w-full max-w-lg rounded-3xl p-7 sm:p-9 glow-violet"
      >
        <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-200">
          <Sparkles className="h-3.5 w-3.5" /> Welcome to CodeMind Academy
        </div>
        <h1 className="mt-3 text-3xl font-bold text-white">
          Train your <span className="text-gradient">engineering mind</span>
        </h1>
        <p className="mt-2 text-sm text-white/60">
          We won't make you memorise syntax. You'll learn to think — problem, logic, then code. Set up your cadet profile to begin.
        </p>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-white/50">
              Your callsign
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ada"
              maxLength={18}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-violet-400/50 focus:bg-white/[0.07]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-white/50">
              Pick a mentor avatar
            </label>
            <div className="flex flex-wrap gap-2">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition ${
                    avatar === a
                      ? "border-violet-400/60 bg-violet-500/20 scale-110"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-white/50">
              Start with a language
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["python", "javascript"] as Language[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTrack(t)}
                  className={`rounded-xl border p-3 text-left transition ${
                    track === t
                      ? "border-blue-400/60 bg-blue-500/15"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="text-lg font-bold text-white">{t === "python" ? "🐍 Python" : "⚡ JavaScript"}</div>
                  <div className="mt-0.5 text-[11px] text-white/50">
                    {t === "python" ? "Readable, data & AI" : "The language of the web"}
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-white/40">You can switch languages any time — every mission works in both.</p>
          </div>
        </div>

        <Button
          size="lg"
          className="mt-7 w-full"
          onClick={() => createProfile(name, avatar, track)}
        >
          Begin my journey <ArrowRight className="h-4 w-4" />
        </Button>
      </motion.div>
    </div>
  );
}
