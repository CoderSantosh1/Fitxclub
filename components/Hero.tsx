"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { Flame } from "lucide-react";
import { site } from "@/data";

const { banner } = site;

const ease = [0.22, 1, 0.36, 1] as const;

const line: Variants = {
  hidden: { y: "105%" },
  show: (i: number) => ({ y: 0, transition: { delay: 0.2 + i * 0.15, duration: 0.9, ease } }),
};


export default function Hero() {
  // mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 15 });
  const sy = useSpring(my, { stiffness: 50, damping: 15 });
  const imgX = useTransform(sx, (v) => v * -18);
  const imgY = useTransform(sy, (v) => v * -12);
  const chipX = useTransform(sx, (v) => v * 35);
  const chipY = useTransform(sy, (v) => v * 25);

  return (
    <section
      id="home"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative flex flex-col overflow-hidden bg-white lg:block lg:min-h-[100svh]"
    >
      {/* soft blurred gym backdrop (matches the bright banner look) */}
      <div className="absolute inset-0">
        <Image src={banner.bgImage} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.12] blur-[6px] grayscale scale-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60" />
      </div>

      {/* big animated red swoosh */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="hero-sw" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ff1f2d" stopOpacity="0" />
            <stop offset="0.35" stopColor="#ff1f2d" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ff1f2d" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <motion.path
          d="M180 930 C 520 760, 760 560, 960 380 S 1300 120, 1460 80"
          stroke="url(#hero-sw)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.3, ease: "easeInOut" }}
        />
        <motion.path
          d="M300 940 C 620 800, 840 620, 1040 450 S 1340 230, 1460 200"
          stroke="#ff1f2d"
          strokeOpacity="0.25"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }}
        />
      </svg>

      {/* floating red particles */}
      {[
        "left-[8%] top-[22%] h-3 w-3",
        "left-[44%] top-[16%] h-2 w-2",
        "left-[36%] bottom-[18%] h-4 w-4",
        "left-[52%] top-[60%] h-2.5 w-2.5",
      ].map((c, i) => (
        <motion.span
          key={c}
          className={`absolute rounded-full bg-brand/70 ${c}`}
          animate={{ y: [0, -18, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
        />
      ))}

      {/* athlete image (right) */}
      <motion.div
        initial={{ opacity: 0, x: 120, scale: 1.05 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease }}
        style={{ x: imgX, y: imgY }}
        className="relative h-[500px] sm:h-[640px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%] order-last"
      >
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,#000_16%)]">
          <Image src={banner.image.src} alt={banner.image.alt} fill priority sizes="(max-width:1024px) 100vw, 64vw" className="object-cover object-[60%_top] lg:object-[70%_20%]" />
        </div>

        {/* floating chips */}
        <motion.div style={{ x: chipX, y: chipY }} className="absolute left-4 top-10 sm:left-10 lg:left-[18%] lg:top-[28%] z-10">
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 14 }}
            className="animate-float flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-[0_20px_40px_-15px_rgba(17,17,20,0.35)] backdrop-blur"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">Burn up to</div>
              <div className="font-display text-base font-extrabold text-ink">600 kcal / session</div>
            </div>
          </motion.div> */}
        </motion.div>
        <motion.div style={{ x: chipX, y: chipY }} className="absolute bottom-16 right-4 sm:right-10 lg:bottom-[16%] lg:right-[6%] z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 14 }}
            className="animate-float [animation-delay:1.5s] flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-[0_20px_40px_-15px_rgba(17,17,20,0.35)] backdrop-blur"
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-brand" />
            </span>
            <div className="text-sm font-bold text-ink">{banner.liveChip.label}</div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* copy (left) */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 sm:px-6 pt-28 md:pt-40 lg:min-h-[100svh] lg:justify-center lg:pt-44 lg:pb-20">
        <div className="max-w-2xl lg:max-w-[56%]">
         

          <h1 className="mt-6 font-display font-extrabold italic leading-[0.98] tracking-tight text-[30px]  lg:text-[48px] text-shadow:0_0_28px_rgba(255,255,255,0.95),0_0_10px_rgba(255,255,255,0.9)]">
            <span className="block overflow-hidden pb-2">
              <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block lg:whitespace-nowrap text-ink">
                {banner.titlePrefix}
              </motion.span>
            </span>
            <span className="relative block overflow-hidden pb-4">
              <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block lg:whitespace-nowrap text-brand">
                {banner.titleHighlight}
              </motion.span>
            </span>
          </h1>

          {/* tapered swoosh underline */}
          <svg viewBox="0 0 460 30" className="-mt-2 ml-[12%] h-5 sm:h-7 w-[70%]" aria-hidden>
            <motion.path
              d="M4 26 C 120 6, 300 2, 456 8"
              stroke="#ff1f2d"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
            />
          </svg>

          {/* tagline */}
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg font-medium text-ink/80"
          >
            {banner.tags.map((t, i) => (
              <motion.li
                key={t.id}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-3"
              >
                {i > 0 && <span className="h-1.5 w-1.5 rounded-full bg-brand" />}
                {t.label}
              </motion.li>
            ))}
          </motion.ul>

         

          
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href={banner.scrollCue.href}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 lg:flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted"
        aria-label={banner.scrollCue.label}
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-ink/30 pt-2">
          <motion.span animate={{ y: [0, 12, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-2 w-1 rounded-full bg-brand" />
        </span>
      </motion.a>
    </section>
  );
}
