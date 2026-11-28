"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./Reveal";
import { site } from "@/data";

const { programs } = site;

const PROGRAMS = programs.programs;

const TAG_COLORS = ["bg-brand text-white border-transparent", "bg-white text-ink", "bg-ink text-white border-transparent"];
const TILTS = ["", "", "", "", "", ""];

export default function Programs() {
  return (
    <section id="programs" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker={programs.badge} title={programs.titlePrefix} accent={programs.titleHighlight} />
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <motion.a
              href={p.href}
              key={p.id}
              initial={{ opacity: 0, y: 70, rotate: i % 2 ? 6 : -6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 90, damping: 14, delay: (i % 3) * 0.1 }}
              className={`group block ${TILTS[i]} transition-transform duration-300 hover:rotate-0`}
            >
              <div className="rounded-[1.75rem] bg-white p-3 sticker sticker-hover">
                <div className="relative h-64 sm:h-72 overflow-hidden rounded-2xl">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border border-ink/10 ${TAG_COLORS[i % 3]}`}>
                    {p.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full border border-ink/10 bg-white text-ink transition duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex items-center justify-between px-2 pb-1 pt-4">
                  <h3 className="font-display text-3xl font-extrabold italic text-ink">{p.title}</h3>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
