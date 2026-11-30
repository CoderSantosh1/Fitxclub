"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { SectionTitle } from "./Reveal";
import { site } from "@/data";

const { gallery } = site;

const GALLERY = gallery.images;

// bento spans: 4 cols on lg, 2 cols on mobile
const SPANS = [
  "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
  "",
  "lg:row-span-2",
  "",
  "",
  "",
  "",
  "col-span-2 lg:col-span-1",
];
const TILTS = ["", "", "", "", "", "", "", ""];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((p) => (p! + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") setOpen((p) => (p! - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-blush py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker={gallery.badge} title={gallery.titlePrefix} accent={gallery.titleHighlight} />
        <div className="mt-16 grid auto-rows-[170px] sm:auto-rows-[220px] grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {GALLERY.map((img, i) => (
            <motion.button
              key={img.id}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 110, damping: 14, delay: (i % 4) * 0.07 }}
              className={`group relative ${SPANS[i]}`}
              aria-label={`Open image ${i + 1}`}
            >
              <div className={`relative h-full w-full overflow-hidden rounded-2xl bg-white p-1.5 sticker-sm transition duration-300 ${TILTS[i]} group-hover:rotate-0 group-hover:scale-[1.03]`}>
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width:1024px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-brand/0 transition duration-500 group-hover:bg-brand/30" />
                  <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-brand text-white transition duration-500 group-hover:scale-100">
                    <Maximize2 className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-cream/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              key={open}
              initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
              className="relative h-[70vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_40px_80px_-30px_rgba(17,17,20,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={GALLERY[open].src} alt={GALLERY[open].alt} fill sizes="100vw" className="object-cover" />
            </motion.div>
            <button className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-ink text-white hover:bg-brand transition" aria-label="Close">
              <X />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + GALLERY.length) % GALLERY.length);
              }}
              className="absolute left-3 sm:left-8 grid h-12 w-12 place-items-center rounded-full border border-ink/10 bg-white hover:bg-brand hover:text-white transition"
              aria-label="Previous"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % GALLERY.length);
              }}
              className="absolute right-3 sm:right-8 grid h-12 w-12 place-items-center rounded-full border border-ink/10 bg-white hover:bg-brand hover:text-white transition"
              aria-label="Next"
            >
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
