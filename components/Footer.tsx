"use client";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import Icon from "./Icon";
import { site } from "@/data";

const { footer, topBar } = site;

const ease = [0.22, 1, 0.36, 1] as const;


const col = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease } }),
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] bg-ink pt-14 text-white sm:rounded-t-[2.5rem] sm:pt-20">
      {/* red glow + swoosh decorations */}
      {/* <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-brand/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-brand/15 blur-[110px]" />
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full opacity-60" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
        <motion.path
          d="M-20 140 C 400 40, 900 150, 1460 20"
          stroke="#ff1f2d"
          strokeWidth="3"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg> */}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* CTA card */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark px-6 py-9 text-center shadow-[0_30px_60px_-25px_rgba(255,31,45,0.7)] sm:px-10 md:flex md:items-center md:justify-between md:gap-8 md:py-10 md:text-left lg:px-14"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1.2px,transparent_1.2px)] [background-size:20px_20px]" />
          <svg className="pointer-events-none absolute -right-10 -top-6 h-40 w-80 opacity-40" viewBox="0 0 300 140" aria-hidden>
            <path d="M10 130 C 100 110, 200 60, 300 0" stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none" />
          </svg>
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">{footer.cta.eyebrow}</p>
            <h3 className="mt-2 font-display text-3xl font-extrabold italic leading-tight sm:text-4xl lg:text-5xl">
              {footer.cta.titleLine1} <br className="hidden sm:block" />
              {footer.cta.titleLine2}
            </h3>
          </div>
          <div className="relative mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:mt-0 md:shrink-0">
            <a
              href={footer.cta.primaryBtn.href}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-4 font-bold text-brand transition hover:-translate-y-1 hover:shadow-xl sm:w-auto"
            >
              <span className="absolute inset-y-0 left-0 w-1/3 bg-brand/10 animate-shine" />
              {footer.cta.primaryBtn.label} <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a
              href={footer.cta.secondaryBtn.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/60 px-7 py-[14px] font-bold text-white transition hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <Icon name={footer.cta.secondaryBtn.icon} className="h-5 w-5" /> {footer.cta.secondaryBtn.label}
            </a>
          </div>
        </motion.div> */}

        {/* main grid */}
        <div className="grid gap-12 pb-12 pt-14 sm:pt-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-10">
          {/* brand */}
          <motion.div custom={0} variants={col} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center md:text-left">
            <div className="flex justify-center md:justify-start">
              <Logo light />
            </div>
            <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-white/60 md:mx-0">
              {footer.aboutText}
            </p>
            <div className="mt-6 flex justify-center gap-3 md:justify-start">
              {topBar.socials.map((s) => (
                <motion.a
                  key={s.id}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -4, rotate: 8 }}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-brand hover:ring-brand"
                >
                  <Icon name={s.icon} className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* links: side by side on mobile */}
          <div className="grid grid-cols-2 gap-8 md:col-span-1 lg:col-span-2">
            <motion.div custom={1} variants={col} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 className="flex items-center gap-2 font-display text-lg font-extrabold italic">
                <span className="h-5 w-1.5 skew-x-[-20deg] rounded-sm bg-brand" /> {footer.quickLinksHeading}
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {footer.quickLinks.map((n) => (
                  <li key={n.id}>
                    <a href={n.href} className="group inline-flex items-center gap-2 transition hover:text-white">
                      <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-4" />
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div custom={2} variants={col} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h4 className="flex items-center gap-2 font-display text-lg font-extrabold italic">
                <span className="h-5 w-1.5 skew-x-[-20deg] rounded-sm bg-brand" /> {footer.programsHeading}
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {footer.programLinks.map((p) => (
                  <li key={p.id}>
                    <a href={p.href} className="group inline-flex items-center gap-2 transition hover:text-white">
                      <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-4" />
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* contact tiles */}
          <motion.div custom={3} variants={col} initial="hidden" whileInView="show" viewport={{ once: true }} className="md:col-span-2 lg:col-span-1">
            <h4 className="flex items-center gap-2 font-display text-lg font-extrabold italic">
              <span className="h-5 w-1.5 skew-x-[-20deg] rounded-sm bg-brand" /> {footer.contactHeading}
            </h4>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {footer.contacts.map(({ id, icon, label, value, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-brand/60"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-white">
                      <Icon name={icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/45">{label}</span>
                      <span className="block truncate text-sm font-semibold text-white">{value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/30 transition group-hover:rotate-45 group-hover:text-brand" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* giant outlined brand word */}
      <div className="pointer-events-none relative select-none overflow-hidden">
        <motion.div
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
          className="text-center font-display text-[17vw] font-black italic leading-[0.8] pr-[2vw] text-stroke-light opacity-25"
        >
          {footer.bigText}
        </motion.div>
      </div>

      {/* bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-center text-xs text-white/50 sm:flex-row sm:justify-between sm:px-6 sm:text-left sm:text-sm">
          <span>© {new Date().getFullYear()} {footer.copyright}</span>
          <span className="hidden md:inline">
            {footer.madeWithPrefix} <span className="text-brand">♥</span> {footer.madeWithSuffix}
          </span>
          <a
            href={footer.backToTop.href}
            aria-label={footer.backToTop.label}
            className="group inline-flex items-center gap-2 rounded-full bg-white/5 py-1.5 pl-4 pr-1.5 text-white ring-1 ring-white/10 transition hover:bg-brand hover:ring-brand"
          >
            {footer.backToTop.label}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand transition group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-brand">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
