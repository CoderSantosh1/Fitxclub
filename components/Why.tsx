"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal, { SectionTitle } from "./Reveal";
import Icon from "./Icon";
import { site } from "@/data";

const { whyChooseUs: why } = site;

const ICON_TILE = "bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white";

export default function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-blush py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <div className="relative">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionTitle kicker={why.badge} title={why.titlePrefix} accent={why.titleHighlight} center={false} />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {why.features.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, scale: 0.6, rotate: i % 2 ? 10 : -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, type: "spring", stiffness: 160, damping: 12 }}
                whileHover={{ y: -8 }}
                className="group rounded-2xl bg-white p-5 sm:p-6 sticker-sm"
              >
                <span className={`grid h-14 w-14 place-items-center rounded-2xl border border-ink/10 transition duration-500 group-hover:scale-110 ${ICON_TILE}`}>
                  <Icon name={f.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-lg font-extrabold italic leading-tight text-ink">{f.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        <Reveal dir="left" className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -right-3 -top-3 h-full w-full rounded-[2.5rem] bg-brand border border-ink/10" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-ink/10 bg-white">
            <Image src={why.image.src} alt={why.image.alt} fill sizes="(max-width:1024px) 90vw, 45vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="font-display text-5xl sm:text-6xl font-extrabold italic leading-none text-white">
                {why.imageTitlePrefix} <span className="text-brand">{why.imageTitleHighlight}</span>
              </div>
            </div>
          </div>
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, delay: 0.4 }}
            className="absolute -left-4 top-8 rounded-2xl bg-brand text-white px-5 py-3 sticker-sm"
          >
            <div className="font-display text-3xl font-black italic leading-none text-white">{why.rating.value}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-white/90">{why.rating.label}</div>
          </motion.div>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
