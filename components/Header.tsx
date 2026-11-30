"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Icon from "./Icon";
import { site } from "@/data";

const { navbar: header, topBar } = site;

const NAV = header.navItems;
// Sections the header tracks while scrolling: every nav link + the Join section (owned by the "Join Now" button).
const TRACKED = [...NAV.map((n) => n.href), header.cta.href];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    // Active = the last tracked section whose top has passed a line 45% down the screen.
    // Gaps between sections (e.g. the marquee) keep the previous one; once the line is below
    // the last section (i.e. inside the footer) nothing is active.
    const updateActive = () => {
      const line = window.innerHeight * 0.45;
      let current = "";
      let lastBottom = -Infinity;
      for (const href of TRACKED) {
        const el = document.querySelector(href);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) current = href;
        lastBottom = r.bottom;
      }
      if (lastBottom <= line) current = "";
      setActive(current || (window.scrollY < 50 ? "#home" : ""));
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      updateActive();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar */}
      <div
        className={`hidden md:block bg-ink text-white transition-all duration-500 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-14 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-sm">
          <div className="flex items-center divide-x divide-white/20">
            <span className="flex items-center gap-2 pr-5">
              <Icon name={topBar.address.icon} className="h-4 w-4 text-brand" /> {topBar.address.label}
            </span>
            <a href={topBar.phone.href} className="flex items-center gap-2 px-5 hover:text-brand transition">
              <Icon name={topBar.phone.icon} className="h-4 w-4 text-brand" /> {topBar.phone.label}
            </a>
            <a href={topBar.email.href} className="flex items-center gap-2 pl-5 hover:text-brand transition">
              <Icon name={topBar.email.icon} className="h-4 w-4 text-brand" /> {topBar.email.label}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-medium">{topBar.followLabel}</span>
            {topBar.socials.map((s) => (
              <a key={s.id} href={s.href} aria-label={s.label} className="hover:text-brand hover:-translate-y-0.5 transition">
                <Icon name={s.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`transition-all duration-500 ${
          scrolled ? "bg-white/85 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(17,17,20,0.25)]" : "bg-cream/70 backdrop-blur-md"
        } border-b border-ink/10`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 py-3 lg:py-4">
          <div className="flex items-center gap-8">
            <Logo />
            <span className="hidden 2xl:block h-10 w-px bg-ink/15" />
          </div>
          <ul className="hidden xl:flex items-center gap-1 rounded-full border border-ink/10 bg-white p-1.5">
            {NAV.map((n) => (
              <li key={n.href} className="relative">
                {active === n.href && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <a
                  href={n.href}
                  aria-current={active === n.href ? "location" : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-semibold transition ${
                    active === n.href ? "text-white" : "text-ink hover:text-brand"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href={header.cta.href}
              aria-current={active === header.cta.href ? "location" : undefined}
              className={`group relative hidden sm:inline-flex whitespace-nowrap items-center gap-2 overflow-hidden rounded-full px-6 py-3 font-semibold text-white red-glow transition hover:bg-brand-dark hover:-translate-y-0.5 ${
                active === header.cta.href ? "bg-brand-dark ring-4 ring-brand/30 ring-offset-2 ring-offset-white" : "bg-brand"
              }`}
            >
              <span className="absolute inset-y-0 left-0 w-1/3 bg-white/25 animate-shine" />
              {header.cta.label} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="xl:hidden grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink transition hover:bg-brand hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-ink/40 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 h-dvh w-[85%] max-w-sm bg-cream bg-dots border-l border-ink/10 p-6 flex flex-col xl:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white hover:bg-brand transition"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-10 space-y-2">
                {NAV.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.07 * i + 0.1 }}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-display text-xl font-extrabold italic transition ${
                        active === n.href ? "bg-brand text-white sticker-sm" : "bg-white text-ink border border-ink/10 hover:border-brand"
                      }`}
                    >
                      {n.label} <ArrowRight className="h-4 w-4" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={header.cta.href}
                onClick={() => setOpen(false)}
                aria-current={active === header.cta.href ? "location" : undefined}
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-white red-glow ${
                  active === header.cta.href ? "bg-brand-dark ring-4 ring-brand/30 ring-offset-2 ring-offset-cream" : "bg-brand"
                }`}
              >
                {header.cta.label} <ArrowRight className="h-4 w-4" />
              </a>
              <div className="mt-auto space-y-3 text-sm text-muted">
                <p className="flex items-center gap-2"><Icon name={topBar.address.icon} className="h-4 w-4 text-brand" /> {topBar.address.label}</p>
                <a href={topBar.phone.href} className="flex items-center gap-2"><Icon name={topBar.phone.icon} className="h-4 w-4 text-brand" /> {topBar.phone.label}</a>
                <div className="flex gap-3 pt-2">
                  {topBar.socials.map((s) => (
                    <a key={s.id} href={s.href} aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white hover:bg-brand transition">
                      <Icon name={s.icon} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
