import React from "react";
import { cn } from "../utils/cn";

/* ----------------------------- Button ----------------------------- */
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline" | "soft" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-500 to-blue-500 text-white shadow-lg shadow-violet-600/25 hover:shadow-violet-500/40 hover:brightness-110",
    soft: "bg-white/10 text-white hover:bg-white/15 border border-white/10",
    outline: "border border-white/15 text-white/90 hover:bg-white/5 hover:border-white/25",
    ghost: "text-white/70 hover:text-white hover:bg-white/5",
    danger: "bg-rose-500/90 text-white hover:bg-rose-500",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100",
        sizes[size],
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ------------------------------ Card ------------------------------ */
export function Card({ className, children, glow }: { className?: string; children: React.ReactNode; glow?: boolean }) {
  return (
    <div className={cn("glass rounded-2xl", glow && "glow-soft", className)}>{children}</div>
  );
}

/* ------------------------------ Pill ------------------------------ */
export function Pill({
  children,
  className,
  tone = "default",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "blue" | "violet" | "emerald" | "amber" | "rose" | "cyan";
}) {
  const tones = {
    default: "bg-white/8 text-white/70 border-white/10",
    blue: "bg-blue-500/15 text-blue-200 border-blue-400/25",
    violet: "bg-violet-500/15 text-violet-200 border-violet-400/25",
    emerald: "bg-emerald-500/15 text-emerald-200 border-emerald-400/25",
    amber: "bg-amber-500/15 text-amber-200 border-amber-400/25",
    rose: "bg-rose-500/15 text-rose-200 border-rose-400/25",
    cyan: "bg-cyan-500/15 text-cyan-200 border-cyan-400/25",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------- ProgressBar --------------------------- */
export function ProgressBar({
  value,
  className,
  barClass = "from-violet-400 to-blue-400",
}: {
  value: number;
  className?: string;
  barClass?: string;
}) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-white/10", className)}>
      <div
        className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out", barClass)}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

/* ----------------------------- Section ---------------------------- */
export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300/80">{eyebrow}</div>
      )}
      <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-sm text-white/55">{subtitle}</p>}
    </div>
  );
}

/* --------------------- Difficulty badge color --------------------- */
export function DifficultyPill({ level }: { level: "Beginner" | "Intermediate" | "Advanced" }) {
  const tone = level === "Beginner" ? "emerald" : level === "Intermediate" ? "amber" : "rose";
  return <Pill tone={tone as any}>{level}</Pill>;
}
