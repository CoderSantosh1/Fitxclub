"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PartyPopper } from "lucide-react";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { site } from "@/data";

const { join } = site;

const FORM = join.form;

const inputCls =
  "w-full rounded-xl border border-ink/10 bg-cream px-5 py-4 text-ink outline-none transition placeholder:text-muted focus:border-ink focus:bg-white focus:border-brand focus:ring-4 focus:ring-brand/15";

export default function Join() {
  const [sent, setSent] = useState(false);

  return (
    <section id="join" className="relative bg-cream px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-ink/10 bg-brand p-6 sm:p-12 lg:p-16 shadow-[0_40px_80px_-30px_rgba(255,31,45,0.55)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.25)_1.2px,transparent_1.2px)] [background-size:22px_22px]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          {/* Left: headline */}
          <div className="text-white">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-brand sticker-sm">
                {join.badge}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold italic leading-[0.9]">
                {join.titlePrefix} <br />
                <span className="relative inline-block text-ink">
                  {join.titleHighlight}
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 12 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                    className="absolute -right-12 -top-6 text-4xl sm:text-5xl not-italic"
                    aria-hidden
                  >
                    {join.titleEmoji}
                  </motion.span>
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-[3px] border-white">
                  <Image src={join.trainerImage.src} alt={join.trainerImage.alt} fill sizes="80px" className="object-cover" />
                </div>
                <p className="font-semibold leading-snug">
                  {join.noteLine1} <br className="hidden sm:block" /> {join.noteLine2}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
                {join.contacts.map((c) =>
                  c.href ? (
                    <a key={c.id} href={c.href} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur hover:bg-ink transition">
                      <Icon name={c.icon} className="h-4 w-4" /> {c.label}
                    </a>
                  ) : (
                    <span key={c.id} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
                      <Icon name={c.icon} className="h-4 w-4" /> {c.label}
                    </span>
                  )
                )}
              </div>
            </Reveal>
          </div>

          {/* Right: form card */}
          <Reveal dir="left" delay={0.15}>
            <div className="rounded-3xl bg-white p-6 sm:p-8 sticker">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="flex flex-col items-center gap-4 py-10 text-center"
                  >
                    <motion.span initial={{ rotate: -30 }} animate={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 0.8 }}>
                      <PartyPopper className="h-16 w-16 text-brand" />
                    </motion.span>
                    <h3 className="font-display text-3xl font-extrabold italic text-ink">{FORM.successTitle}</h3>
                    <p className="text-muted">{FORM.successText}</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSent(true);
                    }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    <h3 className="font-display text-2xl font-extrabold italic text-ink sm:col-span-2">{FORM.heading}</h3>
                    <input required placeholder={FORM.namePlaceholder} className={inputCls} />
                    <input required type="tel" placeholder={FORM.phonePlaceholder} className={inputCls} />
                    <input type="email" placeholder={FORM.emailPlaceholder} className={`${inputCls} sm:col-span-2`} />
                    <select defaultValue="" required className={`${inputCls} sm:col-span-2`}>
                      <option value="" disabled>
                        {FORM.programPlaceholder}
                      </option>
                      {FORM.programOptions.map((p) => (
                        <option key={p.id}>{p.label}</option>
                      ))}
                    </select>
                    <button className="group relative overflow-hidden rounded-full bg-ink py-4 font-bold text-white sticker-sm sticker-red sticker-hover sm:col-span-2">
                      <span className="absolute inset-y-0 left-0 w-1/3 bg-white/25 animate-shine" />
                      <span className="relative inline-flex items-center gap-2">
                        {FORM.submitLabel} <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
