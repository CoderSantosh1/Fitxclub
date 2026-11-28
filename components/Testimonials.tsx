"use client";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { SectionTitle } from "./Reveal";
import { site } from "@/data";

const { testimonial } = site;

const TESTIMONIALS = testimonial.testimonials;

const CARD_BG = ["bg-white", "bg-white", "bg-white", "bg-white"];
const TILT = ["", "", "", ""];

function Card({ t, i }: { t: (typeof TESTIMONIALS)[number]; i: number }) {
  return (
    <figure
      className={`relative w-[290px] sm:w-[360px] shrink-0 rounded-3xl p-6 sm:p-7 sticker transition duration-300 hover:-translate-y-2 ${CARD_BG[i % 4]} ${TILT[i % 4]}`}
    >
      <Quote className="absolute -top-5 right-6 h-11 w-11 rounded-xl border border-ink/10 bg-brand p-2 text-white" />
      <div className="flex gap-0.5">
        {Array.from({ length: t.rating }).map((_, k) => (
          <Star key={k} className="h-4 w-4 fill-brand text-brand" />
        ))}
      </div>
      <blockquote className="mt-4 font-display text-xl font-bold italic leading-snug text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-full border border-ink/10">
          <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
        </div>
        <div>
          <div className="font-bold text-ink">{t.name}</div>
          <div className="text-sm text-muted">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section id="testimonial" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle kicker={testimonial.badge} title={testimonial.titlePrefix} accent={testimonial.titleHighlight} />
      </div>
      {/* auto-scrolling cards, pause on hover */}
      <div className="group mt-16 flex overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8 [animation-duration:40s] group-hover:[animation-play-state:paused]">
          {[...row, ...row].map((t, i) => (
            <Card key={i} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
