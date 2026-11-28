"use client";
import { motion, type Variants } from "framer-motion";

const dirs = { up: { y: 50 }, down: { y: -50 }, left: { x: 60 }, right: { x: -60 }, none: {} };

export default function Reveal({
  children,
  delay = 0,
  dir = "up",
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  dir?: keyof typeof dirs;
  className?: string;
}) {
  const v: Variants = {
    hidden: { opacity: 0, ...dirs[dir] },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <motion.div className={className} variants={v} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      {children}
    </motion.div>
  );
}

/** Hand-drawn scribble that draws itself under a word */
export function Scribble({ className = "", color = "#ff1f2d", onMount = false }: { className?: string; color?: string; onMount?: boolean }) {
  const trigger = onMount ? { animate: { pathLength: 1 } } : { whileInView: { pathLength: 1 }, viewport: { once: true } };
  return (
    <svg viewBox="0 0 300 24" preserveAspectRatio="none" className={`pointer-events-none absolute left-0 -bottom-2 h-3 sm:h-4 w-full ${className}`} aria-hidden>
      <motion.path
        d="M4 20 C 80 6, 200 2, 296 6"
        stroke={color}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        {...trigger}
        transition={{ duration: 0.9, delay: onMount ? 0.7 : 0.4, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function SectionTitle({
  kicker,
  title,
  accent,
  center = true,
  light = false,
}: {
  kicker: string;
  title: string;
  accent: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {kicker}
      </span>
      <h2 className={`mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold italic leading-[1.02] tracking-tight ${light ? "text-white" : "text-ink"}`}>
        {title}{" "}
        <span className="relative inline-block pb-2 text-brand">
          {accent}
          <Scribble color={light ? "#fff" : "#ff1f2d"} className="!-bottom-1" />
        </span>
      </h2>
    </Reveal>
  );
}
